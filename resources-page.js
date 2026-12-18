/* Resources page script (product list, tabs, file cards, preview viewer).
   Loaded by src/pages/resources.astro after /sj-icons.js, /i18n-resources.js,
   /res-photos.js and /product-resources-data.js; pdf.js / three.js load right after it. */
      const CAT_META = {
        Datasheet: { art: 'datasheet', label: 'Datasheets' },
        Schematic: { art: 'schematic', label: 'Schematics' },
        Layout: { art: 'layout', label: 'Layout / BRD' },
        '3D Model': { art: '3d', label: '3D Models' },
        Mechanical: { art: 'mechanical', label: 'Mechanical (DXF / DWG)' },
        Manual: { art: 'manual', label: 'Manuals' },
        Firmware: { art: 'firmware', label: 'Firmware' },
        Certificate: { art: 'certificate', label: 'Certificates' },
      };
      const CAT_ORDER = ['Datasheet', 'Schematic', 'Layout', '3D Model', 'Mechanical', 'Manual', 'Firmware', 'Certificate'];
      const STORE_KEY = 'seeed-res-last';
      const PHOTOS = window.RES_PHOTOS || {};

      /* Clean up the generated repo listing before rendering: relocate archives
         that sit in Datasheet, drop case-insensitive / cross-category duplicates,
         and sort files naturally (descriptive datasheets first, certs by SKU). */
      const DUP_PRIORITY = { Firmware: 9, Manual: 8, Schematic: 7, Layout: 7, '3D Model': 7, Mechanical: 7, Certificate: 5, Datasheet: 4 };
      function naturalCompare(a, b) {
        return String(a).localeCompare(String(b), 'en', { numeric: true, sensitivity: 'base' });
      }
      function normalizeProducts(list) {
        return (list || []).map(p => {
          const catList = CAT_ORDER.concat(Object.keys(p.cats || {}).filter(c => !CAT_ORDER.includes(c)));
          const buckets = {};
          catList.forEach(c => { buckets[c] = []; });
          const byName = new Map();
          Object.entries(p.cats || {}).forEach(([cat, files]) => {
            (files || []).forEach(f => {
              let useCat = cat;
              if (cat === 'Datasheet' && /\.(zip|rar|7z)$/i.test(f.name)) useCat = 'Firmware';
              const key = f.name.toLowerCase();
              const prev = byName.get(key);
              if (prev) {
                const prevScore = DUP_PRIORITY[prev.cat] || 0;
                const nextScore = DUP_PRIORITY[useCat] || 0;
                const prevUpper = (prev.name.match(/[A-Z]/g) || []).length;
                const nextUpper = (f.name.match(/[A-Z]/g) || []).length;
                if (nextScore > prevScore || (nextScore === prevScore && nextUpper > prevUpper)) {
                  buckets[prev.cat] = buckets[prev.cat].filter(x => x !== prev.file);
                  byName.set(key, { cat: useCat, name: f.name, file: f });
                  buckets[useCat].push(f);
                }
                return;
              }
              byName.set(key, { cat: useCat, name: f.name, file: f });
              buckets[useCat].push(f);
            });
          });
          const cats = {};
          let total = 0;
          catList.forEach(cat => {
            const arr = buckets[cat];
            if (!arr || !arr.length) return;
            arr.sort((a, b) => {
              if (cat === 'Datasheet') {
                const ad = /datasheet|manual/i.test(a.name) ? 0 : 1;
                const bd = /datasheet|manual/i.test(b.name) ? 0 : 1;
                if (ad !== bd) return ad - bd;
              }
              if (cat === 'Certificate') {
                const re = /^([^-]+)-(.+)\.[^.]+$/;
                const am = a.name.match(re), bm = b.name.match(re);
                if (am && bm) {
                  const skuOrder = naturalCompare(am[1], bm[1]);
                  if (skuOrder) return skuOrder;
                  return naturalCompare(am[2], bm[2]);
                }
              }
              return naturalCompare(a.name, b.name);
            });
            cats[cat] = arr;
            total += arr.length;
          });
          return Object.assign({}, p, { cats, total });
        });
      }
      const PRODUCT_LIST = normalizeProducts(window.PRODUCT_RESOURCES || window.OSHW_PRODUCTS || []);

      let state = { search: '', cat: 'All', product: null, focused: -1 };
      let filteredProducts = [];

      const productGroups = [];
      PRODUCT_LIST.forEach(p => {
        const group = p.group || p.fam || 'Products';
        if (!productGroups.includes(group)) productGroups.push(group);
      });

      function esc(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
      function extOf(name) { return name.includes('.') ? name.split('.').pop().toLowerCase() : ''; }
      function githubTree(p) { return 'https://github.com/Seeed-Studio/OSHW-Jetson-Series/tree/main/' + (p.path || ''); }
      function monogram(name) {
        const m = name.match(/(J\d{3}|A\d{3}|T\d{3}|SUB|H01)/i);
        return m ? m[1].toUpperCase() : name.slice(0, 2).toUpperCase();
      }

      function filtered() {
        const q = state.search.trim().toLowerCase();
        if (!q) return PRODUCT_LIST;
        return PRODUCT_LIST.filter(p => {
          const hay = [p.name, p.sku || '', p.group || '', p.fam || '', p.subtitle || ''].concat(p.aliases || []).join(' ').toLowerCase();
          return hay.includes(q);
        });
      }

      function localize(el) {
        if (el && typeof window.applyI18nTo === 'function') window.applyI18nTo(el);
      }

      /* ---------------------------------------------------------------
         File-type illustrations
         One isometric sheet per resource type: a datasheet chip, a
         schematic symbol, a routed board, a wireframe cube, a dimension
         drawing, an open manual, firmware and a certification seal.
         --------------------------------------------------------------- */
      const ART = {
        datasheet: `<g class="fa-ink">
            <rect x="41.5" y="28.5" width="13" height="13" rx="1.6"/>
            <path d="M39 32.5h2.5M39 35.5h2.5M39 38.5h2.5M54.5 32.5H57M54.5 35.5H57M54.5 38.5H57"/>
            <path d="M42.5 46h11M42.5 49h8.5" class="fa-thin"/>
          </g>`,
        schematic: `<g class="fa-ink">
            <path d="M36 33h5l2.5-3.5 4 7 4-7 2.5 3.5h5"/>
            <circle cx="36" cy="33" r="1.4"/><circle cx="59" cy="33" r="1.4"/>
            <path d="M47.5 39v6M44.5 45h6M45.8 47.6h3.4" class="fa-thin"/>
            <circle cx="51.5" cy="33" r=".9" class="fa-accent-fill"/>
          </g>`,
        layout: `<g class="fa-ink">
            <rect x="39" y="28.5" width="18" height="16" rx="1.4"/>
            <path d="M42.5 33h5.5v4.5h5M40.5 41h4v3M52 31.5v3.5M55 38v4" class="fa-accent"/>
            <circle cx="53" cy="37.5" r="1.2"/><circle cx="44.5" cy="44" r="1.2"/>
          </g>`,
        '3d': `<g class="fa-ink">
            <path d="M48 27.5 58 33v11.5L48 50l-10-5.5V33z"/>
            <path d="M48 27.5V38M38 33l10 5 10-5M48 38v12"/>
          </g>`,
        mechanical: `<g class="fa-ink">
            <path d="M38 30.5v14h6"/>
            <path d="M40 28.5v18" class="fa-thin"/>
            <path d="M44 41h15M44 41l2-1.5M44 41l2 1.5M59 41l-2-1.5M59 41l-2 1.5" class="fa-accent"/>
            <circle cx="54" cy="31.5" r="3.5" class="fa-thin"/>
          </g>`,
        manual: `<g class="fa-ink">
            <path d="M48 30.5c-3-2-6.5-2-9.5-1v17c3-1 6.5-1 9.5 1 3-2 6.5-2 9.5-1v-17c-3-1-6.5-1-9.5 1z"/>
            <path d="M48 30.5v17" class="fa-thin"/>
            <path d="M42 34.5h3M42 38h3M51 34.5h3M51 38h3" class="fa-thin"/>
          </g>`,
        firmware: `<g class="fa-ink">
            <rect x="41" y="29.5" width="14" height="14" rx="2"/>
            <path d="M45 36l3-3 3 3M48 33v8" class="fa-accent"/>
            <path d="M38.5 33.5h2.5M38.5 37.5h2.5M38.5 41.5h2.5M55 33.5h2.5M55 37.5h2.5M55 41.5h2.5" class="fa-thin"/>
          </g>`,
        certificate: `<g class="fa-ink">
            <circle cx="48" cy="34.5" r="7"/>
            <path d="M45 34.5l2.2 2.2 4-4.4" class="fa-accent"/>
            <path d="M44.5 41 43 48.5l5-2 5 2L51.5 41"/>
          </g>`,
      };
      const ART_LABEL = {
        datasheet: 'DATASHEET', schematic: 'SCHEMATIC', layout: 'PCB SOURCE',
        '3d': '3D MODEL', mechanical: 'DXF', manual: 'MANUAL', firmware: 'FIRMWARE', certificate: 'CERT',
      };

      function fileArt(type) {
        const key = ART[type] ? type : 'datasheet';
        return `<svg class="file-art" viewBox="0 0 96 96" aria-hidden="true" focusable="false">
            <path class="fa-back" d="M30 22 70 12 70 68 30 78Z"/>
            <path class="fa-sheet" d="M28 20 68 10 68 66 28 76Z"/>
            <path class="fa-fold" d="M59.5 11.9 68 10 68 18.4Z"/>
            <g transform="rotate(-14 48 40)">${ART[key]}</g>
            <g class="fa-label">
              <path d="M34 57.6 62 50.6 62 57.4 34 64.4Z"/>
              <text x="48" y="59.6" transform="rotate(-14 48 59.6)">${ART_LABEL[key]}</text>
            </g>
          </svg>`;
      }

      /* ---------------------------------------------------------------
         Sidebar
         --------------------------------------------------------------- */
      function renderList() {
        const el = document.getElementById('prodList');
        filteredProducts = filtered();
        let html = '';
        productGroups.forEach(group => {
          const items = filteredProducts.filter(p => (p.group || p.fam || 'Products') === group);
          if (!items.length) return;
          html += `<div class="side-group-label">${esc(group)}</div>`;
          html += items.map(p => {
            const photo = p.img || PHOTOS[p.name];
            const thumb = photo
              ? `<img src="${esc(photo)}" alt="" width="480" height="480" loading="lazy">`
              : `<span class="s-mono">${esc(monogram(p.name))}</span>`;
            return `<button class="side-item${state.product === p.name ? ' active' : ''}" data-name="${esc(p.name)}">
              <span class="s-photo${photo ? '' : ' is-mono'}">${thumb}</span>
              <span class="s-info"><span class="s-name">${esc(p.name)}</span><span class="s-fam">${esc(p.subtitle || p.typeLabel || group)}</span></span>
              <span class="s-cnt">${p.total}</span>
            </button>`;
          }).join('');
        });
        el.innerHTML = html || '<div class="side-empty">No products match.</div>';
        localize(el);
        if (state.focused >= 0) {
          const items = el.querySelectorAll('.side-item');
          if (items[state.focused]) items[state.focused].classList.add('active');
        }
      }

      /* ---------------------------------------------------------------
         Product header
         --------------------------------------------------------------- */
      function renderProduct(p) {
        const photo = p.img || PHOTOS[p.name];
        document.getElementById('resPhoto').innerHTML = photo
          ? `<img src="${esc(photo)}" alt="" width="480" height="480">`
          : `<span class="ph-mono">${esc(monogram(p.name))}</span>`;
        document.getElementById('resTitle').textContent = p.name;
        document.getElementById('resPath').textContent = p.eyebrow || p.fam || (p.path || '').replace(/%20/g, ' ');
        const cats = CAT_ORDER.filter(c => p.cats[c] && p.cats[c].length);
        const tags = [p.typeLabel || p.fam || p.group];
        if (p.sku) tags.push(`SKU ${p.sku}`);
        tags.push(`${p.total} files`, `${cats.length} resource types`);
        document.getElementById('resTags').innerHTML = tags.filter(Boolean).map(t => `<span>${esc(t)}</span>`).join('');
        document.getElementById('resGh').setAttribute('href', githubTree(p));
        document.getElementById('resPinout').hidden = !/J401/i.test(p.name);
        localize(document.getElementById('resTags'));
      }

      function renderTabs(p) {
        const el = document.getElementById('resTabs');
        const cats = CAT_ORDER.filter(c => p.cats[c] && p.cats[c].length);
        const total = cats.reduce((sum, c) => sum + p.cats[c].length, 0);
        el.innerHTML = [`<button class="res-tab${state.cat === 'All' ? ' active' : ''}" data-cat="All" role="tab" aria-selected="${state.cat === 'All'}">All <span class="t-cnt">${total}</span></button>`]
          .concat(cats.map(c =>
            `<button class="res-tab${state.cat === c ? ' active' : ''}" data-cat="${c}" role="tab" aria-selected="${state.cat === c}">${CAT_META[c].label} <span class="t-cnt">${p.cats[c].length}</span></button>`
          )).join('');
        localize(el);
        if (state.cat !== 'All' && !cats.includes(state.cat)) state.cat = 'All';
      }

      /* ---------------------------------------------------------------
         Files
         --------------------------------------------------------------- */
      const VIEWABLE_EXTS = ['pdf', 'stp', 'stl'];
      /* two tones on the cards: design sources (lime) and documents (navy) */
      const SOURCE_CATS = ['Schematic', 'Layout', '3D Model', 'Mechanical'];
      const kindOf = (cat) => (SOURCE_CATS.includes(cat) ? 'source' : 'doc');
      /* Dynamic icons go through sjIcon() so the client-rendered cards use the
         same line icons as the static markup (falls back to Phosphor if the
         icon helper is missing). */
      var resIcon = window.sjIcon || function (name, cls) {
        return '<i class="ph ' + name + (cls ? ' ' + cls : '') + '" aria-hidden="true"></i>';
      };
      const EYE_ICO = resIcon('ph-eye');
      const COPY_ICO = resIcon('ph-copy');
      const DOWN_ICO = resIcon('ph-download-simple');

      function fileCard(cat, f) {
        const ext = extOf(f.name);
        const viewable = VIEWABLE_EXTS.includes(ext);
        return `<article class="file-card${viewable ? ' viewable' : ''}" data-kind="${kindOf(cat)}" data-url="${esc(f.url)}" data-name="${esc(f.name)}" data-ext="${esc(ext)}"${viewable ? ' data-viewable="1"' : ''}>
            <div class="file-plate">${fileArt(CAT_META[cat].art)}</div>
            <div class="file-body">
              <div class="file-name" title="${esc(f.name)}">${esc(f.name)}</div>
              <div class="file-foot">
                <span class="file-ext">${esc(ext || 'file')}</span>
                <div class="file-actions">
                  ${viewable ? `<button class="f-btn f-view" type="button" title="Preview" aria-label="Preview ${esc(f.name)}">${EYE_ICO}</button>` : ''}
                  <button class="f-btn f-copy" type="button" data-url="${esc(f.url)}" title="Copy link" aria-label="Copy link">${COPY_ICO}</button>
                  <a class="f-btn f-dl" href="${esc(f.url)}" target="_blank" rel="noopener noreferrer" download title="Download" aria-label="Download ${esc(f.name)}">${DOWN_ICO}</a>
                </div>
              </div>
            </div>
          </article>`;
      }

      /* 分类头图标（参考页 section-head 的装饰字形） */
      const HEAD_GLYPH = {
        Datasheet: 'ph-file-text', Schematic: 'ph-blueprint', Layout: 'ph-bounding-box', '3D Model': 'ph-cube',
        Mechanical: 'ph-ruler', Manual: 'ph-book-open-text', Firmware: 'ph-file-code', Certificate: 'ph-certificate',
      };

      function renderFiles(p) {
        const body = document.getElementById('resBody');
        const cats = CAT_ORDER.filter(c => p.cats[c] && p.cats[c].length);
        const shown = state.cat === 'All' ? cats : cats.filter(c => c === state.cat);
        body.innerHTML = shown.map(cat => {
          const collapsed = state.cat === 'All' && p.cats[cat].length > 12;
          return `
            <section class="file-group${collapsed ? ' collapsed' : ''}" data-kind="${kindOf(cat)}">
              <div class="hub-panel">
                <button type="button" class="file-group-head" aria-expanded="${!collapsed}">
                  ${resIcon(HEAD_GLYPH[cat] || 'ph-file-text')}
                  <strong class="fgh-title">${CAT_META[cat].label}</strong>
                  <span class="fgh-count">${p.cats[cat].length} files</span>
                  ${resIcon('ph-caret-down', 'fgh-caret')}
                </button>
                <div class="file-grid">${p.cats[cat].map(f => fileCard(cat, f)).join('')}</div>
              </div>
            </section>`;
        }).join('') || '<div class="res-empty">No files in this category yet.</div>';
        wireFileGroupHeads();
        localize(body);
      }

      function wireFileGroupHeads() {
        document.querySelectorAll('.file-group-head').forEach(btn => {
          if (btn.dataset.wired) return;
          btn.dataset.wired = '1';
          btn.addEventListener('click', () => {
            const group = btn.closest('.file-group');
            const collapsed = group.classList.toggle('collapsed');
            btn.setAttribute('aria-expanded', String(!collapsed));
          });
          btn.addEventListener('keydown', e => {
            if (e.key !== 'Enter' && e.key !== ' ') return;
            e.preventDefault();
            btn.click();
          });
        });
      }

      function selectProduct(name, opts) {
        const p = PRODUCT_LIST.find(x => x.name === name);
        if (!p) return;
        if (window.OSHWViewer) window.OSHWViewer.close();
        state.product = p.name;
        state.cat = 'All';
        // Drop the keyboard cursor first: renderList() re-adds .active to the
        // item it points at, which would leave the previous product highlighted.
        state.focused = -1;
        renderList();
        renderProduct(p);
        renderTabs(p);
        renderFiles(p);
        try { localStorage.setItem(STORE_KEY, p.name); } catch (e) {}
        state.focused = filteredProducts.findIndex(x => x.name === p.name);
        if (opts && opts.scroll) window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      document.addEventListener('jetson:langchange', () => {
        const p = PRODUCT_LIST.find(x => x.name === state.product);
        if (!p) return;
        renderProduct(p);
        renderTabs(p);
        renderFiles(p);
      });

      /* ---------- events ---------- */
      document.getElementById('prodList').addEventListener('click', e => {
        const btn = e.target.closest('.side-item');
        if (btn) selectProduct(btn.dataset.name);
      });
      document.getElementById('resTabs').addEventListener('click', e => {
        const btn = e.target.closest('.res-tab');
        if (!btn || !state.product) return;
        if (window.OSHWViewer) window.OSHWViewer.close();
        state.cat = btn.dataset.cat;
        const p = PRODUCT_LIST.find(x => x.name === state.product);
        renderTabs(p);
        renderFiles(p);
      });
      document.getElementById('resBody').addEventListener('click', async e => {
        const card = e.target.closest('.file-card');
        if (!card) return;
        const copyBtn = e.target.closest('.f-copy');
        if (copyBtn) {
          const url = copyBtn.dataset.url;
          try {
            await navigator.clipboard.writeText(url);
            copyBtn.classList.add('copied');
            copyBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6L9 17l-5-5"/></svg>';
            setTimeout(() => { copyBtn.classList.remove('copied'); copyBtn.innerHTML = COPY_ICO; }, 1500);
          } catch (err) { /* clipboard blocked */ }
          return;
        }
        if (e.target.closest('a, button')) return;
        if (!card.dataset.viewable) return;
        e.preventDefault();
        window.OSHWViewer && window.OSHWViewer.open(card.dataset.url, card.dataset.name, card.dataset.ext);
      });
      document.getElementById('resBody').addEventListener('keydown', e => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        const card = e.target.closest('.file-card.viewable');
        if (!card) return;
        e.preventDefault();
        window.OSHWViewer && window.OSHWViewer.open(card.dataset.url, card.dataset.name, card.dataset.ext);
      });

      const searchInput = document.getElementById('searchInput');
      const searchBox = document.getElementById('searchBox');
      searchInput.addEventListener('input', e => { state.search = e.target.value; state.focused = -1; renderList(); });
      searchInput.addEventListener('focus', () => searchBox.classList.add('focused'));
      searchInput.addEventListener('blur', () => searchBox.classList.remove('focused'));

      /* keyboard navigation */
      document.addEventListener('keydown', e => {
        const items = Array.from(document.querySelectorAll('.side-item'));
        const isTyping = document.activeElement === searchInput || document.activeElement.tagName === 'INPUT';
        if (e.key === '/' && !isTyping) { e.preventDefault(); searchInput.focus(); return; }
        if (isTyping && e.key !== 'ArrowDown' && e.key !== 'ArrowUp' && e.key !== 'Enter') return;
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          if (isTyping && e.key === 'ArrowDown' && filteredProducts.length === 0) return;
          e.preventDefault();
          let idx = state.focused < 0 ? (e.key === 'ArrowDown' ? 0 : items.length - 1) : state.focused + (e.key === 'ArrowDown' ? 1 : -1);
          if (idx >= items.length) idx = 0;
          if (idx < 0) idx = items.length - 1;
          state.focused = idx;
          items.forEach((it, i) => it.classList.toggle('active', i === idx));
          items[idx].scrollIntoView({ block: 'nearest' });
        } else if (e.key === 'Enter' && state.focused >= 0 && items[state.focused]) {
          e.preventDefault();
          selectProduct(items[state.focused].dataset.name);
        }
      });

      renderList();
      let initial = null;
      try { initial = localStorage.getItem(STORE_KEY); } catch (e) {}
      // Deep link from /products: /resources?product=<exact OSHW name>[&cat=Datasheet]
      const urlParams = new URLSearchParams(window.location.search);
      const deepName = urlParams.get('product');
      const deepCat = urlParams.get('cat');
      const byNameOrAlias = name => {
        const key = String(name || '').trim().toLowerCase();
        return PRODUCT_LIST.find(x => x.name.toLowerCase() === key)
          || PRODUCT_LIST.find(x => (x.aliases || []).some(a => String(a).toLowerCase() === key))
          || PRODUCT_LIST.find(x => (x.folders || []).some(f => String(f).toLowerCase() === key));
      };
      const first = (deepName && byNameOrAlias(deepName))
        || (initial && byNameOrAlias(initial))
        || PRODUCT_LIST[0];
      if (first) {
        selectProduct(first.name);
        if (deepName && deepCat && CAT_META[deepCat]) {
          state.cat = deepCat;
          renderTabs(first);
          renderFiles(first);
        }
        if (deepName && byNameOrAlias(deepName)) {
          history.replaceState(null, '', window.location.pathname);
        }
      }
      // Keep the hero counters in sync with the product-model resource list.
      const mainProducts = PRODUCT_LIST.filter(p => p.type !== 'legacy');
      const uniqueUrls = new Set();
      PRODUCT_LIST.forEach(p => Object.values(p.cats || {}).forEach(files => (files || []).forEach(f => uniqueUrls.add(f.url))));
      const typeSet = new Set();
      PRODUCT_LIST.forEach(p => Object.keys(p.cats).forEach(c => typeSet.add(c)));
      const statValues = [mainProducts.length, uniqueUrls.size, typeSet.size];
      const statEls = document.querySelectorAll('.res-stat .stat-number[data-count]');
      statEls.forEach((el, i) => {
        if (statValues[i] == null) return;
        el.setAttribute('data-count', String(statValues[i]));
        el.textContent = String(statValues[i]);
      });
      // The markup carries the real numbers for no-JS / reduced motion; roll from 0 otherwise.
      if (!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
        statEls.forEach(el => { el.textContent = '0'; });
      }
      if (typeof initEffects === 'function') initEffects();

    /* ================= Viewer (PDF / STEP / STL) ================= */
    const OSHWViewer = (() => {
      const PREVIEW_EXTS = ['pdf', 'stp', 'stl'];
      let current = null; // {url, name, ext}
      // pdf state
      let pdfDoc = null, pdfPageNum = 1, pdfScale = 1.25, pdfRenderSeq = 0;
      // three state
      let three = null; // {renderer, scene, camera, controls, group, rafId, home, wire}
      let occtPromise = null;

      const modal = document.getElementById('viewerModal');
      const stage = document.getElementById('vStage');
      const loading = document.getElementById('vLoading');
      const loadingText = document.getElementById('vLoadingText');
      const errBox = document.getElementById('vErr');
      const errText = document.getElementById('vErrText');
      const errDl = document.getElementById('vErrDl');
      const titleEl = document.getElementById('vTitle');
      const typeEl = document.getElementById('vType');
      const dlBtn = document.getElementById('vDl');
      const controlsEl = document.getElementById('vControls');
      const vPrev = document.getElementById('vPrev');
      const vNext = document.getElementById('vNext');
      const vPage = document.getElementById('vPage');
      const vZoomOut = document.getElementById('vZoomOut');
      const vZoomIn = document.getElementById('vZoomIn');
      const vFit = document.getElementById('vFit');
      const vReset = document.getElementById('vReset');
      const vWire = document.getElementById('vWire');

      // oshw-data.js links point at github.com/.../raw/... which redirects
      // without CORS headers; raw.githubusercontent.com serves with CORS.
      function rawUrl(u) {
        return u.replace('github.com/', 'raw.githubusercontent.com/').replace('/raw/', '/');
      }
      async function fetchFile(url) {
        let res = await fetch(rawUrl(url));
        if (!res.ok) res = await fetch(url);
        if (!res.ok) throw new Error('HTTP ' + res.status + ' while fetching the file.');
        return res.arrayBuffer();
      }

      function showModal(ext) {
        titleEl.textContent = current.name;
        typeEl.textContent = ext === 'pdf' ? 'PDF' : ext === 'stl' ? 'STL' : '3D';
        dlBtn.href = current.url;
        controlsEl.dataset.mode = ext === 'pdf' ? 'pdf' : '3d';
        errBox.classList.remove('show');
        loading.classList.remove('hide');
        modal.classList.add('show');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        const focusEl = document.getElementById('vClose') || modal;
        if (focusEl && focusEl.focus) focusEl.focus();
      }
      function hideLoading() { loading.classList.add('hide'); }
      function showLoadingText(t) { loadingText.textContent = t; loading.classList.remove('hide'); }
      function showError(msg) {
        hideLoading();
        errText.textContent = msg;
        errDl.href = current ? current.url : '#';
        errBox.classList.add('show');
      }

      /* ---------- PDF ---------- */
      async function renderPdfPage() {
        if (!pdfDoc) return;
        const seq = ++pdfRenderSeq;
        const page = await pdfDoc.getPage(pdfPageNum);
        if (seq !== pdfRenderSeq || !pdfDoc) return;
        const dpr = window.devicePixelRatio || 1;
        const viewport = page.getViewport({ scale: pdfScale });
        let canvas = stage.querySelector('canvas.pdf-canvas');
        if (!canvas) {
          canvas = document.createElement('canvas');
          canvas.className = 'pdf-canvas';
          stage.appendChild(canvas);
        }
        const cssW = Math.max(1, Math.floor(viewport.width));
        const cssH = Math.max(1, Math.floor(viewport.height));
        canvas.width = Math.round(viewport.width * dpr);
        canvas.height = Math.round(viewport.height * dpr);
        canvas.style.width = cssW + 'px';
        canvas.style.height = cssH + 'px';
        const ctx = canvas.getContext('2d');
        try {
          await page.render({
            canvasContext: ctx,
            viewport,
            transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : null,
          }).promise;
        } catch (e) { /* cancelled / superseded render */ }
        if (seq !== pdfRenderSeq || !pdfDoc) return;
        hideLoading();
        updatePdfControls();
      }
      function updatePdfControls() {
        vPage.textContent = pdfDoc ? `${pdfPageNum} / ${pdfDoc.numPages}` : '';
        vPrev.disabled = !pdfDoc || pdfPageNum <= 1;
        vNext.disabled = !pdfDoc || pdfPageNum >= pdfDoc.numPages;
      }
      async function openPdf() {
        showLoadingText('Loading PDF…');
        try {
          if (!window.pdfjsLib) throw new Error('PDF.js library failed to load.');
          if (pdfjsLib.GlobalWorkerOptions && !pdfjsLib.GlobalWorkerOptions.workerSrc) {
            pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
          }
          const buf = await fetchFile(current.url);
          showLoadingText('Rendering page…');
          pdfDoc = await pdfjsLib.getDocument({ data: buf }).promise;
          await renderPdfPage();
        } catch (err) {
          showError('Could not preview this PDF: ' + err.message);
        }
      }
      async function pdfPrev() { if (pdfDoc && pdfPageNum > 1) { pdfPageNum--; await renderPdfPage(); } }
      async function pdfNext() { if (pdfDoc && pdfPageNum < pdfDoc.numPages) { pdfPageNum++; await renderPdfPage(); } }
      async function pdfZoomIn() { if (pdfDoc) { pdfScale = Math.min(8, pdfScale * 1.2); await renderPdfPage(); } }
      async function pdfZoomOut() { if (pdfDoc) { pdfScale = Math.max(0.2, pdfScale / 1.2); await renderPdfPage(); } }
      async function pdfFit() {
        if (!pdfDoc) return;
        try {
          const page = await pdfDoc.getPage(pdfPageNum);
          const base = page.getViewport({ scale: 1 });
          const avail = Math.max(80, stage.clientWidth - 32);
          pdfScale = Math.max(0.15, avail / base.width);
          await renderPdfPage();
        } catch (e) { /* page lookup raced with close */ }
      }

      /* ---------- 3D ---------- */
      function buildStepGroup(result) {
        const group = new THREE.Group();
        (result.meshes || []).forEach(m => {
          const attrs = m.attributes || {};
          const pos = attrs.position && attrs.position.array;
          if (!pos || !pos.length) return;
          const geo = new THREE.BufferGeometry();
          geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
          if (attrs.normal && attrs.normal.array && attrs.normal.array.length) {
            geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(attrs.normal.array), 3));
          }
          if (m.index && m.index.array && m.index.array.length) {
            const idx = m.index.array;
            const idxTyped = new (idx.length > 65535 ? Uint32Array : Uint16Array)(idx);
            // r128's setIndex() assigns raw typed arrays directly, and the WebGL
            // upload path then calls .onUploadCallback() on them → wrap explicitly.
            geo.setIndex(new THREE.BufferAttribute(idxTyped, 1));
          }
          if (!geo.getAttribute('normal')) geo.computeVertexNormals();
          let color = 0x76b900;
          if (m.color && m.color.length >= 3) {
            color = new THREE.Color(m.color[0], m.color[1], m.color[2]);
          }
          const mat = new THREE.MeshStandardMaterial({ color, metalness: 0.3, roughness: 0.4, side: THREE.DoubleSide });
          group.add(new THREE.Mesh(geo, mat));
        });
        return group;
      }
      function frameCamera(group, camera, controls) {
        const box = new THREE.Box3().setFromObject(group);
        if (box.isEmpty()) return null;
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z, 1);
        const dist = maxDim * 1.6;
        camera.near = maxDim / 100;
        camera.far = maxDim * 100;
        camera.position.set(center.x + dist * 0.8, center.y + dist * 0.6, center.z + dist);
        camera.lookAt(center);
        controls.target.copy(center);
        controls.update();
        return { center: center.clone(), dist, minY: box.min.y };
      }
      function teardownThree() {
        if (!three) return;
        cancelAnimationFrame(three.rafId);
        three.controls.dispose();
        three.renderer.dispose();
        three.renderer.domElement.remove();
        three = null;
        vWire.textContent = 'Wireframe';
      }
      function initThree(group) {
        teardownThree();
        const w = stage.clientWidth || 640;
        const h = stage.clientHeight || 480;
        let renderer;
        try {
          renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
        } catch (e) {
          showError('WebGL is not available in this browser. Use the Download button instead.');
          return;
        }
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(w, h);
        renderer.setClearColor(0x0b0e12, 1);
        stage.appendChild(renderer.domElement);
        renderer.domElement.style.width = '100%';
        renderer.domElement.style.height = '100%';

        const scene = new THREE.Scene();
        scene.add(new THREE.AmbientLight(0xffffff, 0.6));
        const dir = new THREE.DirectionalLight(0xffffff, 0.8);
        dir.position.set(120, 200, 160);
        scene.add(dir);
        const grid = new THREE.GridHelper(300, 24, 0x333a44, 0x22262d);
        scene.add(grid);

        const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 10000);
        const controls = new THREE.OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.08;

        const sceneGroup = group || new THREE.Group();
        scene.add(sceneGroup);
        const home = frameCamera(sceneGroup, camera, controls);
        if (home) {
          grid.position.y = home.minY - home.dist * 0.02;
          grid.material.transparent = true;
          grid.material.opacity = 0.5;
        }
        const rafId = requestAnimationFrame(function loop() {
          controls.update();
          renderer.render(scene, camera);
          if (three && three.rafId) three.rafId = requestAnimationFrame(loop);
        });
        three = { renderer, scene, camera, controls, group: sceneGroup, rafId, home, wire: false };
        hideLoading();
      }
      async function openStep() {
        showLoadingText('Parsing STEP geometry…');
        try {
          if (!window.occtimportjs) throw new Error('3D library (occt-import-js) failed to load.');
          if (!occtPromise) occtPromise = window.occtimportjs().catch(() => { occtPromise = null; throw new Error('occt-import-js failed to initialize (WASM).'); });
          const occt = await occtPromise;
          const buf = await fetchFile(current.url);
          const result = occt.ReadStepFile(new Uint8Array(buf), null);
          if (!result || !result.meshes || !result.meshes.length) throw new Error('No meshes found in this STEP file.');
          showLoadingText('Building 3D view…');
          const group = buildStepGroup(result);
          if (!group.children.length) throw new Error('No renderable geometry in this STEP file.');
          initThree(group);
        } catch (err) {
          showError('Could not preview this 3D model: ' + err.message);
        }
      }
      async function openStl() {
        showLoadingText('Loading STL…');
        try {
          if (!window.STLLoader) throw new Error('3D library (STLLoader) failed to load.');
          const buf = await fetchFile(current.url);
          const geo = new window.STLLoader().parse(buf);
          const group = new THREE.Group();
          group.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({
            color: 0x76b900, metalness: 0.3, roughness: 0.4, side: THREE.DoubleSide,
          })));
          initThree(group);
        } catch (err) {
          showError('Could not preview this STL: ' + err.message);
        }
      }

      /* ---------- open / close ---------- */
      function open(url, name, ext) {
        close();
        const extNorm = (ext || extOf(name) || '').toLowerCase();
        if (!PREVIEW_EXTS.includes(extNorm)) return;
        current = { url, name, ext: extNorm };
        showModal(extNorm);
        if (extNorm === 'pdf') openPdf();
        else if (extNorm === 'stp') openStep();
        else if (extNorm === 'stl') openStl();
      }
      function close() {
        pdfRenderSeq++;
        if (pdfDoc) { try { pdfDoc.destroy(); } catch (e) {} pdfDoc = null; }
        teardownThree();
        const c = stage.querySelector('canvas.pdf-canvas');
        if (c) c.remove();
        errBox.classList.remove('show');
        loading.classList.add('hide');
        modal.classList.remove('show');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        current = null;
      }

      /* ---------- wiring ---------- */
      document.getElementById('vClose').addEventListener('click', close);
      modal.addEventListener('click', e => { if (e.target === modal) close(); });
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && modal.classList.contains('show')) close();
      });
      vPrev.addEventListener('click', pdfPrev);
      vNext.addEventListener('click', pdfNext);
      vZoomIn.addEventListener('click', pdfZoomIn);
      vZoomOut.addEventListener('click', pdfZoomOut);
      vFit.addEventListener('click', pdfFit);
      vReset.addEventListener('click', () => {
        if (!three || !three.home) return;
        const { center, dist } = three.home;
        three.camera.position.set(center.x + dist * 0.8, center.y + dist * 0.6, center.z + dist);
        three.camera.lookAt(center);
        three.controls.target.copy(center);
        three.controls.update();
      });
      vWire.addEventListener('click', () => {
        if (!three || !three.group) return;
        three.wire = !three.wire;
        three.group.traverse(o => { if (o.isMesh && o.material) o.material.wireframe = three.wire; });
        vWire.textContent = three.wire ? 'Solid' : 'Wireframe';
      });
      window.addEventListener('resize', () => {
        if (!three) return;
        const w = stage.clientWidth || 640;
        const h = stage.clientHeight || 480;
        three.camera.aspect = w / h;
        three.camera.updateProjectionMatrix();
        three.renderer.setSize(w, h);
      });

      return { open, close };
    })();
    window.OSHWViewer = OSHWViewer;

      /* pdf.js worker (was a tiny inline script right after pdf.min.js) */
      window.addEventListener('load', function () {
        if (window.pdfjsLib) {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        }
      });
