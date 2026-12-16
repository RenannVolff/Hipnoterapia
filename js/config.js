/* ============================================================
   CONFIGURAÇÃO DO SITE
   Este é o único arquivo que você precisa editar para colocar
   os dados reais. Todo o resto do site lê daqui.
   ============================================================ */
window.SITE_CONFIG = {
  /* true  = mostra avisos "de exemplo" e bloqueia o botão de WhatsApp com número falso.
     false = site em produção: esconde os avisos de exemplo. */
  modoExemplo: true,

  /* Identidade */
  nome: "Lúcio Andrade",
  marca: "Lúcio Andrade Hipnoterapia",
  cidade: "Cidade, UF",

  /* Contato. O WhatsApp vai com código do país e DDD, só números (ex.: 5542999999999). */
  whatsapp: "5500000000000",
  telefoneExibicao: "(00) 00000-0000",
  atendimento: "segunda a sábado, com hora marcada",

  /* Endereço público do site (usado em buscadores e ao compartilhar o link). */
  url: "https://renannvolff.github.io/Hipnoterapia/",

  /* Redes sociais: deixe vazio ("") para esconder o botão. */
  redes: {
    instagram: "",
    youtube: ""
  },

  /* Números do topo da página. */
  estatisticas: {
    sessoes: "+1.200",
    anos: "9 anos",
    formato: "Presencial"
  },

  /* Vídeos. Em "video" cole o link do YouTube ou só o código de 11 letras.
     Sem "video", o cartão aparece como "em breve". */
  videos: [
    { video: "", titulo: "O que acontece em uma sessão", descricao: "Do primeiro minuto ao final, em linguagem simples.", duracao: "6:40" },
    { video: "", titulo: "Mitos e verdades sobre hipnose", descricao: "O que a hipnose pode e não pode fazer.", duracao: "8:15" },
    { video: "", titulo: "Exercício de relaxamento guiado", descricao: "Cinco minutos para praticar em casa.", duracao: "5:02" }
  ]
};
