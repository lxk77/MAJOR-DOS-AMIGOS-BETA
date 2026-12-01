// Major dos Amigos — camada online.
// O jogo roda no servidor. Este arquivo só manda as jogadas de quem está neste navegador
// e desenha o estado que o servidor manda (com as mesmas telas do jogo local).
// Não existe "dono" rodando o jogo: quem criou a sala só configura o saguão.
(function () {
  "use strict";
  const NET = { role: null, ws: null, code: "", token: "", name: "", senha: "", seat: -1, admin: false, lives: {}, ticker: [], mine: -1,
    base: null, pending: {}, sig: "", dirty: false, status: "", got: false, retry: 0, installed: false, posC: {}, lastActive: -1, readyS: {}, phase: "" };
  window.NET = NET;
  const MINE = ["name", "color", "logo", "logoImg", "team", "tac", "plans", "captain"];
  const O = {}; // funções originais do jogo
  const J = JSON.stringify;
  const store = (k, v) => { try { localStorage.setItem(k, J(v)); } catch (e) { } };
  const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const tokKey = c => "mda-tok-" + c;
  const me = () => NET.seat;
  const sCur = () => S.tour && S.cur != null ? S.tour.series[S.cur] || null : null; // curS() sem quebrar quando o Major some
  const myMgr0 = () => me() >= 0 && S.mgrs && S.mgrs[me()];
  const secs = at => Math.max(0, Math.ceil((at - Date.now()) / 1000));
  const cd = at => `<span data-at="${at}">${secs(at)}s</span>`;

  // ---------- conexão ----------
  function connect() {
    const ws = new WebSocket((location.protocol === "https:" ? "wss://" : "ws://") + location.host);
    NET.ws = ws;
    ws.onopen = () => ws.send(J(NET.creating ? { t: "create", name: NET.name, senha: NET.senha, salaPw: NET.salaPw } : { t: "join", code: NET.code, token: NET.token, name: NET.name, senha: NET.senha, salaPw: NET.salaPw }));
    ws.onmessage = e => { let m; try { m = JSON.parse(e.data); } catch (x) { return; } onMsg(m); };
    ws.onclose = e => {
      if (NET.ws !== ws || !NET.role) return;
      if (e.code === 4000) { NET.status = "Sala aberta em outra aba"; bar(); return; }
      NET.status = "Reconectando…"; bar();
      setTimeout(connect, Math.min(1000 + NET.retry++ * 1000, 5000));
    };
  }
  const tx = o => { if (NET.ws && NET.ws.readyState === 1) NET.ws.send(J(o)); };
  const act = (a, v) => tx({ t: "act", a, v });
  window.chatTx = text => tx({ t: "chat", text });
  setInterval(() => tx({ t: "ping" }), 25000); // mantém o plano grátis do Render acordado

  function onMsg(m) {
    if (m.t === "error") {
      if (m.code === "sala") { try { localStorage.removeItem(tokKey(NET.code)); } catch (e) { } }
      const was = NET.role; NET.role = null; try { NET.ws.close(); } catch (e) { }
      try { sessionStorage.removeItem("mda-auto"); } catch (e) { }
      if (was && NET.installed) { sessionStorage.setItem("mda-err", m.msg); location.reload(); } else entry(m.msg);
      return;
    }
    if (m.t === "hello") {
      NET.code = m.code; NET.token = m.token; NET.name = m.name || NET.name; NET.creating = false; NET.retry = 0; NET.status = "";
      store(tokKey(m.code), m.token); store("mda-last", { code: m.code, name: NET.name });
      try { sessionStorage.setItem("mda-auto", J({ code: m.code })); } catch (e) { }
      if (new URLSearchParams(location.search).get("sala") !== m.code) history.replaceState(null, "", location.pathname + "?sala=" + m.code);
      if (!NET.installed) install();
      bar(); return;
    }
    if (m.t === "chat") { if (window.chatPush) window.chatPush(m); return; }
    if (m.t === "toast") return toast(esc(String(m.msg)));
    if (m.t === "state") {
      if (!m.same) NET.stRaw = JSON.stringify(m.st);
      if (!NET.stRaw) return act("hello");
      applyState(Object.assign({ now: m.now }, JSON.parse(NET.stRaw), m.dyn));
    }
  }

  // ---------- telas ----------
  const busy = () => { const a = document.activeElement; return !!drag || (a && (a.tagName === "SELECT" || (a.tagName === "INPUT" && /text|number/.test(a.type)))); };
  function safeRender() { if (busy()) { NET.dirty = true; return; } NET.dirty = false; render(); }
  document.addEventListener("focusout", () => setTimeout(() => { if (NET.role && NET.dirty && !busy()) { NET.dirty = false; render(); } }, 50));

  // a partida que esta tela mostra: a que a pessoa está vendo, senão a dela
  function pickLive() {
    if (S.view === "series" && S.cur != null && NET.lives[S.cur]) return NET.lives[S.cur];
    return NET.mine >= 0 && NET.lives[NET.mine] || null;
  }
  const watch = () => act("watch", S.view === "series" && S.cur != null ? S.cur : -1);
  const only = msg => () => toast(msg || "Isso é decidido pela sala, não por um jogador.");
  const isAdmin = () => NET.admin;

  function install() {
    NET.installed = true; NET.role = "player";
    document.getElementById("netentry")?.remove();
    stopAuction(); stopLive();
    for (const k of ["render", "go", "openSeries", "setCfg", "updClutch", "startAuction", "resetAll", "toTour"]) O[k] = window[k];
    const keep = { theme: S.cfg.theme, mute: S.cfg.mute, noCine: S.cfg.noCine };
    S = fresh(); Object.assign(S.cfg, keep);
    document.getElementById("app").innerHTML = `<main><div class="wrap"><div class="panel center"><h2>Entrando na sala ${esc(NET.code)}…</h2><p class="mut">Carregando o jogo.</p></div></div></main>`;

    window.render = () => { if (!NET.got) return; S.live = pickLive(); if (me() >= 0) S.ui.bidAs = me(); if (S.view === "lineup" && S.ui.lineupOf == null) S.ui.lineupOf = Math.max(0, me()); O.render(); decorate(); };
    window.go = v => { O.go(v); watch(); };
    window.openSeries = k => { S.cur = k; S.ui.showTac = {}; S.view = "series"; watch(); render(); cam(); window.scrollTo(0, 0); };
    window.save = sync; // nunca grava um jogo neste navegador: o jogo é do servidor
    window.startAuctionTimer = () => { }; window.runLive = () => { }; window.cpuVetoHook = () => { };
    window.tacBox = i => i === me() ? tacPanel(i) : '<p class="mut small">Tática oculta para o adversário.</p>';
    // round decisivo: só quem está na vez vê as opções
    window.updClutch = () => {
      const C = S.live && S.live.clutch, el = document.getElementById("clutch");
      if (C && !C.reveal && el) {
        C.handoff = false;
        const s = curS(), who = [s.a, s.b][C.queue[0]];
        if (who !== me()) {
          el.className = "clutch on";
          el.innerHTML = `<div class="clbox"><div class="row between"><span class="kicker">Round decisivo</span><b class="cltime num">${secs(C.deadline)}s</b></div><h3>Esperando ${tname(who)}</h3><p class="mut">A jogada fica escondida até a revelação.</p></div>`;
          return;
        }
      }
      O.updClutch();
    };
    // o que antes era do dono agora é da sala
    window.setCfg = (k, v) => isAdmin() ? O.setCfg(k, v) : only("Só quem configura a sala muda as regras.")();
    window.startAuction = () => isAdmin() ? act("startAuction") : only("Quem configura a sala começa o leilão.")();
    window.resetAll = () => isAdmin() ? act("reset") : only("Quem configura a sala começa outro leilão.")();
    window.toTour = () => { if (S.tour) return O.go("tour"); if (isAdmin() && NET.tour0) { S.tour = NET.tour0; act("newMajor"); return; } toast("O Major começa quando o leilão acabar."); };
    for (const k of ["setSpeed", "togglePause", "skipLive"]) window[k] = only("A sala toda joga na mesma velocidade, ninguém pausa a partida dos outros.");
    window.togglePauseA = only("O leilão não pausa: quem cai passa os lotes até voltar.");
    for (const k of ["simSeries", "autoVeto", "testSimCur", "testSimGroups", "testSimAll", "testFinishAuction", "testSkipLot"]) window[k] = only();
    window.applyBid = (i, np) => {
      act("bid", np);
      const L = S.auction && S.auction.lot; if (!L || L.done) return;
      L.price = np; L.leader = me(); L.passed = L.passed.filter(x => x !== me()); L.endsAt = Math.max(L.endsAt || 0, Date.now() + 4000);
      sfx("mybid"); bump(); paintDyn();
    };
    window.passLot = () => act("pass");
    window.sealedBid = (i, n, v) => { const A = S.auction, m = myMgr0(); v = Math.floor(+v); if (!A || A.reveal || !m) return; if (v === 0) { act("sbid", { n: "", v: 0 }); A.bids = Object.assign({}, A.bids, { [me()]: { pass: true } }); return paintSealed(); } if (!(v >= 1)) return; if (v > maxBid(m)) return toast("Seu lance máximo: " + money(maxBid(m))); act("sbid", { n, v }); A.bids = Object.assign({}, A.bids, { [me()]: { n, v } }); paintSealed(); };
    window.vetoAct = m => act("veto", m);
    window.clutchPick = k => act("clutch", k);
    window.cardPick = (t, key) => { const L = S.live, C = L && L.card; if (!C || !cardSet(C.sides[t])[key]) return; act("card", key); C.picks = Object.assign({}, C.picks, { [t]: key }); sfx("mybid"); const el = document.getElementById("cards"); if (el) el.dataset.k = ""; updCards(); };
    window.ttReady = () => { act("ttready", 1); const T = S.live && S.live.tt, s0 = curS(); if (T && s0) { T.ready[[s0.a, s0.b].indexOf(me())] = true; updTT(); } };
    window.startLive = () => { const k = S.cur; NET.readyS[k] = true; act("start"); render(); };
    window.nextAfterLive = () => { const L = S.live; if (!L) return; const s = S.tour.series[L.si]; if (s.a === me() || s.b === me()) { NET.nextOk = L.si + "#" + L.mi; act("next"); render(); } else O.go("tour"); };
    window.predict = (k, w) => { act("pred", { k, w }); const T = S.tour, u = myMgr0() && myMgr0().uid; if (T && u) { T.preds = T.preds || {}; T.preds[u] = Object.assign({}, T.preds[u], { [k]: w }); } render(); };
    window.dayReady = () => { NET.dayOk = S.tour.day; act("ready", 1); render(); };
    window.setSpectate = on => act("spectate", !!on);
    // perfil, nome, cor e escalação: cada um só mexe no próprio time (o servidor também recusa)
    const _openProfile = window.openProfile;
    window.openProfile = i => i === me() || (isAdmin() && !S.auction && S.mgrs[i] && S.mgrs[i].cpu) ? _openProfile(i) : toast("Só o técnico desse time muda o perfil dele.");
    for (const k of ["setLogo", "setTeam", "setLogoImg"]) { const f = window[k]; window[k] = (i, ...a) => i === me() || (isAdmin() && !S.auction && S.mgrs[i] && S.mgrs[i].cpu) ? f(i, ...a) : toast("Só o técnico desse time muda isso."); }
    for (const k of ["posClick", "setPosPlayer", "benchClick", "setRole", "setWeapon", "autoPlan", "copyPlan"]) { const f = window[k]; window[k] = (...a) => (S.ui.lineupOf ?? 0) === me() ? f(...a) : toast("Essa escalação é de outro técnico."); }
    for (const k of ["pzSet", "coachFix", "pickTac"]) { const f = window[k]; window[k] = (x, ...a) => { const i = k === "pickTac" ? a[0] : x; return i === me() ? f(x, ...a) : toast("Essa tática é de outro técnico."); }; }
    // modo teste online: painel de atalhos pra quem configura a sala; o servidor faz o trabalho
    window.testAct = w => act("test", w);
    window.dock = () => {
      if (!isAdmin() || !S.cfg.test) return "";
      const v = S.view, A = S.auction, T = S.tour, b = (label, w, dis) => `<button class="btn sm" ${dis ? "disabled" : ""} onclick="testAct('${w}')">${label}</button>`;
      let acts = [];
      if (A && !A.done) acts = [b("Pular lote", "skipLot"), b("Completar leilão", "finishAuction")];
      else if (T && T.champion == null) acts = [b("Começar rodada agora", "startDay", T.dayOn), b("Terminar mapas ao vivo", "finishMap", !NET.ticker.some(x => !x.over)), b("Simular rodada", "simDay"), b("Simular até o campeão", "simAll")];
      if (!acts.length) return "";
      return `<div class="dock ${S.ui.dockOpen === false ? "min" : ""}"><button class="dock-h" onclick="S.ui.dockOpen=S.ui.dockOpen===false;render()" aria-expanded="${S.ui.dockOpen !== false}">Modo teste</button><div class="dock-b">${acts.join("")}</div></div>`;
    };
    window.vetoClock = () => {
      clearInterval(vTimer); vTimer = null;
      if (S.view !== "series" || !sCur() || sCur().maps.length) return;
      vTimer = setInterval(() => { const s = sCur(); if (!s) { clearInterval(vTimer); vTimer = null; return; } const el = document.getElementById("vtime"), d = s.veto.deadline; if (el && d) { const left = secs(d); el.textContent = left + "s"; el.classList.toggle("hot", left <= 5); } }, 250);
    };
    // relógio do lote: conta a partir do "acaba em" que o servidor manda
    setInterval(() => {
      if (S.view === "auction" && sealed()) return paintSealedTimer();
      const L = S.auction && !S.auction.done && S.auction.lot; if (!L || L.done || !L.endsAt || S.view !== "auction") return;
      const t = Math.max(0, (L.endsAt - Date.now()) / 1000), sec = Math.ceil(t);
      if (sec !== NET.lastSec) { if (sec <= 3 && sec > 0 && L.leader != null) sfx("tick"); NET.lastSec = sec; }
      L.t = t; L.total = L.total || +S.cfg.timer || 7.5; paintTimer();
    }, 100);
    // relógios na tela: contagens e caixas da partida
    setInterval(() => {
      document.querySelectorAll("[data-at]").forEach(el => { const t = secs(+el.dataset.at) + "s"; if (el.textContent !== t) el.textContent = t; });
      if (S.view !== "series" || !sCur() || !S.live) return;
      if (S.live.clutch && !S.live.clutch.reveal) updClutch();
      if (S.live.tt) updTT();
      updCards();
    }, 250);
    act("hello");
  }

  // ---------- o que eu mudo no meu time vai pro servidor ----------
  const mineOf = m => Object.fromEntries(MINE.map(k => [k, J(m[k] === undefined ? null : m[k])]));
  function sync() {
    const m = myMgr0();
    if (m && NET.base) {
      const now = mineOf(m), patch = {}; let any = false;
      for (const k of MINE) if (now[k] !== NET.base[k]) { patch[k] = JSON.parse(now[k]); NET.base[k] = now[k]; NET.pending[k] = { v: now[k], until: Date.now() + 2500 }; any = true; }
      if (any) act("mine", patch);
    }
    // quem configura a sala: regras e bots do saguão
    if (isAdmin() && !S.auction && S.mgrs) {
      const lob = J({ cfg: S.cfg, mgrs: S.mgrs.map(x => ({ uid: x.uid, cpu: x.cpu, name: x.name, color: x.color, logo: x.logo, team: x.team })) });
      if (lob !== NET.lobbySent) {
        NET.lobbySent = lob;
        const p = JSON.parse(lob); delete p.cfg.theme; delete p.cfg.mute; delete p.cfg.noCine;
        act("lobby", p);
      }
    }
  }

  // ---------- estado que chega do servidor ----------
  function applyState(msg) {
    const prev = S, first = !NET.got, off = Date.now() - msg.now;
    if (!msg.mgrs) return;
    // relógio do servidor -> relógio daqui
    const fix = o => { if (o) for (const k of ["deadline", "startAt", "dayAt", "nextAt", "reveal"]) if (o[k]) o[k] += off; };
    if (msg.tour) { fix(msg.tour); msg.tour.series.forEach(s => { fix(s); fix(s.veto); }); }
    for (const k in msg.lives) { const L = msg.lives[k]; fix(L); fix(L.clutch); fix(L.tt); fix(L.card); if (L.clutch) L.clutch.handoff = false; }
    if (msg.auction && msg.auction.deadline) msg.auction.deadline += off;
    if (msg.auction && msg.auction.reveal) msg.auction.reveal.until += off;
    if (msg.auction && msg.auction.lot && msg.auction.lot.endsAt) { const L = msg.auction.lot; L.endsAt += off; L.t = Math.max(0, (L.endsAt - Date.now()) / 1000); }

    const seatWas = NET.seat;
    NET.seat = msg.seat; NET.admin = !!msg.admin; NET.host = msg.host || ""; NET.paused = !!msg.paused; NET.people = msg.people || []; NET.mine = msg.mine; NET.ticker = msg.ticker || []; NET.code = msg.code || NET.code;
    if (msg.tour) NET.tour0 = msg.tour;
    const prevLive = prev.live;

    NET.ranking = msg.ranking || {};
    const D = { view: prev.view, cur: prev.cur, ui: prev.ui, speed: prev.speed, cfg: Object.assign({}, msg.cfg), mgrs: msg.mgrs, auction: msg.auction, tour: msg.tour, posxy: msg.posxy || undefined };
    for (const k of ["theme", "mute", "noCine"]) D.cfg[k] = prev.cfg[k];
    // minhas mudanças que ainda estão a caminho do servidor não podem "voltar"
    const mm = me() >= 0 && D.mgrs[me()];
    if (mm) {
      NET.base = mineOf(mm);
      for (const k in NET.pending) {
        const p = NET.pending[k];
        if (NET.base[k] === p.v || Date.now() > p.until) delete NET.pending[k];
        else { mm[k] = JSON.parse(p.v); NET.base[k] = p.v; }
      }
    } else NET.base = null;
    if (isAdmin() && !D.auction) NET.lobbySent = J({ cfg: (() => { const c = Object.assign({}, D.cfg); return c; })(), mgrs: D.mgrs.map(x => ({ uid: x.uid, cpu: x.cpu, name: x.name, color: x.color, logo: x.logo, team: x.team })) });

    // pra onde a tela vai: segue a fase do jogo, e puxa a pessoa pra própria partida
    const T = D.tour;
    const active = T && T.dayOn ? T.series.findIndex(s => s.rd === T.day && !s.done && (s.a === me() || s.b === me())) : -1;
    const phase = !D.auction ? "lobby" : !D.auction.done ? "auction" : "tour";
    if (first) D.view = phase === "lobby" ? "lobby" : phase === "auction" ? "auction" : "tour";
    else if (phase !== NET.phase) D.view = phase === "lobby" ? (prev.view === "lobby" ? "lobby" : "lobby") : phase;
    if (T && prev.tour !== undefined && !prev.tour && D.view === "lineup") D.view = "tour";
    if (active >= 0 && active !== NET.lastActive && !(D.view === "lineup" && D.ui.backSeries === active)) { D.view = "series"; D.cur = active; }
    NET.lastActive = active; NET.phase = phase;
    if (D.view === "series" && (D.cur == null || !T || !T.series[D.cur])) D.view = T ? "tour" : "lobby";
    if (D.view === "auction" && !D.auction) D.view = "lobby";
    if (D.view === "lineup" && !(D.auction && D.auction.done)) D.view = D.auction ? "auction" : "lobby";
    if (!D.auction) D.ui.backSeries = null;
    NET.got = true;

    // posições dos bonecos: calculadas aqui, a partir do mesmo estado em todo navegador
    S = D; NET.lives = msg.lives || {};
    for (const k in NET.lives) positions(NET.lives[k]);
    S.live = pickLive();
    if (first || seatWas !== NET.seat) { if (me() >= 0) { S.ui.bidAs = me(); S.ui.lineupOf = me(); } }
    if (S.ui.lineupOf == null || !S.mgrs[S.ui.lineupOf]) S.ui.lineupOf = Math.max(0, me());
    S.ui.bidAs = me() >= 0 ? me() : 0;
    if (S.ui.profileOf != null && !S.mgrs[S.ui.profileOf]) S.ui.profileOf = null;
    if (first || prev.view !== S.view || prev.cur !== S.cur) watch();
    const prevS = Object.assign({}, prev, { live: prevLive });
    const L = S.live, newLive = !!(L && !L.over && (!prevLive || prevLive.si !== L.si || prevLive.mi !== L.mi));
    paint(prevS, first);
    effects(prevS, first, newLive);
  }
  function positions(L) {
    const c0 = NET.posC[L.si], live = S.live; S.live = L;
    try {
      if (!L.rd) { L.pos = c0 ? c0.pos : {}; return; }
      const key = L.mi + "#" + L.rd.n, target = L.ev;
      let c = c0 && c0.key === key && c0.ev <= target ? c0 : null;
      if (!c) { initPositions(L); c = NET.posC[L.si] = { key, ev: -1, pos: L.pos }; }
      L.pos = c.pos;
      for (let e = c.ev + 1; e <= target; e++) { L.ev = e; applyEvent(L); }
      L.ev = target; c.ev = target; c.flash = L.flash; L.flash = c.flash;
    } catch (e) { L.pos = L.pos || {}; } finally { S.live = live; }
  }

  const sigOf = () => J([S.view, S.cur, S.cfg, S.mgrs, S.tour, S.auction && S.auction.done, S.posxy, !!S.live, S.live && S.live.over, S.live && S.live.si, NET.admin, NET.seat]);
  function paint(prev, first) {
    const A = S.auction, pA = prev.auction;
    if (!first && S.view === "auction" && prev.view === "auction" && A && pA && A.done === pA.done && document.getElementById("stage")) {
      const k = x => x.mode === "sealed" ? x.round + "#" + !!x.reveal + "#" + J((x.bids || {})[me()] || null) : x.lot ? x.lot.name + "#" + x.idx : "";
      if (k(A) !== k(pA)) paintStage(); else paintDyn();
      decorateAuction(); return bar();
    }
    const L = S.live, pL = prev.live;
    if (!first && S.view === "series" && prev.view === "series" && S.cur === prev.cur && L && pL && !L.over && !pL.over && L.si === S.cur && pL.si === L.si && document.getElementById("radar")) {
      updLive(); updClutch(); if (typeof animKick === "function") animKick(); return bar();
    }
    const sig = sigOf();
    if (!first && sig === NET.sig) return bar();
    NET.sig = sig;
    const changedView = prev.view !== S.view || prev.cur !== S.cur;
    safeRender();
    if (first || changedView) { cam(); window.scrollTo(0, 0); }
  }

  // sons e animações que no jogo local saem de quem calcula a partida
  function effects(prev, first, newLive) {
    if (first) return;
    if (S.view === "auction" && S.auction && prev.auction && S.auction.reveal && !prev.auction.reveal) sfx(S.auction.reveal.res.some(r => r.i === me()) ? "gavel" : "bid");
    const L = S.auction && S.auction.lot, P = prev.auction && prev.auction.lot;
    if (L && S.view === "auction") {
      if (P && P.name === L.name) {
        if (L.leader != null && (L.price !== P.price || L.leader !== P.leader)) { sfx(L.leader === me() ? "mybid" : "bid"); bump(); }
        if (L.done && !P.done) { sfx(L.leader != null ? "gavel" : "nobid"); anim(document.querySelector(".hcard"), "shake"); }
      }
    }
    const v = S.live, w = prev.live;
    if (newLive && S.view === "series" && v.si === S.cur) {
      const s = curS(), map = v.m.map;
      cine(`<div class="mi-art">${mapArt(map)}</div><div class="mapintro m-${map}"><span class="kicker">Mapa ${v.mi + 1} • ${s.fmt.toUpperCase()}</span><h2>${map}</h2><p>${esc(mgr(s.a).name)} × ${esc(mgr(s.b).name)}</p></div>`, 2300);
    }
    if (v && w && S.view === "series" && v.si === S.cur && v.si === w.si && v.mi === w.mi) {
      if (v.rd && (!w.rd || w.rd.n !== v.rd.n)) { roundCard(v.rd); sfx("round"); }
      else if (v.rd && w.rd && v.ev > w.ev && v.rd.feed[v.ev] && v.rd.feed[v.ev].k) sfx("kill");
      if (v.clutch && !w.clutch) sfx("clutch");
      if (v.over && !w.over) {
        const s = curS(), win = v.m.winner ? s.b : s.a; sfx("win");
        cine(`${burst(28)}<div class="stamp">${emblem(win, 110)}<b>${esc(mgr(win).name)}</b><span>vence ${v.m.map} por ${Math.max(...v.m.score)}–${Math.min(...v.m.score)}</span></div>`, 2200, `--c:${col(win)}`);
      }
    }
  }

  // ---------- esconde/desativa o que não é seu e mostra os relógios da sala ----------
  const q = s => document.querySelectorAll(s);
  const off = el => { el.disabled = true; el.classList.add("net-off"); };
  function decorateAuction() { if (S.view === "auction" && me() < 0) q("#btns button, #bidc, #passb, #bidv, .sact").forEach(off); q("[onclick^=\"togglePauseA\"]").forEach(b => b.remove()); }
  function decorate() {
    const mineI = me(), adm = isAdmin();
    q("#spdtop").forEach(d => d.remove());
    if (!adm) q(".lb-test").forEach(d => d.remove());
    if (S.view === "lobby") {
      const started = !!S.auction;
      q(".lb-mgr").forEach((row, i) => {
        const m = S.mgrs[i]; if (!m) return;
        const editable = !started && (i === mineI || (adm && m.cpu));
        if (!editable) row.querySelectorAll("button,input").forEach(off);
        const kind = row.querySelector(".lb-kind");
        if (kind) { off(kind); kind.textContent = i === mineI ? "Você" : m.cpu ? "Bot" : m.net ? "Amigo" : "Offline"; }
        const x = row.querySelector(".lb-x"); if (x && !(adm && m.cpu)) x.remove();
        if (i === mineI && !started) row.querySelectorAll(".lb-emb").forEach(b => { b.disabled = false; b.classList.remove("net-off"); });
      });
      q(".lb-add button").forEach(b => { if (b.textContent.includes("Humano") || !adm) b.remove(); });
      if (adm && !started && !document.getElementById("spectog")) { const add = document.querySelector(".lb-add") || document.querySelector(".lb-mgrs"); if (add) { const b = document.createElement("button"); b.id = "spectog"; b.className = "ui-btn"; b.textContent = mineI < 0 ? "Jogar também" : "Só assistir"; b.onclick = () => setSpectate(mineI >= 0); add.appendChild(b); } }
      q(".lb-note").forEach(p => p.textContent = "Cada amigo entra pelo link da sala, no próprio computador ou celular. Bots dão lance sozinhos e pagam mais pelo que falta no time deles.");
      const grid = document.querySelector(".lb-grid"); if (grid && !document.querySelector(".rank")) { const rh = rankingHtml(); if (rh) grid.insertAdjacentHTML("afterend", rh); }
      const rules = document.getElementById("regras");
      if (rules && !document.getElementById("spdrule")) {
        const d = document.createElement("div"); d.id = "spdrule"; d.className = "lb-rule";
        d.innerHTML = `<div class="lb-rule-h"><span>Velocidade das partidas</span>${chips("speed", S.cfg.test ? { 1: "1x", 2: "2x", 4: "4x" } : { 1: "1x", 2: "2x" }, S.cfg.speed || 1, "setCfg")}</div><p>Todas as partidas da rodada acontecem ao mesmo tempo, nessa velocidade.</p>`;
        const tt = rules.querySelector(".lb-test"); tt ? rules.insertBefore(d, tt) : rules.appendChild(d);
      }
      if (!adm || started) rules && rules.querySelectorAll("button,input").forEach(off);
      if (!adm) {
        const cta = document.querySelector(".lb-cta");
        const who = (S.mgrs.find((m, i) => i !== mineI && !m.cpu) || {}).name;
        if (cta && !started) cta.innerHTML = `<button class="ui-btn" onclick="openGuide('jogar')">Guia do jogo</button><span class="mut">Esperando ${esc(NET.adminName || who || "quem criou a sala")} começar o leilão</span>`;
        if (cta && started) cta.querySelectorAll("button").forEach(b => { if (!b.textContent.includes("Voltar")) b.remove(); });
      }
    }
    decorateAuction();
    if (S.view === "lineup") {
      const i = S.ui.lineupOf ?? 0;
      if (i !== mineI) q("main select, main .pmark, main .prow2 button, main .benchp, main .capbtn, main .tacgrid button, main button[onclick^=\"autoPlan\"], main button[onclick^=\"copyPlan\"], main button[onclick^=\"setWeapon\"], main button[onclick^=\"benchClick\"]").forEach(off);
      q("main input[onchange*=\"freeDrag\"], main button[onclick^=\"resetPosxy\"]").forEach(off);
    }
    if (S.view === "tour" && S.tour) decorateTour(mineI, adm);
    if (S.view === "series" && S.tour && S.cur != null) decorateSeries(mineI);
    bar();
  }
  function rankingHtml() {
    const list = Object.values(NET.ranking || {}).sort((a, b) => b.pts - a.pts || b.titles - a.titles); if (!list.length) return "";
    return `<section class="panel rank"><div class="ph"><h3>Ranking da sala</h3><span class="mut">soma de todos os Majors</span></div><ol>${list.map((r, k) => `<li><span class="num">${k + 1}</span><b>${esc(r.name)}</b><em>${r.titles ? "🏆︎ " + r.titles + " · " : ""}${r.majors} Major${r.majors === 1 ? "" : "s"} · ${r.preds} palpite${r.preds === 1 ? "" : "s"} certo${r.preds === 1 ? "" : "s"}</em><strong class="num">${r.pts}</strong></li>`).join("")}</ol></section>`;
  }
  function decorateTour(mineI, adm) {
    const T = S.tour;
    if (T.champion != null) { const pod = document.querySelector("main .rmpod"); if (pod && !document.querySelector("main .rank")) pod.insertAdjacentHTML("afterend", rankingHtml()); }
    q("main .match").forEach((row, k) => {
      const s = T.series[k]; if (!s) return;
      const live = NET.ticker.find(x => x.si === k), box = row.querySelector(".mact"); if (!box) return;
      const tag = row.querySelector(".mmeta"); if (tag && !tag.querySelector(".rdtag")) tag.insertAdjacentHTML("beforeend", `<span class="tag rdtag">Rodada ${s.rd + 1}</span>`);
      const u = myMgr0() && myMgr0().uid, pr = u && T.preds && T.preds[u] && T.preds[u][k], notMine = s.a !== mineI && s.b !== mineI;
      const open = notMine && !s.done && !NET.lives[k] && !s.maps.some(M => M.res) && !NET.ticker.some(x => x.si === k);
      if (pr != null || open) { const pb = row.querySelector(".mpred") || (() => { const d = document.createElement("div"); d.className = "mpred"; row.appendChild(d); return d; })();
        pb.innerHTML = open ? `<span>Palpite</span>${[s.a, s.b].map(w => `<button class="${pr === w ? "on" : ""}" onclick="predict(${k},${w})">${esc(mgr(w).name)}</button>`).join("")}` : `<span>Seu palpite: <b>${esc(mgr(pr).name)}</b>${s.done ? (s.winner === pr ? " ✓ acertou" : " × errou") : ""}</span>`; }
      if (s.done) box.innerHTML = `<button class="btn sm" onclick="openSeries(${k})">Ver</button>`;
      else if (s.rd === T.day && T.dayOn) box.innerHTML = `<button class="btn ${s.a === mineI || s.b === mineI ? "pri" : "dark"} sm" onclick="openSeries(${k})">${s.a === mineI || s.b === mineI ? "Jogar" : live ? `Assistir · ${live.score[0]}–${live.score[1]}` : "Assistir"}</button>`;
      else box.innerHTML = `<span class="mut small">${s.rd === T.day ? "começa em " + cd(T.dayAt) : "Rodada " + (s.rd + 1)}</span>`;
    });
    if (!adm) q("main .row.center button").forEach(b => b.remove());
    if (NET.paused) { const w = document.querySelector("main .wrap"); if (w && !document.querySelector(".netpause")) w.insertAdjacentHTML("afterbegin", `<div class="panel netpause"><b>Sala pausada pelo host</b><span class="mut">Tudo volta de onde parou quando ele retomar.</span></div>`); }
    const wrap = document.querySelector("main .wrap"); if (!wrap || T.champion != null) return;
    const day = T.series.filter(s => s.rd === T.day), mineIn = day.find(s => s.a === mineI || s.b === mineI);
    const total = Math.max(...T.series.map(s => s.rd)) + 1, stage = day[0] ? day[0].stage : "";
    let html;
    const tot = T.swiss ? T.swiss.total : total;
    if (!T.dayOn) html = `<div><span class="kicker">${esc(stage)} · rodada ${T.day + 1}${stage === "Grupo" ? " de " + tot : ""}</span><h3>Começa em ${cd(T.dayAt)}</h3><p class="mut">${mineIn ? "Ajuste a escalação enquanto isso. Quando todo mundo da rodada estiver pronto, ela começa na hora." : "Você folga nesta rodada e pode assistir as partidas."}</p></div><div class="row" style="gap:8px">${mineIn ? `<button class="btn sm" onclick="go('lineup')">Escalação</button><button class="btn pri" ${NET.dayOk === T.day ? "disabled" : ""} onclick="dayReady()">${NET.dayOk === T.day ? "Pronto ✓" : "Estou pronto"}</button>` : ""}</div>`;
    else html = `<div><span class="kicker">${esc(stage)} · rodada ${T.day + 1} ao vivo</span><h3>${day.filter(s => !s.done).length} de ${day.length} séries em jogo</h3><p class="mut">Todas as partidas da rodada acontecem ao mesmo tempo.</p></div>${mineIn && !mineIn.done ? `<button class="btn pri" onclick="openSeries(${T.series.indexOf(mineIn)})">Ir pra minha partida</button>` : ""}`;
    wrap.insertAdjacentHTML("afterbegin", `<div class="panel row between netday">${html}</div>`);
  }
  function decorateSeries(mineI) {
    const s = curS(), inIt = s.a === mineI || s.b === mineI, T = S.tour;
    q("main button[onclick^=\"editPlan\"]").forEach(b => { if (!b.getAttribute("onclick").startsWith(`editPlan(${mineI},`)) (b.closest(".rr2-p") || b).remove(); });
    q("main button[onclick^=\"autoVeto\"], main button[onclick^=\"simSeries\"]").forEach(b => b.remove());
    if (!s.maps.length) {
      const seq = vetoSeq(s.fmt), step = seq[s.veto.step], turn = step ? (step[0] ? s.b : s.a) : -2;
      if (turn !== mineI) {
        q("main .vc").forEach(b => { b.disabled = true; b.classList.remove("can", "sug"); }); q("main .vx-coach, main .vb.sugb").forEach(x => x.remove());
        const t = document.getElementById("vtime"); if (t) t.remove();
        q("main .vt span").forEach(x => { if (x.textContent === "sua vez") x.textContent = "escolhendo…"; });
      }
      if (s.rd !== T.day || !T.dayOn) q("main .vc").forEach(off);
    }
    const L = S.live, go = document.querySelector("main .rr2-go");
    if (go && !(L && L.si === S.cur)) {
      if (s.rd !== T.day || !T.dayOn) { go.outerHTML = `<p class="rr2-fav">${s.rd === T.day ? "A rodada começa em " + cd(T.dayAt) : "Rodada " + (s.rd + 1) + ": ainda não chegou."}</p>`; }
      else if (!inIt) { go.disabled = true; go.innerHTML = s.startAt ? `Começa em ${cd(s.startAt)}` : "Aguardando"; }
      else { const ok = NET.readyS[S.cur] && s.ready && Object.keys(s.ready).length; go.innerHTML = (ok ? "Pronto ✓ · " : "Estou pronto · ") + (s.startAt ? `começa em ${cd(s.startAt)}` : ""); if (ok) go.disabled = true; }
    }
    const nx = document.querySelector("main .champ button[onclick^=\"nextAfterLive\"]");
    if (nx && L && L.over) {
      if (!inIt) nx.textContent = "Voltar ao Major";
      else if (L.nextAt) { const k = L.si + "#" + L.mi; nx.innerHTML = (NET.nextOk === k ? "Pronto ✓ · " : (s.done ? "Fechar · " : "Próximo mapa · ")) + cd(L.nextAt); if (NET.nextOk === k) nx.disabled = true; }
    }
  }

  // barra da sala: código, link, placares ao vivo
  function bar() {
    if (!NET.role) return;
    let el = document.getElementById("netbar");
    if (!el) {
      el = document.createElement("div"); el.id = "netbar"; document.body.appendChild(el);
      el.addEventListener("click", e => {
        const t = e.target.closest("[data-a]"); if (!t) return; const a = t.dataset.a;
        if (a === "copy") copy(location.origin + "/?sala=" + NET.code, "Link copiado. Manda pros amigos.");
        if (a === "me") copy(location.origin + "/?sala=" + NET.code + "&t=" + NET.token, "Seu link pessoal foi copiado. Abra em outro aparelho pra continuar com o seu time. Não mande pra ninguém.");
        if (a === "min") el.classList.toggle("min");
        if (a === "host") hostMenu();
        if (a === "watch") openSeries(+t.dataset.k);
        if (a === "out" && confirm(S.auction ? "Sair da sala? Seu time continua no jogo e você volta pelo mesmo link." : "Sair da sala?")) {
          if (!S.auction) act("leave");
          NET.role = null; try { sessionStorage.removeItem("mda-auto"); } catch (x) { }
          setTimeout(() => location.href = location.pathname, 150);
        }
      });
    }
    document.body.classList.toggle("netspec", me() < 0);
    const n = S.mgrs ? S.mgrs.filter(m => m.net).length : 0;
    const tick = S.tour && NET.ticker.length ? `<span class="nb-tick">${NET.ticker.map(x => { const s = S.tour.series[x.si]; if (!s) return ""; return `<button data-a="watch" data-k="${x.si}" title="Assistir">${esc(mgr(s.a).name)} <b>${x.score[0]}–${x.score[1]}</b> ${esc(mgr(s.b).name)}${x.over ? " ✓" : ""}</button>`; }).join("")}</span>` : "";
    const html = `<button data-a="min" class="nb-code" title="Recolher">Sala <b>${esc(NET.code || "…")}</b></button><span class="nb-x">${NET.paused ? `<em>Pausado pelo host</em>` : ""}${isAdmin() ? `<button data-a="host" class="nb-host">Host</button>` : `<span class="nb-hn">host: ${esc(NET.host)}</span>`}${NET.status ? `<em>${esc(NET.status)}</em>` : `<span>${me() < 0 ? "assistindo · " : ""}${n} online</span>`}${tick}<button data-a="copy">Convidar</button>${me() >= 0 ? `<button data-a="me" title="Pra continuar com seu time em outro aparelho">Meu link</button>` : ""}<button data-a="out">Sair</button></span>`;
    if (el._h !== html) el.innerHTML = el._h = html;
  }
  // painel do host: tudo que é da sala passa por aqui
  function hostMenu() {
    document.getElementById("hostmenu")?.remove();
    const T = S.tour, A = S.auction, live = NET.ticker.some(x => !x.over), sp = +S.cfg.speed || 1;
    const b = (cmd, label, arg, dis) => `<button data-c="${cmd}" ${arg != null ? `data-g="${esc(String(arg))}"` : ""} ${dis ? "disabled" : ""}>${label}</button>`;
    const ppl = NET.people.filter(p => p.tok);
    const el = document.createElement("div"); el.id = "hostmenu"; el.className = "netmenu";
    el.innerHTML = `<div class="nm-box hm"><b>Comandos do host</b><p>Só você vê isto. Os outros jogam o próprio time.</p>
      <div class="hm-g"><small>Sala</small>${NET.paused ? b("resume", "▶ Retomar") : b("pause", "❚❚ Pausar tudo")}${[1, 2, 4].map(v => b("speed", v + "x" + (sp === v ? " ✓" : ""), v)).join("")}</div>
      ${A && !A.done ? `<div class="hm-g"><small>Leilão</small>${b("skipLot", "Fechar esta rodada")}${b("finishAuction", "Completar leilão")}</div>` : ""}
      ${T && T.champion == null ? `<div class="hm-g"><small>Major</small>${b("startDay", "Começar rodada agora", null, T.dayOn)}${b("autoVeto", "Vetar automático", null, !T.dayOn)}${b("startMaps", "Começar partidas agora", null, !T.dayOn)}${b("finishMaps", "Terminar mapas ao vivo", null, !live)}${b("nextMaps", "Pular telas de resultado")}${b("simDay", "Simular rodada")}</div>` : ""}
      ${ppl.length ? `<div class="hm-g"><small>Jogadores</small>${ppl.map(p => `<span class="hm-p">${esc(p.name)}${b("transfer", "Passar host", p.tok)}${b("kick", "Tirar da sala", p.tok)}</span>`).join("")}</div>` : ""}
      <button data-x="1" class="nm-x">Fechar</button></div>`;
    el.addEventListener("pointerdown", e => { el._dn = e.target; });
    el.addEventListener("click", e => {
      const t = e.target.closest("[data-c]");
      if (t) { const cmd = t.dataset.c, arg = t.dataset.g;
        if ((cmd === "kick" || cmd === "transfer") && !confirm(cmd === "kick" ? "Tirar essa pessoa da sala? O time dela fica com o bot." : "Passar o host? Você vira jogador comum.")) return;
        act("host", { cmd, arg: cmd === "speed" ? +arg : arg }); el.remove(); return; }
      if (e.target.dataset.x || (e.target === el && el._dn === el)) el.remove();
    });
    document.body.appendChild(el);
  }
  function copy(text, ok) { (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(() => toast(ok), () => prompt("Copie:", text)); }

  // ---------- tela de entrada (é também a landing do jogo) ----------
  function entry(err) {
    let el = document.getElementById("netentry");
    if (!el) { el = document.createElement("div"); el.id = "netentry"; document.body.appendChild(el); }
    el.className = "";
    const last = read("mda-last"), params = new URLSearchParams(location.search);
    const inviteCode = (params.get("sala") || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 5);
    const back = last && read(tokKey(last.code)) ? last : null;
    const known = inviteCode && read(tokKey(inviteCode));
    const nm = esc(NET.name || read("mda-name") || ""), pw = esc(NET.senha || "");
    const askPw = !!pw || /senha/i.test(err || "");
    const star = (typeof PBY !== "undefined" && PBY.ZywOo) || null;
    const starImg = typeof PIMG !== "undefined" && PIMG.ZywOo;
    el.innerHTML = `<div class="ln">
      <header class="ln-top"><span class="ln-logo"><i aria-hidden="true"></i>Major dos Amigos</span><span class="ln-meta">Leilão de CS2 · 2 a 8 técnicos</span></header>
      <section class="ln-hero">
        <div class="ln-copy">
          <p class="ln-eyebrow">${inviteCode ? `Convite pra sala <b>${inviteCode}</b>` : "Leilão · veto · Major ao vivo"}</p>
          <h1>Monte seu time.<br><span>Ganhe o Major da sala.</span></h1>
          <p class="ln-lead">Todos com o mesmo dinheiro, os pros reais da HLTV e uma decisão secreta a cada round. Joga no navegador, com os amigos, numa noite.</p>
          <form class="ln-form" onsubmit="return false" novalidate>
            ${err ? `<p class="ln-err" role="alert">${esc(err)}</p>` : ""}
            <div class="ln-fields">
              <label class="ln-f"><span>Seu nome</span><input id="ne-name" maxlength="18" value="${nm}" autocomplete="nickname" placeholder="Como te chamam" enterkeyhint="go"></label>
              <label class="ln-f"><span>Código da sala <small>opcional</small></span><input id="ne-code" maxlength="5" value="${inviteCode}" placeholder="ABC12" autocapitalize="characters" autocomplete="off" spellcheck="false" enterkeyhint="go"
                oninput="this.value=this.value.toUpperCase().replace(/[^A-Z0-9]/g,'');const b=document.getElementById('ne-go');b.textContent=this.value.length===5?'Entrar na sala '+this.value:'Criar sala'"></label>
            </div>
            <details class="ln-pw" ${askPw ? "open" : ""}><summary>Senha</summary>
              <label class="ln-f"><span>Senha da sala <small>quem cria escolhe; amigos digitam pra entrar</small></span><input id="ne-spw" type="password" value="${esc(NET.salaPw || "")}" autocomplete="off" placeholder="opcional"></label>
              <label class="ln-f"><span>Senha do servidor <small>só se quem hospeda configurou</small></span><input id="ne-pw" type="password" value="${pw}" autocomplete="current-password" placeholder="••••••"></label></details>
            <div class="ln-actions">
              <button type="submit" id="ne-go" data-a="go" class="ln-btn pri">${inviteCode ? (known ? "Voltar pra sala " : "Entrar na sala ") + inviteCode : "Criar sala"}</button>
              ${back && back.code !== inviteCode ? `<button type="button" data-a="resume" class="ln-btn">Voltar pra sala ${esc(back.code)}</button>` : ""}
              ${inviteCode ? `<button type="button" data-a="create" class="ln-btn">Criar outra sala</button>` : ""}
            </div>
            <p class="ln-hint">Sem código, você cria a sala e manda o link pros amigos. <button type="button" data-a="local" class="ln-link">Jogar só neste aparelho</button></p>
          </form>
        </div>
        <figure class="ln-art" aria-hidden="true">
          <img class="ln-map" src="/img/maps/Inferno.jpg" alt="">
          ${star ? `<div class="ln-lot"><div class="ln-lot-top"><span>Lote 07</span><span class="ln-live">ao vivo</span></div>
            <div class="ln-lot-p">${starImg ? `<img src="${starImg}" alt="">` : ""}<div><b>${star.name}</b><small>${star.role} · ${star.cc}</small></div></div>
            <div class="ln-lot-stats"><span><small>Rating</small>${star.rating.toFixed(2)}</span><span><small>K/D</small>${star.kd.toFixed(2)}</span><span><small>Nota</small>${star.ovr}</span></div>
            <div class="ln-lot-bid"><small>Lance atual</small><b id="ln-price">$12</b><span id="ln-who">3 técnicos disputando</span><i class="ln-lot-bar"><b id="ln-bar"></b></i></div><div class="ln-sold" id="ln-sold"></div></div>` : ""}
        </figure>
      </section>
      <section class="ln-flow" aria-label="Como é uma noite de Major">
        <div><em>2<span>min</span></em><b>Leilão relâmpago</b><small>Seis jogadores por rodada. Cada técnico escolhe um e dá um lance secreto. O maior leva.</small></div>
        <div><em>6<span>s</span></em><b>Uma carta por round</b><small>Rush, exec ou default no TR; stack ou retake no CT. Quem lê o outro ganha o round.</small></div>
        <div><em>~30<span>min</span></em><b>Major suíço</b><small>Três rodadas, todas as partidas ao mesmo tempo, semi e final. Quem folga palpita.</small></div>
      </section>
    </div>`;
    demoLot();
    el.onclick = e => {
      const btn = e.target.closest("[data-a]"); if (!btn) return;
      let a = btn.dataset.a;
      e.preventDefault();
      if (a === "local") { el.remove(); history.replaceState(null, "", location.pathname); if (S.auction && !S.auction.done) startAuctionTimer(); return; }
      NET.name = clean(document.getElementById("ne-name").value);
      NET.senha = document.getElementById("ne-pw").value; NET.salaPw = document.getElementById("ne-spw").value.slice(0, 40);
      const code = document.getElementById("ne-code").value.toUpperCase().replace(/[^A-Z0-9]/g, "");
      if (a === "go") a = code.length === 5 ? "join" : "create";
      const target = a === "resume" ? back.code : code;
      const tok = a !== "create" && read(tokKey(target));
      if (!tok && !NET.name) return entry("Digite seu nome.");
      if (a === "join" && code.length !== 5) return entry("O código da sala tem 5 caracteres.");
      if (a === "create" && code && code.length !== 5 && btn.dataset.a === "go") return entry("O código da sala tem 5 caracteres. Pra criar uma sala nova, deixe o código vazio.");
      if (NET.name) store("mda-name", NET.name);
      if (a === "create") begin({ creating: true, code: "", token: "" });
      else begin({ creating: false, code: target, token: tok || "" });
      btn.disabled = true; btn.textContent = "Conectando…";
    };
  }
  // o lote da tela de entrada é um leilão de mentira rodando: lances chegam, o relógio corre, "vendido"
  function demoLot() {
    clearInterval(NET.demoT);
    const who = ["Gla1ve Bot", "Karrigan Bot", "Zonic Bot"], cols = ["#4da3ff", "#ff5d8f", "#3ddc97"];
    let price = 12, t = 1, k = 0, sold = 0;
    NET.demoT = setInterval(() => {
      const p = document.getElementById("ln-price"); if (!p) return clearInterval(NET.demoT);
      const w = document.getElementById("ln-who"), bar = document.getElementById("ln-bar"), st = document.getElementById("ln-sold");
      if (sold) { if (--sold === 0) { price = 8 + Math.floor(Math.random() * 6); t = 1; st.className = "ln-sold"; st.innerHTML = ""; p.textContent = "$" + price; } return; }
      t -= 0.06 + Math.random() * 0.05;
      if (t > 0.12 && Math.random() < 0.45) { price += 1 + Math.floor(Math.random() * 3); k = Math.floor(Math.random() * 3); t = Math.max(t, 0.55); p.textContent = "$" + price; p.classList.remove("bump"); void p.offsetWidth; p.classList.add("bump"); w.innerHTML = `<i style="background:${cols[k]}"></i>${who[k]} lidera`; }
      bar.style.width = Math.max(0, t) * 100 + "%";
      if (t <= 0) { sold = 4; st.className = "ln-sold on"; st.style.setProperty("--c", cols[k]); st.innerHTML = `<b>Vendido</b><span>${who[k]} · ${price}</span>`; }
    }, 420);
  }
  const clean = s => String(s || "").replace(/[<>"'`\\&]/g, "").trim().slice(0, 18);
  function begin(opts) {
    if (NET.ws) NET.ws.onclose = null;
    Object.assign(NET, opts, { role: "connecting", retry: 0 });
    try { sessionStorage.setItem("mda-senha", NET.senha); } catch (e) { }
    connect();
  }

  window.addEventListener("DOMContentLoaded", () => {
    if (location.protocol === "file:") return;
    stopAuction(); // nada anda enquanto a pessoa não escolhe como jogar
    const params = new URLSearchParams(location.search), t = params.get("t"), sala = (params.get("sala") || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 5);
    // link pessoal (?sala=X&t=...): guarda o acesso e tira da barra de endereço
    if (t && sala) { store(tokKey(sala), t.slice(0, 40)); history.replaceState(null, "", location.pathname + "?sala=" + sala); }
    const err = sessionStorage.getItem("mda-err"); sessionStorage.removeItem("mda-err");
    let auto = null; try { auto = JSON.parse(sessionStorage.getItem("mda-auto")); } catch (e) { }
    NET.senha = sessionStorage.getItem("mda-senha") || "";
    if (err) { sessionStorage.removeItem("mda-auto"); return entry(err); }
    // F5 no meio do jogo, ou link pessoal: volta sozinho pra sala, sem mostrar a tela de entrada
    const code = (auto && auto.code) || (t && sala);
    if (code && read(tokKey(code))) {
      const el = document.createElement("div"); el.id = "netentry"; el.className = "netback";
      el.innerHTML = `<div class="nb-wait"><i aria-hidden="true"></i><span>Voltando pra sala <b>${esc(code)}</b>…</span></div>`;
      document.body.appendChild(el);
      begin({ creating: false, code, token: read(tokKey(code)) });
    } else entry();
  });
})();
