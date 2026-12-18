/**
 * Seeed Jetson — PCB data-flow background.
 *
 * A restrained, structured background instead of a generic particle cloud:
 *   1. a very faint orthogonal PCB grid (alpha ~0.035),
 *   2. a handful of 45-degree chamfered trace stubs,
 *   3. small data pulses that travel along grid lines, turning 90 degrees at
 *      junctions the way a signal propagates across a real carrier board.
 *
 * Everything is deliberately low-contrast and slow so it reads as material
 * texture, not as an effect competing with the catalog content.
 *
 * Canvas 2D only. ~30 fps cap. Disabled entirely under
 * (prefers-reduced-motion: reduce) — that path paints one static frame.
 */
(function () {
  'use strict';

  var ACCENT = '118,185,0';
  var GRID = '255,255,255';
  var gridAlpha = 0.15;
  var dotAlpha = 0.45;
  var chamferAlpha = 0.17;
  var trailAlpha = 0.9;
  var headAlpha = 1;
  var sweepAlpha = 0.08;

  function readPalette() {
    var light = document.documentElement.getAttribute('data-theme') === 'light';
    if (light) {
      ACCENT = '74,120,0';
      GRID = '12,16,22';
      gridAlpha = 0.10; dotAlpha = 0.30; chamferAlpha = 0.12;
      trailAlpha = 0.55; headAlpha = 0.75; sweepAlpha = 0.05;
    } else {
      ACCENT = '118,185,0';
      GRID = '255,255,255';
      gridAlpha = 0.15; dotAlpha = 0.45; chamferAlpha = 0.17;
      trailAlpha = 0.9; headAlpha = 1; sweepAlpha = 0.08;
    }
  }
  readPalette();

  var canvas = document.getElementById('bg-canvas');
  if (!canvas || !canvas.getContext) return;

  var ctx = canvas.getContext('2d');
  if (!ctx) return;

  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var DPR = Math.min(window.devicePixelRatio || 1, 2);
  var STEP = 56;            // grid spacing in CSS px
  var PULSE_MAX = 30;        // concurrent pulses
  var W = 0;
  var H = 0;
  var cols = 0;
  var rows = 0;
  var pulses = [];
  var scanY = -160 * DPR;

  function resize() {
    W = canvas.width = Math.floor(window.innerWidth * DPR);
    H = canvas.height = Math.floor(window.innerHeight * DPR);
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    var step = STEP * DPR;
    cols = Math.ceil(W / step);
    rows = Math.ceil(H / step);
  }

  function spawnPulse(seeded) {
    var step = STEP * DPR;
    var horizontal = Math.random() < 0.5;
    var gx = (Math.random() * Math.max(1, cols)) | 0;
    var gy = (Math.random() * Math.max(1, rows)) | 0;
    var speed = (0.9 + Math.random() * 1.1) * DPR;
    var dir = Math.random() < 0.5 ? 1 : -1;
    pulses.push({
      x: gx * step,
      y: gy * step,
      h: horizontal,
      dir: dir,
      speed: speed,
      travelled: 0,
      ttl: (12 + Math.random() * 26) * step,   // total distance this pulse covers
      trail: seeded ? 0 : 0
    });
  }

  /* ---- static layers (grid + chamfers) drawn once per resize ---- */
  var staticLayer = null;
  function paintStatic() {
    var off = document.createElement('canvas');
    off.width = W;
    off.height = H;
    var g = off.getContext('2d');
    var step = STEP * DPR;

    // faint orthogonal grid
    g.strokeStyle = 'rgba(' + GRID + ',' + gridAlpha + ')';
    g.lineWidth = 1.5 * DPR;
    g.beginPath();
    for (var x = 0; x <= W; x += step) { g.moveTo(x + 0.5, 0); g.lineTo(x + 0.5, H); }
    for (var y = 0; y <= H; y += step) { g.moveTo(0, y + 0.5); g.lineTo(W, y + 0.5); }
    g.stroke();

    // sparse accent grid dots at a coarser rhythm (header-pin suggestion)
    g.fillStyle = 'rgba(' + ACCENT + ',' + dotAlpha + ')';
    for (var cx = 0; cx <= cols; cx += 4) {
      for (var cy = 0; cy <= rows; cy += 4) {
        g.fillRect(cx * step - 2, cy * step - 2, 4, 4);
      }
    }

    // 45-degree chamfered trace stubs
    g.strokeStyle = 'rgba(' + ACCENT + ',' + chamferAlpha + ')';
    g.lineWidth = 1;
    for (var i = 0; i < 22; i++) {
      var sx = ((Math.random() * cols) | 0) * step;
      var sy = ((Math.random() * rows) | 0) * step;
      var span = step * (1 + ((Math.random() * 3) | 0));
      var dx = Math.random() < 0.5 ? 1 : -1;
      g.beginPath();
      g.moveTo(sx, sy);
      g.lineTo(sx, sy + span * dx);
      g.lineTo(sx + span, sy + span * dx);
      g.stroke();
    }

    staticLayer = off;
  }

  function frame() {
    requestAnimationFrame(frame);

    ctx.clearRect(0, 0, W, H);
    if (staticLayer) ctx.drawImage(staticLayer, 0, 0);

    // slow vertical scan sweep — gives the layer a sense of life
    scanY += 0.9 * DPR;
    if (scanY > H + 160 * DPR) scanY = -160 * DPR;
    var sweep = ctx.createLinearGradient(0, scanY - 150 * DPR, 0, scanY + 150 * DPR);
    sweep.addColorStop(0, 'rgba(' + ACCENT + ',0)');
    sweep.addColorStop(0.5, 'rgba(' + ACCENT + ',' + sweepAlpha + ')');
    sweep.addColorStop(1, 'rgba(' + ACCENT + ',0)');
    ctx.fillStyle = sweep;
    ctx.fillRect(0, scanY - 150 * DPR, W, 300 * DPR);

    var step = STEP * DPR;
    for (var i = pulses.length - 1; i >= 0; i--) {
      var p = pulses[i];
      p.x += p.h ? p.dir * p.speed : 0;
      p.y += p.h ? 0 : p.dir * p.speed;
      p.travelled += p.speed;
      p.trail = Math.min(p.trail + p.speed, step * 3.5);

      // turn 90 degrees at a lattice node, PCB-style
      if (p.h) {
        if (Math.abs((p.x / step) - Math.round(p.x / step)) < 0.02) {
          if (Math.random() < 0.22) { p.h = false; p.dir = Math.random() < 0.5 ? 1 : -1; }
        }
      } else {
        if (Math.abs((p.y / step) - Math.round(p.y / step)) < 0.02) {
          if (Math.random() < 0.22) { p.h = true; p.dir = Math.random() < 0.5 ? 1 : -1; }
        }
      }

      // retire
      if (p.travelled > p.ttl || p.x < -step || p.x > W + step || p.y < -step || p.y > H + step) {
        pulses.splice(i, 1);
        continue;
      }

      // trail
      var tx = p.x - (p.h ? p.dir * p.trail : 0);
      var ty = p.y - (p.h ? 0 : p.dir * p.trail);
      var grad = p.h
        ? ctx.createLinearGradient(tx, ty, p.x, p.y)
        : ctx.createLinearGradient(tx, ty, p.x, p.y);
      grad.addColorStop(0, 'rgba(' + ACCENT + ',0)');
      grad.addColorStop(1, 'rgba(' + ACCENT + ',' + trailAlpha + ')');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.4 * DPR;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();

      // head
      ctx.shadowColor = 'rgba(' + ACCENT + ',' + headAlpha + ')';
      ctx.shadowBlur = 14 * DPR;
      ctx.fillStyle = 'rgba(' + ACCENT + ',' + headAlpha + ')';
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3 * DPR, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    if (pulses.length < PULSE_MAX && Math.random() < 0.22) spawnPulse();
  }

  resize();
  paintStatic();
  window.addEventListener('resize', function () {
    resize();
    paintStatic();
    pulses.length = 0;
  });

  document.addEventListener('jetson:themechange', function () {
    readPalette();
    paintStatic();
  });

  if (REDUCED) {
    // one static frame: grid + chamfers only, no pulses
    ctx.clearRect(0, 0, W, H);
    if (staticLayer) ctx.drawImage(staticLayer, 0, 0);
    return;
  }

  for (var i = 0; i < 3; i++) spawnPulse(true);
  requestAnimationFrame(frame);
})();
