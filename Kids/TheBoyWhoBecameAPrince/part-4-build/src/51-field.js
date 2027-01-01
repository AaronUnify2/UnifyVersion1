/* =====================================================================
   THE MUDDY FIELD · page 15, the first level line; page 16, the rain
   ===================================================================== */

/* ---------- a hillside, cut in half ----------
   The ground seen from the side, falling from (x0, y0) on the left to
   (x1, y1) on the right, down to the line gy. ditches: where each one is,
   measured along x; w: half as wide as a ditch; deep: how deep it is. Each
   has the soil that came out of it heaped in a bank on its downhill side,
   just as high as its uphill edge. Gives { ground, pools, banks, at, level }: the
   outline of the ground, the water each ditch holds when full, its bank, how high the
   slope is at x, and how high each ditch's level line is. */
function cutHill4(x0, y0, x1, y1, gy, ditches, w, deep) {
  const at = x => y0 + (y1 - y0) * (x - x0) / (x1 - x0), level = [], pools = [], banks = [];
  let d = `M${x0} ${gy} L${x0} ${y0}`;
  for (const x of ditches) {
    const u = at(x - w); level.push(u);
    const rise = `C${f(x + w * .25)} ${f(u + deep)} ${f(x + w * .42)} ${f(u + deep * .6)} ${f(x + w * .66)} ${f(u + deep * .18)}`, crest = `C${f(x + w * .8)} ${f(u - deep * .06)} ${f(x + w * .98)} ${f(u - 8)} ${f(x + w * 1.22)} ${f(u - 8)} C${f(x + w * 1.62)} ${f(u - 8)} ${f(x + w * 1.8)} ${f(at(x + w * 1.8) - deep * .3)} ${f(x + w * 2.5)} ${f(at(x + w * 2.5))}`;
    d += ` L${f(x - w)} ${f(u)} C${f(x - w * .78)} ${f(u + deep * .7)} ${f(x - w * .62)} ${f(u + deep)} ${f(x - w * .2)} ${f(u + deep)} ${rise} ${crest}`;
    // the soil that was dug out, lying on what used to be the ground
    banks.push(`M${f(x + w * .46)} ${f(at(x + w * .46))} L${f(x + w * .66)} ${f(u + deep * .18)} ${crest}Z`);
    pools.push(`M${f(x - w * .98)} ${f(u + 3)} C${f(x - w * .78)} ${f(u + deep * .7)} ${f(x - w * .62)} ${f(u + deep)} ${f(x - w * .2)} ${f(u + deep)} ${rise} L${f(x + w * .77)} ${f(u + 3)}Z`);
  }
  return { ground: d + ` L${x1} ${y1} L${x1} ${gy}Z`, pools, banks, at, level };
}
const SOIL4 = '#dcc095';

/* ---------- page 15 ---------- */
// An arm held down and out, with a stick in its hand; and one held out flat,
// as level as a tabletop.
EXTRA_POSES.scratchLine4 = ({ sx, sy, side, H }) => [[sx + side * H * .1, sy + H * .13], [sx + side * H * .25, sy + H * .17]];
EXTRA_POSES.flat4 = ({ sx, sy, side, H }) => [[sx + side * H * .13, sy + H * .07], [sx + side * H * .27, sy + H * .075]];
EXTRA_POSES.digL4 = ({ sx, sy, side, H }) => [[sx + side * H * .06, sy + H * .13], [side * H * .05, sy + H * .1]];
EXTRA_POSES.digR4 = ({ sx, sy, side, H }) => [[sx + side * H * .07, sy + H * .15], [side * H * .13, sy + H * .22]];
// What he is remembering: one of his books, open at a drawing of a ditch
// across a hill, in a round gold frame.
function bookMemory4(x, y, R) {
  let s = rct(-R, -R, R * 2, R * 2, '#cfb98c', 0, 'none') + circ(0, -R * .2, R * 1.1, '#e9dab2', 0, 'none');
  s += g(`translate(0,${f(R * .12)})`, openBook(R * .9, '#2f6b4a'));
  const k = R / 100;
  s += g(`translate(${f(47 * k)},${f(9 * k)}) scale(${f(k * .92)})`, rct(-37, -25, 74, 53, '#fbf3dc', 0, 'none') + pth('M-35 -20 L-14 -12 C-10 8 0 8 4 -8 Q11 -16 19 -8 L35 12 L35 27 L-35 27Z', SOIL4, 2, SEPIA) + ln(-30, -13, 26, -13, '#4a6f8e', 2.4, { 'stroke-dasharray': '6 4' }));
  return g(`translate(${x},${y})`, `<clipPath id="mem415"><circle cx="0" cy="0" r="${R}"/></clipPath><g clip-path="url(#mem415)">${s}</g>` + circ(0, 0, R + 4, 'none', 9, GOLD) + circ(0, 0, R + 9, 'none', 1.8, INK) + circ(0, 0, R - 1, 'none', 1.8, INK));
}

// Page 15, beside the words: a swale, cut in half. The ditch, with the soil
// from it heaped in a bank on the downhill side, and a dashed line from one
// edge to the other to show that it is level: so level that a little table
// stands straight on it.
function p4Vig15() {
  let s = vigSheet('A Swale, Cut in Half', 415, 32);
  const X = 236, W = 80, C = cutHill4(38, 158, 562, 378, 466, [X], W, 78), u = C.level[0];
  s += pth(C.ground, SOIL4, 2.6, SEPIA) + hatchFill(C.ground, 'crossHatch', .16) + pth(C.banks[0], '#b98f5e', 2.2, SEPIA);
  // the level line, and the table on it
  s += ln(112, u, 404, u, '#4a6f8e', 3.6, { 'stroke-dasharray': '11 8' }) + note(420, u + 2, 'level', 28);
  s += g(`translate(${X - 8},${f(u - 2)})`, rct(-46, -46, 92, 9, '#b0743c', 2.2, SEPIA) + [-38, 32].map(x => rct(x, -37, 6, 36, '#9a6232', 2, SEPIA)).join('') + circ(16, -56, 9.5, '#c8392f', 1.8, SEPIA) + pth('M16 -65 q1 -5 5 -6', 'none', 1.8, SEPIA) + pth('M-28 -46 L-30 -62 H-14 L-16 -46Z', '#fffaf0', 1.8, SEPIA));
  // the names of things
  s += note(X - 18, u + 118, 'the ditch', 28, 'middle') + ln(X - 18, u + 94, X - 16, u + 56, SEPIA, 2);
  s += note(438, u + 48, 'the bank', 28) + ln(432, u + 38, X + W * 1.75, u + 24, SEPIA, 2);
  s += g(`rotate(${f(Math.atan2(220, 524) * 180 / Math.PI)} 470 414)`, straightArrow4(404, 414, 552, 414, 8)) + note(392, 432, 'downhill', 28, 'end');
  return s;
}
