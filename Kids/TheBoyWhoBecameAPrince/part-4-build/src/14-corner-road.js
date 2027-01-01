/* =====================================================================
   PART FOUR · the corner, on the road
   While the prince mends things, Boots has his own journey in the corner,
   racing ahead to the old house. Onward is always to the right. He runs,
   he tires, he falls asleep on a log, the log is driven off the wrong way,
   and he has it all to run again. One small scene for each page, each with
   one tap that ends where it began. How things move is in
   14-corner-road.css; all its names begin with rd.
   ===================================================================== */

// Only what is left of right and above floor can be seen. rdEdge is for
// something going round the right-hand edge: it is hidden past the gold line.
let rdClipUses = 0;
function rdCut(right, inner, floor = 30) {
  const id = 'rdcut' + (++rdClipUses);
  return `<clipPath id="${id}"><rect x="-200" y="-300" width="${200 + right}" height="${300 + floor}"/></clipPath>` + g('', inner, { 'clip-path': `url(#${id})` });
}
const rdEdge = inner => rdCut(55.5, inner);
const rdZed = (x, y, r) => pth(`M${x - r} ${y - r} L${x + r} ${y - r} L${x - r} ${y + r} L${x + r} ${y + r}`, 'none', 2.6, '#4a5f96');

/* ---------- Boots, small and bold ---------- */
// The same Boots, side on, about 100 tall, with thick lines so that he
// reads when he is the size of a thumb.

const rdDo = (how, s) => `<g class="${how}">${s}</g>`;
// Something that turns or stretches about the point (x, y).
const rdAt = (x, y, how, s) => g(`translate(${x},${y})`, rdDo(how, g(`translate(${-x},${-y})`, s)));

// One boot. (x, y) is his ankle, and the sole is 6 below it; rot tips it
// (90: toe down, kicked out behind). Toe to the right.
const rdBoot = (x, y, rot = 0, k = 1) => g(`translate(${x},${y}) rotate(${rot}) scale(${k})`,
  pth('M-6 -14 L-6 3 L16 3 C17 -4 9 -6 6 -7 L6 -14Z', LEATHER.boot, 2.2) + pth('M-6 5 L16 5', 'none', 3.4, LEATHER.sole) +
  pth('M-10 -22 L10 -22 L7.5 -12 L-7.5 -12Z', LEATHER.cuff, 2.2) + rct(-2.6, -9, 5.4, 5.4, GOLD, 1.1));
// A boot seen from the front.
const rdBootFront = (x, y, k = 1) => g(`translate(${x},${y}) scale(${k})`,
  pth('M-7 -14 L-7 0 C-10 2 -10 6 -6 6 L6 6 C10 6 10 2 7 0 L7 -14Z', LEATHER.boot, 2.2) + pth('M-8 6 L8 6', 'none', 3, LEATHER.sole) +
  pth('M-10 -22 L10 -22 L7.5 -12 L-7.5 -12Z', LEATHER.cuff, 2.2) + rct(-2.7, -9, 5.4, 5.4, GOLD, 1.1));
// A leg: hip, knee, and its boot [x, y, rot]. The fur goes into the boot's top.
function rdLeg(hip, knee, [x, y, rot = 0]) {
  const a = rot * Math.PI / 180, tx = x + Math.sin(a) * 17, ty = y - Math.cos(a) * 17;
  return limb(`M${hip[0]} ${hip[1]} Q${knee[0]} ${knee[1]} ${f(tx)} ${f(ty)}`, 9, CAT.fur) + rdBoot(x, y, rot);
}
// An arm: shoulder, elbow, and a white paw.
const rdArm = (sh, el, paw) => limb(`M${sh[0]} ${sh[1]} Q${el[0]} ${el[1]} ${paw[0]} ${paw[1]}`, 7, CAT.fur) + circ(paw[0], paw[1], 5.6, CAT.white, 2);
const rdTail = d => limb(d, 7, CAT.fur) + pth(d, 'none', 7, CAT.dark, { 'stroke-dasharray': '3.5 8', 'stroke-dashoffset': '-5', 'stroke-linecap': 'butt' });
// His head. o.look: [x, y], which way his eyes are turned, each -1 to 1.
function rdHead(x, y, r, o = {}) {
  let s = catHead(x, y, r, o.eyes || 'open', false, o.talk);
  if (o.look) for (const k of [-1, 1]) {
    const ex = x + k * r * .4, ey = y - r * .12;
    s += ell(ex, ey, r * .27, r * .28, '#a5d465', 1.6) + ell(ex + o.look[0] * r * .12, ey + o.look[1] * r * .12, r * .12, r * .16, INK, 0, 'none') + circ(ex + o.look[0] * r * .12 + 1.2, ey + o.look[1] * r * .12 - 1.8, 1.1, '#fff', 0, 'none');
  }
  return o.tilt ? g(`rotate(${o.tilt} ${x} ${y + r * .8})`, s) : s;
}

// Boots running to the right, both boots off the ground. He is drawn with two
// sets of arms and legs, one each way round: rdStrideA shows, and rdStrideB
// takes turns with it when he is tapped, so his legs fly.
//   o.head: his head, if it is not his running one; o.hat: on top of it
//   o.legs: a class of their own for his legs (the wheel of boots hides them)
function rdRun(o = {}) {
  const A = s => rdDo('rdStrideA', s), B = s => rdDo('rdStrideB', s), leg = s => o.legs ? rdDo(o.legs, s) : s;
  const fore = hip => leg(rdLeg(hip, [18, -40], [29, -15, -38])), aft = hip => leg(rdLeg(hip, [-16, -22], [-40, -19, 72]));
  const up = sh => rdArm(sh, [26, -38], [36, -53]), back = sh => rdArm(sh, [-4, -38], [-17, -45]);
  const far = [-3, -34], near = [-9, -33], shF = [13, -54], shN = [5, -53];
  return A(up(shF)) + B(back(shF)) + A(aft(far)) + B(fore(far)) +
    rdAt(-16, -38, 'rdStream', rdTail('M-16 -38 C-30 -42 -36 -58 -52 -57')) +
    catTorso([-9, -35], [9, -58], 14, 12, 1) +
    A(fore(near)) + B(aft(near)) +
    rdAt(14, -58, 'rdNod', (o.head || rdHead(20, -76, 19, { tilt: 5, eyes: 'bright' })) + (o.hat || '')) +
    A(back(shN)) + B(up(shN));
}
// Puffs of dust kicked up behind him.
const rdPuff = (x, y, k = 1) => g(`translate(${x},${y}) scale(${k})`, pth('M-10 4 C-16 3 -15 -5 -9 -5 C-8 -12 2 -12 4 -7 C11 -9 14 1 8 4Z', '#fbf1d6', 2, '#8a6a42'));

/* ---------- the things he passes ---------- */

// The Northern Mountain, very small: w wide, h tall, standing on (0,0).
const rdPeak = (w, h) => pth(`M${-w / 2} 0 C${-w * .28} ${-h * .3} ${-w * .12} ${-h * .96} 0 ${-h} C${w * .12} ${-h * .96} ${w * .28} ${-h * .3} ${w / 2} 0Z`, '#8f95b8', 2) +
  pth(`M${-w * .17} ${-h * .62} C${-w * .1} ${-h * .84} ${-w * .06} ${-h * .98} 0 ${-h} C${w * .06} ${-h * .98} ${w * .1} ${-h * .84} ${w * .17} ${-h * .62} L${w * .07} ${-h * .7} L0 ${-h * .56} L${-w * .07} ${-h * .7}Z`, '#fff', 1.4);
// The milestone: a round-topped stone with the mountain on it, and an arrow
// pointing onward. Standing on (0,0), 42 wide and 46 tall.
const rdStone = () => pth('M-21 2 L-21 -26 C-21 -50 21 -50 21 -26 L21 2Z', '#c9c4b6', 2.4) + pth('M-16 -2 L-16 -25 C-15 -36 -8 -40 -2 -41', 'none', 2, '#ece8dc') +
  g('translate(0,-18)', rdPeak(27, 18)) + pth('M-11 -9 L9 -9 M3 -14 L10 -9 L3 -4', 'none', 3, '#9e2b2f') +
  pth('M-25 3 q2 -8 4 -1 q2 -7 4 1 M14 3 q2 -8 4 -1 q3 -7 5 1', 'none', 2.2, '#5f8a3c');
// A log seen from its end.
const rdLogEnd = (x, y, r) => circ(x, y, r, '#dcae6c', 2.3) + circ(x, y, r * .62, 'none', 1.3, '#9a6a34') + circ(x, y, r * .26, 'none', 1.3, '#9a6a34');
// Someone's footprint, much too big, with four toes, pressed into the mud. It
// points to the right; (0,0) is the middle of it. Each toe is a group of its own.
const rdPrint = () => pth('M-53 -6 C-56 -24 -40 -28 -24 -23 C-12 -20 -6 -27 8 -27 C24 -26 27 8 12 12 C-2 14 -8 6 -20 9 C-38 13 -51 9 -53 -6Z', '#bd8d57', 2.4, '#5d3d22') +
  pth('M-47 -6 C-49 -19 -37 -22 -23 -18 C-11 -15 -4 -22 8 -21 C18 -19 20 5 11 7 C0 9 -9 2 -21 5 C-36 8 -46 5 -47 -6Z', '#83552f', 0, 'none') +
  [[28, -26, 10.5, 8], [42, -16.5, 9, 7], [47, -3, 8, 6.2], [40, 9, 7.4, 5.6]].map(([x, y, a, b], i) => rdAt(x, y, 'rdToe rdToe' + i, ell(x, y, a, b, '#bd8d57', 2.3, '#5d3d22') + ell(x, y + .6, a - 3.4, b - 2.8, '#83552f', 0, 'none'))).join('');

// Fast asleep along the top of a log, arms and boots hanging down, facing
// right. The top of the log is y = 0 and he is about 40 tall. rdSnore is his
// round back going up and down; rdBubble blows up out of his nose.
const rdAsleep = () => rdAt(-38, -14, 'rdDangleB', rdLeg([-30, -14], [-44, -18], [-52, 4, 20])) +
  rdTail('M-30 -18 C-46 -24 -46 -44 -32 -44') +
  rdAt(-4, 0, 'rdSnore', pth('M-40 -4 C-44 -24 -22 -34 -2 -32 C18 -31 30 -22 30 -8 C28 3 -36 4 -40 -4Z', CAT.fur, 2.4) + pth('M-24 -28 Q-19 -20 -23 -12 M-10 -31 Q-5 -22 -9 -13 M4 -31 Q9 -22 5 -13', 'none', 2.4, CAT.dark)) +
  rdAt(-22, -8, 'rdDangle', rdLeg([-24, -10], [-16, -4], [-20, 22, 4])) + rdAt(14, -6, 'rdDangle', rdArm([13, -6], [20, 2], [14, 16])) +
  rdHead(28, -15, 16.5, { tilt: 9, eyes: 'closed' }) +
  g('translate(33,-11)', rdDo('rdBubble', circ(7, -5, 7, 'rgba(190,225,240,.85)', 1.6) + pth('M3 -7 q1 -3 4 -3', 'none', 1.5, '#fff')));
const rdZeds = (x, y) => rdDo('rdZeds', rdZed(x, y, 4) + rdZed(x + 12, y - 14, 6));

// A white hen, her beak to the left, standing on (x, y); k = 1 is 48 tall.
// wing: false leaves her wing out, when she is using it for something else.
const rdHen = (x, y, k = 1, wing = true) => g(`translate(${x},${y}) scale(${k})`,
  pth('M-1 -8 L-1 -1 M-7 1 L-1 -1 L4 1 M8 -8 L8 -1 M2 1 L8 -1 L13 1', 'none', 3, '#c98a2a') +
  pth('M-20 -42 C-26 -50 -19 -54 -16 -49 C-16 -57 -9 -57 -9 -49 C-5 -53 -2 -47 -7 -42Z', '#d0342c', 2) + pth('M-20 -42 L-31 -38 L-20 -34Z', '#e8b030', 2) +
  pth('M-18 -32 C-25 -30 -22 -23 -18 -24 C-15 -25 -15 -30 -18 -32Z', '#d0342c', 1.8) +
  pth('M-21 -38 C-22 -49 -6 -49 -6 -38 C-6 -31 2 -29 9 -30 C15 -31 17 -38 24 -43 C25 -39 24 -37 23 -35 C27 -36 28 -36 30 -35 C31 -20 24 -8 12 -6 C0 -4 -12 -6 -17 -16 C-20 -23 -21 -30 -21 -38Z', '#fbf6ea', 2.4) +
  circ(-15, -39, 2, INK, 0, 'none') + (wing ? pth('M-4 -22 C-2 -10 14 -10 18 -22 C10 -20 4 -20 -4 -22Z', '#efe6d2', 2.2) : ''));

// Boots sitting, facing us, with no arms yet, (0,0) between his boots.
const rdSit = (tail = true) => cbBooted20on(tail ? undefined : '');

// Standing on two legs, facing us, his arms a little out from his sides.
const rdStand = (head, tail = 'M14 -26 C38 -26 44 -46 38 -58') => rdTail(tail) + limb('M-8 -34 L-10 -22', 9, CAT.fur) + limb('M8 -34 L10 -22', 9, CAT.fur) + rdBootFront(-11, -6) + rdBootFront(11, -6) +
  catTorso([0, -34], [0, -58], 15, 13, 0) + rdArm([-11, -54], [-26, -44], [-22, -30]) + rdArm([11, -54], [26, -44], [22, -30]) + head;
// A frog sitting, looking at us, its feet on (0,0), about 22 tall.
const rdFrog = () => ell(-10, -3, 6, 4, '#5f9a3c', 2) + ell(10, -3, 6, 4, '#5f9a3c', 2) + pth('M-12 -2 C-15 -14 -9 -18 0 -18 C9 -18 15 -14 12 -2 Q0 2 -12 -2Z', '#7dbb4e', 2.2) + pth('M-7 -8 Q0 -3 7 -8', 'none', 1.8) +
  [-6, 6].map(x => circ(x, -18, 4.6, '#7dbb4e', 2) + circ(x, -18.5, 2, INK, 0, 'none')).join('');

/* ---------- the journey ---------- */
Object.assign(CORNER_LIFE, {
  // the cover: he is off. His tail and one boot are just going round the edge.
  // Tap: back comes his face. Coming?
  rCover: { h: 96, says: ['Coming?', 'This way!', 'Hurry up!'], draw: () => {
    return rdEdge(rdDo('rdLeaveC', rdAt(58, -36, 'rdWagC', rdTail('M62 -34 C40 -36 22 -46 24 -64 C26 -80 42 -80 42 -68')) + rdLeg([66, -36], [52, -26], [30, -15, 62])) +
      rdDo('rdPeepC', rdArm([66, -24], [60, -26], [53, -31]) + rdHead(44, -62, 22, { tilt: -16, eyes: 'bright', talk: .35 }))) +
      rdDo('rdDustC', rdPuff(6, -5, 1) + rdPuff(-18, -3, .7) + rdPuff(-36, -2, .45)); } },

  // Autumn: he tears past a fox. Tap: the fox looks back to see what can be chasing him
  rAu: { h: 106, says: ['Whoosh!', '?', 'Zoom!'], draw: () => {
    const sitting = pth('M-46 2 C-50 -16 -46 -32 -36 -40 L-20 -38 C-14 -26 -12 -10 -14 2Z', FOX.fur, 2.4) + pth('M-32 -38 C-38 -24 -34 -12 -26 -8 C-18 -14 -16 -26 -22 -38Z', FOX.white, 0, 'none') +
      ell(-34, 0, 7, 4.6, FOX.sock, 2) + ell(-21, 0, 7, 4.6, FOX.sock, 2);
    const tail = pth('M-44 2 C-62 4 -66 -14 -56 -24 C-54 -14 -46 -12 -40 -10Z', FOX.fur, 2.2) + pth('M-60 -12 C-61 -18 -59 -22 -56 -24 C-55 -18 -52 -14 -49 -13Z', FOX.white, 1.6);
    return rdEdge(rdDo('rdDashAu', g('translate(23,-4)', rdRun()))) + g('translate(-6,1) scale(.9)', tail + sitting +
      rdDo('rdLookA', kFox(-36, -46, 'wide', false, 'up', .48, true)) + rdDo('rdLookB', kFox(-26, -46, 'wide', false, 'up', .48))); } },

  // page 1: flat out. Tap: his boots go so fast that they turn into a wheel
  r1: { h: 106, says: ['Zoom!', 'Whirrr!', 'Faster!'], draw: () => {
    const wheel = circ(0, 0, 25, 'rgba(179,108,51,.4)', 0, 'none') + [0, 72, 144, 216, 288].map(a => g(`rotate(${a})`, rdBoot(-4, 21, 0, .66))).join('') + circ(0, 0, 9, CAT.fur, 2.2);
    return rdDo('rdDust1', rdPuff(-46, -3, .9) + rdPuff(-58, -22, .55)) +
      rdDo('rdLift1', rdRun({ legs: 'rdLegs1' }) + g('translate(-6,-20)', rdDo('rdWheel1', rdDo('rdSpin1', wheel)))); } },

  // page 2: a turnip has landed on his head, and he keeps running. Tap: bonk!
  r2: { h: 120, says: ['Bonk!', 'Donk!', 'Boing!'], draw: () => {
    const leaf = (rot, k, col) => g(`translate(0,-26) rotate(${rot}) scale(${k})`, pth('M0 2 C-3 -6 -11 -10 -9 -20 C-7 -28 -3 -31 0 -33 C3 -31 7 -28 9 -20 C11 -10 3 -6 0 2Z', col, 2.3) + pth('M0 0 L0 -23', 'none', 1.8, '#dfe8b8'));
    const turnip = leaf(-46, .72, '#4f8a3c') + leaf(44, .72, '#4f8a3c') + leaf(0, .9, '#6ca84c') +
      pth('M0 -29 C17 -30 22 -18 16 -8 C10 1 -10 1 -16 -8 C-22 -18 -17 -30 0 -29Z', TURNIP_W, 2.4) + pth('M0 -29 C17 -30 21 -20 18 -13 Q12 -18 6 -12 Q0 -18 -6 -12 Q-12 -18 -18 -13 C-21 -20 -17 -30 0 -29Z', TURNIP_P, 0, 'none') +
      pth('M0 -29 C17 -30 22 -18 16 -8 C10 1 -10 1 -16 -8 C-22 -18 -17 -30 0 -29Z', 'none', 2.4) + pth('M-11 -21 Q-8 -26 -2 -26', 'none', 2.4, 'rgba(255,255,255,.7)');
    return rdPuff(-46, -3, .8) + g('translate(-2,0) scale(.9)', rdRun({
      head: rdAt(20, -60, 'rdBonk2', rdDo('rdEyes2A', rdHead(20, -75, 19, { tilt: 5, look: [0, -1] })) + rdDo('rdEyes2B', rdHead(20, -75, 19, { tilt: 5, eyes: 'closed' }))),
      hat: g('translate(22,-87) rotate(9)', rdDo('rdTurnip2', turnip)) })); } },

  // page 3: slowing down… Tap: puff, puff, puff
  r3: { h: 100, says: ['Puff… puff…', 'Phew!', 'Puff…'], draw: () => {
    return rdTail('M-18 -36 C-36 -40 -38 -14 -54 -3') + rdLeg([-6, -32], [2, -24], [6, -6]) +
      rdAt(-8, -8, 'rdHeave3', rdArm([14, -50], [24, -36], [14, -26]) + catTorso([-12, -34], [8, -54], 15, 12, 1) + rdLeg([-14, -32], [-18, -24], [-17, -6]) +
        rdAt(12, -52, 'rdDroop3', rdHead(21, -58, 20, { tilt: 12, eyes: 'smug', talk: .6 })) + rdArm([4, -50], [-10, -38], [-9, -27])) +
      cbDrop(-3, -76, 1.1) + cbDrop(-14, -62, .9) + cbDrop(44, -84, .9) +
      rdDo('rdPuff3', g('translate(48,-46)', rdPuff(0, 0, .8))) + rdDo('rdPuff3 rdLate3', g('translate(48,-46)', rdPuff(0, 0, .8))); } },

  // page 4: just a short rest, on a milestone. Tap: his eyes close… and open
  r4: { h: 112, says: ['Ahhh…', 'Tiny rest…', 'Mmm…'], draw: () => {
    const head = o => rdHead(14, -77, 19, o);
    return rdTail('M-4 -44 C-22 -40 -38 -46 -38 -60 C-38 -72 -24 -72 -25 -63') + g('translate(-14,0) scale(1.1,.92)', rdStone()) +
      rdLeg([6, -44], [26, -46], [29, -13, -6]) + rdArm([14, -60], [26, -52], [22, -44]) +
      catTorso([1, -43], [7, -64], 14, 12, 1) +
      rdAt(18, -42, 'rdSwing4', rdLeg([2, -42], [20, -46], [17, -13, 4])) +
      rdAt(12, -62, 'rdDoze4', rdDo('rdAwake4', head({ eyes: 'smug', tilt: 3 })) + rdDo('rdShut4', head({ eyes: 'closed', tilt: 3 }))) + rdArm([0, -60], [-16, -56], [-18, -44]); } },

  // page 5: a hen offers him her very best worm. Tap: it wriggles, and he leans away
  r5: { h: 98, says: ['For me?', 'Wriggle!', 'Er… no.'], draw: () => {
    const face = o => g('translate(-37,0) scale(.82)', rdHead(0, -76, 22, o));
    return g('translate(-37,0) scale(.82)', rdSit(false)) +
      rdAt(-37, -48, 'rdLean5', rdDo('rdPolite5', face({ look: [1, .4] })) + rdDo('rdEek5', face({ look: [1, 0], eyes: 'wide', talk: .3, tilt: -6 }))) +
      g('translate(-37,0) scale(.82)', cbLeg(-9)) + rdDo('rdPolite5', g('translate(-37,0) scale(.82)', cbLeg(9))) + rdDo('rdEek5', catArm([-27, -36], [-15, -30], [-19, -43], true)) +
      rdAt(24, 0, 'rdOffer5', rdHen(28, 2, 1.15) +
        g('translate(-7,-40)', rdDo('rdWorm5', limb('M0 -2 C5 5 -6 10 -1 17 C2 22 7 20 7 15', 5, '#ee8f95') + circ(6.4, 15, .9, INK, 0, 'none')))); } },

  // page 6: friends. They shake on it, as they do in the big picture. Tap: and shake, and shake
  r6: { h: 106, says: ['Cluck!', 'Friends!', 'Shake, shake!'], draw: () => {
    const grip = (y, name, up = 0) => rdDo(name, rdArm([-22, -48], [-10, -34], [-3, y]) + pth(`M28 ${-22 - up} C16 ${-32 - up} 8 ${y - 4} -2 ${y - 6} C-8 ${y} -4 ${y + 7} 4 ${y + 6} C14 ${y + 4} 20 ${-8 - up} 30 ${-13 - up}Z`, '#f4efe2', 2.2) + pth(`M0 ${y - 1} L6 ${y - 1} M0 ${y + 3} L7 ${y + 2}`, 'none', 1.4, SEPIA));
    return rdTail('M-40 -32 C-58 -28 -62 -50 -52 -60') + rdLeg([-34, -32], [-38, -26], [-40, -6]) + rdLeg([-26, -32], [-24, -26], [-22, -6]) +
      catTorso([-32, -33], [-26, -56], 14, 12, 1) + rdAt(-24, -56, 'rdGlad6', rdHead(-18, -72, 19, { tilt: 8, eyes: 'bright' })) +
      rdAt(28, 0, 'rdBounce6', rdHen(33, 2, 1.15, false)) + grip(-28, 'rdShakeA') + grip(-44, 'rdShakeB', 12) + grip(-14, 'rdShakeC'); } },

  // page 7: asleep on a log, like the farmer, who sleeps like one. Tap: an enormous snore
  r7: { h: 92, says: ['Zzzzz…', 'Snoooore!', 'Pop!'], draw: () => {
    return pth('M-48 -26 L46 -26 C54 -26 54 2 46 2 L-48 2Z', '#9a6b3f', 2.4) + pth('M-32 -18 L-12 -18 M2 -20 L22 -20 M-22 -9 L4 -9 M18 -8 L40 -8 M28 -15 L42 -15 M-34 -2 L-14 -2', 'none', 2.2, '#6d4a22') +
      pth('M46 -26 C38 -26 38 2 46 2 C54 2 54 -26 46 -26Z', '#dcae6c', 2.4) + pth('M46 -19 C42 -19 42 -5 46 -5 C50 -5 50 -19 46 -19Z', 'none', 1.5, '#9a6a34') +
      g('translate(0,-25)', rdAsleep()) + rdZeds(14, -76); } },

  // page 8: still asleep, on a cart, and a hen is pulling it away, back the way he came
  r8: { h: 112, says: ['Zzzzz…', 'Trundle…', 'Bump!'], draw: () => {
    const wheel = x => g(`translate(${x},-9)`, rdDo('rdSpin8', circ(0, 0, 10, '#c08f58', 2.4) + pth('M-8 0 L8 0 M0 -8 L0 8 M-5.6 -5.6 L5.6 5.6 M5.6 -5.6 L-5.6 5.6', 'none', 2, '#6d4a22') + circ(0, 0, 3, GOLD, 1.2)));
    return pth('M-10 -19 C-20 -14 -30 -14 -37 -15', 'none', 3, '#6d4a22') + rdAt(-42, -8, 'rdTrot8', rdHen(-42, 2, .8) + pth('M-49 -27 C-43 -22 -42 -12 -44 -5', 'none', 3, '#9e2b2f')) +
      rdDo('rdJolt8', rdDo('rdHup8', g('translate(21,-54) scale(.78)', rdAsleep())) +
        [1, 20, 39].map(x => rdLogEnd(x, -30, 9.5)).join('') + [10.5, 29.5].map(x => rdLogEnd(x, -46, 9.5)).join('') + rct(-12, -22, 64, 6, '#8a5a30', 2.3)) +
      wheel(2) + wheel(38) + rdZeds(32, -92); } },

  // page 9: wait… where is the mountain? It is behind him now, and very small. Tap: oh no!
  r9: { h: 114, says: ['Wait…', 'Oh no!', 'Where is it?'], draw: () => {
    const face = o => rdHead(0, -76, 22, o);
    return rdDo('rdPeak9', g('translate(41,-14)', rdPeak(27, 24))) + pth('M22 -13 L56 -13', 'none', 2.4, '#7a8a4a') +
      [-43, -22, -1].map(x => rdLogEnd(x, -9, 10.5)).join('') +
      g('translate(-22,-18) scale(.8)', rdDo('rdJump9', rdTail('M18 -6 C40 -4 46 -22 34 -34') + rdSit(false) + cbLegs() +
        rdDo('rdWest9', face({ look: [-1, 0] })) + rdDo('rdEast9', face({ look: [1, .1], tilt: 7 })) + rdDo('rdOhNo9', face({ eyes: 'wide', talk: .8 })))); } },

  // page 10: back again, past the very same milestone. Tap: he makes it spin
  r10: { h: 110, says: ['Zoom!', 'Again!', 'Whirrr!'], draw: () =>
    rdEdge(g('translate(-38,0)', rdDo('rdTwirl10', rdStone())) + rdDo('rdDash10', g('translate(16,-9)', rdRun())) + rdPuff(-6, -2, .6)) },

  // page 11: sawdust from his ears to his boots. Tap: he shakes it all off. Then there is some more
  r11: { h: 114, says: ['Brrrrr!', 'Flump!', 'Atchoo!'], draw: () => {
    const cat = rdStand(rdHead(0, -75, 21, { look: [0, 0] }));
    // the same Boots in sawdust colours, with a little heap on his head
    const swap = { [CAT.fur]: '#e9bf62', [CAT.dark]: '#b98532', [CAT.white]: '#f6dc98', [CAT.pink]: '#d9a94c', [LEATHER.boot]: '#d6a44a', [LEATHER.cuff]: '#e9bf62', [LEATHER.sole]: '#a98342', [LEATHER.strap]: '#c99f52' };
    let dusty = cat; for (const k in swap) dusty = dusty.split(`"${k}"`).join(`"${swap[k]}"`);
    dusty += pth('M-19 -88 C-20 -97 -10 -95 -8 -103 C-3 -111 8 -109 8 -101 C14 -101 19 -96 19 -88 Q0 -95 -19 -88Z', '#f8e0a0', 2.2) + pth('M-8 -97 l4 -2 M1 -102 l4 2 M8 -95 l4 -2', 'none', 2, '#a9772c') +
      [[-20, -75], [17, -80], [-8, -84], [8, -62], [-18, -40], [20, -40], [-4, -52], [5, -40], [-15, -15], [8, -15], [40, -40], [33, -28], [-13, -44], [-5, -38], [6, -47], [12, -35], [-9, -58], [14, -67], [-14, -68], [3, -30], [-12, -3], [12, -2]].map(([x, y], i) => pth(`M${x} ${y} l${i % 2 ? 4 : 3} ${i % 3 ? -2 : 2}`, 'none', 2, '#a97f3a')).join('');
    const bits = [[-44, -66], [-50, -40], [-40, -18], [44, -70], [50, -44], [42, -16], [-22, -100], [24, -102], [-54, -84], [54, -90], [-34, -50], [36, -56]];
    return ell(0, 1, 44, 6, '#f0cd7e', 2.2, '#8a6a32') + rdDo('rdQuiver11', rdDo('rdClean11', cat) + rdDo('rdDusty11', dusty)) +
      bits.map(([x, y], i) => g(`translate(${f(x * .45)},${f(-45 + (y + 45) * .45)})`, `<g class="rdFly11" style="--rx:${f(x * .62)}px;--ry:${f((y + 45) * .62)}px">${g(`rotate(${i * 50})`, pth('M-4 -1.5 L4 -2.5 L3.4 2 L-3.6 2.4Z', '#f0d79a', 1.5, '#8a6a32'))}</g>`)).join('') +
      rdDo('rdMore11', pth('M-22 0 C-24 -12 -12 -12 -9 -19 C-2 -28 8 -25 9 -17 C18 -17 22 -8 21 0 C10 6 -12 6 -22 0Z', '#f3dca0', 2.2, '#8a6a32') + pth('M-10 -6 l4 -2 M0 -14 l4 2 M8 -5 l4 -2', 'none', 2, '#a97f3a')); } },

  // page 12: what is he standing in? Tap: one, two, three, four toes
  r12: { h: 102, says: ['Four toes?', 'Big foot!', 'Oh!'], draw: () => {
    const face = o => rdHead(5, -73, 20, o);
    return rdPrint() + g('translate(-20,-6) scale(.84)', rdDo('rdStep12', rdTail('M-12 -34 C-32 -34 -38 -52 -30 -64') + rdLeg([5, -32], [8, -26], [10, -6]) + rdArm([10, -54], [24, -52], [34, -42]) +
      catTorso([-3, -34], [2, -57], 14, 12, 1) + rdLeg([-7, -32], [-10, -26], [-11, -6]) +
      rdAt(2, -56, 'rdPeer12', rdDo('rdDown12', face({ look: [.6, 1], tilt: 14 })) + rdDo('rdUp12', face({ eyes: 'wide', talk: .5 }))) + rdArm([-4, -54], [-18, -46], [-12, -34]))); } },

  // page 13: he follows them, one big jump for each. Tap: hup, and back, and hup
  r13: { h: 112, says: ['Hup!', 'And… hup!', 'Boing!'], draw: () => {
    const print = (x, y, how) => g(`translate(${x},${y}) scale(.5)`, rdDo(how, castThick(rdPrint(), 1.7)));
    return print(-33, -1, 'rdLandL13') + print(28, -5, 'rdLandR13') +
      g('translate(-6,-24)', rdDo('rdLeap13', g('scale(.78)', rdDo('rdSquash13', rdTail('M-15 -38 C-30 -44 -30 -66 -44 -70') + rdArm([12, -54], [30, -50], [43, -58]) +
        rdLeg([-3, -34], [16, -44], [29, -20, -24]) + catTorso([-8, -35], [7, -58], 14, 12, 1) + rdLeg([-9, -33], [-14, -18], [-34, -18, 62]) +
        rdHead(14, -77, 19, { tilt: -4, look: [.7, .9] }) + rdArm([2, -54], [-12, -60], [-18, -74]))))) ; } },

  // page 13b: the next footprint is full of water. He sits in it like a bath, very dignified, with
  // a frog on his head. Tap: down he goes, up he comes with a fish, and then the frog again
  r13b: { h: 104, says: ['Blub!', 'SPLASH!', 'Ribbit!'], draw: () => {
    const rim = pth('M-54 -7 C-56 -25 -38 -29 -18 -25 C-4 -22 8 -29 24 -28 C40 -26 42 9 26 13 C8 15 -2 7 -16 10 C-38 14 -52 9 -54 -7Z', '#9a6b3c', 2.4, '#5d3d22') +
      [[43, -26, 8, 6.5], [51, -13, 6.4, 5.4], [51, 0, 6, 5], [43, 11, 6, 4.8]].map(a => ell(...a, '#8fc8e6', 2.3, '#5d3d22')).join('');
    const pool = pth('M-49 -7 C-50 -21 -36 -24 -18 -20 C-4 -17 8 -24 22 -23 C33 -21 34 4 23 8 C8 10 -2 2 -16 5 C-36 9 -48 5 -49 -7Z', '#8fc8e6', 2, '#4f88ac');
    const lap = pth('M-50 -7 C-48 4 -36 9 -16 5 C-2 2 8 10 23 8 C29 6 32 0 32 -6 C20 -2 12 -7 2 -4 C-8 -1 -12 -6 -22 -4 C-32 -2 -40 -8 -50 -7Z', '#8fc8e6', 0, 'none') + pth('M-46 -4 C-38 -8 -32 -2 -22 -4 C-12 -6 -8 -1 2 -4 C12 -7 18 -2 26 -5 M-34 2 q6 -3 12 0', 'none', 2.2, '#fff');
    const head = rdHead(-18, -48, 20, { eyes: 'closed', tilt: -3 });
    const fish = g('translate(-18,-71) rotate(84) translate(0,-24)', castThick(cbFish(), 1.3));
    return rim + pool + rdCut(200, rdDo('rdDunk13b', catTorso([-18, -4], [-18, -30], 16, 13, 0) + rdArm([-30, -26], [-40, -16], [-44, -8]) + rdArm([-6, -26], [3, -16], [5, -8]) + head + cbDrop(-37, -38, .9) + cbDrop(2, -36, .9) +
        rdDo('rdFrogA13b', g('translate(-18,-64)', rdFrog())) + rdDo('rdFishB13b', fish)), -4) + lap +
      rdDo('rdToes13b', g('translate(13,-9) rotate(-16)', rdBootFront(0, 0, 1)) + g('translate(31,-7) rotate(14)', rdBootFront(0, 0, 1))) +
      rdDo('rdSplash13b', pth('M-44 -6 C-54 -20 -52 -34 -58 -40 C-44 -36 -38 -26 -36 -14 C-34 -30 -38 -44 -34 -54 C-26 -44 -24 -28 -22 -16 C-16 -30 -12 -46 -4 -52 C-2 -40 -6 -26 -4 -14 C2 -26 10 -32 20 -34 C14 -26 10 -16 6 -6', '#8fc8e6', 2.2, '#4f88ac') + cbDrop(-50, -56, 1.2) + cbDrop(-18, -66, 1.2) + cbDrop(14, -52, 1.2)) +
      rdDo('rdBlub13b', circ(-24, -11, 4, '#dff1fa', 1.6) + circ(-13, -15, 3, '#dff1fa', 1.6) + circ(-16, -7, 5, '#dff1fa', 1.6)); } },

  // page 14: rain, and a very large leaf. Tap: the leaf fills up, and tips
  r14: { h: 118, says: ['Plip, plop!', 'Splosh!', 'Drip.'], draw: () => {
    const rain = [[-55, -62], [-48, -28], [-57, -12], [47, -50], [54, -20], [44, -14]].map(([x, y], i) => `<g class="rdRain14" style="animation-delay:${-i * 110}ms">${pth(`M${x} ${y} l-3 13`, 'none', 2.8, '#5f9cc4')}</g>`).join('');
    return rain + rdTail('M-16 -32 C-36 -32 -42 -48 -32 -58') + rdLeg([1, -26], [4, -22], [6, -6]) +
      catTorso([-8, -30], [-3, -46], 14, 12, 1) + rdLeg([-12, -26], [-15, -22], [-16, -6]) +
      rdAt(23, -30, 'rdTip14', pth('M23 -26 C24 -50 16 -72 2 -84', 'none', 6.4, INK) + pth('M23 -26 C24 -50 16 -72 2 -84', 'none', 2.8, '#7aa648') +
        pth('M-54 -66 C-48 -98 -20 -108 2 -104 C28 -106 50 -92 55 -64 C42 -72 34 -70 26 -66 C18 -74 8 -74 0 -68 C-8 -75 -18 -75 -26 -68 C-36 -73 -46 -72 -54 -66Z', '#6ba544', 2.5) +
        pth('M2 -84 C1 -92 1 -98 2 -102 M2 -86 C-14 -92 -30 -88 -42 -76 M2 -86 C18 -92 34 -86 44 -76', 'none', 2.4, '#3f6f2a') + rdDo('rdPool14', ell(2, -103, 26, 6, '#8fc8e6', 2.2))) +
      rdDo('rdDry14', rdHead(2, -58, 17, { eyes: 'smug' })) + rdDo('rdWet14', rdHead(2, -58, 17, { eyes: 'closed', tilt: 4 })) +
      rdArm([4, -42], [16, -36], [23, -32]) + rdArm([-10, -42], [-22, -34], [-16, -24]) +
      rdDo('rdPour14', pth('M50 -66 C54 -40 52 -20 50 0', 'none', 9.5, INK) + pth('M50 -66 C54 -40 52 -20 50 0', 'none', 5.5, '#8fc8e6') + pth('M36 2 q4 -12 8 -3 q6 -12 10 0 q6 -9 8 3Z', '#8fc8e6', 2.2)) +
      rdDo('rdDrip14', cbDrop(2, -72, 1.3)); } },

  // page 15: out of the rain, and wet through. Tap: he shakes it off, all over the page, and goes fluffy
  r15: { h: 112, says: ['Brrrrr!', 'Flubba-lubba!', 'Poof!'], draw: () => {
    const wetHead = rdHead(0, -73, 21, { eyes: 'smug' }) + pth('M-9 -91 L-6 -81 M0 -93 L0 -82 M9 -91 L6 -81', 'none', 3, CAT.dark);
    let wet = rdStand(wetHead, 'M14 -26 C34 -24 38 -10 50 -3');
    wet = wet.split(`"${CAT.fur}"`).join('"#c9762f"').split(`"${CAT.dark}"`).join('"#8f4a1e"') + cbDrop(-22, -19, 1) + cbDrop(23, -18, 1) + cbDrop(-12, -50, .8) + cbDrop(16, -50, .8) + cbDrop(0, -44, .8);
    // a ring of fluff: n points round (x, y), from r to r + d out
    const fluff = (x, y, r, d, n, fill) => pth('M' + [...Array(n * 2).keys()].map(i => { const a = i * Math.PI / n, k = i % 2 ? r : r + d; return `${f(x + Math.cos(a) * k)} ${f(y + Math.sin(a) * k)}`; }).join(' L') + 'Z', fill, 2.3);
    const fluffy = g('translate(34,-42) scale(.9,1.3)', fluff(0, 0, 13, 4, 14, CAT.fur)) + rdBootFront(-11, -6) + rdBootFront(11, -6) + fluff(0, -41, 25, 5, 22, CAT.fur) + fluff(0, -40, 13, 3.5, 15, CAT.white).replace(INK, '#d8c8a8') + fluff(0, -73, 22.5, 5, 21, CAT.fur) + rdHead(0, -75, 20, { look: [0, 0] });
    const drops = [[-250, -40], [-190, -110], [-130, -30], [-120, -150], [-80, -80], [-66, -14], [-50, -130], [-10, -150], [30, -120], [54, -70], [64, -20], [-220, 6], [-160, -70], [44, -44]];
    return ell(0, 2, 40, 5.5, '#a9d3ea', 2, '#4f88ac') + rdDo('rdShed15', rdDo('rdWetA15', wet) + rdDo('rdFluff15', fluffy)) +
      drops.map(([x, y], i) => `<g transform="translate(0,-50)"><g class="rdDrop15" style="--rx:${x}px;--ry:${y}px;animation-delay:${i % 4 * 90}ms">${g(`rotate(${f(Math.atan2(y, x) * 180 / Math.PI - 90)})`, cbDrop(0, 0, 1.5))}</g></g>`).join(''); } },

  // page 15b: a hill. Hills do not have ears. Tap: they twitch, and he marches on
  r15b: { h: 116, says: ['Tra-la-la!', 'Left, right!', 'Twitch!'], draw: () => {
    const G = '#8fb25c', ear = k => pth(`M${k * 27} -74 C${k * 30} -92 ${k * 44} -102 ${k * 58} -98 L${k * 52} -90 L${k * 57} -84 C${k * 52} -72 ${k * 42} -66 ${k * 32} -64Z`, G, 2.5) + pth(`M${k * 34} -74 C${k * 38} -86 ${k * 44} -90 ${k * 50} -91 C${k * 48} -80 ${k * 42} -74 ${k * 34} -74Z`, '#6f9144', 0, 'none');
    const march = (a, b) => rdLeg([1, -32], a[0], a[1]) + catTorso([-4, -34], [2, -57], 14, 12, 1) + rdLeg([-7, -32], b[0], b[1]);
    return rdDo('rdHill15b', rdAt(-28, -68, 'rdEarL15b', ear(-1)) + rdAt(28, -68, 'rdEarR15b', ear(1)) +
        pth('M-57 2 C-52 -40 -40 -84 0 -85 C40 -84 52 -40 56 2Z', G, 2.5) + pth('M-40 -24 q3 -9 5 0 q3 -8 5 0 M30 -48 q3 -9 5 0 q3 -8 5 0 M-24 -62 q3 -9 5 0 q3 -8 5 0 M36 -14 q3 -9 5 0 q3 -8 5 0', 'none', 2.2, '#5f8a3c')) +
      g('translate(-2,0) scale(.66)', castThick(rdDo('rdMarch15b', rdTail('M-12 -36 C-34 -36 -42 -56 -34 -70') + rdArm([8, -54], [20, -42], [28, -54]) +
        rdDo('rdStrideA', march([[18, -42], [24, -15, -14]], [[-10, -24], [-12, -6]])) + rdDo('rdStrideB', march([[4, -24], [6, -6]], [[12, -42], [18, -15, -14]])) +
        rdHead(6, -76, 20, { eyes: 'closed', tilt: -8 }) + rdArm([-3, -54], [-16, -44], [-22, -36])), 1.25)); } }
});
