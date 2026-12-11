/**
 * tutorials-render.js
 * Rendering logic for the tutorials page
 */

(function() {
  'use strict';

  // ==================== DATA & HELPERS ====================
  const DATA = window.TUTORIAL_DATA || { tutorials: [], cats: [] };
  const GH = window.TUTORIALS_GH || { lessons: {}, repoStars: null };
  const WIKI = Array.isArray(window.WIKI_ARTICLES) ? window.WIKI_ARTICLES : [];
  const GROUPS = window.WIKI_GROUPS || { jetpack72: [], deepdives: [], cats: {} };

  const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const repaint = el => { if (el && typeof window.applyI18nTo === 'function') window.applyI18nTo(el); };

  const REPOS = {
    beginners: 'Seeed-Projects/reComputer-Jetson-for-Beginners',
    robot: 'Seeed-Projects/mobile-robot-full-stack-course',
  };

  const COURSES = [
    {
      key: 'beginners',
      name: 'reComputer for Beginners',
      icon: 'ph-rocket',
      accent: 'accent-beginners',
      repo: REPOS.beginners,
      desc: 'From first boot to your first AI demo: platform overview, Python, CUDA, TensorRT, Docker, computer vision, offline LLMs and generative AI. All in Chinese, zero prerequisites.',
    },
    {
      key: 'robot',
      name: 'Mobile Robot Full-Stack',
      icon: 'ph-car',
      accent: 'accent-robot',
      repo: REPOS.robot,
      desc: 'From chassis to autonomy: ROS 2, multi-camera vision, LiDAR, SLAM, navigation and visual-language navigation (M1–M7).',
    },
  ];

  const TOPICS = [
    { key: 'jetpack72', name: 'JetPack 7.2', icon: 'ph-cpu', url: 'https://wiki.seeedstudio.com/NVIDIA_Jetson/' },
    { key: 'deepdives', name: 'Technical Deep Dives', icon: 'ph-brain', url: 'https://wiki.seeedstudio.com/jetson_jetpack_l4t_ubuntu_kernel_uefi/' },
  ];

  const WIKI_LIMIT = 9;
  const state = { wcat: 'all', showAll: false };

  // ==================== UTILITY FUNCTIONS ====================
  function courseOf(t) {
    return (t.c === 'mobile' || (t.sourceHint || '').includes('mobile-robot')) ? 'robot' : 'beginners';
  }

  function courseLessons(key) {
    return DATA.tutorials.filter(t => courseOf(t) === key);
  }

  function lessonThumb(t) {
    const m = (t.md || '').match(/<img[^>]*src="([^"]+)"[^>]*>|!\[[^\]]*\]\(([^)]+)\)/);
    let src = m ? (m[1] || m[2]) : '';
    if (!src) return '';
    if (!/^https?:/.test(src) && t.imgBase) src = t.imgBase + src.replace(/^\.\//, '');
    return src;
  }

  function coverOf(key) {
    const one = courseLessons(key).find(t => lessonThumb(t));
    return one ? lessonThumb(one) : '';
  }

  function fmtDate(s) {
    if (!s) return '';
    const d = new Date(s);
    if (Number.isNaN(d.getTime())) return s;
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  }

  function starBadge(key) {
    const n = GH.repoStars && typeof GH.repoStars[key] === 'number' ? GH.repoStars[key] : null;
    if (n === null) return '';
    return `<span class="xt-star"><i class="ph ph-star" aria-hidden="true"></i><b>${n.toLocaleString('en-US')}</b><span>stars</span></span>`;
  }

  function courseTrackCount(c) {
    return DATA.tutorials.filter(t => t.c === c).length;
  }

  function trackUrl(key) {
    if (key === 'mobile') return `https://github.com/${REPOS.robot}/tree/main/docs`;
    const first = DATA.tutorials.find(t => t.c === key);
    if (!first) return `https://github.com/${REPOS.beginners}`;
    const base = first.imgBase || '';
    const m = base.match(/githubusercontent\.com\/([^/]+\/[^/]+)\/([^/]+)\/(.*?)\/?$/);
    if (!m) return `https://github.com/${REPOS.beginners}`;
    const parts = m[3].split('/').filter(Boolean);
    parts.pop();
    return `https://github.com/${m[1]}/tree/${m[2]}/${parts.join('/')}`;
  }

  // ==================== WIKI HELPERS ====================
  const bySlug = Object.fromEntries(WIKI.map(a => [a.slug, a]));
  const CAT_NAMES = GROUPS.cats ? Object.keys(GROUPS.cats) : [];

  function groupArticles(key) {
    return (GROUPS[key] || []).map(s => bySlug[s]).filter(Boolean);
  }

  function catOf(a) {
    return CAT_NAMES.find(c => (GROUPS.cats[c] || []).includes(a.slug)) || '';
  }

  // ==================== RENDERERS ====================
  function renderCourses() {
    const el = document.getElementById('courseGrid');
    if (!el) return;

    el.innerHTML = COURSES.map(c => {
      const list = courseLessons(c.key);
      const tracks = new Set(list.map(t => t.c)).size;
      const cover = coverOf(c.key);

      return `<article class="xt-course ${c.accent}">
        <div class="xt-course-media">
          ${cover ? `<img src="${esc(cover)}" alt="" loading="lazy" decoding="async" onerror="this.style.display='none'">` : ''}
          <span class="xt-course-badge"><i class="ph ${c.icon}" aria-hidden="true"></i></span>
        </div>
        <div class="xt-course-body">
          <div class="xt-course-top">
            <h3 class="xt-course-name">${esc(c.name)}</h3>
            ${starBadge(c.key)}
          </div>
          <p class="xt-course-desc">${esc(c.desc)}</p>
          <div class="xt-course-meta">
            <span><b>${list.length}</b><span>lessons</span></span>
            <span><b>${tracks}</b><span>tracks</span></span>
          </div>
          <div class="xt-course-actions">
            <a class="xt-btn xt-btn-primary" href="https://github.com/${c.repo}" target="_blank" rel="noopener noreferrer">View on GitHub <i class="ph ph-star" aria-hidden="true"></i></a>
            <a class="xt-btn xt-btn-ghost" href="#curriculum">Course outline</a>
          </div>
        </div>
      </article>`;
    }).join('');

    repaint(el);
  }

  function renderTracks() {
    const el = document.getElementById('trackGrid');
    if (!el) return;

    const groups = [
      { key: 'beginners', cats: DATA.cats.filter(c => c.key !== 'mobile') },
      { key: 'robot', cats: DATA.cats.filter(c => c.key === 'mobile') },
    ];

    el.innerHTML = groups.map(g => {
      const meta = COURSES.find(c => c.key === g.key);
      const rows = g.cats.map(c => `
        <a class="xt-trow" href="${esc(trackUrl(c.key))}" target="_blank" rel="noopener noreferrer">
          <span class="xt-trow-name">${esc(c.title)}</span>
          <span class="xt-trow-count"><b>${courseTrackCount(c.key)}</b> lessons</span>
          <i class="ph ph-arrow-up-right" aria-hidden="true"></i>
        </a>`).join('');

      return `<div class="xt-course-group">
        <p class="xt-gname"><i class="ph ${meta.icon}" aria-hidden="true"></i>${esc(meta.name)}</p>
        <div class="xt-tlist">${rows}</div>
      </div>`;
    }).join('');

    repaint(el);
  }

  function renderTopics() {
    const el = document.getElementById('topicsGrid');
    if (!el) return;

    el.innerHTML = TOPICS.map(t => {
      const list = groupArticles(t.key);
      if (!list.length) return '';

      return `<div class="xt-topic">
        <p class="xt-subhead"><i class="ph ${t.icon}" aria-hidden="true"></i> ${esc(t.name)} <span class="xt-subhead-n">${list.length}</span></p>
        <div class="xt-wiki-grid">${list.map(wikiCard).join('')}</div>
      </div>`;
    }).join('');

    repaint(el);
  }

  function wikiCard(a) {
    return `<a class="xt-wiki-card" href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">
      <span class="xt-wiki-media">${a.cover ? `<img src="${esc(a.cover)}" alt="" loading="lazy" decoding="async" onerror="this.remove();">` : `<i class="ph ph-book-open" aria-hidden="true"></i>`}</span>
      <span class="xt-wiki-body">
        <h3>${esc(a.title)}</h3>
        <span class="xt-wiki-desc">${esc(a.desc)}</span>
        <span class="xt-wiki-foot">
          <span class="xt-date">${esc(fmtDate(a.date))}</span>
          ${(a.topics || []).slice(0, 2).map(topic => `<span class="xt-wchip">${esc(topic)}</span>`).join('')}
        </span>
      </span>
    </a>`;
  }

  function wikiRow(a, cat) {
    return `<a class="xt-wrow" href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">
      <span class="xt-wrow-date">${esc(fmtDate(a.date))}</span>
      <span class="xt-wrow-title">${esc(a.title)}</span>
      <span class="xt-wrow-cat">${cat ? esc(cat) : ''}</span>
      <i class="ph ph-arrow-up-right" aria-hidden="true"></i>
    </a>`;
  }

  function renderWikiCats() {
    const el = document.getElementById('wikiCats');
    if (!el) return;

    const total = CAT_NAMES.reduce((n, c) => n + (GROUPS.cats[c] || []).length, 0);
    const chips = [
      `<button type="button" class="xt-cat ${state.wcat === 'all' ? 'is-on' : ''}" data-cat="all">All<b>${total}</b></button>`,
      ...CAT_NAMES.map(c => `
        <button type="button" class="xt-cat ${state.wcat === c ? 'is-on' : ''}" data-cat="${esc(c)}">${esc(c)}<b>${(GROUPS.cats[c] || []).length}</b></button>`),
    ];

    el.innerHTML = chips.join('');
    el.querySelectorAll('.xt-cat').forEach(btn => {
      btn.addEventListener('click', () => {
        state.wcat = btn.dataset.cat;
        renderWikiCats();
        renderWiki();
      });
    });

    repaint(el);
  }

  function renderWiki() {
    const el = document.getElementById('wikiGrid');
    if (!el) return;

    const list = state.wcat === 'all'
      ? CAT_NAMES.flatMap(c => (GROUPS.cats[c] || []).map(s => bySlug[s])).filter(Boolean)
      : (GROUPS.cats[state.wcat] || []).map(s => bySlug[s]).filter(Boolean);

    const rows = list.map(a => wikiRow(a, catOf(a))).join('');

    el.innerHTML = state.showAll
      ? `<div class="xt-wtable">${rows}</div>
         <button type="button" class="xt-toggle" data-show="featured"><i class="ph ph-cards" aria-hidden="true"></i> <span>Back to featured</span></button>`
      : `${list.slice(0, WIKI_LIMIT).map(wikiCard).join('')}
         <button type="button" class="xt-toggle" data-show="all"><i class="ph ph-list-bullets" aria-hidden="true"></i> <span>Browse all guides</span><b>${list.length}</b></button>`;

    el.querySelectorAll('.xt-toggle').forEach(btn => {
      btn.addEventListener('click', () => {
        state.showAll = btn.dataset.show === 'all';
        renderWiki();
      });
    });

    repaint(el);
  }

  // ==================== INITIALIZATION ====================
  function init() {
    if (location.hash === '#all') state.showAll = true;
    renderCourses();
    renderTracks();
    renderTopics();
    renderWikiCats();
    renderWiki();
  }

  // Auto-init when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
