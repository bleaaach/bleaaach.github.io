/* Theme / language bootstrap.
   Loaded synchronously in <head> by every page so the theme is applied before
   first paint (no light flash on a dark page).

   Order of preference: saved preference → OS colour scheme → light (the brand
   default). The visual system ships both palettes: light "Xiao" paper and the
   deep navy night palette defined in theme-dark.css.

   The saved preference is mirrored to three stores because the site is opened
   in contexts that block some of them (in-app webviews, sandboxed previews,
   storage-partitioned iframes). localStorage is the primary store; the cookie
   survives when only localStorage is blocked, and window.name survives a
   same-tab page switch even when both storage and cookies are unavailable. */
(function () {
  var root = document.documentElement;
  var KEY = 'jetson-theme';
  var ONE_YEAR = 60 * 60 * 24 * 365;

  // Progressive enhancement hook: scroll-reveal states only apply when JS runs.
  root.classList.add('js');

  function valid(value) {
    return value === 'light' || value === 'dark' ? value : null;
  }
  function readCookie() {
    var m = document.cookie.match(/(?:^|;\s*)jetson-theme=(dark|light)(?:;|$)/);
    return m ? m[1] : null;
  }
  function readName() {
    var m = /(?:^|;)jetson-theme=(dark|light)(?:;|$)/.exec(window.name || '');
    return m ? m[1] : null;
  }
  function readSaved() {
    try {
      var stored = valid(localStorage.getItem(KEY));
      if (stored) return stored;
    } catch (e) {}
    return readCookie() || readName();
  }

  // Shared writer: nav.js calls this so every store stays in step.
  window.jetsonPersistTheme = function (next) {
    if (!valid(next)) return;
    try { localStorage.setItem(KEY, next); } catch (e) {}
    try { document.cookie = KEY + '=' + next + '; path=/; max-age=' + ONE_YEAR + '; SameSite=Lax'; } catch (e) {}
    try {
      var rest = String(window.name || '')
        .replace(/(?:^|;)jetson-theme=(?:dark|light)(?:;|$)/g, ';')
        .replace(/^;+|;+$/g, '');
      window.name = (rest ? rest + ';' : '') + KEY + '=' + next;
    } catch (e) {}
  };

  var theme = readSaved();
  if (theme) {
    // Coming from the cookie/window.name fallback (blocked storage, or a moved
    // origin): seed the primary store so the next tab starts where this one is.
    try {
      if (localStorage.getItem(KEY) !== theme) window.jetsonPersistTheme(theme);
    } catch (e) {
      window.jetsonPersistTheme(theme);
    }
  } else {
    theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  root.setAttribute('data-theme', theme);
  root.style.colorScheme = theme;

  // Only pages that ship a CN dictionary can honour a saved language.
  if (root.hasAttribute('data-i18n')) {
    try {
      var lang = localStorage.getItem('jetson-lang');
      if (lang === 'cn' || lang === 'en') root.setAttribute('lang', lang === 'cn' ? 'zh-CN' : 'en');
    } catch (e) {}
  }

  // Keep the browser chrome in step with the page surface.
  window.jetsonThemeMeta = function (next) {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'dark' ? '#0b122e' : '#f7faf7');
  };
  window.jetsonThemeMeta(theme);

  function paint(next) {
    if (!valid(next) || root.getAttribute('data-theme') === next) return;
    root.setAttribute('data-theme', next);
    root.style.colorScheme = next;
    window.jetsonThemeMeta(next);
    document.dispatchEvent(new CustomEvent('jetson:themechange', { detail: { theme: next } }));
  }

  // Another tab flipped the theme: follow it without a reload.
  window.addEventListener('storage', function (e) {
    if (e.key === KEY) paint(e.newValue);
  });

  // Tab switching / wake / bfcache restore: re-read the shared preference in
  // case the storage event was missed while this tab was frozen or hidden.
  function syncSaved() {
    var saved = readSaved();
    if (saved) paint(saved);
  }
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) syncSaved();
  });
  window.addEventListener('focus', syncSaved);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) syncSaved();
  });

  // Some browser extensions / forced-light helpers rewrite <html data-theme>
  // after page scripts run (observed: data-theme/style.colorScheme reset to
  // light while our saved preference is dark). Re-assert the saved preference
  // whenever anything external touches theme attributes. Frozen design boards
  // opt out via data-theme-locked.
  function enforceSaved() {
    if (root.hasAttribute('data-theme-locked')) return;
    var saved = readSaved();
    if (!saved) return;
    if (root.getAttribute('data-theme') !== saved) root.setAttribute('data-theme', saved);
    if (root.style.colorScheme !== saved) root.style.colorScheme = saved;
    window.jetsonThemeMeta(saved);
  }
  if (window.MutationObserver) {
    new MutationObserver(enforceSaved).observe(root, {
      attributes: true,
      attributeFilter: ['data-theme', 'style', 'data-theme-locked']
    });
  }
  document.addEventListener('DOMContentLoaded', enforceSaved);
  window.addEventListener('load', enforceSaved);
  setTimeout(enforceSaved, 0);
  setTimeout(enforceSaved, 400);
  setTimeout(enforceSaved, 1500);
})();
