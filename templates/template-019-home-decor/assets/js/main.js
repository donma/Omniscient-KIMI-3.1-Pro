/* ==========================================================================
   T019 Home Decor — main.js
   Vanilla JS, no build step, works from file://
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- 1. Search panel ---------- */
  var searchBtn = document.querySelector('[data-search-open]');
  var searchPanel = document.querySelector('.search-panel');
  var searchInput = searchPanel ? searchPanel.querySelector('input') : null;
  var searchClose = searchPanel ? searchPanel.querySelector('.search-panel__close') : null;

  function openSearch() {
    if (!searchPanel) return;
    searchPanel.classList.add('is-open');
    if (searchBtn) searchBtn.setAttribute('aria-expanded', 'true');
    window.setTimeout(function () { if (searchInput) searchInput.focus(); }, 320);
  }
  function closeSearch() {
    if (!searchPanel) return;
    searchPanel.classList.remove('is-open');
    if (searchBtn) searchBtn.setAttribute('aria-expanded', 'false');
  }
  if (searchBtn) {
    searchBtn.addEventListener('click', function () {
      if (searchPanel.classList.contains('is-open')) closeSearch();
      else openSearch();
    });
  }
  if (searchClose) searchClose.addEventListener('click', closeSearch);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeSearch();
  });
  document.addEventListener('click', function (e) {
    if (!searchPanel || !searchPanel.classList.contains('is-open')) return;
    if (searchPanel.contains(e.target) || (searchBtn && searchBtn.contains(e.target))) return;
    closeSearch();
  });

  /* ---------- 2. Mobile drawer ---------- */
  var burger = document.querySelector('.burger');
  var drawer = document.querySelector('.drawer');

  function openDrawer() {
    if (!drawer || !burger) return;
    drawer.classList.add('is-open');
    drawer.removeAttribute('aria-hidden');
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    closeSearch();
    drawer.querySelectorAll('nav a').forEach(function (a, i) {
      a.style.transitionDelay = (0.04 + i * 0.035) + 's';
    });
  }
  function closeDrawer() {
    if (!drawer || !burger) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    drawer.querySelectorAll('nav a').forEach(function (a) {
      a.style.transitionDelay = '0s';
    });
  }
  if (burger) {
    burger.addEventListener('click', function () {
      if (drawer.classList.contains('is-open')) closeDrawer();
      else openDrawer();
    });
  }
  if (drawer) {
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeDrawer);
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeDrawer();
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 900) closeDrawer();
  });

  /* ---------- 3. Reveal on scroll ---------- */
  var revealItems = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var delay = parseInt(el.getAttribute('data-delay') || '0', 10);
        window.setTimeout(function () { el.classList.add('is-in'); }, delay);
        io.unobserve(el);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    revealItems.forEach(function (el) { io.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- 4. Article / project category filter ---------- */
  document.querySelectorAll('[data-filter-group]').forEach(function (bar) {
    var buttons = bar.querySelectorAll('button[data-cat]');
    var targetSel = bar.getAttribute('data-target');
    var wrap = targetSel ? document.querySelector(targetSel) : null;
    var counter = bar.querySelector('.filter-bar__count');
    if (!wrap) return;
    var items = wrap.querySelectorAll('[data-cat]');

    function apply(cat) {
      var shown = 0;
      items.forEach(function (item) {
        var match = cat === 'all' || item.getAttribute('data-cat') === cat;
        item.style.display = match ? '' : 'none';
        if (match) {
          shown++;
          item.classList.remove('is-in');
          void item.offsetWidth;
          item.classList.add('is-in');
        }
      });
      wrap.classList.toggle('is-filtered', cat !== 'all');
      if (counter) {
        counter.textContent = String(shown).padStart(2, '0') + ' / ' +
          String(items.length).padStart(2, '0') + ' items';
      }
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) {
          b.classList.toggle('is-on', b === btn);
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        apply(btn.getAttribute('data-cat'));
      });
    });
  });

  /* ---------- 5. Shop: simple wishlist toggle ---------- */
  document.querySelectorAll('[data-save]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var on = btn.getAttribute('data-saved') === 'true';
      btn.setAttribute('data-saved', on ? 'false' : 'true');
      btn.textContent = on ? '收藏' : '已收藏';
      btn.style.color = on ? '' : 'var(--green)';
    });
  });

  /* ---------- 6. FAQ accordion ---------- */
  document.querySelectorAll('.faq__item').forEach(function (item) {
    var q = item.querySelector('.faq__q');
    var a = item.querySelector('.faq__a');
    if (!q || !a) return;
    q.addEventListener('click', function () {
      var isOpen = item.classList.contains('is-open');
      document.querySelectorAll('.faq__item.is-open').forEach(function (other) {
        if (other === item) return;
        other.classList.remove('is-open');
        other.querySelector('.faq__q').setAttribute('aria-expanded', 'false');
        other.querySelector('.faq__a').style.maxHeight = '';
      });
      item.classList.toggle('is-open', !isOpen);
      q.setAttribute('aria-expanded', String(!isOpen));
      a.style.maxHeight = isOpen ? '' : a.scrollHeight + 36 + 'px';
    });
  });

  /* ---------- 7. Fake form submit ---------- */
  document.querySelectorAll('form[data-fake]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = form.querySelector('.form-ok');
      if (ok) {
        ok.classList.add('is-on');
        ok.textContent = form.getAttribute('data-success') ||
          '已收到您的訊息，我們會在營業時間內回覆。';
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

  /* ---------- 8. Anchor offset ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (!id || id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var y = target.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });

  /* ---------- 9. Year stamp ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- 10. Date input min ---------- */
  document.querySelectorAll('input[data-today]').forEach(function (input) {
    if (input.value) return;
    var d = new Date();
    input.min = d.getFullYear() + '-' +
      String(d.getMonth() + 1).padStart(2, '0') + '-' +
      String(d.getDate()).padStart(2, '0');
  });
})();
