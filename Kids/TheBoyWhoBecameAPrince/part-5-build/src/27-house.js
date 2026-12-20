/* =====================================================================
   PART FIVE: AT THE OLD LORD'S HOUSE (pages 24 to 27)
   Night is falling. The house, its gate and its long room are Part Four's
   own drawings (borrowed/part-4.js), seen now by lamplight.
   ===================================================================== */

// Nightfall on something drawn for the daytime: every colour darkened and
// turned towards the deep blue of the evening; k (0 to 1) how far.
function p5Night(svg, k = 1) {
  return svg.replace(/#([0-9a-fA-F]{6})\b/g, (m, hex) => {
    const c = [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16));
    const dark = [c[0] * (1 - .5 * k) + 10 * k, c[1] * (1 - .48 * k) + 12 * k, c[2] * (1 - .3 * k) + 34 * k];
    return '#' + dark.map(v => Math.round(Math.min(255, v)).toString(16).padStart(2, '0')).join('');
  });
}
// The sky as night falls, deep blue overhead and the last of the sunset
// low down behind the hills (its foot at y1).
function p5NightSky(id, y1) {
  return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${y1}"><stop offset="0" stop-color="#171d48"/><stop offset=".42" stop-color="#2d3369"/><stop offset=".72" stop-color="#655385"/><stop offset=".9" stop-color="#bf7d74"/><stop offset="1" stop-color="#eaa874"/></linearGradient>` +
    rct(-10, -10, 1220, y1 + 20, `url(#${id})`, 0, 'none');
}
// A new moon, a thin crescent, its middle at (x, y).
function p5Moon(x, y, r) {
  return `<radialGradient id="moonGlow5"><stop offset="0" stop-color="#fff6cf" stop-opacity=".34"/><stop offset=".4" stop-color="#fff6cf" stop-opacity=".1"/><stop offset="1" stop-color="#fff6cf" stop-opacity="0"/></radialGradient>` + circ(x, y, r * 4, 'url(#moonGlow5)', 0, 'none') +
    pth(`M${x} ${y - r} A${r} ${r} 0 1 0 ${x} ${y + r} A${f(r * .78)} ${r} 0 1 1 ${x} ${y - r}Z`, '#fff4d0', 1.6, '#c9a44a');
}

/* ---------- page 24 ---------- */

// Where things stand: the house and its gate, as Part Four drew them on its
// page 19, from the same place in the road.
const P5_HOUSE24 = { x: 680, y: 572, k: .98 };
const P5_GATE24 = { x: 680, y: 744, k: 1.12 };
// The KEEP OUT sign, hung back on its nail on the open gate.
const P5_SIGN24 = { x: 838, y: 652, k: 1.12 };
// The carriage, pulled up on the road just short of the gate.
const P5_COACH24 = { x: 128, y: 800, k: 1.04 };

// The front door of the house standing open, lit up inside: drawn over the
// house's own shut door, in the house's units.
function p5OpenDoor24() {
  const arch = 'M-36 -10 L-36 -92 Q-36 -118 0 -120 Q36 -118 36 -92 L36 -10Z';
  return pth(arch, '#ffd98c', 3) + pth(arch, 'url(#glowWarm)', 0, 'none') +
    // the hall inside: a far wall, a rug, and the foot of the stairs
    pth('M-36 -10 L-24 -40 L24 -40 L36 -10Z', '#e0a050', 0, 'none', { opacity: .6 }) + pth('M-14 -40 L14 -40 L20 -18 L-20 -18Z', '#b5342a', 1.4, '#7a2a20', { opacity: .7 }) +
    // the door itself, swung open into the hall on its left-hand hinges
    pth('M-36 -10 L-36 -92 Q-36 -110 -24 -116 L-24 -18Z', MANOR.door, 2.4) + circ(-28, -58, 3, GOLD, 1.2);
}
// The KEEP OUT sign's other side: bare wood, with WELCOME chalked on it, and
// a paw print for a name. The same board as the front (keepOutSign), hanging
// from the same nail.
function p5WelcomeSign() {
  const chalk = '#fbf8ef';
  const board = rct(-66, -34, 132, 62, '#b88f5a', 3, INK, { rx: 3 }) + pth('M-60 -20 h50 M-12 -20 h68 M-58 4 h36 M-16 4 h70 M-56 18 h112', 'none', 1.4, '#8d6a3a') +
    `<text x="-4" y="2" text-anchor="middle" font-family="${HAND}" font-weight="bold" font-size="21" fill="${chalk}" stroke="${chalk}" stroke-width=".5">WELCOME</text>` +
    pth('M-50 12 Q-6 7 34 13', 'none', 2.2, chalk, { 'stroke-linecap': 'round', opacity: .85 }) +
    g('translate(48,14) rotate(-12) scale(.62)', ell(0, 4, 7, 6, chalk, 0, 'none') + circ(-8, -5, 3, chalk, 0, 'none') + circ(-3, -9, 3, chalk, 0, 'none') + circ(3, -9, 3, chalk, 0, 'none') + circ(8, -5, 3, chalk, 0, 'none')) + circ(-44, -22, 3.4, '#4d555b', 1) + circ(46, -24, 2.6, '#2c2016', 0, 'none');
  return g('rotate(13 -44 -22)', board);
}
// Page 24: When at last they reached the old lord's house, Boots was waiting
// on the doorstep. The house from the road, as on Part Four's page 19, but
// the day is over: the sky is deep blue, the first stars are out and a new
// moon is up over the bare mountain. The carriage has pulled up outside the
// gate, its lamps lit, the king at its window and the prince and princess
// at the other. The front door stands open with the light on inside, and on
// the top step, in the light, Boots bows low. A lantern hangs on the
// gatepost, and in its light the KEEP OUT sign is back on its nail. Tap the
// sign: it flips over, and on the back Boots has chalked WELCOME.
function p5Page24() {
  const H = P5_HOUSE24, G = P5_GATE24, S = P5_SIGN24, C = P5_COACH24;
  let s = p5NightSky('sky24', 500);
  s += p5Moon(1076, 96, 26);
  for (const [x, y, r] of [[96, 60, 5], [214, 132, 3.6], [330, 46, 4.4], [452, 104, 3], [572, 34, 3.6], [820, 52, 4.4], [930, 140, 3], [1150, 196, 3.6], [1010, 24, 3], [150, 230, 3], [1140, 40, 3]]) s += p5Star(x, y, r);
  // the bare mountain, dark against the last of the light
  s += p5Night(bareMountain(700, 488, 1360, 400), .9);
  // what used to be the lawn
  s += pth('M-10 474 C260 458 520 470 760 462 C960 458 1100 466 1210 456 L1210 810 L-10 810Z', '#4c4f46', 2.4, '#2c2e2a');
  // the house, with its door open and the hall lit, and the path to the gate
  s += g(`translate(${H.x},${H.y}) scale(${H.k})`, p5Night(manorHouse({ ogre: true }), .92) + p5OpenDoor24());
  const path = `M${H.x - 44} ${H.y + 4} L${H.x + 44} ${H.y + 4} L${G.x + 90} ${G.y - 4} L${G.x - 90} ${G.y - 4}Z`;
  s += pth(path, '#9a8c6c', 2.2, '#6a5e44');
  // the garden wall and the gate, standing open as Boots left it
  s += pth('M-10 742 C300 734 900 734 1210 742 L1210 810 L-10 810Z', '#5d5c46', 2.2, '#34332a') + pth(`M${G.x - 102} 742 L${G.x + 102} 742 L${G.x + 190} 812 L${G.x - 190} 812Z`, '#7e7660', 2.2, '#5a5440');
  s += g(`translate(${G.x},${G.y}) scale(${G.k})`, p5Night(manorGate({ open: true, reach: 760 }), .7));
  // the carriage, pulled up at the gate
  s += ell(C.x + 202, C.y + 2, 290, 13, 'rgba(10,10,30,.35)', 0, 'none') + g(`translate(${C.x},${C.y}) scale(${C.k})`, p5Night(northCoach({ king: false, two: false }), .55));
  // the night gathering round the edges, away from the lit door
  s += `<radialGradient id="night24" gradientUnits="userSpaceOnUse" cx="${H.x}" cy="${H.y - 90}" r="820"><stop offset="0" stop-color="#120f30" stop-opacity="0"/><stop offset=".28" stop-color="#120f30" stop-opacity="0"/><stop offset="1" stop-color="#120f30" stop-opacity=".55"/></radialGradient>` + rct(-10, -10, 1220, 820, 'url(#night24)', 0, 'none');

  // ---- the lights, and what they light ----
  // the light from the door, down the steps and along the path
  s += circ(H.x, H.y - 60, 200, 'url(#glowWarm)', 0, 'none', { opacity: .75 });
  s += pth(`M${H.x - 40} ${H.y - 10} L${H.x + 40} ${H.y - 10} L${G.x + 130} ${G.y - 4} L${G.x - 130} ${G.y - 4}Z`, 'url(#glowWarm)', 0, 'none', { opacity: .5 }) + pth(path, 'rgba(255,214,140,.34)', 0, 'none');
  // Boots on the top step, bowing low to the carriage
  s += ell(H.x - 4, H.y - 12, 44, 5, 'rgba(60,30,10,.35)', 0, 'none') + g(`translate(${H.x - 6},${H.y - 13}) scale(-.7,.7)`, bootsUp('bow', { eyes: 'closed' }));
  // a lantern on the gatepost, and the sign in its light
  const px = G.x + 118 * G.k, lx = px + 36, ly = G.y - 172 * G.k;
  s += circ(lx, ly + 30, 130, 'url(#glowWarm)', 0, 'none', { opacity: .85 });
  s += pth(`M${f(px + 24)} ${f(ly - 6)} L${f(lx)} ${f(ly - 6)} L${f(lx)} ${f(ly)}`, 'none', 4, INK) + g(`translate(${f(lx)},${f(ly)}) scale(1.3)`, lantern());
  s += `<g data-tap="flip24" data-px="${S.x}" data-py="${S.y - 50}">${rct(S.x - 90, S.y - 60, 180, 110, 'transparent', 0, 'none')}${g(`translate(${S.x},${S.y}) scale(${S.k})`, keepOutSign().replace('class="keepout"', 'class="keepout front24"') + `<g class="back24">${p5WelcomeSign()}</g>`)}</g>`;
  // the carriage's lamps, and the lamp inside it, so its windows glow and
  // the faces at them are warm
  const lamps = [-92, 92].map(x => circ(x, -163, 34, 'url(#glowWarm)', 0, 'none') + circ(x, -163, 3.4, '#fff6c8', 0, 'none')).join('');
  const lit = [-56, 14].map(x => rct(x, -156, 42, 40, '#f6d58e', 0, 'none', { rx: 4 })).join('');
  const faces = windowFace(KING, 14, -156, 42, 40, { eyes: 'open', look: 1, mouth: 'smile' }, 11.5) + p5TwoAtWindow1();
  s += g(`translate(${C.x},${C.y}) scale(${C.k})`, lit + faces + lamps);
  return s;
}
function tapFlip24(c) {
  c.once(c.el, 'flipping24', 3200);
  c.pop(P5_SIGN24.x, P5_SIGN24.y - 74, 'flip!', 34);
  c.pop(P5_SIGN24.x, P5_SIGN24.y - 74, 'flop!', 34, 2700);
}

// Page 24, beside the words: what Boots's chalk is. A stick of chalk, and
// a close look at it: tiny chalky plates. Below, where they came from: a
// warm sea long ago, full of tiny one-celled plants whose plates sank and
// built up on the sea floor, layer on layer; and later, when the land rose,
// white chalk cliffs.
function dv5Vig24() {
  let s = vigSheet('Chalk Came from the Sea', 524, 30);
  // one tiny plant, as a ball of oval chalky plates, radius r
  const ball = (x, y, r, rot = 0) => {
    let b = circ(0, 0, r, '#f3f1ea', 1.2, '#7d8a92');
    for (let i = 0; i < 9; i++) b += g(`rotate(${i * 40 + rot}) translate(${f(r * .78)},0) rotate(90)`, ell(0, 0, r * .36, r * .24, '#fbfaf5', 1, '#7d8a92') + ell(0, 0, r * .14, r * .08, 'none', .8, '#9aa6ad'));
    for (const [dx, dy] of [[-.3, -.25], [.32, -.1], [-.05, .32]]) b += g(`translate(${f(r * dx)},${f(r * dy)}) rotate(${rot + dx * 90})`, ell(0, 0, r * .34, r * .23, '#fbfaf5', 1, '#7d8a92') + ell(0, 0, r * .13, r * .07, 'none', .8, '#9aa6ad'));
    return g(`translate(${x},${y})`, b);
  };
  const plate = (x, y, w, rot) => g(`translate(${x},${y}) rotate(${rot})`, ell(0, 0, w, w * .66, '#fbfaf5', 1, '#7d8a92') + ell(0, 0, w * .4, w * .22, 'none', .8, '#9aa6ad'));

  // the stick of chalk, and a line of dust where it has drawn
  s += g('translate(118,168) rotate(-18)', rct(-72, -15, 138, 30, '#f7f5ee', 2.2, SEPIA, { rx: 6 }) + rct(-72, 5, 138, 10, '#e2ddd0', 0, 'none', { rx: 4 }) + pth('M66 -15 Q78 0 66 15', '#efece3', 2.2, SEPIA));
  s += note(110, 226, 'chalk', 26, 'middle');
  // the close look: a lens, with lines back to the end of the stick
  const LX = 300, LY = 168, LR = 66;
  s += pth(`M182 150 L${LX - 20} ${LY - LR + 3} M182 160 L${LX - 22} ${LY + LR - 2}`, 'none', 1.4, SEPIA, { 'stroke-dasharray': '4 4' });
  let close = rct(-LR, -LR, LR * 2, LR * 2, '#e6e2d6', 0, 'none');
  for (const [x, y, w, r] of [[-40, 30, 8, 20], [30, 44, 7, -30], [-10, -48, 7, 60], [50, -10, 8, 10], [-52, -14, 6, -50], [8, 8, 6, 80], [20, -30, 6, 30]]) close += plate(x, y, w, r);
  close += ball(-24, -14, 26, 5) + ball(30, 18, 22, 22) + ball(-14, 44, 14, 12) + ball(40, -38, 13, 30);
  s += `<clipPath id="lens24"><circle cx="${LX}" cy="${LY}" r="${LR}"/></clipPath>` + g('', g(`translate(${LX},${LY})`, close), { 'clip-path': 'url(#lens24)' });
  s += circ(LX, LY, LR, 'none', 6, '#8a6a3c') + circ(LX, LY, LR + 3, 'none', 1.6, SEPIA) + circ(LX, LY, LR - 3, 'none', 1.4, SEPIA);
  s += note(386, 140, 'close up:', 24) + note(386, 168, 'chalky plates', 24) + note(386, 196, 'of tiny sea plants', 24);

  // long ago: a warm sea, the tiny plants floating near the top, their
  // plates sinking, layer on layer on the sea floor
  const top = 276, bot = 420;
  let sea = rct(30, top, 254, bot - top, '#d9ecf5', 0, 'none') + circ(254, top + 18, 13, '#f6c945', 1.6, SEPIA);
  sea += pth(`M30 ${top + 34} q16 -7 32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 L284 ${bot} L30 ${bot}Z`, '#7fb4c9', 1.8, '#3f6f86');
  for (const [x, y, r] of [[52, 322, 7], [90, 314, 6], [128, 326, 7], [168, 316, 6], [208, 326, 7], [246, 316, 6], [74, 342, 5], [190, 342, 5]]) sea += ball(x, y, r, x);
  for (const [x, y] of [[70, 356], [110, 350], [150, 362], [196, 354], [236, 346], [92, 368], [176, 370], [226, 366], [254, 360]]) sea += plate(x, y, 2.6, x);
  for (const x of [118, 214]) sea += arrow(x, 340, x, 362, 1.6);
  [['#f4f1e6', 380], ['#e9e4d4', 393], ['#f4f1e6', 406]].forEach(([c, y]) => { sea += rct(30, y, 254, bot - y, c, 0, 'none') + ln(30, y, 284, y, '#a89c80', 1); });
  s += `<clipPath id="sea24"><rect x="30" y="${top}" width="254" height="${bot - top}" rx="12"/></clipPath>` + g('', sea, { 'clip-path': 'url(#sea24)' }) + rct(30, top, 254, bot - top, 'none', 2.4, SEPIA, { rx: 12 });
  s += haloNote(64, 410, 'layer on layer', 24);
  s += note(157, 264, 'a warm sea, long ago', 24, 'middle');
  // then: the land rose, and the old sea floor is a white chalk cliff
  let cliff = rct(316, top, 254, bot - top, '#d9ecf5', 0, 'none');
  cliff += pth(`M316 ${bot} L316 300 Q380 292 452 302 L462 340 L456 380 L470 ${bot}Z`, '#f6f4ec', 2, '#a89c80');
  for (const y of [318, 334, 350, 366, 382, 398]) cliff += pth(`M316 ${y} Q390 ${y - 4} ${458 + (y % 3)} ${y}`, 'none', 1, '#cfc7b4');
  for (const [x, y] of [[340, 342], [372, 341], [404, 343], [436, 344], [356, 374], [392, 373], [428, 375]]) cliff += ell(x, y, 5, 2.4, '#4d555b', 0, 'none');
  cliff += pth('M316 302 Q380 292 452 302 L452 296 Q380 284 316 294Z', '#7fa65a', 1.6, '#4f6e36');
  cliff += pth(`M462 ${bot - 22} q14 -6 28 0 t28 0 t28 0 t28 0 L570 ${bot} L462 ${bot}Z`, '#7fb4c9', 1.6, '#3f6f86');
  s += `<clipPath id="cliff24"><rect x="316" y="${top}" width="254" height="${bot - top}" rx="12"/></clipPath>` + g('', cliff, { 'clip-path': 'url(#cliff24)' }) + rct(316, top, 254, bot - top, 'none', 2.4, SEPIA, { rx: 12 });
  s += note(516, 322, 'white', 24, 'middle') + note(516, 348, 'cliffs', 24, 'middle');
  s += note(443, 264, 'later, the land rose', 24, 'middle');
  s += arrow(288, 348, 312, 348, 2.6);
  s += note(300, 452, 'Chalk is tiny chalky plates from', 24, 'middle') + note(300, 476, 'a warm sea, long, long ago.', 24, 'middle');
  return s;
}

/* ---------- page 25 ---------- */

// Outside the long room's window at night: the bare mountain under the new
// moon, and the stumps going dark below it. Drawn in the picture's own
// coordinates, for longRoom's o.view.
function p5NightView25() {
  let s = p5NightSky('sky25', 430) + p5Moon(372, 158, 16) + p5Star(176, 130, 4) + p5Star(250, 104, 3) + p5Star(312, 210, 3);
  s += p5Night(bareMountain(300, 404, 470, 250), .5);
  s += pth('M40 400 C140 384 300 396 480 386 L480 560 L40 560Z', '#8a8358', 2.4, '#5a5434');
  for (const [x, y, w] of [[150, 430, 9], [212, 452, 11], [300, 422, 8], [372, 446, 10], [262, 482, 13], [404, 476, 12]]) s += stump(x, y, w);
  return s;
}
// A brass candlestick with a lit candle; its foot at (x, y).
function p5Candle(x, y, h = 40) {
  return circ(x, y - h - 14, 70, 'url(#glowWarm)', 0, 'none') + rct(x - 14, y - 6, 28, 6, GOLD, 2) + rct(x - 4, y - 16, 8, 11, GOLD, 1.8) + rct(x - 9, y - 20, 18, 5, GOLD, 1.8) +
    rct(x - 6, y - 20 - h, 12, h, '#f4ecd6', 2) + pth(`M${x} ${y - 20 - h} C${x - 8} ${y - 30 - h} ${x - 3} ${y - 38 - h} ${x} ${y - 48 - h} C${x + 3} ${y - 38 - h} ${x + 8} ${y - 30 - h} ${x} ${y - 20 - h}Z`, '#ffcf5a', 1.6);
}
// Boots standing on his hind legs, facing us, telling the king: one paw held
// up towards him as he explains, his eyes turned up to his face, and the
// other paw resting on a tummy that is rounder than it was this morning. The
// resting paw is in its own group (.pat25), so it can pat; o.eyes and
// o.altEyes as for bootsUp. Drawn the way bootsUp draws a pose (Part Three's
// 'stand', with a rounder middle), with his feet at 0,0.
const P5_TELL = {
  H: [0, -58], S: [0, -106], wh: 32, ws: 19, head: [2, -129, 5],
  legs: [[[-11, -58], [-12, -33], [-13, -10]], [[11, -58], [12, -33], [13, -10]]],
  up: [[16, -100], [40, -106], [52, -124], true],
  rest: [[-16, -100], [-34, -80], [-10, -70]],
  tail: 'M-18 -46 C-44 -46 -58 -70 -52 -96 C-48 -112 -34 -110 -38 -100'
};
function p5BootsTell(o = {}) {
  const q = P5_TELL, [hx, hy, tilt] = q.head;
  let s = catTail(q.tail);
  for (const l of q.legs) s += bootLeg(l[0], l[1], l[2], 0);
  s += catTorso(q.H, q.S, q.wh, q.ws, 0);
  let hd = catHead(hx, hy, 22, o.eyes || 'open', false, o.talk);
  if (o.altEyes) hd += `<g class="alteyes">${catHead(hx, hy, 22, o.altEyes, false, o.talk)}</g>`;
  s += `<g class="chead">${g(`rotate(${tilt} ${hx} ${hy + 18})`, hd)}</g>`;
  return s + catArm(...q.up) + `<g class="pat25">${catArm(...q.rest)}</g>`;
}
// The tiny squeak, in a bubble like the one on Part Four's last page.
function p5SqueakBubble() {
  return circ(0, 0, 40, 'rgba(255,252,240,.85)', 2.2, '#7fa3ae') + pth('M-29 -13 C-24 -25 -16 -31 -6 -32', 'none', 3.2, '#ffffff', { 'stroke-linecap': 'round' }) +
    `<text y="7" text-anchor="middle" font-family="${HAND}" font-style="italic" font-size="21" fill="${SEPIA}">squeak!</text>`;
}
// Where the people stand: feet, and how big.
const P5_BOOTS25 = { x: 330, y: 778, k: 1.7 };
const P5_KING25 = { x: 646, y: 792, k: 1.36 };
// Page 25: “Your Majesty,” said Boots, “an ogre chased the old lord away. I
// have dealt with him, and the house stands empty.” The long room, as Part
// Four left it, but at night: the new moon over the bare mountain in the tall
// window, the portrait still crooked, the hearth cold, and the light from
// two candles on the mantel and the prince's lantern. Boots stands up
// straight on the floor and tells the king plainly, one paw up as he
// explains. The king listens gravely, his hand on his beard; behind him the
// princess and the prince listen too. In the corner, on the floor, lies a
// big plum-coloured coat with a little hat squashed on top of it: all that
// is left of the ogre. Tap Boots: he pats his round tummy, and hiccups a
// tiny "squeak!"; and the king raises an eyebrow. Tapping the king does the
// same.
function p5Page25() {
  const B = P5_BOOTS25, K = P5_KING25;
  let s = p5Night(longRoom({ light: 'clear', noTable: true, view: p5NightView25() }), .7);
  // the dark gathering round the edges of the room
  s += `<radialGradient id="night25" gradientUnits="userSpaceOnUse" cx="700" cy="460" r="760"><stop offset="0" stop-color="#120f30" stop-opacity=".2"/><stop offset=".45" stop-color="#120f30" stop-opacity=".34"/><stop offset="1" stop-color="#120f30" stop-opacity=".62"/></radialGradient>` + rct(-10, -10, 1220, 820, 'url(#night25)', 0, 'none');
  // two candles on the mantel
  s += p5Candle(952, 228) + p5Candle(1108, 228);
  // all that is left of the ogre
  s += g('translate(130,784) scale(.86)', p5Night(ogreClothes4({ noHat: true }), .3) + g('translate(30,-20) rotate(17) scale(1.2,.9)', sellerHatOnly(21)));
  // the princess and the prince, behind the king
  const lamp = g('translate(0,4) scale(1.3)', lantern());
  s += circ(980, 540, 190, 'url(#glowWarm)', 0, 'none', { opacity: .8 }) + circ(560, 560, 330, 'url(#glowWarm)', 0, 'none', { opacity: .35 });
  s += g('translate(864,744) scale(1.2)', longHair4(PRINCESS, -207) + person(PRINCESS, { arms: { L: 'heart', R: 'heart' }, face: { eyes: 'open', look: -1, brows: 'worried', mouth: 'flat' } }));
  s += g('translate(1004,752) scale(1.22)', person(PRINCE, { arms: { L: 'down', R: 'hold' }, held: { R: lamp }, face: { eyes: 'open', look: -1, brows: 'worried', mouth: 'flat' } }));
  // the king, listening gravely, his hand on his beard
  const grave = { eyes: 'open', look: -1, lookDown: true, brows: 'worried', mouth: 'flat' };
  const eyebrow = { eyes: 'wide', look: -1, lookDown: true, brows: 'puzzled', mouth: 'puzzled' };
  s += `<g data-tap="hic25" data-px="${K.x}" data-py="420">${g(`translate(${K.x},${K.y}) scale(${K.k})`, person(KING, { arms: { L: 'beard', R: 'down' }, face: grave, altFace: eyebrow }) + beardHand(KING, -1))}</g>`;
  // Boots, telling him
  s += ell(B.x + 4, B.y + 2, 70, 9, 'rgba(20,10,20,.35)', 0, 'none');
  s += `<g data-tap="hic25" data-px="${B.x}" data-py="${B.y - 200}">${rct(B.x - 90, B.y - 290, 200, 296, 'transparent', 0, 'none')}<g class="hop25">${g(`translate(${B.x},${B.y}) scale(${B.k})`, p5BootsTell({ eyes: 'upRight', altEyes: 'wide', talk: true }))}</g></g>`;
  // the squeak, waiting to come out
  s += g(`translate(${B.x + 60},${B.y - 270})`, `<g class="bub25" style="pointer-events:none">${p5SqueakBubble()}</g>`);
  return s;
}
// Boots pats his tummy, pat, pat… and out comes one tiny hiccup: “squeak!”
// The king's eyebrow goes up. A tap while it is playing is ignored.
function tapHic25(c) {
  if (c.pg.classList.contains('hiccup25')) return;
  c.once(c.pg, 'hiccup25', 3600);
  c.pop(P5_BOOTS25.x - 30, P5_BOOTS25.y - 300, 'pat, pat…', 32);
}

// Page 25, beside the words: how the house's old lock works. On the left,
// the lock cut open from the side: the key in it, and the ward, a fixed
// iron plate that sits in the notch cut in the key's bit, so the right key
// can turn past it. On the right, the lock from the front: the key turns,
// its bit slips past the ward, and its end pushes the bolt across.
const DV5_IRON = '#4f555d', DV5_STEEL = '#8d959e', DV5_WARD = '#9c6b3a';
// A key's bit, seen from the front, pointing along +x from the shank (r0)
// to len, h wide, with a notch cut right through it between n0 and n1,
// joined by a thin web along one edge.
function dv5KeyBit(r0, len, h, n0, n1) {
  const w = h / 2, web = 5;
  return pth(`M${r0} ${-w} L${n0} ${-w} L${n0} ${w - web} L${n1} ${w - web} L${n1} ${-w} L${len} ${-w} L${len} ${w} L${r0} ${w}Z`, DV5_IRON, 2.4, INK) +
    ln(r0 + 2, -w + 3, n0 - 2, -w + 3, DV5_STEEL, 1.6) + ln(n1 + 2, -w + 3, len - 3, -w + 3, DV5_STEEL, 1.6);
}
// The ward, seen from the front: a curved plate round the key's pivot,
// radius r, from angle a0 to a1 (degrees).
function dv5Ward(cx, cy, r, a0, a1, sw = 9) {
  const p = a => [f(cx + r * Math.cos(a * Math.PI / 180)), f(cy + r * Math.sin(a * Math.PI / 180))];
  const [x0, y0] = p(a0), [x1, y1] = p(a1), d = `M${x0} ${y0} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}`;
  return pth(d, 'none', sw + 3, INK, { 'stroke-linecap': 'round' }) + pth(d, 'none', sw - 1, DV5_WARD, { 'stroke-linecap': 'round' });
}
// An iron lock case cut open, light inside.
function dv5LockCase(x, y, w, h) {
  let s = rct(x, y, w, h, DV5_IRON, 2.6, INK, { rx: 10 }) + rct(x + 11, y + 11, w - 22, h - 22, '#e7e3d8', 1.6, INK, { rx: 4 });
  for (const [cx, cy] of [[x + 6, y + 6], [x + w - 6, y + 6], [x + 6, y + h - 6], [x + w - 6, y + h - 6]]) s += circ(cx, cy, 2.6, DV5_STEEL, 1, INK);
  return s;
}
function dv5Vig25() {
  let s = vigSheet('How an Old Lock Works', 525, 30);
  let d = '';
  // 1: from the side. The key goes in through the keyhole; its bit has a
  // notch, and the ward, fixed to the lock, sits in it
  d += dv5LockCase(120, 152, 168, 178) + rct(117, 226, 18, 22, '#e7e3d8', 0, 'none');
  d += ln(117, 226, 131, 226, INK, 2) + ln(117, 248, 131, 248, INK, 2);
  d += rct(244, 282, 12, 37, DV5_WARD, 2.2, INK);
  d += ln(84, 237, 268, 237, INK, 16) + ln(84, 237, 268, 237, DV5_IRON, 11) + ln(90, 234, 262, 234, DV5_STEEL, 2.2);
  d += pth('M224 243 L266 243 L266 304 L256 304 L256 278 L244 278 L244 304 L224 304Z', DV5_IRON, 2.4, INK) + ln(228, 248, 228, 298, DV5_STEEL, 1.6);
  d += ell(62, 237, 20, 26, 'none', 12, INK) + ell(62, 237, 20, 26, 'none', 7, DV5_IRON) + ell(62, 237, 20, 26, 'none', 1.6, DV5_STEEL, { 'stroke-dasharray': '10 30' });
  d += pth('M54 262 C48 282 40 290 36 304 M62 263 C64 282 70 292 66 306', 'none', 5, '#b5342a', { 'stroke-linecap': 'round' });
  d += pth('M150 186 l10 12 l22 -30', 'none', 5, '#3f7a3a', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  d += note(158, 104, 'only the right notch', 24, 'middle') + note(158, 130, 'slips past the ward', 24, 'middle');
  d += note(118, 372, 'the ward', 24) + ln(208, 366, 244, 320, SEPIA, 1.4);
  // 2: from the front. The key turns, the ward slipping through its bit's
  // notch, and the end of the bit pushes the bolt across
  const P = [392, 282], A = -55, L = 58, rad = A * Math.PI / 180;
  // the leading corner of the bit's end, where it meets the bolt's stump
  const lead = [P[0] + L * Math.cos(rad) - 11 * Math.sin(rad), P[1] + L * Math.sin(rad) + 11 * Math.cos(rad)];
  d += dv5LockCase(316, 152, 216, 178);
  d += rct(358, 192, 208, 22, '#9aa1a8', 2.4, INK, { rx: 3 }) + ln(362, 197, 560, 197, '#c4c9ce', 2);
  d += rct(f(lead[0] + 1), 214, 14, f(lead[1] - 210), '#9aa1a8', 2.2, INK);
  d += rct(484, 186, 16, 34, '#6d747c', 2, INK, { rx: 2 });
  d += dv5Ward(P[0], P[1], 32, 196, 344);
  d += g(`translate(${P[0]},${P[1]}) rotate(${A})`, dv5KeyBit(8, L, 22, 26, 38));
  d += circ(P[0], P[1], 11, DV5_IRON, 2.4, INK) + circ(P[0] - 3, P[1] - 3, 3, DV5_STEEL, 0, 'none');
  d += arcArrow(P[0], P[1], 50, 140, 214, 2.8);
  d += note(450, 104, 'the bolt slides', 24, 'middle') + arrow(470, 136, 548, 136, 2.8);
  d += note(356, 372, 'the key turns', 24) + ln(376, 352, P[0] - 44, P[1] + 30, SEPIA, 1.4);
  s += g('translate(0,12)', d);
  s += note(300, 446, 'Only a key cut to fit the ward', 24, 'middle') + note(300, 472, 'can turn and slide the bolt.', 24, 'middle');
  return s;
}

/* ---------- page 26 ---------- */

// The long room as on page 25, at night, with its candles: the same room,
// the same night. The view through the window, the candles on the mantel
// and the dark round the edges are drawn here once for pages 26 and 27.
// (The portrait stays where Part Four hung it, crooked; its group has the
// class "portrait", so a tap can turn it.)
function p5NightRoom(id) {
  let s = p5Night(longRoom({ light: 'clear', noTable: true, view: p5NightView25() }), .7);
  s += `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="700" cy="460" r="760"><stop offset="0" stop-color="#120f30" stop-opacity=".2"/><stop offset=".45" stop-color="#120f30" stop-opacity=".34"/><stop offset="1" stop-color="#120f30" stop-opacity=".62"/></radialGradient>` +
    rct(-10, -10, 1220, 820, `url(#${id})`, 0, 'none', { 'pointer-events': 'none' });
  // two candles on the mantel
  s += p5Candle(952, 228) + p5Candle(1108, 228);
  // all that is left of the ogre, still in the corner
  s += g('translate(130,784) scale(.86)', p5Night(ogreClothes4({ noHat: true }), .3) + g('translate(30,-20) rotate(17) scale(1.2,.9)', sellerHatOnly(21)));
  return s;
}
// Two little curved strokes either side of the top of a head, the way a
// nod is drawn; (x, y) the middle of the top of the head.
function p5NodMarks(x, y) {
  return pth(`M${x - 40} ${y + 22} q-6 -12 2 -24 M${x + 40} ${y + 22} q6 -12 -2 -24`, 'none', 3, '#f4ecd6', { 'stroke-linecap': 'round' });
}
// Where things are: Boots sits on the pile of unopened books under the
// portrait; the king stands to the right of it, looking up; the prince is
// beside him, and the princess by the cold hearth.
const P5_BOOTS26 = { x: 446, y: 556, k: 1.3 };
const P5_KING26 = { x: 800, y: 792, k: 1.36 };
// Page 26: “If only the old lord had asked for help,” said the king.
// “Nobody is too grand to ask.” The same room, the same night. The king
// stands under the old lord's crooked portrait and looks up at it, his
// hand on his beard, sorry for him. The prince stands beside him with his
// lantern and nods; the princess by the cold hearth listens, her hands
// together. Boots sits on the pile of unopened books under the portrait,
// looking up at it too. Tap the portrait, or Boots: Boots hops up and nudges
// it straight with his head, and as he drops back down onto the books it
// slowly tips crooked again.
function p5Page26() {
  const B = P5_BOOTS26, K = P5_KING26;
  let s = p5NightRoom('night26');
  // the lantern's light, on the portrait and on the faces
  s += circ(930, 560, 200, 'url(#glowWarm)', 0, 'none', { opacity: .8 }) + circ(660, 300, 230, 'url(#glowWarm)', 0, 'none', { opacity: .4 });
  // the princess, by the hearth
  s += g('translate(1088,732) scale(1.12)', longHair4(PRINCESS, -207) + person(PRINCESS, { arms: { L: 'heart', R: 'heart' }, face: { eyes: 'open', look: -1, brows: 'worried', mouth: 'smile' } }));
  // the prince, beside his father, nodding
  const lamp = g('translate(0,4) scale(1.3)', lantern());
  s += g('translate(950,760) scale(1.22)', person(PRINCE, { arms: { L: 'down', R: 'hold' }, held: { R: lamp }, tilt: -9, face: { eyes: 'closed', brows: 'normal', mouth: 'smile' } }));
  s += p5NodMarks(936, 450);
  // the king, looking up at the old lord's portrait, his hand on his beard
  // (drawn facing the other way, so that he looks up to the left)
  const sorry = { eyes: 'up', brows: 'worried', mouth: 'say' };
  s += g(`translate(${K.x},${K.y}) scale(${-K.k},${K.k})`, person(KING, { arms: { L: 'down', R: 'beard' }, face: sorry }) + beardHand(KING, 1));
  // Boots on the books, looking up at the portrait; and a place to tap the
  // portrait itself
  s += `<g data-tap="tip26" data-px="640" data-py="220">${rct(548, 96, 214, 252, 'transparent', 0, 'none')}</g>`;
  s += `<g data-tap="tip26" data-px="${B.x}" data-py="${B.y - 100}">${rct(B.x - 56, B.y - 150, 128, 156, 'transparent', 0, 'none')}<g class="hop26">${g(`translate(${B.x},${B.y}) scale(${B.k})`, bootsCat('sit', { eyes: 'up', boots: true }))}</g></g>`;
  return s;
}
// Boots hops up and nudges the portrait straight with his head (“boop!”);
// as he drops back down onto the books it slowly tips crooked again
// (“creak…”). A tap while it is playing is ignored.
function tapTip26(c) {
  if (c.pg.classList.contains('tipping26')) return;
  c.once(c.pg, 'tipping26', 3800);
  c.pop(470, 250, 'boop!', 34, 800);
  c.pop(760, 260, 'creak…', 30, 2300);
}

/* ---------- page 27 ---------- */

// The key of the old lord's house: big and black, with a ring for a bow, a
// long shank and a toothed bit, and a red ribbon tied through the ring.
// Drawn with the ring at (0,0), the key pointing to the right.
function p5Key() {
  let s = pth('M-8 14 C-14 30 -24 38 -30 50 M-2 16 C0 30 6 40 4 52', 'none', 5, '#b5342a', { 'stroke-linecap': 'round' });
  s += circ(-4, 0, 16, 'none', 10, INK) + circ(-4, 0, 16, 'none', 6, '#4f555d') + circ(-4, 0, 16, 'none', 1.6, '#8d959e', { 'stroke-dasharray': '10 30' });
  s += rct(10, -5, 82, 10, '#4f555d', 2.4, INK, { rx: 3 }) + ln(16, -2, 86, -2, '#8d959e', 2);
  s += pth('M70 4 L70 24 L78 24 L78 16 L84 16 L84 24 L92 24 L92 4Z', '#4f555d', 2.4);
  return s;
}
// Purring, drawn: little curved lines either side of a sitting Boots, more
// of them (o.loud) when he purrs his loudest. (x, y) the middle of his body.
function p5PurrLines(x, y, loud) {
  let d = '';
  const rows = loud ? [[-1, 42], [-1, 58], [-1, 74], [1, 42], [1, 58], [1, 74]] : [[-1, 44], [-1, 58], [1, 44], [1, 58]];
  for (const [side, r] of rows) d += `M${x + side * r} ${y - 16} q${side * 8} 16 0 32 `;
  return pth(d, 'none', 3, '#f4ecd6', { 'stroke-linecap': 'round' });
}
// Where people stand: Boots on the floor at the front, the king in the
// middle, the prince facing him, and the princess by the hearth.
const P5_BOOTS27 = { x: 262, y: 778, k: 1.9 };
const P5_KING27 = { x: 600, y: 792, k: 1.36 };
// Page 27: “These lands need a wise lord,” said the king to the prince.
// “This house is yours, and the mountain with it.” The same room, the same
// night. The king, smiling, holds out the big iron key of the house, and
// the prince, astonished, puts up his hands; he has set his lantern down on
// the floor. The princess claps. Boots sits on the floor with his eyes shut,
// purring. Tap Boots: he purrs so loudly that the key rattles in the king's
// hand.
function p5Page27() {
  const B = P5_BOOTS27, K = P5_KING27;
  let s = p5NightRoom('night27');
  // the prince's lantern, set down on the floor, and its light
  s += circ(930, 640, 230, 'url(#glowWarm)', 0, 'none', { opacity: .8 }) + circ(640, 520, 300, 'url(#glowWarm)', 0, 'none', { opacity: .35 });
  s += g('translate(962,676) scale(1.7)', lantern());
  // the princess, by the hearth, clapping
  s += g('translate(1084,744) scale(1.16)', longHair4(PRINCESS, -207) + person(PRINCESS, { arms: { L: 'clap', R: 'clap' }, face: { eyes: 'closed', brows: 'normal', mouth: 'grin' } }));
  s += pth('M1064 546 l-14 -12 M1058 562 l-20 0 M1106 546 l14 -12 M1112 562 l20 0', 'none', 3, '#f4ecd6', { 'stroke-linecap': 'round' });
  // the prince, astonished
  s += g('translate(872,760) scale(1.22)', person(PRINCE, { arms: { L: 'clapOpen', R: 'clapOpen' }, face: { eyes: 'wide', brows: 'shock', mouth: 'O' } }));
  // the king, smiling, holding out the key to the house
  const key = `<g class="rattle27">${p5Key()}</g>`;
  s += g(`translate(${K.x},${K.y}) scale(${K.k})`, person(KING, { arms: { L: 'down', R: 'reach' }, held: { R: key }, face: { eyes: 'open', look: 1, brows: 'normal', mouth: 'talk' } }));
  // the key rattling, when it does
  s += `<g class="loud27" style="pointer-events:none">${pth('M826 496 l10 -14 M842 508 l16 -8 M830 566 l12 12', 'none', 3, '#f4ecd6', { 'stroke-linecap': 'round' })}</g>`;
  // Boots, purring
  s += ell(B.x + 6, B.y + 2, 74, 10, 'rgba(20,10,20,.35)', 0, 'none');
  s += `<g data-tap="purr27" data-px="${B.x}" data-py="${B.y - 110}">${rct(B.x - 90, B.y - 220, 190, 226, 'transparent', 0, 'none')}<g class="shake27">${g(`translate(${B.x},${B.y}) scale(${B.k})`, bootsCat('sit', { eyes: 'closed', boots: true }))}${p5PurrLines(B.x + 10, B.y - 90, false)}<g class="loud27">${p5PurrLines(B.x + 10, B.y - 90, true)}</g></g></g>`;
  return s;
}
// Boots purrs his loudest, PRRRRR!, and shakes with it, and the key rattles
// in the king's hand. A tap while it is playing is ignored.
function tapPurr27(c) {
  if (c.pg.classList.contains('purring27')) return;
  c.once(c.pg, 'purring27', 2600);
  c.pop(P5_BOOTS27.x, P5_BOOTS27.y - 250, 'PRRRRR!', 40);
  c.pop(800, 440, 'rattle, rattle!', 30, 700);
}

// Page 27, beside the words: more than he dreamed. On the left, the dream
// he had under his tree in Part Two, page 2, in its soft thought cloud: a
// little farm of his own, with its sign of 100 and a gold coin. On the
// right, what he has been given: the old lord's house, and the mountain
// with it. The two houses are drawn at the same scale, so the farmhouse of
// his dream and the great house sit side by side as they really would.
function p5Vig27() {
  const k = .55, cx = 154, cy = 238;
  let s = vigSheet('More Than He Dreamed', 527, 30);
  // the dream, in its cloud (Part Two's farmThought, smaller)
  const puffs = [[-170, 30, 70], [-110, -56, 84], [-10, -84, 90], [100, -62, 84], [168, 20, 72], [110, 86, 74], [0, 100, 80], [-110, 86, 74], [0, 10, 140]];
  for (const [x, y, r] of puffs) s += circ(cx + x * k, cy + y * k, (r + 2.4) * k + 1, SEPIA, 0, 'none');
  for (const [x, y, r] of puffs) s += circ(cx + x * k, cy + y * k, r * k, '#fbf3dc', 0, 'none');
  s += `<clipPath id="dream27"><ellipse cx="${cx}" cy="${f(cy + 10 * k)}" rx="${f(200 * k)}" ry="${f(150 * k)}"/></clipPath>`;
  s += `<g clip-path="url(#dream27)">${g(`translate(${cx},${f(cy - 40 * k)}) scale(${k})`, dreamFarm())}</g>`;
  // the little bubbles that show it is a dream
  s += circ(98, 350, 5, '#fbf3dc', 1.6, SEPIA) + circ(84, 366, 3.6, '#fbf3dc', 1.4, SEPIA);
  // what he was given: the house, and the bare mountain behind it, on the
  // same ground, at the same scale as the dream's farmhouse
  const gy = 330, hx = 440;
  s += `<clipPath id="real27"><rect x="300" y="110" width="270" height="${gy - 110 + 30}" rx="14"/></clipPath>`;
  let real = rct(300, 110, 270, 260, '#d9ecf5', 0, 'none') + bareMountain(hx + 10, gy - 6, 270, 160);
  real += pth(`M300 ${gy - 8} C380 ${gy - 16} 480 ${gy - 12} 570 ${gy - 6} L570 ${gy + 40} L300 ${gy + 40}Z`, '#a9c27a', 2, '#6a7a4a');
  real += g(`translate(${hx},${gy}) scale(${f(.24 * k)})`, manorHouse({}));
  s += `<g clip-path="url(#real27)">${real}</g>` + rct(300, 110, 270, gy - 110 + 30, 'none', 2.4, SEPIA, { rx: 14 });
  // what each one is
  s += note(cx, 400, 'what he dreamed of:', 22, 'middle') + note(cx, 428, 'a little farm', 22, 'middle');
  s += note(435, 400, 'what he was given:', 22, 'middle') + note(435, 428, 'this house, and', 22, 'middle') + note(435, 454, 'the mountain too', 22, 'middle');
  return s;
}

// Page 27, beside the words: a deal for land, made the old way and drawn
// as the tapestry would weave it. The prince kneels and puts his joined
// hands between the king's two hands, and promises to care for the lands;
// at their feet, on a cloth, is what the king gives: a square of turf with
// a twig standing in it, for the land, and the big iron key, for the house.
// The princess and Boots watch: they are the witnesses.
// (The picture it replaced, “More Than He Dreamed”, is p5Vig27, above: to
// have it back, set page 27's vig to p5Vig27 in 90-pages.js.)
const DV5_TP_KING = { H: 214, skin: TP_SKIN[0], hair: 'snow', beard: 'long', crown: 'gold', tunic: 'madder', k: 'a', trim: 'snow', hose: 'madder', fur: 'snow', gown: true };
const DV5_TP_PRINCESS = { H: 184, skin: TP_SKIN[0], hair: 'walnut1', crown: 'gold', tunic: 'woad1', k: 'b', trim: 'weld', hose: 'woad1', gown: true };
// Boots, woven, sitting in profile and facing right, his feet at (0,0),
// about 92 tall: orange, with a white chest and his two brown boots.
function dv5TpBoots() {
  const fur = '#e0893a', d = { 'stroke-linejoin': 'round' };
  let s = tpLimb('M-24 -4 C-50 -6 -56 -30 -40 -44', 8, 'walnut1').replace(new RegExp(TP.walnut[1], 'g'), fur);
  s += pth('M-28 0 C-34 -30 -22 -60 0 -62 C18 -60 24 -34 22 0Z', fur, 0, 'none') + tpLine('M-28 0 C-34 -30 -22 -60 0 -62 C18 -60 24 -34 22 0Z', 3);
  s += pth('M6 -58 C16 -52 18 -36 14 -22 C8 -26 4 -40 6 -58Z', TP.snow[0], 0, 'none');
  for (const y of [-44, -32, -20]) s += pth(`M-24 ${y} q8 -3 12 2`, 'none', 2.4, '#b4601f');
  // the head, ears up, looking ahead
  s += pth('M-4 -86 L-2 -104 L8 -92 M14 -92 L24 -104 L26 -84', fur, 3, TP.ink, d);
  s += circ(10, -76, 18, fur, 0, 'none') + tpLine('M-8 -76 A18 18 0 1 1 28 -76 A18 18 0 1 1 -8 -76Z', 3);
  s += pth('M16 -70 C22 -70 30 -68 30 -62 C26 -58 18 -58 14 -62Z', TP.snow[0], 1.6, TP.ink);
  s += circ(18, -80, 2.6, TP.ink, 0, 'none') + circ(29, -70, 2.2, TP.madder[1], 0, 'none');
  // his boots
  for (const x of [-10, 8]) s += tpShape(`M${x} -16 L${x + 10} -16 L${x + 10} -6 L${x + 18} -5 L${x + 18} 0 L${x} 0Z`, 'walnut', 'c', 2.4);
  return s;
}
function dv5Vig27() {
  let s = vigSheet('A Deal for Land', 527, 30);
  const GY = 322, k = .9, PX = 214, KX = PX + 80 * k;
  // the grass they stand on
  s += tpShape(`M40 ${GY - 4} C200 ${GY - 10} 400 ${GY - 6} 560 ${GY - 10} L560 ${GY + 8} C400 ${GY + 12} 200 ${GY + 6} 40 ${GY + 10}Z`, 'sage1', 'a', 2.4);
  // the written deal, with the king's red seal hanging from it on a ribbon
  // and the witnesses' marks along the bottom
  s += tpShape('M480 90 L566 90 L566 184 L480 184Z', 'snow', 'c', 2.4) + tpLine('M490 106 H556 M490 120 H556 M490 134 H550 M490 148 H556', 1.8);
  s += pth('M494 170 l8 8 m0 -8 l-8 8 M522 170 l8 8 m0 -8 l-8 8', 'none', 2.2, TP.ink) + tpLine('M540 176 C544 168 550 182 556 172', 1.6);
  s += tpLimb('M523 184 L516 204 M523 184 L532 204', 3, 'madder') + circ(524, 210, 11, TP.madder[0], 2.6, TP.ink) + circ(524, 210, 5.5, 'none', 1.6, TP.madder[1]);
  s += note(470, 106, 'written', 24, 'end') + note(470, 132, 'and sealed', 24, 'end');
  // the witnesses, watching: the princess and Boots
  const PR = DV5_TP_PRINCESS, pr = PR.H * .11, pcy = -PR.H + pr;
  const hair = tpShape(`M${f(-pr * .7)} ${f(pcy - pr * .4)} C${f(-pr * 1.6)} ${f(pcy + pr * .4)} ${f(-pr * 1.7)} ${f(pcy + pr * 2.4)} ${f(-pr * 1.2)} ${f(pcy + pr * 3)} L${f(-pr * .2)} ${f(pcy + pr * 2)} C${f(-pr * .6)} ${f(pcy + pr * 1.2)} ${f(-pr * .4)} ${f(pcy + pr * .6)} 0 ${f(pcy)}Z`, PR.hair, 'b', 3);
  s += tpAt(430, GY, hair + tpPerson(PR, { arms: 'down', stride: .2, mouth: 'smile' }), -1, k);
  s += tpAt(506, GY, dv5TpBoots(), -1, k);
  s += note(470, GY + 40, 'witnesses', 24, 'middle');
  // the prince, kneeling, his red cape behind him, his hands held up
  // together; and the king, his two hands round them
  const sp = P5_END_PRINCE, sy = -sp.H + sp.H * .22 + 3, hy = -sp.H * .27, drop = tpDrop(sp, { kneel: true });
  const cape = g(`translate(0,${f(drop)})`, tpShape(`M-8 ${f(sy - 3)} C-26 ${f(sy + 6)} -38 ${f(-sp.H * .5)} -46 ${f(hy + 14)} L-14 ${f(hy + 8)} Z`, 'madder', 'b', 3));
  s += tpAt(PX, GY, cape + tpPerson(sp, { arms: 'read', kneel: true, mouth: 'line' }), 1, k);
  s += tpAt(KX, GY, tpPerson(DV5_TP_KING, { arms: 'push', mouth: 'smile' }), -1, k);
  // at their feet, on a cloth: the key, and the turf with its twig
  const cy = GY + 22;
  s += tpShape(`M150 ${cy} L330 ${cy} L342 ${cy + 30} L138 ${cy + 30}Z`, 'snow', 'a', 2.6) + tpShape(`M138 ${cy + 30} L342 ${cy + 30} L339 ${cy + 24} L141 ${cy + 24}Z`, 'madder', 'c', 2);
  s += g(`translate(184,${cy + 15}) rotate(90)`, p5EndKey());
  const tx = 262;
  s += tpShape(`M${tx} ${cy + 8} L${tx + 40} ${cy + 8} L${tx + 40} ${cy + 22} L${tx} ${cy + 22}Z`, 'walnut', 'c', 2.4) + tpShape(`M${tx} ${cy + 8} L${tx + 8} ${cy + 1} L${tx + 48} ${cy + 1} L${tx + 40} ${cy + 8}Z`, 'sage', 'a', 2.4) + tpShape(`M${tx + 40} ${cy + 8} L${tx + 48} ${cy + 1} L${tx + 48} ${cy + 15} L${tx + 40} ${cy + 22}Z`, 'walnut1', 'c', 2.4);
  s += tpLimb(`M${tx + 24} ${cy + 5} L${tx + 26} ${cy - 30} M${tx + 25} ${cy - 14} L${tx + 34} ${cy - 22}`, 2.6, 'walnut');
  for (const [x, y, a] of [[tx + 26, cy - 33, -16], [tx + 35, cy - 24, 44], [tx + 22, cy - 18, -60]]) s += g(`translate(${x},${y}) rotate(${a})`, tpShape('M0 0 C4 -5 4 -10 0 -13 C-4 -10 -4 -5 0 0Z', 'sage', 'b', 1.6));
  // the names
  s += note(28, 180, 'hands in the', 24) + note(28, 206, 'king’s hands', 24) + ln(150, 198, PX + 38 * k, GY - 90 * k, SEPIA, 1.4);
  s += note(28, 254, 'the lord gives:', 24) + note(28, 280, 'his promise', 24);
  s += note(240, 410, 'the king gives:', 24, 'middle') + note(240, 436, 'a turf, a twig and the key', 24, 'middle');
  s += note(300, 472, 'The king gives the land; the lord gives his word.', 24, 'middle');
  return s;
}
