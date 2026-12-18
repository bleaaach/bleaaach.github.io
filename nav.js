// Active nav state + responsive hamburger menu.
(function () {
  'use strict';

  // 统一线性图标：SiteLayout 在 nav.js 之前加载 /sj-icons.js；缺失时退回 Phosphor 字体图标
  function ico(name) {
    return window.sjIcon ? window.sjIcon(name) : '<i class="ph ' + name + '" aria-hidden="true"></i>';
  }

  const nav = document.querySelector('header nav');
  if (!nav) return;

  const navLinks = nav.querySelector('.nav-links');

  // Active page highlight. Astro serves clean URLs (`/products`, `/products/`),
  // so normalise the trailing slash before matching `data-page`.
  const path = location.pathname.replace(/\/+$/, '');
  const segment = path.split('/').pop();
  // Home is served at /tag/nvidia.html (nginx returns index.html without redirect).
  const page = path === '/tag/nvidia.html' || !segment || segment === 'index' ? 'index' : segment.replace('.html', '');
  if (navLinks) {
    navLinks.querySelectorAll('a[data-page]').forEach((a) => {
      if (a.dataset.page === page) {
        a.classList.add('active');
        // the Support dropdown underlines when Resources / FAQ is current
        const drop = a.closest('.nav-drop');
        if (drop) drop.classList.add('active');
      }
    });
  }

  // Support dropdown: click to toggle, close on outside click or Escape.
  function initDropdown() {
    const drops = nav.querySelectorAll('.nav-drop');
    if (!drops.length) return;
    const closeAll = (except) => {
      drops.forEach((d) => {
        if (d === except) return;
        d.classList.remove('open');
        const t = d.querySelector('.nav-drop-toggle');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
    };
    drops.forEach((drop) => {
      const toggle = drop.querySelector('.nav-drop-toggle');
      if (!toggle) return;
      toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = drop.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(open));
        closeAll(drop);
      });
      drop.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
          drop.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.nav-drop')) closeAll(null);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAll(null);
    });
  }

  initDropdown();

  // Mobile hamburger: inject button + drawer CTA, then wire toggling.
  function initMobileNav() {
    if (!navLinks) return;

    navLinks.id = 'nav-menu';

    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'mobile-menu-toggle';
    toggle.setAttribute('aria-label', 'Toggle navigation menu');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', 'nav-menu');
    toggle.innerHTML =
      '<span class="hamburger"><span></span><span></span><span></span></span>';

    const mobileCta = document.createElement('div');
    mobileCta.className = 'mobile-cta';
    mobileCta.innerHTML =
      '<a href="/products" class="btn btn-primary">Explore Products <span class="arrow">\u2192</span></a>';
    navLinks.appendChild(mobileCta);
    // injected after the dictionary pass ran, so localize it here
    if (typeof window.applyI18nTo === 'function') window.applyI18nTo(mobileCta);

    nav.appendChild(toggle);

    const isOpen = () => navLinks.classList.contains('active');

    const setOpen = (open) => {
      toggle.classList.toggle('active', open);
      navLinks.classList.toggle('active', open);
      toggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    };

    toggle.addEventListener('click', () => setOpen(!isOpen()));

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setOpen(false);
    });

    window.addEventListener(
      'resize',
      () => {
        if (window.innerWidth >= 900) setOpen(false);
      },
      { passive: true }
    );
  }

  initMobileNav();

  // ------------------------------------------------------------------
  // Theme + language controls
  // ------------------------------------------------------------------
  function initControls() {
    var nav = document.querySelector('header nav');
    if (!nav) return;
    if (document.querySelector('.theme-controls')) return;

    // NB: the mobile drawer also contains an `a.btn` (injected above), so pick
    // the desktop CTA whose parent is a direct child of <nav>.
    var ctaLink = Array.prototype.slice.call(nav.querySelectorAll('a.btn'))
      .filter(function (a) { return a.parentElement && a.parentElement.parentElement === nav; })[0];
    var host = ctaLink ? ctaLink.parentElement : null;
    var wrap = document.createElement('div');
    wrap.className = 'theme-controls';

    // Only pages that ship a CN dictionary opt in via <html data-i18n>.
    // Everywhere else the content is English only, so offering a language
    // switch would set lang="zh-CN" over English text.
    var supportsI18n = document.documentElement.hasAttribute('data-i18n');

    // Theme toggle: sun/moon icon, persisted by theme-init.js on the next load.
    // Frozen light-only design boards opt out via data-theme-locked.
    var themeLocked = document.documentElement.hasAttribute('data-theme-locked');
    var themeBtn = document.createElement('button');
    themeBtn.type = 'button';
    themeBtn.className = 'tc-btn tc-theme';
    themeBtn.innerHTML = ico('ph-moon');

    var langBtn = document.createElement('button');
    langBtn.type = 'button';
    langBtn.className = 'tc-btn tc-lang';
    langBtn.setAttribute('aria-label', 'Switch language');

    if (!themeLocked) wrap.appendChild(themeBtn);
    if (supportsI18n) wrap.appendChild(langBtn);
    if (host) nav.insertBefore(wrap, host);
    else nav.appendChild(wrap);

    function currentTheme() {
      return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    }
    function paintThemeBtn() {
      var dark = currentTheme() === 'dark';
      themeBtn.innerHTML = ico(dark ? 'ph-sun' : 'ph-moon');
      var text = label(dark ? 'Switch to light' : 'Switch to dark');
      themeBtn.setAttribute('title', text);
      themeBtn.setAttribute('aria-label', text);
      themeBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    }
    function applyTheme(next, persist) {
      document.documentElement.setAttribute('data-theme', next);
      document.documentElement.style.colorScheme = next;
      if (persist) {
        if (typeof window.jetsonPersistTheme === 'function') window.jetsonPersistTheme(next);
        else { try { localStorage.setItem('jetson-theme', next); } catch (e) {} }
      }
      if (typeof window.jetsonThemeMeta === 'function') window.jetsonThemeMeta(next);
      paintThemeBtn();
      document.dispatchEvent(new CustomEvent('jetson:themechange', { detail: { theme: next } }));
    }
    themeBtn.addEventListener('click', function () {
      applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', true);
    });
    // theme-init.js broadcasts when another tab flips the theme.
    document.addEventListener('jetson:themechange', paintThemeBtn);

    function currentLang() {
      return (document.documentElement.getAttribute('lang') || 'en').indexOf('zh') === 0 ? 'cn' : 'en';
    }
    // .theme-controls is outside the dictionary pass (it repaints its own
    // labels), so look the English string up for the current language here.
    function label(en) {
      return typeof window.i18nT === 'function' ? window.i18nT(en) : en;
    }
    function paintLangBtn() {
      if (!supportsI18n) return;
      langBtn.textContent = currentLang() === 'cn' ? 'EN' : '中文';
      langBtn.setAttribute('title', currentLang() === 'cn' ? 'Switch to English' : '切换到中文');
      langBtn.setAttribute('aria-label', label('Switch language'));
    }
    function applyLang(lang) {
      if (!supportsI18n) return;
      document.documentElement.setAttribute('lang', lang === 'cn' ? 'zh-CN' : 'en');
      if (typeof window.applyI18n === 'function') window.applyI18n(lang);
      paintLangBtn();
      // sections that render their own copy (the sticky ecosystem stage) listen
      // for this instead of relying on the dictionary pass
      document.dispatchEvent(new CustomEvent('jetson:langchange', { detail: { lang: lang } }));
    }
    paintThemeBtn();
    if (supportsI18n) {
      langBtn.addEventListener('click', function () {
        var next = currentLang() === 'cn' ? 'en' : 'cn';
        try { localStorage.setItem('jetson-lang', next); } catch (e) {}
        applyLang(next);
      });
      paintLangBtn();
      // i18n.js loads after this file: the labels painted above are English
      // until the dictionary lands, so repaint them once it dispatches.
      document.addEventListener('jetson:langchange', function () {
        paintLangBtn();
        paintThemeBtn();
      });
      if (currentLang() === 'cn' && typeof window.applyI18n === 'function') {
        window.applyI18n('cn');
      }
    } else {
      // theme-init may have restored a saved CN preference from another page.
      document.documentElement.setAttribute('lang', 'en');
    }
  }

  initControls();
})();
