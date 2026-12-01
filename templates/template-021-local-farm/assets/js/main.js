/* ==========================================================================
   T021 · 稻埕農場 Local Farm — main.js
   Vanilla JS · no build · works from file://
   - sticky header 狀態
   - 章節進度條（整頁捲動百分比 + 章節標籤）
   - 手機抽屜（clip-path 展開）
   - 捲動進場
   - FAQ accordion
   - 假送出表單
   - 訂購表單加總
   ========================================================================== */
(function () {
  'use strict';

  var reduce = false;
  try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  var header = document.querySelector('.site-header');
  var bar = document.querySelector('.progress__bar');
  var label = document.querySelector('.progress__label');

  /* ---------- 1. Header stuck + progress ---------- */
  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    if (header) header.classList.toggle('is-stuck', y > 12);
    if (bar) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var pct = h > 0 ? Math.min(100, Math.max(0, (y / h) * 100)) : 0;
      bar.style.width = pct.toFixed(2) + '%';
      if (label) {
        label.classList.toggle('is-on', y > window.innerHeight * 0.8);
        label.textContent = Math.round(pct) + '%';
      }
    }
  }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () { onScroll(); ticking = false; });
  }, { passive: true });
  onScroll();

  /* ---------- 2. Drawer ---------- */
  var drawer = document.querySelector('.drawer');
  var burger = document.querySelector('.burger');
  var drawerClose = document.querySelector('.drawer__close');
  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add('is-open');
    drawer.removeAttribute('aria-hidden');
    document.body.classList.add('is-locked');
    if (burger) burger.setAttribute('aria-expanded', 'true');
    if (drawerClose) drawerClose.focus({ preventScroll: true });
  }
  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    if (burger) { burger.setAttribute('aria-expanded', 'false'); burger.focus({ preventScroll: true }); }
  }
  if (burger && drawer) {
    burger.addEventListener('click', function () {
      if (drawer.classList.contains('is-open')) closeDrawer(); else openDrawer();
    });
    if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
    drawer.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeDrawer); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeDrawer();
    });
    var rt;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(function () { if (window.innerWidth > 1080) closeDrawer(); }, 150);
    });
  }

  /* ---------- 3. Reveal ---------- */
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
    window.setTimeout(function () {
      revealItems.forEach(function (el) { if (!el.classList.contains('is-in')) el.classList.add('is-in'); });
    }, 1600);
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-in'); });
  }
  var hero = document.querySelector('.hero');
  if (hero) window.setTimeout(function () { hero.classList.add('is-in'); }, 120);

  /* ---------- 4. FAQ ---------- */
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

  /* ---------- 5. Order form: tick + total ---------- */
  var orderForm = document.querySelector('[data-order]');
  if (orderForm) {
    var totalEl = orderForm.querySelector('[data-total]');
    var countEl = orderForm.querySelector('[data-count]');
    function recalc() {
      var total = 0, n = 0;
      orderForm.querySelectorAll('input[type="checkbox"][data-price]').forEach(function (cb) {
        if (cb.checked) { total += parseInt(cb.getAttribute('data-price'), 10) || 0; n++; }
      });
      var qty = parseInt((orderForm.querySelector('[name="qty"]') || {}).value || '1', 10);
      if (!isNaN(qty) && qty > 0) total *= qty;
      if (totalEl) totalEl.textContent = total.toLocaleString('en-US');
      if (countEl) countEl.textContent = n;
    }
    orderForm.addEventListener('change', recalc);
    orderForm.addEventListener('input', recalc);
    recalc();
  }

  /* ---------- 6. Fake form ---------- */
  document.querySelectorAll('form[data-fake]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = form.querySelector('.form-ok');
      if (ok) {
        ok.classList.add('is-on');
        ok.textContent = form.getAttribute('data-success') ||
          '已收到你的資料。稻埕會在兩個工作日內以電話或 Email 與你確認。';
        if (ok.scrollIntoView) ok.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
      var btn = form.querySelector('button[type="submit"]');
      if (btn) {
        var original = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = '已送出';
        window.setTimeout(function () { btn.disabled = false; btn.innerHTML = original; }, 4200);
      }
    });
  });

  /* ---------- 7. Year + anchors ---------- */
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
      var y = target.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top: y < 0 ? 0 : y, behavior: reduce ? 'auto' : 'smooth' });
    });
  });
})();
