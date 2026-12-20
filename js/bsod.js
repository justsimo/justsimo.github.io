// Solo ciò che CSS non fa ancora ovunque. Il testo della pagina è tutto nell'HTML.
(() => {
  const nativeProgress = CSS.supports('animation-timeline: scroll()');
  const outs = document.querySelectorAll('[data-progress]');
  const fixed = document.querySelector('.progress-fixed');
  const bar = document.querySelector('.bar');
  const hero = document.querySelector('.hero-progress');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let ticking = false;

  // Fallback del contatore "% complete" dove le scroll-driven animations non ci sono
  const update = () => {
    if (!nativeProgress) {
      const max = document.documentElement.scrollHeight - innerHeight;
      const pct = max > 0 ? Math.min(100, Math.round((scrollY / max) * 100)) : 100;
      outs.forEach(o => { o.textContent = pct; });
      if (fixed && hero) fixed.style.opacity = hero.getBoundingClientRect().bottom < 0 ? 1 : 0;
    }
    bar && bar.classList.toggle('is-scrolled', scrollY > 8);
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update);
  update();

  // Voce di menu attiva
  const links = new Map([...document.querySelectorAll('.bar-nav a')].map(a => [a.hash.slice(1), a]));
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.removeAttribute('aria-current'));
      links.get(e.target.id)?.setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(s => io.observe(s));

  // Restart: View Transition che "cancella" lo schermo e riparte da 0%
  const restart = document.querySelector('[data-restart]');
  restart?.addEventListener('click', () => {
    const go = () => {
      scrollTo({ top: 0, behavior: 'instant' });
      document.querySelector('.hero-title')?.focus({ preventScroll: true });
    };
    if (!document.startViewTransition || reduce.matches) return go();
    document.startViewTransition(go);
  });
})();
