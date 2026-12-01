/* ==========================================================================
   T022 頁間書店 Between Pages Books — main.js
   Vanilla JS · no build · works from file://
   Includes: drawer, FAQ, fake form, reveal, live search filter, filters
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- 1. Header scroll ---------- */
  var topbar = document.querySelector('.topbar');
  var toTop = document.querySelector('.to-top');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (topbar) topbar.classList.toggle('is-scrolled', y > 20);
    if (toTop) toTop.classList.toggle('is-on', y > 560);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 2. Drawer ---------- */
  var burger = document.querySelector('.burger');
  var drawer = document.querySelector('.drawer');

  function openDrawer() {
    if (!drawer || !burger) return;
    drawer.classList.add('is-open');
    drawer.removeAttribute('aria-hidden');
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    drawer.querySelectorAll('nav a').forEach(function (a, i) {
      a.style.transitionDelay = (0.06 + i * 0.04) + 's';
    });
  }
  function closeDrawer() {
    if (!drawer || !burger) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    drawer.querySelectorAll('nav a').forEach(function (a) { a.style.transitionDelay = '0s'; });
  }
  if (burger) burger.addEventListener('click', function () {
    drawer.classList.contains('is-open') ? closeDrawer() : openDrawer();
  });
  if (drawer) {
    drawer.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeDrawer); });
    var cb = drawer.querySelector('.drawer__close');
    if (cb) cb.addEventListener('click', closeDrawer);
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
      closeDrawer();
      if (burger) burger.focus({ preventScroll: true });
    }
  });
  window.addEventListener('resize', function () { if (window.innerWidth > 900) closeDrawer(); });

  /* ---------- 3. Reveal ---------- */
  var items = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var d = parseInt(el.getAttribute('data-delay') || '0', 10);
        window.setTimeout(function () { el.classList.add('is-in'); }, d);
        io.unobserve(el);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- 4. Live search (front-end only, never submits) ---------- */
  var searchInput = document.querySelector('[data-search]');
  if (searchInput) {
    var searchTargets = document.querySelectorAll('[data-searchable]');
    var emptyMsg = document.querySelector('[data-search-empty]');
    var countEl = document.querySelector('[data-search-count]');

    function runSearch(raw) {
      var q = (raw || '').trim().toLowerCase();
      var hits = 0;
      searchTargets.forEach(function (el) {
        if (!q) {
          el.hidden = false;
          hits++;
          return;
        }
        var hay = (el.getAttribute('data-keywords') || '') + ' ' + el.textContent;
        var match = hay.toLowerCase().indexOf(q) > -1;
        el.hidden = !match;
        if (match) hits++;
      });
      if (emptyMsg) emptyMsg.hidden = hits !== 0;
      if (countEl) countEl.textContent = String(hits).padStart(2, '0');
    }

    searchInput.addEventListener('input', function () { runSearch(searchInput.value); });
    var searchForm = searchInput.closest('form');
    if (searchForm) searchForm.addEventListener('submit', function (e) { e.preventDefault(); });
    runSearch('');
  }

  /* ---------- 5. Category filter ---------- */
  document.querySelectorAll('[data-filter-group]').forEach(function (group) {
    var btns = group.querySelectorAll('[data-filter]');
    var targets = document.querySelectorAll('[data-cat]');
    var count = document.querySelector('[data-filter-count]');
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        btns.forEach(function (o) { o.classList.remove('is-on'); o.setAttribute('aria-pressed', 'false'); });
        b.classList.add('is-on');
        b.setAttribute('aria-pressed', 'true');
        var key = b.getAttribute('data-filter');
        var n = 0;
        targets.forEach(function (t) {
          var m = key === 'all' || t.getAttribute('data-cat').indexOf(key) > -1;
          t.hidden = !m;
          if (m) n++;
        });
        if (count) count.textContent = String(n).padStart(2, '0');
      });
    });
  });

  /* ---------- 6. FAQ ---------- */
  document.querySelectorAll('.faq__item').forEach(function (item) {
    var q = item.querySelector('.faq__q');
    var a = item.querySelector('.faq__a');
    if (!q || !a) return;
    if (item.classList.contains('is-open')) a.style.maxHeight = a.scrollHeight + 'px';
    q.addEventListener('click', function () {
      var open = item.classList.contains('is-open');
      document.querySelectorAll('.faq__item.is-open').forEach(function (o) {
        if (o === item) return;
        o.classList.remove('is-open');
        var oq = o.querySelector('.faq__q'); var oa = o.querySelector('.faq__a');
        if (oq) oq.setAttribute('aria-expanded', 'false');
        if (oa) oa.style.maxHeight = '';
      });
      item.classList.toggle('is-open', !open);
      q.setAttribute('aria-expanded', String(!open));
      a.style.maxHeight = open ? '' : a.scrollHeight + 'px';
    });
  });
  window.addEventListener('resize', function () {
    document.querySelectorAll('.faq__item.is-open .faq__a').forEach(function (a) {
      a.style.maxHeight = a.scrollHeight + 'px';
    });
  });

  /* ---------- 7. Fake form ---------- */
  document.querySelectorAll('form[data-fake]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = form.querySelector('.form-ok');
      if (ok) {
        ok.classList.add('is-on');
        ok.textContent = form.getAttribute('data-success') ||
          '已收到您的訊息，書店會在一個工作天內回覆。';
      }
      var btn = form.querySelector('button[type="submit"]');
      if (btn) {
        var html = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = '已送出 ✓';
        window.setTimeout(function () { btn.disabled = false; btn.innerHTML = html; }, 3600);
      }
    });
  });

  /* ---------- 8. Back to top ---------- */
  if (toTop) toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- 9. Anchor offset ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (!id || id.length < 2) return;
      var t = document.querySelector(id);
      if (!t) return;
      e.preventDefault();
      window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 118, behavior: 'smooth' });
    });
  });

  /* ---------- 10. Year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
