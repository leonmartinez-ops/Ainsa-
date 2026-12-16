const ROOT = document.documentElement.dataset.root || '';

const nav = [
  ['INICIO', '/'],
  ['NOSOTROS', '/empresa/'],
  ['PRODUCTOS', '/productos/'],
  ['CONTACTO', '/contacto/']
];

const resolve = (path) => `${ROOT}${path.replace(/^\//, '')}`;
const current = window.location.pathname;

const header = document.querySelector('[data-site-header]');
if (header) {
  header.innerHTML = `
    <header class="site-header" data-header>
      <a class="brand" href="${resolve('index.html')}" aria-label="AINSA, inicio">
        <img src="${resolve('assets/logos/ainsa-blanco.png')}" alt="AINSA — Abastecedora Industrial Naher">
      </a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-menu">
        <span></span><span></span><span></span><span class="sr-only">Abrir menú</span>
      </button>
      <nav id="site-menu" class="site-nav" aria-label="Navegación principal">
        ${nav.map(([label, path]) => `<a href="${path === '/empresa/' ? path : resolve(path)}" ${current === path || (path !== '/' && current.startsWith(path)) ? 'aria-current="page"' : ''}>${label}</a>`).join('')}
        <a class="nav-quote" href="https://wa.me/528114982892?text=Hola%20AINSA%2C%20quisiera%20solicitar%20una%20cotizaci%C3%B3n." target="_blank" rel="noopener">COTIZAR</a>
      </nav>
      <span class="header-scroll-progress" data-header-progress aria-hidden="true"></span>
    </header>`;
}

const footer = document.querySelector('[data-site-footer]');
if (footer) {
  footer.innerHTML = `
    <footer class="site-footer">
      <div class="footer-grid shell">
        <div class="footer-brand">
          <img src="${resolve('assets/logos/ainsa-blanco.png')}" alt="AINSA">
          <p>Materiales que impulsan grandes ideas.</p>
        </div>
        <div><h2>Navegación</h2><a href="${resolve('index.html')}">Inicio</a><a href="/empresa/">Nosotros</a><a href="${resolve('productos/')}">Productos</a></div>
        <div><h2>Contacto</h2><a href="tel:+528111687679">81 1168 7679</a><a href="tel:+528111687680">81 1168 7680</a><a href="tel:+528111687387">81 1168 7387</a><a href="tel:+528111689860">81 11 689860</a><a href="https://wa.me/528114982892" target="_blank" rel="noopener">WhatsApp: 81 1498 2892</a><a href="mailto:contacto@ainsa-mx.com">contacto@ainsa-mx.com</a></div>
        <div><h2>Dirección</h2><a href="https://maps.app.goo.gl/PdrwyqY3MYTCWKSQ9" target="_blank" rel="noopener">Altamisa No. 1001, Bodega 11<br>Barrio Estrella Norte y Sur<br>Monterrey, N.L. C.P. 64102</a></div>
      </div>
      <div class="footer-base shell"><span>© <span data-year></span> AINSA. Todos los derechos reservados.</span><span>Abastecedora Industrial Naher, S.A. de C.V.</span></div>
    </footer>`;
}

document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

document.body.insertAdjacentHTML('beforeend', `<a class="mobile-quote" href="https://wa.me/528114982892?text=Hola%20AINSA%2C%20necesito%20cotizar%20material." target="_blank" rel="noopener" aria-label="Cotizar material por WhatsApp">Cotizar por WhatsApp</a>`);

const menu = document.querySelector('.menu-toggle');
menu?.addEventListener('click', () => {
  const open = document.body.classList.toggle('menu-open');
  menu.setAttribute('aria-expanded', String(open));
});

const fixedHeader = header?.querySelector('[data-header]');
const headerProgress = fixedHeader?.querySelector('[data-header-progress]');
if (fixedHeader && headerProgress) {
  let headerFrame = 0;
  const paintHeader = () => {
    headerFrame = 0;
    const page = document.scrollingElement || document.documentElement;
    const available = page.scrollHeight - page.clientHeight;
    const y = page.scrollTop;
    const fraction = available > 0 ? Math.min(1, Math.max(0, y / available)) : 0;
    fixedHeader.classList.toggle('scrolled', y > 24);
    headerProgress.style.transform = `scaleX(${fraction})`;
  };
  const queueHeader = () => {
    if (!headerFrame) headerFrame = requestAnimationFrame(paintHeader);
  };
  window.addEventListener('scroll', queueHeader, {passive:true});
  window.addEventListener('resize', queueHeader, {passive:true});
  window.addEventListener('pageshow', queueHeader);
  window.addEventListener('load', queueHeader, {once:true});
  if ('ResizeObserver' in window) {
    const headerLayoutObserver = new ResizeObserver(queueHeader);
    headerLayoutObserver.observe(document.body);
  }
  queueHeader();
}

// Content remains visible without scripts; observers only add a gentle entrance.
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const revealTargets = document.querySelectorAll('[data-reveal], .material-card, .specialty-card, .value-list > span');
if ('IntersectionObserver' in window && !motionPreference.matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('motion-entered', 'is-visible');
      observer.unobserve(entry.target);
    }
  }), {threshold: .08});
  revealTargets.forEach((el, i) => {
    el.style.setProperty('--entrance-delay', `${(i % 3) * 55}ms`);
    observer.observe(el);
  });
}

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion && !matchMedia('(max-width: 760px)').matches) {
  const layers = document.querySelectorAll('[data-parallax]');
  const planes = document.querySelectorAll('[data-parallax-plane]');
  let ticking = false;
  const update = () => {
    layers.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < innerHeight) el.style.transform = `translate3d(0, ${Math.round(rect.top * -.045)}px, 0) scale(1.06)`;
    });
    planes.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < innerHeight) el.style.transform = `translate3d(0, ${Math.round(rect.top * -.018)}px, 0)`;
    });
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, {passive:true});
}

const search = document.querySelector('[data-product-search]');
const areaFilter = document.querySelector('[data-product-area]');
const normalizeSearch = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const applyProductFilter = () => {
  if (!search) return;
  const term = normalizeSearch(search.value.trim());
  let count = 0;
  document.querySelectorAll('[data-search-item]').forEach(card => {
    const matches = normalizeSearch(card.textContent).includes(term) && (!areaFilter || areaFilter.value === 'todos' || card.dataset.category === areaFilter.value);
    card.hidden = !matches;
    if (matches) count++;
  });
  const status = document.querySelector('[data-result-count]');
  if (status) status.textContent = `${count} ${count === 1 ? 'producto encontrado' : 'productos encontrados'}`;
  const empty = document.querySelector('[data-search-empty]');
  if (empty) empty.hidden = count > 0;
};
search?.addEventListener('input', applyProductFilter);
areaFilter?.addEventListener('change', applyProductFilter);
document.querySelector('[data-clear-search]')?.addEventListener('click', () => {
  search.value = ''; if (areaFilter) areaFilter.value = 'todos'; applyProductFilter(); search.focus();
});
const closeMenu = () => { document.body.classList.remove('menu-open'); menu?.setAttribute('aria-expanded','false'); };
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeMenu(); });
document.querySelectorAll('.site-nav a').forEach(a => a.addEventListener('click', closeMenu));
window.addEventListener('pageshow', closeMenu);

// Page navigation stays native. Cross-document dissolves are defined in CSS.
// No click interception, opacity reset, or artificial navigation delay.

// Home photographic hero slider
(() => {
  const hero = document.querySelector('[data-hero-slider]');
  if (!hero) return;
  const slides = Array.from(hero.querySelectorAll('[data-hero-slide]'));
  const dots = Array.from(hero.querySelectorAll('[data-hero-dot]'));
  const copy = hero.querySelector('.hero-copy');
  if (slides.length < 2) return;
  let active = 0;
  let timer = null;
  let manual = false;
  const show = (index) => {
    active = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle('is-active', i === active));
    const showingLogos = slides[active].classList.contains('hero-logo-collage');
    hero.classList.toggle('is-logo-slide', showingLogos);
    if (copy) {
      copy.inert = showingLogos;
      copy.setAttribute('aria-hidden', String(showingLogos));
    }
    dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === active);
      dot.setAttribute('aria-current', i === active ? 'true' : 'false');
    });
  };
  const motion = typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)') : {matches:false};
  const start = () => {
    if (timer) clearInterval(timer);
    if (motion.matches || manual || hero.matches(':hover, :focus-within')) return;
    timer = setInterval(() => show(active + 1), 5500);
  };
  dots.forEach((dot, i) => dot.addEventListener('click', () => {
    manual = true;
    show(i);
    start();
  }));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (timer) clearInterval(timer);
    } else {
      start();
    }
  });
  for (const event of ['pointerenter','pointerleave','focusin','focusout']) hero.addEventListener(event, () => requestAnimationFrame(start));
  motion.addEventListener?.('change', start);
  show(0);
  start();
})();

// Subtle scroll depth for supplier marquee and catalog layers
(() => {
  if (window.matchMedia('(max-width: 760px)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const provider = document.querySelector('.provider-section');
  const catalog = document.querySelector('.catalog-clean');
  let ticking = false;
  const renderDepth = () => {
    const vh = window.innerHeight || 1;
    if (provider) {
      const r = provider.getBoundingClientRect();
      const p = Math.max(-1, Math.min(1, (r.top + r.height * .5 - vh * .5) / vh));
      provider.style.setProperty('--provider-parallax', (p * -30).toFixed(1) + 'px');
    }
    if (catalog) {
      const r = catalog.getBoundingClientRect();
      const p = Math.max(-1, Math.min(1, (r.top + r.height * .5 - vh * .5) / vh));
      catalog.style.setProperty('--catalog-copy-parallax', (p * -10).toFixed(1) + 'px');
      catalog.style.setProperty('--catalog-motion-parallax', '0px');
      catalog.style.setProperty('--catalog-image-parallax', (p * 32).toFixed(1) + 'px');
    }
    ticking = false;
  };
  const requestDepth = () => {
    if (!ticking) { requestAnimationFrame(renderDepth); ticking = true; }
  };
  addEventListener('scroll', requestDepth, {passive:true});
  addEventListener('resize', requestDepth);
  renderDepth();
})();

// Keep existing bookmarked product links usable inside the area disclosures.
(() => {
  const revealLinkedProduct = () => {
    if (!location.hash) return;
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const target = document.getElementById(id);
    if (!target) return;
    let parent = target.parentElement;
    let opened = false;
    while (parent) {
      if (parent.tagName === 'DETAILS' && !parent.open) { parent.open = true; opened = true; }
      parent = parent.parentElement;
    }
    if (opened) requestAnimationFrame(() => target.scrollIntoView({block:'start', behavior:'instant'}));
  };
  addEventListener('hashchange', revealLinkedProduct);
  revealLinkedProduct();
})();
