// Major dos Amigos — servidor.
// O servidor é quem roda o jogo: leilão, veto e partidas acontecem aqui (server/rules.js,
// usando o mesmo motor do public/js/game.js). Os navegadores só mandam jogadas e desenham.
// Ninguém depende do dono da sala: ele só configura o saguão.
const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const zlib = require("zlib");
const { WebSocketServer } = require("ws");
const RULES = require("./server/engine");

const PORT = process.env.PORT || 3000;
const SENHA = process.env.SENHA || "";
const ROOM_TTL = 24 * 60 * 60 * 1000;   // sala sem ninguém some depois de 1 dia
const MAX_ROOMS = 300;
const DATA = process.env.DATA_FILE || path.join(__dirname, "data", "rooms.json");
const PUB = path.join(__dirname, "public");
const FILES = { "/": ["index.html", "text/html"], "/index.html": ["index.html", "text/html"], "/online.js": ["online.js", "text/javascript"] };
const STATIC_DIRS = ["css", "js", "img"];
const TYPES = { ".css": "text/css", ".js": "text/javascript", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml" };
const TEXT = new Set(["text/css", "text/javascript", "image/svg+xml"]);

function staticFile(url) {
  let rel;
  try { rel = decodeURIComponent(url).replace(/^\/+/, ""); } catch { return null; }
  if (!STATIC_DIRS.includes(rel.split("/")[0])) return null;
  const full = path.resolve(PUB, rel);
  if (!full.startsWith(PUB + path.sep)) return null;
  const type = TYPES[path.extname(full).toLowerCase()];
  if (!type || !fs.existsSync(full) || !fs.statSync(full).isFile()) return null;
  return [path.relative(PUB, full), type];
}

const server = http.createServer((req, res) => {
  const url = req.url.split("?")[0];
  if (url === "/healthz") { res.writeHead(200); return res.end("ok"); }
  const f = (Object.prototype.hasOwnProperty.call(FILES, url) && FILES[url]) || staticFile(url);
  if (!f) { res.writeHead(404); return res.end("Not found"); }
  const isText = f[1].startsWith("text/") || TEXT.has(f[1]);
  const gz = isText && /\bgzip\b/.test(req.headers["accept-encoding"] || "");
  const head = { "Content-Type": f[1] + (isText ? "; charset=utf-8" : ""), "Cache-Control": f[1].startsWith("image/") ? "public, max-age=86400" : "no-cache", "X-Robots-Tag": "noindex",
    "X-Content-Type-Options": "nosniff", "Referrer-Policy": "no-referrer", "X-Frame-Options": "DENY",
    // o jogo usa onclick nas telas, por isso 'unsafe-inline' nos scripts; nada vem de fora além das fontes do Google
    "Content-Security-Policy": "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self' ws: wss:; worker-src blob:; frame-ancestors 'none'; base-uri 'none'; form-action 'none'" };
  if (gz) head["Content-Encoding"] = "gzip";
  res.writeHead(200, head);
  const stream = fs.createReadStream(path.join(PUB, f[0]));
  (gz ? stream.pipe(zlib.createGzip()) : stream).pipe(res);
});

// ---------- salas ----------
// room = { code, S, tokens: { token: { uid, name } }, admin, clients: Set<ws>, online: Set<uid>, seen, dirty }
const rooms = new Map();
const tok = () => crypto.randomBytes(18).toString("base64url");
const newCode = () => { const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; let c; do c = Array.from({ length: 5 }, () => A[crypto.randomInt(A.length)]).join(""); while (rooms.has(c)); return c; };
const send = (ws, obj) => { if (ws && ws.readyState === 1) ws.send(typeof obj === "string" ? obj : JSON.stringify(obj)); };
const hash = s => crypto.createHash("sha256").update(String(s)).digest();
const senhaOk = s => !SENHA || crypto.timingSafeEqual(hash(s || ""), hash(SENHA));
const cleanName = s => String(s || "").replace(/[<>"'`\\&]/g, "").replace(/\s+/g, " ").trim().slice(0, 18);
const mkRoom = (code, S, extra = {}) => Object.assign({ code, S, tokens: {}, admin: null, clients: new Set(), online: new Set(), seen: Date.now(), dirty: true, saveDirty: true }, extra);

function markOnline(R) {
  R.online = new Set([...R.clients].map(ws => R.tokens[ws.tok] && R.tokens[ws.tok].uid).filter(Boolean));
}
// quem configura o saguão: quem criou; se sair, passa pro próximo conectado
function fixAdmin(R) {
  const here = [...R.clients].map(ws => ws.tok);
  R.owner = R.owner || R.admin;
  if (here.includes(R.owner)) { if (R.admin !== R.owner) { R.admin = R.owner; R.dirty = true; } return; } // quem criou sempre volta a configurar
  if (here.includes(R.admin) || !here.length) return;
  R.admin = here.find(t => R.tokens[t].uid) || here[0];
  deliver(R, [{ msg: `${R.tokens[R.admin].name || "Alguém"} agora configura a sala` }]);
}
function deliver(R, out) {
  for (const o of out || []) {
    const m = { t: "toast", msg: o.msg };
    for (const ws of R.clients) if (!o.to || (R.tokens[ws.tok] && R.tokens[ws.tok].uid === o.to)) send(ws, m);
  }
  if (out && out.length) R.dirty = true;
}
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
// comandos de sala do host: pausar, expulsar, passar o posto (o resto vai pras regras do jogo)
function hostCmd(R, ws, v, now) {
  const cmd = v && String(v.cmd || ""), arg = v && v.arg;
  if (cmd === "pause" && !R.paused) { R.paused = now; return [{ msg: "O host pausou a sala" }]; }
  if (cmd === "resume" && R.paused) { RULES.revive(R, now, now - R.paused); R.paused = 0; return [{ msg: "O host retomou a sala" }]; }
  if (cmd === "kick" && typeof arg === "string" && has(R.tokens, arg) && arg !== R.admin) {
    const t = R.tokens[arg];
    if (t.uid) { if (!R.S.auction) RULES.removeHuman(R, t.uid); else deliver(R, RULES.hostAct(R, "bot", t.uid, now)); }
    for (const c of R.clients) if (c.tok === arg) { send(c, { t: "error", code: "kick", msg: "O host tirou você da sala." }); c.close(4001, "expulso"); }
    delete R.tokens[arg]; markOnline(R); return [{ msg: (t.name || "Alguém") + " foi tirado da sala pelo host" }];
  }
  if (cmd === "transfer" && typeof arg === "string" && has(R.tokens, arg) && arg !== R.admin) {
    R.admin = R.owner = arg; return [{ msg: R.tokens[arg].name + " agora é o host da sala" }];
  }
  return RULES.hostAct(R, cmd, arg, now);
}
function sendState(R, ws, now) {
  if (ws.bufferedAmount > 2e6) return false;
  const t = has(R.tokens, ws.tok) && R.tokens[ws.tok]; if (!t) return true;
  const v = RULES.view(R, t.uid, ws.watch);
  // a parte que quase não muda (regras, times, tabela) só vai quando muda; o resto vai sempre
  const st = JSON.stringify({ cfg: v.cfg, mgrs: v.mgrs, tour: v.tour, posxy: v.posxy, ranking: v.ranking });
  const isHost = ws.tok === R.admin;
  const people = isHost ? [...R.clients].filter(c => c.tok !== ws.tok && has(R.tokens, c.tok)).map(c => ({ tok: c.tok, name: R.tokens[c.tok].name, uid: R.tokens[c.tok].uid })) : undefined;
  const dyn = JSON.stringify({ auction: v.auction, lives: v.lives, ticker: v.ticker, mine: v.mine, seat: v.seat, admin: isHost, host: R.tokens[R.admin] ? R.tokens[R.admin].name : "", paused: !!R.paused, people, code: R.code, name: t.name });
  if (st === ws.lastSt && dyn === ws.lastDyn) return true;
  const same = st === ws.lastSt;
  ws.lastSt = st; ws.lastDyn = dyn;
  ws.send(`{"t":"state","now":${now},"same":${same ? 1 : 0},` + (same ? "" : '"st":' + st + ",") + '"dyn":' + dyn + "}");
  return true;
}
function broadcast(R, force) {
  if (!R.dirty && !force) return;
  R.dirty = false;
  const now = Date.now();
  for (const ws of R.clients) if (!sendState(R, ws, now)) R.dirty = true;
}

// ---------- disco: a sala sobrevive a reinício do servidor ----------
const snapshotRooms = () => { const out = {}; for (const [code, R] of rooms) out[code] = { S: R.S, tokens: R.tokens, admin: R.admin, owner: R.owner, pw: R.pw, seen: R.seen }; return JSON.stringify(out); };
let writing = false;
function persist(sync) {
  try {
    fs.mkdirSync(path.dirname(DATA), { recursive: true });
    const body = snapshotRooms();
    if (sync) { fs.writeFileSync(DATA + ".tmp", body); fs.renameSync(DATA + ".tmp", DATA); return; }
    if (writing) return; writing = true;
    fs.promises.writeFile(DATA + ".tmp", body).then(() => fs.promises.rename(DATA + ".tmp", DATA)).catch(e => console.error("persist", e.message)).finally(() => writing = false);
  } catch (e) { console.error("persist", e.message); }
}
try {
  const saved = JSON.parse(fs.readFileSync(DATA, "utf8")), now = Date.now();
  for (const code in saved) { const x = saved[code]; const R = mkRoom(code, x.S, { tokens: x.tokens || {}, admin: x.admin, owner: x.owner || x.admin, pw: x.pw || "", seen: x.seen || now, idleSince: now }); RULES.revive(R, now); rooms.set(code, R); }
  console.log(`${rooms.size} sala(s) recuperada(s) do disco`);
} catch (e) { }

// ---------- limites ----------
const hits = new Map(); // ip|tipo -> [ts]
function limited(ip, kind, max, ms) {
  const k = ip + "|" + kind, now = Date.now(), a = (hits.get(k) || []).filter(t => now - t < ms);
  a.push(now); hits.set(k, a); return a.length > max;
}

const wss = new WebSocketServer({ server, maxPayload: 512 * 1024, perMessageDeflate: { threshold: 1024 } });
const ADMIN_ACTS = new Set(["lobby", "startAuction", "reset", "newMajor", "test", "host"]);

wss.on("connection", (ws, req) => {
  // atrás de proxy (Render), o último endereço do X-Forwarded-For é o que o proxy viu; o primeiro o cliente pode inventar
  const xff = String(req.headers["x-forwarded-for"] || "").split(",").map(x => x.trim()).filter(Boolean);
  const ip = xff.length ? xff[xff.length - 1] : String(req.socket.remoteAddress || "");
  let R = null;
  ws.alive = true;
  ws.on("pong", () => ws.alive = true);
  ws.on("error", () => { });

  ws.bucket = 0; ws.bucketAt = Date.now();
  ws.on("message", raw => { try { onMessage(raw); } catch (e) { console.error("msg", e); } });
  function onMessage(raw) {
    // no máximo 40 mensagens por segundo por conexão
    const t0 = Date.now(); if (t0 - ws.bucketAt > 1000) { ws.bucketAt = t0; ws.bucket = 0; } if (++ws.bucket > 40) return;
    let m; try { m = JSON.parse(raw); } catch { return; }
    if (!m || typeof m !== "object") return;
    if (m.t === "ping") return send(ws, { t: "pong" });
    const now = Date.now();

    if (!R) {
      if (m.t !== "create" && m.t !== "join") return;
      if (limited(ip, "auth", 30, 60000)) return send(ws, { t: "error", code: "limite", msg: "Muitas tentativas. Espere um minuto." });
      if (!senhaOk(m.senha)) return send(ws, { t: "error", code: "senha", msg: "Senha incorreta." });
      const name = cleanName(m.name);
      let token = String(m.token || "").slice(0, 40);
      if (m.t === "create") {
        if (!name) return send(ws, { t: "error", code: "nome", msg: "Digite seu nome." });
        if (rooms.size >= MAX_ROOMS || limited(ip, "create", 6, 10 * 60000)) return send(ws, { t: "error", code: "limite", msg: "Servidor cheio de salas agora. Tente daqui a pouco." });
        const code = newCode(), S = RULES.newState(name);
        R = mkRoom(code, S); token = tok();
        R.tokens[token] = { uid: S.mgrs[0].uid, name }; R.admin = R.owner = token;
        const pw = String(m.salaPw || "").slice(0, 40); R.pw = pw ? hash(pw).toString("hex") : "";
        rooms.set(code, R);
      } else {
        const code = String(m.code || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 5);
        R = rooms.get(code);
        if (!R) return send(ws, { t: "error", code: "sala", msg: "Sala não encontrada. Confira o código." });
        // um acesso antigo vale por 2 min depois de trocado (caso a resposta tenha se perdido no caminho)
        const al = R.alias && has(R.alias, token) && R.alias[token];
        if (!has(R.tokens, token) && al && al.until > now && has(R.tokens, al.to)) token = al.to;
        if (has(R.tokens, token)) {
          // cada entrada troca o acesso: um "Meu link" vazado para de valer assim que for usado
          const nt = tok(); R.tokens[nt] = R.tokens[token]; delete R.tokens[token];
          (R.alias = R.alias || {})[token] = { to: nt, until: now + 120000 };
          for (const k in R.alias) if (R.alias[k].until < now) delete R.alias[k];
          if (R.owner === token) R.owner = nt; if (R.admin === token) R.admin = nt;
          for (const o of R.clients) if (o.tok === token) { o.tok = nt; o.close(4000, "aberto em outra aba"); }
          token = nt;
        } else {
          if (R.pw && hash(String(m.salaPw || "")).toString("hex") !== R.pw) { R = null; return send(ws, { t: "error", code: "salasenha", msg: "Senha da sala incorreta." }); }
          if (!name) { R = null; return send(ws, { t: "error", code: "nome", msg: "Digite seu nome." }); }
          if (Object.keys(R.tokens).length >= 40) { R = null; return send(ws, { t: "error", code: "cheia", msg: "Sala cheia." }); }
          token = tok();
          R.tokens[token] = { uid: RULES.addHuman(R, name), name };
        }
      }
      if (!R.clients.size && R.idleSince) { RULES.revive(R, now, now - R.idleSince); R.idleSince = 0; }
      ws.tok = token; ws.watch = -1; R.clients.add(ws); R.seen = now; R.saveDirty = true;
      markOnline(R); fixAdmin(R);
      const t = R.tokens[token];
      send(ws, { t: "hello", code: R.code, token, name: t.name });
      if (t.uid && !t.seenBefore) { t.seenBefore = 1; deliver(R, [{ msg: `${t.name} entrou` }]); } // F5 não anuncia de novo
      return broadcast(R, true);
    }

    R.seen = now;
    const t = R.tokens[ws.tok]; if (!t) return;
    if (m.t === "chat") {
      if (ws.lastChat && now - ws.lastChat < 400) return; ws.lastChat = now;
      const text = String(m.text || "").replace(/\s+/g, " ").trim().slice(0, 200); if (!text) return;
      const mg = t.uid && R.S.mgrs.find(x => x.uid === t.uid);
      const out = JSON.stringify({ t: "chat", name: (mg ? mg.name : t.name || "Visitante").slice(0, 24), text, ts: now });
      for (const c of R.clients) send(c, out);
      return;
    }
    if (m.t !== "act") return;
    const a = String(m.a || ""), v = m.v;
    if (a === "watch") { ws.watch = Number.isInteger(v) ? v : -1; ws.lastDyn = ""; return sendState(R, ws, now); }
    if (a === "hello") { ws.lastSt = ws.lastDyn = ""; return sendState(R, ws, now); }
    if (a === "leave") {
      if (!R.S.auction && t.uid && RULES.removeHuman(R, t.uid)) t.uid = null;
      delete R.tokens[ws.tok]; R.clients.delete(ws); markOnline(R); fixAdmin(R); R.dirty = true; R.saveDirty = true;
      if (!R.clients.size) R.idleSince = Date.now();
      return ws.close(1000, "saiu");
    }
    if (a === "spectate") {
      if (ws.tok !== R.admin || R.S.auction) return;
      if (v && t.uid) { if (RULES.removeHuman(R, t.uid)) t.uid = null; else return deliver(R, [{ to: t.uid, msg: "Precisa de pelo menos 2 times além de você. Adicione um bot." }]); }
      else if (!v && !t.uid) { t.uid = RULES.addHuman(R, t.name); if (!t.uid) return send(ws, { t: "toast", msg: "Sala cheia: remova um bot antes." }); }
      markOnline(R); R.dirty = true; R.saveDirty = true; return;
    }
    if (ADMIN_ACTS.has(a)) {
      if (ws.tok !== R.admin) return send(ws, { t: "toast", msg: "Quem configura a sala é " + (R.tokens[R.admin] ? R.tokens[R.admin].name : "o dono") + "." });
      const out = a === "lobby" ? RULES.lobby(R, v) : a === "startAuction" ? RULES.startAuction(R, now) : a === "reset" ? RULES.reset(R) : a === "test" ? RULES.testAct(R, String(v), now) : a === "host" ? hostCmd(R, ws, v, now) : RULES.newMajor(R);
      deliver(R, out); R.dirty = true; R.saveDirty = true;
      return;
    }
    if (!t.uid || (typeof raw.length === "number" && raw.length > 400 * 1024)) return;
    deliver(R, RULES.act(R, t.uid, a, v, now));
    R.dirty = true; R.saveDirty = true;
    if (a !== "mine") broadcast(R);
  }

  ws.on("close", () => {
    if (!R || !R.clients.delete(ws)) return;
    markOnline(R); fixAdmin(R); R.dirty = true;
    if (!R.clients.size) R.idleSince = Date.now();
  });
});

// relógio do jogo: 20 vezes por segundo; o estado vai pros navegadores a cada 150 ms
let beat = 0;
setInterval(() => {
  const now = Date.now(), send150 = ++beat % 3 === 0;
  for (const R of rooms.values()) {
    if (!R.clients.size) continue; // sala vazia fica parada (os prazos esperam a volta)
    if (R.paused) { if (send150) try { broadcast(R); } catch (e) { } continue; } // host pausou: nada anda
    try { deliver(R, RULES.tick(R, now)); } catch (e) { console.error("tick", R.code, e); }
    R.dirty = true; R.saveDirty = true;
    if (send150) try { broadcast(R); } catch (e) { console.error("broadcast", R.code, e); }
  }
}, 50);

setInterval(() => {
  for (const ws of wss.clients) { if (!ws.alive) { ws.terminate(); continue; } ws.alive = false; ws.ping(); }
  for (const [code, R] of rooms) if (!R.clients.size && Date.now() - R.seen > ROOM_TTL) rooms.delete(code);
  for (const [k, a] of hits) if (!a.length || Date.now() - a[a.length - 1] > 10 * 60000) hits.delete(k);
}, 30000).unref();
setInterval(() => { if ([...rooms.values()].some(R => R.saveDirty)) { persist(); rooms.forEach(R => R.saveDirty = false); } }, 15000).unref();
for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => { persist(true); process.exit(0); });

server.listen(PORT, () => console.log(`Major dos Amigos em http://localhost:${PORT}${SENHA ? " (com senha)" : " (sem senha)"}`));
