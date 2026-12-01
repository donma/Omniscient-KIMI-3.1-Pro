/* ==========================================================================
   T012 Art Gallery — main.js
   Vanilla, no build, works from file://
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- 1. Topbar scroll state + back to top ---------- */
  var bar = document.querySelector('.topbar');
  var toTop = document.querySelector('.to-top');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (bar) bar.classList.toggle('is-scrolled', y > 24);
    if (toTop) toTop.classList.toggle('is-on', y > 900);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- 2. Mobile drawer ---------- */
  var burger = document.querySelector('.burger');
  var drawer = document.querySelector('.drawer');

  function openDrawer() {
    if (!drawer || !burger) return;
    drawer.classList.add('is-open');
    drawer.removeAttribute('aria-hidden');
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    drawer.querySelectorAll('nav a').forEach(function (a, i) {
      a.style.transitionDelay = (0.05 + i * 0.04) + 's';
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
        if (en.isIntersecting) {
          var el = en.target;
          var d = parseInt(el.getAttribute('data-delay') || '0', 10);
          window.setTimeout(function () { el.classList.add('is-in'); }, d);
          io.unobserve(el);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -5% 0px' });
    revealItems.forEach(function (el) { io.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- 4. Rail active state on scroll ---------- */
  var railLinks = Array.prototype.slice.call(document.querySelectorAll('.rail__link[data-section]'));
  if (railLinks.length) {
    var sections = railLinks.map(function (l) {
      return document.getElementById(l.getAttribute('data-section'));
    });
    var setActive = function () {
      var y = (window.scrollY || window.pageYOffset) + window.innerHeight * 0.32;
      var idx = 0;
      sections.forEach(function (s, i) {
        if (s && s.offsetTop <= y) idx = i;
      });
      railLinks.forEach(function (l, i) {
        l.classList.toggle('is-active', i === idx);
      });
    };
    window.addEventListener('scroll', setActive, { passive: true });
    window.addEventListener('resize', setActive);
    setActive();
  }

  /* ---------- 5. Exhibition category filter ---------- */
  var filters = document.querySelectorAll('[data-filter]');
  var filterables = document.querySelectorAll('[data-cat]');
  var countEl = document.querySelector('[data-filter-count]');
  if (filters.length) {
    filters.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-filter');
        filters.forEach(function (b) {
          b.classList.toggle('is-on', b === btn);
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        var shown = 0;
        filterables.forEach(function (el) {
          var match = cat === 'all' || el.getAttribute('data-cat').indexOf(cat) > -1;
          el.classList.toggle('is-hidden', !match);
          if (match) shown++;
        });
        if (countEl) {
          countEl.textContent = String(shown).padStart(2, '0') + ' / ' +
            String(filterables.length).padStart(2, '0') + ' WORKS';
        }
      });
    });
    if (countEl) {
      countEl.textContent = String(filterables.length).padStart(2, '0') + ' / ' +
        String(filterables.length).padStart(2, '0') + ' WORKS';
    }
  }

  /* ---------- 6. FAQ accordion ---------- */
  document.querySelectorAll('.faq__item').forEach(function (item) {
    var q = item.querySelector('.faq__q');
    var a = item.querySelector('.faq__a');
    if (!q || !a) return;
    q.addEventListener('click', function () {
      var open = item.classList.contains('is-open');
      document.querySelectorAll('.faq__item.is-open').forEach(function (other) {
        if (other === item) return;
        other.classList.remove('is-open');
        var oq = other.querySelector('.faq__q');
        var oa = other.querySelector('.faq__a');
        if (oq) oq.setAttribute('aria-expanded', 'false');
        if (oa) oa.style.maxHeight = '';
      });
      item.classList.toggle('is-open', !open);
      q.setAttribute('aria-expanded', String(!open));
      a.style.maxHeight = open ? '' : a.scrollHeight + 40 + 'px';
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
          '已收到您的預約，館方將於開館時間內回覆確認。';
      }
      var btn = form.querySelector('button[type="submit"]');
      if (btn) {
        var original = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = '<span>已送出</span>';
        window.setTimeout(function () {
          btn.disabled = false;
          btn.innerHTML = original;
          form.reset();
        }, 3600);
      }
    });
  });

  /* ---------- 8. Today's opening hours highlight ---------- */
  var hours = document.querySelectorAll('.hours div[data-day]');
  if (hours.length) {
    var today = new Date().getDay(); // 0 = Sunday
    hours.forEach(function (el) {
      var d = parseInt(el.getAttribute('data-day'), 10);
      el.classList.toggle('is-today', d === today);
    });
  }

  /* ---------- 9. Smooth anchor with sticky offset ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var y = target.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });

  /* ---------- 10. Year stamp ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
