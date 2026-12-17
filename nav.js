/* ═══════════════════════════════════════
   nav.js – MACO (pas de curseur custom)
═══════════════════════════════════════ */

/* 1. SPLASH (index uniquement, première visite seulement) */
const splash = document.getElementById('splash');
if (splash) {
  const alreadySeen = sessionStorage.getItem('maco_visited');
  if (alreadySeen) {
    // Pas la première visite : supprimer immédiatement
    splash.remove();
    document.body.classList.remove('splash-active');
  } else {
    // Première visite : afficher le splash normalement
    sessionStorage.setItem('maco_visited', '1');
    setTimeout(() => {
      splash.remove();
      document.body.classList.remove('splash-active');
    }, 2750);
  }
}

/* 2. ENTRÉE DE PAGE */
window.addEventListener('DOMContentLoaded', () => {
  requestAnimationFrame(() => {
    document.body.classList.add('page-visible');
  });

  /* Scroll reveal général */
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

  /* Barre de compétences : animée à l'apparition */
  const barObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); barObs.unobserve(e.target); }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.competence-item').forEach(el => barObs.observe(el));

  /* Scroll vers ancre si présente dans l'URL */
  const hash = window.location.hash;
  if (hash) {
    setTimeout(() => {
      const target = document.querySelector(hash);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 400);
  }

  /* Hero name : reveal au scroll */
  const heroName = document.querySelector('.hero-name');
  if (heroName) {
    heroName.classList.add('hero-name-hidden');
    const nameObs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          heroName.classList.add('hero-name-visible');
          nameObs.unobserve(heroName);
        }
      });
    }, { threshold: 0.2 });
    nameObs.observe(heroName);
  }

  /* Hero content : fade-out transparent en scrollant vers le haut */
  const heroSection = document.querySelector('.hero-section');
  if (heroSection) {
    const onScroll = () => {
      const rect = heroSection.getBoundingClientRect();
      const viewH = window.innerHeight;
      // Commence à disparaître quand le bas de la section approche du haut
      const scrolled = -rect.top; // positif quand on scrolle vers le bas
      const fadeStart = viewH * 0.15;
      const fadeEnd   = viewH * 0.65;
      if (scrolled <= fadeStart) {
        heroSection.style.opacity = '1';
      } else if (scrolled >= fadeEnd) {
        heroSection.style.opacity = '0';
      } else {
        const ratio = (scrolled - fadeStart) / (fadeEnd - fadeStart);
        heroSection.style.opacity = 1 - ratio;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
  }
});

/* 3. TRANSITION SORTIE */
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[data-link]');
  if (!link) return;
  const href = link.getAttribute('href');
  if (!href || href.startsWith('#') || href.startsWith('http') ||
      href.startsWith('mailto') || href.startsWith('tel')) return;

  const target = href.split('#')[0];
  const current = window.location.pathname.split('/').pop() || 'index.html';
  if (target === current) {
    const anchor = href.split('#')[1];
    if (anchor) { e.preventDefault(); document.getElementById(anchor)?.scrollIntoView({behavior:'smooth'}); }
    return;
  }
  e.preventDefault();
  document.body.classList.remove('page-visible');
  document.body.classList.add('page-exit');
  setTimeout(() => { window.location.href = href; }, 300);
});

/* 4. NAVBAR shadow */
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
}

/* 5. BURGER mobile */
function toggleMenu() {
  document.querySelector('.nav-links')?.classList.toggle('open');
}
document.addEventListener('click', (e) => {
  const links = document.querySelector('.nav-links');
  const burger = document.querySelector('.nav-burger');
  if (links?.classList.contains('open') &&
      !links.contains(e.target) && !burger?.contains(e.target)) {
    links.classList.remove('open');
  }
});
