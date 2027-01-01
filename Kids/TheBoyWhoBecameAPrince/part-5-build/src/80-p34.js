/* =====================================================================
   PAGE 34 · beside it: what zero can do
   One mango; then a zero walks up and stands beside the 1, and there are
   ten; then two zeros, and there are a hundred. The sheet says it all
   standing still too. Everything here ends in V34.
   ===================================================================== */

// To three places, for sizes and fading (f keeps only one, and they would jump)
const fineV34 = n => Math.round(n * 1000) / 1000;

const ZRED_V34 = '#b03a2c';
// The numbers' places: where each 1 stands, and its zeros after it
const ONES_V34 = [108, 256, 446], NUMY_V34 = 388, ZEROS_V34 = [[1, 290], [2, 480], [2, 514]];
// Every mango: [which number it belongs to, x, y, how big]
function mangoesV34() {
  const all = [[0, 108, 232, 3]];
  for (let i = 0; i < 10; i++) all.push([1, 212 + (i % 5) * 30, 226 + Math.floor(i / 5) * 34, .92]);
  for (let i = 0; i < 100; i++) all.push([2, 400 + (i % 10) * 17.4, 126 + Math.floor(i / 10) * 17.4, .52]);
  return all;
}
function mangoV34(k, leaf) {
  return pth('M-13 6 C-17 -3 -6 -13 4 -12 C14 -11 17 -1 11 4 C6 8 0 6 -4 9 C-8 12 -12 10 -13 6Z', '#eeb443', 1.8 / k, SEPIA) + pth('M4 -12 C14 -11 17 -1 11 4 C6 8 0 6 -4 9 C4 2 10 -4 4 -12Z', '#d9713a', 0, 'none', { opacity: .6 }) + (leaf ? ln(4, -12, 7, -18, SEPIA, 2 / k) + pth('M7 -16 C12 -24 22 -24 26 -18 C20 -12 12 -12 7 -16Z', '#7f9e54', 1.5 / k, SEPIA) : '');
}
// A zero, its foot at (0,0). step: undefined when it's only a number;
// while it walks it has two little legs, and it looks where it's going.
function zeroV34(step) {
  let s = '';
  if (step !== undefined) for (const m of [-1, 1]) { const sw = Math.sin(step) * 8 * m; s += pth(`M${m * 4} -4 L${f(m * 4 + sw)} 12 l-6 1`, 'none', 3.4, SEPIA); }
  s += ell(0, -23, 13, 21, 'none', 7.5, ZRED_V34);
  if (step !== undefined) s += circ(-16, -33, 4.6, '#fff', 1.6, SEPIA) + circ(-17.5, -33, 2, SEPIA, 0, 'none') + circ(-5, -33, 4.6, '#fff', 1.6, SEPIA) + circ(-6.5, -33, 2, SEPIA, 0, 'none');
  return s;
}
function vZeroV34() {
  let s = vigSheet('What Zero Can Do', 532, 34);
  mangoesV34().forEach(([, x, y, k], i) => { s += `<g class="mgV34" transform="translate(${f(x)},${f(y)}) scale(${k})">${mangoV34(k, i === 0)}</g>`; });
  for (const x of ONES_V34) s += pth(`M${x - 10} ${NUMY_V34 - 34} L${x + 3} ${NUMY_V34 - 44} L${x + 3} ${NUMY_V34}`, 'none', 7.5, SEPIA);
  s += `<g class="t1V34">${pth('M140 366 C166 346 204 346 228 362', 'none', 2.4, SEPIA) + arrowHead(228, 362, .7, 12, 2.4) + note(184, 334, '× 10', 27, 'middle')}</g>`;
  s += `<g class="t2V34">${pth('M322 366 C348 346 390 346 416 362', 'none', 2.4, SEPIA) + arrowHead(416, 362, .6, 12, 2.4) + note(364, 334, '× 10', 27, 'middle')}</g>`;
  ZEROS_V34.forEach(([, x]) => { s += `<g class="zV34" transform="translate(${x},${NUMY_V34})">${zeroV34()}</g>`; });
  s += note(300, 432, 'A zero on the end of a number', 26, 'middle') + note(300, 463, 'makes it ten times bigger.', 26, 'middle');
  return `<g data-tap="zeroV34" data-px="300" data-py="200">${rct(20, 16, 560, 468, 'transparent', 0, 'none')}${s}</g>`;
}
// The zeros walk off, and there are only ones. Then one comes back: ten.
// Then two come back: a hundred.
function tapZeroV34(c) {
  const svg = c.svg, ms = 7000, all = mangoesV34(), mg = svg.querySelectorAll('.mgV34'), zs = svg.querySelectorAll('.zV34');
  // when each zero is back in its place; they all walk at the same speed
  const home = [2800, 5000, 5000], ready = [0, 2850, 5050], speed = .42;
  const ok = playV17(c, ms, 6900, t => {
    const end = t >= ms;
    ZEROS_V34.forEach(([, x], i) => {
      const off = (t - 100) * speed, back = (home[i] - t) * speed, dx = end ? 0 : Math.max(0, Math.min(650 - x, off, t < 1100 ? off : back));
      // the first one has to jump over the last 1, both ways
      const over = i ? 0 : 66 * Math.max(0, 1 - Math.pow((x + dx - 444) / 62, 2));
      const walk = !end && dx > .5, land = end ? 0 : Math.max(0, Math.sin(Math.min(1, Math.max(0, (t - home[i]) / 260)) * Math.PI));
      // walking off it faces the other way
      setV17(zs[i], { html: zeroV34(walk ? dx / 7 : undefined), at: `translate(${f(x + dx)},${f(NUMY_V34 - (walk ? 11 + Math.abs(Math.sin(dx / 7)) * 4 : 0) - over - land * 10)}) scale(${walk && t < 1100 ? -1 : 1},1)` });
    });
    all.forEach(([n, x, y, k], i) => {
      if (!n) return;
      // the first mango of each heap stays, in the middle; the rest come
      // tumbling down when their zero is in its place
      const nth = n === 1 ? i - 1 : i - 11, first = nth === 0, mid = n === 1 ? [272, 238] : [478, 214];
      const leave = end ? 0 : keyV17(t, [[500, 0], [1000, 1], [ready[n], 1]]);
      const t0 = ready[n] + (n === 1 ? nth * 55 : Math.floor(nth / 10) * 90 + (nth % 10) * 9), q = end || t < 500 ? 1 : t < ready[n] ? 0 : Math.max(0, Math.min(1, (t - t0) / 330));
      if (first) {
        const m = t < ready[n] && !end ? leave : end ? 0 : 1 - q;
        const big = k + (1.9 - k) * m; setV17(mg[i], { html: mangoV34(Math.max(k, Math.round(big * 20) / 20)), at: `translate(${f(x + (mid[0] - x) * m)},${f(y + (mid[1] - y) * m)}) scale(${fineV34(big)})`, op: 1 });
      } else if (t < ready[n] && !end) setV17(mg[i], { at: `translate(${f(x)},${f(y)}) scale(${fineV34(Math.max(.01, k * (1 - leave)))})`, op: leave > .97 ? 0 : 1 });
      else { const drop = (1 - q * q) * (n === 1 ? 110 : 54) - Math.sin(q * Math.PI) * 6; setV17(mg[i], { at: `translate(${f(x)},${f(y - drop)}) scale(${k})`, op: q > 0 ? 1 : 0 }); }
    });
    setV17(svg.querySelector('.t1V34'), { op: end ? 1 : fineV34(keyV17(t, [[300, 1], [700, 0], [2500, 0], [2850, 1]])) });
    setV17(svg.querySelector('.t2V34'), { op: end ? 1 : fineV34(keyV17(t, [[300, 1], [700, 0], [4700, 0], [5050, 1]])) });
  });
  if (!ok || reduceMotion.matches) return;
  c.later(() => c.pop(500, 330, 'bye!', 44), 620);
  c.later(() => c.pop(272, 176, 'ten!', 50), 2900);
  c.later(() => c.pop(262, 160, 'a hundred!', 52), 5300);
}
