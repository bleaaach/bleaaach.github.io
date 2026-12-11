/* ============================================================
   overview · V17 动效与交互(参考包 v17.js + sj-motion.js 的页面移植)
   作用域:整个脚本只处理 .v17 内容根,不碰站点外壳。
   1. 首屏时间线(打开就播)
   2. 滚动揭示(IntersectionObserver,隐藏态只由脚本添加)
   3. 软件栈手风琴 / What's New tab(含滑动底块与错峰进场)
   4. 合作伙伴跑马灯暂停 / 顶部滚动进度 / 光标聚光 / 图片淡入
   任何一步失败都退回静态呈现:不隐藏、不阻塞、不改布局。
   ============================================================ */
(function () {
  'use strict';
  var doc = document;
  var root = doc.querySelector('.v17');
  if (!root) return;

  var reduce = false;
  try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  function $(sel, host) { return (host || root).querySelector(sel); }
  function $$(sel, host) { return [].slice.call((host || root).querySelectorAll(sel)); }
  function cs(el) { return window.getComputedStyle(el); }
  function visible(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.hasAttribute('hidden') || el.closest('[hidden]')) return false;
    var c = cs(el);
    if (c.display === 'none' || c.visibility === 'hidden') return false;
    return el.getClientRects().length > 0;
  }
  function busy(el) { return cs(el).animationName !== 'none'; }

  /* ---------- 入场原语:加类 → 播完摘掉,元素回到静态终态 ---------- */
  function play(el, cls, delay) {
    if (!el) return;
    el.style.setProperty('--sd', (delay || 0) + 'ms');
    el.classList.remove('sj-pre');
    el.classList.add(cls);
    var done = false;
    function off(e) {
      if (e && e.pseudoElement) return;
      if (done) return;
      done = true;
      el.removeEventListener('animationend', off);
      el.classList.remove(cls);
      el.style.removeProperty('--sd');
    }
    el.addEventListener('animationend', off);
    window.setTimeout(off, 3200);
  }

  /* ---------- 1. 首屏时间线 ---------- */
  var HERO = $('.hero');
  function heroTimeline() {
    if (!HERO || reduce) return;
    var used = [];
    function add(el, cls, d) {
      if (!el || used.indexOf(el) > -1 || !visible(el) || busy(el)) return;
      used.push(el);
      play(el, cls, d);
    }
    add($('.partner-kicker', HERO), 'sj-drop', 40);
    add($('h1', HERO), 'sj-mask', 150);
    add($('.hero-copy > p', HERO), 'sj-rise', 360);
    $$('.hero-chips > *', HERO).forEach(function (el, i) { add(el, 'sj-pop', 430 + i * 50); });
    $$('.hero-actions > *', HERO).forEach(function (el, i) { add(el, 'sj-pop', 580 + i * 90); });
    add($('.hero-stage', HERO), 'sj-mask', 240);
  }

  /* ---------- 2. 滚动揭示 ---------- */
  var queue = [];
  function push(el, cls, d) {
    if (!el || el.sjQueued) return;
    el.sjQueued = true;
    queue.push({ el: el, cls: cls, d: d || 0 });
  }
  function kids(sel, cls, base, step) {
    $$(sel).forEach(function (g) {
      [].slice.call(g.children).forEach(function (k, i) { push(k, cls, (base || 0) + i * (step || 0)); });
    });
  }

  function collect() {
    $$('.section-head, .featured-head, .updates-head').forEach(function (head) {
      push(head.querySelector('h2, h3'), 'sj-mask', 0);
      push(head.querySelector('a'), 'sj-rise', 140);
    });
    $$('.stack-panel-head, .tools-panel-head, .partner-band-head').forEach(function (h) { push(h, 'sj-rise', 0); });
    push($('.hardware-label'), 'sj-rise', 0);

    kids('.journey-grid', 'sj-rise', 60, 70);
    kids('.hardware-grid', 'sj-rise', 60, 80);
    kids('.module-chips', 'sj-rise', 140, 70);
    kids('.software-layout', 'sj-rise', 0, 0);
    kids('.featured-grid', 'sj-rise', 60, 80);
    kids('.learning-area', 'sj-rise', 60, 65);
    kids('.video-learning-links', 'sj-rise', 120, 60);
    kids('.stack-accordion', 'sj-rise', 100, 55);
    kids('.support-link-list', 'sj-rise', 120, 60);
    push($('.newsletter-inner'), 'sj-rise', 0);
    push($('.hardware-bottom'), 'sj-rise', 0);

    $$('.trust-copy').forEach(function (c) {
      push($('h2', c), 'sj-mask', 0);
      $$('p', c).forEach(function (p, i) { push(p, 'sj-rise', 160 + i * 80); });
    });
    $$('.agentic-feature').forEach(function (f) {
      push(f, 'sj-mask', 0);
      push($('.agentic-kicker', f), 'sj-drop', 200);
      push($('h2', f), 'sj-mask', 260);
      $$('.agentic-links a', f).forEach(function (a, i) { push(a, 'sj-rise', 380 + i * 60); });
    });
    $$('.updates-panel').forEach(function (p) {
      push(p, 'sj-rise', 0);
      $$('.update-link', p).forEach(function (a, i) { push(a, 'sj-line', 220 + i * 90); });
    });
    $$('.support-card').forEach(function (c) {
      push(c, 'sj-rise', 60);
      push($('.support-kicker', c), 'sj-drop', 160);
      push($('h3', c), 'sj-mask', 220);
      push($('.support-contact', c), 'sj-rise', 420);
    });
    $$('.dev-tools-panel').forEach(function (p) {
      [].slice.call(p.children).forEach(function (k, i) { push(k, 'sj-rise', 80 + i * 60); });
    });
  }

  var io = null;
  try {
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) fire(en.target.sjItem); });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    }
  } catch (e) { io = null; }

  function fire(it) {
    if (!it || it.done) return;
    it.done = true;
    if (io) io.unobserve(it.el);
    var host = it.el.parentNode;
    if (host && host.classList && (host.classList.contains('section-head') ||
        host.classList.contains('trust-copy') || host.classList.contains('featured-head'))) host.classList.add('sj-in');
    var track = it.el.closest ? it.el.closest('.journey-grid') : null;
    if (track) track.classList.add('sj-in');
    if (it.el.classList.contains('agentic-feature')) it.el.classList.add('sj-settle');
    play(it.el, it.cls, it.d);
  }

  var pending = [];
  var sweepAll = function () {};
  function startReveal() {
    var list = reduce ? [] : queue.filter(function (it) { return visible(it.el); });
    list.forEach(function (it) {
      if (io) {
        it.el.sjItem = it;
        it.el.classList.add('sj-pre');
        io.observe(it.el);
        pending.push(it);
      } else {
        play(it.el, it.cls, it.d);
      }
    });
    if (!io) return;
    var ticking = false;
    function sweep() {
      ticking = false;
      var h = window.innerHeight || 900;
      var atBottom = (window.pageYOffset || 0) + h >= doc.documentElement.scrollHeight - 2;
      pending = pending.filter(function (it) {
        if (it.done) return false;
        var r = it.el.getBoundingClientRect();
        if ((r.top < h * 0.94 || (atBottom && r.top < h) || r.bottom <= 0) && r.top < h) { fire(it); return false; }
        return true;
      });
      if (!pending.length) {
        window.removeEventListener('scroll', onScroll, true);
        window.removeEventListener('resize', onScroll, true);
      }
    }
    function onScroll() { if (!ticking) { ticking = true; window.requestAnimationFrame(sweep); } }
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });
    window.addEventListener('resize', onScroll, true);
    sweepAll = sweep;
    sweep();
  }

  /* ---------- 3a. 软件栈手风琴 ---------- */
  function accordion() {
    $$('.stack-content').forEach(function (panel) {
      if ($('.sj-acc-inner', panel)) return;
      var inner = doc.createElement('div'); inner.className = 'sj-acc-inner';
      var wrap = doc.createElement('div'); wrap.className = 'sj-acc-body';
      while (panel.firstChild) wrap.appendChild(panel.firstChild);
      inner.appendChild(wrap);
      panel.appendChild(inner);
    });
    $$('.stack-trigger').forEach(function (button) {
      button.addEventListener('click', function () {
        var item = button.closest('.stack-item');
        var willOpen = button.getAttribute('aria-expanded') !== 'true';
        $$('.stack-item').forEach(function (other) {
          var trigger = $('.stack-trigger', other);
          var panel = $('.stack-content', other);
          var plus = $('.stack-plus', other);
          var active = other === item && willOpen;
          trigger.setAttribute('aria-expanded', String(active));
          other.classList.toggle('is-open', active);
          if (panel) panel.hidden = !active;
          if (plus) plus.textContent = active ? '−' : '+';
        });
      });
    });
  }

  /* ---------- 3b. What's New tab(切换 + 滑动底块 + 错峰进场) ---------- */
  function updateTabs() {
    var list = $('.update-tabs');
    if (!list) return;
    var host = list.parentNode;
    var btns = $$('.update-tab', list);
    var panels = $$('.update-panel', host);
    if (!btns.length || !panels.length) return;

    var pill = doc.createElement('span');
    pill.className = 'sj-tab-pill';
    pill.setAttribute('aria-hidden', 'true');
    list.insertBefore(pill, list.firstChild);
    list.classList.add('is-pill');

    function place(animate) {
      var b = $('.update-tab.is-active', list) || btns[0];
      if (!animate) pill.classList.add('is-instant');
      pill.style.width = b.offsetWidth + 'px';
      pill.style.height = b.offsetHeight + 'px';
      pill.style.transform = 'translate3d(' + b.offsetLeft + 'px,' + b.offsetTop + 'px,0)';
      if (!animate) { void pill.offsetWidth; pill.classList.remove('is-instant'); }
    }
    place(false);
    function refresh() { place(false); }
    window.addEventListener('resize', refresh);
    window.addEventListener('load', refresh);
    doc.addEventListener('jetson:langchange', refresh);
    if (doc.fonts && doc.fonts.ready && doc.fonts.ready.then) doc.fonts.ready.then(refresh);

    var current = $('.update-panel.is-active', host) || panels[0];
    var curIdx = 0;
    var timer = 0;
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = $('.update-panel[data-panel="' + btn.getAttribute('data-tab') + '"]', host);
        if (!next) return;
        var prev = current;
        var idx = btns.indexOf(btn);
        var dir = idx >= curIdx ? 1 : -1;
        curIdx = idx;
        current = next;
        btns.forEach(function (other) {
          var active = other === btn;
          other.classList.toggle('is-active', active);
          other.setAttribute('aria-selected', String(active));
        });
        place(true);
        window.clearTimeout(timer);
        panels.forEach(function (p) {
          if (p === next) return;
          p.classList.remove('sj-tab-out');
          p.style.top = '';
          p.style.removeProperty('--sj-dir');
          p.hidden = true;
        });
        if (prev === next) return;
        $$('.update-link', next).forEach(function (a, i) {
          a.classList.remove('sj-pre', 'sj-line');
          a.style.setProperty('--td', (i * 80) + 'ms');
        });
        next.hidden = false;
        prev.hidden = false;
        prev.style.top = prev.offsetTop + 'px';
        prev.style.setProperty('--sj-dir', String(dir));
        prev.classList.add('sj-tab-out');
        next.classList.add('sj-tab-in');
        timer = window.setTimeout(function () {
          prev.hidden = true;
          prev.classList.remove('sj-tab-out');
          prev.style.top = '';
          prev.style.removeProperty('--sj-dir');
          next.classList.remove('sj-tab-in');
          $$('.update-link', next).forEach(function (a) { a.style.removeProperty('--td'); });
        }, 640);
      });
    });
  }

  /* ---------- 4. 其余交互 ---------- */
  function images() {
    var fail = function (im) {
      if (im.getAttribute('data-fallback') && !im.dataset.fallbackUsed) return;
      im.classList.add('sj-img-fail');
    };
    [].slice.call(root.querySelectorAll('img')).forEach(function (im) {
      if (im.complete) {
        if (!im.naturalWidth && im.getAttribute('src')) { im.dispatchEvent(new Event('error')); fail(im); }
        return;
      }
      im.classList.add('sj-img');
      var show = function () { im.classList.add('sj-img-in'); };
      im.addEventListener('load', show, { once: true });
      im.addEventListener('error', function () { show(); fail(im); });
      window.setTimeout(show, 2600);
    });
  }

  function heroVideo() {
    var box = $('.hero-video[data-video-id]');
    if (!box) return;
    var thumb = $('.hero-thumb', box);
    if (thumb) {
      thumb.addEventListener('error', function () {
        if (thumb.dataset.fallback && !thumb.dataset.fallbackUsed) {
          thumb.dataset.fallbackUsed = '1';
          thumb.src = thumb.dataset.fallback;
        } else {
          thumb.style.display = 'none';
          var fb = $('.hero-fallback', box);
          if (fb) fb.style.display = 'block';
        }
      });
    }
    box.addEventListener('click', function (event) {
      if (box.classList.contains('is-playing')) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button === 1) return;
      event.preventDefault();
      var id = box.dataset.videoId;
      var frame = doc.createElement('iframe');
      frame.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1';
      frame.title = 'reComputer Rugged Series';
      frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      frame.allowFullscreen = true;
      frame.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      frame.loading = 'eager';
      box.appendChild(frame);
      box.classList.add('is-playing');
    });
  }

  function progress() {
    var bar = doc.createElement('div');
    bar.className = 'sj-progress';
    bar.setAttribute('aria-hidden', 'true');
    var fill = doc.createElement('i');
    bar.appendChild(fill);
    root.appendChild(bar);
    var ticking = false;
    function update() {
      ticking = false;
      var max = doc.documentElement.scrollHeight - window.innerHeight;
      var p = max > 0 ? Math.min(1, Math.max(0, (window.pageYOffset || 0) / max)) : 0;
      fill.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    }
    function onScroll() { if (!ticking) { ticking = true; window.requestAnimationFrame(update); } }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
  }

  function spotlight() {
    var fine = false;
    try { fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches; } catch (e) {}
    if (!fine || reduce) return;
    var SEL = '.journey-card,.hardware-card,.learning-card,.featured-project,.tool-link';
    var n = 0;
    $$(SEL).forEach(function (el) { el.classList.add('sj-glow'); n++; });
    if (!n) return;
    var raf = false, last = null;
    doc.addEventListener('pointermove', function (e) {
      last = e;
      if (raf) return;
      raf = true;
      window.requestAnimationFrame(function () {
        raf = false;
        var el = last && last.target && last.target.closest ? last.target.closest('.sj-glow') : null;
        if (!el) return;
        var r = el.getBoundingClientRect();
        el.style.setProperty('--mx', Math.round(last.clientX - r.left) + 'px');
        el.style.setProperty('--my', Math.round(last.clientY - r.top) + 'px');
      });
    }, { passive: true });
  }

  function init() {
    heroVideo();
    accordion();
    heroTimeline();
    collect();
    startReveal();
    images();
    progress();
    spotlight();
    updateTabs();
    window.addEventListener('load', function () { window.setTimeout(sweepAll, 300); });
    window.setTimeout(sweepAll, 1500);
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init);
  else init();
})();
