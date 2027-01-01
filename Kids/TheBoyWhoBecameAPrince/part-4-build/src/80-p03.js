/* =====================================================================
   PART FOUR · page 3: the king is the law
   The robbers sulk back to back on an upturned basket, their tummies
   rumbling. The king has come down to their level: he kneels in the mud in
   his best robe, stern but kind, one finger up, and the prince stands beside
   him. Far behind them the farmer has dozed off against his dog.
   Both taps are little scenes, run by playN02 (80-p02.js).
   ===================================================================== */

/* ---------- the king, kneeling ---------- */
// The king's arms are drawn here, so that one can move: this takes person()'s
// own arms off again. (stubN03 is an arm with no length, easy to find.)
EXTRA_POSES.stubN03 = ({ sx, sy }) => [[sx, sy], [sx, sy]];
function armlessN03(sp, svg) {
  const H = sp.H, sy = -H + sp.headR * 2.07 + H * .06, w = H * .06;
  for (const side of [-1, 1]) {
    const x = side * H * .14 * .86, d = `M${f(x)} ${f(sy)} L${f(x)} ${f(sy)}`;
    for (const bit of [limb(d, w * 1.12, sp.shirt), limb(d, w, sp.shirt), sp.robe ? circ(x, sy, w * .78, '#fbf6ea', 1.6) : '', circ(x, sy, w * .62, sp.skin, 2.2)]) if (bit) svg = svg.replace(bit, '');
  }
  return svg;
}
// A hand with its first finger up, the wrist at 0,0.
function fingerUpN03() {
  const S = KING.skin;
  return limb('M-4 -14 L-5 -37', 6.6, S) + pth('M-11 -4 C-14 -12 -13 -20 -6 -22 C2 -24 11 -22 12 -14 C13 -6 9 1 2 2 C-4 3 -9 1 -11 -4Z', S, 2.2) +
    pth('M-1 -21 C0 -16 0 -13 -2 -10 M5 -21 C6 -16 6 -13 4 -10', 'none', 1.6) + pth('M-11 -9 C-6 -14 2 -12 4 -7 C2 -3 -4 -5 -8 -3', S, 1.9) + pth('M-7 -36 q2 -2 4 0', 'none', 1, '#b98a6a');
}
// His arm, from his shoulder to where his wrist is, bending outwards.
const ARM_N03 = { sx: -35, sy: -132, L: 47 };
function kingArmN03(x, y) {
  const A = ARM_N03, [ex, ey] = kneeN02(A.sx, A.sy, x, y, A.L), R = KING.shirt;
  const cx = ex + (x - ex) * .86, cy = ey + (y - ey) * .86, a = Math.atan2(y - ey, x - ex) * 180 / Math.PI + 90;
  return limb(`M${A.sx} ${A.sy} L${f(ex)} ${f(ey)} L${f(cx)} ${f(cy)}`, 20, R) + g(`translate(${f(x)},${f(y)})`, fingerUpN03()) +
    g(`translate(${f(cx)},${f(cy)}) rotate(${f(a)})`, rct(-14, -8, 28, 15, '#fbf6ea', 2, INK, { rx: 6 }) + pth('M-7 -3 l2 4 l2 -4 M4 -3 l2 4 l2 -4', 'none', 1.3, '#3a3330'));
}
// Stern, but not angry: his ordinary eyebrows, drawn down a little in the middle.
function sternBrowsN03(svg, cy, r) {
  for (const k of [-1, 1]) {
    const x = k * r * .36, y = cy - r * .28;
    svg = svg.replace(pth(`M${f(x - r * .15)} ${f(y)} Q${f(x)} ${f(y - r * .08)} ${f(x + r * .15)} ${f(y)}`, 'none', Math.max(1.3, r * .06)),
      pth(`M${f(x + k * r * .19)} ${f(y - r * .01)} Q${f(x)} ${f(y - r * .1)} ${f(x - k * r * .18)} ${f(y + r * .05)}`, 'none', r * .1, '#8d8578'));
  }
  return svg;
}
const FINGER_N03 = [-84, -150];
const KINGAT_N03 = { x: 898, y: 770, k: 2.3, down: 92 };
function kingN03() {
  const sp = KING, K = KINGAT_N03, r = sp.headR, R = sp.shirt, E = '#fbf6ea';
  const stern = { eyes: 'open', brows: 'normal', mouth: 'say' }, soft = { eyes: 'open', brows: 'normal', mouth: 'smile', look: -1 }, wow = { eyes: 'wide', brows: 'shock', mouth: 'O' };
  const [all, cy] = headlessN02(sp, person(sp, { face: stern, arms: { L: 'stubN03', R: 'stubN03' } }), stern);
  const body = `<clipPath id="kingtopN03"><rect x="-120" y="-330" width="240" height="184"/></clipPath><g clip-path="url(#kingtopN03)">${armlessN03(sp, all)}</g>`;
  // the robe: over the knee he has up, and lying in folds on the mud behind him
  const robe = 'M-52 -62 C-66 -70 -84 -70 -92 -56 C-98 -40 -96 -20 -100 -4 C-60 4 60 6 124 0 C112 -20 84 -34 66 -44 C58 -50 54 -56 52 -62Z';
  const shade = ell(6, 0, 122, 9, 'rgba(44,30,70,.3)', 0, 'none');
  let low = pth('M-92 -2 C-112 -14 -126 -10 -126 0Z', '#3a2a1e', 2.4) + pth(robe, R, 2.6);
  low += pth('M-101 -14 C-60 -6 50 -5 106 -15 C114 -10 120 -5 124 0 C60 7 -60 5 -100 -3Z', E, 2) + ermineSpots(-90, -7, 186, 5, 15);
  low += pth('M-86 -50 C-82 -34 -84 -24 -86 -15 M-40 -52 C-50 -34 -52 -22 -54 -12 M44 -54 C56 -38 70 -26 84 -16 M30 -50 C36 -34 44 -22 50 -11', 'none', 2, '#6e1a20');
  low += pth('M-13 -66 C-12 -44 -18 -26 -22 -11 L6 -10 C8 -28 12 -46 13 -66Z', E, 1.8) + pth('M-3 -52 l2 5 l2 -5 M-6 -32 l2 5 l2 -5', 'none', 1.5, '#3a3330');
  // his other hand, resting on his leg
  const rest = limb('M35 -134 L66 -100 L52 -70', 20, R) + circ(44, -56, 11, sp.skin, 2.2) + pth('M38 -52 l1 7 M44 -50 v7 M50 -52 l-1 6', 'none', 1.5) + g('translate(50,-68) rotate(26)', rct(-14, -7, 28, 14, E, 2, INK, { rx: 6 }));
  const eyes = eyesN02('kingpupilsN03', cy, r, -1, .25);
  const heads = partN02('kingsternN03', sternBrowsN03(head(sp, 0, cy, r, stern), cy, r) + eyes) + partN02('kingsoftN03', head(sp, 0, cy, r, soft)).replace('<g ', '<g visibility="hidden" ') + partN02('kingwowN03', head(sp, 0, cy, r, wow)).replace('<g ', '<g visibility="hidden" ');
  // his body, then the robe over his knees, and a gold belt where they meet
  const lean = s => partN02('kingtopN03', g('rotate(-6 0 -60)', s));
  const belt = pth('M-53 -66 Q0 -54 54 -66 L55 -55 Q0 -42 -55 -55Z', GOLD, 2.2) + rct(-9, -62, 18, 17, '#f3d34a', 2, INK, { rx: 3 });
  const top = lean(belt + rest + partN02('kingarmN03', kingArmN03(...FINGER_N03)) + g(`translate(0,${K.down})`, partN02('kingheadN03', heads, `rotate(-4 0 ${f(cy + r)})`)));
  return g(`translate(${K.x},${K.y}) scale(${K.k})`, fineLines(shade + lean(g(`translate(0,${K.down})`, body)) + low + top, .62));
}

/* ---------- the robbers on their basket ---------- */
const SIT_N03 = { x: 356, y: 774, k: 2.02, seat: 56 };
const PAIR_N03 = [
  { id: 'tallN03', sp: ROBBER_TALL_BARE, dir: -1, x: 294, rot: -4, face: { eyes: 'open', brows: 'cross', mouth: 'growl' }, arms: { L: 'fold4', R: 'fold4' }, marks: [-92, 60] },
  { id: 'shortN03', sp: ROBBER_SHORT_BARE, dir: 1, x: 440, rot: 4, face: { eyes: 'open', brows: 'cross', mouth: 'frown' }, arms: { L: 'tummy4', R: 'tummy4' }, marks: [-86, 58] }
];
const LOOK_N03 = [1, -.35];
function sitterN03(P) {
  const { sp, id } = P, r = sp.headR, lift = -SIT_N03.seat - (-sp.H + r * 2.07 + sp.H * .03 + sp.H * sp.torso);
  const o = { face: P.face, arms: P.arms, over: P.arms.L === 'fold4' ? foldedArms(sp) : '' };
  const [body, cy0] = headlessN02(sp, sulker4(sp, P.dir, SIT_N03.seat, o), P.face), cy = cy0 + lift;
  const shock = Object.assign({}, P.face, { brows: 'shock', mouth: 'O' }), meek = Object.assign({}, P.face, { brows: 'worried', mouth: 'flat' });
  const at = e => head(sp, 0, cy, r, e), hide = s => s.replace('<g ', '<g visibility="hidden" ');
  const heads = partN02(id + 'cross', at(P.face)) + hide(partN02(id + 'shock', at(shock))) + hide(partN02(id + 'meek', at(meek))) + eyesN02(id + 'pupils', cy, r, ...LOOK_N03);
  // the lump that goes down when he gulps
  const lump = hide(partN02(id + 'gulp', ell(0, 0, r * .2, r * .15, sp.skin, 2)));
  const [my, mw] = P.marks, tum = partN02(id + 'tum', rumbleMarks4(mw * .8, INK, [P.dir]).replace(/width="2.6"/g, 'width="5"') + rumbleMarks4(mw * .8, '#ffe6a6', [P.dir]));
  return g(`translate(${P.x},${SIT_N03.y})`, partN02(id, g(`rotate(${P.rot}) scale(${SIT_N03.k})`, fineLines(partN02(id + 'body', body + lump + partN02(id + 'head', heads)), .62) + g(`translate(0,${my}) scale(1.25)`, tum))));
}
// One robber at one moment. o.up: how high he has been bounced; o.spin; o.rumble:
// how hard his tummy is going; o.look; o.face; o.gulp: how far down the lump is.
function setSitterN03(part, P, o) {
  const { sp, id } = P, r = sp.headR, lift = -SIT_N03.seat - (-sp.H + r * 2.07 + sp.H * .03 + sp.H * sp.torso), neck = lift - sp.H + r * 2.1, q = o.rumble || 0;
  moveN02(part, id, `translate(0,${f(-(o.up || 0))}) rotate(${f(o.spin || 0)} 0 -200)`);
  moveN02(part, id + 'body', q || o.squash ? `translate(0,${-SIT_N03.seat}) scale(${f3N02(1 + q * .06 + (o.squash || 0) * .07)},${f3N02(1 - Math.abs(q) * .025 - (o.squash || 0) * .09)}) translate(0,${SIT_N03.seat})` : '');
  moveN02(part, id + 'tum', `scale(${f3N02(1 + Math.abs(q) * .5)}) rotate(${f(q * 7)})`);
  moveN02(part, id + 'head', `translate(0,${f(o.sink || 0)}) rotate(${f(o.tilt || 0)} 0 ${f(neck)})`);
  const look = o.look || LOOK_N03, face = o.face || 'cross';
  lookN02(part, id + 'pupils', r, look[0], look[1]);
  for (const k of ['cross', 'shock', 'meek']) seeN02(part, id + k, face === k);
  const on = o.gulp > 0 && o.gulp < 1;
  seeN02(part, id + 'gulp', on);
  if (on) moveN02(part, id + 'gulp', `translate(0,${f(neck - r * .1 + o.gulp * r * .42)})`);
}
function setKingN03(part, o) {
  const [x, y] = o.finger || FINGER_N03, r = KING.headR, cy = -KING.H + r * 1.15;
  const arm = fineLines(kingArmN03(x, y), .62);
  part('kingarmN03').forEach(el => { if (el.was !== arm) { el.innerHTML = arm; el.was = arm; } });
  moveN02(part, 'kingtopN03', `rotate(${f(o.lean || 0)} 0 -50)`);
  moveN02(part, 'kingheadN03', `rotate(${f(-4 + (o.tilt || 0))} 0 ${f(cy + r)})`);
  const face = o.face || 'stern';
  for (const k of ['stern', 'soft', 'wow']) seeN02(part, 'king' + k + 'N03', face === k);
}

/* ---------- the page ---------- */
const PRINCE_N03 = [{ eyes: 'open', look: -1, brows: 'worried', mouth: 'small' }, { eyes: 'closed', brows: 'normal', mouth: 'grin' }];
function pLawN03() {
  const look = FARM_LOOK.autumn;
  let s = morningSky('skyN03', 330) + circ(1130, 120, 280, 'url(#sunGlow)', 0, 'none', { opacity: .9 }) + cloud(470, 84, 110);
  s += bareMountain(760, 300, 1300, 290);
  s += pth('M-10 296 C300 286 800 300 1210 290 L1210 810 L-10 810Z', '#c9cfa0', 2, '#8f9668') + mist(300, 900, 318, 18, .6);
  s += farmHedge(-20, 1230, 408, 84, 4303) + pth('M-10 404 C300 396 800 410 1210 402 L1210 810 L-10 810Z', look.ground, 2.2, look.edge) + meadow(4304, 0, 1200, 410, 470, 34, '#5f7a2c');
  s += pth('M-10 500 C260 486 520 498 760 490 C960 486 1100 496 1210 488 L1210 810 L-10 810Z', '#7a5030', 2.4, '#4f331c');
  // the farmer, who has dozed off, a long way behind
  s += g(`translate(322,474) scale(.33) translate(-764,-660)`, farmerN02() + g(`translate(${DOG_N02.x},${DOG_N02.y}) scale(${DOG_N02.k})`, fineLines(sittingDogN02(), .8)));
  s += pth('M-10 620 C300 608 800 624 1210 612 M-10 726 C300 716 800 732 1210 720', 'none', 2, '#5a3a20') + pth('M560 560 q36 -7 74 0 M40 660 q36 -7 74 0 M610 676 q30 -6 60 0 M600 760 q30 -6 60 0', 'none', 3, '#a87a4a');
  for (const [x, y, k, hole] of [[646, 606, 1.15, 1], [30, 600, 1.1, 1]]) s += g(`translate(${x},${y}) scale(${k})`, fineLines(hole ? turnipHole() : turnipPlant(4400 + x), .9));
  // the prince, standing beside the king
  s += ell(1094, 712, 110, 14, 'rgba(44,30,70,.25)', 0, 'none') + g('translate(1094,712) scale(2.2)', fineLines(partN02('princeN03', person(PRINCE, { face: PRINCE_N03[0], arms: { L: 'heart', R: 'down' } })) + partN02('princegrinN03', person(PRINCE, { face: PRINCE_N03[1], arms: { L: 'heart', R: 'down' } })).replace('<g ', '<g visibility="hidden" '), .62));
  s += `<g data-tap="lawN03" data-px="860" data-py="240">${kingN03()}</g>`;
  // the king's two guards, one on each side of the robbers
  s += `<g data-tap="guardN03" data-px="130" data-py="150">${[[0, 178, 690, -1, 1], [1, 522, 690, 1, -1]].map(([n, x, y, side, look]) => ell(x, y, 92, 12, 'rgba(44,30,70,.25)', 0, 'none') + g(`translate(${x},${y}) scale(1.86)`, fineLines(guardP4(n, side, { look, lookDown: true }, n ? 'poleBN03' : 'poleAN03'), .62))).join('')}</g>`;
  s += ell(SIT_N03.x, SIT_N03.y, 330, 20, 'rgba(44,30,70,.25)', 0, 'none');
  s += `<g data-tap="tuneN03" data-px="340" data-py="280">${g(`translate(${SIT_N03.x},${SIT_N03.y})`, partN02('basketN03', g(`scale(${SIT_N03.k})`, fineLines(bushel4(), .7))))}${PAIR_N03.map(sitterN03).join('')}</g>`;
  return s;
}

/* ---------- tap the robbers: the tummy tune ---------- */
// When each tummy rumbles: [second, who], faster and faster.
const BEATS_N03 = [[.05, 0], [.65, 1], [1.2, 0], [1.65, 1], [2.02, 0], [2.32, 1], [2.56, 0], [2.76, 1], [2.92, 0], [3.05, 1], [3.16, 0], [3.25, 1]];
const HOP_N03 = [3.4, 4.15];
function poseTuneN03(part, t) {
  const [a, b] = HOP_N03, u = (t - a) / (b - a), air = u > 0 && u < 1 ? 4 * u * (1 - u) : 0, land = t >= b ? Math.max(0, 1 - (t - b) / .35) * Math.cos((t - b) * 16) : 0;
  const all = t > 2.5 && t < a ? softN02(t, 2.5, a) : 0;
  PAIR_N03.forEach((P, i) => {
    let q = all * Math.sin(t * 46 + i * 2);
    for (const [at, who] of BEATS_N03) if (who === i && t > at && t < at + .5) q += Math.sin((t - at) * (i ? 52 : 34)) * (1 - (t - at) / .5);
    setSitterN03(part, P, t <= 0 ? {} : { rumble: q, up: air * (i ? 150 : 120), spin: air * (i ? 9 : -9), squash: land, face: t > 2.3 ? 'shock' : 'cross',
      look: t > 2.3 ? [air ? 0 : (i ? -.7 : .7), air ? -1.2 : 1] : [keysN02(t, [[0, 1], [.25, i ? -.4 : .2], [2.3, i ? -.4 : .2]]), .9], tilt: q * 2 });
  });
  moveN02(part, 'basketN03', `translate(${f(all * Math.sin(t * 50) * 4)},${f(-air * 56)}) rotate(${f(air * 9 + all * Math.sin(t * 38) * 1.5)}) scale(${f3N02(1 + land * .05)},${f3N02(1 - land * .1)})`);
  const wow = t > 2.7 && t < 4.4;
  setKingN03(part, { face: wow ? 'wow' : 'stern', lean: keysN02(t, [[2.5, 0], [3.3, 5], [4.1, 6], [4.7, 0]]), finger: [keysN02(t, [[2.5, -84], [3.2, -76], [4.2, -76], [4.7, -84]]), keysN02(t, [[2.5, -150], [3.2, -138], [4.2, -138], [4.7, -150]])] });
  seeN02(part, 'princeN03', !wow); seeN02(part, 'princegrinN03', wow);
}
function tapTuneN03(c) {
  playN02(c, 4.9, poseTuneN03, 3.0, [[.05, 120, 590, 'GRRRUM', 48], [.65, 610, 590, 'gurgle', 30], [1.2, 120, 510, 'GRRRUM', 48], [1.65, 600, 520, 'gurgle', 30], [2.02, 140, 290, 'GRUM', 44], [2.32, 590, 450, 'gur', 28], [2.56, 170, 220, 'GRUM', 44], [2.76, 620, 400, 'gle', 28], [3.4, 420, 170, 'BOING!', 80], [4.15, 350, 764, 'flump!', 54]]);
}

/* ---------- tap the king: follow the finger ---------- */
function poseLawN03(part, t) {
  // where the finger goes: up, down, left, right, and home
  const way = [[0, -84, -150], [.4, -80, -204], [.75, -80, -204], [1.1, -92, -96], [1.45, -92, -96], [1.8, -120, -152], [2.1, -120, -152], [2.45, -56, -158], [2.8, -56, -158], [3.2, -84, -150]];
  const x = keysN02(t, way.map(q => [q[0], q[1]])), y = keysN02(t, way.map(q => [q[0], q[2]]));
  PAIR_N03.forEach((P, i) => {
    const late = Math.max(0, t - .07 - i * .05), fx = keysN02(late, way.map(q => [q[0], q[1]])), fy = keysN02(late, way.map(q => [q[0], q[2]]));
    // (further left than he is really pointing, so that it shows)
    const look = [Math.max(-1.1, Math.min(1.2, 1 + (fx + 84) / 18)), Math.max(-1.3, Math.min(1.3, -.35 + (fy + 150) / 34))];
    const g0 = 3.05 + i * .3, gulp = (t - g0) / .5, down = Math.max(0, Math.sin(Math.max(0, Math.min(1, gulp)) * Math.PI));
    setSitterN03(part, P, t <= 0 ? {} : { look: t > 3.1 ? LOOK_N03 : look, face: t > .2 && t < 4.3 ? 'meek' : 'cross', tilt: (look[0] - 1) * 5 + 0, sink: look[1] * 2.5 + .9 + down * 7, gulp });
  });
  setKingN03(part, { finger: [x, y], tilt: keysN02(t, [[0, 0], [.4, 4], [1.1, -5], [1.8, -3], [2.45, 4], [3.2, 0]]), face: t > 3.3 && t < 4.4 ? 'soft' : 'stern' });
}
// First the guards thump the ground, both together, and the robbers jump.
const THUMP_N03 = .42;
function poseThumpN03(part, t) {
  thumpN03(part, t <= 0 || t > THUMP_N03 ? 0 : softN02(t, 0, .3) * (t > .34 ? (THUMP_N03 - t) / .08 : 1));
  const u = (t - THUMP_N03) / .36, air = u > 0 && u < 1 ? 4 * u * (1 - u) : 0;
  PAIR_N03.forEach((P, i) => setSitterN03(part, P, t <= 0 ? {} : { up: air * 46, face: t > THUMP_N03 ? (t < 1 ? 'shock' : 'meek') : 'cross', look: t > THUMP_N03 ? [i ? 1.2 : -1.2, -.8] : LOOK_N03 }));
}
function tapLawN03(c) {
  const wait = .95;
  const pose = (part, t) => { if (t > 0 && t < wait) return poseThumpN03(part, t); thumpN03(part, 0); poseLawN03(part, t <= 0 ? 0 : t - wait); };
  playN02(c, 4.6 + wait, pose, 1.3 + wait, [[.4, 350, 130, 'THUMP!', 70]].concat([[.3, 610, 210, 'up…', 42], [1.0, 590, 660, 'down…', 42], [1.7, 585, 566, 'left…', 42], [2.35, 800, 190, 'right…', 42], [3.1, 190, 240, 'GULP!', 60], [3.4, 560, 420, 'gulp.', 38]].map(w => [w[0] + wait].concat(w.slice(1)))));
}
// Tap a guard: thump, and the robbers sit up very straight.
function tapGuardN03(c) {
  playN02(c, 2.3, (part, t) => poseThumpN03(part, t), .9, [[.4, 350, 130, 'THUMP!', 70], [1.1, 560, 420, 'eek.', 38]]);
}
const TAPS_N03 = { tuneN03: tapTuneN03, lawN03: tapLawN03, guardN03: tapGuardN03 };

/* ---------- beside the words: now who is hungry? ---------- */
// Being hungry is why they stole, but the turnips were somebody's supper. The
// same three people before and after: the hunger hasn't gone, it has only
// moved, from the robbers to the farmer.
function tummyN03(sp, x, y, k, full, ty, r) {
  let t = g(`translate(${x},${y}) scale(${k})`, fineLines(person(sp, { face: full ? { eyes: 'closed', brows: 'normal', mouth: 'smile' } : { eyes: 'down', brows: 'worried', mouth: 'frown' }, arms: { L: 'down', R: 'down' } }), 1));
  t += circ(x, ty, r, full ? '#fbe3a4' : '#f4efe4', 2.6);
  if (full) return t + g(`translate(${x},${ty + 2}) scale(${f3N02(r / 26)})`, g('translate(-7,-5) rotate(-16) scale(.42)', turnip()) + g('translate(9,-4) rotate(14) scale(.42)', turnip()));
  t += pth(`M${x - r * .55} ${ty - 5} q${f(r * .28)} -9 ${f(r * .55)} 0 t${f(r * .55)} 0 M${x - r * .36} ${ty + 8} q${f(r * .18)} -7 ${f(r * .36)} 0 t${f(r * .36)} 0`, 'none', 3.4, '#b3262c');
  return t;
}
function vHungerN03() {
  let s = vigSheet('Now Who Is Hungry?', 4303, 32);
  const Y0 = 96, H = 274, W = 232;
  const panel = (x, id, stolen) => {
    let p = rct(x, Y0, W, H, stolen ? '#dfe0e6' : '#fbf3df', 0, 'none') + rct(x, Y0 + H - 34, W, 34, '#8a5c34', 2, '#5a3a20');
    p += tummyN03(ROBBER_TALL_BARE, x + 46, Y0 + H + 42, .86, stolen, 256, 27) + tummyN03(ROBBER_SHORT_BARE, x + 112, Y0 + H + 6, .94, stolen, 276, 24) + tummyN03(TURNIP_FARMER, x + 180, Y0 + H + 6, .98, !stolen, 264, 28);
    return `<clipPath id="${id}"><rect x="${x}" y="${Y0}" width="${W}" height="${H}" rx="10"/></clipPath><g clip-path="url(#${id})">${p}</g>` + rct(x, Y0, W, H, 'none', 2.8, SEPIA, { rx: 10 });
  };
  s += panel(34, 'pnAN03', false) + panel(334, 'pnBN03', true);
  s += pth('M276 222 h22 v-16 l28 27 l-28 27 v-16 h-22Z', '#c98a2f', 2.4, SEPIA);
  s += note(150, 406, 'before', 27, 'middle') + note(450, 406, 'after stealing', 27, 'middle');
  return s + note(300, 458, 'Stealing only moves the hunger.', 27, 'middle');
}
