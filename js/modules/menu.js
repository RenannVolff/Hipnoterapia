/* Menu do celular: abre, fecha ao clicar num link, com Esc ou ao clicar fora. */
(function () {
  "use strict";
  var H = window.Hipno;

  H.menu = function () {
    var btn = H.$("#menu-btn"), menu = H.$("#menu");
    if (!btn || !menu) return;

    function abrir(sim) {
      menu.classList.toggle("open", sim);
      btn.setAttribute("aria-expanded", sim ? "true" : "false");
      btn.setAttribute("aria-label", sim ? "Fechar menu" : "Abrir menu");
    }

    btn.addEventListener("click", function () { abrir(!menu.classList.contains("open")); });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) abrir(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("open")) { abrir(false); btn.focus(); }
    });
    document.addEventListener("click", function (e) {
      if (menu.classList.contains("open") && !menu.contains(e.target) && !btn.contains(e.target)) abrir(false);
    });
    window.addEventListener("resize", H.debounce(function () { if (window.innerWidth > 820) abrir(false); }, 120));
  };
})();
