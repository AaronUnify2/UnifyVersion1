/* =====================================================================
   PART FIVE: THE THIRD KING, THE WISEST OF ALL (pages 39 and 40)
   The old king can mend machines, grow crops and care for forests, and
   he knows everyone; then the hardest questions come up the golden chain
   to him, and his answers go back down.
   ===================================================================== */

/* ---------- things ---------- */

// A waterwheel, woven: a rim on eight spokes, and a paddle board at the
// end of each spoke. Centre at (0,0), radius R. a0: the angle of the first
// paddle; newAt: the paddle that is new, in pale fresh wood.
function tpWaterWheel(R, a0 = 0, newAt = -1) {
  const ring = `M${R} 0 A${R} ${R} 0 1 1 ${-R} 0 A${R} ${R} 0 1 1 ${R} 0`;
  // a clear disc the size of the whole wheel, so it turns about its hub
  let s = circ(0, 0, R + 18, 'transparent', 0, 'none');
  for (let i = 0; i < 8; i++) {
    const a = a0 + i * 45;
    s += g(`rotate(${f(a)})`, tpShape(`M${R - 8} -10 L${R + 16} -10 L${R + 16} 10 L${R - 8} 10Z`, i === newAt ? 'weld1' : 'walnut1', 'c', 2.6));
  }
  let spokes = '';
  for (let i = 0; i < 4; i++) {
    const a = (a0 + i * 45) * Math.PI / 180;
    spokes += `M${f(Math.cos(a) * R)} ${f(Math.sin(a) * R)} L${f(-Math.cos(a) * R)} ${f(-Math.sin(a) * R)}`;
  }
  s += tpLimb(spokes, 5, 'walnut1') + tpLimb(ring, 7, 'walnut');
  return s + circ(0, 0, 13, tpFill('walnut', 'c'), 3, TP.ink) + circ(0, 0, 4, TP.ink, 0, 'none');
}
// An ear of wheat on its stalk, as a tapestry stitches it: foot at (x, gy),
// h tall, its head leaning over by lean. cls: a class, so it can bend in the breeze.
function tpWheat(x, gy, h, lean, cls) {
  const tx = x + lean, ty = gy - h, a = Math.atan2(lean, h) * 180 / Math.PI;
  const d = `M${f(x)} ${gy} Q${f(x + lean * .15)} ${f(gy - h * .6)} ${f(tx)} ${f(ty)}`;
  let s = pth(d, 'none', 4.6, TP.ink) + pth(d, 'none', 2, TP.weld[0]);
  s += g(`translate(${f(tx)},${f(ty)}) rotate(${f(a)})`, tpWheatEar());
  return cls ? `<g class="${cls}">${s}</g>` : s;
}
// The ear itself, with its whiskers; its foot at (0,0), pointing up.
function tpWheatEar() {
  return ell(0, -11, 5.6, 13, tpFill('weld1', 'b'), 2.2, TP.ink) + pth('M-5.6 -11 L5.6 -11 M-4.8 -17 L4.8 -17 M-4.8 -5 L4.8 -5', 'none', 1.2, TP.inkLight) +
    pth('M0 -24 L0 -34 M-3 -21 L-8 -30 M3 -21 L8 -30', 'none', 1.6, TP.ink);
}
// A young tree, newly planted: a thin stem and a few leaves. Foot at (0,0),
// about 100 tall.
function tpYoungTree() {
  let s = tpLimb('M0 0 C-3 -36 3 -66 0 -100', 4, 'walnut');
  for (const [y, sd] of [[-44, -1], [-58, 1], [-72, -1], [-84, 1], [-96, -1]]) s += tpShape(`M0 ${y} C${sd * 8} ${y - 12} ${sd * 22} ${y - 12} ${sd * 28} ${y - 4} C${sd * 20} ${y + 4} ${sd * 8} ${y + 4} 0 ${y}Z`, 'sage', 'a', 2);
  return s + tpShape('M-4 -100 C-10 -112 -2 -120 0 -124 C2 -120 10 -112 4 -100Z', 'sage1', 'b', 2);
}
// A clay watering pot, held by the hoop of its handle at (0,0), its spout
// out to the right.
function tpWaterPot() {
  let s = tpLimb('M18 28 L46 12', 6, 'madder');
  s += tpShape('M-14 10 C-26 18 -24 44 -10 48 L12 48 C26 44 28 18 16 10Z', 'madder', 'c', 3);
  s += tpShape('M-12 6 L14 6 L14 11 L-12 11Z', 'madder1', 'a', 2.2);
  s += pth('M-8 7 C-8 -6 8 -6 8 7', 'none', 7, TP.ink) + pth('M-8 7 C-8 -6 8 -6 8 7', 'none', 3, TP.madder[0]);
  return s + tpLine('M-20 30 Q1 36 22 30', 1.8);
}
// A wooden mallet, held at (0,0), its head up at the top of the handle.
function tpMallet() {
  return tpLimb('M0 6 L0 -28', 4, 'walnut1') + tpShape('M-12 -40 L12 -40 L12 -26 L-12 -26Z', 'walnut', 'c', 2.4);
}

/* ---------- page 39 ---------- */

// Beside page 39: how he could answer anything. A tall bookcase in four
// sections, each with a carved sign (a cog for machines, wheat for crops,
// a tree for forests, faces for people), and a question on a slip of
// paper going straight to the shelf that holds its answer.
function dv5Vig20() {
  let s = vigSheet('Sorted by Subject', 520, 30);
  const X0 = 214, X1 = 400, top = 94, H = 70, gap = 6, frame = '#a8794e', back = '#5e4230';
  // the cornice, the two sides and the back
  s += pth(`M${X0 - 14} ${top - 2} L${X0 - 6} ${top - 14} L${X1 + 6} ${top - 14} L${X1 + 14} ${top - 2}Z`, frame, 2.2, SEPIA);
  s += rct(X0 - 10, top - 2, X1 - X0 + 20, 4 * (H + gap) + 18, frame, 2.4, SEPIA);
  const signs = [
    ['machines', () => g('scale(.68)', cog(22, 10, '#e0c38e'))],
    ['crops', () => g('translate(0,19) scale(.82)', wheatStalk(-8, 0, 26, -7, '#c88a1c') + wheatStalk(0, 0, 30, 0, '#c88a1c') + wheatStalk(8, 0, 26, 7, '#c88a1c'))],
    ['forests', () => rct(-3.5, 0, 7, 18, '#7a5236', 1.4, SEPIA) + circ(0, -6, 15, '#5f8a45', 1.6, SEPIA) + circ(-6, -10, 5, '#7ea85e', 0, 'none')],
    ['people', () => [[-10, 2, '#e8c9a0', '#b03a2c'], [10, 2, '#c99a74', '#2d5a87']].map(([x, y, skin, coat]) =>
      pth(`M${x - 9} ${y + 20} Q${x - 9} ${y + 6} ${x} ${y + 6} Q${x + 9} ${y + 6} ${x + 9} ${y + 20}Z`, coat, 1.3, SEPIA) + circ(x, y - 4, 8.5, skin, 1.3, SEPIA) + face(x, y - 4, 8.5, { mouth: 'smile' })).join('')]
  ];
  signs.forEach(([name, sign], i) => {
    const y = top + 6 + i * (H + gap);
    // the back of the section, its books, and the shelf it stands on
    s += rct(X0, y, X1 - X0, H, back, 1.4, SEPIA);
    s += bookSpines(X0 + 62, y + 8, X1 - X0 - 66, H - 8, 300 + i * 17);
    s += rct(X0 - 4, y + H, X1 - X0 + 8, gap, frame, 1.4, SEPIA);
    // the carved sign, a round wooden board on the front
    const sx = X0 + 30, sy = y + H / 2;
    if (i === 0) s += circ(sx, sy, 38, '#f3d77a', 0, 'none', { opacity: .55 });
    s += circ(sx, sy, 28, '#ead2a4', 2.2, SEPIA) + circ(sx, sy, 23, 'none', 1.1, '#a8794e');
    s += g(`translate(${sx},${sy})`, sign());
    s += note(X1 + 24, sy + 9, name, 26);
  });
  // the feet
  const foot = top + 6 + 4 * (H + gap);
  s += rct(X0 - 14, foot + 4, X1 - X0 + 28, 10, frame, 2, SEPIA);
  // the question, on a slip of paper, and its arrow straight to the shelf
  s += g('rotate(-5 98 238)', rct(32, 206, 134, 66, '#fffaf0', 1.8, SEPIA, { rx: 3 }) +
    note(99, 234, 'my wheel', 24, 'middle') + note(99, 262, 'won’t turn', 24, 'middle'));
  s += pth(`M110 202 C118 158 150 140 ${X0 - 18} ${top + 6 + H / 2}`, 'none', 3, SEPIA) + arrowHead(X0 - 16, top + 6 + H / 2, Math.atan2(4, 12), 13, 3);
  s += note(99, 318, 'a question', 24, 'middle') + note(99, 344, 'goes straight', 24, 'middle') + note(99, 370, 'to its shelf', 24, 'middle');
  s += note(300, 458, 'Any answer is quick to find.', 26, 'middle');
  return s;
}

/* ---------- page 40 ---------- */

const TP_LORD = { H: 204, skin: TP_SKIN[2], hair: 'walnut', beard: 'short', tunic: 'madder', k: 'a', trim: 'weld', hose: 'walnut', fur: 'snow1' };

