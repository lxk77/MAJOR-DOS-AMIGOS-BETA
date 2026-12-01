// Regras da sala online. Este arquivo roda DENTRO do motor do jogo (ver engine.js),
// então enxerga S, mgr, vetoAct, liveTick e todo o resto do game.js.
// Tudo aqui é chamado pelo servidor; o navegador dos jogadores só desenha.

// ---------- tempos (ms) ----------
const TIME = {
  firstDay: 90000,   // antes da 1ª rodada: dá tempo de ajustar a escalação
  nextDay: 20000,    // entre uma rodada e outra
  veto: 30000,       // vez de um humano no veto
  botVeto: 1500,     // vez de um bot no veto
  firstMap: 25000,   // depois do veto, até o mapa começar sozinho
  betweenMaps: 20000,// depois de "próximo mapa", até o mapa seguinte começar
  afterMap: 15000,   // tela de resultado do mapa
  botMap: 3000,      // bot x bot: pausa curta
  away: 5 * 60000,   // caiu no leilão: depois disso o bot assume os lances
};

// ---------- o servidor não desenha nada ----------
let SILENT = 0, OUT = [];
const strip = s => String(s).replace(/<[^>]*>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
toast = msg => { if (!SILENT) OUT.push({ msg: strip(msg) }); };
for (const k of ["render", "paintStage", "paintDyn", "paintTimer", "updLive", "updClutch", "updTT", "roundCard", "sfx", "anim", "cine", "bump", "clutchFx", "cam", "save", "stopLive", "runLive", "startAuctionTimer", "stopAuction", "initPositions", "applyEvent", "cpuVetoHook", "vetoClock", "updCards"])
  globalThis[k] = () => { };
// as posições dos bonecos no radar dependem da imagem do mapa: cada navegador calcula as suas

const _applyBid = applyBid;
applyBid = function (i, np) {
  const prev = S.auction.lot.leader;
  SILENT++; try { _applyBid(i, np); } finally { SILENT--; }
  if (prev != null && prev !== i && !mgr(prev).cpu) OUT.push({ to: mgr(prev).uid, msg: "Você foi superado por " + mgr(i).name });
};

// ---------- tabela: todos contra todos, em rodadas ----------
// Método do círculo: em cada rodada todo time joga uma vez (com número ímpar, um folga).
function roundRobin(n) {
  const t = Array.from({ length: n }, (_, i) => i).sort(() => Math.random() - 0.5);
  if (t.length % 2) t.push(-1);
  const m = t.length, out = [];
  for (let r = 0; r < m - 1; r++) {
    const pairs = [];
    for (let i = 0; i < m / 2; i++) { const a = t[i], b = t[m - 1 - i]; if (a >= 0 && b >= 0) pairs.push(Math.random() < 0.5 ? [a, b] : [b, a]); }
    out.push(pairs);
    t.splice(1, 0, t.pop());
  }
  return out;
}
toTour = function () {
  if (!S.tour) {
    const n = S.mgrs.length, ser = [];
    if (n === 2) ser.push(Object.assign(newSeries(0, 1, S.cfg.finalFmt, "Final"), { rd: 0 }));
    else if (n <= 4) roundRobin(n).forEach((pairs, r) => pairs.forEach(([a, b]) => ser.push(Object.assign(newSeries(a, b, S.cfg.groupFmt, "Grupo"), { rd: r }))));
    S.tour = { series: ser, champion: null, day: -1, dayAt: 0, dayOn: false, ready: {}, preds: {} };
    // 5 ou mais times: suíço de 3 rodadas (cada um joga 3 séries contra quem está parecido na tabela)
    if (n >= 5) { S.tour.swiss = { round: 0, total: 3 }; S.tour.byes = {}; swissRound(); }
    S.lives = {};
  }
  S.view = "tour";
};

function swissRound() {
  const T = S.tour, n = S.mgrs.length, played = new Set(T.series.map(s => [s.a, s.b].sort().join("-")));
  let order = T.swiss.round === 0 ? S.mgrs.map((m, i) => i).sort(() => Math.random() - 0.5) : standings().map(x => x.i);
  if (n % 2) { // folga: o mais baixo na tabela que ainda não folgou
    const b = order.slice().reverse().find(i => !T.byes[i]) ?? order[order.length - 1];
    T.byes[b] = (T.byes[b] || 0) + 1; order = order.filter(i => i !== b);
  }
  const left = order.slice();
  while (left.length > 1) {
    const a = left.shift(); let k = left.findIndex(b => !played.has([a, b].sort().join("-"))); if (k < 0) k = 0;
    const b = left.splice(k, 1)[0];
    T.series.push(Object.assign(newSeries(Math.random() < 0.5 ? a : b, 0, S.cfg.groupFmt, "Grupo"), { rd: T.swiss.round }));
    const s = T.series[T.series.length - 1]; s.b = s.a === a ? b : a;
  }
  T.swiss.round++;
}
// ranking da sala: atravessa vários Majors (pontos por colocação + palpites certos)
function rankMajor() {
  const T = S.tour; if (T.ranked || T.champion == null) return; T.ranked = true;
  const f = T.series.find(s => s.stage === "Final"), t3 = T.series.find(s => s.stage === "3º lugar"), st = standings();
  const place = {}; place[T.champion] = 1; if (f) place[f.a === T.champion ? f.b : f.a] = 2; if (t3 && t3.done) place[t3.winner] = 3;
  const P = { 1: 10, 2: 6, 3: 4 }, R = S.ranking = S.ranking || {};
  S.mgrs.forEach((m, i) => {
    if (m.cpu) return;
    const r = R[m.uid] = R[m.uid] || { name: m.name, pts: 0, titles: 0, majors: 0, preds: 0 };
    const hits = Object.entries((T.preds || {})[m.uid] || {}).filter(([k, w]) => T.series[k] && T.series[k].done && T.series[k].winner === w).length;
    r.name = m.name; r.majors++; r.preds += hits; r.pts += (P[place[i]] || 1) + hits; if (place[i] === 1) r.titles++;
  });
}
const uidOf = i => mgr(i) && mgr(i).uid;
const rid = () => require_rid();
let require_rid = () => Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
const clean = s => String(s || "").replace(/[<>"'`\\&]/g, "").trim().slice(0, 18);
const humansOf = s => [s.a, s.b].filter(i => !mgr(i).cpu);
const NEUTRAL = { eco: "equil", T: "default", CT: "padrao", post: "eq", style: "eq", lurk: "", anchor: "" };

let ROOM = null;
function use(R) { ROOM = R; S = R.S; S.lives = S.lives || {}; S.live = null; }
// leilão relâmpago: quem caiu ou está parado tem o lance decidido pelo bot (nunca trava a rodada)
const absent = i => { const m = mgr(i), R = ROOM; if (!R || !m) return true; return !R.online.has(m.uid) || Date.now() - ((R.lastAct && R.lastAct[m.uid]) || R.aStart || 0) >= IDLE; };
sealedAuto = i => mgr(i).cpu || absent(i);
function done(R) { S.live = null; R.S = S; const o = OUT; OUT = []; return o; }

// ---------- saguão ----------
function newState(name) {
  const st = fresh();
  st.cfg.speed = 1;
  st.mgrs[0] = { name: clean(name) || "Técnico", cpu: false, color: 0 };
  st.mgrs.forEach(m => m.uid = rid());
  delete st.ui.bidAs;
  return st;
}
// devolve o uid do lugar novo, ou null se a pessoa só vai assistir
function addHuman(R, name) {
  use(R);
  if (S.auction) return done(R), null;
  let nm = clean(name) || "Amigo", n = 2; const base = nm.slice(0, 15);
  while (S.mgrs.some(m => m.name.toLowerCase() === nm.toLowerCase())) nm = base + " " + n++;
  const used = new Set(S.mgrs.map(m => m.color)); let color = 0; while (used.has(color) && color < 7) color++;
  const m = { name: nm, cpu: false, color, uid: rid() };
  if (S.mgrs.length < 8) S.mgrs.push(m);
  else { const k = S.mgrs.findIndex(x => x.cpu); if (k < 0) return done(R), null; m.color = S.mgrs[k].color; S.mgrs[k] = m; }
  done(R); return m.uid;
}
function removeHuman(R, uid) {
  use(R);
  if (S.auction) return done(R), false;
  const k = S.mgrs.findIndex(m => m.uid === uid);
  if (k < 0 || S.mgrs.length <= 2) return done(R), false;
  S.mgrs.splice(k, 1); done(R); return true;
}
const CFG = { budget: [100, 200, 500], pool: [50, 100, 200, "lendas"], timer: [5, 7.5, 10, 15], subs: [0, 1, 2], groupFmt: ["md1", "md3"], finalFmt: ["md1", "md3", "md5"], speed: [1, 2, 4], test: [false, true], auction: ["relampago", "classico"] };
function lobby(R, p) {
  use(R);
  if (S.auction || !p) return done(R);
  if (p.cfg && typeof p.cfg === "object") for (const k in CFG) { const v = p.cfg[k]; const ok = CFG[k].find(x => String(x) === String(v)); if (ok !== undefined) S.cfg[k] = ok; }
  if (Array.isArray(p.mgrs)) {
    const byId = new Map(S.mgrs.map(m => [m.uid, m])), out = [];
    for (const x of p.mgrs.slice(0, 8)) {
      if (!x || typeof x !== "object") continue;
      const old = x.uid && byId.get(x.uid);
      if (old && !old.cpu) { out.push(old); byId.delete(old.uid); continue; } // humanos: só o próprio muda
      if (!old && !x.cpu) continue;
      const m = old || { cpu: true, uid: rid() };
      if (old) byId.delete(old.uid);
      m.name = clean(x.name) || m.name || "Bot";
      if (Number.isInteger(x.color) && x.color >= 0 && x.color < PAL.length) m.color = x.color; else if (m.color == null) m.color = out.length % 8;
      if (Number.isInteger(x.logo) && x.logo >= 0 && x.logo < EMB.length) m.logo = x.logo;
      if ("team" in x && (x.team === null || TEAMS.some(t => t.n === x.team))) m.team = x.team;
      out.push(m);
    }
    for (const m of byId.values()) if (!m.cpu && out.length < 8) out.push(m); // nunca some com um amigo
    if (out.length >= 2) S.mgrs = out;
  }
  return done(R);
}
function startAuctionR(R, now) {
  use(R);
  if (S.auction) return done(R);
  const ids = S.mgrs.map(m => m.uid);
  S.view = "lobby"; startAuction();
  S.mgrs.forEach((m, i) => m.uid = ids[i]);
  R.aLast = now; R.away = {}; R.aStart = now;
  return done(R);
}
function resetR(R) {
  use(R);
  S.mgrs = S.mgrs.map(m => ({ name: m.name, cpu: m.awayBot ? false : m.cpu, color: m.color, logo: m.logo, logoImg: m.logoImg, team: m.team, uid: m.uid }));
  S.auction = null; S.tour = null; S.lives = {}; S.view = "lobby";
  return done(R);
}
function newMajorR(R) {
  use(R);
  if (S.auction && S.auction.done && S.tour && S.tour.champion != null) { S.tour = null; S.lives = {}; toTour(); }
  return done(R);
}

// ---------- leilão ----------
// Na segunda volta da fila, lote sem lance vai por $1 pra quem mais precisa: o leilão sempre termina.
const _nextLot = nextLot;
nextLot = function () { const A = S.auction; if (A && !A.queue.length && A.passedPool.length) A.laps = (A.laps || 0) + 1; return _nextLot(); };
const _closeLot = closeLot;
closeLot = function () {
  const A = S.auction, L = A.lot;
  if (L && L.leader == null && A.laps) {
    const k = S.mgrs.map((m, i) => i).filter(i => need(mgr(i)) > 0 && maxBid(mgr(i)) >= 1).sort((x, y) => need(mgr(y)) - need(mgr(x)))[0];
    if (k != null) { L.leader = k; L.price = 1; OUT.push({ msg: `${L.name} sobrou e foi pra ${mgr(k).name} por $1` }); }
  }
  return _closeLot();
};
// ausente = caiu ou está parado há 2 min (aba aberta e ninguém mexendo)
const IDLE = 120000;
function awayTick(R, now) {
  const A = S.auction, L = A && !A.done && A.lot;
  S.mgrs.forEach((m, i) => {
    if (m.cpu && !m.awayBot) return;
    if (R.online.has(m.uid) && now - ((R.lastAct && R.lastAct[m.uid]) || R.aStart || 0) < IDLE) { delete R.away[m.uid]; if (m.awayBot) { m.awayBot = false; m.cpu = false; toast(`${m.name} voltou e reassumiu o time`); } return; }
    const since = R.away[m.uid] || (R.away[m.uid] = now);
    if (now - since >= TIME.away) { if (!m.awayBot) { m.awayBot = true; m.cpu = true; toast(`${m.name} ficou 5 min fora: o bot assumiu os lances`); } return; }
    if (L && !L.done && L.leader !== i && !L.passed.includes(i)) L.passed.push(i);
  });
}
function auctionTick(R, now) {
  R.away = R.away || {};
  if (!R.aLast || now - R.aLast > 3000) R.aLast = now - 100;
  let n = 0;
  while (now - R.aLast >= 100 && n++ < 30) {
    R.aLast += 100; S.view = "auction";
    awayTick(R, now); aTick();
    if (!S.auction || S.auction.done) break;
  }
  if (S.auction && S.auction.done) {
    // quem estava com bot por ter caído volta a ser humano no Major (o tempo do veto cobre a ausência)
    S.mgrs.forEach(m => { if (m.awayBot) { m.awayBot = false; m.cpu = false; } });
  }
}

// ---------- Major em rodadas simultâneas ----------
function assignRounds(T) {
  const mx = Math.max(-1, ...T.series.filter(s => s.rd != null).map(s => s.rd));
  T.series.forEach(s => { if (s.rd == null) s.rd = mx + 1; });
}
function compact(s) {
  if (!s.done || s._c) return; s._c = 1;
  s.maps.forEach(M => { if (M.res && M.res.rounds) { if (!M.res.stats) M.res.stats = mapStats(M.res.rounds, M.res.names); M.res.rounds = M.res.rounds.map(rd => ({ n: rd.n, winner: rd.winner, reason: rd.reason })); } });
}
const dayOf = T => { const left = T.series.filter(s => !s.done); return left.length ? Math.min(...left.map(s => s.rd)) : null; };
const allReady = (list, ready) => list.length > 0 && list.every(uid => ready[uid]);
const onlineHumans = (R, idx) => idx.filter(i => !mgr(i).cpu && R.online.has(uidOf(i))).map(uidOf);

function startLiveR(k, now) {
  S.cur = k;
  const s = curS(), mi = curMapIdx(s), M = s.maps[mi];
  [s.a, s.b].forEach(i => { if (mgr(i).cpu) mgr(i).tac = cpuTactics(Math.random); });
  const L = { si: k, mi, m: newMatch(teamObj(s.a), teamObj(s.b), M.map), rd: null, ev: -1, end: false, speed: +S.cfg.speed || 1, paused: false, pos: {} };
  [s.a, s.b].forEach((i, t) => { if (mgr(i).cpu) mgr(i).tac.style = bestStyle(L.m.T[t].fit); });
  L.next0 = now + 2400; // tempo da abertura do mapa
  S.lives[k] = L; s.startAt = null; s.ready = {};
}
function runLiveR(k, now) {
  let L = S.lives[k], n = 0;
  while (L && !L.over && L.next0 <= now && n++ < 60) {
    L.next0 += 720 / (L.speed || 1);
    S.cur = k; S.live = L; S.view = "series";
    // guarda o placar de antes do round: o navegador só fica sabendo do resultado quando o round termina de passar
    const rd0 = L.rd, pre = JSON.stringify(PRE.map(x => L.m[x]));
    liveTick();
    if (L.rd && L.rd !== rd0) L.pre = JSON.parse(pre);
    S.live = null;
  }
  if (L && L.over && !L.nextAt) { L.nextAt = now + (humansOf(curS()).length ? TIME.afterMap : TIME.botMap); L.next = {}; }
}
const PRE = ["score", "money", "streak", "saved", "keptFull", "target", "done", "winner"];
function finishNow(k) {
  S.cur = k; const L = S.lives[k];
  if (L && !L.over) { S.live = L; skipLive(); S.live = null; }
  delete S.lives[k];
  const s = S.tour.series[k]; if (!s.done) simSeries(k);
}
function seriesTick(R, k, now) {
  S.cur = k;
  const s = curS(), L = S.lives[k], hs = humansOf(s);
  if (!s.maps.length) {
    const seq = vetoSeq(s.fmt), st = seq[s.veto.step]; if (!st) return;
    const [who, act] = st, ti = who ? s.b : s.a, oi = who ? s.a : s.b;
    if (!s.veto.deadline || s.veto.deadlineStep !== s.veto.step) { s.veto.deadline = now + (mgr(ti).cpu ? TIME.botVeto : TIME.veto); s.veto.deadlineStep = s.veto.step; }
    if (now >= s.veto.deadline) vetoAct(vetoPick(ti, oi, MAPS.filter(m => !s.veto.status[m]), act));
    return;
  }
  if (L) {
    if (!L.over) return runLiveR(k, now);
    if (now >= L.nextAt || allReady(onlineHumans(R, hs), L.next || {})) {
      delete S.lives[k];
      if (!s.done) { s.startAt = now + (hs.length ? TIME.betweenMaps : TIME.botMap); s.ready = {}; }
    }
    return;
  }
  if (s.done) return;
  if (!s.startAt) { s.startAt = now + (hs.length ? TIME.firstMap : TIME.botMap); s.ready = {}; }
  if (now >= s.startAt || allReady(onlineHumans(R, hs), s.ready || {})) startLiveR(k, now);
}
function tourTick(R, now) {
  const T = S.tour; if (T.champion != null) return rankMajor();
  if (T.swiss && T.swiss.round < T.swiss.total && T.series.every(s => s.done) && !Object.values(S.lives).some(L => !L.over)) swissRound();
  assignRounds(T);
  const day = dayOf(T); if (day == null) return;
  const list = T.series.map((s, k) => ({ s, k })).filter(o => o.s.rd === day);
  const hum = [...new Set(list.flatMap(o => humansOf(o.s)))];
  if (T.day !== day) { T.day = day; T.dayOn = false; T.ready = {}; T.dayAt = now + (!hum.length ? 0 : day === 0 ? TIME.firstDay : TIME.nextDay); }
  if (!T.dayOn) {
    if (now >= T.dayAt || allReady(onlineHumans(R, hum), T.ready)) { T.dayOn = true; T.dayAt = now; }
    else return;
  }
  for (const o of list) seriesTick(R, o.k, now);
  // séries só de bots não seguram a rodada: quando os humanos terminam, elas acabam na hora
  if (list.filter(o => humansOf(o.s).length).every(o => o.s.done && !S.lives[o.k]))
    for (const o of list) if (!humansOf(o.s).length && (!o.s.done || S.lives[o.k])) finishNow(o.k);
  T.series.forEach(compact);
  // tela de resultado de séries que já acabaram (inclusive da rodada anterior)
  for (const k in S.lives) {
    const L = S.lives[k], s = T.series[k];
    if (!s || !s.done || !L.over || list.some(o => o.k === +k)) continue;
    if (now >= L.nextAt || allReady(onlineHumans(R, humansOf(s)), L.next || {})) delete S.lives[k];
  }
}
function tick(R, now) {
  use(R);
  const A = S.auction;
  if (A && !A.done) auctionTick(R, now);
  else if (S.tour) tourTick(R, now);
  S.mgrs.forEach(m => m.net = R.online.has(m.uid));
  return done(R);
}

// ---------- jogadas que chegam dos jogadores (tudo validado aqui) ----------
// série da rodada atual em que o técnico i joga
function mySeries(i) {
  const T = S.tour; if (!T || !T.dayOn) return -1;
  return T.series.findIndex(s => s.rd === T.day && !s.done && (s.a === i || s.b === i));
}
function myLive(i) {
  for (const k in S.lives) { const s = S.tour && S.tour.series[k]; if (s && (s.a === i || s.b === i)) return +k; }
  return -1;
}
function applyMine(i, p) {
  const m = mgr(i), pre = !S.auction;
  if (typeof p.name === "string" && pre && clean(p.name)) m.name = clean(p.name);
  if (Number.isInteger(p.color) && p.color >= 0 && p.color < PAL.length) m.color = p.color;
  if (Number.isInteger(p.logo) && p.logo >= 0 && p.logo < EMB.length) m.logo = p.logo;
  if ("team" in p && (p.team === null || (TEAMS.some(t => t.n === p.team) && teamOwner(p.team, i) < 0))) m.team = p.team;
  if ("logoImg" in p && (p.logoImg === null || (typeof p.logoImg === "string" && p.logoImg.length < 200000 && /^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(p.logoImg)))) m.logoImg = p.logoImg;
  if (p.tac && typeof p.tac === "object" && m.tac) {
    const OPT = { eco: ECO_OPTS, T: T_OPTS, CT: CT_OPTS, post: POST_OPTS, style: STYLE_OPTS };
    for (const k in OPT) if (Object.keys(OPT[k]).includes(p.tac[k])) m.tac[k] = p.tac[k]; // mesmo objeto que a partida usa
    for (const k of ["lurk", "anchor"]) if (k in p.tac && (p.tac[k] === "" || (m.roster || []).includes(p.tac[k]))) m.tac[k] = p.tac[k];
  }
  if (p.plans && typeof p.plans === "object" && m.plans && m.roster) {
    for (const mp of MAPS) {
      const pl = p.plans[mp];
      if (Array.isArray(pl) && pl.length === 5 && pl.every(x => x && m.roster.includes(x.name) && (x.weapon === "AWP" || x.weapon === "Rifle")) && new Set(pl.map(x => x.name)).size === 5)
        m.plans[mp] = pl.map(x => { const o = { name: x.name, weapon: x.weapon }; if (x.role && ROLE_PT[x.role]) o.role = x.role; return o; });
    }
  }
  if (typeof p.captain === "string" && m.roster && m.roster.includes(p.captain)) m.captain = p.captain;
}
function act(R, uid, a, v, now) {
  use(R);
  const i = S.mgrs.findIndex(m => m.uid === uid);
  const no = msg => OUT.push({ to: uid, msg });
  if (a !== "mine" || (v && (v.tac || v.plans))) (R.lastAct = R.lastAct || {})[uid] = now;
  try {
    if (i < 0) return done(R);
    const m = mgr(i), T = S.tour;
    if (a === "bid") {
      const L = S.auction && !S.auction.done && S.auction.lot; v = Math.floor(+v);
      if (!L || L.done || L.leader === i || need(m) <= 0 || !v) return done(R);
      const nxt = L.leader == null ? 1 : L.price + 1;
      if (v < nxt) no("Alguém deu um lance antes. Mínimo agora: $" + nxt);
      else if (v > maxBid(m)) no("Seu lance máximo: $" + maxBid(m));
      else applyBid(i, v);
    } else if (a === "sbid") {
      const A = S.auction; if (!A || A.done || A.mode !== "sealed" || A.reveal || !v || typeof v !== "object") return done(R);
      const n = String(v.n || ""), val = Math.floor(+v.v);
      if (val === 0) { A.bids[i] = { pass: true }; return done(R); }
      if (!A.show.includes(n) || need(m) <= 0 || !(val >= 1)) return done(R);
      if (val > maxBid(m)) no("Seu lance máximo: $" + maxBid(m)); else A.bids[i] = { n, v: val };
    } else if (a === "pass") {
      const L = S.auction && !S.auction.done && S.auction.lot;
      if (L && !L.done && L.leader !== i && !L.passed.includes(i)) L.passed.push(i);
    } else if (a === "mine") { if (v && typeof v === "object") applyMine(i, v); }
    else if (a === "ready") { if (T && !T.dayOn) T.ready[uid] = 1; }
    else if (a === "pred") {
      // palpite: em série que não é sua e que ainda não começou a valer
      const k = v && Number.isInteger(v.k) ? v.k : -1, s = T && T.series[k];
      if (!s || s.done || s.a === i || s.b === i || S.lives[k] || s.maps.some(M => M.res) || (v.w !== s.a && v.w !== s.b)) return done(R);
      (T.preds = T.preds || {})[uid] = Object.assign({}, T.preds[uid], { [k]: v.w });
    }
    else if (a === "veto") {
      const k = mySeries(i); if (k < 0 || !MAPS.includes(v)) return done(R);
      S.cur = k; const s = curS(), st = vetoSeq(s.fmt)[s.veto.step];
      if (!s.maps.length && st && (st[0] ? s.b : s.a) === i && !s.veto.status[v]) vetoAct(v);
    } else if (a === "start") {
      const k = mySeries(i); if (k < 0) return done(R);
      const s = T.series[k]; if (s.maps.length && !S.lives[k]) (s.ready = s.ready || {})[uid] = 1;
    } else if (a === "next") {
      const k = myLive(i), L = k >= 0 && S.lives[k]; if (L && L.over) (L.next = L.next || {})[uid] = 1;
    } else if (a === "clutch") {
      const k = myLive(i), L = k >= 0 && S.lives[k], C = L && L.clutch; if (!C || C.reveal) return done(R);
      S.cur = k; const s = curS(), t = C.queue[0];
      if ([s.a, s.b][t] !== i || typeof v !== "string" || v.length > 60 || !Object.keys(C.sides[t] === "T" ? CL_T : CL_CT).includes(v.split("|")[0])) return done(R);
      S.live = L; clutchPick(v); if (L.clutch) L.clutch.handoff = false;
    } else if (a === "card") {
      const k = myLive(i), L = k >= 0 && S.lives[k], C = L && L.card; if (!C || typeof v !== "string") return done(R);
      S.cur = k; const s = curS(), t = [s.a, s.b].indexOf(i);
      if (t >= 0 && cardSet(C.sides[t])[v]) C.picks[t] = v;
    } else if (a === "ttready") {
      const k = myLive(i), L = k >= 0 && S.lives[k]; if (!L || !L.tt) return done(R);
      S.cur = k; const s = curS(), t = [s.a, s.b].indexOf(i); S.live = L; if (t >= 0) ttReady(t);
    }
  } catch (e) { console.error("act", a, e); }
  return done(R);
}

// ---------- o que cada jogador recebe ----------
// Nada que ele não deveria saber: tática dos outros, escolha escondida do round decisivo, limite dos bots.
function liveFor(L, s, i) {
  const mine = s.a === i ? 0 : s.b === i ? 1 : -1;
  const out = Object.assign({}, L, { m: Object.assign({}, L.m, { T: L.m.T.map((t, k) => k === mine ? t : Object.assign({}, t, { tac: NEUTRAL })) }), pos: {} });
  delete out.next0; delete out._sk; delete out.pre;
  // round passando: vai só o que já aconteceu na tela (sem vencedor, sem o resto das kills, placar de antes)
  if (L.rd && !L.end && L.pre) {
    const rd = L.rd, prevScore = L.pre[0];
    const cut = Object.assign({}, rd, { feed: rd.feed.slice(0, Math.max(0, L.ev + 1)), kn: rd.feed.filter(x => x.k).length, winner: null, reason: null, clutched: false, score: prevScore });
    PRE.forEach((x, j) => out.m[x] = L.pre[j]);
    out.m.rounds = L.m.rounds.slice(0, -1).concat([cut]);
    out.rd = cut;
  }
  // carta do round: cada um vê só a própria até o round começar
  if (L.card) { const picks = {}; if (mine >= 0 && L.card.picks[mine]) picks[mine] = L.card.picks[mine]; out.card = Object.assign({}, L.card, { picks }); }
  if (L.clutch && !L.clutch.reveal) {
    const picks = {}; if (mine >= 0 && L.clutch.picks[mine]) picks[mine] = L.clutch.picks[mine];
    out.clutch = Object.assign({}, L.clutch, { picks });
  }
  return out;
}
function view(R, uid, watch) {
  use(R);
  const i = S.mgrs.findIndex(m => m.uid === uid);
  const cfg = Object.assign({}, S.cfg, { turbo: false });
  const mgrs = S.mgrs.map((m, j) => { const o = {}; for (const k in m) if (k[0] !== "_") o[k] = m[k]; if (j !== i && o.tac) o.tac = NEUTRAL; return o; });
  let auction = S.auction;
  if (auction) {
    // a ordem dos próximos lotes é segredo: vai só a lista, em ordem alfabética
    auction = Object.assign({}, auction, { queue: auction.queue.slice().sort(), passedPool: auction.passedPool.slice().sort() });
    // lance secreto: cada um vê só o próprio; dos outros, só quem já mandou
    if (auction.mode === "sealed") { const b = auction.bids || {}; auction.sub = Object.keys(b).map(Number); auction.bids = i >= 0 && b[i] ? { [i]: b[i] } : {}; }
    if (auction.lot) {
      const lot = Object.assign({}, auction.lot); delete lot.val; delete lot.botAt;
      // relógio do lote vai como "acaba em" (fixo enquanto ninguém dá lance): o navegador conta sozinho
      // e o estado só muda quando acontece algo, em vez de 10 vezes por segundo
      lot.endsAt = Math.round((Date.now() + lot.t * 1000) / 250) * 250; delete lot.t; lot.done = lot.done ? 1 : 0;
      auction.lot = lot;
    }
  }
  const lives = {}, ticker = [];
  const mine = i >= 0 ? myLive(i) : -1;
  for (const k in S.lives) {
    const L = S.lives[k], s = S.tour.series[k];
    // o placar não conta o round que ainda está sendo mostrado (senão a barra estraga o resultado)
    const sc = (L.rd && !L.end && L.pre ? L.pre[0] : L.m.score).slice();
    ticker.push({ si: +k, mi: L.mi, map: L.m.map, score: sc, n: L.m.n, over: !!L.over, wins: s.wins });
    if (+k === mine || +k === watch) lives[k] = liveFor(L, s, i);
  }
  const out = { cfg, mgrs, auction, tour: S.tour, posxy: S.posxy || null, ranking: S.ranking || {}, lives, ticker, mine, seat: i };
  done(R); return out;
}

// estado lido do disco: religa a tática do time à partida e acerta os relógios
// gap = quanto tempo a sala ficou parada (sem ninguém conectado): os prazos andam junto
function revive(R, now, gap = 0) {
  use(R);
  const T = S.tour, sh = o => { if (o) for (const k of ["deadline", "startAt", "dayAt", "nextAt", "reveal"]) if (typeof o[k] === "number") o[k] += gap; };
  if (T) { sh(T); T.series.forEach(s => { sh(s); sh(s.veto); }); }
  for (const k in S.lives) {
    const L = S.lives[k], s = T && T.series[k]; if (!s) { delete S.lives[k]; continue; }
    L.m.T.forEach((t, x) => { const m = mgr([s.a, s.b][x]); if (m && m.tac) t.tac = m.tac; });
    sh(L); sh(L.clutch); sh(L.tt); sh(L.card);
    if (!L.over) L.next0 = now + 3000;
  }
  if (S.auction && !S.auction.done) R.aLast = now;
  return done(R);
}

// ---------- modo teste: atalhos de quem configura a sala (só com "Modo teste" ligado no saguão) ----------
function testAct(R, what, now) {
  use(R);
  try {
    if (!S.cfg.test) return done(R);
    const A = S.auction, T = S.tour;
    if (what === "skipLot" && A && !A.done && A.mode === "sealed" && !A.reveal) A.deadline = now;
    else if (what === "skipLot" && A && !A.done && A.lot && !A.lot.done) { A.lot.t = 0; S.view = "auction"; closeLot(); }
    else if (what === "finishAuction" && A && !A.done) { S.view = "auction"; testFinishAuction(); S.mgrs.forEach(m => { if (m.awayBot) { m.awayBot = false; m.cpu = false; } }); }
    else if (T && T.champion == null) {
      const day = () => T.series.map((s, k) => ({ s, k })).filter(o => o.s.rd === T.day);
      if (what === "startDay" && !T.dayOn) T.dayAt = now;
      else if (what === "finishMap") { for (const k in S.lives) { const L = S.lives[k]; if (!L.over) { S.cur = +k; S.live = L; skipLive(); S.live = null; L.nextAt = now + 3000; L.next = {}; } } }
      else if (what === "simDay") { T.dayOn = true; day().forEach(o => finishNow(o.k)); T.series.forEach(compact); }
      else if (what === "simAll") { let g = 0; while (T.champion == null && g++ < 60) { tourTick(R, now); T.dayOn = true; day().forEach(o => finishNow(o.k)); } T.series.forEach(compact); }
    }
  } catch (e) { console.error("test", what, e); }
  return done(R);
}

// ---------- HOST: comandos de quem manda na sala ----------
function hostAct(R, cmd, v, now) {
  use(R);
  try {
    const T = S.tour, A = S.auction;
    if (cmd === "speed" && [1, 2, 4].includes(+v)) { S.cfg.speed = +v; for (const k in S.lives) S.lives[k].speed = +v; }
    else if (cmd === "startDay" && T && !T.dayOn) T.dayAt = now;
    else if (cmd === "startMaps" && T && T.dayOn) T.series.forEach(s => { if (s.rd === T.day && !s.done && s.maps.length && !S.lives[T.series.indexOf(s)]) s.startAt = now; });
    else if (cmd === "nextMaps") { for (const k in S.lives) if (S.lives[k].over) S.lives[k].nextAt = now; }
    else if (cmd === "finishMaps") { for (const k in S.lives) { const L = S.lives[k]; if (!L.over) { S.cur = +k; S.live = L; skipLive(); S.live = null; L.nextAt = now + 3000; L.next = {}; } } }
    else if (cmd === "autoVeto" && T && T.dayOn) T.series.forEach(s => { if (s.rd === T.day && !s.done && !s.maps.length) { S.cur = T.series.indexOf(s); autoVeto(s); } });
    else if (cmd === "skipLot" && A && !A.done) { if (A.mode === "sealed") { if (!A.reveal) A.deadline = now; } else if (A.lot && !A.lot.done) { A.lot.t = 0; S.view = "auction"; closeLot(); } }
    else if (cmd === "finishAuction" && A && !A.done) { S.view = "auction"; testFinishAuction(); S.mgrs.forEach(m => { if (m.awayBot) { m.awayBot = false; m.cpu = false; } }); }
    else if (cmd === "simDay" && T && T.champion == null) { T.dayOn = true; T.series.forEach((s, k) => { if (s.rd === T.day) finishNow(k); }); T.series.forEach(compact); }
    else if (cmd === "bot" && typeof v === "string") { const m = S.mgrs.find(x => x.uid === v); if (m && !m.cpu) { m.cpu = true; m.awayBot = true; OUT.push({ msg: m.name + " agora é controlado pelo bot (decisão do host)" }); } }
  } catch (e) { console.error("host", cmd, e); }
  return done(R);
}

globalThis.RULES = { testAct, hostAct, TIME, newState, addHuman, removeHuman, lobby, startAuction: startAuctionR, reset: resetR, newMajor: newMajorR, tick, act, view, revive, setRid: f => { require_rid = f; } };
