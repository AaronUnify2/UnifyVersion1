/* =====================================================================
   PART FIVE: THE SECOND KING, ENDING (pages 24 and 25)
   The raiders settle outside the walls and the first lords and ladies are
   given their lands; then the quarry, emptied at last, fills with rain
   and springs until it becomes the Great Lake.
   ===================================================================== */

// The first lady: a raider from the hills, still in her furs, in a long
// gown now, with her own flag.
const TP_LADY1 = { H: 184, skin: TP_SKIN[2], hair: 'walnut', hairStyle: 'shaggy', tunic: 'woad1', k: 'b', hose: 'walnut', fur: 'walnut1', gown: true, trim: 'weld' };

/* ---------- things ---------- */

// A little flag on a staff, the kind the king gives with a piece of land.
// The hand holds the staff at (0,0); the swallow-tailed flag flies at the
// top, out to the left (dir -1) or the right (dir 1), with a mark on it:
// 'sheaf' (corn), 'fish' or 'star'.
function tpFlag(dye, mark, dir = -1) {
  const top = -96, d = dir;
  let pen = tpShape(`M0 ${top} L${d * 70} ${top + 4} L${d * 54} ${top + 19} L${d * 70} ${top + 34} L0 ${top + 34}Z`, dye, 'b', 2.8);
  const mx = d * 26, my = top + 17;
  if (mark === 'sheaf') pen += g(`translate(${mx},${my}) scale(.42)`, tpMotif('sheaf', 0));
  else if (mark === 'fish') pen += tpShape(`M${mx - 13} ${my} C${mx - 6} ${my - 9} ${mx + 6} ${my - 9} ${mx + 11} ${my} C${mx + 6} ${my + 9} ${mx - 6} ${my + 9} ${mx - 13} ${my}Z M${mx + 11} ${my} L${mx + 18} ${my - 6} L${mx + 18} ${my + 6}Z`, 'snow', 'c', 1.6);
  else pen += tpSpark(mx, my, 11, 'weld');
  return `<g class="${d < 0 ? 'penL' : 'penR'}">${pen}</g>` + tpLimb(`M0 38 L0 ${top - 6}`, 4.4, 'walnut1') + circ(0, top - 9, 5, TP.weld[0], 2.2, TP.ink);
}
// A field on a hillside, in furrows. pts: its four corners, in order
// round the edge; the furrows run from the first side to the third.
function tpField(pts, dye, k = 'a', rows = 4) {
  const [a, b, c, d] = pts, L = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  let s = tpShape(`M${pts.map(p => f(p[0]) + ' ' + f(p[1])).join(' L')}Z`, dye, k, 2.4);
  for (let i = 1; i < rows; i++) {
    const p = L(a, d, i / rows), q = L(b, c, i / rows);
    s += pth(`M${f(p[0])} ${f(p[1])} L${f(q[0])} ${f(q[1])}`, 'none', 1.6, TP.inkLight);
  }
  return s;
}
// The walled town far off, the way page 15 drew it close up: two stretches
// of wall, the gatehouse between them with its gate open, and roofs
// peeping over. Foot of the gate at (x, gy); k: its size.
function tpTownFar(x, gy, k) {
  let s = '';
  for (const [cx, flip] of [[-420, false], [-250, true], [260, false], [430, true]]) s += tpCottage(cx, -170, { flip, smoke: cx === -250 || cx === 430 });
  s += tpShape('M-110 -170 L-110 -300 L-30 -360 L50 -300 L50 -170Z', 'walnut', 'a', 3.4);
  s += tpWall(-560, -160, -200, 0) + tpWall(160, 560, -200, 0) + tpTower(-160, 160, -290, 0, [-110, 110]);
  s += tpShape('M-56 0 L-56 -104 A56 56 0 0 1 56 -104 L56 0Z', 'sage', 'b', 3.8);
  s += tpLimb('M0 -290 L0 -380', 6, 'walnut') + tpShape('M0 -380 L-90 -370 L-70 -352 L-90 -334 L0 -340Z', 'madder', 'b', 3);
  return g(`translate(${f(x)},${f(gy)}) scale(${f(k)})`, s);
}

/* ---------- page 24 ---------- */

/* ---------- page 25 ---------- */

