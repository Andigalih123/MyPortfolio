/* ════════════════════════════════════════
   MUHAMAD ANDI GALIH — Portfolio Scripts
   script.js
════════════════════════════════════════ */

/* ── Nav: scroll shadow ── */
const navEl = document.querySelector('nav');
window.addEventListener('scroll', () => {
  navEl.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

/* ── Hamburger menu ── */
const burger     = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

function openMenu() {
  mobileMenu.classList.add('open');
  burger.classList.add('open');
  burger.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}
function closeMenu() {
  mobileMenu.classList.remove('open');
  burger.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}
burger.addEventListener('click', () => {
  mobileMenu.classList.contains('open') ? closeMenu() : openMenu();
});

/* Close on ESC */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (mobileMenu.classList.contains('open')) closeMenu();
    if (lightbox.classList.contains('open')) closeLightbox();
  }
  if (e.key === 'ArrowRight') lbNav(1);
  if (e.key === 'ArrowLeft')  lbNav(-1);
});

/* ── Scroll reveal ── */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

/* ── Lightbox ── */
const lightbox  = document.getElementById('lightbox');
const lbImg     = document.getElementById('lightbox-img');
let lbImages    = [];
let lbIdx       = 0;

const groups = {
  banjir:   ['proj_banjir_p1.jpg','proj_banjir_p2.jpg','proj_banjir_p3.jpg','proj_banjir_p4.jpg','proj_banjir_p5.jpg'],
  telco:    ['proj_telco_p1.jpg','proj_telco_p2.jpg','proj_telco_p3.jpg','proj_telco_p4.jpg'],
  football: ['proj_football_p1.jpg','proj_football_p2.jpg'],
  ecomm:    ['Dashboard1.png','Dashboard2.png'],
};

function openLb(src, group) {
  lbImages = groups[group] || [src];
  lbIdx    = Math.max(0, lbImages.indexOf(src));
  lbImg.src = lbImages[lbIdx];
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
  /* reset so animation plays again next open */
  setTimeout(() => { lbImg.src = ''; }, 350);
}
function lbNav(dir) {
  if (!lightbox.classList.contains('open')) return;
  /* brief fade between images */
  lbImg.style.opacity = '0';
  lbImg.style.transform = dir > 0 ? 'scale(.92) translateX(-12px)' : 'scale(.92) translateX(12px)';
  setTimeout(() => {
    lbIdx = (lbIdx + dir + lbImages.length) % lbImages.length;
    lbImg.src = lbImages[lbIdx];
    lbImg.style.opacity = '1';
    lbImg.style.transform = 'scale(1) translateX(0)';
  }, 160);
}

/* Close on backdrop click */
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

/* Touch swipe for lightbox */
let touchStartX = 0;
lightbox.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
lightbox.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 50) lbNav(dx < 0 ? 1 : -1);
});

/* ── Active nav link on scroll ── */
const sections = document.querySelectorAll('section[id], div[id="hero"]');
const navAnchors = document.querySelectorAll('.nav-links a');

const activeObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navAnchors.forEach(a => a.classList.remove('active'));
      const link = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
      if (link) link.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => activeObs.observe(s));

/* ── Expose globals for inline onclick ── */
window.openLb        = openLb;
window.closeLightbox = closeLightbox;
window.lbNav         = lbNav;
window.closeMenu     = closeMenu;
