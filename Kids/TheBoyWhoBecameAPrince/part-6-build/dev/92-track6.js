/* =====================================================================
   REVIEW SHEET (dev only, never in the book): Part Six's incline, the
   two-cart track on one rope, at every size the pages need.
     node build.mjs --dev
     node tools/draw.mjs t.png 2400x3160 "devTrack6()"
   ===================================================================== */

// A label with a leader line: from the point q (in the drawing's own
// 1200 x 800 units) of the panel at x0, y0 drawn k times as big, out by
// dx, dy on the sheet, where the words go.
function devLab6(x0, y0, k, q, dx, dy, text, size = 30) {
  const ax = x0 + q[0] * k, ay = y0 + q[1] * k, tx = ax + dx, ty = ay + dy;
  const anchor = dx < -4 ? 'end' : dx > 4 ? 'start' : 'middle';
  const words = note(tx + (anchor === 'end' ? -8 : anchor === 'start' ? 8 : 0), ty + size * .35, text, size, anchor)
    .replace('<text ', '<text paint-order="stroke" stroke="#fffaf0" stroke-width="8" stroke-linejoin="round" ');
  return ln(ax, ay, tx, ty, SEPIA, 2) + circ(ax, ay, 5, SEPIA, 0, 'none') + words;
}
// A note with a halo, any anchor.
function haloNote6(x, y, text, size, anchor = 'start') {
  return note(x, y, text, size, anchor).replace('<text ', '<text paint-order="stroke" stroke="#fffaf0" stroke-width="8" stroke-linejoin="round" ');
}
// A picture 1200 x 800, fitted into a box w wide at x, y, with a caption.
function devView6(x, y, w, art, label) {
  const h = w * 2 / 3;
  return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 1200 800">${art}</svg>` + rct(x, y, w, h, 'none', 2, SEPIA) +
    (label ? note(x + w / 2, y + h + 42, label, 30, 'middle') : '');
}
// The incline through a camera, with its ground behind it.
function devIncline6(P, L, o = {}) {
  return rct(0, 0, 1200, 800, 'url(#skyDay)', 0, 'none') + inclineHill6(P, L, o) + inclineModel6(P, L, Object.assign({ full: 'L' }, o));
}
// The drum seen end on, as a plain diagram: which way it turns, and where
// each end of the rope goes.
function devDrumDiagram6(x, y) {
  let s = rct(x, y, 910, 380, '#fffaf0', 2, SEPIA);
  const cx = x + 560, cy = y + 120, r = 58, k = .26;
  // the ground: the slope falling away to the left, the flat meadow under
  // the drum, and an A-shaped trestle
  s += pth(`M${x + 20} ${y + 372} L${cx - 70} ${y + 372 - k * (cx - 70 - x - 20)} L${x + 890} ${y + 372 - k * (cx - 70 - x - 20)}`, 'none', 3, '#9a7a4a');
  const gy = y + 372 - k * (cx - 70 - x - 20);
  s += pth(`M${cx - 60} ${gy} L${cx} ${cy} L${cx + 60} ${gy}`, 'none', 9, '#8a6038');
  // the two rope legs: from the top, and from underneath
  s += ln(cx, cy - r, x + 40, cy - r + k * 520, '#c9a46a', 7) + ln(cx, cy + r, x + 60, cy + r + k * 500, '#c9a46a', 7);
  s += circ(cx, cy, r, '#a8783e', 3, INK) + circ(cx, cy, r * .62, 'none', 1.5, '#d9b47c') + circ(cx, cy, 8, INK, 0, 'none');
  // which way it turns: the top rolls uphill (to the right)
  s += pth(`M${cx - r - 22} ${cy - 10} A${r + 22} ${r + 22} 0 0 1 ${cx + 26} ${cy - r - 18}`, 'none', 3, SEPIA) + arrowHead(cx + 26, cy - r - 18, .25, 14, 3);
  s += note(cx + 84, cy - 20, 'turn the wheel:', 28) + note(cx + 84, cy + 16, 'its top rolls uphill', 28);
  // what each leg does
  s += note(x + 40, y + 48, 'from the top: winds on,', 28) + note(x + 40, y + 82, 'the left cart climbs', 28);
  s += arrow(x + 300, y + 100, x + 400, y + 74, 3);
  s += arrow(x + 420, y + 242, x + 320, y + 268, 3);
  s += note(x + 610, gy + 50, 'from underneath: pays out,', 26) + note(x + 610, gy + 84, 'the right cart runs down', 26);
  return s;
}

function devTrack6() {
  let s = rct(0, 0, 2400, 3160, '#f7edd3', 0, 'none') + note(1200, 70, 'Part Six: the track, one rope and two carts', 56, 'middle');
  const L = 40, D = drumAt6(L), T = INC6.tracks;
  const legPt = (side, k) => {
    const X = T[side], a = side === 0 ? [X, D[1] + INC6.drumR + .03, D[2]] : [X, D[1] - INC6.drumR - .03, D[2]], b = slopePt6(X, L - 2.6, .28);
    return v6.add(a, v6.mul(v6.sub(b, a), k));
  };

  // A. the head, big, from the left-hand side
  let P = inclineCam6('head', L), k = 1400 / 1200;
  s += devView6(30, 110, 1400, devIncline6(P, L), 'the head of the track: incline6({ view: \'head\' })');
  s += devLab6(30, 110, k, P([INC6.wheelX, D[1] + INC6.wheelR, D[2]]), 120, -40, 'the winding wheel, taller than a man');
  s += devLab6(30, 110, k, P([0, D[1] + INC6.drumR + .06, D[2] - .1]), -30, -70, 'one rope, wound round the drum', 30);
  const top = P(legPt(0, .3)), under = P(legPt(1, .62));
  s += devLab6(30, 110, k, top, -130, 170, 'from the top of the drum,');
  s += haloNote6(30 + top[0] * k - 138, 110 + top[1] * k + 212, 'down the left track', 30, 'end');
  s += devLab6(30, 110, k, under, 150, 60, 'from underneath,');
  s += haloNote6(30 + under[0] * k + 158, 110 + under[1] * k + 102, 'down the right track', 30);
  s += devLab6(30, 110, k, P([INC6.trestleX[0], D[1] - 1.1, D[2] - .55]), -90, -90, 'A-shaped trestles');
  const roller = slopePt6(T[1], 37.5, .2);   // rollers sit on every third cross-piece
  s += devLab6(30, 110, k, P(roller), 130, 120, 'rollers keep the rope up');

  // B. the wheel, the teeth and the pawl, close, from the right-hand side
  P = inclineCam6('wheel', L); k = 910 / 1200;
  s += devView6(1460, 110, 910, devIncline6(P, L), 'the wheel close: incline6({ view: \'wheel\' })');
  s += devLab6(1460, 110, k, P([INC6.ratchetX, D[1] - INC6.ratchetR, D[2] - .1]), -60, 150, 'the teeth');
  s += devLab6(1460, 110, k, P([INC6.ratchetX + .02, D[1] + INC6.ratchetR * 1.25, D[2] - INC6.ratchetR * .05]), 40, -120, 'the pawl: click, click');
  const hA = Math.PI * 1.06, hand = [INC6.wheelX + .3, D[1] + Math.cos(hA) * INC6.wheelR * .93, D[2] + Math.sin(hA) * INC6.wheelR * .93];
  s += devLab6(1460, 110, k, P(hand), 70, 60, 'handles all round the rim');
  s += devDrumDiagram6(1460, 770);
  s += note(1460, 1190, 'The empty carts weigh the same, so the winders only lift the grain.', 27);
  s += note(1460, 1224, 'The next load goes up the other track: turn the pawl over and wind the other way.', 27);

  // C. page 2: from low on the slope; D. page 3: from the meadow looking down
  P = inclineCam6('slope', L); k = 1160 / 1200;
  s += devView6(30, 1270, 1160, devIncline6(P, L), 'page 2: from low on the slope, view \'slope\' (L 40)');
  s += devLab6(30, 1270, k, P(slopePt6(T[0], L * .5 - .9, 1.1)), -40, -130, 'the carts pass halfway');
    const L3 = 30;
  P = inclineCam6('top', L3);
  s += devView6(1210, 1270, 1160, devIncline6(P, L3), 'page 3: from the meadow, view \'top\' (L 30): the wheel on the left');

  // E. the far size, as the tablet shows it (760 wide), and twice as big
  s += `<svg x="30" y="2150" width="760" height="507" viewBox="0 0 1200 800">${devWide6('track', { carts: [.52, .48], full: 'L' })}</svg>` + rct(30, 2150, 760, 507, 'none', 2, SEPIA);
  s += note(410, 2700, 'far: mountain6(\'track\'), at tablet size', 30, 'middle');
  s += `<svg x="810" y="2150" width="400" height="507" viewBox="540 404 156 198" preserveAspectRatio="xMidYMid slice">${devWide6('track', { carts: [.52, .48], full: 'L' })}</svg>` + rct(810, 2150, 400, 507, 'none', 2, SEPIA);
  s += note(1010, 2700, 'the same, close', 30, 'middle');
  // F. both carts, close: the full one on the left track, the empty one on the right
  P = inclineCam6('carts', L); k = 1160 / 1200;
  k = 1130 / 1200;
  s += devView6(1240, 2150, 1130, devIncline6(P, L, { carts: [7, 7.6] }), 'the carts: low, four wheels, a front board downhill');
  s += devLab6(1240, 2150, k, P(slopePt6(T[0], 7.2, 1.3)), -60, -150, 'full: grain sacks with the wheat sheaf');
  s += devLab6(1240, 2150, k, P(slopePt6(T[1], 7.9, .7)), 60, -170, 'empty');
  // G. page 2's second picture: from the side, tipped towards us
  P = inclineCam6('side', 14);
  s += devView6(30, 2760, 560, devIncline6(P, 14, { carts: [11, 1.2] }), '');
  s += note(610, 2810, 'page 2, second picture:', 30) + note(610, 2848, 'view \'side\' (L 14), one cart', 30);
  s += note(610, 2886, 'near the top, one near the foot.', 30) + note(610, 2924, 'From the wheel side, so the', 30);
  s += note(610, 2962, 'track rises left to right,', 30) + note(610, 3000, 'as in the page\'s big picture.', 30);
  return s;
}
