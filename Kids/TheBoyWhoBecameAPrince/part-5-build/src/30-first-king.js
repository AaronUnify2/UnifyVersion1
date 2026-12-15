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

// The raiders from the hills: thin, shaggy and wrapped in furs, with big
// hungry eyes and empty sacks. Hungry rather than wicked, sneaky rather
// than scary. Described once; they come back on pages 6 to 12.
const TP_RAIDERS = [
  { H: 198, skin: TP_SKIN[1], hair: 'walnut', hairStyle: 'shaggy', beard: 'short', tunic: 'oat1', k: 'a', hose: 'walnut', fur: 'walnut1', thin: true, ragged: true },
  { H: 184, skin: TP_SKIN[0], hair: 'madder', hairStyle: 'shaggy', tunic: 'sage1', k: 'b', hose: 'walnut1', fur: 'oat1', thin: true, ragged: true },
  { H: 204, skin: TP_SKIN[2], hair: 'walnut', hairStyle: 'shaggy', beard: 'short', tunic: 'woad1', k: 'a', hose: 'oat1', fur: 'walnut1', thin: true, ragged: true },
  { H: 172, skin: TP_SKIN[1], hair: 'weld', hairStyle: 'shaggy', tunic: 'madder1', k: 'b', hose: 'walnut', fur: 'oat1', thin: true, ragged: true },
  { H: 192, skin: TP_SKIN[0], hair: 'walnut1', hairStyle: 'shaggy', beard: 'short', tunic: 'oat', k: 'a', hose: 'walnut1', fur: 'walnut', thin: true, ragged: true }
];

// The first grain store: thick stone walls, a steep roof of stone slates,
// a great arched door, and a beam under the gable for hoisting sacks.
// Bottom-left corner at (x0, gy); w wide. o.snow: snow on the roof, for
// winter; o.glow: the doorway warm and bright, piled with sacks;
// o.hoist: false to leave out the sack being hoisted.
function tpStore(x0, gy, w = 330, o = {}) {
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
  s += pth(arch, tpFill(o.glow ? 'weld1' : 'walnut', 'c'), 0, 'none');
  const pile = o.glow ? [[-30, 0, .62], [0, 0, .62], [30, 0, .62], [-15, -30, .6], [15, -30, .6], [0, -60, .58]] : [[-26, 0, .62], [0, 0, .62], [26, 0, .62], [-13, -30, .6], [13, -30, .6]];
  for (const [dx, dy, k] of pile) s += tpAt(door + dx, gy + dy, tpSack(46, 56, 'oat'), 1, k);
  s += tpLine(arch, 4);
  // a little loft door high up, and a beam out from the wall above it, with
  // a sack on a rope being hoisted up to the loft
  const wx = x1 - w * .22;
  s += tpShape(`M${f(wx)} ${f(top + 40)} L${f(wx + 38)} ${f(top + 40)} L${f(wx + 38)} ${f(top + 90)} L${f(wx)} ${f(top + 90)}Z`, 'walnut', 'c', 3);
  s += tpShape(`M${f(wx - 6)} ${f(top + 16)} L${f(x1 + 66)} ${f(top + 16)} L${f(x1 + 66)} ${f(top + 28)} L${f(wx - 6)} ${f(top + 28)}Z`, 'walnut1', 'c', 3);
  if (o.hoist !== false) {
    s += tpLimb(`M${f(x1 + 46)} ${f(top + 28)} L${f(x1 + 46)} ${f(top + 74)}`, 2, 'walnut');
    s += tpAt(x1 + 46, top + 126, tpSack(46, 56, 'oat1'), 1, .9);
  }
  if (o.snow) {
    // snow along the top of the roof and on the beam
    let drip = '';
    for (let i = 0, n = 10; i <= n; i++) {
      const t = i / n, xx = x0 + w * .16 + (w * .68) * (1 - t);
      drip += ` L${f(xx)} ${f(ridge + 22 + (i % 2 ? 8 : 0))}`;
    }
    s += tpShape(`M${f(x0 + w * .16 - 6)} ${f(ridge + 2)} Q${f(x0 + w / 2)} ${f(ridge - 16)} ${f(x1 - w * .16 + 6)} ${f(ridge + 2)}${drip.replace(/^ L/, ' L')}Z`, 'snow', 'a', 3);
    s += tpShape(`M${f(wx - 8)} ${f(top + 17)} Q${f((wx + x1 + 66) / 2)} ${f(top + 6)} ${f(x1 + 68)} ${f(top + 17)}Z`, 'snow', 'b', 2.4);
  }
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
  s += `<g data-tap="block4"><g class="sledge4">${g('translate(360,404) rotate(24)', tpSledge())}</g></g>`;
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
  s += `<g data-tap="heft4"><g class="king4">${carry(TP_KING1, 716, .9, 'smile')}</g></g>`;
  // the robin, on the end of the hoist beam
  s += tpRobin(1144, 424, .9, false);
  return s + tpBorder('sheaf', tpSunAt(4));
}

function tapHeft4(c) {
  c.once(c.el.querySelector('.king4'), 'hefting4', 1300);
  c.pop(740, 420, 'oof!', 34);
}
function tapBlock4(c) {
  c.once(c.el.querySelector('.sledge4'), 'rumbling4', 1200);
  c.pop(320, 330, 'rumble…', 30);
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

/* ---------- page 3 ---------- */

// The first people, described once.
const TP_FIRST = [
  { H: 186, skin: TP_SKIN[1], hair: 'walnut', tunic: 'oat1', k: 'a', hose: 'walnut1', trim: 'sage' },
  { H: 192, skin: TP_SKIN[2], hair: 'walnut', beard: 'short', tunic: 'sage1', k: 'b', hose: 'walnut' },
  { H: 180, skin: TP_SKIN[0], hair: 'madder', tunic: 'weld1', k: 'a', hose: 'oat1', trim: 'madder' },
  { H: 128, skin: TP_SKIN[1], hair: 'weld', tunic: 'madder1', k: 'b', hose: 'walnut1' }
];

// Someone scratching at the soil with a digging stick, bent at the waist.
// Feet at (x, gy), k times full size.
function tpDigger(sp, x, gy, k) {
  const o = { arms: 'dig', bend: 40, crouch: .25, stride: .7 }, A = tpArms(sp, 'dig');
  const hn = tpBodyPoint(x, gy, k, sp, o, [A.near[2], A.near[3]]), hf = tpBodyPoint(x, gy, k, sp, o, [A.far[2], A.far[3]]);
  const dx = hn[0] - hf[0], dy = hn[1] - hf[1], top = [hf[0] - dx * 2.4, hf[1] - dy * 2.4];
  return tpAt(x, gy, tpPerson(sp, o), 1, k) +
    `<g class="stick3">${tpLimb(`M${f(top[0])} ${f(top[1])} L${f(hn[0] + 18 * k)} ${f(gy + 2)}`, 5 * k, 'walnut')}</g>` + circ(hn[0], hn[1], 6.5 * k, sp.skin, 2.6 * k, TP.ink);
}

// Long, long ago: one tapestry in two halves, split by a tree that is in
// leaf on one side and bare on the other. On the left, summer: a few huts
// in wild land by the river, people scratching at the soil with sticks,
// and a woman bringing water up from the river. On the right, winter: the
// same huts deep in snow, a family huddled in blankets round an empty pot,
// and the river frozen over.
function p5Page3() {
  const L = '<clipPath id="p5c3L"><rect x="0" y="0" width="601" height="800"/></clipPath>', R = '<clipPath id="p5c3R"><rect x="599" y="0" width="601" height="800"/></clipPath>';
  let s = tpGround() + L + R;
  // summer: the sun, green hills, a meadow, and the patch they dig
  let sum = tpSun(110, 150, 36);
  sum += tpHills([[-20, 318], [160, 280], [360, 300], [560, 276], [700, 296]], 'sage1', 'a', 14, 31);
  sum += tpHills([[-20, 452], [200, 432], [420, 446], [640, 430]], 'sage', 'b', 24, 32);
  sum += tpTree(70, 446, 110, 'sage1', 'b') + tpTree(500, 440, 96, 'sage1', 'a');
  // winter: grey clouds, snowy hills and snowy ground
  let win = tpCloud(760, 150, 190) + tpCloud(1010, 118, 150) + `<g data-tap="snow3" data-px="1010" data-py="118">${tpCloud(1080, 186, 170)}</g>`;
  win += tpHills([[560, 296], [740, 278], [920, 300], [1100, 272], [1220, 290]], 'snow1', 'a', 0, 33);
  win += tpHills([[560, 432], [760, 446], [980, 428], [1220, 450]], 'snow', 'b', 0, 34);
  win += tpBareBush(1150, 452, .9) + tpBareBush(700, 452, .8);
  // the same three cottages on each side, the middle one further back.
  // Summer: smoke from the chimneys, a fire lit for cooking. Winter: snow
  // on the roofs, and no smoke: nothing left to cook
  // (all turned the same way, so the chimneys are spread out and the
  // last one is clear of the big tree)
  const cots = [[300, 474, { flip: true, k: .84 }], [150, 494, { flip: true }], [452, 496, { flip: true }]];
  for (const [x, gy, o] of cots) sum += tpCottage(x, gy, Object.assign({ smoke: true }, o));
  for (const [x, gy, o] of cots) win += tpCottage(x + 600, gy, Object.assign({ snow: true }, o));
  // summer: the scratched patch, with thin little shoots
  sum += tpShape('M40 548 C180 532 380 536 560 552 L560 624 C380 612 180 610 40 628Z', 'walnut1', 'c', 3);
  for (let row = 0; row < 3; row++) {
    const y = 560 + row * 22;
    sum += tpLine(`M${60 + row * 6} ${y} C200 ${y - 8} 380 ${y - 6} ${540 - row * 6} ${y + 4}`, 2);
    for (let x = 90 + row * 30; x < 520; x += 70 + (row * 13) % 20) sum += tpLimb(`M${x} ${y - 2} Q${x - 4} ${y - 14} ${x + 2} ${y - 20}`, 2, 'sage') + ell(x + 5, y - 19, 4, 6, TP.sage[0], 1.4, TP.ink, { transform: `rotate(40 ${x + 5} ${y - 19})` });
  }
  // two people scratching at the soil with sticks
  sum += `<g data-tap="scritch3" data-px="230" data-py="470">${tpDigger(TP_FIRST[1], 196, 640, .72)}</g>` + tpDigger(TP_FIRST[0], 372, 644, .7);
  // a woman bringing water up from the river, a pot on her head
  sum += tpAt(520, 652, tpPerson(TP_FIRST[2], { arms: 'lift', stride: .7, hold: g('translate(-6,4) scale(.62)', tpPot({ full: false })) }), -1, .7);
  // winter: the family huddled by the middle hut, an empty pot before them
  win += tpAt(816, 642, tpHuddle(TP_FIRST[1], { blanket: 'woad1', mouth: 'sad' }), 1, .86);
  win += tpAt(880, 646, tpHuddle(TP_FIRST[3], { blanket: 'madder1', mouth: 'sad' }), 1, .86);
  win += tpAt(756, 640, tpHuddle(TP_FIRST[2], { blanket: 'sage1', mouth: 'sad' }), 1, .84);
  win += `<g data-tap="tonk3" data-px="950" data-py="560"><g class="pot3">${tpAt(950, 648, tpPot({ empty: true }), 1, .9)}</g></g>`;
  win += tpAt(1040, 640, tpPot({ empty: true, tipped: true }), 1, .8) + tpAt(1110, 644, tpPot({ empty: true }), 1, .7);
  win += tpSnowKnots(35, 620, 1200, 70, 420, 46) + tpSnowKnots(36, 620, 1200, 500, 640, 10);
  // a flurry that falls when the cloud is tapped, hidden until then
  win += `<g class="flurry3">${tpSnowKnots(37, 640, 1180, 160, 420, 30, 5)}</g>`;
  // the river along the bottom, the same river both times; ice in winter
  sum += tpRiver(652, TP_BOTTOM, 3);
  win += tpRiver(652, TP_BOTTOM, 3) + tpIce(600, 1200, 652, TP_BOTTOM, 6);
  s += `<g clip-path="url(#p5c3L)">${sum}</g><g clip-path="url(#p5c3R)">${win}</g>`;
  // the tree between the two halves: in leaf on the summer side, bare and
  // snowy on the winter side
  const cy = 250, cr = 128;
  s += tpShape('M582 652 C588 560 588 420 590 330 L612 330 C612 420 614 560 620 652Z', 'walnut', 'c', 3.4);
  s += `<clipPath id="p5c3T"><rect x="0" y="0" width="601" height="800"/></clipPath><g clip-path="url(#p5c3T)">${tpShape(`M${600 - cr} ${cy} C${600 - cr} ${cy - cr * 1.3} ${600 + cr} ${cy - cr * 1.3} ${600 + cr} ${cy} C${600 + cr} ${cy + cr * .9} ${600 - cr} ${cy + cr * .9} ${600 - cr} ${cy}Z`, 'sage', 'a', 3.4)}`;
  for (const [dx, dy] of [[-.55, -.2], [-.3, -.55], [-.62, .3], [-.22, .22]]) {
    const x = 600 + dx * cr, y = cy + dy * cr;
    s += pth(`M${f(x - 22)} ${f(y)} C${f(x - 22)} ${f(y - 26)} ${f(x + 22)} ${f(y - 26)} ${f(x + 22)} ${f(y)}`, 'none', 2.6, TP.sage[1]);
  }
  s += '</g>';
  for (const [a, b, c] of [[[600, 330], [680, 230], [730, 150]], [[602, 300], [650, 210], [640, 140]], [[604, 360], [700, 320], [760, 300]], [[680, 230], [720, 240], [740, 220]]]) {
    s += tpLimb(`M${a[0]} ${a[1]} Q${b[0]} ${b[1]} ${c[0]} ${c[1]}`, 7, 'walnut');
    s += tpShape(`M${f(b[0] - 14)} ${f(b[1] - 8)} q14 -12 30 -2 q-10 4 -30 2Z`, 'snow', 'a', 2);
  }
  s += pth('M601 140 L601 330', 'none', 3.4, TP.ink);
  // the robin, on the bare winter branch
  s += tpRobin(716, 300, .9, false);
  return s + tpBorder('reeds', tpSunAt(3));
}
function tapScritch3(c) {
  c.once(c.el, 'scritching3', 1600);
  c.pop(250, 520, 'scritch, scritch', 28);
}
function tapSnow3(c) {
  c.once(c.pg.querySelector('.flurry3'), 'snowing3', 3200);
  c.pop(1080, 230, 'brrr…', 30, 400);
}
function tapTonk3(c) {
  c.once(c.el.querySelector('.pot3'), 'tonking3', 1200);
  c.pop(950, 540, 'tonk!', 32);
}

/* ---------- page 5 ---------- */

// Footprints in the snow: a trail of little hollows, left foot and right
// foot in turn, from (x0, y0) to (x1, y1).
function tpFootprints(x0, y0, x1, y1) {
  const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy), n = Math.max(2, Math.round(len / 24));
  const ang = Math.atan2(dy, dx) * 180 / Math.PI, nx = -dy / len, ny = dx / len;
  let s = '';
  for (let i = 0; i <= n; i++) {
    const t = i / n, side = i % 2 ? 5 : -5;
    const x = x0 + dx * t + nx * side, y = y0 + dy * t + ny * side;
    s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="5" ry="3.4" transform="rotate(${f(ang)} ${f(x)} ${f(y)})" fill="#a9b4bd"/>`;
  }
  return s;
}
// A snowy bush, round and heaped with snow. Foot at (x, gy).
function tpSnowBush(x, gy, w = 120) {
  const h = w * .62;
  return tpShape(`M${f(x - w / 2)} ${gy} C${f(x - w / 2)} ${f(gy - h)} ${f(x + w / 2)} ${f(gy - h)} ${f(x + w / 2)} ${gy}Z`, 'sage', 'b', 3) +
    tpShape(`M${f(x - w * .44)} ${f(gy - h * .5)} C${f(x - w * .4)} ${f(gy - h * .9)} ${f(x + w * .4)} ${f(gy - h * .9)} ${f(x + w * .44)} ${f(gy - h * .5)} L${f(x + w * .3)} ${f(gy - h * .42)} L${f(x + w * .14)} ${f(gy - h * .52)} L${f(x - w * .06)} ${f(gy - h * .4)} L${f(x - w * .24)} ${f(gy - h * .5)}Z`, 'snow', 'a', 2.6);
}

// The raiders in the hills: thin raiders in furs creeping down the snowy
// hillside with their empty sacks, their footprints behind them all the
// way from their huts on the hilltops, and every one of them gazing at
// the one full store by the frozen river, its doorway glowing with grain.
function p5Page5() {
  let s = tpGround();
  s += tpCloud(250, 128, 200) + tpCloud(560, 100, 160) + tpCloud(860, 140, 180);
  s += tpSnowKnots(54, 0, 1200, 60, 340, 40);
  // the far hills, where the raiders' little huts are, cold and bare
  const far = [[-20, 286], [140, 250], [300, 268], [470, 240], [640, 276], [820, 300], [1000, 284], [1220, 300]];
  s += tpHills(far, 'snow1', 'a', 0, 51);
  // (poor cottages: patched thatch, the window boarded, no smoke)
  for (const [x, gy, flip] of [[130, 264, false], [300, 280, true], [470, 254, false]]) s += tpCottage(x, gy, { snow: true, poor: true, flip, k: .46 });
  s += tpBareBush(700, 296, .6) + tpBareBush(1170, 298, .6);
  // the long snowy hillside down to the river, and the valley floor
  const slope = [[-20, 360], [180, 372], [380, 418], [560, 482], [720, 548], [860, 596], [1000, 610], [1220, 612]];
  s += tpHills(slope, 'snow', 'b', 0, 52);
  s += tpSnowKnots(53, 0, 1200, 340, 640, 8, 3.6);
  // their footprints, all the way down from the huts
  // (from each hut to a raider's heels: they have come all the way down)
  s += tpFootprints(138, 272, 168, 384) + tpFootprints(304, 288, 290, 416) +
    tpFootprints(462, 262, 430, 456) + tpFootprints(486, 262, 566, 508);
  // the one full store, by the river, its doorway glowing
  s += tpStore(820, 640, 300, { snow: true, glow: true, hoist: false });
  // the river, frozen at the edges
  s += tpRiver(652, TP_BOTTOM, 7) + tpIce(0, 1200, 652, TP_BOTTOM, 8);
  // the raiders, creeping down, each with an empty sack, all eyes on the store
  const at = (x, k, sp, o) => tpAt(x, yOn(slope, x) + 18, tpPerson(sp, Object.assign({ eyes: 'big' }, o)), 1, k);
  const sack = tpEmptySack();
  s += `<g data-tap="tummy5"><g class="tum5">${at(196, .64, TP_RAIDERS[3], { arms: 'clutch', mouth: 'o', stride: .5, crouch: .2 })}</g></g>`;
  s += at(330, .68, TP_RAIDERS[2], { arms: 'creep', crouch: .5, bend: 14, tiptoe: true, stride: .9, farHold: sack });
  s += at(470, .66, TP_RAIDERS[1], { arms: 'shush', crouch: .4, bend: 8, stride: .6, farHold: sack });
  s += `<g data-tap="tiptoe5"><g class="tip5">${at(612, .7, TP_RAIDERS[0], { arms: 'creep', crouch: .55, bend: 16, tiptoe: true, stride: .9, farHold: sack })}</g></g>`;
  // the boldest, hiding behind a snowy bush just above the store
  s += at(744, .66, TP_RAIDERS[4], { arms: 'creep', crouch: .7, bend: 12, stride: .5 });
  s += tpSnowBush(744, yOn(slope, 744) + 22, 130);
  // the robin, on the snowy bush, turned to watch him
  s += tpRobin(702, 534, .8, false);
  return s + tpBorder('sheaf', tpSunAt(5));
}
function tapTummy5(c) {
  c.once(c.el.querySelector('.tum5'), 'rumbling5', 1400);
  c.pop(220, 300, 'grrrumble…', 30);
}
function tapTiptoe5(c) {
  c.once(c.el.querySelector('.tip5'), 'tiptoeing5', 2600);
  c.pop(660, 380, 'crunch!', 32, 500);
}
