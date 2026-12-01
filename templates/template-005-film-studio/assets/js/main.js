/* ==========================================================================
   T005 Film Studio — main.js
   Vanilla, no build, works from file://
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- 1. Header scroll state ---------- */
  var header = document.querySelector('.site-header');
  var toTop = document.querySelector('.to-top');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 30);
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
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    drawer.querySelectorAll('nav a').forEach(function (a, i) {
      a.style.transitionDelay = (0.05 + i * 0.035) + 's';
    });
  }
  function closeDrawer() {
    if (!drawer || !burger) return;
    drawer.classList.remove('is-open');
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
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    revealItems.forEach(function (el) { io.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- 4. Portfolio category filter ---------- */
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
            String(filterables.length).padStart(2, '0') + ' REELS';
        }
      });
    });
    if (countEl) {
      countEl.textContent = String(filterables.length).padStart(2, '0') + ' / ' +
        String(filterables.length).padStart(2, '0') + ' REELS';
    }
  }

  /* ---------- 5. FAQ accordion ---------- */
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

  /* ---------- 6. Fake form submit ---------- */
  document.querySelectorAll('form[data-fake]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = form.querySelector('.form-ok');
      if (ok) {
        ok.classList.add('is-on');
        ok.textContent = form.getAttribute('data-success') ||
          '已收到您的影片需求，製片組將於一個工作天內回覆。';
      }
      var btn = form.querySelector('button[type="submit"]');
      if (btn) {
        var original = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = '<span>已送出 / SENT</span>';
        window.setTimeout(function () {
          btn.disabled = false;
          btn.innerHTML = original;
          form.reset();
        }, 3600);
      }
    });
  });

  /* ---------- 7. Crew credits: duplicate each list so the CSS roll loops ---------- */
  document.querySelectorAll('.credits__track').forEach(function (track) {
    var items = Array.prototype.slice.call(track.children);
    items.forEach(function (el) {
      var clone = el.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    });
  });

  /* ---------- 8. Timecode clock in header ---------- */
  var tcEl = document.querySelector('[data-tc]');
  if (tcEl) {
    var start = Date.now();
    var tick = function () {
      var t = Math.floor((Date.now() - start) / 1000);
      var h = String(Math.floor(t / 3600)).padStart(2, '0');
      var m = String(Math.floor((t % 3600) / 60)).padStart(2, '0');
      var s = String(t % 60).padStart(2, '0');
      var f = String(Math.floor((Date.now() % 1000) / 42)).padStart(2, '0');
      tcEl.textContent = h + ':' + m + ':' + s + ':' + f;
    };
    tick();
    window.setInterval(tick, 120);
  }

  /* ---------- 9. Work card hover video cue (lightweight, CSS handles the rest) ---------- */
  document.querySelectorAll('.vcard').forEach(function (card) {
    card.addEventListener('mouseenter', function () {
      card.classList.add('is-hover');
    });
    card.addEventListener('mouseleave', function () {
      card.classList.remove('is-hover');
    });
  });

  /* ---------- 10. Year stamp ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
