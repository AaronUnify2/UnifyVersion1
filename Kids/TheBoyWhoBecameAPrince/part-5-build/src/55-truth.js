/* =====================================================================
   PART FIVE, new pages (30 December 2026)
   PAGES 46 TO 48: THE YOUNG MAN OWNS UP
   In the old lord's long room by candlelight, as on pages 44, 45 and 49
   (its night and its candles are p5NightRoom, in 27-house.js).
   ===================================================================== */

/* ---------- page 46: NotPrince5 ---------- */
// The young man’s cheeks went pink. “Your Majesty, I’m not really a prince. I’m a farmer’s son, and Boots is my cat.”
// He has taken off his velvet cape and holds it out over his two hands to
// the king, who stoops his head to listen. The princess, by the hearth,
// is not at all surprised. Boots, who was tiptoeing away behind him, has
// frozen in the middle of a step. Tap the young man: his cheeks glow. Tap
// Boots: only his eyes move.

// The young man without his cape: the same clothes, the gold belt and hem,
// and only the crimson cape gone.
const YOUNGMAN_NotPrince5 = Object.assign({}, PRINCE, { back: null, front: G => {
  const bw = G.hipW * 1.3, bottom = G.waistY + G.H * .2;
  return pth(`M${f(-bw)} ${f(bottom)} Q0 ${f(bottom + G.H * .015)} ${f(bw)} ${f(bottom)}`, 'none', 4, GOLD) +
    rct(-G.tw * 1.12, G.waistY - G.H * .022, G.tw * 2.24, G.H * .036, GOLD, 1.6) + rct(-G.H * .022, G.waistY - G.H * .03, G.H * .044, G.H * .052, '#f3d34a', 1.4, INK, { rx: 2 });
} });
// Both forearms held out together to the left of the picture, to carry
// something laid across them.
EXTRA_POSES.offerNearNotPrince5 = ({ sx, sy, side, H }) => [[sx + side * H * .07, sy + H * .15], [sx + side * H * .24, sy + H * .15]];
EXTRA_POSES.offerFarNotPrince5 = ({ sx, sy, side, H }) => [[sx + side * H * .01, sy + H * .17], [sx - side * H * .24, sy + H * .2]];
// Boots's eyes, wide, with the pupils slid to one side (look: -1 left, 1
// right, dy up or down): drawn over a catHead whose middle is at (hx, hy).
// The pupils are in their own group (cls), so that a tap can move only them.
function sideEyesNotPrince5(hx, hy, hr, look, dy, cls) {
  let s = '', p = '';
  for (const side of [-1, 1]) {
    const ex = hx + side * hr * .4, ey = hy - hr * .1;
    s += ell(ex, ey, hr * .25, hr * .27, '#eef3d8', hr * .06) + ell(ex, ey, hr * .235, hr * .255, CAT.eye, 0, 'none', { opacity: .55 });
    p += ell(ex + look * hr * .13, ey + dy * hr, hr * .1, hr * .15, INK, 0, 'none') + circ(ex + look * hr * .13 + hr * .035, ey + dy * hr - hr * .06, hr * .036, '#fff', 0, 'none');
  }
  return s + `<g class="${cls}">${p}</g>`;
}
// Tiptoeing away, one boot in the air, paws held up like a burglar's.
BOOTS_POSES.tiptoeNotPrince5 = {
  facing: 1, H: [0, -60], S: [4, -106], wh: 24, ws: 18, head: [12, -129, 0],
  legs: [[[-4, -60], [-10, -34], [-6, -12]], [[4, -60], [32, -56], [34, -28]]],
  arms: [[[9, -100], [30, -92], [36, -112]], [[-1, -100], [14, -80], [30, -90]]],
  tail: 'M-18 -56 C-40 -60 -36 -88 -52 -92 C-68 -96 -60 -118 -48 -122'
};

// SECOND PICTURE. What your body does when you have something hard to say,
// and what one long, slow breath out does about it. The top half of the
// young man, with his heart and tummy showing, and two lines of heartbeats:
// quick ones, then slow ones. (Breathing out slowly does slow the heart.)
function bodyNotPrince5(x, y, k, calm) {
  const sp = Object.assign({}, YOUNGMAN_NotPrince5, { vest: '#7f93c4' }), r = sp.headR, cy = -sp.H + r * 1.15, id = 'bodyNotPrince5' + (calm ? 'b' : 'a');
  let b = person(sp, { arms: { L: 'down', R: 'down' }, face: calm ? { eyes: 'closed', brows: 'normal', mouth: 'small' } : { eyes: 'wide', brows: 'worried', mouth: 'flat' } });
  b += [-1, 1].map(q => circ(q * r * .56, cy + r * .34, r * .3, '#e8433a', 0, 'none', { opacity: calm ? .15 : .75 })).join('');
  // the heart, a little to his left, as it really is
  b += g(`translate(7,-152) scale(${calm ? .8 : 1.1})`, pth('M0 14 C-20 0 -16 -16 -7 -15 Q-1 -14 0 -7 Q1 -14 7 -15 C16 -16 20 0 0 14Z', '#d8342e', 2));
  if (!calm) b += pth('M-18 -166 q-8 14 0 28 M31 -166 q8 14 0 28', 'none', 2.4, '#d8342e');
  // the tummy: butterflies, which are only a feeling, and then none
  if (!calm) for (const [bx, by, a, kk] of [[-9, -112, -18, 1], [10, -118, 16, .9], [2, -98, 6, .8]]) b += g(`translate(${bx},${by}) rotate(${a}) scale(${kk})`, pth('M0 0 C-10 -12 -16 -2 -8 2 C-14 6 -8 12 0 2 C8 12 14 6 8 2 C16 -2 10 -12 0 0Z', '#f4c542', 1.6) + ln(0, -5, 0, 6, INK, 2));
  return `<clipPath id="${id}"><rect x="-80" y="-250" width="160" height="172"/></clipPath>` + g(`translate(${x},${y}) scale(${k})`, `<g clip-path="url(#${id})">${b}</g>`);
}
function vNotPrince5() {
  let s = vigSheet('Why It’s Hard to Say', 146, 30);
  // left: just before
  s += bodyNotPrince5(152, 468, 1.42, false) + bodyNotPrince5(448, 468, 1.42, true);
  s += note(240, 150, 'warm cheeks', 24) + ln(236, 146, 178, 168, SEPIA, 1.6);
  s += note(240, 244, 'heart', 24) + note(240, 270, 'goes fast', 24) + ln(236, 246, 188, 252, SEPIA, 1.6);
  s += note(240, 322, 'fluttery', 24) + note(240, 348, 'tummy', 24) + ln(236, 326, 180, 312, SEPIA, 1.6);
  // the long breath out
  s += pth('M476 172 C506 166 520 182 544 172 M478 182 C504 180 518 194 540 188 M474 162 C500 152 516 166 536 156', 'none', 3, '#6d9ab8', { 'stroke-linecap': 'round' });
  s += note(520, 134, 'phew…', 26, 'middle');
  // heartbeats: quick, then slow, along the same length of line
  const beats = (x0, n, y, w) => { let d = `M${x0} ${y}`; const step = w / n; for (let i = 0; i < n; i++) d += ` h${f(step - 22)} l5 -20 l7 32 l6 -18 l4 6`; return pth(d, 'none', 3, '#c4332c', { 'stroke-linejoin': 'round' }); };
  s += beats(52, 6, 392, 200) + beats(348, 2, 392, 200);
  s += arrow(268, 392, 332, 392, 3);
  s += note(300, 440, 'A long, slow breath out', 25, 'middle') + note(300, 468, 'tells a fast heart to slow down.', 25, 'middle');
  return s;
}

/* ---------- page 47: Tail5 ---------- */
// Boots became very interested in his own tail.
// Close to the floor in the same room. Boots holds his tail in both paws
// and washes it with enormous concentration, but his eyes have slid
// sideways to the hem and the big shoes at the edge of the picture, which
// are the king's. Tap Boots: he chases the tail, round and round, falls
// over, and goes back to washing as if nothing had happened.

// Boots sitting, washing the end of his tail. Feet at (0, 0), about 100 tall.
function washTail5() {
  const F = CAT.fur, D = CAT.dark, W = CAT.white;
  let s = pth('M-28 0 C-36 -22 -27 -48 -15 -60 L15 -60 C27 -48 36 -22 28 0 Q0 5 -28 0Z', F, 2.4);
  s += pth('M-27 -30 Q-20 -33 -15 -28 M-29 -18 Q-21 -21 -17 -15 M27 -30 Q20 -33 15 -28 M29 -18 Q21 -21 17 -15', 'none', 2, D);
  s += pth('M-12 -60 C-17 -40 -11 -18 0 -12 C11 -18 17 -40 12 -60Z', W, 0, 'none');
  s += sitBoot(-1) + sitBoot(1);
  // the head, bent to its work, the tongue on the tail
  const hd = catHead(0, -78, 22, 'wide') + sideEyesNotPrince5(0, -78, 22, 1, .04, 'lookTail5');
  s += `<g class="nodTail5">${g('rotate(-9 0 -60)', hd + pth('M-3.6 -67.6 Q-4.6 -58 0 -57.4 Q4.6 -58 3.6 -67.6 Q0 -66 -3.6 -67.6Z', '#e58a92', 1.2) + ln(0, -66, 0, -60, '#b8606a', .9))}</g>`;
  // the tail: out from behind him, along the floor in front of his boots,
  // and up into his paws
  const d = 'M24 -4 C54 -6 60 11 34 12 C4 14 -46 16 -52 -4 C-56 -20 -42 -28 -30 -34 C-18 -40 -8 -46 1 -56';
  s += limb(d, 10, F) + pth(d, 'none', 10, D, { 'stroke-dasharray': '4 11', 'stroke-linecap': 'butt', 'stroke-dashoffset': '-8' });
  // his paws, holding it
  s += catArm([-15, -54], [-36, -52], [-37, -30]) + catArm([15, -53], [22, -33], [-15, -41]);
  return s;
}
// Chasing it: all four boots off the floor, side on, facing right, the tail
// arched right over his back so that its tip bobs just past his nose.
function chaseTail5() {
  const F = CAT.fur, D = CAT.dark, W = CAT.white, tail = 'M-32 -50 C-72 -66 -62 -122 -4 -124 C44 -126 84 -104 82 -66';
  let s = limb(tail, 9, F) + pth(tail, 'none', 9, D, { 'stroke-dasharray': '4 11', 'stroke-linecap': 'butt' });
  const leg = (a, b, c) => { const u = unit(b, c); return limb(`M${pt(a)} L${pt(b)}`, 11, F) + limb(`M${pt(b)} L${pt(c)}`, 11, LEATHER.boot) + g(`translate(${pt(c).replace(' ', ',')}) rotate(${f(Math.atan2(u[1], u[0]) * 180 / Math.PI - 90)})`, pth('M-7 -3 L7 -3 Q18 0 17 7 L-7 7Z', LEATHER.boot, 2.2) + ln(-7, 8, 17, 8, LEATHER.sole, 3) + pth('M-9 -16 L9 -16 L8 -8 L-8 -8Z', LEATHER.cuff, 1.8)); };
  s += leg([-24, -40], [-46, -30], [-58, -14]);
  s += limb('M22 -42 L46 -32 L62 -40', 9, D) + ell(63, -41, 6, 5, W, 1.6);
  s += pth('M-38 -44 C-40 -66 -14 -74 8 -72 C30 -70 38 -56 32 -42 C24 -26 -2 -24 -20 -28 C-32 -30 -38 -36 -38 -44Z', F, 2.4);
  s += pth('M-24 -66 Q-18 -56 -24 -48 M-10 -70 Q-4 -60 -10 -52 M4 -71 Q10 -62 4 -54', 'none', 2.2, D) + pth('M20 -56 C34 -54 34 -40 26 -34 C16 -32 10 -42 20 -56Z', W, 0, 'none');
  s += leg([-16, -34], [-18, -16], [-36, -8]);
  s += limb('M16 -36 L36 -18 L54 -22', 9.5, F) + ell(55, -23, 6.4, 5.2, W, 1.6);
  s += g('rotate(-16 40 -72)', catHead(42, -76, 20, 'bright', false, 'gasp'));
  return s;
}
// Fallen over: flat on his back, boots in the air, stars going round.
function flopTail5() {
  const F = CAT.fur, D = CAT.dark, W = CAT.white, tail = 'M40 -8 C66 0 84 -8 82 -26 C80 -38 68 -34 72 -26';
  let s = limb(tail, 9, F) + pth(tail, 'none', 9, D, { 'stroke-dasharray': '4 11', 'stroke-linecap': 'butt' });
  s += pth('M-26 -4 C-34 -26 -6 -42 18 -38 C42 -36 52 -20 46 -4 Q10 4 -26 -4Z', F, 2.4) + pth('M-16 -30 C0 -42 26 -40 36 -30 C24 -24 -4 -22 -16 -30Z', W, 0, 'none') + pth('M10 -4 q2 -8 -2 -14 M24 -4 q3 -8 -1 -14 M37 -5 q2 -6 -1 -12', 'none', 2.2, D);
  for (const [x, kx, ky, ax, ay, a] of [[20, 14, -52, 8, -74, -24], [36, 46, -52, 54, -72, 26]]) {
    s += limb(`M${x} -28 L${kx} ${ky}`, 12, F) + limb(`M${kx} ${ky} L${ax} ${ay}`, 12, LEATHER.boot);
    s += g(`translate(${ax},${ay}) rotate(${a})`, pth('M-7 4 L-7 -6 Q-8 -14 2 -15 L9 -14 Q12 -2 7 5Z', LEATHER.boot, 2.2) + ln(-7, -16, 10, -16, LEATHER.sole, 3));
  }
  s += limb('M-12 -30 L-24 -48', 9, F) + ell(-25, -50, 6.4, 6, W, 1.6) + limb('M-18 -10 L-46 2', 9, F) + ell(-48, 2, 6.6, 5, W, 1.6);
  // his head, upside down on the floor, his eyes going round
  let hd = catHead(0, 0, 21, 'closed');
  for (const q of [-1, 1]) hd += circ(q * 8.4, -2, 5.4, '#f3f0dc', 1.2) + pth(`M${q * 8.4} -2 m-1 0 a1.4 1.4 0 0 1 2.6 0 a2.6 2.6 0 0 1 -5 .4 a3.8 3.8 0 0 1 7 -1.6`, 'none', 1.2);
  s += g('translate(-46,-20) rotate(-104)', hd);
  // stars and dizzy lines
  s += ell(-52, -56, 34, 9, 'none', 1.8, '#f4ecd6', { 'stroke-dasharray': '7 6' }) + star4(-84, -58, 8, '#ffe27a') + star4(-46, -68, 7, '#ffe27a') + star4(-24, -52, 8, '#ffe27a');
  return s;
}
// The floor of the long room, close to: the same room as on the pages
// before, seen from nearer (2.1 times as big), with the corner by the
// window at the left.
const BOOTS_Tail5 = { x: 520, y: 716, k: 5.1 };
function pTail5() {
  const B = BOOTS_Tail5, k = 2.1;
  let s = g(`translate(${f(-300 * k)},${f(-409 * k)}) scale(${k})`, p5NightRoom('nightTail5'));
  // candlelight falling across the boards
  s += circ(560, 560, 560, 'url(#glowWarm)', 0, 'none', { opacity: .55 }) + ell(560, 770, 560, 90, 'rgba(255,205,120,.16)', 0, 'none');
  // the king, or as much of him as a cat can see: the ermine hem of his
  // robe and his great polished shoes
  s += ell(1080, 786, 330, 22, 'rgba(20,10,20,.4)', 0, 'none');
  const shoe = (x, y) => g(`translate(${x},${y})`, pth('M96 -64 C60 -62 20 -50 -40 -40 C-92 -32 -112 -14 -108 8 L96 10Z', '#33241c', 5) + pth('M-108 8 L96 10 L96 22 L-104 20Z', '#1c130e', 4) + pth('M-84 -14 C-60 -26 -30 -30 -4 -34', 'none', 7, '#6e5442', { 'stroke-linecap': 'round' }) + rct(12, -62, 40, 40, GOLD, 4, INK, { rx: 6, transform: 'rotate(-10 32 -42)' }) + rct(22, -52, 20, 20, '#33241c', 3, INK, { transform: 'rotate(-10 32 -42)' }));
  s += g('translate(1110,752) scale(4.3)', fineLines(person(Object.assign({}, KING, { shoes: 'none', pants: '#9e2b2f' }), { arms: { L: 'down', R: 'down' } }).replace(/<ellipse[^>]*fill="none"[^>]*>/g, ''), .5));
  s += shoe(1150, 768) + shoe(960, 774);
  // Boots
  s += ell(B.x + 6, B.y + 30, 300, 26, 'rgba(20,10,20,.42)', 0, 'none');
  const at = d => g(`translate(${B.x},${B.y}) scale(${B.k})`, fineLines(d, .5));
  const spin = pth(`M${B.x - 330} ${B.y - 60} q150 70 420 58 M${B.x + 320} ${B.y - 90} q-60 60 -190 82 M${B.x - 250} ${B.y - 10} q160 50 380 34`, 'none', 7, '#f4ecd6', { opacity: .7, 'stroke-linecap': 'round' });
  s += `<g data-tap="chaseTail5" data-px="${B.x}" data-py="${B.y - 520}">${rct(B.x - 250, B.y - 520, 560, 570, 'transparent', 0, 'none')}` +
    `<g class="washTail5">${at(washTail5())}</g><g class="runTail5">${spin}<g class="turnTail5">${at(chaseTail5())}</g></g><g class="flopTail5">${at(flopTail5())}</g></g>`;
  return s;
}
function tapChaseTail5(c) {
  if (c.el.classList.contains('dizzyTail5')) return;
  c.once(c.el, 'dizzyTail5', 5200);
  const { x, y } = BOOTS_Tail5;
  c.pop(x - 60, y - 560, 'round and round and…', 44, 100);
  c.pop(x + 60, y - 330, 'bump.', 50, 2350);
  c.pop(x + 250, y - 470, 'lick, lick', 40, 3900);
}
// SECOND PICTURE. Four real cat tails, and what each is saying.
function catStandTail5(tail, o = {}) {
  const F = CAT.fur, D = CAT.dark, W = CAT.white;
  let s = tail;
  for (const [x1, x2] of [[-20, -14], [26, 32]]) s += limb(`M${x1} -34 L${x2} -3`, 8.5, D) + ln(x2, -11, x2, -3, W, 8);
  s += o.arch ? pth('M-40 -34 C-42 -56 -20 -80 4 -76 C28 -74 40 -58 36 -40 C28 -28 16 -42 0 -40 C-16 -40 -32 -20 -40 -34Z', F, 2.4) : ell(0, -44, 42, 19, F, 2.4);
  for (let i = 0; i < 4; i++) { const y = o.arch ? -[56, 70, 72, 66][i] : -61; s += pth(`M${-24 + i * 13} ${y} q4 8 0 15`, 'none', 2.2, D); }
  if (o.arch) { let z = ''; for (let i = 0; i < 9; i++) { const a = Math.PI * (1.02 + i * .1), x = -2 + Math.cos(a) * 39, y = -40 + Math.sin(a) * 36; z += `M${f(x)} ${f(y)} l${f(Math.cos(a) * 9)} ${f(Math.sin(a) * 9)}`; } s += pth(z, 'none', 2.4, D); }
  for (const [x1, x2] of [[-28, -34], [18, 16]]) s += limb(`M${x1} -34 L${x2} -3`, 9, F) + ln(x2, -11, x2, -3, W, 8);
  return s + catHead(42, o.arch ? -58 : -66, 19, o.eyes || 'open');
}
function vTail5() {
  let s = vigSheet('What a Tail Is Saying', 147, 30);
  const F = CAT.fur, D = CAT.dark;
  const striped = (d, w = 9) => limb(d, w, F) + pth(d, 'none', w, D, { 'stroke-dasharray': '4 9', 'stroke-linecap': 'butt', 'stroke-dashoffset': '-5' });
  // straight up, with a little hook at the tip
  const up = striped('M-36 -50 C-46 -70 -42 -96 -42 -112 C-42 -124 -32 -126 -29 -118');
  // fluffed out like a bottle brush
  let brush = 'M-32 -46';
  { const pts = [[-36, -46], [-50, -62], [-56, -84], [-54, -108]], w = [7, 14, 17, 9]; const L = [], R = [];
    for (let i = 0; i <= 14; i++) { const t = i / 14 * 3, j = Math.min(2, Math.floor(t)), u = t - j, x = pts[j][0] + (pts[j + 1][0] - pts[j][0]) * u, y = pts[j][1] + (pts[j + 1][1] - pts[j][1]) * u, ww = (w[j] + (w[j + 1] - w[j]) * u) * (i % 2 ? 1.3 : .85); L.push([x - ww, y + ww * .25]); R.unshift([x + ww, y - ww * .1]); }
    brush = pth('M' + [...L, [-53, -124], ...R].map(q => `${f(q[0])} ${f(q[1])}`).join(' L') + 'Z', F, 2.2) + pth('M-54 -64 l12 -3 M-66 -76 l16 -3 M-66 -90 l15 -2 M-60 -104 l10 -1', 'none', 2.4, D); }
  // swishing from side to side: three places, two of them faint
  const swish = g('', striped('M-36 -46 C-58 -40 -70 -26 -88 -32'), { opacity: .3 }) + g('', striped('M-36 -50 C-56 -66 -62 -84 -82 -88'), { opacity: .3 }) + striped('M-36 -48 C-60 -56 -70 -58 -90 -62') + pth('M-88 -14 q-20 -10 -22 -26 M-84 -106 q-20 4 -28 18', 'none', 2.4, SEPIA, { 'stroke-linecap': 'round' }) ;
  // tucked round his feet
  const tuck = bootsCat('sit', { eyes: 'closed' }).replace(/<g class="ctail">.*?<\/g>/, '') + striped('M24 -8 C50 -6 46 8 20 7 C0 8 -14 8 -26 4');
  const put = (x, y, d, k = 1) => ell(x, y + 2, 62, 7, 'rgba(80,50,20,.18)', 0, 'none') + g(`translate(${x},${y}) scale(${k})`, d);
  s += put(170, 218, catStandTail5(up), 1.04) + put(440, 218, catStandTail5(brush, { arch: true, eyes: 'wide' }), 1.04);
  s += put(182, 398, catStandTail5(swish, { eyes: 'smug' }), 1.04) + put(440, 398, tuck, 1.22);
  s += note(166, 252, '“Hello!”', 27, 'middle') + note(440, 252, '“I’m frightened!”', 27, 'middle');
  s += note(166, 434, '“I’m cross.”', 27, 'middle') + note(440, 434, '“Leave me be.”', 27, 'middle');
  return s + note(300, 470, 'Look at the tail, and you’ll know.', 25, 'middle');
}
const ROBIN_Tail5 = [262, 286, 1.4, false];
const NOTE_Tail5 = 'Close to the floor of the same room. Boots sits in his boots with his tail wrapped round him, holding the end of it in both paws and washing it with enormous concentration, but his eyes have slid sideways to the ermine hem and the great buckled shoes at the edge of the picture: the king’s. The robin is on the pile of books behind him. Tap Boots: he chases his tail, “round and round and…”, falls flat on his back with stars going round, “bump.”, and goes back to washing as if nothing had happened, “lick, lick”. Beside it, four cats and what their tails are saying: straight up, “Hello!”; fluffed out like a brush, “I’m frightened!”; swishing from side to side, “I’m cross.”; and tucked round his feet, “Leave me be.”';

/* ---------- page 48: WhatCall5 ---------- */
// “I have met princes who never mended a thing,” said the king. “You mended a farm, a mill and a field in a single day. What would you call that?”
// The king has put the velvet cape back round the young man's shoulders
// with his own hands. Over the hearth, in the light of the candles, float
// the three things he mended in Part Four: the farm, the mill and the
// field. The princess beams. Boots, forgiven, stands very tall. Tap a
// vision: the turnips wiggle, the sails turn, the swales fill. Tap Boots:
// he bows, too low, and topples.

// A turnip plant and its leaf, copied from Part Four's farm (turnipPlant).
const LEAVES_WhatCall5 = ['#4f8a3c', '#62a046', '#78b254', '#57923f', '#6ca84c'];
function leafWhatCall5(col) {
  return pth('M-1.6 0 C-3 -8 -3 -14 -3 -18 C-8 -17 -11 -21 -9 -25 C-15 -27 -16 -35 -11 -38 C-13 -46 -6 -55 0 -58 C6 -55 13 -46 11 -38 C16 -35 15 -27 9 -25 C11 -21 8 -17 3 -18 C3 -14 3 -8 1.6 0Z', col, 1.8) + pth('M0 -2 C1 -20 0 -36 0 -50 M0 -28 l-6 -5 M0 -28 l6 -5 M0 -38 l-6 -5 M0 -38 l6 -5', 'none', 1.3, '#dfe8b8');
}
function turnipWhatCall5() {
  let s = '';
  for (const [a, k, c] of [[-58, .74, 3], [56, .76, 0], [-36, .94, 1], [34, .92, 4], [-12, 1.06, 2], [13, 1, 0]]) s += g(`translate(${f(a * .05)},-15) rotate(${a}) scale(${k})`, leafWhatCall5(LEAVES_WhatCall5[c]));
  s += pth('M-20 2 C-24 -12 -12 -19 0 -18 C12 -19 24 -12 20 2 Q0 8 -20 2Z', '#f8f2e4', 2.2) + pth('M-21 -3 C-22 -14 -12 -19 0 -18 C12 -19 22 -14 21 -3 C14 0 10 -4 4 -2 C-2 1 -8 -4 -21 -3Z', '#9c4f92', 0, 'none');
  return s + pth('M-20 2 C-24 -12 -12 -19 0 -18 C12 -19 24 -12 20 2', 'none', 2.2) + pth('M-28 3 q7 -5 13 0 t13 0 t13 0 t15 0 L24 8 L-24 8Z', '#7a5230', 0, 'none');
}
// The king's arms come round the young man from behind, one hand on each
// shoulder: where the hands must be is worked out from where the two stand.
const KING_WhatCall5 = { x: 560, y: 792, k: 1.36 }, YOUNG_WhatCall5 = { x: 606, y: 790, k: 1.2 }, BOOTS_WhatCall5 = { x: 268, y: 784, k: 1.62 };
const HANDS_WhatCall5 = (() => {
  const K = KING_WhatCall5, Y = YOUNG_WhatCall5;
  return [-1, 1].map(q => [(Y.x + q * 37 * Y.k - K.x) / K.k, (Y.y - 178 * Y.k - K.y) / K.k]);
})();
EXTRA_POSES.capeWhatCall5 = ({ sx, sy, side, H }) => {
  const h = HANDS_WhatCall5[side < 0 ? 0 : 1];
  return [[(sx + h[0]) / 2 + side * H * .1, (sy + h[1]) / 2 + 12], h];
};

// SECOND PICTURE. A mortise and tenon, held with a peg: the two pieces
// apart, then together, then cut open to show the peg going right through.
const WOOD_WhatCall5 = { face: '#d9b27a', side: '#b98a52', top: '#ecd09c', grain: '#a87c46', hole: '#5a3a20', peg: '#8a5a30' };
