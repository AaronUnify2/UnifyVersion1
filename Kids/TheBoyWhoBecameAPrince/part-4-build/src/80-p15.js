/* =====================================================================
   PAGE 15 · bushes along the bank, one by one, and the last one
   ===================================================================== */

/* The bank comes from far off on the hillside, round the corner on the left,
   and along the bottom of the picture, right in front of us.
   [x, y of its top, how big things are there]. */
const BANK_N15 = [[1000, 360, .2], [860, 362, .22], [760, 366, .24], [640, 372, .28], [520, 383, .34], [400, 402, .42], [290, 430, .52], [190, 468, .64], [112, 520, .78], [84, 584, .94], [150, 640, 1.1], [300, 664, 1.25], [545, 668, 1.35], [860, 668, 1.35], [1240, 676, 1.35]];
// The holes dug along it, each with the bush that will go in it, far to near.
const HOLES_N15 = [[652, 372, .28], [548, 381, .33], [444, 395, .39], [344, 416, .47], [248, 446, .57], [160, 485, .7], [96, 548, .86], [150, 642, 1.08]];

// The hand nearest the bush, on the side of its ball of roots.
EXTRA_POSES.bushN15 = ({ sx, sy, side, H }) => [[sx + side * H * .05, sy + H * .15], [sx + side * H * .074, sy + H * .232]];
// A hand on the handle of a spade standing beside him.
EXTRA_POSES.spadeN15 = ({ sx, sy, side, H }) => [[sx + side * H * .1, sy + H * .12], [sx + side * H * .13, sy + H * .24]];

// A ditch with its bank, far off: the ditch is damp and dark, and the bank
// already has its row of bushes. y: how far down; b: how much it bends.
function farBankN15(y, b, w, k, gap) {
  const at = x => y - b * Math.sin((x + 40) / 1280 * Math.PI), line = dy => smooth(Array.from({ length: 17 }, (_, i) => [-40 + i * 80, at(-40 + i * 80) + dy]));
  let s = pth(line(0), 'none', w + 4, MUD4.edge) + pth(line(0), 'none', w, '#6d4a2c') + pth(line(w * .1), 'none', w * .3, '#a9c9dc', { 'stroke-dasharray': `${w * 5} ${w * 9} ${w * 3} ${w * 12}` });
  s += pth(line(w * 1.1), 'none', w * 1.1 + 4, MUD4.edge) + pth(line(w * 1.1), 'none', w * 1.1, '#b98f5e');
  for (let x = 20; x < 1200; x += gap) s += g(`translate(${x},${f(at(x) + w * 1.3)}) scale(${k})`, bankBush4({ seed: 3 + (x % 5) }));
  return s;
}
// The long bank itself, which grows as it comes round to us, with its ditch
// along the inside of the bend, damp and dark.
function longBankN15() {
  const pts = [], n = BANK_N15.length, at = i => BANK_N15[Math.max(0, Math.min(n - 1, i))];
  // many small steps along it, curving smoothly from point to point
  for (let i = 0; i < n - 1; i++) for (let q = 0; q < 8; q++) {
    const u = q / 8, [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    pts.push([0, 1, 2].map(v => .5 * (2 * b[v] + (c[v] - a[v]) * u + (2 * a[v] - 5 * b[v] + 4 * c[v] - d[v]) * u * u + (3 * b[v] - a[v] - 3 * c[v] + d[v]) * u ** 3)));
  }
  // a line along the bank, k to one side of its middle (seen from a low
  // place, it looks less deep than it is wide)
  const along = k => pts.map(([x, y, q], i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], t = Math.atan2(b[1] - a[1], b[0] - a[0]);
    return [x + Math.sin(t) * 46 * q * k, y - Math.cos(t) * 21 * q * k].map(v => Math.round(v * 10) / 10);
  });
  const band = (k1, k2, fill, sw) => pth('M' + along(k1).concat(along(k2).reverse()).map(p => p.join(' ')).join(' L') + 'Z', fill, sw, MUD4.edge);
  const line = (k, w, col) => pth('M' + along(k).map(p => p.join(' ')).join(' L'), 'none', w, col);
  return band(.8, 2, '#5a3a22', 2.4) + band(-1, 1, '#b98f5e', 2.6) + line(.6, 4, '#d9b683');
}
// A bush's hole, with the soil that came out of it heaped beside it.
function holeN15(x, y, k) {
  return ell(x, y, 34 * k, 10 * k, '#4a2f1a', 2, '#33200f') + pth(`M${f(x + 30 * k)} ${f(y + 6 * k)} q${f(6 * k)} ${f(-20 * k)} ${f(20 * k)} ${f(-17 * k)} q${f(16 * k)} ${f(3 * k)} ${f(18 * k)} ${f(18 * k)}Z`, '#8a6239', 2, MUD4.edge);
}
// Green shoots in rows: what the rain brought up.
function sproutsN15(list, k) {
  return pth(list.map(([x, y]) => `M${f(x)} ${f(y)} v${f(-7 * k)} M${f(x)} ${f(y - 6 * k)} q${f(-5 * k)} ${f(-5 * k)} ${f(-9 * k)} ${f(-1 * k)} M${f(x)} ${f(y - 6 * k)} q${f(5 * k)} ${f(-6 * k)} ${f(9 * k)} ${f(-2 * k)}`).join(''), 'none', 2.6 * k, '#7cba45');
}
function heartN15(k) {
  return g(`scale(${k})`, pth('M0 16 C-26 -2 -22 -24 -9 -23 C-3 -22 0 -16 0 -13 C0 -16 3 -22 9 -23 C22 -24 26 -2 0 16Z', '#e0485a', 2.4) + pth('M-12 -15 q-4 4 -2 9', 'none', 2.6, '#ffc9cf'));
}

/* ---------- page 15 ---------- */
// Page 15: Along the banks they planted bushes, so the roots would hold the
// soil, and the king nodded slowly to himself. The rain is over and there is a
// rainbow. We are right beside the last ditch. The prince and the princess are
// standing in it, with one bush held between them, over its hole; behind them
// the bank runs away up the hill, a row of holes all ready, and the farmer's
// family with a bush each. The king has got down from the carriage to watch.
// Tap the bank, a bush or the two of them: pop, pop, pop, the bushes go in,
// from far away to right in front of us; then the last one; and nobody lets go
// of it. She goes pink, a heart floats up, and the king looks at us and nods.
// The bushes stay in. Tap again, and they plant them all again. Tap the king:
// he strokes his beard.
function pageN15() {
  const r = rng(4150);
  let s = `<defs><linearGradient id="skyN15" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="380"><stop offset="0" stop-color="#5aa9de"/><stop offset=".7" stop-color="#b9def0"/><stop offset="1" stop-color="#f6eed3"/></linearGradient><linearGradient id="fieldN15" gradientUnits="userSpaceOnUse" x1="0" y1="290" x2="0" y2="800"><stop offset="0" stop-color="#a47c4a"/><stop offset="1" stop-color="#8a6238"/></linearGradient></defs>` + rct(0, 0, 1200, 800, 'url(#skyN15)', 0, 'none');
  s += `<clipPath id="bowN15"><rect x="0" y="0" width="1200" height="300"/></clipPath><g clip-path="url(#bowN15)">${rainbow4(430, 372, 350, 14)}</g>`;
  s += northMountain(560, 262, 1300, 218) + rainCloud4(1120, 26, 330, 0) + cloud(90, 62, 100);
  const top = x => 214 - 22 * Math.sin(Math.max(0, Math.min(1, x / 1200)) * Math.PI) + 5 * Math.sin(x / 62);
  s += bareSlope4(top, 292, 4171);
  s += pth('M-10 286 C260 268 520 262 760 268 C960 272 1100 280 1210 288 L1210 810 L-10 810Z', 'url(#fieldN15)', 2.4, MUD4.edge);
  s += farBankN15(304, 20, 9, .22, 31) + farBankN15(344, 22, 12, .28, 42);
  const rows = [];
  for (const [y, k, gap] of [[408, .7, 30], [436, .8, 34], [468, .95, 40], [504, 1.1, 46], [544, 1.25, 54], [588, 1.4, 62]]) { const p = []; for (let x = 150 + (y % 7) * 4; x < 1210; x += gap) if (x > 400 - (y - 408) * .9) p.push([x, y + 3 * Math.sin(x / 50)]); rows.push(sproutsN15(p, k)); }
  s += rows.join('');
  // the far end of the long bank, which goes on behind the king and the carriage
  s += `<clipPath id="farN15"><rect x="598" y="300" width="620" height="200"/></clipPath><g clip-path="url(#farN15)">${longBankN15()}</g>`;
  // the track, and the carriage on it
  s += pth('M1210 548 C1060 552 900 566 760 612 L1210 640Z', '#d8c293', 2, '#a08a58');
  const cx = 1046, cy = 626, ck = 2.05;
  s += ell(cx, cy + 2, 240, 12, 'rgba(40,24,10,.3)', 0, 'none') + g(`translate(${cx},${cy}) scale(${ck})`, fineLines(royalCoach(), .62));
  for (const x of [-58, 58]) s += g(`translate(${cx},${cy}) scale(${ck})`, ln(x, -184, x, -232, INK, 1.8) + pth(`M${x} -232 L${x + 30} -224 L${x} -214Z`, '#9e2b2f', 1.1));
  // the king
  const kx = 884, ky = 642, kk = 1.46, KF = { eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' };
  s += `<g data-tap="kingN15" data-px="${kx}" data-py="210">${ell(kx, ky + 2, 112, 11, 'rgba(40,24,10,.35)', 0, 'none')}<g transform="translate(${kx},${ky})"><g class="kingN15">${g(`rotate(-4) scale(${kk})`, fineLines(person(KING, { arms: { L: 'down', R: 'beard' }, face: KF, altFace: { eyes: 'open', brows: 'normal', mouth: 'grin' } }) + beardHand(KING, 1), .88))}</g></g></g>`;
  // from here on, everything to do with the planting
  s += `<g data-tap="plantN15" data-px="548" data-py="470">`;
  // the ditch they are standing in, still damp
  s += pth('M-20 618 C200 610 700 606 1220 618 L1220 700 L-20 700Z', '#5a3a22', 3, MUD4.edge) + pth('M-20 624 C200 616 700 612 1220 624', 'none', 4, '#a67c4c') + pth('M560 640 H800 M40 646 H180', 'none', 7, '#9fc3d8') + pth('M600 638 H700', 'none', 2.6, '#ffffff');
  s += `<clipPath id="nearN15"><rect x="-20" y="300" width="620" height="420"/></clipPath><g clip-path="url(#nearN15)">${longBankN15()}</g>`;
  // the holes, and the bushes that will stand in them
  const bush = (i) => { const [x, y, k] = HOLES_N15[i], yy = y + 9 * k; return holeN15(x, yy, k) + `<g transform="translate(${x},${f(yy + 3 * k)})"><g class="bushN15" style="--i:${i}">${ell(0, 0, 36 * k, 9 * k, '#7a5632', 1.8, MUD4.edge)}${g(`scale(${k})`, bankBush4({ seed: 3 + i * 4 }))}</g></g>`; };
  for (let i = 0; i < 7; i++) s += bush(i);
  // the family, a bush in everyone's arms
  const inArms = (sp, sc, seed) => { const [, h] = armAt(sp, 'carry4', 1); return g(`translate(0,${f(h[1] - 10 * sc)}) scale(${sc})`, bankBush4({ ball: true, seed })) + [-1, 1].map(k => circ(k * h[0], h[1], sp.H * .0375, sp.skin, 2.2)).join(''); };
  const folk = (sp, x, y, k, i, o, extra = '') => ell(x, y + 2, sp.H * .17 * k, 7 * k, 'rgba(50,30,10,.35)', 0, 'none') + `<g transform="translate(${x},${y})"><g class="folkN15" style="--i:${i}">${g(`scale(${k})`, fineLines(person(sp, o) + extra, .9))}</g></g>`;
  const [, dig] = armAt(FIELD_FARMER, 'digL4', -1);
  s += folk(FIELD_WIFE, 356, 474, .66, 2.5, { arms: { L: 'carry4', R: 'carry4' }, face: { eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' } }, inArms(FIELD_WIFE, .6, 31));
  s += folk(FIELD_GIRL, 52, 496, .86, 5, { arms: { L: 'hip', R: 'scatter' }, face: { eyes: 'open', look: 1, brows: 'normal', mouth: 'grin' } });
  s += folk(FIELD_FARMER, 226, 596, 1.0, 4.5, { arms: { L: 'digL4', R: 'digR4' }, face: { eyes: 'open', look: -1, lookDown: true, brows: 'normal', mouth: 'smile' }, between: g(`translate(${f(dig[0] + 12)},${f(dig[1] + 30)}) rotate(-14)`, spade(176)) });
  // the prince and the princess, standing in the ditch, and the last bush
  const px = 425, qx = 668, gy = 862, K = 2.05, bx = (px + qx) / 2, by = 622;
  const PF = { eyes: 'open', look: 1, lookDown: true, brows: 'normal', mouth: 'smile' }, QF = { eyes: 'open', look: -1, lookDown: true, brows: 'normal', mouth: 'smile' };
  s += folk(FIELD_BOY, 238, 786, 1.5, 7, { arms: { L: 'clapOpen', R: 'clapOpen' }, face: { eyes: 'open', look: 1, brows: 'normal', mouth: 'grin' } });
  s += ell(bx, 672, 62, 15, '#4a2f1a', 2.4, '#33200f');
  s += `<g class="pairN15">`;
  s += g(`translate(${px},${gy}) scale(${K})`, fineLines(person(PRINCE, { arms: { L: 'spadeN15', R: 'bushN15' }, held: { L: g('translate(0,40)', spade(150)) }, face: PF, altFace: { eyes: 'open', look: 1, brows: 'shock', mouth: 'smile' } }), .7));
  s += g(`translate(${qx},${gy}) scale(${K})`, fineLines(person(PRINCESS, { arms: { L: 'bushN15', R: 'heart' }, face: QF, altFace: { eyes: 'open', look: -1, brows: 'normal', mouth: 'grin' } }), .7) + `<g class="pinkN15">${[-1, 1].map(k => circ(k * 12.4, -PRINCESS.H + PRINCESS.headR * 1.47, 7.4, '#e0564a', 0, 'none', { opacity: .6 })).join('')}</g>`);
  s += g(`translate(${f(bx)},${by})`, `<g class="lastN15">${g('scale(1.34)', bankBush4({ ball: true, seed: 21 }))}</g>`);
  for (const [sp, x, k] of [[PRINCE, px, 1], [PRINCESS, qx, -1]]) { const [e, h] = armAt(sp, 'bushN15', k), w = sp.H * .06; s += g(`translate(${x},${gy}) scale(${K})`, circ(h[0], h[1], w * .62, sp.skin, 1.6)); }
  s += '</g>';
  // the bank in front of them, close to us
  s += pth('M-20 690 C60 690 130 686 220 680 C380 672 480 682 545 682 C620 682 760 672 1220 680 L1220 784 C800 772 300 774 -20 788Z', '#b98f5e', 3, MUD4.edge) + pth('M-20 702 C60 702 130 698 220 692 C380 684 480 694 545 694 C620 694 760 684 1220 692', 'none', 10, '#d6b17e');
  s += pth('M-20 784 C300 772 800 768 1220 780 L1220 810 L-20 810Z', '#8a6238', 2.6, MUD4.edge) + sproutsN15([40, 130, 226, 318, 410, 500, 596, 690, 780, 874, 966, 1060, 1150].map(x => [x, 800]), 1.7);
  let lumps = '', marks = '';
  for (let i = 0; i < 22; i++) { const x = 20 + r() * 1160, y = 716 + r() * 48; lumps += ell(x, y, 5 + r() * 4, 3 + r() * 2, '#9a7246', 1.4, MUD4.edge); marks += `M${f(x + 40)} ${f(y)} q13 8 28 0`; }
  s += pth(marks, 'none', 2, '#8d673e') + lumps;
  s += bush(7);
  for (const [x, k, sd] of [[812, 1.16, 5], [972, 1.3, 8], [1132, 1.22, 14]]) s += ell(x, 714, 40 * k, 9 * k, '#7a5632', 2, MUD4.edge) + g(`translate(${x},713) scale(${k})`, bankBush4({ seed: sd }));
  // the soil they tread in round the last one
  s += `<g class="soilN15">${pth('M470 692 C492 672 520 674 545 676 C572 672 602 670 624 692 C600 706 490 708 470 692Z', '#7a5632', 2.6, MUD4.edge)}${pth('M500 684 q10 -6 20 0 M556 682 q12 -6 24 2', 'none', 2, '#a27a4c')}</g>`;
  s += '</g>';
  s += `<g transform="translate(${f(bx)},420)" pointer-events="none"><g class="heartN15">${heartN15(1.7)}</g></g>`;
  for (const [x, y, q, d] of [[290, 640, 9, 0], [760, 636, 9, 1.1], [1060, 730, 10, .6], [700, 740, 9, 1.8], [380, 740, 8, 2.4]]) s += star4(x, y, q, '#fffef2', { class: 'twink4', style: `animation-delay:${d}s`, 'stroke-width': .6 });
  return s;
}
function tapPlantN15(c) {
  const pg = c.pg;
  if (pg.classList.contains('plantingN15')) return;
  const again = pg.classList.contains('plantedN15');
  pg.classList.remove('plantedN15');
  if (reduceMotion.matches) { if (!again) pg.classList.add('plantedN15'); return; }
  // if they are in already, they all duck out of sight first
  const start = () => {
    if (pg.classList.contains('plantingN15')) return;
    c.once(pg, 'plantingN15', 6900);
    HOLES_N15.forEach(([x, y, k], i) => c.pop(Math.max(70, x), y - 96 * k, 'pop!', 20 + 26 * k, 100 + i * 290));
    c.later(() => { pg.classList.add('plantedN15'); c.pop(545, 760, 'pat, pat', 40); }, 2750);
    c.later(() => c.pop(884, 176, 'mm-hmm.', 42), 4700);
  };
  if (again) c.later(start, 420); else start();
}
function tapKingN15(c) {
  if (c.pg.classList.contains('plantingN15')) return;
  c.once(c.el, 'stroking', 2400);
  c.once(c.el.querySelector('.kingN15'), 'slownodN15', 2400);
  c.pop(884, 176, 'hmmm… yes.', 42);
}
