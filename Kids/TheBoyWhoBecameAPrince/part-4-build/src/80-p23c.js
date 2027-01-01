/* =====================================================================
   PAGE 23c · how the ogre seals the king's orders
   “And did nobody ask the king if he really said it?” asked Boots. “Nobody
   ever did,” chuckled the ogre.
   We are down at the table top, behind a pile of jam tarts. Three orders lie
   in a row, and at the end of the row stands Boots. Each tap is one SPLAT:
   the ogre bangs a tart down on the next in the row, and eats the tart. One,
   two, three, and the next in the row is Boots. Then Boots licks his tummy
   clean, the ogre sees how good it is and licks everything else clean too,
   and it starts all over again.
   ===================================================================== */

/* ---------- where things are ---------- */
const OGRE_N23c = { x: 560, y: 1028, k: 1.75 };          // where his feet would be
const BACK_N23c = 396;                                     // the far edge of the table
const BOOTS_N23c = { x: 1082, y: 722, k: 1.9 };
// The three orders, lying on the table: the middle of each, and its turn.
const ORDERS_N23c = [['steal', 347, 590, -2.2], ['coin', 599, 586, 1.4], ['trees', 851, 591, -1]];
const LIE_N23c = .84;                                      // they lie flat, so they look less tall
// Where the tart comes down: on each order in turn, and then on Boots.
const SPOTS_N23c = [...ORDERS_N23c.map(([, x, y]) => [x + 5, y + 86]), [BOOTS_N23c.x - 2, BOOTS_N23c.y - 72 * BOOTS_N23c.k]];
const UP_N23c = [985, 168], LEFT_N23c = [150, 492];        // his hands, when nothing is happening
// The pile of tarts, in the order they are put there. (There are seven to begin
// with; the eighth is only there for a moment, when he has just fetched more.)
const HEAP_N23c = [[-22, 782], [96, 790], [212, 784], [38, 734], [152, 736], [90, 686], [104, 638], [88, 590]];

/* ---------- tarts ---------- */
// The pastry crown and pie that are on every one of them.
const badge_N23c = () => g('translate(0,-4)', sealCrownO4(25, '#f6d594')) + pth('M-18 8 C-16 -1 16 -1 18 8 L13 19 L-13 19Z', '#f6d594', 1.3, JAM_DARK_O4) + pth('M-19 8 q4 5 7.6 0 q3.8 5 7.6 0 q3.8 5 7.6 0 q3.8 5 7.6 0 q3.8 5 7.6 0', 'none', 2, JAM_DARK_O4);
// A tart with its face to us, about r across from its middle to its edge.
function tart_N23c(r) {
  let rim = '';
  for (let i = 0; i <= 15; i++) { const a = (i - .5) / 15 * Math.PI * 2; rim += i ? ` A8 8 0 0 1 ${f(Math.cos(a) * 36)} ${f(Math.sin(a) * 36)}` : `M${f(Math.cos(a) * 36)} ${f(Math.sin(a) * 36)}`; }
  return g(`scale(${f(r / 40 * 100) / 100})`, pth(rim + 'Z', CRUST_O4, 2.6) + circ(0, 0, 29, JAM_O4, 2, JAM_DARK_O4) + badge_N23c() + pth('M-22 -12 C-18 -20 -11 -24 -5 -25', 'none', 3.4, '#e88a9c'));
}
// The same tart standing on something, seen from a little above. Its foot at 0,0.
function tartSide_N23c() {
  let s = pth('M-58 -36 L-43 0 Q0 11 43 0 L58 -36Z', '#cf9a4c', 2.8), rim = 'M-60 -36';
  for (const x of [-36, -19, 0, 19, 36]) s += pth(`M${x * 1.16} -24 L${x} ${f(4 - Math.abs(x) * .07)}`, 'none', 2, '#9a6a2c');
  for (let i = 1; i <= 18; i++) { const a = Math.PI + i / 18 * Math.PI * 2; rim += ` A10.6 9 0 0 1 ${f(Math.cos(a) * 60)} ${f(-36 + Math.sin(a) * 23)}`; }
  return s + pth(rim + 'Z', CRUST_O4, 2.6) + ell(0, -37, 48, 16.5, JAM_O4, 2.2, JAM_DARK_O4) + g('translate(0,-36) scale(1.2,.58)', badge_N23c()) + pth('M-38 -42 C-32 -48 -20 -51 -10 -51', 'none', 3.6, '#e88a9c');
}

/* ---------- the ogre ---------- */
const FACES_N23c = {
  glee: { eyes: 'side', look: 1, down: 3, mouth: 'boast' },
  aim0: { eyes: 'side', look: -1, down: 4, mouth: 'smirk' }, aim1: { eyes: 'side', look: 0.1, down: 5, mouth: 'smirk' }, aim2: { eyes: 'side', look: 1, down: 4, mouth: 'smirk' },
  hum: { eyes: 'closed', mouth: 'small' },
  hit: { eyes: 'closed', mouth: 'boast' },
  lookR: { eyes: 'side', look: 1, down: 4, mouth: 'flat' },
  aha: { eyes: 'wide', mouth: 'boast' },
  open: { eyes: 'side', look: 1, down: -2, mouth: 'roar', crumbs: false },
  lick0: { eyes: 'side', look: -1, down: 4, mouth: 'roar', crumbs: false }, lick1: { eyes: 'side', look: 1, down: 4, mouth: 'roar', crumbs: false },
  chewA: { eyes: 'closed', mouth: 'small', cheeks: [1.25, .8] }, chewB: { eyes: 'closed', mouth: 'flat', cheeks: [.8, 1.25] },
  gulp: { eyes: 'wide', mouth: 'flat', cheeks: [0, 0] }
};
const DRAWN_N23c = {};
function face_N23c(name) {
  // (his quill, behind his ear: it is the old lord's, and much too small for him)
  const quill = g('translate(77,-36) rotate(24)', pth('M0 26 L0 -8', 'none', 2.6, SEPIA) + pth('M0 6 C-10 -4 -10 -30 3 -46 C12 -32 11 -6 0 6Z', '#fbf6ea', 2) + pth('M0 4 L2 -34 M-6 -12 l6 5 M8 -16 l-7 6', 'none', 1.3, '#a79f8c'));
  return DRAWN_N23c[name] || (DRAWN_N23c[name] = fineLines(quill + head_N24(FACES_N23c[name]), .7));
}
// His body, without his arms and his head.
function body_N23c() { const all = ogre({ noLegs: true }); return fineLines(all.slice(0, all.indexOf('<g class="ogrearm">')), .7); }
const mid_N23c = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u);
// A place in the picture, in his own measure. dy: how far he is leaning down.
const own_N23c = ([x, y], dy) => [(x - OGRE_N23c.x) / OGRE_N23c.k, (y - OGRE_N23c.y - dy) / OGRE_N23c.k];
// His hand, palm towards us, with a tart lying in it (or without).
function palm_N23c(tart) {
  const S = OGRE.skin;
  let s = '';
  for (const [dx, dy] of [[-33, -37], [-13, -52], [11, -53], [33, -39]]) s += limb(`M${dx * .55} -10 L${dx} ${dy}`, 18, S);
  s += ell(0, 2, 37, 34, S, 3) + pth('M-20 20 q18 10 38 -3 M-16 -14 q16 8 34 0', 'none', 2, OGRE.shade);
  if (tart) s += g('translate(0,-7) scale(1,.95)', tart_N23c(30)) + pth('M-9 20 C-10 30 -7 36 -5 36 C-2 36 -2 28 -2 21', JAM_O4, 1.6, JAM_DARK_O4);
  return s + limb('M-30 17 L-27 -10', 17, S) + circ(-22, 20, 12, S, 0, 'none');
}
// The back of his hand, pressing a tart flat. His fingers point down.
function press_N23c() {
  const S = OGRE.skin;
  let s = pth('M-44 6 C-52 24 -40 40 -28 40 C-26 54 -8 58 -2 48 C6 60 26 56 27 42 C42 42 50 26 43 8Z', JAM_O4, 2.4, JAM_DARK_O4) + ell(0, 10, 37, 33, CRUST_O4, 2.4);
  for (const [dx, dy] of [[-33, 30], [-12, 43], [11, 43], [32, 31]]) s += limb(`M${dx * .6} 4 L${dx} ${dy}`, 18, S) + ell(dx * 1.04, dy + 4, 5.4, 6.4, OGRE.nail, 1.3);
  s += limb('M30 -8 L45 10', 17, S) + ell(47, 13, 5, 5.6, OGRE.nail, 1.3) + ell(0, -5, 37, 29, S, 3) + ell(0, -12, 30, 24, S, 0, 'none');
  return s + pth('M-20 8 q5 -6 10 0 M-4 11 q5 -6 10 0 M12 8 q5 -6 10 -1', 'none', 2, OGRE.shade);
}
// Both his arms, over the table.
function arms_N23c(s) {
  const at = (side, hand, near) => {
    const S = [side * 142, -398], H = own_N23c(hand, s.dy), E = elbow_N24(S, H, own_N23c(near, s.dy));
    // (no line where his sleeve meets his coat)
    return [ogreArmAt(side, 'none', S, E, H) + circ(side * 128, -404, 27, SELLER_PLUM, 0, 'none'), H, Math.atan2(H[1] - E[1], H[0] - E[0]) * 180 / Math.PI - 90];
  };
  const [l, L] = at(-1, s.left, s.elbowL), [r, R, turn] = at(1, s.hand, s.elbow);
  // (when he leans right over, his shoulders come over the table as well)
  const low = Math.max(0, s.dy - 22), chest = low ? limb('M-118 -398 Q0 -412 118 -398', 62 * Math.min(1, low / 20), SELLER_PLUM) + pth('M-44 -426 L0 -374 L44 -426Z', OGRE.shirt, 2.4) : '';
  let a = chest + l + ogreHand(L[0], L[1], -1, s.leftTart ? 'none' : 'fist') + (s.leftTart ? g(`translate(${f(L[0])},${f(L[1])}) scale(-1,1)`, palm_N23c(true)) : '');
  a += r + g(`translate(${f(R[0])},${f(R[1])}) rotate(${f(s.down ? turn : s.tilt)}) scale(${f(s.size * 100) / 100})`, s.down ? press_N23c() : palm_N23c(s.tart));
  return g(`translate(${OGRE_N23c.x},${f(OGRE_N23c.y + s.dy)}) scale(${OGRE_N23c.k})`, fineLines(a, .7));
}
// One enormous tongue, from his mouth to its tip at [x, y]. over: how far it
// has turned up at the end, 0 to 1.
function tongue_N23c([mx, my], [x, y], over) {
  const d = `M${f(mx)} ${f(my)} C${f(mx + (x - mx) * .3)} ${f(my + 90)} ${f(x - 40 - 80 * over)} ${f(y - 130 + 280 * over)} ${f(x)} ${f(y)}`;
  return pth(d, 'none', 112, INK) + pth(d, 'none', 105, '#d8707c') + pth(d, 'none', 40, '#e58e96', { opacity: .7 }) + pth(d, 'none', 4, '#a8455a');
}

/* ---------- Boots ---------- */
// Looking up at the ogre, one paw held out towards the orders; he is drawn
// facing right, and turned round.
BOOTS_POSES.askN23c = {
  facing: 1, H: [0, -58], S: [3, -106], wh: 24, ws: 18, head: [10, -129, -10],
  legs: [[[-4, -58], [-8, -34], [-9, -10]], [[4, -58], [8, -34], [9, -10]]],
  arms: [[[9, -98], [20, -80], [30, -94]], [[-1, -98], [20, -80], [46, -86]]],
  tail: 'M-18 -56 C-44 -52 -56 -78 -50 -100 C-45 -116 -30 -112 -34 -102'
};
// Leaning right over, to have a look at the writing.
BOOTS_POSES.leanN23c = {
  facing: 1, H: [-4, -56], S: [34, -82], wh: 24, ws: 18, head: [58, -88, 20],
  legs: [[[-8, -56], [-6, -33], [-12, -10]], [[0, -56], [12, -33], [10, -10]]],
  arms: [[[32, -84], [40, -58], [60, -46]], [[28, -88], [8, -104], [-14, -98]]],
  tail: 'M-20 -58 C-48 -62 -58 -88 -46 -106 C-38 -118 -24 -112 -28 -102'
};
// From the front, with one thing and another done to him. o.face: for
// cbHHead; o.head: [x, y]; o.arms: 'down', 'up' or 'hips'; o.seal: 1, a whole
// one on his tummy, or 2, half licked off; o.lick: how far out his tongue is.
function front_N23c(o = {}) {
  const arms = { down: [[-34, -80], [-25, -61]], hips: [[-43, -84], [-29, -60]], up: [[-38, -104], [-47, -132]] }[o.arms || 'down'], [hx, hy] = o.head || [0, -127];
  let s = catTail('M16 -46 C40 -44 52 -66 47 -90 C43 -105 29 -103 33 -94') + bootLeg([-10, -56], [-12, -32], [-13, -10], 0) + bootLeg([10, -56], [12, -32], [13, -10], 0) + catTorso([0, -56], [0, -104], 26, 19, 0);
  if (o.seal) s += g('translate(0,-76) rotate(6)', o.seal === 2 ? g('scale(.5)', lickedSealO4()) : jamSealO4(.44));
  const paws = [-1, 1].map(k => catArm([k * 16, -98], [-k * arms[0][0], arms[0][1]], [-k * arms[1][0], arms[1][1]])).join('');
  const tongue = o.lick ? pth(`M${hx - 6} ${hy + 10} C${hx - 7} ${f(hy + 14 + 22 * o.lick)} ${hx + 7} ${f(hy + 14 + 22 * o.lick)} ${hx + 6} ${hy + 10}Z`, '#e8858a', 1.8) + pth(`M${hx} ${hy + 12} V${f(hy + 11 + 12 * o.lick)}`, 'none', 1.3, '#b5525c') : '';
  return s + (o.lick ? cbHHead(hx, hy, 22, o.face) + tongue + paws : paws + cbHHead(hx, hy, 22, o.face));
}
// His eyes, both looking at the end of his own nose.
const crossed_N23c = () => [-1, 1].map(k => ell(k * 8.8, -129.6, 6.4, 6.8, '#a5d465', 1.6) + ell(-k * -4.6, -127, 2.7, 3.6, INK, 0, 'none') + circ(k * 5.4, -128.6, 1, '#fff', 0, 'none')).join('');
const blob_N23c = (x, y, k = 1) => pth(`M${x - 6 * k} ${y} C${x - 8 * k} ${y - 7 * k} ${x + 7 * k} ${y - 8 * k} ${x + 7 * k} ${y - k} C${x + 8 * k} ${y + 5 * k} ${x + 3 * k} ${y + 4 * k} ${x + 2 * k} ${y + 9 * k} C${x} ${y + 12 * k} ${x - 2 * k} ${y + 5 * k} ${x - 6 * k} ${y}Z`, JAM_O4, 1.6, JAM_DARK_O4) + circ(x - 2 * k, y - 3 * k, 1.5 * k, '#e88a9c', 0, 'none');
// His fur, licked straight up.
const quiff_N23c = () => pth('M-20 -136 L-24 -160 L-14 -152 L-13 -176 L-3 -157 L3 -184 L9 -156 L19 -172 L18 -151 L27 -157 L20 -134 C10 -146 -10 -146 -20 -136Z', CAT.fur, 2.2) + pth('M-12 -148 L-11 -164 M2 -150 L3 -170 M14 -148 L17 -162', 'none', 1.8, CAT.dark);
const BOOTS_LOOKS_N23c = {
  ask: () => g('scale(-1,1)', bootsUp('askN23c', { eyes: 'upRight', talk: true })),
  askWide: () => g('scale(-1,1)', bootsUp('askN23c', { eyes: 'wide', talk: 'gasp' })),
  lean: () => g('scale(-1,1)', bootsUp('leanN23c', { eyes: 'open' })),
  stand: () => front_N23c({ face: { look: [0, 0] } }),
  pat: () => front_N23c({ arms: 'up', face: { eyes: 'huge', talk: .5, ears: [-16, 16] }, seal: 1 }),
  seal: () => front_N23c({ arms: 'up', face: { eyes: 'huge', look: [0, .3], ears: [-16, 16] }, seal: 1 }),
  sealDown: () => front_N23c({ arms: 'hips', head: [0, -124], face: { look: [0, 1], brow: -.6 }, seal: 1 }),
  sealUs: () => front_N23c({ arms: 'hips', face: { look: [0, 0], brow: .9, ears: [-26, 26], mouth: pth('M-6 -115 L6 -115', 'none', 2) }, seal: 1 }),
  sealBlink: () => front_N23c({ arms: 'hips', face: { eyes: 'closed', ears: [-26, 26], mouth: pth('M-6 -115 L6 -115', 'none', 2) }, seal: 1 }),
  lick1: () => front_N23c({ arms: 'hips', head: [0, -113], face: { eyes: 'closed' }, lick: 1, seal: 1 }),
  lick2: () => front_N23c({ arms: 'hips', head: [0, -119], face: { eyes: 'closed' }, lick: .45, seal: 1 }),
  lick3: () => front_N23c({ arms: 'hips', head: [0, -113], face: { eyes: 'closed' }, lick: 1, seal: 2 }),
  lick4: () => front_N23c({ arms: 'hips', head: [0, -119], face: { eyes: 'closed' }, lick: .45, seal: 2 }),
  yum: () => front_N23c({ arms: 'hips', face: { eyes: 'closed', mouth: pth('M-9 -116 Q0 -106 9 -116', 'none', 2), over: pth('M1 -112 C0 -104 9 -103 8 -113Z', '#e8858a', 1.5) } }),
  eek: () => front_N23c({ arms: 'up', face: { eyes: 'huge', look: [-1, .5], talk: .45, ears: [-20, 20] } }),
  slurped: () => front_N23c({ arms: 'up', face: { eyes: 'tight', under: quiff_N23c(), ears: [10, -10] } }),
  quiff: () => front_N23c({ face: { eyes: 'huge', look: [0, 0], under: quiff_N23c(), mouth: pth('M-6 -115 L6 -115', 'none', 2) } }),
  nose: () => front_N23c({ face: { look: [0, 0], over: crossed_N23c() + blob_N23c(0, -124) } }),
  noseLick: () => front_N23c({ face: { eyes: 'closed', talk: .3, over: pth('M-6 -115 C-9 -132 8 -134 6 -115Z', '#e8858a', 1.8) + pth('M0 -117 V-125', 'none', 1.3, '#b5525c') } })
};
const CATS_N23c = {};
const cat_N23c = look => CATS_N23c[look] || (CATS_N23c[look] = fineLines(BOOTS_LOOKS_N23c[look](), .8));

/* ---------- the picture ---------- */
function order_N23c(i, mark) {
  const kind = ORDERS_N23c[i][0];
  return fineLines(orderO4(kind, mark === 1 ? {} : mark === 2 ? { licked: true } : { seal: false }), .9);
}
function p23c_N23c() {
  const O = OGRE_N23c, Y = BACK_N23c;
  // the long room, closer than before, with the old lord's chairs still round the table
  let s = g('translate(-200,-36) scale(1.3)', longRoom({ light: 'rain', noTable: true, noBooks: true, noPortrait: true }));
  s += g('translate(116,604) scale(1.62)', chair_N24());
  s += g(`translate(${O.x},806) scale(1.52)`, throne_N24()) + rct(-200, -200, 1600, 800, 'rgba(38,34,56,.16)', 0, 'none');
  s += `<g class="bodyN23c">${g(`translate(${O.x},${O.y}) scale(${O.k})`, body_N23c())}</g>`;
  // the table top, running away from us, polished by a hundred years of elbows
  let t = pth(`M-60 ${Y} L1260 ${Y} L1400 860 L-200 860Z`, '#8f5a36', 3.2);
  for (const k of [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5]) t += ln(600 + k * 128, Y, 600 + k * 168, 860, '#6d4023', 2.6);
  const q = rng(233);
  for (let i = 0; i < 34; i++) { const k = (q() - .5) * 11, v = q() * .8, y0 = Y + 16 + v * 420, y1 = y0 + 26 + q() * 50, X = y => 600 + k * (128 + 40 * (y - Y) / 464); t += ln(X(y0), y0, X(y1), y1, '#7d4b2a', 1.6); }
  t += ln(-60, Y + 5, 1260, Y + 5, 'rgba(255,230,180,.4)', 4);
  // some of the last tart, and some of the one before
  for (const [x, y, r] of [[470, 752, 5], [492, 760, 3.4], [716, 440, 4], [734, 446, 3], [930, 768, 5], [912, 762, 3]]) t += circ(x, y, r, CRUST_O4, 1.3, '#9a6a2c');
  t += ell(760, 768, 15, 6, JAM_O4, 1.6, JAM_DARK_O4) + ell(742, 760, 5, 2.6, JAM_O4, 1.3, JAM_DARK_O4);
  ORDERS_N23c.forEach(([, x, y, r], i) => { t += g(`translate(${x},${y})`, `<g class="order${i}N23c">${g(`scale(1,${LIE_N23c}) rotate(${r})`, pth('M-112 -148 L128 -150 L127 170 L-110 168Z', 'rgba(40,20,8,.28)', 0, 'none') + `<g class="paper${i}N23c"></g>`)}</g>`); });
  // the ink, and a splash of it
  const ink = pth('M-34 0 C-42 -34 -30 -48 -17 -52 L-17 -66 L17 -66 L17 -52 C30 -48 42 -34 34 0Z', '#5f7f8c', 2.8) + ell(0, -66, 21, 7, '#8fa9b3', 2.6) + ell(0, -66, 14, 4.4, '#1f1a2c', 1.6) + pth('M-26 -32 C-24 -42 -18 -44 -14 -45', 'none', 4, '#b8ccd3') + pth('M13 -62 C20 -56 16 -40 19 -32 C14 -30 11 -42 10 -60Z', '#1f1a2c', 1.4);
  t += ell(1160, 784, 46, 8, 'rgba(40,20,8,.3)', 0, 'none') + g('translate(1158,784)', `<g class="hopN23c" data-h="46" data-r="16">${ink}</g>`);
  const B = BOOTS_N23c;
  t += ell(B.x, B.y, 66, 9, 'rgba(40,20,8,.32)', 0, 'none') + g(`translate(${B.x},${B.y}) scale(${B.k})`, '<g class="catN23c catsays"></g>');
  s += `<g class="tableN23c">${t}</g>`;
  // the splash goes under his hand; the pile of tarts is nearest to us of all
  s += '<g class="splashN23c"></g><g class="armsN23c"></g><g class="headN23c"></g><g class="tongueN23c"></g>';
  s += `<g class="nearN23c">${ell(98, 796, 210, 26, '#e8ddc2', 3) + ell(98, 792, 170, 18, '#cfc19c', 1.8)}<g class="heapN23c"></g></g><g class="flyN23c"></g>`;
  const box = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  box.innerHTML = s;
  pose_N23c(box, rest_N23c(0));
  return `<g data-tap="splatN23c" data-px="600" data-py="120">${box.innerHTML}</g>`;
}
const ROBIN_N23c = [184, 256, 1, false];

/* ---------- making it move ----------
   All of it is worked out from t, the seconds since the tap. */
// How things are after n taps.
function rest_N23c(n) {
  return { n, marks: [1, n > 0 ? 1 : 0, n > 1 ? 1 : 0], dy: 0, head: [0, 0, 0, 1], face: 'glee', hand: UP_N23c, elbow: [982, 338], down: false, size: 1.22, tilt: 4, tart: true,
    left: LEFT_N23c, elbowL: [76, 372], leftTart: false, heap: 7 - n, fly: [], boots: n === 3 ? 'sealUs' : 'ask', lean: 0, hit: -1, spot: 0, tongue: null };
}
const arc_N23c = (a, b, u, h) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - h * 4 * u * (1 - u)];
const MOUTH_N23c = [OGRE_N23c.x, OGRE_N23c.y - 416 * OGRE_N23c.k];
const ELBOWS_N23c = [[640, 570], [850, 560], [985, 480], [862, 498]];
// One SPLAT, all the way: down, up, in one bite, and the next tart thrown from
// one hand to the other. i: which place in the row; hold: how long he leans on it.
const LAND_N23c = .17;
function splat_N23c(s, t, i, hold = .22) {
  const e = ease_N24, spot = SPOTS_N23c[i], up = LAND_N23c + hold, flick = [905, 250], a = t - up;
  s.face = `aim${Math.min(i, 2)}`;
  const near = ELBOWS_N23c[i];
  if (t < LAND_N23c) {
    const u = t < .06 ? 0 : ((t - .06) / (LAND_N23c - .06)) ** 2;
    s.hand = mid_N23c([UP_N23c[0], UP_N23c[1] - 26 * Math.min(1, t / .05) * (1 - u)], spot, u); s.elbow = mid_N23c(s.elbow, near, u); s.down = u > .25; s.dy = 22 * u; if (i === 3) s.size -= .4 * u;
    return s;
  }
  s.hit = t - LAND_N23c; s.spot = i;
  if (i < 3) s.marks[i] = 1;
  const back = e(a, 0, .32);
  s.hand = mid_N23c(spot, flick, back); s.elbow = mid_N23c(near, [982, 380], back); s.down = a < .1; s.dy = 22 * (1 - back); if (i === 3) s.size -= .4 * (1 - back); s.tilt = -12 * back;
  s.head = [0, 10 * Math.exp(-6 * s.hit) * Math.sin(s.hit * 26), 0, 1];
  s.face = a < .1 ? 'hit' : 'glee';
  if (a < .36) return s;
  // up it goes, over and in, in one bite
  const b = a - .36, into = b / .34;
  s.tart = false;
  s.hand = mid_N23c([flick[0], flick[1] - 40 * Math.sin(Math.PI * Math.min(1, b / .2))], UP_N23c, e(b, .2, .55)); s.elbow = [982, 338]; s.tilt = 4;
  if (into < 1) { const p = arc_N23c([flick[0], flick[1] - 30], MOUTH_N23c, into, 130); s.fly.push({ x: p[0], y: p[1], r: -400 * into, k: 1.5 - .25 * into }); }
  const c = b - .34;
  s.face = c < 0 ? (b > .08 ? 'open' : 'glee') : c < .06 ? 'open' : c < .72 ? `chew${Math.floor(c * 9) % 2 ? 'B' : 'A'}` : c < .9 ? 'gulp' : 'glee';
  s.head = c > 0 && c < .72 ? [0, 4 * Math.sin(c * 28), 2 * Math.sin(c * 14), 1] : c > .72 && c < .9 ? [0, -10 * Math.sin(Math.PI * (c - .72) / .18), 0, 1] : [0, 0, c < 0 ? 5 * into : 0, 1];
  // and the next one, out of the pile, up over his head and into his hand
  const d = c - .1, top = HEAP_N23c[s.heap - 1];
  if (d > 0) {
    const grab = [top[0] + 30, top[1] - 46], throwAt = [128, 300];
    s.elbowL = mid_N23c(s.elbowL, [60, 478], e(d, .05, .3) * (1 - e(d, .5, .72)));
    s.left = d < .22 ? mid_N23c(LEFT_N23c, grab, e(d, 0, .22)) : d < .42 ? mid_N23c(grab, throwAt, e(d, .22, .42)) : mid_N23c(throwAt, LEFT_N23c, e(d, .5, .72));
    // (out and round, so that his elbow has room)
    s.left = [s.left[0] + 60 * Math.sin(Math.PI * e(d, .5, .72)), s.left[1]];
    if (d > .22) { s.heap--; s.leftTart = d < .42; }
    const fly = (d - .42) / .46;
    if (fly > 0 && fly < 1) { const p = arc_N23c([throwAt[0], throwAt[1] - 20], UP_N23c, fly, 190); s.fly.push({ x: p[0], y: p[1], r: 420 * fly, k: 1.5 }); }
    if (fly >= 1) { s.tart = true; const h = d - .88; s.hand = [UP_N23c[0], UP_N23c[1] + 22 * Math.exp(-7 * h) * Math.sin(h * 20)]; }
  }
  return s;
}
const SPLAT_END_N23c = 2.5;

// The first two taps: the next order. The second time Boots gets some of it.
function order1_N23c(t) {
  const s = splat_N23c(rest_N23c(0), t, 1);
  s.boots = s.hit > 0 && s.hit < .9 ? 'askWide' : 'ask';
  return s;
}
const NOSE_N23c = { lands: .62, lick: 1.75, done: 2.1, end: 2.6 };
function order2_N23c(t) {
  const s = splat_N23c(rest_N23c(1), t, 2), N = NOSE_N23c, B = BOOTS_N23c;
  s.boots = s.hit < 0 || t > N.done + .3 ? 'ask' : t < N.lands ? 'askWide' : t < N.lick ? 'nose' : t < N.done ? 'noseLick' : 'stand';
  if (s.hit > 0 && t < N.lands) { const u = s.hit / (N.lands - LAND_N23c), p = arc_N23c(SPOTS_N23c[2], [B.x, B.y - 124 * B.k], u, 240); s.fly.push({ x: p[0], y: p[1], r: 0, k: 2.2, blob: true }); }
  return s;
}
// The third: Boots leans over to have a look, and now HE is the next in the row.
const BOOTS3_N23c = { stands: .74, splat: .86, hold: .5, down: 2.15, us: 2.95, blink: 3.3, end: 3.9 };
function boots3_N23c(t) {
  const B = BOOTS3_N23c, s = rest_N23c(2);
  if (t < B.splat) {
    s.face = 'hum'; s.head = [5 * Math.sin(t * 9), 0, 5 * Math.sin(t * 9), 1]; s.hand = [UP_N23c[0], UP_N23c[1] + 7 * Math.sin(t * 18)];
  } else splat_N23c(s, t - B.splat, 3, B.hold);
  const lift = B.splat + LAND_N23c + B.hold;
  s.boots = t < .1 ? 'ask' : t < B.stands ? 'lean' : t < B.splat + LAND_N23c ? 'stand' : t < lift ? 'pat' : t < B.down ? 'seal' : t < B.us ? 'sealDown' : t > B.blink && t < B.blink + .14 ? 'sealBlink' : 'sealUs';
  if (s.hit > 0) s.lean = 5 * Math.sin(Math.PI * Math.min(1, s.hit / .3)) * Math.exp(-2 * s.hit);
  return s;
}
// The fourth: Boots licks his tummy. It is delicious. So the ogre licks
// everything there is, and Boots, and starts again at the beginning.
const LICK_N23c = { clean: 1.25, aha: 1.2, lean: 1.65, out: 2, sweep: 2.15, boots: 3.1, off: 3.4, up: 3.65, refill: 3.8, splat: 4.3 };
LICK_N23c.end = LICK_N23c.splat + SPLAT_END_N23c;
function lick_N23c(t) {
  const e = ease_N24, L = LICK_N23c, s = rest_N23c(3);
  const wet = Math.floor(t * 7) % 2;
  s.boots = t < .15 ? 'sealDown' : t < .7 ? (wet ? 'lick2' : 'lick1') : t < L.clean ? (wet ? 'lick4' : 'lick3') : t < 2.5 ? 'yum' : t < L.boots ? 'eek' : t < L.off + .15 ? 'slurped' : t < L.splat + LAND_N23c + .1 ? 'quiff' : 'ask';
  s.marks = [1, 1, 1];
  // a fresh lot of tarts, from somewhere outside the picture
  const more = t - L.refill;
  if (more > 0) for (let i = 0; i < 4; i++) { const u = (more - i * .09) / .34, to = HEAP_N23c[4 + i]; if (u >= 1) s.heap = 5 + i; else if (u > 0) { const p = arc_N23c([-80, 560], [to[0], to[1] - 30], u, 90); s.fly.push({ x: p[0], y: p[1], r: -200 * (1 - u), k: 1.7 }); } }
  if (more > 0) s.left = mid_N23c(LEFT_N23c, [10, 510], Math.sin(Math.PI * Math.min(1, more / .7)));
  if (t > L.splat) {
    s.marks = [0, 0, 0];
    return splat_N23c(s, t - L.splat, 0);
  }
  s.face = t < .45 ? 'glee' : t < L.aha ? 'lookR' : t < L.lean ? 'aha' : t < L.up ? 'lick0' : 'glee';
  const low = e(t, L.lean, L.out) * (1 - e(t, L.off + .05, L.up));
  if (low > 0) {
    // across they all go, left to right, and then up, and Boots is in the way
    const go = e(t, L.sweep, L.boots), x = 300 + 690 * go, flip = e(t, L.boots - .02, L.boots + .22), side = -100 + 230 * go;
    s.dy = 64 * low; s.head = [side * low / OGRE_N23c.k, 58 * low, (go - .5) * -10 * low, 1 + .12 * low];
    s.face = t > L.sweep + .5 ? 'lick1' : 'lick0';
    const k = OGRE_N23c.k * s.head[3], mouth = [OGRE_N23c.x + s.head[0] * OGRE_N23c.k, OGRE_N23c.y + s.dy + (s.head[1] - 470) * OGRE_N23c.k + 52 * k];
    const out = e(t, L.out - .12, L.sweep) * (1 - e(t, L.off, L.off + .2));
    let tip = [x, 688 + 10 * Math.sin(t * 30)];
    if (flip > 0) tip = [990 + 92 * Math.min(1, flip * 1.6), 688 - 230 * flip * flip];
    if (out > .03) s.tongue = { mouth, tip: mid_N23c([mouth[0], mouth[1] + 30], tip, out), over: flip * out };
    s.marks = ORDERS_N23c.map(([, ox]) => t > L.sweep && x > ox - 10 ? (x > ox + 240 || t > L.off ? 0 : 2) : 1);
  }
  if (t > L.off) s.marks = [0, 0, 0];
  return s;
}

// Puts the picture into the state s.
function pose_N23c(pg, s) {
  const q = c => pg.querySelector(`.${c}N23c`), O = OGRE_N23c;
  const put = (c, key, draw) => { const el = q(c); if (el.dataset.now !== key) { el.dataset.now = key; el.innerHTML = draw(); } };
  const tr = (el, v) => { if (v) el.setAttribute('transform', v); else el.removeAttribute('transform'); };
  if (!q('body')) return;
  tr(q('body'), s.dy ? `translate(0,${f(s.dy)})` : '');
  put('head', s.face, () => face_N23c(s.face));
  tr(q('head'), `translate(${f(O.x + s.head[0] * O.k)},${f(O.y + s.dy + (s.head[1] - 470) * O.k)}) rotate(${f(s.head[2])}) scale(${f(O.k * s.head[3] * 100) / 100})`);
  q('arms').innerHTML = arms_N23c(s);
  q('tongue').innerHTML = s.tongue ? tongue_N23c(s.tongue.mouth, s.tongue.tip, s.tongue.over) : '';
  s.marks.forEach((m, i) => put('paper' + i, String(m), () => order_N23c(i, m)));
  put('cat', s.boots, () => cat_N23c(s.boots));
  put('heap', String(s.heap), () => HEAP_N23c.slice(0, s.heap).map(([x, y], i) => g(`translate(${x},${y})`, `<g class="hopN23c" data-h="${40 + i * 13}" data-r="${i % 2 ? 9 : -9}">${fineLines(tartSide_N23c(), 1)}</g>`)).join(''));
  // the bang: the table jumps, and everything on it jumps higher
  const J = s.hit, hop = (h, T) => J <= 0 ? 0 : J < T ? 4 * h * (J / T) * (1 - J / T) : J < T * 1.5 ? h * ((J - T) / (T * .5)) * (1 - (J - T) / (T * .5)) : 0;
  const jump = J > 0 && J < .9 ? `translate(0,${f(14 * Math.exp(-5 * J) * Math.cos(J * 34))})` : '';
  tr(q('table'), jump); tr(q('near'), jump);
  pg.querySelectorAll('.hopN23c').forEach(el => { const h = +el.dataset.h, T = .3 + h / 500, y = hop(h, T); tr(el, y ? `translate(0,${f(-y)}) rotate(${f(J < T ? +el.dataset.r * Math.sin(J / T * Math.PI * 2) : 0)})` : ''); });
  ORDERS_N23c.forEach((o, i) => { const y = i === s.spot && J > 0 && J < .5 ? 0 : hop(20, .34); tr(q('order' + i), y ? `translate(0,${f(-y)}) rotate(${f((i - 1 || .6) * y * .12)})` : ''); });
  const by = s.spot === 3 ? 0 : hop(26, .36);
  tr(q('cat'), by || s.lean ? `translate(0,${f(-by)}) rotate(${f(s.lean)})` : '');
  // jam, everywhere
  let jam = '';
  if (J > 0 && J < .95) {
    const [x, y] = SPOTS_N23c[s.spot], u = Math.min(1, J / .12), gone = Math.max(0, Math.min(1, (J - .16) / .2));
    if (gone < 1) jam += g(`translate(${x},${y}) scale(${f((.5 + 1.1 * u) * (1 - gone) * 100) / 100},${f((.4 + .85 * u) * (1 - gone) * 100) / 100})`, pth('M-60 0 L-112 -26 L-66 -30 L-84 -74 L-40 -50 L-24 -104 L0 -56 L30 -100 L38 -50 L86 -70 L64 -28 L114 -18 L66 6 L100 42 L50 34 L40 74 L8 44 L-22 78 L-36 38 L-90 48Z', JAM_O4, 3, JAM_DARK_O4) + pth('M-40 -16 L-70 -44 M-10 -38 L-18 -74 M26 -36 L50 -66 M44 -6 L82 -12', 'none', 5, JAM_LIGHT_O4));
    for (let i = 0; i < 18; i++) {
      const a = -Math.PI * (.08 + .84 * ((i * 7) % 18) / 17), v = 420 + (i * 131) % 380, X = x + Math.cos(a) * v * J, Yy = y + Math.sin(a) * v * J + 900 * J * J, r = (5 + (i * 5) % 9) * (1 - .5 * J);
      if (Yy < y + 90) jam += circ(X, Yy, r, JAM_O4, 1.8, JAM_DARK_O4) + circ(X - r * .3, Yy - r * .3, r * .28, '#e88a9c', 0, 'none');
    }
  }
  q('splash').innerHTML = jam;
  q('fly').innerHTML = s.fly.map(p => p.blob ? blob_N23c(p.x, p.y, p.k) : g(`translate(${f(p.x)},${f(p.y)}) rotate(${f(p.r)}) scale(1,${f(.62 + .38 * Math.abs(Math.cos(p.r / 60)))})`, tart_N23c(34 * p.k))).join('');
}

// A word as big as the noise, and as red as the jam.
function shout_N23c(c, x, y, word, size, at) {
  c.later(() => { c.pop(x, y, word, size); const p = c.svg.lastElementChild; p.setAttribute('fill', JAM_O4); p.style.animationDuration = '1.25s'; }, at * 1000);
}
const SCENES_N23c = [
  { secs: SPLAT_END_N23c, at: order1_N23c, still: .5, words: [[600, 480, 'SPLAT!', 170, LAND_N23c], [330, 190, 'gulp!', 70, 1.72]] },
  { secs: NOSE_N23c.end, at: order2_N23c, still: .72, words: [[560, 480, 'SPLAT!', 170, LAND_N23c], [330, 190, 'gulp!', 70, 1.72], [1060, 370, 'plip!', 54, NOSE_N23c.lands]] },
  { secs: BOOTS3_N23c.end, at: boots3_N23c, still: 3.7, words: [[1000, 760, 'hmm?', 46, .25], [300, 190, 'la la la…', 54, .1], [560, 480, 'SPLAT!', 170, BOOTS3_N23c.splat + LAND_N23c]] },
  { secs: LICK_N23c.end, at: lick_N23c, still: 2.6, words: [[1070, 400, 'lick, lick!', 48, .2], [330, 190, 'Ooh!', 84, LICK_N23c.aha], [590, 792, 'SLUUURRRP!', 102, LICK_N23c.sweep + .1], [620, 480, 'SPLAT!', 170, LICK_N23c.splat + LAND_N23c]] }
];
function tapSplat_N23c(c) {
  const pg = c.pg;
  if (pg.playing_N24) return;
  const n = pg.taps_N23c || 0, S = SCENES_N23c[n], next = (n + 1) % 4;
  play_N24(pg, S.secs, t => pose_N23c(pg, S.at(t)), () => { pg.taps_N23c = next; pose_N23c(pg, rest_N23c(next)); }, S.still);
  if (reduceMotion.matches) { const [x, y, w, size] = S.words.find(q => q[3] > 100); shout_N23c(c, x, y, w, size, 0); return; }
  S.words.forEach(([x, y, w, size, at]) => size > 100 ? shout_N23c(c, x, y, w, size, at) : c.pop(x, y, w, size, at * 1000));
}

/* ---------- beside the words ----------
   Did Mum really say it? A sister with wonderful news, a small boy who is not
   quite sure, and the one person who knows. Tap, and he goes and asks her.
   One time it was not true, and the next time it was: you can't tell by
   looking, and you can always ask. */
const V_N23c = { floor: 404, boy: 212, mum: 498, by: 400 };
function cake_N23c() {
  return ell(0, 2, 40, 6, '#e8ddc2', 2.2) + pth('M-31 0 L-31 -27 Q0 -36 31 -27 L31 0 Q0 7 -31 0Z', '#d9a05a', 2.4) + pth('M-32 -24 C-32 -37 32 -37 32 -24 C30 -15 24 -15 21 -22 C18 -11 10 -11 7 -20 C3 -12 -5 -12 -8 -20 C-11 -12 -19 -12 -22 -21 C-25 -15 -31 -16 -32 -24Z', '#fbf0e4', 2.2) +
    [-14, 0, 14].map(x => rct(x - 2, -48, 4, 15, '#c0504a', 1.4) + pth(`M${x} -49 c-4 -4 -1 -8 0 -11 c1 3 4 7 0 11Z`, '#ffcf5a', 1.3)).join('');
}
function porridge_N23c() {
  return pth('M-30 -20 C-28 2 -16 6 0 6 C16 6 28 2 30 -20Z', '#8a6a9c', 2.4) + ell(0, -20, 30, 7, '#f0e2bd', 2.2) + [-12, 2, 15].map((x, i) => pth(`M${x} ${-30 - i % 2 * 3} c-5 -6 5 -9 0 -16`, 'none', 2.6, '#a39a86')).join('');
}
// A speech bubble from x0, y0 to x1, y1, its point at [px, py], coming out of its foot.
function says_N23c(x0, y0, x1, y1, at, [px, py]) {
  return pth(`M${x0 + 16} ${y0} L${x1 - 16} ${y0} Q${x1} ${y0} ${x1} ${y0 + 16} L${x1} ${y1 - 16} Q${x1} ${y1} ${x1 - 16} ${y1} L${at + 13} ${y1} L${px} ${py} L${at - 11} ${y1} L${x0 + 16} ${y1} Q${x0} ${y1} ${x0} ${y1 - 16} L${x0} ${y0 + 16} Q${x0} ${y0} ${x0 + 16} ${y0}Z`, '#fffaf0', 2.4, SEPIA);
}
function vAsk_N23c() {
  const V = V_N23c, F = V.floor, who = (sp, k, o) => g(`scale(${k})`, fineLines(person(sp, o), 1.1)), hide = (cls, s, on) => `<g class="${cls}N23c"${on ? '' : ' visibility="hidden"'}>${s}</g>`;
  let s = vigSheet('Did Mum Really Say It?', 2331, 34) + rct(34, 92, 532, 380, 'transparent', 0, 'none');
  s += pth(`M44 ${F} H556`, 'none', 2.6, SEPIA);
  // the news
  s += says_N23c(40, 96, 300, 192, 92, [100, 222]) + note(56, 138, '“Mum said cake', 25) + note(56, 170, 'for breakfast!”', 25) + g('translate(256,172) scale(.86)', cake_N23c());
  // the way to find out
  s += `<g class="wayN23c">` + pth(`M262 346 C310 328 350 328 404 342`, 'none', 4, '#b5342a', { 'stroke-dasharray': '11 8' }) + pth('M396 328 L414 345 L391 354Z', '#b5342a', 1.6, '#b5342a') + note(332, 312, 'Go and ask!', 28, 'middle') + '</g>';
  const girl = mouth => who(FIELD_GIRL, .98, { arms: { L: 'down', R: 'gesture' }, face: mouth });
  s += g(`translate(96,${F})`, hide('girl', girl({ eyes: 'open', look: 1, mouth: 'talk' }), true) + hide('girlOops', girl({ eyes: 'open', look: 1, brows: 'worried', mouth: 'small' })) + hide('girlYes', who(FIELD_GIRL, .98, { arms: { L: 'up', R: 'up' }, face: { eyes: 'closed', mouth: 'grin' } })));
  const mum = (face, L) => who(FIELD_WIFE, .94, { arms: { L: L || 'hip', R: 'hip' }, face });
  s += g(`translate(${V.mum},${F})`, hide('mum', mum({ eyes: 'open', look: -1, mouth: 'smile' }), true) + hide('mumSays', mum({ eyes: 'open', look: -1, lookDown: true, mouth: 'talk' }, 'gesture')));
  const boy = (arms, face) => who(FIELD_BOY, 1, { arms, face });
  s += `<g class="boyN23c" transform="translate(${V.boy},${F})">${hide('boyHm', boy({ L: 'hip', R: 'chinN23c' }, { eyes: 'up', brows: 'puzzled', mouth: 'puzzled' }), true) + hide('boyAsks', boy({ L: 'down', R: 'gesture' }, { eyes: 'up', mouth: 'talk' })) + hide('boyYes', boy({ L: 'up', R: 'up' }, { eyes: 'closed', mouth: 'grin' }))}</g>`;
  // what she says: nobody knows, until he asks her
  s += hide('dunno', says_N23c(346, 96, 428, 168, 408, [462, 196]).replace('<path ', '<path stroke-dasharray="8 6" ') + `<text x="387" y="150" font-family="${HAND}" font-size="50" font-weight="bold" fill="#b5342a" text-anchor="middle">?</text>`, true);
  s += hide('no', says_N23c(310, 92, 562, 152, 440, [470, 176]) + note(322, 131, '“No! Porridge!”', 25) + g('translate(527,141) scale(.84)', porridge_N23c()));
  s += hide('yes', says_N23c(310, 92, 562, 152, 440, [470, 176]) + note(324, 131, '“Yes! Birthday', 25) + note(478, 131, 'cake!”', 25));
  return `<g data-tap="askN23c">${s + note(300, 448, 'Only Mum knows what Mum said.', 29, 'middle')}</g>`;
}
// A finger to his chin.
EXTRA_POSES.chinN23c = ({ sx, sy, side, H, r, headCY }) => [[sx + side * H * .09, sy + H * .1], [side * r * .3, headCY + r * .98]];
const ASK_N23c = { there: .85, asks: 1, says: 1.7, back: 3.7, end: 4.5 };
function poseAsk_N23c(el, t, yes) {
  const V = V_N23c, A = ASK_N23c, e = ease_N24, see = (c, on) => el.querySelector(`.${c}N23c`).setAttribute('visibility', on ? 'visible' : 'hidden');
  const there = e(t, .05, A.there) * (1 - e(t, A.back, A.end - .05)), walks = (t > .05 && t < A.there) || (t > A.back && t < A.end), told = t > A.says && t < A.back;
  const hop = walks ? 9 * Math.abs(Math.sin(t * 13)) : told && yes ? 16 * Math.abs(Math.sin((t - A.says) * 8)) : 0;
  el.querySelector('.boyN23c').setAttribute('transform', `translate(${f(V.boy + (V.by - V.boy) * there)},${f(V.floor - hop)}) rotate(${walks ? f(5 * Math.sin(t * 13)) : 0})`);
  see('boyHm', t < .05 || t >= A.end || (told && !yes)); see('boyAsks', (t >= .05 && t <= A.says) || (t >= A.back && t < A.end)); see('boyYes', told && yes);
  see('way', t < .15 || t >= A.end);
  see('girl', !told); see('girlOops', told && !yes); see('girlYes', told && yes);
  see('mum', !told); see('mumSays', told); see('dunno', !told); see('no', told && !yes); see('yes', told && yes);
}
function tapAsk_N23c(c) {
  const el = c.el;
  if (el.playing_N24) return;
  const yes = el.times_N23c = !(el.times_N23c === undefined ? true : el.times_N23c);
  play_N24(el, ASK_N23c.end, t => poseAsk_N23c(el, t, yes), () => poseAsk_N23c(el, 99, yes), 2.5);
  if (!reduceMotion.matches) c.pop(264, 292, 'Did you, Mum?', 28, ASK_N23c.asks * 1000);
}

/* ---------- the corner ----------
   He has written an order of his own. It says: fish. Tap: he seals it, with a
   jammy paw, and looks at us. By order of the cat! */
const paw_N23c = (x, y, k) => g(`translate(${x},${y}) scale(${k})`, ell(0, 3, 6, 5, JAM_O4, 0, 'none') + [[-7, -3], [-2.6, -7], [2.6, -7], [7, -3]].map(([a, b]) => ell(a, b, 2.4, 3, JAM_O4, 0, 'none')).join(''));
Object.assign(CORNER_LIFE, {
  h23c: { h: 112, says: ['Boots said so!', 'By order!', 'More fish!'], draw: () => {
    const face = o => cbHHead(2, -76, 21, o), jammy = (x, y) => circ(x, y, 6.2, JAM_O4, 2, JAM_DARK_O4) + circ(x - 2, y - 2, 1.5, '#e88a9c', 0, 'none');
    return cbBooted20on(cbTail()) + rdDo('cbH23cLook', face({ look: [-.7, .8] })) + rdDo('cbH23cSmug', face({ eyes: 'smug' })) +
      rdAt(-30, -24, 'cbH23cPaper', g('rotate(-7 -30 -24)', pth('M-52 -50 L-10 -51 L-9 3 L-53 2Z', '#f6ead0', 2.4) + pth('M-46 -43 H-17', 'none', 2.6, SEPIA) +
        pth('M-45 -28 C-39 -38 -26 -37 -21 -29 L-14 -36 L-14 -20 L-21 -27 C-26 -19 -39 -18 -45 -28Z', '#8fb4c6', 2) + circ(-38, -30, 1.7, INK, 0, 'none') + rdDo('cbH23cPrint', paw_N23c(-31, -9, 1.05)))) +
      rdArm([-13, -50], [-30, -60], [-46, -47]) +
      rdDo('cbH23cUp', rdAt(15, -50, 'cbH23cWave', limb('M14 -50 Q40 -44 40 -70', 7, CAT.fur) + jammy(40, -73))) + rdDo('cbH23cDown', limb('M14 -50 Q16 -24 -22 -14', 7, CAT.fur) + jammy(-28, -12)); } }
});

const NOTE_N23c = 'Down at the table top of the long room, behind a pile of jam tarts. Three orders lie in a row, large enough to read, and the ogre, as big as the room, grins over them with a jam tart held up in his enormous hand and the old lord’s little quill behind his ear. Boots stands at the end of the row, and asks. Each tap is one SPLAT: down comes the tart, the table and everything on it jumps, jam flies, and there is the mark of a crown and a pie; then he throws the tart into his mouth, one bite, and tosses himself another out of the pile. First the coins; then the trees, and a blob of jam lands on Boots’s nose; then Boots leans over to look, and SPLAT, it is Boots who has the seal, on his tummy, and he looks at it, and he looks at us. Last of all Boots licks it off, and it is so good that the ogre licks all the orders clean with one enormous tongue, and Boots as well, whose fur stands straight up; and with the next SPLAT it begins again. Beside it, did Mum really say it: a sister says Mum said cake for breakfast, and her small brother wonders; tap, and he goes and asks the one person who knows. The first time it is porridge, and the next time it is birthday cake.';
