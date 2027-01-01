/* =====================================================================
   PART FIVE: THE SECOND KING, GOING ON (pages 18 and 19)
   Silver found deep in the quarry, and the smiths who make it into the
   kingdom's first coins.
   ===================================================================== */

// Fed all year now, the raiders are no longer thin, though they still
// wear their furs and their old ragged tunics.
const TP_DIGGERS = TP_RAIDERS.map(sp => Object.assign({}, sp, { thin: false }));
// The smiths: leather aprons and rolled-up sleeves. One works the bellows,
// the other (older, with a long grey beard) the hammer.
const TP_SMITHS = [
  { H: 204, skin: TP_SKIN[2], hair: 'walnut', beard: 'short', tunic: 'woad1', k: 'a', hose: 'walnut', sleeves: 'rolled', apron: 'walnut' },
  { H: 212, skin: TP_SKIN[0], hair: 'snow1', beard: 'long', tunic: 'sage1', k: 'b', hose: 'oat1', sleeves: 'rolled', apron: 'walnut1', cap: 'madder' }
];

/* ---------- tools, rock and silver ---------- */

// A four-pointed sparkle, for something that glitters. Centre (x, y).
function tpSpark(x, y, r, dye = 'snow') {
  const q = r * .28;
  return tpShape(`M${f(x)} ${f(y - r)} L${f(x + q)} ${f(y - q)} L${f(x + r)} ${f(y)} L${f(x + q)} ${f(y + q)} L${f(x)} ${f(y + r)} L${f(x - q)} ${f(y + q)} L${f(x - r)} ${f(y)} L${f(x - q)} ${f(y - q)}Z`, dye, 'c', 1.8);
}
// A rough lump of rock. Centre (x, y), w wide.
function tpRock(x, y, w, dye = 'oat1', k = 'b') {
  const h = w * .7;
  return tpShape(`M${f(x - w / 2)} ${f(y + h / 2)} L${f(x - w * .44)} ${f(y - h * .1)} L${f(x - w * .16)} ${f(y - h / 2)} L${f(x + w * .3)} ${f(y - h * .42)} L${f(x + w / 2)} ${f(y + h * .04)} L${f(x + w * .44)} ${f(y + h / 2)}Z`, dye, k, 2.6);
}
// A lump of ore: rock with streaks of silver in it. Centre (0,0), w wide.
function tpOre(w = 44) {
  const k = w / 44, P = pts => 'M' + pts.map(([x, y]) => `${f(x * k)} ${f(y * k)}`).join(' L') + 'Z';
  return tpShape(P([[-22, 8], [-18, -10], [-6, -18], [10, -16], [22, -4], [18, 12], [-6, 16]]), 'walnut1', 'b', 3) +
    tpShape(P([[-15, 2], [-3, -12], [7, -10], [-7, 6]]), 'snow', 'c', 2) + tpShape(P([[3, 8], [13, -2], [16, 3], [8, 11]]), 'snow', 'c', 2);
}

/* ---------- page 18 ---------- */

/* ---------- page 19 ---------- */

// A silver coin with the second king's head on it, in profile, crowned
// with his little towers. Centre (0,0), radius r.
const TP_KING2_SILVER = Object.assign({}, TP_KING2, { skin: TP.snow[1], hair: 'woad1', crownDye: 'snow' });
function tpCoin(r) {
  let s = circ(0, 0, r, tpFill('snow', 'c'), 3, TP.ink) + circ(0, 0, r * .84, 'none', 1.8, TP.inkLight, { 'stroke-dasharray': '2 4' });
  // his head and shoulders, cut off along the bottom, as on a coin
  const bust = tpShape('M-30 50 C-30 30 -14 22 0 22 C14 22 30 30 32 50Z', 'woad1', 'b', 3) + tpHead(TP_KING2_SILVER, 0, 0, 24, { mouth: 'smile' });
  return s + g(`translate(${f(-r * .06)},${f(r * .02)}) scale(${f(r / 64)})`, bust);
}
// A round basket, woven. Foot at (0,0), w wide.
function tpBasket(w = 90) {
  const h = w * .5;
  let s = tpShape(`M${f(-w / 2)} ${f(-h)} L${f(w / 2)} ${f(-h)} L${f(w * .4)} 0 L${f(-w * .4)} 0Z`, 'walnut1', 'c', 3);
  for (let i = 1; i < 4; i++) s += tpLine(`M${f(-w / 2 + w * .025 * i)} ${f(-h + h * i / 4)} L${f(w / 2 - w * .025 * i)} ${f(-h + h * i / 4)}`, 1.6);
  return s + tpLimb(`M${f(-w / 2 - 2)} ${f(-h)} L${f(w / 2 + 2)} ${f(-h)}`, 5, 'walnut');
}

/* ---------- the second pictures for pages 18 and 19 ---------- */

// Silver, in ink: a pale grey that shines.
const P5_SILVER = '#e6ebee';
// A little glint of silver: a white four-pointed star.
function p5Glint(x, y, r) { return star4(x, y, r, '#ffffff', { stroke: SEPIA, 'stroke-width': 1.2 }); }

// A coin in ink, with the second king's head on it: crowned with little
// towers, and his square beard. Centre (x, y), radius r.
function p5InkCoin(x, y, r) {
  const k = r / 24;
  let s = circ(0, 0, 24, P5_SILVER, 1.8, SEPIA) + circ(0, 0, 19.5, 'none', 1, SEPIA, { 'stroke-dasharray': '2 3', opacity: .7 });
  s += pth('M-12 18 C-12 10 -6 7 0 7 C6 7 12 10 12 18', '#c9d2d8', 1.2, SEPIA);
  s += circ(0, -1, 8, '#f3efe6', 1.4, SEPIA) + pth('M7.6 -3 L10.6 0 L7.8 1', '#f3efe6', 1.2, SEPIA) + circ(3.4, -2.6, 1, SEPIA, 0, 'none');
  s += pth('M-2 2 L-2 9 L6 9 L7 3 C4 5 1 5 -2 2Z', '#b8c2c9', 1.1, SEPIA);
  s += pth('M-8 -6 L8 -7 L8 -9 L-8 -8Z M-7 -8 L-7 -13 L-4 -13 L-4 -8 M-1.5 -8.5 L-1.5 -14 L1.5 -14 L1.5 -8.5 M4 -9 L4 -13.5 L7 -13.5 L7 -9', '#ffffff', 1.1, SEPIA);
  return g(`translate(${f(x)},${f(y)}) scale(${f(k)})`, s);
}
