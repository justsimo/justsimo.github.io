// justsimo: tre comportamenti piccoli. Il sito funziona completo anche senza questo file.

// 1. Il menu a comparsa (popover) si chiude quando si sceglie una sezione.
const menu = document.getElementById('menu');
menu?.addEventListener('click', (e) => {
  if (e.target.closest('a') && menu.matches(':popover-open')) menu.hidePopover();
});

// 2. La fase nell'intestazione ("04 / 08 · Research") segue la sezione al centro dello schermo.
const ph = document.querySelector('[data-ph]');
const phn = document.querySelector('[data-phn]');
if (ph && phn) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const [n, name] = e.target.dataset.phase.split('|');
      ph.textContent = n;
      phn.textContent = name;
    }
  }, { rootMargin: '-50% 0px -50% 0px' });
  document.querySelectorAll('[data-phase]').forEach((s) => io.observe(s));
}

// 3. Gli stop code si "decifrano" quando entrano nello schermo. Il testo vero è già nell'HTML;
//    con la riduzione del movimento non succede nulla.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const decode = (el) => {
    const final = el.textContent;
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / 700);
      const fixed = Math.floor(final.length * k);
      el.textContent = [...final].map((c, i) => (i < fixed || !/[A-Z0-9]/.test(c) ? c : chars[(Math.random() * chars.length) | 0])).join('');
      if (k < 1) requestAnimationFrame(step);
      else el.textContent = final;
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { decode(e.target); io.unobserve(e.target); }
  }, { threshold: 1 });
  document.querySelectorAll('[data-decode]').forEach((el) => io.observe(el));
}
