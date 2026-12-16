/* Respiração guiada: inspire 4s, segure 2s, solte 6s. */
(function () {
  "use strict";
  var H = window.Hipno;

  var FASES = [
    { texto: "Inspire", ms: 4000, escala: 1.25 },
    { texto: "Segure", ms: 2000, escala: 1.25 },
    { texto: "Solte", ms: 6000, escala: 0.8 }
  ];

  H.breathing = function () {
    var bola = H.$("#bola"), fase = H.$("#fase"), btn = H.$("#btnResp"), sr = H.$("#fase-sr");
    if (!bola || !fase || !btn) return;

    var rodando = false, i = 0, timer = null;

    function dizer(texto) {
      fase.textContent = texto;
      if (sr) sr.textContent = texto;   /* leitores de tela */
    }

    function parar(texto) {
      rodando = false;
      clearTimeout(timer);
      btn.setAttribute("aria-pressed", "false");
      btn.textContent = "Continuar";
      dizer(texto || "Pausado");
      bola.style.transition = "transform 1s ease-in-out";
      bola.style.transform = "scale(.8)";
    }

    function passo() {
      if (!rodando) return;
      var f = FASES[i];
      dizer(f.texto);
      bola.style.transition = "transform " + f.ms + "ms ease-in-out";
      bola.style.transform = "scale(" + f.escala + ")";
      i = (i + 1) % FASES.length;
      timer = setTimeout(passo, f.ms);
    }

    btn.addEventListener("click", function () {
      if (rodando) { parar(); return; }
      rodando = true;
      i = 0;
      btn.setAttribute("aria-pressed", "true");
      btn.textContent = "Pausar";
      passo();
    });

    /* Pausa se a pessoa trocar de aba */
    document.addEventListener("visibilitychange", function () { if (document.hidden && rodando) parar(); });
  };
})();
