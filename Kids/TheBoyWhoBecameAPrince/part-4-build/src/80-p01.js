/* =====================================================================
   PAGE 1 · the carriage, big and near, and Boots racing round it
   ===================================================================== */

/* ---------- Boots, flat out, right past our noses ---------- */
// One of his boots, seen from the side as the leg stretches out: the leg
// comes in at 0,0 from the left, and the toe is at the right.
function flyingBootN1() {
  return pth('M-8 -33 L56 -31 C84 -36 122 -22 126 4 C128 20 118 27 104 27 L44 31 L-8 33Z', '#8a5426', 4) +
    pth('M40 31 L106 28 C120 27 127 18 126 6 L134 8 C136 30 124 38 106 38 L42 42Z', '#4a2e18', 3) +
    pth('M70 -24 C88 -26 106 -18 110 -6', 'none', 5, '#b57a40') +
    rct(-26, -39, 32, 78, '#a8692f', 4, INK, { rx: 8 }) + rct(24, -33, 15, 65, '#5a3418', 2.6) + rct(21, -10, 21, 20, '#d9a83e', 2.6, INK, { rx: 3 });
}
// One of his front paws, bare, white and soft, reaching forward: the leg comes
// in at 0,0 from the left, and the toes are at the right.
function flyingPawN1() {
  return pth('M-34 -25 C-20 -29 -6 -27 6 -33 C34 -46 72 -34 78 -12 C84 -4 84 8 77 15 C68 36 32 40 6 28 C-8 24 -22 26 -34 25 L-26 12 L-36 2 L-26 -10Z', CAT.white, 0, 'none') +
    pth('M-34 -27.2 C-20 -29 -6 -28 6 -34 C34 -47 72 -35 78 -13 C85 -4 85 8 77 16 C68 37 32 41 6 30 C-8 27 -20 27.5 -34 27.2', 'none', 4.5) +
    pth('M79 -12 C68 -15 58 -14 50 -10 M78 14 C68 13 58 11 50 8', 'none', 4);
}
// Boots at full stretch, going right, about 1050 from his tail to his toes;
// the middle of his back at 0,0. His legs and his tail are groups of their
// own, so that they can swing: each has its hip or shoulder at 0,0.
function bootsFlyN1() {
  const F = CAT.fur, D = CAT.dark, W = CAT.white;
  const big = (d, w, col) => pth(d, 'none', w + 9, INK) + pth(d, 'none', w, col);
  const leg = (cls, x, y, turn, len, far, flip) => g(`translate(${x},${y})`, `<g class="${cls}N1">${g(`rotate(${turn})`, (far ? big(`M0 0 L${len} 0`, 42, D) : pth(`M56 0 L${len} 0`, 'none', 59, INK, { 'stroke-linecap': 'butt' }) + pth(`M0 0 L${len} 0`, 'none', 50, F)) + (far ? '' : pth(`M${len * .34} -23 q9 20 0 40 M${len * .56} -24 q8 18 0 36`, 'none', 7, D)) + g(`translate(${len},0) scale(1,${flip})`, cls === 'fore' ? flyingPawN1() : flyingBootN1()))}</g>`);
  let s = leg('hind', -232, -34, 170, 150, true, -1) + leg('fore', 176, -44, -6, 170, true, 1);
  // his tail, streaming out behind
  const tail = 'M0 0 C-70 -74 -130 -96 -196 -70 C-256 -46 -290 -76 -318 -122';
  s += g('translate(-246,-62)', `<g class="tailN1">${big(tail, 38, F)}${pth(tail, 'none', 38, D, { 'stroke-dasharray': '15 40', 'stroke-linecap': 'butt', 'stroke-dashoffset': '-36' })}</g>`);
  // his long body, his stripes and his white front
  const body = 'M-282 -18 C-300 -92 -226 -140 -110 -124 C0 -108 90 -140 186 -130 C258 -120 270 -40 216 12 C150 58 50 12 -50 30 C-150 48 -262 62 -282 -18Z';
  s += pth(body, F, 5);
  s += pth('M238 -60 C246 -20 216 20 160 30 C110 34 60 22 10 24 C70 2 130 8 168 -24 C190 -44 210 -64 238 -60Z', W, 0, 'none');
  s += pth('M-214 -128 q16 44 -6 84 M-158 -128 q18 44 -2 82 M-100 -122 q18 40 0 76 M-42 -117 q16 36 0 68 M18 -118 q14 34 -2 62', 'none', 11, D);
  s += leg('hind', -222, -4, 160, 168, false, -1) + leg('fore', 168, -20, 12, 190, false, 1);
  // his head, and a big open grin
  s += g('translate(262,-128) rotate(7)', `<g class="headN1">${catHead(0, 0, 96, 'bright', false, .5)}</g>`);
  return s;
}

/* ---------- the carriage, near enough to see who is in it ---------- */
// The bottom of its windows, and who is looking out of them, holding on to
// the sill: x is the middle of each one's head, k how big they are drawn (so
// that all three heads come out the same size) and y how high up. In the
// carriage's own units.
const SILL_N1 = -113;
const RIDERS_N1 = [
  { sp: PRINCESS, x: -50.5, k: .47, y: -37 },
  { sp: PRINCE, x: -24, k: .45, y: -40 },
  { sp: Object.assign({}, KING, { hat: null }), x: 37, k: .4, y: -25 }
];
// A hand holding on to the sill from inside: four fingers over the edge.
function sillHandN1(x, sp, sleeve) {
  let s = rct(x - 3.7, SILL_N1 - 7.4, 7.4, 7, sleeve, 1.5, INK, { rx: 2 });
  for (let i = 0; i < 4; i++) s += rct(x - 4 + i * 2, SILL_N1 - 3.4, 2, 6, sp.skin, .9, INK, { rx: 1 });
  return s;
}
// The king's crown, loose on his head: the middle of his head at 0,0.
function looseCrownN1() {
  return pth('M-10.5 -8 L-12 -17 L-6.6 -12.5 L-3.6 -19 L0 -13 L3.6 -19 L6.6 -12.5 L12 -17 L10.5 -8 Q0 -5.5 -10.5 -8Z', GOLD, 1.5) + [[-12, -17.5], [-3.6, -19.5], [3.6, -19.5], [12, -17.5]].map(([x, y]) => circ(x, y, 1.2, '#fbf6ea', .8)).join('') +
    pth('M-11 -6 Q0 -3.4 11 -6 L11 -9 Q0 -6.4 -11 -9Z', '#fbf6ea', 1.2) + circ(0, -10.2, 1.5, '#9e2b2f', .8) + circ(-6, -10.8, 1.2, '#2b4a8b', .8) + circ(6, -10.8, 1.2, '#2b4a8b', .8);
}
// The same carriage as northCoach(), but with bigger windows, and the three of
// them looking out.
function nearCoachN1() {
  const [man, h] = coachman({ eyes: 'open', mouth: 'smile' });
  let s = royalCoach() + man;
  for (const x of [-58, 58]) s += ln(x, -184, x, -252, INK, 2.6) + `<g class="flag31">${pth(`M${x} -252 L${x + 34} -243 L${x} -232Z`, '#9e2b2f', 1.4, INK)}</g>`;
  const wins = [[-64, 54], [10, 54]];
  let inside = '', hands = '';
  RIDERS_N1.forEach(r => {
    const who = face => person(r.sp, { face });
    inside += g(`translate(${r.x},${r.y})`, `<g class="riderN1">${g(`scale(${r.k})`, `<g class="calmN1">${who({ eyes: 'open', mouth: r.sp === PRINCE ? 'smile' : 'grin' })}</g><g class="wheeN1" visibility="hidden">${who({ eyes: 'wide', brows: 'shock', mouth: r.sp === PRINCE ? 'grin' : 'O' })}</g>`)}${r.k === .4 ? g('translate(0,-107.5)', `<g class="crownN1">${looseCrownN1()}</g>`) : ''}</g>`);
    for (const k of [-1, 1]) hands += sillHandN1(r.x + k * 8, r.sp, r.sp.robe ? '#fbf6ea' : r.sp.shirt);
  });
  s += `<clipPath id="windowsN1">${wins.map(([x, w]) => `<rect x="${x}" y="-161" width="${w}" height="48" rx="4"/>`).join('')}</clipPath>`;
  s += wins.map(([x, w]) => rct(x, -161, w, 48, '#cfe3f4', 0, 'none', { rx: 4 })).join('');
  s += `<g clip-path="url(#windowsN1)">${inside}</g>` + wins.map(([x, w]) => rct(x, -161, w, 48, 'none', 2.6, INK, { rx: 4 })).join('') + hands;
  const hand = [(h[0] - 250) / .9, h[1] / .9];
  return `<g class="boxN1">${fineLines(s, .78)}</g><g class="horseN1">${g('translate(250,0) scale(.9)', fineLines(harnessBehind() + coachHorse() + harnessOver(hand), .8))}</g>`;
}

/* ---------- page 1 ---------- */
const COACH_N1 = { x: 236, y: 692, k: 2.08 }, FAR_BOOTS_N1 = [1092, 598, .66];
// Page 1: “The golden carriage rolled on into the northern lands, with Boots
// racing far ahead.” A bright cold morning. The carriage is big and near, and
// at its windows are the princess and the prince, and the king. Ahead of them
// the road bends right round the foot of the bare mountain, and there goes
// Boots. On the verge last night's fire is still smoking. Tap Boots and he
// is off, and a moment later he comes flying right past our noses, and the
// carriage goes bouncing after him. Tap the carriage and it bounces along, with
// everyone in it holding on tight and the king's crown hopping on his head.
function p4PageN1() {
  const look = FARM_LOOK.autumn, road = '#dcc592', roadE = '#a8916a';
  let s = morningSky('skyN1', 520);
  s += circ(1120, 372, 250, 'url(#sunGlow)', 0, 'none', { opacity: .95 }) + circ(1120, 372, 40, '#fff6d2', 0, 'none');
  s += cloud(560, 86, 110) + cloud(1060, 112, 84);
  s += bareMountain(800, 470, 960, 412);
  // the far fields, with mist lying in them
  s += pth('M-10 462 C200 450 420 470 640 464 C860 458 1040 470 1210 456 L1210 810 L-10 810Z', '#c9cfa0', 2, '#8f9668');
  s += mist(320, 1230, 482, 24, .55) + mist(-60, 460, 492, 20, .5);
  // the nearer ground, and the cutting, come right down to the road
  s += pth('M-10 528 C200 512 420 520 640 512 C800 506 880 486 1000 486 C1080 486 1150 494 1210 490 L1210 810 L-10 810Z', look.ground, 2.2, look.edge);
  s += leafyTree(26, 590, 380, 271, 'autumn');
  for (const [x, y, w] of [[668, 552, 17], [720, 536, 13], [824, 548, 15], [950, 556, 13]]) s += stump(x, y, w);
  // the road: in from the left, round the bend on the right, and away behind
  s += pth('M-20 586 C200 578 520 600 760 604 C880 606 1000 604 1060 592 C1110 582 1128 566 1108 552 C1080 538 1020 532 986 522 C962 514 966 504 1010 498 C1060 490 1130 486 1212 485 L1212 499 C1140 500 1070 503 1044 509 C1028 514 1050 520 1090 526 C1160 538 1208 556 1196 594 C1182 640 1080 680 960 702 C840 722 700 730 560 732 C360 736 180 734 -20 728Z', road, 1.8, roadE);
  s += pth('M-20 640 C240 650 640 668 960 640 M-20 700 C240 706 660 706 940 672', 'none', 4, 'rgba(150,120,70,.35)', { 'stroke-linecap': 'round' });
  for (const [x, y, w] of [[640, 614, 6], [1000, 668, 8], [1080, 636, 6], [590, 716, 9]]) s += ell(x, y, w, w * .5, '#b9b0a0', 1.4);
  s += pawTrail([[900, 640], [960, 634], [1016, 622], [1052, 612]], () => 1.7, () => 30, .5, '#8a5a2c');
  // Boots, racing ahead
  const [bx, by, bk] = FAR_BOOTS_N1;
  s += `<g data-tap="dashN1" data-px="1092" data-py="490">${rct(1006, 484, 190, 140, 'transparent', 0, 'none')}<g class="farN1" transform="translate(${bx},${by}) scale(${bk})">${ell(0, 4, 74, 8, 'rgba(60,45,20,.22)', 0, 'none')}<g class="farlegsN1">${fineLines(bootsDashN00(), .9)}</g>${pth('M-112 -46 l-34 0 M-108 -30 l-46 0 M-114 -14 l-28 0', 'none', 3.4, '#fff8dc', { 'stroke-linecap': 'round' })}</g></g>`;
  // the carriage
  const C = COACH_N1;
  s += longShadow(470, 702, 470, 26) + longShadow(900, 694, 250, 18, .15);
  s += `<g data-tap="bounceN1" data-px="240" data-py="210">${g(`translate(${C.x},${C.y}) scale(${C.k})`, `<g class="rollN1">${nearCoachN1()}</g>`)}</g>`;
  // nearest of all, the verge: last night's camp, its fire still smoking
  s += pth('M-10 752 C200 738 420 758 640 752 C860 746 1040 728 1210 716 L1210 810 L-10 810Z', '#9fae58', 2.4, '#6f7f3e');
  let log = rct(-86, -30, 172, 32, '#7a5230', 2.6, INK, { rx: 13 }) + pth('M34 -19 h36 M-76 -10 h24 M44 -8 h24', 'none', 1.5, '#4a2e18') + ell(84, -14, 10, 16, '#dcae6e', 2) + ell(84, -14, 5, 8, 'none', 1, SEPIA);
  log += pth('M-58 -31 C-44 -41 -8 -42 14 -34 C20 -24 16 -12 22 2 C10 4 2 0 -8 8 C-16 14 -22 24 -32 22 C-38 14 -46 12 -52 2 C-60 -8 -54 -20 -58 -31Z', '#a8322f', 2.3) + pth('M-40 -36 C-36 -20 -42 -6 -34 14 M-14 -38 C-8 -24 -16 -12 -10 4', 'none', 1.8, '#6e1c1e') + pth('M-57 -22 C-40 -28 -8 -30 17 -24 M-54 -2 C-44 8 -38 8 -33 14 C-24 16 -18 4 -10 0 C2 -8 10 -4 20 -6', 'none', 2.6, '#e8c060');
  s += g('translate(930,776) rotate(-2)', log);
  s += `<g data-tap="fireN1" data-px="1106" data-py="660">${rct(1040, 640, 136, 150, 'transparent', 0, 'none')}${g('translate(1106,776) scale(.96)', campFire({ smoke: true }))}<g class="smoke41">${pth('M1106 718 C1094 698 1118 684 1106 664 C1100 652 1114 642 1108 628', 'none', 8, 'rgba(236,232,224,.75)', { 'stroke-linecap': 'round' })}</g></g>`;
  s += meadow(4101, 0, 800, 764, 800, 30, '#66782c', ['#e3b03a', '#d9822b']) + meadow(4102, 800, 1200, 790, 800, 12, '#66782c', ['#e3b03a', '#d9822b']);
  s += longGrass(40, 806, 150, 60, 411, '#7f8f42');
  // Boots again, huge, waiting out of sight on the left, with the wind behind him
  s += `<g class="nearN1" transform="translate(-1400,470)" visibility="hidden">${pth('M-560 -40 H-900 M-520 20 H-1010 M-600 -110 H-860 M-470 84 H-840', 'none', 13, 'rgba(255,250,228,.85)')}${bootsFlyN1()}</g>`;
  return s;
}
// Boots dashes off round the bend. A moment's peace... and whoosh, he comes
// from behind and goes past right under our noses, enormous, and the
// carriage goes bouncing along after him. Then here he is again, out from
// behind the carriage, back to where he was.
function tapDashN1(c) {
  const pg = c.pg;
  if (pg.busyDashN1) return;
  pg.busyDashN1 = true;
  const q = k => pg.querySelector('.pic .' + k + 'N1');
  const far = q('far'), legs = q('farlegs'), near = q('near'), tail = q('tail'), head = q('head'), fore = pg.querySelectorAll('.pic .foreN1'), hind = pg.querySelectorAll('.pic .hindN1');
  const [bx, by, bk] = FAR_BOOTS_N1;
  c.pop(1086, 490, 'zoom!', 36);
  c.pop(640, 190, 'WHOOSH!', 96, 1150);
  c.later(() => bounceAlongN1(c, true), 1700);
  c.later(() => c.sparks(260, 690, 12, ['#dcc592', '#efe0b8', '#d9822b', '#c0502a'], 170), 1500);
  c.later(() => c.sparks(760, 700, 12, ['#dcc592', '#efe0b8', '#d9822b', '#c0502a'], 170), 1800);
  playN00(c, 5000, t => {
    // far off: away to the right, and later in again from the left
    const gone = t > 620 && t < 3350;
    const x = t <= 620 ? bx - 16 * Math.sin(Math.min(1, t / 200) * Math.PI) + 230 * (Math.max(0, t - 200) / 420) ** 2 : t < 3350 ? -120 : -120 + (bx + 120) * (1 - (1 - (t - 3350) / 1650) ** 1.7);
    const y = t < 3350 ? by : by + 8 * (1 - slideN00(t, 4200, 5000)), run = t < 5000 ? Math.sin(t / 60) : 0;
    far.setAttribute('transform', `translate(${f(x)},${f(y)}) scale(${bk})`);
    far.setAttribute('visibility', gone ? 'hidden' : 'visible');
    legs.setAttribute('transform', t < 5000 ? `translate(0,${f(-7 * Math.abs(run))}) rotate(${f(3 * run)})` : '');
    // close up: in like an arrow, slow for just long enough to see him, and out
    const on = t > 1000 && t < 2400;
    const X = t < 1400 ? -1150 + 1610 * (1 - (1 - Math.max(0, t - 1000) / 400) ** 2.2) : t < 1950 ? 460 + 190 * (t - 1400) / 550 : 650 + 2050 * ((t - 1950) / 450) ** 1.9 + 155 * (t - 1950) / 450;
    near.setAttribute('visibility', on ? 'visible' : 'hidden');
    if (!on) return;
    const w = Math.sin((t - 1000) / 95);
    near.setAttribute('transform', `translate(${f(X)},${f(548 - 30 * Math.sin((t - 1000) / 1400 * Math.PI))}) scale(1.06) rotate(${f(-2 + 2 * w)})`);
    fore.forEach((e, i) => e.setAttribute('transform', `rotate(${f(8 * Math.sin((t - 1000) / 95 + i))})`));
    hind.forEach((e, i) => e.setAttribute('transform', `rotate(${f(-8 * Math.sin((t - 1000) / 95 + i))})`));
    tail.setAttribute('transform', `rotate(${f(9 * Math.sin((t - 1000) / 120))})`);
    head.setAttribute('transform', `rotate(${f(-3 * w)})`);
  }, 1600, () => { pg.busyDashN1 = false; });
}
// The carriage bounces along: four hops, each smaller than the last. The
// horse trots, the flags fly and the wheels go round. In the windows they
// all hold on to the sill, popping up each time the carriage comes down, and
// the king's crown hops highest of all.
function bounceAlongN1(c, chasing) {
  const pg = c.pg;
  if (pg.busyBounceN1) return;
  pg.busyBounceN1 = true;
  const q = k => pg.querySelectorAll(`.pic .${k}N1`), roll = q('roll')[0], box = q('box')[0], horse = q('horse')[0], crownEl = q('crown')[0], riders = q('rider');
  const HOPS = 5, MS = 2900;
  c.once(roll, 'rolling', 2600);
  c.pop(230, 180, 'boing!', 46);
  if (!chasing) c.pop(480, 200, 'boing!', 38, 620);
  c.pop(250, 210, 'hold on!', 42, 1300);
  // how high a hop is, t into the scene; each is lower than the one before
  const hop = t => (t <= 0 || t >= MS ? 0 : (1 - t / MS) * Math.abs(Math.sin(t / MS * Math.PI * HOPS)));
  const tr = (el, v) => el.setAttribute('transform', v);
  playN00(c, MS, t => {
    const u = t / MS, tilt = t < MS ? (1 - u) * Math.sin(u * Math.PI * HOPS) : 0;
    tr(roll, `translate(${f(24 * Math.sin(u * Math.PI))},0)`);
    tr(box, `translate(0,${f(-15 * hop(t))}) rotate(${f(-3.6 * tilt)})`);
    tr(horse, `translate(0,${f(-4 * hop(t + 120))})`);
    const up = t > 60 && t < MS - 500;
    riders.forEach((el, i) => tr(el, `translate(0,${f(-6.5 * hop(t - 150 - i * 50))}) rotate(${f(4 * tilt * (i % 2 ? -1 : 1))} 0 -80)`));
    q('calm').forEach(el => el.setAttribute('visibility', up ? 'hidden' : 'visible'));
    q('whee').forEach(el => el.setAttribute('visibility', up ? 'visible' : 'hidden'));
    tr(crownEl, `translate(0,${f(-7 * hop(t - 300))}) rotate(${f(14 * tilt)})`);
  }, 300, () => { pg.busyBounceN1 = false; });
}
function tapBounceN1(c) { bounceAlongN1(c); }
function tapFireN1(c) {
  c.once(c.el, 'puffing41', 2000);
  c.pop(1106, 640, 'pssssh…', 28);
}
