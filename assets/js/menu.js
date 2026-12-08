// Menu mobile, cabeçalho, animações de rolagem e contadores

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ===== Menu Mobile ===== */
const btn = document.getElementById('mobile-menu-button');
const menu = document.getElementById('mobile-menu');
const icon = document.getElementById('menu-icon');
const mobileLinks = document.querySelectorAll('.mobile-link');
let isMenuOpen = false;

const ICON_CLOSE = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>';
const ICON_OPEN = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>';

// Índice de cada link para a entrada em cascata
mobileLinks.forEach((link, i) => link.style.setProperty('--i', i));

function setMenu(open) {
    isMenuOpen = open;
    menu.classList.toggle('translate-x-full', !open);
    menu.classList.toggle('is-open', open);
    icon.innerHTML = open ? ICON_CLOSE : ICON_OPEN;
    icon.style.transform = open ? 'rotate(90deg)' : '';
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    // Impede a página de rolar por trás do menu aberto
    document.body.classList.toggle('overflow-hidden', open);
}

btn.addEventListener('click', () => setMenu(!isMenuOpen));
mobileLinks.forEach(link => link.addEventListener('click', () => setMenu(false)));

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isMenuOpen) setMenu(false);
});

window.matchMedia('(min-width: 1024px)').addEventListener('change', (e) => {
    if (e.matches && isMenuOpen) setMenu(false);
});

/* ===== Cabeçalho que encolhe + barra de progresso ===== */
const header = document.getElementById('site-header');
const progress = document.getElementById('scroll-progress');
let ticking = false;

function onScroll() {
    const y = window.scrollY;
    // Histerese evita o cabeçalho "piscar" perto do limite
    if (y > 60) header.classList.add('is-scrolled');
    else if (y < 20) header.classList.remove('is-scrolled');

    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(onScroll);
        ticking = true;
    }
}, { passive: true });
onScroll();

/* ===== Revelação dos elementos ao rolar ===== */
const revealEls = document.querySelectorAll('[data-reveal]');
revealEls.forEach(el => {
    if (el.dataset.delay) el.style.setProperty('--d', el.dataset.delay + 'ms');
});

if ('IntersectionObserver' in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => revealObserver.observe(el));
} else {
    revealEls.forEach(el => el.classList.add('is-visible'));
}

/* ===== Link ativo no menu conforme a seção visível ===== */
const navLinks = document.querySelectorAll('.nav-link');
if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id));
        });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(sec => navObserver.observe(sec));
}

/* ===== Contadores animados (ex.: 15+ anos) ===== */
document.querySelectorAll('[data-count]').forEach(el => {
    if (reduceMotion || !('IntersectionObserver' in window)) return;
    const target = Number(el.dataset.count);
    el.textContent = '0';

    const counterObserver = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        counterObserver.disconnect();
        const start = performance.now() + 700; // espera a entrada do hero
        const duration = 1600;
        const step = (now) => {
            const p = Math.min(Math.max((now - start) / duration, 0), 1);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(target * eased);
            if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    });
    counterObserver.observe(el);
});
