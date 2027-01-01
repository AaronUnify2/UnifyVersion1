/* =====================================================================
   PART FIVE: AT THE OLD LORD'S HOUSE (pages 43 to 49)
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

/* ---------- page 43 ---------- */

// Where things stand: the house and its gate, as Part Four drew them on its
// page 35, from the same place in the road.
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
// Page 43: When at last they reached the old lord's house, Boots was waiting
// on the doorstep. The house from the road, as on Part Four's page 22, but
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

// Page 43, beside the words: what Boots's chalk is. A stick of chalk, and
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

/* ---------- page 44 ---------- */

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

// Page 44, beside the words: how the house's old lock works. On the left,
// the lock cut open from the side: the key in it, and the ward, a fixed
// iron plate that sits in the notch cut in the key's bit, so the right key
// can turn past it. On the right, the lock from the front: the key turns,
// its bit slips past the ward, and its end pushes the bolt across.
const DV5_IRON = '#4f555d', DV5_STEEL = '#8d959e', DV5_WARD = '#9c6b3a';

/* ---------- page 45 ---------- */

// The long room as on page 44, at night, with its candles: the same room,
// the same night. The view through the window, the candles on the mantel
// and the dark round the edges are drawn here once for pages 45 and 49.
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

/* ---------- page 49 ---------- */

