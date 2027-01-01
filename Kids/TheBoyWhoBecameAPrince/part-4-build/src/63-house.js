/* ---------- page 28 ---------- */
// The ogre from behind, from the belt up: the same size as ogre(), its feet
// (if it had any) at 0,0. o.front: drawn over his back, under his head.
function ogreBack4(o = {}) {
  const S = OGRE.skin, P = SELLER_PLUM, D = '#2c2033';
  let s = pth('M-66 -440 C-110 -432 -142 -424 -156 -402 C-212 -350 -222 -262 -206 -190 C-196 -140 -190 -100 -196 -40 L196 -40 C190 -100 196 -140 206 -190 C222 -262 212 -350 156 -402 C142 -424 110 -432 66 -440Z', P, 3.2);
  // the seam up the middle of his back has burst, and the shirt shows
  s += pth('M0 -418 C-4 -380 2 -350 -2 -322', 'none', 2.4, D) + pth('M-2 -326 L-12 -300 L-5 -288 L-16 -262 L-7 -246 L-18 -214 L-6 -196 L-14 -160 L0 -140 L13 -166 L5 -196 L16 -220 L6 -246 L15 -268 L5 -290 L11 -304Z', OGRE.shirt, 2.2);
  s += pth('M-30 -286 l10 4 M-34 -252 l11 2 M-36 -214 l12 0 M30 -286 l-10 4 M34 -252 l-11 2 M34 -214 l-12 0', 'none', 2, '#cbb98f');
  s += pth('M-150 -392 C-132 -340 -128 -280 -140 -220 M150 -392 C132 -340 128 -280 140 -220 M-92 -420 q8 30 2 60 M92 -420 q-8 30 -2 60', 'none', 2, D);
  s += o.front || '';
  // the collar, standing up round a very thick neck
  s += pth('M-84 -436 C-70 -470 70 -470 84 -436 C60 -412 -60 -412 -84 -436Z', '#5c4569', 2.6);
  let h = '';
  for (const k of [-1, 1]) h += pth(`M${k * 62} -24 C${k * 92} -52 ${k * 128} -46 ${k * 136} -18 L${k * 118} -14 L${k * 124} 2 C${k * 104} 14 ${k * 78} 10 ${k * 66} 4Z`, S, 3) + pth(`M${k * 74} -12 C${k * 92} -26 ${k * 108} -28 ${k * 120} -26`, 'none', 2, OGRE.shade);
  h += pth('M-34 -84 C-58 -78 -64 -48 -70 -18 C-92 2 -96 40 -74 58 C-48 74 48 74 74 58 C96 40 92 2 70 -18 C64 -48 58 -78 34 -84 C14 -92 -14 -92 -34 -84Z', S, 3.2);
  h += pth('M-62 44 Q0 62 62 44 M-54 26 Q0 42 54 26', 'none', 2.4, OGRE.shade);
  for (const [x, y, r] of [[58, 8, 4.5], [-66, 22, 4]]) h += circ(x, y, r, OGRE.light, 1.5, OGRE.shade);
  // slicked-down hair, coming to a greasy fringe at the back
  h += pth('M-50 -68 C-42 -90 -16 -97 0 -96 C16 -97 42 -90 50 -68 C58 -52 60 -34 54 -14 L46 -22 L40 -4 L30 -14 L20 6 L10 -8 L0 12 L-10 -7 L-20 8 L-30 -13 L-40 -2 L-46 -21 L-55 -14 C-60 -34 -58 -52 -50 -68Z', SELLER_INK, 2.2);
  h += pth('M-28 -74 C-36 -56 -36 -40 -32 -24 M-8 -80 C-12 -56 -12 -38 -8 -16 M14 -80 C18 -56 18 -38 16 -14 M34 -70 C42 -54 40 -38 37 -22', 'none', 1.6, '#4a4347') + g('translate(-6,-92) rotate(8) scale(-1,1)', sellerHatOnly(21));
  return s + g('translate(0,-470)', `<g class="ogrehead">${h}</g>`);
}
// The edge of the trees that are left, page 28.
const cutTop425 = x => 292 - 34 * Math.sin(Math.max(0, Math.min(1, (x - 80) / 1000)) * Math.PI) + 8 * Math.sin(x / 70) + 4 * Math.sin(x / 31);
function tapSill425(c) {
  c.once(c.el, 'pricking420', 1500);
  c.pop(236, 476, 'oh.', 38);
}
// Some logs, end on, stacked in a heap: n of them, its foot at (x, y).
function logHeap4(x, y, n, r) {
  let s = '', left = n, w = 1;
  while (w * (w + 1) / 2 < n) w++;
  const rows = []; for (let k = w; left > 0; k--) { rows.push(Math.min(k, left)); left -= k; }
  rows.forEach((m, j) => { for (let i = 0; i < m; i++) { const X = x + (i - (m - 1) / 2) * r * 2.06 + (m < w - j ? -(w - j - m) * r * 1.03 : 0), Y = y - r - j * r * 1.78; s += circ(X, Y, r, '#e3c08a', 1.8, SEPIA) + circ(X, Y, r * .5, 'none', 1.2, '#a87a42'); } });
  return s;
}

/* ---------- page 29 ---------- */
function tapWait426(c) {
  c.once(c.el, 'pricking420', 1500);
  c.pop(600, 540, 'well?', 38);
}
// Page 29, beside the words: soil is slow. On the left, the ground under
// trees, cut through: a thin dark layer of topsoil, made slowly from rock,
// fallen leaves and worms, on paler subsoil and rock. A finger's depth of it
// takes hundreds of years to make. On the right, the same ground with the
// trees cut down, in one storm: the dark layer is washing down the slope into
// a brown river. So what happens when all the trees are gone.
function dv4Worm(x, y, k = 1) {
  const d = `M${x} ${y} q${8 * k} -7 ${16 * k} 0 t${16 * k} 0 t${14 * k} -2`;
  return pth(d, 'none', 9, SEPIA) + pth(d, 'none', 6, '#e8a6a0') + circ(x + 45 * k, y - 2, 1.3, INK, 0, 'none');
}
function dv4SoilSlow() {
  let s = vigSheet('Soil Is Slow', 426, 34);
  const gy = 232, ts = 268, ss = 328, by = 384, R = rng(4261);
  s += ln(300, 100, 300, 440, SEPIA, 1.6, { 'stroke-dasharray': '7 7', opacity: .6 });
  // ---- under the trees: the ground cut through ----
  const L0 = 40, L1 = 286;
  s += rct(L0, ss, L1 - L0, by - ss, '#a9a597', 2.2, SEPIA) + rct(L0, ss, L1 - L0, by - ss, 'url(#hatch)', 0, 'none', { opacity: .3 });
  s += pth(`M${L0} 356 L86 350 L120 362 L170 352 L214 360 L${L1} 354 M96 ${ss} L90 350 M160 353 L166 ${by} M232 ${ss} L238 357`, 'none', 1.8, SEPIA);
  s += rct(L0, ts, L1 - L0, ss - ts, '#c79f66', 2.2, SEPIA);
  for (let i = 0; i < 14; i++) s += ell(L0 + 10 + R() * (L1 - L0 - 20), ts + 10 + R() * 44, 3 + R() * 4, 2 + R() * 3, '#9e8a6e', 1, SEPIA);
  s += rct(L0, gy, L1 - L0, ts - gy, '#4e3420', 2.4, SEPIA);
  // the tree's roots, down through it all
  s += pth('M80 236 C78 262 66 290 70 318 M82 238 C92 262 108 276 114 300 M76 238 C66 252 54 262 48 276', 'none', 3, '#7a5634');
  s += dv4Worm(196, 260, 1) + note(130, 258, 'topsoil', 24, 'middle').replace(`fill="${SEPIA}"`, 'fill="#f6e7c8"');
  // the tree, and its leaves falling onto the ground
  s += leafyTree(80, gy, 108, 4262, 'autumn');
  for (const [x, y, r, c] of [[150, 214, 30, '#c8702a'], [190, 228, -60, '#d9a23a'], [240, 226, 80, '#b8562a'], [124, 228, 10, '#d9a23a'], [264, 230, -20, '#c8702a'], [176, 174, 50, '#d9a23a']]) s += g(`translate(${x},${y}) rotate(${r}) scale(.9)`, autumnLeaf(c));
  // how deep, and how long
  s += pth(`M${L1 - 8} ${gy + 1} h8 v${ts - gy - 2} h-8`, 'none', 2.6, SEPIA) + pth(`M${L1} ${f((gy + ts) / 2)} C${L1 + 8} 200 ${L1 - 4} 196 ${L1 - 14} 194`, 'none', 1.6, SEPIA);
  s += note(L1 - 4, 130, 'a finger deep:', 24, 'end') + note(L1 - 4, 158, 'hundreds', 24, 'end') + note(L1 - 4, 186, 'of years', 24, 'end');
  // ---- bare ground, in a storm ----
  const R0 = 314, R1 = 562, top = y => 212 + (y - R0) * .36;
  s += rainCloud4(392, 126, 118, 1);
  for (let i = 0; i < 9; i++) { const x = 346 + i * 18; s += ln(x, 156 + (i % 2) * 8, x - 8, 182 + (i % 2) * 8, '#4a6f8e', 2.2, { opacity: .75 }); }
  s += note(R1 - 6, 130, 'one storm', 24, 'end');
  const rv = 486, slope = `M${R0} ${top(R0)} L${rv} ${f(top(rv))}`;
  s += rct(R0, 300, R1 - R0, by - 300, '#a9a597', 2.2, SEPIA) + rct(R0, 300, R1 - R0, by - 300, 'url(#hatch)', 0, 'none', { opacity: .3 });
  s += pth(`${slope} L${rv} 300 L${R0} 300Z`, '#c79f66', 2.2, SEPIA);
  for (let i = 0; i < 9; i++) { const x = R0 + 10 + R() * (rv - R0 - 20); s += ell(x, f(top(x) + 14 + R() * (300 - top(x) - 20)), 3 + R() * 3, 2 + R() * 2, '#9e8a6e', 1, SEPIA); }
  // only scraps of topsoil left, washing off down the slope
  s += pth(`M${R0} ${f(top(R0))} L${rv} ${f(top(rv))} L${rv} ${f(top(rv) + 6)} L${R0 + 120} ${f(top(R0 + 120) + 5)} L${R0 + 60} ${f(top(R0 + 60) + 10)} L${R0} ${f(top(R0) + 14)}Z`, '#4e3420', 1.8, SEPIA);
  for (const x of [344, 410]) s += stump(x, top(x) + 2, 13);
  for (const [x0, x1] of [[330, 390], [380, 446], [430, 480]]) s += pth(`M${x0} ${f(top(x0) - 4)} Q${(x0 + x1) / 2} ${f(top((x0 + x1) / 2) - 10)} ${x1} ${f(top(x1) - 4)}`, 'none', 6, '#7a5634') + arrowHead(x1 + 4, top(x1) - 3, Math.atan(.36), 12, 3.4);
  // the brown river at the bottom, thick with it
  s += vigWater(rv, R1, top(rv) + 4, by, true).replace(/#949680/, '#8c6a46') + pth(`M${rv + 12} ${f(top(rv) + 26)} q14 -8 26 0 t26 0 M${rv + 20} ${f(top(rv) + 50)} q12 -8 24 0 q12 8 24 0`, 'none', 3, '#5e3e24', { opacity: .8 }) + rct(rv, f(top(rv) + 4), R1 - rv, f(by - top(rv) - 4), 'none', 2.2, SEPIA);
  s += note(163, 414, 'under trees', 24, 'middle') + note(437, 414, 'bare ground', 24, 'middle');
  return s + note(300, 462, 'Slow to make, quick to wash away.', 24, 'middle');
}
