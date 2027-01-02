/* =====================================================================
   PART FIVE: THE SECOND KING (pages 9 to 25, drawn two at a time)
   He builds the walls, then makes the deal. Tall, with a square red beard
   and his father's gold crown; madder red.
   ===================================================================== */

const TP_KING2 = { H: 226, skin: TP_SKIN[1], hair: 'madder1', beard: 'square', crown: 'gold', tunic: 'madder', k: 'a', trim: 'weld', hose: 'walnut' };
// The same king at other ages: when his father hands him the crown, with no
// beard at all; newly king, with the start of one; going grey; and old, when
// he hands the crown on in his turn.
const TP_KING2_BOY = Object.assign({}, TP_KING2, { H: 206, beard: null, thin: true });
const TP_KING2_NEW = Object.assign({}, TP_KING2, { H: 218, beard: 'short' });
const TP_KING2_GREY = Object.assign({}, TP_KING2, { hair: 'slate1' });
const TP_KING2_OLD = Object.assign({}, TP_KING2, { hair: 'snow1' });

/* ---------- walls, towers and the gate ---------- */

// A stretch of wall from x0 to x1, its walkway at top and its foot at gy,
// with merlons (the teeth along the top) unless o.merlons is false.
function tpWall(x0, x1, top, gy, o = {}) {
  const mw = o.mw || 40, gw = o.gw || 26, mh = o.mh || 32;
  let s = tpStones(x0, x1, top, gy);
  let edge = `M${x0} ${gy} L${x0} ${top}`;
  if (o.merlons !== false) {
    for (let x = x0; x < x1 - 4; x += mw + gw) {
      const b = Math.min(x + mw, x1);
      s += tpShape(`M${x} ${top} L${x} ${top - mh} L${b} ${top - mh} L${b} ${top}Z`, (x / (mw + gw)) % 2 ? 'oat' : 'oat1', 'b', 0.01);
      edge += ` L${x} ${top - mh} L${b} ${top - mh} L${b} ${top}`;
      if (b + gw < x1) edge += ` L${b + gw} ${top}`;
    }
  }
  edge += ` L${x1} ${top} L${x1} ${gy}`;
  return s + tpLine(edge, 3.8);
}
// A tower: taller than the wall, with bigger merlons and arrow slits
// (slits: their x positions; the middle, if not given).
function tpTower(x0, x1, top, gy, slits) {
  const w = x1 - x0, n = Math.max(3, Math.round(w / 70)), mw = (w - (n - 1) * 18) / n;
  let s = tpWall(x0, x1, top, gy, { mw, gw: 18, mh: 34 });
  for (const cx of slits || [(x0 + x1) / 2]) s += tpShape(`M${cx - 6} ${top + 46} L${cx - 6} ${top + 96} L${cx + 6} ${top + 96} L${cx + 6} ${top + 46}Z`, 'walnut', 'c', 2.4);
  return s;
}
// Tools for the deal, each standing with its foot at (0,0): a spade, a
// hammer and a bucket.
function tpSpade() {
  return tpLimb('M0 -60 L0 -150', 4, 'walnut1') + tpLimb('M-12 -150 L12 -150', 4, 'walnut1') +
    tpShape('M-15 -60 L15 -60 L13 -12 Q0 4 -13 -12Z', 'snow1', 'c', 3);
}
function tpBucket() {
  return tpShape('M-24 -48 L24 -48 L18 0 L-18 0Z', 'walnut1', 'c', 3) + tpLine('M-22 -34 L22 -34', 2) + tpLine('M-20 -14 L20 -14', 2) +
    pth('M-22 -48 Q0 -80 22 -48', 'none', 3, TP.ink);
}
// Little stars of a bump on the nose.
function tpBonk(x, y) {
  let s = '';
  for (const [dx, dy, r] of [[0, 0, 9], [16, 16, 7], [-4, -18, 6]]) {
    let d = '';
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4 - Math.PI / 2, rr = i % 2 ? r * .45 : r;
      d += `${i ? 'L' : 'M'}${f(x + dx + Math.cos(a) * rr)} ${f(y + dy + Math.sin(a) * rr)} `;
    }
    s += tpShape(d + 'Z', 'weld', 'c', 1.8);
  }
  return s;
}

/* ---------- page 9 ---------- */

// A little person in ink, for the second pictures. Feet at (x, gy), h
// tall, facing right (o.flip: left). o.tunic, o.fur (a cape), o.helmet,
// o.spear, o.spade, o.pick, o.give (the near hand held out in front).
function p5InkPerson(x, gy, h, o = {}) {
  const r = h * .13, hy = -h + r, sh = -h + r * 2.2, hip = -h * .42;
  let s = '';
  s += pth(`M-${f(h * .05)} ${f(hip)} L-${f(h * .08)} 0 M${f(h * .05)} ${f(hip)} L${f(h * .08)} 0`, 'none', 2.6, SEPIA);
  s += pth(`M-${f(h * .13)} ${f(sh)} L${f(h * .13)} ${f(sh)} L${f(h * .16)} ${f(hip + 4)} L-${f(h * .16)} ${f(hip + 4)}Z`, o.tunic || '#c9b48a', 1.6, SEPIA);
  if (o.fur) s += pth(`M-${f(h * .17)} ${f(sh - 2)} L${f(h * .15)} ${f(sh - 2)} L${f(h * .1)} ${f(sh + h * .14)} L${f(h * .02)} ${f(sh + h * .1)} L-${f(h * .06)} ${f(sh + h * .15)} L-${f(h * .14)} ${f(sh + h * .1)}Z`, o.fur, 1.4, SEPIA);
  s += circ(0, hy, r, '#e8c9a0', 1.6, SEPIA) + circ(r * .45, hy - r * .1, 1.6, SEPIA, 0, 'none');
  if (o.helmet) s += pth(`M-${f(r * 1.05)} ${f(hy - r * .1)} Q0 ${f(hy - r * 1.7)} ${f(r * 1.05)} ${f(hy - r * .1)}Z`, '#b8bec4', 1.4, SEPIA);
  if (o.pick) {
    // both hands on a pick, swung back over the shoulder
    s += ln(h * .02, sh + 6, -h * .02, sh - h * .06, SEPIA, 2.4);
    s += ln(-h * .02, sh - h * .06, -h * .3, sh - h * .44, '#8a6038', 2.6) + pth(`M${f(-h * .48)} ${f(sh - h * .3)} Q${f(-h * .3)} ${f(sh - h * .52)} ${f(-h * .1)} ${f(sh - h * .56)}`, 'none', 3, '#9aa3a9');
  } else if (o.spear) s += ln(h * .2, sh - h * .3, h * .2, 0, '#8a6038', 2.2) + pth(`M${f(h * .2 - 4)} ${f(sh - h * .3)} L${f(h * .2)} ${f(sh - h * .3 - 12)} L${f(h * .2 + 4)} ${f(sh - h * .3)}Z`, '#b8bec4', 1.2, SEPIA) + ln(h * .02, sh + 6, h * .2, sh + h * .14, SEPIA, 2.4);
  else if (o.spade) {
    // both hands on the spade, its blade in the ground ahead
    s += ln(h * .02, sh + 6, h * .5, sh + h * .2, SEPIA, 2.4);
    s += ln(h * .3, sh - 2, h * .78, h * .16, '#8a6038', 2.6) + pth(`M${f(h * .7)} ${f(h * .06)} L${f(h * .9)} ${f(h * .02)} L${f(h * .88)} ${f(h * .28)} Z`, '#b8bec4', 1.4, SEPIA);
  } else if (o.give) s += ln(h * .02, sh + 6, h * .3, sh + h * .1, SEPIA, 2.4);
  else s += ln(0, sh + 6, h * .06, hip + 2, SEPIA, 2.4);
  return g(`translate(${f(x)},${f(gy)}) scale(${o.flip ? -1 : 1},1)`, s);
}

/* ---------- page 15 ---------- */

