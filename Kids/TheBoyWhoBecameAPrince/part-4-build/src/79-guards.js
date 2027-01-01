/* =====================================================================
   PART FOUR · the king's two guards
   They ride with the carriage, and stand one on each side of the robbers
   while the king tells them the law (page 3). They are the same two who
   keep the palace door in Part Three. They never do anything fiercer than
   thump the ground with their halberds.
   ===================================================================== */
const GUARDS_P4 = [Object.assign({}, GUARD, { hat: null }), Object.assign({}, GUARD, { hat: null, beard: false, hair: '#8a5a32' })];
// A round steel helmet with a brim and a short red plume, for a head of size
// r with its middle at (0, cy).
function helmetP4(cy, r) {
  const y = cy - r * .36;
  return pth(`M${f(-r * .12)} ${f(y - r * 1.02)} C${f(-r * .5)} ${f(y - r * 1.9)} ${f(r * .5)} ${f(y - r * 2)} ${f(r * .7)} ${f(y - r * 1.3)} C${f(r * .4)} ${f(y - r * 1.46)} ${f(r * .2)} ${f(y - r * 1.3)} ${f(r * .12)} ${f(y - r * 1.02)}Z`, '#b3262c', 1.8) +
    pth(`M${f(-r * 1.04)} ${f(y)} C${f(-r * 1.06)} ${f(y - r * 1.36)} ${f(r * 1.06)} ${f(y - r * 1.36)} ${f(r * 1.04)} ${f(y)}Z`, '#b9c1c8', 2.2) + pth(`M0 ${f(y - r * 1.02)} L0 ${f(y)}`, 'none', 1.6, '#7f8890') +
    pth(`M${f(-r * .7)} ${f(y - r * .3)} C${f(-r * .68)} ${f(y - r * .66)} ${f(-r * .46)} ${f(y - r * .84)} ${f(-r * .26)} ${f(y - r * .9)}`, 'none', 2.6, '#e9eef1') +
    rct(-r * 1.28, y - r * .1, r * 2.56, r * .24, '#9aa3aa', 2, INK, { rx: 2.6 });
}
// The king's crown, sewn in gold on the front of their coats.
const crownBadgeP4 = (x, y) => g(`translate(${x},${f(y)})`, pth('M-11 7 L-13 -6 L-6 0 L0 -10 L6 0 L13 -6 L11 7Z', GOLD, 1.5));
// An arm holding an upright pole at chest height: [elbow, hand].
EXTRA_POSES.poleP4 = ({ sx, sy, side, H }) => [[sx + side * H * .075, sy + H * .15], [sx + side * H * .115, sy + H * .02]];
// One guard, his feet at (0,0), 276 tall: n says which. side is the hand that
// holds his halberd (-1 is on our left). name, if there is one, names the
// halberd, so that it can be lifted and thumped down in his fist.
function guardP4(n, side, face, name) {
  const sp = GUARDS_P4[n], [hx, hy] = armAt(sp, 'poleP4', side)[1], arms = { L: side < 0 ? 'poleP4' : 'down', R: side < 0 ? 'down' : 'poleP4' };
  // his halberd, its foot on the ground
  const pole = ln(0, 0, 0, -322, '#6b4a2e', 6) + ln(0, -2, 0, -320, '#a07a4a', 3) +
    g('translate(0,-172)', pth('M0 -150 L-4 -176 L0 -190 L4 -176Z', '#c2c9ce', 1.4) + pth('M2 -150 L26 -164 Q34 -146 26 -128 L2 -134Z', '#c2c9ce', 1.6) + pth('M-2 -144 L-16 -150 L-2 -136Z', '#c2c9ce', 1.2));
  const cy = -sp.H + sp.headR * 1.15;
  return person(sp, { face: Object.assign({ eyes: 'open', brows: 'normal', mouth: 'flat' }, face), arms }) + helmetP4(cy, sp.headR) + crownBadgeP4(0, cy + sp.headR * 2.9) +
    g(`translate(${f(hx)},0)`, name ? partN02(name, pole) : pole) +
    circ(hx, hy, sp.H * .04, sp.skin, 2.2) + pth(`M${f(hx - 5)} ${f(hy - 4)} h9 M${f(hx - 5)} ${f(hy)} h10 M${f(hx - 5)} ${f(hy + 4)} h9`, 'none', 1.3);
}
// Both halberds of page 3, lifted up and brought down together: lift is 0 to 1.
function thumpN03(part, lift) { for (const k of ['poleAN03', 'poleBN03']) moveN02(part, k, `translate(0,${f(-lift * 26)})`); }
