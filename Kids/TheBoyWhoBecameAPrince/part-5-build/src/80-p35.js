/* =====================================================================
   PAGE 35 · beside it: one book becomes many
   The same sheet as before, come to life: one book, four people copying,
   sixteen books, and off they go to other cities. Everything ends in V35.
   ===================================================================== */

// To three places, for sizes and fading (f keeps only one, and they would jump)
const fineV35 = n => Math.round(n * 1000) / 1000;

const COLS_V35 = ['#a5483a', '#3f6e9a', '#c9962f', '#5e7f45'], DESKS_V35 = [110, 236, 362, 488];
// A closed book, its middle at (0,0)
function bookV35(w, col) { return rct(-w / 2, -w * .66, w, w * 1.32, col, 2, SEPIA, { rx: 2 }) + rct(w / 2 - w * .16, -w * .6, w * .16, w * 1.2, '#f7edd3', 1.2, SEPIA) + rct(-w * .24, -w * .34, w * .48, w * .24, '#f0d58a', 1.2, SEPIA); }
// Where the sixteen stand, and which city each one goes to
const SIXTEEN_V35 = DESKS_V35.flatMap((x, i) => [0, 1, 2, 3].map(j => ({ from: [x, 226], at: [x - 45 + j * 30, 312], col: COLS_V35[(i + j) % 4], city: j })));
const CITIES_V35 = [[108, 'dome'], [236, 'pagoda'], [364, 'temple'], [492, 'castle']];

function cityV35(kind) {
  let c = '';
  if (kind === 'dome') c = rct(-26, -18, 52, 18, '#d9c49a', 1.8, SEPIA) + pth('M-14 -18 C-20 -34 -6 -42 0 -46 C6 -42 20 -34 14 -18Z', '#5f9a84', 1.8, SEPIA);
  if (kind === 'pagoda') for (let i = 0; i < 3; i++) c += rct(-14 + i * 3, -14 - i * 16, 28 - i * 6, 14, '#e8dcc0', 1.6, SEPIA) + pth(`M${-24 + i * 4} ${-13 - i * 16} Q${-14 + i * 3} ${-15 - i * 16} ${-10 + i * 3} ${-21 - i * 16} L${10 - i * 3} ${-21 - i * 16} Q${14 - i * 3} ${-15 - i * 16} ${24 - i * 4} ${-13 - i * 16}Z`, '#7d8590', 1.6, SEPIA);
  if (kind === 'temple') for (let i = 0; i < 5; i++) c += rct(-24 + i * 4.4, -10 - i * 9, 48 - i * 8.8, 9, i % 2 ? '#d9c49a' : '#c08e5e', 1.6, SEPIA) + (i === 4 ? circ(0, -50, 5, GOLD, 1.6, SEPIA) : '');
  if (kind === 'castle') c = rct(-24, -20, 48, 20, '#d9c49a', 1.8, SEPIA) + rct(-8, -42, 16, 42, '#cdb585', 1.8, SEPIA) + pth('M-8 -42 v-6 h5 v6 M3 -42 v-6 h5 v6 M-24 -20 v-6 h6 v6 M18 -20 v-6 h6 v6', '#cdb585', 1.6, SEPIA);
  return c;
}
function vManyV35() {
  let s = vigSheet('One Book Becomes Many', 533, 32);
  // a scribe at his desk, with a pen on a page; w: the pen's wiggle is done
  // by turning the arm about his shoulder
  const scribe = (x, y, col, face, i) => g(`translate(${x},${y}) scale(${face},1)`, pth('M-24 24 C-24 -4 -14 -14 0 -14 C14 -14 20 0 22 24Z', col, 1.8, SEPIA) + circ(0, -25, 11, '#d8a274', 1.8, SEPIA) + circ(5, -24, 1.7, SEPIA, 0, 'none') + pth('M-13 -27 C-14 -44 12 -44 12 -28 C4 -32 -6 -32 -13 -27Z', '#f7edd3', 1.8, SEPIA) +
    pth('M8 24 L12 13 L36 13 L40 24Z', '#fffaf0', 1.6, SEPIA) + `<g class="arm${i}V35">${pth('M2 -4 L20 6', 'none', 6, SEPIA) + pth('M2 -4 L20 6', 'none', 3, col) + ln(18, 16, 29, -10, SEPIA, 2.2)}</g>`);
  s += note(340, 128, '1 book', 28) + note(56, 140, '4 people copy it', 26); s += `<g transform="translate(300,368)"><g class="sumV35">${note(0, 0, '16 books', 28, 'middle')}</g></g>`;
  DESKS_V35.forEach((x, i) => {
    s += `<g class="go${i}V35">${arrow(300 + (x - 300) * .2, 156, x + (300 - x) * .06, 176, 2)}</g>` + scribe(x, 226, COLS_V35[i], i < 2 ? 1 : -1, i);
    for (let j = 0; j < 4; j++) s += `<g class="lineV35">${ln(x, 258, x - 45 + j * 30, 292, SEPIA, 1.8)}</g>`;
  });
  for (const [x] of CITIES_V35) s += pth(`M${300 + (x - 300) * .42} 376 Q${300 + (x - 300) * .8} 380 ${x} 398`, 'none', 2.2, SEPIA, { 'stroke-dasharray': '7 6' });
  CITIES_V35.forEach(([x, kind], i) => { s += `<g transform="translate(${x},446)"><g class="city${i}V35">${cityV35(kind)}</g></g>`; });
  SIXTEEN_V35.forEach(b => { s += `<g class="bkV35" transform="translate(${b.at[0]},${b.at[1]})">${bookV35(23, b.col)}</g>`; });
  s += `<g transform="translate(300,118)"><g class="oneV35">${bookV35(40, COLS_V35[0])}</g></g>`;
  s += note(300, 474, 'and off to other cities', 26, 'middle');
  return `<g data-tap="manyV35" data-px="300" data-py="200">${rct(20, 16, 560, 468, 'transparent', 0, 'none')}${s}</g>`;
}
// The sixteen books jump back into the one; then four people scribble, and
// out they pop again, four from each desk; and off they fly to the cities.
function tapManyV35(c) {
  const svg = c.svg, ms = 7400, $ = q => svg.querySelector(`.${q}V35`), bk = svg.querySelectorAll('.bkV35'), lines = svg.querySelectorAll('.lineV35');
  const pen = [1400, 2700], out = 2700, fly = 4300;
  const ok = playV17(c, ms, 4200, t => {
    const end = t >= ms;
    setV17($('one'), { at: `scale(${fineV35(end ? 1 : keyV17(t, [[500, 1], [760, 1.45], [1000, 1]]))}) rotate(${f(end || t > 1000 ? 0 : Math.sin(t / 50) * 4 * keyV17(t, [[300, 0], [600, 1], [1000, 0]]))})` });
    DESKS_V35.forEach((x, i) => {
      setV17($(`go${i}`), { op: end ? 1 : fineV35(keyV17(t, [[150, 1], [450, 0], [1000 + i * 90, 0], [1200 + i * 90, 1]])) });
      const w = !end && t > pen[0] && t < pen[1] ? Math.sin(t / 48 + i) * 5 : 0;
      setV17($(`arm${i}`), { at: `translate(${f(w)},${f(Math.abs(w) * .3)})` });
    });
    lines.forEach((l, i) => setV17(l, { op: end ? 1 : fineV35(keyV17(t, [[150, 1], [450, 0], [out + (i % 4) * 130, 0], [out + 120 + (i % 4) * 130, 1]])) }));
    const hits = [0, 0, 0, 0];
    SIXTEEN_V35.forEach((b, i) => {
      const t0 = out + b.city * 130 + Math.floor(i / 4) * 40, tf = fly + Math.floor(i / 4) * 240 + b.city * 60, tb = 6500, [X, Y] = [CITIES_V35[b.city][0], 424];
      let p = b.at, k = 1, rot = 0;
      if (!end) {
        if (t < 620) { const q = keyV17(t, [[120 + i * 10, 0], [450 + i * 10, 1]]); p = [b.at[0] + (300 - b.at[0]) * q, b.at[1] + (118 - b.at[1]) * q - Math.sin(q * Math.PI) * 30]; k = 1 - q * .5; rot = q * 200; if (q >= 1) k = 0; }
        else if (t < t0) k = 0;
        else if (t < tf) { const q = Math.min(1, (t - t0) / 260); p = throwV17(t, t0, t0 + 260, b.from, b.at, 16); k = .3 + .7 * q; }
        else if (t < tb) { const q = Math.min(1, (t - tf) / 620); p = throwV17(t, tf, tf + 620, b.at, [X, Y], 34); k = 1 - q * .55; rot = q * 360; if (q >= 1) { k = 0; hits[b.city] = Math.max(hits[b.city], 1 - (t - tf - 620) / 300); } }
        else k = keyV17(t, [[tb, 0], [tb + 300, 1.15], [tb + 440, 1]]);
      }
      setV17(bk[i], { at: `translate(${f(p[0])},${f(p[1])}) rotate(${f(rot)}) scale(${fineV35(Math.max(.01, k))})`, op: k > .02 ? 1 : 0 });
    });
    setV17($('sum'), { op: end ? 1 : fineV35(keyV17(t, [[150, 1], [450, 0], [3350, 0], [3400, 1]])), at: `scale(${fineV35(end ? 1 : keyV17(t, [[3350, .6], [3520, 1.7], [3900, 1.5], [4200, 1]]))})` });
    for (let i = 0; i < 4; i++) setV17($(`city${i}`), { at: `scale(1,${fineV35(1 + (end ? 0 : hits[i]) * .22)})` });
  });
  if (!ok || reduceMotion.matches) return;
  c.later(() => c.pop(300, 318, 'scribble, scribble…', 40), 1450);
  c.later(() => c.pop(300, 318, 'whoosh!', 50), 4750);
}
