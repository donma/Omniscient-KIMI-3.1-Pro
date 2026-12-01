/* ==========================================================================
   T018 Language School「開口說語言 Speak Up」— main.js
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
    if (toTop) toTop.classList.toggle('is-on', y > 620);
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

  /* ---------- 4. Counter ---------- */
  function countUp(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    if (isNaN(target)) return;
    var dec = el.getAttribute('data-dec') ? parseInt(el.getAttribute('data-dec'), 10) : 0;
    var pre = el.getAttribute('data-pre') || '';
    var suf = el.getAttribute('data-suffix') || '';
    var fmt = function (v) {
      var s = v.toFixed(dec), p = s.split('.');
      p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      return pre + p.join('.') + suf;
    };
    if (reduce) { el.textContent = fmt(target); return; }
    var t0 = performance.now(), dur = 1250;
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

  /* ---------- 5. Level ladder highlight (data-lv on container) ---------- */
  document.querySelectorAll('[data-ladder]').forEach(function (wrap) {
    var lv = parseInt(wrap.getAttribute('data-ladder') || '0', 10);
    var steps = wrap.querySelectorAll('.ladder__step');
    steps.forEach(function (s, i) {
      s.classList.remove('is-on', 'is-next');
      if (i + 1 <= lv) s.classList.add('is-on');
      else if (i + 1 === lv + 1) s.classList.add('is-next');
    });
    var lines = wrap.querySelectorAll('.ladder-line__item');
    lines.forEach(function (s, i) {
      s.classList.toggle('is-on', i + 1 === lv);
    });
  });

  /* ---------- 6. Level test quiz ---------- */
  var QUIZ = [
    {
      q: 'I ___ to the gym every morning before work.',
      opts: ['go', 'goes', 'going', 'gone'],
      answer: 0,
      lv: 'A2'
    },
    {
      q: 'If I ___ more time, I would take the advanced class.',
      opts: ['have', 'had', 'will have', 'having'],
      answer: 1,
      lv: 'B1'
    },
    {
      q: 'The report ___ by the marketing team last Friday.',
      opts: ['submitted', 'was submitted', 'has submit', 'is submitting'],
      answer: 1,
      lv: 'B2'
    },
    {
      q: 'Not until the client signed off ___ the new design.',
      opts: ['we could release', 'could we release', 'we can release', 'released we'],
      answer: 1,
      lv: 'C1'
    }
  ];

  var quiz = document.querySelector('[data-quiz]');
  if (quiz) {
    var qEl = quiz.querySelector('[data-quiz-q]');
    var optsEl = quiz.querySelector('[data-quiz-opts]');
    var barEl = quiz.querySelector('[data-quiz-bar]');
    var countEl = quiz.querySelector('[data-quiz-count]');
    var resultEl = quiz.querySelector('[data-quiz-result]');
    var mainEl = quiz.querySelector('.quiz__body');
    var idx = 0, score = 0;

    function renderQ() {
      var item = QUIZ[idx];
      if (!item) return;
      if (qEl) qEl.innerHTML = '<small>QUESTION ' + (idx + 1) + ' / ' + QUIZ.length + '</small>' + item.q;
      if (optsEl) {
        optsEl.innerHTML = '';
        item.opts.forEach(function (o, i) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'quiz__opt';
          b.innerHTML = '<b>' + String.fromCharCode(65 + i) + '</b><span>' + o + '</span>';
          b.addEventListener('click', function () { pick(i); });
          optsEl.appendChild(b);
        });
      }
      if (barEl) barEl.style.width = Math.round((idx / QUIZ.length) * 100) + '%';
      if (countEl) countEl.textContent = (idx + 1) + ' / ' + QUIZ.length;
    }

    function pick(i) {
      var item = QUIZ[idx];
      if (i === item.answer) score++;
      idx++;
      if (idx < QUIZ.length) {
        renderQ();
      } else {
        finish();
      }
    }

    function finish() {
      if (barEl) barEl.style.width = '100%';
      var lv = score >= 4 ? 'C1' : score === 3 ? 'B2' : score === 2 ? 'B1' : score === 1 ? 'A2' : 'A1';
      var names = {
        A1: '入門 · Starter', A2: '基礎 · Elementary', B1: '中階 · Intermediate',
        B2: '中高階 · Upper-Int.', C1: '進階 · Advanced'
      };
      var desc = {
        A1: '能理解並使用日常熟悉的表達與基本句型。建議從「生活會話 A1」開始。',
        A2: '能處理日常簡單溝通與短篇閱讀。建議從「生活會話 A2」或「多益基礎班」開始。',
        B1: '能應付旅行與工作中的多數情境，可表達意見與經驗。建議「多益衝刺班」或「商務會話 B1」。',
        B2: '能流暢討論專業話題並理解複雜文本。建議「商務簡報 B2」或「雅思 6.5 班」。',
        C1: '能靈活有效地使用語言於社交與專業場合。建議「進階辯論 C1」或一對一教練。'
      };
      if (resultEl) {
        resultEl.innerHTML =
          '<span class="tag tag--yellow">測驗結果</span>' +
          '<p class="quiz__lvl">' + lv + '</p>' +
          '<p class="quiz__lvlname">' + names[lv] + '</p>' +
          '<p class="quiz__desc">' + desc[lv] + '　答對 ' + score + ' / ' + QUIZ.length + ' 題。</p>' +
          '<a class="btn btn--solid btn--wide mt-s" href="booking.html">預約免費程度測驗</a>';
        resultEl.classList.add('is-on');
      }
      if (mainEl) mainEl.style.display = 'none';
      var ladders = document.querySelectorAll('[data-ladder]');
      ladders.forEach(function (w) {
        var v = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5 }[lv] || 3;
        w.setAttribute('data-ladder', String(v));
        w.querySelectorAll('.ladder__step').forEach(function (s, i) {
          s.classList.toggle('is-on', i + 1 <= v);
          s.classList.toggle('is-next', i + 1 === v + 1);
        });
      });
    }

    var restart = quiz.querySelector('[data-quiz-restart]');
    if (restart) {
      restart.addEventListener('click', function () {
        idx = 0; score = 0;
        if (resultEl) { resultEl.classList.remove('is-on'); resultEl.innerHTML = ''; }
        if (mainEl) mainEl.style.display = '';
        renderQ();
      });
    }

    renderQ();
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
      a.style.maxHeight = open ? '' : (a.scrollHeight + 26) + 'px';
    });
  });

  /* ---------- 8. Fake forms ---------- */
  document.querySelectorAll('form[data-fake]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = form.querySelector('.form__ok');
      if (ok) {
        ok.classList.add('is-on');
        ok.textContent = form.getAttribute('data-success') || '已收到您的資料，我們會在一個工作天內與您聯繫。';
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