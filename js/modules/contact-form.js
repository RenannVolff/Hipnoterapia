/* Formulário de contato: valida, monta a mensagem e gera o link do WhatsApp.
   Não envia nada para servidor nenhum. */
(function () {
  "use strict";
  var H = window.Hipno;
  var MAX_MSG = 500;

  H.contactForm = function () {
    var form = H.$("#form"), out = H.$("#resultado");
    if (!form || !out) return;

    var nome = form.elements.nome, msg = form.elements.msg, erroNome = H.$("#erro-nome"), contador = H.$("#contador");

    function mostrarErroNome(texto) {
      erroNome.textContent = texto;
      if (texto) nome.setAttribute("aria-invalid", "true"); else nome.removeAttribute("aria-invalid");
    }

    nome.addEventListener("input", function () { if (nome.value.trim().length >= 2) mostrarErroNome(""); });
    msg.addEventListener("input", function () { contador.textContent = msg.value.length + "/" + MAX_MSG; });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      out.className = "";
      out.textContent = "";

      var n = nome.value.trim().replace(/\s+/g, " ");
      if (n.length < 2) {
        mostrarErroNome("Digite seu nome para continuar.");
        nome.focus();
        return;
      }
      mostrarErroNome("");

      var cfg = H.config;
      var primeiro = (cfg.nome || "").split(" ")[0] || "";
      var texto = "Olá" + (primeiro ? ", " + primeiro : "") + "! Meu nome é " + n +
        ". Quero trabalhar: " + form.elements.obj.value +
        ". Formato: " + form.elements.fmt.value + "." +
        (msg.value.trim() ? " " + msg.value.trim().slice(0, MAX_MSG) : "");

      out.className = "show";

      var titulo = document.createElement("div");
      titulo.textContent = "Mensagem pronta:";
      var citacao = document.createElement("q");
      citacao.textContent = texto;
      out.appendChild(titulo);
      out.appendChild(citacao);

      if (H.whatsappValido()) {
        var a = document.createElement("a");
        a.className = "btn";
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = "Abrir no WhatsApp";
        a.href = "https://wa.me/" + H.onlyDigits(cfg.whatsapp) + "?text=" + encodeURIComponent(texto);
        out.appendChild(a);
      } else {
        var aviso = document.createElement("div");
        aviso.className = "warn";
        aviso.textContent = "O número de WhatsApp ainda é de exemplo. Edite js/config.js para ativar o botão.";
        out.appendChild(aviso);
      }
    });
  };
})();
