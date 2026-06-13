/**
 * app.js
 * MediWaste Guide — Multi-page SPA Router + App Logic
 *
 * Sections:
 *  1. Router — page navigation with animated transitions
 *  2. Navbar — active state, scroll shadow, hamburger menu
 *  3. Particles — floating hero background elements
 *  4. Scroll reveal — IntersectionObserver for .reveal / .reveal-group
 *  5. Stat counters — animated count-up on hero numbers
 *  6. Dispose page — category grid, ripple, detail panel
 *  7. Locations page — render + filter by type
 *  8. Init
 */

/* ─────────────────────────────────────────
   UTILITY
───────────────────────────────────────── */
function escHtml(str) {
  const el = document.createElement('div');
  el.textContent = str;
  return el.innerHTML;
}

/* ─────────────────────────────────────────
   1. ROUTER
───────────────────────────────────────── */
let currentPage = 'home';

function navigateTo(pageId) {
  if (pageId === currentPage) return;

  const outEl = document.getElementById('page-' + currentPage);
  const inEl  = document.getElementById('page-' + pageId);
  if (!inEl) return;

  /* Animate out */
  if (outEl) {
    outEl.classList.add('page-out');
    setTimeout(() => { outEl.classList.add('hidden'); outEl.classList.remove('page-out'); }, 220);
  }

  /* Animate in */
  setTimeout(() => {
    inEl.classList.remove('hidden');
    inEl.style.animation = 'none';
    inEl.offsetHeight; /* reflow */
    inEl.style.animation = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, 180);

  /* Update nav links */
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.dataset.page === pageId);
  });

  currentPage = pageId;

  /* Run page-specific setup */
  onPageEnter(pageId);

  /* Close mobile menu if open */
  closeMenu();
}

function onPageEnter(pageId) {
  /* Re-trigger scroll reveals on the new page */
  setTimeout(() => {
    initScrollReveal();
    if (pageId === 'home')      initParticles(), animateCounters();
    if (pageId === 'locations') revealLocCards();
  }, 200);
}

/* Intercept all [data-page] clicks globally */
document.addEventListener('click', e => {
  const trigger = e.target.closest('[data-page]');
  if (!trigger) return;
  e.preventDefault();
  navigateTo(trigger.dataset.page);
});

/* ─────────────────────────────────────────
   2. NAVBAR
───────────────────────────────────────── */
function initNavbar() {
  /* Scroll shadow */
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });

  /* Hamburger toggle */
  const hamburger = document.getElementById('navHamburger');
  const navLinks  = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
  });
}

function closeMenu() {
  document.getElementById('navLinks').classList.remove('open');
  document.getElementById('navHamburger').classList.remove('open');
  document.getElementById('navHamburger').setAttribute('aria-expanded', false);
}

/* ─────────────────────────────────────────
   3. PARTICLES
───────────────────────────────────────── */
let particlesInited = false;
function initParticles() {
  if (particlesInited) return;
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 14; i++) {
    const p = document.createElement('div');
    p.className = 'hero-particle';
    const size = Math.random() * 18 + 6;
    p.style.cssText = `
      width:${size}px;height:${size}px;
      left:${Math.random()*100}%;bottom:${Math.random()*30}px;
      opacity:${Math.random()*0.4+0.1};
      animation-duration:${Math.random()*6+6}s;
      animation-delay:${Math.random()*6}s;
    `;
    container.appendChild(p);
  }
  particlesInited = true;
}

/* ─────────────────────────────────────────
   4. SCROLL REVEAL
───────────────────────────────────────── */
let revealObserver = null;
function initScrollReveal() {
  if (revealObserver) revealObserver.disconnect();
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  /* Observe only within visible page */
  const activePage = document.getElementById('page-' + currentPage);
  if (!activePage) return;
  activePage.querySelectorAll('.reveal, .reveal-group, .myth-card').forEach(el => {
    revealObserver.observe(el);
  });
}

/* ─────────────────────────────────────────
   5. STAT COUNTERS
───────────────────────────────────────── */
function animateCounters() {
  const nums = document.querySelectorAll('.stat-num[data-target]');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || '';
      const duration = 1200;
      const t0 = performance.now();
      function tick(now) {
        const p = Math.min((now - t0) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(eased * target) + suffix;
        if (p < 1) { requestAnimationFrame(tick); }
        else { el.textContent = target + suffix; el.classList.add('counting'); setTimeout(() => el.classList.remove('counting'), 400); }
      }
      requestAnimationFrame(tick);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });
  nums.forEach(el => obs.observe(el));
}

/* ─────────────────────────────────────────
   6. DISPOSE PAGE
───────────────────────────────────────── */
function renderCategories() {
  const grid = document.getElementById('categoryGrid');
  if (!grid || grid.children.length > 0) return;

  grid.innerHTML = WASTE_CATEGORIES.map(cat => `
    <button class="cat-card" data-id="${escHtml(cat.id)}" aria-label="Select ${escHtml(cat.name)}">
      <span class="cat-icon" aria-hidden="true">${escHtml(cat.icon)}</span>
      <span class="cat-name">${escHtml(cat.name)}</span>
      <span class="cat-tag tag-${escHtml(cat.risk)}">${escHtml(cat.riskLabel)}</span>
    </button>
  `).join('');

  grid.querySelectorAll('.cat-card').forEach(btn => {
    btn.addEventListener('click', e => {
      createRipple(btn, e);
      handleCategorySelect(btn.dataset.id);
    });
  });
}

function createRipple(btn, e) {
  btn.querySelectorAll('.ripple-circle').forEach(r => r.remove());
  const rect = btn.getBoundingClientRect();
  const c = document.createElement('span');
  c.className = 'ripple-circle';
  c.style.left = (e.clientX - rect.left) + 'px';
  c.style.top  = (e.clientY - rect.top)  + 'px';
  btn.appendChild(c);
  c.addEventListener('animationend', () => c.remove());
}

function handleCategorySelect(id) {
  const cat = WASTE_CATEGORIES.find(c => c.id === id);
  if (!cat) return;

  document.querySelectorAll('.cat-card').forEach(b => b.classList.toggle('active', b.dataset.id === id));

  const section = document.getElementById('detail');
  const card    = document.getElementById('detailCard');

  card.style.animation = 'none';
  card.offsetHeight;
  card.style.animation = '';

  card.innerHTML = `
    <div class="detail-header">
      <span class="detail-icon" aria-hidden="true">${cat.icon}</span>
      <div class="detail-title-block">
        <h3>${escHtml(cat.name)}</h3>
        <p>${escHtml(cat.subtitle)}</p>
      </div>
    </div>
    <div class="detail-body">
      <div class="detail-block">
        <h4>How to dispose safely</h4>
        <ol class="steps-list">${cat.steps.map(s => `<li>${escHtml(s)}</li>`).join('')}</ol>
      </div>
      <div class="detail-block">
        <h4>Environmental &amp; Health Impact</h4>
        <ul class="impact-list">${cat.impacts.map(i => `<li>${i}</li>`).join('')}</ul>
      </div>
      ${cat.warning ? `<div class="warn-box"><strong>Warning:</strong> ${escHtml(cat.warning.replace(/^⚠️\s?/,''))}</div>` : ''}
    </div>
  `;

  section.classList.remove('hidden');
  setTimeout(() => section.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
}

/* ─────────────────────────────────────────
   7. LOCATIONS PAGE
───────────────────────────────────────── */
function renderLocations() {
  const grid = document.getElementById('locationsGrid');
  if (!grid || grid.children.length > 0) return;

  grid.innerHTML = DROP_LOCATIONS.map(loc => `
    <div class="loc-card" data-type="${escHtml(loc.type)}">
      <div class="loc-header">
        <span class="loc-name">${escHtml(loc.name)}</span>
        <span class="loc-type">${escHtml(loc.type)}</span>
      </div>
      <p class="loc-area">📍 ${escHtml(loc.area)}</p>
      <p class="loc-hours">🕒 ${escHtml(loc.hours)}</p>
      <p class="loc-hours" style="color:#555;font-weight:400;margin-top:0.2rem;">📞 ${escHtml(loc.phone)}</p>
      <div class="loc-accepts">${loc.accepts.map(t => `<span class="loc-tag">${escHtml(t)}</span>`).join('')}</div>
      <a class="loc-maps-btn" href="${escHtml(loc.mapsUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escHtml(loc.name)} in Google Maps">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 6-9 13-9 13S3 16 3 10a9 9 0 1 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
        Open in Google Maps
      </a>
    </div>
  `).join('');

  renderFilterButtons();
}

function renderFilterButtons() {
  const container = document.getElementById('locFilters');
  if (!container || container.children.length > 0) return;

  const types = ['All', ...new Set(DROP_LOCATIONS.map(l => l.type))];
  container.innerHTML = types.map(t => `
    <button class="loc-filter-btn ${t === 'All' ? 'active' : ''}" data-filter="${escHtml(t)}">${escHtml(t)}</button>
  `).join('');

  container.querySelectorAll('.loc-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('.loc-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterLocations(btn.dataset.filter);
    });
  });
}

function filterLocations(type) {
  document.querySelectorAll('.loc-card').forEach(card => {
    const show = type === 'All' || card.dataset.type === type;
    card.classList.toggle('hidden-card', !show);
  });
}

function revealLocCards() {
  const cards = document.querySelectorAll('.loc-card');
  cards.forEach((card, i) => {
    setTimeout(() => card.classList.add('visible'), 100 + i * 80);
  });
}

/* ─────────────────────────────────────────
   8. INIT
───────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  renderCategories();
  renderLocations();

  requestAnimationFrame(() => {
    initParticles();
    initScrollReveal();
    animateCounters();
  });
});
