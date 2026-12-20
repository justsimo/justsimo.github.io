// What CSS cannot do everywhere yet. All page text lives in the HTML.

const root = document.documentElement;
const bar = document.querySelector('.bar');
const progress = document.querySelector('.progress');
const heroProgress = document.querySelector('.hero__progress');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const nativeProgress = CSS.supports('animation-timeline: scroll()');

// 1. Bar rule, and the "% complete" counter where scroll-driven animations are missing
let queued = false;
function onScroll() {
  queued = false;
  bar.classList.toggle('is-scrolled', scrollY > 4);
  if (nativeProgress) return;
  const max = root.scrollHeight - innerHeight;
  const pct = max > 0 ? Math.min(100, Math.round((scrollY / max) * 100)) : 100;
  for (const el of document.querySelectorAll('.pct')) el.textContent = pct;
  progress.classList.toggle('is-visible', heroProgress.getBoundingClientRect().bottom < 0);
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

// 2. Current section in the menu
const links = new Map([...document.querySelectorAll('.menu a')].map((a) => [a.hash.slice(1), a]));
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    for (const a of links.values()) a.removeAttribute('aria-current');
    links.get(entry.target.id)?.setAttribute('aria-current', 'location');
  }
}, { rootMargin: '-40% 0px -55% 0px' });
for (const id of links.keys()) {
  const section = document.getElementById(id);
  if (section) observer.observe(section);
}

// 3. Phone menu: close after choosing a section
const menu = document.getElementById('menu');
menu.addEventListener('click', (event) => {
  if (event.target.closest('a') && menu.matches(':popover-open')) menu.hidePopover();
});

// 4. Restart: wipe the screen, go back to 0%, put focus on the headline
document.querySelector('[data-restart]')?.addEventListener('click', () => {
  const restart = () => {
    scrollTo({ top: 0, behavior: 'instant' });
    document.getElementById('hero-title').focus({ preventScroll: true });
  };
  if (!document.startViewTransition || reduceMotion.matches) restart();
  else document.startViewTransition(restart);
});
