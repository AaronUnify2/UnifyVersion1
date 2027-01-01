/* =====================================================================
   THE MUDDY FIELD · page 17, bushes on the banks
   ===================================================================== */

/* ---------- a bush for the bank ----------
   Round and leafy, with red berries, its foot at 0,0 and about 100 tall.
   o.ball: its roots wrapped up in sacking, ready to be planted; o.seed. */
function bankBush4(o = {}) {
  const r = rng(o.seed || 7), blobs = [[-30, -34, 22], [28, -32, 23], [-18, -60, 22], [18, -62, 23], [0, -40, 26], [0, -80, 18]];
  let s = limb('M0 2 L-2 -26', 7, '#7a5230') + limb('M0 -10 L-18 -34 M0 -10 L18 -34', 5, '#7a5230');
  for (const [x, y, q] of blobs) s += circ(x, y, q + 2.6, INK, 0, 'none');
  for (const [x, y, q] of blobs) s += circ(x, y, q, '#5f9440', 0, 'none') + circ(x - q * .24, y - q * .26, q * .6, '#86b956', 0, 'none');
  let leaves = '';
  for (let i = 0; i < 12; i++) { const a = r() * 6.28, d = 8 + r() * 30; leaves += `M${f(Math.cos(a) * d - 5)} ${f(-50 + Math.sin(a) * d * .9)} q5 5 10 0`; }
  s += pth(leaves, 'none', 2, '#39632a');
  for (let i = 0; i < 9; i++) { const a = i * .74 + r(), d = 14 + r() * 24; s += circ(Math.cos(a) * d, -50 + Math.sin(a) * d * .95, 3.8, '#c8392f', 1.2); }
  if (o.ball) s += pth('M-24 0 C-30 22 -18 34 0 34 C18 34 30 22 24 0 Q0 -8 -24 0Z', '#c9a871', 2.4) + pth('M-22 2 Q0 10 22 2', 'none', 3.4, '#8a6a3a') + pth('M-14 12 h7 M2 18 h8 M-8 24 h7 M10 10 h6', 'none', 1.5, '#8a6a3a');
  return s;
}
// Where the sky has cleared: pale and clean, with a rainbow.
function rainbow4(cx, cy, r, w) {
  return ['#d9574a', '#e99a45', '#f1d35e', '#6fb35c', '#3f78cc', '#7d58b8'].map((c, i) => circ(cx, cy, r - i * w, 'none', w + .6, c, { opacity: .62 })).join('');
}

/* ---------- page 17 ---------- */
// Hands low in front, holding something up by its sides.
EXTRA_POSES.carry4 = ({ sx, sy, side, H }) => [[sx + side * H * .055, sy + H * .155], [side * H * .105, sy + H * .28]];

// Page 17, beside the words, polished: under the bank. A bush, not a tree: a
// clump of thin stems straight from the ground, low and wide, with the red
// berries of the bushes in the big picture. Under it, a thick mat of fine
// roots, spreading wider than the bush, holding the soil of the bank together
// like a net, so the water in the swale can't wash it away.
function dv4Bush17(seed) {
  const r = rng(seed), tips = [];
  let s = '', blobs = [];
  // the stems, all from one clump at the ground, fanning out low and wide
  for (const a of [-74, -56, -38, -20, -4, 12, 28, 46, 62, 78]) {
    const q = a * Math.PI / 180, L = 58 + r() * 22 - Math.abs(a) * .12, x = Math.sin(q) * L * 1.25, y = -Math.cos(q) * L * .9;
    s += limb(`M${f(a / 12)} 0 Q${f(x * .3)} ${f(y * .6)} ${f(x)} ${f(y)}`, 2.6, '#7a5230');
    tips.push([x, y]);
  }
  // little clumps of leaves at the tips and along the stems, with gaps between
  for (const [x, y] of tips) blobs.push([x, y, 12 + r() * 3], [x * .7 + (r() - .5) * 8, y * .66, 9 + r() * 3]);
  for (const [x, y, q] of blobs) s += circ(x, y, q + 2.4, INK, 0, 'none');
  for (const [x, y, q] of blobs) s += circ(x, y, q, '#5f9440', 0, 'none') + circ(x - q * .24, y - q * .26, q * .58, '#86b956', 0, 'none');
  let leaves = '';
  for (const [x, y] of blobs) leaves += `M${f(x - 4)} ${f(y + 1)} q4 4 8 0`;
  s += pth(leaves, 'none', 1.8, '#39632a');
  for (let i = 0; i < 12; i++) { const [x, y, q] = blobs[Math.floor(r() * blobs.length)]; s += circ(x + (r() - .5) * q, y + (r() - .5) * q, 3.6, '#c8392f', 1.2); }
  return s;
}
// Fine roots, branching and branching again, from x, y heading along ang.
function dv4Roots17(x, y, ang, len, w, depth, r) {
  const x1 = x + Math.cos(ang) * len, y1 = y + Math.sin(ang) * len, bend = (r() - .5) * len * .5;
  let s = pth(`M${f(x)} ${f(y)} Q${f((x + x1) / 2 - Math.sin(ang) * bend)} ${f((y + y1) / 2 + Math.cos(ang) * bend)} ${f(x1)} ${f(y1)}`, 'none', w, '#b07a48');
  if (depth > 0) for (const turn of [-.5, .45, depth > 2 ? 0 : null]) if (turn !== null) s += dv4Roots17(x1, y1, ang + turn + (r() - .5) * .5, len * (.62 + r() * .2), Math.max(1.2, w * .66), depth - 1, r);
  return s;
}
function dv4UnderBank() {
  let s = vigSheet('Under the Bank', 417, 30);
  const X = 150, W = 108, C = cutHill4(34, 190, 566, 344, 450, [X], W, 96), u = C.level[0], bx = X + W * 1.12;
  s += pth(C.ground, SOIL4, 2.8, SEPIA) + hatchFill(C.ground, 'crossHatch', .14) + pth(C.banks[0], '#b98f5e', 2.4, SEPIA);
  s += pth(C.pools[0], '#9cc3e0', 2.6, '#4a6f8e');
  // the mat of fine roots, held inside the ground
  const r = rng(4171);
  let roots = '';
  for (const a of [.12, .5, .9, 1.3, 1.6, 1.95, 2.35, 2.75, 3.05]) roots += dv4Roots17(bx, u - 2, a, 40 + r() * 12, 3.6, 4, r);
  s += `<clipPath id="dv4ground17"><path d="${C.ground}"/></clipPath>` + g('', pth(roots.replace(/<path d="([^"]*)"[^>]*\/>/g, '$1 '), 'none', 0, 'none') + roots.replace(/stroke-width="([\d.]+)"/g, (m, w) => `stroke-width="${f(Number(w) + 1.8)}"`).replace(/#b07a48/g, SEPIA) + roots, { 'clip-path': 'url(#dv4ground17)' });
  s += g(`translate(${f(bx)},${f(u - 7)}) scale(1.05)`, dv4Bush17(41));
  // what is what
  s += note(404, 148, 'a bush:', 25) + note(404, 176, 'many stems', 25) + pth(`M398 168 Q368 166 ${f(bx + 52)} ${f(u - 40)}`, 'none', 2.2, SEPIA);
  s += haloNote(330, 390, 'a net of fine roots', 25) + pth(`M384 368 Q380 336 ${f(bx + 76)} ${f(u + 66)}`, 'none', 2.2, SEPIA);
  return s + note(300, 474, 'Fine roots hold the bank together.', 24, 'middle');
}
