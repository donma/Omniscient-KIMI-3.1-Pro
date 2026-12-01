/* ==========================================================================
   T011 Music Festival — main.js
   Vanilla JS · no build · works from file://
   Includes: countdown timer, timetable tabs, day switch, filters, FAQ, fake form
   ========================================================================== */
(function () {
  'use strict';

  var doc = document;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Header state + sticky ticket bar ---------- */
  var header = doc.querySelector('.site-header');
  var ticketbar = doc.querySelector('.ticketbar');
  var toTop = doc.querySelector('.to-top');
  var lastY = 0;

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) {
      header.classList.toggle('is-scrolled', y > 30);
      // hide header on scroll down past hero, show on scroll up
      if (y > 460) {
        header.classList.toggle('is-hidden', y > lastY + 4);
      } else {
        header.classList.remove('is-hidden');
      }
    }
    if (ticketbar) ticketbar.classList.toggle('is-on', y > 700);
    if (toTop) toTop.classList.toggle('is-on', y > 1200);
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 2. Countdown ---------- */
  function initCountdown() {
    var root = doc.querySelector('[data-countdown]');
    if (!root) return;
    var targetStr = root.getAttribute('data-countdown');
    var target = new Date(targetStr).getTime();
    if (isNaN(target)) return;

    var el = {
      d: root.querySelector('[data-cd="d"]'),
      h: root.querySelector('[data-cd="h"]'),
      m: root.querySelector('[data-cd="m"]'),
      s: root.querySelector('[data-cd="s"]')
    };

    function pad(n) { return (n < 10 ? '0' : '') + n; }

    function tick() {
      var diff = target - Date.now();
      if (diff < 0) diff = 0;
      var total = Math.floor(diff / 1000);
      var d = Math.floor(total / 86400);
      var h = Math.floor((total % 86400) / 3600);
      var m = Math.floor((total % 3600) / 60);
      var s = total % 60;
      if (el.d) el.d.textContent = pad(d);
      if (el.h) el.h.textContent = pad(h);
      if (el.m) el.m.textContent = pad(m);
      if (el.s) el.s.textContent = pad(s);
      if (diff <= 0 && root.getAttribute('data-done') !== '1') {
        root.setAttribute('data-done', '1');
        var note = root.querySelector('.cd__note');
        if (note) note.innerHTML = '<b>THE GATE IS OPEN</b> · 音樂祭進行中';
      }
    }
    tick();
    window.setInterval(tick, 1000);
  }
  initCountdown();

  /* ---------- 3. Mobile drawer ---------- */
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
      a.style.transitionDelay = (0.04 + i * 0.035) + 's';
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
        closeDrawer(); burger.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) closeDrawer();
    });
  }

  /* ---------- 4. Reveal on scroll ---------- */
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
    }, { threshold: 0.08, rootMargin: '0px 0px -5% 0px' });
    revealItems.forEach(function (el) { io.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- 5. Generic tab group (timetable day tabs) ---------- */
  doc.querySelectorAll('[data-tabs]').forEach(function (group) {
    var btns = group.querySelectorAll('[data-tab]');
    var panels = group.querySelectorAll('[data-panel]');
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-tab');
        btns.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('is-on', on);
          b.setAttribute('aria-selected', on ? 'true' : 'false');
          b.setAttribute('tabindex', on ? '0' : '-1');
        });
        panels.forEach(function (p) {
          var on = p.getAttribute('data-panel') === id;
          p.hidden = !on;
        });
      });
      // arrow-key navigation
      btn.addEventListener('keydown', function (e) {
        var arr = Array.prototype.slice.call(btns);
        var i = arr.indexOf(btn);
        if (e.key === 'ArrowRight') { e.preventDefault(); arr[(i + 1) % arr.length].focus(); arr[(i + 1) % arr.length].click(); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); var p = (i - 1 + arr.length) % arr.length; arr[p].focus(); arr[p].click(); }
      });
    });
  });

  /* ---------- 6. Lineup day switch (home) ---------- */
  doc.querySelectorAll('[data-lineup-tabs]').forEach(function (group) {
    var btns = group.querySelectorAll('[data-lineup-tab]');
    var panels = group.querySelectorAll('[data-lineup-panel]');
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-lineup-tab');
        btns.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('is-on', on);
          b.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        panels.forEach(function (p) {
          p.hidden = p.getAttribute('data-lineup-panel') !== id;
        });
      });
    });
  });

  /* ---------- 7. Category filters ---------- */
  doc.querySelectorAll('[data-filters]').forEach(function (wrap) {
    var targets = doc.querySelectorAll('[data-cat]');
    wrap.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        wrap.querySelectorAll('button').forEach(function (b) {
          b.classList.remove('is-on');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-on');
        btn.setAttribute('aria-pressed', 'true');
        var cat = btn.getAttribute('data-filter');
        targets.forEach(function (t) {
          t.style.display = (cat === 'all' || t.getAttribute('data-cat') === cat) ? '' : 'none';
        });
      });
    });
  });

  /* ---------- 8. FAQ accordion ---------- */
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

  /* ---------- 9. Fake forms ---------- */
  doc.querySelectorAll('form[data-fake]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var ok = form.querySelector('.form-ok');
      if (ok) {
        ok.textContent = form.getAttribute('data-success') ||
          '已收到你的資料！我們會在 48 小時內以 Email 寄出票券資訊。';
        ok.classList.add('is-on');
        ok.setAttribute('role', 'status');
      }
      var btn = form.querySelector('button[type="submit"]');
      if (btn) {
        var original = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = '已送出 ✓';
        window.setTimeout(function () {
          btn.disabled = false;
          btn.innerHTML = original;
          form.reset();
          if (ok) ok.classList.remove('is-on');
        }, 4500);
      }
    });
  });

  /* ---------- 10. Smooth in-page anchors ---------- */
  doc.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var href = a.getAttribute('href');
      if (!href || href.length < 2) return;
      var target = doc.querySelector(href);
      if (!target) return;
      e.preventDefault();
      var y = target.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  });

  /* ---------- 11. Back to top ---------- */
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- 12. Year stamps ---------- */
  doc.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();