/* =====================================================================
   PAGE 32 · the king from across the sea
   The same three people as on page 31, with the same three troubles, and a
   visitor who knows what to do about them. The ground is cut through, so that
   we can see down the well: it is dry because the water lies deeper than the
   bottom of it. Tap the well: they dig down to the water, the handle turns,
   and the bucket comes up brimming. Tap the wheat: he opens the little gate
   of the ditch, the water runs along the furrows, and the wheat stands up.
   Tap the wheel: in goes the spoke, on goes the hoop of iron, red hot, which
   shrinks as it cools and pulls it all tight.
   He knows because he has read: his bag is full of books, and one is open in
   his hand. Everything here ends in V28C; what he shares with page 31 is in
   80-p28b.js.
   ===================================================================== */

/* ---------- where everything is ---------- */

const GY_V28C = 470;             // the grass
const WATER_V28C = 672;          // how high the water lies in the ground
const SHAFT_V28C = { x0: 506, x1: 690, dry: 628, deep: 730 }; // the well: its sides, its dry bottom, and how deep they dig it
const DRUM_V28C = 262;           // the windlass, up between its posts
const ROPE_V28C = 656;           // where the rope hangs
const BUCKET_V28C = 486;         // the bucket, waiting (the middle of it)
const WHEELAT_V28C = { x: 226, r: 74 };
const GATE_V28C = { x: 944, w: 60 };
const FURROWS_V28C = [1036, 1100, 1164, 1228];   // the dips between the rows of wheat
const ROWS_V28C = [1004, 1068, 1132, 1196];       // the rows
const FRIEND_V28C = { id: 'friendV28C', sp: Object.assign({}, TP_FRIEND, { sleeves: 'rolled' }) };
const KING3_V28C = { id: 'kingV28C', sp: TP_KING3 };

/* ---------- how they stand ---------- */

// His book, open, and turned so that he can read it.
const bookV28C = () => g('translate(4,-2) rotate(8)', tpBookOpen(48, 'madder'));
// Where his feet are, and which way he faces, and his arms go with him.
function friendV28C(x = 806, more = {}) {
  const face = more.face || -1;
  return Object.assign({ x, y: GY_V28C + 4, k: 1.68, face, lean: 5, head: 4, eyes: 'open', mouth: 'smile', look: [.7, .6], near: { at: [x + face * 46, 322], hand: 'point', turn: 46 }, far: { at: [x + face * 84, 238], hand: 'flat', item: bookV28C() } }, more);
}
function king3V28C(more = {}) {
  return Object.assign({ x: 402, y: GY_V28C + 4, k: 1.66, face: 1, lean: 12, head: 5, eyes: 'wide', brow: 'up', mouth: 'smile', look: [.7, .8], near: { at: [488, 384], hand: 'fist', turn: 20 }, far: { at: [470, 290], hand: 'open', turn: -20 } }, more);
}
function carter2V28C(more = {}) {
  return Object.assign({ x: 92, y: GY_V28C + 4, k: 1.6, face: 1, lean: 5, eyes: 'open', brow: 'sad', mouth: 'line', look: [.9, 0], near: { at: [WHEELAT_V28C.x - 40, GY_V28C - 2 * WHEELAT_V28C.r + 14], hand: 'fist', turn: 18 }, far: { at: [212, 266], hand: 'fist', item: g('rotate(-62)', spokeV28B(46)) } }, more);
}
function woman2V28C(more = {}) {
  return Object.assign({ x: 1122, y: GY_V28C, k: 1.56, face: -1, lean: 3, eyes: 'open', brow: 'sad', mouth: 'line', look: [.8, .3], near: { at: [1082, 300], hand: 'open', turn: -20 }, far: { rest: [22, -84], hand: 'fist' } }, more);
}
// The farmer, down in his well. floor: where his feet are; dig: 0 the spade
// up, 1 driven in.
function farmer2V28C(floor, dig = .7, more = {}) {
  const y = floor + 2, k = 1.52, lean = 4 + 12 * dig, X = 612, S = y - 108 + 32 * dig;
  return Object.assign({ x: 551, y, k, face: 1, lean, head: 2, eyes: 'open', brow: 'sad', mouth: 'line', look: [.6, .8], near: { at: [X, S + 12], hand: 'grip', turn: 8, item: g(`rotate(${-lean}) scale(${fineV42(1 / k)}) translate(0,-12)`, spadeV28C()) }, far: { at: [X, S - 52], hand: 'grip', bend: -1, turn: 8 } }, more);
}
const spadeV28C = () => nearV17(tpLimb('M0 -96 L0 40', 7, 'walnut1') + tpLimb('M-15 -98 L15 -98', 7, 'walnut1') + tpShape('M-19 34 L19 34 L18 66 Q0 90 -18 66Z', 'slate1', 'c', 3.6) + pth('M0 42 L0 66', 'none', 2, TP.inkLight), .95);

/* ---------- under the ground ---------- */

// The line of the grass, over the field: rows, and the dips between them.
function topV28C() {
  let d = `M-10 ${GY_V28C} L${GATE_V28C.x - 40} ${GY_V28C}`;
  FURROWS_V28C.forEach((x, i) => { d += ` C${ROWS_V28C[i] - 22} ${GY_V28C - 16} ${ROWS_V28C[i] + 22} ${GY_V28C - 16} ${x - 16} ${GY_V28C + 18} Q${x} ${GY_V28C + 34} ${x + 16} ${GY_V28C + 18}`; });
  return d;
}
function groundV28C() {
  const top = topV28C(), D = SHAFT_V28C;
  let s = pth(`${top} L1220 742 L-10 742Z`, tpFill('walnut1', 'c'), 0, 'none');
  // the dark earth on top, and sand and stones below
  s += `<clipPath id="earthV28C"><path d="${top} L1220 742 L-10 742Z"/></clipPath><g clip-path="url(#earthV28C)">`;
  s += pth(`M-10 440 H1220 V524 C1100 512 980 536 860 526 C700 516 560 534 400 526 C260 518 120 536 -10 524Z`, tpFill('walnut', 'c'), 0, 'none') + tpLine('M-10 524 C120 536 260 518 400 526 C560 534 700 516 860 526 C980 536 1100 512 1220 524', 3);
  s += pth(`M-10 596 C140 584 300 606 470 598 C700 588 900 608 1220 594 V750 H-10Z`, tpFill('oat1', 'a'), 0, 'none') + tpLine('M-10 596 C140 584 300 606 470 598 C700 588 900 608 1220 594', 3);
  // the water: it fills the spaces between the grains of sand and the stones,
  // up to the same height all the way along
  s += rct(-10, WATER_V28C, 1230, 80, '#5b93c4', 0, 'none', { opacity: .74 }) + pth(`M-10 ${WATER_V28C} H1220`, 'none', 5, TP.woad[0]) + pth(`M-10 ${WATER_V28C} H1220`, 'none', 2, TP.snow[0], { 'stroke-dasharray': '26 14' });
  const r = rng(3207);
  for (let row = 0; row < 5; row++) for (let i = 0; i < 24; i++) { const x = i * 51 + (row % 2) * 26 + r() * 20 - 10, y = 618 + row * 27 + (r() - .5) * 10, q = 5 + r() * 7; if (r() < .25 || (x > D.x0 - 34 && x < D.x1 + 34) || Math.abs(y - WATER_V28C) < q) continue; s += ell(x, y, q * 1.3, q * .85, y > WATER_V28C ? tpFill('woad1', 'b') : tpFill('oat', 'b'), 2.2, TP.ink); }
  for (const [x, y, q] of [[60, 566, 17], [318, 560, 22], [430, 574, 13], [780, 562, 20], [884, 574, 12], [1010, 566, 15], [1150, 560, 21], [180, 574, 11]]) s += ell(x, y, q * 1.3, q * .85, tpFill('slate1', 'b'), 3, TP.ink);
  // roots of the grass
  for (let x = 24; x < 880; x += 52) if (x < 470 || x > 726) s += pth(`M${x} ${GY_V28C + 4} q-4 12 2 24 M${x + 8} ${GY_V28C + 4} q5 10 0 18`, 'none', 2, TP.walnut[1]);
  return s + '</g>' + tpLine(top, 4.4);
}
// The well cut open: the hole, as deep as floor; how high the water in it
// stands (0 for none); and the stone lining down its two sides.
function holeV28C(floor, water) {
  const { x0, x1, dry } = SHAFT_V28C;
  let s = pth(`M${x0} 392 L${x0} ${floor} Q${(x0 + x1) / 2} ${floor + 8} ${x1} ${floor} L${x1} 392Z`, tpFill('walnut', 'a'), 0, 'none') + rct(x0, 392, x1 - x0, floor - 390, TP.ink, 0, 'none', { opacity: .34 });
  // the back of the lining, far off in the dark
  let b = '';
  for (let y = 418, n = 0; y < dry; y += 30, n++) { b += `M${x0} ${y} H${x1} `; for (let x = x0 + (n % 2 ? 22 : 46); x < x1; x += 46) b += `M${x} ${y} v${Math.min(30, dry - y)} `; }
  s += pth(b, 'none', 2, TP.walnut[1], { opacity: .55 });
  s += tpLine(`M${x0} ${dry} L${x0} ${floor} Q${(x0 + x1) / 2} ${floor + 8} ${x1} ${floor} L${x1} ${dry}`, 4.4);
  return s;
}
const waterV28C = (top, floor) => top >= floor - 1 ? '' : pth(`M${SHAFT_V28C.x0 + 2} ${f(top)} q11.500 -6 23 0 t23 0 t23 0 t23 0 t23 0 t23 0 t23 0 t19 0 L${SHAFT_V28C.x1 - 2} ${floor - 1} Q598 ${floor + 7} ${SHAFT_V28C.x0 + 2} ${floor - 1}Z`, TP.woad[1], 0, 'none', { opacity: .8 }) + tpLine(`M${SHAFT_V28C.x0 + 2} ${f(top)} q11.500 -6 23 0 t23 0 t23 0 t23 0 t23 0 t23 0 t23 0 t19 0`, 3) + pth(`M530 ${f(top + 16)} h26 M640 ${f(top + 22)} h22 M576 ${f(top + 32)} h18`, 'none', 2.6, TP.snow[0]);
function liningV28C() {
  const { x0, x1, dry } = SHAFT_V28C;
  let s = '';
  for (const [a, b] of [[x0 - 26, x0], [x1, x1 + 26]]) for (let y = 402, n = 0; y < dry - 2; y += 28.3, n++) s += tpShape(`M${a - (y < GY_V28C ? 4 : 0)} ${f(y)} L${b + (y < GY_V28C ? 4 : 0)} ${f(y)} L${b + (y < GY_V28C ? 4 : 0)} ${f(y + 28.3)} L${a - (y < GY_V28C ? 4 : 0)} ${f(y + 28.3)}Z`, n % 2 ? 'slate1' : 'snow1', n % 2 ? 'a' : 'b', 3);
  // the flat stones on the top of it
  for (const [a, b] of [[x0 - 36, x0 + 10], [x1 - 10, x1 + 36]]) s += tpShape(`M${a} 390 L${b} 390 L${b} 404 L${a} 404Z`, 'slate1', 'c', 3.4);
  return nearV17(s, .95);
}
// The windlass: two posts, a roller, and its handle on the king's side.
// turn: how far round, in whole turns.
function windlassV28C(turn) {
  const y = DRUM_V28C, { x0, x1 } = SHAFT_V28C, a = turn * Math.PI * 2, hy = y + 32 * Math.cos(a);
  let s = tpLimb(`M${x0 - 14} 392 L${x0 - 14} ${y - 20} M${x1 + 14} 392 L${x1 + 14} ${y - 20}`, 13, 'walnut');
  s += tpShape(`M${x0 - 24} ${y - 13} L${x1 + 24} ${y - 13} L${x1 + 24} ${y + 13} L${x0 - 24} ${y + 13}Z`, 'walnut1', 'c', 3.6);
  // lines that go round with it
  for (let i = 0; i < 4; i++) { const q = Math.sin(a + i * Math.PI / 2), c = Math.cos(a + i * Math.PI / 2); if (c > 0) s += pth(`M${x0 - 20} ${f(y + q * 12)} H${x1 + 20}`, 'none', 2, TP.walnut[0]); }
  for (let i = 0; i < 5; i++) s += pth(`M${ROPE_V28C - 16 + i * 7} ${y - 13} q4 13 0 26`, 'none', 4.6, TP.ink) + pth(`M${ROPE_V28C - 16 + i * 7} ${y - 13} q4 13 0 26`, 'none', 2.6, TP.oat[0]);
  s += tpLimb(`M${x0 - 27} ${y} L${x0 - 27} ${f(hy)} L${x0 - 52} ${f(hy)}`, 6, 'slate');
  return nearV17(s, .95);
}
const handleV28C = turn => [SHAFT_V28C.x0 - 46, DRUM_V28C + 32 * Math.cos(turn * Math.PI * 2)];
// The rope and the bucket on it, its middle at y. full: water to the brim.
function pailV28C(y, full, sway = 0) {
  return g(`rotate(${f(sway)} ${ROPE_V28C} ${DRUM_V28C})`, pth(`M${ROPE_V28C} ${DRUM_V28C + 12} L${ROPE_V28C} ${f(y - 64)}`, 'none', 7, TP.ink) + pth(`M${ROPE_V28C} ${DRUM_V28C + 12} L${ROPE_V28C} ${f(y - 64)}`, 'none', 3.6, TP.oat[0]) + g(`translate(${ROPE_V28C},${f(y)})`, nearV17(bucketV28B(58, full ? 'full' : 'empty', .9), .95)));
}

/* ---------- the field ---------- */

// The wheat, one row after another. how: for each row [droop, ripe].
function wheatRowV28C(i, droop, ripe) {
  const x = ROWS_V28C[i];
  return [[-14, 110, -1], [0, 126, 1], [13, 114, 1]].map(([dx, h, m]) => g(`translate(${x + dx},${GY_V28C - 6})`, stalkV28B(h, droop, m, ripe))).join('');
}
// The ditch that comes down from the river, as full as its banks, and stops
// at a little gate. up: how far the gate is open, 0 to 1.
function ditchV28C() {
  const { x, w } = GATE_V28C, a = x - w / 2, b = x + w / 2;
  return pth(`M${a + 4} ${GY_V28C - 34} C${a - 4} 420 ${x + 46} 404 ${x + 30} 382 C${x + 20} 368 ${x + 76} 362 ${x + 86} 352 L${x + 98} 352 C${x + 96} 366 ${x + 56} 372 ${x + 62} 384 C${x + 84} 408 ${b + 4} 424 ${b - 4} ${GY_V28C - 34}Z`, tpFill('woad1', 'c'), 3.4, TP.ink) + pth(`M${x - 8} 430 q10 -10 22 -18 M${x + 40} 392 q6 -6 4 -12 M${x + 12} 436 q8 -10 18 -16`, 'none', 2.6, TP.snow[0]);
}
function gateV28C(up) {
  const { x, w } = GATE_V28C, a = x - w / 2, b = x + w / 2, y = GY_V28C - 46 - 34 * up;
  let s = up > .05 ? tpShape(`M${a} ${f(y + 46)} L${b} ${f(y + 46)} L${b + 2} ${GY_V28C + 8} L${a - 2} ${GY_V28C + 8}Z`, 'woad1', 'c', 2.6) + pth(`M${a + 12} ${f(y + 50)} V${GY_V28C + 4} M${x} ${f(y + 50)} V${GY_V28C + 6} M${b - 12} ${f(y + 50)} V${GY_V28C + 4}`, 'none', 2.6, TP.snow[0]) : '';
  s += tpShape(`M${a} ${f(y)} L${b} ${f(y)} L${b} ${f(y + 48)} L${a} ${f(y + 48)}Z`, 'walnut1', 'c', 3.4) + pth(`M${a + 20} ${f(y)} v48 M${a + 41} ${f(y)} v48`, 'none', 2, TP.ink) + tpLimb(`M${x} ${f(y)} L${x} ${f(y - 66)} M${x - 15} ${f(y - 66)} L${x + 15} ${f(y - 66)}`, 6, 'walnut');
  s += tpLimb(`M${a - 5} ${GY_V28C + 6} L${a - 5} ${GY_V28C - 76} M${b + 5} ${GY_V28C + 6} L${b + 5} ${GY_V28C - 76}`, 8, 'walnut') + tpLimb(`M${a - 12} ${GY_V28C - 74} L${x - 9} ${GY_V28C - 74} M${x + 9} ${GY_V28C - 74} L${b + 12} ${GY_V28C - 74}`, 7, 'walnut');
  return nearV17(s, .95);
}
const gateHandV28C = up => [GATE_V28C.x - 10, GY_V28C - 112 - 34 * up];
// Water along the furrows: run is how many of them it has reached.
function runV28C(run) {
  let s = '';
  FURROWS_V28C.forEach((x, i) => { const q = Math.max(0, Math.min(1, run - i)); if (q > 0) { const y = GY_V28C + 26 - 20 * q; s += pth(`M${f(x - 15 - 8 * q)} ${f(y)} L${f(x + 15 + 8 * q)} ${f(y)} L${x + 14} ${GY_V28C + 20} Q${x} ${GY_V28C + 32} ${x - 14} ${GY_V28C + 20}Z`, TP.woad[1], 2.6, TP.ink) + pth(`M${x - 10} ${f(y + 7)} q5 -4 10 0 t10 0`, 'none', 2, TP.snow[0]); } });
  return s;
}

/* ---------- the bag of books, and the country behind ---------- */

// His travelling bag, its foot at (0,0), full of books.
function bagV28C() {
  let s = '';
  for (const [x, h, w, a, dye] of [[-24, 84, 15, -9, 'madder'], [-8, 94, 17, -2, 'woad'], [9, 86, 14, 4, 'weld'], [24, 90, 15, 11, 'tileports']]) s += g(`translate(${x},-6) rotate(${a})`, tpShape(`M${-w / 2} 0 L${-w / 2} ${-h} L${w / 2} ${-h} L${w / 2} 0Z`, dye, 'c', 3) + pth(`M${-w / 2 + 2} ${-h + 9} H${w / 2 - 2} M${-w / 2 + 2} ${-h + 15} H${w / 2 - 2}`, 'none', 2, TP.weld[1]));
  s += tpShape('M-40 -56 C-46 -30 -46 -10 -38 0 L38 0 C46 -10 46 -30 40 -56 Q0 -46 -40 -56Z', 'walnut1', 'a', 3.6) + tpShape('M-41 -58 Q0 -47 41 -58 L38 -28 Q0 -14 -38 -28Z', 'walnut', 'c', 3) + tpShape('M-7 -28 L7 -28 L7 -10 L-7 -10Z', 'weld', 'a', 2.6);
  return nearV17(s, .9);
}
// People going home over the hill, with their troubles mended.
const HOME_V28C = [[352, 352, 66, -1, 0], [300, 348, 62, -1, 1], [246, 343, 57, -1, 2], [122, 322, 46, 1, 5], [164, 319, 43, 1, 3], [204, 316, 40, 1, 4], [300, 302, 30, 1, 6], [326, 300, 28, 1, 7]];
// His owl, watching it all from the hill.
const owl2V28C = (o = {}) => tpAt(962, 334, fineLines(tpOwl(Object.assign({ turn: -26 }, o)), 1.15), 1, .62);
function pV28C() {
  let s = tpGround() + tpCloud(96, 112, 130, 'snow') + tpCloud(404, 104, 110, 'snow') + tpCloud(1060, 120, 150, 'snow');
  // the hills, his tower walls, and the river that never runs dry
  s += tpHills([[-20, 286], [180, 268], [420, 296], [640, 280], [860, 298], [1060, 276], [1220, 290]], 'sage', 'b', 0, 321);
  s += wallV17(24, 130, 214, 282) + [24, 64, 104].map(x => wallV17(x, x + 26, 196, 216)).join('') + tpLine('M24 284 L24 196 L50 196 L50 215 L64 215 L64 196 L90 196 L90 215 L104 215 L104 196 L130 196 L130 280', 3.4);
  s += pth('M-10 318 C260 290 620 324 860 318 C1000 314 1120 326 1210 318 L1210 360 C1100 352 960 366 820 356 C560 344 260 330 -10 346Z', tpFill('sage1', 'a'), 0, 'none');
  s += pth('M420 322 C640 312 900 350 1210 326 L1210 356 C900 378 640 336 420 334Z', tpFill('woad', 'c'), 3, TP.ink) + pth('M560 330 h40 M720 342 h46 M880 350 h40 M1040 346 h50 M1130 342 h40', 'none', 2.6, TP.woad[1]);
  s += pth(`M-10 312 C60 306 160 306 230 314 C300 322 380 330 420 330 C640 336 900 376 1210 352 L1210 ${GY_V28C + 30} L-10 ${GY_V28C + 30}Z`, tpFill('sage1', 'c'), 0, 'none') + tpLine('M-10 312 C60 306 160 306 230 314 C300 322 380 330 420 330', 3.2);
  s += pth('M352 298 C250 300 120 306 104 322 C96 338 260 340 420 364 L420 376 C260 358 60 346 76 320 C90 300 240 292 352 294Z', tpFill('oat', 'c'), 2.6, TP.ink);
  for (const [x, y, h, face, i] of HOME_V28C) { const sp = CROWD_V28B[i % 8], k = h / sp.H; s += g(`translate(${x},${y}) scale(${fineV42(face * k)},${fineV42(k)})`, tpPerson(sp, { arms: i % 3 === 1 ? 'wave' : 'down', stride: .8, mouth: 'smile' })); }
  for (const [x, y] of [[340, 420], [770, 420], [60, 420], [452, 436], [866, 404], [1000, 412]]) s += pth(`M${x - 7} ${y - 11} L${x} ${y} L${x + 7} ${y - 11}`, 'none', 2.4, tpDarker(TP.sage[1], .35));
  s += `<g class="owlV28C">${owl2V28C()}</g>` + ditchV28C();
  s += groundV28C();
  // the wheat, and the woman it belongs to
  s += `<g data-tap="wheatV28C" data-px="1100" data-py="330">${rct(908, 200, 292, 320, 'transparent', 0, 'none')}<g class="runV28C"></g>${manV42(WOMAN_V28B, woman2V28C())}<g class="gateV28C">${gateV28C(0)}</g>${ROWS_V28C.map((x, i) => `<g class="rowV28C">${wheatRowV28C(i, 1, 0)}</g>`).join('')}</g>`;
  // the wheel, and its new hoop leaning by
  const W = WHEELAT_V28C;
  s += `<g class="visitV28C" style="pointer-events:none"></g>`;
  s += `<g data-tap="wheelV28C" data-px="200" data-py="250">${rct(40, 170, 270, 310, 'transparent', 0, 'none')}${manV42(CARTER_V28B, carter2V28C())}<g class="hoopV28C" transform="translate(${W.x + 26},${GY_V28C - W.r - 6})">${hoopV28C(0)}</g><g class="wheelAtV28C" transform="translate(${W.x},${GY_V28C - W.r - 2})">${nearV17(wheelV28B(W.r), .95)}</g></g>`;
  // the well, and everybody round it
  s += `<g data-tap="wellV28C" data-px="600" data-py="300">${rct(330, 200, 490, 540, 'transparent', 0, 'none')}<g class="homeV28C" data-tap="friendV28C" data-px="820" data-py="100">${manV42(FRIEND_V28C, friendV28C())}</g>`;
  s += `<g class="holeV28C">${holeV28C(SHAFT_V28C.dry, 0)}</g><g class="pailV28C">${pailV28C(BUCKET_V28C, false)}</g><g class="spadeV28C" opacity="0" transform="translate(528,${SHAFT_V28C.deep - 84}) rotate(-4)">${spadeV28C()}</g>${manV42(FARMER_V28B, farmer2V28C(SHAFT_V28C.dry))}<g class="waterV28C"></g>`;
  s += liningV28C() + `<g class="windV28C">${windlassV28C(0)}</g>` + manV42(KING3_V28C, king3V28C()) + `<g class="clodsV28C"></g></g>`;
  s += `<g data-tap="friendV28C" data-hint="no" data-px="820" data-py="100">${g(`translate(858,${GY_V28C + 6})`, bagV28C())}</g>`;
  s += tpRobin(GATE_V28C.x + GATE_V28C.w / 2 + 6, GY_V28C - 79 - 22 * .8, .8, true);
  s += `<g class="bookpicsV28C" style="pointer-events:none"></g>`;
  return s + tpBorder('waves', tpSunAt(13.6));
}
// The iron hoop. hot: 1 glowing, 0 cold.
const hoopV28C = hot => tyreV28B(WHEELAT_V28C.r * 1.06, mixV28B(TP.slate[0], '#e2602c', hot)) + (hot > .3 ? circ(0, 0, WHEELAT_V28C.r * 1.06, 'none', 3, '#ffd98a', { opacity: fineV42(hot) }) : '');

/* ---------- the things that move ---------- */

const KING_LOOKS_V28C = { lean: 2, head: 0, eyes: 'wide', brow: 'up', mouth: 'smile' };
// Everybody and everything as they were at the start, one part of the picture
// at a time.
const HOME2_V28C = {
  friend: svg => { const el = svg.querySelector('.man-friendV28CV42'), at = svg.querySelector('.homeV28C'); if (el.parentNode !== at) at.appendChild(el); moveV42(svg, FRIEND_V28C, friendV28C()); },
  king: svg => { moveV42(svg, KING3_V28C, king3V28C()); setV17(svg.querySelector('.owlV28C'), { html: owl2V28C() }); },
  well: svg => {
    const $ = q => svg.querySelector(`.${q}V28C`), D = SHAFT_V28C;
    setV17($('hole'), { html: holeV28C(D.dry, 0) }); setV17($('pail'), { html: pailV28C(BUCKET_V28C, false) }); setV17($('water'), { html: '' }); setV17($('spade'), { op: 0 });
    setV17($('wind'), { html: windlassV28C(0) }); setV17($('clods'), { html: '' });
    moveV42(svg, FARMER_V28B, farmer2V28C(D.dry));
  },
  wheat: svg => {
    const $ = q => svg.querySelector(`.${q}V28C`);
    setV17($('gate'), { html: gateV28C(0) }); setV17($('run'), { html: '' });
    svg.querySelectorAll('.rowV28C').forEach((el, i) => setV17(el, { html: wheatRowV28C(i, 1, 0) }));
    moveV42(svg, WOMAN_V28B, woman2V28C());
  },
  wheel: svg => {
    const $ = q => svg.querySelector(`.${q}V28C`), W = WHEELAT_V28C;
    setV17($('wheelAt'), { html: nearV17(wheelV28B(W.r), .95), at: `translate(${W.x},${GY_V28C - W.r - 2})` }); setV17($('hoop'), { html: hoopV28C(0), at: `translate(${W.x + 26},${GY_V28C - W.r - 6})`, op: 1 });
    moveV42(svg, CARTER_V28B, carter2V28C());
  }
};
// The end of a scene: what was mended fades softly back into how it was at
// first, so that it can be mended again. q: 0 to 1, how far it has faded;
// group: the part of the picture; homes: which parts go back.
function fadeV28C(svg, group, homes, q) {
  if (q <= 0) return false;
  if (!svg._oldV28C) {
    const el = svg.querySelector(`[data-tap="${group}"]`), old = el.cloneNode(true);
    old.removeAttribute('data-tap'); old.style.pointerEvents = 'none';
    el.after(old); svg._oldV28C = old;
    homes.forEach(h => HOME2_V28C[h](svg));
  }
  svg._oldV28C.setAttribute('opacity', fineV42(1 - q));
  if (q >= 1) { svg._oldV28C.remove(); svg._oldV28C = null; }
  return true;
}

/* ---------- the well: dig deeper, and up comes the water ---------- */

const WELLMS_V28C = 7400;
// The earth of one spadeful, on its way up and out on to the heap.
function clodsV28C(t, throws) {
  let s = '', done = 0;
  throws.forEach((t0, n) => {
    if (t > t0 + 700) done++;
    if (t > t0 && t <= t0 + 760) for (let i = 0; i < 5; i++) { const j = i * 14, p = throwV17(t, t0 + j, t0 + 640 + j, [596 + i * 10, 560 + n * 30], [722 + (i * 2 % 5) * 15, GY_V28C - 6], 205 + (i * 3 % 5) * 17); if (t > t0 + j && t < t0 + 640 + j) s += g(`translate(${f(p[0])},${f(p[1])}) rotate(${f(t / 2 + i * 70)})`, tpShape('M-9 3 C-11 -7 -2 -11 5 -8 C12 -5 11 6 4 8 C-2 10 -8 9 -9 3Z', i % 2 ? 'walnut1' : 'oat1', 'a', 2.8)); }
  });
  if (done) s = g(`translate(752,${GY_V28C + 2}) scale(${fineV42(.55 + done * .18)})`, tpShape('M-36 0 C-28 -14 -16 -16 -8 -26 C2 -32 12 -22 18 -16 C28 -14 34 -6 38 0Z', 'walnut1', 'a', 3.4) + pth('M-14 -8 l6 -4 M6 -12 l6 3 M16 -5 l7 1', 'none', 2.2, TP.ink)) + s;
  return nearV17(s, .95);
}
function wellFrameV28C(svg, t) {
  const $ = q => svg.querySelector(`.${q}V28C`), D = SHAFT_V28C, S0 = 1050, S = 600, throws = [0, 1, 2].map(i => S0 + i * S + 400), WET = S0 + 3 * S;
  const fade = (t - 6800) / 550;
  if (fadeV28C(svg, 'wellV28C', ['well', 'friend', 'king'], Math.min(1, fade))) return;
  // three spadefuls, and the floor goes down with each
  const n = Math.min(2, Math.floor((t - S0) / S)), u = (t - S0 - n * S) / S, digging = t >= S0 && t < WET;
  const deep = (D.deep - D.dry) / 3, floor = Math.round(t < S0 ? D.dry : D.dry + deep * (n + keyV17(u, [[.3, 0], [.62, 1]])));
  const top = keyV17(t, [[WET, D.deep], [WET + 900, WATER_V28C]]), wet = t > WET;
  setV17($('hole'), { html: holeV28C(floor, 0) });
  setV17($('clods'), { html: clodsV28C(t, throws) });
  setV17($('spade'), { op: wet ? 1 : 0 });
  const bob = wet ? Math.sin(t / 170) * 2 : 0;
  let water = wet ? waterV28C(top + bob, D.deep) : '';
  if (t > WET && t < WET + 760) for (let i = 0; i < 9; i++) { const p = throwV17(t, WET + i * 22, WET + 520 + i * 22, [612, 722], [528 + i * 20, 722], 70 + (i * 37) % 60); water += g(`translate(${f(p[0])},${f(p[1])})`, pth('M0 -11 C7 -2 8 7 0 8 C-8 7 -7 -2 0 -11Z', TP.woad[1], 2.4, TP.ink)); }
  // the bucket goes down for it, and up it comes
  const DOWN = WET + 620, DIP = DOWN + 620, LIFT = DIP + 220, UP = LIFT + 1550;
  const y = keyV17(t, [[DOWN, BUCKET_V28C], [DIP, 686], [LIFT, 690], [UP, 372]]), full = t > DIP + 120, turn = (BUCKET_V28C - y) / 76;
  setV17($('pail'), { html: pailV28C(Math.round(y), full, t > LIFT ? 1.6 * Math.sin(t / 130) * keyV17(t, [[UP, 1], [UP + 500, .2]]) : 0) });
  if (t > LIFT + 260) for (let i = 0; i < 4; i++) { const q = ((t / 620 + i * .27) % 1), y0 = y + 34, d = top - y0; if (d > 20) water += g(`translate(${ROPE_V28C - 22 + i * 15},${f(y0 + d * q * q)})`, pth('M0 -9 C5 -2 6 5 0 6 C-6 5 -5 -2 0 -9Z', TP.woad[1], 2.2, TP.ink)); }
  setV17($('water'), { html: water });
  setV17($('wind'), { html: windlassV28C(Math.round(turn * 60) / 60) });
  // the farmer: he digs; it is wet!; and he cheers it all the way up
  const dig = !digging ? .7 : keyV17(u, [[0, .7], [.16, 0], [.34, 1], [.5, .9], [.66, -.15], [1, .7]]), joy = t > UP - 500 ? Math.abs(Math.sin(t / 120)) : 0;
  moveV42(svg, FARMER_V28B, !wet ? farmer2V28C(floor, dig, t > 700 && t < S0 ? { head: -14, look: [.6, -.9], mouth: 'o', brow: 'up' } : {}) :
    farmer2V28C(D.deep, .2, { lean: -2, head: t < DOWN ? 4 : -10, up: joy * 9, eyes: t < DOWN ? 'wide' : 'happy', brow: 'up', mouth: t < WET + 250 ? 'o' : 'grin', look: [.5, t < DOWN ? 1 : -.8], near: { rest: [52, -182 - joy * 12], hand: 'open', turn: -58 }, far: { rest: [-26, -206 - joy * 6], hand: 'open', turn: -100 } }));
  // the visitor: he looks down the well, and in his book, and he knows
  const look = t < 420, book = t >= 420 && t < 800, tell = t >= 800 && t < WET;
  moveV42(svg, FRIEND_V28C, friendV28C(806, look ? { lean: keyV17(t, [[0, 5], [300, 11]]), head: keyV17(t, [[0, 4], [300, 12]]), look: [.7, 1] } : book ? { lean: 8, head: 9, look: [.9, .5] } : tell ? { lean: 6, head: 2, mouth: t < 1250 ? 'o' : 'smile', near: { at: [758, 322 + (t < 1500 ? 9 * Math.sin((t - 800) / 90) : 0)], hand: 'point', turn: 50 } } : { lean: 3, head: -2, eyes: t > UP - 300 && t < 6700 ? 'happy' : 'open', mouth: t > WET + 200 ? 'grin' : 'smile', look: [.8, keyV17(t, [[LIFT, .8], [UP, -.1]])] }));
  // the king: both hands on the handle when it is time
  const H = handleV28C(turn), grab = keyV17(t, [[WET + 200, 0], [WET + 560, 1], [UP + 300, 1], [UP + 700, 0]]), r0 = king3V28C(), mix = (a, b) => a.map((v, i) => v + (b[i] - v) * grab);
  moveV42(svg, KING3_V28C, king3V28C({ lean: keyV17(t, [[0, 12], [400, 16], [WET, 16], [DOWN, 6], [UP, 4], [UP + 700, 12]]), eyes: t > UP ? 'happy' : 'wide', mouth: t > WET ? 'grin' : t > 800 ? 'o' : 'smile', look: [.8, keyV17(t, [[LIFT, .9], [UP, .2]])], head: keyV17(t, [[LIFT, 8], [UP, -3]]), near: { at: mix(r0.near.at, [H[0] + 2, H[1]]), hand: 'fist', turn: grab > .5 ? 0 : 20 }, far: { at: mix(r0.far.at, [H[0] - 10, H[1]]), hand: grab > .5 ? 'fist' : 'open', turn: grab > .5 ? 0 : -20 } }));
  setV17($('owl'), { html: owl2V28C(t > WET && t < 6750 ? { turn: -40, eyes: t < DOWN ? 'big' : 'open' } : {}) });
}
function tapWellV28C(c) {
  if (!playV17(c, WELLMS_V28C, 6350, t => wellFrameV28C(c.svg, t)) || reduceMotion.matches) return;
  const say = (x, y, w, size, at) => c.later(() => c.pop(x, y, w, size), at);
  say(1000, 146, 'Dig deeper!', 56, 820);
  say(598, 384, 'Water!', 64, 2950);
  say(250, 176, 'creak… creak…', 42, 4450);
  c.later(() => c.sparks(ROPE_V28C, 360, 16, ['#ffffff', '#a8cbe6', '#7da2c5'], 90, 3), 5850);
}

/* ---------- the wheat: open the gate, and let the water in ---------- */

const WHEATMS_V28C = 7200;
function wheatFrameV28C(svg, t) {
  const $ = q => svg.querySelector(`.${q}V28C`);
  if (fadeV28C(svg, 'wheatV28C', ['wheat', 'friend', 'king'], Math.min(1, (t - 6600) / 550))) return;
  const up = keyV17(t, [[900, 0], [1400, 1]]), run = keyV17(t, [[1300, 0], [2900, 3.2]]);
  setV17($('gate'), { html: gateV28C(Math.round(up * 50) / 50) }); setV17($('run'), { html: runV28C(Math.round(run * 40) / 40) });
  // each row drinks, lifts its head, turns green; and then it ripens
  svg.querySelectorAll('.rowV28C').forEach((el, i) => { const t0 = 1750 + i * 330, d = keyV17(t, [[t0, 1], [t0 + 1000, 0]]), sway = t > t0 + 1000 ? .05 * Math.sin(t / 260 + i) : 0; setV17(el, { html: wheatRowV28C(i, Math.round((d + sway) * 50) / 50, Math.round((1 - d + keyV17(t, [[4000 + i * 170, 0], [4900 + i * 170, 1]])) * 20) / 20) }); });
  // he turns round, takes hold of the gate, and pulls
  const walk = t > 150 && t < 700, back = t > 5700 && t < 6250, x = keyV17(t, [[150, 806], [700, 862], [5700, 862], [6250, 806]]), hand = gateHandV28C(up), hold = keyV17(t, [[600, 0], [850, 1], [1700, 1], [2050, 0]]), face = t > 150 && t < 5650 ? 1 : -1;
  const rest = [x + face * 46, 322], at = rest.map((v, i) => v + (hand[i] - v) * hold);
  moveV42(svg, FRIEND_V28C, friendV28C(x, { face, walk: walk ? (t - 150) / 550 : back ? (t - 5700) / 550 : undefined, lean: 5 + 9 * hold, drop: 8 * hold, head: 3, eyes: t > 4600 ? 'happy' : 'open', mouth: t > 1400 ? 'grin' : 'smile', look: [.7, .8], near: { at, hand: hold > .5 ? 'fist' : 'open', turn: hold > .5 ? 10 : 30 }, ...(face > 0 ? { far: { at: [x - 62, 300], hand: 'flat', item: bookV28C() } } : {}) }));
  const glad = t > 2100, joy = t > 3200 && t < 6000 ? Math.abs(Math.sin(t / 150)) : 0;
  moveV42(svg, WOMAN_V28B, woman2V28C(!glad ? { look: [.8, 1], mouth: t > 1300 ? 'o' : 'line', brow: t > 1300 ? 'up' : 'sad' } : { up: joy * 6, eyes: t > 4600 ? 'happy' : 'wide', brow: 'up', mouth: 'grin', look: [.6, .9], near: { at: [1040, 262 - joy * 10], hand: 'open', turn: -44 }, far: { at: [1048, 236 - joy * 10], hand: 'open', turn: -52 } }));
  moveV42(svg, KING3_V28C, king3V28C(Object.assign({}, KING_LOOKS_V28C, { lean: 7, look: [1, .2], mouth: t > 1400 ? 'grin' : 'o', eyes: t > 4600 ? 'happy' : 'wide' })));
  setV17($('owl'), { html: owl2V28C(t < 6500 ? { turn: 20, eyes: t > 3400 && t < 3600 ? 'shut' : 'open' } : {}) });
}
function tapWheatV28C(c) {
  if (!playV17(c, WHEATMS_V28C, 5600, t => wheatFrameV28C(c.svg, t)) || reduceMotion.matches) return;
  const say = (x, y, w, size, at) => c.later(() => c.pop(x, y, w, size), at);
  say(650, 130, 'It’s thirsty!', 52, 500);
  say(1040, 560, 'gurgle, gurgle…', 42, 1500);
  c.later(() => c.sparks(1090, 370, 16, ['#fff4c0', '#eed27e', '#ffffff'], 140, 3), 4900);
}

/* ---------- the wheel: a spoke, and a hoop put on hot ---------- */

const WHEELMS_V28C = 8000;
// A pair of long tongs, held at (0,0), reaching to the hoop, L long.
const tongsV28C = (L, a) => g(`rotate(${a})`, tpLimb(`M-8 -2 L${L} -5 M-8 3 L${L} 6`, 3.4, 'slate'));
const jugV28C = tilt => g(`translate(2,6) rotate(${tilt})`, tpShape('M-11 -20 C-24 -12 -22 14 -10 18 L10 18 C22 14 24 -12 11 -20 L13 -29 L-13 -29Z', 'madder1', 'c', 2.8) + pth('M-17 -9 Q0 -3 17 -9', 'none', 2, TP.ink));
function wheelFrameV28C(svg, t) {
  const $ = q => svg.querySelector(`.${q}V28C`), W = WHEELAT_V28C, wy = GY_V28C - W.r - 2, man = svg.querySelector('.man-friendV28CV42');
  if (fadeV28C(svg, 'wheelV28C', ['wheel', 'king', 'friend'], Math.min(1, (t - 7400) / 550))) return;
  // he walks round behind the well, and stands on the other side of the wheel
  const at = t < 7150 ? 'visitV28C' : 'homeV28C';
  if (man.parentNode !== $(at.replace('V28C', ''))) $(at.replace('V28C', '')).appendChild(man);
  const GO = 1100, IN = 1800, HOT = 2700, ON = 3350, COOL = 4250, ROLL = 4500, BACK = 6050, HOME = 6100;
  const x = keyV17(t, [[100, 806], [GO, 330], [HOME, 330], [7150, 806]]), walking = (t > 100 && t < GO) || (t > HOME && t < 7150), face = t > HOME && t < 7150 ? 1 : -1;
  // the spoke: out of the carter's hand, into his, and home
  const a = -22.5 * Math.PI / 180, out = keyV17(t, [[IN, 1], [IN + 550, 0]]), q = W.r * (1.1 + out * .5), end = [W.x + Math.cos(a) * q, wy + Math.sin(a) * q], carr = t >= GO + 120 && t < IN;
  const giving = keyV17(t, [[GO - 350, 0], [GO + 120, 1]]), give = [212 + 62 * giving, 266 + 22 * giving];
  // the iron hoop: red hot, and so a little too big; it goes on, and as it
  // cools it shrinks and pulls everything tight
  const hot = keyV17(t, [[HOT - 300, 0], [HOT, 1], [ON + 200, 1], [COOL, 0]]), big = 1 + .09 * hot, over = keyV17(t, [[HOT, 0], [HOT + 250, .5], [ON, 1]]), onrim = t >= ON;
  const dx = keyV17(t, [[ROLL, 0], [ROLL + 700, -128], [ROLL + 800, -128], [BACK, 0]]), sp = t < IN ? 0 : 1 - out;
  setV17($('wheelAt'), { html: nearV17(wheelV28B(W.r, { spoke: sp > 0 ? Math.max(.02, sp) : 0, gap: keyV17(t, [[ON, 1], [COOL, 0]]) }), .95) + (onrim ? `<g transform="scale(${fineV42(big)})">${hoopV28C(hot)}</g>` : ''), at: `translate(${f(W.x + dx)},${f(wy)}) rotate(${f(dx / W.r * 57.3)})` });
  const hx = W.x + 26 * (1 - over), hy = wy - 4 - 74 * Math.sin(Math.min(1, over) * Math.PI) * 0;
  setV17($('hoop'), { op: onrim ? 0 : 1, html: hoopV28C(hot), at: `translate(${f(hx)},${f(hy)}) scale(${fineV42(big)})` });
  // the carter: he gives him the spoke; then he has the hoop in his tongs
  const tong = t > HOT - 250 && t < ON + 350, glad = t > COOL - 200, joy = t > ROLL && t < BACK + 500 ? Math.abs(Math.sin(t / 140)) : 0;
  const c1 = [hx - 78 - 26, wy - 62], empty = t >= GO + 120;
  moveV42(svg, CARTER_V28B, carter2V28C(Object.assign({ x: 92 - 6 * (glad ? 1 : 0) }, glad ? { up: joy * 8, eyes: 'happy', brow: 'up', mouth: 'grin', near: { at: [184, 204 - joy * 12], hand: 'open', turn: -50 }, far: { at: [166, 172 - joy * 12], hand: 'open', turn: -62 } } :
    tong ? { lean: 8, look: [.8, .7], brow: 'up', eyes: 'wide', near: { at: c1, hand: 'fist', turn: 16, item: tongsV28C(34, 4) }, far: { at: [c1[0] + 30, c1[1] - 34], hand: 'fist', turn: 30, item: tongsV28C(34, 24) } } :
      { look: [.9, t > GO ? .6 : .1], mouth: t > GO ? 'smile' : 'line', brow: 'up', far: empty ? { at: keyV17(t, [[GO + 120, [274, 288]], [GO + 500, [196, 300]]]), hand: 'open', turn: 0 } : { at: give, hand: 'fist', item: g('rotate(-62)', spokeV28B(46)) } })));
  // the visitor
  const pour = t > COOL - 1000 && t < COOL - 50, jug = t > HOT + 150 && t < COOL + 150, spokeAt = keyV17(t, [[GO + 120, [274, 288]], [GO + 480, [330, 322]], [IN, end]]), follow = t >= IN && t < IN + 700;
  const P = { x, face, walk: walking ? (t < GO ? (t - 100) / 1000 * 2 : (t - HOME) / 1050 * 2) : undefined, lean: walking ? 4 : 6, head: 5, look: [.8, .8], eyes: glad ? 'happy' : 'open', mouth: glad ? 'grin' : 'smile' };
  if (glad && t < HOME) P.far = { at: [x - 66, 286], hand: 'flat', item: bookV28C() };
  if (t > GO - 150 && t < HOME) {
    P.near = jug ? { at: keyV17(t, [[HOT + 150, [306, 360]], [COOL - 1100, [318, 262]], [COOL - 50, [318, 262]], [COOL + 150, [312, 350]]]), hand: 'fist', turn: 180, item: '' } : { at: t < GO + 120 ? [280, 290] : carr ? spokeAt : follow ? end : [300, 300], hand: carr || follow ? 'fist' : 'open', turn: undefined, item: carr ? g('rotate(154)', spokeV28B(44)) : '' };
    if (jug) { P.near.turn = 20; P.near.item = jugV28C(pour ? 62 : 0); }
  }
  moveV42(svg, FRIEND_V28C, friendV28C(x, P));
  // water, and steam
  let s = '';
  if (pour) s += pth(`M276 262 C262 276 256 292 254 ${f(wy - 62)}`, 'none', 13, TP.ink) + pth(`M276 262 C262 276 256 292 254 ${f(wy - 62)}`, 'none', 8, TP.woad[1]);
  if (t > COOL - 850 && t < ROLL + 250) for (let i = 0; i < 6; i++) { const u = ((t - COOL + 850) / 900 + i * .38) % 1, o = Math.min(1, (ROLL + 250 - t) / 400); s += g(`translate(${f(168 + i * 24 + Math.sin(u * 6 + i) * 8)},${f(330 - u * 120)})`, circ(0, 0, 11 + u * 19, TP.snow[0], 2.6, TP.ink, { opacity: fineV42((1 - u) * o) })); }
  setV17($('clods'), { html: s });
  // the king: he turns round to see how it is done
  moveV42(svg, KING3_V28C, king3V28C(Object.assign({}, KING_LOOKS_V28C, { x: 402 + 16 * keyV17(t, [[500, 0], [900, 1], [HOME, 1], [HOME + 500, 0]]), lean: 4, turn: t > 750 && t < HOME + 500 ? -1 : 1, look: [.9, .6], eyes: glad ? 'happy' : 'wide', mouth: glad ? 'grin' : t > ON - 100 ? 'o' : 'smile' })));
  setV17($('owl'), { html: owl2V28C(t < 7200 ? { turn: -50 } : {}) });
}
function tapWheelV28C(c) {
  if (!playV17(c, WHEELMS_V28C, 5000, t => wheelFrameV28C(c.svg, t)) || reduceMotion.matches) return;
  const say = (x, y, w, size, at) => c.later(() => c.pop(x, y, w, size), at);
  say(330, 545, 'click!', 50, 2320);
  say(170, 590, 'clang!', 56, 3350);
  say(340, 635, 'psssss!', 50, 3750);
  say(226, 540, 'rumble, rumble…', 42, 4750);
}

/* ---------- how he knows ---------- */

const KNOWMS_V28C = 5200, PICS_V28C = [[240, 172, 0], [548, 158, 1], [1128, 128, 2]];
// Three pictures out of his book: a wheel, a well and wheat.
const knowV28C = i => circ(0, 0, 62, TP.snow[0], 5, TP.ink) + circ(0, 0, 54, 'none', 3, TP.weld[0]) + nearV17(i === 0 ? g('scale(1)', wheelV28B(36, { spoke: 1, gap: 0, tyre: TP.slate[0] })) : i === 1 ? g('translate(0,42) scale(.62)', littleWellV28B()) : [[-18, -1, 70], [0, 1, 80], [18, 1, 68]].map(([x, m, h]) => g(`translate(${x},42)`, stalkV28B(h, 0, m, 2))).join(''), .95);
function friendFrameV28C(svg, t) {
  const el = svg.querySelector('.bookpicsV28C'), end = t >= KNOWMS_V28C;
  let s = '';
  if (!end) PICS_V28C.forEach(([x, y, i]) => {
    const t0 = 700 + i * 480, p = throwV17(t, t0, t0 + 700, [724, 214], [x, y], 46), k = keyV17(t, [[t0, .1], [t0 + 700, 1.06], [t0 + 820, 1], [4300, 1], [4700, .05]]), b = keyV17(t, [[4250, 0], [4700, 1]]);
    if (t > t0 && t < 4700) s += g(`translate(${f(p[0] + (724 - x) * b)},${f(p[1] + (214 - y) * b + Math.sin(t / 260 + i * 2) * 4)}) scale(${fineV42(k)})`, knowV28C(i));
  });
  setV17(el, { html: s });
  moveV42(svg, FRIEND_V28C, friendV28C(806, end ? {} : { lean: 4, head: t < 700 ? 9 : -3, look: t < 700 ? [.9, .7] : [.8, -.5], eyes: t > 2300 ? 'happy' : 'open', mouth: t > 800 ? 'grin' : 'smile', near: { at: keyV17(t, [[0, [760, 322]], [400, [748, 252]], [800, [748, 252]], [1200, [764, 306]]]), hand: 'open', turn: keyV17(t, [[0, 40], [400, 0]]) } }));
  moveV42(svg, KING3_V28C, king3V28C(end ? {} : Object.assign({}, KING_LOOKS_V28C, { lean: 7, head: -7, look: [.9, -.6], mouth: t > 900 ? 'grin' : 'o', eyes: 'wide' })));
}
function tapFriendV28C(c) {
  if (!playV17(c, KNOWMS_V28C, 3200, t => friendFrameV28C(c.svg, t)) || reduceMotion.matches) return;
  c.later(() => c.pop(950, 560, 'It’s all in the books!', 56), 1900);
}

/* ---------- beside it: why a well runs dry ---------- */

// The ground cut through, three times. Water lies in the soil, up to some
// level, and stands in a well at the same level. HIGH after rain, LOW after a
// long dry time; SHORT is the old bottom of the well, DEEP the new one.
const SOIL_V28C = { x: [118, 300, 482], w: 156, top: 196, end: 412, HIGH: 274, LOW: 360, SHORT: 328, DEEP: 398 };
// One of them. o: level (of the water), floor (of the well), pail (where the
// bucket hangs), wet (raining), glow (how big the sun is), marks (the arrow).
function soilV28C(i, o) {
  const S = SOIL_V28C, x = S.x[i], a = x - S.w / 2, b = x + S.w / 2, hw = 27, inside = o.level < o.floor - 2;
  let s = '';
  // the weather
  if (o.wet !== undefined) {
    for (let k = 0; k < 7; k++) { const q = ((k * .37 + o.wet) % 1); s += ln(x - 60 + k * 19, 130 + q * 50, x - 64 + k * 19, 142 + q * 50, '#4b87ab', 3.4); }
    s += pth(`M${x - 62} 134 C${x - 76} 112 ${x - 44} 98 ${x - 32} 108 C${x - 22} 84 ${x + 20} 86 ${x + 24} 106 C${x + 46} 96 ${x + 72} 112 ${x + 58} 134Z`, '#b9c3cc', 2.4, SEPIA);
  } else {
    const r = 15 * o.glow, sx = x + 48;
    for (let k = 0; k < 10; k++) { const q = k * Math.PI / 5; s += ln(sx + Math.cos(q) * (r + 5), 118 + Math.sin(q) * (r + 5), sx + Math.cos(q) * (r + 12), 118 + Math.sin(q) * (r + 12), '#d9961f', 3.4); }
    s += circ(sx, 118, r, '#f0bd3f', 2.4, SEPIA);
  }
  // the earth, and the water in it
  s += rct(a, S.top, S.w, S.end - S.top, '#d6b582', 0, 'none') + rct(a, o.level, S.w, S.end - o.level, '#8fbfdc', 0, 'none');
  const r = rng(61);
  for (let k = 0; k < 34; k++) { const px = a + 9 + r() * (S.w - 18), py = S.top + 18 + r() * (S.end - S.top - 28), q = 2.6 + r() * 2.8; if (Math.abs(px - x) < hw + 12 || Math.abs(py - o.level) < 6) continue; s += ell(px, py, q * 1.3, q, py > o.level ? '#c9e2ef' : '#eedcb6', 1.3, SEPIA); }
  s += pth(`M${a} ${f(o.level)} H${b}`, 'none', 3.4, '#2d6a94');
  s += rct(a, S.top, S.w, S.end - S.top, 'none', 2.4, SEPIA) + pth(`M${a} ${S.top} H${b}`, 'none', 8, SEPIA) + pth(`M${a + 2} ${S.top} H${b - 2}`, 'none', 4.4, '#8fb565');
  // the well
  s += pth(`M${x - hw} ${S.top - 20} V${f(o.floor)} H${x + hw} V${S.top - 20}Z`, '#fbf3dc', 0, 'none');
  if (inside) s += rct(x - hw, o.level, hw * 2, o.floor - o.level, '#6fb0d6', 0, 'none') + pth(`M${x - hw} ${f(o.level)} q6.750 -4 13.500 0 t13.500 0 t13.500 0 t13.500 0`, 'none', 3.4, '#2d6a94');
  // the posts, the roller, the rope and the bucket
  s += ln(x - hw - 3, S.top - 20, x - hw - 3, 142, SEPIA, 5) + ln(x + hw + 3, S.top - 20, x + hw + 3, 142, SEPIA, 5) + ln(x - hw - 8, 148, x + hw + 8, 148, SEPIA, 8) + ln(x, 148, x, o.pail - 15, SEPIA, 2.4);
  s += pth(`M${x - 11} ${f(o.pail - 4)} C${x - 11} ${f(o.pail - 20)} ${x + 11} ${f(o.pail - 20)} ${x + 11} ${f(o.pail - 4)}`, 'none', 2.4, SEPIA) + pth(`M${x - 12} ${f(o.pail - 4)} L${x + 12} ${f(o.pail - 4)} L${x + 9} ${f(o.pail + 18)} L${x - 9} ${f(o.pail + 18)}Z`, '#b0844f', 2.4, SEPIA) + (o.full ? ell(x, o.pail - 4, 11, 3.4, '#6fb0d6', 2, SEPIA) : '');
  if (inside) s += rct(x - hw, o.level + 2, hw * 2, Math.max(0, o.floor - o.level - 2), '#6fb0d6', 0, 'none', { opacity: .55 });
  for (const m of [-1, 1]) s += pth(`M${x + m * hw} ${S.top - 20} V${S.SHORT}`, 'none', 8, SEPIA) + pth(`M${x + m * hw} ${S.top - 18} V${S.SHORT - 2}`, 'none', 4.4, '#b8bec4', { 'stroke-dasharray': '13 3' });
  s += pth(`M${x - hw} ${S.SHORT} V${f(o.floor)} H${x + hw} V${S.SHORT}`, 'none', 3.4, SEPIA);
  // what has changed: the water has gone down; the well has gone down to it
  if (i === 1) s += pth(`M${a + 6} ${S.HIGH} H${x - hw - 8}`, 'none', 2.6, '#2d6a94', { 'stroke-dasharray': '6 5' }) + arrow(x - 54, S.HIGH + 8, x - 54, Math.max(S.HIGH + 14, o.level - 10), 3.4).replaceAll(SEPIA, '#2d6a94');
  return s;
}
const SOILS_V28C = [
  { level: SOIL_V28C.HIGH, floor: SOIL_V28C.SHORT, pail: SOIL_V28C.HIGH + 2, wet: 0, full: true },
  { level: SOIL_V28C.LOW, floor: SOIL_V28C.SHORT, pail: SOIL_V28C.SHORT - 20, glow: 1 },
  { level: SOIL_V28C.LOW, floor: SOIL_V28C.DEEP, pail: SOIL_V28C.LOW + 2, glow: 1, full: true }
];
function vV28C() {
  let s = vigSheet('Why a Well Runs Dry', 323, 34) + rct(30, 84, 540, 384, 'transparent', 0, 'none');
  SOILS_V28C.forEach((o, i) => { s += `<g class="soil${i}V28C">${soilV28C(i, o)}</g>` + note(SOIL_V28C.x[i], 448, ['after rain', 'a long dry time', 'dig deeper'][i], 25, 'middle'); });
  return `<g data-tap="soilV28C" data-px="300" data-py="270">${s}</g>`;
}
// It rains, and the bucket comes up full; the sun shines and shines, and the
// water sinks away from the well; the well is dug down after it.
function soilFrameV28C(svg, t) {
  const S = SOIL_V28C, set = (i, o) => setV17(svg.querySelector(`.soil${i}V28C`), { html: soilV28C(i, Object.assign({}, SOILS_V28C[i], o)) });
  if (t >= 6200) { [0, 1, 2].forEach(i => set(i, {})); return; }
  set(0, { wet: t < 2000 ? t / 420 : 0, pail: keyV17(t, [[300, S.HIGH + 2], [1100, 178], [1500, 178], [2200, S.HIGH + 2]]) });
  const low = keyV17(t, [[0, S.LOW], [700, S.HIGH], [1900, S.HIGH], [3600, S.LOW]]), sun = t > 1900 && t < 3800;
  set(1, { level: low, glow: sun ? 1.3 + .1 * Math.sin(t / 90) : 1, pail: Math.min(low + 2, S.SHORT - 20), full: low < S.SHORT - 20 });
  const floor = keyV17(t, [[0, S.DEEP], [500, S.SHORT], [3700, S.SHORT], [4100, S.SHORT + 23], [4250, S.SHORT + 23], [4600, S.SHORT + 46], [4750, S.SHORT + 46], [5100, S.DEEP]]);
  set(2, { floor, pail: Math.min(floor - 20, S.LOW + 2), full: floor > S.LOW + 22 });
}
const tapSoilV28C = c => playV17(c, 6200, 2600, t => soilFrameV28C(c.svg, t));

const TAPS_V28C = { wellV28C: tapWellV28C, wheatV28C: tapWheatV28C, wheelV28C: tapWheelV28C, friendV28C: tapFriendV28C, soilV28C: tapSoilV28C };
const NOTE_V28C = 'Tapestry: the ground is cut through, so that we see down a well to its dry floor, and the water lying deeper in the sand, all the way along. In the well stands the farmer with his spade beside the empty bucket. A visitor king looks in from the right: he wears a white turban with a gold band and a blue stone, a great black beard and a long green robe, and he holds an open book, with a bag full of books at his feet. Opposite him the young third king leans on the edge, watching with delight. On the left the red-bearded carter has his broken wheel, with a new iron hoop behind it; on the right the woman stands over her drooping wheat, beside a ditch with a little gate. The third king’s owl watches from the hill, and people go home over it, smiling and waving. The crowned robin sits on the gate. Tap the well: “Dig deeper!” The farmer digs three spadefuls, the earth flies up on to a heap, and water springs in round his boots, “Water!” The third king turns the handle, “creak… creak…”, and the bucket comes up brimming. Tap the wheat: “It’s thirsty!” The visitor pulls up the gate, the water runs along the furrows, “gurgle, gurgle…”, and the wheat lifts its head, turns green, and then gold. Tap the wheel: he walks round and pushes in the missing spoke, “click!” The carter puts on the iron hoop, red hot, with tongs, “clang!”, the visitor pours water on it, “psssss!”, it shrinks tight, and the wheel rolls. Tap the visitor or his bag: a wheel, a well and wheat float up out of his book, “It’s all in the books!” Each time everything goes back to how it was. Beside it, why a well runs dry: after rain the water in the ground is high and the bucket reaches it; after a long dry time it has sunk below the bottom of the well; dig deeper, and the bucket reaches it again. Tap it: it rains, the sun shines, the water sinks, and the well is dug down after it.';

/* ---------- the corner ---------- */

// page 32: somebody comes to visit who knows what to do. The robin has the
// dishcloth, and there is the mop for a mast. Tap: up it goes, and it fills
Object.assign(CORNER_LIFE, {
  tin28c: { h: 126, says: ['Oh! A sail!', 'So that’s how!', 'Cheep! Like this!'], draw: () => {
    const face = o => tnAHead(-16, -66, 21, o), cloth = (x, y) => g(`translate(${x},${y})`, pth('M-15 0 C-9 5 9 5 15 0 C16 12 12 22 15 30 C6 34 -5 29 -13 32 C-16 22 -12 10 -15 0Z', '#fffdf4', 2.4) + pth('M-14 11 C-6 16 6 16 14 11 M-13 23 C-5 27 6 26 14 22', 'none', 3, '#cf5a4a'));
    const bird = (x, y) => tnAFlying(x, y, .62, true);
    return tnBSea(-9, -61, 54, 8) + tnASway(60, 1780, 2, { r: -5, y: -3, p: [0, 0] }, tnABigTin(-4, 4, 102, 30,
        limb('M25 -20 L25 -104', 4.4, '#c08a4c') + tnBWool(25, -106, 180, .9) + limb('M4 -92 L46 -92', 2.6, '#c08a4c') +
        rdTail('M-32 -32 C-48 -32 -54 -48 -48 -58') + catTorso([-16, -32], [-16, -50], 16, 13, 0) + rdArm([-27, -48], [-42, -42], [-36, -31])) +
        tnAWhen(620, 1080, tnABeat(620, 1080, 3, { kx: 1.07, p: [25, -70] }, g('translate(0,1) scale(.92)', tnBCloth(27, -101, true)))) +
        tnATurns(face({ look: [1, -.7], eyes: 'huge', tilt: -6 }), [620, face({ look: [1, -.2], eyes: 'bright', tilt: 4, talk: .5 })], [1700]) +
        tnATurns(rdArm([-5, -48], [10, -42], [13, -58]), [620, rdArm([-5, -48], [14, -52], [22, -60])], [1700])) +
      tnAGone(600, 1100, tnAGo(0, 1100, { x: -8, y: 8 }, cloth(38, -78) + bird(40, -82))) +
      tnAWhen(620, 1080, tnABeat(620, 1080, 3, { y: -4 }, bird(50, -112))) +
      tnABeat(0, 1900, 4, { x: 6, y: -2 }, tnBSea(-1)); } } });
