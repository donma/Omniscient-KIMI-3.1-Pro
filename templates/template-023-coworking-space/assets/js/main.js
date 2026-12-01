/* ==========================================================================
   T023 Coworking Space「格間 GRID & CO.」— main.js
   Vanilla JS · no build · works from file://
   ========================================================================== */
(function () {
  'use strict';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Header + back to top ---------- */
  var header = document.querySelector('.site-header');
  var toTop = document.querySelector('.to-top');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 10);
    if (toTop) toTop.classList.toggle('is-on', y > 640);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  }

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
      a.style.transitionDelay = (0.04 + i * 0.035) + 's';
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
  if (burger) {
    burger.addEventListener('click', function () {
      if (drawer && drawer.classList.contains('is-open')) closeDrawer();
      else openDrawer();
    });
  }
  if (drawer) {
    drawer.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeDrawer); });
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDrawer(); });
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
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- 4. Floor plan: floor tabs swap room sets ---------- */
  /* Each room: [name, type, capacity, status, kind, col, row, w, h] on a 6-column grid */
  var FLOORS = {
    '3': [
      ['固定桌位區 A', 'Resident Desk', 18, 'open', 'desk',     1, 1, 2, 2],
      ['大會議室', 'Meeting 12', 12, 'busy', 'meeting',         3, 1, 3, 3],
      ['電話亭 ×3', 'Phone Booth', 1, 'open', 'phone',          6, 1, 1, 2],
      ['攝影棚', 'Content Studio', 4, 'open', 'studio',         1, 3, 2, 2],
      ['獨立辦公室', 'Private 4F', 4, 'open', 'private',        6, 3, 1, 3],
      ['共享沙發區', 'Lounge', 14, 'open', 'lounge',            3, 4, 3, 2],
      ['咖啡吧', 'Café Bar', 8, 'open', 'cafe',                 1, 5, 2, 1]
    ],
    '4': [
      ['景觀桌位區', 'Window Desk', 22, 'open', 'desk',         1, 1, 3, 2],
      ['小會議室 ×2', 'Meeting 6', 6, 'open', 'meeting',        4, 1, 3, 2],
      ['活動空間', 'Event Hall', 60, 'busy', 'event',           1, 3, 4, 2],
      ['共享廚房', 'Pantry', 10, 'open', 'cafe',                5, 3, 2, 2],
      ['錄音室', 'Podcast Room', 3, 'open', 'studio',           1, 5, 2, 2],
      ['電話亭 ×2', 'Phone Booth', 1, 'open', 'phone',          3, 5, 1, 2],
      ['戶外陽台', 'Terrace', 20, 'open', 'lounge',             4, 5, 3, 2]
    ],
    '5': [
      ['旗艦辦公室 501', 'Suite 501', 8, 'open', 'private',     1, 1, 2, 3],
      ['董事會議室', 'Boardroom', 16, 'open', 'meeting',        3, 1, 4, 3],
      ['日租桌位', 'Day Pass Desk', 26, 'open', 'desk',         1, 4, 3, 2],
      ['咖啡吧', 'Café Bar', 12, 'open', 'cafe',                4, 4, 2, 2],
      ['靜音艙', 'Focus Pod', 2, 'busy', 'phone',               6, 4, 1, 2],
      ['露台', 'Terrace', 20, 'open', 'lounge',                 1, 6, 6, 2]
    ]
  };

  var planGrid = document.querySelector('[data-plan-grid]');
  if (planGrid) {
    function renderPlan(key) {
      var rooms = FLOORS[key] || FLOORS['3'];
      planGrid.innerHTML = '';
      rooms.forEach(function (r) {
        var el = document.createElement('div');
        el.className = 'room room--' + r[4];
        el.style.gridColumn = r[5] + ' / span ' + r[7];
        el.style.gridRow = r[6] + ' / span ' + r[8];
        el.setAttribute('tabindex', '0');
        el.setAttribute('role', 'group');
        el.setAttribute('aria-label', r[0] + '，容納 ' + r[2] + ' 人，' + (r[3] === 'open' ? '可預約' : '使用中'));
        el.innerHTML =
          '<span class="room__status is-' + r[3] + '" aria-hidden="true"></span>' +
          '<span class="room__name">' + r[0] + '</span>' +
          '<span class="room__type">' + r[1] + '</span>' +
          '<span class="room__cap">容納 ' + r[2] + ' 人 · ' + (r[3] === 'open' ? '可預約' : '使用中') + '</span>';
        planGrid.appendChild(el);
      });
    }

    document.querySelectorAll('.floor-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        document.querySelectorAll('.floor-tab').forEach(function (t) {
          t.classList.remove('is-on');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('is-on');
        tab.setAttribute('aria-selected', 'true');
        renderPlan(tab.getAttribute('data-floor'));
      });
    });

    renderPlan('3');
  }

  /* ---------- 5. Seat availability: gentle live drift ---------- */
  var seatWrap = document.querySelector('[data-seats]');
  if (seatWrap && !reduce) {
    var total = 96;
    var used = 61;
    var bigNum = seatWrap.querySelector('[data-seat-big]');
    var bar = seatWrap.querySelector('[data-seat-bar]');
    function paint() {
      if (bigNum) bigNum.textContent = total - used;
      if (bar) {
        var pct = Math.round(used / total * 100);
        bar.style.width = pct + '%';
        bar.parentElement.setAttribute('aria-valuenow', String(pct));
      }
    }
    window.setInterval(function () {
      used += (Math.random() > 0.52 ? 1 : -1);
      if (used < 52) used = 52;
      if (used > 74) used = 74;
      paint();
    }, 5400);
    paint();
  }

  /* ---------- 6. Counter animation ---------- */
  function countUp(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    if (isNaN(target)) return;
    var dec = el.getAttribute('data-dec') ? parseInt(el.getAttribute('data-dec'), 10) : 0;
    var pre = el.getAttribute('data-pre') || '';
    var suf = el.getAttribute('data-suffix') || '';
    var fmt = function (v) {
      var s = v.toFixed(dec);
      var p = s.split('.');
      p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      return pre + p.join('.') + suf;
    };
    if (reduce) { el.textContent = fmt(target); return; }
    var t0 = performance.now(), dur = 1300;
    function tick(now) {
      var p = Math.min(1, (now - t0) / dur);
      el.textContent = fmt(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick); else el.textContent = fmt(target);
    }
    requestAnimationFrame(tick);
  }
  var counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    if ('IntersectionObserver' in window) {
      var cio = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { countUp(e.target); cio.unobserve(e.target); } });
      }, { threshold: 0.4 });
      counters.forEach(function (c) { cio.observe(c); });
    } else { counters.forEach(countUp); }
  }

  /* ---------- 7. FAQ ---------- */
  document.querySelectorAll('.faq__item').forEach(function (item) {
    var q = item.querySelector('.faq__q');
    var a = item.querySelector('.faq__a');
    if (!q || !a) return;
    q.addEventListener('click', function () {
      var open = item.classList.contains('is-open');
      document.querySelectorAll('.faq__item.is-open').forEach(function (o) {
        if (o === item) return;
        o.classList.remove('is-open');
        var oq = o.querySelector('.faq__q'), oa = o.querySelector('.faq__a');
        if (oq) oq.setAttribute('aria-expanded', 'false');
        if (oa) oa.style.maxHeight = '';
      });
      item.classList.toggle('is-open', !open);
      q.setAttribute('aria-expanded', String(!open));
      a.style.maxHeight = open ? '' : (a.scrollHeight + 28) + 'px';
    });
  });

  /* ---------- 8. Fake forms ---------- */
  document.querySelectorAll('form[data-fake]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = form.querySelector('.form__ok');
      if (ok) {
        ok.classList.add('is-on');
        ok.textContent = form.getAttribute('data-success') || '已收到您的預約，我們會盡快與您確認。';
      }
      var btn = form.querySelector('button[type="submit"]');
      if (btn) {
        var label = btn.textContent;
        btn.disabled = true;
        btn.textContent = '已送出 · 請稍候';
        window.setTimeout(function () {
          btn.disabled = false;
          btn.textContent = label;
          form.reset();
        }, 3200);
      }
    });
  });

  /* ---------- 9. Filters ---------- */
  document.querySelectorAll('[data-filter-group]').forEach(function (group) {
    var targets = document.querySelectorAll(group.getAttribute('data-filter-group'));
    group.querySelectorAll('.filter').forEach(function (b) {
      b.addEventListener('click', function () {
        group.querySelectorAll('.filter').forEach(function (x) { x.classList.remove('is-on'); });
        b.classList.add('is-on');
        var f = b.getAttribute('data-filter');
        targets.forEach(function (card) {
          var cat = card.getAttribute('data-cat') || '';
          card.classList.toggle('is-hide', f !== 'all' && cat.indexOf(f) === -1);
        });
      });
    });
  });

  /* ---------- 10. Anchors + year ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id.length < 2) return;
      var t = document.querySelector(id);
      if (!t) return;
      e.preventDefault();
      var y = t.getBoundingClientRect().top + window.scrollY - 68;
      window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
    });
  });
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
