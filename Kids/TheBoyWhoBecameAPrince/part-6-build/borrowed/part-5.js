/* =====================================================================
   BORROWED FROM PART FIVE: a copy, made by tools/borrow.mjs from
   part-5.html at commit 75281fe, on 2026-12-18.
   Do not edit it here: Part Five is where these are drawn. To change what
   is taken, edit borrow.json and run: node tools/borrow.mjs part-5.html
   Asked for:
     p5Princess, p5NightSky, p5Moon, p5Star, p5Page24
   Taken with them:
     p5TwoAtWindow1, p5WelcomeSign, northCoach, p5OpenDoor24, p5Night,
     P5_COACH24, P5_SIGN24, P5_GATE24, P5_HOUSE24, longHair4
   Shared with an earlier copy:
     keepOutSign, manorGate, MANOR, manorHouse, bareMountain, fineLines
   want: {"p5Princess":"p5Princess","p5NightSky":"p5NightSky","p5Moon":"p5Moon","p5Star":"p5Star","p5Page24":"p5Page24"}
   ===================================================================== */
/* ---------- the carriage on the north road ---------- */
// The same carriage as in Part Three, with everyone who is riding in it now.
// o.king: his face; o.flagCls, o.coachman as for royalCarriage.
function northCoach(o = {}) {
  return royalCarriage(Object.assign({ king: { eyes: 'open', mouth: 'smile' }, princess: false, boots: '', flagCls: 'flag31' }, o)) + (o.two === false ? '' : twoAtWindow(-56, -156, 42, 40));
}
// Long hair, falling behind the shoulders of someone sitting down (cy: the
// middle of her head), as person() draws it for someone standing.
function longHair4(sp, cy) {
  const r = sp.headR;
  return pth(`M${f(-r * 1.12)} ${f(cy - r * .2)} C${f(-r * 1.45)} ${f(cy + r * 1.2)} ${f(-r * 1.9)} ${f(cy + r * 2.7)} ${f(-r * 1.5)} ${f(cy + r * 3.5)} Q${f(-r * .6)} ${f(cy + r * 3.2)} 0 ${f(cy + r * 3.6)} Q${f(r * .6)} ${f(cy + r * 3.2)} ${f(r * 1.5)} ${f(cy + r * 3.5)} C${f(r * 1.9)} ${f(cy + r * 2.7)} ${f(r * 1.45)} ${f(cy + r * 1.2)} ${f(r * 1.12)} ${f(cy - r * .2)}Z`, sp.hair, 2.5);
}
// The princess and the prince side by side at the back window, as Part
// Three draws them, but smiling quietly instead of grinning.
function p5TwoAtWindow1() {
  const id = 'cw' + (++CW_USES), x = -56, y = -156, w = 42, h = 40;
  return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/></clipPath>` +
    `<g clip-path="url(#${id})">${head(PRINCESS, x + w * .3, y + h * .66, 9, { eyes: 'open', look: 1, mouth: 'smile' })}${head(PRINCE, x + w * .74, y + h * .64, 9, { eyes: 'open', look: 1, mouth: 'smile' })}</g>` +
    rct(x, y, w, h, 'none', 2, INK, { rx: 4 });
}
// A star, small and bright.
function p5Star(x, y, r) {
  return circ(x, y, r * 2.6, '#fff6cf', 0, 'none', { opacity: .18 }) + star4(x, y, r, '#fff6cf', { stroke: '#c9a44a', 'stroke-width': .8 });
}
// The princess and the prince on their seat, as on page 2 (xs: where each
// sits), the princess with her hair down. Faces: theirs, and o.alt, a second
// face for her that a tap shows.
function p5Princess(x, face, alt) {
  const fy = 762, pr = royalSeated(PRINCESS, { arms: 'lap', face, alt });
  return ell(x, fy + 2, 130, 11, 'rgba(20,8,24,.4)', 0, 'none') + g(`translate(${x},${fy}) scale(1.84)`, fineLines(longHair4(PRINCESS, -202) + pr, .74));
}

/* =====================================================================
   PART FIVE: AT THE OLD LORD'S HOUSE (pages 24 and 25)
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
