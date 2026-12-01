// Carrega o motor do jogo (public/js/game.js) dentro do Node, sem navegador.
// O mesmo arquivo roda no navegador (jogo local e telas) e aqui (regras da sala online),
// então leilão, veto e partida seguem exatamente as mesmas contas.
// O game.js usa uma variável global S com o estado do jogo: antes de mexer numa sala,
// o servidor troca o S pelo estado daquela sala (use), e o Node roda uma coisa por vez.
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const noop = () => { };
// elemento falso: qualquer tentativa de desenhar vira nada
const fakeEl = () => new Proxy(function () { }, {
  get: (t, k) => k === "classList" ? { add: noop, remove: noop, toggle: noop, contains: () => false }
    : k === "dataset" || k === "style" ? {} : k === "querySelectorAll" ? () => [] : k === Symbol.toPrimitive ? () => "" : fakeEl(),
  set: () => true, apply: () => fakeEl(),
});
const store = {};
const ctx = {
  console, Math, Date, JSON, performance,
  localStorage: { getItem: () => null, setItem: noop, removeItem: noop, key: () => null, length: 0 },
  sessionStorage: { getItem: () => null, setItem: noop, removeItem: noop },
  document: { getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], createElement: fakeEl, createElementNS: fakeEl, addEventListener: noop, body: fakeEl(), documentElement: fakeEl() },
  addEventListener: noop, removeEventListener: noop, scrollTo: noop, matchMedia: () => ({ matches: true }),
  setTimeout: noop, clearTimeout: noop, setInterval: () => 0, clearInterval: noop,
  requestAnimationFrame: () => 0, Image: function () { }, URL: { createObjectURL: () => "", revokeObjectURL: noop },
  navigator: {}, location: { protocol: "http:", host: "", search: "" }, store,
};
ctx.window = ctx; ctx.globalThis = ctx; ctx.self = ctx;
vm.createContext(ctx);

const root = path.join(__dirname, "..");
vm.runInContext(fs.readFileSync(path.join(root, "public/js/game.js"), "utf8"), ctx, { filename: "game.js" });
vm.runInContext(fs.readFileSync(path.join(__dirname, "rules.js"), "utf8"), ctx, { filename: "rules.js" });

ctx.RULES.setRid(() => require("crypto").randomBytes(9).toString("hex"));
module.exports = ctx.RULES;
module.exports._ctx = ctx; // pros testes trocarem o relógio
