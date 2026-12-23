// The 420 squares. Every figure is an SVG in the page; this script flies the same squares from one to the next on a canvas.
// Without it, or with reduced motion or forced colours, the SVGs stay visible and still.
(() => {
  const N = 420, FLIP = 750, root = document.documentElement;
  const canvas = document.querySelector('.canvas'), ctx = canvas?.getContext('2d');
  if (!ctx) return;
  const calm = [matchMedia('(prefers-reduced-motion: reduce)'), matchMedia('(forced-colors: active)')];
  const still = () => calm.some(m => m.matches);

  // Fixed seed: the dance is the same on every visit
  let seed = 29;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const sq = Array.from({ length: N }, () => ({ a: rnd(), b: rnd(), turn: [0, 1, -1, 2][Math.floor(rnd() * 4)], bend: rnd() - .5 }));
  const order = sq.map((_, i) => i).sort((i, j) => sq[i].a - sq[j].a);
  const clamp = t => t < 0 ? 0 : t > 1 ? 1 : t;
  const ease = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;

  const cellsOf = svg => [...svg.querySelector('path').getAttribute('d').matchAll(/M([\d.]+) ([\d.]+)h([\d.]+)/g)].map(m => [+m[1], +m[2], +m[3]]);
  const pathOf = cells => cells.filter(c => c[2]).map(([x, y, s]) => `M${x} ${y}h${s}v${s}h-${s}z`).join('');
  const read = svg => {
    const { width: w, height: h } = svg.viewBox.baseVal, cells = cellsOf(svg), n = cells.length;
    const list = n === N ? cells : cells.map(c => [c, c[0] + c[1] * .25 + rnd() * 9]).sort((a, b) => a[1] - b[1]).map(c => c[0]);
    return { w, h, cells: sq.map((_, k) => list[n === N ? order[k] : Math.floor(k * n / N)]) };
  };

  // Ten years, one square a month: the current job gains a square every month since December 2026
  const extra = (new Date().getFullYear() - 2026) * 12 + new Date().getMonth() - 11;
  if (extra > 0) for (const svg of document.querySelectorAll('[data-growing]')) {
    const cells = cellsOf(svg), [x, y] = cells.at(-12);
    for (let i = 12; i < Math.min(12 + extra, 60); i++) cells.push([+(x + i % 12).toFixed(2), +(y + Math.floor(i / 12)).toFixed(2), .84]);
    svg.querySelector('path').setAttribute('d', pathOf(cells));
  }

  const all = [...document.querySelectorAll('[data-slot]')].map(el => {
    const svg = [...el.querySelectorAll('svg')], figures = svg.map(read);
    return { el, svg, figures, leave: +el.dataset.leave || .45, from: figures[0], to: figures[0], start: -1e9, photo: el.querySelector('img'), shown: 0 };
  });
  // On wide screens the four projects share one figure that changes; on narrow ones each has its own, above its text
  const stage = all.find(s => s.el.dataset.slot === 'projects'), wide = matchMedia('(min-width: 60rem)');
  const own = stage?.svg.map((v, i) => ({ el: v, svg: [v], figures: [stage.figures[i]], leave: stage.leave, from: stage.figures[i], to: stage.figures[i], start: -1e9, shown: 0 }));
  let slots;
  const arrange = () => { slots = all.flatMap(s => s === stage && !wide.matches ? own : [s]); };
  arrange();
  const texts = [...document.querySelectorAll('main h1, main h2, main h3, main p, main li b, main li span, main dt, main dd, main .button')];
  const screens = [...document.querySelectorAll('[data-screen]')];
  let W, H, spare, tall, dpr, ink, paper, queued = 0;

  const place = (s, f, k, o) => {
    const u = Math.min(s.r.width / f.w, s.r.height / f.h), c = f.cells[k];
    o.s = c[2] * u; o.x = s.r.left + (s.r.width - f.w * u) / 2 + c[0] * u + o.s / 2;
    o.y = s.r.top + (s.r.height - f.h * u) / 2 + c[1] * u + o.s / 2; o.row = c[1] / f.h; o.g = 0;
  };
  const between = (o, a, b, t, k, force) => {
    const z = sq[k], e = ease(clamp((t - z.b * .22 - b.row * .26) / .52)), dx = b.x - a.x, dy = b.y - a.y, bow = Math.sin(Math.PI * e) * z.bend * force;
    o.x = a.x + dx * e - dy * bow; o.y = a.y + dy * e + dx * bow; o.s = a.s + (b.s - a.s) * e; o.row = b.row; o.g = a.g + z.turn * Math.PI / 2 * e;
    return e > 0 && e < 1;
  };
  const C = {}, D = {};
  const inSlot = (o, s, k, now) => {
    const t = (now - s.start) / FLIP;
    if (t >= 1) { place(s, s.to, k, o); if (s.shown) o.s *= 1 - s.shown * clamp((.92 - o.row) / .22); return; }
    place(s, s.from, k, C); place(s, s.to, k, D);
    if (C.x === D.x && C.y === D.y && C.s === D.s && !s.shaken?.(k)) Object.assign(o, D); else between(o, C, D, t, k, .5);
  };

  const A = {}, B = {}, O = {};
  const draw = now => {
    queued = 0;
    // The canvas travels with the page, a little taller than the screen on both sides, so the squares also show behind a see-through toolbar
    const at = Math.max(0, Math.min(scrollY - spare, document.body.offsetHeight - tall)), up = at - scrollY;
    for (const s of slots) {
      s.r = s.el.getBoundingClientRect();
      if (s.photo) { s.shown = clamp((H * .6 - s.r.top - s.r.height / 2) / (H * .1)) * clamp((s.r.bottom - H * s.leave) / (H * .12)); s.photo.style.opacity = s.shown; }
    }
    // Which two figures are we between, and how far
    let i = 0, t = 0;
    for (let j = 0; j < slots.length - 1; j++) {
      const a = slots[j], b = slots[j + 1].r, end = b.top + b.height / 2 - H * .64, len = Math.min(Math.max(end - a.r.bottom + H * a.leave, H * .4), H * .8);
      if (end - len >= 0) { i = j; t = 0; break; }
      if (end > 0) { i = j; t = 1 - end / len; break; }
      i = j + 1; t = 0;
    }
    const a = slots[i], b = slots[i + 1];
    const near = texts.map(e => e.getBoundingClientRect()).filter(r => r.bottom > 0 && r.top < H && r.width);
    const blue = screens.map(e => e.getBoundingClientRect());
    const path = new Path2D();
    for (let k = 0; k < N; k++) {
      inSlot(A, a, k, now); let o = A;
      if (t > 0 && b) {
        inSlot(B, b, k, now); o = O;
        if (between(O, A, B, t, k, .45)) for (const r of near) {
          const d = Math.hypot(Math.max(r.left - o.x, o.x - r.right, 0), Math.max(r.top - o.y, o.y - r.bottom, 0));
          o.s *= clamp((d - o.s * .75) / 30);
        }
      }
      if (o.s < .3 || o.y < up - 60 || o.y > up + tall + 60) continue;
      const h = o.s / 2;
      if (Math.abs(o.g % (Math.PI / 2)) < .001) {
        const snap = v => Math.round(v * dpr) / dpr, x = snap(o.x - h), y = snap(o.y - h);
        path.rect(x, y, snap(o.x + h) - x, snap(o.y + h) - y);
      } else {
        const c = Math.cos(o.g) * h, s = Math.sin(o.g) * h;
        path.moveTo(o.x - c + s, o.y - s - c); path.lineTo(o.x + c + s, o.y + s - c); path.lineTo(o.x + c - s, o.y + s + c); path.lineTo(o.x - c - s, o.y - s + c); path.closePath();
      }
    }
    // Blue on paper, paper on blue, cut exactly where the section ends
    canvas.style.transform = `translateY(${at}px)`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, -up * dpr); ctx.clearRect(0, up, W, tall);
    const fill = (colour, outside) => {
      ctx.save(); ctx.beginPath(); if (outside) ctx.rect(0, up, W, tall);
      for (const r of blue) ctx.rect(r.left, r.top, r.width, r.height);
      ctx.clip('evenodd'); ctx.fillStyle = colour; ctx.fill(path); ctx.restore();
    };
    fill(ink, true); fill(paper, false);
    if (slots.some(s => now - s.start < FLIP)) ask();
  };
  const ask = () => { if (!queued) queued = requestAnimationFrame(draw); };
  const measure = () => {
    for (const s of slots) if ('layouts' in s.el.dataset) s.from = s.to = s.figures[s.svg.findIndex(v => getComputedStyle(v).display !== 'none')];
    W = root.clientWidth; H = innerHeight; dpr = Math.min(devicePixelRatio || 1, 2);
    spare = Math.round(H * .3); tall = Math.min(H + 2 * spare, document.body.offsetHeight); canvas.width = W * dpr; canvas.height = tall * dpr; canvas.style.height = `${tall}px`;
    const css = getComputedStyle(root); ink = css.getPropertyValue('--color-primary'); paper = css.getPropertyValue('--color-neutral'); ask();
  };
  const toggle = () => {
    const on = !still(); root.classList.toggle('alive', on);
    for (const s of slots) if (s.photo && !on) s.photo.style.opacity = '';
    if (on) { measure(); addEventListener('scroll', ask, { passive: true }); addEventListener('resize', measure); }
    else { removeEventListener('scroll', ask); removeEventListener('resize', measure); }
  };
  const flip = (s, f) => { if (s.to === f) return; s.from = s.to; s.to = f; s.start = performance.now(); if (!still()) ask(); };
  calm.forEach(m => m.addEventListener('change', toggle)); toggle();
  // The page changes height when the font arrives: the canvas must never be what keeps it long
  new ResizeObserver(() => { if (!still()) measure(); }).observe(document.body);

  // Projects, wide screens: the text being read chooses the figure
  if (stage) {
    const rows = [...document.querySelectorAll('[data-project]')];
    const pick = row => { const i = rows.indexOf(row); stage.svg.forEach((s, j) => s.classList.toggle('on', j === i)); flip(stage, stage.figures[i]); };
    const inside = new Set();
    let seen;
    const watch = () => {
      seen?.disconnect(); inside.clear(); arrange(); if (!still()) measure();
      if (!wide.matches) return;
      seen = new IntersectionObserver(seenNow => {
        for (const e of seenNow) inside[e.isIntersecting ? 'add' : 'delete'](e.target);
        const top = rows.findLast(r => inside.has(r)); if (top) pick(top);
      }, { rootMargin: '-62% 0px -37% 0px' });
      rows.forEach(r => seen.observe(r));
    };
    wide.addEventListener('change', watch); watch();
  }

  // Research: 420 examples in four shards. Forgetting 40 of them means retraining one shard, not four (the SISA method)
  const lab = all.find(s => s.el.dataset.slot === 'research');
  if (lab) {
    const button = document.querySelector('.forget'), status = document.querySelector('.status'), svg = lab.svg[0], every = cellsOf(svg), full = lab.figures[0], first = 105, last = 210;
    const gone = new Set(); while (gone.size < 40) gone.add(first + Math.floor(rnd() * 105));
    let r = first;
    const after = every.map((c, i) => i < first || i >= last ? c : gone.has(i) ? [c[0], 24, 0] : every[r++]);
    const less = { w: full.w, h: full.h, cells: sq.map((_, k) => after[order[k]]) };
    lab.shaken = k => order[k] >= first && order[k] < last;
    button.hidden = false;
    button.addEventListener('click', () => {
      const forget = lab.to === full;
      button.textContent = forget ? 'Put them back' : 'Forget 40 examples';
      status.textContent = forget ? 'Done. Shard 2 was retrained without them; shards 1, 3 and 4 never moved.' : 'All 420 examples are back in the training set.';
      svg.querySelector('path').setAttribute('d', pathOf(forget ? after : every));
      flip(lab, forget ? less : full);
    });
  }

  // Landing page of the QR code: the code you just scanned smiles back
  const scan = all.find(s => s.el.dataset.slot === 'scan');
  if (scan) {
    const smile = () => { scan.svg[0].classList.remove('on'); scan.svg[1].classList.add('on'); flip(scan, scan.figures[1]); };
    if (still()) smile(); else setTimeout(smile, 600);
  }
})();
