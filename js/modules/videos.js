/* Vídeos: monta os cartões a partir de js/config.js.
   O player do YouTube só carrega quando a pessoa clica (a página abre mais rápido e
   nenhum dado vai para o YouTube antes disso). */
(function () {
  "use strict";
  var H = window.Hipno;

  function cartao(v) {
    var id = H.youtubeId(v.video);
    var el = document.createElement(id ? "button" : "div");
    el.className = "video" + (id ? "" : " soon");
    if (id) el.type = "button";

    var thumb = document.createElement("div");
    thumb.className = "thumb";

    var bg = document.createElement("span");
    bg.className = "bg";
    thumb.appendChild(bg);

    if (id) {
      thumb.classList.add("has-img");
      thumb.style.backgroundImage = "url('https://i.ytimg.com/vi/" + id + "/hqdefault.jpg')";
    } else {
      var badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = H.config.modoExemplo ? "Vídeo de exemplo" : "Em breve";
      thumb.appendChild(badge);
    }

    var play = document.createElement("span");
    play.className = "play";
    play.setAttribute("aria-hidden", "true");
    thumb.appendChild(play);

    if (v.duracao) {
      var dur = document.createElement("span");
      dur.className = "dur";
      dur.textContent = v.duracao;
      thumb.appendChild(dur);
    }
    el.appendChild(thumb);

    var h = document.createElement("h3");
    h.textContent = v.titulo || "";
    el.appendChild(h);

    if (v.descricao) {
      var p = document.createElement("p");
      p.textContent = v.descricao;
      el.appendChild(p);
    }

    if (id) {
      el.setAttribute("aria-label", "Assistir: " + (v.titulo || "vídeo"));
      el.addEventListener("click", function () {
        var f = document.createElement("iframe");
        f.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
        f.title = v.titulo || "Vídeo";
        f.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen";
        f.allowFullscreen = true;
        f.referrerPolicy = "strict-origin-when-cross-origin";
        thumb.innerHTML = "";
        thumb.classList.remove("has-img");
        thumb.style.backgroundImage = "none";
        thumb.appendChild(f);
        el.disabled = true;
        f.focus();
      }, { once: true });
    }
    return el;
  }

  H.videos = function () {
    var box = H.$("#lista-videos");
    var lista = H.config.videos;
    if (!box || !Array.isArray(lista) || !lista.length) {
      var sec = H.$("#videos");
      if (sec) sec.hidden = true;
      return;
    }
    box.textContent = "";
    lista.forEach(function (v) { box.appendChild(cartao(v)); });
  };
})();
