/* ==========================================================================
   T009 · 苔夜 SPA — main.js
   Vanilla JS · no build · works from file://
   - 全螢幕四角選單
   - 每屏滾動換景（IntersectionObserver + scene rail）
   - FAQ accordion
   - 假送出表單
   - 時段卡單選
   ========================================================================== */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var overlay = document.querySelector('.menu-overlay');
  var menuBtn = document.querySelector('.menu-btn');
  var closeBtn = document.querySelector('.menu-close');

  /* ---------- 1. Fullscreen corner menu ---------- */
  function openMenu() {
    if (!overlay) return;
    overlay.classList.add('is-open');
    overlay.removeAttribute('aria-hidden');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    overlay.querySelectorAll('nav a').forEach(function (a, i) {
      a.style.transitionDelay = (0.08 + i * 0.045) + 's';
    });
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }
  function closeMenu() {
    if (!overlay) return;
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    if (menuBtn) {
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.focus({ preventScroll: true });
    }
    document.body.style.overflow = '';
    overlay.querySelectorAll('nav a').forEach(function (a) {
      a.style.transitionDelay = '0s';
    });
  }
  if (menuBtn && overlay) {
    menuBtn.addEventListener('click', function () {
      if (overlay.classList.contains('is-open')) closeMenu();
      else openMenu();
    });
    overlay.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay.classList.contains('is-open')) closeMenu();
    });
    var rt;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(function () {
        if (window.innerWidth > 1240) closeMenu();
      }, 140);
    });
  }

  /* ---------- 2. Reveal on scroll ---------- */
  var revealItems = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var delay = parseInt(el.getAttribute('data-delay') || '0', 10);
        window.setTimeout(function () { el.classList.add('is-in'); }, delay);
        io.unobserve(el);
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });
    revealItems.forEach(function (el) { io.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- 3. Screens: 換景 + scene rail ---------- */
  var screens = Array.prototype.slice.call(document.querySelectorAll('.screen'));
  var railBtns = Array.prototype.slice.call(document.querySelectorAll('.scene-rail button'));

  function setRail(idx) {
    railBtns.forEach(function (b, i) {
      b.classList.toggle('is-on', i === idx);
      b.setAttribute('aria-current', i === idx ? 'true' : 'false');
    });
  }

  if (screens.length) {
    screens[0].classList.add('is-in');
    setRail(0);

    if ('IntersectionObserver' in window) {
      var sio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          var el = en.target;
          el.classList.add('is-in');
          var i = screens.indexOf(el);
          if (i > -1) setRail(i);
        });
      }, { threshold: 0.52 });
      screens.forEach(function (s) { sio.observe(s); });
    } else {
      screens.forEach(function (s) { s.classList.add('is-in'); });
    }

    railBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = parseInt(btn.getAttribute('data-scene'), 10);
        var target = screens[idx];
        if (target) {
          var top = target.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
        }
      });
    });
  }

  /* ---------- 4. FAQ accordion (single open) ---------- */
  document.querySelectorAll('.faq__item').forEach(function (item) {
    var q = item.querySelector('.faq__q');
    var a = item.querySelector('.faq__a');
    if (!q || !a) return;
    if (!q.hasAttribute('aria-expanded')) q.setAttribute('aria-expanded', 'false');
    q.addEventListener('click', function () {
      var isOpen = item.classList.contains('is-open');
      document.querySelectorAll('.faq__item.is-open').forEach(function (o) {
        if (o === item) return;
        o.classList.remove('is-open');
        var oq = o.querySelector('.faq__q');
        var oa = o.querySelector('.faq__a');
        if (oq) oq.setAttribute('aria-expanded', 'false');
        if (oa) oa.style.maxHeight = '';
      });
      item.classList.toggle('is-open', !isOpen);
      q.setAttribute('aria-expanded', String(!isOpen));
      a.style.maxHeight = isOpen ? '' : (a.scrollHeight + 40) + 'px';
    });
  });
  var faqTimer;
  window.addEventListener('resize', function () {
    clearTimeout(faqTimer);
    faqTimer = setTimeout(function () {
      document.querySelectorAll('.faq__item.is-open .faq__a').forEach(function (a) {
        a.style.maxHeight = (a.scrollHeight + 40) + 'px';
      });
    }, 160);
  });

  /* ---------- 5. Time slot picker ---------- */
  document.querySelectorAll('[data-slots]').forEach(function (group) {
    var hidden = document.querySelector('input[name="slot"]');
    group.querySelectorAll('.slot').forEach(function (slot) {
      slot.addEventListener('click', function () {
        if (slot.classList.contains('is-full')) return;
        group.querySelectorAll('.slot').forEach(function (s) {
          s.classList.remove('is-on');
          s.setAttribute('aria-pressed', 'false');
        });
        slot.classList.add('is-on');
        slot.setAttribute('aria-pressed', 'true');
        if (hidden) {
          hidden.value = slot.getAttribute('data-value') ||
            (slot.querySelector('b') ? slot.querySelector('b').textContent : '');
        }
      });
    });
  });

  /* ---------- 6. Chip groups ---------- */
  document.querySelectorAll('[data-chipgroup]').forEach(function (group) {
    var name = group.getAttribute('data-chipgroup');
    var hidden = document.querySelector('input[name="' + name + '"]');
    group.querySelectorAll('.slot').forEach(function (chip) {
      chip.addEventListener('click', function () {
        group.querySelectorAll('.slot').forEach(function (c) {
          c.classList.remove('is-on');
          c.setAttribute('aria-pressed', 'false');
        });
        chip.classList.add('is-on');
        chip.setAttribute('aria-pressed', 'true');
        if (hidden) hidden.value = chip.getAttribute('data-value') || chip.textContent.trim();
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
          '已收到你的預約，苔夜會在一個工作日內以電話或 LINE 與你確認。';
        if (ok.scrollIntoView) ok.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
      var btn = form.querySelector('button[type="submit"]');
      if (btn) {
        var original = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = '已送出';
        window.setTimeout(function () {
          btn.disabled = false;
          btn.innerHTML = original;
        }, 4600);
      }
    });
  });

  /* ---------- 8. Anchor offset for fixed corners ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (!id || id === '#' || id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var y = target.getBoundingClientRect().top + window.scrollY - 8;
      window.scrollTo({ top: y < 0 ? 0 : y, behavior: 'smooth' });
    });
  });

  /* ---------- 9. Year + date min ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
  document.querySelectorAll('input[type="date"][data-today]').forEach(function (input) {
    if (input.min) return;
    var d = new Date();
    input.min = d.getFullYear() + '-' +
      String(d.getMonth() + 1).padStart(2, '0') + '-' +
      String(d.getDate()).padStart(2, '0');
  });
})();