/* Site-wide language runtime.
   Loaded after the page dictionary (`/i18n-<page>.js`) and after nav.js, so the
   header, footer and mobile drawer strings it injects are already in the DOM.

   Dictionary keys are the exact English source text: text-node content and
   placeholder/title/aria-label/alt values, both normalized by collapsing
   whitespace. A key may contain {n} where the rendered copy carries a number
   ("{n} tutorials", "{n} / {n} 条"): every number in the source matches one
   placeholder, so counters rebuilt per render stay translated.

   Pages opt in with `<SiteLayout i18n>` (renders <html data-i18n>); nav.js only
   draws the language button when that attribute is present, so a page shipping
   no dictionary can never be switched to zh-CN over English content. */
(function () {
  'use strict';

  // Shared chrome: header nav, mobile drawer, footer, skip link.
  var COMMON = {
    'Home': '首页',
    'Overview': '概览',
    'Products': '产品选型',
    'Projects': '项目展示',
    'Tutorials': '教程资源',
    'Dev Tools': '开发工具',
    'Support': '支持中心',
    'Solutions': '解决方案',
    'Flash': '刷机',
    'Resources': '资源',
    'Software': '软件',
    'FAQ': '常见问题',

    'Shop': '前往商店',
    'Explore': '探索',
    'Explore Products': '浏览产品',

    'Hardware Resources': '硬件资源',
    'Develop Tool': '开发工具',
    'GitHub': 'GitHub',
    'Forum': '论坛',
    'Community': '社区',
    'Discord': 'Discord 社区',
    'Facebook': 'Facebook 群组',
    'Email': '邮箱',
    'Contact': '联系我们',

    'Toggle navigation menu': '打开或关闭导航菜单',
    'Toggle dark / light theme': '切换深色 / 浅色主题',
    'Switch language': '切换语言',
    'Switch to dark': '切换到深色模式',
    'Switch to light': '切换到浅色模式',

    'Get Jetson news, demos and deals in your inbox':
      'Jetson 新闻、Demo 与优惠，直达邮箱',
    'Product updates, project highlights and launch deals — no spam, unsubscribe anytime.':
      '产品更新、项目亮点与首发优惠——绝无垃圾邮件，随时可退订。',
    'Product updates, project highlights and launch deals — no spam, unsubscribe anytime. Written by humans, read by builders.':
      '产品更新、项目亮点与首发优惠——绝无垃圾邮件，随时可退订。真人撰写，给实干者阅读。',
    'Subscribe': '订阅',
    'Your email address': '你的邮箱',
    'Thanks for subscribing!': '感谢订阅！',

    /* EDM editorial band (edm-editorial design, 2026-12-07) */
    'Jetson · Newsletter · Vol.12': 'Jetson · 新闻通讯 · 第 12 期',
    'The edge,': '边缘计算，',
    'in your inbox': '直达你的邮箱',
    'Written by humans, read by builders.':
      '真人撰写，给实干者阅读。',
    'LIVE': 'LIVE',
    'NEW ·': '新品 · ',
    'DEMO ·': 'Demo · ',
    'DEAL ·': '优惠 · ',
    'By subscribing you agree to receive emails from Seeed Studio. Unsubscribe anytime.':
      '订阅即表示同意接收 Seeed Studio 的邮件，可随时退订。',
    'You’re in!': '订阅成功！',

    /* 共享订阅卡(overview #news = compare 同一组件) */
    'JETSON · NEWSLETTER · VOL.12': 'JETSON · 新闻通讯 · 第 12 期',
    'Product updates, project highlights and new tutorials — no spam, unsubscribe anytime. Written by humans, read by builders.':
      '产品更新、项目亮点与新教程——绝无垃圾邮件，随时可退订。真人撰写，给实干者阅读。',
    'Please enter a valid email address.': '请输入有效的邮箱地址。',
    'Subscribing…': '订阅中…',
    'Subscribed — check your inbox for a confirmation.': '订阅成功——请查收确认邮件。',
    'Subscription service unavailable — email edgeai@seeed.cc to subscribe.':
      '订阅服务暂不可用，请发邮件至 edgeai@seeed.cc 订阅。',
    'Opening your mail app — send the email to finish subscribing (edgeai@seeed.cc).':
      '正在打开邮件客户端——发送邮件即完成订阅（edgeai@seeed.cc）。',
    'Subscribed ✓': '已订阅 ✓',

    '© 2026 Seeed Studio. NVIDIA and Jetson are trademarks of NVIDIA Corporation.':
      '© 2026 Seeed Studio。NVIDIA 与 Jetson 是 NVIDIA Corporation 的商标。',
    '© 2008-2026 Seeed Technology Co.,Ltd. All rights reserved.':
      '© 2008-2026 Seeed Technology Co.,Ltd. 保留所有权利。',
    'NVIDIA and Jetson are trademarks of NVIDIA Corporation.':
      'NVIDIA 与 Jetson 是 NVIDIA Corporation 的商标。',

    'Skip to content': '跳到主要内容',

    /* Shared footer (mirrors seeedstudio.com/tag/nvidia.html) */
    'Company': '公司',
    'Contact Us': '联系我们',
    'About Us': '关于我们',
    'Become Distributor': '成为经销商',
    'Join Us': '加入我们',
    'Community Events': '社区活动',
    'Seeedstudio Design System': 'Seeedstudio 设计系统',
    'Products & Solutions': '产品与解决方案',
    'Product catalog': '产品目录',
    'Solution': '解决方案',
    'Customization': '定制服务',
    'Customer Service': '客户服务',
    'Shipping & Order': '物流与订单',
    'Warranty & Returns': '保修与退货',
    'Payment Information': '支付信息',
    'Tech support': '技术支持',
    'Wiki': 'Wiki',
    'Stay Tuned': '保持关注',
    'Enter Email Address': '输入邮箱地址',
    'Stay up to date with the latest products, news and offers':
      '及时了解最新产品、新闻与优惠',
    'Add as a preferred source on Google': '在 Google 上添加为首选来源',
    'Site Map': '网站地图',
    'Privacy Policy': '隐私政策',
    'Export Control Compliance': '出口管制合规',
    'Security Policy': '安全政策',
    'Legal': '法律信息',
    'Accepted payment methods': '支持的支付方式',
    'Follow Seeed Studio': '关注 Seeed Studio',
    'Open hardware for a better tomorrow': '为更美好的明天做开源硬件',
    'Terms of Service': '服务条款'
  };

  var dict = Object.create(null);
  var key;
  for (key in COMMON) dict[key] = COMMON[key];
  var page = window.__I18N_PAGE || {};
  for (key in page) dict[key] = page[key];
  // effects.js looks the merged dictionary up here (scene copy lives in data
  // attributes and bypasses the document pass).
  window.__I18N_CN = dict;

  var NUM = /\d+(?:[.,:/-]\d+)*/g;

  function source(value) {
    return String(value).replace(/\s+/g, ' ').trim();
  }

  function isCn() {
    return (document.documentElement.getAttribute('lang') || 'en').indexOf('zh') === 0;
  }

  function fill(value, numbers) {
    var i = 0;
    return value.replace(/\{n\}/g, function () {
      return i < numbers.length ? numbers[i++] : '{n}';
    });
  }

  // English source -> current-language copy, or undefined when the dictionary
  // does not cover it (product names, spec values, data-file content).
  function translate(text, cn) {
    if (!cn) return text;
    if (dict[text] !== undefined) return dict[text];
    // link labels carry a trailing arrow the dictionary does not key on
    var plain = text.replace(/\s*→$/, '');
    if (plain !== text && dict[plain] !== undefined) return dict[plain];
    var numbers = text.match(NUM);
    if (!numbers) return undefined;
    var pattern = text.replace(NUM, '{n}');
    var value = dict[pattern] !== undefined ? dict[pattern] : dict[pattern.replace(/\s*→$/, '')];
    return value === undefined ? undefined : fill(value, numbers);
  }

  /* Translated element: `code`/`pre` hold model names and commands, `.theme-controls`
     paints its own labels from the dictionary, and `[data-cn]` elements carry
     their CN markup inline so a <br> headline does not split into two keys. */
  var SKIP = 'script, style, code, pre, textarea, .theme-controls, [data-cn]';
  var ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];

  // Text nodes, not elements: a label wrapped around inline markup
  // ("<b>67</b> Jetson Products") has element children, which an element-level
  // pass has to skip.
  function textNodes(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var nodes = [];
    var node;
    while ((node = walker.nextNode())) {
      if (!node.parentElement || node.parentElement.closest(SKIP)) continue;
      if (!/\S/.test(node.nodeValue)) continue;
      nodes.push(node);
    }
    return nodes;
  }

  function attrTargets(root) {
    var out = [];
    ATTRS.forEach(function (name) {
      Array.prototype.forEach.call(root.querySelectorAll('[' + name + ']'), function (el) {
        if (el.closest(SKIP)) return;
        var value = el.getAttribute(name);
        if (!value || !/\S/.test(value)) return;
        out.push({ el: el, name: name, source: source(value) });
      });
    });
    return out;
  }

  var textCache = null;
  var attrCache = null;
  var dataCnCache = null;
  var titleSource = null;

  // Elements carrying inline CN markup ([data-cn]) swap their whole innerHTML;
  // the English source is remembered so the EN pass restores it.
  function dataCnTargets(root) {
    return Array.prototype.slice.call((root || document).querySelectorAll('[data-cn]'));
  }

  function paintDataCn(el, cn) {
    if (!el.isConnected) return;
    if (el.__i18nCnSource === undefined) el.__i18nCnSource = el.innerHTML;
    var next = cn ? el.getAttribute('data-cn') : el.__i18nCnSource;
    if (next === null) return;
    if (el.innerHTML !== next) el.innerHTML = next;
  }

  function paintNode(node, cn) {
    if (!node.isConnected) return;
    if (node.__i18nSource === undefined) node.__i18nSource = source(node.nodeValue);
    var target = translate(node.__i18nSource, cn);
    if (target === undefined) return;
    if (node.nodeValue.trim() === target) return;
    var parts = /^(\s*)([\s\S]*?)(\s*)$/.exec(node.nodeValue);
    node.nodeValue = parts[1] + target + parts[3];
  }

  function paintAttr(entry, cn) {
    if (!entry.el.isConnected || !entry.el.hasAttribute(entry.name)) return;
    var target = translate(entry.source, cn);
    if (target === undefined) return;
    if (entry.el.getAttribute(entry.name) !== target) entry.el.setAttribute(entry.name, target);
  }

  // Translate one subtree into the current page language. Sections that
  // repaint their own markup (effects, filter results, injected drawers) call
  // this after every render. In English it restores the source text, so it is
  // safe to call at any time.
  window.applyI18nTo = function (root) {
    var cn = isCn();
    var scope = root || document.body;
    textNodes(scope).forEach(function (node) { paintNode(node, cn); });
    attrTargets(scope).forEach(function (entry) { paintAttr(entry, cn); });
    dataCnTargets(scope).forEach(function (el) { paintDataCn(el, cn); });
  };

  // Look one string up for the current language (nav.js uses it for labels it
  // writes outside the document pass).
  window.i18nT = function (english) {
    var copy = translate(source(english), isCn());
    return copy === undefined ? english : copy;
  };

  window.applyI18n = function (lang) {
    var cn = lang === 'cn';
    if (titleSource === null) titleSource = source(document.title);
    if (!textCache) textCache = textNodes(document.body);
    if (!attrCache) attrCache = attrTargets(document.body);
    if (!dataCnCache) dataCnCache = dataCnTargets(document.body);
    textCache.forEach(function (node) { paintNode(node, cn); });
    attrCache.forEach(function (entry) { paintAttr(entry, cn); });
    dataCnCache.forEach(function (el) { paintDataCn(el, cn); });
    var title = translate(titleSource, cn);
    document.title = title === undefined ? titleSource : title;
    document.documentElement.setAttribute('lang', cn ? 'zh-CN' : 'en');
    document.documentElement.classList.toggle('cjk', cn);
    // Pages that key their own data (faq) repaint from the same source set.
    if (typeof window.__i18nPageApply === 'function') window.__i18nPageApply(lang);
  };

  // nav.js runs before this file and cannot apply a restored CN preference
  // itself, so the page language settles here.
  var initial = isCn() ? 'cn' : 'en';
  if (initial === 'cn') window.applyI18n('cn');
  document.dispatchEvent(new CustomEvent('jetson:langchange', { detail: { lang: initial } }));
})();
