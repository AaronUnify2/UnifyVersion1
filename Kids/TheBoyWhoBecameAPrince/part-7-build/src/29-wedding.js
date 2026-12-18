/* =====================================================================
   PART SEVEN, PAGE 4: THE WEDDING
   The top meadow the next early summer, on a bright late morning: the tall
   forest framing it and the snowy peak above (the cover's view, in
   daylight). The prince (cape on, and the king's slim gold circlet) and
   the princess (her finer blue gown and a wreath of the mountain's
   wildflowers) hold hands under a flower arch. Family on the left: the
   king and queen, the old father with his stick, the two brothers, and the
   cart full of cushions the old father came up the track in. Guests on
   the right: the field farmer and his family, the turnip farmer, the
   woodcutters and the robbers, with flowers in their hats. Boots walks in
   front on his hind legs, carrying the rings on a little cushion.
   ===================================================================== */

// Where things are on page 4 (feet, and how big). People who stand
// together are drawn at one scale; the back rows a little smaller.
const P7_ARCH74 = { x0: 470, x1: 730, gy: 694, top: 372 };
const P7_HIM74 = { x: 556, y: 684, k: .82 };
const P7_HER74 = { x: 646, y: 684, k: .82 };
const P7_BOOTS74 = { x: 600, y: 792, k: .86 };
const P7_FATHER74 = { x: 226, y: 712, k: .74 };
const P7_FRONT74 = .74, P7_BACK74 = .68;

// A posy in a buttonhole, for someone without a hat: drawn over the person
// stood at (0, 0).
function buttonhole7(sp, k = .6, side = -1) {
  return g(`translate(${f(side * sp.H * .07)},${f(-sp.H * .63)}) rotate(${side * 12})`, posy7(k));
}

// The flower arch: two bent hazel poles tied into an arch over the couple,
// wound with leaves and the mountain's wildflowers. Its feet at x0 and x1
// on the ground gy; top the highest point of the arch.
function flowerArch7(x0, x1, gy, top) {
  const r = (x1 - x0) / 2, cx = (x0 + x1) / 2, cy = top + r;
  const pole = `M${x0} ${gy} L${x0} ${cy} A${r} ${r} 0 0 1 ${x1} ${cy} L${x1} ${gy}`;
  let s = pth(pole, 'none', 15, INK) + pth(pole, 'none', 11, '#8a6a44') + pth(pole, 'none', 2, '#b0905e', { 'stroke-dasharray': '18 26' });
  // points along it: up one post, over the top, down the other
  const pts = [], postLen = gy - cy, arcLen = Math.PI * r, total = 2 * postLen + arcLen;
  for (let d = 14; d < total - 8; d += 21) {
    if (d < postLen) pts.push([x0, gy - d, 0]);
    else if (d < postLen + arcLen) { const a = Math.PI - (d - postLen) / r; pts.push([cx + Math.cos(a) * r, cy - Math.sin(a) * r, a]); }
    else pts.push([x1, cy + (d - postLen - arcLen), 0]);
  }
  // leaves first, then the flowers over them
  let leaves = '', flowers = '';
  pts.forEach(([x, y], i) => {
    leaves += g(`translate(${f(x)},${f(y)}) rotate(${(i * 67) % 360})`, leaf7(20, i % 2 ? '#5f9a3e' : '#78ae4c')) + g(`translate(${f(x)},${f(y)}) rotate(${(i * 67 + 150) % 360})`, leaf7(16));
    if (i % 2 === 0) flowers += g(`translate(${f(x + (i % 4 ? 5 : -5))},${f(y)})`, wildflower7(i / 2 % 4, 16 + (i % 3) * 3));
  });
  s += leaves + flowers;
  // grass round its feet
  s += grassTuft6(x0 - 18, gy + 2, 30, '#6f9e46', 741) + grassTuft6(x1 - 12, gy + 2, 30, '#6f9e46', 742);
  return s;
}

// The little cart the old father came up the track in: one of the
// incline's timber carts, with cushions piled in it for the ride. Feet of
// its wheels at (0, 0).
function cushionCart7() {
  let s = ell(0, 2, 70, 7, 'rgba(40,50,20,.2)', 0, 'none');
  // the cushions, piled high
  s += g('translate(-24,-50)', velvetCushion(70)) + g('translate(26,-52) rotate(6)', velvetCushion(64).replace(/#8e2238/g, '#2f4f9e').replace(/#5a1424/g, '#1e3268'));
  s += g('translate(0,-68) rotate(-5)', velvetCushion(58).replace(/#8e2238/g, '#c99a2e').replace(/#5a1424/g, '#7a5a14'));
  // the box, its planks and iron corners
  s += rct(-62, -52, 124, 40, '#9a7a54', 2.4);
  for (const y of [-40, -28]) s += ln(-60, y, 60, y, '#6e5236', 1.4);
  for (const x of [-62, 54]) s += rct(x, -52, 8, 40, '#5a5a62', 1.6);
  // the four little iron wheels for the rails
  for (const x of [-38, 38]) s += circ(x, -12, 13, '#4a4a52', 2.4) + circ(x, -12, 4, '#8a8a92', 1.4);
  return s;
}

// Boots, on his hind legs, carrying the rings on a cushion held out in
// front of him with both paws: one boot lifted, mid-step.
BOOTS_POSES.carry7 = {
  facing: 0, H: [0, -56], S: [0, -104], wh: 25, ws: 19, head: [0, -127, 0],
  legs: [[[-10, -56], [-15, -36], [-11, -18]], [[10, -56], [12, -32], [13, -10]]],
  arms: [[[-16, -98], [-36, -86], [-32, -70]], [[16, -98], [36, -86], [32, -70]]],
  tail: 'M16 -46 C42 -46 56 -70 50 -96 C46 -112 32 -110 36 -100'
};
// A gold ring standing on its edge, centred at (0, 0), with a glint so you
// can see it turn as it rolls.
function goldRing7(r) {
  return circ(0, 0, r, 'none', r * .55, INK) + circ(0, 0, r, 'none', r * .34, GOLD) + pth(`M${f(-r * .7)} ${f(-r * .7)} A${r} ${r} 0 0 1 ${f(r * .2)} ${f(-r * .98)}`, 'none', r * .14, '#fff6c8');
}

// One guest, at a scale, with a little bob for when they cheer.
function guest7(sp, x, y, k, o, extra = '') {
  return ell(x, y + 3, sp.H * k * .16, 6, 'rgba(40,60,20,.22)', 0, 'none') +
    `<g class="bob74">${g(`translate(${x},${y}) scale(${k})`, person(sp, o) + extra)}</g>`;
}

// The top meadow on a bright early summer morning, the peak above and the
// tall forest all round.
function p7Page4() {
  const A = P7_ARCH74, P = P7_HIM74, E = P7_HER74, B = P7_BOOTS74, F = P7_FATHER74, K = P7_FRONT74, KB = P7_BACK74;
  let s = rct(-10, -10, 1220, 820, 'url(#skyDay)', 0, 'none') + cloud(230, 120, 130) + cloud(980, 90, 150) + cloud(760, 190, 90);
  // the peak, snowy all summer
  s += peak7(610, 540, 720, 450, true);
  // the forest: a far row right across, and tall stands either side
  s += firStand7(-20, 1220, 540, 130, 7401, 2);
  s += firStand7(-60, 300, 600, 340, 7402) + firStand7(900, 1260, 600, 340, 7403);
  // the meadow, full of flowers
  s += pth('M-10 560 C300 532 500 538 600 536 C760 534 950 540 1210 560 L1210 810 L-10 810Z', '#9cc068', 2.4, '#5f7a3a');
  s += meadowFlowers7(0, 1200, 552, 690, 150, 50, 7404);
  // the cart of cushions the old father rode up in
  s += g('translate(70,640) scale(.9)', cushionCart7());
  // ---- family, on the left ----
  const fam = { look: 1, eyes: 'open', mouth: 'smile' };
  s += guest7(FARMER, 140, 650, KB, { arms: { L: 'down', R: 'wave' }, face: fam }, hatPosy7(FARMER, .86, -.84, .7, 40));
  s += guest7(SAWYER, 300, 644, KB, { arms: { L: 'down', R: 'down' }, face: fam }, buttonhole7(SAWYER, .7));
  s += `<g data-tap="stick74" data-px="${F.x}" data-py="${F.y - 230}">${ell(F.x, F.y + 3, 40, 6, 'rgba(40,60,20,.22)', 0, 'none')}<g class="stick74">${g(`translate(${F.x},${F.y}) scale(${F.k})`, fatherWithStick7(fam) + buttonhole7(FATHER_OLD7, .6))}</g></g>`;
  s += guest7(QUEEN_OLD7, 320, 716, K, { arms: { L: 'clap', R: 'clap' }, face: old7(fam) });
  s += guest7(KING_OLD7, 404, 712, K, { arms: { L: 'down', R: 'gesture' }, face: old7(fam) });
  // ---- the guests, on the right ----
  const gst = { look: -1, eyes: 'open', mouth: 'grin' };
  let gs = '';
  gs += guest7(CUTTER_BIG, 840, 650, KB, { arms: { L: 'up', R: 'down' }, face: gst }, buttonhole7(CUTTER_BIG, .7, 1));
  gs += guest7(CUTTER_THIN, 924, 648, KB, { arms: { L: 'clap', R: 'clap' }, face: gst }, buttonhole7(CUTTER_THIN, .7, 1));
  gs += guest7(CUTTER_YOUNG, 1004, 652, KB, { arms: { L: 'wave', R: 'down' }, face: gst }, hatPosy7(CUTTER_YOUNG, .86, -.7, .8, 34));
  gs += guest7(ROBBER_TALL7, 1098, 646, KB, { arms: { L: 'down', R: 'wave' }, face: gst }, buttonhole7(ROBBER_TALL, .7, 1));
  gs += guest7(ROBBER_SHORT7, 1168, 650, KB, { arms: { L: 'clap', R: 'clap' }, face: gst }, buttonhole7(ROBBER_SHORT, .7, 1));
  gs += guest7(FIELD_FARMER, 800, 712, K, { arms: { L: 'down', R: 'down' }, face: gst }, hatPosy7(FIELD_FARMER, .8, -.78, .7, 40));
  gs += guest7(FIELD_WIFE, 878, 716, K, { arms: { L: 'clap', R: 'clap' }, face: gst }, buttonhole7(FIELD_WIFE, .6, 1));
  gs += guest7(FIELD_GIRL, 944, 720, K, { arms: { L: 'wave', R: 'down' }, face: gst });
  gs += guest7(FIELD_BOY, 996, 724, K, { arms: { L: 'up', R: 'up' }, face: gst });
  gs += guest7(TURNIP_FARMER, 1086, 716, K, { arms: { L: 'clap', R: 'clap' }, face: gst }, buttonhole7(TURNIP_FARMER, .6, 1));
  s += `<g data-tap="cheer74" data-px="960" data-py="430">${gs}</g>`;
  // ---- the couple under the arch ----
  s += flowerArch7(A.x0, A.x1, A.gy, A.top);
  s += ell(P.x + 4, P.y + 3, 44, 7, 'rgba(40,60,20,.22)', 0, 'none') + ell(E.x, E.y + 3, 56, 8, 'rgba(40,60,20,.22)', 0, 'none');
  s += g(`translate(${P.x},${P.y}) scale(${P.k})`, person(PRINCE_CROWNED7, { arms: { L: 'down', R: 'clasp7' }, face: { eyes: 'open', look: 1, mouth: 'smile' } }) + buttonhole7(PRINCE, .6));
  s += g(`translate(${E.x},${E.y}) scale(${E.k})`, person(BRIDE7, { arms: { L: 'clasp7', R: 'hold' }, held: { R: g('rotate(14)', posy7(1.3)) }, face: { eyes: 'open', look: -1, mouth: 'smile' } }));
  // flowers close in front, either side of Boots
  s += meadowFlowers7(0, 500, 740, 800, 18, 70, 7405) + meadowFlowers7(780, 1200, 740, 800, 16, 70, 7406);
  // Boots, on his hind legs with the rings on their cushion; one ring can
  // roll off (see style.css, .plinking74)
  const cushion = g('translate(0,-62)', velvetCushion(68));
  const boots = bootsUp('carry7', { eyes: 'smug', between: cushion }) + g('translate(-12,-89)', goldRing7(10));
  s += ell(B.x, B.y + 3, 40, 6, 'rgba(40,60,20,.22)', 0, 'none');
  s += `<g data-tap="rings74" data-px="${B.x}" data-py="${B.y - 120}">${rct(B.x - 50, B.y - 130, 100, 134, 'transparent', 0, 'none')}<g transform="translate(${B.x},${B.y}) scale(${B.k})"><g class="walk74">${boots}</g><g class="ring74" style="--gy:80px">${g('translate(12,-89)', goldRing7(10))}</g></g></g>`;
  // petals, waiting to drift down when everyone cheers
  const r = rng(7407), cols = ['#f6c4d2', '#ffffff', '#d2352b', '#f3d23a', '#3f6fc6'];
  let petals = '';
  for (let i = 0; i < 18; i++) {
    const x = 330 + r() * 560, y = 250 + r() * 120;
    petals += `<g class="petal74" style="--dx:${f((r() - .5) * 120)}px;--dy:${f(300 + r() * 120)}px;--d:${f(r() * .8)}s">${ell(x, y, 6, 3.6, cols[i % 5], 1, SEPIA)}</g>`;
  }
  s += `<g class="petals74">${petals}</g>`;
  return s;
}
// Tap the guests: they cheer, and the mountain cheers back, fainter;
// petals drift down over everyone.
function tapCheer74(c) {
  c.once(c.el, 'cheering74', 1400);
  c.once(c.pg, 'raining74', 4200);
  c.pop(960, 420, 'hooray!', 40);
  c.pop(700, 190, '…ray…', 30, 1000);
  c.pop(560, 130, '…ray', 22, 1800);
}
// Tap the old father: he taps his stick.
function tapStick74(c) {
  c.once(c.el, 'tapping74', 1000);
  c.pop(P7_FATHER74.x - 20, P7_FATHER74.y - 240, 'tap, tap', 30);
}
// Tap Boots: one ring rolls off the cushion and away across the grass.
// Boots pounces on it, puts it back, "ahem", and walks on as if nothing
// had happened.
function tapRings74(c) {
  if (c.el.classList.contains('plinking74')) return;
  c.once(c.el, 'plinking74', 3700);
  const B = P7_BOOTS74;
  c.pop(B.x + 30, B.y - 100, 'plink', 26, 200);
  c.pop(B.x + 130, B.y - 120, 'pounce!', 32, 1450);
  c.pop(B.x + 30, B.y - 150, 'ahem', 30, 3000);
}

// Page 4, beside the words: how an echo works. The guests cheer on the
// left; the sound goes out across the meadow, bounces off the rock of the
// peak on the right, and comes back, fainter, a moment later. Sound goes
// about 340 m a second, so from rock 170 m away (there and back, 340 m)
// the echo takes about a second.
function p7Vig4() {
  let s = vigSheet('How an Echo Works', 704, 30);
  const gy = 340, cliff = 452;
  // the rock: a tall grey face, snow on its top
  const rock = `M${cliff} ${gy} L${cliff - 6} 300 L${cliff + 4} 262 L${cliff - 4} 214 L${cliff + 6} 172 L${cliff} 134 L${cliff + 30} 104 L${cliff + 62} 118 L${cliff + 96} 92 L582 120 L582 ${gy}Z`;
  s += pth(rock, '#aaa4ae', 2.4, SEPIA);
  s += pth(`M${cliff + 20} 160 l10 26 l-6 20 M${cliff + 60} 190 l-8 30 l6 24 M${cliff + 40} 260 l12 30 M${cliff + 96} 150 l-6 30 l10 40 M${cliff + 90} 270 l-10 34`, 'none', 1.8, '#6e6878');
  s += pth(`M${cliff} 134 L${cliff + 30} 104 L${cliff + 62} 118 L${cliff + 96} 92 L582 120 L582 142 L${cliff + 100} 122 L${cliff + 80} 140 L${cliff + 56} 128 L${cliff + 34} 144 L${cliff + 14} 132Z`, '#ffffff', 2, SEPIA);
  // the meadow, and the guests cheering, small, on the left
  s += pth(`M28 ${gy} L${cliff} ${gy} L${cliff} ${gy + 12} L28 ${gy + 12}Z`, '#a6c46a', 0, 'none') + ln(28, gy, cliff, gy, SEPIA, 2);
  const cheer = { arms: { L: 'up', R: 'up' }, face: { eyes: 'open', mouth: 'grin' } };
  for (const [sp, x] of [[FIELD_FARMER, 46], [KING_OLD7, 78], [PRINCE_CROWNED7, 108], [BRIDE7, 136], [ROBBER_TALL7, 64], [CUTTER_BIG, 124]].sort((a, b) => (a[0] === ROBBER_TALL7 || a[0] === CUTTER_BIG ? -1 : 0) - (b[0] === ROBBER_TALL7 || b[0] === CUTTER_BIG ? -1 : 0))) {
    const back = sp === ROBBER_TALL7 || sp === CUTTER_BIG;
    s += g(`translate(${x},${gy - (back ? 6 : 0)}) scale(${back ? .19 : .22})`, person(sp, cheer));
  }
  // out: the cheer, loud, in rings moving right
  const top = 178, low = 278;
  s += arrow7(156, top, cliff - 14, top, '#c8501e', 3);
  for (const [x, h] of [[196, 14], [252, 18], [308, 22], [364, 26]]) s += pth(`M${x} ${top - h} Q${x + h * .7} ${top} ${x} ${top + h}`, 'none', 3.4, '#c8501e');
  // the bounce, round off the rock
  s += pth(`M${cliff - 14} ${top} Q${cliff + 2} ${top} ${cliff + 2} ${(top + low) / 2} Q${cliff + 2} ${low} ${cliff - 14} ${low}`, 'none', 3, '#c8501e', { 'stroke-dasharray': '6 5' });
  // back: fainter rings, moving left
  s += arrow7(cliff - 14, low, 166, low, '#e0905a', 2.6);
  for (const [x, h] of [[390, 22], [334, 18], [278, 15], [222, 12]]) s += pth(`M${x} ${low - h} Q${x - h * .7} ${low} ${x} ${low + h}`, 'none', 2.6, '#e0905a', { 'stroke-dasharray': '5 4' });
  s += note(166, 146, 'the cheer goes out', 24);
  s += note(cliff - 18, 236, 'bounces off the rock', 24, 'end');
  s += note(170, 324, 'comes back a moment later', 24);
  // how far, and how long
  const my = 364;
  s += ln(92, my, cliff, my, SEPIA, 2) + ln(92, my - 8, 92, my + 8, SEPIA, 2) + ln(cliff, my - 8, cliff, my + 8, SEPIA, 2);
  s += arrow7(200, my, 96, my, SEPIA, 2) + arrow7(340, my, cliff - 4, my, SEPIA, 2);
  s += note(300, 398, 'rock about 170 m away:', 24, 'middle') + note(300, 424, 'the echo takes about a second', 24, 'middle');
  s += note(300, 472, 'Sound bounces off rock, so mountains shout back.', 24, 'middle');
  return s;
}
