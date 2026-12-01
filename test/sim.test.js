// Campeonato inteiro com o relógio acelerado, sem navegador: `npm test`.
// 3 humanos (um cai, um fica parado) + bots. Confere que tudo anda sozinho até o campeão.
const assert = require("assert");
const R0 = require("../server/engine");
let now = Date.now(); const start = now;
R0._ctx.performance = { now: () => now - start }; R0._ctx.Date = { now: () => now };

const R = { S: R0.newState("Ana"), online: new Set() };
const ana = R.S.mgrs[0].uid, bia = R0.addHuman(R, "Bia"), caio = R0.addHuman(R, "Caio");
R0.lobby(R, { cfg: { groupFmt: "md1", finalFmt: "md3", speed: 2 }, mgrs: [...R.S.mgrs, { name: "Extra Bot", cpu: true, color: 6 }] });
assert.strictEqual(R.S.mgrs.length, 7, "saguão aceita bot novo do admin");
R0.lobby(R, { mgrs: R.S.mgrs.filter(m => m.uid !== ana).map(m => m.uid === bia ? { uid: bia, cpu: false, name: "Hackeada", color: 3 } : m) });
assert.ok(R.S.mgrs.some(m => m.uid === ana) && R.S.mgrs.find(m => m.uid === bia).name === "Bia", "admin não renomeia nem remove humano");
R0.act(R, bia, "mine", { name: "Bia2" }, now);
assert.strictEqual(R.S.mgrs.find(m => m.uid === bia).name, "Bia2", "cada um muda o próprio nome");
R.online = new Set([ana, bia]); // Caio caiu; Bia fica parada
R0.startAuction(R, now);

let steps = 0, maxLive = 0, sawHidden = false, sawCut = false, sealedSeen = 0, auctionEnd = 0, cardsPlayed = 0;
while (steps++ < 400000) {
  now += 50;
  const A = R.S.auction;
  if (A && !A.done && A.lot && steps % 37 === 0) R0.act(R, ana, "bid", (A.lot.price || 0) + 1, now);
  if (A && !A.done && A.mode === "sealed" && !A.reveal && A.show.length && steps % 20 === 0) {
    const n = A.show[steps % A.show.length]; R0.act(R, ana, "sbid", { n, v: 2 }, now); sealedSeen++;
    const vb = R0.view(R, bia, -1).auction; assert.ok(!vb.bids[R.S.mgrs.findIndex(m => m.uid === ana)], "lance secreto da Ana não aparece pra Bia");
  }
  if (R.S.tour) { R0.act(R, ana, "ready", 1, now); R0.act(R, ana, "start", 1, now); R0.act(R, ana, "next", 1, now);
    for (const k in R.S.lives) { const L = R.S.lives[k], s = R.S.tour.series[k], ia = R.S.mgrs.findIndex(m => m.uid === ana), t = [s.a, s.b].indexOf(ia);
      if (L.card && t >= 0 && !L.card.picks[t]) { R0.act(R, ana, "card", L.card.sides[t] === "T" ? "execB" : "stackA", now); cardsPlayed++;
        const other = R.S.mgrs[[s.a, s.b][1 - t]].uid, vo = R0.view(R, other, +k).lives[k]; assert.ok(!vo || !vo.card || !vo.card.picks[t], "carta da Ana fica escondida do adversário"); } } }
  R0.tick(R, now);
  if (!auctionEnd && R.S.auction && R.S.auction.done) auctionEnd = now;
  if (R.S.tour) {
    maxLive = Math.max(maxLive, Object.values(R.S.lives).filter(L => !L.over).length);
    if (!sawHidden && Object.keys(R.S.lives).length) {
      const v = R0.view(R, bia, -1), iAna = R.S.mgrs.findIndex(m => m.uid === ana);
      assert.strictEqual(v.mgrs[iAna].tac.T, "default", "tática dos outros vai mascarada");
      assert.ok(!v.auction.lot, "sem lote ao vivo depois do leilão");
      sawHidden = true;
    }
    for (const k in R.S.lives) { const L = R.S.lives[k]; if (!sawCut && L.rd && !L.end && L.ev >= 0 && L.ev < L.rd.feed.length - 1) {
      const s = R.S.tour.series[k], who = R.S.mgrs[s.a].uid, v = R0.view(R, who, +k).lives[k];
      assert.strictEqual(v.rd.winner, null, "vencedor do round só aparece quando ele termina");
      assert.strictEqual(v.rd.feed.length, L.ev + 1, "só vão as kills que já passaram na tela");
      assert.deepStrictEqual(v.m.score, L.pre[0], "placar de antes do round");
      sawCut = true; } }
    if (R.S.tour.champion != null) break;
  }
}
const T = R.S.tour;
assert.ok(T && T.champion != null, "o Major termina com campeão mesmo com gente fora");
assert.ok(R.S.mgrs.every(m => m.roster.length === 7), "todo time completo no leilão");
assert.ok(maxLive >= 2, "partidas da rodada acontecem ao mesmo tempo (vi " + maxLive + ")");
const t3 = T.series.find(s => s.stage === "3º lugar"), fin = T.series.find(s => s.stage === "Final");
assert.ok(t3 && t3.done && t3.rd === fin.rd, "disputa de 3º lugar acontece junto com a final");
assert.ok(sawCut, "conferiu um round no meio");
assert.ok(sealedSeen > 0, "leilão relâmpago recebeu lances");
assert.ok(cardsPlayed > 10, "Ana jogou cartas nos rounds (" + cardsPlayed + ")");
const withCards = T.series.flatMap(s => s.maps).filter(M => M.res).length; assert.ok(withCards > 0);
assert.ok(auctionEnd - start < 6 * 60000, "leilão relâmpago termina rápido (" + ((auctionEnd - start) / 60000).toFixed(1) + " min)");
const grp = T.series.filter(s => s.stage === "Grupo"), pairs = grp.map(s => [s.a, s.b].sort().join("-"));
assert.strictEqual(grp.length, 9, "suíço: 3 rodadas de 3 séries com 7 times");
assert.strictEqual(new Set(pairs).size, pairs.length, "suíço: ninguém repete adversário");
R0.tick(R, now + 1000);
const rk = R.S.ranking || {}; assert.ok(rk[ana] && rk[ana].majors === 1, "ranking da sala conta o Major de cada humano");
const v = R0.view(R, bia, -1);
assert.ok(!JSON.stringify(v).includes('"val"'), "limite dos bots nunca vai pro navegador");
console.log(`ok: leilão em ${((auctionEnd - start) / 60000).toFixed(1)} min, campeão ${R.S.mgrs[T.champion].name}, ${T.series.length} séries, ${maxLive} ao mesmo tempo, ${((now - start) / 60000).toFixed(0)} min de jogo`);
