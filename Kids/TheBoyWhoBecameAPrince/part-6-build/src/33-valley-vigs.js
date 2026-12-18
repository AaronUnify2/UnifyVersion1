/* =====================================================================
   PART SIX · THE SECOND PICTURES FOR PAGES 14 AND 15
   ===================================================================== */

/* ---------- page 14: where the rain goes now ---------- */
// The mountain cut away from the side, its planted slope on the left
// running down to the valley floor on the right. Rain falls on the slope
// and soaks in; dotted arrows creep slowly down through the ground under
// it; at the slope's foot the water comes out as a spring, which feeds the
// creek running past the wheat, long after the rain has gone (the sun is
// out over the valley). Part Four's page 14 has the sponge (with trees the
// rain soaks in); this is where it goes next.
// The ground's surface, from the top of the slope to the valley.
const SURF614 = [[22, 146], [80, 160], [140, 186], [200, 220], [260, 258], [320, 298], [374, 330], [410, 344], [450, 350], [520, 352], [586, 350]];
const surfY614 = x => {
  for (let i = 1; i < SURF614.length; i++) if (x <= SURF614[i][0]) { const [x0, y0] = SURF614[i - 1], [x1, y1] = SURF614[i]; return y0 + (y1 - y0) * (x - x0) / (x1 - x0); }
  return SURF614[SURF614.length - 1][1];
};
function p6Vig14() {
  let s = vigSheet('Where the Rain Goes Now', 614, 30);
  // the rain cloud over the top of the slope, clear of the title
  s += rainCloud4(110, 124, 130, 0);
  // everything else drawn 16 lower, below the cloud
  let b = '';
  const top = smooth(SURF614), soilD = 34;
  // the ground, cut away: the soil under the surface, the deeper ground
  // under that, light enough to write on
  b += pth(`${top} L586 418 L22 418Z`, '#ecdcb6', 1.6, SEPIA);
  b += pth(`${top} L586 ${350 + soilD} ${smooth(SURF614.slice().reverse().map(([x, y]) => [x, y + soilD])).replace(/^M/, 'L')}Z`, '#cfa878', 0, 'none');
  { const r = rng(6146); let d = ''; for (let i = 0; i < 70; i++) { const x = 30 + r() * 550, y = surfY614(x) + 5 + r() * (soilD - 8); d += `M${f(x)} ${f(y)}h1.6`; } b += pth(d, 'none', 2.4, '#8a6440'); }
  b += pth(smooth(SURF614.map(([x, y]) => [x, y + soilD])), 'none', 1.4, '#a8845a', { 'stroke-dasharray': '6 5' });
  // the planted slope: grass, young firs; the field and the creek below
  b += pth(top, 'none', 5, '#7fae4e') + pth(top, 'none', 1.6, SEPIA);
  for (const [x, h] of [[52, 34], [104, 40], [158, 44], [214, 40], [272, 46], [330, 36]]) b += littleFir6(x, surfY614(x) + 2, h);
  for (let x = 470; x < 580; x += 7) b += ln(x, 352, x + 1, 336, '#c49a3c', 1.4) + ell(x + 1, 334, 2, 5, '#e0b448', .8, '#9a6e22');
  // the rain on the slope, soaking in
  { let d = ''; for (let i = 0; i < 16; i++) { const x = 76 + i * 12, y0 = 146 + (i % 3) * 5, y1 = surfY614(x) - 8; d += `M${f(x)} ${f(y0)} L${f(x - 4)} ${f(y1)}`; } b += pth(d, 'none', 1.6, '#6f9fcf', { 'stroke-dasharray': '7 6' }); }
  for (const x of [120, 176, 232]) { const y = surfY614(x); b += arrow(x, y - 4, x, y + soilD - 10, 2); }
  // creeping slowly down through the ground: dotted arrows under the slope
  for (const dy of [12, 24]) {
    const pts = SURF614.filter(([x]) => x >= 110 && x <= 400).map(([x, y]) => [x, y + dy]);
    b += pth(smooth(pts), 'none', 2.6, '#4f7fb0', { 'stroke-dasharray': '1 8' });
    const [ax, ay] = pts[pts.length - 1], [bx, by] = pts[pts.length - 2];
    b += arrowHead(ax, ay, Math.atan2(ay - by, ax - bx), 10, 2);
  }
  // the spring at the slope's foot, and the creek it feeds
  b += pth('M402 350 Q414 334 426 346 Q420 354 402 350Z', '#8fbfe0', 1.4, '#4f7fb0');
  b += pth('M414 342 q2 -12 8 -16 M418 342 q6 -8 12 -8', 'none', 1.6, '#4f7fb0');
  b += pth('M420 350 C460 352 520 354 586 352 L586 358 C520 360 460 358 420 354Z', '#8fbfe0', 1.4, '#4f7fb0');
  b += pth('M450 354 h16 M496 356 h20 M546 355 h14', 'none', 1.4, '#eef7fa');
  // the sun out over the valley, long after the rain
  b += circ(530, 152, 22, '#f3d34a', 2, SEPIA);
  for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; b += ln(530 + Math.cos(a) * 30, 152 + Math.sin(a) * 30, 530 + Math.cos(a) * 40, 152 + Math.sin(a) * 40, '#e0a83a', 2.2); }
  // the words
  b += note(300, 170, 'soaks in', 24, 'start') + ln(296, 166, 244, 218, SEPIA, 1.2, { 'stroke-dasharray': '3 3' });
  b += note(190, 354, 'creeps through the ground', 24, 'middle') + note(190, 380, 'for weeks', 24, 'middle');
  b += note(404, 226, 'comes out', 24, 'middle') + note(404, 252, 'as a spring', 24, 'middle') + ln(408, 260, 414, 324, SEPIA, 1.2, { 'stroke-dasharray': '3 3' });
  b += note(500, 290, 'the creek runs', 24, 'middle') + note(500, 316, 'all summer', 24, 'middle');
  s += g('translate(0,16)', b);
  s += note(300, 476, 'Rain that soaks in comes out slowly, all summer long.', 24, 'middle');
  return s;
}

/* ---------- page 15: sounding it out ---------- */
// How the robbers learn to read, and how the children reading the book do
// too: a slate in a wooden frame, with H, A and T chalked on it, each
// letter's sound under it, arrows running the sounds together into one
// word, "hat!", and a chalk drawing of a hat (their new ones).
const CHALK615 = '#f4f1e6';
function chalkText615(x, y, text, size, anchor = 'middle', o = {}) {
  return `<text x="${f(x)}" y="${f(y)}" font-family="'Apple Chancery','URW Chancery L',Z003,'Zapf Chancery','Palatino Linotype',Palatino,serif" font-size="${size}" ${o.bold ? 'font-weight="bold" ' : ''}${o.italic === false ? '' : 'font-style="italic" '}fill="${CHALK615}" text-anchor="${anchor}" opacity="${o.op || .95}">${text}</text>`;
}
function p6Vig15() {
  let s = vigSheet('Sounding It Out', 615, 30);
  // the slate in its frame, a stick of chalk and a rag on the ledge
  s += rct(58, 96, 484, 340, '#a0744a', 2.4, INK, { rx: 10 }) + rct(76, 112, 448, 304, '#3d464c', 2, INK, { rx: 4 });
  s += pth('M90 130 L170 124 M400 400 L500 394 M110 380 Q150 372 190 384', 'none', 6, 'rgba(255,255,255,.05)', { 'stroke-linecap': 'round' });
  s += rct(300, 432, 34, 8, CHALK615, 1.4, INK, { rx: 3 }) + pth('M360 440 C364 428 384 426 396 432 C404 436 400 442 392 442Z', '#c9b8a0', 1.6, INK);
  // the letters, big, and each one's sound under it
  const X = [182, 300, 418];
  ['H', 'A', 'T'].forEach((c, i) => { s += chalkText615(X[i], 204, c, 76, 'middle', { italic: false, bold: true }); });
  ['h…', 'a…', 't…'].forEach((c, i) => { s += chalkText615(X[i] + 6, 254, c, 34); });
  // the sounds running together into the word
  const chalkLine = (d, w = 2.6) => pth(d, 'none', w, CHALK615, { 'stroke-linecap': 'round', opacity: .9 });
  s += chalkLine('M188 268 Q210 304 262 318') + chalkLine('M300 270 L300 300') + chalkLine('M414 268 Q392 304 338 318');
  s += chalkLine('M254 310 L264 319 L251 323') + chalkLine('M293 292 L300 302 L307 292') + chalkLine('M346 310 L336 319 L349 323');
  s += chalkText615(300, 372, 'hat!', 54, 'middle', { bold: true });
  // and a chalk hat: the tall robber's floppy one
  s += g('translate(452,364) scale(1.15)', chalkLine('M-30 0 C-26 -22 -16 -38 2 -42 C18 -46 34 -38 40 -26 C34 -28 24 -30 16 -28 C20 -18 22 -8 22 0 M-42 2 Q-6 10 34 2', 2.4));
  s += note(300, 476, 'Say each letter’s sound, then run them together.', 24, 'middle');
  return s;
}
