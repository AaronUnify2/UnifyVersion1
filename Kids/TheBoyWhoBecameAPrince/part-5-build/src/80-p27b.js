/* =====================================================================
   PAGE 29: THE SECOND KING HANDS ON THE CROWN
   Page 6 again, one lifetime later. The same father's place and the same
   son's, and the same store behind them; but the son of page 6 is the old
   king now, his lion is where the squirrel was, there are walls round the
   store, and a lake where the quarry used to be. The crowning and the years
   are written in 80-p05b.js, for both pages.
   ===================================================================== */

/* ---------- the place ---------- */

// The quarry, n years on: 0 dug out and dry; 1 and 2, water coming up it; and
// from then on the Great Lake. ice: frozen over, in winter.
function lakeV27B(n, ice) {
  const hole = 'M408 250 L424 350 L640 350 L618 246 Q514 190 408 250Z', wet = n < 3 ? '' : 'M366 268 C420 250 620 246 690 264 C704 300 690 352 640 372 L420 372 C366 352 346 300 366 268Z';
  let s = tpShape(hole, ice ? 'snow1' : 'oat1', 'c', 3.4);
  if (n < 3) {
    for (const [x, y, w] of [[440, 318, 56], [498, 318, 62], [518, 286, 60]]) s += tpBlock(x, y, w, 32, 'oat', 'a');
    const y = [0, 322, 286][n], e = (350 - y) / 100 * 14;
    return n ? s + tpShape(`M${f(422 - e)} ${y} Q470 ${y - 8} 530 ${y} T${f(638 + e * .6)} ${y} L640 352 L424 352Z`, 'woad1', 'c', 3.2) : s;
  }
  s += tpShape(wet, ice ? 'snow' : 'woad1', 'c', 3.6);
  s += ice ? pth('M420 290 l40 10 l20 -8 M560 320 l34 -8 l26 10 M480 334 l30 6', 'none', 2.4, TP.inkLight) : pth('M396 286 q12 -7 24 0 t24 0 M560 276 q12 -7 24 0 t24 0 M620 312 q11 -7 22 0 t22 0 M470 326 q12 -7 24 0 t24 0', 'none', 3, TP.snow[0]);
  return s;
}
// A little sailing boat, its water line at (0,0), 74 tall.
function boatV27B(dye) {
  return tpLimb('M0 -12 L0 -74', 3, 'walnut') + tpShape('M4 -72 Q40 -46 34 -20 L4 -18Z', 'snow', 'a', 3) + tpShape('M-4 -66 Q-26 -40 -24 -20 L-4 -18Z', dye, 'b', 3) + tpShape('M-32 -12 L38 -12 Q32 6 20 6 L-18 6 Q-28 4 -32 -12Z', 'walnut1', 'c', 3.2);
}
// Farms on the far hill: more of them every time.
function farmsV27B(n, snow) {
  let s = '';
  if (!snow && n > 0) s += tpField([[716, 256], [806, 244], [830, 300], [724, 312]], 'weld1', 'b', 4);
  if (!snow && n > 2) s += tpField([[260, 262], [338, 260], [350, 312], [252, 316]], 'weld1', 'b', 4) + tpField([[1104, 262], [1190, 262], [1196, 312], [1096, 306]], 'sage1', 'a', 4);
  [[1130, 252, 0], [730, 250, 1], [330, 252, 2], [1066, 262, 3]].forEach(([x, y, from], i) => { if (n >= from) s += g(`translate(${x},${y}) scale(.46)`, tpCottage(0, 0, { flip: i % 2 > 0, smoke: !snow, snow })); });
  return s;
}
// The walls that the second king built, in front of his father's store: two
// towers with the gate standing open between them, so that the store shows.
function wallsV27B(snow) {
  const top = 466, base = 612, cap = (x0, x1, y) => snow ? Array.from({ length: Math.ceil((x1 - x0) / 66) }, (_, i) => x0 + i * 66).filter(x => x < x1 - 20).map(x => tpShape(`M${x - 3} ${y} Q${x + 20} ${y - 17} ${Math.min(x1, x + 43)} ${y}Z`, 'snow', 'a', 2.6)).join('') : '';
  let s = tpWall(-6, 660, top, base) + cap(-6, 660, top - 31) + tpWall(1066, 1206, top, base) + cap(1066, 1206, top - 31);
  for (const [x0, x1, d] of [[636, 740, -1], [986, 1090, 1]]) {
    s += tpTower(x0, x1, 352, base + 4);
    const x = (x0 + x1) / 2;
    s += tpLimb(`M${x} 322 L${x} 236`, 5, 'walnut') + tpShape(`M${x} 238 L${x + d * 66} 246 L${x + d * 50} 260 L${x + d * 66} 276 L${x} 276Z`, 'madder', 'b', 3) + circ(x, 233, 5.5, TP.weld[0], 2.4, TP.ink);
  }
  return s;
}
const placeV27B = (season, n) => landV5B(season, lakeV27B(n, season === 'winter')) + farmsV27B(n, season === 'winter') + frontV5B(season) + storeV5B({ snow: season === 'winter' }) + wallsV27B(season === 'winter');

/* ---------- who is there ---------- */
// The lion sits behind his king, as big as he will ever be. His head is a group
// of its own, so that he can bow it, with his eyes open and shut.
const LION_V27B = [118, 706, .98];
function lionV27B(o = {}) {
  const [x, y, k] = LION_V27B;
  return g(`translate(${x},${y}) scale(${k})`, g('scale(-1,1)', tpLion({ headless: true })) + `<g class="lionHeadV27B" transform="translate(0,-420)"><g class="beastmane">${tpLionMane()}</g><g class="faceAV27B" opacity="${o.shut ? 0 : 1}">${tpLionFace()}</g><g class="faceBV27B" opacity="${o.shut ? 1 : 0}">${tpLionFace({ eyes: 'shut' })}</g></g>`);
}
function lionBowV27B(box, b) {
  const head = box.querySelector('.lionHeadV27B');
  head.setAttribute('transform', `translate(${f(6 * b)},${f(-420 + 92 * b)}) rotate(${f(5 * b)}) scale(1,${f(1000 - 80 * b) / 1000})`);
  head.querySelector('.faceAV27B').setAttribute('opacity', b > .35 ? 0 : 1); head.querySelector('.faceBV27B').setAttribute('opacity', b > .35 ? 1 : 0);
}
// A petal of blossom, 20 across.
const petalV27B = n => tpShape('M0 12 C-13 4 -11 -10 -3 -11 L0 -7 L3 -11 C11 -10 13 4 0 12Z', ['madder1', 'snow', 'madder1', 'lime'][n % 4], 'c', 2.4);
const spearV27B = () => tpLimb('M0 90 L0 -126', 5, 'walnut1') + tpShape('M-8 -122 L0 -156 L8 -122Z', 'slate1', 'c', 2.6);
const KIDS_V27B = [
  Object.assign({}, KIDS_V5B[2], { tunic: 'sage1', trim: 'weld' }), Object.assign({}, KIDS_V5B[1], { hair: 'walnut', skin: TP_SKIN[1], tunic: 'weld1' }), Object.assign({}, KIDS_V5B[0], { hair: 'madder', skin: TP_SKIN[0], tunic: 'madder1', trim: 'woad' })
];
const CAST_V27B = {
  father: bareV5B(TP_KING2_OLD), son: bareV5B(TP_KING3), hooray: 'hooray!', leaf: petalV27B,
  crowd: [
    // a farmer on guard at the gate
    { sp: Object.assign({}, TP_FOLK[0], { cap: 'slate1' }), x: 722, y: 690, k: 1.42, face: -1, holds: true, rest: { n: [36, -100], f: [0, -72] }, hold: spearV27B() },
    // one of the raiders of long ago, grown old and comfortable
    { sp: TP_OLD_OldRaider5, x: 1008, y: 692, k: 1.38, face: -1 },
    { sp: KIDS_V27B[0], x: 798, y: 712, k: 1.1, face: -1, hold: g('translate(0,-4)', tpCoinHeld(0, 0, 9)) },
    { sp: KIDS_V27B[1], x: 866, y: 716, k: 1.06, face: -1 },
    { sp: KIDS_V27B[2], x: 932, y: 710, k: 1.16, face: -1, hold: appleV5B() },
    // the baker, at her stall (the front of it is drawn over her)
    { sp: Object.assign({}, TP_BAKER, { sleeves: null }), x: 1122, y: 690, k: 1.36, face: -1 }
  ],
  beast: () => lionV27B(), bow: lionBowV27B, beastThen: y => lionV27B({ shut: y.n === 1 }), place: placeV27B,
  cast: () => CAST_V27B.beast() + kingsV5B(CAST_V27B) + stallBackV27B() + crowdV5B(CAST_V27B) + stallV27B()
};
// The market stall: its two back posts, and then its front, with the awning
// over the baker's head and her bread on the counter.
const stallBackV27B = () => tpLimb('M1054 690 L1054 400 M1182 690 L1182 400', 6, 'walnut');
function stallV27B() {
  let s = tpShape('M1044 612 L1204 612 L1204 712 L1050 712Z', 'walnut1', 'c', 3.6) + tpLine('M1048 646 H1204 M1049 680 H1204', 2.2);
  s += g('translate(1090,604)', tpLoaf(44)) + g('translate(1136,604)', tpLoaf(44)) + g('translate(1113,584)', tpLoaf(42)) + [0, 1, 2].map(i => tpCoinFlat(1174, 602 - i * 6, 13)).join('');
  s += tpShape('M1034 606 L1206 606 L1206 620 L1034 620Z', 'walnut', 'a', 3.2);
  for (let i = 0; i < 5; i++) { const x = 1028 + i * 33.6; s += tpShape(`M${x + 8 - i * 2} 352 L${x + 39.6 - i * 2} 352 L${x + 33.6} 398 Q${x + 16.8} 418 ${x} 398Z`, i % 2 ? 'snow' : 'madder', 'c', 3); }
  return s;
}
const SMALL_V27B = Object.assign({}, CAST_V27B.son, { thin: false });
CAST_V27B.years = [
  { n: 0, season: 'spring', says: 'spring', pop: [860, 330], dad: TP_KING2, son: SMALL_V27B, k: .86, x: 498, D: { bend: 24, head: 6, eyes: 'glad', mouth: 'smile', n: [75, -80, 1], f: [69, -74, 1] }, S: { eyes: 'glad', mouth: 'grin', head: -12, n: [40, -196], f: [30, -200], elbowN: -1 } },
  { n: 1, season: 'summer', says: 'summer', pop: [860, 330], dad: TP_KING2, son: SMALL_V27B, k: 1.26, x: 500, D: { bend: 8, head: 10, mouth: 'smile', n: [91, -130, 1], f: [-3, -84, 1], elbowF: .3 }, S: { mouth: 'smile', eyes: 'open', n: [44, -112], f: [34, -106] }, sonHold: g('translate(4,-8) scale(.78)', boatV27B('woad')) },
  { n: 2, season: 'autumn', says: 'autumn', pop: [860, 330], dad: Object.assign({}, TP_KING2, { hair: 'madder' }), son: CAST_V27B.son, k: 1.62, x: 516, D: { head: 8, mouth: 'smile', n: [66, -136, 1], f: [-3, -84, 1], elbowF: .3 }, S: { mouth: 'smile', eyes: 'open', n: [40, -124], f: [2, -80] }, dadHold: g('translate(2,-13)', tpCoinHeld(0, 0, 12)) },
  { n: 3, season: 'winter', says: 'winter', pop: [860, 330], dad: TP_KING2_GREY, son: CAST_V27B.son, k: 1.86, x: 520, D: { head: 3, mouth: 'smile', n: [84, -136, 1], f: [-3, -84, 1], elbowF: .3 }, S: { mouth: 'smile', n: [30, -84], f: [2, -80] }, sonHold: tpShieldTrain5(0, 30) }
].map(y => Object.assign(y, { art: q => yearV5B(CAST_V27B, q) }));

/* ---------- the page ---------- */
function pV27B() {
  const C = CAST_V27B, hit = (x, y, w, h) => rct(x, y, w, h, 'transparent', 0, 'none');
  let s = landV5B('spring', `<g data-tap="boatsV27B" data-px="530" data-py="250">${lakeV27B(4)}<g class="boatAV27B" transform="translate(440,308)">${boatV27B('madder')}</g><g class="boatBV27B" transform="translate(620,292) scale(-.8,.8)">${boatV27B('weld')}</g>${hit(370, 220, 320, 140)}</g>`);
  s += farmsV27B(4) + frontV5B('spring');
  s += tpShape('M744 612 L982 612 L1012 742 L676 742Z', 'oat', 'a', 3);
  s += `<g data-tap="yearsV27B" data-px="862" data-py="250">${storeV5B() + wallsV27B()}${hit(640, 150, 560, 300)}</g>`;
  s += `<g data-tap="crownV27B" data-px="420" data-py="250"><g class="castV5B">${C.cast()}</g>${hit(262, 262, 340, 440)}</g><g class="fallV5B"></g>`;
  return s + tpRobin(1018, 296, .9, true) + `<g class="yearsV5B" pointer-events="none"></g>` + tpBorder('coins', tpSunAt(13));
}
// The boats sail across the Great Lake, turn, and come home.
function tapBoatsV27B(c) {
  const A = c.svg.querySelector('.boatAV27B'), B = c.svg.querySelector('.boatBV27B');
  if (reduceMotion.matches) return;
  const trip = (t, a, b) => { const out = spanV5B(t, [100, 2100]), home = spanV5B(t, [2500, 4500]); return a + (b - a) * (out - home); }, turn = t => 1 - 2 * (spanV5B(t, [2100, 2500]) - spanV5B(t, [4500, 4900]));
  sceneV3(c, 4900, t => {
    const rock = Math.sin(t / 260) * 4 * Math.sin(Math.min(1, t / 4900) * Math.PI), a = turn(t), b = turn(t);
    A.setAttribute('transform', `translate(${f(trip(t, 440, 640))},${f(trip(t, 308, 322))}) scale(${f((a || .05) * 100) / 100},1) rotate(${f(rock)})`);
    B.setAttribute('transform', `translate(${f(trip(t, 620, 420))},${f(trip(t, 292, 284))}) scale(${f(-.8 * (b || .05) * 100) / 100},.8) rotate(${f(-rock)})`);
  }, () => { A.setAttribute('transform', 'translate(440,308)'); B.setAttribute('transform', 'translate(620,292) scale(-.8,.8)'); });
}
const TAPS_V27B = { crownV27B: c => tapCrownV5B(c, CAST_V27B), yearsV27B: c => tapYearsV5B(c, CAST_V27B), boatsV27B: tapBoatsV27B, stackV27B: tapStackV27B };

/* ---------- beside it: Each One Adds One ---------- */
// Grandfather, father and son, each in his own colour. What each of them gave
// the kingdom is a block, and it stays there for the ones who come after.
const THREE_V27B = [
  { x: 108, says: 'grandfather', sp: TP_KING1, robe: '#9a6b42', tint: '#dcc39a' }, { x: 300, says: 'father', sp: TP_KING2, robe: '#b8473a', tint: '#efb7a8' }, { x: 492, says: 'son', sp: TP_KING3, robe: '#3f6f9c', tint: '#c3d6e6' }
];
const HEADY_V27B = 134, BASE_V27B = 454, STEP_V27B = 78;
function blockV27B(n) {
  const T = THREE_V27B[n], w = 156, h = STEP_V27B;
  if (n === 2) return pth(`M${-w / 2 + 2} -2 H${w / 2 - 2} V${-h + 4} H${-w / 2 + 2}Z`, '#e9eff2', 2.6, T.robe, { 'stroke-dasharray': '9 7' }) + note(0, -22, '?', 56, 'middle');
  let s = pth(`M${-w / 2} 0 H${w / 2} V${-h} H${-w / 2}Z`, T.tint, 2.2, SEPIA);
  if (n === 0) {
    // the store, and a sack beside it
    s += pth('M-28 -32 V-50 H12 V-32Z', '#e9dcbb', 1.8, SEPIA) + pth('M-36 -49 L-22 -70 H6 L20 -49Z', '#a27a4c', 1.8, SEPIA) + pth('M-14 -32 V-41 Q-8 -48 -2 -41 V-32Z', '#7a5632', 1.6, SEPIA) + g('translate(36,-32) scale(.5)', tpSack());
    return s + note(0, -9, 'food', 25, 'middle');
  }
  // a wall, and a coin with a crown on it
  s += pth('M-60 -32 V-68 H-48 V-60 H-38 V-68 H-26 V-60 H-16 V-68 H-4 V-32Z', '#d8c9a6', 1.8, SEPIA) + pth('M-60 -50 H-4 M-60 -41 H-4 M-44 -50 V-41 M-22 -50 V-41 M-52 -41 V-32 M-32 -41 V-32 M-14 -41 V-32', 'none', 1.4, SEPIA);
  s += circ(32, -50, 18, '#dfe5e8', 2, SEPIA) + circ(32, -50, 14, 'none', 1, SEPIA) + pth('M23 -44 L22 -56 L28 -51 L32 -58 L36 -51 L42 -56 L41 -44Z', '#f5f8f9', 1.5, SEPIA);
  return s + note(0, -9, 'walls, coins', 25, 'middle');
}
const crownV27B = o => g('', tpCrownSide({}, 0, 0, 27), o);
function vV27B() {
  let s = vigSheet('Each One Adds One', 2907, 32);
  THREE_V27B.forEach((T, i) => {
    const r = 27;
    s += g(`translate(${T.x},${HEADY_V27B})`, pth('M-38 50 C-38 28 -18 24 0 24 C20 24 38 28 38 50Z', T.robe, 2.2, SEPIA) + tpHead(Object.assign(bareV5B(T.sp), { H: r / .11 }), -r * .1, 0, r, { mouth: 'smile' }));
    // (where the crown has been, its outline is left)
    if (i < 2) s += g(`translate(${T.x - 3},${HEADY_V27B})`, `<g class="ghost${i}V27B" opacity=".32">${crownV27B()}</g>`) + `<g class="pass${i}V27B">${arrow(T.x + 54, HEADY_V27B - 6, T.x + 136, HEADY_V27B - 6, 3)}</g>`;
    s += note(T.x, 210, T.says, 26, 'middle');
    for (let n = 0; n <= i; n++) s += g(`translate(${T.x},${BASE_V27B - n * STEP_V27B})`, `<g class="block${i}${n}V27B">${blockV27B(n)}</g>`);
  });
  s += ln(24, BASE_V27B, 576, BASE_V27B, SEPIA, 2.4) + `<g class="oneCrownV27B" transform="translate(${THREE_V27B[2].x - 3},${HEADY_V27B})">${crownV27B()}</g>`;
  return `<g data-tap="stackV27B" data-px="300" data-py="330">${s}</g>`;
}
// From the beginning: the crown goes from one head to the next, and the blocks
// are put down, one more for each.
function tapStackV27B(c) {
  const at = q => c.svg.querySelector(`.${q}V27B`), drop = (q, t, a) => { const u = goV3(t, a, a + 380), el = at(q); el.setAttribute('opacity', u > 0 ? 1 : 0); el.setAttribute('transform', `translate(0,${f(-70 * (1 - u * u))})`); };
  if (reduceMotion.matches) return;
  const GO = [[900, 1700], [2600, 3400]];
  sceneV3(c, 5000, t => {
    const u = GO.map(w => spanV5B(t, w)), x = THREE_V27B[0].x - 3 + 192 * (u[0] + u[1]);
    at('oneCrown').setAttribute('transform', `translate(${f(x)},${f(HEADY_V27B - 13 * (Math.sin(u[0] * Math.PI) + Math.sin(u[1] * Math.PI)))})`);
    [0, 1].forEach(i => { at('ghost' + i).setAttribute('opacity', f(32 * goV3(t, GO[i][0] + 300, GO[i][1])) / 100); at('pass' + i).setAttribute('opacity', f(100 * u[i]) / 100); });
    drop('block00', t, 250);
    drop('block10', t, 1700); drop('block11', t, 2050);
    drop('block20', t, 3400); drop('block21', t, 3750); drop('block22', t, 4250);
  });
}
const NOTE_V27B = 'Tapestry: the crowning of the page with the autumn harvest, over again, one lifetime later, in blossom time. In the same place as before stand a father and a son. But the beardless boy in red who was given the crown then is the old king now, with a square white beard, and his hand is on the arm of his own son, a beardless youth in blue. Where the squirrel sat, the lion sits, full grown and massive, his mane up to the clouds. The grain store is still there and still full to the top, and now there are the great walls round it, with two towers, red flags and the gate standing open; farms on the hills; boats on the Great Lake, where the quarry was; and a market stall with bread and coins. A farmer on guard, three children, an old raider with a white beard, who has done well, and the baker are watching, and the robin is on a tower. Tap the kings: the old king lifts the crown from his own head and holds it high, his son kneels, and it is set on the son’s head; the great lion shuts his eyes and bows his head low. The new king rises, everybody cheers, and blossom comes down; then it is all gently as it was. Tap the store: the years go by, one season after another. The king’s beard goes from red to grey, the lake fills up a little more each time, there are more farms, and his son grows from a toddler holding his hands, to a boy with a toy boat, to a lad being shown a coin, to a youth with a shield. Tap the lake: the two boats sail across it and home again. Beside it, Each One Adds One: grandfather, father and son, in brown, red and blue, with one crown that has gone from head to head, and under each of them what the kingdom has: food; food, and walls and coins on top of it; food, walls and coins, and a dotted block with a question mark for what the son will add. Tap it, and the crown goes from one to the next while the blocks come down.';

// The corner: on page 6 Boots crowned himself. Now he hands the crown on. Tap:
// there, it's the robin's turn
Object.assign(CORNER_LIFE, { tin27b: { h: 112, says: ['Your turn!', 'Cheep!', 'It suits you.'], draw: () => {
  const face = o => tnAHead(0, -75, 20, o), rob = o => tnARobin(34, 6, .86, true, o);
  return g('translate(-22,0)', tnABody('M-14 -26 C-34 -26 -38 -44 -30 -58') + tnATurns(face({ look: [1, .3], tilt: 4 }), [380, face({ look: [1, .9], tilt: 9 })], [1000, face({ eyes: 'closed', tilt: 7 })], [1560, face({ look: [1, .5], tilt: 5 })]) + rdArm([-11, -54], [-26, -44], [-10, -38])) +
    tnATurns(rob({}), [640, tnABeat(640, 900, 3, { y: -3 }, rob({ eye: 'glad', beak: 'open' }))], [1560]) +
    tnAGo(140, 1660, { x: 5, y: 25 }, tnACrownV5B(25, -58, 26)) + tnATurns(rdArm([-11, -54], [8, -64], [12, -61]), [300, rdArm([-11, -54], [6, -48], [16, -48])], [520, rdArm([-11, -54], [4, -36], [18, -36])], [800, rdArm([-11, -54], [6, -40], [3, -30])], [1400, rdArm([-11, -54], [4, -36], [18, -36])], [1700]); } } });
