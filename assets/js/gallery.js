/* ==========================================================================
   全職設計視角 · gallery.js
   純前端，支援 file:// 直接開啟
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Tags 容錯（規格 §23.1） ---------- */
  function getTemplateTags(t) {
    if (Array.isArray(t.tags)) return t.tags;
    if (t.tags && typeof t.tags === 'object') {
      return Object.values(t.tags).flat().filter(Boolean);
    }
    return [];
  }

  /* ---------- Fallback：僅 3 筆示範資料 ---------- */
  var FALLBACK = [
    {
      id: 'template-001', slug: 'luxury-bar', name: 'Luxury Bar',
      description: '適合酒吧、餐酒館與夜間活動品牌的黑金沉浸式網站。',
      industry: '酒吧', industryCategory: '餐飲甜點', colorTheme: '黑金低光源',
      backgroundMode: 'dark', layoutType: '大圖沉浸式 Hero',
      heroPattern: 'fullscreen-atmosphere-hero',
      navigationPattern: 'top-navigation-mobile-drawer',
      contentRhythm: 'visual-story-menu-event-booking',
      previewImage: 'assets/img/previews/template-001.jpg',
      demoUrl: 'templates/template-001-luxury-bar/index.html',
      zipUrl: 'downloads/template-001-luxury-bar.zip',
      hasZip: false,
      promptUrl: 'templates/template-001-luxury-bar/prompt.md',
      pageCount: 12, imageRich: true, status: 'candidate',
      isFeatured: true, isHidden: false, generatedBy: 'kimi-k3.1-pro',
      tags: ['餐飲甜點', '酒吧', '深色底', '黑金色', '大圖沉浸式 Hero']
    },
    {
      id: 'template-006', slug: 'ai-saas', name: 'AI SaaS',
      description: '深色科技漸層的 AI 產品網站，首屏即 Bento 網格。',
      industry: 'AI 軟體', industryCategory: '科技商務', colorTheme: '深色科技漸層',
      backgroundMode: 'dark', layoutType: 'Bento Grid 現代資訊版',
      previewImage: 'assets/img/previews/template-006.jpg',
      demoUrl: 'templates/template-006-ai-saas/index.html',
      zipUrl: 'downloads/template-006-ai-saas.zip',
      hasZip: false,
      promptUrl: 'templates/template-006-ai-saas/prompt.md',
      pageCount: 12, imageRich: true, status: 'candidate',
      isFeatured: true, isHidden: false, generatedBy: 'kimi-k3.1-pro',
      tags: ['科技商務', 'AI SaaS', '深色底', 'Bento Grid']
    },
    {
      id: 'template-013', slug: 'beauty-studio', name: 'Beauty Studio',
      description: '奶茶色的美業網站，左右分割與 LINE 預約。',
      industry: '美妝美業', industryCategory: '美妝美業', colorTheme: '奶茶色柔和',
      backgroundMode: 'light', layoutType: '左右分割 Split Layout',
      previewImage: 'assets/img/previews/template-013.jpg',
      demoUrl: 'templates/template-013-beauty-studio/index.html',
      zipUrl: 'downloads/template-013-beauty-studio.zip',
      hasZip: false,
      promptUrl: 'templates/template-013-beauty-studio/prompt.md',
      pageCount: 12, imageRich: true, status: 'candidate',
      isFeatured: true, isHidden: false, generatedBy: 'kimi-k3.1-pro',
      tags: ['美妝美業', '淺色底', '奶茶色', '左右分割']
    }
  ];

  var STATE = {
    data: [],
    query: '',
    industry: [],
    mode: null,
    layout: null,
    feature: null,
    view: 'grid',
    sort: 'no'
  };

  /* ---------- DOM helpers ---------- */
  function $(s, root) { return (root || document).querySelector(s); }
  function $$(s, root) { return Array.prototype.slice.call((root || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad3(n) { return String(n).padStart(3, '0'); }
  function numOf(id) {
    var m = /(\d{3})/.exec(String(id || ''));
    return m ? parseInt(m[1], 10) : 999;
  }

  /* ---------- 資料載入 ---------- */
  function loadData(cb) {
    /* data.js 以 `const` 宣告，不會掛到 window 上，必須用裸識別字判斷 */
    var local = null;
    try {
      if (typeof TEMPLATES_DATA !== 'undefined') local = TEMPLATES_DATA;
    } catch (e) { local = null; }
    if (Array.isArray(local) && local.length) { cb(local); return; }
    if (window.TEMPLATES_DATA && Array.isArray(window.TEMPLATES_DATA) && window.TEMPLATES_DATA.length) {
      cb(window.TEMPLATES_DATA);
      return;
    }
    var xhr = new XMLHttpRequest();
    xhr.open('GET', 'data/templates.json', true);
    xhr.onload = function () {
      try {
        var json = JSON.parse(xhr.responseText);
        cb(Array.isArray(json) && json.length ? json : FALLBACK);
      } catch (e) { cb(FALLBACK); }
    };
    xhr.onerror = function () { cb(FALLBACK); };
    try { xhr.send(); } catch (e) { cb(FALLBACK); }
  }

  /* ---------- 篩選邏輯 ---------- */
  function normalize(t) {
    var tags = getTemplateTags(t);
    var out = {};
    Object.keys(t).forEach(function (k) { out[k] = t[k]; });
    out.raw = t;
    out.tags = tags;
    out.id = t.id || '';
    out.no = numOf(t.id);
    out.text = [t.name, t.description, t.industry, t.industryCategory, t.colorTheme,
                t.layoutType, t.heroPattern, t.navigationPattern, t.contentRhythm]
                .concat(tags).join(' ').toLowerCase();
    return out;
  }

  function apply() {
    var q = STATE.query.trim().toLowerCase();
    var out = STATE.data.filter(function (t) {
      if (t.raw.isHidden) return false;
      if (q && t.text.indexOf(q) === -1) return false;
      if (STATE.mode && t.raw.backgroundMode !== STATE.mode) return false;
      if (STATE.industry.length && STATE.industry.indexOf(t.raw.industryCategory) === -1) return false;
      if (STATE.layout && t.raw.layoutType !== STATE.layout) return false;
      if (STATE.feature) {
        var has = t.tags.some(function (g) {
          return g.indexOf(STATE.feature) !== -1 || STATE.feature.indexOf(g) !== -1;
        });
        if (!has) return false;
      }
      return true;
    });

    out.sort(function (a, b) {
      if (STATE.sort === 'name') return a.raw.name.localeCompare(b.raw.name);
      if (STATE.sort === 'industry') {
        var c = (a.raw.industryCategory || '').localeCompare(b.raw.industryCategory || '');
        return c || a.no - b.no;
      }
      if (STATE.sort === 'layout') {
        var d = (a.raw.layoutType || '').localeCompare(b.raw.layoutType || '');
        return d || a.no - b.no;
      }
      return a.no - b.no;
    });

    render(out);
    var countEl = $('[data-count]');
    if (countEl) countEl.textContent = out.length;
    var empty = $('.results__empty');
    if (empty) empty.classList.toggle('is-on', out.length === 0);
    renderChips();
  }

  /* ---------- 卡片 ---------- */
  function flags(t) {
    var tags = getTemplateTags(t);
    return [
      { on: t.pageCount === 12, label: '12 Pages' },
      { on: !!t.promptUrl, label: 'Prompt' },
      { on: !!t.imageRich, label: '圖片豐富' },
      { on: false, label: 'ZIP 待打包', no: true }
    ].map(function (f) {
      return '<span class="' + (f.on ? '' : 'no') + '">' + f.label + '</span>';
    }).join('');
  }

  function cardHTML(t) {
    var tags = getTemplateTags(t);
    var mode = t.backgroundMode === 'dark' ? 'dark' : 'light';
    var modeText = mode === 'dark' ? '深色底' : '淺色底';
    var img = t.previewImage || 'assets/img/previews/placeholder.jpg';
    var zipBtn = t.hasZip
      ? '<a href="' + esc(t.zipUrl) + '" download>ZIP</a>'
      : '<span aria-disabled="true" title="尚未打包">ZIP 待打包</span>';
    return '' +
      '<article class="card" data-reveal>' +
        '<div class="card__head">' +
          '<span class="card__no">T' + pad3(numOf(t.id)) + '</span>' +
          '<span class="card__mode"><i class="' + mode + '"></i>' + modeText + '</span>' +
        '</div>' +
        '<div class="card__shot">' +
          '<a class="card__shotlink" href="template-detail.html?id=' + esc(t.id) + '" aria-label="' + esc(t.name) + ' 詳情">' +
            '<img src="' + esc(img) + '" alt="' + esc(t.name) + ' 首頁縮圖" loading="lazy" width="640" height="440" data-shot>' +
          '</a>' +
          '<div class="card__hover">' +
            '<a href="' + esc(t.demoUrl) + '" target="_blank" rel="noopener">預覽網站</a>' +
            '<a href="template-detail.html?id=' + esc(t.id) + '">查看詳情</a>' +
            '<button type="button" data-prompt="' + esc(t.id) + '">查看 Prompt</button>' +
            zipBtn +
          '</div>' +
        '</div>' +
        '<div class="card__title">' +
          '<h3><a href="template-detail.html?id=' + esc(t.id) + '">' + esc(t.name) + '</a></h3>' +
          '<em>' + esc(t.industryCategory) + '</em>' +
        '</div>' +
        '<p class="card__desc">' + esc(t.description) + '</p>' +
        '<div class="card__meta">' +
          '<span>版型 <b>' + esc(t.layoutType) + '</b></span>' +
          '<span>色系 <b>' + esc(t.colorTheme) + '</b></span>' +
        '</div>' +
        '<div class="card__tags">' + tags.slice(0, 4).map(function (g) {
          return '<span>' + esc(g) + '</span>';
        }).join('') + '</div>' +
        '<div class="card__flags">' + flags(t) + '</div>' +
        '<div class="card__actions">' +
          '<a class="primary" href="' + esc(t.demoUrl) + '" target="_blank" rel="noopener">預覽</a>' +
          '<a href="template-detail.html?id=' + esc(t.id) + '">詳情</a>' +
          '<button type="button" data-prompt="' + esc(t.id) + '">Prompt</button>' +
        '</div>' +
      '</article>';
  }

  function rowHTML(t) {
    var tags = getTemplateTags(t);
    var modeText = t.backgroundMode === 'dark' ? '深色底' : '淺色底';
    var img = t.previewImage || 'assets/img/previews/placeholder.jpg';
    return '' +
      '<article class="lrow">' +
        '<span class="lrow__no">T' + pad3(numOf(t.id)) + '</span>' +
        '<a class="lrow__shot" href="template-detail.html?id=' + esc(t.id) + '">' +
          '<img src="' + esc(img) + '" alt="' + esc(t.name) + ' 縮圖" loading="lazy">' +
        '</a>' +
        '<div>' +
          '<h3><a href="template-detail.html?id=' + esc(t.id) + '">' + esc(t.name) + '</a>' +
          '<em>' + esc(t.industry) + '</em></h3>' +
          '<p>' + esc(t.description) + '</p>' +
          '<div class="lrow__tags">' + tags.slice(0, 4).map(function (g) {
            return '<span>' + esc(g) + '</span>';
          }).join('') + '</div>' +
        '</div>' +
        '<div class="lrow__info">' +
          '<b>' + esc(t.layoutType) + '</b>' +
          esc(modeText) + ' · ' + esc(t.colorTheme) + '<br>' +
          '12 Pages · ' + (t.hasZip ? 'ZIP 已打包' : 'ZIP 待打包') +
        '</div>' +
        '<div class="lrow__act">' +
          '<a href="' + esc(t.demoUrl) + '" target="_blank" rel="noopener">預覽網站</a>' +
          '<div class="row2">' +
            '<a href="template-detail.html?id=' + esc(t.id) + '">詳情</a>' +
            '<a href="#" role="button" data-prompt="' + esc(t.id) + '">Prompt</a>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function render(list) {
    var grid = $('[data-grid]');
    var listEl = $('[data-list]');
    if (grid) grid.innerHTML = list.map(cardHTML).join('');
    if (listEl) listEl.innerHTML = list.map(rowHTML).join('');
    bindImageFallback();
    observeReveal();
    bindPrompt();
  }

  /* 縮圖尚未產生時，不讓破圖外框出現 */
  function bindImageFallback() {
    $$('img[data-shot]').forEach(function (img) {
      var fail = function () {
        img.style.visibility = 'hidden';
        var box = img.closest('.card__shot') || img.closest('.lrow__shot');
        if (box) box.classList.add('is-missing');
      };
      if (img.complete && img.naturalWidth === 0) fail();
      else img.addEventListener('error', fail, { once: true });
    });
    $$('.lrow__shot img').forEach(function (img) {
      var fail = function () {
        img.style.visibility = 'hidden';
        var box = img.closest('.lrow__shot');
        if (box) box.classList.add('is-missing');
      };
      if (img.complete && img.naturalWidth === 0) fail();
      else img.addEventListener('error', fail, { once: true });
    });
  }

  /* ---------- 已選 chip ---------- */
  function renderChips() {
    var wrap = $('[data-chips]');
    if (!wrap) return;
    var chips = [];
    if (STATE.query.trim()) chips.push(['查詢：' + STATE.query.trim(), 'query']);
    STATE.industry.forEach(function (v) { chips.push([v, 'industry:' + v]); });
    if (STATE.mode) chips.push([STATE.mode === 'dark' ? '深色底' : '淺色底', 'mode']);
    if (STATE.layout) chips.push([STATE.layout, 'layout']);
    if (STATE.feature) chips.push(['功能：' + STATE.feature, 'feature']);

    wrap.innerHTML = chips.map(function (c) {
      return '<button type="button" class="chip-active" data-chip="' + esc(c[1]) + '">' +
        esc(c[0]) + '<span>×</span></button>';
    }).join('');

    /* 同步 tag cloud 的選取狀態 */
    $$('[data-tagcloud] [data-tag]').forEach(function (b) {
      b.classList.toggle('is-on', b.getAttribute('data-tag') === STATE.feature);
    });
  }

  function clearAll() {
    STATE.query = '';
    STATE.industry = [];
    STATE.mode = null;
    STATE.layout = null;
    STATE.feature = null;
    var si = $('[data-search]');
    if (si) { si.value = ''; si.closest('.search').classList.remove('has-value'); }
    $$('.fgroup input[type="checkbox"]').forEach(function (i) { i.checked = false; });
    $$('.fgroup input[type="radio"]').forEach(function (i) { i.checked = i.value === ''; });
    apply();
  }

  /* ---------- Reveal ---------- */
  var io = null;
  function observeReveal() {
    var items = $$('[data-reveal]:not(.is-in)');
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
        });
      }, { threshold: 0.06, rootMargin: '0px 0px -4% 0px' });
    }
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Prompt modal ---------- */
  var PROMPT_CACHE = {};
  function bindPrompt() {
    $$('[data-prompt]').forEach(function (btn) {
      if (btn.dataset.bound) return;
      btn.dataset.bound = '1';
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        openPrompt(btn.getAttribute('data-prompt'));
      });
    });
  }

  function openPrompt(id) {
    var t = STATE.data.filter(function (x) { return x.raw.id === id; })[0];
    if (!t) return;
    var modal = $('[data-modal]');
    if (!modal) return;
    var title = $('[data-modal-title]', modal);
    var body = $('[data-modal-body]', modal);
    if (title) title.textContent = 'T' + pad3(numOf(id)) + ' · ' + t.raw.name + ' — prompt.md';
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (body) body.innerHTML = '<pre>載入中…</pre>';

    var url = t.raw.promptUrl || t.promptUrl || ('templates/' + id + '/prompt.md');
    var local = null;
    try {
      if (typeof TEMPLATE_PROMPTS !== 'undefined' && TEMPLATE_PROMPTS[id]) local = TEMPLATE_PROMPTS[id];
    } catch (e) { local = null; }
    if (!local && window.TEMPLATE_PROMPTS && window.TEMPLATE_PROMPTS[id]) local = window.TEMPLATE_PROMPTS[id];
    if (local) { setBody(local); return; }

    if (PROMPT_CACHE[url]) { setBody(PROMPT_CACHE[url]); return; }
    var xhr = new XMLHttpRequest();
    xhr.open('GET', url, true);
    xhr.onload = function () {
      var text = xhr.responseText;
      if (xhr.status >= 400 || !text) text = fallbackPrompt(t);
      PROMPT_CACHE[url] = text;
      setBody(text);
    };
    xhr.onerror = function () { setBody(fallbackPrompt(t)); };
    try { xhr.send(); } catch (e) { setBody(fallbackPrompt(t)); }

    function setBody(text) {
      if (!body) return;
      body.innerHTML = '<pre>' + esc(text) + '</pre>';
    }
  }

  function fallbackPrompt(t) {
    var tags = getTemplateTags(t.raw || t);
    var where = t.promptUrl || ('templates/' + t.id + '/prompt.md');
    return [
      '# ' + (t.name || t.raw.name) + ' — AI Prompt',
      '',
      '> 此樣板的 prompt.md 無法在 file:// 下以 XHR 讀取（瀏覽器安全限制），以下為摘要。',
      '> 完整內容請直接開啟：' + where,
      '> 或在專案根目錄執行 python -m http.server 8080 後，以 http:// 開啟本頁。',
      '',
      '## 1. 樣板一句話定位',
      t.raw.description || '',
      '',
      '## 2. 適合產業',
      '- ' + (t.raw.industry || ''),
      '- ' + (t.raw.industryCategory || ''),
      '',
      '## 3. 視覺方向',
      '- 色彩：' + (t.raw.colorTheme || ''),
      '- 背景：' + (t.raw.backgroundMode === 'dark' ? '深色底' : '淺色底'),
      '',
      '## 4. 版型策略',
      '- Layout：' + (t.raw.layoutType || ''),
      '- Hero：' + (t.raw.heroPattern || ''),
      '- Navigation：' + (t.raw.navigationPattern || ''),
      '- Rhythm：' + (t.raw.contentRhythm || ''),
      '',
      '## 5. Tags',
      tags.join('、'),
      '',
      '## 6. 禁止事項',
      '- 不可只換顏色或文案。',
      '- 不可讓內頁變成一般 Bootstrap 卡片。',
      '- 不可 12 頁只做首頁。'
    ].join('\n');
  }

  function closePrompt() {
    var modal = $('[data-modal]');
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  window.__galleryOpenPrompt = openPrompt;

  /* ---------- 側欄篩選 ---------- */
  function buildFilters(data) {
    var cats = {}, layouts = {}, feats = {};
    data.forEach(function (t) {
      if (t.raw.isHidden) return;
      cats[t.raw.industryCategory] = (cats[t.raw.industryCategory] || 0) + 1;
      layouts[t.raw.layoutType] = (layouts[t.raw.layoutType] || 0) + 1;
      t.tags.forEach(function (g) {
        if (g.length <= 6) feats[g] = (feats[g] || 0) + 1;
      });
    });

    var catWrap = $('[data-filter="industry"]');
    if (catWrap) {
      catWrap.innerHTML = Object.keys(cats).sort(function (a, b) { return cats[b] - cats[a]; })
        .map(function (k) {
          return '<li><label><input type="checkbox" name="industry" value="' + esc(k) + '">' +
            '<span style="margin-left:0">' + esc(k) + '</span><span>' + cats[k] + '</span></label></li>';
        }).join('');
    }

    var layWrap = $('[data-filter="layout"]');
    if (layWrap) {
      layWrap.innerHTML = Object.keys(layouts).sort()
        .map(function (k) {
          return '<li><label><input type="radio" name="layout" value="' + esc(k) + '">' +
            esc(k) + '<span>' + layouts[k] + '</span></label></li>';
        }).join('');
    }

    var featWrap = $('[data-filter="feature"]');
    if (featWrap) {
      var sortedFeat = Object.keys(feats).sort(function (a, b) { return feats[b] - feats[a]; });
      featWrap.innerHTML = sortedFeat
        .slice(0, 12)
        .map(function (k) {
          return '<li><label><input type="radio" name="feature" value="' + esc(k) + '">' +
            esc(k) + '<span>' + feats[k] + '</span></label></li>';
        }).join('');

      /* 熱門標籤雲 */
      var cloud = $('[data-tagcloud]');
      if (cloud) {
        cloud.innerHTML = sortedFeat.slice(0, 14).map(function (k) {
          return '<button type="button" data-tag="' + esc(k) + '">' + esc(k) +
            '<em>' + feats[k] + '</em></button>';
        }).join('');
        cloud.addEventListener('click', function (e) {
          var b = e.target.closest('[data-tag]');
          if (!b) return;
          var k = b.getAttribute('data-tag');
          var on = STATE.feature === k;
          STATE.feature = on ? null : k;
          $$('input[name="feature"]').forEach(function (i) { i.checked = !on && i.value === k; });
          apply();
          var main = $('.main');
          if (main && window.innerWidth < 1025) {
            window.scrollTo({ top: main.offsetTop - 90, behavior: 'smooth' });
          }
        });
      }
    }
  }

  /* ---------- 事件 ---------- */
  function bindEvents() {
    var si = $('[data-search]');
    if (si) {
      var timer = null;
      si.addEventListener('input', function () {
        var wrap = si.closest('.search');
        if (wrap) wrap.classList.toggle('has-value', !!si.value);
        window.clearTimeout(timer);
        timer = window.setTimeout(function () {
          STATE.query = si.value;
          apply();
        }, 160);
      });
    }
    var clearBtn = $('[data-search-clear]');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        var s = $('[data-search]');
        if (s) { s.value = ''; s.focus(); s.closest('.search').classList.remove('has-value'); }
        STATE.query = '';
        apply();
      });
    }

    document.addEventListener('change', function (e) {
      var el = e.target;
      if (!el.name) return;
      if (el.name === 'industry') {
        STATE.industry = $$('input[name="industry"]:checked').map(function (i) { return i.value; });
        apply();
      }
      if (el.name === 'mode') { STATE.mode = el.value || null; apply(); }
      if (el.name === 'layout') { STATE.layout = el.value || null; apply(); }
      if (el.name === 'feature') { STATE.feature = el.value || null; apply(); }
    });

    var sortSel = $('[data-sort]');
    if (sortSel) {
      sortSel.addEventListener('change', function () {
        STATE.sort = sortSel.value;
        apply();
      });
    }

    $$('[data-view]').forEach(function (b) {
      b.addEventListener('click', function () {
        STATE.view = b.getAttribute('data-view');
        $$('[data-view]').forEach(function (x) {
          x.setAttribute('aria-pressed', String(x === b));
        });
        var grid = $('[data-grid]');
        var list = $('[data-list]');
        if (grid) grid.classList.toggle('is-off', STATE.view === 'list');
        if (list) list.classList.toggle('is-on', STATE.view === 'list');
      });
    });

    var chipWrap = $('[data-chips]');
    if (chipWrap) {
      chipWrap.addEventListener('click', function (e) {
        var b = e.target.closest('[data-chip]');
        if (!b) return;
        var v = b.getAttribute('data-chip');
        if (v === 'query') {
          STATE.query = '';
          var s = $('[data-search]');
          if (s) { s.value = ''; s.closest('.search').classList.remove('has-value'); }
        } else if (v === 'mode') {
          STATE.mode = null;
          $$('input[name="mode"]').forEach(function (i) { i.checked = i.value === ''; });
        } else if (v === 'layout') {
          STATE.layout = null;
          $$('input[name="layout"]').forEach(function (i) { i.checked = false; });
        } else if (v === 'feature') {
          STATE.feature = null;
          $$('input[name="feature"]').forEach(function (i) { i.checked = false; });
        } else if (v.indexOf('industry:') === 0) {
          var name = v.slice(9);
          STATE.industry = STATE.industry.filter(function (x) { return x !== name; });
          $$('input[name="industry"]').forEach(function (i) {
            if (i.value === name) i.checked = false;
          });
        }
        apply();
      });
    }

    $$('[data-clear]').forEach(function (b) {
      b.addEventListener('click', clearAll);
    });

    var railToggle = $('[data-rail-toggle]');
    if (railToggle) {
      railToggle.addEventListener('click', function () {
        var rail = $('.rail');
        if (!rail) return;
        var open = rail.classList.toggle('is-open');
        railToggle.textContent = open ? '收起篩選 · Filter' : '展開篩選 · Filter';
      });
    }

    $$('.fgroup__t').forEach(function (t) {
      t.addEventListener('click', function () {
        var g = t.closest('.fgroup');
        if (g) g.classList.toggle('is-closed');
      });
    });

    $$('[data-feature-shortcut]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var f = a.getAttribute('data-feature-shortcut');
        STATE.feature = f;
        $$('input[name="feature"]').forEach(function (i) { i.checked = i.value === f; });
        apply();
        var main = $('.main');
        if (main) window.scrollTo({ top: main.offsetTop - 120, behavior: 'smooth' });
      });
    });

    /* 手機版：點導覽的「產業分類 / 版型分類」時展開篩選面板 */
    $$('a[href="#industry"], a[href="#layout"]').forEach(function (a) {
      a.addEventListener('click', function () {
        var rail = $('.rail');
        var btn = $('[data-rail-toggle]');
        if (!rail || !btn) return;
        if (window.innerWidth > 1024) return;
        if (!rail.classList.contains('is-open')) {
          rail.classList.add('is-open');
          btn.textContent = '收起篩選 · Filter';
        }
        window.setTimeout(function () {
          var group = $(a.getAttribute('href'));
          if (group) {
            group.scrollIntoView({ behavior: 'smooth', block: 'center' });
            var t = group.querySelector('.fgroup__t');
            if (t && group.classList.contains('is-closed')) group.classList.remove('is-closed');
          }
        }, 260);
      });
    });

    var modal = $('[data-modal]');
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal || e.target.closest('[data-modal-close]')) closePrompt();
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closePrompt();
    });

    /* back to top */
    var top = $('.to-top');
    if (top) {
      top.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      window.addEventListener('scroll', function () {
        top.classList.toggle('is-on', window.scrollY > 700);
      }, { passive: true });
    }
  }

  /* ---------- 手機選單 ---------- */
  function initMobileNav() {
    var burger = $('.burger');
    var panel = $('.mnav');
    if (!burger || !panel) return;
    function open() {
      panel.classList.add('is-open');
      panel.setAttribute('aria-hidden', 'false');
      burger.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      $$('nav a', panel).forEach(function (a, i) {
        a.style.transitionDelay = (0.04 + i * 0.04) + 's';
      });
    }
    function close() {
      panel.classList.remove('is-open');
      panel.setAttribute('aria-hidden', 'true');
      burger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      $$('nav a', panel).forEach(function (a) { a.style.transitionDelay = '0s'; });
    }
    burger.addEventListener('click', function () {
      panel.classList.contains('is-open') ? close() : open();
    });
    $$('a', panel).forEach(function (a) { a.addEventListener('click', close); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) close();
    });
  }

  /* ---------- 年份 ---------- */
  function stampYear() {
    $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  }

  /* ---------- Init ---------- */
  function init() {
    initMobileNav();
    stampYear();
    var grid = $('[data-grid]');
    loadData(function (rows) {
      STATE.data = rows.filter(function (r) { return r && r.id; }).map(normalize);
      if (grid) buildFilters(STATE.data);
      bindEvents();
      $$('input[name="mode"]').forEach(function (i) {
        if (i.value === '') i.checked = true;
      });
      apply();
      observeReveal();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.__gallery = { getTemplateTags: getTemplateTags, state: STATE, apply: apply };
})();