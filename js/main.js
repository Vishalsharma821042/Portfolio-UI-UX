/* ============================================
   VISHAL KUMAR — CORE INTERACTIONS
   Navigation, scroll, loading, mobile menu, ripple
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initNavbar();
  initScrollProgress();
  initSmoothScroll();
  initMobileMenu();
  initActiveNavLink();
  initButtonRipple();
  initLazyImages();
  initThemeToggle();
});

/* === Loading Screen === */
function initLoader() {
  const loader = document.querySelector('.loader');
  if (!loader) return;

  document.body.classList.add('loading');

  const hide = () => {
    loader.classList.add('hidden');
    document.body.classList.remove('loading');
  };

  window.addEventListener('load', () => setTimeout(hide, 1400));
  setTimeout(hide, 2800); // fallback
}

/* === Navbar Scroll Behavior === */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  let lastScrollY = 0;
  let ticking = false;

  const handleScroll = () => {
    const y = window.scrollY;

    navbar.classList.toggle('scrolled', y > 60);

    if (y > lastScrollY && y > 180) {
      navbar.classList.add('hidden');
    } else {
      navbar.classList.remove('hidden');
    }

    lastScrollY = y;
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(handleScroll);
      ticking = true;
    }
  }, { passive: true });
}

/* === Scroll Progress Indicator === */
function initScrollProgress() {
  const bar = document.querySelector('.scroll-progress');
  if (!bar) return;

  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const pct = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        bar.style.width = pct + '%';
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* === Smooth Scroll for Anchor Links === */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const id = anchor.getAttribute('href');
      if (id === '#') return;

      const target = document.querySelector(id);
      if (!target) return;

      const offset = document.querySelector('.navbar')?.offsetHeight || 72;

      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - offset,
        behavior: 'smooth'
      });

      // Close mobile menu if open
      const menu = document.querySelector('.mobile-menu');
      const btn = document.querySelector('.nav-menu-btn');
      if (menu?.classList.contains('active')) {
        menu.classList.remove('active');
        btn?.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });
}

/* === Mobile Menu Toggle === */
function initMobileMenu() {
  const btn = document.querySelector('.nav-menu-btn');
  const menu = document.querySelector('.mobile-menu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    const isActive = menu.classList.toggle('active');
    btn.classList.toggle('active');
    btn.setAttribute('aria-expanded', isActive);
    menu.setAttribute('aria-hidden', !isActive);
    document.body.style.overflow = isActive ? 'hidden' : '';
  });
}

/* === Active Nav Link Highlighting === */
function initActiveNavLink() {
  const sections = document.querySelectorAll('.section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-35% 0px -65% 0px' });

  sections.forEach(s => observer.observe(s));
}

/* === Button Ripple Effect === */
function initButtonRipple() {
  document.querySelectorAll('.btn, .form-submit').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

/* === Lazy Load Images === */
function initLazyImages() {
  const images = document.querySelectorAll('img[data-src]');
  if (!images.length) return;

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          img.classList.add('loaded');
          observer.unobserve(img);
        }
      });
    }, { rootMargin: '200px' });

    images.forEach(img => observer.observe(img));
  } else {
    images.forEach(img => {
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
    });
  }
}

/* === Back to Top === */
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* === Custom Premium Toast Notification === */
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span>${message}</span>
    <button class="toast-close" style="background:none; border:none; color:inherit; font-size:1.1rem; cursor:pointer; margin-left:12px; font-weight:bold;">✕</button>
  `;

  container.appendChild(toast);

  // Trigger animation after adding to DOM
  setTimeout(() => toast.classList.add('show'), 50);

  const closeToast = () => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  };

  // Close on button click
  toast.querySelector('.toast-close').addEventListener('click', closeToast);

  // Auto close after 4 seconds
  setTimeout(closeToast, 4000);
}

/* === Theme Toggle Logic === */
function initThemeToggle() {
  const toggleBtn = document.getElementById('themeToggle');
  if (!toggleBtn) return;

  const currentTheme = localStorage.getItem('theme');
  if (currentTheme === 'dark' || (!currentTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.setAttribute('data-theme', 'dark');
    toggleBtn.classList.add('dark');
  }

  toggleBtn.addEventListener('click', () => {
    // Add transitioning class to body to enable CSS transitions temporarily
    document.body.classList.add('theme-transitioning');
    
    let theme = 'light';
    if (document.documentElement.getAttribute('data-theme') !== 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      toggleBtn.classList.add('dark');
      theme = 'dark';
    } else {
      document.documentElement.removeAttribute('data-theme');
      toggleBtn.classList.remove('dark');
    }
    
    localStorage.setItem('theme', theme);
    
    // Remove transitioning class after transition completes (500ms)
    setTimeout(() => {
      document.body.classList.remove('theme-transitioning');
    }, 500);
  });
}
