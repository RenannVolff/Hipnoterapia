/* Ponto de entrada: liga cada módulo. Um erro em um módulo não derruba os outros. */
(function () {
  "use strict";
  var H = window.Hipno;

  function iniciar() {
    H.safe("bind", H.bind);
    H.safe("menu", H.menu);
    H.safe("videos", H.videos);
    H.safe("contactForm", H.contactForm);
    H.safe("breathing", H.breathing);
    H.safe("effects", H.effects);
    H.safe("reveal", H.reveal);     /* depois de videos, para incluir os cartões criados */
    H.safe("heroCanvas", H.heroCanvas);
    H.safe("seo", H.seo);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
