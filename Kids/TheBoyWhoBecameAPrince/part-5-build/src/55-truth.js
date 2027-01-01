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
// The velvet cape, folded once over the two arms: its top fold at (0, 0),
// hanging down in soft folds, its gold hem and two gold clasps showing.
function capeOverArmsNotPrince5() {
  let s = pth('M-40 -6 C-44 26 -50 62 -46 88 Q-34 96 -22 88 Q-10 96 2 88 Q16 96 28 87 Q38 92 46 84 C48 56 42 24 40 -4 Q20 -16 0 -13 Q-22 -16 -40 -6Z', '#a3243a', 2.5);
  s += pth('M-45 83 Q-34 91 -22 83 Q-10 91 2 83 Q16 91 28 82 Q38 87 46 79', 'none', 4, GOLD);
  s += pth('M-24 -6 C-20 24 -30 58 -26 80 M0 -8 C4 24 -4 56 0 80 M22 -6 C18 26 28 52 26 78', 'none', 1.6, '#7a1a2a') + pth('M-34 -2 C-34 20 -38 40 -38 60 M10 -4 C12 14 10 30 11 46', 'none', 2, '#c9485c', { opacity: .8 });
  // the front edge, folded over the top, and its clasps
  s += pth('M-42 -4 C-42 8 -40 18 -36 26 Q0 36 38 24 C41 14 41 4 40 -4 Q20 -16 0 -13 Q-22 -16 -42 -4Z', '#b52b43', 2.2) + pth('M-36 24 Q0 34 38 22', 'none', 2.4, GOLD);
  return s + circ(-22, 12, 4.4, GOLD, 1.4) + circ(24, 11, 4.4, GOLD, 1.4);
}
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
const KING_NotPrince5 = { x: 516, y: 792, k: 1.36 }, YOUNG_NotPrince5 = { x: 750, y: 768, k: 1.22 }, BOOTS_NotPrince5 = { x: 944, y: 782, k: 1.5 };
function pNotPrince5() {
  const K = KING_NotPrince5, Y = YOUNG_NotPrince5, B = BOOTS_NotPrince5, YM = YOUNGMAN_NotPrince5;
  let s = p5NightRoom('nightNotPrince5');
  // the lantern set down on the floor between them, and its light
  s += circ(640, 700, 260, 'url(#glowWarm)', 0, 'none', { opacity: .8 }) + circ(760, 480, 230, 'url(#glowWarm)', 0, 'none', { opacity: .45 });
  s += g('translate(626,690) scale(1.6)', lantern());
  // the princess by the hearth, kindly, and not at all surprised
  s += g('translate(1104,740) scale(1.16)', longHair4(PRINCESS, -207) + person(PRINCESS, { arms: { L: 'clap', R: 'clap' }, tilt: -6, face: { eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' } }));
  // the king, bending his head to listen
  s += g(`translate(${K.x},${K.y}) scale(${K.k})`, person(KING, { arms: { L: 'down', R: 'down' }, tilt: 5, face: { eyes: 'open', look: 1, lookDown: true, brows: 'normal', mouth: 'smile' } }));
  // the young man, pink to the ears, holding out the cape; tap him and
  // his cheeks glow pinker
  const r = YM.headR, cy = -YM.H + r * 1.15;
  const glow = [-1, 1].map(q => circ(q * r * .56, cy + r * .34, r * .3, '#e8433a', 0, 'none', { opacity: .4 })).join('');
  const hot = [-1, 1].map(q => circ(q * r * .56, cy + r * .34, r * .42, '#f0382e', 0, 'none', { opacity: .75 }) + circ(q * r * 1.0, cy + r * .1, r * .2, '#f0382e', 0, 'none', { opacity: .7 })).join('');
  const him = person(YM, { arms: { L: 'offerNearNotPrince5', R: 'offerFarNotPrince5' }, face: { eyes: 'open', look: -1, brows: 'worried', mouth: 'say' } });
  const cape = g('translate(-76,-142)', capeOverArmsNotPrince5());
  // his thumbs, over the top of the cape
  const thumbs = circ(-100, -152, 7, YM.skin, 2.2) + circ(-46, -150, 7, YM.skin, 2.2);
  s += `<g data-tap="blushNotPrince5" data-px="${Y.x}" data-py="${f(Y.y - 262 * Y.k)}">${rct(Y.x - 60, Y.y - 245 * Y.k, 120, 245 * Y.k, 'transparent', 0, 'none')}${g(`translate(${Y.x},${Y.y}) scale(${Y.k})`, him + glow + `<g class="hotNotPrince5">${hot}</g>` + cape + thumbs)}</g>`;
  // Boots, frozen in the middle of a step, his eyes sliding back to them
  s += ell(B.x + 4, B.y + 2, 60, 8, 'rgba(20,10,20,.35)', 0, 'none');
  const boots = bootsUp('tiptoeNotPrince5', { eyes: 'wide' }) + sideEyesNotPrince5(12, -129, 22, -1, 0, 'pupilsNotPrince5');
  s += `<g data-tap="eyesNotPrince5" data-px="${B.x + 20}" data-py="${B.y - 250}">${rct(B.x - 92, B.y - 240, 178, 244, 'transparent', 0, 'none')}${g(`translate(${B.x},${B.y}) scale(${B.k})`, boots)}</g>`;
  return s;
}
function tapBlushNotPrince5(c) {
  if (c.el.classList.contains('glowNotPrince5')) return;
  c.once(c.el, 'glowNotPrince5', 2600);
}
// Nothing moves but his eyes: to the door, to the king, to us, and back.
function tapEyesNotPrince5(c) {
  if (c.el.classList.contains('shiftyNotPrince5')) return;
  c.once(c.el, 'shiftyNotPrince5', 3000);
}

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
const ROBIN_NotPrince5 = [1030, 206, .9, false];
const TAPS_NotPrince5 = { blushNotPrince5: tapBlushNotPrince5, eyesNotPrince5: tapEyesNotPrince5 };
const NOTE_NotPrince5 = 'The old lord’s long room again, the same night, the candles lit on the mantel. The young man has taken off his velvet cape and holds it out over his two hands to the king, his cheeks pink to the ears; without it he stands in the same blue coat and white sleeves. The king bends his head to listen, the lantern on the floor between them. The princess, by the hearth, looks on kindly, not at all surprised. Boots, who was tiptoeing away behind him, has frozen with one boot in the air and his eyes slid back to the king. The robin is on the mantel. Tap the young man: his cheeks glow pinker. Tap Boots: only his eyes move. Beside it, what your body does when something is hard to say: the young man with warm cheeks, a fast heart and butterflies in his tummy; then, after a long breath out, “phew…”, calm again. Under each, a line of heartbeats, quick and then slow. “A long, slow breath out tells a fast heart to slow down.”';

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
const TAPS_Tail5 = { chaseTail5: tapChaseTail5 };
const NOTE_Tail5 = 'Close to the floor of the same room. Boots sits in his boots with his tail wrapped round him, holding the end of it in both paws and washing it with enormous concentration, but his eyes have slid sideways to the ermine hem and the great buckled shoes at the edge of the picture: the king’s. The robin is on the pile of books behind him. Tap Boots: he chases his tail, “round and round and…”, falls flat on his back with stars going round, “bump.”, and goes back to washing as if nothing had happened, “lick, lick”. Beside it, four cats and what their tails are saying: straight up, “Hello!”; fluffed out like a brush, “I’m frightened!”; swishing from side to side, “I’m cross.”; and tucked round his feet, “Leave me be.”';

/* ---------- page 48: WhatCall5 ---------- */
// “I have met princes who never mended a thing,” said the king. “You mended a farm, a mill and a field in a single day. What would you call that?”
// The king has put the velvet cape back round the young man's shoulders
// with his own hands. Over the hearth, in the light of the candles, float
// the three things he mended in Part Four: the farm, the mill and the
// field. The princess beams. Boots, forgiven, stands very tall. Tap a
// vision: the turnips wiggle, the sails turn, the swales fill. Tap Boots:
// he bows, too low, and topples.

// The room is seen from a little lower than on the pages before (its
// drawing moved down), to make space over the hearth for the visions.
const DOWN_WhatCall5 = 74;
const FARM_WhatCall5 = [724, 122], MILL_WhatCall5 = [908, 116], FIELD_WhatCall5 = [1092, 122], R_WhatCall5 = 88;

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
// Each vision is a round picture, R across from its middle, in evening gold.
function visionWhatCall5(id, [x, y], tap, inner) {
  const R = R_WhatCall5;
  return circ(x, y, R * 1.9, 'url(#glowWarm)', 0, 'none') + `<g data-tap="${tap}" data-px="${x}" data-py="${y + 20}"><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${R}"/></clipPath>` +
    `<g clip-path="url(#${id})">${g(`translate(${x},${y})`, inner)}</g>` + circ(x, y, R + 3, 'none', 7, 'rgba(255,224,140,.55)') + circ(x, y, R, 'none', 2.4, '#ffe9a8') + '</g>';
}
function farmWhatCall5() {
  let s = rct(-95, -95, 190, 190, '#fbe3a6', 0, 'none') + circ(-44, -48, 15, '#fff3c4', 0, 'none');
  s += pth('M-95 4 Q-40 -22 10 -8 T95 -12 L95 95 L-95 95Z', '#a9c465', 1.6, '#6f8a3a');
  // the cottage: low, whitewashed, thatched
  s += g('translate(30,16) scale(.4)', rct(48, -236, 24, 70, '#b9a58a', 3) + rct(-100, -96, 200, 96, '#f4ead2', 3.4) + pth('M-132 -88 L-60 -196 L74 -196 L134 -88 Q0 -76 -132 -88Z', '#dcb456', 3.6) + pth('M-100 -96 L-50 -184 M-40 -92 L-14 -190 M24 -92 L20 -190 M84 -94 L52 -188', 'none', 2.4, '#a87c2a') + pth('M-20 0 L-20 -44 Q0 -66 20 -44 L20 0Z', '#4f7d3a', 3) + rct(-76, -62, 34, 30, '#ffd77a', 3) + rct(46, -62, 34, 30, '#ffd77a', 3));
  s += pth('M-95 34 Q0 22 95 32 L95 95 L-95 95Z', '#80562f', 1.6, '#5a3a1e') + pth('M-95 54 Q0 42 95 52', 'none', 2, '#5a3a1e');
  // the turnips, in their row
  [[-54, 74, .8], [0, 82, .96], [54, 74, .8]].forEach(([tx, ty, k], i) => { s += g(`translate(${tx},${ty}) scale(${k})`, `<g class="turnipWhatCall5" style="animation-delay:${i * .12}s">${turnipWhatCall5()}</g>`); });
  return s;
}
function millWhatCall5() {
  let s = rct(-95, -95, 190, 190, '#f9d99a', 0, 'none') + pth('M-95 40 L-62 -2 L-40 14 L-14 -14 L30 40Z', '#b9a2a8', 1.4, '#8a7480');
  s += pth('M-95 52 Q0 36 95 50 L95 95 L-95 95Z', '#b8b060', 1.6, '#7a7a3a');
  // the saw shed, and the timber tower on its stone foot
  s += rct(20, 26, 62, 44, '#6b4c34', 2) + pth('M14 28 L78 18 L90 34 L16 40Z', '#8a7360', 2) + circ(56, 52, 13, '#d5dbe0', 1.8) + circ(56, 52, 4, '#6d777e', 1);
  s += pth('M-26 66 L-15 -22 L15 -22 L26 66Z', '#b39a7c', 2.2) + pth('M5 -22 L15 -22 L26 66 L9 66Z', '#8f7860', 0, 'none', { opacity: .6 }) + pth('M-17 -6 h34 M-19 10 h38 M-21 26 h42 M-23 42 h46', 'none', 1.2, '#6f5c49');
  s += pth('M-30 74 L-27 60 L27 60 L30 74Z', '#a8a08e', 1.8) + pth('M-9 72 L-9 50 Q0 40 9 50 L9 72Z', '#2f2219', 1.8) + pth('M-17 -20 Q-14 -42 0 -44 Q14 -42 17 -20Z', '#57493f', 2.2);
  let sails = '';
  for (let i = 0; i < 4; i++) sails += g(`rotate(${i * 90 + 24})`, rct(12, 1.4, 44, 12, '#f3ead2', 1.6) + pth('M21 2 v11 M30 2 v11 M39 2 v11 M48 2 v11', 'none', 1, '#a8926e') + rct(0, -2, 58, 4, '#7c5f43', 1.4));
  s += g('translate(0,-26)', `<g class="sailsWhatCall5">${circ(0, 0, 58, 'none', 0, 'none') + sails + circ(0, 0, 5, GOLD, 1.6)}</g>`);
  return s;
}
function fieldWhatCall5() {
  let s = rct(-95, -95, 190, 190, '#fbdfa2', 0, 'none') + pth('M-95 -14 L-30 -70 L-8 -52 L18 -66 L95 0Z', '#b7a0ac', 1.4, '#8a7480') + pth('M-46 -56 L-30 -70 L-14 -57 L-24 -52 L-32 -58Z', '#fbf6ee', 1, '#8a7480');
  s += pth('M-95 -10 Q0 -34 95 -10 L95 95 L-95 95Z', '#a87a4c', 1.8, '#6b4a2a');
  for (const [y, w] of [[2, 9], [32, 12], [68, 16]]) {
    const d = dy => `M-100 ${f(y + dy)} Q0 ${f(y + dy - 24)} 100 ${f(y + dy)}`;
    // the bank below, the empty ditch, and the water that fills it
    s += pth(d(w * .95), 'none', w * .9 + 3, '#6b4a2a') + pth(d(w * .95), 'none', w * .9, '#8aae52') + pth(d(0), 'none', w + 3, '#5a3a1e') + pth(d(0), 'none', w, '#6e4a2c');
    s += pth(d(0), 'none', w * .5, '#a9cfe0') + `<g class="waterWhatCall5">${pth(d(0), 'none', w, '#6db3d6') + pth(d(-w * .15), 'none', w * .28, '#e8f7fc', { 'stroke-dasharray': '34 16 12 22' })}</g>`;
  }
  for (const [x, y, k] of [[-60, 0, .8], [-8, -8, .8], [52, -3, .8], [-44, 38, 1.1], [36, 38, 1.1]]) s += g(`translate(${x},${y}) scale(${k})`, circ(-6, 0, 7, '#5f8f3c', 1.4) + circ(6, 0, 7, '#6fa046', 1.4) + circ(0, -7, 8, '#7ab050', 1.4) + circ(-3, -5, 1.8, '#d8453a', 0, 'none') + circ(5, 0, 1.8, '#d8453a', 0, 'none'));
  return s;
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
// One of the king's hands on a shoulder, over the velvet: ermine cuff, the
// back of the hand and four fingers. q: -1 left, 1 right.
function kingHandWhatCall5(q) {
  let s = ell(q * 15, 1, 9, 12, '#fbf6ea', 2, INK, { transform: `rotate(${q * 14})` }) + pth(`M${q * 14} -4 l${q} 4 M${q * 17} 3 l${q} 4`, 'none', 1.6, INK);
  s += pth(`M${q * 12} -9 C${q * 2} -13 ${-q * 8} -9 ${-q * 9} -2 C${-q * 9} 6 ${q * 2} 11 ${q * 12} 9Z`, KING.skin, 2.2);
  for (const [x, y] of [[-8, -4], [-7, 2], [-3, 7]]) s += limb(`M${q * 2} ${f(y * .7)} L${q * x} ${y + 5}`, 4.4, KING.skin).replace(/stroke-width="9.4"/, 'stroke-width="7.6"');
  return s + ell(q * 5, -1, 7, 6, KING.skin, 0, 'none');
}
function pWhatCall5() {
  const K = KING_WhatCall5, Y = YOUNG_WhatCall5, B = BOOTS_WhatCall5, dn = DOWN_WhatCall5;
  // the ceiling, above the room's own drawing
  let s = rct(-10, -10, 1220, dn, '#2a2233', 0, 'none');
  for (let x = 40; x < 1200; x += 118) s += rct(x, -10, 34, dn - 2, '#3a2f43', 2, '#19131f');
  s = g(`translate(0,${dn})`, p5NightRoom('nightWhatCall5')) + s;
  // what the king sees, in the light rising from the candles
  s += pth(`M952 ${dn + 166} C930 ${dn + 120} 800 250 660 210 C600 60 760 0 930 -20 C1100 0 1230 40 1220 190 C1190 250 1140 ${dn + 130} 1108 ${dn + 166} C1080 ${dn + 130} 980 ${dn + 130} 952 ${dn + 166}Z`, '#ffd77a', 0, 'none', { opacity: .16 });
  s += visionWhatCall5('farmWhatCall5', FARM_WhatCall5, 'farmWhatCall5', farmWhatCall5());
  s += visionWhatCall5('millWhatCall5', MILL_WhatCall5, 'millWhatCall5', millWhatCall5());
  s += visionWhatCall5('fieldWhatCall5', FIELD_WhatCall5, 'fieldWhatCall5', fieldWhatCall5());
  for (const [x, y, r] of [[816, 40, 6], [1000, 40, 6], [818, 216, 7], [1000, 222, 6], [648, 66, 5], [960, 232, 4], [1100, 246, 4]]) s += star4(x, y, r, '#ffe9a8', { stroke: '#d9a948', 'stroke-width': .8 });
  // the lantern on the floor, and the warm light on them all
  s += circ(720, 640, 270, 'url(#glowWarm)', 0, 'none', { opacity: .7 }) + circ(600, 500, 300, 'url(#glowWarm)', 0, 'none', { opacity: .45 });
  s += g('translate(742,700) scale(1.6)', lantern());
  // the princess, beaming
  s += g('translate(884,770) scale(1.2)', longHair4(PRINCESS, -207) + person(PRINCESS, { arms: { L: 'heart', R: 'heart' }, tilt: -5, face: { eyes: 'open', look: -1, brows: 'normal', mouth: 'grin' } }));
  // the king, behind the young man, bending his head to him
  s += g(`translate(${K.x},${K.y}) scale(${K.k})`, person(KING, { arms: { L: 'capeWhatCall5', R: 'capeWhatCall5' }, tilt: 7, face: { eyes: 'open', look: 1, lookDown: true, brows: 'normal', mouth: 'talk' } }));
  // the young man, in his cape again, looking up at him
  s += g(`translate(${Y.x},${Y.y}) scale(${Y.k})`, person(PRINCE, { arms: { L: 'down', R: 'down' }, tilt: -7, face: { eyes: 'up', brows: 'normal', mouth: 'smile' } }) + [-1, 1].map(q => circ(q * 13, -PRINCE.H + PRINCE.headR * 1.5, 6.4, '#e0564a', 0, 'none', { opacity: .35, transform: `rotate(-7 0 -186)` })).join(''));
  // the king's own hands, on his shoulders
  s += g(`translate(${K.x},${K.y}) scale(${K.k})`, HANDS_WhatCall5.map((h, i) => g(`translate(${f(h[0])},${f(h[1])})`, kingHandWhatCall5(i ? 1 : -1))).join(''));
  // Boots, forgiven, as tall as a cat can stand; and his bow, one step
  // after another, shown in turn by the styles
  s += ell(B.x + 4, B.y + 2, 66, 9, 'rgba(20,10,20,.35)', 0, 'none');
  const at = d => g(`translate(${B.x},${B.y}) scale(${B.k})`, d);
  s += `<g data-tap="bowWhatCall5" data-px="${B.x + 20}" data-py="${B.y - 250}">${rct(B.x - 80, B.y - 260, 180, 266, 'transparent', 0, 'none')}` +
    `<g class="tallWhatCall5">${at(g('scale(1,1.08)', bootsUp('stand', { eyes: 'closed' })))}</g>` +
    `<g class="lowWhatCall5">${at(bootsUp('bow', { eyes: 'closed' }))}</g>` +
    `<g class="overWhatCall5">${at(g('translate(6,-20) rotate(44)', bootsUp('bow', { eyes: 'wide' })))}</g>` +
    `<g class="flatWhatCall5">${at(g('translate(-10,0)', flopTail5()))}</g></g>`;
  return s;
}
function tapFarmWhatCall5(c) {
  if (c.el.classList.contains('wiggleWhatCall5')) return;
  c.once(c.el, 'wiggleWhatCall5', 2000);
  c.pop(+c.el.dataset.px, +c.el.dataset.py + 110, 'wiggle, wiggle', 30);
}
function tapMillWhatCall5(c) {
  if (c.el.classList.contains('turnWhatCall5')) return;
  c.once(c.el, 'turnWhatCall5', 3200);
  c.pop(+c.el.dataset.px, +c.el.dataset.py + 110, 'whirr!', 34);
}
function tapFieldWhatCall5(c) {
  if (c.el.classList.contains('fillWhatCall5')) return;
  c.once(c.el, 'fillWhatCall5', 3200);
  c.pop(+c.el.dataset.px - 20, +c.el.dataset.py + 110, 'glug, glug', 30);
}
function tapBowWhatCall5(c) {
  if (c.el.classList.contains('toppleWhatCall5')) return;
  c.once(c.el, 'toppleWhatCall5', 4000);
  c.pop(+c.el.dataset.px, +c.el.dataset.py - 10, 'your servant…', 32, 200);
  c.pop(+c.el.dataset.px + 60, +c.el.dataset.py + 90, 'oof!', 40, 1750);
}

// SECOND PICTURE. A mortise and tenon, held with a peg: the two pieces
// apart, then together, then cut open to show the peg going right through.
const WOOD_WhatCall5 = { face: '#d9b27a', side: '#b98a52', top: '#ecd09c', grain: '#a87c46', hole: '#5a3a20', peg: '#8a5a30' };
function vWhatCall5() {
  const C = WOOD_WhatCall5;
  let s = vigSheet('What Makes a Good Joint', 148, 30);
  const grain = (x, y, w, h, up) => { let d = ''; for (let i = 1; i < 5; i++) d += up ? `M${f(x + w * i / 5)} ${y + 5} q${i % 2 ? 4 : -4} ${h / 2} 0 ${h - 10}` : `M${x + 5} ${f(y + h * i / 5)} q${w / 2} ${i % 2 ? 4 : -4} ${w - 10} 0`; return pth(d, 'none', 1.2, C.grain); };
  // 1: apart. The post with its slot, the rail with its tongue, the peg
  s += rct(50, 104, 56, 210, C.face, 2.4) + pth('M106 104 L128 92 L128 302 L106 314Z', C.side, 2.4) + pth('M50 104 L72 92 L128 92 L106 104Z', C.top, 2.4) + grain(50, 104, 56, 210, true);
  s += pth('M111 176 L123 169 L123 233 L111 240Z', C.hole, 2.2) + circ(78, 206, 8, C.hole, 2);
  s += rct(214, 176, 84, 64, C.face, 2.4) + pth('M214 176 L232 164 L316 164 L298 176Z', C.top, 2.4) + grain(214, 176, 84, 64);
  s += pth('M214 240 L214 176 L222 170 L222 234Z', C.side, 1.6);
  s += rct(160, 184, 56, 44, C.face, 2.4) + pth('M160 184 L168 178 L222 178 L216 184Z', C.top, 2) + circ(186, 206, 8, C.hole, 2) + pth('M165 196 h12 M196 214 h14', 'none', 1.2, C.grain);
  s += arrow(156, 206, 134, 206, 3);
  // labels for it
  s += note(146, 134, 'a slot…', 25) + ln(152, 142, 122, 172, SEPIA, 1.6);
  s += note(196, 276, '…and a tongue', 25) + ln(200, 258, 190, 232, SEPIA, 1.6) + note(196, 302, 'that just fits', 25);
  // 2: together, cut open: the tongue inside the post, the peg through both
  const x0 = 392;
  s += rct(x0, 104, 70, 210, C.face, 2.4) + grain(x0, 104, 70, 210, true);
  s += rct(x0 + 70, 176, 92, 64, C.face, 2.4) + grain(x0 + 70, 176, 92, 64);
  s += rct(x0 + 10, 184, 62, 44, '#ecd3a0', 2.2, INK) + pth(`M${x0 + 14} 194 h52 M${x0 + 14} 218 h52`, 'none', 1.2, C.grain);
  s += circ(x0 + 38, 206, 11, C.peg, 2.4) + circ(x0 + 38, 206, 5, 'none', 1.2, '#5a3a1e');
  s += note(486, 134, 'a peg', 25) + note(486, 158, 'locks it', 25) + ln(484, 144, x0 + 46, 197, SEPIA, 1.6);
  // the pull that cannot part them
  s += arrow(530, 262, 566, 262, 3) + note(478, 290, 'pull:', 25) + note(478, 316, 'it holds!', 25);
  s += arrow(332, 208, 374, 208, 3.4);
  // under it: a mallet and pegs
  s += g('translate(120,364) rotate(-20)', rct(-4, -4, 74, 9, '#a87c46', 2) + rct(-32, -20, 40, 40, '#8a5a30', 2.4, INK, { rx: 4 }) + pth('M-24 -10 h24 M-26 4 h28', 'none', 1.2, '#5a3a1e'));
  for (const [px, py, a] of [[232, 354, 12], [268, 360, -8], [300, 352, 20]]) s += g(`translate(${px},${py}) rotate(${a + 90})`, pth('M-24 -6 L14 -6 L26 0 L14 6 L-24 6Z', C.peg, 2) + ell(-24, 0, 3, 6, '#b98a52', 1.6));
  s += note(326, 356, 'wooden pegs,', 25) + note(326, 382, 'and not one nail', 25);
  s += note(300, 436, 'Cut to fit and pegged tight, a wooden joint', 24, 'middle') + note(300, 464, 'can hold up a roof for hundreds of years.', 24, 'middle');
  return s;
}
const ROBIN_WhatCall5 = [470, 122, .9, false];
const TAPS_WhatCall5 = { farmWhatCall5: tapFarmWhatCall5, millWhatCall5: tapMillWhatCall5, fieldWhatCall5: tapFieldWhatCall5, bowWhatCall5: tapBowWhatCall5 };
const NOTE_WhatCall5 = 'The same room. The king stands behind the young man and has put the velvet cape back round him with his own hands, which rest on his shoulders; the young man looks up at him, and the king looks down, smiling and talking. Over the hearth, in the light rising from the two candles, float three round golden visions of what he mended in Part Four: the farm with its turnips, the windmill and the field with its swales. The princess beams. Boots, forgiven, stands as tall as a cat can, paws on hips. The robin is on the curtain rail. Tap the farm: the turnips wiggle, “wiggle, wiggle”. Tap the mill: the sails go once round, “whirr!”. Tap the field: the swales fill to the brim, “glug, glug”, and it soaks away. Tap Boots: he bows, “your servant…”, too low, and topples over, “oof!”, then stands tall again. Beside it, how mended wood holds: a post with a slot, a rail with a tongue that just fits, and a wooden peg through them both that locks it. “Cut to fit and pegged tight, a wooden joint can hold up a roof for hundreds of years.”';
