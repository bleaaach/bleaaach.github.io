/* ============================================================
   Seeed Jetson · 动效脚本 v2
   1. 首屏编排：时间驱动（打开就播，不依赖滚动）
   2. 段落编排：结构驱动，按元素类型给不同动作（标题揭幕 / 媒体揭开 /
      卡片级联 / 进度条生长 / 表格行扫描）
   3. 页面专属签名动作（终端打字、工具窗启动、角色卡翻入…）
   4. 视口同步：聚合站点在父文档里滚动，位置由父窗口 postMessage 送进来
   任何一步失败都退回静态呈现：不隐藏、不阻塞、不改布局。
   ============================================================ */
(function () {
  'use strict';
  var doc = document, body = doc.body;
  if (!body) return;

  var page = body.getAttribute('data-sj-page') || '';
  var reduce = false;
  try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  /* ---------- 视口 ---------- */
  var PARENT = null;
  try {
    if (window.parent && window.parent !== window && window.parent.document) PARENT = window.parent;
  } catch (e) {}

  var OFF = 0, VH = window.innerHeight || 900;

  function measure() {
    if (typeof window.__sjOff === 'number') {          /* 父窗口送来的，跨域也可用 */
      OFF = window.__sjOff;
      VH = window.__sjVh || VH;
      return;
    }
    if (PARENT && window.frameElement) {
      try {
        VH = PARENT.innerHeight || VH;
        OFF = window.frameElement.getBoundingClientRect().top || 0;
        return;
      } catch (e) {}
    }
    VH = window.innerHeight || doc.documentElement.clientHeight || 900;
    OFF = 0;                                           /* 独立页：自己滚，rect 就是视口坐标 */
  }

  /* 滚动进度：聚合站看父窗口送来的位置，独立页看自己的 scrollY */
  function prog() {
    return (typeof window.__sjOff === 'number') ? window.__sjOff : (window.pageYOffset || 0);
  }

  function inView(el, pad) {
    var r = el.getBoundingClientRect(), top = r.top + OFF;
    return top < VH * (pad || 0.92) && r.bottom + OFF > -60;
  }

  /* ---------- 通用工具 ---------- */
  function cs(el) { return window.getComputedStyle(el); }

  function skip(el) {
    if (!el || el.nodeType !== 1) return true;
    if (/^(SCRIPT|STYLE|LINK|TEMPLATE|NOSCRIPT|BR|HR)$/i.test(el.tagName)) return true;
    try {
      if (el.closest('[data-no-motion],.sj-nav,.sj-sub,.sj-footer,[aria-hidden="true"],details')) return true;
    } catch (e) { return true; }
    var c = cs(el);
    if (c.display === 'none' || c.visibility === 'hidden') return true;
    if (parseFloat(c.opacity) === 0 && !el.classList.contains('rv')) return true;
    if (c.position === 'fixed' || c.position === 'sticky') return true;
    var r = el.getBoundingClientRect();
    return r.width < 24 || r.height < 12;
  }

  /* 播放一次动画类，结束即摘掉，不留下任何变换残留 */
  function play(el, cls, delay) {
    if (!el) return;
    el.style.setProperty('--sd', (delay || 0) + 'ms');
    el.classList.remove('sj-pre', 'sj-pre--grow');
    el.classList.add(cls);
    var off = function () {
      el.removeEventListener('animationend', off);
      el.classList.remove(cls);
      el.style.removeProperty('--sd');
    };
    el.addEventListener('animationend', off);
    window.setTimeout(off, 2800);
  }

  /* 进入视口才执行的签名动作（长页深处的编排不能一加载就跑完） */
  var watch = [];
  function onSee(el, fn) { if (el) watch.push({ el: el, fn: fn, done: 0 }); }

  /* 把排队中的元素换成另一种动作；没排队就直接播 */
  var queue = [];
  function synth(el, cls, d) {
    for (var i = 0; i < queue.length; i++) {
      if (queue[i].el === el) { queue[i].cls = cls; queue[i].d = d; return; }
    }
    play(el, cls, d);
  }

  /* ============================================================
     一 · 首屏编排
     ============================================================ */
  var HERO_SEL = 'section.hero,section.cmp-hero,section.sec.hero,section#advantage,main>section:first-of-type,body>section:first-of-type';
  var OWN_HERO = /^(overview|platform-dark)$/.test(page);   /* 页面自带编排，不叠加 */
  var HERO = null;

  function heroAll(sel) { return HERO ? [].slice.call(HERO.querySelectorAll(sel)) : []; }

  function countText(el) {
    var raw = (el.textContent || '').trim();
    var m = raw.match(/^(\D*?)(\d[\d,]*)(\D*)$/);
    if (!m) return;
    var target = parseInt(m[2].replace(/,/g, ''), 10);
    if (!target || target < 2) return;
    var pre = m[1], suf = m[3], t0 = 0, dur = 1200;
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1);
      el.textContent = pre + Math.round(target * (1 - Math.pow(1 - p, 3))) + suf;
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = pre + m[2] + suf;
    }
    requestAnimationFrame(step);
  }

  function heroTimeline() {
    if (!HERO || reduce) return;
    HERO.classList.add('sj-hero');
    var used = [];

    function add(el, cls, d) {
      if (!el || used.indexOf(el) > -1) return;
      if (el.closest('.sj-nav,.sj-sub,.sj-footer,[aria-hidden="true"]')) return;
      if (!el.getClientRects().length) return;
      var c = cs(el);
      if (c.position === 'fixed' || c.position === 'sticky') return;
      if (c.animationName !== 'none') return;              /* 页面自己已经在动它 */
      used.push(el);
      if (el.classList.contains('rv')) el.classList.add('sj-rv-off');
      /* 绝对定位且有位移变换的（浮层、视差层）只做透明度，别把位置掀了 */
      if (c.position === 'absolute' && c.transform !== 'none' && /^(DIV|SPAN|IMG|FIGURE)$/.test(el.tagName)) {
        return play(el, 'sj-rise', d);
      }
      play(el, cls, d);
    }
    function each(sel, cls, d0, step, max) {
      heroAll(sel).forEach(function (el, i) {
        if (max && i >= max) return;
        add(el, cls, d0 + i * (step || 0));
      });
    }

    /* 连线描线 */
    heroAll('svg path,svg line,svg polyline').forEach(function (p, i) {
      if (!p.getTotalLength) return;
      var len = 0;
      try { len = p.getTotalLength(); } catch (e) {}
      if (!len || len < 40) return;
      if (cs(p).animationName !== 'none') return;
      p.style.strokeDasharray = len + 'px';
      p.style.setProperty('--len', len + 'px');
      used.push(p);
      play(p, 'sj-draw', i * 90);
    });
    heroAll('svg circle,svg .via,svg .dot').forEach(function (c, i) { add(c, 'sj-ping', 380 + i * 90); });

    /* 文案阶梯 */
    each('.crumb,.kicker,.hero-kicker', 'sj-drop', 40, 0, 2);
    each('.badge,.eyebrow,.pill,.hero-tag,.mono-tag,.tag', 'sj-drop', 100, 60, 3);
    each('h1', 'sj-mask', 150, 0, 1);
    each('.lede,.lead,.sub,.hero-lede', 'sj-rise', 380, 0, 2);
    each('.cta>*,.ctas>*,.cta-row>*', 'sj-pop', 470, 95, 4);
    each('.stats>*,dl.stats>*,.stat-row>*', 'sj-rise', 540, 85, 5);

    /* 首屏画面 */
    each('.hero-art,.hero-media,.hero-visual,figure.stage,.showcase,.hero-panel,.rail>figure,.scroll-ind', 'sj-mask', 280, 0, 3);

    /* 数字滚动（data-count 交给计数器） */
    heroAll('.stats dd,.stats b,.stat b').forEach(function (el, i) {
      if (el.hasAttribute('data-count') || el.sjCounted) return;
      if (!/^\D*?\d[\d,]*\D*$/.test((el.textContent || '').trim())) return;
      el.sjCounted = 1;
      window.setTimeout(function () { countText(el); }, 560 + i * 80);
    });
  }

  /* ============================================================
     二 · 段落编排（结构驱动：内容带 → 子块 → 组内卡片）
     ============================================================ */
  function variant(el) {
    if (/^(H2|H3)$/.test(el.tagName)) return 'sj-mask';
    if (/^FIGURE$/.test(el.tagName)) return 'sj-mask';
    if (el.matches('[class*="bar"]>i,[class*="meter"]>i,[class*="progress"]>i')) return 'sj-grow';
    if (el.matches('.eyebrow,.sec-kicker,.kicker,[class*="thumb"]')) return 'sj-drop';
    return 'sj-rise';
  }

  function addItem(el, d) {
    if (queue.length > 190) return;
    if (!el || el.sjQ) return;
    if (skip(el)) return;
    var c = cs(el);
    if (c.animationName !== 'none') return;
    el.sjQ = 1;
    if (el.classList.contains('rv')) el.classList.add('sj-rv-off');
    queue.push({ el: el, cls: variant(el), d: d || 0, done: 0 });
  }

  function pushBand(band, depth) {
    var kids = [].slice.call(band.children).filter(function (k) { return !skip(k); });
    if (!kids.length) { addItem(band, 0); return; }
    if (kids.length === 1 && depth < 3) { pushBand(kids[0], depth + 1); return; }

    kids.forEach(function (k) {
      var ck = cs(k), g = [].slice.call(k.children).filter(function (x) { return !skip(x); });
      var isGroup = /grid|flex/.test(ck.display) && g.length >= 2 && g.length <= 12 && k.offsetHeight < VH * 1.7;
      if (isGroup) g.forEach(function (x, i) { addItem(x, Math.min(i, 5) * 68); });
      else addItem(k, 0);
    });
  }

  function collect() {
    var roots = [].slice.call(doc.querySelectorAll('main>*,body>section,body>div,body>article,body>main'));
    roots.forEach(function (band) {
      if (HERO && (band === HERO || HERO.contains(band) || band.contains(HERO))) return;
      if (skip(band)) return;
      pushBand(band, 0);
    });

    /* 表格行：自上而下扫描 */
    [].forEach.call(doc.querySelectorAll('table tbody'), function (tb) {
      if (HERO && HERO.contains(tb)) return;
      [].forEach.call(tb.rows, function (tr, i) {
        if (i > 11 || tr.sjQ || skip(tr)) return;
        tr.sjQ = 1;
        queue.push({ el: tr, cls: 'sj-rise', d: i * 52, done: 0 });
      });
    });
  }

  function arm() {
    queue.forEach(function (q) {
      q.el.classList.add('sj-pre');
      if (q.cls === 'sj-grow') q.el.classList.add('sj-pre--grow');
    });
    void body.offsetHeight;                    /* 先让隐藏态落地 */
  }

  function sweep() {
    measure();
    sweep.last = prog();
    for (var i = 0; i < queue.length; i++) {
      var q = queue[i];
      if (q.done || !q.el.isConnected) continue;
      if (inView(q.el)) { q.done = 1; play(q.el, q.cls, q.d); }
    }
    for (var w = 0; w < watch.length; w++) {
      var it = watch[w];
      if (it.done || !it.el.isConnected) continue;
      if (inView(it.el, 0.86)) {
        it.done = 1;
        it.el.classList.remove('sj-pre');
        try { it.fn(); } catch (e) {}
      }
    }
    for (var c = 0; c < counters.length; c++) {
      var el = counters[c];
      if (el.sjCounted) continue;
      if (inView(el, 0.95)) { el.sjCounted = 1; runCount(el); }
    }
  }

  /* ---------- 数字滚动 ---------- */
  var counters = page === 'overview' ? [] : [].slice.call(doc.querySelectorAll('[data-count]'));

  function runCount(el) {
    var target = parseFloat(el.getAttribute('data-count')) || 0;
    var suffix = el.getAttribute('data-suffix') || '';
    var dur = 1250, t0 = 0;
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- 图片淡入 ---------- */
  function imageFade() {
    [].slice.call(doc.images || []).forEach(function (im) {
      try { if (im.closest('.sj-nav,.sj-sub,.sj-footer')) return; } catch (e) {}
      if (im.complete && im.naturalWidth) return;
      im.classList.add('sj-img');
      var show = function () { im.classList.add('sj-img-in'); };
      im.addEventListener('load', show, { once: true });
      im.addEventListener('error', show, { once: true });
      window.setTimeout(show, 2600);
    });
  }

  /* ============================================================
     三 · 页面签名动作
     ============================================================ */
  var EXTRA = {
    /* 解决方案：终端逐行打字 + 末尾光标（滚到位才开始） */
    solutions: function () {
      var term = doc.querySelector('.term');
      if (!term) return;
      onSee(term, function () {
        var lines = [].slice.call(term.querySelectorAll('.ln'));
        lines.forEach(function (ln, i) { play(ln, 'sj-line', i * 115); });
        var last = lines[lines.length - 1];
        if (last && !last.querySelector('.sj-term-caret')) {
          var caret = doc.createElement('span');
          caret.className = 'sj-term-caret';
          caret.setAttribute('aria-hidden', 'true');
          last.appendChild(caret);
        }
      });
    },

    /* DevTools：窗口启动 → 进度条跑满 → 浮动信息卡依次亮起 */
    software: function () {
      var win = doc.querySelector('.showcase .win');
      if (win && cs(win).animationName === 'none') synth(win, 'sj-win', 240);
      [].slice.call(doc.querySelectorAll('.float-prog .bar>i,.float-prog .bar i')).forEach(function (b) {
        if (cs(b).display !== 'none') synth(b, 'sj-grow', 900);
      });
      [].slice.call(doc.querySelectorAll('.showcase .float')).forEach(function (f, i) {
        var c = cs(f);
        if (c.display === 'none' || c.opacity === '0') return;
        synth(f, 'sj-rise', 780 + i * 150);
      });
    },

    /* 选系列：三张角色卡翻入 */
    'series-select': function () {
      [].slice.call(doc.querySelectorAll('article.series')).forEach(function (el, i) {
        synth(el, 'sj-flip', 240 + i * 130);
      });
    },

    /* 教程：首屏插画逐个落下 */
    tutorials: function () {
      var art = doc.querySelector('.hero-art');
      if (!art) return;
      [].slice.call(art.querySelectorAll('img')).forEach(function (im, i) {
        var c = cs(im);
        if (c.animationName !== 'none') return;
        if (c.position === 'absolute' && c.transform !== 'none') return;
        play(im, 'sj-pop', 520 + i * 130);
      });
    },

    /* reComputer J：参数条依次生长 */
    'recomputer-j': function () {
      var host = doc.querySelector('.specs') || doc.querySelector('.spec');
      if (!host) return;
      onSee(host, function () {
        [].slice.call(host.querySelectorAll('.bar>i,.bar i')).forEach(function (b, i) {
          setTimeout(function () { play(b, 'sj-grow', 0); }, i * 90);
        });
      });
    }
  };

  /* ============================================================
     四 · 启动
     ============================================================ */
  measure();
  HERO = OWN_HERO ? null : doc.querySelector(HERO_SEL);

  /* 开演：等外壳把舞台掀开（sj-show）再动，否则动画全在淡出层后面放完了 */
  var started = false;
  function startAct() {
    if (started) return;
    started = true;
    if (HERO) HERO.classList.remove('sj-hero-prep');
    heroTimeline();
    try { if (EXTRA[page]) EXTRA[page](); } catch (e) {}
    sweep();
  }

  if (!reduce && !OWN_HERO) {
    collect();
    if (queue.length) arm();
    if (HERO) HERO.classList.add('sj-hero-prep');   /* 舞台还没亮，首屏先别露出来 */
    if (PARENT) {
      window.addEventListener('message', function (e) {
        var d = e.data || {};
        if (d.type === 'sj-show') { measure(); startAct(); }
      });
      window.setTimeout(startAct, 1400);            /* 兜底：外壳没喊也自己开演 */
    } else {
      startAct();
    }
  }
  imageFade();

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      if (sweep.last == null || Math.abs(prog() - sweep.last) > 20) sweep();
    });
  }

  window.addEventListener('message', function (e) {
    var d = e.data || {};
    if (d.type !== 'sj-view') return;
    if (typeof d.off === 'number') window.__sjOff = d.off;
    if (typeof d.h === 'number') window.__sjVh = d.h;
    onScroll();
  });

  var host = PARENT || window;
  host.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  window.addEventListener('load', onScroll);
  window.addEventListener('sj:avail', onScroll);
  [60, 200, 600, 1200, 2400].forEach(function (t) { window.setTimeout(onScroll, t); });
  if (window.ResizeObserver) {
    try { new ResizeObserver(onScroll).observe(body); } catch (e) {}
  }
  if (!reduce) sweep();
})();
