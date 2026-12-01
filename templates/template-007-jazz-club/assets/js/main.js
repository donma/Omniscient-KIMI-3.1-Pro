/* ==========================================================================
   T007 Jazz Club — main.js
   Vanilla JS · no build · works from file://
   ========================================================================== */
(function () {
  'use strict';

  var doc = document;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Scroll state: brandbar + sticky bar + to-top ---------- */
  var brandbar = doc.querySelector('.brandbar');
  var ticketbar = doc.querySelector('.ticketbar');
  var toTop = doc.querySelector('.to-top');

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (brandbar && brandbar.style.position !== 'static') {
      brandbar.classList.toggle('is-scrolled', y > 30);
    }
    if (ticketbar) {
      // only appears after the hero has been scrolled past
      ticketbar.classList.toggle('is-on', y > 620);
    }
    if (toTop) toTop.classList.toggle('is-on', y > 1100);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 2. Mobile drawer ---------- */
  var burger = doc.querySelector('.burger');
  var drawer = doc.querySelector('.drawer');

  function openDrawer() {
    if (!burger || !drawer) return;
    drawer.classList.add('is-open');
    drawer.removeAttribute('aria-hidden');
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', '關閉選單');
    doc.body.style.overflow = 'hidden';
    drawer.querySelectorAll('nav a').forEach(function (a, i) {
      a.style.transitionDelay = (0.05 + i * 0.04) + 's';
    });
  }
  function closeDrawer() {
    if (!burger || !drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', '開啟選單');
    doc.body.style.overflow = '';
    drawer.querySelectorAll('nav a').forEach(function (a) {
      a.style.transitionDelay = '0s';
    });
  }
  if (burger && drawer) {
    burger.addEventListener('click', function () {
      drawer.classList.contains('is-open') ? closeDrawer() : openDrawer();
    });
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeDrawer);
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
        burger.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) closeDrawer();
    });
  }

  /* ---------- 3. Reveal on scroll ---------- */
  var revealItems = doc.querySelectorAll('[data-reveal]');
  if (!reduceMotion && 'IntersectionObserver' in window) {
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

  /* ---------- 4. Poster wall: slight tilt on hover (pointer devices only) ---------- */
  if (!reduceMotion && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    doc.querySelectorAll('.poster').forEach(function (poster) {
      poster.addEventListener('mousemove', function (e) {
        var r = poster.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        poster.style.transform =
          'translateY(-8px) rotate(' + (x * 3).toFixed(2) + 'deg) ' +
          'perspective(900px) rotateX(' + (-y * 4).toFixed(2) + 'deg)';
      });
      poster.addEventListener('mouseleave', function () {
        poster.style.transform = '';
      });
    });
  }

  /* ---------- 5. Programme filters (portfolio / services) ---------- */
  var filterWrap = doc.querySelector('[data-filters]');
  if (filterWrap) {
    var targets = doc.querySelectorAll('[data-cat]');
    filterWrap.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterWrap.querySelectorAll('button').forEach(function (b) {
          b.classList.remove('is-on');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-on');
        btn.setAttribute('aria-pressed', 'true');
        var cat = btn.getAttribute('data-filter');
        targets.forEach(function (t) {
          var show = cat === 'all' || t.getAttribute('data-cat') === cat;
          t.style.display = show ? '' : 'none';
        });
      });
    });
  }

  /* ---------- 6. Set list / programme tabs ---------- */
  var tabwrap = doc.querySelector('[data-tabs]');
  if (tabwrap) {
    var tabBtns = tabwrap.querySelectorAll('[data-tab]');
    var tabPanels = tabwrap.querySelectorAll('[data-panel]');
    tabBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-tab');
        tabBtns.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('is-on', on);
          b.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        tabPanels.forEach(function (p) {
          var on = p.getAttribute('data-panel') === id;
          p.hidden = !on;
          p.classList.toggle('is-on', on);
        });
      });
    });
  }

  /* ---------- 7. FAQ accordion ---------- */
  doc.querySelectorAll('.faq__item').forEach(function (item) {
    var q = item.querySelector('.faq__q');
    var a = item.querySelector('.faq__a');
    if (!q || !a) return;

    q.setAttribute('aria-expanded', item.classList.contains('is-open') ? 'true' : 'false');
    if (item.classList.contains('is-open')) a.style.maxHeight = a.scrollHeight + 60 + 'px';

    q.addEventListener('click', function () {
      var isOpen = item.classList.contains('is-open');
      doc.querySelectorAll('.faq__item.is-open').forEach(function (other) {
        if (other === item) return;
        other.classList.remove('is-open');
        var oq = other.querySelector('.faq__q');
        var oa = other.querySelector('.faq__a');
        if (oq) oq.setAttribute('aria-expanded', 'false');
        if (oa) oa.style.maxHeight = '';
      });
      item.classList.toggle('is-open', !isOpen);
      q.setAttribute('aria-expanded', String(!isOpen));
      a.style.maxHeight = isOpen ? '' : a.scrollHeight + 60 + 'px';
    });
  });

  /* ---------- 8. Fake forms ---------- */
  doc.querySelectorAll('form[data-fake]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var ok = form.querySelector('.form-ok');
      if (ok) {
        ok.textContent = form.getAttribute('data-success') ||
          '已收到您的需求，我們會在 24 小時內以電話或 Email 與您確認。';
        ok.classList.add('is-on');
        ok.setAttribute('role', 'status');
      }
      var btn = form.querySelector('button[type="submit"]');
      if (btn) {
        var original = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = '<span>已送出 ✓</span>';
        window.setTimeout(function () {
          btn.disabled = false;
          btn.innerHTML = original;
          form.reset();
          if (ok) ok.classList.remove('is-on');
        }, 4200);
      }
      ok && ok.scrollIntoView({ block: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  });

  /* ---------- 9. Back to top ---------- */
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- 10. Smooth in-page anchors ---------- */
  doc.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var href = a.getAttribute('href');
      if (!href || href.length < 2) return;
      var target = doc.querySelector(href);
      if (!target) return;
      e.preventDefault();
      var y = target.getBoundingClientRect().top + window.scrollY - 30;
      window.scrollTo({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  });

  /* ---------- 11. Year stamps ---------- */
  doc.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- 12. "Play" poster → scrolls to the film section ---------- */
  var play = doc.querySelector('.play');
  if (play) {
    play.addEventListener('click', function () {
      var target = doc.querySelector('#film') || doc.querySelector('.story');
      if (!target) return;
      var y = target.getBoundingClientRect().top + window.scrollY - 20;
      window.scrollTo({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- 13. Active rail link on scroll (home + long pages) ---------- */
  var railLinks = doc.querySelectorAll('.rail__link[href^="#"]');
  if (railLinks.length && 'IntersectionObserver' in window) {
    var sections = [];
    railLinks.forEach(function (l) {
      var sec = doc.querySelector(l.getAttribute('href'));
      if (sec) sections.push({ link: l, sec: sec });
    });
    var secObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        sections.forEach(function (s) {
          s.link.classList.toggle('is-active', s.sec === en.target);
        });
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    sections.forEach(function (s) { secObs.observe(s.sec); });
  }
})();
