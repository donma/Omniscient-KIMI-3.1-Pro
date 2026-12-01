/* ==========================================================================
   T008 VELOCE Motors — main.js
   Vanilla JS · no build step · works from file://
   1 header  2 drawer  3 mega-menu  4 hero model switcher  5 reveal
   6 FAQ     7 filters  8 fake form   9 swatches  10 anchors  11 year
   ========================================================================== */
(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- 1. Header scroll state ---------- */
  var header = $('.site-header');
  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', (window.scrollY || window.pageYOffset) > 16);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 2. Mobile drawer ---------- */
  var burger = $('.burger');
  var drawer = $('.drawer');
  var sheet = $('.drawer-sheet');

  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add('is-open');
    if (sheet) sheet.classList.add('is-open');
    drawer.removeAttribute('aria-hidden');
    if (burger) burger.setAttribute('aria-expanded', 'true');
    document.body.classList.add('is-locked');
    $$('.drawer nav a').forEach(function (a, i) {
      a.style.transitionDelay = (0.06 + i * 0.035) + 's';
    });
  }
  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('is-open');
    if (sheet) sheet.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    if (burger) burger.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('is-locked');
    $$('.drawer nav a').forEach(function (a) { a.style.transitionDelay = '0s'; });
  }
  if (burger) {
    burger.addEventListener('click', function () {
      if (drawer && drawer.classList.contains('is-open')) closeDrawer(); else openDrawer();
    });
  }
  if (sheet) sheet.addEventListener('click', closeDrawer);
  $$('[data-drawer-close]').forEach(function (b) { b.addEventListener('click', closeDrawer); });
  if (drawer) {
    $$('a', drawer).forEach(function (a) { a.addEventListener('click', closeDrawer); });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeDrawer(); closeAllMega(); }
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 900) closeDrawer();
  });

  /* ---------- 3. Two-tier mega menu ---------- */
  var megaItems = $$('.nav-menu > li.has-mega');
  function closeAllMega(except) {
    megaItems.forEach(function (li) {
      if (li === except) return;
      li.classList.remove('is-open');
      var trigger = $('> a', li);
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    });
  }
  megaItems.forEach(function (li) {
    var trigger = $('> a', li);
    if (!trigger) return;
    trigger.setAttribute('aria-haspopup', 'true');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.addEventListener('click', function (e) {
      // first click on touch / keyboard opens the panel instead of navigating
      if (window.matchMedia('(hover: none)').matches || e.detail === 0) {
        e.preventDefault();
        var willOpen = !li.classList.contains('is-open');
        closeAllMega(li);
        li.classList.toggle('is-open', willOpen);
        trigger.setAttribute('aria-expanded', String(willOpen));
      }
    });
    li.addEventListener('mouseenter', function () {
      trigger.setAttribute('aria-expanded', 'true');
    });
    li.addEventListener('mouseleave', function () {
      if (!li.classList.contains('is-open')) trigger.setAttribute('aria-expanded', 'false');
    });
    document.addEventListener('click', function (e) {
      if (!li.contains(e.target)) {
        li.classList.remove('is-open');
        trigger.setAttribute('aria-expanded', 'false');
      }
    });
  });

  /* ---------- 4. Hero model switcher (spec-sheet hero) ---------- */
  var switcher = $('[data-model-switcher]');
  if (switcher) {
    var railItems = $$('.rail-item', switcher);
    var heroImgs = $$('.spec-visual__img img', switcher);
    var nameEl = $('.spec-visual__name b', switcher);
    var subEl = $('.spec-visual__name span', switcher);
    var tagEl = $('.spec-visual__tag', switcher);
    var rows = $$('.spec-row dd[data-field]', switcher);

    function setModel(item) {
      var key = item.getAttribute('data-model');
      railItems.forEach(function (r) {
        var on = r === item;
        r.classList.toggle('is-on', on);
        r.setAttribute('aria-pressed', String(on));
      });
      heroImgs.forEach(function (img) {
        img.classList.toggle('is-on', img.getAttribute('data-model') === key);
      });
      if (nameEl) nameEl.textContent = item.getAttribute('data-name') || nameEl.textContent;
      if (subEl) subEl.textContent = item.getAttribute('data-sub') || '';
      if (tagEl) tagEl.textContent = item.getAttribute('data-tag') || tagEl.textContent;
      rows.forEach(function (dd) {
        var v = item.getAttribute('data-' + dd.getAttribute('data-field'));
        if (v) {
          var unit = dd.querySelector('.unit');
          var cur = dd.querySelector('.cur');
          if (unit) {
            dd.firstChild.nodeValue = v;
          } else {
            dd.textContent = v;
            if (cur) dd.insertBefore(cur, dd.firstChild);
          }
        }
      });
      var link = $('.spec-sheet__foot .btn--red', switcher);
      if (link && item.getAttribute('data-href')) link.setAttribute('href', item.getAttribute('data-href'));
    }

    railItems.forEach(function (item) {
      item.setAttribute('type', 'button');
      item.addEventListener('click', function () { setModel(item); });
      item.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setModel(item); }
      });
    });
  }

  /* ---------- 5. Reveal on scroll ---------- */
  var revealItems = $$('[data-reveal]');
  if ('IntersectionObserver' in window) {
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

  /* ---------- 6. FAQ accordion ---------- */
  $$('.faq__item').forEach(function (item) {
    var q = $('.faq__q', item);
    var a = $('.faq__a', item);
    if (!q || !a) return;
    q.setAttribute('aria-expanded', 'false');
    q.addEventListener('click', function () {
      var isOpen = item.classList.contains('is-open');
      $$('.faq__item.is-open').forEach(function (other) {
        if (other === item) return;
        other.classList.remove('is-open');
        var oq = $('.faq__q', other), oa = $('.faq__a', other);
        if (oq) oq.setAttribute('aria-expanded', 'false');
        if (oa) oa.style.maxHeight = '';
      });
      item.classList.toggle('is-open', !isOpen);
      q.setAttribute('aria-expanded', String(!isOpen));
      a.style.maxHeight = isOpen ? '' : (a.scrollHeight + 24) + 'px';
    });
  });

  /* ---------- 7. Filter chips (portfolio / services / blog) ---------- */
  $$('[data-filter-group]').forEach(function (group) {
    var chips = $$('.filter-btn', group);
    var wrapSel = group.getAttribute('data-target');
    var wrap = wrapSel ? $(wrapSel) : null;
    if (!wrap) return;
    var cards = $$('[data-cat]', wrap);
    var counter = $('[data-filter-count]', group);
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var cat = chip.getAttribute('data-cat');
        chips.forEach(function (c) {
          c.classList.toggle('is-on', c === chip);
          c.setAttribute('aria-pressed', c === chip ? 'true' : 'false');
        });
        var shown = 0;
        cards.forEach(function (card) {
          var match = cat === 'all' || card.getAttribute('data-cat') === cat;
          card.style.display = match ? '' : 'none';
          if (match) {
            shown++;
            card.classList.remove('is-in');
            void card.offsetWidth;
            card.classList.add('is-in');
          }
        });
        if (counter) counter.textContent = shown;
      });
    });
  });

  /* ---------- 8. Fake form submit ---------- */
  $$('form[data-fake]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = $('.form-ok', form);
      if (ok) {
        ok.classList.add('is-on');
        ok.textContent = form.getAttribute('data-success') ||
          '已收到您的預約需求，我們將於一個工作天內以電話與您確認。';
      }
      var btn = $('button[type="submit"]', form);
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

  /* ---------- 9. Configurator swatches + live price ---------- */
  var cfg = $('[data-configurator]');
  if (cfg) {
    var base = parseInt(cfg.getAttribute('data-base') || '0', 10);
    var priceOut = $('[data-cfg-total]', cfg);
    var paintName = $('[data-cfg-paint]', cfg);

    var countOut = $('[data-cfg-count]', cfg);

    function recalc() {
      var total = base;
      var n = 0;
      $$('.swatches button', cfg).forEach(function (b) {
        if (b.classList.contains('is-on')) {
          total += parseInt(b.getAttribute('data-price') || '0', 10);
          if (parseInt(b.getAttribute('data-price') || '0', 10) > 0) n++;
        }
      });
      $$('input[type="checkbox"][data-price]:checked', cfg).forEach(function (c) {
        total += parseInt(c.getAttribute('data-price') || '0', 10);
        n++;
      });
      if (priceOut) priceOut.textContent = total.toLocaleString('en-US');
      if (countOut) countOut.textContent = n + ' 項';
    }

    $$('.swatches button', cfg).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('.swatches button', cfg).forEach(function (x) {
          x.classList.toggle('is-on', x === b);
          x.setAttribute('aria-pressed', String(x === b));
        });
        if (paintName) paintName.textContent = b.getAttribute('data-label') || '';
        recalc();
      });
    });
    $$('input[type="checkbox"][data-price]', cfg).forEach(function (c) {
      c.addEventListener('change', recalc);
    });
    recalc();
  }

  /* ---------- 10. Smooth anchor with header offset ---------- */
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (!id || id.length < 2) return;
      var el = document.getElementById(id.slice(1));
      if (!el) return;
      e.preventDefault();
      var y = el.getBoundingClientRect().top + window.scrollY - 118;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });

  /* ---------- 11. Year stamp ---------- */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- 12. Compare row hover sync ---------- */
  $$('[data-cmp] tbody tr').forEach(function (tr) {
    tr.addEventListener('mouseenter', function () {
      $$('[data-cmp] tbody tr').forEach(function (x) {
        x.classList.toggle('is-hover', x === tr);
      });
    });
  });

  /* ---------- 13. date min ---------- */
  $$('input[data-today]').forEach(function (input) {
    if (input.value) return;
    var d = new Date();
    input.min = d.getFullYear() + '-' +
      String(d.getMonth() + 1).padStart(2, '0') + '-' +
      String(d.getDate()).padStart(2, '0');
  });
})();
