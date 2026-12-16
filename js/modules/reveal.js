/* Aparecer ao rolar, com uma única regra para o site inteiro.

   1. Escolhe os blocos "folha" de cada seção: título, textos, caixas, passos, vídeos etc.
      Nunca um bloco dentro de outro que também anima (antes, a coluna inteira e o título
      dentro dela animavam juntos, e o movimento ficava dobrado).
   2. Quando um bloco entra na tela, o atraso depende só da posição dele na linha
      (primeiro da linha 0 ms, segundo 80 ms...). Não depende mais de quantos blocos
      existem antes dele na página.
   3. Blocos que já ficaram para cima (carregou a página no meio, ou pulou por um link
      de âncora) aparecem direto, sem ficar apagados. */
(function () {
  "use strict";
  var H = window.Hipno;

  var CONTAINERS = ".grid, .steps, .quotes, .videos, .faq"; /* a gente anima os filhos deles */
  var MAX_RANK = 4;
  /* Atraso entre itens da mesma linha: lido de --rv-step em tokens.css (padrão 80 ms) */
  function passo() {
    var v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--rv-step"));
    return isNaN(v) ? 80 : v;
  }

  /* Colunas sem classe (ex.: texto do "Sobre") e .info só agrupam: anima o que está dentro */
  function agrupador(el) {
    return el.tagName === "DIV" && (el.classList.contains("info") || !el.className);
  }

  function coletar(raiz, saida) {
    Array.prototype.forEach.call(raiz.children, function (el) {
      if (el.hidden || el.tagName === "SCRIPT" || el.classList.contains("sr-only")) return;
      if (el.matches(CONTAINERS) || agrupador(el)) coletar(el, saida);
      else saida.push(el);
    });
  }

  /* O pai tem mais de uma coluna? (dois filhos na mesma altura) */
  function temColunas(pai) {
    var vistos = {}, n = 0;
    Array.prototype.forEach.call(pai.children, function (f) {
      if (f.hidden) return;
      n++; vistos[f.offsetTop] = true;
    });
    return Object.keys(vistos).length < n;
  }

  H.reveal = function () {
    if (!("IntersectionObserver" in window) || H.reduceMotion()) return;

    var itens = [];
    H.$$(".s > .wrap").forEach(function (w) { coletar(w, itens); });
    if (!itens.length) return;
    itens.forEach(function (el) { el.classList.add("rv"); });

    var STEP = passo();
    var io = new IntersectionObserver(function (entradas) {
      var prontos = entradas.filter(function (e) {
        /* visível agora, ou já passou para cima da tela */
        return e.isIntersecting || e.boundingClientRect.bottom < 0;
      }).map(function (e) { return e.target; });
      if (!prontos.length) return;

      prontos.sort(function (a, b) {
        return (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) ? -1 : 1;
      });

      prontos.forEach(function (el, i) {
        var colunas = temColunas(el.parentNode);
        var antes = prontos.slice(0, i).filter(function (o) {
          return o.parentNode === el.parentNode && (!colunas || Math.abs(o.offsetTop - el.offsetTop) < 4);
        }).length;
        el.style.setProperty("--rv-delay", Math.min(antes, MAX_RANK) * STEP + "ms");
        el.classList.add("in");
        io.unobserve(el);
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0 });

    itens.forEach(function (el) { io.observe(el); });
  };
})();
