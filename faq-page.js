/* FAQ page script: page dictionary + answer reader (search, rail, language).
   Loaded by src/pages/faq.astro after /sj-icons.js and /faq-data.js. */
      /* Page dictionary for the shared chrome pass. The FAQ body itself repaints
         from the bilingual data set in the script below. */
      window.__I18N_PAGE = {
        'FAQ - Seeed Jetson': '常见问题 - Seeed Jetson',
        'Home': '首页'
      };
    

    /* FAQ reader: renders the bilingual answer index, filters it live and
       drives the pagination-free search + deep links. Language switching
       re-renders from the same data set, so the two languages never drift. */
    (function () {
      'use strict';

      /* Line icons for the client-rendered group heads and rail (same set as the
         static markup); ph-camera has no line version in /sj-icons.js yet. */
      var ICON_ALIAS = { 'ph-camera': 'eye' };
      var ico = function (name) {
        if (window.sjIcon) return window.sjIcon(ICON_ALIAS[name] || name);
        return '<i class="ph ' + name + '" aria-hidden="true"></i>';
      };

      var DATA = window.FAQ_DATA;
      if (!DATA || !DATA.items) return;

      var T = {
        en: {
          badge: 'For Makers, By Makers',
          h1a: 'Seeed Jetson', h1b: 'FAQ',
          lede: 'Find answers, learn, and build with Jetson — all in one place.',
          statAnswers: 'Answers', statTopics: 'Topics', statWiki: 'Wiki Guides',
          browseWiki: 'Browse Wiki', watchVideo: 'Watch Video', watchVideoText: 'Watch Video',
          topics: 'Topics', railCta: 'Ask on the forum', railCtaSub: 'Get help from the community', moreTopics: 'More Topics',
          clear: 'Clear', searchLabel: 'Search FAQ answers',
          placeholder: 'Search answers, error text, model numbers…',
          tryLabel: 'Try',
          emptyTitle: 'No answer matches that search',
          emptyBody: 'Try a shorter term, an error string or a model number. If it is still open, the forum and support can take it from there.',
          showAll: 'Show all answers',
          copy: 'Copy link', copied: 'Copied',
          wikiTag: 'Wiki guide', openWiki: 'Open the wiki page',
          srcKbLong: 'Support knowledge base', srcWikiLong: 'Jetson wiki',
          helpKicker: 'Support',
          discordJoin: 'Join our Discord',
          discordNote: 'Scan or click to join',
          wechatGroup: 'WeChat group',
          wechatNote: 'Click to enlarge',
          wechatScan: 'Scan with WeChat to join',
          close: 'Close',
          emailSupport: 'Email tech support',
          emailNote: 'techsupport@seeedstudio.com',
          forumNote: 'Engineers and users reply daily',
          contactNote: 'Orders, RMA and after-sales',
          helpTitle: 'Still stuck?',
          helpBody: 'The Jetson wiki covers flashing, cameras, robots and troubleshooting in depth, and the forum answers questions every day. New answers from the support queue are folded into this page.',
          askForum: 'Ask on the forum', contact: 'Contact support',
          result: function (n, total) { return n === total ? total + ' answers' : n + ' of ' + total + ' answers'; },
          articles: function (n) { return n + ' articles'; },
          resultEmpty: '0 of ',
          emptyTitleFor: function (q) { return 'No answer matches “' + q + '”'; },
          examples: ['greenscreen', 'JetPack', 'camera', 'installation', 'NVIDIA', 'recovery']
        },
        zh: {
          badge: '为创客，由创客打造',
          h1a: 'Seeed Jetson', h1b: '常见问题',
          lede: '在 Jetson 上寻找答案、学习知识、动手实践——一站搞定。',
          statAnswers: '篇问答', statTopics: '个主题', statWiki: '篇 Wiki 教程',
          browseWiki: '浏览 Wiki', watchVideo: '观看视频', watchVideoText: '观看视频',
          topics: '主题', railCta: '去论坛提问', railCtaSub: '从社区获得帮助', moreTopics: '更多主题',
          clear: '清除', searchLabel: '搜索问答',
          placeholder: '搜索问答、报错信息、型号…',
          tryLabel: '试试',
          emptyTitle: '没有匹配的答案',
          emptyBody: '试试更短的关键词、报错原文或型号。如果问题仍然没有答案，可以在论坛或联系支持继续跟进。',
          showAll: '显示全部',
          copy: '复制链接', copied: '已复制',
          wikiTag: 'Wiki 教程', openWiki: '打开 Wiki 页面',
          srcKbLong: '支持知识库', srcWikiLong: 'Jetson Wiki',
          helpKicker: '支持',
          discordJoin: '加入 Discord 社区',
          discordNote: '扫码或点击加入',
          wechatGroup: '微信群',
          wechatNote: '点击放大',
          wechatScan: '用微信扫码加入',
          close: '关闭',
          emailSupport: '技术支持邮箱',
          emailNote: 'techsupport@seeedstudio.com',
          forumNote: '工程师与用户每天答疑',
          contactNote: '订单、返修与售后',
          helpTitle: '还没解决？',
          helpBody: 'Jetson Wiki 覆盖刷机、相机、机器人与故障排查的完整步骤，论坛每天都有工程师和用户答疑。支持队列里的新结论会持续合并进本页。',
          askForum: '去论坛提问', contact: '联系支持',
          result: function (n, total) { return n === total ? total + ' 条问答' : n + ' / ' + total + ' 条'; },
          articles: function (n) { return n + ' 条'; },
          resultEmpty: '0 / ',
          emptyTitleFor: function (q) { return '没有匹配 “' + q + '” 的答案'; },
          examples: ['绿屏', 'JetPack', '相机', '安装', 'NVIDIA', '恢复']
        }
      };

      var catById = {};
      DATA.categories.forEach(function (c) { catById[c.id] = c; });

      var lang = (document.documentElement.lang || '').indexOf('zh') === 0 ? 'zh' : 'en';
      var groupsEl = document.getElementById('faqGroups');
      var railEl = document.getElementById('railList');
      var searchEl = document.getElementById('faqSearch');
      var resultEl = document.getElementById('faqResult');
      var resetEl = document.getElementById('faqReset');
      var emptyEl = document.getElementById('faqEmpty');
      var emptyTitleEl = document.getElementById('faqEmptyTitle');
      var examplesEl = document.getElementById('faqExamples');

      // ---- text helpers -------------------------------------------------
      function esc(s) {
        return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      }

      function pad2(n) { return n < 10 ? '0' + n : String(n); }
      function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
      // Search ignores spaces, so "greenscreen" finds "green screen": the
      // highlight pattern lets whitespace sit between the characters too.
      function looseRe(term) { return term.split('').map(escRe).join('\\s*'); }

      function paintMarks(el, terms) {
        var q = el.querySelector('.qa-q');
        if (!q) return;
        if (q.dataset.q === undefined) q.dataset.q = q.textContent;
        var text = q.dataset.q;
        if (!terms.length) { q.textContent = text; return; }
        var re = new RegExp('(' + terms.map(looseRe).sort(function (a, b) { return b.length - a.length; }).join('|') + ')', 'gi');
        var out = '';
        var last = 0;
        var m;
        while ((m = re.exec(text))) {
          out += esc(text.slice(last, m.index)) + '<mark>' + esc(m[0]) + '</mark>';
          last = re.lastIndex;
        }
        out += esc(text.slice(last));
        q.innerHTML = out;
      }

      function inlineMd(s) {
        var text = String(s);
        var re = /`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)|(https?:\/\/[^\s<>)^']+)/g;
        var out = '';
        var last = 0;
        var m;
        while ((m = re.exec(text))) {
          out += esc(text.slice(last, m.index));
          if (m[1] !== undefined) {
            out += '<code>' + esc(m[1]) + '</code>';
          } else if (m[2] !== undefined) {
            var label = m[2];
            if (/^https?:\/\//.test(label)) label = label.replace(/^https?:\/\//, '').replace(/\/+$/,'');
            out += '<a href="' + esc(m[3]) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + '</a>';
          } else {
            out += '<a href="' + esc(m[4]) + '" target="_blank" rel="noopener noreferrer">' + esc(m[4].replace(/^https?:\/\//, '')) + '</a>';
          }
          last = re.lastIndex;
        }
        out += esc(text.slice(last));
        return out.replace(/\*\*([^*<>]+)\*\*/g, '<strong>$1</strong>');
      }

      function md(s) {
        var parts = String(s || '').split('```');
        return parts.map(function (seg, i) {
          if (i % 2 === 1) {
            var body = seg.replace(/^[A-Za-z0-9_+-]*\n/, '').replace(/\n+$/, '');
            return '<pre class="qa-code"><code>' + esc(body) + '</code></pre>';
          }
          return seg.split(/\n{2,}/).map(function (block) {
            var b = block.replace(/^\n+|\n+$/g, '');
            if (!b) return '';
            var lines = b.split('\n');
            if (lines.every(function (l) { return /^\s*[-*]\s+/.test(l); })) {
              return '<ul>' + lines.map(function (l) { return '<li>' + inlineMd(l.replace(/^\s*[-*]\s+/, '')) + '</li>'; }).join('') + '</ul>';
            }
            if (lines.every(function (l) { return /^\s*\d+\.\s+/.test(l); })) {
              return '<ol>' + lines.map(function (l) { return '<li>' + inlineMd(l.replace(/^\s*\d+\.\s+/, '')) + '</li>'; }).join('') + '</ol>';
            }
            return '<p>' + lines.map(inlineMd).join('<br>') + '</p>';
          }).join('');
        }).join('');
      }

      // ---- search index -------------------------------------------------
      function haystack(item) {
        var c = catById[item.cat];
        return [
          item.q.en, item.q.zh, item.a.en, item.a.zh,
          (item.meta || []).join(' '),
          c ? c.en + ' ' + c.zh : ''
        ].join(' ').toLowerCase();
      }

      // Matching runs on a space-free copy of the haystack, so a term typed as
      // one word ("greenscreen", "jetpack5") still hits "green screen" / "JetPack 5".
      function flat(s) { return s.replace(/\s+/g, ''); }

      DATA.items.forEach(function (item) {
        item._hay = haystack(item);
        item._hayFlat = flat(item._hay);
      });

      // ---- render -------------------------------------------------------
      function render() {
        var t = T[lang];
        // Keep answered questions open across a language switch.
        var openIds = {};
        Array.prototype.forEach.call(groupsEl.querySelectorAll('.qa[open]'), function (el) { openIds[el.dataset.id] = true; });
        var frag = document.createDocumentFragment();
        var order = DATA.categories.filter(function (c) {
          return DATA.items.some(function (i) { return i.cat === c.id; });
        });

        order.forEach(function (cat, ci) {
          var items = DATA.items.filter(function (i) { return i.cat === cat.id; });
          var sec = document.createElement('section');
          sec.className = 'faq-group';
          sec.id = 'faq-' + cat.id;
          sec.setAttribute('aria-labelledby', 'h-' + cat.id);
          sec.dataset.cat = cat.id;

          var head = document.createElement('header');
          head.className = 'group-head';
          head.innerHTML =
            '<span class="group-ic">' + ico(cat.icon) + '</span>' +
            '<h2 id="h-' + cat.id + '">' + esc(cat[lang]) + '</h2>' +
            '<span class="group-n" data-count="' + items.length + '">' + t.articles(items.length) + '</span>';
          sec.appendChild(head);

          items.forEach(function (item, ii) {
            var d = document.createElement('details');
            d.className = 'qa';
            d.id = 'q-' + item.id;
            d.dataset.id = item.id;

            var tags = (item.meta || []).slice(0, 2).map(function (m) {
              return '<span class="qa-tag">' + esc(m[lang]) + '</span>';
            }).join('');
            if (item.src === 'wiki') tags += '<span class="qa-tag wiki">' + t.wikiTag + '</span>';

            var sum = document.createElement('summary');
            sum.className = 'qa-sum';
            sum.innerHTML =
              '<span class="qa-idx" aria-hidden="true">' + pad2(ii + 1) + '</span>' +
              '<span class="qa-q">' + esc(item.q[lang]) + '</span>' +
              '<span class="qa-tags">' + tags + '</span>' +
              '<span class="qa-caret" aria-hidden="true"></span>';
            d.appendChild(sum);

            var body = document.createElement('div');
            body.className = 'qa-body';
            var isWiki = item.src === 'wiki';
            var srcLink = item.url
              ? '<a class="qa-src" href="' + item.url + '" target="_blank" rel="noopener noreferrer">' + t.openWiki + '</a>'
              : '';
            body.innerHTML =
              '<div class="qa-a">' + md(item.a[lang]) + '</div>' +
              '<div class="qa-foot">' +
                '<span class="qa-source' + (isWiki ? ' wiki' : '') + '">' + esc(isWiki ? t.srcWikiLong : t.srcKbLong) + '</span>' +
                '<div class="qa-act">' +
                  '<button type="button" class="qa-copy" data-copy="' + item.id + '">' + t.copy + '</button>' +
                  srcLink +
                '</div>' +
              '</div>';
            d.appendChild(body);
            if (openIds[item.id]) d.open = true;
            sec.appendChild(d);
          });

          frag.appendChild(sec);
        });

        groupsEl.replaceChildren(frag);

        // rail — numbered topic index
        var railFrag = document.createDocumentFragment();
        order.forEach(function (cat, ci) {
          var n = DATA.items.filter(function (i) { return i.cat === cat.id; }).length;
          var a = document.createElement('a');
          a.className = 'rail-item';
          a.href = '#faq-' + cat.id;
          a.dataset.cat = cat.id;
          a.innerHTML = '<span class="rail-ic">' + ico(cat.icon) + '</span><span class="rail-name">' + esc(cat[lang]) + '</span><b>' + n + '</b>';
          railFrag.appendChild(a);
        });
        railEl.replaceChildren(railFrag);

        document.getElementById('statAnswers').textContent = DATA.items.length;
        document.getElementById('statTopics').textContent = order.length;
        document.getElementById('statWiki').textContent = DATA.items.filter(function (i) { return i.src === 'wiki'; }).length;
        document.getElementById('railTotal').textContent = order.length;
        resultEl.textContent = t.result(DATA.items.length, DATA.items.length);
        searchEl.placeholder = t.placeholder;
        searchEl.setAttribute('aria-label', t.searchLabel);
      }

      // ---- filter -------------------------------------------------------
      var state = { q: '' };

      function apply() {
        var t = T[lang];
        var terms = state.q.toLowerCase().split(/\s+/).filter(Boolean);
        var shown = 0;
        var counts = {};

        Array.prototype.forEach.call(groupsEl.querySelectorAll('.qa'), function (el) {
          var item = DATA.items.filter(function (i) { return i.id === el.dataset.id; })[0];
          var hit = !terms.length || terms.every(function (term) { return item._hayFlat.indexOf(flat(term)) !== -1; });
          el.hidden = !hit;
          paintMarks(el, hit ? terms : []);
          if (hit) {
            shown++;
            var g = el.closest('.faq-group');
            counts[g.dataset.cat] = (counts[g.dataset.cat] || 0) + 1;
          }
        });

        Array.prototype.forEach.call(groupsEl.querySelectorAll('.faq-group'), function (g) {
          var n = counts[g.dataset.cat] || 0;
          g.hidden = n === 0;
          var nEl = g.querySelector('[data-count]');
          if (nEl) nEl.textContent = t.articles(n);
        });

        Array.prototype.forEach.call(railEl.children, function (b) {
          var n = counts[b.dataset.cat] || 0;
          b.lastChild.textContent = n;
          b.dataset.zero = n === 0 ? 'true' : 'false';
        });

        resultEl.textContent = t.result(shown, DATA.items.length);
        resetEl.hidden = !terms.length;
        emptyEl.hidden = shown > 0;
        if (!shown) emptyTitleEl.textContent = t.emptyTitleFor(state.q.trim());

        var wanted = terms.length
          ? location.pathname + '?q=' + encodeURIComponent(state.q.trim()) + location.hash
          : location.pathname + location.hash;
        if (wanted !== location.pathname + location.search + location.hash && history.replaceState) {
          history.replaceState(null, '', wanted);
        }
      }

      var frame = 0;
      function onInput() {
        if (frame) return;
        frame = window.requestAnimationFrame(function () {
          frame = 0;
          state.q = searchEl.value;
          apply();
        });
      }

      function setQuery(q) {
        searchEl.value = q;
        state.q = q;
        apply();
      }

      // ---- navigation ---------------------------------------------------
      function scrollToEl(el) {
        if (!el) return;
        var top = el.getBoundingClientRect().top + window.pageYOffset - 152;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }

      function openFromHash() {
        var hash = decodeURIComponent(location.hash.replace(/^#/, ''));
        if (!hash) return;
        var el = document.getElementById(hash);
        if (!el || el.tagName !== 'DETAILS') return;
        if (el.hidden) setQuery('');
        el.open = true;
        scrollToEl(el);
      }

      // ---- copy link ----------------------------------------------------
      groupsEl.addEventListener('click', function (e) {
        var btn = e.target.closest('.qa-copy');
        if (!btn) return;
        e.preventDefault();
        var id = btn.getAttribute('data-copy');
        var link = location.origin + location.pathname + '#q-' + id;
        var done = function () {
          var old = btn.textContent;
          btn.textContent = T[lang].copied;
          window.setTimeout(function () { btn.textContent = old; }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(link).then(done, done);
        } else {
          var ta = document.createElement('textarea');
          ta.value = link;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); } catch (err) {}
          document.body.removeChild(ta);
          done();
        }
        if (history.replaceState) history.replaceState(null, '', '#q-' + id);
      });

      // ---- wire up ------------------------------------------------------
      searchEl.addEventListener('input', onInput);
      resetEl.addEventListener('click', function () { setQuery(''); searchEl.focus(); });
      document.getElementById('faqEmptyReset').addEventListener('click', function () {
        setQuery('');
        searchEl.focus();
      });
      window.addEventListener('hashchange', openFromHash);

      document.addEventListener('keydown', function (e) {
        if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
        var tag = (e.target.tagName || '').toLowerCase();
        if (tag === 'input' || tag === 'textarea' || e.target.isContentEditable) return;
        e.preventDefault();
        searchEl.focus();
        searchEl.select();
      });

      // Rail highlight follows the group currently under the sticky chrome.
      var activeFrame = 0;
      function syncActive() {
        var offset = 73 + 70 + 28;
        var visible = Array.prototype.filter.call(groupsEl.querySelectorAll('.faq-group'), function (g) { return !g.hidden; });
        var active = visible.length ? visible[0].dataset.cat : null;
        visible.forEach(function (g) {
          if (g.getBoundingClientRect().top <= offset) active = g.dataset.cat;
        });
        Array.prototype.forEach.call(railEl.children, function (b) {
          if (!b.dataset.cat) return;
          b.setAttribute('aria-current', b.dataset.cat === active ? 'true' : 'false');
        });
      }
      function scheduleActive() {
        if (activeFrame) return;
        activeFrame = window.requestAnimationFrame(function () { activeFrame = 0; syncActive(); });
      }
      window.addEventListener('scroll', scheduleActive, { passive: true });

      // ---- language -----------------------------------------------------
      function paintChrome() {
        var t = T[lang];
        document.querySelectorAll('[data-t]').forEach(function (el) {
          var key = el.getAttribute('data-t');
          if (typeof t[key] === 'string') el.textContent = t[key];
        });
        var ex = T[lang].examples;
        examplesEl.replaceChildren.apply(examplesEl, ex.map(function (term) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'ex-chip';
          b.textContent = term;
          b.addEventListener('click', function () { setQuery(term); searchEl.focus(); });
          return b;
        }));
      }

      function setLang(next) {
        lang = (next === 'zh' || next === 'cn') ? 'zh' : 'en';
        document.documentElement.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');
        paintChrome();
        render();
        apply();
        syncActive();
      }

      window.__i18nPageApply = function (next) { setLang(next); };

      var initialQuery = new URLSearchParams(location.search).get('q');
      if (initialQuery) {
        searchEl.value = initialQuery;
        state.q = initialQuery;
      }

      paintChrome();
      render();
      apply();
      syncActive();
      openFromHash();
      if (lang === 'zh') setLang('zh');
    })();
    