/* ============================================
   VISHAL KUMAR — ANIMATION ENGINE
   Scroll reveal, cursor glow, magnetic, tilt, counters
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initCursorGlow();
  initMagneticButtons();
  initTiltCards();
  initCounterAnimation();
});

/* === Scroll Reveal === */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .img-reveal');
  if (!els.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach(el => el.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
}

/* === Cursor Glow (subtle on light theme) === */
function initCursorGlow() {
  const glow = document.querySelector('.cursor-glow');
  if (!glow || window.matchMedia('(pointer: coarse)').matches) {
    if (glow) glow.style.display = 'none';
    return;
  }

  let mx = 0, my = 0, gx = 0, gy = 0;
  let running = false;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    if (!running) { running = true; tickGlow(); }
  });

  function tickGlow() {
    gx += (mx - gx) * 0.12;
    gy += (my - gy) * 0.12;
    glow.style.left = gx + 'px';
    glow.style.top = gy + 'px';

    if (Math.abs(mx - gx) > 0.5 || Math.abs(my - gy) > 0.5) {
      requestAnimationFrame(tickGlow);
    } else {
      running = false;
    }
  }
}

/* === Magnetic Buttons === */
function initMagneticButtons() {
  const els = document.querySelectorAll('.magnetic');
  if (!els.length || window.matchMedia('(pointer: coarse)').matches) return;

  els.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      el.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
}

/* === 3D Tilt === */
function initTiltCards() {
  const els = document.querySelectorAll('.tilt-hover');
  if (!els.length || window.matchMedia('(pointer: coarse)').matches) return;

  els.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.transform = `perspective(800px) rotateX(${(y - 0.5) * 6}deg) rotateY(${(x - 0.5) * -6}deg) translateY(-8px)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
}

/* === Counter Animation === */
function initCounterAnimation() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

function animateCounter(el) {
  const raw = el.getAttribute('data-count');
  const hasPlus = raw.includes('+');
  const num = parseFloat(raw.replace('+', ''));
  const isDecimal = num % 1 !== 0;
  const duration = 1200;
  const start = performance.now();

  function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    const val = num * eased;

    el.textContent = (isDecimal ? val.toFixed(2) : Math.floor(val)) + (hasPlus ? '+' : '');

    if (p < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = (isDecimal ? num.toFixed(2) : num) + (hasPlus ? '+' : '');
    }
  }

  requestAnimationFrame(tick);
}
