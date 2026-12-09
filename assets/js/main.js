/* IronPulse – site scripts (AOS, Swiper, video modal, counters, BMI, pricing toggle) */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- AOS (scroll animations) ---------- */
  if (window.AOS) {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
      disable: function () { return reduceMotion; }
    });
    window.addEventListener('load', function () { AOS.refresh(); });
  }

  /* ---------- Swiper sliders ---------- */
  if (window.Swiper) {
    if (document.querySelector('.hero-swiper')) {
      new Swiper('.hero-swiper', {
        loop: true,
        effect: 'fade',
        fadeEffect: { crossFade: true },
        speed: 900,
        autoplay: reduceMotion ? false : { delay: 6000, disableOnInteraction: false },
        pagination: { el: '.hero-pagination', clickable: true },
        navigation: { prevEl: '.hero-prev', nextEl: '.hero-next' }
      });
    }
    document.querySelectorAll('.trainer-swiper').forEach(function (el) {
      new Swiper(el, {
        loop: true,
        spaceBetween: 24,
        slidesPerView: 1,
        autoplay: reduceMotion ? false : { delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true },
        pagination: { el: el.querySelector('.trainer-pagination'), clickable: true },
        navigation: { prevEl: el.querySelector('.trainer-prev'), nextEl: el.querySelector('.trainer-next') },
        breakpoints: { 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 }, 1280: { slidesPerView: 4 } }
      });
    });
    document.querySelectorAll('.review-swiper').forEach(function (el) {
      new Swiper(el, {
        loop: true,
        spaceBetween: 24,
        slidesPerView: 1,
        autoplay: reduceMotion ? false : { delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true },
        pagination: { el: el.querySelector('.review-pagination'), clickable: true },
        breakpoints: { 768: { slidesPerView: 2 }, 1280: { slidesPerView: 3 } }
      });
    });
  }

  /* ---------- YouTube modal (Preline overlay + lazy iframe) ---------- */
  var frame = document.getElementById('video-frame');
  var videoModal = document.getElementById('video-modal');
  if (frame && videoModal) {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-video]');
      if (!btn) return;
      frame.src = 'https://www.youtube-nocookie.com/embed/' + btn.getAttribute('data-video') + '?autoplay=1&rel=0';
    });
    // Stop playback whenever the modal is hidden (close button, backdrop or Esc)
    new MutationObserver(function () {
      if (videoModal.classList.contains('hidden')) frame.src = '';
    }).observe(videoModal, { attributes: true, attributeFilter: ['class'] });
  }

  /* ---------- Counters ---------- */
  var counters = document.querySelectorAll('[data-count]');
  function runCounter(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    var suffix = el.getAttribute('data-suffix') || '';
    if (reduceMotion) { el.textContent = target.toLocaleString() + suffix; return; }
    var start = null, dur = 1800;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(eased * target).toLocaleString() + (p === 1 ? suffix : '');
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { runCounter(en.target); io.unobserve(en.target); }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (c) { io.observe(c); });
  } else {
    counters.forEach(runCounter);
  }

  /* ---------- Pricing toggle ---------- */
  var toggle = document.getElementById('billing-toggle');
  if (toggle) {
    var knob = document.getElementById('billing-knob');
    toggle.addEventListener('click', function () {
      var yearly = toggle.getAttribute('aria-checked') !== 'true';
      toggle.setAttribute('aria-checked', String(yearly));
      if (knob) knob.style.transform = yearly ? 'translateX(24px)' : 'translateX(0)';
      document.querySelectorAll('[data-price]').forEach(function (p) {
        p.textContent = yearly ? p.getAttribute('data-year') : p.getAttribute('data-month');
      });
    });
  }

  /* ---------- BMI calculator ---------- */
  var bmiForm = document.getElementById('bmi-form');
  if (bmiForm) {
    bmiForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var h = parseFloat(document.getElementById('bmi-h').value) / 100;
      var w = parseFloat(document.getElementById('bmi-w').value);
      var val = document.getElementById('bmi-value');
      var label = document.getElementById('bmi-label');
      if (!h || !w || h < 1 || w < 20) { val.textContent = '--'; label.textContent = 'Enter valid height and weight'; return; }
      var bmi = w / (h * h);
      val.textContent = bmi.toFixed(1);
      label.textContent = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Healthy weight' : bmi < 30 ? 'Overweight' : 'Obese range';
    });
  }

  /* ---------- Header shadow + back to top ---------- */
  var header = document.getElementById('site-header');
  var backTop = document.getElementById('back-top');
  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    if (header) header.classList.toggle('shadow-lg', y > 20);
    if (backTop) {
      var show = y > 600;
      backTop.classList.toggle('opacity-0', !show);
      backTop.classList.toggle('pointer-events-none', !show);
      backTop.classList.toggle('translate-y-4', !show);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (backTop) backTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  /* ---------- Reading progress bar (blog details) ---------- */
  var prog = document.getElementById('read-progress');
  var articleEl = document.getElementById('article-body');
  if (prog && articleEl) {
    var updateProgress = function () {
      var rect = articleEl.getBoundingClientRect();
      var p = (window.innerHeight * 0.3 - rect.top) / rect.height;
      prog.style.width = (Math.min(Math.max(p, 0), 1) * 100) + '%';
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    updateProgress();
  }

  /* ---------- Footer year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
