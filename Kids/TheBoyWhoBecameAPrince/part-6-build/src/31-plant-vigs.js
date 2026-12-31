/* =====================================================================
   PART SIX · THE SECOND PICTURES FOR PAGES 12 AND 13
   ===================================================================== */

/* ---------- page 18: little trees from old trees ---------- */
// Where the woodcutters' little firs come from. On the left, an old fir
// at the edge of the wood: its cones open, and winged seeds spin down;
// under it, in its shade, many tiny seedlings that will never grow big
// there. A hand lifts one, soil and all. On the right, out on the open
// slope beside a stump, in the sun, it is planted and growing.
// A fir cone, opened, its middle at (x, y): scales standing apart.
function cone612(x, y, s = 1) {
  let d = '';
  for (let i = 0; i < 4; i++) { const yy = y - 9 * s + i * 5 * s, w = (5 + i * .6) * s; d += `M${f(x - w)} ${f(yy + 2 * s)} L${f(x)} ${f(yy)} L${f(x + w)} ${f(yy + 2 * s)}`; }
  return ell(x, y, 5 * s, 11 * s, '#8a5a30', 1.4, SEPIA) + pth(d, 'none', 1.4, '#5a3a1e');
}
// A winged fir seed spinning down: the seed and its one wing, with a
// little curl to show the spin. a: how far round it has turned.
function wingSeed612(x, y, a) {
  return g(`translate(${f(x)},${f(y)}) rotate(${a})`, ell(0, 0, 2.6, 3.6, '#6a4a2a', 1, SEPIA) + pth('M0 -3 C6 -8 12 -16 8 -22 C4 -20 0 -12 0 -3Z', '#e0c890', 1.1, SEPIA)) +
    pth(`M${f(x - 12)} ${f(y - 6)} q-6 8 2 12`, 'none', 1.4, SEPIA, { 'stroke-dasharray': '2 3' });
}
// A fir seedling a few years old in the shade: a thin stem and a tiny
// tuft, h tall.
function shadeSeedling612(x, gy, h) {
  return ln(x, gy, x, gy - h, '#6b4a2e', 1.4) + pth(`M${f(x)} ${f(gy - h - 4)} L${f(x - h * .28)} ${f(gy - h * .55)} L${f(x + h * .28)} ${f(gy - h * .55)}Z`, '#4f7a4a', 1, SEPIA);
}
// A hand from below, cupping a seedling's root ball at (x, y): a
// woodcutter's sleeve with its cuff rolled, the palm under the ball, the
// thumb up its left side and the fingertips up its right.
function cupHand612(x, y) {
  let s = limb(`M${x - 22} ${y + 74} L${x - 6} ${y + 22}`, 20, '#7a6a52');
  s += limb(`M${x - 9} ${y + 32} L${x - 6} ${y + 20}`, 26, '#e6d8b8');
  s += ell(x, y + 12, 22, 11, '#eebb8c', 2, SEPIA);
  s += ell(x - 21, y + 2, 5.5, 10, '#eebb8c', 1.8, SEPIA, { transform: `rotate(-20 ${x - 21} ${y + 2})` });
  for (const [dx, dy] of [[12, 4], [19, 8]]) s += ell(x + dx, y + dy, 5, 8, '#eebb8c', 1.6, SEPIA, { transform: `rotate(24 ${x + dx} ${y + dy})` });
  return s;
}
function p6Vig12() {
  let s = vigSheet('Little Trees from Old Trees', 612, 30);
  const G = 352;
  // the ground: the wood's floor on the left, the open slope on the right
  s += pth(`M40 ${G} L300 ${G} L300 ${G + 14} L40 ${G + 14}Z`, '#8a7a52', 0, 'none');
  s += pth(`M300 ${G} L562 ${G - 30} L562 ${G + 14} L300 ${G + 14}Z`, '#a8c070', 0, 'none');
  s += pth(`M40 ${G} L300 ${G} L562 ${G - 30}`, 'none', 2, SEPIA);
  // the sun over the open slope
  s += circ(508, 128, 22, '#f6d46a', 1.6, SEPIA);
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; s += ln(508 + Math.cos(a) * 30, 128 + Math.sin(a) * 30, 508 + Math.cos(a) * 42, 128 + Math.sin(a) * 42, '#d8a43a', 2.2); }
  // the old fir and its shade
  s += pth(`M44 ${G} Q160 ${G - 70} 290 ${G} Z`, 'rgba(40,50,40,.18)', 0, 'none');
  s += fir(128, G, 250);
  for (const [x, y] of [[96, 196], [168, 214], [120, 252], [80, 270], [178, 282]]) s += cone612(x, y, 1);
  // the winged seeds, spinning down
  [[212, 150, 20], [236, 206, -30], [214, 262, 60], [250, 296, 10]].forEach(([x, y, a]) => { s += wingSeed612(x, y, a); });
  // the seedlings in the shade, thin and small
  { const r = rng(6125); for (let i = 0; i < 11; i++) { const x = 70 + i * 19 + r() * 8; if (Math.abs(x - 128) < 12) continue; s += shadeSeedling612(x, G + 1, 10 + r() * 7); } }
  // one lifted, soil and all, in a hand, and where it goes
  s += firRootball6(296, 236, 54) + cupHand612(296, 234);
  s += pth('M326 222 Q380 170 420 240', 'none', 2.2, SEPIA, { 'stroke-dasharray': '7 5' }) + arrowHead(420, 240, Math.atan2(240 - 205, 420 - 400), 10, 2.2);
  // planted on the open slope beside a stump, in the sun, and growing
  { const x = 452, gy = G - 30 * (x - 300) / 262; s += stump(x - 34, gy + 2, 22) + ell(x + 4, gy, 16, 4, '#6a4a2e', 1, SEPIA) + littleFir6(x + 4, gy, 96);
    s += arrow(x + 44, gy - 30, x + 44, gy - 78, 2) + arrow(x + 56, gy - 24, x + 56, gy - 62, 2); }
  // labels
  s += note(250, 126, 'winged seeds', 24) + pth('M262 132 Q236 136 222 146', 'none', 1.6, SEPIA);
  s += note(170, 396, 'too dark to grow', 24, 'middle') + note(170, 422, 'big here', 24, 'middle');
  s += note(440, 396, 'plenty of', 24, 'middle') + note(440, 422, 'light here', 24, 'middle');
  s += note(300, 476, 'Seedlings lifted from the shade grow faster in the light.', 24, 'middle');
  return s;
}

/* ---------- page 20: How Turkeys Help Young Trees ---------- */
// Part Three's own diagram from its page 10, because the story says "just as
// they had on the sawmill land": the same three panels (they eat the bugs,
// they scratch out weeds, what they leave feeds the trees). Two changes:
// its labels go up from 22 to 24, like every other second picture in this
// part, and the caption gives the one thing the brothers learned for a
// whole mountain: move the flock on before they scratch a patch bare.
function p6Vig13() {
  return p3Vig6()
    .replace(/font-size="22"/g, 'font-size="24"')
    .replace('>and the trees grow!<', '>A few days in each patch, then move them on.<');
}
