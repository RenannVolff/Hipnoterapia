/* Dados estruturados para o Google (só em produção, para não publicar dados de exemplo). */
(function () {
  "use strict";
  var H = window.Hipno;

  H.seo = function () {
    var cfg = H.config;
    if (cfg.modoExemplo) return;

    var dados = {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: cfg.marca,
      url: cfg.url,
      description: "Sessões de hipnoterapia para ansiedade, sono, hábitos e autoconfiança, presencial e online.",
      areaServed: cfg.cidade
    };
    var tel = H.onlyDigits(cfg.whatsapp);
    if (H.whatsappValido()) dados.telephone = "+" + tel;
    var redes = [cfg.redes && cfg.redes.instagram, cfg.redes && cfg.redes.youtube].filter(Boolean);
    if (redes.length) dados.sameAs = redes;

    var s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify(dados);
    document.head.appendChild(s);
  };
})();
