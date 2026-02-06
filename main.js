// Main JS interactions for Infocera site
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav-links');
const cta = document.querySelector('.nav-cta');
const header = document.querySelector('.site-header');

// Mega menu interactions
const megaItems = Array.from(document.querySelectorAll('.nav-item.has-mega'));
const megaButtons = Array.from(document.querySelectorAll('.nav-item.has-mega > .nav-link'));

const closeMegaMenus = () => {
  megaItems.forEach((item) => {
    item.classList.remove('open');
    const btn = item.querySelector('.nav-link');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  });
};

if (toggle && nav && cta) {
  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    cta.classList.toggle('open');
    toggle.classList.toggle('open');
    closeMegaMenus();
  });
}

megaButtons.forEach((btn) => {
  btn.addEventListener('click', (event) => {
    event.preventDefault();
    const parent = btn.closest('.nav-item');
    if (!parent) return;
    const wasOpen = parent.classList.contains('open');
    closeMegaMenus();
    if (!wasOpen) {
      parent.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.nav-item.has-mega')) {
    closeMegaMenus();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeMegaMenus();
  }
});

const megaLinks = Array.from(document.querySelectorAll('.mega a'));
megaLinks.forEach((link) => {
  link.addEventListener('click', () => {
    closeMegaMenus();
  });
});

// Smooth scroll for in-page links
const anchorLinks = Array.from(document.querySelectorAll('a[href^="#"]'));
anchorLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');
    if (!targetId || targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Header style on scroll
const handleHeader = () => {
  if (!header) return;
  if (window.scrollY > 24) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
};
window.addEventListener('scroll', handleHeader);
handleHeader();

// Section scroll spy
const navLinks = Array.from(document.querySelectorAll('.nav-links > a[href^="#"]'));
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

const setActiveLink = () => {
  const offset = 140;
  let current = sections[0];
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top - offset <= 0) {
      current = section;
    }
  });
  navLinks.forEach((link) => link.classList.remove('active'));
  if (current) {
    const active = navLinks.find((link) => link.getAttribute('href') === `#${current.id}`);
    active?.classList.add('active');
  }
};
window.addEventListener('scroll', setActiveLink);
setActiveLink();

// Count-up animation
const counters = Array.from(document.querySelectorAll('[data-count]'));
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const formatValue = (value, decimals) => {
  if (decimals > 0) return value.toFixed(decimals);
  return Math.round(value).toString();
};

const setInitial = (el) => {
  const decimals = parseInt(el.dataset.decimals || '0', 10);
  const suffix = el.dataset.suffix || '';
  el.textContent = formatValue(0, decimals) + suffix;
};

const animateCount = (el) => {
  const target = parseFloat(el.dataset.count || '0');
  const decimals = parseInt(el.dataset.decimals || '0', 10);
  const suffix = el.dataset.suffix || '';
  const duration = 2400;
  const start = performance.now();

  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = easeOutCubic(progress);
    const value = target * eased;
    el.textContent = formatValue(value, decimals) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
};

const startCount = (el) => {
  if (el.dataset.counted === 'true') return;
  el.dataset.counted = 'true';
  animateCount(el);
};

if (counters.length) {
  counters.forEach(setInitial);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          startCount(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach((el) => observer.observe(el));
  } else {
    counters.forEach(startCount);
  }
}

// Reveal on scroll
const revealTargets = Array.from(document.querySelectorAll(
  '.tile, .chip, .steps .step, .case, .quote, .tech-grid, .contact-form, .hero-panel, .signal-card'
));
revealTargets.forEach((el) => el.classList.add('reveal'));

if ('IntersectionObserver' in window && revealTargets.length) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  revealTargets.forEach((el) => revealObserver.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add('is-visible'));
}
