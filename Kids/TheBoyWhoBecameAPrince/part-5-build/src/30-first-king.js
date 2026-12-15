/* =====================================================================
   THE FIRST KING: pages 3 to 5, in the tapestry. The border has river
   reeds before any king, then wheat sheaves for the first king.
   ===================================================================== */

// How far the sun in the border's corner has sunk, page by page: just
// above the hills on page 3, almost gone by page 21.
function tpSunAt(page) { return Math.max(0, Math.min(1, (page - 3) / 18)); }

// A few of the first king's people, described once.
const TP_FOLK = [
  { H: 190, skin: TP_SKIN[1], hair: 'walnut', tunic: 'madder1', k: 'a', hose: 'walnut1' },
  { H: 184, skin: TP_SKIN[0], hair: 'weld', tunic: 'woad1', k: 'b', hose: 'oat1', cap: 'madder' },
  { H: 194, skin: TP_SKIN[2], hair: 'walnut', beard: 'short', tunic: 'sage', k: 'a', hose: 'walnut' },
  { H: 186, skin: TP_SKIN[0], hair: 'madder', tunic: 'weld1', k: 'b', hose: 'woad', trim: 'madder' },
  { H: 190, skin: TP_SKIN[1], hair: 'walnut', tunic: 'woad', k: 'a', hose: 'oat1', sleeves: 'rolled' }
];

// The first grain store: thick stone walls, a steep roof of stone slates,
// a great arched door, and a beam under the gable for hoisting sacks.
// Bottom-left corner at (x0, gy); w wide.
function tpStore(x0, gy, w = 330) {
  const h = 210, x1 = x0 + w, top = gy - h, ridge = top - 150, door = x0 + w * .42;
  let s = '';
  // walls, course by course, the joints staggered
  for (let row = 0, y = gy; y > top + 1; row++) {
    const ch = Math.min(30, y - top), y0 = y - ch;
    let x = x0 - (row % 2 ? 26 : 0);
    for (let i = 0; x < x1; i++) {
      const bw = 52 + ((row * 7 + i * 5) % 3) * 8, a = Math.max(x, x0), b = Math.min(x + bw, x1);
      if (b - a > 4) s += pth(`M${f(a)} ${f(y0)} L${f(b)} ${f(y0)} L${f(b)} ${f(y)} L${f(a)} ${f(y)}Z`, tpFill((row + i) % 3 ? 'oat' : 'oat1', (row + i) % 2 ? 'a' : 'b'), 0, 'none') +
        pth(`M${f(a)} ${f(y0)} L${f(b)} ${f(y0)} L${f(b)} ${f(y)}`, 'none', 1.8, TP.inkLight);
      x += bw;
    }
    y = y0;
  }
  s += tpLine(`M${x0} ${gy} L${x0} ${top} L${x1} ${top} L${x1} ${gy}`, 3.8);
  // the roof: stone slates in rows
  const roof = `M${x0 - 26} ${top + 6} L${x0 + w * .16} ${ridge} L${x1 - w * .16} ${ridge} L${x1 + 26} ${top + 6}Z`;
  s += pth(roof, tpFill('walnut1', 'c'), 0, 'none');
  for (let k = 1; k < 5; k++) {
    const y = ridge + (top + 6 - ridge) * k / 5, t = k / 5;
    const xa = x0 + w * .16 - (w * .16 + 26) * t, xb = x1 - w * .16 + (w * .16 + 26) * t;
    s += tpLine(`M${f(xa)} ${f(y)} L${f(xb)} ${f(y)}`, 2.2);
  }
  s += tpLine(roof, 3.8);
  // the great door, dark inside, with sacks piled within
  const dw = 96, dh = 136;
  const arch = `M${f(door - dw / 2)} ${gy} L${f(door - dw / 2)} ${f(gy - dh + dw / 2)} A${dw / 2} ${dw / 2} 0 0 1 ${f(door + dw / 2)} ${f(gy - dh + dw / 2)} L${f(door + dw / 2)} ${gy}Z`;
  s += pth(arch, tpFill('walnut', 'c'), 0, 'none');
  for (const [dx, dy, k] of [[-26, 0, .62], [0, 0, .62], [26, 0, .62], [-13, -30, .6], [13, -30, .6]]) s += tpAt(door + dx, gy + dy, tpSack(46, 56, 'oat'), 1, k);
  s += tpLine(arch, 4);
  // a little loft door high up, and a beam out from the wall above it, with
  // a sack on a rope being hoisted up to the loft
  const wx = x1 - w * .22;
  s += tpShape(`M${f(wx)} ${f(top + 40)} L${f(wx + 38)} ${f(top + 40)} L${f(wx + 38)} ${f(top + 90)} L${f(wx)} ${f(top + 90)}Z`, 'walnut', 'c', 3);
  s += tpShape(`M${f(wx - 6)} ${f(top + 16)} L${f(x1 + 66)} ${f(top + 16)} L${f(x1 + 66)} ${f(top + 28)} L${f(wx - 6)} ${f(top + 28)}Z`, 'walnut1', 'c', 3);
  s += tpLimb(`M${f(x1 + 46)} ${f(top + 28)} L${f(x1 + 46)} ${f(top + 74)}`, 2, 'walnut');
  s += tpAt(x1 + 46, top + 126, tpSack(46, 56, 'oat1'), 1, .9);
  return s;
}

// A block of stone on a wooden sledge. Front of the runner at (0,0).
function tpSledge() {
  return tpShape('M-120 -6 L-6 -6 Q6 -6 8 -16 L12 -16 Q10 4 -6 4 L-120 4Z', 'walnut', 'c', 3) + tpBlock(-108, -64, 92, 58, 'oat', 'b');
}

/* ---------- page 4 ---------- */

// The first grain store: people hauling stone down from a little quarry in
// the southern hills, and carrying sacks of grain into the store by the
// river, with the first king, sleeves rolled up, carrying one too.
function p5Page4() {
  let s = tpGround();
  // the southern hills, far off, with the little quarry cut into them
  s += tpHills([[-20, 300], [150, 238], [330, 258], [520, 298], [720, 322], [920, 300], [1080, 286], [1220, 304]], 'sage1', 'a', 18, 41);
  s += tpShape('M118 246 L132 340 L338 340 L326 262 Q230 232 118 246Z', 'oat1', 'c', 3.4);
  for (const [x, y, w] of [[146, 306, 56], [202, 306, 58], [260, 306, 56], [168, 274, 54], [222, 274, 56], [280, 284, 40]]) s += tpBlock(x, y, w, 32, 'oat', 'a');
  s += tpAt(204, 274, tpPerson(TP_FOLK[2], { arms: 'pick', stride: .3, hold: g('rotate(-30)', tpLimb('M0 0 L0 -48', 4, 'walnut') + tpShape('M-24 -50 Q0 -64 24 -50 L20 -44 Q0 -54 -20 -44Z', 'oat1', 'c', 2.4)) }), 1, .5);
  s += tpTree(470, 300, 100, 'sage', 'b') + tpTree(1010, 292, 90, 'sage', 'a');
  // the nearer hills, and the road down from the quarry
  s += tpHills([[-20, 410], [180, 380], [420, 404], [640, 432], [860, 424], [1040, 440], [1220, 446]], 'sage', 'b', 26, 42);
  s += tpLimb('M232 342 C300 380 380 392 450 430 C520 468 600 500 680 560', 26, 'oat');
  // two people hauling a block down on a sledge, the rope over their
  // shoulders: it runs from the sledge to each shoulder, then on to the hands
  s += g('translate(360,404) rotate(24)', tpSledge());
  const front = [376, 393];
  for (const [sp, x, y, lean, mouth] of [[TP_FOLK[4], 500, 466, 14, 'o'], [TP_FOLK[0], 440, 436, 12]]) {
    const A = tpArms(sp, 'haul'), k = .58;
    const sh = tpPointAt(x, y, k, lean, [A.S[0] - 16, A.S[1] - 6]), hand = tpPointAt(x, y, k, lean, [A.near[2], A.near[3]]);
    s += tpLimb(`M${front[0]} ${front[1]} L${f(sh[0])} ${f(sh[1])}`, 3.4, 'walnut');
    s += tpAt(x, y, tpPerson(sp, { arms: 'haul', stride: .9, lean, mouth }), 1, k);
    s += tpLimb(`M${f(sh[0])} ${f(sh[1])} Q${f(sh[0] + 14)} ${f(sh[1] - 8)} ${f(hand[0])} ${f(hand[1])}`, 3.4, 'walnut');
  }
  s += tpTree(80, 400, 120, 'sage1', 'b');
  // the stubble field after the harvest, with sheaves stood up to dry
  s += tpHills([[-20, 562], [260, 548], [560, 566], [860, 556], [1220, 562]], 'weld1', 'c', 0, 43);
  for (const x of [52, 128, 204, 280]) s += tpStook(x, 640, .9);
  // the store by the river
  s += tpStore(760, 640);
  // the river along the bottom
  s += tpRiver(648, TP_BOTTOM);
  // a line of people carrying sacks into the store, the king nearest the door
  const carry = (sp, x, k, mouth) => tpAt(x, 642, tpPerson(sp, { arms: 'carry', stride: .7, lean: 6, mouth, load: tpSack(60, 84, 'oat', false) }), 1, k);
  s += carry(TP_FOLK[1], 400, .78) + carry(TP_FOLK[3], 500, .8, 'smile') + carry(TP_FOLK[0], 598, .8);
  s += carry(TP_KING1, 716, .9, 'smile');
  // the robin, on the end of the hoist beam
  s += tpRobin(1144, 424, .9, false);
  return s + tpBorder('sheaf', tpSunAt(4));
}

// Beside page 4: the year's food, month by month, from one harvest to the
// next. Without a store the bowls are empty from midwinter until spring;
// with a store they stay full all year.
function p5Vig4() {
  let s = vigSheet('Food for the Whole Year', 504, 30);
  const x0 = 106, cw = 38, rows = [[218, 'no store', false], [356, 'with a store', true]];
  // the seasons along the top, starting at harvest: autumn, winter, spring, summer
  const [blossom, sun, leaf, flake] = seasonPics();
  [leaf, flake, blossom, sun].forEach((p, i) => { s += g(`translate(${x0 + cw * (i * 3 + 1.5)},${120}) scale(1.25)`, p); });
  for (let i = 1; i < 4; i++) s += ln(x0 + cw * i * 3, 98, x0 + cw * i * 3, 420, SEPIA, 1.6, { 'stroke-dasharray': '5 6', opacity: .7 });
  const bowl = (x, y, full) => {
    let b = pth(`M${x - 16} ${y - 12} Q${x - 15} ${y + 10} ${x} ${y + 11} Q${x + 15} ${y + 10} ${x + 16} ${y - 12}Z`, full ? '#c9955a' : 'none', 2.2, SEPIA, full ? {} : { 'stroke-dasharray': '4 4' });
    if (full) for (let k = 0; k < 5; k++) b += ell(x - 10 + k * 5, y - 13 - (k % 2) * 3, 4, 3, '#e8c25a', 1.2, SEPIA);
    return b;
  };
  for (const [y, label, store] of rows) {
    s += note(x0 - 14, y - 44, label, 26);
    for (let m = 0; m < 12; m++) {
      const empty = !store && m >= 4 && m <= 7;
      s += bowl(x0 + cw * (m + .5), y, !empty);
    }
  }
  // the hungry months, and the same months fed from the store
  const a = x0 + cw * 4, b = x0 + cw * 8;
  s += pth(`M${a + 2} 246 L${a + 2} 256 L${b - 2} 256 L${b - 2} 246`, 'none', 2.4, '#9e2b2f') + note((a + b) / 2, 284, 'hungry!', 26, 'middle');
  s += pth(`M${a + 2} 384 L${a + 2} 394 L${b - 2} 394 L${b - 2} 384`, 'none', 2.4, SEPIA) + note((a + b) / 2, 422, 'from the store', 24, 'middle');
  // a little store beside the second row
  s += g('translate(70,372) scale(.42)', pth('M-40 0 L-40 -50 L0 -84 L40 -50 L40 0Z', '#d9c49a', 3, SEPIA) + pth('M-14 0 L-14 -26 Q0 -40 14 -26 L14 0Z', '#5c3a1e', 2, SEPIA));
  return s;
}
