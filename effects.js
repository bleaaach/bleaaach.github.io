/**
 * Seeed Jetson UI Effects
 * Minimal interactions: header scroll state, mobile menu, counters,
 * plus the scroll-driven set borrowed from the Verkos reference build:
 * word-by-word headline reveal, the hero background rotation and the
 * curriculum tick field.
 */

(function () {
  'use strict';

  const easeOutExpo = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

  // Observers that outlive the call that created them. An IntersectionObserver
  // with no reachable JS reference can be collected, which leaves every element
  // it was watching frozen in its pre-animation state.
  const observerKeepAlive = [];
  const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ------------------------------------------------------------------
  // Rolling number counters
  // ------------------------------------------------------------------
  function initCounters(rootEl) {
    // Reduced motion: the markup already carries the final value, so there is
    // nothing to roll toward — just leave the static number in place.
    if (reducedMotion()) return;

    const root = rootEl || document;
    const counterEls = root.querySelectorAll('[data-count]');
    if (counterEls.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !entry.target.dataset.counted) {
          entry.target.dataset.counted = 'true';
          const target = parseInt(entry.target.dataset.count, 10);
          const duration = parseInt(entry.target.dataset.countDuration || 2000, 10);
          animateNumber(entry.target, target, duration);
        }
      });
    }, { threshold: 0.5 });

    observerKeepAlive.push(observer);
    counterEls.forEach((el) => observer.observe(el));
  }

  function animateNumber(el, target, duration) {
    const start = performance.now();
    const initialValue = parseInt(el.textContent, 10) || 0;
    const suffix = el.dataset.suffix || '';

    function update(time) {
      const elapsed = time - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutExpo(progress);
      const value = Math.floor(initialValue + (target - initialValue) * eased);
      el.textContent = value.toLocaleString() + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target.toLocaleString() + suffix;
      }
    }

    requestAnimationFrame(update);
  }

  // ------------------------------------------------------------------
  // Hero background rotation
  // Every .hero-layer is a real demo photograph; one is visible at a time
  // and the set advances on a timer. Idle while the hero is off-screen or
  // the tab is hidden, so the page costs nothing once you scroll past.
  // ------------------------------------------------------------------
  function initHeroRotate() {
    const host = document.querySelector('[data-hero-rotate]');
    if (!host) return;
    const layers = Array.prototype.slice.call(host.querySelectorAll('.hero-layer'));
    if (layers.length === 0) return;

    let index = 0;
    layers[0].classList.add('is-on');
    if (layers.length < 2 || reducedMotion()) return;

    const interval = Math.max(2000, parseInt(host.dataset.interval, 10) || 6000);
    let timer = 0;
    let visible = true;

    // Warm the upcoming layer so the crossfade never lands on an unloaded
    // lazy image. Layers 3+ are `loading="lazy"`, so the browser will not
    // fetch them until this nudges them.
    function preload(i) {
      const el = layers[i % layers.length];
      if (!el || el.dataset.preloaded) return;
      el.dataset.preloaded = 'true';
      const src = el.currentSrc || el.getAttribute('src');
      if (src) { const loader = new Image(); loader.src = src; }
    }

    function step() {
      layers[index].classList.remove('is-on');
      index = (index + 1) % layers.length;
      layers[index].classList.add('is-on');
      preload(index + 1);
      syncDots();
    }

    preload(1);
    preload(2);
    function start() {
      if (timer || !visible || document.hidden) return;
      timer = window.setInterval(step, interval);
    }
    function stop() {
      if (!timer) return;
      window.clearInterval(timer);
      timer = 0;
    }

    // Carousel dots (`.hero-dots button`), when present: keep the active dot
    // in sync, jump on click, pause while the pointer/focus rests on the hero.
    // The dots live on the hero section, not inside the rotated image host.
    const dotsScope = host.closest('.x-hero') || host;
    const dots = Array.prototype.slice.call(dotsScope.querySelectorAll('.hero-dots button'));
    function syncDots() {
      dots.forEach((dot, i) => dot.classList.toggle('is-on', i === index));
    }
    syncDots();
    if (dots.length) {
      dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
          if (i === index) return;
          layers[index].classList.remove('is-on');
          index = i;
          layers[index].classList.add('is-on');
          syncDots();
        });
      });
      const hoverPause = () => stop();
      const hoverResume = () => start();
      dotsScope.addEventListener('mouseenter', hoverPause);
      dotsScope.addEventListener('mouseleave', hoverResume);
      dotsScope.addEventListener('focusin', hoverPause);
      dotsScope.addEventListener('focusout', hoverResume);
    }

    start();
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else start();
    });

    if ('IntersectionObserver' in window) {
      const visibilityObserver = new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
        if (visible) start();
        else stop();
      }, { threshold: 0 });
      observerKeepAlive.push(visibilityObserver);
      visibilityObserver.observe(host);
    }
  }

  // ------------------------------------------------------------------
  // Generic scroll entrance
  // Any [data-reveal] element fades up once when it enters the viewport.
  // gated behind html.js (added by theme-init.js) so no-JS pages show all.
  // ------------------------------------------------------------------
  function initReveal() {
    const els = document.querySelectorAll('[data-reveal]');
    if (!els.length) return;
    if (reducedMotion() || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.15 });
    els.forEach((el) => observer.observe(el));
  }

  // ------------------------------------------------------------------
  // Curriculum tick field
  // The ticks are one-per-lesson; they draw in once when the matrix enters
  // the viewport, then stay put. No rAF loop, no scroll handler.
  // ------------------------------------------------------------------
  function initCurriculum() {
    const grid = document.querySelector('[data-curriculum]');
    if (!grid) return;
    if (reducedMotion() || !('IntersectionObserver' in window)) {
      grid.classList.add('in');
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      grid.classList.add('in');
      observer.disconnect();
    }, { threshold: 0.2 });
    observerKeepAlive.push(observer);
    observer.observe(grid);
  }

  // ------------------------------------------------------------------
  // Header scroll state
  // ------------------------------------------------------------------
  function initHeaderScroll() {
    const header = document.querySelector('header');
    if (!header) return;

    let lastScrollY = window.scrollY;

    function onScroll() {
      const scrollY = window.scrollY;
      if (scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
      lastScrollY = scrollY;
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ------------------------------------------------------------------
  // Media-frame shimmer
  // Each .media-frame--loading shows a shimmer until its image resolves
  // (or fails), then the frame settles into its product plate.
  // ------------------------------------------------------------------
  function initMediaFrames() {
    const frames = document.querySelectorAll('.media-frame--loading');
    frames.forEach((frame) => {
      const img = frame.querySelector('img');
      if (!img) { frame.classList.remove('media-frame--loading'); return; }
      const done = () => frame.classList.remove('media-frame--loading');
      if (img.complete) done();
      else {
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', done, { once: true });
      }
    });
  }

  // ------------------------------------------------------------------
  // Scroll reveal
  // Section furniture arrives instead of being simply printed. Elements are
  // tagged here (not in markup) so the page still renders complete when JS
  // fails or motion is reduced.
  // ------------------------------------------------------------------
  const REVEAL_SELECTOR = [
    '.block-head',
    '.lineup-head',
    '.section-header',
    '.card',
    '.why-list .row',
    '.stack-matrix .row',
    '.lfaq details',
    '.logo-row',
    '.nd-item',
  ].join(',');

  function initReveals() {
    if (reducedMotion() || !('IntersectionObserver' in window)) return;
    const items = Array.prototype.slice.call(document.querySelectorAll(REVEAL_SELECTOR));
    if (items.length === 0) return;

    let revealed = 0;

    const revealNow = (el) => {
      el.classList.add('reveal-in');
      revealed += 1;
      observer.unobserve(el);
      // hand the element back to its own hover transitions once it has landed
      window.setTimeout(() => {
        el.classList.remove('reveal-init');
        el.style.removeProperty('--reveal-delay');
      }, 1150);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) revealNow(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    observerKeepAlive.push(observer);

    // stagger within a row so a grid resolves as a wave, not a block
    let lastParent = null;
    let n = 0;
    items.forEach((el) => {
      if (el.parentElement !== lastParent) {
        lastParent = el.parentElement;
        n = 0;
      }
      el.style.setProperty('--reveal-delay', Math.min(n++ * 60, 300) + 'ms');
      el.classList.add('reveal-init');
      observer.observe(el);
    });

    // Safety net: if the observer never delivers a single entry (blocked
    // rendering lifecycle, headless capture, exotic embedder) the page must
    // not stay at opacity 0. Drop the whole effect rather than blank content.
    window.setTimeout(() => {
      if (revealed > 0) return;
      items.forEach((el) => {
        el.classList.remove('reveal-init');
        el.style.removeProperty('--reveal-delay');
      });
      observer.disconnect();
    }, 2500);
  }

  // ------------------------------------------------------------------
  // Hero parallax
  // The photograph drifts slower than the page; the pin field and the copy
  // stay put, which reads as depth rather than as a moving picture.
  // ------------------------------------------------------------------
  function initHeroParallax() {
    const hero = document.querySelector('.hero-immersive');
    const bg = hero && hero.querySelector('.hero-bg');
    if (!bg || reducedMotion()) return;

    let ticking = false;
    let heroHeight = hero.offsetHeight;

    function paint() {
      ticking = false;
      const y = window.scrollY;
      if (y > heroHeight + 200) return;
      bg.style.transform = 'translate3d(0,' + (y * 0.16).toFixed(2) + 'px,0)';
    }

    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(paint);
    }, { passive: true });
    window.addEventListener('resize', function () { heroHeight = hero.offsetHeight; });
    paint();
  }

  // ------------------------------------------------------------------
  // Public API
  // ------------------------------------------------------------------
  window.initEffects = function (rootEl) {
    initCounters(rootEl);
  };

  // ------------------------------------------------------------------
  // Bootstrap
  // ------------------------------------------------------------------
  function boot() {
    initHeaderScroll();
    initCounters();
    initHeroRotate();
    initCurriculum();
    initReveal();
    initReveals();
    initHeroParallax();
    initMediaFrames();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
