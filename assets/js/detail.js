/* ==========================================================================
   template-detail.js — 讀 query string，組出詳情頁
   ========================================================================== */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad3(n) { return String(n).padStart(3, '0'); }
  function numOf(id) {
    var m = /(\d{3})/.exec(String(id || ''));
    return m ? parseInt(m[1], 10) : 0;
  }
  function tagsOf(t) {
    if (Array.isArray(t.tags)) return t.tags;
    if (t.tags && typeof t.tags === 'object') return Object.values(t.tags).flat().filter(Boolean);
    return [];
  }

  var PAGES = [
    ['index.html', '首頁', '首屏、品牌主張、主要服務摘要、轉換 CTA'],
    ['about.html', '關於我們', '品牌起源、歷程、理念、團隊'],
    ['services.html', '服務項目', '分類架構與完整項目列表'],
    ['service-detail.html', '單項詳情', '單一項目的深度拆解與規格'],
    ['portfolio.html', '作品案例', '作品牆、案例索引或空間導覽'],
    ['reviews.html', '客戶回饋', '評分摘要與多則評論'],
    ['faq.html', '常見問題', '10 題以上的 accordion'],
    ['booking.html', '預約／報名', '完整表單與規則說明'],
    ['process.html', '服務流程', '5 個以上步驟與時間節點'],
    ['blog.html', '文章列表', '精選文章與列表'],
    ['blog-detail.html', '文章內頁', '長文、圖說、作者區'],
    ['contact.html', '聯絡我們', '聯絡方式、表單、地圖區塊']
  ];

  var SEO = {
    dark: [
      ['首頁', 'LocalBusiness / Organization Schema，含 openingHours 與 geo'],
      ['關於我們', 'AboutPage + 品牌實體 Organization 交叉引用'],
      ['服務項目', 'Service 或 Offer Catalog，逐項列出可被搜尋的項目'],
      ['單項詳情', 'Article 或 Product，含價格與規格'],
      ['作品案例', 'ImageGallery，圖片全部帶 descriptive alt'],
      ['客戶回饋', 'AggregateRating，僅在真實評論時使用'],
      ['常見問題', 'FAQPage，每題獨立 Question / Answer'],
      ['預約／報名', 'ReserveAction 或 Event（活動型）'],
      ['服務流程', 'HowTo，每步有名稱與說明'],
      ['文章列表', 'Blog + BlogPosting 列表'],
      ['文章內頁', 'Article + author + datePublished'],
      ['聯絡我們', 'LocalBusiness，含 telephone 與 address']
    ]
  };

  var INDUSTRIES = {
    '餐飲甜點': ['獨立餐廳', '咖啡廳', '酒吧', '餐酒館', '甜點店', '外燴'],
    '美容健康': ['醫美診所', '皮膚科', '健身教練', '瑜珈教室', '物理治療', 'SPA'],
    '美妝美業': ['美髮沙龍', '美甲工作室', '美容工作室', '化妝師', '香氛品牌'],
    '零售商品': ['服飾選品', '家居用品', '食品雜貨', '汽車銷售', '珠寶鐘錶'],
    '專業服務': ['律師事務所', '會計師', '室內設計', '建築事務所', '顧問公司'],
    '教育課程': ['語言學校', '補習班', '才藝教室', '線上課程', '留學顧問'],
    '創意設計': ['設計工作室', '影像製作', '攝影工作室', '花藝設計', '品牌顧問'],
    '空間生活': ['家具品牌', '家飾選品', '共享空間', '房地產', '旅宿'],
    '科技商務': ['SaaS 軟體', '資安服務', 'AI 產品', '系統整合', '新創'],
    '地方品牌': ['農產品牌', '獨立書店', '地方創生', '手作工作室', '伴手禮'],
    '活動組織': ['音樂祭', '藝廊', '展覽策劃', '社區活動', '婚禮統籌'],
    '寵物服務': ['動物醫院', '寵物美容', '寵物旅館', '寵物用品']
  };

  function notFound() {
    var root = document.querySelector('[data-detail-root]');
    if (!root) return;
    root.innerHTML =
      '<div class="detail__top"><div>' +
      '<p class="mono">Error 404 · Specimen not found</p>' +
      '<h1 style="margin-top:12px">找不到這個樣板</h1>' +
      '<p class="detail__desc">查詢字串 <code>?id=</code> 不在資料中。請回到瀏覽頁重新選擇，' +
      '或確認 <code>assets/js/data.js</code> 與 <code>data/templates.json</code> 是否同步。</p>' +
      '<p style="margin-top:22px"><a class="btn-stack" style="display:inline-block" href="index.html#browse">← 回到全部樣板</a></p>' +
      '</div></div>';
    var crumb = document.querySelector('[data-crumb]');
    if (crumb) crumb.textContent = '找不到樣板';
  }

  function pickData(cb) {
    var local = null;
    try { if (typeof TEMPLATES_DATA !== 'undefined') local = TEMPLATES_DATA; } catch (e) {}
    if (Array.isArray(local) && local.length) return cb(local);
    if (window.TEMPLATES_DATA && window.TEMPLATES_DATA.length) return cb(window.TEMPLATES_DATA);
    var xhr = new XMLHttpRequest();
    xhr.open('GET', 'data/templates.json', true);
    xhr.onload = function () {
      try { cb(JSON.parse(xhr.responseText)); } catch (e) { cb([]); }
    };
    xhr.onerror = function () { cb([]); };
    try { xhr.send(); } catch (e) { cb([]); }
  }

  function param(name) {
    var m = new RegExp('[?&]' + name + '=([^&#]*)').exec(window.location.search);
    return m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : '';
  }

  function render(t, all) {
    var root = document.querySelector('[data-detail-root]');
    if (!root) return;
    var tags = tagsOf(t);
    var id = t.id;
    var isDark = t.backgroundMode === 'dark';
    var pages = Array.isArray(t.pages) && t.pages.length === 12 ? t.pages : PAGES.map(function (p) { return p[0]; });
    var demo = t.demoUrl || ('templates/' + id + '/index.html');
    var prompt = t.promptUrl || ('templates/' + id + '/prompt.md');
    var shot = t.previewImage || ('assets/img/previews/' + id + '.jpg');
    var cat = t.industryCategory || '';
    var industries = INDUSTRIES[cat] || [t.industry || '', cat];
    var idx = all.map(function (x) { return x.id; }).indexOf(id);
    var prev = all[(idx - 1 + all.length) % all.length];
    var next = all[(idx + 1) % all.length];
    var seoRows = SEO.dark.map(function (r, i) {
      return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>';
    }).join('');

    var pageGrid = pages.map(function (f, i) {
      var label = '頁面 ' + (i + 1);
      for (var k = 0; k < PAGES.length; k++) {
        if (PAGES[k][0] === f) { label = PAGES[k][1]; break; }
      }
      return '<li><a href="' + esc(demo.replace(/index\.html$/, f)) + '" target="_blank" rel="noopener">' +
        esc(f) + '</a><small>' + esc(label) + '</small></li>';
    }).join('');

    var flags = [
      ['12 Pages', true],
      ['Prompt', !!prompt],
      ['圖片豐富', !!t.imageRich],
      ['ZIP 待打包', !t.hasZip]
    ].map(function (f) {
      return '<span class="' + (f[1] ? '' : 'no') + '">' + f[0] + '</span>';
    }).join('');

    root.innerHTML = '' +
    '<section class="detail__top">' +
      '<div>' +
        '<span class="detail__no">SPECIMEN T' + pad3(numOf(id)) + '</span>' +
        '<h1>' + esc(t.name) + '<em>' + esc(t.industry) + ' · ' + esc(t.colorTheme) + '</em></h1>' +
        '<p class="detail__desc">' + esc(t.description) + '</p>' +
        '<div class="card__flags" style="margin-top:16px">' + flags + '</div>' +
        '<dl class="detail__facts">' +
          '<div><dt>產業分類</dt><dd>' + esc(cat) + '</dd></div>' +
          '<div><dt>背景模式</dt><dd>' + (isDark ? '深色底' : '淺色底') + '</dd></div>' +
          '<div><dt>版型類型</dt><dd>' + esc(t.layoutType) + '</dd></div>' +
          '<div><dt>頁面數量</dt><dd>' + (t.pageCount || 12) + ' 頁</dd></div>' +
          '<div><dt>Hero Pattern</dt><dd><code>' + esc(t.heroPattern || '—') + '</code></dd></div>' +
          '<div><dt>Navigation</dt><dd><code>' + esc(t.navigationPattern || '—') + '</code></dd></div>' +
          '<div><dt>Content Rhythm</dt><dd><code>' + esc(t.contentRhythm || '—') + '</code></dd></div>' +
          '<div><dt>ZIP</dt><dd>' + (t.hasZip ? '已打包' : '尚未打包') + '</dd></div>' +
        '</dl>' +
      '</div>' +
      '<div class="detail__shot">' +
        '<img src="' + esc(shot) + '" alt="' + esc(t.name) + ' 首頁大圖預覽" width="1440" height="2200">' +
        '<div class="detail__shotbar">' +
          '<a href="' + esc(demo) + '" target="_blank" rel="noopener">開啟預覽 ↗</a>' +
          '<button type="button" data-prompt="' + esc(id) + '">查看 Prompt</button>' +
          (t.hasZip
            ? '<a href="' + esc(t.zipUrl) + '" download>下載 ZIP</a>'
            : '<button type="button" disabled title="尚未打包">ZIP 待打包</button>') +
        '</div>' +
      '</div>' +
    '</section>' +

    '<div class="detail__body">' +
      '<div>' +

        '<section class="block">' +
          '<div class="block__t"><h2>12 頁頁面清單</h2><span>點擊可在新視窗開啟</span></div>' +
          '<ul class="pagegrid">' + pageGrid + '</ul>' +
        '</section>' +

        '<section class="block">' +
          '<div class="block__t"><h2>適用產業</h2><span>industry fit</span></div>' +
          '<div class="tagwall">' + industries.map(function (x) {
            return '<span>' + esc(x) + '</span>';
          }).join('') + '</div>' +
          '<p style="margin-top:14px;font-size:12.5px;line-height:1.95;color:var(--ink-3)">' +
          '本版型的內容結構（服務分類、單項詳情、作品牆、FAQ、預約）是依上列產業的實際決策流程設計。' +
          '若產業需要大量 SKU 或多語系，請先評估是否需要調整 services 與 portfolio 兩頁的資訊密度。' +
          '</p>' +
        '</section>' +

        '<section class="block">' +
          '<div class="block__t"><h2>SEO 結構說明</h2><span>schema &amp; meta</span></div>' +
          '<dl class="spec-table">' + seoRows + '</dl>' +
          '<p style="margin-top:14px;font-size:12.5px;line-height:1.95;color:var(--ink-3)">' +
          '每頁皆含 <code>title</code>、<code>meta description</code>、<code>canonical</code>、' +
          'Open Graph 與 <code>h1</code>（每頁僅一個）。所有圖片皆有具體 <code>alt</code>。' +
          '</p>' +
        '</section>' +

        '<section class="block">' +
          '<div class="block__t"><h2>圖片來源注意事項</h2><span>image policy</span></div>' +
          '<p style="font-size:13px;line-height:2;color:var(--ink-3)">' +
          '本樣板圖片僅作為設計示意，全部取自 Unsplash，可直接在瀏覽器顯示、無浮水印、無需登入。' +
          '正式交付客戶前，請替換為客戶自有攝影或已授權圖片，並同步更新 <code>assets/img/image-sources.md</code>。' +
          '</p>' +
          '<p style="margin-top:10px;font-size:13px;line-height:2;color:var(--ink-3)">' +
          '不得使用競爭對手網站圖片、Google 圖片搜尋結果、有浮水印或需登入的圖片。' +
          '</p>' +
        '</section>' +

        '<section class="block">' +
          '<div class="block__t"><h2>功能標籤</h2><span>tags</span></div>' +
          '<div class="tagwall">' + tags.map(function (g) {
            return '<span>' + esc(g) + '</span>';
          }).join('') + '</div>' +
        '</section>' +

      '</div>' +

      '<aside class="detail__aside">' +
        '<h3>Actions</h3>' +
        '<div class="btn-stack">' +
          '<a class="primary" href="' + esc(demo) + '" target="_blank" rel="noopener">預覽網站</a>' +
          '<a href="' + esc(prompt) + '" target="_blank" rel="noopener">開啟 prompt.md</a>' +
          '<button type="button" data-prompt="' + esc(id) + '">查看 Prompt（站內）</button>' +
          (t.hasZip
            ? '<a href="' + esc(t.zipUrl) + '" download>下載 ZIP</a>'
            : '<button type="button" disabled>ZIP 待打包</button>') +
        '</div>' +
        '<div class="aside-note">' +
          '<b style="color:var(--ink)">T' + pad3(numOf(id)) + '</b><br>' +
          'generatedBy: ' + esc(t.generatedBy || 'kimi-k3.1-pro') + '<br>' +
          'status: ' + esc(t.status || 'candidate') + '<br>' +
          'imageRich: ' + (t.imageRich ? 'true' : 'false') +
        '</div>' +
        '<div class="aside-note">' +
          '需要改版？每套的設計決策與禁止事項都寫在 <code>prompt.md</code>，改動前請先讀完。' +
        '</div>' +
      '</aside>' +
    '</div>' +

    '<nav class="detail__nav" aria-label="上一個與下一個樣板">' +
      '<a href="template-detail.html?id=' + esc(prev.id) + '">← T' + pad3(numOf(prev.id)) + ' ' + esc(prev.name) + '</a>' +
      '<a href="index.html#browse">全部樣板</a>' +
      '<a href="template-detail.html?id=' + esc(next.id) + '">T' + pad3(numOf(next.id)) + ' ' + esc(next.name) + ' →</a>' +
    '</nav>';

    var crumb = document.querySelector('[data-crumb]');
    if (crumb) crumb.textContent = t.name;
    document.title = t.name + '｜樣板詳情・全職設計視角';
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', t.description);

    /* 綁定 prompt 按鈕（gallery.js 的 modal 邏輯由事件代理處理，這裡補一次） */
    document.querySelectorAll('[data-prompt]').forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.preventDefault();
        if (window.__galleryOpenPrompt) { window.__galleryOpenPrompt(id); return; }
        var modal = document.querySelector('[data-modal]');
        if (!modal) return;
        var title = modal.querySelector('[data-modal-title]');
        var body = modal.querySelector('[data-modal-body]');
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        if (title) title.textContent = 'T' + pad3(numOf(id)) + ' · ' + t.name + ' — prompt.md';
        if (body) body.innerHTML = '<pre>載入中…</pre>';
        var xhr = new XMLHttpRequest();
        xhr.open('GET', prompt, true);
        xhr.onload = function () {
          var text = xhr.responseText;
          if (xhr.status >= 400 || !text) text = '此樣板的 prompt.md 尚未建立或無法以 file:// 讀取。\n\n請直接開啟：' + prompt;
          if (body) body.innerHTML = '<pre>' + esc(text) + '</pre>';
        };
        xhr.onerror = function () {
          if (body) body.innerHTML = '<pre>無法讀取 ' + esc(prompt) + '\n\n（file:// 環境會阻擋部分檔案讀取，屬正常現象）</pre>';
        };
        try { xhr.send(); } catch (err) {
          if (body) body.innerHTML = '<pre>無法讀取 ' + esc(prompt) + '</pre>';
        }
      });
    });
  }

  function init() {
    var modal = document.querySelector('[data-modal]');
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal || e.target.closest('[data-modal-close]')) {
          modal.classList.remove('is-open');
          modal.setAttribute('aria-hidden', 'true');
          document.body.style.overflow = '';
        }
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal) {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      }
    });

    /* mobile nav */
    var burger = document.querySelector('.burger');
    var panel = document.querySelector('.mnav');
    if (burger && panel) {
      burger.addEventListener('click', function () {
        var open = panel.classList.toggle('is-open');
        panel.setAttribute('aria-hidden', String(!open));
        burger.setAttribute('aria-expanded', String(open));
        document.body.style.overflow = open ? 'hidden' : '';
      });
      panel.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          panel.classList.remove('is-open');
          panel.setAttribute('aria-hidden', 'true');
          burger.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
        });
      });
    }

    /* back to top */
    var top = document.querySelector('.to-top');
    if (top) {
      top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
      window.addEventListener('scroll', function () {
        top.classList.toggle('is-on', window.scrollY > 600);
      }, { passive: true });
    }

    document.querySelectorAll('[data-year]').forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });

    var id = param('id');
    pickData(function (rows) {
      rows = rows.filter(function (r) { return r && r.id && !r.isHidden; });
      if (!rows.length || !id) return notFound();
      var t = rows.filter(function (r) { return r.id === id; })[0];
      if (!t) return notFound();
      render(t, rows);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();