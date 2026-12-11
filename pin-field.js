/**
 * Hero pin field — the site's signature motif (a 40-pin header) as a live
 * instrument. Dots sit on the same 26 px pitch as the band rules; the pointer
 * lights the pins it passes over, and a slow scan keeps the field alive when
 * nobody is touching it.
 *
 * Canvas 2D on purpose: the field is ~1,500 flat squares, which a 2D context
 * draws in well under a frame. WebGL would buy nothing here.
 */
(function () {
  'use strict';

  var canvas = document.querySelector('.pin-field');
  if (!canvas) return;
  var ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  var PITCH = 26;
  var RADIUS = 170;
  var RADIUS2 = RADIUS * RADIUS;
  var DPR = Math.min(window.devicePixelRatio || 1, 2);
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  var w = 0;
  var h = 0;
  var cols = 0;
  var rows = 0;
  var xs = null;
  var ys = null;
  var glow = null;

  var pointerX = -1e4;
  var pointerY = -1e4;
  var pointerActive = false;

  var raf = 0;
  var started = 0;
  var inView = true;

  function layout() {
    var rect = canvas.getBoundingClientRect();
    w = rect.width;
    h = rect.height;
    if (!w || !h) return;

    canvas.width = Math.round(w * DPR);
    canvas.height = Math.round(h * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

    cols = Math.ceil(w / PITCH) + 1;
    rows = Math.ceil(h / PITCH) + 1;
    xs = new Float32Array(cols);
    ys = new Float32Array(rows);

    var ox = (w - (cols - 1) * PITCH) / 2;
    var oy = (h - (rows - 1) * PITCH) / 2;
    for (var i = 0; i < cols; i++) xs[i] = ox + i * PITCH;
    for (var j = 0; j < rows; j++) ys[j] = oy + j * PITCH;

    glow = ctx.createRadialGradient(0, 0, 0, 0, 0, RADIUS);
    glow.addColorStop(0, 'rgba(118,185,0,.34)');
    glow.addColorStop(0.45, 'rgba(118,185,0,.12)');
    glow.addColorStop(1, 'rgba(118,185,0,0)');
  }

  function paint(elapsed) {
    ctx.clearRect(0, 0, w, h);

    // one soft pass of accent light around the pointer, so the lit pins have
    // something to sit in
    if (pointerActive) {
      ctx.save();
      ctx.translate(pointerX, pointerY);
      ctx.fillStyle = glow;
      ctx.fillRect(-RADIUS, -RADIUS, RADIUS * 2, RADIUS * 2);
      ctx.restore();
    }

    // a wide band of slightly brighter pins drifting left to right
    var sweep = ((elapsed * 0.055) % 1.5 - 0.25) * w;

    // Ambient lattice: white, so it reads over both dark and bright frames of
    // the rotating hero photography. The accent only appears under the pointer.
    ctx.fillStyle = '#ffffff';
    for (var j = 0; j < rows; j++) {
      var y = ys[j];
      var dy = y - pointerY;
      for (var i = 0; i < cols; i++) {
        var x = xs[i];
        var alpha = 0.16;
        var r = 1;

        if (pointerActive) {
          var dx = x - pointerX;
          if (dx * dx + dy * dy < RADIUS2) continue;
        }

        var band = 1 - Math.abs(x - sweep) / 190;
        if (band > 0) alpha += band * 0.12;

        if (alpha > 0.02) {
          ctx.globalAlpha = alpha;
          ctx.fillRect(x - r, y - r, r * 2, r * 2);
        }
      }
    }

    // Lit pins: accent squares that grow and brighten with proximity.
    if (pointerActive) {
      ctx.fillStyle = '#76b900';
      for (var jj = 0; jj < rows; jj++) {
        var yy = ys[jj];
        var dyy = yy - pointerY;
        if (dyy * dyy > RADIUS2) continue;
        for (var ii = 0; ii < cols; ii++) {
          var xx = xs[ii];
          var dxx = xx - pointerX;
          var d2 = dxx * dxx + dyy * dyy;
          if (d2 >= RADIUS2) continue;
          var fall = 1 - Math.sqrt(d2) / RADIUS;
          var e = fall * fall;
          ctx.globalAlpha = 0.35 + e * 0.6;
          var rr = 1.1 + e * 1.7;
          ctx.fillRect(xx - rr, yy - rr, rr * 2, rr * 2);
        }
      }
    }
    ctx.globalAlpha = 1;
  }

  function frame(now) {
    if (!started) started = now;
    paint((now - started) / 1000);
    raf = window.requestAnimationFrame(frame);
  }

  function start() {
    if (raf || reduceMotion.matches || !inView || document.hidden) return;
    raf = window.requestAnimationFrame(frame);
  }

  function stop() {
    if (!raf) return;
    window.cancelAnimationFrame(raf);
    raf = 0;
  }

  function onPointerMove(event) {
    var rect = canvas.getBoundingClientRect();
    pointerX = event.clientX - rect.left;
    pointerY = event.clientY - rect.top;
    pointerActive = pointerY > -40 && pointerY < rect.height + 40;
  }

  function onPointerLeave() {
    pointerActive = false;
    pointerX = pointerY = -1e4;
  }

  var hero = canvas.parentElement;
  hero.addEventListener('pointermove', onPointerMove, { passive: true });
  hero.addEventListener('pointerleave', onPointerLeave, { passive: true });
  window.addEventListener('resize', function () {
    layout();
    if (reduceMotion.matches) paint(0);
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      inView = entries[0].isIntersecting;
      if (inView) start();
      else stop();
    }, { threshold: 0 }).observe(canvas);
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop();
    else start();
  });

  reduceMotion.addEventListener('change', function () {
    if (reduceMotion.matches) {
      stop();
      paint(0);
    } else {
      start();
    }
  });

  layout();
  paint(0);
  if (!reduceMotion.matches) start();
})();
