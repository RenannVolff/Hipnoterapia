/* Efeitos de página: barra de progresso, cabeçalho e brilho nos cards. (A revelação ao rolar fica em reveal.js.) */
(function () {
  "use strict";
  var H = window.Hipno;

  H.effects = function () {
    /* Progresso de leitura e sombra do cabeçalho */
    var prog = H.$("#prog"), top = H.$("#topbar"), ticking = false;
    function atualizar() {
      ticking = false;
      var h = document.documentElement.scrollHeight - window.innerHeight;
      if (prog) prog.style.transform = "scaleX(" + (h > 0 ? Math.min(window.scrollY / h, 1) : 0) + ")";
      if (top) top.classList.toggle("scrolled", window.scrollY > 10);
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(atualizar); }
    }, { passive: true });
    atualizar();

    /* Brilho que segue o mouse nos cards */
    H.$$(".card").forEach(function (c) {
      c.addEventListener("pointermove", function (e) {
        var r = c.getBoundingClientRect();
        c.style.setProperty("--mx", (e.clientX - r.left) + "px");
        c.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  };
})();
