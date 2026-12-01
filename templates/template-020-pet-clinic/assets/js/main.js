/* ==========================================================================
   T020 Pet Clinic · main.js
   無框架、可直接以 file:// 開啟
   ========================================================================== */
(function () {
  'use strict';

  var d = document;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Drawer ---------- */
  (function drawer() {
    var burger = d.querySelector('.burger');
    var panel = d.querySelector('.drawer');
    if (!burger || !panel) return;

    var closeBtn = panel.querySelector('.drawer__close');
    var lastFocus = null;

    function open() {
      lastFocus = d.activeElement;
      panel.classList.add('is-open');
      panel.setAttribute('aria-hidden', 'false');
      burger.setAttribute('aria-expanded', 'true');
      d.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }

    function close() {
      panel.classList.remove('is-open');
      panel.setAttribute('aria-hidden', 'true');
      burger.setAttribute('aria-expanded', 'false');
      d.body.style.overflow = '';
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }

    burger.addEventListener('click', function () {
      if (panel.classList.contains('is-open')) close();
      else open();
    });

    if (closeBtn) closeBtn.addEventListener('click', close);

    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel.classList.contains('is-open')) close();
    });

    panel.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a') : null;
      if (a && a.getAttribute('href') && a.getAttribute('href').indexOf('#') !== 0) return;
      if (a && a.getAttribute('href') && a.getAttribute('href').length > 1) return;
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1080 && panel.classList.contains('is-open')) close();
    });
  })();

  /* ---------- 2. Sticky header ---------- */
  (function sticky() {
    var hdr = d.querySelector('.site-header');
    if (!hdr) return;
    var on = false;
    function tick() {
      var y = window.pageYOffset || d.documentElement.scrollTop;
      var next = y > 8;
      if (next !== on) {
        on = next;
        hdr.classList.toggle('is-stuck', on);
      }
    }
    window.addEventListener('scroll', tick, { passive: true });
    tick();
  })();

  /* ---------- 3. Reveal on scroll ---------- */
  (function reveal() {
    var items = [].slice.call(d.querySelectorAll('[data-reveal], .flow__s, .bar__t i'));
    if (!items.length) return;

    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    items.forEach(function (el) { io.observe(el); });

    // 首屏立即顯示，避免截圖時空白
    setTimeout(function () {
      [].slice.call(d.querySelectorAll('[data-reveal]')).forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 1.25) el.classList.add('is-in');
      });
    }, 120);
  })();

  /* ---------- 4. FAQ accordion ---------- */
  (function faq() {
    var wrap = d.querySelector('.faq');
    if (!wrap) return;

    var items = [].slice.call(wrap.querySelectorAll('.faq__item'));

    function set(item, open) {
      var btn = item.querySelector('.faq__q');
      var ans = item.querySelector('.faq__a');
      if (!btn || !ans) return;

      if (open) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
        ans.style.maxHeight = ans.scrollHeight + 40 + 'px';
      } else {
        item.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
        ans.style.maxHeight = '0px';
      }
    }

    items.forEach(function (item) {
      var btn = item.querySelector('.faq__q');
      if (!btn) return;
      if (item.classList.contains('is-open')) set(item, true);
      btn.addEventListener('click', function () {
        var willOpen = !item.classList.contains('is-open');
        items.forEach(function (other) { if (other !== item) set(other, false); });
        set(item, willOpen);
      });
    });

    window.addEventListener('resize', function () {
      items.forEach(function (item) {
        if (!item.classList.contains('is-open')) return;
        var ans = item.querySelector('.faq__a');
        if (ans) ans.style.maxHeight = ans.scrollHeight + 40 + 'px';
      });
    });
  })();

  /* ---------- 5. Pill filter ---------- */
  (function filter() {
    var bar = d.querySelector('.filters');
    if (!bar) return;

    var targetSel = bar.getAttribute('data-filter-target');
    if (!targetSel) return;

    var countEl = d.querySelector('.filters__count');
    var btns = [].slice.call(bar.querySelectorAll('button[data-filter]'));
    var items = [].slice.call(d.querySelectorAll(targetSel));

    function apply(key) {
      var shown = 0;
      items.forEach(function (el) {
        var kinds = (el.getAttribute('data-kind') || '').split(/\s+/);
        var ok = key === 'all' || kinds.indexOf(key) !== -1;
        el.hidden = !ok;
        el.style.display = ok ? '' : 'none';
        if (ok) {
          shown++;
          if (!reduce) {
            el.style.animation = 'none';
            void el.offsetWidth;
            el.style.animation = 'filterIn .38s cubic-bezier(.22,.61,.36,1)';
          }
        }
      });
      if (countEl) countEl.textContent = ('0' + shown).slice(-2) + ' / ' + ('0' + items.length).slice(-2);
    }

    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        btns.forEach(function (x) { x.classList.remove('is-on'); });
        b.classList.add('is-on');
        apply(b.getAttribute('data-filter') || 'all');
      });
    });

    var first = bar.querySelector('button.is-on') || btns[0];
    if (first) apply(first.getAttribute('data-filter') || 'all');
  })();

  /* ---------- 6. Fake forms ---------- */
  (function forms() {
    [].slice.call(d.querySelectorAll('form[data-fake]')).forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!form.checkValidity()) { form.reportValidity(); return; }
        var ok = form.querySelector('.form-ok');
        var msg = form.getAttribute('data-success') || '已收到，我們會盡快與你聯絡。';
        if (ok) {
          ok.textContent = msg;
          ok.classList.add('is-in');
          ok.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
        }
        var btn = form.querySelector('button[type="submit"]');
        if (btn) {
          var label = btn.textContent;
          btn.textContent = '已送出 ✓';
          btn.disabled = true;
          setTimeout(function () { btn.textContent = label; btn.disabled = false; }, 3200);
        }
        form.reset();
      });
    });
  })();

  /* ---------- 7. Back to top ---------- */
  (function totop() {
    var btn = d.querySelector('.totop');
    if (!btn) return;
    var on = false;
    function tick() {
      var y = window.pageYOffset || d.documentElement.scrollTop;
      var next = y > 640;
      if (next !== on) { on = next; btn.classList.toggle('is-in', on); }
    }
    window.addEventListener('scroll', tick, { passive: true });
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
    tick();
  })();

  /* ---------- 8. Smooth in-page anchors ---------- */
  (function anchors() {
    d.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!a) return;
      var id = a.getAttribute('href');
      if (id.length < 2) return;
      var el = d.querySelector(id);
      if (!el) return;
      e.preventDefault();
      var top = el.getBoundingClientRect().top + window.pageYOffset - 84;
      window.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
    });
  })();

  /* ---------- 9. Year ---------- */
  [].slice.call(d.querySelectorAll('[data-year]')).forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();