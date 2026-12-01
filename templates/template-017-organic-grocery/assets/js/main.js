/* ==========================================================================
   T017 · 青禾市集 Organic Grocery — main.js
   Vanilla JS · no build · works from file://
   - 手機抽屜選單
   - 捲動進場
   - FAQ accordion
   - 假送出表單
   - 商品篩選（分類 chips）
   - 季節箱訂閱（週期切換 → 更新價格）
   ========================================================================== */
(function () {
  'use strict';

  var reduce = false;
  try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  /* ---------- 1. Drawer ---------- */
  var drawer = document.querySelector('.drawer');
  var burger = document.querySelector('.burger');
  var drawerClose = document.querySelector('.drawer__close');

  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add('is-open');
    drawer.removeAttribute('aria-hidden');
    document.body.classList.add('is-locked');
    if (burger) {
      burger.setAttribute('aria-expanded', 'true');
      var i = burger.querySelector('i');
      if (i) { i.style.setProperty('--x', '1'); }
    }
    if (drawerClose) drawerClose.focus({ preventScroll: true });
  }
  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    if (burger) {
      burger.setAttribute('aria-expanded', 'false');
      burger.focus({ preventScroll: true });
    }
  }
  if (burger && drawer) {
    burger.addEventListener('click', function () {
      if (drawer.classList.contains('is-open')) closeDrawer();
      else openDrawer();
    });
    if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeDrawer);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeDrawer();
    });
    var rt;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(function () {
        if (window.innerWidth > 1080) closeDrawer();
      }, 150);
    });
  }

  /* ---------- 2. Reveal ---------- */
  var revealItems = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var delay = parseInt(el.getAttribute('data-delay') || '0', 10);
        window.setTimeout(function () { el.classList.add('is-in'); }, delay);
        io.unobserve(el);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -4% 0px' });
    revealItems.forEach(function (el) { io.observe(el); });
    /* 保險：若 1.6 秒後仍未觸發（例如截圖工具瞬間拉長頁面），全部顯示 */
    window.setTimeout(function () {
      revealItems.forEach(function (el) {
        if (!el.classList.contains('is-in')) el.classList.add('is-in');
      });
    }, 1600);
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- 3. FAQ ---------- */
  document.querySelectorAll('.faq__item').forEach(function (item) {
    var q = item.querySelector('.faq__q');
    var a = item.querySelector('.faq__a');
    if (!q || !a) return;
    if (!q.hasAttribute('aria-expanded')) q.setAttribute('aria-expanded', 'false');
    if (item.classList.contains('is-open')) a.style.maxHeight = (a.scrollHeight + 40) + 'px';
    q.addEventListener('click', function () {
      var isOpen = item.classList.contains('is-open');
      document.querySelectorAll('.faq__item.is-open').forEach(function (o) {
        if (o === item) return;
        o.classList.remove('is-open');
        var oq = o.querySelector('.faq__q');
        var oa = o.querySelector('.faq__a');
        if (oq) oq.setAttribute('aria-expanded', 'false');
        if (oa) oa.style.maxHeight = '';
      });
      item.classList.toggle('is-open', !isOpen);
      q.setAttribute('aria-expanded', String(!isOpen));
      a.style.maxHeight = isOpen ? '' : (a.scrollHeight + 40) + 'px';
    });
  });
  var fqT;
  window.addEventListener('resize', function () {
    clearTimeout(fqT);
    fqT = setTimeout(function () {
      document.querySelectorAll('.faq__item.is-open .faq__a').forEach(function (a) {
        a.style.maxHeight = (a.scrollHeight + 40) + 'px';
      });
    }, 170);
  });

  /* ---------- 4. Product filter ---------- */
  document.querySelectorAll('[data-filter-group]').forEach(function (group) {
    var targetSel = group.getAttribute('data-filter-group');
    var targets = document.querySelectorAll(targetSel || '[data-cat]');
    var countEl = document.querySelector(group.getAttribute('data-count') || '#filter-count');
    function apply(cat) {
      var n = 0;
      targets.forEach(function (el) {
        var ok = cat === 'all' || el.getAttribute('data-cat') === cat;
        el.style.display = ok ? '' : 'none';
        if (ok) n++;
      });
      group.querySelectorAll('.chip').forEach(function (c) {
        var on = c.getAttribute('data-cat') === cat;
        c.classList.toggle('is-on', on);
        c.setAttribute('aria-pressed', String(on));
      });
      if (countEl) countEl.textContent = n;
    }
    group.querySelectorAll('.chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        apply(chip.getAttribute('data-cat') || 'all');
      });
    });
    apply('all');
  });

  /* ---------- 5. Season box plan switch ---------- */
  var planInputs = document.querySelectorAll('input[name="plan"]');
  if (planInputs.length) {
    var PLAN = {
      small: { name: '小箱', price: '880', per: '／週', msg: '7 — 9 樣，葉菜 3 把' },
      standard: { name: '標準箱', price: '1,280', per: '／週', msg: '10 — 12 樣，含蛋或豆製品' },
      large: { name: '大箱', price: '1,880', per: '／週', msg: '14 — 16 樣，可要求分裝' }
    };
    var planName = document.querySelector('[data-plan-name]');
    var planPrice = document.querySelector('[data-plan-price]');
    var planPer = document.querySelector('[data-plan-per]');
    var planMsg = document.querySelector('[data-plan-msg]');
    function sync() {
      var on = document.querySelector('input[name="plan"]:checked');
      if (!on) return;
      var d = PLAN[on.value];
      if (!d) return;
      if (planName) planName.textContent = d.name;
      if (planPrice) planPrice.textContent = d.price;
      if (planPer) planPer.textContent = d.per;
      if (planMsg) planMsg.textContent = d.msg;
    }
    planInputs.forEach(function (i) { i.addEventListener('change', sync); });
    sync();
  }

  /* ---------- 6. Fake form ---------- */
  document.querySelectorAll('form[data-fake]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = form.querySelector('.form-ok');
      if (ok) {
        ok.classList.add('is-on');
        ok.textContent = form.getAttribute('data-success') ||
          '已收到你的資料。青禾會在一個工作日內以 Email 或電話與你確認。';
        if (ok.scrollIntoView) ok.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
      var btn = form.querySelector('button[type="submit"]');
      if (btn) {
        var original = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = '已送出';
        window.setTimeout(function () {
          btn.disabled = false;
          btn.innerHTML = original;
        }, 4200);
      }
    });
  });

  /* ---------- 7. Cart counter (demo) ---------- */
  var cartCount = document.querySelectorAll('[data-cart-count]');
  var addBtns = document.querySelectorAll('[data-add]');
  addBtns.forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.preventDefault();
      var n = parseInt((cartCount[0] && cartCount[0].textContent) || '0', 10) + 1;
      cartCount.forEach(function (c) { c.textContent = n; });
      var old = b.textContent;
      b.textContent = '已加入';
      b.disabled = true;
      window.setTimeout(function () { b.textContent = old; b.disabled = false; }, 1600);
    });
  });

  /* ---------- 8. Year + smooth anchors ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (!id || id === '#' || id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var y = target.getBoundingClientRect().top + window.scrollY - 78;
      window.scrollTo({ top: y < 0 ? 0 : y, behavior: reduce ? 'auto' : 'smooth' });
    });
  });
})();
