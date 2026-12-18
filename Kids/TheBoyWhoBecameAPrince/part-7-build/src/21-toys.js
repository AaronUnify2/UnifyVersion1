/* =====================================================================
   PART SEVEN · THE CHILDREN'S THINGS
   - the wooden turkey on wheels, carved by the sawmill brother: a real
     turkey can't carry a child (a big one weighs about as much as a
     three-year-old), so the children ride this one
   - a dandelion, for the littlest princess to carry
   ===================================================================== */

// A wooden wheel, r across the middle, at (x, y): a rim with an iron tyre,
// six spokes and a red hub. far: the wheel on the other side, in shadow.
function wheel7(x, y, r, far) {
  const wood = far ? '#9a7448' : '#c9955a';
  let s = circ(x, y, r, wood, Math.max(1.6, r * .2), far ? '#3a3a3a' : '#4a4a4a');
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; s += ln(x + Math.cos(a) * r * .2, y + Math.sin(a) * r * .2, x + Math.cos(a) * r * .86, y + Math.sin(a) * r * .86, far ? '#6a4c2a' : '#8a5a2c', Math.max(1, r * .12)); }
  s += circ(x, y, r, 'none', 1.6, INK);
  return s + circ(x, y, r * .26, far ? '#7a2a20' : '#b5342a', 1.4);
}

// The wooden turkey on wheels. Facing right, wheels on the ground at y = 0;
// about 150 long and 125 tall, in the children's own scale, so the middle
// princess (148 tall) can sit on its back (o.seat gives how high that is:
// 60). Its body is painted bronze with gold scallops for feathers, its
// tail fanned up behind as a back to lean on, a peg through its neck for
// handles, and it stands on a green board with four wheels and a rope to
// pull it by.
const WOOD_TURKEY7 = { seat: 60, peg: [44, -80], head: [58, -104] };
function woodTurkey7(o = {}) {
  const T = TURKEY, sw = 2.4;
  let s = ell(0, 2, 76, 6, 'rgba(40,30,10,.22)', 0, 'none');
  // the far wheels, peeping out behind
  s += wheel7(-38, -13, 13, true) + wheel7(52, -13, 13, true);
  // the tail, fanned up behind: seven carved feathers, painted in bands
  const tx = -40, ty = -52;
  for (let i = 0; i < 7; i++) {
    const a = (-168 + i * 16) * Math.PI / 180, L = 50 - Math.abs(i - 3) * 2;
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L, nx = -Math.sin(a) * 9, ny = Math.cos(a) * 9;
    const d = `M${f(tx + nx * .4)} ${f(ty + ny * .4)} L${f(ex + nx)} ${f(ey + ny)} Q${f(ex + Math.cos(a) * 10)} ${f(ey + Math.sin(a) * 10)} ${f(ex - nx)} ${f(ey - ny)} L${f(tx - nx * .4)} ${f(ty - ny * .4)}Z`;
    s += pth(d, '#8a5530', 2);
    s += pth(`M${f(ex + nx * .95 - Math.cos(a) * 12)} ${f(ey + ny * .95 - Math.sin(a) * 12)} L${f(ex - nx * .95 - Math.cos(a) * 12)} ${f(ey - ny * .95 - Math.sin(a) * 12)}`, 'none', 3.6, '#d9b878');
    s += pth(`M${f(ex + nx * .7)} ${f(ey + ny * .7)} Q${f(ex + Math.cos(a) * 8)} ${f(ey + Math.sin(a) * 8)} ${f(ex - nx * .7)} ${f(ey - ny * .7)}`, 'none', 3, '#4a2a14');
    s += ln(tx + Math.cos(a) * 12, ty + Math.sin(a) * 12, ex - Math.cos(a) * 16, ey - Math.sin(a) * 16, 'rgba(60,30,10,.5)', 1.2);
  }
  // the board, painted green, with a gold line round it
  s += pth('M-66 -26 L62 -26 Q74 -26 74 -20 Q74 -14 62 -14 L-66 -14Z', '#4f7d3a', sw) + pth('M-60 -20 L64 -20', 'none', 1.6, GOLD);
  // two carved legs holding the body up off the board
  for (const x of [-18, 12]) s += rct(x - 6, -42, 12, 18, '#c49a62', 2);
  // the body, a fat round turkey, with painted feathers
  const bx = -4, by = -46, rx = 48, ry = 22;
  s += ell(bx, by, rx, ry, '#9a6236', sw);
  let sc = '';
  for (let row = 0, y = by - ry + 9; y < by + ry - 4; y += 9, row++) for (let x = bx - rx + (row % 2) * 6; x < bx + rx; x += 12) {
    if (((x + 6 - bx) / rx) ** 2 + ((y - by) / ry) ** 2 > .78) continue;
    sc += `M${f(x)} ${f(y)} q6 7 12 0`;
  }
  s += pth(sc, 'none', 1.6, '#e6c070');
  // the grain of the wood showing on top, where children sit
  s += pth(`M${bx - 30} ${by - ry + 4} Q${bx} ${by - ry - 3} ${bx + 30} ${by - ry + 4}`, 'none', 2, 'rgba(255,230,180,.45)');
  // a carved wing on its side
  const wing = `M${bx - 30} ${by - 6} C${bx - 10} ${by - 18} ${bx + 22} ${by - 16} ${bx + 30} ${by - 2} C${bx + 16} ${by + 12} ${bx - 14} ${by + 14} ${bx - 30} ${by - 6}Z`;
  s += pth(wing, '#6a3a1c', 2) + pth(`M${bx - 20} ${by - 4} q8 6 16 0 q8 6 16 0 M${bx - 14} ${by + 4} q8 6 16 0 q8 6 16 0`, 'none', 1.8, '#e6c070');
  // the neck and head, held up proud, and the peg through the neck
  s += limb(`M${bx + 38} ${by - 4} Q${bx + 56} ${by - 24} ${WOOD_TURKEY7.head[0]} ${WOOD_TURKEY7.head[1] + 12}`, 15, '#c9d4e2');
  s += pth(`M${bx + 46} ${by - 20} q5 -3 10 -1 M${bx + 50} ${by - 34} q5 -3 10 0`, 'none', 1.2, '#8a9ab0');
  const [px, py] = WOOD_TURKEY7.peg;
  s += limb(`M${px - 12} ${py + 2} L${px + 14} ${py - 2}`, 6, '#c49a62') + circ(px + 15, py - 2, 5, '#c49a62', 1.8) + circ(px - 13, py + 2, 4, '#a8763e', 1.6);
  s += g(`translate(${WOOD_TURKEY7.head[0]},${WOOD_TURKEY7.head[1]}) scale(.82)`, turkeyHead(o.eyes || 'open'));
  // the near wheels, and the rope to pull it by, lying on the grass
  s += wheel7(-44, -13, 13) + wheel7(46, -13, 13);
  if (o.rope !== false) s += pth('M72 -20 C90 -16 92 -2 110 -2 C122 -2 128 -6 134 -4', 'none', 4.4, INK) + pth('M72 -20 C90 -16 92 -2 110 -2 C122 -2 128 -6 134 -4', 'none', 2.4, '#d9c08a') + ell(140, -4, 8, 4, '#c49a62', 1.8);
  return s;
}

/* ---------- the wooden turkey, ridden ----------
   Seen from the front, coming towards us: the tail fanned up behind the
   rider like a wheel, the round chest between her knees, the neck and head
   in front of her, and the peg through the neck sticking out each side for
   her hands. Wheels on the ground at y = 0, the middle at x = 0. */
const RIDE7 = { seat: 62, chest: [0, -44, 36, 22], fan: [0, -66, 84], peg: -80, head: -96, grip: 27 };
// The tail, the board and the wheels: everything behind the rider.
function woodTurkeyBack7() {
  const [fx, fy, R] = RIDE7.fan;
  let s = ell(0, 2, 64, 7, 'rgba(40,30,10,.22)', 0, 'none');
  // nine carved feathers fanned in a half wheel, painted in bands
  for (let i = 0; i < 9; i++) {
    const a = (-170 + i * 20) * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a), nx = -uy, ny = ux, w = 13;
    const ex = fx + ux * R, ey = fy + uy * R;
    s += pth(`M${f(fx + nx * 3)} ${f(fy + ny * 3)} L${f(ex + nx * w)} ${f(ey + ny * w)} Q${f(ex + ux * 14)} ${f(ey + uy * 14)} ${f(ex - nx * w)} ${f(ey - ny * w)} L${f(fx - nx * 3)} ${f(fy - ny * 3)}Z`, '#8a5530', 2.2);
    s += pth(`M${f(ex + nx * w * .9 - ux * 12)} ${f(ey + ny * w * .9 - uy * 12)} L${f(ex - nx * w * .9 - ux * 12)} ${f(ey - ny * w * .9 - uy * 12)}`, 'none', 3.6, '#d9b878');
    s += pth(`M${f(ex + nx * w * .8 + ux * 2)} ${f(ey + ny * w * .8 + uy * 2)} Q${f(ex + ux * 11)} ${f(ey + uy * 11)} ${f(ex - nx * w * .8 + ux * 2)} ${f(ey - ny * w * .8 + uy * 2)}`, 'none', 4, '#4a2a14');
    s += ln(fx + ux * 20, fy + uy * 20, ex - ux * 24, ey - uy * 24, 'rgba(60,30,10,.45)', 1.4);
  }
  // the board, end on: its top, and its green front with a gold line
  s += pth('M-40 -36 L40 -36 L46 -28 L-46 -28Z', '#6f9a50', 2.2) + rct(-46, -28, 92, 13, '#4f7d3a', 2.4, INK, { rx: 2 }) + ln(-40, -21.5, 40, -21.5, GOLD, 1.8);
  // the back wheels, peeping out behind the front ones
  for (const k of [-1, 1]) s += ell(k * 46 - k * 3, -17, 6, 13, '#9a7448', 2.4, '#3a3a3a');
  return s;
}
// The round chest, painted with gold scallops, and the wings drooping
// either side as a strutting turkey's do.
function woodTurkeyChest7() {
  const [cx, cy, rx, ry] = RIDE7.chest;
  let s = '';
  for (const k of [-1, 1]) s += pth(`M${cx + k * 20} ${cy - 16} C${cx + k * 46} ${cy - 18} ${cx + k * 50} ${cy + 6} ${cx + k * 44} ${cy + 20} C${cx + k * 34} ${cy + 14} ${cx + k * 24} ${cy + 8} ${cx + k * 20} ${cy - 16}Z`, '#6a3a1c', 2.2) +
    pth(`M${cx + k * 30} ${cy - 10} q${k * 8} 8 ${k * 10} 20 M${cx + k * 38} ${cy - 10} q${k * 6} 10 ${k * 6} 22`, 'none', 1.8, '#e6c070');
  s += ell(cx, cy, rx, ry, '#9a6236', 2.4);
  let sc = '';
  for (let row = 0, y = cy - ry + 9; y < cy + ry - 4; y += 9, row++) for (let x = cx - rx + (row % 2) * 6; x < cx + rx; x += 12) {
    if (((x + 6 - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 > .74) continue;
    sc += `M${f(x)} ${f(y)} q6 7 12 0`;
  }
  return s + pth(sc, 'none', 1.6, '#e6c070');
}
// The neck, the head looking at us, and the peg through the neck.
function woodTurkeyHead7(eyes) {
  const T = TURKEY, hy = RIDE7.head, py = RIDE7.peg, k = RIDE7.grip;
  let s = limb(`M0 ${RIDE7.chest[1] - 14} L0 ${hy + 8}`, 15, '#c9d4e2') + pth(`M-5 ${py + 12} q5 3 10 0 M-5 ${py + 22} q5 3 10 0`, 'none', 1.2, '#8a9ab0');
  s += limb(`M${-k} ${py} L${k} ${py}`, 6, '#c49a62') + circ(-k - 2, py, 5.4, '#c49a62', 1.8) + circ(k + 2, py, 5.4, '#c49a62', 1.8);
  // the red crest on top, the face, the eyes, the beak pointing at us and
  // the wattle hanging below it
  s += pth(`M-5 ${hy - 11} C-6 ${hy - 22} 6 ${hy - 24} 7 ${hy - 14}Z`, T.red, 1.6);
  s += circ(0, hy, 13, T.skin, 2);
  s += circ(-7, hy + 5, 2.4, T.red, 0, 'none') + circ(7, hy + 5, 2.4, T.red, 0, 'none');
  for (const x of [-6, 6]) s += eyes === 'closed' ? pth(`M${x - 3} ${hy - 3} q3 3 6 0`, 'none', 1.6) : ell(x, hy - 3, 3.4, 3.8, '#fff', 1) + circ(x, hy - 2.6, 1.9, INK, 0, 'none');
  s += pth(`M-4 ${hy + 2} L0 ${hy - 2} L4 ${hy + 2} L0 ${hy + 9}Z`, T.beak, 1.4);
  s += pth(`M-3 ${hy + 9} C-7 ${hy + 16} -4 ${hy + 24} 0 ${hy + 26} C4 ${hy + 24} 7 ${hy + 16} 3 ${hy + 9}Z`, T.red, 1.6);
  return s;
}
// The front wheels, nearly end on.
function woodTurkeyWheels7() {
  let s = ln(-40, -14, 40, -14, INK, 5) + ln(-40, -14, 40, -14, '#8a5a2c', 2.6);
  for (const k of [-1, 1]) s += ell(k * 46, -14, 7, 14, '#c9955a', 2.8, '#4a4a4a') + ln(k * 46, -26, k * 46, -2, '#8a5a2c', 1.6) + ell(k * 46, -14, 3, 4, '#b5342a', 1.2);
  return s;
}

// Her hands on the ends of the peg, and her knees out round the chest.
EXTRA_POSES.grip7 = ({ sx, sy, side, H }) => [[sx + side * H * .1, sy + H * .1], [side * H * .19, sy + H * .17]];
let RIDE_USES7 = 0;
// The middle princess riding the wooden turkey towards us. Feet at y = 0.
// o.real: a real turkey standing beside it, side on, looking puzzled.
function rideTurkey7(face, o = {}) {
  const sp = MIDDLE7, H = sp.H, r = sp.headR, seat = RIDE7.seat;
  const headCY = -H + r * 1.15, shY = headCY + r * .92 + H * .03, waistY = shY + H * sp.torso, lift = -seat - waistY, id = 'ride7_' + (++RIDE_USES7);
  let s = woodTurkeyBack7() + woodTurkeyChest7();
  // her legs, astride: thighs out over the chest, shins hanging down its
  // sides, her shoes on the ends of the board
  for (const k of [-1, 1]) {
    s += limb(`M${k * 10} ${-seat + 4} L${k * 34} ${-seat + 10}`, 13, sp.pants) + limb(`M${k * 35} ${-seat + 10} L${k * 40} -40`, 11, '#f6f1e4');
    s += ell(k * 41, -36, 8.6, 5.6, sp.shoes, 2.2);
  }
  // her skirt over her knees
  s += pth(`M-20 ${-seat - 8} C-30 ${-seat - 2} -38 ${-seat + 4} -42 ${-seat + 16} Q-30 ${-seat + 22} -18 ${-seat + 14} Q0 ${-seat + 20} 18 ${-seat + 14} Q30 ${-seat + 22} 42 ${-seat + 16} C38 ${-seat + 4} 30 ${-seat - 2} 20 ${-seat - 8}Z`, sp.shirt, 2.4);
  // the rest of her, cut off at the saddle, with the turkey's neck and head
  // in front of her body and behind her hands
  const between = g(`translate(0,${f(-lift)})`, woodTurkeyHead7(o.eyes));
  s += `<clipPath id="${id}"><rect x="${-H}" y="${f(-H * 1.4)}" width="${2 * H}" height="${f(H * 1.4 - seat + 4)}"/></clipPath>`;
  s += `<g clip-path="url(#${id})">${g(`translate(0,${f(lift)})`, person(sp, { arms: { L: 'grip7', R: 'grip7' }, face: face || { eyes: 'open', mouth: 'grin' }, between }))}</g>`;
  s += woodTurkeyWheels7();
  return s;
}

// A dandelion, its stem held at (0, 0), the flower len above.
function dandelion7(len = 60) {
  let s = pth(`M0 0 Q${f(len * .08)} ${f(-len * .5)} 0 ${f(-len)}`, 'none', 4, INK) + pth(`M0 0 Q${f(len * .08)} ${f(-len * .5)} 0 ${f(-len)}`, 'none', 2.2, '#8ab04a');
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; s += ln(0, -len, Math.cos(a) * 9, -len + Math.sin(a) * 9, '#e9b21e', 3.4); }
  for (let i = 0; i < 12; i++) { const a = (i + .5) / 12 * Math.PI * 2; s += ln(0, -len, Math.cos(a) * 6, -len + Math.sin(a) * 6, '#f6d23a', 2.6); }
  return s + circ(0, -len, 9.6, 'none', 1.2, 'rgba(120,80,0,.6)') + circ(0, -len, 3, '#e3a11a', 0, 'none');
}
