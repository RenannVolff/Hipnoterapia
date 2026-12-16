/* Espiral e partículas do topo. Pausa quando o topo sai da tela ou a aba fica escondida. */
(function () {
  "use strict";
  var H = window.Hipno;

  H.heroCanvas = function () {
    var c = H.$("#espiral"), hero = H.$("#topo");
    if (!c || !hero || !c.getContext) return;
    var g = c.getContext("2d");
    if (!g) return;

    var W = 0, H2 = 0, ang = 0, px = 0, py = 0, tx = 0, ty = 0, P = [];
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var visivel = true, raf = 0;
    var parado = H.reduceMotion();

    function medir() {
      W = hero.clientWidth; H2 = hero.clientHeight;
      c.width = Math.round(W * dpr); c.height = Math.round(H2 * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = W < 600 ? 24 : 46;
      P = [];
      for (var i = 0; i < n; i++) {
        P.push({ x: Math.random() * W, y: Math.random() * H2, r: Math.random() * 1.6 + 0.4, v: Math.random() * 0.25 + 0.05, o: Math.random() * 0.5 + 0.2 });
      }
    }

    function desenhar() {
      px += (tx - px) * 0.05; py += (ty - py) * 0.05;
      g.clearRect(0, 0, W, H2);

      var tam = Math.min(W * 0.9, 720), k = tam / 760;
      var cx = W * (W > 800 ? 0.72 : 0.6) + px * 40, cy = H2 * 0.5 + py * 30;
      g.save(); g.translate(cx, cy); g.rotate(ang);
      for (var arm = 0; arm < 3; arm++) {
        g.beginPath();
        for (var t = 0; t < 26; t += 0.05) {
          var r = (8 + t * 14) * k, a = t + arm * 2.094;
          var x = r * Math.cos(a), y = r * Math.sin(a);
          if (t === 0) g.moveTo(x, y); else g.lineTo(x, y);
        }
        g.strokeStyle = arm === 0 ? "rgba(233,184,92,.5)" : "rgba(95,184,176,.3)";
        g.lineWidth = 1.5; g.stroke();
      }
      g.restore();

      for (var i = 0; i < P.length; i++) {
        var p = P[i];
        p.y -= p.v;
        if (p.y < -4) { p.y = H2 + 4; p.x = Math.random() * W; }
        g.beginPath(); g.arc(p.x + px * 18 * p.r, p.y, p.r, 0, 6.283);
        g.fillStyle = "rgba(245,209,137," + p.o + ")"; g.fill();
      }
    }

    function loop() {
      raf = 0;
      ang += 0.0015;
      desenhar();
      if (!parado && visivel && !document.hidden) raf = window.requestAnimationFrame(loop);
    }
    function iniciar() { if (!raf && !parado) raf = window.requestAnimationFrame(loop); }

    medir();
    desenhar();
    if (!parado) iniciar();

    window.addEventListener("resize", H.debounce(function () { medir(); desenhar(); }, 150));
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
    });
    document.addEventListener("visibilitychange", function () { if (!document.hidden) iniciar(); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { visivel = es[0].isIntersecting; if (visivel) iniciar(); }).observe(hero);
    }
  };
})();
