/* Efeitos de página: barra de progresso, cabeçalho, aparecer ao rolar e brilho nos cards. */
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

    /* Aparecer ao rolar. As classes são colocadas por aqui, então sem JS tudo fica visível. */
    var alvos = H.$$(".s h2, .s .sub, .about > *, .card, .steps li, .video, blockquote, .faq details, .contact > *");
    if ("IntersectionObserver" in window && !H.reduceMotion()) {
      var io = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
        });
      }, { threshold: 0.12 });
      alvos.forEach(function (el, i) {
        el.classList.add("rv");
        el.style.transitionDelay = (i % 3) * 90 + "ms";
        io.observe(el);
      });
    }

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
