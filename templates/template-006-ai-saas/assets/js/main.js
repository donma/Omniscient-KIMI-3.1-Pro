/* ==========================================================================
   T006 HALO AI — main.js
   Vanilla JS · no build · works from file://
   ========================================================================== */
(function () {
  'use strict';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Header state + back to top ---------- */
  var header = document.querySelector('.site-header');
  var toTop = document.querySelector('.to-top');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (toTop) toTop.classList.toggle('is-on', y > 700);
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
      a.style.transitionDelay = (0.05 + i * 0.04) + 's';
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
  var revealItems = document.querySelectorAll('[data-reveal]');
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
    revealItems.forEach(function (el) { io.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- 4. Counter animation for [data-count] ---------- */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var suffix = el.getAttribute('data-suffix') || '';
    var dec = el.getAttribute('data-dec') ? parseInt(el.getAttribute('data-dec'), 10) : 0;
    var group = el.getAttribute('data-group') !== 'false';
    function fmt(v) {
      var s = v.toFixed(dec);
      if (!group) return s + suffix;
      var parts = s.split('.');
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      return parts.join('.') + suffix;
    }
    if (isNaN(target)) return;
    if (reduce) { el.textContent = fmt(target); return; }
    var start = performance.now();
    var dur = 1400;
    function tick(now) {
      var p = Math.min(1, (now - start) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(target * e);
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = fmt(target);
    }
    requestAnimationFrame(tick);
  }
  var counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    if ('IntersectionObserver' in window) {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { animateCount(en.target); cio.unobserve(en.target); }
        });
      }, { threshold: 0.4 });
      counters.forEach(function (el) { cio.observe(el); });
    } else {
      counters.forEach(animateCount);
    }
  }

  /* ---------- 5. Hero terminal: fake typing → response ---------- */
  function typeInto(el, text, speed, done) {
    var i = 0;
    el.textContent = '';
    function step() {
      if (i >= text.length) { if (done) done(); return; }
      el.textContent += text.charAt(i);
      i++;
      window.setTimeout(step, speed + Math.random() * 55);
    }
    step();
  }

  var heroTerm = document.querySelector('[data-hero-term]');
  if (heroTerm) {
    var inputEl = heroTerm.querySelector('[data-term-input]');
    var respEl = heroTerm.querySelector('[data-term-resp]');
    var respLines = respEl ? respEl.querySelectorAll('p') : [];
    var DEMO = '幫我把這週 42 封客服信整理成重點';
    var finalText = inputEl ? inputEl.textContent.trim() : '';
    if (respLines.length) {
      if (reduce) {
        if (inputEl) inputEl.textContent = finalText || DEMO;
        respLines.forEach(function (l) { l.classList.add('is-on'); });
      } else {
        // reset, then play the interaction once and hold the finished state
        if (inputEl) inputEl.textContent = '';
        respLines.forEach(function (l) { l.classList.remove('is-on'); });
        var play = function () {
          typeInto(inputEl, finalText || DEMO, 46, function () {
            var k = 0;
            var next = function () {
              if (k >= respLines.length) return;
              respLines[k].classList.add('is-on');
              k++;
              window.setTimeout(next, 420);
            };
            window.setTimeout(next, 380);
          });
        };
        // start when hero terminal enters view
        if ('IntersectionObserver' in window) {
          var tio = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
              if (en.isIntersecting) { play(); tio.unobserve(en.target); }
            });
          }, { threshold: 0.3 });
          tio.observe(heroTerm);
        } else {
          play();
        }
      }
    }
  }

  /* ---------- 6. Demo lab tabs ---------- */
  var lab = document.querySelector('[data-lab]');
  if (lab) {
    var tabs = lab.querySelectorAll('.lab__tab');
    var askEl = lab.querySelector('[data-lab-input]');
    var outWrap = lab.querySelector('[data-lab-out]');
    var isTyping = false;

    var SCENARIOS = {};
    tabs.forEach(function (t) {
      var key = t.getAttribute('data-key');
      SCENARIOS[key] = {
        ask: t.getAttribute('data-ask'),
        out: (t.getAttribute('data-out') || '').split('|')
      };
    });

    function render(key) {
      var sc = SCENARIOS[key];
      if (!sc) return;
      isTyping = true;
      if (askEl) askEl.textContent = '';
      if (outWrap) {
        outWrap.innerHTML = '';
        sc.out.forEach(function (line) {
          var p = document.createElement('p');
          p.innerHTML = line;
          outWrap.appendChild(p);
        });
      }
      var lines = outWrap ? outWrap.querySelectorAll('p') : [];
      if (reduce) {
        if (askEl) askEl.textContent = sc.ask;
        lines.forEach(function (l) { l.classList.add('is-on'); });
        isTyping = false;
        return;
      }
      typeInto(askEl, sc.ask, 34, function () {
        var i = 0;
        var next = function () {
          if (i >= lines.length) { isTyping = false; return; }
          lines[i].classList.add('is-on');
          i++;
          window.setTimeout(next, 340);
        };
        window.setTimeout(next, 300);
      });
    }

    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        if (isTyping) return;
        tabs.forEach(function (o) {
          o.classList.remove('is-on');
          o.setAttribute('aria-selected', 'false');
        });
        t.classList.add('is-on');
        t.setAttribute('aria-selected', 'true');
        render(t.getAttribute('data-key'));
      });
    });

    var first = lab.querySelector('.lab__tab.is-on') || tabs[0];
    if (first) {
      var started = false;
      var runFirst = function () { if (!started) { started = true; render(first.getAttribute('data-key')); } };
      if ('IntersectionObserver' in window) {
        var lio = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) { if (en.isIntersecting) { runFirst(); lio.unobserve(en.target); } });
        }, { threshold: 0.3 });
        lio.observe(lab);
      } else { runFirst(); }
    }
  }

  /* ---------- 7. FAQ ---------- */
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
      a.style.maxHeight = open ? '' : (a.scrollHeight + 30) + 'px';
    });
  });

  /* ---------- 8. Fake forms ---------- */
  document.querySelectorAll('form[data-fake]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = form.querySelector('.form__ok');
      if (ok) {
        ok.classList.add('is-on');
        ok.textContent = form.getAttribute('data-success') || '已收到您的資料，我們將於一個工作天內回覆。';
      }
      var btn = form.querySelector('button[type="submit"]');
      if (btn) {
        var label = btn.getAttribute('data-label') || btn.textContent;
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

  /* ---------- 9. Portfolio filters ---------- */
  document.querySelectorAll('[data-filter-group]').forEach(function (group) {
    var targets = document.querySelectorAll(group.getAttribute('data-filter-group'));
    group.querySelectorAll('.filter').forEach(function (btn) {
      btn.addEventListener('click', function () {
        group.querySelectorAll('.filter').forEach(function (b) { b.classList.remove('is-on'); });
        btn.classList.add('is-on');
        var f = btn.getAttribute('data-filter');
        targets.forEach(function (card) {
          var cat = card.getAttribute('data-cat') || '';
          card.classList.toggle('is-hide', f !== 'all' && cat.indexOf(f) === -1);
        });
      });
    });
  });

  /* ---------- 10. Anchor smooth scroll ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var y = target.getBoundingClientRect().top + window.scrollY - 74;
      window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
    });
  });

  /* ---------- 11. Year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
