/* =====================================================================
   THE TURNIP FARM, continued: pages 3 and 4, and the farmer's night clock
   ===================================================================== */

/* ---------- page 3 ---------- */

// A hand up beside the eye, one finger reaching across to hold it open.
EXTRA_POSES.prop4 = ({ sx, sy, side, H, r, headCY }) => [[sx + side * H * .19, sy + H * .01], [side * r * 1.2, headCY - r * .02]];

/* ---------- the robbers, sitting ---------- */
// Someone sitting side on, knees towards dir (-1 left), one leg stretched out
// in front; only the legs are drawn here, the top half is person()'s. The
// ground at 0, the seat seatH above it.
let SULK_USES = 0;
function sulker4(sp, dir, seatH, o = {}) {
  const H = sp.H, r = sp.headR, shY = -H + r * 1.15 + r * .92 + H * .03, waistY = shY + H * sp.torso, lift = -seatH - waistY, legW = H * .09, id = 'sulk' + (++SULK_USES);
  const P = (x, y) => `${f(x * dir)} ${f(y)}`, foot = (x, y, a) => g(`translate(${f(x * dir)},${f(y)}) rotate(${f(a * dir)})`, ell(H * .03 * dir, 0, H * .062, H * .03, sp.shoes, 2.5));
  const K = 60 / 56 * seatH;
  let s = `<clipPath id="${id}"><rect x="${-H}" y="${f(-H * 1.6)}" width="${2 * H}" height="${f(H * 1.6 - seatH + 3)}"/></clipPath>`;
  // the far leg, stretched out; then the body; then the near leg, knee up
  let far = limb(`M${P(0, -seatH + 2)} L${P(64, -seatH * .82)} L${P(104, -10)}`, legW, sp.pants) + foot(108, -9, -34);
  let near = limb(`M${P(-4, -seatH + 4)} L${P(54, -seatH - 6)} L${P(58, -12)}`, legW, sp.pants) + foot(62, -6, 0);
  return (o.farCls ? `<g class="${o.farCls}">${far}</g>` : far) + s + `<g clip-path="url(#${id})">${g(`translate(0,${f(lift)})`, person(sp, o) + (o.over || ''))}</g>` + near;
}
// The basket they are sitting on, upside down. Its middle at 0, ground at 0.
function bushel4() {
  let s = pth('M-84 0 C-80 -30 -74 -46 -70 -56 L70 -56 C74 -46 80 -30 84 0Z', '#c49a5a', 2.4) + pth('M-84 0 C-80 -30 -74 -46 -70 -56 L70 -56 C74 -46 80 -30 84 0Z', 'url(#crossHatch)', 0, 'none', { opacity: .5 });
  return s + rct(-90, -10, 180, 12, '#b08048', 2.2, INK, { rx: 5 }) + pth('M-76 -32 Q0 -26 76 -32', 'none', 3, '#8d6432');
}

/* ---------- the farmer's night, as a clock (pages 3 and 7) ---------- */

/* ---------- page 4 ---------- */

// The marks of a rumbling tummy, as in a comic: two wobbly lines either side.
// sides: which ones to draw (-1 left, 1 right).
function rumbleMarks4(w, col = INK, sides = [-1, 1]) {
  let s = '';
  for (const k of sides) for (const [dx, h] of [[0, 1], [9, .62]]) s += pth(`M${f(k * (w + dx))} ${f(-11 * h)} q${f(k * 5)} ${f(3.6 * h)} 0 ${f(7.3 * h)} t0 ${f(7.3 * h)} t0 ${f(7.3 * h)}`, 'none', 2.6, col);
  return s;
}
// Arms that foldedArms() will cover, hands and all.
EXTRA_POSES.fold4 = ({ sx, sy, side, H }) => [[sx + side * H * .03, sy + H * .165], [side * H * .04, sy + H * .165]];
EXTRA_POSES.tummy4 = ({ sx, sy, side, H }) => [[sx + side * H * .1, sy + H * .13], [side * H * .06, sy + H * .2]];

