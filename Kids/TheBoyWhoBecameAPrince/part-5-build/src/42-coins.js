/* =====================================================================
   PART FIVE: THE SECOND KING, GOING ON (pages 20 and 21)
   The raiders are paid in coins and swap them for grain at the store; then
   everyone uses coins, and a coin goes from hand to hand.
   ===================================================================== */

// The woman who mends the fence on page 21 (and fetches her grain on page
// 20): a long gown, a white kerchief, sleeves rolled up for work.
const TP_WOMAN = { H: 182, skin: TP_SKIN[1], hair: 'walnut', tunic: 'madder1', k: 'b', hose: 'walnut1', gown: true, kerchief: 'snow', trim: 'woad1', sleeves: 'rolled' };
// The baker: round and cheerful, in a white cap and apron.
const TP_BAKER = { H: 194, skin: TP_SKIN[0], hair: 'weld1', tunic: 'oat1', k: 'a', hose: 'woad1', apron: 'snow', cap: 'snow', sleeves: 'rolled' };

/* ---------- things ---------- */

// A coin held up in a hand, seen face on. Centre (x, y).
function tpCoinHeld(x, y, r = 8) {
  return circ(x, y, r, TP.snow[0], 2.4, TP.ink) + circ(x, y, r * .6, 'none', 1.4, TP.inkLight);
}
// A coin lying flat. Centre (x, y).
function tpCoinFlat(x, y, r = 10) {
  return ell(x, y, r, r * .38, TP.snow[0], 2, TP.ink);
}
// A trestle table, its top from x0 to x1 at y top, its feet at gy.
function tpTable(x0, x1, top, gy) {
  let s = '';
  for (const x of [x0 + 22, x1 - 22]) s += tpLimb(`M${x - 16} ${gy} L${x + 12} ${top + 10} M${x + 16} ${gy} L${x - 12} ${top + 10}`, 6, 'walnut');
  return s + tpShape(`M${x0} ${top} L${x1} ${top} L${x1} ${top + 12} L${x0} ${top + 12}Z`, 'walnut1', 'a', 3);
}
// The king's chest of coins, open, heaped with silver. Foot at (x, gy).
function tpChest(x, gy) {
  let s = tpShape(`M${x - 34} ${gy - 30} L${x - 40} ${gy - 66} L${x + 32} ${gy - 66} L${x + 30} ${gy - 30}Z`, 'walnut1', 'b', 3);
  for (const [dx, dy] of [[-18, -32], [-2, -36], [14, -32], [-10, -40], [6, -42]]) s += tpCoinFlat(x + dx, gy + dy, 10);
  s += tpShape(`M${x - 34} ${gy} L${x - 34} ${gy - 32} L${x + 34} ${gy - 32} L${x + 34} ${gy}Z`, 'walnut', 'a', 3);
  return s + tpLimb(`M${x - 34} ${gy - 16} L${x + 34} ${gy - 16}`, 3, 'weld') + tpShape(`M${x - 6} ${gy - 22} L${x + 6} ${gy - 22} L${x + 6} ${gy - 8} L${x - 6} ${gy - 8}Z`, 'weld', 'c', 2);
}
// A round loaf of bread, slashed across the top. Foot at (0,0), w wide.
function tpLoaf(w = 46) {
  const h = w * .56;
  return tpShape(`M${f(-w / 2)} 0 C${f(-w / 2)} ${f(-h * 1.3)} ${f(w / 2)} ${f(-h * 1.3)} ${f(w / 2)} 0Z`, 'weld', 'a', 3) +
    tpLine(`M${f(-w * .24)} ${f(-h * .5)} l${f(w * .12)} ${f(-h * .3)} M${f(-w * .02)} ${f(-h * .62)} l${f(w * .12)} ${f(-h * .3)} M${f(w * .2)} ${f(-h * .5)} l${f(w * .1)} ${f(-h * .26)}`, 2.2);
}
// Steam rising, in two curls. Foot at (x, y).
function tpSteam(x, y, k = 1) {
  return pth(`M${f(x)} ${f(y)} c${f(-10 * k)} ${f(-12 * k)} ${f(10 * k)} ${f(-22 * k)} 0 ${f(-34 * k)} c${f(-10 * k)} ${f(-12 * k)} ${f(10 * k)} ${f(-22 * k)} 0 ${f(-34 * k)}`, 'none', 4, TP.snow[0]) +
    pth(`M${f(x)} ${f(y)} c${f(-10 * k)} ${f(-12 * k)} ${f(10 * k)} ${f(-22 * k)} 0 ${f(-34 * k)} c${f(-10 * k)} ${f(-12 * k)} ${f(10 * k)} ${f(-22 * k)} 0 ${f(-34 * k)}`, 'none', 1.4, TP.inkLight, { 'stroke-dasharray': '3 5' });
}
// A woolly sheep, facing right. Foot at (x, gy).
function tpSheep(x, gy, k = 1, flip = false) {
  let s = tpLimb('M-14 -6 L-14 -26 M12 -6 L12 -26', 4, 'walnut');
  s += tpShape('M-30 -26 C-40 -30 -38 -50 -24 -52 C-20 -64 -2 -66 6 -56 C16 -64 32 -56 30 -44 C40 -38 36 -22 24 -22 C14 -14 -4 -14 -12 -20 C-22 -14 -34 -16 -30 -26Z', 'snow', 'a', 3);
  s += tpShape('M24 -50 C30 -60 46 -58 48 -48 C50 -40 42 -34 34 -36 C28 -38 24 -44 24 -50Z', 'walnut', 'c', 2.6) + circ(40, -48, 2, TP.snow[0], 0, 'none');
  return tpAt(x, gy, s, flip ? -1 : 1, k);
}
// A bread oven: a dome of clay on a stone base, a fire in its mouth.
// Foot at (x, gy).
function tpOven(x, gy) {
  let s = tpStones(x - 64, x + 64, gy - 40, gy) + tpLine(`M${x - 64} ${gy} L${x - 64} ${gy - 40} L${x + 64} ${gy - 40} L${x + 64} ${gy}`, 3);
  s += tpShape(`M${x - 58} ${gy - 40} C${x - 58} ${gy - 120} ${x + 58} ${gy - 120} ${x + 58} ${gy - 40}Z`, 'oat1', 'c', 3.4);
  s += tpShape(`M${x - 20} ${gy - 40} L${x - 20} ${gy - 58} A20 20 0 0 1 ${x + 20} ${gy - 58} L${x + 20} ${gy - 40}Z`, 'walnut', 'c', 3);
  return s + tpShape(`M${x - 14} ${gy - 42} C${x - 12} ${gy - 56} ${x - 4} ${gy - 52} ${x} ${gy - 66} C${x + 4} ${gy - 52} ${x + 12} ${gy - 56} ${x + 14} ${gy - 42}Z`, 'madder', 'c', 2) +
    tpShape(`M${x - 7} ${gy - 42} C${x - 6} ${gy - 50} ${x} ${gy - 48} ${x} ${gy - 56} C${x + 2} ${gy - 48} ${x + 6} ${gy - 50} ${x + 7} ${gy - 42}Z`, 'weld', 'c', 1.6);
}
// Where the near hand is, in the picture, for a person drawn with
// tpAt(x, gy, tpPerson(sp, o), face, k).
function tpHandAt(x, gy, k, sp, o, face = 1, which = 'near') {
  const [px, py] = tpBodyPoint(0, 0, k, sp, o, tpArms(sp, o.arms)[which].slice(2));
  return [x + face * px, gy + py];
}

/* ---------- page 20 ---------- */

/* ---------- page 21 ---------- */

