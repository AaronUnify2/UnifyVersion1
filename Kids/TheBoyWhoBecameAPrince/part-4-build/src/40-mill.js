/* =====================================================================
   THE WINDMILL · pages 8 to 12, at midday
   - the woodcutters (the same five on every page)
   - the mountain side round the mill, bleached and dusty
   - page 8, and the chain from the wind to the saw (pages 8 and 9)
   ===================================================================== */

/* ---------- the woodcutters ----------
   The biggest one does the talking, and shakes the prince's hand on page 11:
   a great barrel of a man with a ginger beard and rolled-up sleeves. With him
   are Part Three's two, a long thin one in a red neckerchief, and the
   youngest, whose cap is too big for him. */
const CUTTER_BIG = {
  H: 292, headR: 25, torso: .35, skin: '#e0ac82', hair: '#b5602a', hairStyle: 'short', beard: true, rolled: true, tum: true,
  shirt: '#8a4a34', vest: '#5a4a38', pants: '#4a5048', shoes: '#33261c',
  front: G => patch(G.tw * .55, G.waistY - G.H * .05, G.H * .05, G.H * .045, '#8a7a4a', -7) + rct(-G.tw * 1.28, G.waistY - G.H * .012, G.tw * 2.56, G.H * .036, '#3a2a1e', 1.6) + rct(-G.H * .02, G.waistY - G.H * .016, G.H * .04, G.H * .044, '#b8a070', 1.4)
};
const CUTTER_THIN = {
  H: 288, headR: 20, torso: .33, skin: '#e8bd96', hair: '#3a2c20', hairStyle: 'bald', rolled: true,
  shirt: '#c9bd98', vest: '#6a6248', pants: '#54483c', shoes: '#33261c',
  front: G => pth(`M${f(-G.shW * .46)} ${f(G.shY - G.H * .012)} Q0 ${f(G.shY + G.H * .03)} ${f(G.shW * .46)} ${f(G.shY - G.H * .012)} L${f(G.shW * .1)} ${f(G.shY + G.H * .09)} L0 ${f(G.shY + G.H * .04)}Z`, '#b5392f', 1.8)
};
const CUTTER_YOUNG = {
  H: 226, headR: 23, torso: .31, skin: '#efc6a0', hair: '#8a5a32', hairStyle: 'tousled', rolled: true, hat: 'cap', hatCol: '#6a5a3a',
  shirt: '#7a8a5a', vest: '#4f4638', pants: '#6a5a48', shoes: '#33261c'
};
const CUTTERS4 = [CUTTER_BIG, WOODCUTTER, CUTTER_THIN, WOODCUTTER2, CUTTER_YOUNG];
const PUZZLED4 = { eyes: 'open', brows: 'puzzled', mouth: 'puzzled' };
// A hand scratching the back of a puzzled head: person() draws the head over
// the hands, so this is the hand again, on top, in a group of its own.
EXTRA_POSES.scratch4 = ({ sx, sy, side, H, r, headCY }) => [[sx + side * H * .14, sy - H * .05], [side * r * 1.02, headCY - r * .74]];
function scratchHand4(sp, side) {
  const [e, h] = armAt(sp, 'scratch4', side), w = sp.H * .06, r = sp.headR, X = e[0] + (h[0] - e[0]) * .6, Y = e[1] + (h[1] - e[1]) * .6;
  let s = limb(`M${f(X)} ${f(Y)} L${f(h[0])} ${f(h[1] + 2)}`, w, sp.rolled ? sp.skin : sp.shirt);
  for (const a of [-.5, -.1, .3]) s += limb(`M${f(h[0])} ${f(h[1])} L${f(h[0] - side * r * .42 * Math.cos(a))} ${f(h[1] + r * .42 * Math.sin(a) - r * .1)}`, r * .15, sp.skin);
  return `<g class="scratch48">${s}${circ(h[0], h[1], w * .68, sp.skin, 2.2)}</g>`;
}
// One woodcutter, scratching his head with his left or right hand.
function puzzledCutter4(sp, side, o = {}) {
  const arms = { L: o.other || 'hip', R: o.other || 'hip' }; arms[side < 0 ? 'L' : 'R'] = 'scratch4';
  return person(sp, Object.assign({ face: PUZZLED4 }, o, { arms })) + scratchHand4(sp, side);
}

/* ---------- midday on the mountain side ---------- */
function middaySky(id, h = 620) {
  return `<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${h}"><stop offset="0" stop-color="#3f8ccc"/><stop offset=".6" stop-color="#8cc2e6"/><stop offset="1" stop-color="#dcecee"/></linearGradient></defs>` + rct(0, 0, 1200, 800, `url(#${id})`, 0, 'none');
}
// The wind, drawn as it is on old maps: long strokes that curl at the end.
function windLines4(list, col = 'rgba(255,255,255,.8)') {
  return list.map(([x, y, len, k = 1], i) => pth(`M${x} ${y} C${x + len * .3} ${y - 9 * k} ${x + len * .6} ${y + 9 * k} ${x + len} ${y} C${x + len + 22 * k} ${y - 5 * k} ${x + len + 24 * k} ${y - 28 * k} ${x + len + 8 * k} ${y - 28 * k} C${x + len - 5 * k} ${y - 28 * k} ${x + len - 6 * k} ${y - 13 * k} ${x + len + 5 * k} ${y - 13 * k}`, 'none', 4 * k, col)).join('');
}
// A heap of sawdust.
function sawdust4(x, y, w) {
  return pth(`M${f(x - w)} ${y} C${f(x - w * .5)} ${f(y - w * .2)} ${f(x - w * .3)} ${f(y - w * .5)} ${x} ${f(y - w * .52)} C${f(x + w * .3)} ${f(y - w * .5)} ${f(x + w * .6)} ${f(y - w * .16)} ${f(x + w)} ${y}Z`, '#ecd09a', 1.8, '#a8834a') + pth(`M${f(x - w * .4)} ${f(y - w * .14)} l6 3 M${f(x + w * .1)} ${f(y - w * .3)} l7 2 M${f(x + w * .3)} ${f(y - w * .1)} l6 3`, 'none', 1.4, '#b8914f');
}

/* ---------- inside the mill, for page 8's finding game ----------
   Follow the turning, one tap at a time, to find where it stops: the sails,
   the shaft, the big wheel, the cog (its teeth have snapped, as page 9 shows
   close up), and so the saw only shivers. The tower's wall turns see-through
   while the game is going on. In the mill's own units: the tower's foot at
   0,0, the sails' hub at 0,-452. Which step it has got to is kept as classes
   on the page: sailsOn48, shaftOn48, wheelOn48, cogOn48 (see 40-mill.css). */
const WHEEL48 = { y: -186, R: 62 }, COG48 = { y: -66, R: 44 };
function works48() {
  const W = WHEEL48, C = COG48, hole = 'M-60 -372 L60 -372 L103 -9 L-103 -9Z';
  // the dark inside, its back wall boarded, with a beam and the floor
  let s = pth(hole, '#4b3828', 0, 'none');
  for (const x of [-75, -45, -15, 15, 45, 75]) s += ln(x * .72, -372, x, -9, '#3a2a1e', 2.4);
  s += ell(0, -170, 84, 170, 'rgba(255,214,130,.2)', 0, 'none');
  s += rct(-68, -272, 136, 12, TIMBER4.beam, 2) + rct(-103, -16, 206, 10, TIMBER4.beam, 2);
  // the shaft, with a stripe wound round it, so that we can see it turn
  s += `<g class="glow48 gshaft48">${rct(-22, -376, 44, 136, '#ffd75a', 0, 'none', { rx: 20 })}</g>`;
  let stripes = '';
  for (let y = -420; y < -150; y += 26) stripes += pth(`M-11 ${y + 12} L11 ${y} L11 ${y + 9} L-11 ${y + 21}Z`, '#8a6038', 0, 'none');
  s += `<clipPath id="shaftClip48"><rect x="-10" y="-376" width="20" height="${W.y + 376}"/></clipPath>`;
  s += rct(-10, -376, 20, W.y + 376, '#d3a566', 0, 'none') + `<g clip-path="url(#shaftClip48)"><g class="stripes48">${stripes}</g></g>` + rct(-10, -376, 20, W.y + 376, 'none', 2.6, INK);
  // the bar from the cog out to the saw, which nothing turns now
  s += rct(0, C.y - 6, 100, 12, '#9a7146', 2.2);
  // the big wheel
  s += `<g class="glow48 gwheel48">${circ(0, W.y, W.R + 20, '#ffd75a', 0, 'none')}</g>`;
  let w = '';
  for (let i = 0; i < 18; i++) w += g(`rotate(${i * 20})`, rct(W.R - 3, -4.5, 11, 9, '#d9b27a', 1.8, INK, { rx: 2 }));
  w += circ(0, 0, W.R, '#d9b27a', 2.6, INK) + circ(0, 0, W.R - 15, '#4b3828', 2, INK);
  for (let i = 0; i < 3; i++) w += g(`rotate(${i * 60 + 30})`, rct(-W.R + 14, -5.5, W.R * 2 - 28, 11, '#c49a62', 2, INK));
  w += circ(0, 0, 15, '#b0844f', 2.2, INK) + rct(-5, -5, 10, 10, '#2f2016', 0, 'none');
  s += `<g transform="translate(0,${W.y})"><g class="wheel48">${w}</g></g>`;
  // the cog: where the wheel should push it, its teeth have gone
  s += `<g class="glow48 gcog48">${circ(0, C.y, C.R + 16, '#ffd75a', 0, 'none')}</g>`;
  s += `<g transform="translate(0,${C.y})"><g class="cog48">${g('rotate(-90)', snappedCog4(C.R, 13, [0, 1, 12]))}</g></g>`;
  for (const [x, y, r] of [[-72, -23, 14], [-84, -21, 70], [70, -23, -20]]) s += g(`translate(${x},${y}) rotate(${r})`, pth('M-7 -4.5 h11 l3 2 l-3 2 l3 3 l-3 2 h-11Z', WOOD, 1.5, INK));
  // the edge of the see-through wall
  s += pth(hole, 'none', 9, '#fff0b8', { 'stroke-linejoin': 'round' }) + pth(hole, 'none', 3, '#c98f1e', { 'stroke-dasharray': '11 8' });
  return `<g class="works48">${s}</g>`;
}
// The ticks beside each step that turns, and the ring and "?" where it
// stops, on top of everything, in the picture's own units.
function ticks48() {
  const X = 676, Y = 694, tick = (k, x, y) => `<g class="mark48 m${k}48">${circ(x, y, 25, '#fffaf0', 3, '#4f7d3a')}${pth(`M${x - 12} ${y + 1} l9 11 l16 -23`, 'none', 7, '#4f7d3a')}</g>`;
  let s = tick('sails', X - 64, Y - 498) + tick('shaft', X - 80, Y - 318) + tick('wheel', X - 100, Y + WHEEL48.y + 4);
  const cy = Y + COG48.y;
  return s + `<g class="mark48 mcog48">${circ(X, cy, COG48.R + 15, 'none', 5.5, '#b5392f', { 'stroke-dasharray': '14 8' })}${circ(X - 92, cy - 2, 25, '#fffaf0', 3, '#b5392f')}<text x="${X - 92}" y="${cy + 11}" text-anchor="middle" font-family="${HAND}" font-weight="bold" font-size="38" fill="#b5392f">?</text></g>`;
}

/* ---------- page 8 ---------- */
// Page 8: “Further on, they found a windmill whose sails were turning, but
// whose great saw stood still.” Midday on the lower slopes. From down low the
// woodcutters' windmill towers over everyone, its great sails whirling
// against a hard blue sky. But underneath, the saw isn't moving at all: the
// robin is sitting on it, and the woodcutters stand round scratching their
// heads, with logs piled up on every side. The carriage is just rolling up
// from the left. Tap the sails and a gust sends them spinning; tap the saw
// and it gives one sad clunk; tap the woodcutters and they scratch their
// heads. The sails also start a finding game (works48, above): the two men in
// front duck, the tower's wall turns see-through, and each tap on the tower
// follows the turning one step further, as far as the cog where it stops.
function p4Page8() {
  let s = middaySky('skyP4p8', 600);
  s += cloud(250, 84, 120) + cloud(1096, 132, 96);
  s += bareMountain(150, 640, 1260, 440, { track: false });
  // the slope, bleached and dusty, with stumps all the way up it
  s += pth('M-10 600 C200 588 420 596 640 566 C860 538 1040 530 1210 512 L1210 810 L-10 810Z', '#cdb483', 2.4, '#9a7f4e');
  for (const [x, y, w] of [[120, 634, 12], [210, 620, 10], [330, 628, 12], [470, 604, 11], [1010, 556, 11], [1090, 562, 13], [1160, 538, 10], [400, 654, 14], [60, 664, 14]]) s += stump(x, y, w);
  // the woodcutters' tents, and a heap of logs behind them
  s += g('translate(1080,590) scale(.8)', cuttersTent()) + g('translate(1168,616) scale(.94)', cuttersTent());
  s += pth('M-10 676 C200 660 480 676 700 650 C900 630 1060 626 1210 612 L1210 810 L-10 810Z', '#dcc797', 2.4, '#a98c58');
  s += logPile(392, 688, 21, 4) + logPile(560, 676, 15, 2);
  // the windmill
  // the mill's sails are the last thing it draws: slip the works in behind them
  const mill = windmillMill({ gust: true }), sails = g(`translate(${MILL4.hub[0]},${MILL4.hub[1]})`, circ(0, 0, 30, TIMBER4.beam, 3) + millSails({ gust: true })), cut = mill.endsWith(sails) ? mill.length - sails.length : mill.length;
  s += g('translate(676,694)', mill.slice(0, cut) + works48() + mill.slice(cut));
  s += `<g data-tap="gust48" data-px="560" data-py="90">${circ(676, 242, 250, 'transparent', 0, 'none')}</g>`;
  // the tower: each tap follows the turning one step further
  s += `<g data-tap="follow48" data-px="676" data-py="400">${pth('M588 306 L764 306 L786 694 L566 694Z', 'transparent', 0, 'none')}</g>`;
  s += windLines4([[292, 176, 112, 1], [318, 250, 104, .9], [24, 140, 110, .9], [962, 64, 120, .9], [330, 330, 74, .8]]);
  // how fast the sails are going
  for (const [a0, a1] of [[-72, -40], [20, 48], [108, 138], [196, 226]]) { const p = a => [676 + Math.cos(a * Math.PI / 180) * 276, 242 + Math.sin(a * Math.PI / 180) * 276], a = p(a0), b = p(a1); s += pth(`M${f(a[0])} ${f(a[1])} A276 276 0 0 1 ${f(b[0])} ${f(b[1])}`, 'none', 5, 'rgba(255,255,255,.72)'); }
  s += `<g data-tap="clunk48" data-px="944" data-py="470">${rct(850, 486, 190, 162, 'transparent', 0, 'none')}</g>`;
  // the road, with the carriage rolling up it
  s += pth('M-10 716 C160 706 330 712 470 730 C700 752 980 748 1210 722 L1210 786 C980 806 700 806 460 792 C300 782 140 772 -10 778Z', '#e8d6a6', 1.6, '#b39a64');
  s += ell(180, 768, 230, 12, 'rgba(70,50,20,.22)', 0, 'none');
  s += g('translate(132,764) scale(1.02)', `<g class="trundle">${northCoach({ king: { eyes: 'up', brows: 'shock', mouth: 'O' } })}</g>`);
  // the woodcutters, all looking at the saw that won't go
  s += sawdust4(956, 706, 60) + sawdust4(880, 716, 34);
  const K = .84, man = (sp, x, y, side, o, wide = 1) => ell(x, y + 2, 44 * wide, 7, 'rgba(70,50,20,.24)', 0, 'none') + g(`translate(${x},${y}) scale(${f(K * wide * 100) / 100},${K})`, puzzledCutter4(sp, side, o));
  s += `<g data-tap="scratch48" data-px="880" data-py="430"><g class="duck48">${man(CUTTER_THIN, 800, 738, 1, { face: Object.assign({ look: 1 }, PUZZLED4) })}</g>${man(WOODCUTTER2, 1126, 744, -1, { face: Object.assign({ look: -1 }, PUZZLED4) })}<g class="duck48">${man(CUTTER_BIG, 700, 766, -1, { face: Object.assign({ look: 1 }, PUZZLED4) }, 1.16)}</g>${man(CUTTER_YOUNG, 1060, 772, 1, { face: Object.assign({ look: -1 }, PUZZLED4) })}</g>`;
  return s + ticks48();
}
const STEPS48 = ['sailsOn48', 'shaftOn48', 'wheelOn48', 'cogOn48'];
// Give the next tap time to come (ms); if none does, the wall closes and
// everything goes back to the start.
function wait48(pg, ms) {
  clearTimeout(pg._follow48);
  pg._follow48 = setTimeout(() => { pg.classList.remove(...STEPS48); pg._follow48 = 0; }, ms);
}
function tapGust48(c) {
  c.once(c.pg, 'gusting48', 3000);
  const begun = c.pg.classList.contains('sailsOn48');
  c.pop(330, 250, begun ? 'whoooosh!' : 'whoooosh! ✓', 44);
  if (!begun) { c.pg.classList.add('sailsOn48'); c.pg._stepAt48 = Date.now(); wait48(c.pg, 6000); }
}
function tapFollow48(c) {
  const pg = c.pg, step = STEPS48.findIndex(k => !pg.classList.contains(k));
  if (step === 0) return tapGust48(c);
  // found already, or a finger tapping twice by mistake
  if (step < 0 || Date.now() - pg._stepAt48 < 350) return;
  pg.classList.add(STEPS48[step]); pg._stepAt48 = Date.now();
  if (step === 1) c.pop(850, 372, 'rumble ✓', 42);
  if (step === 2) c.pop(872, 566, 'trundle ✓', 42);
  if (step < 3) return wait48(pg, 6000);
  // the cog: it jerks and slips back, and the saw only shivers
  wait48(pg, 5200);
  c.pop(870, 590, 'clunk…', 46, 100);
  c.later(() => { c.once(pg.querySelector('.sawstill4'), 'shivering48', 1300); }, 700);
  c.pop(546, 690, 'here!', 46, 1300);
}
function tapClunk48(c) {
  c.once(c.pg, 'clunking48', 1200);
  c.pop(944, 480, 'clunk.', 34, 120);
}
function tapScratch48(c) {
  c.once(c.el, 'scratching48', 1800);
  c.pop(800, 470, 'hmm…?', 36);
}

/* ---------- from the wind to the saw (pages 8 and 9) ---------- */
// How a windmill saws, as one chain: the wind pushes the sails, the sails
// turn the shaft, the cogs carry the turning along, and the saw spins. The
// same drawing both times; broken: page 9, a tooth gone from the cog, so that
// nothing after it moves and its arrows are missing.
function turnArrow4(cx, cy, r, a0, a1, w = 6) {
  // a thick curved arrow, going round
  const p = (a, q) => [cx + Math.cos(a * Math.PI / 180) * q, cy + Math.sin(a * Math.PI / 180) * q], A = p(a0, r), B = p(a1, r), cw = a1 > a0, e = a1 + (cw ? 12 : -12) * 60 / r;
  const tip = p(a1 + (cw ? 1 : -1) * 900 / r, r), l = p(a1, r - w * 1.7), m = p(a1, r + w * 1.7), d = `M${f(A[0])} ${f(A[1])} A${r} ${r} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} ${cw ? 1 : 0} ${f(B[0])} ${f(B[1])}`;
  const head = `M${f(tip[0])} ${f(tip[1])} L${f(l[0])} ${f(l[1])} L${f(m[0])} ${f(m[1])}Z`;
  return pth(d, 'none', w + 3.4, SEPIA, { 'stroke-linecap': 'butt' }) + pth(head, TURN4, 2, SEPIA) + pth(d, 'none', w, TURN4, { 'stroke-linecap': 'butt' });
}
const TURN4 = '#e07b28';
function straightArrow4(x1, y1, x2, y2, w = 6) {
  const a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), n = Math.sin(a), L = Math.hypot(x2 - x1, y2 - y1);
  return g(`translate(${x1},${y1}) rotate(${f(a * 180 / Math.PI)})`, pth(`M0 ${-w / 2} L${f(L - 17)} ${-w / 2} L${f(L - 17)} ${-w * 1.7} L${f(L)} 0 L${f(L - 17)} ${w * 1.7} L${f(L - 17)} ${w / 2} L0 ${w / 2}Z`, TURN4, 2, SEPIA));
}
// The diagram's cog with some of its teeth snapped off, and what is left of them.
function snappedCog4(R, teeth, gone) {
  let s = '';
  for (let i = 0; i < teeth; i++) s += g(`rotate(${f(i * 360 / teeth)})`, gone.includes(i) ? pth(`M${R - 3} -4.5 L${R + 3} -4 L${R + 1} -1.5 L${R + 4} .5 L${R} 2 L${R + 3} 4.5 L${R - 3} 4.5Z`, '#fbefcb', 1.4, SEPIA) : rct(R - 3, -4, 10, 8, WOOD, 1.5, SEPIA, { rx: 2 }));
  return s + cog(R, 0) + pth(`M${R} 2 L${R - 9} 7 L${R - 13} 0 L${R - 22} 5`, 'none', 2, INK);
}
function millChain4(title, seed, broken) {
  let s = vigSheet(title, seed, 30);
  const hx = 150, hy = 196, cy = 388, bx = 150, R1 = 52, R2 = 27, sx = 452, saw = 62, lx = bx + R1 + R2 - 3;
  // the tower, only its outline, so that we can see in
  s += pth(`M${hx - 62} 462 L${hx - 34} ${hy + 4} Q${hx} ${hy - 46} ${hx + 34} ${hy + 4} L${hx + 62} 462`, '#efe0ba', 2, SEPIA, { 'stroke-dasharray': '8 7' }) + ln(40, 462, 560, 462, SEPIA, 2.4);
  // the upright shaft, the two cogs, the long shaft, and the saw
  s += rct(hx - 7, hy, 14, cy - hy, '#c49a64', 2, SEPIA) + rct(lx, cy - 7, sx - lx, 14, '#c49a64', 2, SEPIA);
  for (const x of [300, 366]) s += pth(`M${x - 12} 462 L${x - 5} ${cy + 8} h10 L${x + 12} 462Z`, '#b0844f', 1.8, SEPIA);
  s += g(`translate(${bx},${cy})`, broken ? snappedCog4(R1, 16, [15, 0, 1]) : cog(R1, 16, WOOD)) + g(`translate(${f(lx)},${cy}) rotate(22.5)`, cog(R2, 8, WOOD));
  s += g(`translate(${sx},${cy})`, sawBlade(saw)) + rct(sx - 92, cy - 2, 184, 12, '#b0844f', 2, SEPIA) + rct(sx + 14, cy - 34, 96, 32, '#9a6a3c', 2, SEPIA, { rx: 14 }) + ell(sx + 22, cy - 18, 9, 15, '#e0b878', 1.8, SEPIA);
  for (const x of [sx - 78, sx + 78]) s += rct(x - 5, cy + 10, 10, 64, '#b0844f', 1.8, SEPIA);
  // page 9: where it stops, ringed in red and seen up close, and the teeth at the bottom of the tower
  if (broken) {
    const mx = bx + R1 + 1, Lx = 338, Ly = 322, LR = 50;
    s += circ(mx, cy, 22, 'none', 4, '#b5392f') + ln(mx + 18, cy - 12, Lx - LR * .86, Ly + LR * .5, '#b5392f', 3);
    // up close: a whole tooth on each side, and between them three
    // splintered stubs, with dashes where the teeth ought to be
    let rim = '';
    for (const t of [-23, 23]) rim += g(`rotate(${t})`, rct(-7, -121, 14, 32, WOOD, 2, SEPIA, { rx: 2 }));
    for (const t of [-11.5, 0, 11.5]) rim += g(`rotate(${t})`, pth('M-7 -88 L-7 -97 L-3.5 -99 L-1.5 -95 L1 -101 L3 -96 L5.5 -99 L7 -95 L7 -88Z', '#fff3cf', 1.8, SEPIA) + pth('M-7 -101 V-121 H7 V-101', 'none', 1.8, '#b5392f', { 'stroke-dasharray': '4 3.4' }));
    rim += circ(0, 0, 93, WOOD, 2.2, SEPIA) + circ(0, 0, 72, 'none', 1.4, SEPIA) + pth('M4 -93 L9 -84 L2 -79 L8 -70', 'none', 2.4, INK);
    s += `<clipPath id="lens49"><circle cx="${Lx}" cy="${Ly}" r="${LR}"/></clipPath>` + circ(Lx, Ly, LR, '#fffaf0', 0, 'none') + `<g clip-path="url(#lens49)">${g(`translate(${Lx},${Ly + 100})`, rim)}</g>` + circ(Lx, Ly, LR, 'none', 4.4, '#b5392f');
    for (const [x, r] of [[176, 14], [194, -32], [206, 60]]) s += g(`translate(${x},${454}) rotate(${r})`, pth('M-6 -4 h10 l3 2 l-3 2 l3 3 l-3 1 h-10Z', WOOD, 1.4, SEPIA));
  }
  // the sails, and the wind
  let sails = '';
  for (let i = 0; i < 4; i++) sails += g(`rotate(${i * 90 + 24})`, rct(16, 2, 84, 24, '#f7efdb', 2, SEPIA) + [0, 1, 2, 3].map(k => ln(33 + k * 17, 2, 33 + k * 17, 26, SEPIA, 1.2)).join('') + rct(0, -4, 104, 7, '#8a6038', 1.8, SEPIA));
  s += g(`translate(${hx},${hy})`, sails + circ(0, 0, 10, GOLD, 2, SEPIA));
  s += windLines4([[30, 112, 52, .8], [26, 150, 36, .7]], '#5b93c4');
  // which way everything turns
  s += turnArrow4(hx, hy, 116, -62, -18) + turnArrow4(hx, hy, 116, 118, 158);
  s += pth(`M${hx - 24} 306 C${hx - 24} 318 ${hx + 18} 318 ${hx + 22} 306`, 'none', 9, SEPIA) + pth(`M${hx - 24} 306 C${hx - 24} 318 ${hx + 18} 318 ${hx + 22} 306`, 'none', 5.6, TURN4) + pth(`M${hx + 30} 296 L${hx + 12} 300 L${hx + 28} 314Z`, TURN4, 1.8, SEPIA);
  if (!broken) s += turnArrow4(sx, cy, saw + 16, -152, -92) + straightArrow4(272, cy - 24, 352, cy - 24);
  // the four steps
  const step = (x, y, n, t, grey) => (grey ? `<g opacity=".45">${stepTag(x, y, n)}</g>` : stepTag(x, y, n)) + note(x + 25, y + 8, t, 25);
  s += step(316, 112, 1, 'wind turns the sails') + step(316, 158, 2, 'sails turn the shaft') + step(316, 204, 3, broken ? 'the teeth are gone' : 'cogs pass it on') + step(316, 250, 4, broken ? 'the saw stays still' : 'the saw spins', broken);
  // and the same numbers where each thing happens
  return s + stepTag(62, 328, 1) + stepTag(198, 296, 2) + stepTag(256, 340, 3) + (broken ? `<g opacity=".45">${stepTag(516, 316, 4)}</g>` : stepTag(516, 316, 4));
}
function p4Vig8() {
  return millChain4('How a Windmill Saws', 408, false);
}
