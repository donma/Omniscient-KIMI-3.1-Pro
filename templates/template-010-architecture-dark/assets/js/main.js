/* ==========================================================================
   T010 · 構築 CONSTRUCT — main.js
   Vanilla JS · no build · works from file://
   - 左側索引軌 / 手機抽屜
   - 案例索引篩選（類型 / 年份）
   - 捲動進場
   - FAQ accordion
   - 假送出表單
   ========================================================================== */
(function () {
  'use strict';

  var reduce = false;
  try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  /* ---------- 1. Drawer ---------- */
  var drawer = document.querySelector('.drawer');
  var burger = document.querySelector('.burger');
  var closeBtn = document.querySelector('.drawer__close');
  function openD() {
    if (!drawer) return;
    drawer.classList.add('is-open');
    drawer.removeAttribute('aria-hidden');
    document.body.classList.add('is-locked');
    if (burger) burger.setAttribute('aria-expanded', 'true');
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }
  function closeD() {
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    if (burger) { burger.setAttribute('aria-expanded', 'false'); burger.focus({ preventScroll: true }); }
  }
  if (burger && drawer) {
    burger.addEventListener('click', function () {
      if (drawer.classList.contains('is-open')) closeD(); else openD();
    });
    if (closeBtn) closeBtn.addEventListener('click', closeD);
    drawer.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeD); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeD();
    });
    var rt;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(function () { if (window.innerWidth > 1080) closeD(); }, 150);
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
    window.setTimeout(function () {
      revealItems.forEach(function (el) { if (!el.classList.contains('is-in')) el.classList.add('is-in'); });
    }, 1600);
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- 3. Case index filter ---------- */
  document.querySelectorAll('[data-filter-group]').forEach(function (group) {
    var targets = document.querySelectorAll(group.getAttribute('data-filter-target') || '[data-type]');
    var countEl = document.querySelector(group.getAttribute('data-count') || '#case-count');
    function apply(kind, val) {
      var n = 0;
      targets.forEach(function (el) {
        var v = el.getAttribute('data-' + kind) || '';
        var ok = val === 'all' || v.indexOf(val) > -1;
        el.style.display = ok ? '' : 'none';
        if (ok) n++;
      });
      group.querySelectorAll('button').forEach(function (b) {
        var on = b.getAttribute('data-val') === val;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', String(on));
      });
      if (countEl) countEl.textContent = n;
    }
    group.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        apply(btn.getAttribute('data-kind') || 'type', btn.getAttribute('data-val') || 'all');
      });
    });
    /* 初始 */
    var init = group.querySelector('button.is-on') || group.querySelector('button');
    if (init) apply(init.getAttribute('data-kind') || 'type', init.getAttribute('data-val') || 'all');
  });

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

  /* ---------- 5. Fake form ---------- */
  document.querySelectorAll('form[data-fake]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = form.querySelector('.form-ok');
      if (ok) {
        ok.classList.add('is-on');
        ok.textContent = form.getAttribute('data-success') ||
          '已收到你的資料。構築會在兩個工作日內回覆，附上初步的評估與時程。';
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

  /* ---------- 6. Year + anchors ---------- */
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
      var y = target.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top: y < 0 ? 0 : y, behavior: reduce ? 'auto' : 'smooth' });
    });
  });
})();
