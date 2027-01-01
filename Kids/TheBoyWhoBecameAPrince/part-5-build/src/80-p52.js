/* =====================================================================
   PAGE 52 · this house is yours
   The biggest gift in the story, and we are close to it: the old iron key,
   as long as an arm, in the king's two hands, and the young man's open
   hands under it. Between their faces is the window, and the bare mountain
   in the moonlight. Tap the key: the king lets go, and it is so heavy that
   the young man goes down with it, CLUNK. Boots gets underneath, and the
   three of them heave it up together, and laugh. The next tap gives it back
   to the king. Tap the mountain: for a moment it is green with trees.
   (The close-up people are in 80-p49.js.)
   ===================================================================== */

/* ---------- the key ---------- */

// The key, lying level: its ring on the left, its teeth on the right, its
// middle at 0,0, about 430 long.
function keyV52() {
  const I = '#4f555d', L = '#8d959e', D = '#363b42';
  let s = pth('M-176 34 C-188 78 -214 96 -222 134 L-204 124 L-194 142 C-186 100 -164 84 -160 38Z', '#b5342a', 4) + pth('M-166 36 C-164 80 -148 100 -152 142 L-138 128 L-124 138 C-126 96 -144 72 -148 34Z', '#c9473a', 4);
  // the ring, like a clover leaf
  for (const [x, y] of [[-184, -34], [-184, 34], [-214, 0]]) s += circ(x, y, 27, 'none', 27, INK) + circ(x, y, 27, 'none', 16, I);
  for (const [x, y] of [[-184, -34], [-184, 34], [-214, 0]]) s += pth(`M${x - 17} ${y - 18} A25 25 0 0 1 ${x + 8} ${y - 24}`, 'none', 4, L);
  s += rct(-158, -20, 24, 40, I, 5, INK, { rx: 6 });
  s += rct(-136, -14, 340, 28, I, 5, INK, { rx: 8 }) + pth('M-122 -6 H192', 'none', 5, L) + pth('M-120 8 H190', 'none', 4, D);
  for (const x of [-112, -98, 66]) s += rct(x, -19, 9, 38, I, 4, INK, { rx: 4 });
  // the teeth
  s += pth('M110 12 L110 82 L136 82 L136 52 L152 52 L152 82 L174 82 L174 40 L188 40 L188 82 L202 82 L202 12Z', I, 5) + pth('M117 22 V74 M159 58 V74', 'none', 4, L);
  return s + circ(208, 0, 13, I, 5);
}
// A hand closed round the key from underneath, its four fingertips showing
// in front and its thumb behind. x, y: the middle of it; u: how big a finger
// is; k: 1 if the arm comes from the left, -1 from the right.
function gripV52(x, y, u, k, skin) {
  const P = (a, b) => `${f(x + k * a * u)} ${f(y + b * u)}`;
  let s = pth(`M${P(-2, -.7)} C${P(-1.95, -1.5)} ${P(-1.1, -1.55)} ${P(-1, -.95)} C${P(-.9, -1.7)} ${P(0, -1.7)} ${P(.05, -.98)} C${P(.15, -1.6)} ${P(1, -1.55)} ${P(1, -.85)} C${P(1.15, -1.3)} ${P(1.85, -1.2)} ${P(1.85, -.5)} C${P(1.95, .7)} ${P(1.7, 1.25)} ${P(.9, 1.4)} C${P(0, 1.62)} ${P(-1.2, 1.55)} ${P(-1.9, 1.1)} Q${P(-2.5, .2)} ${P(-2, -.7)}Z`, skin, u * .25);
  s += pth(`M${P(-1, -.9)} Q${P(-1.12, -.1)} ${P(-.95, .6)} M${P(.05, -.92)} Q${P(-.04, -.1)} ${P(.08, .62)} M${P(1, -.8)} Q${P(.92, 0)} ${P(.98, .5)}`, 'none', u * .15);
  return s + pth(`M${P(-1.68, -1)} q${f(k * u * .16)} ${f(-u * .16)} ${f(k * u * .36)} 0 M${P(-.62, -1.16)} q${f(k * u * .16)} ${f(-u * .16)} ${f(k * u * .36)} 0 M${P(.36, -1.08)} q${f(k * u * .16)} ${f(-u * .16)} ${f(k * u * .34)} 0`, 'none', u * .1, '#b98a62');
}
// An open hand held out palm up, its fingers pointing away from the arm.
function openHandV52(x, y, u, k, skin) {
  const P = (a, b) => `${f(x + k * a * u)} ${f(y + b * u)}`;
  // the thumb, up at the back; then the palm and the fingers, a little curled
  let s = pth(`M${P(-.9, -.2)} Q${P(-.2, -1.7)} ${P(.9, -2)}`, 'none', u * 1.2, INK) + pth(`M${P(-.9, -.2)} Q${P(-.2, -1.7)} ${P(.9, -2)}`, 'none', u * .74, skin);
  s += pth(`M${P(-2.2, -.75)} C${P(-.8, -.5)} ${P(.4, .1)} ${P(1.6, -.05)} C${P(2.5, -.2)} ${P(3.1, -.75)} ${P(3.55, -1.25)} C${P(3.95, -1.5)} ${P(4.35, -1.1)} ${P(4.1, -.65)} C${P(3.5, .5)} ${P(2.6, 1.25)} ${P(1.2, 1.4)} C${P(-.3, 1.55)} ${P(-1.5, 1.35)} ${P(-2.3, .95)} Q${P(-2.7, 0)} ${P(-2.2, -.75)}Z`, skin, u * .25);
  return s + pth(`M${P(1.5, .55)} C${P(2.4, .45)} ${P(3.1, -.1)} ${P(3.75, -.85)} M${P(1.3, 1)} C${P(2.1, .95)} ${P(2.9, .55)} ${P(3.5, .05)}`, 'none', u * .13) + pth(`M${P(-.4, .35)} q${f(k * u * .6)} ${f(u * .35)} ${f(k * u * 1.2)} ${f(u * .3)}`, 'none', u * .1, '#c08f66');
}

/* ---------- their heads, from the side ---------- */

// The young man from the side, looking to the left. o: look, lid, brow (up),
// worry, smile, open (his mouth), pink, tilt.
function youngSideV52(r, o) {
  const X = u => f(u * r), Y = v => f(v * r), skin = PRINCE.skin, hair = PRINCE.hair, w = r * .06;
  let s = pth(`M${X(.3)} ${Y(-.95)} C${X(-.4)} ${Y(-1)} ${X(-.86)} ${Y(-.7)} ${X(-.92)} ${Y(-.26)} Q${X(-.92)} ${Y(-.1)} ${X(-.97)} ${Y(0)} Q${X(-1.2)} ${Y(.13)} ${X(-1.13)} ${Y(.24)} Q${X(-1.06)} ${Y(.31)} ${X(-.93)} ${Y(.29)} C${X(-.95)} ${Y(.5)} ${X(-.9)} ${Y(.72)} ${X(-.7)} ${Y(.88 + o.open * .05)} C${X(-.4)} ${Y(1.06)} ${X(.3)} ${Y(1.02)} ${X(.6)} ${Y(.72)} L${X(.9)} ${Y(-.3)}Z`, skin, w);
  s += circ(-r * .44, r * .4, r * (.3 + .1 * o.pink), 'url(#blushV49)', 0, 'none', { opacity: f(.35 + .65 * o.pink) });
  s += eyeV49(-r * .6, r * .02, r * .15, r * .2, o.look, o.lid, skin, BROWN_V49);
  const b = -.27 - o.brow * .1;
  s += pth(`M${X(-.8)} ${Y(b - .05 * o.worry)} Q${X(-.62)} ${Y(b - .1)} ${X(-.42)} ${Y(b + .01 + .07 * o.worry)}`, 'none', r * .078, '#53300f');
  // his mouth: shut, or laughing
  if (o.open > .08) s += pth(`M${X(-.93)} ${Y(.5)} Q${X(-.68)} ${Y(.56)} ${X(-.46)} ${Y(.4)} C${X(-.44)} ${Y(.5 + .28 * o.open)} ${X(-.72)} ${Y(.56 + .32 * o.open)} ${X(-.9)} ${Y(.54 + .2 * o.open)}Z`, '#7a2a24', r * .05) + (o.open > .5 ? pth(`M${X(-.84)} ${Y(.53 + .2 * o.open)} Q${X(-.7)} ${Y(.5 + .12 * o.open)} ${X(-.58)} ${Y(.56 + .1 * o.open)}`, 'none', r * .06, '#d9776c') : '');
  else s += pth(`M${X(-.92)} ${Y(.52)} Q${X(-.76)} ${Y(.53 + .06 * o.smile)} ${X(-.58)} ${Y(.5 - .08 * o.smile)}`, 'none', r * .055);
  // his hair, falling to his neck, and his ear
  s += pth(`M${X(-.98)} ${Y(-.3)} L${X(-.74)} ${Y(-.5)} L${X(-.6)} ${Y(-.32)} L${X(-.4)} ${Y(-.54)} L${X(-.26)} ${Y(-.3)} L${X(-.1)} ${Y(-.46)} L${X(-.02)} ${Y(.02)} L${X(.12)} ${Y(-.1)} L${X(.44)} ${Y(.1)} L${X(.4)} ${Y(.66)} L${X(.56)} ${Y(.86)} L${X(.68)} ${Y(.7)} L${X(.84)} ${Y(.9)} L${X(.92)} ${Y(.6)} C${X(1.3)} ${Y(0)} ${X(1.16)} ${Y(-1)} ${X(.4)} ${Y(-1.22)} L${X(.24)} ${Y(-1.34)} L${X(.1)} ${Y(-1.24)} C${X(-.5)} ${Y(-1.28)} ${X(-1.06)} ${Y(-.9)} ${X(-.98)} ${Y(-.3)}Z`, hair, w);
  s += pth(`M${X(-.5)} ${Y(-.94)} q${X(.3)} ${Y(-.14)} ${X(.64)} ${Y(-.02)} M${X(.5)} ${Y(-.86)} q${X(.3)} ${Y(.24)} ${X(.36)} ${Y(.6)} M${X(.6)} ${Y(-.3)} q${X(.1)} ${Y(.4)} ${X(-.02)} ${Y(.8)} M${X(.86)} ${Y(.02)} q${X(.04)} ${Y(.3)} ${X(-.06)} ${Y(.54)}`, 'none', r * .034, '#5a3418');
  s += ell(r * .2, r * .16, r * .16, r * .23, tintV49(skin, '#ee7462', o.pink * .6), r * .05) + pth(`M${X(.15)} ${Y(.07)} q${X(.13)} ${Y(.02)} ${X(.06)} ${Y(.19)}`, 'none', r * .028, '#a8683f');
  return g(`rotate(${f(o.tilt)} ${f(r * .3)} ${f(r)})`, s);
}

/* ---------- who is where ---------- */

const KEY_V52 = { x: 602, y: 530, k: 1.24 }, KINGAT_V52 = { x: 226, y: 236, r: 112 }, MANAT_V52 = { x: 968, y: 282, r: 92 };
// key: how far it has gone down (0 in the king's hands, 1 as far as it goes, and
// less than nothing when it is up in the air); tip: degrees. man: how far he
// has gone down with it. give: the king's hands, 0 on the key, 1 drawn back.
// boots: 0 out of sight, 1 underneath, pushing.
const GIVE_V52 = { key: 0, tip: -2, man: 0, give: 0, hold: 0, boots: 0, puff: 0,
  klook: [-.8, .12], klid: .24, kbrow: .25, ksmile: .8, ktilt: -4, klaugh: 0,
  mlook: [-.5, .8], mlid: 0, mbrow: .9, mworry: .4, msmile: .4, mopen: .3, mpink: .25, mtilt: 4 };
// All three of them holding it up, laughing.
const OURS_V52 = Object.assign({}, GIVE_V52, { key: -.22, tip: 1, man: 0, give: 0, hold: 1, boots: 1, kbrow: .6, ksmile: 1, klid: .97, klaugh: 1, ktilt: 3, mlook: [-.7, -.2], mlid: .97, mbrow: .8, mworry: 0, msmile: 1, mopen: .95, mpink: .5, mtilt: -5 });
const DROP_V52 = 190;

function shapeV52(o) {
  const K = KINGAT_V52, M = MANAT_V52, ky = KEY_V52.y + o.key * DROP_V52, kx = KEY_V52.x, my = o.man * DROP_V52, red = '#9e2b2f', fur = '#fbf6ea', U = 20;
  const at = (dx, dy) => { const a = o.tip * Math.PI / 180; return [kx + dx * Math.cos(a) - dy * Math.sin(a), ky + dx * Math.sin(a) + dy * Math.cos(a)]; };
  // where the hands are: the king's, near the ring; the young man's under the
  // teeth, waiting, or holding it himself. [near, far]
  const back = o.give, kh = [[-128, 8], [-34, 6]].map(([a, b], i) => { const p = at(a, b); return [mixV45(p[0], [430, 492][i], back), mixV45(p[1], KEY_V52.y + [-4, -34][i], back)]; });
  const mh = [[[150, 8], [762, 672]], [[64, 6], [700, 644]]].map(([[a, b], w]) => { const p = at(a, b); return [mixV45(w[0], p[0], o.hold), mixV45(w[1], p[1], o.hold)]; });
  const holds = o.hold > .55, gives = back > .45, hand = (h, k, skin, open, u) => open ? openHandV52(h[0], h[1], u, k, skin) : gripV52(h[0], h[1], u, k, skin);
  // an arm from shoulder to hand, with a fur cuff at the wrist
  const arm = (a, h, len, out, w, cw, col) => {
    const e = elbowV51(a, h, Math.max(len, Math.hypot(h[0] - a[0], h[1] - a[1]) / 2 + 8), out), t = 1 - 38 / Math.hypot(h[0] - e[0], h[1] - e[1]), q = [mixV45(e[0], h[0], t), mixV45(e[1], h[1], t)], d = `M${pt(a)} L${pt(e)} L${pt(q)}`;
    return pth(d, 'none', w + 11, INK) + pth(d, 'none', w, col) + g(`translate(${pt(q).replace(' ', ',')}) rotate(${f(Math.atan2(h[1] - e[1], h[0] - e[0]) * 180 / Math.PI)})`, rct(-16, -cw, 30, cw * 2, fur, 5, INK, { rx: 12 }));
  };
  const ks = [[214, 470], [300, 446]], ms = [[M.x + 26, 458 + my], [M.x - 54, 452 + my]];
  const farK = arm(ks[1], kh[1], 130, 1, 56, 37, '#8a2429'), nearK = arm(ks[0], kh[0], 176, 1, 60, 40, red);
  const farM = arm(ms[1], mh[1], 116, -1, 48, 31, '#ddd3ba'), nearM = arm(ms[0], mh[0], 124, -1, 52, 33, PRINCE.shirt);
  let s = farK;
  // the king's body: crimson, with ermine over his shoulders
  s += pth('M330 480 C366 580 378 690 386 820 L-20 820 L-20 440Z', red, 6);
  for (const [a, c] of [[300, 326], [210, 224], [110, 112], [20, 10]]) s += pth(`M${a} 590 C${a + 4} 670 ${c} 740 ${c} 812`, 'none', 5, 'rgba(70,10,24,.55)');
  s += pth('M322 352 C366 378 392 430 400 496 Q404 536 394 548 Q290 606 176 602 Q70 598 -20 566 L-20 378 C20 350 70 338 110 334Z', fur, 6);
  for (const [x, y] of [[352, 446], [358, 520], [288, 496], [284, 562], [210, 530], [140, 480], [132, 560], [68, 430], [58, 520], [140, 394]]) s += pth(`M${x} ${y} l-6 18 M${x} ${y} l6 18 M${x} ${y} v21`, 'none', 4);
  // (his head looks to the right: it is the head of page 49 turned round)
  s += g(`translate(${K.x},${K.y}) scale(-1,1)`, kingSideV49(K.r, { look: o.klook, lid: o.klid, brow: o.kbrow, smile: o.ksmile, tilt: o.ktilt, open: o.klaugh }));
  // the young man: his blue coat, and the crimson cape on his shoulders again
  const Y = y => f(y + my), mx = M.x;
  let m = pth(`M${mx + 70} ${Y(378)} C${mx + 170} ${Y(400)} ${mx + 214} ${Y(560)} 1222 ${Y(700)} L1222 1000 L${mx - 10} 1000 L${mx + 20} ${Y(430)}Z`, '#8f1f33', 6);
  m += pth(`M${mx - 92} ${Y(420)} C${mx - 124} ${Y(520)} ${mx - 96} ${Y(640)} ${mx - 92} 1000 L${mx + 120} 1000 L${mx + 104} ${Y(420)}Z`, PRINCE.vest, 6);
  m += pth(`M${mx - 20} ${Y(360)} L${mx - 24} ${Y(404)} L${mx + 52} ${Y(404)} L${mx + 48} ${Y(352)}Z`, '#eabf98', 5) + pth(`M${mx - 88} ${Y(700)} h206 v36 h-206Z`, GOLD, 4.6);
  m += pth(`M${mx - 40} ${Y(392)} Q${mx - 84} ${Y(402)} ${mx - 96} ${Y(440)} L${mx - 60} ${Y(474)} L${mx - 18} ${Y(412)}Z`, PRINCE.shirt, 4.6);
  s += g('', m);
  // Boots, underneath, with both paws up
  if (o.boots > .01) s += bootsUnderV52(o, at(16, 20));
  // open hands are behind the key, and hands that hold it are in front
  const kingHands = hand(kh[1], 1, KING.skin, gives, U) + nearK + hand(kh[0], 1, KING.skin, gives, U * 1.05);
  const manHands = farM + hand(mh[1], -1, PRINCE.skin, !holds, U * .86) + nearM + hand(mh[0], -1, PRINCE.skin, !holds, U * .92);
  const key = g(`translate(${f(kx)},${f(ky)}) rotate(${f(o.tip)}) scale(${KEY_V52.k})`, keyV52());
  s += (holds ? '' : manHands) + (gives ? kingHands : '') + key + (gives ? '' : kingHands) + (holds ? manHands : '');
  // the cape over his near shoulder, its clasp, and his head
  s += pth(`M${mx - 30} ${Y(398)} C${mx + 10} ${Y(380)} ${mx + 70} ${Y(370)} ${mx + 104} ${Y(392)} C${mx + 156} ${Y(420)} ${mx + 170} ${Y(500)} ${mx + 150} ${Y(540)} C${mx + 100} ${Y(520)} ${mx + 30} ${Y(500)} ${mx - 34} ${Y(430)}Z`, '#a3243a', 6) + pth(`M${mx - 30} ${Y(430)} C${mx + 30} ${Y(494)} ${mx + 94} ${Y(514)} ${mx + 148} ${Y(532)}`, 'none', 6, GOLD) + circ(mx - 34, 414 + my, 12, GOLD, 4);
  s += g(`translate(${mx},${f(M.y + my)})`, youngSideV52(M.r, { look: o.mlook, lid: o.mlid, brow: o.mbrow, worry: o.mworry, smile: o.msmile, open: o.mopen, pink: o.mpink, tilt: o.mtilt }));
  // the bump, when it comes down
  if (o.puff > .02) for (const [a, k] of [[-190, 1], [-110, 1.2], [100, 1.2], [190, 1]]) s += g(`translate(${f(kx + a * (1 + o.puff * .5))},${f(800 - o.puff * 34)}) scale(${f(k * (1 + o.puff))})`, pth('M-16 8 C-28 6 -26 -10 -14 -9 C-12 -20 6 -20 8 -11 C20 -14 24 2 12 7Z', '#f3dfb8', 3, '#a8835a'), { opacity: f(1 - o.puff * .9) });
  return s;
}
// Boots, both paws against the key at p, his cheeks puffed out with the effort.
function bootsUnderV52(o, p) {
  const k = 2.5, y = p[1] + 412 + (1 - o.boots) * 240, x = p[0], laugh = o.mopen > .8 && o.key < 0, paw = -165, L = a => [[a, -98], [a * 2.3, (-98 + paw) / 2], [a * 1.25, paw + 7]];
  let s = catTail('M16 -46 C48 -46 66 -76 58 -106 C54 -122 40 -120 44 -110') + catTorso([0, -56], [0, -104], 25, 19, 0);
  for (const a of [-16, 16]) s += catArm(...L(a));
  s += catHead(0, -127, 22, 'closed', false, laugh ? .55 : 0) + (laugh ? '' : pth('M-15 -119 q-6 3 -3 8 M15 -119 q6 3 3 8', 'none', 1.6, CAT.dark));
  return g(`translate(${f(x)},${f(y)}) scale(${k})`, fineLines(s, .9));
}

/* ---------- the picture ---------- */

// The mountain in the window, by moonlight; and green with trees again.
function moonViewV52() {
  return p5NightSky('skyV52', 420) + p5Star(40, 60, 5) + p5Star(120, 130, 4) + p5Star(318, 64, 5) + p5Star(206, 40, 4) + p5Star(372, 150, 4) + p5Moon(304, 128, 26) + p5Night(bareMountain(196, 420, 560, 250), .5) + pth('M-60 404 C80 384 240 402 460 390 L460 560 L-60 560Z', '#57603f', 0, 'none');
}
function greenViewV52() {
  let s = g('', p5Night(northMountain(196, 420, 560, 250), .12)) + pth('M-60 404 C80 384 240 402 460 390 L460 560 L-60 560Z', '#7fae4e', 0, 'none');
  const q = rng(52);
  for (let i = 0; i < 9; i++) s += leafyTree(-10 + i * 50 + q() * 16, 424 + q() * 16, 44 + q() * 22, 300 + i, 'summer');
  return s;
}
// An order on the wall like the three false ones, but this one is true: it has
// the king's own seal, in wax, and not a jam tart's. (The sheet is as big as
// theirs, 236 by 316, about 0,0.)
function trueOrderV52() {
  let s = pth('M-119 -157 C-60 -161 20 -154 118 -159 C121 -90 116 -20 120 40 C118 80 121 120 117 158 C60 155 -30 161 -118 157 C-121 90 -116 30 -120 -40Z', '#f6ead0', 4) + `<text x="0" y="-106" font-family="${HAND}" font-size="33" font-weight="bold" fill="${INK}" text-anchor="middle">The king said:</text>` + pth('M-98 -90 Q0 -97 98 -91', 'none', 3.4, SEPIA);
  // the house: two gables and a door between them, and smoke from the chimney
  s += rct(-62, -66, 16, 34, '#b5603f', 3) + rct(44, -66, 16, 34, '#b5603f', 3) + pth('M-92 -6 L-76 -42 H76 L92 -6Z', '#5d5a78', 3) + rct(-84, -8, 168, 58, '#e6d3a3', 3);
  for (const x of [-52, 52]) s += pth(`M${x - 30} 50 V-10 L${x} -46 L${x + 30} -10 V50Z`, '#e6d3a3', 3) + [-12, 12].map(d => rct(x + d - 7, 2, 14, 18, '#ffd98a', 2.4)).join('');
  s += pth('M-13 50 V20 Q0 6 13 20 V50Z', '#2f6b46', 3) + circ(6, 35, 1.8, GOLD, 1);
  return s + g('translate(0,106) rotate(-5)', waxSealO4(1.06)) + circ(0, -143, 7, '#8a8f94', 2.6);
}
function pKeyV52() {
  let s = `<defs>${BLUSH_V49}<radialGradient id="fireV52" gradientUnits="userSpaceOnUse" cx="610" cy="800" r="860"><stop offset="0" stop-color="#ffcf7e" stop-opacity=".95"/><stop offset=".4" stop-color="#f4ab5c" stop-opacity=".6"/><stop offset=".76" stop-color="#c97a4c" stop-opacity=".26"/><stop offset="1" stop-color="#8a5a4a" stop-opacity="0"/></radialGradient></defs>`;
  s += roomV49(590, .75) + `<g class="fireglowV52" style="pointer-events:none">${rct(-10, -10, 1220, 820, 'url(#fireV52)', 0, 'none')}</g>`;
  s += g('translate(1107,122) rotate(2)', g('translate(6,7)', rct(-76, -101, 152, 202, 'rgba(40,20,30,.3)', 0, 'none')) + g('scale(.64)', trueOrderV52()));
  // the window, and the curtains held back on each side of it
  s += `<g data-tap="greenV52" data-px="600" data-py="150">${windowV49('viewV52', 404, 20, 392, 396, g('translate(404,20)', moonViewV52() + `<g class="greenV52" style="opacity:0">${greenViewV52()}</g>`), [], [])}`;
  s += rct(404, 168, 392, 12, '#9c8f9a', 2.6) + rct(534, 20, 12, 396, '#9c8f9a', 2.6) + rct(662, 20, 12, 396, '#9c8f9a', 2.6) + '</g>' + rct(364, 436, 472, 24, '#b79f97', 4);
  // everybody
  s += `<g data-tap="keyV52" data-px="600" data-py="470"><g class="handsV52">${shapeV52(GIVE_V52)}</g></g>`;
  // firelight from below, on all of them
  return s + `<g class="fireglowV52" style="pointer-events:none">${ell(600, 830, 620, 220, 'url(#glowWarm)', 0, 'none', { opacity: .55 })}</g>`;
}

/* ---------- what happens ---------- */

const setV52 = (pg, o) => { pg.querySelector('.handsV52').innerHTML = shapeV52(o); };
const FALLS_V52 = [
  [.45, { give: .25, hold: .6, mworry: 0, mbrow: 1 }], [.7, { give: 1, hold: 1, kbrow: .5 }],
  // down it goes, and he goes with it
  [1.05, { key: 1, man: .92, tip: 7, mlook: [-.5, 1], mopen: .8, mworry: 1, kbrow: 1, klid: 0, klook: [-.8, .9] }], [1.5, { puff: 1, tip: 4 }], [1.9, { puff: 0, mlook: [-.9, -.8], mopen: .2, mpink: .7 }],
  // Boots gets under it; one heave, and it is not enough
  [2.4, { boots: 1 }], [2.9, { key: .74, man: .7, tip: 0, mlid: .96, mworry: .7, give: 1 }], [3.2, { key: .9, man: .84, tip: 3 }],
  // and the king takes hold as well: up!
  [3.7, { give: 0, klook: [-.7, .7], klid: .3 }], [4.5, { key: -.3, man: -.04, tip: -1, klid: .9 }], [4.9, { key: -.22, man: 0, mlid: .97, mworry: 0 }], [5.3, OURS_V52]
];
function tapKeyV52(c) {
  const pg = c.pg;
  if (pg.playingV45) return;
  if (pg.oursV52) {
    // back into the king's hands, to be given again
    pg.oursV52 = false;
    const back = [[.5, Object.assign({}, GIVE_V52, { key: -.1, hold: .7, boots: .2 })], [1.1, GIVE_V52]];
    playV45(pg, 1.1, t => setV52(pg, whenV49(OURS_V52, back, t)), () => setV52(pg, GIVE_V52));
    return;
  }
  pg.oursV52 = true;
  playV45(pg, 7, t => {
    const o = whenV49(GIVE_V52, FALLS_V52, t);
    // they shake with laughing
    if (t > 5.1) { const q = Math.sin(t * 17) * (1 - partV45(t, 6.3, 7)); o.key += q * .012; o.man += q * .014; o.ktilt += q * 1.6; o.mtilt -= q * 2; }
    setV52(pg, o);
  }, () => setV52(pg, OURS_V52));
  if (reduceMotion.matches) return;
  sayV45(c, 664, 560, 'CLUNK!', 100, 1.02);
  sayV45(c, 600, 480, 'hnnngh…', 54, 2.5);
  sayV45(c, 590, 420, 'heave… HO!', 74, 3.9);
  sayV45(c, 600, 300, 'ha ha ha!', 56, 5.3);
}
// Tap the mountain: a moment of how it was, and how it could be.
function tapGreenV52(c) {
  const el = c.pg.querySelector('.greenV52');
  if (el.busyV52) return;
  if (reduceMotion.matches) { el.style.opacity = +el.style.opacity ? 0 : 1; return; }
  el.busyV52 = true;
  const t0 = performance.now(), step = now => {
    if (!el.isConnected) return;
    const t = Math.max(0, (now - t0) / 1000);
    el.style.opacity = f(100 * (partV45(t, 0, 1.3) - partV45(t, 3.2, 4.8))) / 100;
    if (t < 4.8) requestAnimationFrame(step); else { el.style.opacity = 0; el.busyV52 = false; }
  };
  requestAnimationFrame(step);
}
const TAPS_V52 = { keyV52: tapKeyV52, greenV52: tapGreenV52, lockV52: c => tapLockV52(c) };
const NOTE_V52 = 'Close to them now, in the firelight. The king, on the left, is holding out the key of the house: a huge old iron key as long as an arm, with a red ribbon on its ring. The young man, his crimson cape on his shoulders again, has both hands open under it and can hardly believe it. Between them, through the window, the bare mountain stands under the moon, all stumps, and the robin sits on the window sill. On the wall behind the young man hangs one more order, “The king said:”, with a picture of this house; and this one is true, for it has the king’s own seal in red wax, with the crown and the open book, and not a jam tart’s. Tap the key: the king lets go, and it is so heavy that the young man goes right down with it, “CLUNK!”. Boots gets underneath and pushes, “hnnngh…”, and it goes up a little and down again; then the king takes hold as well, “heave… HO!”, and up it comes, and all three of them laugh, “ha ha ha!”. They stay like that, holding it together. Tap again, and the king has it back, to give it once more. Tap the mountain in the window: for a moment it is green with trees, and then it is bare again. Beside it, how an old lock works, cut open: the key turns, its end pushes up the lever that was holding the bolt, and slides the bolt across into the door frame. Tap it, and the key locks the door, “clack!”, and unlocks it, “click!”.';

/* ---------- beside the words: how an old lock works ---------- */

// An old lock with a lever in it, cut open, the door's edge on the right.
// The bolt cannot move while the lever's peg sits in a notch on top of it.
// The key's bit turns round P: it pushes up the belly of the lever, which
// lifts the peg out of the notch, and then it catches in the slot under the
// bolt and carries the bolt along. When it has passed, the lever drops and
// its peg falls into the next notch. turn: degrees, 0 when the bit points
// straight up, from -180 to 180. way: 1 locking, -1 unlocking.
const LOCK_V52 = { x: 226, y: 301, L: 74, w: 11, bolt: 253, meet: 48, lever: 80, arm: 152, peg: 306 };
// How far past P the side of the bit reaches, where it touches the slot.
const reachV52 = a => { const K = LOCK_V52, q = a * Math.PI / 180; return a < 0 ? (K.y - K.bolt) * Math.tan(q) + K.w / Math.cos(q) : K.L * Math.sin(q) + K.w * Math.cos(q); };
function lockV52(turn, way) {
  const K = LOCK_V52, m = K.meet, slide = reachV52(m) - reachV52(-m), a = way * turn;
  const gone = a <= -m ? 0 : a >= m ? 1 : (reachV52(a) - reachV52(-m)) / slide, at = slide * (way > 0 ? gone : 1 - gone);
  const q = turn * Math.PI / 180, top = Math.abs(turn) < 75 ? K.y - K.L * Math.cos(q) - K.w * Math.abs(Math.sin(q)) : 999;
  const lift = Math.max(0, K.bolt + 5 - top), up = -Math.asin(lift / K.arm) * 180 / Math.PI;
  const slot = K.x + reachV52(-m), w = reachV52(m) + reachV52(-m), T = K.bolt - 36, brass = '#d9a441';
  // the lever, hung on a pin at the left, its belly under the bolt; a spring holds it down
  const px = K.lever, py = T - 22, tip = [px + (K.peg + 14 - px) * Math.cos(up * Math.PI / 180), py - 10 + (K.peg + 14 - px) * Math.sin(up * Math.PI / 180)];
  let s = pth(`M${px + 22} 143 C${px + 90} 128 ${f(tip[0] - 70)} ${f(mixV45(140, tip[1] - 30, .5))} ${f(tip[0] - 24)} ${f(tip[1] - 3)}`, 'none', 6.5, INK) + pth(`M${px + 22} 143 C${px + 90} 128 ${f(tip[0] - 70)} ${f(mixV45(140, tip[1] - 30, .5))} ${f(tip[0] - 24)} ${f(tip[1] - 3)}`, 'none', 3, '#c4c9ce');
  const lever = pth(`M${px - 14} ${py} A14 14 0 0 1 ${px} ${py - 14} L${K.peg + 12} ${py - 12} Q${K.peg + 18} ${py - 12} ${K.peg + 18} ${py - 4} L${K.peg + 18} ${py + 10} L${K.x + 74} ${py + 10} L${K.x + 66} ${K.bolt - 6} Q${K.x + 62} ${K.bolt + 5} ${K.x + 46} ${K.bolt + 5} L${K.x - 46} ${K.bolt + 5} Q${K.x - 62} ${K.bolt + 5} ${K.x - 66} ${K.bolt - 6} L${K.x - 74} ${py + 12} L${px} ${py + 14} A14 14 0 0 1 ${px - 14} ${py}Z`, brass, 2.6);
  s += g(`rotate(${f(up)} ${px} ${py})`, lever);
  // the bolt, with two notches on top and the slot underneath
  const n = x => `L${f(x - 9)} ${T} L${f(x - 9)} ${T + 14} L${f(x + 9)} ${T + 14} L${f(x + 9)} ${T} `;
  s += g(`translate(${f(at)},0)`, pth(`M112 ${T} ${n(K.peg - slide)}${n(K.peg)}L436 ${T} L436 ${K.bolt} L${f(slot)} ${K.bolt} L${f(slot)} ${K.bolt - 29} L${f(slot - w)} ${K.bolt - 29} L${f(slot - w)} ${K.bolt} L112 ${K.bolt}Z`, '#a9b0b7', 2.6) + pth(`M${K.peg + 16} ${T + 6} H428`, 'none', 2.4, '#dfe3e6'));
  // the lever's peg, in front of the bolt
  s += g(`rotate(${f(up)} ${px} ${py})`, rct(K.peg - 6, py - 2, 12, T + 13 - py, brass, 2.4) + circ(px, py, 5.5, DV5_IRON, 2));
  // the key, seen end on, its bit turning
  return s + g(`translate(${K.x},${K.y}) rotate(${f(turn)})`, pth(`M-${K.w} 4 L-${K.w} -${K.L} L${K.w} -${K.L} L${K.w} 4Z`, DV5_IRON, 2.6) + ln(-K.w + 5, -K.L + 6, -K.w + 5, -22, DV5_STEEL, 2)) + circ(K.x, K.y, 17, DV5_IRON, 2.8) + circ(K.x, K.y, 7, '#2e3238', 1.6, DV5_STEEL);
}
function vLockV52() {
  let s = vigSheet('How an Old Lock Works', 525, 30);
  const wood = '#c99a63', grain = '#a87a48';
  // the door, with the lock let into it, and the frame it shuts against
  s += rct(40, 110, 396, 290, wood, 2.8) + pth('M50 120 q-4 130 1 270 M428 120 q4 130 -1 270', 'none', 1.5, grain) + rct(456, 110, 102, 290, wood, 2.8) + pth('M540 118 q-8 130 2 274 M474 118 q5 40 -2 88 M474 276 q5 60 -2 116', 'none', 1.5, grain) + pth('M456 213 L548 213 L548 257 L456 257', '#4a3020', 2.4);
  s += rct(56, 122, 364, 266, DV5_IRON, 2.8, INK, { rx: 8 }) + rct(66, 132, 344, 246, '#efe9da', 1.8, INK, { rx: 4 });
  s += note(262, 364, 'the key turns', 24) + arcArrow(226, 301, 50, 62, 150, 3) + `<g class="lockV52">${lockV52(0, 1)}</g>`;
  s += note(66, 99, 'the lever goes up', 24) + note(556, 99, 'the bolt slides', 24, 'end') + arrow(464, 190, 540, 190, 3.2);
  s += note(300, 434, 'The lever stops the bolt. A wrong key', 24, 'middle') + note(300, 465, 'cannot lift it, so the door stays shut.', 24, 'middle');
  return `<g data-tap="lockV52" data-px="300" data-py="240">${s}</g>`;
}
// Tap it: the key turns on, and the bolt shoots home; it turns all the way
// back, and the bolt is drawn in again; and it stops half-way, as it was.
function tapLockV52(c) {
  const el = c.pg.querySelector('.lockV52');
  if (el.busyV52 || reduceMotion.matches) return;
  el.busyV52 = true;
  c.pop(470, 300, 'clack!', 34, 750);
  c.pop(470, 300, 'click!', 34, 3050);
  const t0 = performance.now(), step = now => {
    if (!el.isConnected) return;
    const t = Math.max(0, (now - t0) / 1000);
    let a = [0, 1];
    if (t < 1.5) a = [180 * partV45(t, 0, 1.5), 1];
    else if (t < 4.1) a = [180 - 360 * partV45(t, 2.1, 4.1), -1];
    else if (t < 5.9) a = [-180 + 180 * partV45(t, 4.5, 5.9), 1];
    el.innerHTML = lockV52(a[0], a[1]);
    if (t < 5.9) requestAnimationFrame(step); else el.busyV52 = false;
  };
  requestAnimationFrame(step);
}
