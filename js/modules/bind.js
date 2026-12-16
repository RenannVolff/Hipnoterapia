/* Preenche a página com os dados de js/config.js.
   - data-bind="caminho"        troca o texto do elemento
   - data-bind-href="whatsapp"  monta o link do WhatsApp
   - data-social="instagram"    mostra o link só se a rede estiver preenchida
   - data-example               some quando modoExemplo = false
   O texto escrito no HTML fica como reserva caso o JavaScript falhe. */
(function () {
  "use strict";
  var H = window.Hipno;

  H.bind = function () {
    var cfg = H.config;

    H.$$("[data-bind]").forEach(function (el) {
      var v = H.get(cfg, el.getAttribute("data-bind"));
      if (v != null && v !== "") el.textContent = v;
    });

    H.$$("[data-bind-href]").forEach(function (el) {
      var tipo = el.getAttribute("data-bind-href");
      if (tipo === "whatsapp" && H.whatsappValido()) {
        el.href = "https://wa.me/" + H.onlyDigits(cfg.whatsapp);
        el.target = "_blank";
        el.rel = "noopener";
      }
    });

    H.$$("[data-social]").forEach(function (el) {
      var url = H.get(cfg, "redes." + el.getAttribute("data-social"));
      if (url) { el.href = url; el.target = "_blank"; el.rel = "noopener"; el.hidden = false; }
      else { el.hidden = true; }
    });

    H.$$("[data-example]").forEach(function (el) { el.hidden = !cfg.modoExemplo; });

    if (cfg.marca) document.title = cfg.marca;
  };
})();
