// Contatore "% complete" legato allo scroll + stato della barra.
(() => {
  const outs = document.querySelectorAll('[data-progress]');
  const fixed = document.querySelector('.progress-fixed');
  const bar = document.querySelector('.bar');
  const hero = document.querySelector('.hero-progress');
  let ticking = false;

  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const pct = max > 0 ? Math.min(100, Math.round((scrollY / max) * 100)) : 100;
    outs.forEach(o => { o.textContent = pct; });
    const heroGone = hero ? hero.getBoundingClientRect().bottom < 0 : true;
    fixed && fixed.classList.toggle('is-visible', heroGone);
    bar && bar.classList.toggle('is-scrolled', scrollY > 8);
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update);
  update();

  // Evidenzia la voce di menu della sezione visibile
  const links = new Map([...document.querySelectorAll('.bar-nav a')].map(a => [a.hash.slice(1), a]));
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.removeAttribute('aria-current'));
      links.get(e.target.id)?.setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(s => io.observe(s));
})();
