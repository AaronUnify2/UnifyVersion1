/* =====================================================================
   THE MUDDY FIELD · page 16, the swales catch the rain
   ===================================================================== */

/* ---------- the field with its swales ----------
   The hillside seen from high up. Five long ditches run right across it,
   following the hill, each with its bank on the downhill side.
   SWALES4: [how far down the picture, how much the hill bulges, how wide]. */
const SWALES4 = [[286, 34, 13], [358, 42, 18], [448, 50, 24], [562, 58, 31], [706, 66, 40]];
function swaleLine4(j, dy = 0) {
  const [y0, b] = SWALES4[j], pts = [];
  for (let x = -40; x <= 1240; x += 64) pts.push([x, y0 + dy - b * Math.sin(Math.max(0, Math.min(1, (x + 40) / 1280)) * Math.PI) + (4 + j * 1.6) * Math.sin(x / (120 + j * 14) + j * 1.9)]);
  return pts;
}
// The middle of swale j, at x.
function swaleAt4(j, x) {
  const [y0, b] = SWALES4[j];
  return y0 - b * Math.sin(Math.max(0, Math.min(1, (x + 40) / 1280)) * Math.PI) + (4 + j * 1.6) * Math.sin(x / (120 + j * 14) + j * 1.9);
}
// o.full: the ditches brimming with silver water; o.rows: neat rows sown on
// the ground between them; o.from: where the rows start on the ground
// below the fourth swale, if something is standing at its left-hand end.
function swaleField4(o = {}) {
  let s = '';
  for (let j = 0; j < SWALES4.length; j++) {
    const w = SWALES4[j][2], mid = smooth(swaleLine4(j)), bank = smooth(swaleLine4(j, w * 1.02));
    // the damp soil below, where the water is soaking in
    if (o.full) s += pth(smooth(swaleLine4(j, w * 1.9)), 'none', w * 1.9, '#5f4128', { opacity: .5 });
    // the bank, the ditch, and the water in it
    s += pth(bank, 'none', w * 1.12 + 5, MUD4.edge) + pth(bank, 'none', w * 1.12, '#b98f5e') + pth(smooth(swaleLine4(j, w * .84)), 'none', w * .26, '#d0a975');
    s += pth(mid, 'none', w + 5, MUD4.edge) + pth(mid, 'none', w, o.full ? '#8fb1c6' : MUD4.dark);
    if (o.full) s += pth(smooth(swaleLine4(j, -w * .06)), 'none', w * .64, '#c9dde8') + pth(smooth(swaleLine4(j, -w * .14)), 'none', w * .2, '#f4fafc', { 'stroke-dasharray': `${f(w * 4.4)} ${f(w * 1.6)} ${f(w * 1.8)} ${f(w * 2.4)}` });
    if (o.rows && j < SWALES4.length) {
      const gap = (j + 1 < SWALES4.length ? SWALES4[j + 1][0] : 860) - SWALES4[j][0], n = j < 2 ? 1 : 2;
      for (let q = 0; q < n; q++) {
        const dy = w * 1.75 + (gap - w * 2.6) * (q + .8) / (n + .5), line = swaleLine4(j, dy);
        s += pth(smooth(line), 'none', 3 + j, '#6b4728', { opacity: .75 });
        const dots = []; for (let x = Math.max(20 + j * 9 + q * 13, o.from && j === 3 ? o.from : 0); x < 1200; x += 30 + j * 9) dots.push([x, swaleAt4(j, x) + dy - 1]);
        s += seeds4(dots, .62 + j * .2);
      }
    }
  }
  return s;
}
// Rain: long slanting strokes, n of them, drawn twice over so that they can
// fall for ever without a join. It moves in small steps, which is lighter.
function rainfall4(seed, n, len, w, cls, op) {
  const r = rng(seed); let d = '';
  for (let i = 0; i < n; i++) { const x = r() * 1340 - 20, y = r() * 800, l = len * (.7 + r() * .6); for (const k of [-800, 0]) d += `M${f(x)} ${f(y + k)} l${f(-l * .22)} ${f(l)}`; }
  return `<g class="${cls}">${pth(d, 'none', w, '#e6f0f7', { opacity: op })}</g>`;
}
// Rings where the drops land.
function dropRings4(list) {
  return list.map(([x, y, k], i) => `<g transform="translate(${f(x)},${f(y)}) scale(${k})"><g class="ring416" style="animation-delay:-${f((i * .37) % 1.6)}s">${ell(0, 0, 13, 4, 'none', 2.2, '#ffffff')}</g></g>`).join('');
}

/* ---------- page 16 ---------- */
// Page 16: When the next rain came, the swales caught the water, and it
// soaked slowly into the ground instead of washing the field away. Later that
// same afternoon, from high up, in the pouring rain. The water still comes
// racing down the bare mountainside; but at the first swale it stops. The
// ditches lie right across the hill, brimming, like five silver ribbons, and
// between them every seed is still in its row. The farmer and his family are
// dancing. The king has put his hand out of the carriage to feel the rain, and
// the prince watches the water go nowhere. Tap the sky and it pours; tap a
// ribbon and a light runs along them all; tap the family and they jump.
function p4Page16() {
  let s = greySky4('skyP4p16', 1, 200);
  s += northMountain(560, 250, 1500, 250);
  s += rainCloud4(170, 22, 520, 1) + rainCloud4(1010, 20, 560, 1) + rainCloud4(590, 2, 560, 1);
  // the bare mountainside, and the water coming down it
  const top = x => 176 - 22 * Math.sin(Math.max(0, Math.min(1, x / 1200)) * Math.PI) + 5 * Math.sin(x / 60);
  s += pth(`M-10 ${f(top(0))} ` + Array.from({ length: 51 }, (_, i) => `L${i * 24} ${f(top(i * 24))}`).join(' ') + ' L1220 330 L-10 330Z', '#bfa274', 2, '#7c5f36') + stumpRows4(top, (x, y) => y < swaleAt4(0, x) - 18, 4160);
  const runs = [[90, 176], [246, 168], [418, 158], [600, 154], [782, 158], [950, 166], [1104, 174]].map(([x, y], i) => { const x1 = x + (i % 2 ? -20 : 18), y1 = swaleAt4(0, x1); return [[[x, y], [x + (i % 2 ? 12 : -12), y + (y1 - y) * .34], [x + (i % 2 ? -14 : 14), y + (y1 - y) * .68], [x1, y1]], 4, 12]; });
  // the field
  s += `<defs><linearGradient id="mudP16" gradientUnits="userSpaceOnUse" x1="0" y1="250" x2="0" y2="800"><stop offset="0" stop-color="#94703f"/><stop offset="1" stop-color="#7d5934"/></linearGradient></defs>`;
  s += pth(smooth(swaleLine4(0, 2)) + ' L1240 820 L-40 820Z', 'url(#mudP16)', 2.4, MUD4.edge);
  s += channels4(runs, { col: '#a9c9dc', shineCol: '#ffffff', shine: 2 });
  s += `<g data-tap="ribbon416" data-px="560" data-py="420">${swaleField4({ full: true, rows: true, from: 566 })}<g class="ribbon416">${SWALES4.map(([, , w], j) => `<path class="run416" style="animation-delay:${j * 160}ms" d="${smooth(swaleLine4(j, -w * .06))}" pathLength="100" fill="none" stroke="#ffffff" stroke-width="${f(w * .6)}" stroke-linecap="round"/>`).join('')}</g></g>`;
  s += dropRings4([[120, swaleAt4(2, 120), .8], [330, swaleAt4(3, 330), 1], [700, swaleAt4(2, 700), .8], [1010, swaleAt4(3, 1010), 1], [180, swaleAt4(4, 180), 1.4], [560, swaleAt4(4, 560), 1.4], [940, swaleAt4(4, 940), 1.4], [1130, swaleAt4(2, 1130), .8], [480, swaleAt4(1, 480), .6], [860, swaleAt4(1, 860), .6]]);
  // the carriage, on the farm track, with the king's hand out
  const track = []; for (let x = -40; x <= 540; x += 58) track.push([x, (swaleAt4(3, x) + swaleAt4(4, x)) / 2 + 12]);
  s += pth(smooth(track), 'none', 50, MUD4.edge) + pth(smooth(track), 'none', 45, '#cdb585') + pth(smooth(track.map(([x, y]) => [x, y - 10])), 'none', 4, '#a98f5f', { 'stroke-dasharray': '40 14' }) + pth(smooth(track.map(([x, y]) => [x, y + 11])), 'none', 4, '#a98f5f', { 'stroke-dasharray': '52 18' });
  s += `<g data-tap="palm416" data-px="200" data-py="350">${g('translate(150,628) rotate(-8) scale(.94)', ell(90, 2, 230, 10, 'rgba(40,24,10,.35)', 0, 'none') + northCoach({ king: { eyes: 'up', brows: 'shock', mouth: 'grin' }, princess: { eyes: 'open', mouth: 'grin' }, two: false }) + g('translate(50,-122)', `<g class="palm416">${limb('M0 0 L26 8', 11, '#9e2b2f')}${circ(26, 8, 7, '#fbf6ea', 1.6)}${limb('M30 9 L42 5', 7, KING.skin)}${pth('M40 4 l7 -4 M42 6 l9 -1 M42 8 l7 3', 'none', 3.4, KING.skin)}</g>`))}</g>`;
  // the spades, stuck in the bank now that the digging is done
  const stuck = (x, j, lean, k) => g(`translate(${x},${f(swaleAt4(j, x) + SWALES4[j][2] * 1.1)}) rotate(${lean}) scale(${k})`, pth('M-13 -20 H13 V2 H-13Z', '#8d9499', 2.2) + ln(0, -108, 0, -14, INK, 8) + ln(0, -108, 0, -14, '#b0844f', 4.6) + pth('M-12 -108 h24', 'none', 8, INK) + pth('M-12 -108 h24', 'none', 4.6, '#b0844f') + pth('M-26 5 Q-20 -8 -8 -6 Q2 -12 12 -5 Q22 -5 26 5 Q0 13 -26 5Z', '#b98f5e', 2, MUD4.edge));
  s += stuck(1128, 3, 5, .82) + stuck(1160, 3, 16, .78);
  // the prince, on the bank of the lowest swale, watching the water go nowhere
  const on = x => swaleAt4(4, x) + 44;
  s += ell(560, on(560) + 2, 48, 6, 'rgba(40,24,10,.4)', 0, 'none') + g(`translate(560,${f(on(560))}) scale(.88)`, fineLines(person(PRINCE, { arms: { L: 'hip', R: 'down' }, face: { eyes: 'open', look: 1, brows: 'normal', mouth: 'smile' } }), 1.05));
  // the family, dancing along it
  const K = .88, JIG = { eyes: 'closed', brows: 'normal', mouth: 'grin' }, dance = (sp, x, o, d, lean, k = K) => ell(x, on(x) + 3, 44 * k, 6, 'rgba(40,24,10,.4)', 0, 'none') + `<g class="jig416" style="animation-delay:${d}ms">${g(`translate(${x},${f(on(x))}) rotate(${lean}) scale(${k})`, fineLines(person(sp, Object.assign({ face: JIG }, o)), 1.05))}</g>`;
  s += '<g data-tap="jig416" data-px="900" data-py="350">';
  s += rct(700, 390, 390, 320, 'transparent', 0, 'none');
  s += dance(FIELD_FARMER, 754, { arms: { L: 'up', R: 'up' }, legs: 'stride' }, 0, -4) + dance(FIELD_WIFE, 944, { arms: { L: 'wave', R: 'wave' } }, 120, 4) + dance(FIELD_BOY, 852, { arms: { L: 'up', R: 'up' }, legs: 'hop' }, 220, 0, 1.04) + dance(FIELD_GIRL, 1046, { arms: { L: 'up', R: 'wave' } }, 60, 6, 1);
  s += '</g>';
  // the rain
  s += `<g data-tap="pour416" data-px="600" data-py="120">${rct(0, 0, 1200, 170, 'transparent', 0, 'none')}</g>`;
  s += rainfall4(4161, 120, 46, 2.4, 'rain416', .62) + rainfall4(4162, 130, 74, 3.2, 'pour416', .8);
  return s;
}
function tapPour416(c) {
  c.once(c.pg, 'pouring416', 2800);
  c.pop(600, 150, 'it’s pouring!', 44);
}
function tapRibbon416(c) {
  c.once(c.pg, 'ribboning416', 2800);
  c.pop(320, 742, 'drip… soak…', 36, 500);
}
function tapJig416(c) {
  c.once(c.el, 'jigging416', 2400);
  c.pop(900, 372, 'hurrah!', 44);
}
function tapPalm416(c) {
  c.once(c.el, 'palming416', 1800);
  c.pop(250, 366, 'well, well…', 32);
}

// Page 16, beside the words: the same hillside twice, in the same rain.
// Without swales, one solid band of water rushes straight down, carrying the
// seeds and the soil off the bottom. With them, every ditch is a pool, and the
// water sinks in below it (dashed arrows, as on page 14).
function rainySlope4(x, swales) {
  const id = 'rs4' + (swales ? 'b' : 'a'), w = 250, C = cutHill4(x, 206, x + w, 346, 412, swales ? [x + 34, x + 112, x + 190] : [], 21, 25);
  let s = [[30, 160], [86, 178], [146, 198], [206, 220]].map(([u, y]) => rainDrop4(x + u, y)).join('');
  s += pth(C.ground, SOIL4, 2.4, SEPIA) + hatchFill(C.ground, 'crossHatch', .16);
  if (swales) {
    s += C.banks.map(d => pth(d, '#b98f5e', 1.8, SEPIA)).join('') + C.pools.map(d => pth(d, '#9cc3e0', 2.2, '#4a6f8e')).join('');
    for (const u of [34, 112, 190]) { const a = C.at(x + u) + 18; for (const [k, l] of [[-9, 42], [12, 48]]) { const b = Math.min(a + l, 396); s += ln(x + u + k, a + 4, x + u + k, b, '#4a6f8e', 3.6, { 'stroke-dasharray': '8 5' }) + pth(`M${x + u + k - 7} ${f(b - 7)} L${x + u + k} ${f(b + 3)} L${x + u + k + 7} ${f(b - 7)}`, 'none', 3.6, '#4a6f8e'); } }
    s += seeds4([10, 84, 162, 240].map(u => [x + u, C.at(x + u) - 1]), 1.2);
  } else {
    const d = `M${x + 6} ${f(C.at(x + 6) - 8)} L${x + w - 26} ${f(C.at(x + w - 26) - 8)}`, a = Math.atan2(140, 250) * 180 / Math.PI;
    s += pth(d, 'none', 17, '#4a6f8e') + pth(d, 'none', 12.4, '#9cc3e0') + g(`translate(${x + w - 22},${f(C.at(x + w - 22) - 8)}) rotate(${f(a)})`, pth('M-8 -18 L24 0 L-8 18Z', '#9cc3e0', 2.4, '#4a6f8e'));
    for (const u of [34, 74, 118, 162, 200]) s += circ(x + u, C.at(x + u) - 9, 4, '#7a5230', 1.2, SEPIA);
    s += seeds4([54, 96, 140, 182].map(u => [x + u, C.at(x + u) - 7]), 1.2);
  }
  return s;
}
function p4Vig16() {
  let s = vigSheet('Without and With', 416, 32);
  s += ln(300, 104, 300, 470, SEPIA, 1.6, { 'stroke-dasharray': '7 7', opacity: .6 });
  s += rainySlope4(34, false) + rainySlope4(316, true);
  s += note(159, 442, 'without swales:', 25, 'middle') + note(159, 468, 'washed away', 25, 'middle') + note(441, 442, 'with swales:', 25, 'middle') + note(441, 468, 'it soaks in', 25, 'middle');
  return s;
}
