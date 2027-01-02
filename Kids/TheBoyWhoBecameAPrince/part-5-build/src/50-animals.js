/* =====================================================================
   PART FIVE, new pages (30 December 2026)
   The first king's squirrel (page 4), the farmers' winter (page 7), and
   the second king with his lion (pages 8 and 11). The animals themselves
   are in 23-animals.js.
   ===================================================================== */

/* ---------- page 4: Squirrel5 ---------- */
// “But the first king had a squirrel. All autumn long he buried nuts, and all winter long he ate them.”

// A great autumn oak: a stout trunk with a fork in it, a lumpy crown, and
// acorns among the leaves. Foot at (x, gy), h tall.
function oakSquirrel5(x, gy, h, dye, seed) {
  const k = h / 300, r = rng(seed);
  let s = tpShape('M-30 0 C-16 -40 -18 -90 -22 -140 L-60 -190 L-44 -200 L-8 -160 L6 -210 L22 -208 L18 -150 L54 -186 L66 -172 L26 -120 C20 -80 20 -36 36 0Z', 'walnut', 'c', 3.4);
  s += tpShape('M-120 -150 C-160 -170 -150 -224 -108 -226 C-110 -276 -48 -298 -22 -268 C0 -304 66 -298 72 -260 C116 -268 146 -220 118 -190 C138 -156 100 -122 70 -142 C50 -112 0 -116 -14 -138 C-40 -108 -104 -112 -120 -150Z', dye, 'a', 3.6);
  // curling stitches for the leaves
  for (const [a, b] of [[-96, -190], [-60, -232], [-54, -164], [-6, -206], [8, -250], [44, -168], [54, -226], [94, -194]]) s += pth(`M${a - 13} ${b} C${a - 13} ${b - 17} ${a + 13} ${b - 17} ${a + 13} ${b}`, 'none', 2.6, tpDarker(TP[dye.replace(/\d$/, '')][+(dye.slice(-1) === '1')], .3));
  for (let i = 0; i < 9; i++) s += tpAt(-100 + r() * 200, -245 + r() * 90, tpNut(), 1, .5);
  return tpAt(x, gy, s, 1, k);
}
// A hazel bush: a clump of thin stems and a round head, hung with nuts.
function hazelSquirrel5(x, gy, k) {
  let s = '';
  for (const d of [-34, -14, 10, 30]) s += tpLimb(`M${d * .3} 0 Q${d * .7} -40 ${d} -80`, 6, 'walnut1');
  s += tpShape('M-84 -84 C-104 -130 -60 -168 -28 -152 C-4 -186 58 -178 62 -142 C104 -136 100 -78 60 -72 C36 -54 -10 -58 -24 -66 C-48 -52 -80 -62 -84 -84Z', 'weld', 'b', 3.4);
  for (const [a, b] of [[-56, -110], [-14, -126], [32, -132], [60, -104], [6, -90]]) s += tpAt(a, b, tpNut(), 1, .55);
  return tpAt(x, gy, s, 1, k);
}
// A leaf coming down.
function leafSquirrel5(x, y, a, dye) {
  return g(`translate(${x},${y}) rotate(${a})`, tpShape('M0 -13 C10 -7 9 6 0 12 C-9 6 -10 -7 0 -13Z', dye, 'c', 2.2) + ln(0, -8, 0, 17, TP.ink, 1.6));
}
// A little heap of fresh earth, where a nut is buried. Foot at (0,0).
function moundSquirrel5() {
  return tpShape('M-52 2 C-44 -18 -22 -32 0 -32 C24 -32 44 -18 52 2 C20 8 -20 8 -52 2Z', 'walnut1', 'b', 3.2) + pth('M-22 -12 l6 -3 M-2 -20 l6 -1 M16 -10 l7 3 M-6 -4 l6 1', 'none', 2.6, TP.walnut[0]);
}
// What is under each heap. None of them is the nut. Feet at (0,0).
function wrongSquirrel5(kind) {
  if (kind === 'mole') {
    // very cross to be woken: pink hands on his hips
    return tpShape('M-28 0 C-36 -44 -22 -72 0 -72 C22 -72 36 -44 28 0Z', 'slate', 'a', 3) + pth('M-15 -53 l9 4 M15 -53 l-9 4', 'none', 3, TP.ink) + circ(-9, -46, 2.6, TP.ink, 0, 'none') + circ(9, -46, 2.6, TP.ink, 0, 'none') +
      ell(0, -37, 7, 5, TP.madder[1], 2.2, TP.ink) + pth('M-7 -25 q7 -6 14 0', 'none', 2.6, TP.ink) + pth('M9 -38 l16 -4 M9 -34 l16 3 M-9 -38 l-16 -4 M-9 -34 l-16 3', 'none', 1.5, TP.ink) +
      ell(-27, -20, 10, 7, TP.madder[1], 2.4, TP.ink) + ell(27, -20, 10, 7, TP.madder[1], 2.4, TP.ink);
  }
  if (kind === 'turnip') {
    return tpLimb('M-3 -46 Q-16 -64 -20 -78', 5, 'sage') + tpLimb('M0 -46 L2 -84', 5, 'sage') + tpLimb('M3 -46 Q18 -62 22 -74', 5, 'sage') +
      tpShape('M-28 -28 C-28 -54 28 -54 28 -28 C28 -10 8 -6 0 6 C-8 -6 -28 -10 -28 -28Z', 'lime', 'a', 3) + tpShape('M-28 -30 C-26 -54 26 -54 28 -30 Q0 -20 -28 -30Z', 'madder1', 'c', 2.2);
  }
  if (kind === 'worm') {
    return tpLimb('M0 6 C-14 -14 16 -26 2 -46 C-8 -62 8 -74 16 -70', 13, 'madder1') + pth('M-6 -12 l12 -4 M4 -28 l10 4 M-4 -48 l11 -3', 'none', 2, TP.madder[0]) + circ(17, -73, 2.4, TP.ink, 0, 'none') + pth('M13 -64 q5 3 8 -1', 'none', 2, TP.ink);
  }
  if (kind === 'spoon') {
    return g('rotate(12)', tpLimb('M0 6 L0 -44', 6, 'walnut') + ell(0, -60, 14, 19, TP.walnut[1], 3.2, TP.ink) + ell(0, -60, 8, 12, TP.walnut[0], 0, 'none'));
  }
  // a snail, shut up indoors
  return tpShape('M-34 0 C-30 -14 20 -18 30 -30 C36 -44 46 -40 44 -28 C42 -8 30 0 20 0Z', 'oat', 'c', 2.8) + pth('M38 -38 l4 -14 M44 -34 l9 -10', 'none', 2.6, TP.ink) + circ(42, -53, 3, TP.ink, 0, 'none') + circ(54, -45, 3, TP.ink, 0, 'none') +
    circ(-4, -30, 25, tpFill('tawny1', 'a'), 3.2, TP.ink) + pth('M-4 -30 c6 -6 12 2 6 8 c-10 8 -22 -4 -16 -16 c8 -14 30 -8 30 8', 'none', 2.6, TP.walnut[0]);
}
// The six heaps: x, foot, what is really there, and which way he faces to
// dig (1: he digs from the left of it).
const HEAPS_Squirrel5 = [[92, 696, 'turnip', -1], [232, 726, 'mole', 1], [528, 722, 'worm', -1], [896, 726, 'spoon', 1], [1010, 690, 'snail', 1], [1128, 724, 'mole', 1]];

function pSquirrel5() {
  let s = tpGround();
  s += tpCloud(330, 116, 150, 'snow') + tpCloud(860, 104, 120, 'snow');
  // the hills in their autumn colours, and the wood along them
  s += tpHills([[-20, 330], [180, 280], [420, 312], [640, 276], [880, 306], [1080, 268], [1220, 290]], 'sage1', 'a', 10, 401);
  for (const [x, gy, h, dye, k] of [[330, 312, 96, 'tawny', 'a'], [400, 322, 78, 'weld', 'b'], [560, 300, 88, 'madder1', 'a'], [640, 292, 104, 'tawny1', 'b'], [716, 300, 80, 'madder', 'a'], [820, 312, 92, 'weld', 'a']]) s += tpTree(x, gy, h, dye, k);
  s += tpHills([[-20, 452], [220, 420], [480, 444], [760, 418], [1000, 440], [1220, 424]], 'weld1', 'b', 16, 402);
  s += oakSquirrel5(128, 520, 400, 'tawny', 403) + hazelSquirrel5(1100, 520, 1.45) + hazelSquirrel5(948, 470, .9);
  // the clearing, scattered with leaves
  s += tpHills([[-20, 520], [240, 500], [560, 516], [860, 498], [1220, 520]], 'sage', 'a', 22, 404);
  [[190, 566, 40, 'tawny'], [60, 590, -60, 'weld'], [448, 600, 110, 'madder1'], [840, 590, 20, 'weld'], [1160, 590, 75, 'tawny'], [1040, 572, -40, 'madder1'], [380, 730, 80, 'weld'], [800, 730, -70, 'tawny1']].forEach(v => { s += leafSquirrel5(...v); });
  // leaves in the air
  s += '<g class="Squirrel5-leaves">' + [[300, 220, 30, 'tawny'], [470, 180, -50, 'weld'], [980, 210, 70, 'madder1'], [760, 160, 15, 'tawny1'], [236, 440, 60, 'weld']].map(v => leafSquirrel5(...v)).join('') + '</g>';
  // the same squirrel, digging: he is moved to the heap that is tapped
  // (behind the heaps, so that what comes up is in front of his nose)
  s += `<g class="Squirrel5-digger"><g class="Squirrel5-bob">${tpAt(0, 0, tpSquirrel({ pose: 'bury', cheeks: .7, eyes: 'big' }), 1, 1.3)}</g></g>`;
  // the things under the heaps come up behind the earth, out of a box that
  // ends half way down each heap; then the heaps themselves
  for (const [i, [x, y, kind, way]] of HEAPS_Squirrel5.entries()) {
    s += `<g data-tap="heapSquirrel5" data-i="${i}" data-px="${x}" data-py="${y - 110}" class="Squirrel5-heap">` + rct(x - 70, y - 84, 140, 104, 'transparent', 0, 'none') +
      `<clipPath id="Squirrel5c${i}"><rect x="${x - 70}" y="${y - 140}" width="140" height="${140 - 16}"/></clipPath><g clip-path="url(#Squirrel5c${i})"><g class="Squirrel5-thing">${tpAt(x, y - 18, wrongSquirrel5(kind), way, 1)}</g></g>` +
      `<g class="Squirrel5-earth">${tpAt(x, y, moundSquirrel5())}</g></g>`;
  }
  // the first king, holding his sides, laughing with his mouth wide open
  const K = TP_KING1, r = K.H * .11, mx = r * .12 + r * .7, my = -K.H + r * 1.54;
  const king = tpPerson(K, { arms: 'clutch', eyes: 'shut', mouth: 'smile', stride: .5 }) + pth(`M${f(mx - r * .3)} ${f(my - 3)} Q${f(mx)} ${f(my - 1)} ${f(mx + r * .3)} ${f(my - 5)} Q${f(mx + r * .2)} ${f(my + r * .42)} ${f(mx - r * .06)} ${f(my + r * .36)} Q${f(mx - r * .28)} ${f(my + r * .2)} ${f(mx - r * .3)} ${f(my - 3)}Z`, TP.madder[0], 2.4, TP.ink);
  s += `<g data-tap="kingSquirrel5" data-px="372" data-py="330"><g class="Squirrel5-king">${tpAt(352, 694, g('rotate(-7)', king), 1, 1.5)}</g></g>`;
  // his squirrel, as tall as he is, too full to say a word; and the nuts
  // that pop out when he tries
  const sq = [706, 692], mouth = [sq[0] - 66 * 1.5, sq[1] - 146 * 1.5];
  s += `<g data-tap="squirrelSquirrel5" data-px="640" data-py="350"><g class="Squirrel5-home">${tpAt(sq[0], sq[1], tpSquirrel({ cheeks: 1, eyes: 'big', hold: tpNut() }), -1, 1.5)}</g>` +
    [[-150, -70], [-90, -130], [-190, 10], [-40, -90], [-120, 60]].map(([dx, dy], i) => `<g class="Squirrel5-nut" style="--dx:${dx}px;--dy:${dy}px;animation-delay:${i * 160 + 500}ms">${tpAt(mouth[0], mouth[1], tpNut(), 1, 1.1)}</g>`).join('') + '</g>';
  // the robin, on the hazel bush
  s += tpRobin(1112, 250, .9, true);
  return s + tpBorder('sheaf', tpSunAt(3.5));
}

// An ink squirrel for the second picture, sitting up, facing right. Foot at
// (0,0), about 90 tall.
function inkSquirrel5() {
  return pth('M-10 -4 C-40 4 -56 -20 -54 -52 C-52 -84 -28 -98 -14 -84 C-4 -72 -14 -60 -24 -64 C-28 -44 -24 -28 -8 -24Z', '#c4713a', 2, SEPIA) + pth('M-22 -12 C-40 -20 -44 -52 -30 -76', 'none', 1.6, SEPIA, { opacity: .6 }) +
    pth('M-14 0 C-18 -26 -10 -48 6 -52 C20 -44 20 -14 14 0Z', '#c4713a', 2, SEPIA) + pth('M8 -46 C16 -36 16 -14 10 -3 C4 -14 4 -34 8 -46Z', '#f2e2c0', 0, 'none') +
    pth('M-4 -62 L-2 -84 L8 -72Z', '#c4713a', 1.8, SEPIA) + ell(9, -61, 15, 12, '#c4713a', 2, SEPIA) + circ(14, -64, 2.4, SEPIA, 0, 'none') + circ(24, -60, 2, SEPIA, 0, 'none') +
    pth('M-12 -1 C-14 -18 8 -20 10 -4 M-10 0 L22 0', 'none', 2, SEPIA) + pth('M6 -36 L22 -30', 'none', 5, SEPIA) + pth('M6 -36 L22 -30', 'none', 2.4, '#c4713a') + g('translate(28,-32) scale(1)', inkAcornSquirrel5());
}
function inkAcornSquirrel5() {
  return pth('M-8 -1 C-8 8 -3 12 0 15 C3 12 8 8 8 -1Z', '#d09a4c', 1.6, SEPIA) + pth('M-10 0 Q-9 -10 0 -10 Q9 -10 10 0Z', '#7a5230', 1.6, SEPIA) + ln(0, -10, 2, -15, SEPIA, 2);
}
// The ground cut away, and one forgotten acorn's story from left to right:
// buried; sprouting, its root first; a seedling; and an oak.
function vSquirrel5() {
  let s = vigSheet('The Nuts He Forgot', 104, 30);
  const gl = 296;
  s += rct(50, gl, 500, 112, '#d9bd8e', 0, 'none') + hatchFill(`M50 ${gl} H550 V${gl + 112} H50Z`, 'hatch', .4);
  s += ln(50, gl, 550, gl, SEPIA, 2.4);
  for (let x = 60; x < 548; x += 17) s += pth(`M${x} ${gl} l-3 -8 M${x + 4} ${gl} l2 -9`, 'none', 1.3, '#6f8a3a');
  for (const [x, y] of [[180, 392], [236, 330], [330, 394], [400, 330], [540, 390], [62, 386]]) s += ell(x, y, 7, 5, '#b99a69', 1.2, SEPIA);
  // the squirrel, with his larder under him
  s += g(`translate(116,${gl}) scale(1.1)`, inkSquirrel5());
  for (const [x, y, a] of [[84, 336, 20], [112, 350, -30], [142, 334, 60]]) s += g(`translate(${x},${y}) rotate(${a})`, inkAcornSquirrel5());
  // the root comes first, and goes down
  s += pth(`M220 354 C214 368 222 380 218 398`, 'none', 3.4, SEPIA) + pth(`M220 354 C214 368 222 380 218 398`, 'none', 1.6, '#f0e2be') + g('translate(220,340)', inkAcornSquirrel5());
  // then the shoot goes up
  const X = 306;
  s += pth(`M${X} 340 C${X - 4} 310 ${X + 4} 280 ${X} 244`, 'none', 5, SEPIA) + pth(`M${X} 340 C${X - 4} 310 ${X + 4} 280 ${X} 244`, 'none', 2.6, '#7f9a45');
  s += pth(`M${X} 352 C${X - 6} 370 ${X + 4} 380 ${X} 402 M${X} 366 l-18 16 M${X} 372 l18 14`, 'none', 2, SEPIA) + g(`translate(${X},342)`, inkAcornSquirrel5());
  const leaf = 'M0 0 C-10 -6 -4 -12 -11 -17 C-6 -22 -11 -28 -6 -33 C-6 -40 6 -40 6 -33 C11 -28 6 -22 11 -17 C4 -12 10 -6 0 0Z';
  for (const [y, a] of [[266, -66], [260, 62], [246, -24], [246, 26]]) s += g(`translate(${X},${y}) rotate(${a})`, pth(leaf, '#8fab4e', 1.6, SEPIA) + ln(0, 0, 0, -30, SEPIA, 1));
  // and then, the oak
  const T = 462;
  for (const [dx, dy] of [[-62, 60], [-30, 92], [4, 100], [36, 88], [66, 54]]) s += pth(`M${T + dx * .16} ${gl} Q${f(T + dx * .4)} ${f(gl + dy * .7)} ${T + dx} ${gl + dy}`, 'none', 7, SEPIA) + pth(`M${T + dx * .16} ${gl} Q${f(T + dx * .4)} ${f(gl + dy * .7)} ${T + dx} ${gl + dy}`, 'none', 4, '#a27a4c');
  s += pth(`M${T - 19} ${gl + 2} C${T - 10} 268 ${T - 12} 240 ${T - 14} 212 L${T + 14} 212 C${T + 12} 240 ${T + 10} 268 ${T + 19} ${gl + 2}Z`, '#a27a4c', 2.2, SEPIA) + hatchFill(`M${T + 2} 212 L${T + 14} 212 C${T + 12} 240 ${T + 10} 268 ${T + 19} ${gl + 2} L${T + 4} ${gl}Z`, 'hatch', .5);
  s += pth(`M${T - 66} 214 C${T - 92} 196 ${T - 84} 160 ${T - 58} 158 C${T - 60} 122 ${T - 20} 104 ${T} 120 C${T + 20} 102 ${T + 60} 120 ${T + 58} 154 C${T + 86} 158 ${T + 90} 198 ${T + 64} 212 C${T + 44} 232 ${T + 14} 228 ${T} 218 C${T - 16} 230 ${T - 46} 232 ${T - 66} 214Z`, '#8fab4e', 2.2, SEPIA);
  for (const [dx, y] of [[-48, 186], [-24, 150], [-6, 190], [20, 146], [40, 186], [12, 170]]) s += pth(`M${T + dx - 9} ${y} q9 -14 18 0`, 'none', 1.6, SEPIA, { opacity: .7 });
  // labels, along the bottom
  s += note(112, 440, 'buried', 24, 'middle') + note(222, 440, 'root', 24, 'middle') + note(306, 440, 'shoot', 24, 'middle') + note(462, 440, 'an oak!', 24, 'middle');
  s += arrow(156, 432, 186, 432, 1.8) + arrow(252, 432, 270, 432, 1.8) + arrow(344, 432, 410, 432, 1.8);
  s += note(196, 118, 'He buries hundreds,', 24, 'middle') + note(196, 146, 'and misses a few.', 24, 'middle');
  return s;
}
const ROBIN_Squirrel5 = null;
// He does his best to tell you something, and the nuts come out instead.
function tapTalkSquirrel5(c) {
  c.once(c.el, 'Squirrel5-talking', 2700);
  c.pop(560, 380, 'mmf…', 40, 100);
  c.pop(520, 320, 'mmf mmf!', 48, 900);
}
// He digs up the heap that was tapped. It is the wrong one.
function tapHeapSquirrel5(c) {
  const i = +c.el.dataset.i, [x, y, , way] = HEAPS_Squirrel5[i];
  const digger = c.svg.querySelector('.Squirrel5-digger');
  digger.setAttribute('transform', `translate(${x - way * 192},${y - 6}) scale(${way},1)`);
  c.once(c.svg, 'Squirrel5-digging', 3000);
  c.once(c.el, 'Squirrel5-up', 3000);
  c.sparks(x, y - 16, 14, [TP.walnut[0], TP.walnut[1], TP.tawny[0]], 110);
  c.pop(x, y - 150, ['a turnip?', 'do you MIND?', 'not a nut!', 'a spoon?', 'hello…', 'I was ASLEEP!'][i], 34, 1000);
}
function tapKingSquirrel5(c) {
  c.once(c.el, 'Squirrel5-laughing', 1600);
  c.pop(430, 340, 'ho ho ho!', 40);
}
const TAPS_Squirrel5 = { squirrelSquirrel5: tapTalkSquirrel5, heapSquirrel5: tapHeapSquirrel5, kingSquirrel5: tapKingSquirrel5 };
const NOTE_Squirrel5 = 'Tapestry: a clearing in an autumn wood, with a great oak full of acorns on the left, hazel bushes hung with nuts on the right, and red and gold trees along the hills. The first king holds his sides, laughing, beside his squirrel, who is just as tall as he is, with a tail that is even taller and his cheeks so stuffed with nuts he can’t speak. All round them are six little heaps of earth where nuts are buried. The robin is on the hazel bush. Tap the squirrel: he tries to talk, “mmf mmf!”, and nuts pop out. Tap a heap: he runs over and digs, and up comes the wrong thing: a turnip, a spoon, a worm, a snail or a very cross mole. Tap the king: “ho ho ho!”. Beside it, the nuts he forgot: the ground cut away, with the squirrel sitting on top of his buried acorns; then one he missed puts down a root, sends up a shoot with its first leaves, and becomes an oak.';

/* ---------- page 7: Sacks5 ---------- */
// “Every sack they took was a sack some family had worked all summer to grow. And that winter, the farmers’ own children went hungry.”

// The farming family who grew it, described once.
const FAMILY_Sacks5 = {
  father: { H: 196, skin: TP_SKIN[1], hair: 'walnut', beard: 'short', tunic: 'sage1', k: 'a', hose: 'walnut', trim: 'walnut' },
  mother: { H: 184, skin: TP_SKIN[0], hair: 'madder', tunic: 'woad1', k: 'b', hose: 'walnut1', kerchief: 'oat', gown: true },
  sister: { H: 142, skin: TP_SKIN[1], hair: 'madder', tunic: 'weld1', k: 'a', hose: 'walnut1', trim: 'madder', gown: true },
  // (his arms are drawn the same length as a grown-up's, so he is described
  // bigger than he is, and drawn smaller)
  small: { H: 138, skin: TP_SKIN[1], hair: 'walnut', tunic: 'madder1', k: 'b', hose: 'walnut' }
};
// A wooden bowl, and nothing in it. Its rim at (0,0), tipped a little so
// you can see the bottom.
function bowlSacks5() {
  return tpShape('M-22 -2 C-20 20 20 20 22 -2Z', 'walnut1', 'c', 2.8) + ell(0, -2, 22, 7, TP.walnut[0], 2.8, TP.ink);
}
// The lion cub's own bowl, a good big one, full of warm milk. Foot at (0,0).
function cubBowlSacks5() {
  return tpLimb('M-9 -38 C-16 -48 -2 -54 -9 -66 M9 -39 C3 -48 16 -55 9 -65', 1.4, 'snow1') +
    tpShape('M-34 -26 C-32 -8 -20 0 -14 0 L14 0 C20 0 32 -8 34 -26Z', 'woad1', 'b', 3) + tpShape('M-31 -17 Q0 -8 31 -17 L28 -10 Q0 -1 -28 -10Z', 'weld', 'c', 2) + ell(0, -26, 34, 9, TP.woad[0], 3, TP.ink) + ell(0, -25, 28, 6, TP.snow[0], 1.6, TP.ink);
}
// Where the cub sits and where his bowl stands, how he looks; and the smallest
// child, how big he is drawn and how he stands.
const CUB_Sacks5 = { x: 966, y: 720, k: 1.35, rest: { turn: .8, look: [6, 3], eyes: 'open', mouth: 'calm', paw: [46, -26] } }, DISH_Sacks5 = [862, 734];
const SMALL_Sacks5 = { x: 716, y: 728, k: 1.38, rest: { eyes: 'big', look: [.8, .6], mouth: 'sad', n: [44, -72], f: [34, -68], N: [10, 0, 0], F: [-8, 0, 0] } };
function pSacks5() {
  let s = tpGround();
  s += tpCloud(560, 118, 200) + tpCloud(840, 96, 150) + tpCloud(1060, 160, 170) + tpSnowKnots(701, 380, 1200, 64, 330, 34);
  // the snowy hills the raiders came down from, and went back up
  s += tpHills([[-20, 330], [260, 300], [520, 330], [760, 290], [960, 236], [1110, 214], [1220, 232]], 'snow1', 'a', 0, 702);
  s += tpBareBush(720, 306, .7) + tpBareBush(900, 262, .55);
  // one of them, very small already, going over the top with the last sack
  s += tpAt(1096, 222, tpPerson(TP_RAIDERS[0], { arms: 'carry', stride: .9, lean: 12, load: tpSack(60, 84, 'oat', false) }), 1, .34);
  s += tpHills([[-20, 470], [240, 452], [520, 474], [780, 446], [1000, 420], [1220, 440]], 'snow1', 'b', 0, 703);
  s += tpHills([[-20, 566], [320, 552], [700, 570], [1220, 548]], 'snow', 'b', 0, 704);
  // the tracks, up and over, and a dropped trail of grain beside them
  s += tpFootprints(1142, 720, 1084, 596) + tpFootprints(1084, 596, 1020, 470) + tpFootprints(1020, 470, 1062, 352) + tpFootprints(1062, 352, 1088, 238);
  const way = [[1172, 724], [1112, 600], [1044, 474], [1084, 356], [1102, 250]], r = rng(705);
  for (let i = 1; i < way.length; i++) for (let t = 0; t < 1; t += .085) {
    const k = 1 - (i - 1 + t) * .16, x = way[i - 1][0] + (way[i][0] - way[i - 1][0]) * t + (r() - .5) * 12, y = way[i - 1][1] + (way[i][1] - way[i - 1][1]) * t;
    s += ell(x, y, 6.4 * k, 4 * k, TP.weld[0], 1.5 * k, TP.ink, { transform: `rotate(${f(r() * 180)} ${f(x)} ${f(y)})` });
  }
  // their cottage, snowed in, and no smoke
  s += tpCottage(172, 628, { snow: true, k: 1.95 });
  s += tpAt(66, 690, tpPot({ empty: true }), 1, .95) + tpAt(116, 704, tpPot({ empty: true, tipped: true }), 1, .8);
  s += tpSnowKnots(706, 0, 1200, 330, 730, 16);
  // the mother and the father at the door, looking after the tracks
  const F = FAMILY_Sacks5;
  s += tpAt(350, 684, tpPerson(F.mother, { arms: 'clutch', mouth: 'sad', stride: .1 }), 1, 1.75);
  s += tpAt(458, 704, tpPerson(F.father, { arms: 'down', mouth: 'sad', stride: .3 }), 1, 1.8);
  // the big sister, holding out her bowl; sad, and then not
  const sister = mouth => tpAt(566, 718, tpPerson(F.sister, { arms: 'give', mouth, stride: .2 }), 1, 1.78);
  s += `<g data-tap="bowlSacks5" data-px="600" data-py="400"><g class="Sacks5-sad">${sister('sad')}</g><g class="Sacks5-glad" opacity="0">${sister('smile')}</g><g class="Sacks5-bowl">${tpAt(646, 589, bowlSacks5(), 1, 1.48)}</g>` +
    `<g class="Sacks5-grain">${ell(648, 616, 7, 4.6, TP.weld[0], 1.6, TP.ink)}</g></g>`;
  // the smallest, with his own empty bowl
  const C = CUB_Sacks5, B = SMALL_Sacks5, milk = `<g class="Sacks5-milk" opacity="0">${ell(0, -2, 19, 5.4, TP.snow[0], 1.6, TP.ink)}</g>`;
  s += `<g data-tap="milkSacks5" data-px="800" data-py="440">` + rct(690, 470, 400, 260, 'transparent', 0, 'none');
  s += tpAt(B.x, B.y, `<g class="Sacks5-small">${dollV3(F.small, B.rest, { k: B.k, hold: `<g class="Sacks5-sip">${g('translate(6,-4) scale(1.05)', bowlSacks5() + milk)}</g>` })}</g>`, 1, B.k);
  // and the king's lion cub, who has brought his own bowl
  s += tpAt(C.x, C.y, `<g class="Sacks5-cub">${g('scale(-.82,.82)', cubTailV6())}${cubV6(C.rest, C.k)}</g>`, -1, C.k);
  s += `<g class="Sacks5-dish" transform="translate(${DISH_Sacks5})">${g('scale(1.24)', cubBowlSacks5())}</g></g>`;
  // the robin, on the snowy ground by the grain that was dropped
  s += tpRobin(1160, 612, .95, true);
  return s + tpBorder('sheaf', tpSunAt(5.3));
}
// Four sacks from one harvest, three to eat and one to sow; and next year's
// field, with that one sown, and with it stolen.
function vSacks5() {
  let s = vigSheet('Next Year’s Seed', 107, 30);
  // four sacks, the seed in a different cloth
  const sack = (x, col) => pth(`M${x - 27} 176 C${x - 40} 156 ${x - 36} 124 ${x - 13} 112 L${x + 13} 112 C${x + 36} 124 ${x + 40} 156 ${x + 27} 176Z`, col, 2.2, SEPIA) + pth(`M${x - 13} 112 C${x - 22} 104 ${x - 18} 94 ${x - 9} 98 C${x - 3} 90 ${x + 5} 90 ${x + 9} 98 C${x + 18} 94 ${x + 22} 104 ${x + 13} 112Z`, col, 2, SEPIA) + ln(x - 14, 112, x + 14, 112, '#9e2b2f', 4) + hatchFill(`M${x + 6} 176 L${x + 27} 176 C${x + 40} 156 ${x + 36} 124 ${x + 13} 112 C${x + 24} 136 ${x + 20} 160 ${x + 6} 176Z`, 'hatch', .4);
  for (const x of [112, 192, 272]) s += sack(x, '#d9c49a');
  s += sack(440, '#a9bd7a');
  s += pth('M76 188 L76 196 L308 196 L308 188', 'none', 2.2, SEPIA) + note(192, 224, 'three to eat', 26, 'middle') + note(440, 210, 'one to sow', 26, 'middle');
  // arrows from the seed to each of next year's fields
  s += arrow(440, 224, 440, 284, 2.4) + pth('M378 216 C340 262 250 250 176 322', 'none', 2.6, '#9e2b2f', { 'stroke-dasharray': '9 7' }) + pth('M270 246 l24 24 M294 246 l-24 24', 'none', 5, '#9e2b2f');
  // a field, with its furrows, and wheat in it or none
  const field = (x0, x1, full) => {
    const y = 388;
    let d = pth(`M${x0} ${y + 16} L${x0 + 20} ${y - 40} L${x1 - 20} ${y - 40} L${x1} ${y + 16}Z`, '#c49a63', 2, SEPIA);
    for (let k = 0; k < 3; k++) {
      const yy = y - 28 + k * 18, a = x0 + 22 - k * 6, b = x1 - 22 + k * 6;
      d += pth(`M${a} ${yy} H${b}`, 'none', 1.6, SEPIA, { opacity: .6 });
      if (full) for (let x = a + 5; x < b; x += 15) d += wheatStalk(x, yy, 46, (x * 7 + k * 5) % 9 - 4);
    }
    if (!full) d += pth(`M${x0 + 120} ${y - 24} l6 9 l-5 7 l7 8 M${x0 + 60} ${y - 16} l-5 8 l6 9`, 'none', 1.6, SEPIA);
    return d;
  };
  s += field(62, 274, false) + field(330, 540, true);
  s += note(168, 432, 'stolen: bare', 26, 'middle') + note(434, 432, 'sown: full', 26, 'middle');
  s += note(300, 464, 'the fields next year', 24, 'middle');
  return s;
}
const ROBIN_Sacks5 = null;
// The cub pushes his bowl across to the smallest child, who dips his own bowl
// in it, drinks it all up, and is happy; then the cub pulls his bowl back.
const LONG_Sacks5 = 5800, DRINKS_Sacks5 = [[0, {}], [700, {}], [1050, { mouth: 'o', look: [.8, 1] }], [1300, { mouth: 'o', look: [.8, 1] }], [1700, { drop: 12, bend: 40, head: -12, n: [72, -40, 1], f: [60, -40, 1], mouth: 'smile', look: [.8, 1], N: [20, 0, 0] }],
  [1950, { drop: 12, bend: 40, head: -12, n: [72, -34, 1], f: [60, -34, 1], mouth: 'smile', look: [.8, 1], N: [20, 0, 0] }], [2350, { n: [42, -84], f: [32, -80], mouth: 'smile', look: [.6, 1] }], [2650, { n: [27, -105], f: [17, -102], head: -8, eyes: 'shut', mouth: 'line' }],
  [3350, { n: [27, -106], f: [17, -103], head: -16, eyes: 'shut', mouth: 'line' }], [3750, { eyes: 'glad', mouth: 'smile', n: [44, -74], f: [34, -70] }], [5000, { eyes: 'glad', mouth: 'smile' }], [5400, { eyes: 'big', mouth: 'line' }], [5800, {}]];
function tapMilkSacks5(c) {
  const q = cls => c.svg.querySelector('.Sacks5-' + cls), C = CUB_Sacks5, B = SMALL_Sacks5, [dx, dy] = DISH_Sacks5;
  const ran = sceneV3(c, LONG_Sacks5, t => {
    // the child, his bowl, and the milk in it
    poseV3(q('small'), FAMILY_Sacks5.small, B.k, keyedV3(B.rest, DRINKS_Sacks5, t));
    const tip = easeV3(goV3(t, 2500, 2800)) * (1 - easeV3(goV3(t, 3350, 3600)));
    q('sip').setAttribute('transform', `rotate(${f(-38 * tip)})`);
    q('milk').setAttribute('opacity', t > 1800 && t < 3000 ? 1 : 0);
    // his sister is glad too
    const glad = t > 2400 && t < 5300;
    q('sad').setAttribute('opacity', glad ? 0 : 1); q('glad').setAttribute('opacity', glad ? 1 : 0);
    // the cub's bowl, over and back, and his paw on it
    const over = easeV3(goV3(t, 350, 1000)) * (1 - easeV3(goV3(t, 4500, 5150)));
    q('dish').setAttribute('transform', `translate(${f(dx - 52 * over)},${dy})`);
    const P = Object.assign({}, C.rest), off = easeV3(goV3(t, 1050, 1350)) * (1 - easeV3(goV3(t, 4100, 4450)));
    P.paw = off > .96 ? null : [46 + 38 * over - 50 * off, -26 + 10 * off];
    P.dx = 9 * over * (1 - off); P.tilt = 7 * over * (1 - off) + 9 * easeV3(goV3(t, 1400, 1800)) * (1 - easeV3(goV3(t, 3900, 4200)));
    if (t > 3000 && t < 4100) P.eyes = 'shut';
    poseCubV6(q('cub'), C.k, P);
  });
  if (!ran) return;
  c.pop(880, 430, 'for you', 36, 400);
  c.pop(716, 500, 'mmm!', 38, 3400);
}
function tapBowlSacks5(c) {
  c.once(c.el, 'Sacks5-tipping', 2400);
  c.pop(690, 560, '…tink', 32, 900);
}
const TAPS_Sacks5 = { milkSacks5: tapMilkSacks5, bowlSacks5: tapBowlSacks5 };
const NOTE_Sacks5 = 'Tapestry winter: a farming family outside their snowed-in cottage, with no smoke from the chimney and their pots empty. The mother and father look after a raider’s tracks, which wind away over the snowy hills with a dropped trail of grain beside them; far off, a tiny raider goes over the top with a sack on his back. The big sister holds out an empty bowl, and so does the smallest child; and the new king’s lion cub has come and sat down in the snow beside them, with one big paw on his own bowl of warm milk. The robin has found the dropped grain. Tap the cub or the child: the cub pushes his bowl across, “for you”; the child dips his own bowl in it and drinks it all up, mmm!, and he and his sister smile; then the cub pulls his bowl back. Tap the sister’s bowl: she tips it up, and one grain falls out, “tink”. Beside it, next year’s seed: four sacks from the harvest, three to eat and one to sow. When the seed is sown, next year’s field is full of wheat; when it is stolen, the field is bare.';

/* ---------- page 8: NotYours5 ---------- */
// “‘Being hungry does not make it yours,’ said the second king. ‘If we cannot keep what we grow, soon nobody will grow anything at all.’”

// The second king's farm cart, side on, for him to stand on. Its bed is
// 104 above the ground; the middle of the ground under it at (0,0).
function cartNotYours5() {
  const wheel = x => {
    let w = circ(x, -44, 42, 'none', 13, TP.ink) + circ(x, -44, 42, 'none', 7, TP.walnut[0]), sp = '';
    for (let i = 0; i < 8; i++) sp += `M${x} -44 L${f(x + Math.cos(i * .785) * 38)} ${f(-44 + Math.sin(i * .785) * 38)}`;
    return tpLimb(sp, 4, 'walnut1') + w + circ(x, -44, 10, TP.weld[0], 3, TP.ink);
  };
  let s = tpLimb('M-116 -88 L-196 -8', 7, 'walnut');
  s += tpShape('M-130 -104 L130 -104 L122 -72 L-122 -72Z', 'walnut1', 'a', 3.6) + tpLine('M-126 -88 L126 -88', 2.4);
  for (const x of [-90, -30, 30, 90]) s += circ(x, -96, 2.6, TP.ink, 0, 'none');
  return s + wheel(-70) + wheel(70);
}
// Farm tools, held upright in the near hand, which is at (0,0).
function toolNotYours5(kind) {
  let s = kind === 'sickle' ? '' : tpLimb(`M0 102 L0 -110`, 4, 'walnut1');
  if (kind === 'fork') return s + pth('M0 -110 L0 -150 M-14 -148 L-14 -124 Q-14 -112 0 -112 Q14 -112 14 -124 L14 -148', 'none', 7, TP.ink) + pth('M0 -110 L0 -150 M-14 -148 L-14 -124 Q-14 -112 0 -112 Q14 -112 14 -124 L14 -148', 'none', 2.6, TP.snow[1]);
  if (kind === 'hoe') return s + tpShape('M-4 -114 L6 -114 L10 -106 L32 -100  L30 -84 L-4 -102Z', 'snow1', 'c', 2.8);
  if (kind === 'rake') return s + tpLimb('M-22 -110 L22 -110', 4, 'walnut1') + tpLimb('M-18 -110 l0 -14 M-6 -110 l0 -14 M6 -110 l0 -14 M18 -110 l0 -14', 2.6, 'walnut1');
  if (kind === 'spade') return s + tpShape('M-14 -110 L14 -110 L12 -146 Q0 -162 -12 -146Z', 'snow1', 'c', 3);
  return g('translate(6,-2) rotate(20)', tpLimb('M0 10 L0 -14', 6, 'walnut') + tpShape('M-4 -14 C-10 -48 14 -74 46 -66 C24 -58 10 -44 8 -14Z', 'snow1', 'c', 2.8));
}
function pNotYours5() {
  let s = tpGround();
  s += tpCloud(880, 108, 170, 'snow') + tpCloud(1100, 128, 120, 'snow');
  // the farms behind: far hills, a ripe field and a ploughed one, cottages with
  // their fires lit, and up on the rise the store, where it all goes
  s += tpHills([[-20, 262], [200, 236], [460, 268], [700, 246], [960, 222], [1220, 250]], 'sage1', 'a', 0, 801);
  s += tpTree(66, 252, 56, 'sage', 'a') + tpTree(122, 246, 44, 'sage', 'b') + tpTree(1010, 232, 52, 'sage', 'a');
  const rise = [[-20, 356], [140, 330], [330, 352], [560, 330], [760, 300], [980, 306], [1220, 344]];
  s += tpHills(rise, 'sage1', 'b', 12, 804);
  s += g('translate(560,318) scale(.56)', tpStore(0, 0, 330, { hoist: false, beam: false }));
  s += tpCottage(112, 346, { smoke: true, k: .72 }) + tpCottage(1092, 340, { smoke: true, k: .8, flip: true }) + tpTree(1180, 346, 88, 'sage', 'b') + tpTree(900, 308, 72, 'sage', 'b');
  s += fieldNotYours5([[-20, 420], [160, 396], [380, 420], [600, 452]], 'weld', -1) + fieldNotYours5([[480, 440], [720, 396], [960, 388], [1220, 420]], 'walnut1', 1);
  s += tpHills([[-20, 520], [300, 500], [700, 512], [1220, 484]], 'weld1', 'c', 0, 803);
  for (const [x, y, k] of [[322, 424, .72], [376, 438, .78]]) s += tpStook(x, y, k);
  // the lion, lying down behind the king's cart: half grown, with a short scruffy
  // mane, bigger than any man already, and nothing like as big as he will be
  const L = LION_NotYours5;
  s += `<g data-tap="tailNotYours5" data-px="190" data-py="380"><g class="NotYours5-tail" style="transform-origin:${L.x + 340 * L.k}px ${L.y - 70 * L.k}px">${tpAt(L.x, L.y, closeV3(tpLimb('M-329 -58 C-383 -125 -388 -262 -317 -272 C-278 -277 -256 -268 -253 -244', 14, 'weld1') + tpLionTuft(-253, -248, 172, .8), L.k), -1, L.k)}</g>` +
    tpAt(L.x, L.y, closeV3(tpLion({ pose: 'lie', tail: false, mane: 'young' }) + `<g class="NotYours5-shut">${g('translate(220,-168) scale(.8)', tpLionFace({ eyes: 'shut' }))}</g>`, L.k), -1, L.k) + '</g>';
  // the ground in front of him
  s += tpHills([[-20, 676], [300, 682], [640, 674], [900, 680], [1220, 672]], 'sage', 'b', 14, 802);
  // the farmers, listening, their tools in their hands
  const folk = [[TP_FOLK[4], 742, 'fork', 1.36, {}], [FAMILY_Sacks5.mother, 842, 'sickle', 1.38, {}], [TP_FOLK[2], 944, 'spade', 1.4, {}], [TP_FOLK[1], 1046, 'hoe', 1.34, {}], [FAMILY_Sacks5.father, 1144, 'rake', 1.36, {}]];
  s += `<g class="NotYours5-folk">` + folk.map(([sp, x, tool, k, o], i) => `<g class="NotYours5-nod" style="animation-delay:${900 + (i % 2) * 90}ms">${tpAt(x, 718 - (i % 2) * 12, tpPerson(sp, Object.assign({ arms: tool === 'sickle' ? 'down' : 'give', stride: .2, hold: toolNotYours5(tool) }, o)), -1, k)}</g>`).join('');
  s += `<g class="NotYours5-nod" style="animation-delay:1000ms">${tpAt(646, 722, tpPerson(FAMILY_Sacks5.small, { arms: 'clutch', eyes: 'big', stride: .2 }), -1, 1.1)}</g></g>`;
  // the king, newly king, up on a cart, grave, one hand held out to them
  s += `<g data-tap="kingNotYours5" data-px="470" data-py="330">${tpAt(456, 726, cartNotYours5(), 1, 1.1)}<g class="NotYours5-king">${tpAt(446, 614, tpPerson(TP_KING2_NEW, { arms: 'give', mouth: 'o', stride: .3 }), 1, 1.44)}</g></g>`;
  // the robin, on the lion's back
  s += tpRobin(604, 424, .95, true);
  return s + tpBorder('stones', tpSunAt(5.6));
}
// Where the lion lies, and how big he is drawn.
const LION_NotYours5 = { x: 420, y: 690, k: 1.2 };
// A field on the side of a hill, its furrows all leaning one way. pts: its top edge.
function fieldNotYours5(pts, dye, way) {
  const x0 = pts[0][0], x1 = pts[pts.length - 1][0];
  let s = pth(smooth(pts) + ` L${x1} 560 L${x0} 560Z`, tpFill(dye, 'c'), 0, 'none') + tpLine(smooth(pts), 3.4);
  for (let x = x0 + 30; x < x1 - 10; x += 46) s += pth(`M${f(x)} ${f(yOn(pts, x) + 5)} Q${f(x + way * 10)} ${f(yOn(pts, x) + 60)} ${f(x + way * 46)} 560`, 'none', 2.4, tpDarker(TP[dye.replace(/\d$/, '')][+(dye.slice(-1) === '1')], .3));
  return s;
}
// A year in one loaf: seven jobs in a ring round it.
function vNotYours5() {
  let s = vigSheet('A Year in One Loaf', 108, 30);
  const cx = 300, cy = 268, rx = 196, ry = 134, WOOD = '#8a6038', IRON = '#b8bec4', SOIL = '#c49a63';
  // the ring, an arrow between each job and the next
  const at = i => { const a = (-90 + i * 360 / 7) * Math.PI / 180; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; };
  const soil = pth('M-38 26 Q-20 18 0 25 Q20 18 38 26 L38 34 L-38 34Z', SOIL, 1.8, SEPIA);
  const ear = (x, y, a, k = 1) => g(`translate(${x},${y}) rotate(${a}) scale(${k})`, wheatStalk(0, 30, 46, 0));
  const draw = {
    // the plough: a beam, two handles, and an iron share in the soil
    plough: soil + pth('M-34 -2 Q-6 -10 14 8 M-34 -2 L-40 -8 M2 -4 L30 -26 M8 4 L36 -14', 'none', 6, SEPIA) + pth('M-34 -2 Q-6 -10 14 8 M2 -4 L30 -26 M8 4 L36 -14', 'none', 3, WOOD) + pth('M14 4 L-14 28 L16 24Z', IRON, 2, SEPIA),
    // a hand letting the seed fall
    sow: soil + pth('M38 -26 L10 -22 C-4 -22 -16 -14 -18 -6 C-10 -8 0 -4 8 -6 L38 -8Z', '#e8c9a0', 2, SEPIA) + pth('M30 -28 L42 -29 L42 -5 L30 -7Z', '#7da2c5', 2, SEPIA) + [[-18, 2], [-8, 6], [2, 3], [-14, 13], [-2, 14], [8, 11]].map(([x, y]) => ell(x, y, 2.8, 4.4, '#e0b44a', 1.2, SEPIA)).join(''),
    // a hoe, and a weed coming up by its roots
    weed: soil + pth('M34 -32 L-2 20', 'none', 6, SEPIA) + pth('M34 -32 L-2 20', 'none', 3, WOOD) + pth('M2 12 L-14 22 L-8 27 L6 20Z', IRON, 2, SEPIA) + pth('M-22 24 C-24 6 -22 0 -24 -8 M-23 10 L-38 2 M-23 6 L-10 -4 M-24 -4 L-34 -14 M-24 -6 L-16 -18', 'none', 3.4, '#6f8a3a'),
    // a sickle round the wheat
    reap: ear(-14, 4, -8) + ear(-2, 2, 0) + ear(10, 4, 8) + pth('M20 30 L30 12', 'none', 8, SEPIA) + pth('M20 30 L30 12', 'none', 4.4, WOOD) + pth('M28 14 C36 -10 14 -26 -26 -4 C4 -12 22 -4 22 10Z', IRON, 2, SEPIA),
    // a flail, two sticks and a thong, over an ear, and the grain knocked out
    thresh: pth('M-36 24 L6 -26', 'none', 6, SEPIA) + pth('M-36 24 L6 -26', 'none', 3, WOOD) + pth('M6 -26 Q14 -32 18 -22', 'none', 2, SEPIA) + pth('M18 -20 L32 12', 'none', 8, SEPIA) + pth('M18 -20 L32 12', 'none', 4.6, WOOD) + [[-4, 28], [8, 22], [18, 29], [30, 26], [40, 20], [0, 18]].map(([x, y]) => ell(x, y, 4, 2.8, '#e0b44a', 1.2, SEPIA)).join(''),
    // two millstones, and the flour coming out from between them
    grind: pth('M-32 14 L-32 28 Q0 40 32 28 L32 14Z', '#b9b2a2', 2, SEPIA) + pth('M-32 0 L-32 12 Q0 24 32 12 L32 0Z', '#cfc8b8', 2, SEPIA) + ell(0, 0, 32, 10, '#dcd6c6', 2, SEPIA) + ell(0, 0, 7, 3, SEPIA, 0, 'none') + pth('M24 -1 L24 -22', 'none', 6, SEPIA) + pth('M24 -1 L24 -22', 'none', 3, WOOD) + pth('M-36 34 Q-22 20 -6 25 Q-14 36 -36 34Z', '#fbf6e6', 1.6, SEPIA),
    // the oven, its fire glowing
    bake: pth('M-36 32 L-36 -2 C-34 -36 34 -36 36 -2 L36 32Z', '#c98d62', 2, SEPIA) + pth('M-19 32 L-19 12 C-17 -8 17 -8 19 12 L19 32Z', '#4a2c18', 2, SEPIA) + pth('M-13 32 C-15 18 -5 18 -3 8 C5 14 13 20 12 32Z', '#e8973a', 1.6, SEPIA) + pth('M-28 -12 h12 M14 -18 h12 M-32 10 h9 M24 8 h9', 'none', 1.4, SEPIA)
  };
  Object.entries(draw).forEach(([name, pic], i) => {
    const [x, y] = at(i);
    s += g(`translate(${f(x)},${f(y)})`, pic) + note(x, y + 60, name, 25, 'middle');
  });
  // the arrows, along the ring in the gaps, clear of the words
  for (const [x0, y0, x1, y1] of [[370, 150, 398, 162], [510, 212, 522, 244], [446, 346, 424, 358], [318, 388, 284, 388], [170, 358, 150, 344], [80, 246, 92, 214]]) s += arrow(x0, y0, x1, y1, 2.4);
  // the loaf in the middle
  s += g(`translate(${cx},${cy + 28})`, pth('M-66 22 C-86 -4 -66 -42 0 -42 C66 -42 86 -4 66 22 C40 32 -40 32 -66 22Z', '#c9883f', 2.6, SEPIA) + hatchFill('M20 28 C50 28 60 26 66 22 C86 -4 66 -42 20 -40 C50 -20 50 10 20 28Z', 'hatch', .5) + [[-34, 0], [0, -4], [34, 0]].map(([x, y]) => pth(`M${x - 12} ${y - 16} Q${x + 6} ${y - 4} ${x + 8} ${y + 14}`, 'none', 6, '#f0d49a') + pth(`M${x - 12} ${y - 16} Q${x + 6} ${y - 4} ${x + 8} ${y + 14}`, 'none', 1.4, SEPIA)).join(''));
  return s;
}
const ROBIN_NotYours5 = null;
function tapKingNotYours5(c) {
  c.once(c.svg, 'NotYours5-hearing', 3000);
  c.pop(850, 350, 'quite right!', 42, 1000);
  c.pop(1050, 420, 'hear, hear!', 36, 1350);
}
function tapTailNotYours5(c) {
  c.once(c.el, 'NotYours5-flicking', 1900);
  c.pop(790, 330, 'swish!', 42, 150);
}
const TAPS_NotYours5 = { kingNotYours5: tapKingNotYours5, tailNotYours5: tapTailNotYours5 };
const NOTE_NotYours5 = 'Tapestry: the second king, newly king, with a short red beard, stands up on a farm cart, grave, one hand held out, speaking to the farmers, who listen with a fork, a sickle, a spade, a hoe and a rake in their hands and the smallest child in front. Behind the cart lies his lion, half grown now: bigger than any man, with a short scruffy mane just coming in, looking straight at us, and his tail curling over above the farmers’ heads. The robin stands on his back. Behind them is everything they are talking about: a ripe field and a ploughed one, cottages with their fires lit, and the grain store up on the rise. Tap the king: the farmers nod together, “quite right!”. Tap the lion: his tail flicks, “swish!”, and he shuts his eyes, slowly, and opens them again. Beside it, a year in one loaf: a big loaf with the work behind it in a ring: plough, sow, weed, reap, thresh, grind, bake.';

/* ---------- page 11: Lion5 ---------- */
// “And behind the king stood his lion, the biggest and fiercest in all the world. But the lion never took a step unless the king said so.”

// The biggest picture in the tale. The lion's mane goes from band to band,
// and the sky behind it is laid in rays, as if he were the sun coming up.
function pLion5() {
  const cx = 600, cy = 322, HK = 1.32, BK = 1.28, GY = 742;
  let s = tpGround();
  // the rays, to every edge of the sky
  for (let i = 0; i < 32; i++) {
    const a = (i + .5) / 32 * Math.PI * 2, w = Math.PI / 32 * .9, R = 900;
    s += pth(`M${cx} ${cy} L${f(cx + Math.cos(a - w / 2) * R)} ${f(cy + Math.sin(a - w / 2) * R)} L${f(cx + Math.cos(a + w / 2) * R)} ${f(cy + Math.sin(a + w / 2) * R)}Z`, tpFill('weld1', i % 2 ? 'a' : 'b'), 0, 'none');
  }
  // a small country, far below him
  const far = [[-20, 520], [160, 486], [330, 512], [600, 520], [860, 506], [1040, 480], [1220, 512]];
  s += tpHills(far, 'sage1', 'a', 14, 1101);
  s += tpTree(40, 506, 60, 'sage', 'a') + tpTree(300, 512, 54, 'sage', 'b') + tpTree(1168, 502, 62, 'sage', 'b') + tpTree(930, 500, 50, 'sage', 'a');
  for (const [x, gy, flip] of [[112, 548, false], [214, 556, true], [1010, 548, false], [1112, 556, true]]) s += tpCottage(x, gy, { smoke: true, k: .5, flip });
  // the wall across the country, on both sides of him
  s += tpWall(0, 290, 588, 640, { mw: 22, gw: 14, mh: 16 }) + tpWall(910, 1200, 588, 640, { mw: 22, gw: 14, mh: 16 });
  s += tpHills([[-20, 640], [300, 632], [600, 640], [900, 632], [1220, 640]], 'sage', 'b', 26, 1102);
  // the lion. (His body is tpLion's; his head is bigger still, with his
  // three faces one over another: calm, roaring, and yawning.)
  const face = (cls, o) => `<g class="${cls}">${tpLionFace(o)}</g>`;
  s += `<g data-tap="roarLion5" data-px="600" data-py="200"><g class="Lion5-rise">` + tpAt(cx, GY, tpLion({ headless: true }), 1, BK) +
    g(`translate(${cx},${cy}) scale(${HK})`, `<g class="Lion5-lift"><g class="Lion5-head"><g class="Lion5-mane">${tpLionMane()}</g>${face('Lion5-calm', {})}${face('Lion5-roar', { mouth: 'roar' })}${face('Lion5-yawn', { mouth: 'yawn' })}</g></g>`) + '</g></g>';
  // people come to look, very small beside him, on either side
  const folk = [[TP_FOLK[0], 78, 700, 1], [TP_FOLK[3], 136, 712, 1], [FAMILY_Sacks5.small, 192, 716, 1], [FAMILY_Sacks5.mother, 1010, 716, -1], [TP_FOLK[2], 1066, 704, -1], [TP_FOLK[1], 1132, 712, -1]];
  s += folk.map(([sp, x, y, way], i) => `<g class="Lion5-folk" style="animation-delay:${600 + i * 40}ms">${tpAt(x, y, tpPerson(sp, { arms: i === 2 ? 'clutch' : i % 3 === 1 ? 'beckon' : 'down', eyes: 'big', mouth: 'o', stride: .2, lean: -7 }), way, i === 2 ? .48 : .56)}</g>`).join('');
  // a grassy knoll at the front, and the king standing on it: small, calm
  // and upright, one hand a little raised. He doesn't even look round.
  s += tpHills([[430, 744], [500, 722], [600, 712], [700, 722], [770, 744]], 'sage1', 'a', 0, 1103);
  const king = arms => tpAt(596, 728, tpPerson(TP_KING2, { arms, stride: .2 }), 1, .98);
  s += `<g data-tap="roarLion5" data-px="600" data-py="200"><g class="Lion5-hand">${king('beckon')}</g><g class="Lion5-finger">${king('skyward')}</g></g>`;
  // the robin, on the lion's biggest toe
  s += tpRobin(826, 672, .8, true);
  return s + tpBorder('stones', tpSunAt(6.5));
}
// A map from above: the lion in the middle, and his roar going out over
// farms, a wood, a village and the hills, as far as 8 kilometres.
function vLion5() {
  let s = vigSheet('How Far a Roar Carries', 111, 30);
  const cx = 300, cy = 262, R = 168;
  // the land inside the last ring
  s += circ(cx, cy, R, '#dfe3b4', 0, 'none');
  s += `<clipPath id="Lion5map"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath><g clip-path="url(#Lion5map)">`;
  s += pth('M120 190 C190 210 200 300 260 330 C300 350 330 390 340 440', 'none', 13, '#8fb4cc') + pth('M120 184 C194 203 206 294 263 324 M120 197 C184 218 196 308 256 338', 'none', 1.4, SEPIA);
  // ploughed fields, seen from above
  for (const [x, y, w, h, a, col] of [[352, 140, 50, 34, 12, '#e6cb78'], [408, 176, 44, 34, 24, '#c9d08a'], [352, 184, 34, 24, 8, '#d9b47c'], [160, 330, 46, 34, -18, '#e6cb78']]) {
    let d = rct(0, 0, w, h, col, 1.6, SEPIA);
    for (let k = 7; k < h; k += 7) d += ln(3, k, w - 3, k, SEPIA, .9, { opacity: .6 });
    s += g(`translate(${x},${y}) rotate(${a})`, d);
  }
  s += '</g>';
  // rings, 2, 4, 6 and 8 kilometres out, fainter as they go
  for (let i = 1; i <= 4; i++) s += circ(cx, cy, R * i / 4, 'none', 5.4 - i * .8, '#b5502a', i === 4 ? {} : { 'stroke-dasharray': '12 8', opacity: 1 - i * .12 });
  // a wood, the hills and a village
  for (const [x, y] of [[196, 172], [220, 156], [214, 186], [240, 174], [190, 200]]) s += pth(`M${x} ${y + 14} V${y + 4}`, 'none', 3, SEPIA) + circ(x, y, 11, '#7f9a45', 1.8, SEPIA) + pth(`M${x - 5} ${y} q5 -7 10 0`, 'none', 1.2, SEPIA);
  s += pth('M352 384 L380 336 L398 362 L414 342 L438 384Z', '#cbb489', 2, SEPIA) + pth('M380 336 l4 18 l-6 12 M414 342 l2 16', 'none', 1.4, SEPIA);
  for (const [x, y] of [[212, 348], [238, 366], [210, 380]]) s += rct(x - 10, y - 9, 20, 13, '#f2e8d0', 1.6, SEPIA) + pth(`M${x - 14} ${y - 8} L${x} ${y - 21} L${x + 14} ${y - 8}Z`, '#d9a83a', 1.6, SEPIA);
  // the lion, in the middle, mouth open
  let lion = '';
  for (let i = 0; i < 14; i++) {
    const a = i * Math.PI / 7;
    lion += pth(`M${f(Math.cos(a - .26) * 22)} ${f(Math.sin(a - .26) * 22)} L${f(Math.cos(a) * 39)} ${f(Math.sin(a) * 39)} L${f(Math.cos(a + .26) * 22)} ${f(Math.sin(a + .26) * 22)}Z`, '#b5652f', 1.8, SEPIA);
  }
  lion += circ(0, 0, 25, '#e8c872', 2, SEPIA) + circ(-9, -7, 2.8, SEPIA, 0, 'none') + circ(9, -7, 2.8, SEPIA, 0, 'none') + pth('M-15 -13 l9 3 M15 -13 l-9 3', 'none', 2.2, SEPIA) + pth('M-5 -2 L5 -2 L0 4Z', SEPIA, 1, SEPIA) + pth('M-11 7 Q0 1 11 7 Q9 21 0 21 Q-9 21 -11 7Z', '#7a2a24', 1.8, SEPIA);
  s += g(`translate(${cx},${cy})`, lion);
  // how far that is
  const lab = (x, t) => note(x, cy + 8, t, 24, 'middle').replace('<text ', '<text paint-order="stroke" stroke="#f7edd3" stroke-width="7" stroke-linejoin="round" ');
  s += dimLine(cx + 42, cy, cx + R, cy) + lab(cx + 108, '8 km');
  s += note(300, 464, 'as far as a two-hour walk', 26, 'middle');
  s += note(84, 150, 'wood', 24, 'middle') + pth('M112 146 Q150 146 178 164', 'none', 1.4, SEPIA) + note(88, 412, 'village', 24, 'middle') + pth('M126 406 Q160 400 190 378', 'none', 1.4, SEPIA);
  s += note(512, 146, 'farms', 24, 'middle') + pth('M482 144 Q460 146 440 164', 'none', 1.4, SEPIA) + note(512, 412, 'hills', 24, 'middle') + pth('M484 406 Q464 402 440 382', 'none', 1.4, SEPIA);
  return s;
}
const ROBIN_Lion5 = null;
// He draws himself up; the roar; the king lifts one finger; and the roar
// turns into a yawn.
function tapRoarLion5(c) {
  if (c.svg.classList.contains('Lion5-roaring')) return;
  c.once(c.svg, 'Lion5-roaring', 5600);
  c.pop(210, 200, 'ROAAAR!', 82, 600);
  c.pop(990, 240, 'ROAAAR!', 82, 850);
  c.pop(742, 560, 'ahem.', 36, 2200);
  c.pop(970, 330, '…aaah-hum', 46, 3100);
}
const TAPS_Lion5 = { roarLion5: tapRoarLion5 };
const NOTE_Lion5 = 'Tapestry, and the biggest picture in the tale: the second king stands small, calm and upright on a grassy knoll at the front, one hand a little raised. Behind him, filling the whole sky, sits his lion, truly massive: his mane is like a sunburst, three rings of tawny and gold right up to the top band, with woven rays spreading out from it to the edges, and the king, standing up straight with his crown on, only comes up to his chin. Far below him are little cottages and the new wall, and farmers hardly taller than his paws have come to stare. The robin is by his foot. Tap the lion: he draws himself up into a tremendous roar, the farmers jump, the king lifts one finger, and the roar turns into a yawn. Beside it, how far a roar carries: a round map with the lion in the middle and rings going out over a wood, farms, a village and the hills, as far as 8 kilometres, a two-hour walk.';
