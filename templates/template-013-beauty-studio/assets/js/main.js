/* ==========================================================================
   T013 Beauty Studio — main.js
   Vanilla JS, no build step, works from file://
   ========================================================================== */
(function () {
  'use strict';

  var mqMobile = window.matchMedia('(max-width: 760px)');

  /* ---------- 1. Header scroll state ---------- */
  var header = document.querySelector('.site-header');
  function onScroll() {
    if (!header) return;
    var y = window.scrollY || window.pageYOffset;
    header.classList.toggle('is-scrolled', y > 12);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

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
    drawer.addEventListener('click', function (e) {
      if (e.target === drawer || e.target.classList.contains('drawer')) closeDrawer();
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

  /* ---------- 4. Price table accordion (mobile only) ---------- */
  var priceGroups = document.querySelectorAll('.ptable__group');
  if (priceGroups.length) {
    var setGroup = function (group, open) {
      var body = group.querySelector('.ptable__body');
      var btn = group.querySelector('.ptable__cat');
      group.classList.toggle('is-open', open);
      if (body) body.style.maxHeight = open ? body.scrollHeight + 40 + 'px' : '';
      if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    };

    priceGroups.forEach(function (group, i) {
      var btn = group.querySelector('.ptable__cat');
      if (!btn) return;
      btn.setAttribute('role', 'button');
      btn.setAttribute('tabindex', '0');
      if (mqMobile.matches) {
        btn.setAttribute('aria-expanded', 'false');
        setGroup(group, false);
      } else {
        btn.setAttribute('aria-expanded', 'true');
      }
      var toggle = function () {
        if (!mqMobile.matches) return;
        var willOpen = !group.classList.contains('is-open');
        priceGroups.forEach(function (g) { if (g !== group) setGroup(g, false); });
        setGroup(group, willOpen);
      };
      btn.addEventListener('click', toggle);
      btn.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
      });
      if (mqMobile.matches && i === 0) setGroup(group, true);
    });

    var onMq = function () {
      priceGroups.forEach(function (group) {
        var body = group.querySelector('.ptable__body');
        var btn = group.querySelector('.ptable__cat');
        var isFirst = group === priceGroups[0];
        group.classList.remove('is-open');
        if (body) body.style.maxHeight = '';
        if (btn) btn.setAttribute('aria-expanded', 'true');
        if (mqMobile.matches) {
          if (isFirst) setGroup(group, true);
          else if (btn) btn.setAttribute('aria-expanded', 'false');
        }
      });
    };
    if (mqMobile.addEventListener) mqMobile.addEventListener('change', onMq);
    else if (mqMobile.addListener) mqMobile.addListener(onMq);
  }

  /* ---------- 5. FAQ accordion ---------- */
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
      a.style.maxHeight = isOpen ? '' : a.scrollHeight + 40 + 'px';
    });
  });

  /* ---------- 6. Portfolio / article filter ---------- */
  document.querySelectorAll('[data-filter-group]').forEach(function (group) {
    var chips = group.querySelectorAll('.filters button');
    var wrap = document.querySelector(group.getAttribute('data-target') || '#filter-items');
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

  /* ---------- 7. Fake form submit ---------- */
  document.querySelectorAll('form[data-fake]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = form.querySelector('.form-ok');
      if (ok) {
        ok.classList.add('is-on');
        ok.textContent = form.getAttribute('data-success') ||
          '已收到您的預約需求，我們將於營業時間內以 LINE 或電話與您確認。';
      }
      var btn = form.querySelector('button[type="submit"]');
      if (btn) {
        var original = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = '<span>已送出</span>';
        window.setTimeout(function () {
          btn.disabled = false;
          btn.innerHTML = original;
        }, 4200);
      }
    });
  });

  /* ---------- 8. Smooth anchor with header offset ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (!id || id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var y = target.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });

  /* ---------- 9. Year stamp ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- 10. Small helper: today's date default for booking ---------- */
  document.querySelectorAll('input[data-today]').forEach(function (input) {
    if (input.value) return;
    var d = new Date();
    var iso = d.getFullYear() + '-' +
      String(d.getMonth() + 1).padStart(2, '0') + '-' +
      String(d.getDate()).padStart(2, '0');
    input.min = iso;
  });
})();
