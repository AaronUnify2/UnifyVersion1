/* =====================================================================
   PAGE 23b · the king said it!
   “Nobody does what an ogre says,” said the ogre. “But everybody does what
   the king says. So I just say the king said it!” He shows Boots how it is
   done, as a play in three acts, one for each tap. The picture as it stands is
   the end of Act Two: the ogre dressed up as the king.
     One: the costume is off, and he bellows as himself, CUT THEM DOWN! The
          woodcutters outside the window drop everything and run.
     Two: hmm. Down he goes behind the table, the tablecloth goes after him
          (Boots and his mug stay exactly where they were), all sorts of things
          fly out, and up he comes: a pie-crust crown, a beard of pillow
          stuffing, and the tablecloth for a robe. The king said! And back they
          come, and bow, and start to chop.
     Three: he laughs till his beard slips, something tickles his nose, and he
          sneezes the whole beard on to Boots, who is not amused.
   Everything that moves is drawn from one list of what is where at each moment
   (see LOOK_N23b), so every act ends exactly in the picture it should.
   ===================================================================== */

/* ---------- where things are ---------- */
const OGRE_N23b = { x: 752, y: 804, k: 1.2 };     // his feet would be here; the table hides them
const BOOTS_N23b = { x: 168, y: 690, k: 2.2 };    // he stands on the table
const TOP_N23b = 640, EDGE_N23b = 708;            // the back and the front edge of the table top
const inPic_N23b = (x, y) => [OGRE_N23b.x + x * OGRE_N23b.k, OGRE_N23b.y + y * OGRE_N23b.k];
const mix_N23b = (a, b, u) => Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * u) : a + (b - a) * u;

/* ---------- his costume ---------- */
// A lump of pillow stuffing: soft white rolls with one line round the outside.
function fluff_N23b(list, line = 2.6) {
  return list.map(([x, y, r]) => circ(x, y, r + line, INK, 0, 'none')).join('') + list.map(([x, y, r]) => circ(x, y, r, '#fdfbf5', 0, 'none')).join('') +
    list.map(([x, y, r], i) => i % 3 === 2 ? '' : pth(`M${f(x - r * .45)} ${f(y + r * .2)} q${f(r * .3)} ${f(-r * .55)} ${f(r * .85)} ${f(-r * .1)}`, 'none', 2, '#cfc8b8')).join('');
}
// The beard. Measured from the middle of his head, as everything on it is. It
// leaves room for his mouth. A bit of the stripy pillow still hangs from it.
const BEARD_N23b = [[-77, 24, 19], [77, 24, 19], [-82, 54, 24], [82, 54, 24], [-68, 92, 28], [68, 92, 28], [-38, 110, 31], [38, 110, 31], [0, 105, 33], [-44, 154, 29], [44, 152, 29], [0, 158, 36], [-22, 200, 27], [24, 196, 27], [2, 226, 21], [10, 250, 11]];
function beard_N23b(strings) {
  let s = strings ? pth('M-88 18 C-104 2 -112 -22 -98 -34 M88 18 C104 2 112 -22 98 -34', 'none', 3.4, '#a8703a') : '';
  s += g('translate(58,176) rotate(-18)', pth('M-26 -16 L24 -18 L30 12 L16 20 L8 13 L-4 22 L-14 14 L-26 20Z', '#e9eef2', 2.4) + pth('M-15 -15 L-14 13 M-3 -16 L-3 19 M9 -16 L9 13 M20 -17 L22 14', 'none', 3.4, '#5f83a8'));
  return s + fluff_N23b(BEARD_N23b);
}
// The crown: the crust off a pie, cut in points, with a cherry on each. His
// own small hat sits inside it, where it always is.
function crown_N23b() {
  let s = pth('M-50 -70 L-59 -116 L-35 -98 L-23 -128 L1 -101 L25 -129 L38 -98 L61 -116 L52 -70 Q0 -54 -50 -70Z', '#dfa44c', 3) + pth('M-44 -84 Q0 -69 46 -84', 'none', 3, '#b8752a') + pth('M-26 -92 l5 9 M0 -88 l0 10 M27 -92 l-5 9', 'none', 3, '#7d4a1a') + pth('M-50 -104 L-46 -86', 'none', 4, 'rgba(255,240,200,.75)');
  let rim = 'M-56 -72';
  for (let i = 0; i < 9; i++) rim += ` q6.3 ${f(13 - Math.abs(i - 4) * .4)} 12.6 ${f((4 - i) * .9)}`;
  s += pth(rim + ' Q0 -66 -56 -72Z', '#c98833', 2.6);
  for (const [x, y] of [[-59, -118], [-23, -131], [25, -132], [61, -118]]) s += circ(x, y, 7.5, '#b3202e', 2.2) + circ(x - 2.4, y - 2.6, 2, '#f2a0a0', 0, 'none');
  return s;
}
// The robe is the old lord's red carpet off the table, and round his shoulders
// is the spotty rug, with its fringe.
const CARPET_N23b = '#9c2f35';
function robeBack_N23b() {
  return pth('M-140 -424 C-232 -404 -284 -250 -296 -96 L296 -96 C284 -250 232 -404 140 -424Z', '#7f232b', 3) + pth('M-262 -250 q-18 70 -22 150 M262 -250 q18 70 22 150', 'none', 2.4, '#561319');
}
function robe_N23b() {
  let s = '';
  for (const k of [-1, 1]) {
    s += pth(`M${k * 50} -428 C${k * 112} -430 ${k * 148} -422 ${k * 160} -400 C${k * 218} -346 ${k * 228} -268 ${k * 208} -190 L${k * 212} -96 L${k * 98} -96 C${k * 112} -200 ${k * 108} -310 ${k * 50} -428Z`, CARPET_N23b, 3);
    s += pth(`M${k * 66} -414 C${k * 122} -310 ${k * 126} -200 ${k * 112} -96`, 'none', 6, '#e0b04a');
    for (const [x, y, c] of [[150, -262, 0], [158, -196, 1], [156, -328, 1]]) s += pth(`M${k * (x - 18)} ${y} L${k * x} ${y - 15} L${k * (x + 18)} ${y} L${k * x} ${y + 15}Z`, c ? '#2f5a7a' : '#e9d9a8', 2);
  }
  return s;
}
function rug_N23b() {
  let s = '', fringe = '';
  const low = x => -338 + 26 * Math.cos(x / 176 * Math.PI * .5) + 6 * Math.sin(x / 19);
  for (let x = -168; x <= 168; x += 10.5) fringe += `M${f(x)} ${f(low(x) - 2)} l${f(x / 40)} 15 `;
  s += pth(fringe, 'none', 6.6, INK) + pth(fringe, 'none', 3, '#e6dcc2');
  let d = 'M-70 -440 C-128 -446 -170 -424 -182 -384 C-188 -366 -186 -350 -178 ' + f(low(-176));
  for (let x = -166; x <= 176; x += 14) d += ` L${x} ${f(low(x))}`;
  s += pth(d + ' C186 -350 188 -366 182 -384 C170 -424 128 -446 70 -440 Q0 -396 -70 -440Z', '#fbf6ea', 3);
  for (const [x, y, a] of [[-150, -392, 24], [-112, -408, 10], [-158, -356, 14], [-118, -364, 6], [-84, -334, 0], [150, -392, -24], [112, -408, -10], [158, -356, -14], [118, -364, -6], [84, -334, 0], [-134, -332, 8], [134, -332, -8]]) s += g(`translate(${x},${y}) rotate(${a})`, pth('M0 -9 C-5 -2 -5 6 -2 11 M0 -9 C5 -2 5 6 2 11 M0 -6 L0 9', 'none', 3, INK));
  // held on with clothes pegs
  for (const k of [-1, 1]) s += g(`translate(${k * 64},-424) rotate(${k * 34})`, rct(-6, -22, 12, 38, '#c99a5b', 2.4, INK, { rx: 3 }) + ln(0, 0, 0, 15, '#6b431d', 2) + rct(-8, -8, 16, 5, '#9aa3aa', 1.6));
  return s;
}

/* ---------- the ogre ---------- */
// The faces he pulls. cross-eyed: looking at the end of his own nose.
const FACES_N23b = {
  king: { eyes: 'side', look: -1, down: 2, mouth: 'small' }, kingSay: { eyes: 'closed', mouth: 'small' }, kingOh: { eyes: 'side', look: -1, down: 2, mouth: 'boast' },
  kingPeekL: { eyes: 'side', look: -1, down: 0, mouth: 'flat' }, kingPeekR: { eyes: 'side', look: 1, down: 0, mouth: 'flat' },
  laugh: { eyes: 'closed', mouth: 'roar' }, tickle: { cross: true, eyes: 'wide', mouth: 'small' }, ahh: { eyes: 'closed', mouth: 'small' }, ahhh: { eyes: 'closed', mouth: 'boast' }, choo: { eyes: 'cross', shut: true, mouth: 'roar' },
  oops: { eyes: 'wide', mouth: 'small' }, oopsL: { eyes: 'side', look: -1, down: 3, mouth: 'flat' }, tee: { eyes: 'closed', mouth: 'boast' },
  ogre: { eyes: 'side', look: -1, down: 2, mouth: 'smirk' }, breath: { eyes: 'closed', mouth: 'small' }, roar: { eyes: 'cross', mouth: 'roar' }, huh: { eyes: 'wide', mouth: 'flat' }, away: { eyes: 'side', look: -1, down: 4, mouth: 'flat' },
  hmm: { eyes: 'open', up: -1, mouth: 'flat', crumbs: false }, hmmR: { eyes: 'open', up: 1, mouth: 'flat', crumbs: false }, aha: { eyes: 'wide', mouth: 'boast' }
};
const KEPT_N23b = {};
const once_N23b = (key, make) => KEPT_N23b[key] || (KEPT_N23b[key] = fineLines(make(), .85));
function face_N23b(name, king) {
  return once_N23b(name + !!king, () => {
    const o = FACES_N23b[name];
    let s = o.up ? head_N24(king ? Object.assign({ noHat: true }, o) : o) : ogreHead(king ? Object.assign({ noHat: true }, o) : o);
    if (o.cross) for (const k of [-1, 1]) s = s.replace(circ(k * 25, -26, 4, INK, 0, 'none') + circ(k * 25 + 1.8, -28, 1.6, '#fff', 0, 'none'), circ(k * 25 - k * 8, -19, 4.6, INK, 0, 'none') + circ(k * 25 - k * 8 + 1.5, -21, 1.5, '#fff', 0, 'none'));
    // screwed up tight
    if (o.shut) for (const k of [-1, 1]) s += circ(k * 25, -25, 16, OGRE.skin, 0, 'none') + pth(`M${k * 40} -36 L${k * 14} -25 L${k * 40} -15`, 'none', 4.4) + pth(`M${k * 48} -46 Q${k * 26} -48 ${k * 8} -36`, 'none', 9, SELLER_INK);
    return s;
  });
}
// One finger up, and a paper doily round his wrist for a cuff: as royal as he
// can make it. side as for ogreHand.
const lace_N23b = () => [-30, -18, -6, 6, 18, 30].map(x => circ(x, 8 - Math.abs(x) * .1, 8.5, '#fdfbf5', 2.2)).join('') + rct(-33, -7, 66, 13, '#fdfbf5', 2.4, INK, { rx: 5 }) + pth('M-22 0 h.1 M-11 1 h.1 M0 1 h.1 M11 1 h.1 M22 0 h.1', 'none', 4, '#c9b892');
function daintyHand_N23b(x, y, side, tip = 0, lace) {
  const S = OGRE.skin, N = OGRE.nail;
  let s = limb(`M${f(x - side * 8)} ${f(y - 12)} L${f(x - side * (6 + tip))} ${f(y - 74)}`, 18, S) + ell(x - side * (6 + tip), y - 80, 6, 7, N, 1.3);
  s += circ(x, y, 30, S, 3) + circ(x - side * 7, y - 12, 12, S, 0, 'none') + circ(x + side * 16, y - 8, 9, S, 0, 'none');
  s += ell(x + side * 2, y - 9, 9, 13, S, 2.3, INK, { transform: `rotate(${side * 12} ${f(x + side * 2)} ${f(y - 9)})` }) + ell(x + side * 16, y - 2, 8.5, 12, S, 2.3, INK, { transform: `rotate(${side * 22} ${f(x + side * 16)} ${f(y - 2)})` }) + (lace ? g(`translate(${f(x + side * 9)},${f(y + 34)}) rotate(${side * 14})`, lace_N23b()) : '');
  return s + limb(`M${f(x - side * 24)} ${f(y + 6)} L${f(x)} ${f(y + 8)}`, 14, S);
}
// Where his arms go: [elbow, hand, what the hand is doing], for the arm on the
// right of the picture; the other is the same the other way round.
const ARMS_N23b = {
  dainty: [[252, -298], [214, -448], 'dainty'], claws: [[258, -424], [246, -548], 'claw'], table: [[236, -262], [192, -162], 'fist'],
  chin: [[228, -252], [48, -376], 'fist'], belly: [[240, -250], [92, -236], 'fist'], aha: [[250, -310], [216, -462], 'up'],
  hold: [[262, -232], [338, -302], 'hold'], low: [[262, 198], [338, 128], 'hold']
};
// An arm somewhere between one of those and another.
function arm_N23b(side, a, b, u, o = {}) {
  const A = ARMS_N23b[a], B = ARMS_N23b[b], e = mix_N23b(A[0], B[0], u), h = mix_N23b(A[1], B[1], u), kind = (u < .5 ? A : B)[2], E = [side * e[0], e[1]], H = [side * h[0], h[1]];
  const s = ogreArmAt(side, 'bare', [side * 142, -398], E, H);
  const hand = kind === 'dainty' || kind === 'up' ? daintyHand_N23b(H[0], H[1], side, o.wag || 0, kind === 'dainty') : ogreHand(H[0], H[1], side, kind === 'hold' ? 'bare' : kind);
  // (a raised arm goes into his coat without a seam)
  return s + (kind === 'claw' ? circ(side * 138, -396, 31, SELLER_PLUM, 0, 'none') : '') + hand;
}
// The notice, held up by its right-hand edge: the paper, then his fingers over it.
function notice_N23b(up, turn) {
  return g(`translate(236,${f(-386 + up)}) rotate(${f(turn)} 100 70)`, g('scale(.79)', once_N23b('notice', () => orderO4('trees'))) + [0, 1, 2, 3].map(i => limb(`M${102 - Math.abs(i - 1.4) * 2} ${56 + i * 17} L${78 - (i === 1 || i === 2 ? 5 : 0)} ${58 + i * 17}`, 15, OGRE.skin)).join(''));
}
// All of him, at one moment. q is the list of what is where: see LOOK_N23b.
function ogre_N23b(q) {
  const plain = once_N23b('body', () => { const s = ogre({ noLegs: true }); return s.slice(0, s.indexOf('<g class="ogrearm">')); });
  let s = (q.king ? once_N23b('robeBack', robeBack_N23b) : '') + plain + (q.king ? once_N23b('robe', robe_N23b) : '');
  const L = q.L, R = q.R;
  s += fineLines(arm_N23b(-1, L[0], L[1], L[2], { wag: q.wag }) + arm_N23b(1, R[0], R[1], R[2]), .85);
  if (q.king) s += once_N23b('rug', rug_N23b);
  // his head: nodding, his nose swelling, and whatever he has on it
  const [hx, hy, turn] = q.head;
  let h = face_N23b(q.face, q.king);
  if (q.nose > 1) h += g(`translate(0,4) scale(${f3N20(q.nose)})`, circ(0, 0, 21, '#c9776c', 3 / q.nose) + ell(-6, -8, 6, 4, 'rgba(255,255,255,.5)', 0, 'none'));
  if (q.king) {
    if (q.beard) h += g(`translate(${f(q.beard[0])},${f(q.beard[1])}) rotate(${f(q.beard[2])} 84 0)`, once_N23b(q.beard[2] ? 'beard' : 'beardOn', () => beard_N23b(!q.beard[2])) + (q.beard[2] ? '' : '')) + (q.beard[2] ? pth('M88 16 C104 2 112 -22 98 -34', 'none', 3, '#a8703a') : '');
    h += g(`translate(0,${f(-q.crown[0])}) rotate(${f(q.crown[1])} 0 -76)`, g('translate(3,-118) rotate(-7)', once_N23b('hat', () => sellerHatOnly(21))) + g('translate(0,-74) scale(.8) translate(0,74)', once_N23b('crown', crown_N23b)));
  }
  s += g(`translate(${f(hx)},${f(-470 + hy)}) rotate(${f(turn)} 0 62) translate(0,62) scale(${f3N20(q.big || 1)}) translate(0,-62)`, h);
  if (q.sink < 400 && q.king) s += notice_N23b(q.sink, q.flap);
  const [x, y, k] = [OGRE_N23b.x, OGRE_N23b.y, OGRE_N23b.k];
  return g(`translate(${f(x + q.at[0])},${f(y + q.at[1])}) rotate(${f(q.lean)}) scale(${f3N20(k * (2 - q.tall))},${f3N20(k * q.tall)})`, s);
}

/* ---------- Boots, the audience ---------- */
// His face. look: [x, y] each -1 to 1; lid: how far down his eyelids are (0 to
// 1, or 'shut', or 'tight'); ears: how far back; mouth: 'flat' | 'small' | his own.
function bootsFace_N23b(o) {
  const X = 0, Y = -127, R = 22, all = catHead(X, Y, R, 'closed').match(/<[^>]+>/g), nose = all.slice(10, -6), E = o.ears || 0;
  let s = [-1, 1].map((k, i) => g(`rotate(${k * E} ${f(X + k * R * .55)} ${f(Y - R * .5)})`, all[i * 2] + all[i * 2 + 1])).join('') + all.slice(4, 8).join('');
  for (const k of [-1, 1]) {
    const x = X + k * R * .4, y = Y - R * .12, r = R * .26 * (o.big ? 1.25 : 1);
    if (o.lid === 'shut') s += pth(`M${f(x - 5.4)} ${f(y + 1)} Q${f(x)} ${f(y + 5.4)} ${f(x + 5.4)} ${f(y + 1)}`, 'none', 2);
    else if (o.lid === 'tight') s += pth(`M${f(x + k * 5)} ${f(y - 4)} L${f(x - k * 4)} ${f(y)} L${f(x + k * 5)} ${f(y + 4)}`, 'none', 2);
    else {
      const [lx, ly] = o.look || [0, 0];
      s += ell(x, y, r, r * 1.02, '#a5d465', 1.5) + ell(x + lx * r * .46, y + ly * r * .44, r * .42, r * .58, INK, 0, 'none') + circ(x + lx * r * .46 + 1, y + ly * r * .44 - 1.8, 1, '#fff', 0, 'none');
      if (o.lid) { const c = y - r * 1.05 + o.lid * r * 1.5, w = r * 1.16; s += pth(`M${f(x - w)} ${f(c)} C${f(x - w)} ${f(y - r * 1.5)} ${f(x + w)} ${f(y - r * 1.5)} ${f(x + w)} ${f(c)}Z`, CAT.fur, 0, 'none') + ln(x - w, c, x + w, c, INK, 2); }
    }
  }
  const mouth = o.mouth === 'flat' ? pth(`M-5 ${Y + 10} L5 ${Y + 10}`, 'none', 1.8) : o.mouth === 'small' ? ell(0, Y + 11, 3, 3.4, '#7a2a24', 1.2) : '';
  s += (mouth ? nose[0] + mouth : nose.join('')) + all.slice(-6).join('');
  // the stuffing, when he has got it: a beard, eyebrows, and a bit on top
  if (o.fluff) {
    const top = fluff_N23b([[-9, Y - 21, 7], [1, Y - 25, 8.5], [10, Y - 21, 6.5]], 1.4), brow = fluff_N23b([[-12, Y - 12, 3.4], [-7, Y - 12.6, 3.4], [7, Y - 12.6, 3.4], [12, Y - 12, 3.4]], 1.1).replace(/<path[^>]*>/g, '');
    s += (o.fluff > 1 ? top + brow : '') + g(`translate(0,${Y - 4}) scale(.285)`, beard_N23b(false).replace(/stroke-width="[\d.]+"/g, 'stroke-width="6"').split(INK).join(INK));
    s += nose[0];
  }
  return s;
}
const BOOTFACE_N23b = {
  up: { look: [1, -.7], lid: .42, mouth: 'flat' },                 // looking up at the ogre
  us: { look: [0, .1], lid: .5, mouth: 'flat' },                   // and at us
  shut: { lid: 'shut', mouth: 'flat' }, brace: { lid: 'tight', ears: 62, mouth: 'flat' }, wary: { look: [1, -.7], lid: .2, ears: 34, mouth: 'small' },
  window: { look: [1, .1], lid: .3, mouth: 'flat' }, away: { look: [-1, -.2], lid: .2, mouth: 'flat' }, oh: { look: [0, 1], big: true, mouth: 'small' }, down: { look: [0, 1], lid: .4, mouth: 'flat' },
  help: { look: [.9, -.7], big: true, ears: 26, mouth: 'small' }, help2: { look: [-.9, 0], big: true, ears: 26, mouth: 'small' },
  white: { look: [0, .1], lid: .55, fluff: 2, mouth: 'flat' }, whiteShut: { lid: 'shut', fluff: 2, mouth: 'flat' }, whiteUp: { look: [1, -.7], lid: .5, fluff: 2, mouth: 'flat' }
};
function boots_N23b(q) {
  const body = once_N23b('boots', () => bootsUp('stand', { eyes: 'open' }).replace(catHead(0, -127, 22, 'open', false, undefined), '')), face = once_N23b('cat' + q.cat, () => bootsFace_N23b(BOOTFACE_N23b[q.cat]));
  const [x, y, k] = [BOOTS_N23b.x, BOOTS_N23b.y, BOOTS_N23b.k], [dx, dy, turn, nod] = q.boots;
  return ell(x, y + 6, 70 - dy * -.5, 9, 'rgba(30,15,8,.32)', 0, 'none') + g(`translate(${f(x + dx)},${f(y + dy)}) rotate(${f(turn)}) scale(${k})`, body + g(`rotate(${f(nod)} 0 -106)`, face));
}

/* ---------- out of the window ---------- */
// Each woodcutter: who, where his feet are, how big, and which way his tree is.
const CUTTERS_N23b = [
  { sp: WOODCUTTER2, x: 404, y: 292, k: .43, dir: -1, tree: [350, 286, 150] },
  { sp: CUTTER_THIN, x: 296, y: 424, k: .52, dir: -1, tree: [232, 416, 200] },
  { sp: CUTTER_BIG, x: 334, y: 634, k: .7, dir: 1, tree: [428, 630, 262] }
];
// One of them, his feet at 0,0, facing right. how: what he is doing; u: how far
// he has got with it, 0 to 1, or for running and walking the time in seconds.
function cutter_N23b(sp, how, u) {
  const H = sp.H, hip = H * .445, sh = hip + H * sp.torso;
  let o = { lean: 0, tilt: 0, feet: [[-15, -9], [17, -9]], hands: [[-30, -hip - 6], [34, -hip - 30]], face: { eyes: 'open', look: 1, mouth: 'flat' } }, y = -hip, tool = null, extra = '';
  if (how === 'chop') {
    // up over his shoulder, and down into the tree
    const a = mix_N23b([50, -sh - 50, -24], [62, -sh + 46, 78], u);
    o.hands = [[a[0] - 6, a[1] + 10], [a[0], a[1]]]; tool = a; o.lean = -6 + 18 * u; o.feet = [[-26, -9], [28, -9]]; o.face = { eyes: 'open', brows: 'cross', mouth: 'flat' };
  } else if (how === 'jump') {
    const k = Math.sin(u * Math.PI); y -= 60 * k; o.feet = [[-44, -60 * k - 12, -20], [46, -60 * k - 12, 20]]; o.hands = [[-58, y - H * .5], [58, y - H * .5]]; o.face = { eyes: 'wide', brows: 'shock', mouth: 'O' };
  } else if (how === 'run') {
    const a = u * 46, leg = b => [8 + Math.cos(b) * 46, -14 - Math.max(0, Math.sin(b)) * 44, Math.sin(b) * 40]; y -= 6 + Math.abs(Math.sin(a)) * 10; o.lean = 16; o.feet = [leg(a), leg(a + Math.PI)];
    o.hands = [[-30 + 12 * Math.sin(a * .6), -sh - 78], [72 + 12 * Math.cos(a * .6), -sh - 66]]; o.face = { eyes: 'wide', brows: 'shock', mouth: 'O' };
    // legs going round so fast that there seem to be six of them
    for (const d of [.9, 2, 4, 5.2]) { const p = leg(a + d); extra += limb(`M0 ${f(y)} L${f(p[0])} ${f(p[1])}`, 15, sp.pants).replace(/\/>/g, ' opacity=".35"/>') + ell(p[0] + 6, p[1] + 2, 15, 8, sp.shoes, 0, 'none', { opacity: .45 }); }
  } else if (how === 'walk') {
    const a = u * 11, leg = b => [Math.cos(b) * 30, -9 - Math.max(0, Math.sin(b)) * 24, Math.sin(b) * 16]; y -= Math.abs(Math.sin(a)) * 6; o.feet = [leg(a), leg(a + Math.PI)]; o.lean = 4; o.hands = [[-26 - 10 * Math.cos(a), -hip - 14], [26 + 10 * Math.cos(a), -hip - 14]]; o.face = { eyes: 'open', look: 1, brows: 'worried', mouth: 'flat' };
  } else if (how === 'bow') {
    o.lean = 68 * u; o.tilt = 84 * u; y += 6 * u; const r = o.lean * Math.PI / 180; o.hands = [[-30 - 8 * u, -hip - 8 - 22 * u], [20 + 26 * Math.sin(r), -hip - 24]]; o.face = { eyes: u > .4 ? 'closed' : 'open', mouth: 'smile' };
  } else if (how === 'axe') { tool = [36, -hip - 34, 12]; o.face = { eyes: 'open', look: 1, mouth: 'smile' }; }
  const t = figN20(sp, { x: 0, y, k: 1, lean: o.lean, tilt: o.tilt, dir: 1, feet: o.feet, hands: o.hands, face: o.face });
  return extra + t.body + (tool ? g(`translate(${f(tool[0])},${f(tool[1])}) rotate(${f(tool[2])}) scale(1.5)`, axe(0)) : '') + t.hands;
}
// The three of them and their trees. q.out: for each, [what, how far, sideways, axe],
// where axe is null (he has it) or [x, y, turn] (it is in the air, or on the ground).
function slope_N23b(q) {
  let s = '';
  CUTTERS_N23b.forEach((c, i) => {
    const [how, u, dx, lost, flip] = q.out[i], [tx, ty, h] = c.tree, hit = how === 'chop' && u > .85 ? 1 : 0;
    s += g(`rotate(${hit * c.dir * 2} ${tx} ${ty})`, once_N23b('tree' + i, () => ell(tx, ty, h * .22, h * .03, 'rgba(50,40,15,.3)', 0, 'none') + fir(tx, ty, h) + pth(`M${tx - c.dir * h * .032} ${ty - h * .035} l${c.dir * h * .05} ${-h * .012} l${-c.dir * h * .05} ${-h * .022}Z`, '#f0d6a0', 1.4)));
    if (lost) s += g(`translate(${f(c.x + lost[0])},${f(c.y + lost[1])}) rotate(${f(lost[2])}) scale(${f(c.k * 1.5)})`, fineLines(axe(0), 1.5));
    if (how !== 'gone') s += ell(c.x + dx, c.y + 1, 30 * c.k, 5 * c.k, 'rgba(50,40,15,.3)', 0, 'none') + g(`translate(${f(c.x + dx)},${f(c.y)}) scale(${f3N20(c.k * c.dir * (flip || 1))},${c.k})`, fineLines(cutter_N23b(c.sp, how, u), 1.35));
  });
  return s + (q.dust || '');
}
function view_N23b() {
  let s = rct(40, 20, 620, 660, '#a9b8c2', 0, 'none');
  s += cloud(150, 110, 190).replace(/#fdfdfb/g, '#8795a1').replace(/#8fa6c4/g, '#66737f').replace(/#b8c8dc/g, '#717f8b') + cloud(470, 86, 170).replace(/#fdfdfb/g, '#8795a1').replace(/#8fa6c4/g, '#66737f').replace(/#b8c8dc/g, '#717f8b');
  s += northMountain(300, 246, 560, 180, CUTTING.later, { wash: true });
  s += pth('M40 244 C150 206 260 192 360 190 C450 188 540 196 660 214 L660 700 L40 700Z', '#c9ab78', 2.6, '#8a6a3c') + pth('M40 360 C200 330 380 352 660 322 M40 500 C220 470 420 498 660 462', 'none', 2.2, '#a98a58');
  const r = rng(2302);
  for (let i = 0; i < 40; i++) { const x = 90 + r() * 480, y = 228 + Math.pow(r(), 1.2) * 400, w = 5 + (y - 220) / 24; if (!CUTTERS_N23b.some(c => Math.abs(x - c.x) < 54 && Math.abs(y - c.y) < 34 || Math.abs(x - c.tree[0]) < 40 && Math.abs(y - c.tree[1]) < 26)) s += fineLines(stump(x, y, w), .8); }
  let rain = '';
  for (let i = 0; i < 46; i++) rain += `M${f(90 + r() * 470)} ${f(40 + r() * 590)} l-5 22 `;
  return s + `<g class="outN23b"></g>` + pth(rain, 'none', 2, 'rgba(225,238,248,.6)');
}

/* ---------- the table ---------- */
function table_N23b() {
  let s = rct(-20, TOP_N23b, 1240, EDGE_N23b - TOP_N23b, '#9a6540', 3) + pth(`M-20 ${TOP_N23b + 20} C300 ${TOP_N23b + 14} 800 ${TOP_N23b + 26} 1220 ${TOP_N23b + 18} M-20 ${TOP_N23b + 46} C400 ${TOP_N23b + 52} 700 ${TOP_N23b + 40} 1220 ${TOP_N23b + 48}`, 'none', 2, '#7d4d2c');
  s += rct(-20, EDGE_N23b, 1240, 22, '#7d4d2c', 3) + ln(-20, EDGE_N23b + 4, 1220, EDGE_N23b + 4, 'rgba(255,230,180,.45)', 3) + rct(-20, EDGE_N23b + 22, 1240, 100, '#56331c', 3);
  for (let x = 20; x < 1200; x += 200) s += rct(x, EDGE_N23b + 38, 168, 90, 'none', 2.4, '#3d2312');
  return s;
}
// The carpet on it. u: 0 spread out, 1 gone down behind with the ogre.
function carpet_N23b(u) {
  if (u >= 1) return '';
  const C = CARPET_N23b, a = mix_N23b(-30, 690, u), b = mix_N23b(1230, 830, u), y1 = mix_N23b(EDGE_N23b, TOP_N23b + 12, u), y2 = mix_N23b(788, TOP_N23b + 30, Math.pow(u, .6)), w = b - a;
  let s = '', d = `M${f(a)} ${TOP_N23b} L${f(b)} ${TOP_N23b} L${f(b)} ${f(y2)}`;
  for (let i = 1; i <= 12; i++) d += ` q${f(-w / 24)} ${f(7 + 12 * u)} ${f(-w / 12)} 0`;
  let fringe = '';
  for (let i = 1; i < 96; i++) fringe += `M${f(a + w * i / 96)} ${f(y2 + 3)} v13 `;
  s += pth(fringe, 'none', 3.6, '#ead9a6') + pth(d + 'Z', C, 3) + pth(`M${f(a)} ${f(TOP_N23b + 2)} L${f(b)} ${f(TOP_N23b + 2)} L${f(b)} ${f(y1)} L${f(a)} ${f(y1)}Z`, '#b23c42', 0, 'none') + ln(a, y1, b, y1, '#6f1a22', 2.4);
  s += pth(`M${f(a)} ${f(y1 + 9)} H${f(b)} M${f(a)} ${f(y2 - 5)} H${f(b)}`, 'none', 4.6, '#e0b04a');
  if (u < .5) for (let i = 0; i < 13; i++) { const x = a + w * (i + .5) / 13, y = (y1 + y2) / 2 + 2, k = 1 - u; s += pth(`M${f(x - 24 * k)} ${f(y)} L${f(x)} ${f(y - 17)} L${f(x + 24 * k)} ${f(y)} L${f(x)} ${f(y + 17)}Z`, i % 2 ? '#2f5a7a' : '#e9d9a8', 2); }
  if (u > .05) for (let i = 1; i < 9; i++) s += pth(`M${f(a + w * i / 9)} ${TOP_N23b + 3} q${f((i - 4.5) * 5)} ${f((y2 - TOP_N23b) / 2)} 0 ${f(y2 - TOP_N23b)}`, 'none', 2.4, '#6f1a22');
  return s;
}
// A mug of milk and the ogre's coins, which don't spill a drop.
const mug_N23b = () => pth('M18 -44 C42 -46 42 -12 18 -14', 'none', 12, INK) + pth('M18 -44 C42 -46 42 -12 18 -14', 'none', 6.6, '#6f97b5') + pth('M-24 -56 L-21 0 Q0 7 21 0 L24 -56Z', '#8fb3cc', 2.8) + ell(0, -56, 24, 7, '#fdfbf5', 2.6) + pth('M-22 -28 Q0 -21 22.6 -28', 'none', 4, '#fbf6ea');
function things_N23b(u) {
  // u: how much they are rocking, -1 to 1
  let s = g(`translate(306,690) rotate(${f(u * 9)})`, once_N23b('mug', mug_N23b));
  for (const [x, n, w, silver] of [[1066, 7, 19, 0], [1108, 11, 19, 1], [1150, 9, 19, 0]]) s += g(`translate(${x},684) rotate(${f(u * (n % 2 ? 4 : -4))})`, once_N23b('coins' + x, () => coinStack(0, 0, n, w, !!silver)));
  return s;
}

/* ---------- what comes flying out ---------- */
const pillow_N23b = () => fluff_N23b([[52, -6, 17], [64, 12, 14], [48, 20, 13]], 2.4) + pth('M-62 -38 Q0 -28 54 -40 Q46 0 56 38 Q0 28 -60 38 Q-50 0 -62 -38Z', '#eef2f4', 3) + pth('M-44 -34 Q-36 0 -42 35 M-24 -32 Q-18 0 -22 32 M-4 -31 Q0 0 -2 31 M16 -32 Q18 0 16 32 M36 -35 Q34 0 37 34', 'none', 4.4, '#5f83a8');
const spoon_N23b = () => limb('M0 62 L0 -20', 7, '#b9843f') + ell(0, -40, 17, 24, '#c99a5b', 2.8) + ell(0, -38, 10, 16, '#a8743a', 0, 'none');
const sock_N23b = () => { const d = 'M-16 -48 L16 -48 L18 8 C22 22 44 18 50 30 C54 46 30 50 6 48 C-16 46 -20 30 -16 -48Z'; return `<clipPath id="sockN23b"><path d="${d}"/></clipPath>` + pth(d, '#f1e6cc', 0, 'none') + `<g clip-path="url(#sockN23b)">${[-40, -20, 0, 20, 40].map(y => rct(-30, y, 90, 9, '#b5392f', 0, 'none')).join('')}</g>` + pth(d, 'none', 3); };
const pot_N23b = () => pth('M44 -22 C84 -34 84 22 40 18', 'none', 15, INK) + pth('M44 -22 C84 -34 84 22 40 18', 'none', 9, '#5d8f7c') + pth('M-44 6 C-70 4 -64 -28 -88 -36 L-76 -46 C-52 -38 -56 -18 -40 -18Z', '#5d8f7c', 3) + ell(0, 0, 50, 40, '#6fa58f', 3) + pth('M-26 -36 Q0 -52 26 -36 Q0 -28 -26 -36Z', '#5d8f7c', 2.6) + circ(0, -48, 7, GOLD, 2.4) + pth('M-34 -8 q8 -18 24 -20', 'none', 5, 'rgba(255,255,255,.6)');
const tinUp_N23b = () => g('translate(0,10) scale(1.5)', tin_N26b());
// [drawing, when it is thrown, how fast sideways, how fast up, spin]
const THROWN_N23b = [[pillow_N23b, 1.28, 230, 1270, 200], [spoon_N23b, 1.42, -210, 1380, -520], [pot_N23b, 1.66, 330, 1390, 300], [sock_N23b, 1.86, -130, 1440, 420], [spoon_N23b, 1.98, 120, 1250, 600], [pillow_N23b, 2.1, -250, 1290, -240]];
function thrown_N23b(t) {
  return THROWN_N23b.map(([draw, at, vx, vy, spin], i) => { const a = t - at; return a < 0 || a > 1.6 ? '' : g(`translate(${f(760 + vx * a)},${f(720 - vy * a + 940 * a * a)}) rotate(${f(spin * a)}) scale(1.5)`, once_N23b('fly' + draw.name, draw)); }).join('');
}
// The pie tin that comes straight at Boots, and goes past his ear.
function tinAt_N23b(t) {
  const a = (t - 1.68) / .62;
  return a < 0 || a > 1 ? '' : g(`translate(${f(700 - 800 * a)},${f(560 - 176 * a - 210 * Math.sin(a * Math.PI))}) rotate(${f(-900 * a)})`, once_N23b('flytin', tinUp_N23b));
}
// Loose stuffing: n puffs from a to b, arriving over a while and then sinking away.
function blizzard_N23b(t, n, seed) {
  if (t < 0 || t > 1.9) return '';
  const r = rng(seed), [mx, my] = inPic_N23b(-10, -420);
  let s = '';
  for (let i = 0; i < n; i++) {
    const at = r() * .2, last = .24 + r() * .22, ex = BOOTS_N23b.x - 62 + r() * 150, ey = 380 + r() * 250, R = 13 + r() * 26, a = t - at, sway = r() * 6;
    if (a < 0) continue;
    const u = Math.min(1, a / last), down = Math.max(0, a - last), x = mix_N23b(mx, ex, u) + Math.sin(down * 5 + sway) * 14 * Math.min(1, down * 3), y = mix_N23b(my, ey, u) - 60 * Math.sin(u * Math.PI) * (r() - .2) + down * 90, k = R * (.35 + .65 * u) * Math.max(0, 1 - down * (.9 + sway * .1));
    if (k > 1.5) s += fluff_N23b([[x - k * .5, y + k * .2, k * .62], [x + k * .5, y + k * .1, k * .6], [x, y - k * .3, k * .75]], 2.2);
  }
  return s;
}
const feather_N23b = () => pth('M0 26 C-16 10 -16 -14 2 -30 C16 -14 14 10 0 26Z', '#fdfbf5', 2.4) + pth('M0 34 C2 14 0 -4 2 -22 M-1 12 l-9 -7 M0 2 l-10 -7 M1 10 l9 -8 M1 0 l8 -8', 'none', 1.8, '#a89f8c');

/* ---------- the play ---------- */
/* Everything that can change, as it is when nothing is happening:
   king: is he dressed up; at: how far he has moved; face; head: [x, y, turn];
   big: how big his head is; nose: how big; L, R: his arms, from one place to another and how far;
   sink: how far down the notice is; flap: how it swings; beard: [x, y, turn]
   or null; crown: [how high it has jumped, turn]; carpet: 1 when he has it;
   boots: [x, y, turn, turn of his head]; cat: his face; rock: the things on
   the table; out: the woodcutters; fly, front: anything in the air, behind the
   table and in front of it. */
const CHOP_N23b = [['chop', .1, 0, null], ['chop', .96, 0, null], ['chop', .1, 0, null]];
const LOOK_N23b = () => ({ king: true, at: [0, 0], lean: 0, tall: 1, face: 'king', head: [0, 0, -4], nose: 1, L: ['dainty', 'dainty', 0], R: ['hold', 'hold', 1], wag: 0, sink: 0, flap: 1.5, beard: [0, 0, 0], crown: [0, -4], carpet: 1, boots: [0, 0, 0, 0], cat: 'up', rock: 0, out: CHOP_N23b, dust: '', fly: '', front: '' });
// What is on the slope when they have all run away: three axes.
const DROPPED_N23b = [[-22, -3, 84], [24, -3, -98], [-26, -4, 80]];
const GONE_N23b = DROPPED_N23b.map(a => ['gone', 0, 0, a]);
// How it is between Act One and Act Two.
const SHOUTED_N23b = () => Object.assign(LOOK_N23b(), { king: false, face: 'away', head: [0, 0, 0], L: ['chin', 'chin', 0], R: ['table', 'table', 0], carpet: 0, cat: 'us', out: GONE_N23b });
const DOWN_N23b = 600;
const say_N23b = (a, b, t, ms) => Math.floor(t / (ms / 1000)) % 2 ? a : b;
const wobble_N23b = (t, fast, slow) => t < 0 ? 0 : Math.exp(-t * slow) * Math.sin(t * fast);

// Act One: as himself.
const ONE_N23b = 5;
function one_N23b(t) {
  const E = easeN20, H = humpN20, q = LOOK_N23b(), R0 = 1.72, off = t >= .36;
  // down; off with it all, and the carpet back where it was; and up
  q.at = [0, t < .4 ? DOWN_N23b * E(t, 0, .34) : DOWN_N23b * (1 - E(t, .5, .84)) - 24 * H(t, .74, 1)];
  q.carpet = 1 - E(t, .34, .54);
  const hop = t - .42;
  q.boots = [0, -26 * H(t, .4, .62), 0, 0]; q.rock = wobble_N23b(hop, 26, 5); q.cat = t < .36 ? 'up' : t < .7 ? 'down' : t < 1.2 ? 'up' : 'wary';
  q.out = CUTTERS_N23b.map(() => t < .36 ? null : ['axe', 0, 0, null]).map((o, i) => o || CHOP_N23b[i]);
  if (!off) return q;
  q.king = false; q.face = 'ogre'; q.head = [0, 0, 0]; q.L = ['table', 'table', 0]; q.R = ['table', 'table', 0];
  // a very deep breath
  if (t > 1) { const u = E(t, 1, R0 - .1); q.face = 'breath'; q.head = [0, -12 * u, 7 * u]; q.tall = 1 + .035 * u; q.R = ['table', 'claws', u * .25]; q.big = 1 + .05 * u; }
  if (t > R0) {
    // and out it all comes
    const a = t - R0, u = E(a, 0, .12), done = E(t, 3.1, 3.5), shake = Math.sin(t * 70) * 3.4 * (1 - E(t, 2.7, 3.1));
    q.face = t < 3.05 ? 'roar' : t < 3.5 ? 'huh' : 'away'; q.tall = 1.035 - .035 * u; q.head = [shake - 16 * u * (1 - done), 8 * u * (1 - done), -7 * u * (1 - done)]; q.lean = -6 * u * (1 - done);
    q.L = ['table', 'chin', E(t, 3.15, 3.65)]; q.big = 1.05 + .16 * u - .21 * E(t, 2.95, 3.2); q.R = ['table', 'claws', t < 3.1 ? .25 + .75 * u : 1 - E(t, 3.15, 3.6)];
    const blow = E(a, .02, .16) * (1 - E(t, 2.85, 3.15));
    q.boots = [-10 * blow + shake * .8 * blow, 0, -8 * blow, -6 * blow]; q.rock = Math.sin(t * 44) * .5 * blow;
    q.cat = t < 2.95 ? 'brace' : t < 3.3 ? 'away' : t < 3.9 ? 'up' : 'us';
    // everybody into the air; legs going; and away
    q.out = CUTTERS_N23b.map((c, i) => {
      const b = t - R0 - .12 - i * .06, go = .95 + i * .1, land = [1.55, 1.62, 1.72][i], [lx, ly, lr] = DROPPED_N23b[i];
      if (b < 0) return ['axe', 0, 0, null];
      const w = Math.min(1, b / land), thrown = w < 1 ? [lx * w + 22 * (1 - w) * c.dir, mix_N23b(-150 * c.k, ly, w) - 190 * Math.sin(Math.PI * Math.min(1, w)) * (.4 + c.k), lr + 720 * (1 - w)] : [lx, ly, lr + wobble_N23b(b - land, 40, 9) * 16];
      if (b < .4) return ['jump', b / .4, 0, thrown];
      const r = Math.max(0, b - go), dx = -(900 * r * r + 60 * Math.min(.2, r));
      return c.x + dx < 30 ? ['gone', 0, 0, thrown] : ['run', b, dx, thrown, -c.dir];
    });
    // dust where the legs are
    CUTTERS_N23b.forEach((c, i) => { const b = t - R0 - .5 - i * .06, l = .5 + i * .1; if (b > 0 && b < l + .45) for (let j = 0; j < 3; j++) { const v = (b * 2.6 + j / 3) % 1, k = c.k * 34 * (.3 + v) * (b > l ? 1 - (b - l) / .45 : 1); q.dust += circ(c.x + (26 + v * 66) * c.k * 1.6, c.y - 6 - v * 20 * c.k, k, '#eadfc4', 1.8, '#8a7448', { opacity: f3N20(1 - v * .7) }); } });
  }
  if (t > 4.2) { q.head = [0, 0, 4 * Math.sin((t - 4.2) * 5) * (1 - E(t, 4.6, 5))]; }
  return q;
}

// Act Two: as somebody else.
const TWO_N23b = 7.9;
function two_N23b(t) {
  const E = easeN20, H = humpN20, UP = 3.62;
  let q = SHOUTED_N23b();
  if (t < 1.2) {
    // hmm… hmm… aha!
    q.face = t < .32 ? 'hmm' : t < .66 ? 'hmmR' : 'aha'; q.head = [0, 0, t < .66 ? 5 * Math.sin(t * 9.5) : 0];
    if (t > .62) { q.L = ['chin', 'aha', E(t, .62, .78)]; q.head[1] = -10 * H(t, .62, .9); }
    q.at = [0, DOWN_N23b * E(t, .98, 1.22)]; q.cat = t < .6 ? 'us' : 'up';
  } else { q.king = true; q.at = [0, DOWN_N23b]; }
  // whisk! goes the carpet, and nobody on it moves
  q.carpet = E(t, 1.16, 1.36);
  const w = t - 1.2;
  q.boots = [0, -9 * H(t, 1.18, 1.34), wobble_N23b(w, 24, 6) * 2, 0]; q.rock = wobble_N23b(w, 24, 3.4);
  if (t > 1.16) q.cat = t < 1.62 ? 'oh' : t < 2.5 ? 'up' : t < 3.1 ? 'us' : 'up';
  // out it all comes; he moves his head just enough
  q.fly = thrown_N23b(t); q.front = tinAt_N23b(t);
  const duck = E(t, 1.94, 2.1) * (1 - E(t, 2.34, 2.6)); q.boots[2] += 9 * duck; q.boots[3] = 13 * duck;
  // the stuffing, pulled out in handfuls
  if (t > 2.0 && t < 3.2) for (let i = 0; i < 8; i++) { const v = t - 2.0 - (i % 4) * .13, a = (i - 3.5) * 70, k = 25 * Math.max(0, 1 - v * 1.05); if (v > 0 && k > 2) { const x = 760 + a * (.5 + v), y = 660 - 640 * v + 560 * v * v; q.fly += fluff_N23b([[x - k * .6, y + k * .2, k * .7], [x + k * .6, y + k * .1, k * .65], [x, y - k * .35, k * .8]], 2.4); } }
  if (t > 1.22) {
    // a crown; two eyes, this way and that; and up!
    const peep = E(t, 2.75, 3.05), up = E(t, UP, UP + .3);
    q.at = [0, DOWN_N23b - 196 * peep - (DOWN_N23b - 196) * up - 26 * H(t, UP + .2, UP + .5)];
    q.face = t < 3.1 ? 'kingPeekL' : t < UP ? (t < 3.34 ? 'kingPeekL' : 'kingPeekR') : 'kingOh';
    q.crown = [12 * H(t, UP + .24, UP + .55), -4 + wobble_N23b(t - UP - .2, 20, 4) * 9]; q.beard = [0, 9 * wobble_N23b(t - UP - .2, 22, 4), 0];
    // the notice comes up when he wants it
    const n = E(t, 4.72, 5.02); q.sink = 430 * (1 - n); q.R = t < 4.7 ? ['table', 'low', E(t, 4.5, 4.7)] : ['low', 'hold', n]; q.flap = 1.5 + wobble_N23b(t - 4.95, 18, 4) * 7;
    q.L = ['belly', 'dainty', E(t, 3.98, 4.2)];
    if (t > 4.2 && t < 5.5) { q.face = say_N23b('kingSay', 'kingOh', t, 150); q.head = [0, 0, -4 + 4 * Math.sin(t * 9)]; q.wag = 11 * Math.sin(t * 15); }
    else if (t >= 5.5) { q.face = 'king'; q.head = [0, 0, -4]; }
  }
  // the woodcutters: back they come, and bow, and off to work
  q.out = CUTTERS_N23b.map((c, i) => {
    const b = t - 4.85 - i * .12, axe = DROPPED_N23b[i];
    if (b < 0) return ['gone', 0, 0, axe];
    if (b < .75) return ['walk', b, -330 * (1 - b / .75), axe, c.dir];
    const d = t - 5.75;
    if (d < 0) return ['walk', 0, 0, axe, 1];
    if (d < .85) return ['bow', E(d, 0, .25) * (1 - E(d, .6, .85)), 0, axe, 1];
    const k = d - .85 - i * .09;
    if (k < .1) return ['axe', 0, 0, null];
    if (k > .96) return CHOP_N23b[i];
    const v = (k % .32) / .32;
    return ['chop', Math.max(.1, v < .6 ? .1 : (v - .6) / .25 > 1 ? 1 : (v - .6) / .25), 0, null];
  });
  if (t > 4.9) q.cat = t < 5.7 ? 'window' : t < 6.7 ? 'window' : t < 7.4 ? 'us' : 'up';
  return q;
}

// Act Three: too pleased with himself.
const THREE_N23b = 9.1;
function three_N23b(t) {
  const E = easeN20, H = humpN20, q = LOOK_N23b(), CHOO = 3.72, BACK = 7.2;
  const slid = [-14, 74, 40];
  // ho ho ho, and the beard comes off one ear
  if (t < 2.1) {
    const a = E(t, 0, .15) * (1 - E(t, 1.8, 2.1)), b = Math.abs(Math.sin(t * 9));
    q.face = a > .2 ? 'laugh' : 'king'; q.at = [0, 22 * b * a]; q.tall = 1 - .03 * b * a; q.head = [0, 8 * b * a, 6 * a * Math.sin(t * 4.5)]; q.L = ['dainty', 'belly', E(t, 0, .22)]; q.flap = 1.5 + 5 * Math.sin(t * 18) * a;
    q.crown = [14 * (1 - b) * a, -4 + 7 * Math.sin(t * 9) * a]; q.rock = Math.sin(t * 18) * .35 * a; q.boots = [0, -9 * (1 - b) * a * (t > .3 ? 1 : 0), 0, 0];
    q.beard = mix_N23b([0, 0, 0], slid, E(t, .5, .8) * .25 + E(t, .95, 1.25) * .3 + E(t, 1.4, 1.75) * .45); q.cat = t < .3 ? 'up' : t < 1.5 ? 'us' : 'up';
  } else if (t < BACK + .55) q.beard = slid.slice();
  // something tickles
  if (t >= 2.1 && t < CHOO) {
    const ah = [E(t, 2.62, 2.8) * (1 - E(t, 2.92, 3.02)), E(t, 3.06, 3.24) * (1 - E(t, 3.34, 3.42)) * 1.5, E(t, 3.44, 3.66) * 2.4], a = Math.max(...ah);
    q.face = a > .1 ? (a > 1.6 ? 'ahhh' : 'ahh') : 'tickle'; q.head = [5 * a, -6 * a, 5.5 * a]; q.nose = 1 + .2 * a + .05 * Math.sin(t * 40) * a; q.tall = 1 + .016 * a; q.L = ['belly', 'claws', .12 * a];
    q.cat = t < 2.7 ? 'up' : t < 3.2 ? 'help' : t < 3.46 ? 'help2' : 'brace'; q.boots = [0, 0, -3 * E(t, 3.4, 3.7), 0];
  }
  if (t > 1.5 && t < CHOO) { const a = E(t, 1.5, 2.3), [nx, ny] = inPic_N23b(27, -446); q.front = g(`translate(${f(nx + 96 * (1 - a) * Math.cos(t * 5))},${f(ny - 250 * (1 - a))}) rotate(${f(50 * Math.sin(t * 5) * (1 - a) + 62 + 6 * Math.sin(t * 30))})`, once_N23b('feather', feather_N23b)); }
  if (t >= CHOO) {
    // CHOO!
    const a = t - CHOO, out = 1 - E(a, .5, .95), jolt = wobble_N23b(a, 46, 5);
    q.face = a < .7 ? 'choo' : a < 1.9 ? 'oops' : a < 2.5 ? 'oopsL' : a < 3.3 ? 'tee' : 'ogre'; q.nose = 1 + .5 * (1 - E(a, 0, .2)); q.head = [-46 * E(a, 0, .07) * out + jolt * 4, 30 * E(a, 0, .07) * out, -19 * E(a, 0, .07) * out]; q.lean = -5 * E(a, 0, .08) * out; q.L = ['belly', 'table', E(a, 0, .2)];
    q.crown = [64 * H(a, .02, .5), -4 + 34 * wobble_N23b(a, 15, 3)]; q.flap = 1.5 - 26 * wobble_N23b(a, 17, 3); q.rock = wobble_N23b(a, 34, 3);
    q.beard = null; q.front = blizzard_N23b(a, 40, 23);
    const shove = E(a, .2, .34) * (1 - E(a, .8, 1.2));
    q.boots = [-20 * shove, 0, -11 * shove, 0];
    q.cat = a < .44 ? 'brace' : a < 1.5 ? 'whiteShut' : a < 2.3 ? 'white' : a < 2.75 ? 'whiteUp' : a < 3.3 ? 'white' : 'whiteShut';
    if (a > 2.5 && a < 3.3) { q.head = [0, 5 * Math.abs(Math.sin(a * 16)), 0]; }
    // his wind blows the woodcutters' hats about, and then they carry on
    if (a < .5) q.out = CUTTERS_N23b.map((c, i) => ['jump', Math.min(1, Math.max(0, a - .05) / .45), 0, null, 1]);
    // he shakes it off, and hands it back
    if (t > BACK - .35) {
      const b = t - BACK + .35, sh = H(b, 0, .62); q.boots = [0, 0, 0, 24 * Math.sin(b * 42) * sh];
      if (b > .34) { q.cat = b < 1.5 ? 'us' : 'up'; if (b < 1.1) q.front += [0, 1, 2, 3, 4, 5, 6].map(i => { const v = b - .34, an = -2.9 + i * .42, k = 13 * Math.max(0, 1 - v * 1.4); return k > 1 ? fluff_N23b([[168 + Math.cos(an) * 260 * v, 400 + Math.sin(an) * 230 * v + 260 * v * v, k]], 2) : ''; }).join(''); }
      const v = (b - .34) / .6;
      if (v > 0 && v < 1) { const from = [BOOTS_N23b.x, 402], to = inPic_N23b(0, -470), s = mix_N23b(.63, OGRE_N23b.k, v); q.front += g(`translate(${f(mix_N23b(from[0], to[0], v))},${f(mix_N23b(from[1], to[1], v) - 190 * Math.sin(v * Math.PI))}) rotate(${f(360 * v)}) scale(${f3N20(s)})`, once_N23b('beard', () => beard_N23b(false))); }
      if (v >= 1) { const z = b - .94; q.beard = [0, 10 * wobble_N23b(z, 26, 6), 0]; q.face = z < .3 ? 'oops' : 'king'; q.head = [0, 8 * wobble_N23b(z, 26, 7), -4 * E(z, .2, .5)]; q.nose = 1; q.L = ['table', 'dainty', E(z, .22, .6)]; }
    }
  }
  if (t < CHOO && t > 2.1) q.L = q.L[0] === 'belly' ? q.L : ['belly', 'belly', 0];
  return q;
}

/* ---------- putting it in the picture ---------- */
const LAYERS_N23b = {
  out: slope_N23b, ogre: q => ogre_N23b(q) + (q.fly || ''), carpet: q => carpet_N23b(q.carpet), things: q => things_N23b(q.rock), boots: boots_N23b, front: q => q.front
};
// Draws every layer that is different from last time.
function show_N23b(pg, q) {
  for (const k in LAYERS_N23b) { const e = pg.querySelector(`.${k}N23b`), s = LAYERS_N23b[k](q); if (e && e.kept !== s) { e.kept = s; e.innerHTML = s; } }
}
function page_N23b() {
  const q = LOOK_N23b(), put = k => `<g class="${k}N23b">${LAYERS_N23b[k](q)}</g>`;
  let s = g('translate(-90,-90) scale(1.5)', fineLines(longRoom({ light: 'rain', noTable: true, noBooks: true, noPortrait: true, view: ' ' }), .8));
  // the big window, wide open for shouting out of, and the curtains in front of it
  const W = { x: 84, y: 48, w: 450, h: 620 };
  s += `<clipPath id="winN23b"><rect x="${W.x}" y="${W.y}" width="${W.w}" height="${W.h}"/></clipPath><g clip-path="url(#winN23b)">${view_N23b().replace('<g class="outN23b"></g>', () => put('out'))}</g>`;
  s += pth(`M${W.x - 30} ${W.y - 30} H${W.x + W.w + 30} V700 H${W.x + W.w} V${W.y} H${W.x} V700 H${W.x - 30}Z`, '#cfc3ab', 3) + pth(`M${W.x} ${W.y} L${W.x + 92} ${W.y + 26} L${W.x + 92} 700 L${W.x} 700Z`, 'rgba(190,206,214,.55)', 3) + pth(`M${W.x + 9} ${W.y + 14} L${W.x + 83} ${W.y + 36} L${W.x + 83} 700 M${W.x + 9} 250 L${W.x + 83} 258`, 'none', 12, INK) + pth(`M${W.x + 9} ${W.y + 14} L${W.x + 83} ${W.y + 36} L${W.x + 83} 700 M${W.x + 9} 250 L${W.x + 83} 258`, 'none', 8, '#cfc3ab');
  s += g('translate(-90,-90) scale(1.5)', fineLines(longCurtains(false, true), .8));
  s = `<g data-tap="playN23b" data-hint="no">${s}</g>`;
  s += `<g data-tap="playN23b" data-px="752" data-py="120">${put('ogre')}</g><g data-tap="playN23b" data-hint="no">${table_N23b()}${put('carpet')}${put('things')}</g>`;
  return s + `<g data-tap="playN23b" data-px="250" data-py="400">${put('boots')}</g><g pointer-events="none">${put('front')}</g>`;
}
function tapPlay_N23b(c) {
  const pg = c.pg;
  if (pg.busyN23b) return;
  pg.busyN23b = true;
  const act = pg.actN23b = (pg.actN23b || 0) % 3 + 1, draw = [one_N23b, two_N23b, three_N23b][act - 1], end = () => { show_N23b(pg, act === 1 ? SHOUTED_N23b() : LOOK_N23b()); pg.busyN23b = false; };
  const say = (at, x, y, w, size) => c.pop(x, y, w, size, at * 1000), say2 = (at, x, y, w, size, ms) => quick_N24(c, x, y, w, size, at, ms);
  if (reduceMotion.matches) {
    // one still moment from each act, and then how it ends
    show_N23b(pg, draw([2.15, 6.1, 5.6][act - 1]));
    if (act === 1) { say(0, 330, 120, 'CUT THEM', 76); say(0, 330, 196, 'DOWN!', 76); } else say(0, 350, 130, act === 2 ? 'The king said…' : 'hmph.', 46);
    c.later(end, 2400);
    return;
  }
  if (act === 1) {
    quick_N24(c, 990, 300, 'hhhhhhh…', 46, 1.0, 800); say(1.74, 322, 122, 'CUT THEM', 92); say(1.9, 322, 214, 'DOWN!', 112);
    say(2.12, 420, 330, 'eek!', 34); say(3.42, 330, 600, 'clunk.', 32); say(3.9, 1000, 250, 'oh.', 48);
  } else if (act === 2) {
    say2(.05, 300, 150, 'hmm…', 54, 620); say2(.68, 300, 170, 'AHA!', 84, 700); say2(1.18, 480, 610, 'swish!', 56, 900);
    say2(1.5, 1010, 250, 'clatter!', 52, 800); say2(1.98, 300, 330, 'ting!', 42, 700); say2(2.1, 620, 560, 'rrrrip!', 60, 850);
    say2(3.74, 980, 150, 'ta-daaa!', 56, 900);
    say2(4.2, 322, 130, 'the king said…', 56, 1500);
    say2(5.8, 340, 190, 'yes, Your Majesty!', 40, 1050);
    say2(6.86, 440, 190, 'tock', 34, 620); say2(7.02, 262, 300, 'tock', 38, 620); say2(7.3, 420, 480, 'tock', 42, 620);
  } else {
    say2(.1, 530, 190, 'HO', 66, 700); say2(.65, 410, 150, 'HO', 82, 700); say2(1.2, 500, 130, 'HO!', 104, 950);
    say2(2.62, 420, 330, 'ah…', 46, 480); say2(3.04, 400, 260, 'aah…', 64, 460); say2(3.42, 390, 200, 'AAAAH…', 88, 400); say2(3.74, 330, 190, 'CHOO!', 150, 1500);
    say2(5.5, 300, 330, 'hmph.', 46, 1100); say2(6.28, 980, 150, 'tee hee!', 46, 850); say2(6.9, 330, 340, 'flubba-lubba!', 40, 800); say2(7.82, 940, 150, 'plop!', 52, 900);
  }
  playN20(pg, 0, [ONE_N23b, TWO_N23b, THREE_N23b][act - 1], t => show_N23b(pg, draw(t)), end);
}

/* ---------- beside the words ----------
   How trust fills up. Every promise kept is one more marble in the king's jar,
   so it takes a long time to fill; and one trick tips out the lot. Tap it: three
   more promises go in, plink, plink, plink; and then along comes a notice with
   jam on it, and over goes the jar. */
const JAR_N23b = { k: .9, left: 160, right: 402, lying: 318, floor: 374 };
const GLASS_N23b = ['#c8453b', '#3f78b5', '#e0a63a', '#5c9a4c', '#8a5aa5', '#3f9a94', '#e07a9a'];
// Where each marble lies in a jar that is standing up, from the bottom layer to the top.
const PACK_N23b = (() => { const list = []; for (let row = 0; row < 7; row++) for (const x of row % 2 ? [-36, 0, 36] : [-54, -18, 18, 54]) list.push([x + (row % 3 - 1) * 1.5, -20 - row * 27]); return list; })();
// And where they end up when it is tipped over, in the picture: a few stay inside.
const SPILT_N23b = [[340, 354], [374, 355], [357, 325], [408, 356], [391, 327], [442, 355], [425, 328], [476, 357], [318, 397], [352, 403], [384, 392], [416, 406], [450, 394], [482, 402], [504, 366], [514, 394], [536, 372], [545, 402], [559, 381], [532, 348], [500, 420], [434, 422], [332, 423], [555, 348], [394, 422]];
function marble_N23b(x, y, i, turn = 0) {
  return g(`translate(${f(x)},${f(y)}) rotate(${f(turn + i * 47)})`, circ(0, 0, 15.5, GLASS_N23b[i % 7], 2, SEPIA) + pth('M-10 -6 C-3 -11 4 6 11 5', 'none', 4.4, 'rgba(255,255,255,.55)')) + circ(x - 5, y - 6.5, 3.2, '#fff', 0, 'none');
}
// The glass jar, its foot at 0,0: what is behind the marbles, and what is in front.
const jarBack_N23b = () => pth('M-66 -208 C-66 -196 -80 -190 -80 -172 L-80 -16 Q-80 0 -64 0 L64 0 Q80 0 80 -16 L80 -172 C80 -190 66 -196 66 -208Z', 'rgba(196,222,232,.45)', 2.8, SEPIA) + ell(0, -209, 66, 9, 'rgba(226,240,245,.9)', 2.4, SEPIA);
const jarFront_N23b = () => pth('M-68 -168 L-68 -60', 'none', 6, 'rgba(255,255,255,.75)') + pth('M-66 -209 C-66 -196 66 -196 66 -209', 'none', 2.4, SEPIA) + rct(-37, -88, 74, 54, '#fbf3dc', 2.2, SEPIA, { rx: 6 }) + g('translate(0,-46)', sealCrownO4(44, '#c9952c'));
// The notice: the ogre's trick.
const trick_N23b = () => pth('M-45 -58 L44 -60 L46 58 L-44 60Z', '#fffaf0', 2.4, SEPIA) + g('translate(0,-36)', sealCrownO4(20, SEPIA)) + pth('M-28 -24 H28 M-28 -13 H18', 'none', 3.4, '#a8895a') + g('translate(1,24)', jamSealO4(.6));
// The whole thing, t seconds after the tap. 99 is how it stands: the left jar
// with one more on its way in, the right one tipped out.
const SPILL_N23b = 3.5, END_JARS_N23b = 5.4;
function jars_N23b(t) {
  const E = easeN20, { k, left, right, lying, floor } = JAR_N23b, still = t > 50, place = (cx, [x, y]) => [cx + x * k, floor + y * k];
  let s = '';
  // ---- the left: one at a time ----
  let inside = '', above = '';
  PACK_N23b.forEach((p, i) => {
    const late = i - 20, [x, y] = place(left, p);
    if (late < 0) { inside += marble_N23b(x, y, i); return; }
    if (late > 2 || still) { if (late === 2) above += marble_N23b(left, 150, i) + pth(`M${left - 9} 122 v-17 M${left + 9} 122 v-17`, 'none', 2.6, SEPIA); else if (late < 2) inside += marble_N23b(x, y, i); return; }
    const a = (t - .35 - late * .75) / .5;
    if (late === 2 && a > 1.5) { const u = E(t, END_JARS_N23b - .5, END_JARS_N23b); if (u > 0) { above += g('', marble_N23b(left, 150, i), { opacity: f3N20(u) }); } if (u < 1) inside += g('', marble_N23b(x, y, i), { opacity: f3N20(1 - u) }); return; }
    if (a < 0) { if (!late && t < .4) above += marble_N23b(left, 150, i); return; }
    const u = Math.min(1, a), hop = a > 1 ? 9 * Math.abs(wobble_N23b((a - 1) * .5, 20, 9)) : 0, one = marble_N23b(mix_N23b(left, x, u), 150 + (y - 150) * u * u - hop, i, 200 * u);
    if (u > .3) inside += one; else above += one;
  });
  s += ell(left, floor + 3, 84, 7, 'rgba(90,60,25,.22)', 0, 'none') + g(`translate(${left},${floor}) scale(${k})`, jarBack_N23b()) + inside + g(`translate(${left},${floor}) scale(${k})`, jarFront_N23b()) + above;
  // ---- the right: all of it at once ----
  const up = still ? 0 : E(t, .05, .5) * (t < SPILL_N23b ? 1 : 0), b = t - SPILL_N23b, over = still ? 1 : b < 0 ? 1 - up : Math.min(1, b * b / .16) - .07 * Math.abs(wobble_N23b(b - .4, 16, 6)), ang = 90 * over, rad = ang * Math.PI / 180;
  const jx = mix_N23b(right, lying, over), jy = floor - 80 * k * Math.sin(rad), put = `translate(${f(jx)},${f(jy)}) rotate(${f(ang)}) scale(${k})`;
  let held = '', loose = '';
  PACK_N23b.forEach((p, i) => {
    const end = SPILT_N23b[i], q = [jx + (p[0] * Math.cos(rad) - p[1] * Math.sin(rad)) * k, jy + (p[0] * Math.sin(rad) + p[1] * Math.cos(rad)) * k], top = PACK_N23b.length - i;
    let at = end, turn = 0;
    if (!still) {
      if (b < 0) { const u = up; at = mix_N23b(end, place(right, p), u); at[1] -= 70 * Math.sin(u * Math.PI); }
      else { const v = E(b, .16 + top * .008, .62 + top * .022 + (i % 4) * .08); at = mix_N23b(q, end, v); at[1] -= 20 * Math.sin(v * Math.PI) * (i % 3); turn = (1 - v) * -420; }
    }
    const one = ell(at[0] + 2, at[1] + 15, 14, 3.4, 'rgba(90,60,25,.2)', 0, 'none') + marble_N23b(at[0], at[1], i, turn);
    if (i < 8 || (!still && b < .25 && up > .5)) held += marble_N23b(at[0], at[1], i, turn); else loose += one;
  });
  s += ell(mix_N23b(right, lying + 96, over), floor + 3, 84 + 20 * over, 7, 'rgba(90,60,25,.22)', 0, 'none') + g(put, jarBack_N23b()) + held + g(put, jarFront_N23b()) + loose;
  // ---- the trick: it flies down, gives the jar a shove, and bounces off ----
  const rest = [500, 156, 8], hit = [284, 236, -14], from = [274, 196, -50];
  let n = rest;
  if (!still && t > .1) n = t < .5 ? mix_N23b(rest, [620, 60, 60], E(t, .1, .5)) : b < 0 ? mix_N23b(from, hit, E(t, SPILL_N23b - .5, SPILL_N23b)) : mix_N23b(hit, rest, E(b, .08, .8));
  const seen = still || t < .1 ? 1 : t < .5 ? 1 - E(t, .1, .5) : E(t, SPILL_N23b - .5, SPILL_N23b - .35);
  if (seen > 0) s += g(`translate(${f(n[0])},${f(n[1])}) rotate(${f(n[2])})`, trick_N23b(), { opacity: f3N20(seen) });
  return s;
}
function vig_N23b() {
  let s = vigSheet('How Trust Fills Up', 4232, 36) + rct(30, 84, 540, 390, 'transparent', 0, 'none') + `<g class="jarsN23b">${jars_N23b(99)}</g>`;
  s += note(left_N23b + 30, 126, 'one promise', 25) + note(left_N23b + 30, 154, 'kept', 25) + note(436, 142, 'one trick', 25, 'end');
  return `<g data-tap="jarsN23b" data-px="250" data-py="220">${s}</g>` + note(JAR_N23b.left, 467, 'Slow to fill…', 29, 'middle') + note(436, 467, '…quick to spill!', 29, 'middle');
}
const left_N23b = JAR_N23b.left;
function tapJars_N23b(c) {
  const el = c.el.querySelector('.jarsN23b');
  if (el.busyN23b) return;
  el.busyN23b = true;
  const end = () => { el.innerHTML = jars_N23b(99); el.busyN23b = false; };
  if (reduceMotion.matches) { el.innerHTML = jars_N23b(3); c.later(end, 2400); return; }
  [0, 1, 2].forEach(i => quick_N24(c, 62, 236 - i * 22, 'plink!', 28, .8 + i * .75, 620));
  quick_N24(c, 340, 208, 'CRASH!', 46, SPILL_N23b + .42, 1000);
  playN20(c.pg, 0, END_JARS_N23b, t => { el.innerHTML = jars_N23b(t); }, end);
}

/* ---------- the corner ----------
   He has watched the ogre's play, and he holds up a card to say how good it was:
   two. Tap: he thinks about it once more, and turns the card round. One. */
Object.assign(CORNER_LIFE, {
  h23b: { h: 126, says: ['Hmm… one.', 'Silly beard!', 'Next, please!'], draw: () => {
    const face = o => cbHHead(0, -75, 21, o), flat = pth('M-6 -62 L6 -62', 'none', 2.2);
    const card = (n, col) => pth('M-19 -18 L18 -20 L20 17 L-18 19Z', '#fffaf0', 2.5) + `<text x="0" y="12" font-family="${HAND}" font-size="35" font-weight="bold" fill="${col}" text-anchor="middle">${n}</text>`;
    return g('translate(-15,0)', cbBody() + sitBoot(-1) + sitBoot(1) + cbLeg(-9) +
      rdAt(0, -56, 'cbHN23bHead', rdDo('cbHN23bSee', face({ eyes: 'smug', mouth: flat })) + rdDo('cbHN23bHmm', face({ look: [.9, -1], brow: .5, mouth: flat })) + rdDo('cbHN23bNo', face({ eyes: 'closed', mouth: flat, ears: [-40, 40] }))) +
      rdAt(13, -46, 'cbHN23bArm', limb('M50 -52 L50 -74', 4.4, '#b9843f') + g('translate(50,-92)', rdDo('cbHN23bTwo', card(2, '#2b4a8b')) + rdDo('cbHN23bOne', card(1, '#b3202e'))) + rdArm([13, -46], [32, -32], [49, -54])));
  } }
});
const NOTE_N23b = 'The long room, its big window wide open on the slope. Boots stands on the table, paws on his hips, and the ogre is dressed up as the king: a crown of pie crust much too small for him, a beard of pillow stuffing tied on over his ears, the old lord’s red carpet for a robe and the spotty rug on his shoulders, one finger in the air, and in his other hand a notice, “The king said: cut them ALL down!”, sealed with jam. Outside, three woodcutters are doing what it says. It is a play, and each tap is one act. One: off comes the costume, and he bellows as himself, “CUT THEM DOWN!” The woodcutters throw their axes in the air and run, legs whirring. Two: “hmm… AHA!” He dives behind the table, the carpet whisks away after him from under Boots and his mug, a pillow, a teapot and a stripy sock fly out, a pie tin just misses Boots, and up comes the king: “the king said…” Back come the woodcutters, and bow, and chop. Three: he laughs till his beard hangs off one ear, a feather tickles his nose, and ah… aah… AAAAH… CHOO! the whole beard is on Boots, who is not amused. He shakes it off and throws it back: plop. Beside it, how trust fills up: a glass jar with the king’s crown on it, nearly full, with one marble going in for one promise kept; and the same jar knocked over by one jammy trick, its marbles all over the floor.';
