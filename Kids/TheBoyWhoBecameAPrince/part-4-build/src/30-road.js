/* =====================================================================
   THE NORTH ROAD
   - the sky of an early morning, a road that runs away into the distance,
     and a trail of paw prints along it
   - the golden carriage as it is all through Part Four: the king at one
     window, the princess and the prince at the other, Boots gone on ahead
   - page 1
   - the map of the north (pages 1 and 19, and Part Five)
   ===================================================================== */

/* ---------- morning light ---------- */
// Early morning: pale gold low down in the east (the right), blue above.
function morningSky(id, h = 520) {
  return `<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${h}"><stop offset="0" stop-color="#7fb2dc"/><stop offset=".5" stop-color="#c3ddea"/><stop offset=".8" stop-color="#fbe9c2"/><stop offset="1" stop-color="#fbdcae"/></linearGradient></defs>` + rct(0, 0, 1200, 800, `url(#${id})`, 0, 'none');
}
// A long cool morning shadow on the ground, falling away to the left.
function longShadow(x, y, len, h, o = .17) {
  return ell(x - len / 2, y, len / 2, h / 2, `rgba(48,56,104,${o})`, 0, 'none');
}
// A band of mist lying in the low ground.
function mist(x0, x1, y, h, o = .5) {
  const m = (x0 + x1) / 2, w = x1 - x0;
  return pth(`M${f(x0)} ${f(y)} C${f(x0 + w * .2)} ${f(y - h)} ${f(m - w * .1)} ${f(y - h * .4)} ${f(m)} ${f(y - h * .7)} C${f(m + w * .2)} ${f(y - h * 1.1)} ${f(x1 - w * .1)} ${f(y - h * .4)} ${f(x1)} ${f(y)} C${f(x1 - w * .2)} ${f(y + h * .5)} ${f(x0 + w * .2)} ${f(y + h * .5)} ${f(x0)} ${f(y)}Z`, `rgba(255,250,236,${o})`, 0, 'none');
}

/* ---------- the bare mountain ---------- */
// The Northern Mountain as it is all through Part Four, but without the
// felled trees lying on its slope: from close up they can seem to stick out
// of someone standing in front of them. o.logs puts them back.
function bareMountain(cx, by, w, h, o = {}) {
  const m = northMountain(cx, by, w, h, CUTTING.later, Object.assign({ wash: true, track: true }, o));
  return o.logs ? m : m.replace(/<g transform="translate\([^"]*\) rotate\([^"]*\) scale\([^"]*\)"[^>]*><rect x="-20" y="-3"[^>]*\/><circle[^>]*\/><line[^>]*\/><\/g>/g, '');
}

/* ---------- roads and tracks ---------- */
// Points every so often along a smooth curve: [x, y, angle, how far along 0–1].
function alongCurve(pts, n) {
  const out = [], seg = pts.length - 1, at = i => pts[Math.max(0, Math.min(seg, i))];
  const pos = u => {
    const i = Math.min(seg - 1, Math.floor(u * seg)), t = u * seg - i, p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
    const b = (a, c, d, e) => { const c1 = c + (d - a) / 6, c2 = d - (e - c) / 6, m = 1 - t; return m * m * m * c + 3 * m * m * t * c1 + 3 * m * t * t * c2 + t * t * t * d; };
    return [b(p0[0], p1[0], p2[0], p3[0]), b(p0[1], p1[1], p2[1], p3[1])];
  };
  for (let k = 0; k <= n; k++) {
    const u = k / n, p = pos(u), q = pos(Math.min(1, u + .004)), q0 = pos(Math.max(0, u - .004));
    out.push([p[0], p[1], Math.atan2(q[1] - q0[1], q[0] - q0[0]), u]);
  }
  return out;
}
// One paw print, pointing along ang; k is its size and flat squashes it, as
// when it is seen lying on the ground.
function pawPrint(x, y, ang, k, flat, col) {
  return g(`translate(${f(x)},${f(y)}) scale(1,${flat}) rotate(${f(ang * 180 / Math.PI + 90)}) scale(${f(k * 10) / 10})`,
    ell(0, 2, 4, 3.4, col, 0, 'none') + circ(-4.2, -3.2, 1.7, col, 0, 'none') + circ(-1.4, -5.2, 1.7, col, 0, 'none') + circ(1.6, -5.2, 1.7, col, 0, 'none') + circ(4.3, -3.2, 1.7, col, 0, 'none'));
}
// Paw prints all along a curve. size(u) and gap(u) say how big they are and
// how far apart, u being how far along (0 to 1), so they can shrink away
// into the distance.
function pawTrail(pts, size, gap, flat = 1, col = '#a0612e') {
  const c = alongCurve(pts, 260); let next = 0, run = 0, side = 1, s = '';
  for (let i = 1; i < c.length; i++) {
    run += Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]);
    if (run < next) continue;
    const [x, y, a, u] = c[i], k = size(u);
    s += pawPrint(x - Math.sin(a) * side * k * 5, y + Math.cos(a) * side * k * 5 * flat, a, k, flat, col);
    side = -side; next = run + gap(u);
  }
  return s;
}

/* ---------- the carriage on the north road ---------- */
// The same carriage as in Part Three, with everyone who is riding in it now.
// o.king: his face; o.flagCls, o.coachman as for royalCarriage.
function northCoach(o = {}) {
  return royalCarriage(Object.assign({ king: { eyes: 'open', mouth: 'smile' }, princess: false, boots: '', flagCls: 'flag31' }, o)) + (o.two === false ? '' : twoAtWindow(-56, -156, 42, 40));
}

/* ---------- page 1 ---------- */

// Page 1: “The golden carriage rolled on into the northern lands, with Boots
// racing far ahead.” The morning after Part Three's bridge. The carriage,
// big and close, has just come off the end of it; the fire they camped by is
// still smoking on the verge; and the road bends right and back, round the
// foot of the bare mountain, to a tiny Boots. Tap the carriage and it rolls;
// tap Boots and he zooms off round the bend (and comes back); tap the loose
// plank on the bridge and it creaks; tap the fire and it puffs.
function p4Page1() {
  const look = FARM_LOOK.autumn, road = '#dcc592', roadE = '#a8916a';
  let s = morningSky('skyP4p1', 520);
  s += circ(1120, 372, 250, 'url(#sunGlow)', 0, 'none', { opacity: .95 }) + circ(1120, 372, 40, '#fff6d2', 0, 'none');
  s += cloud(150, 96, 110) + cloud(1060, 112, 84);
  s += bareMountain(800, 470, 960, 412);
  // the far fields, with mist lying in them
  s += pth('M-10 462 C200 450 420 470 640 464 C860 458 1040 470 1210 456 L1210 810 L-10 810Z', '#c9cfa0', 2, '#8f9668');
  s += pth('M0 486 C300 474 560 490 760 480 M820 478 C960 474 1080 482 1200 470', 'none', 1.4, '#a5ab78');
  s += mist(320, 1230, 482, 24, .55) + mist(-60, 460, 492, 20, .5);
  // the nearer ground, rising a little on the right, where the road goes round
  s += pth('M-10 528 C200 512 420 520 640 512 C800 506 880 486 1000 486 C1080 486 1150 494 1210 490 L1210 810 L-10 810Z', look.ground, 2.2, look.edge);
  // the creek, coming round behind on the left, and the end of the bridge
  s += pth('M-10 580 L170 574 C160 640 130 700 120 810 L-10 810Z', '#8a6438', 2.4, '#5a3c22');
  s += pth('M14 650 q14 -7 28 0 M50 690 q12 -6 24 0 M6 722 q13 -6 26 0', 'none', 2.2, '#b58a5a');
  s += leafyTree(40, 552, 300, 271, 'autumn');
  s += g('translate(1200,0) scale(-1,1)', bridgeEnd(1046, 566));
  // the loose plank at the end of it
  s += `<g data-tap="plank41" data-px="110" data-py="500">${rct(6, 486, 176, 140, 'transparent', 0, 'none')}<g class="plank41">${pth('M62 548 L176 553 L176 566 L62 561Z', '#b98a55', 2.2)}${pth('M74 554 q16 -3 30 1 q20 3 34 0', 'none', 1.2, SEPIA)}${circ(70, 554, 2, '#4a4038', 0, 'none')}</g></g>`;
  // the near bank, in front of the last of the bridge's legs
  s += pth('M150 570 C146 616 108 640 98 690 C90 724 84 760 80 810 L700 810 L700 640Z', look.ground, 0, 'none') + pth('M150 570 C146 616 108 640 98 690 C90 724 84 760 80 810', 'none', 2.4, '#5a3c22');
  // stumps: the cutting has come right down to the road
  for (const [x, y, w] of [[668, 552, 17], [720, 536, 13], [1030, 566, 15], [962, 552, 12]]) s += stump(x, y, w);
  // the road: off the bridge, under the carriage, round the bend on the
  // right and away again behind it
  s += pth('M150 558 C300 576 520 600 760 604 C880 606 1000 604 1060 592 C1110 582 1128 566 1108 552 C1080 538 1020 532 986 522 C962 514 966 504 1010 498 C1060 490 1130 486 1212 485 L1212 499 C1140 500 1070 503 1044 509 C1028 514 1050 520 1090 526 C1160 538 1200 556 1186 590 C1170 630 1080 664 960 684 C840 704 700 712 560 714 C420 716 290 714 222 692 C182 674 164 620 150 588Z', road, 1.8, roadE);
  s += pth('M210 604 C420 640 700 650 960 628 M230 664 C440 696 700 698 930 666', 'none', 4, 'rgba(150,120,70,.35)', { 'stroke-linecap': 'round' });
  for (const [x, y, w] of [[420, 712, 9], [640, 604, 6], [864, 690, 8], [1010, 620, 5], [990, 662, 7]]) s += ell(x, y, w, w * .5, '#b9b0a0', 1.4);
  // Boots's paw prints, all the way round the bend
  s += pawTrail([[900, 650], [1010, 632], [1100, 608], [1150, 576], [1124, 544], [1056, 525], [1006, 513], [1026, 502]], u => 1.75 - 1.2 * u, u => 30 - 19 * u, .5, '#8a5a2c');
  // Boots himself, tiny, already past the bend
  s += `<g data-tap="far41" data-px="1086" data-py="440">${ell(1096, 462, 92, 74, 'transparent', 0, 'none')}<g class="far41">${g('translate(1088,500) scale(.36)', bootsDashN00())}${pth('M1050 478 l-22 0 M1052 486 l-30 0 M1050 494 l-18 0', 'none', 2, '#fff8dc', { 'stroke-linecap': 'round' })}${circ(1050, 500, 5, '#f1e2bd', 1, '#c9b48a')}${circ(1040, 498, 3.4, '#f1e2bd', 1, '#c9b48a')}</g></g>`;
  // the carriage, climbing a little as the road climbs
  s += longShadow(560, 690, 500, 34) + longShadow(900, 662, 210, 18, .15);
  s += `<g data-tap="roll41" data-px="400" data-py="250">${g('translate(372,682) rotate(-2.4) scale(1.72)', `<g class="trundle">${northCoach({ king: { eyes: 'open', mouth: 'grin' } })}</g>`)}</g>`;
  // nearest of all, the verge: last night's camp, its fire still smoking
  s += pth('M-10 742 C200 722 420 752 640 744 C860 736 1040 712 1210 704 L1210 810 L-10 810Z', '#9fae58', 2.4, '#6f7f3e');
  s += longShadow(1044, 764, 150, 18, .16);
  let log = rct(-86, -30, 172, 32, '#7a5230', 2.6, INK, { rx: 13 }) + pth('M34 -19 h36 M-76 -10 h24 M44 -8 h24', 'none', 1.5, '#4a2e18') + ell(84, -14, 10, 16, '#dcae6e', 2) + ell(84, -14, 5, 8, 'none', 1, SEPIA);
  // a red blanket thrown over the log, and a tin mug left beside the fire
  log += pth('M-58 -31 C-44 -41 -8 -42 14 -34 C20 -24 16 -12 22 2 C10 4 2 0 -8 8 C-16 14 -22 24 -32 22 C-38 14 -46 12 -52 2 C-60 -8 -54 -20 -58 -31Z', '#a8322f', 2.3) + pth('M-40 -36 C-36 -20 -42 -6 -34 14 M-14 -38 C-8 -24 -16 -12 -10 4', 'none', 1.8, '#6e1c1e') + pth('M-57 -22 C-40 -28 -8 -30 17 -24 M-54 -2 C-44 8 -38 8 -33 14 C-24 16 -18 4 -10 0 C2 -8 10 -4 20 -6', 'none', 2.6, '#e8c060');
  s += g('translate(880,758) rotate(-2)', log);
  s += `<g data-tap="fire41" data-px="1060" data-py="640">${rct(974, 636, 176, 150, 'transparent', 0, 'none')}${g('translate(1062,764) scale(1.16)', campFire({ smoke: true }))}<g class="smoke41">${pth('M1060 736 C1046 712 1076 696 1062 670 C1052 650 1078 636 1068 612', 'none', 9, 'rgba(236,232,224,.75)', { 'stroke-linecap': 'round' })}${pth('M1072 736 C1084 716 1066 704 1080 684', 'none', 6, 'rgba(236,232,224,.6)', { 'stroke-linecap': 'round' })}</g></g>`;
  s += g('translate(1146,782)', pth('M-9 -18 h18 v18 h-18Z', '#aab2b8', 2) + pth('M9 -14 q9 5 0 10', 'none', 2.4) + ell(0, -18, 9, 2.6, '#6a5a4a', 1.4));
  s += meadow(4101, 0, 780, 752, 800, 30, '#66782c', ['#e3b03a', '#d9822b']) + meadow(4102, 780, 1200, 788, 800, 12, '#66782c', ['#e3b03a', '#d9822b']) + meadow(4103, 1150, 1200, 720, 760, 4, '#66782c');
  s += longGrass(40, 806, 150, 70, 411, '#7f8f42');
  s += fallingLeaves([[170, 330, 0], [232, 250, 3], [60, 460, 6]]);
  return s;
}
function tapRoll41(c) {
  c.once(c.el, 'rolling', 2600);
  c.pop(400, 230, 'rumble, rumble!', 30);
}
function tapFar41(c) {
  c.once(c.el, 'zooming41', 2200);
  c.pop(1086, 430, 'zoom!', 28);
}
function tapPlank41(c) {
  c.once(c.el, 'creaking41', 1700);
  c.pop(120, 480, 'creeeak…', 28);
}
function tapFire41(c) {
  c.once(c.el, 'puffing41', 2000);
  c.pop(1060, 600, 'pssssh…', 26);
}

/* ---------- the map of the north ---------- */
// Grown from Part Three's “Two Roads North”. The bridge on the left, the
// bare mountain in the middle, and the road running east round its foot:
// the turnip farm, the windmill, the muddy field, and the old lord's house.
// All flat parchment, 600 × 500, the same every time.
//   o.coach: how far along the road the carriage is (0 at the bridge, 1 at
//            the house); a red dotted line shows the way it has come
//   o.boots: how far along Boots is; his paw prints run all the way there
const NORTH_ROAD = [[86, 364], [160, 378], [232, 392], [306, 398], [380, 390], [446, 366], [506, 322]];
const MINI = {
  farm: () => pth('M-26 0 L-26 -22 L-30 -22 L-12 -42 L16 -42 L30 -22 L26 -22 L26 0Z', '#efe0b8', 2, SEPIA) + pth('M-33 -20 L-13 -44 L17 -44 L33 -20Z', '#c9a04b', 2, SEPIA) + rct(-6, -16, 12, 16, '#7a4d2b', 1.6, SEPIA) + rct(10, -52, 8, 12, '#b9aa90', 1.6, SEPIA),
  turnip: () => pth('M0 -16 C13 -18 15 -3 4 3 L0 11 L-4 3 C-15 -3 -13 -18 0 -16Z', '#f7f1e6', 1.8, SEPIA) + pth('M-11 -9 C-9 -18 9 -18 11 -9 C6 -6 -6 -6 -11 -9Z', '#a35c9a', 0, 'none') + pth('M0 -16 C-2 -24 -10 -28 -13 -28 M0 -16 C0 -26 2 -30 4 -33 M0 -16 C3 -24 10 -26 14 -26', 'none', 3.4, '#5f8a3a', { 'stroke-linecap': 'round' }),
  mill: () => pth('M-15 0 L-10 -48 L10 -48 L15 0Z', '#b98f5e', 2, SEPIA) + pth('M-13 -46 Q0 -66 13 -46Z', '#6a5a4a', 2, SEPIA) + rct(-5, -14, 10, 14, '#4a3526', 1.4, SEPIA) + g('translate(0,-50) rotate(24)', [0, 90, 180, 270].map(a => g(`rotate(${a})`, ln(0, 0, 0, -36, SEPIA, 3) + rct(2, -35, 10, 26, '#f7efdb', 1.5, SEPIA))).join('')) + circ(0, -50, 3.6, SEPIA, 0, 'none'),
  field: () => pth('M-40 0 L-24 -30 L38 -30 L34 0Z', '#a8794a', 2, SEPIA) + pth('M-14 -30 C-8 -20 -22 -12 -16 0 M6 -30 C14 -20 2 -12 8 0 M24 -30 C30 -20 18 -10 24 0', 'none', 3.4, '#6e4824', { 'stroke-linecap': 'round' }),
  house: () => pth('M-38 0 L-38 -32 L38 -32 L38 0Z', '#e0cda2', 2, SEPIA) + pth('M-43 -30 L-27 -56 L27 -56 L43 -30Z', '#7f6a78', 2, SEPIA) + pth('M-28 -28 L-16 -50 L-4 -28Z M4 -28 L16 -50 L28 -28Z', '#e0cda2', 2, SEPIA) + rct(-6, -19, 12, 19, '#5a3a24', 1.6, SEPIA) + rct(-29, -20, 11, 11, '#8fb0c4', 1.4, SEPIA) + rct(18, -20, 11, 11, '#8fb0c4', 1.4, SEPIA) + rct(-2, -72, 8, 18, '#a89a88', 1.6, SEPIA)
};
function northMap(title, seed, o = {}) {
  let s = vigSheet(title, seed, 30);
  s += g('translate(306,286) scale(1.16)', miniMountain(0, 0, true));
  // the muddy creek, down off the bare slope and under the bridge
  const creek = 'M184 282 C170 306 112 316 100 352 C92 388 96 420 72 468';
  s += pth(creek, 'none', 15, '#5a5a44') + pth(creek, 'none', 11, '#949680');
  s += pth('M134 316 q4 -3 8 0 M92 400 q4 -3 8 0 M84 436 q4 -3 8 0', 'none', 1.4, '#dfe6e0', { 'stroke-linecap': 'round' });
  // the road: in from the west, over the bridge, round the mountain's foot
  const all = [[28, 374], [56, 364]].concat(NORTH_ROAD);
  s += pth(smooth(all), 'none', 15, SEPIA, { opacity: .55 }) + pth(smooth(all), 'none', 12, '#ecd6a2');
  const at = t => { const c = alongCurve(NORTH_ROAD, 200); return c[Math.round(t * 200)]; };
  s += g('translate(98,366) rotate(6)', rct(-17, -12, 34, 24, '#b0844f', 2, SEPIA) + ln(-8, -12, -8, 12, SEPIA, 1.2) + ln(1, -12, 1, 12, SEPIA, 1.2) + ln(10, -12, 10, 12, SEPIA, 1.2) + ln(-20, -13, 20, -13, SEPIA, 3) + ln(-20, 13, 20, 13, SEPIA, 3));
  // the places along it
  const place = (x, y, k, inner, lx, ly, label, anchor = 'middle') => g(`translate(${x},${y}) scale(${k})`, inner) + note(lx, ly, label, 24, anchor);
  s += place(226, 368, .92, MINI.farm() + g('translate(44,-6) scale(1.05)', MINI.turnip()), 232, 436, 'farm');
  s += place(322, 374, .98, MINI.mill(), 322, 442, 'windmill');
  s += place(424, 358, .92, MINI.field(), 430, 428, 'field');
  s += place(512, 306, 1, MINI.house(), 508, 222, 'old house');
  s += note(62, 336, 'bridge', 24, 'middle');
  s += g('translate(534,436)', compassRose(26));
  // Boots's paw prints, then the carriage's dotted line, then the two of them
  const upTo = t => { const c = alongCurve(NORTH_ROAD, 40).filter(p => p[3] <= t); return c.map(p => [p[0], p[1]]); };
  if (o.boots) {
    s += pawTrail(upTo(o.boots), () => 1, () => 13, 1, '#b4551e');
    if (o.showBoots !== false) { const [x, y] = at(o.boots); s += g(`translate(${f(x + 14)},${f(y + 5)}) scale(.36)`, bootsDashN00()); }
  }
  const went = [[28, 374], [56, 364]].concat(upTo(o.coach || .001));
  s += pth(smooth(went), 'none', 4, '#9e2b2f', { 'stroke-dasharray': '3 9', 'stroke-linecap': 'round' });
  const [cx, cy] = at(o.coach || 0);
  s += g(`translate(${f(cx)},${f(cy + 6)}) scale(.25)`, royalCoach());
  return s;
}
// Page 1's second picture: the road ahead of them, and how far ahead Boots is.
function p4Vig1() {
  return northMap('The Road North', 401, { coach: .17, boots: .66 });
}
