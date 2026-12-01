/* ==========================================================================
   T004 · FORGE STRENGTH — main.js
   Vanilla JS · no build · works from file://
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- 0. Mobile breakpoint ---------- */
  var MOBILE = 1080;

  /* ---------- 1. Drawer (rail collapses below 1080) ---------- */
  var burger = document.querySelector('.burger');
  var drawer = document.querySelector('.drawer');

  function openDrawer() {
    if (!drawer || !burger) return;
    drawer.classList.add('is-open');
    drawer.removeAttribute('aria-hidden');
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    drawer.querySelectorAll('nav a').forEach(function (a, i) {
      a.style.transitionDelay = (0.08 + i * 0.035) + 's';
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
  if (burger && drawer) {
    burger.addEventListener('click', function (e) {
      e.stopPropagation();
      if (drawer.classList.contains('is-open')) closeDrawer();
      else openDrawer();
    });
    var closeBtn = drawer.querySelector('.drawer__close');
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    drawer.querySelectorAll('nav a').forEach(function (a) {
      a.addEventListener('click', closeDrawer);
    });
    drawer.addEventListener('click', function (e) {
      if (e.target === drawer) closeDrawer();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeDrawer();
    });
    var rt;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(function () {
        if (window.innerWidth > MOBILE) closeDrawer();
      }, 120);
    });
  }

  /* ---------- 2. Reveal on scroll (IntersectionObserver) ---------- */
  var revealItems = document.querySelectorAll('[data-reveal]');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var delay = parseInt(el.getAttribute('data-delay') || '0', 10);
        window.setTimeout(function () { el.classList.add('is-in'); }, delay);
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
    revealItems.forEach(function (el) { io.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- 3. Bars: metric + case rows ---------- */
  var bars = document.querySelectorAll('.metric, .case-row');
  if ('IntersectionObserver' in window) {
    var bio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        bio.unobserve(en.target);
      });
    }, { threshold: 0.25 });
    bars.forEach(function (el) { bio.observe(el); });
  } else {
    bars.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- 4. FAQ accordion (single open) ---------- */
  document.querySelectorAll('.faq__item').forEach(function (item) {
    var q = item.querySelector('.faq__q');
    var a = item.querySelector('.faq__a');
    if (!q || !a) return;
    if (!q.hasAttribute('aria-expanded')) q.setAttribute('aria-expanded', 'false');
    q.addEventListener('click', function () {
      var isOpen = item.classList.contains('is-open');
      document.querySelectorAll('.faq__item.is-open').forEach(function (other) {
        if (other === item) return;
        other.classList.remove('is-open');
        var oq = other.querySelector('.faq__q');
        var oa = other.querySelector('.faq__a');
        if (oq) oq.setAttribute('aria-expanded', 'false');
        if (oa) oa.style.maxHeight = '';
      });
      item.classList.toggle('is-open', !isOpen);
      q.setAttribute('aria-expanded', String(!isOpen));
      a.style.maxHeight = isOpen ? '' : (a.scrollHeight + 48) + 'px';
    });
  });
  window.addEventListener('resize', function () {
    document.querySelectorAll('.faq__item.is-open .faq__a').forEach(function (a) {
      a.style.maxHeight = (a.scrollHeight + 48) + 'px';
    });
  });

  /* ---------- 5. Filters (portfolio / blog) ---------- */
  document.querySelectorAll('[data-filter-group]').forEach(function (group) {
    var chips = group.querySelectorAll('.chip[data-cat]');
    var targetSel = group.getAttribute('data-target') || '#filter-items';
    var wrap = document.querySelector(targetSel);
    if (!wrap) return;
    var cards = wrap.querySelectorAll('[data-cat]');
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var cat = chip.getAttribute('data-cat');
        chips.forEach(function (c) {
          c.classList.toggle('is-on', c === chip);
          c.setAttribute('aria-pressed', c === chip ? 'true' : 'false');
        });
        cards.forEach(function (card) {
          var match = cat === 'all' || card.getAttribute('data-cat') === cat;
          card.style.display = match ? '' : 'none';
          if (match) {
            card.classList.remove('is-in');
            void card.offsetWidth;
            card.classList.add('is-in');
          }
        });
      });
    });
  });

  /* ---------- 6. Fake form submit ---------- */
  document.querySelectorAll('form[data-fake]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = form.querySelector('.form-ok');
      if (ok) {
        ok.classList.add('is-on');
        ok.textContent = form.getAttribute('data-success') ||
          '已收到你的需求，FORGE 會在一個工作日內聯繫你安排體驗課。';
      }
      var btn = form.querySelector('button[type="submit"]');
      if (btn) {
        var original = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = '已送出 ✓';
        window.setTimeout(function () {
          btn.disabled = false;
          btn.innerHTML = original;
        }, 4600);
      }
      if (ok && ok.scrollIntoView) {
        ok.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    });
  });

  /* ---------- 7. Chip single-select groups (for booking) ---------- */
  document.querySelectorAll('[data-chipgroup]').forEach(function (group) {
    var inputsName = group.getAttribute('data-chipgroup');
    group.querySelectorAll('.chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        group.querySelectorAll('.chip').forEach(function (c) {
          c.classList.remove('is-on');
          c.setAttribute('aria-pressed', 'false');
        });
        chip.classList.add('is-on');
        chip.setAttribute('aria-pressed', 'true');
        var hidden = document.querySelector('input[name="' + inputsName + '"]');
        if (hidden) hidden.value = chip.getAttribute('data-value') || chip.textContent.trim();
      });
    });
  });

  /* ---------- 8. Tabs (service-detail / process) ---------- */
  document.querySelectorAll('[data-tabs]').forEach(function (wrap) {
    var btns = wrap.querySelectorAll('[data-tab]');
    var panels = wrap.querySelectorAll('[data-panel]');
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-tab');
        btns.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('is-on', on);
          b.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        panels.forEach(function (p) {
          p.hidden = p.getAttribute('data-panel') !== key;
        });
      });
    });
  });

  /* ---------- 9. Anchor offset (for the fixed top bar) ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (!id || id === '#' || id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var offset = window.innerWidth <= MOBILE ? 72 : 0;
      var y = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y < 0 ? 0 : y, behavior: 'smooth' });
    });
  });

  /* ---------- 10. Year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- 11. Date minimums ---------- */
  document.querySelectorAll('input[type="date"][data-today]').forEach(function (input) {
    if (input.min) return;
    var d = new Date();
    input.min = d.getFullYear() + '-' +
      String(d.getMonth() + 1).padStart(2, '0') + '-' +
      String(d.getDate()).padStart(2, '0');
  });
})();
