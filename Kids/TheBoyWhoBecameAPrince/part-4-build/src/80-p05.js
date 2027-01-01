/* =====================================================================
   PAGE 5: all morning they work to pay for it, they say sorry, and the
   farmer makes up his own mind
   - the robbers bending, tugging and falling over; the farmer sitting down
   - weeds, the barrow, the enormous turnip, and the dog
   - the page; what each tap does (five jobs, then back to the beginning)
   - beside the words: Putting It Right
   (the helpers ending in N4 are in 80-p04.js)
   ===================================================================== */

/* ---------- people at work ---------- */
// (worked out exactly as person() does it, so that the two agree)
const waistN5 = sp => { const H = sp.H, r = sp.headR, headCY = -H + r * 1.15, neckY = headCY + r * .92, shY = neckY + H * .03; return shY + H * sp.torso; };
// person() always stands people up straight. This is the same drawing with its
// legs taken away, so that other legs can be drawn instead.
function leglessN5(sp, o, heads) {
  const H = sp.H, wy = waistN5(sp), shW = H * .14, hipW = shW * .8, legW = H * .09;
  let s = headsN4(sp, o, heads);
  for (const k of [-1, 1]) {
    const hx = k * hipW * .5, fx = k * hipW * .62, knee = (wy - H * .03) / 2;
    const leg = (sp.breeches ? limb(`M${f(hx)} ${f(wy)} L${f(fx)} ${f(knee)}`, legW, sp.pants) + limb(`M${f(fx)} ${f(knee)} L${f(fx)} ${f(-H * .03)}`, legW * .78, sp.socks) : limb(`M${f(hx)} ${f(wy)} L${f(fx)} ${f(-H * .03)}`, legW, sp.pants)) +
      ell(fx + k * H * .02, -H * .03 + H * .01, H * .055, H * .028, sp.shoes, 2.5);
    s = s.replace(leg, '');
  }
  return s;
}
// One bent leg: hip, knee and foot; turn: how the foot is tipped.
function legN5(sp, hip, knee, foot, turn = 0, toe = 1) {
  const H = sp.H, w = H * .09, shoe = g(`translate(${f(foot[0])},${f(foot[1])}) rotate(${turn})`, ell(toe * H * .035, 0, H * .06, H * .03, sp.shoes, 2.5));
  if (!sp.breeches) return limb(`M${pt(hip)} L${pt(knee)} L${pt(foot)}`, w, sp.pants) + shoe;
  return limb(`M${pt(knee)} L${pt(foot)}`, w * .82, sp.socks) + limb(`M${pt(hip)} L${pt(knee)}`, w, sp.pants) + shoe;
}
// Where the hands of someone bending over are to go: bentN5 fills this in, and
// the arm pose reads it.
let AIM_N5 = null;
EXTRA_POSES.aimN5 = ({ sx, sy, side }) => {
  const A = AIM_N5, [x, y] = side < 0 ? A.L : A.R, a = -A.a * Math.PI / 180, dy = y - A.wy;
  // the hand's place, turned back the way his body is going to be turned
  const hx = x * Math.cos(a) - dy * Math.sin(a), hy = A.wy + x * Math.sin(a) + dy * Math.cos(a);
  return [[(sx + hx) / 2 - (hy - sy) * A.elbow, (sy + hy) / 2 + (hx - sx) * A.elbow], [hx, hy]];
};
// Someone bending from the waist. a: how far, in degrees (more than 0 leans to
// the right of the picture). hands: { L, R }, where his hands are. legs: two
// [knee, foot, turn]; heads as in headsN4; tool: a thing in his hands; sit: how
// much lower than usual his waist is. All measured from the ground at 0,0.
function bentN5(sp, a, hands, legs, heads, o = {}) {
  const wy = waistN5(sp), low = o.sit || 0, toe = o.toe || (a < 0 ? -1 : 1);
  let s = '';
  legs.forEach(([knee, foot, turn], i) => { s += legN5(sp, [(i ? 1 : -1) * sp.H * .045, wy + low], knee, foot, turn, toe); });
  AIM_N5 = { L: [hands.L[0], hands.L[1] - low], R: [hands.R[0], hands.R[1] - low], a, wy, elbow: o.elbow || 0 };
  const tool = o.tool ? g(`rotate(${-a} 0 ${f(wy)}) translate(0,${f(-low)})`, o.tool) : '';
  return s + g(`translate(0,${f(low)}) rotate(${a} 0 ${f(wy)})`, leglessN5(sp, { arms: { L: 'aimN5', R: 'aimN5' }, between: tool }, heads));
}
// The robbers after a morning's work: mud on their faces and their clothes.
function grubbyN5(sp, seed) {
  return Object.assign({}, sp, {
    more: (cx, cy, r, e) => (sp.more ? sp.more(cx, cy, r, e) : '') + mudBlob(cx + r * .6, cy + r * .24, r * .17, seed, MUD.light, 0) + mudBlob(cx - r * .3, cy - r * .42, r * .12, seed + 1, MUD.light, 0),
    front: G => (sp.front ? sp.front(G) : '') + mudBlob(-G.tw * .6, G.shY + G.H * .2, G.H * .035, seed + 2, MUD.mid, 0) + mudBlob(G.tw * .7, G.shY + G.H * .12, G.H * .025, seed + 3, MUD.mid, 0)
  });
}
const TALL_N5 = grubbyN5(ROBBER_TALL_BARE, 510), SHORT_N5 = grubbyN5(ROBBER_SHORT_BARE, 520);
// (bent over, without the patch on his trousers: it would be left behind in the air)
const TALL_BENT_N5 = Object.assign({}, TALL_N5, { front: G => TALL_N5.front(G).replace(patch(-G.hipW * .62, -G.H * .2, G.H * .04, G.H * .04, '#7a6a5a', -10), '') });

EXTRA_POSES.claspN5 = ({ sx, sy, side, H }) => [[sx + side * H * .06, sy + H * .15], [side * H * .026, sy + H * .225]];
EXTRA_POSES.tossN5 = ({ sx, sy, side, H }) => side < 0 ? [[sx - H * .12, sy + H * .03], [sx - H * .2, sy - H * .08]] : [[sx + H * .06, sy + H * .12], [sx - H * .05, sy + H * .16]];
EXTRA_POSES.phewN5 = ({ sx, sy, side, H, r, headCY }) => [[sx + side * H * .14, sy - H * .02], [side * r * .75, headCY - r * .85]];
EXTRA_POSES.kneeN5 = ({ sx, sy, side, H }) => [[sx + side * H * .09, sy + H * .15], [sx + side * H * .07, sy + H * .3]];
EXTRA_POSES.mugN5 = ({ sx, sy, side, H }) => [[sx + side * H * .12, sy + H * .15], [sx - side * H * .0, sy + H * .15]];
EXTRA_POSES.chinN5 = ({ sx, sy, side, H, r, headCY }) => [[sx + side * H * .08, sy + H * .19], [side * r * .2, headCY + r * .96]];
EXTRA_POSES.wideN5 = ({ sx, sy, side, H }) => [[sx + side * H * .15, sy - H * .0], [sx + side * H * .265, sy - H * .03]];

/* the tall robber */
const tiredN5 = { eyes: 'down', brows: 'worried', mouth: 'flat', sweat: true };
// digging, one foot behind the other
function tallDigN5() {
  return bentN5(TALL_BENT_N5, 34, { L: [86, -176], R: [112, -112] }, [[[-34, -76], [-40, -8], 0], [[44, -84], [34, -8], 0]], [['tDigHeadN5', tiredN5, .7, -20]],
    { elbow: .1, tool: g('translate(106,-112) rotate(-20) scale(1.35)', spade(150)) });
}
// bending right down to a turnip
function tallPullN5() {
  return bentN5(TALL_BENT_N5, 66, { L: [84, -52], R: [112, -48] }, [[[-52, -84], [-34, -8], 0], [[22, -90], [26, -8], 0]], [['tPullHeadN5', tiredN5, .7, -30]], { elbow: .06 });
}
function tallTossN5() {
  return person0N5(TALL_N5, { L: 'tossN5', R: 'tossN5' }, [['tTossHeadN5', { eyes: 'open', look: -1, brows: 'normal', mouth: 'grin', sweat: true }, -.9, 0], ['tBonkHeadN5', { eyes: 'up', brows: 'shock', mouth: 'small' }, 0, 0]]);
}
const person0N5 = (sp, arms, heads, o) => headsN4(sp, Object.assign({ arms }, o || {}), heads);

/* the short robber */
const SHORT_LEGS_N5 = [[[-26, -46], [-34, -6], 0], [[18, -50], [30, -6], 0]];
function shortWeedN5() {
  return bentN5(SHORT_N5, -52, { L: [-92, -34], R: [-74, -30] }, SHORT_LEGS_N5, [['sWeedN5', tiredN5, -.6, 24], ['sSeeN5', { eyes: 'wide', brows: 'shock', mouth: 'small' }, -.7, 30]], { elbow: -.04 });
}
// leaning right back, his heels dug in, pulling for all he is worth
function shortTugN5() {
  return bentN5(SHORT_N5, 26, { L: [-76, -104], R: [-70, -94] }, [[[-52, -56], [-64, -7], -12], [[-4, -44], [-26, -6], -10]], [['sTugN5', { eyes: 'closed', brows: 'cross', mouth: 'growl', sweat: true }, -.4, -6]], { toe: -1, elbow: .05, sit: 12 });
}
// flat on his behind, legs in the air, the turnip in his arms
function shortFallN5() {
  const big = g('translate(-44,-112) rotate(24)', bigTurnipN5(1.5));
  return bentN5(SHORT_N5, 24, { L: [-64, -66], R: [-30, -52] }, [[[-66, -62], [-96, -104], -70], [[-60, -46], [-112, -66], -64]], [['sDizzyN5', { eyes: 'wide', brows: 'shock', mouth: 'O' }, 0, -8], ['sProudN5', { eyes: 'closed', brows: 'normal', mouth: 'grin', sweat: true }, -.3, -10]], { toe: -1, sit: 70, elbow: .1, tool: big });
}

/* the farmer */
const MUG_N5 = (() => {
  return `<g class="steamN5">${pth('M-7 -24 q-5 -7 0 -14 q5 -7 0 -13 M7 -24 q-5 -7 0 -14 q5 -7 0 -13', 'none', 3, 'rgba(255,252,244,.9)')}</g>` + pth('M13 -12 q13 0 11 9 q-2 9 -12 7', 'none', 7, INK) + pth('M13 -12 q13 0 11 9 q-2 9 -12 7', 'none', 3.4, '#c8632f') +
    pth('M-14 -18 L14 -18 L12 12 Q0 16 -12 12Z', '#c8632f', 2.2) + ell(0, -18, 14, 4, '#7a4526', 2) + pth('M-13 -4 h26', 'none', 2.4, '#f2d8a8');
})();
// Sitting on his own upturned basket, his legs stretched out in front of him:
// the first rest he has had for weeks.
function farmerSitN5(armL, heads, over = '') {
  const sp = TURNIP_FARMER, wy = waistN5(sp), seat = 58, low = -seat - wy;
  const held = { R: g('translate(-21,4)', MUG_N5) };
  return bushel4() + legN5(sp, [6, -seat + 2], [-58, -seat + 4], [-98, -12], 52, -1) +
    g(`translate(0,${f(low)})`, leglessN5(sp, { arms: { L: armL, R: 'mugN5' }, held }, heads) + over) + legN5(sp, [-4, -seat + 8], [-50, -seat - 6], [-54, -7], 0, -1) +
    (armL === 'kneeN5' ? g(`translate(0,${f(low)})`, frontArmN4(sp, armL, -1)) : '');
}
function farmerWideN5() {
  const sp = TURNIP_FARMER, palm = k => { const [, h] = armAt(sp, 'wideN5', k); return g(`translate(${f(h[0])},${f(h[1])}) scale(${k},1) rotate(-22)`, openPalmN4(sp.skin)); };
  return headsN4(sp, { arms: { L: 'wideN5', R: 'wideN5' } }, [['fGladN5', { eyes: 'closed', brows: 'normal', mouth: 'grin' }, -.4, 0]]) + palm(-1) + palm(1);
}

/* ---------- things in the patch ---------- */
// A weed: a flat clump of jagged leaves with a yellow flower or two. Its roots
// at 0,0; pulled: with the long root and the soil still on it.
function weedN5(seed, pulled) {
  const r = rng(seed); let s = pulled ? pth('M-4 -2 C-3 14 2 20 -2 38 C4 24 6 14 5 -2Z M-3 8 q-9 4 -12 12 M3 12 q8 3 10 11', '#c9a878', 1.6) : '';
  for (const a of [-82, 80, -52, 50, -22, 20]) s += g(`rotate(${f(a + (r() - .5) * 12)})`, pth('M-2 0 L-8 -12 L-3 -14 L-11 -25 L-4 -27 L-10 -38 L0 -52 L10 -38 L4 -27 L11 -25 L3 -14 L8 -12 L2 0Z', r() < .5 ? '#7f9a3a' : '#93ab48', 1.7) + pth('M0 -4 V-42', 'none', 1.2, '#d5dd9c'));
  for (const [x, y] of [[-8, -56], [13, -46]]) s += pth(`M0 -4 Q${x * .2} ${y * .6} ${x} ${y}`, 'none', 4.6, INK) + pth(`M0 -4 Q${x * .2} ${y * .6} ${x} ${y}`, 'none', 2.4, '#a9bf5c') + circ(x, y, 9, '#f2c93c', 1.8) + circ(x, y, 4, '#d99a24', 0, 'none');
  return s;
}
// The turnip that will not come: pulled up, and as it is in the ground, with
// only its leaves and its enormous shoulders showing. Its crown at 0,0.
const bigTurnipN5 = k => g(`scale(${k})`, turnip());
function bigLeavesN5() {
  let s = '';
  for (const [a, k, c] of [[-62, .8, 3], [60, .82, 0], [-38, .98, 1], [36, .96, 4], [-13, 1.12, 2], [14, 1.06, 0]]) s += g(`rotate(${a}) scale(${k})`, turnipLeaf(LEAF_G[c]));
  return s;
}
// The farmer's barrow: a plank box on one wheel, its handles to the right. Its
// middle at 0 and the ground at 0. load: how many turnips are in it.
function barrowN5() {
  let s = '';
  // what is in it, one turnip at a time, drawn behind the box
  [[-46, -84, -40], [34, -86, 34], [-8, -88, -6], [-62, -104, -62], [14, -108, 20]].forEach(([x, y, a], i) => { s += `<g class="load${i + 1}N5 offN4">${g(`translate(${x},${y}) rotate(${a}) scale(.9)`, turnip())}</g>`; });
  s += `<g class="crownLoadN5 offN4">${g('translate(-2,-150) rotate(-24)', bigTurnipN5(1.8))}</g>`;
  const wood = (d, w, c) => pth(d, 'none', w + 5, INK) + pth(d, 'none', w, c);
  s += wood('M58 -44 L66 -3', 7, '#8a6038') + wood('M-70 -30 L40 -48 L136 -64', 8, '#b0844f') + pth('M116 -61 L138 -65', 'none', 9, '#6b4a2e');
  s += pth('M-100 -96 L82 -96 L56 -42 L-66 -42Z', '#b98a55', 2.8) + pth('M-92 -78 L74 -78 M-82 -60 L66 -60', 'none', 1.8, '#7a5630') + pth('M-40 -95 L-28 -43 M26 -95 L18 -43', 'none', 7, INK) + pth('M-40 -95 L-28 -43 M26 -95 L18 -43', 'none', 3.4, '#8a6038') + rct(-105, -101, 192, 9, '#8a6038', 2.4, INK, { rx: 3 });
  s += g('translate(-78,-28)', circ(0, 0, 28, 'none', 10, INK) + circ(0, 0, 28, 'none', 5.4, '#b0844f') + [0, 45, 90, 135].map(a => g(`rotate(${a})`, ln(-25, 0, 25, 0, INK, 6) + ln(-25, 0, 25, 0, '#b0844f', 3))).join('') + circ(0, 0, 7, '#8a6038', 2.4));
  return s;
}
// The dog, wide awake for once: up on his back legs with his front paws on
// somebody, licking. His back feet at 0,0, facing left; about 200 tall.
function dogLickN5() {
  const F = '#8f6b48', D = '#6b4d32', W = '#f1e6d2';
  let s = ell(-4, 2, 46, 7, 'rgba(40,24,12,.26)', 0, 'none');
  s += `<g class="wagN5">${pth('M22 -44 C46 -40 62 -58 64 -82 C56 -78 50 -74 46 -72 C42 -62 34 -60 22 -60Z', F, 2.6)}</g>`;
  s += limb('M14 -36 L26 -18 L18 -4', 13, F) + ell(10, -3, 15, 7, W, 2.2);
  s += limb('M-34 -116 L-66 -122', 12, F) + ell(-72, -122, 10, 8, W, 2.2);
  s += pth('M28 -28 C34 -66 14 -96 -2 -134 C-10 -152 -44 -150 -50 -126 C-50 -88 -34 -60 -22 -24 C-8 -8 22 -8 28 -28Z', F, 2.8) + pth('M-44 -138 C-54 -110 -36 -66 -22 -24 C-14 -34 -18 -94 -30 -138Z', W, 0, 'none') + pth('M4 -104 C22 -90 30 -60 26 -40 C12 -50 2 -80 4 -104Z', D, 0, 'none');
  s += limb('M-4 -34 L10 -16 L0 -4', 14, F) + ell(-8, -3, 16, 7.4, W, 2.2) + limb('M-26 -112 L-64 -104', 12, F) + ell(-70, -103, 11, 8.6, W, 2.2);
  // his head, the same as when he is asleep, turned up, with his tongue out
  let h = `<g class="tongueN5">${pth('M-50 8 C-58 4 -68 -4 -73 -15 C-80 -12 -80 0 -72 8 C-64 17 -54 19 -44 14Z', '#e8808c', 2.2) + pth('M-52 12 Q-65 7 -72 -5', 'none', 1.6, '#b4505c')}</g>`;
  h += pth('M28 -24 C14 -44 -14 -40 -22 -24 C-46 -24 -62 -14 -60 0 C-54 12 -30 12 -14 10 C10 22 34 4 28 -24Z', F, 2.8) + pth('M-20 -24 C-46 -24 -62 -14 -60 0 C-54 12 -32 12 -14 10 C-14 -2 -14 -14 -20 -24Z', W, 0, 'none') + pth('M-22 -24 C-46 -24 -62 -14 -60 0 C-54 12 -30 12 -14 10', 'none', 2.8);
  h += ell(-59, -9, 8, 6.6, INK, 0, 'none') + pth('M-46 5 q14 4 26 0', 'none', 2) + pth('M-16 -17 q7 -7 14 0', 'none', 2.8) + pth('M-18 -30 q8 -6 15 -2', 'none', 2, D);
  h += `<g class="earN5">${pth('M10 -30 C30 -38 42 -20 38 2 C34 20 18 26 10 14 C4 0 2 -22 10 -30Z', D, 2.6)}</g>`;
  return s + g('translate(-44,-160) rotate(12)', h);
}

/* ---------- the page ---------- */
// Where everybody is: [x, ground, size].
const AT_N5 = { tall: [128, 606, 1.42], short: [572, 716, 1.78], farmer: [1000, 742, 2.1], barrow: [150, 764, 1.28], big: [424, 726, 2.3], dog: [1044, 792, 1.36], king: [690, 628, 1.28], princess: [806, 602, 1.3], tallSorry: [396, 690, 1.44], shortSorry: [566, 716, 1.78], wide: [972, 748, 2.1], lick: [758, 742, 1.78] };
const ROW_N5 = { y: 622, k: .92, xs: [236, 296, 356, 416, 476] };
const WEEDS_N5 = [[386, 744, 1.25], [438, 756, 1.35], [492, 742, 1.2]];
const PILE_N5 = [[306, 664, -96], [348, 664, 84], [282, 690, -80], [328, 692, 92], [372, 690, 70]];
const putN5 = ([x, y, k], thin, inner) => g(`translate(${x},${y}) scale(${k})`, fineLines(inner, thin));
// Everything that changes as the morning goes on. It is kept together so that
// it can be drawn again, just as it was, when it all starts from the beginning.
function patchN5() {
  let s = '';
  const hide = (cls, inner) => `<g class="${cls} offN4">${inner}</g>`, seenN5 = (cls, inner) => `<g class="${cls}">${inner}</g>`;
  // the tall robber, behind the row he is digging
  const [tx, ty, tk] = AT_N5.tall, tall = (cls, inner) => `<g class="${cls}${cls === 'tDigN5' ? '' : ' offN4'}" transform="translate(${tx},${ty})"><g class="bobN5">${g(`scale(${tk})`, fineLines(ell(4, 2, 74, 8, 'rgba(40,24,12,.28)', 0, 'none') + inner, .82))}</g></g>`;
  s += tall('tDigN5', tallDigN5()) + tall('tPullN5', tallPullN5());
  s += tall('tPhewN5', person0N5(TALL_N5, { L: 'hip', R: 'phewN5' }, [['tPhewHeadN5', { eyes: 'closed', brows: 'worried', mouth: 'say', sweat: true }, 0, 0]]) + frontArmN4(TALL_N5, 'phewN5', 1));
  s += tall('tTossN5', tallTossN5());
  s += tall('tHatN5', person0N5(TALL_N5, { L: 'hip', R: 'hip' }, [['tHatHeadN5', { eyes: 'up', brows: 'worried', mouth: 'flat' }, 0, 0]]) + g(`translate(0,${f(headYN4(TALL_N5) - 45)}) rotate(4) scale(.72)`, `<g class="hatTurnipN5">${turnip()}</g>`));
  // the row of turnips: each one growing, and the hole where it was
  s += pth(`M196 ${ROW_N5.y + 2} q40 -9 80 0 t80 0 t80 0 t80 0 L520 ${ROW_N5.y + 24} L190 ${ROW_N5.y + 24}Z`, '#8a5c34', 1.6, '#5a3a20') + pth(`M200 ${ROW_N5.y + 7} q40 -8 80 0 t80 0 t80 0 t74 0`, 'none', 2.8, '#a87a4a');
  ROW_N5.xs.forEach((x, i) => { s += g(`translate(${x},${ROW_N5.y}) scale(${ROW_N5.k})`, hide(`hole${i}N5`, turnipHole()) + seenN5(`plant${i}N5`, turnipPlant(540 + i))); });
  PILE_N5.forEach(([x, y, a], i) => { s += hide(`pile${i}N5`, g(`translate(${x},${y}) rotate(${a}) scale(.86)`, turnip({ limp: true }))); });
  // the enormous one: its leaves and shoulders, and the hole it leaves behind
  const [bx, by, bk] = AT_N5.big;
  s += hide('bigHoleN5', g(`translate(${bx},${by + 6}) scale(2.5,2.3)`, fineLines(turnipHole(), .7)));
  s += `<g class="bigN5">${g(`translate(${bx},${by})`, ell(0, 4, 74, 17, '#5d3d22', 0, 'none') + `<g class="heaveN5">${g(`translate(0,-36) scale(${bk})`, fineLines(bigLeavesN5(), .66))}${pth('M-56 8 C-66 -26 -34 -44 0 -42 C34 -44 66 -26 56 8 Q0 24 -56 8Z', TURNIP_W, 2.6) + pth('M-58 -4 C-64 -30 -34 -44 0 -42 C34 -44 64 -30 58 -4 C40 4 28 -8 10 -2 C-8 4 -24 -8 -58 -4Z', TURNIP_P, 0, 'none') + pth('M-56 8 C-66 -26 -34 -44 0 -42 C34 -44 66 -26 56 8', 'none', 2.6) + pth('M-38 -22 q10 -11 24 -12', 'none', 5, 'rgba(255,255,255,.55)')}</g>` + pth('M-80 10 q14 -11 27 0 t27 0 t27 0 t27 0 t27 0 t25 0 L74 26 L-74 26Z', '#84572f', 0, 'none'))}</g>`;
  // the short robber
  const short = (cls, at, inner) => `<g class="${cls}${cls === 'sBendN5' ? '' : ' offN4'}" transform="translate(${at[0]},${at[1]})"><g class="bobN5">${g(`scale(${at[2]})`, fineLines(ell(0, 2, 56, 7, 'rgba(40,24,12,.28)', 0, 'none') + inner, .74))}</g></g>`;
  s += short('sBendN5', AT_N5.short, shortWeedN5()) + short('sPullN5', AT_N5.short, shortTugN5());
  WEEDS_N5.forEach(([x, y, k], i) => { s += `<g class="weed${i}N5">${g(`translate(${x},${y}) scale(${k})`, fineLines(weedN5(550 + i), .8))}</g>`; });
  s += g(`translate(${AT_N5.barrow[0]},${AT_N5.barrow[1]}) scale(${AT_N5.barrow[2]})`, ell(0, 2, 112, 9, 'rgba(40,24,12,.28)', 0, 'none') + `<g class="barrowN5">${fineLines(barrowN5(), .85)}</g>`);
  // the farmer: resting, thinking, and with his arms wide open
  const restN5 = { eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' };
  const sit = heads => farmerSitN5('kneeN5', heads);
  s += ell(1000, 746, 200, 15, 'rgba(40,24,12,.28)', 0, 'none');
  s += `<g class="fSitN5">${putN5(AT_N5.farmer, .66, sit([['fRestN5', restN5, -.7, 4], ['fHaN5', { eyes: 'closed', brows: 'normal', mouth: 'talk' }, -.5, 8], ['fThemN5', { eyes: 'open', look: -1, brows: 'worried', mouth: 'flat' }, -.8, 0], ['fFieldN5', { eyes: 'open', look: -1, lookDown: true, brows: 'shock', mouth: 'flat' }, -1.1, -9], ['fOverN5', { eyes: 'open', look: 1, lookDown: true, brows: 'normal', mouth: 'flat' }, .3, -2]]))}</g>`;
  const chin = `<g class="strokeN5">${frontArmN4(TURNIP_FARMER, 'chinN5', -1)}</g>`;
  s += hide('fChinN5', putN5(AT_N5.farmer, .66, farmerSitN5('chinN5', [['fThinkN5', { eyes: 'up', brows: 'puzzled', mouth: 'flat' }, -.2, 0]], chin)));
  s += hide('fWideN5', putN5([AT_N5.farmer[0] + 40, AT_N5.farmer[1], 2.1], .66, bushel4() + g('translate(30,-68)', MUG_N5)) + `<g class="standN5">${putN5(AT_N5.wide, .66, farmerWideN5())}</g>`);
  // flat on his back with the turnip; and then the two of them standing there,
  // the tall one holding his turnip in front of him, as if it were his hat
  s += short('sFallN5', [676, 744, 1.78], shortFallN5());
  const sorry = { eyes: 'down', brows: 'worried', mouth: 'frown' }, peek = { eyes: 'open', look: 1, brows: 'worried', mouth: 'flat' }, glad = { eyes: 'closed', brows: 'normal', mouth: 'grin' };
  s += hide('sorryN5', `<g class="tSorryN5">${g('', putN5(AT_N5.tallSorry, .8, ell(0, 2, 66, 8, 'rgba(40,24,12,.28)', 0, 'none') + person0N5(TALL_N5, { L: 'claspN5', R: 'claspN5' }, [['tSadN5', sorry, .6, 9], ['tPeekN5', peek, .8, 4], ['tGladN5', glad, .5, 0]], { between: g(`translate(0,${f(armAt(TALL_N5, 'claspN5', 1)[1][1] - 27)}) scale(.76)`, turnip()) })))}</g><g class="sSorryN5">${putN5(AT_N5.shortSorry, .74, ell(0, 2, 50, 7, 'rgba(40,24,12,.28)', 0, 'none') + person0N5(SHORT_N5, { L: 'claspN5', R: 'claspN5' }, [['sSadN5', sorry, .5, 9], ['sPeekN5', peek, .7, 4], ['sGladN5', glad, .3, -6]]))}</g>`);
  // the dog: asleep through all of it, until the end
  s += `<g class="dogSleepN5">${putN5(AT_N5.dog, .85, `<g class="snoozeN5">${sleepyDog()}</g>`)}</g>` + hide('dogLickN5', putN5(AT_N5.lick, .74, `<g class="lapN5">${dogLickN5()}</g>`));
  // things that are only seen while they fly
  s += '<g style="pointer-events:none">' + [0, 1, 2].map(i => hide(`flyWeed${i}N5`, fineLines(weedN5(550 + i, true), .8))).join('') + [0, 1, 2, 3, 4].map(i => hide(`flyTurnip${i}N5`, turnip())).join('') + '</g>';
  return s;
}
// The king and the princess, looking over the hedge.
function watchersN5() {
  const k = AT_N5.king, p = AT_N5.princess, cy = headYN4(KING);
  const king = headsN4(KING, { arms: { L: 'down', R: 'down' } }, [['kSeeN5', { eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' }, -.7, 0], ['kUpN5', { eyes: 'up', brows: 'shock', mouth: 'small' }, 0, 0], ['kProudN5', { eyes: 'closed', brows: 'normal', mouth: 'smile' }, 0, 0]]) +
    `<g class="crownWeedN5 offN4">${g(`translate(4,${f(cy - 50)}) scale(.72)`, weedN5(551, true))}</g>`;
  const princess = headsN4(PRINCESS, { arms: { L: 'down', R: 'down' } }, [['qSeeN5', { eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' }, -.7, 0], ['qHaN5', { eyes: 'closed', brows: 'normal', mouth: 'grin' }, -.5, -5]]);
  return `<clipPath id="hedgeN5"><rect x="400" y="0" width="600" height="468"/></clipPath><g clip-path="url(#hedgeN5)">${[[0, 580], [1, 912]].map(([n, x]) => g(`translate(${x},622) scale(1.14)`, fineLines(guardP4(n, n ? 1 : -1, { look: -1, mouth: n ? 'smile' : 'flat' }), .84))).join('')}<g class="princessN5">${putN5(p, .84, princess)}</g><g class="kingN5">${putN5(k, .84, king)}</g></g>`;
}
// Page 5: “So the robbers dug and weeded all morning, to pay for every turnip
// they had taken. ‘We’re sorry,’ they said. The farmer thought about it, and he
// forgave them.” Close to, in the turnip patch. The tall robber is bent double
// over a spade and the short one is up to his elbows in weeds, both of them hot
// and muddy. The farmer sits on his basket with a hot drink, watching, and
// for the first time nobody is asking him to do anything. Each tap does one
// more job; then comes the big moment, and it is the farmer's.
function pageN5() {
  let s = turnipFarm({ road: watchersN5(), cottage: turnipCottage({ smoke: false }) });
  s += turnipRow(516, .52, 531, [3, 9, 14], -20, 1220) + turnipRow(560, .7, 532, [4, 10], -20, 1220);
  s += pth('M-10 590 C300 582 800 582 1210 586 L1210 810 L-10 810Z', '#84572f', 1.6, '#5a3a20') + pth('M640 640 q30 -6 60 0 M760 690 q36 -6 70 0 M1120 640 q30 -6 60 0 M560 786 q36 -6 72 0 M30 660 q24 -5 48 0', 'none', 2.6, '#a87a4a');
  s += `<g data-tap="workN5" data-px="330" data-py="470">${rct(0, 480, 1200, 320, 'transparent', 0, 'none')}<g class="patchN5">${patchN5()}</g></g>`;
  s += '<g style="pointer-events:none">' + [[600, 842, 1.3], [692, 836, 1.34], [782, 842, 1.28]].map(([x, y, k]) => g(`translate(${x},${y}) scale(${k})`, fineLines(turnipPlant(5600 + x), .75))).join('') + '</g>';
  return s;
}

/* ---------- what the taps do ---------- */
const TALL_ALL_N5 = ['tDigN5', 'tPullN5', 'tPhewN5', 'tTossN5', 'tHatN5'], SHORT_ALL_N5 = ['sBendN5', 'sPullN5', 'sFallN5'];
const KING_N5 = ['kSeeN5', 'kUpN5', 'kProudN5'], QUEEN_N5 = ['qSeeN5', 'qHaN5'];
const SIT_N5 = ['fRestN5', 'fHaN5', 'fThemN5', 'fFieldN5', 'fOverN5'], FARMER_ALL_N5 = ['fSitN5', 'fChinN5', 'fWideN5'];
// Show one drawing of a set, with a little bounce.
function swapN5(c, all, one) {
  showN4(c.pg, all, one);
  const el = c.pg.querySelector('.' + one), inner = el && el.querySelector('.bobN5');
  if (inner) c.once(inner, 'landN5', 320); else if (el && el.closest('.headN4')) c.once(el, 'snapN4', 300);
}
// One tap, one job. The page remembers how far the morning has got.
const JOBS_N5 = [weedJobN5, rowJobN5, barrowJobN5, bigJobN5, sorryJobN5, againN5];
function tapWorkN5(c) {
  if (c.pg._busyN5) return;
  c.pg._busyN5 = true;
  const n = c.pg._jobN5 || 0;
  c.pg._jobN5 = (n + 1) % JOBS_N5.length;
  JOBS_N5[n](c, sel => c.pg.querySelector(sel), () => { c.pg._busyN5 = false; });
}
// Job one: weeds fly out over the short robber's shoulder. One of them comes
// down on the king's crown; and under where they were, there is something big.
function weedJobN5(c, q, done) {
  const ends = [[840, 560, 1.2, 420], [694, 218, .92, 720], [980, 560, 1.2, -500]];
  WEEDS_N5.forEach(([x, y, k], i) => c.later(() => {
    q(`.weed${i}N5`).classList.add('offN4');
    c.once(q('.sBendN5 .bobN5'), 'yankN5', 380);
    c.once(q('.tDigN5 .bobN5'), 'digN5', 380);
    c.pop(440 + i * 62, 352 - i * 52, ['hup!', 'hup!', 'HUP!'][i], 40 + i * 8);
    const fly = q(`.flyWeed${i}N5`);
    throwN4(c, fly, [x, y - 20, k, 0], ends[i], [320, 200, 380][i], 950, () => {
      fly.classList.add('offN4');
      if (i !== 1) return;
      q('.crownWeedN5').classList.remove('offN4');
      swapN5(c, KING_N5, 'kUpN5'); c.once(q('.kingN5'), 'bonkN5', 400);
      c.pop(690, 150, 'plop!', 44);
      c.later(() => swapN5(c, QUEEN_N5, 'qHaN5'), 350);
      c.later(() => c.pop(850, 250, 'hee hee!', 36), 450);
    });
  }, 250 + i * 520));
  c.later(() => { swapN5(c, ['sWeedN5', 'sSeeN5'], 'sSeeN5'); c.pop(470, 352, 'ooh!', 54); }, 2500);
  c.later(() => { swapN5(c, KING_N5, 'kSeeN5'); swapN5(c, QUEEN_N5, 'qSeeN5'); done(); }, 3500);
}
// Job two: the tall robber goes along the row. Pop, pop, pop, pop, pop.
function rowJobN5(c, q, done) {
  const [tx, ty] = AT_N5.tall, reach = 98 * AT_N5.tall[2], step = 480, el = q('.tPullN5');
  swapN5(c, TALL_ALL_N5, 'tPullN5');
  runN4(c, 400 + step * 5, t => {
    const at = Math.max(0, Math.min(4, (t * (400 + step * 5) - 400) / step)), i = Math.floor(at), u = Math.min(1, (at - i) * 2);
    const from = ROW_N5.xs[i], to = ROW_N5.xs[Math.min(4, i + 1)];
    el.setAttribute('transform', `translate(${f(from + (to - from) * u - reach)},${ty})`);
  });
  ROW_N5.xs.forEach((x, i) => c.later(() => {
    q(`.plant${i}N5`).classList.add('offN4'); q(`.hole${i}N5`).classList.remove('offN4');
    c.once(q('.tPullN5 .bobN5'), 'yankN5', 380);
    c.pop(...[[236, 520], [296, 500], [356, 480], [440, 352], [520, 320]][i], 'pop!', 40);
    const [px, py, a] = PILE_N5[i], fly = q(`.flyTurnip${i}N5`);
    throwN4(c, fly, [x, ROW_N5.y - 14, .9, 0], [px, py, .86, a], 90, 460, () => { fly.classList.add('offN4'); q(`.pile${i}N5`).classList.remove('offN4'); });
  }, 400 + i * step));
  c.later(() => { q('.tPhewN5').setAttribute('transform', `translate(300,${ty})`); swapN5(c, TALL_ALL_N5, 'tPhewN5'); c.pop(330, 96, 'phew!', 48); }, 3100);
  c.later(done, 3900);
}
// Job three: into the barrow with them, and count: they are paying for every
// one. The last goes much too high, and comes down on his own bald head. It is
// almost as good as a hat.
function barrowJobN5(c, q, done) {
  const [, ty, tk] = AT_N5.tall, [bx, by, bk] = AT_N5.barrow, at = `translate(300,${ty})`;
  for (const cls of ['.tTossN5', '.tHatN5']) q(cls).setAttribute('transform', at);
  swapN5(c, TALL_ALL_N5, 'tTossN5');
  const spots = [[-46, -84, -40], [34, -86, 34], [-8, -88, -6], [-62, -104, -62]];
  PILE_N5.forEach(([x, y, a], i) => c.later(() => {
    q(`.pile${i}N5`).classList.add('offN4');
    c.once(q('.tTossN5 .bobN5'), 'yankN5', 380);
    const fly = q(`.flyTurnip${i}N5`);
    if (i < 4) {
      const [sx, sy, sa] = spots[i];
      throwN4(c, fly, [x, y, .86, a], [bx + sx * bk, by + sy * bk, .9 * bk, sa - 360], 170, 600, () => {
        fly.classList.add('offN4'); q(`.load${i + 1}N5`).classList.remove('offN4');
        c.once(q('.barrowN5'), 'bumpN5', 320); c.pop(90 + i * 44, 560, String(i + 1), 58);
      });
    } else {
      const top = ty + (headYN4(TALL_N5) - 45) * tk;
      throwN4(c, fly, [x, y, .86, a], [300, top, .72 * tk, 724], 150, 900, () => {
        fly.classList.add('offN4'); swapN5(c, TALL_ALL_N5, 'tHatN5'); c.once(q('.tHatN5 .bobN5'), 'bonkN5', 400);
        c.pop(470, 90, '5… bonk!', 54);
        swapN5(c, SIT_N5, 'fHaN5');
        c.later(() => c.pop(1000, 200, 'ho ho!', 46), 350);
      });
    }
  }, 400 + i * 480));
  c.later(() => { swapN5(c, SIT_N5, 'fRestN5'); done(); }, 4800);
}
// Job four: the one that will not come. He pulls, and he pulls, and then it
// comes all at once.
function bigJobN5(c, q, done) {
  const [bx, by, bk] = AT_N5.big, heave = q('.heaveN5');
  swapN5(c, SHORT_ALL_N5, 'sPullN5');
  const man = q('.sPullN5 .bobN5');
  c.pop(560, 180, 'nnnngh!', 48, 250); c.pop(560, 150, 'NNNNNGH!', 76, 1450);
  // two long pulls, the second harder: the turnip comes up a little each time
  runN4(c, 2700, t => {
    const a = t < .42 ? Math.sin(t / .42 * Math.PI) * .55 : t < .5 ? 0 : Math.sin(Math.min(1, (t - .5) / .44) * Math.PI / 2), shake = a * Math.sin(t * 150) * .8;
    man.setAttribute('transform', `rotate(${f(a * 9 + shake)} -60 0)`);
    heave.setAttribute('transform', `translate(${f(a * 12)},${f(-a * 16)}) rotate(${f(a * 7 + shake)}) scale(${f(1 - a * .05)},${Math.round((1 + a * .1) * 100) / 100})`);
  }, () => {
    man.removeAttribute('transform'); heave.removeAttribute('transform');
    q('.bigN5').classList.add('offN4'); q('.bigHoleN5').classList.remove('offN4');
    c.pop(430, 560, 'POP!', 96); c.sparks(bx, by - 20, 16, ['#8a5c34', '#5d3d22', '#a87a4a'], 190);
    SHORT_ALL_N5.forEach(x => q('.' + x).classList.add('offN4'));
    const fall = q('.sFallN5'); fall.classList.remove('offN4');
    q('.sFallN5 .bobN5').setAttribute('transform', '');
    runN4(c, 420, t => fall.setAttribute('transform', `translate(${f(600 + 76 * t)},${f(744 - 150 * 4 * t * (1 - t) * .5)}) rotate(${f(-26 * (1 - t))})`), () => {
      c.once(q('.sFallN5 .bobN5'), 'landN5', 320);
      c.pop(660, 782, 'THUMP!', 68);
      c.once(q('.snoozeN5'), 'startN5', 500); c.once(q('.barrowN5'), 'bumpN5', 320); c.once(q('.hatTurnipN5'), 'hopN5', 420);
      swapN5(c, SIT_N5, 'fHaN5'); swapN5(c, QUEEN_N5, 'qHaN5');
    });
  });
  c.later(() => swapN5(c, ['sDizzyN5', 'sProudN5'], 'sProudN5'), 4000);
  c.later(() => { swapN5(c, SIT_N5, 'fRestN5'); swapN5(c, QUEEN_N5, 'qSeeN5'); done(); }, 4900);
}
// And now the big moment. They say sorry. The farmer looks at them, and at his
// field, and thinks; everybody waits; and then he opens his arms.
function sorryJobN5(c, q, done) {
  const T = ['tSadN5', 'tPeekN5', 'tGladN5'], S = ['sSadN5', 'sPeekN5', 'sGladN5'];
  [...TALL_ALL_N5, ...SHORT_ALL_N5].forEach(x => q('.' + x).classList.add('offN4'));
  q('.crownLoadN5').classList.remove('offN4');
  q('.sorryN5').classList.remove('offN4');
  c.once(q('.tSorryN5'), 'stepN5', 500); c.once(q('.sSorryN5'), 'stepN5', 500);
  swapN5(c, SIT_N5, 'fThemN5');
  c.pop(390, 176, 'Sorry.', 62, 550);
  c.pop(600, 304, 'Sorry.', 54, 1150);
  c.later(() => swapN5(c, SIT_N5, 'fFieldN5'), 2500);
  c.later(() => swapN5(c, SIT_N5, 'fOverN5'), 3300);
  c.later(() => { showN4(c.pg, FARMER_ALL_N5, 'fChinN5'); c.once(q('.fChinN5'), 'strokingN5', 1900); c.pop(1010, 200, 'hmmm…', 50); }, 4000);
  c.later(() => swapN5(c, S, 'sPeekN5'), 4700);
  c.later(() => swapN5(c, T, 'tPeekN5'), 5000);
  c.later(() => {
    showN4(c.pg, FARMER_ALL_N5, 'fWideN5'); c.once(q('.standN5'), 'riseN5', 600);
    c.pop(960, 150, 'I forgive you!', 62);
    swapN5(c, T, 'tGladN5'); swapN5(c, S, 'sGladN5');
    c.once(q('.tSorryN5'), 'hopN5', 420);
    swapN5(c, KING_N5, 'kProudN5'); swapN5(c, QUEEN_N5, 'qHaN5');
  }, 6000);
  c.later(() => {
    q('.dogSleepN5').classList.add('offN4'); q('.dogLickN5').classList.remove('offN4');
    c.once(q('.dogLickN5'), 'slurpN5', 1500); c.pop(566, 296, 'SLURP!', 60);
  }, 6700);
  c.later(done, 7700);
}
// Back to the beginning: the whole patch is drawn again as it was first thing.
function againN5(c, q, done) {
  q('.patchN5').innerHTML = patchN5();
  q('.crownWeedN5').classList.add('offN4');
  showN4(c.pg, KING_N5, KING_N5[0]); showN4(c.pg, QUEEN_N5, QUEEN_N5[0]);
  c.later(done, 500);
}

/* ---------- beside the words: Putting It Right ---------- */
// Three small pictures, one after another: say sorry, give back what you took
// (or mend what you broke), and next time leave it alone. The farmer's face
// tells the same story: sad, then better, then happy.
EXTRA_POSES.handOverN5 = ({ sx, sy, side, H }) => [[sx + side * H * .09, sy + H * .13], [sx + side * H * .17, sy + H * .1]];
EXTRA_POSES.pocketN5 = ({ sx, sy, side, H }) => [[sx + side * H * .09, sy + H * .15], [side * H * .1, sy + H * .28]];
function rightVigN5() {
  let s = vigSheet('Putting It Right', 4105, 30);
  const X = [112, 300, 488], W = 168, top = 88, tall = 288, gy = top + tall - 30;
  const frame = (i, inner, words) => {
    const x = X[i], id = 'rightN5' + i;
    s += `<clipPath id="${id}"><rect x="${x - W / 2}" y="${top}" width="${W}" height="${tall}" rx="10"/></clipPath><g clip-path="url(#${id})">${rct(x - W / 2, top, W, tall, '#e6eedb', 0, 'none')}${rct(x - W / 2, gy - 14, W, 60, '#a9794a', 2, SEPIA)}${g(`translate(${x},${gy})`, inner)}</g>` + rct(x - W / 2, top, W, tall, 'none', 2.6, SEPIA, { rx: 10 });
    s += circ(x - W / 2 + 21, top + 21, 15, '#f2c84f', 2.2, SEPIA) + `<text x="${x - W / 2 + 21}" y="${top + 29.5}" font-family="Georgia,'Palatino Linotype',serif" font-size="24" fill="${SEPIA}" text-anchor="middle">${i + 1}</text>`;
    words.forEach((t, k) => { s += note(x, 410 + k * 30, t, 26, 'middle'); });
  };
  const two = (sp, x, k, arms, e, turn, tilt, o) => g(`translate(${x},0) scale(${k})`, ell(0, 1, 44, 6, 'rgba(40,24,12,.25)', 0, 'none') + fineLines(headsN4(sp, Object.assign({ arms }, o || {}), [['stillN5', e, turn, tilt]]), 1));
  const R = ROBBER_SHORT_BARE, F = TURNIP_FARMER;
  // one: sorry, and he means it
  frame(0, two(F, 34, .82, { L: 'down', R: 'down' }, { eyes: 'open', look: -1, brows: 'worried', mouth: 'frown' }, -.6, 0) +
    two(R, -40, .84, { L: 'down', R: 'heartN4' }, { eyes: 'down', brows: 'worried', mouth: 'frown' }, .5, 10) +
    g('translate(-10,-214)', pth('M-26 -20 C-26 -36 30 -36 30 -18 C30 -2 12 2 -2 1 L-14 15 L-12 0 C-22 -2 -26 -10 -26 -20Z', '#fffaf0', 2.2, SEPIA) + pth('M2 -6 C-12 -15 -12 -26 -4 -26 C0 -26 2 -23 2 -21 C2 -23 4 -26 8 -26 C16 -26 16 -15 2 -6Z', '#c8392f', 1.6, SEPIA)), ['say sorry']);
  // two: here they are back again
  const both = g('translate(-6,-98)', g('rotate(-38) translate(-3,0) scale(.58)', turnip()) + g('rotate(36) translate(3,0) scale(.58)', turnip()) + g('scale(.64)', turnip()));
  frame(1, two(F, 38, .82, { L: 'handOverN5', R: 'down' }, { eyes: 'open', look: -1, brows: 'normal', mouth: 'flat' }, -.6, 0) + two(R, -48, .84, { L: 'down', R: 'handOverN5' }, { eyes: 'open', look: 1, brows: 'worried', mouth: 'smile' }, .6, 0) + both +
    circ(-21, -80, 8, R.skin, 2.2) + circ(9, -80, 7.6, F.skin, 2.2), ['give it back,', 'or mend it']);
  // three: he strolls past, hands in his pockets, and every turnip stays put
  frame(2, two(F, 36, .82, { L: 'down', R: 'hip' }, { eyes: 'closed', brows: 'normal', mouth: 'grin' }, -.4, 0) + two(R, -42, .84, { L: 'pocketN5', R: 'pocketN5' }, { eyes: 'open', look: -1, brows: 'normal', mouth: 'small' }, -.7, -5) +
    `<text x="-58" y="-196" font-size="34" fill="${SEPIA}">\u266a</text>` + [-58, 0, 58].map((x, i) => g(`translate(${x},16) scale(.76)`, turnipPlant(570 + i))).join(''), ['don\u2019t do', 'it again']);
  for (const x of [206, 394]) s += pth(`M${x - 8} 216 L${x + 9} 232 L${x - 8} 248Z`, '#c98a2f', 2.2, SEPIA);
  return s;
}
