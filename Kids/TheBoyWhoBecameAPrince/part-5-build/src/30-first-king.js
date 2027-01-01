/* =====================================================================
   THE FIRST KING: pages 3 to 6, in the tapestry. The border has river
   reeds before any king, then wheat sheaves for the first king.
   ===================================================================== */

// How far the sun in the border's corner has sunk, page by page: just
// above the hills on page 3, almost gone by page 40.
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
// than scary. Described once; they come back on pages 9 to 24.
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
// o.hoist: false to leave out the sack being hoisted; o.beam: false to
// leave out the hoist beam too.
function tpStore(x0, gy, w = 330, o = {}) {
  const h = 210, x1 = x0 + w, top = gy - h, ridge = top - 150, door = x0 + w * .42;
  let s = '';
  // walls, course by course, the joints staggered
  s += tpStones(x0, x1, top, gy);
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
  if (o.beam !== false) s += tpShape(`M${f(wx - 6)} ${f(top + 16)} L${f(x1 + 66)} ${f(top + 16)} L${f(x1 + 66)} ${f(top + 28)} L${f(wx - 6)} ${f(top + 28)}Z`, 'walnut1', 'c', 3);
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

/* ---------- page 5 ---------- */

/* ---------- page 3 ---------- */

// The first people, described once.
const TP_FIRST = [
  { H: 186, skin: TP_SKIN[1], hair: 'walnut', tunic: 'oat1', k: 'a', hose: 'walnut1', trim: 'sage' },
  { H: 192, skin: TP_SKIN[2], hair: 'walnut', beard: 'short', tunic: 'sage1', k: 'b', hose: 'walnut' },
  { H: 180, skin: TP_SKIN[0], hair: 'madder', tunic: 'weld1', k: 'a', hose: 'oat1', trim: 'madder' },
  { H: 128, skin: TP_SKIN[1], hair: 'weld', tunic: 'madder1', k: 'b', hose: 'walnut1' }
];

/* ---------- page 6 ---------- */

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

