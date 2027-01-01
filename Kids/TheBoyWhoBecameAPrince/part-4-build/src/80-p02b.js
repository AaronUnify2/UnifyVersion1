/* =====================================================================
   PART FOUR · page 2b: “But the king said we could!”
   The robbers show THE KING a notice that says what the king said. They are
   so pleased with it that they have not noticed who he is. He bends right
   down to read it, one hand on his back, his crown under their noses.
   One tap plays the scene: they tap the paper; he reads it; he stands up, and
   up, and points at his crown; their eyes climb slowly from his beard to his
   crown, and their jaws drop; in the silence the dog, fast asleep, licks the
   seal clean off the notice; the king flings out his arms; and they hide behind
   the paper, which is much too small, and offer him a turnip.
   It is run by playN02 (80-p02.js). Everybody's arms are worked out in page
   measurements, moment by moment, so that a hand that holds the paper stays
   on the paper.
   ===================================================================== */

/* ---------- arms and hands ---------- */
// A point of a figure, as a place on the page. F: where the figure stands
// (x, y), its size k, and turn: how far it is turned about the point px, py.
function placeN02b(F, x, y) {
  const a = (F.turn || 0) * Math.PI / 180, dx = (x - (F.px || 0)) * F.k, dy = (y - (F.py || 0)) * F.k;
  return [F.x + (F.px || 0) * F.k + dx * Math.cos(a) - dy * Math.sin(a), F.y + (F.py || 0) * F.k + dx * Math.sin(a) + dy * Math.cos(a)];
}
const standN02b = F => `translate(${f(F.x)},${f(F.y)}) scale(${F.k}) rotate(${f(F.turn || 0)} ${F.px || 0} ${F.py || 0})`;
// No further from the shoulder S than an arm of two halves, each L long, can reach.
function reachN02b(S, W, L) {
  const n = Math.hypot(W[0] - S[0], W[1] - S[1]), u = Math.min(1, L * 1.96 / (n || 1));
  return [S[0] + (W[0] - S[0]) * u, S[1] + (W[1] - S[1]) * u];
}
// An arm from the shoulder S to the wrist W, its two halves each L long, bending
// to one side (bend 1 or -1; in between while it changes over): [the drawing,
// which way the forearm points].
function armN02b(S, W, L, bend, w, sleeve, cuff) {
  const dx = W[0] - S[0], dy = W[1] - S[1], n = Math.hypot(dx, dy) || 1, d = Math.min(n, L * 1.98), m = Math.sqrt(L * L - d * d / 4) * bend;
  const E = [S[0] + dx / 2 + dy / n * m, S[1] + dy / 2 - dx / n * m], a = Math.atan2(W[1] - E[1], W[0] - E[0]) * 180 / Math.PI;
  // the elbow is a soft bend, not a corner; and a sleeve with a cuff stops at the
  // cuff, so that none of it shows past the hand
  const stop = cuff ? .24 : 0;
  const half = P => `${f((P[0] + E[0]) / 2)} ${f((P[1] + E[1]) / 2)}`, line = `M${f(S[0])} ${f(S[1])} L${half(S)} Q${f(E[0])} ${f(E[1])} ${half(W)} L${f(W[0] - (W[0] - E[0]) * stop)} ${f(W[1] - (W[1] - E[1]) * stop)}`;
  let s = pth(line, 'none', w + 7, INK) + pth(line, 'none', w, sleeve);
  if (cuff) s += g(`translate(${f(E[0] + (W[0] - E[0]) * .84)},${f(E[1] + (W[1] - E[1]) * .84)}) rotate(${f(a + 90)})`, rct(-34, -18, 68, 36, '#fbf6ea', 3.4, INK, { rx: 14 }) + pth('M-18 -6 l5 9 l5 -9 M8 -6 l5 9 l5 -9', 'none', 3, '#3a3330'));
  return [s, a];
}
// A hand with one finger out, pointing along a (0 is to the right).
const pointHandN02b = (W, a, k, skin, flip = 1) => g(`translate(${f(W[0])},${f(W[1])}) rotate(${f(a + 90)}) scale(${f(k * flip)},${f(k)})`, fineLines(fingerUpN03().split(KING.skin).join(skin), .62));
// An open hand, its fingers spread, along a; side: which side the thumb is on.
function openHandN02b(W, a, k, skin, side) {
  let s = '';
  for (const [r, l] of [[-34, 25], [-12, 31], [10, 31], [31, 26]]) s += g(`rotate(${r})`, limb(`M0 -8 L0 ${-l}`, 7.4, skin));
  s += g(`rotate(${side * 74})`, limb('M0 -4 L0 -22', 7.8, skin)) + pth('M-13 4 C-16 -8 -12 -19 0 -19 C12 -19 16 -8 13 4 C8 11 -8 11 -13 4Z', skin, 2.4) + pth('M-11 -9 C-7 -17 7 -17 11 -9 L8 2 L-8 2Z', skin, 0, 'none') + pth('M-7 2 C-3 -4 4 -5 8 -3', 'none', 1.3, '#b98a6a');
  return g(`translate(${f(W[0])},${f(W[1])}) rotate(${f(a + 90)}) scale(${f(k)})`, fineLines(s, .62));
}
// A hand laid flat on something, seen from behind, its fingers along a; side:
// which side the thumb is on.
function restHandN02b(W, a, k, skin, side) {
  let s = limb(`M${side * 6} 3 L${side * 14} -6`, 5.6, skin);
  for (const [x, l, r] of [[-7.6, 15, -9], [-2.6, 19, -3], [2.6, 19, 3], [7.6, 15, 9]]) s += g(`translate(${x},-5) rotate(${r})`, limb(`M0 0 L0 ${-l}`, 4.9, skin));
  s += pth('M-10.5 5 C-12.5 -6 -10 -11 0 -11 C10 -11 12.5 -6 10.5 5 C7 11 -7 11 -10.5 5Z', skin, 2.2) + pth('M-8.6 -5 C-6 -10.6 6 -10.6 8.6 -5 L7 2 L-7 2Z', skin, 0, 'none');
  return g(`translate(${f(W[0])},${f(W[1])}) rotate(${f(a + 90)}) scale(${f(k)})`, fineLines(s, .62));
}
// A hand that has hold of the edge of a sheet: the palm beyond the edge, along a,
// and the thumb laid on the front of it.
function pinchN02b(W, a, r, skin) {
  return g(`translate(${f(W[0])},${f(W[1])}) rotate(${f(a)})`, circ(-r * .55, 0, r, skin, 3.6) + pth(`M${f(-r * .5)} ${f(-r * .34)} L${f(r * .75)} ${f(-r * .2)}`, 'none', r * .62 + 7, INK, { 'stroke-linecap': 'round' }) + pth(`M${f(-r * .7)} ${f(-r * .34)} L${f(r * .75)} ${f(-r * .2)}`, 'none', r * .62, skin, { 'stroke-linecap': 'round' }) +
    pth(`M${f(-r * 1.1)} ${f(r * .3)} q${f(r * .5)} ${f(r * .2)} ${f(r * .9)} 0`, 'none', 2.4, '#a87a58'));
}
// Finger ends, curled over the top edge of the sheet from behind.
function fingersN02b(W, a, r, skin) {
  return g(`translate(${f(W[0])},${f(W[1])}) rotate(${f(a)})`, [-1.35, -.45, .45, 1.35].map(i => { const d = `M${f(i * r * .6)} ${f(-r * .5)} V${f(r * (Math.abs(i) > 1 ? .4 : .55))}`; return pth(d, 'none', r * .58 + 6, INK, { 'stroke-linecap': 'round' }) + pth(d, 'none', r * .58, skin, { 'stroke-linecap': 'round' }); }).join(''));
}
// Draws part of the picture again, if it has changed.
function drawN02b(part, name, svg) { part(name).forEach(el => { if (el.was !== svg) { el.innerHTML = svg; el.was = svg; } }); }

/* ---------- the notice ---------- */
const PAPER_N02b = { x: 528, y: 590, k: 1.02, turn: -3 };
function paperPartsN02b() {
  return orderO4('steal', { seal: false }) + partN02('sealN02b', g('translate(4,102) rotate(-8)', jamSealO4(.92))) + partN02('blankN02b', g('translate(4,102) rotate(-8)', lickedSealO4())).replace('<g ', '<g visibility="hidden" ');
}
// The notice, whose turn it is to be seen from behind when it is spun round.
const paperAtN02b = (P, spin) => `translate(${f(P.x)},${f(P.y)}) rotate(${f(P.turn)}) scale(${f3N02(P.k * spin)},${P.k})`;

/* ---------- the two robbers ---------- */
const TALL_N02b = { sp: ROBBER_TALL_BARE, id: 'tallN02b', x: 306, y: 884, k: 2.3, turn: 7, L: 122, w: 46 };
const SHORT_N02b = { sp: ROBBER_SHORT_BARE, id: 'shortN02b', x: 322, y: 890, k: 2.3, turn: -3, L: 92, w: 30 };
// A dropped jaw: d is how far, 0 to 1.
function jawN02b(cy, r, d, skin, hair) {
  const w = .36, y0 = cy + r * .36, y1 = y0 + r * (.3 + .62 * d);
  let s = '';
  // the chin has to go somewhere
  s += pth(`M${f(-r * .72)} ${f(cy + r * .5)} C${f(-r * .7)} ${f(y1 + r * .24)} ${f(r * .7)} ${f(y1 + r * .24)} ${f(r * .72)} ${f(cy + r * .5)}Z`, hair || skin, 2.5) + (hair ? '' : rct(-r * .66, cy + r * .36, r * 1.32, r * .2, skin, 0, 'none'));
  s += pth(`M${f(-r * w)} ${f(y0 + r * .1)} C${f(-r * w)} ${f(y0 - r * .1)} ${f(r * w)} ${f(y0 - r * .1)} ${f(r * w)} ${f(y0 + r * .1)} C${f(r * w)} ${f(y1)} ${f(-r * w)} ${f(y1)} ${f(-r * w)} ${f(y0 + r * .1)}Z`, '#6e2420', 2.2);
  s += ell(0, y1 - r * .22, r * .22, r * .12, '#d9776c', 0, 'none') + pth(`M${f(-r * .24)} ${f(y0)} h${f(r * .48)} v${f(r * .1)} q${f(-r * .24)} ${f(r * .05)} ${f(-r * .48)} 0Z`, '#fffdf4', 1);
  return s;
}
// A robber's head by itself. face: smug (he knows he is right), look (but who
// is this?), gape, meek.
const ROBBER_FACES_N02b = {
  smug: { eyes: 'closed', brows: 'normal', mouth: 'grin' }, sure: { eyes: 'open', brows: 'normal', mouth: 'grin' }, look: { eyes: 'open', brows: 'normal', mouth: 'flat' },
  gape: { eyes: 'open', brows: 'shock', mouth: 'flat' }, meek: { eyes: 'open', brows: 'worried', mouth: 'small' }
};
function robberHeadN02b(R, face, look, jaw) {
  const { sp } = R, r = sp.headR, cy = -sp.H + r * 1.15;
  let s = head(sp, 0, cy, r, ROBBER_FACES_N02b[face]);
  if (face === 'gape' && jaw > .05) s += jawN02b(cy, r, jaw, sp.skin, sp.beard ? sp.hair : '') + (sp.beard ? '' : tallRobberFace(0, cy, r).split('<circle')[0]);
  if (face !== 'smug') s += eyesN02('xN02b', cy, r, look[0], look[1]).replace(/ data-part="xN02b"/, '');
  return fineLines(s, .62);
}
function robberBodyN02b(R, arms) {
  const e = ROBBER_FACES_N02b.smug;
  return fineLines(armlessN03(R.sp, headlessN02(R.sp, person(R.sp, { face: e, arms }), e)[0]), .62);
}
// Where a shoulder is: side -1 is on our left.
const shoulderN02b = (sp, side) => [side * sp.H * .12, -sp.H + sp.headR * 2.07 + sp.H * .06];
function robberN02b(R, arms) {
  return partN02(R.id, partN02(R.id + 'armback', '') + robberBodyN02b(R, arms) + partN02(R.id + 'head', ''), standN02b(R));
}

/* ---------- the king ---------- */
const KING_N02b = { x: 1004, y: 886, k: 2.62, waist: -146, L: 124, w: 50 };
function kingBodyN02b() {
  const e = { eyes: 'open', brows: 'normal', mouth: 'smile' }, sp = KING, W = KING_N02b.waist;
  const all = fineLines(armlessN03(sp, headlessN02(sp, person(sp, { face: e, arms: { L: 'stubN03', R: 'stubN03' } }), e)[0]), .62);
  // His two halves. Each is cut straight across at the waist, and again along the
  // belt (poseN02b turns those cuts as he leans), so that no end of an outline
  // pokes out on the inside of the bend. The outside of it is a round.
  const cut = (id, part, y, h) => `<clipPath id="${id}"><rect x="-120" y="${y}" width="240" height="${h}"/></clipPath><clipPath id="${id}b"><rect data-part="${part}" x="-220" y="${y}" width="440" height="${h}"/></clipPath><g clip-path="url(#${id})"><g clip-path="url(#${id}b)">${all}</g></g>`;
  const top = cut('ktopN02b', 'ktcutN02b', -400, 400 + W), low = cut('klowN02b', 'klcutN02b', W, 300);
  const round = pth(`M0 ${W + 5} L0 ${W - 53.5} A53.5 53.5 0 0 1 53.5 ${W} L51 ${W + 5}Z`, KING.shirt, 0, 'none') + pth(`M0 ${W - 53.5} A53.5 53.5 0 0 1 53.5 ${W}`, 'none', 1.6);
  const belt = pth('M-54 -7 Q0 5 54 -7 L55 5 Q0 18 -55 5Z', GOLD, 1.5) + rct(-9, -3, 18, 17, '#f3d34a', 1.4, INK, { rx: 3 });
  return partN02('klowN02b', round + low) + partN02('ktopN02b', top) + partN02('kbeltN02b', belt);
}
const KING_FACES_N02b = {
  read: { eyes: 'open', brows: 'normal', mouth: 'small' }, hm: { eyes: 'open', brows: 'puzzled', mouth: 'flat' }, say: { eyes: 'open', brows: 'normal', mouth: 'say' },
  never: { eyes: 'wide', brows: 'shock', mouth: 'flat' }, soft: { eyes: 'open', brows: 'normal', mouth: 'smile' }
};
function kingHeadN02b(face, look, big) {
  const r = KING.headR, cy = -KING.H + r * 1.15;
  let s = head(KING, 0, cy, r, KING_FACES_N02b[face]);
  s += eyesN02('xN02b', cy, r, look[0], look[1]).replace(/ data-part="xN02b"/, '');
  // a really big “never!”, with his moustache lifted over it
  if (big) s += pth(`M${f(-r * .3)} ${f(cy + r * .5)} C${f(-r * .34)} ${f(cy + r * .34)} ${f(r * .34)} ${f(cy + r * .34)} ${f(r * .3)} ${f(cy + r * .5)} C${f(r * .32)} ${f(cy + r * (.5 + .56 * big))} ${f(-r * .32)} ${f(cy + r * (.5 + .56 * big))} ${f(-r * .3)} ${f(cy + r * .5)}Z`, '#6e2420', 2.2) + ell(0, cy + r * (.44 + .32 * big), r * .17, r * .1, '#d9776c', 0, 'none') +
    [-1, 1].map(k => pth(`M0 ${f(cy + r * .32)} C${f(k * r * .3)} ${f(cy + r * .2)} ${f(k * r * .52)} ${f(cy + r * .3)} ${f(k * r * .66)} ${f(cy + r * .46)}`, 'none', r * .15, KING.hair)).join('');
  return fineLines(s, .62);
}

/* ---------- the dog, who licks it in his sleep ---------- */
const DOG_N02b = { x: 822, y: 936, k: 2.1 };
const DOG_HEAD_N02b = [-4, -128, -12];
function dogPartsN02b() {
  const [body, hd] = sittingDogN02().replace(/ data-part="dog(body|head)N02"/g, '').split('<g transform="translate(-4,-128)">');
  return fineLines(body, .8) + partN02('dogneckN02b', '') + partN02('dogheadN02b', partN02('tongueN02b', '') + fineLines(hd.slice(0, -4).replace(/ transform="rotate\(-17\)"/, ''), .8), `translate(${DOG_HEAD_N02b[0]},${DOG_HEAD_N02b[1]}) rotate(${DOG_HEAD_N02b[2]})`);
}
function setDogN02b(part, x, y, turn, tongue) {
  const far = Math.hypot(x - DOG_HEAD_N02b[0], y - DOG_HEAD_N02b[1]);
  drawN02b(part, 'dogneckN02b', far < 3 ? '' : limb(`M2 -84 Q-14 -128 ${f(x + 12)} ${f(y + 4)}`, 44, '#8f6b48'));
  drawN02b(part, 'tongueN02b', tongue < .05 ? '' : pth(`M-8 14 C-9 ${f(20 + 22 * tongue)} -10 ${f(18 + 40 * tongue)} -1 ${f(20 + 44 * tongue)} C9 ${f(18 + 40 * tongue)} 9 ${f(20 + 22 * tongue)} 8 14Z`, '#ee8a8f', 1.8) + pth(`M0 20 V${f(16 + 34 * tongue)}`, 'none', 1.4, '#c45f68'));
  moveN02(part, 'dogheadN02b', `translate(${f(x)},${f(y)}) rotate(${f(turn)})`);
}

/* ---------- the scene, moment by moment ---------- */
// when things happen, in seconds
const WHEN_N02b = { rise: 1.75, up: 2.4, gape: 3.3, lick: 4.0, never: 4.95, hide: 5.25, turnip: 5.95, back: 6.75, end: 7.5 };
function poseN02b(part, t) {
  const W = WHEN_N02b, K = (...k) => keysN02(t, k), wave = (n, a) => Math.sin(t * n) * a;
  const taps = [.2, .5, .8].map(a => Math.max(0, 1 - Math.abs(t - a) / .13)).reduce((a, b) => a + b, 0) * (t > 0 ? 1 : 0);
  const hide = K([W.hide, 0], [W.hide + .3, 1], [W.back, 1], [W.end - .1, 0]), shiver = hide > .9 ? wave(38, 2) : 0;
  const licking = K([W.lick - .12, 0], [W.lick, 1], [W.lick + .3, 1], [W.lick + .45, 0]);
  const boom = t > W.never && t < W.never + .95 ? 1 : 0;

  // the notice; it spins once on its way home, and comes round with its seal on
  const spinT = (t - W.back - .36) / .36, spin = spinT > 0 && spinT < 1 ? Math.cos(spinT * Math.PI * 2) : 1;
  const P = { k: PAPER_N02b.k, x: PAPER_N02b.x + K([W.hide, 0], [W.hide + .3, -72], [W.back, -72], [W.end - .1, 0]) + shiver, y: PAPER_N02b.y + K([W.gape - .1, 0], [W.gape + .4, 26], [W.never, 26], [W.hide, 20], [W.hide + .3, -34], [W.back, -34], [W.end - .1, 0]) + taps * 5,
    turn: PAPER_N02b.turn + taps * 2.5 + K([W.gape - .1, 0], [W.gape + .4, 7], [W.hide, 7], [W.hide + .3, 3], [W.back, 3], [W.end - .1, 0]) + licking * wave(30, 2.5) };
  moveN02(part, 'paperN02b', paperAtN02b(P, Math.abs(spin) < .04 ? .04 : spin));
  seeN02(part, 'paperfrontN02b', spin >= 0); seeN02(part, 'paperbackN02b', spin < 0);
  const gone = t > W.lick + .24 && t < W.back + .54;
  seeN02(part, 'sealN02b', !gone); seeN02(part, 'blankN02b', gone);

  // the robbers' eyes: shut; then beard, face, crown, a step at a time; then
  // the place where the seal was; then him again
  const look = [K([W.up + .5, 1.1], [W.lick + .35, 1.1], [W.lick + .5, .9], [W.never - .2, .9], [W.never - .05, 1.1]), K([W.up, 1], [W.up + .2, .8], [W.up + .4, .8], [W.up + .5, .1], [W.up + .68, .1], [W.up + .8, -1.3], [W.lick + .35, -1.3], [W.lick + .5, 1.3], [W.never - .2, 1.3], [W.never - .05, -.9])];
  const nod = K([W.up, 0], [W.up + .2, 7], [W.up + .5, 1], [W.up + .8, -9], [W.lick + .35, -9], [W.lick + .5, 11], [W.never - .2, 11], [W.never - .05, -4], [W.hide + .3, 0]);
  const jaw = K([W.gape - .08, 0], [W.gape + .1, 1.15], [W.gape + .2, .95], [W.hide, 1], [W.hide + .2, 0]);
  const faceOf = calm => t <= W.rise + .35 || t > W.back + .35 ? calm : t < W.gape - .08 ? 'look' : t < W.hide + .15 ? 'gape' : 'meek';
  const jump = boom && t < W.never + .3 ? Math.sin((t - W.never) / .3 * Math.PI) * 26 : 0;
  const T = Object.assign({}, TALL_N02b, { x: TALL_N02b.x + hide * 198 + shiver, y: TALL_N02b.y + hide * 214 - jump, turn: TALL_N02b.turn - hide * 7 + K([0, 0], [.2, 1.5], [.9, 1.5], [1.2, 0]) });
  const S = Object.assign({}, SHORT_N02b, { x: SHORT_N02b.x + hide * 62 + shiver, y: SHORT_N02b.y - hide * 92 - jump * .8, turn: SHORT_N02b.turn + hide * 3 });
  for (const [R, calm, still, q] of [[T, 'smug', -6, 1], [S, 'sure', 4, 1]]) {
    const face = faceOf(calm), r = R.sp.headR, neck = -R.sp.H + r * 2.1;
    moveN02(part, R.id, standN02b(R));
    drawN02b(part, R.id + 'head', robberHeadN02b(R, face, face === 'sure' ? [1, -.2] : look, jaw));
    moveN02(part, R.id + 'head', `rotate(${f(face === calm ? still + taps * 3 : nod * q)} 0 ${f(neck)})`);
  }

  // the king: bent right over; up; and, never!
  const away = boom ? wave(21, 5) * (1 - (t - W.never) / 1.1) : 0;
  const lean = K([.9, 55], [1.2, 59], [1.6, 59], [W.rise, 57], [W.up, -4], [W.up + .2, 0], [W.never - .3, 0], [W.never - .08, 7], [W.never + .12, -7], [W.never + .8, -5], [W.never + 1, 3], [W.back, 3], [W.end, 55]);
  const sink = K([.9, 40], [W.rise, 46], [W.up, -8], [W.up + .2, 0], [W.back, 0], [W.end, 40]);
  const F = { x: KING_N02b.x - K([W.rise, 0], [W.up, 84], [W.back, 84], [W.end, 0]), y: KING_N02b.y + sink, k: KING_N02b.k, turn: -lean, px: 0, py: KING_N02b.waist };
  moveN02(part, 'klowN02b', `translate(${F.x},${f(F.y)}) scale(${F.k})`);
  moveN02(part, 'ktopN02b', standN02b(F));
  moveN02(part, 'ktcutN02b', `rotate(${f(lean * .5)} 0 ${KING_N02b.waist})`);
  moveN02(part, 'klcutN02b', `rotate(${f(-lean * .5)} 0 ${KING_N02b.waist})`);
  moveN02(part, 'kbeltN02b', `translate(${f(F.x)},${f(F.y + KING_N02b.waist * F.k)}) scale(${F.k}) rotate(${f(-lean * .5)})`);
  const neck = placeN02b(F, 0, -246), bent = lean / 55, headTurn = -bent * 24 + (boom ? away * 1.6 : 0) + (t > .9 && t < W.rise ? wave(3.4, 2) : 0) + K([W.turnip + .1, 0], [W.turnip + .4, -7], [W.back, -7], [W.back + .3, 0]);
  moveN02(part, 'kheadN02b', `translate(${f(neck[0])},${f(neck[1])}) scale(${F.k}) rotate(${f(headTurn)}) translate(0,246)`);
  const reading = t <= W.rise || t > W.end - .45, kface = reading ? (t > .9 && t <= W.rise ? 'hm' : 'read') : t < W.up - .1 ? 'hm' : t < W.up + .9 ? 'say' : boom ? 'never' : t > W.never ? 'soft' : 'read';
  const scan = t > .9 && t < W.rise ? K([.9, -1], [1.0, -1.2], [1.3, -.2], [1.36, -1.2], [1.65, -.2]) : -1;
  drawN02b(part, 'kheadN02b', kingHeadN02b(kface, reading ? [scan, .8] : t > W.turnip + .1 ? [-1, .9] : boom ? [-.6, .2] : [-1, .3], boom ? .75 + .25 * Math.abs(wave(13, 1)) : 0));

  // his arms. His left hand (on our left) goes from the paper, out and round, to
  // point at his crown; then flies out wide; then back to the paper. It never
  // passes in front of his face
  const mix = (A, B, u) => [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u];
  const sl = placeN02b(F, ...shoulderN02b(KING, -1)), sr = placeN02b(F, ...shoulderN02b(KING, 1));
  const edge = placeN02b(P, 116, -6), tapCrown = K([W.up + .1, 0], [W.up + .25, 16], [W.up + .4, 0], [W.up + .55, 16], [W.up + .7, 0]);
  const crownL = [F.x - 142 + tapCrown, F.y - 722], outL = [F.x - 330, 400], wideL = [F.x - 290, 380 + away * 5], restL = [F.x - 128, 540], wideR = [F.x + 192, 166 - away * 5];
  const up = softN02(t, W.rise - .1, W.up), toWide = K([W.never - .25, 0], [W.never + .08, 1], [W.never + .9, 1], [W.never + 1.15, 0]);
  const gave = softN02(t, W.back, W.end - .1), before = t < W.never;
  const from = before ? mix(mix(edge, outL, up), mix(outL, crownL, up), up) : mix(restL, edge, gave);
  const wl = reachN02b(sl, mix(from, wideL, toWide), KING_N02b.L), holds = t <= W.rise - .1 || gave === 1;
  const nearly = K([W.rise - .1, 100], [W.up, KING_N02b.L], [W.back, KING_N02b.L], [W.end - .1, 100]);
  const [armL, aL] = armN02b(sl, wl, nearly, 1, KING_N02b.w, KING.shirt, true);
  drawN02b(part, 'karmLN02b', armL + (holds ? pinchN02b(wl, 180 + P.turn, 27, KING.skin) : toWide < .5 && before && up > .6 ? pointHandN02b(wl, -52, 2.5, KING.skin, -1) : openHandN02b(wl, aL, 2.5, KING.skin, 1)));
  // his right hand is on the small of his back while he is bent, and on his hip
  // when he stands up
  const hip = [F.x + 146, F.y - 392], back = placeN02b(F, 42, -158), bentR = K([W.rise, 1], [W.up, 0], [W.back + .1, 0], [W.end - .1, 1]);
  const wr = reachN02b(sr, mix(mix(hip, back, bentR), wideR, toWide), KING_N02b.L);
  const [armR, aR] = armN02b(sr, wr, KING_N02b.L, K([W.never - .25, 1], [W.never, -1], [W.never + .9, -1], [W.never + 1.1, 1]), KING_N02b.w, KING.shirt, true);
  drawN02b(part, 'karmRN02b', armR);
  drawN02b(part, 'khandRN02b', toWide > .5 ? openHandN02b(wr, aR, 2.5, KING.skin, -1) : restHandN02b(wr, 168 - bentR * 62, 2.5, KING.skin, 1));

  // the short one holds the paper out by its edge, with his other hand on his
  // hip. In hiding they hold it by its sides
  const sS = [-1, 1].map(k => placeN02b(S, ...shoulderN02b(S.sp, k))), low = placeN02b(P, -118 * Math.abs(spin), 84), belt = placeN02b(S, -31, -92), hid = hide > .5;
  const side = k => placeN02b(P, k * 119 * Math.abs(spin), 20);
  drawN02b(part, 'sfrontN02b', hid ? fingersN02b(side(-1), P.turn - 90, 17, S.sp.skin) + fingersN02b(side(1), P.turn + 90, 22, T.sp.skin) :
    armN02b(sS[0], belt, 84, -1, S.w, S.sp.shirt)[0] + restHandN02b(belt, 24, 1.75, S.sp.skin, -1) + armN02b(sS[1], [low[0] - 14, low[1]], 84, -1, S.w, S.sp.shirt)[0] + pinchN02b(low, P.turn, 19, S.sp.skin));
  // the tall one's arm is round his friend, and goes out of sight behind him
  drawN02b(part, 'tpalarmN02b', hid ? '' : armN02b(placeN02b(T, ...shoulderN02b(T.sp, -1)), placeN02b(S, -8, -118), T.L, 1, T.w, T.sp.shirt)[0]);
  // he points at it with the other; and later a turnip comes out from behind it
  const sT = placeN02b(T, ...shoulderN02b(T.sp, 1)), out = K([W.turnip, 0], [W.turnip + .25, 1], [W.back, 1], [W.back + .25, 0]);
  const at = placeN02b(P, 52, -144 - (1 - taps) * 16), point = hide < .15, wp = [at[0] + 16, at[1] - 76];
  drawN02b(part, 'tfrontN02b', point ? armN02b(sT, wp, Math.max(90, Math.hypot(wp[0] - sT[0], wp[1] - sT[1]) * .54), 1, T.w, T.sp.shirt)[0] + pointHandN02b(wp, 102, 2.1, T.sp.skin) : '');
  const give = [P.x + 40 + out * 190, P.y + 20 - out * 50 + (out > .9 ? wave(16, 5) : 0)];
  drawN02b(part, 'tbackN02b', point ? '' : armN02b(sT, give, T.L, -1, T.w, T.sp.shirt)[0] + (out > .02 ? g(`translate(${f(give[0] + 12)},${f(give[1] - 52)}) rotate(14) scale(1.7)`, fineLines(turnip(), .7)) + circ(give[0], give[1] + 4, 27, T.sp.skin, 3.6) + pth(`M${f(give[0] + 2)} ${f(give[1] - 7)} h22 M${f(give[0])} ${f(give[1] + 4)} h25 M${f(give[0] + 2)} ${f(give[1] + 15)} h21`, 'none', 2.6) : ''));

  // the dog: sniff, sniff… sluuurp, without waking up
  const go = K([W.lick - .55, 0], [W.lick - .05, 1], [W.lick + .35, 1], [W.lick + .8, 0]), swipe = K([W.lick, 0], [W.lick + .28, 1]);
  setDogN02b(part, DOG_HEAD_N02b[0] - go * 76, DOG_HEAD_N02b[1] + go * (16 - swipe * 30) + (t > .9 && t < 1.6 ? wave(22, 1.2) : 0), DOG_HEAD_N02b[2] + go * 66, licking + K([W.lick + .8, 0], [W.lick + .9, .3], [W.lick + 1.1, 0]));
  // the two at the back: the farmer nods, and never wakes
  moveN02(part, 'napN02b', `rotate(${f(9 + (t > 0 ? Math.sin(t / W.end * Math.PI * 4) * 3 : 0) + (jump ? -4 : 0))} 1080 690) translate(0,${f(-jump * .7)})`);
}

/* ---------- the page ---------- */
function pKingSaidN02b() {
  let s = g('translate(-26,-64) scale(1.16)', turnipFarm({}));
  s += turnipRow(548, .8, 4331, [4, 9, 12]) + turnipRow(612, 1.05, 4332, [3, 10]);
  // one guard each side, and the farmer asleep on his feet against one of them
  const guard = (n, x, y, k, side, face) => ell(x, y, 50 * k, 7 * k, 'rgba(44,30,70,.25)', 0, 'none') + g(`translate(${x},${y}) scale(${k})`, fineLines(guardP4(n, side, face), .75));
  s += guard(0, 124, 690, 1.5, -1, { look: 1, lookDown: true }) + guard(1, 1144, 690, 1.5, 1, { look: -1, mouth: 'flat' });
  const nap = { eyes: 'closed', brows: 'worried', mouth: 'flat', yawn: .5 };
  s += partN02('napN02b', g('translate(1066,694) scale(1.56)', fineLines(person(TURNIP_FARMER, { face: nap, arms: { L: 'down', R: 'down' }, tilt: 10 }), .75)), 'rotate(9 1080 690)');
  s += turnipRow(726, 1.5, 4334, [5]);
  let who = kingBodyN02b() + partN02('karmRN02b', '') + partN02('kheadN02b', '') + partN02('khandRN02b', '');
  who += robberN02b(TALL_N02b, { L: 'stubN03', R: 'stubN03' }) + partN02('tbackN02b', '') + partN02('tpalarmN02b', '') + robberN02b(SHORT_N02b, { L: 'stubN03', R: 'stubN03' });
  who += partN02('paperN02b', partN02('paperfrontN02b', paperPartsN02b()) + partN02('paperbackN02b', pth('M-119 -157 C-60 -161 20 -154 118 -159 C121 -90 116 -20 120 40 C118 80 121 120 117 158 C60 155 -30 161 -118 157 C-121 90 -116 30 -120 -40Z', '#e9d9b4', 2.6)).replace('<g ', '<g visibility="hidden" '));
  who += partN02('tfrontN02b', '') + partN02('sfrontN02b', '') + partN02('karmLN02b', '');
  who += g(`translate(${DOG_N02b.x},${DOG_N02b.y}) scale(${DOG_N02b.k})`, dogPartsN02b());
  s += `<g data-tap="saidN02b" data-px="600" data-py="300">${firstN02b(who)}</g>`;
  return s + g('translate(40,826) scale(1.8)', turnipPlant(4410)) + g('translate(168,842) scale(1.7)', turnipPlant(4411)) + g('translate(1158,838) scale(1.8)', turnipPlant(4413));
}
// The picture as it is before any tap (and as it is printed): the scene at
// nought seconds, filled in to the empty parts.
function firstN02b(svg) {
  const box = document.createElement('div');
  box.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
  poseN02b(name => box.querySelectorAll(`[data-part="${name}"]`), 0);
  return box.firstChild.innerHTML;
}
function tapSaidN02b(c) {
  if (c.pg.playingN02) return;
  const W = WHEN_N02b;
  playN02(c, W.end, poseN02b, W.never + .5, [[.15, 230, 62, 'the KING said!', 52], [1.0, 590, 200, 'hmm…', 48], [W.up - .1, 610, 92, 'I’m the king…', 56], [W.gape + .1, 232, 130, '…oh.', 68], [W.lick, 728, 516, 'sluuurp!', 52], [W.never, 490, 112, 'I NEVER said that!', 86], [W.turnip + .15, 566, 292, '…turnip?', 52]]);
  // the dog has finished, and “…oh.” has faded, before the king begins
  for (const [word, ms] of [['sluuurp!', 850], ['…oh.', 1450]]) for (const p of c.svg.querySelectorAll('.pop')) if (p.textContent === word && !reduceMotion.matches) p.style.animationDuration = ms + 'ms';
  if (!reduceMotion.matches) c.later(() => c.sparks(KING_N02b.x - 84, 84, 9, ['#f0c94e', '#fff3c0', '#e6bd55'], 110, 1), (W.up + .75) * 1000);
}

/* ---------- beside the words: three fair ways to get a turnip ---------- */
const CHILD_N02b = Object.assign({}, FIELD_BOY, { hair: '#7a4a26', shirt: '#7fa7c9', vest: null, pants: '#8a6a44' });
const ROWS_N02b = [84, 196, 308], ROW_H_N02b = 106;
const eggN02b = (x, y, a, c) => g(`translate(${x},${y}) rotate(${a})`, pth('M0 -15 C8 -15 12 -3 12 3 C12 11 7 15 0 15 C-7 15 -12 11 -12 3 C-12 -3 -8 -15 0 -15Z', c, 2.2) + pth('M-6 -3 q1 -6 5 -8', 'none', 2, 'rgba(255,255,255,.8)'));
const eggsN02b = () => eggN02b(-13, 4, -12, '#f6e3c4') + eggN02b(13, 4, 14, '#eecfa4') + eggN02b(0, 9, 0, '#fbf0dc');
// a turnip with its middle at 0,0, about 64 tall
const smallTurnipN02b = () => g('translate(0,-3) scale(.62)', turnip());
function askRowN02b(i, held, mid) {
  const y = ROWS_N02b[i], id = 'rowN02b' + i;
  const child = g(`translate(196,${y + 206}) scale(1.36)`, fineLines(person(CHILD_N02b, { face: { eyes: 'open', look: 1, brows: 'normal', mouth: 'smile' }, arms: { L: 'down', R: 'gesture' } }), .9));
  const farmer = g(`translate(512,${y + 262}) scale(1.06)`, fineLines(person(TURNIP_FARMER, { face: { eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' }, arms: { L: 'gesture', R: 'down' } }), .9));
  return `<clipPath id="${id}"><rect x="34" y="${y}" width="532" height="${ROW_H_N02b}" rx="12"/></clipPath><g clip-path="url(#${id})">${rct(34, y, 532, ROW_H_N02b, '#fbf3df', 0, 'none')}${child}${farmer}</g>` + rct(34, y, 532, ROW_H_N02b, 'none', 2.6, SEPIA, { rx: 12 }) + mid;
}
function vFairN02b() {
  const big = (i, text) => note(54, ROWS_N02b[i] + 62, text, 32), [A, B, C] = ROWS_N02b;
  const arrowL = (x, y, w) => pth(`M${x + w} ${y - 4} H${x + 13} V${y - 11} L${x} ${y} L${x + 13} ${y + 11} V${y + 4} H${x + w}Z`, '#c98a2f', 2, SEPIA), arrowR = (x, y, w) => g(`translate(${2 * x + w},0) scale(-1,1)`, arrowL(x, y, w));
  let s = vigSheet('Three Fair Ways to Get a Turnip', 4211, 31);
  const bubble = pth(`M306 ${A + 12} H394 Q404 ${A + 12} 404 ${A + 22} V${A + 40} Q404 ${A + 50} 394 ${A + 50} H310 Q302 ${A + 50} 298 ${A + 45} L240 ${A + 43} L296 ${A + 33} V${A + 22} Q296 ${A + 12} 306 ${A + 12}Z`, '#fffdf6', 2.2, SEPIA) + partN02('pleaseN02b', note(350, A + 39, 'Please?', 26, 'middle')) + partN02('thanksN02b', note(350, A + 39, 'Thanks!', 26, 'middle')).replace('<g ', '<g visibility="hidden" ');
  let t = askRowN02b(0, '', bubble + arrowL(330, A + 78, 62)) + askRowN02b(1, '', arrowR(326, B + 34, 62) + arrowL(326, B + 74, 62));
  // the third row is the ground, cut through
  const soil = `M34 ${C + 54} Q300 ${C + 46} 566 ${C + 54} L566 ${C + 94} Q566 ${C + ROW_H_N02b} 554 ${C + ROW_H_N02b} L46 ${C + ROW_H_N02b} Q34 ${C + ROW_H_N02b} 34 ${C + 94}Z`;
  t += rct(34, C, 532, ROW_H_N02b, '#dcebf2', 0, 'none', { rx: 12 }) + pth(`M150 ${C} H554 Q566 ${C} 566 ${C + 12} V${C + 54} Q360 ${C + 47} 150 ${C + 51}Z`, '#dcebf2', 0, 'none') + pth(soil, '#9a6a40', 2, '#5a3a20');
  t += partN02('seedsN02b', [[-15, 0], [1, 5], [16, -1]].map(([x, y]) => circ(210 + x, C + 76 + y, 5.4, '#5d3018', 1.8, '#2e1a0c')).join(''));
  t += g(`translate(340,${C + 52})`, partN02('sproutN02b', pth('M0 24 C-2 14 1 8 0 -14', 'none', 4.4, '#62a046') + pth('M0 -12 C-8 -26 -24 -24 -27 -14 C-20 -5 -8 -6 0 -12Z', '#78b254', 2) + pth('M0 -12 C8 -28 24 -26 27 -16 C20 -6 8 -6 0 -12Z', '#62a046', 2) + pth('M0 20 q-5 7 -4 14 M0 22 q6 5 5 11', 'none', 2, '#f1e6d2')));
  t += g(`translate(484,${C + 48})`, partN02('grownN02b', g('scale(.84)', turnip())));
  t += arrowR(246, C + 30, 44) + arrowR(388, C + 30, 44) + rct(34, C, 532, ROW_H_N02b, 'none', 2.6, SEPIA, { rx: 12 });
  const word = (i, text, w) => rct(44, ROWS_N02b[i] + 12, w, 42, '#fbf3df', 1.6, SEPIA, { rx: 10 }) + note(44 + w / 2, ROWS_N02b[i] + 43, text, 30, 'middle');
  t += word(0, 'Ask', 76) + word(1, 'Swap', 92) + word(2, 'Grow', 92);
  t += partN02('askedN02b', smallTurnipN02b(), `translate(428,${A + 66})`) + partN02('eggsN02b', g('scale(.95)', eggsN02b()), `translate(284,${B + 62})`) + partN02('swappedN02b', smallTurnipN02b(), `translate(428,${B + 62})`);
  s += `<g data-tap="fairN02b">${t}</g>`;
  return s + note(300, 452, 'From seed to turnip: about two months.', 25, 'middle');
}
function poseFairN02b(part, t) {
  const K = (...k) => keysN02(t, k), [A, B, C] = ROWS_N02b, rest = k => K([5.1, 1], [5.35, k ? .05 : 1], [5.6, 1]);
  // each thing goes across in a hop, and at the very end is back where it was
  const over = (name, x0, x1, y, a, b, high, end) => { const u = t < 5.35 ? softN02(t, a, b) : 0, k = rest(end); moveN02(part, name, `translate(${f(x0 + (x1 - x0) * u)},${f(y - high * 4 * u * (1 - u))}) scale(${f3N02(k)})`); };
  seeN02(part, 'pleaseN02b', t < 1.25 || t > 5.3); seeN02(part, 'thanksN02b', t >= 1.25 && t <= 5.3);
  over('askedN02b', 428, 274, A + 66, .5, 1.2, -2, 1);
  over('eggsN02b', 284, 428, B + 62, 1.7, 2.5, 16, 1);
  over('swappedN02b', 428, 284, B + 62, 1.7, 2.5, -14, 1);
  const show = (a, b) => t <= 0 ? 1 : Math.max(.02, K([1.5, 1], [1.7, .02], [a, .02], [b, 1.12], [b + .15, 1]));
  moveN02(part, 'seedsN02b', `translate(0,${f(t <= 0 ? 0 : K([2.7, 0], [2.75, -66], [3.1, 0]))})`);
  moveN02(part, 'sproutN02b', `scale(${f3N02(show(3.2, 3.7))})`);
  moveN02(part, 'grownN02b', `scale(${f3N02(show(3.9, 4.6))})`);
  seeN02(part, 'grownN02b', t <= 1.7 || t > 3.9); seeN02(part, 'sproutN02b', t <= 1.7 || t > 3.2); seeN02(part, 'seedsN02b', t <= 1.7 || t > 2.75);
}
function tapFairN02b(c) { playN02(c, 5.65, poseFairN02b, 1.45, []); }

/* ---------- the corner: Boots and the turnip, continued ---------- */
// It has rolled off his head, and a thing that rolls must be chased. Tap: he
// pounces, and it squirts up and over and is off in front of him again.
Object.assign(CORNER_LIFE, {
  r2b: { h: 106, says: ['Come back!', 'Got it! …no.', 'Boing!'], draw: () => {
    const leaf = (a, k, c) => g(`translate(0,-13) rotate(${a}) scale(${k})`, pth('M-2 0 C-13 -8 -13 -25 0 -34 C13 -25 13 -8 2 0Z', c, 2.2));
    const ball = leaf(-34, .6, '#4f8a3c') + leaf(34, .6, '#4f8a3c') + leaf(0, .74, '#6ca84c') + circ(0, 0, 14, TURNIP_W, 2.4) + pth('M-13 -4 A14 14 0 0 1 13 -4 Q8 1 4 -3 Q0 1 -4 -3 Q-8 1 -13 -4Z', TURNIP_P, 0, 'none') + circ(0, 0, 14, 'none', 2.4) + pth('M-8 -7 Q-5 -11 0 -11', 'none', 2.2, 'rgba(255,255,255,.7)');
    return rdPuff(-52, -3, .7) + g('translate(-18,-2) scale(.86)', rdDo('rdPounce2b', rdRun({ head: rdHead(20, -76, 19, { tilt: 5, look: [1, .7] }) }))) +
      rdEdge(g('translate(36,-12)', rdDo('rdHop2b', rdDo('rdRoll2b', g('rotate(8)', ball)))) + pth('M12 1 h9 M8 -6 h8', 'none', 2.4, '#8a6a42')); } }
});
