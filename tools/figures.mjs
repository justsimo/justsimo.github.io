// Draws every figure of the site as squares. Each figure is a list of [x, y, side] cells on a w×h grid, never more than 420.
// Run `node tools/figures.mjs` after a change: it rewrites the <path> of every <svg data-figure="…"> in the HTML pages.
import fs from 'node:fs';
const N = 420;
const qr = () => { const m = fs.readFileSync(new URL('./qr.txt', import.meta.url), 'utf8').trim().split('\n').map(r => [...r].map(c => c === '#'));
  for (const [a, b] of [[0,0],[22,0],[0,22]]) for (const [x, y] of [[0,0],[6,0],[0,6],[6,6]]) m[b+y][a+x] = true;
  const c = []; m.forEach((r, y) => r.forEach((v, x) => v && c.push([x, y, 1]))); return { w: 29, h: 29, c }; };
const da = (w, h, f) => { const c = []; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const s = f(x, y); if (s) c.push([x, y, s === true ? 1 : s]); } return { w, h, c }; };
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const seg = (x, y, x1, y1, x2, y2) => { const dx = x2-x1, dy = y2-y1, t = Math.max(0, Math.min(1, ((x-x1)*dx+(y-y1)*dy)/(dx*dx+dy*dy))); return Math.hypot(x-x1-t*dx, y-y1-t*dy); };
const arte = s => { const r = s.trim().split('\n').map(x => x.trim()); return da(Math.max(...r.map(x => x.length)), r.length, (x, y) => r[y][x] === '#'); };

const smile = da(24, 24, (x, y) => (x >= 1 && x <= 5 && ((y >= 4 && y <= 8) || (y >= 15 && y <= 19)))
  || (() => { const d = Math.hypot((x - 3), (y - 11.5) * 0.98); return d > 13.2 && d < 18.4 && x > 11; })());

const mcd = da(25, 25, (x, y) => gcd(x + 1, y + 1) === 1);

const traliccio = da(33, 33, (x, y) => {
  const L = [[16,1,10,31],[16,1,22,31],[6,8,26,8],[4,14,28,14],[6,8,16,4],[26,8,16,4],[4,14,15,11],[28,14,17,11],
    [14.4,9,19.4,18],[17.6,9,12.6,18],[12.6,18,21.2,27],[19.4,18,10.8,27]];
  if (L.some(l => seg(x, y, ...l) < 0.62)) return true;
  const cavo = (x0, y0, x1, y1, s) => { if (x < Math.min(x0,x1) || x > Math.max(x0,x1)) return false; const t = (x-x0)/(x1-x0); return Math.abs(y - (y0+(y1-y0)*t + s*4*t*(1-t))) < 0.6; };
  return cavo(6,9,0,12,.6) || cavo(4,15,0,18,.4) || cavo(26,9,32,12,.6) || cavo(28,15,32,18,.4);
});

const campo = da(33, 25, (x, y) => { // metà campo vista dall'alto, porta in alto
  if (y === 1 || y === 24 || x === 0 || x === 32) return y >= 1;
  if (y === 0) return x >= 13 && x <= 19;
  if ((x === 6 || x === 26) && y <= 11) return true; if (y === 11 && x >= 6 && x <= 26) return true;
  if ((x === 11 || x === 21) && y <= 5) return true; if (y === 5 && x >= 11 && x <= 21) return true;
  if (x === 16 && y === 8) return true;
  const d = Math.hypot(x - 16, y - 8); if (y > 11 && d > 5.5 && d < 6.5) return true;
  const e = Math.hypot(x - 16, y - 24); return e > 5.5 && e < 6.5;
});

const fumetti = da(33, 27, (x, y) => {
  const box = (x0, y0, x1, y1) => x >= x0 && x <= x1 && y >= y0 && y <= y1;
  const a = box(1,1,20,12) && !((x===1||x===20)&&(y===1||y===12)), ta = (box(4,13,7,13) || box(4,14,6,14) || box(4,15,5,15) || box(4,16,4,16));
  const righeA = (y===4 && x>=4 && x<=17) || (y===6 && x>=4 && x<=14) || (y===8 && x>=4 && x<=16);
  const b = box(12,16,31,24) && !((x===12||x===31)&&(y===16||y===24)), bordo = b && (x<=12||x>=31||y<=16||y>=24);
  const tb = box(26,25,28,25) || box(27,26,28,26);
  const righeB = (y===19 && x>=15 && x<=28) || (y===21 && x>=15 && x<=24);
  return (a && !righeA) || ta || bordo || tb || (b && righeB);
});

// Quattro disegni piccoli, insieme: ognuno al massimo 105 quadrati
const piccoli = [arte(`
  .....#####.....
  .....#####.....
  .....#####.....
  .....#####.....
  ...#...#...#...
  ..#....#....#..
  .#.....#.....#.
  ###...###...###
  #.#...#.#...#.#
  ###...###...###`), arte(`
  ......#####....
  #....########..
  ##..######.###.
  #############..
  .##########....
  #############..
  ##..##########.
  #....########..
  ......#####....`), arte(`
  ...##..........
  ...##..........
  ...##..........
  ...##....#...#.
  ..####...#...#.
  .######..#####.
  .######..#####.
  .......   .###..
  .######...###..
  .######....#...
  .######....#...
  .######....#...
  .######..#####.`.replace(/\.{7} +/, '..........')), arte(`
  .......#.......
  ....#######....
  ..####.#.####..
  .####..#..####.
  .###...#...###.
  ####...#...####
  ##.#.#.#.#.#.##
  .......#.......
  .......#.......
  .......#.......
  .......#.......
  .......#.......
  #.#.#.#.#.#.#.#`)];
const quattro = (col, vuoto, testo) => { const c = [], alto = 13, righe = 4 / col;
  piccoli.forEach((f, i) => f.c.forEach(([x, y]) => c.push([(i % col) * (15 + vuoto) + x, Math.floor(i / col) * (alto + testo) + y + alto - f.h, 1])));
  return { w: col * 15 + (col - 1) * vuoto, h: righe * alto + (righe - 1) * testo, c }; };
const quattroL = quattro(4, 6, 0), quattroS = quattro(2, 4, 26);
const triste = da(24, 24, (x, y) => (x >= 1 && x <= 5 && ((y >= 4 && y <= 8) || (y >= 15 && y <= 19))) || (() => { const d = Math.hypot(x - 27, (y - 11.5) * .98); return d > 13.2 && d < 18.4 && x < 20; })());

const frammenti = (() => { const c = []; for (let k = 0; k < 4; k++) for (let y = 0; y < 15; y++) for (let x = 0; x < 7; x++) c.push([k * 8.4 + x, y, .78]); return { w: 32.2, h: 15, c }; })();

// Un quadrato = un mese, una riga = un anno. Date dal sito originale (AURORA: sei anni, dal testo originale).
const voci = [['BSc, Computer Engineering', '2016-09', '2021-04'], ['AURORA Student Association', '2019-01', '2024-12'], ['Full-stack diploma, Start2Impact', '2020-05', '2021-05'],
  ['Web developer intern, Fisima', '2021-02', '2021-07'], ['MSc, AI and Machine Learning', '2021-09', '2025-12'], ['Digital Civil Service', '2022-12', '2023-12'],
  ['University tutor', '2023-06', '2024-06'], ['Engineer, NTT DATA Gov & Tech', '2026-01', '2026-12']];
const mese = s => { const [a, m] = s.split('-').map(Number); return a * 12 + m; };
const anni = (col, vuoto, testa) => { const c = [], pos = []; let y = 0; const righe = Math.ceil(voci.length / col);
  for (let r = 0; r < righe; r++) { let alto = 0; for (let k = 0; k < col; k++) { const v = voci[r * col + k]; const x = k * (12 + vuoto), n = mese(v[2]) - mese(v[1]) + 1; pos.push([x, y]);
      for (let i = 0; i < n; i++) c.push([x + i % 12, y + testa + Math.floor(i / 12), .84]); alto = Math.max(alto, Math.ceil(n / 12)); } y += testa + alto + 1.5; }
  return { w: col * 12 + (col - 1) * vuoto, h: y - 1.5, c, pos }; };
const anniL = anni(4, 3, 4), anniS = anni(2, 2, 5);
const ritratto = { w: 20, h: 21, c: JSON.parse(fs.readFileSync(new URL('./portrait.json', import.meta.url))).map(([x, y, s]) => [x + (1 - s) / 2, y + (1 - s) / 2, s]) };

const F = { qr: qr(), smile, triste, frammenti, mcd, traliccio, fumetti, campo, quattroL, quattroS, anniL, anniS, ritratto };
const r = v => +v.toFixed(2), d = f => f.c.map(([x, y, s]) => `M${r(x)} ${r(y)}h${r(s)}v${r(s)}h-${r(s)}z`).join('');
for (const [k, f] of Object.entries(F)) if (f.c.length > N) throw new Error(`${k}: ${f.c.length} squares, the QR code only has ${N}`);
for (const pagina of ['index.html', 'scan.html', '404.html']) {
  const file = new URL('../' + pagina, import.meta.url);
  const html = fs.readFileSync(file, 'utf8').replace(/(<svg[^>]*data-figure="(\w+)"[^>]*?)( viewBox="[^"]*")?>(<path[^>]*>)?/g,
    (_, a, k) => `${a} viewBox="0 0 ${F[k].w} ${F[k].h}"><path d="${d(F[k])}"/>`);
  fs.writeFileSync(file, html);
}
// Positions of the labels over the timeline and the four small projects, if the grid changes: node tools/figures.mjs --labels
if (process.argv.includes('--labels')) voci.forEach(([n], i) => console.log(n, ...[anniL, anniS].flatMap(f => f.pos[i].map((v, k) => r(v / [f.w, f.h][k] * 100) + '%'))));
