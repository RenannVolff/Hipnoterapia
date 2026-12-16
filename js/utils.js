/* Utilitários compartilhados. Cria o espaço de nomes global "Hipno". */
(function () {
  "use strict";

  var Hipno = (window.Hipno = window.Hipno || {});

  Hipno.config = window.SITE_CONFIG || {};

  Hipno.$ = function (sel, root) { return (root || document).querySelector(sel); };
  Hipno.$$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  Hipno.reduceMotion = function () {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  };

  /* Executa um módulo sem deixar que um erro dele derrube os outros. */
  Hipno.safe = function (nome, fn) {
    try { fn(); } catch (err) {
      if (window.console && console.error) console.error("[Hipno] falha no módulo " + nome + ":", err);
    }
  };

  Hipno.debounce = function (fn, ms) {
    var t;
    return function () {
      var args = arguments, self = this;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(self, args); }, ms);
    };
  };

  /* Lê "a.b.c" de um objeto. */
  Hipno.get = function (obj, path) {
    return String(path).split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, obj);
  };

  Hipno.onlyDigits = function (s) { return String(s || "").replace(/\D/g, ""); };

  /* WhatsApp válido: 12 a 13 dígitos (DDI + DDD + número) e não todo zero. */
  Hipno.whatsappValido = function () {
    var n = Hipno.onlyDigits(Hipno.config.whatsapp);
    return n.length >= 12 && n.length <= 13 && !/^(\d)\1+$/.test(n.slice(2)) && !/^0+$/.test(n.slice(2));
  };

  /* Aceita link do YouTube (watch, youtu.be, embed, shorts) ou só o código. */
  Hipno.youtubeId = function (valor) {
    var v = String(valor || "").trim();
    if (!v) return "";
    var m = v.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/) || v.match(/^([\w-]{11})$/);
    return m ? m[1] : "";
  };
})();
