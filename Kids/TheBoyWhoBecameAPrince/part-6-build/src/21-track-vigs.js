/* =====================================================================
   PART SIX · the second pictures for pages 2 and 3: how the track works
   ===================================================================== */

// The slope drawn as a block of ground for the diagrams: its sloping face,
// the flat top it climbs to, and the near side cut through, so its slant
// shows. L long, wide either side of the tracks.
function slopeBlock6(P, L, wide = 2.4) {
  const top = slopePt6(0, L), back = top[2] + 2.6;
  const face = [slopePt6(-wide, 0), slopePt6(wide, 0), slopePt6(wide, L), slopePt6(-wide, L)];
  const flat = [[-wide, top[1], top[2]], [wide, top[1], top[2]], [wide, top[1], back], [-wide, top[1], back]];
  const side = [slopePt6(wide, 0), slopePt6(wide, L), [wide, top[1], back], [wide, 0, back], [wide, 0, 0]];
  const poly = (pts, col) => pth('M' + pts.map(p => { const q = P(p); return `${f(q[0])} ${f(q[1])}`; }).join(' L') + 'Z', col, 1.8, SEPIA);
  let s = poly(side, '#c9a978');
  s += hatchFill('M' + side.map(p => { const q = P(p); return `${f(q[0])} ${f(q[1])}`; }).join(' L') + 'Z', 'hatch', .3);
  s += poly(face, '#e4cf9f') + poly(flat, '#d9cf9a');
  return s;
}

// Beside page 2: "Two Carts, One Rope". The slope from the side, tipped a
// little towards us. One rope: from the top of the drum down the far track
// to the full cart at the bottom, and from under the drum down the near
// track to the empty cart at the top. Turn the wheel (clockwise, as we see
// it) and the drum winds in the top rope and lets out the other: the full
// cart comes up, the empty one goes down.
function p6Vig2() {
  let s = vigSheet('Two Carts, One Rope', 602, 30);
  const L = 11, D = drumAt6(L);
  const P = cam6([15.5, D[1] + 3.4, 3.6], [0, 3.3, 6.3], 580, 292, 272);
  const q = p => P(p);
  s += slopeBlock6(P, L);
  s += inclineModel6(P, L, { carts: [.9, L - 2.4], full: 'L' });
  // the wheel turns clockwise as we see it: the top of the drum moves
  // uphill, winding in the rope to the full cart
  const W = [INC6.wheelX, D[1], D[2]], w = q(W), wr = INC6.wheelR * P.px(W);
  s += arcArrow(w[0], w[1], wr + 14, 196, 292, 3);
  // the full cart comes up the far track, the empty one goes down the near
  // one: an arrow beside each, along its track
  const along = (X, s0, s1, dy) => { const a = q(slopePt6(X, s0)), b = q(slopePt6(X, s1)); return arrow(a[0], a[1] + dy, b[0], b[1] + dy, 3); };
  const up = q(slopePt6(-2.2, 3.4)), down = q(slopePt6(2.2, L - 4.4));
  s += along(-2.2, 2.2, 4.8, -20) + note(up[0] - 10, up[1] - 34, 'up', 26, 'middle');
  s += along(2.2, L - 3.2, L - 5.8, 22) + note(down[0] + 6, down[1] + 64, 'down', 26, 'middle');
  // labels
  const coil = q([-.4, D[1] + INC6.drumR + .05, D[2]]);
  s += ln(coil[0] - 4, coil[1] - 2, 300, 122, SEPIA, 1.2) + note(294, 128, 'one rope round the drum', 24, 'end');
  // the wheel's label above it, to the right of the arrow, with a short
  // leader down to its rim
  const rim = [w[0] + wr * Math.cos(-Math.PI / 6), w[1] + wr * Math.sin(-Math.PI / 6)];
  s += ln(rim[0] + 2, rim[1] - 3, rim[0] + 4, 114, SEPIA, 1.2) + note(574, 106, 'the winding wheel', 24, 'end');
  s += note(300, 472, 'Wind one way: one cart up, one cart down.', 24, 'middle');
  return s;
}

// Beside page 3: "The Carts Balance". A see-saw with an empty cart on each
// end, level, and a sack of grain on the left one: a woodcutter's hand lifts
// that end easily. The empty carts weigh the same, so they cancel out, and
// only the grain has to be lifted, as on Part One's "Pull four, lift one".
// The caption says so; the story already says "like a see-saw".
function p6Vig3() {
  let s = vigSheet('The Carts Balance', 603, 30);
  const cx = 330, by = 300, gy = 384;  // the beam's middle, the ground
  // the stand: a stout wooden wedge on the ground
  const stand = `M${cx - 44} ${gy} L${cx} ${by + 9} L${cx + 44} ${gy}Z`;
  s += ln(60, gy, 560, gy, SEPIA, 2) + pth(stand, '#b9895a', 2, SEPIA) + hatchFill(stand, 'hatch', .3);
  // the beam, level, with a little cart on each end, the same size and the
  // same wood
  s += rct(cx - 236, by - 9, 472, 18, '#d9b27a', 2, SEPIA, { rx: 3 }) + hatchFill(`M${cx - 236} ${by - 9} h472 v18 h-472Z`, 'hatch', .22);
  const cartAt = x => {
    const y0 = by - 9;
    let c = rct(x - 62, y0 - 58, 124, 44, '#8a6038', 2, SEPIA, { rx: 3 }) + rct(x - 62, y0 - 58, 124, 8, '#a8783e', 1.4, SEPIA) + hatchFill(`M${x - 62} ${y0 - 50} h124 v36 h-124Z`, 'hatch', .3);
    for (const dx of [-36, 36]) c += circ(x + dx, y0 - 12, 12, '#5a4a3a', 2, SEPIA) + circ(x + dx, y0 - 12, 4, '#8a7a6a', 1.2, SEPIA);
    return c;
  };
  const xL = cx - 168, xR = cx + 168;
  // the sack of grain in the left cart, then the carts in front of it
  s += g(`translate(${xL},${by - 52}) scale(1.1)`, grainSack(64, 74, '#dcc79c', 'sheaf'));
  s += cartAt(xL) + cartAt(xR) + circ(cx, by, 7, '#7a5a3a', 1.6, SEPIA);
  // the woodcutter's hand under the left end, lifting it easily: a sleeve,
  // the hand flat under the beam, and an arrow up
  const hx = cx - 214, hy = by + 10;
  s += pth(`M${hx - 66} ${hy + 76} L${hx - 30} ${hy + 22} L${hx - 4} ${hy + 40} L${hx - 40} ${hy + 92}Z`, '#7a6a52', 2, SEPIA);
  s += pth(`M${hx - 30} ${hy + 22} C${hx - 26} ${hy + 8} ${hx - 14} ${hy} ${hx + 2} ${hy} L${hx + 30} ${hy} C${hx + 38} ${hy + 2} ${hx + 36} ${hy + 12} ${hx + 26} ${hy + 13} L${hx + 6} ${hy + 15} C${hx + 4} ${hy + 26} ${hx} ${hy + 34} ${hx - 4} ${hy + 40}Z`, '#e8c49a', 2, SEPIA);
  s += arrow(hx - 44, hy + 30, hx - 44, hy - 18, 3);
  // the label under the beam; the hand and its arrow show the lift
  s += note(cx, 428, 'the two empty carts weigh the same', 24, 'middle');
  s += note(300, 474, 'The empty carts cancel out, so you only lift the grain.', 24, 'middle');
  return s;
}
