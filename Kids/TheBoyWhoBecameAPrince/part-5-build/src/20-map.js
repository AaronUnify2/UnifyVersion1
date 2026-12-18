/* =====================================================================
   THE KINGDOM MAP, GROWING: one flat map, seen from above and laid out
   like Part Two's (the same places in the same spots: the mountain in the
   north, the river running north and away west to the sea, the forest in
   the west, the hills in the south). It is drawn in stages as the king's
   tale goes on. On each page the new part is in colour and everything
   that was already there is in faded brown ink, so the still picture says
   what changed.
     stage 0, page 3:  the land: the river, the springs in the southern
                       hills, the mountain, the forest, a few huts
     stage 1, page 5:  the first store by the river, hungry huts on every
                       hill with an arrow to the store, a notch of a quarry
     stage 2, page 12: the walls round the town, farms all round them,
                       and the first lords' and ladies' houses on the
                       hills, each flying its flag and joined to the town
                       by a thin golden chain
     stage 3, page 19: the Great Lake filling the old quarry, with the
                       river running out of it; the tower in the middle
                       of the walls, beside the old store; farms all the
                       way to the mountains, and more lords' and ladies'
                       houses
     stage 4, page 21: the golden chain everywhere: every farm to a wise
                       neighbour, every neighbour to a lord's or lady's
                       house, every house to the tower, with questions
                       going up and answers coming down
     stage 5, page 26: stage 4 again, all in faded ink now, and in
                       colour only the old lord's house under the
                       mountains, his wise neighbours, and the big chain
                       from his house to the tower, newly mended
   ===================================================================== */

// Part Two's map is 1200 × 800; this one sits in the second picture's
// sheet (600 × 500), inside a frame under the title.
const P5M = { x: 40, y: 92, k: 520 / 1200 };
function p5M(x, y) { return [P5M.x + x * P5M.k, P5M.y + y * P5M.k]; }
function p5MPath(pts) { return smooth(pts.map(([x, y]) => p5M(x, y))); }

// The big river, the way its water flows: from the springs in the southern
// hills, north past where the city will be, then away west under the
// mountains to the sea (Part Two's MAP_RIVERS, before there was a lake or
// a moat).
const P5_RIVER = [[680, 688], [684, 640], [684, 596], [676, 546], [660, 500], [636, 456], [602, 416], [556, 388], [538, 356], [544, 318], [560, 280], [574, 246], [568, 228], [548, 218], [516, 212], [476, 208], [436, 208], [398, 212], [356, 216], [306, 222], [246, 228], [176, 234], [96, 238], [-20, 242]];
const P5_CREEK = [[640, 196], [612, 205], [587, 211], [566, 219], [552, 220]];
// Where the first store stands, on the river bank (later, the tower).
const P5_STORE = [610, 486];
// The hills where the hungry people live, and their huts.
const P5_HILLS_N = [[300, 150], [720, 258]];
const P5_HUNGRY = [[300, 156], [724, 262], [1016, 452], [914, 690], [470, 728]];

// The colours: the new part in colour, the old part in faded brown ink.
function p5Ink(isNew, colour) { return isNew ? colour : '#efe3c4'; }

// The mountains along the top: the big Northern Mountain and the range.
function p5MapMountains(isNew) {
  let s = '';
  for (const [x, y, h, w] of [[380, 180, 58, 50], [866, 176, 62, 54], [470, 160, 76, 60], [760, 156, 82, 62], [610, 150, 110, 80]]) {
    const [cx, cy] = p5M(x, y), hh = h * P5M.k * 1.1, ww = w * P5M.k * 1.1;
    s += pth(`M${f(cx - ww)} ${f(cy)} L${f(cx)} ${f(cy - hh)} L${f(cx + ww)} ${f(cy)}Z`, p5Ink(isNew, '#b9b29a'), 1.6, SEPIA);
    s += pth(`M${f(cx - ww * .34)} ${f(cy - hh * .66)} L${f(cx)} ${f(cy - hh)} L${f(cx + ww * .34)} ${f(cy - hh * .66)} L${f(cx + ww * .16)} ${f(cy - hh * .58)} L${f(cx)} ${f(cy - hh * .68)} L${f(cx - ww * .14)} ${f(cy - hh * .56)}Z`, isNew ? '#fbf6ea' : 'none', 1.2, SEPIA);
  }
  return s;
}
// The forest in the west: little round trees, packed close.
function p5MapForest(isNew) {
  const r = rng(531);
  let s = '';
  const trees = [];
  for (let i = 0; i < 70; i++) {
    const y = 300 + r() * 480, edge = 330 + (y - 300) * .16 + Math.sin(y * .045) * 16;
    const x = 10 + r() * (edge - 30);
    trees.push([x, y]);
  }
  trees.sort((a, b) => a[1] - b[1]);
  for (const [x, y] of trees) {
    const [cx, cy] = p5M(x, y);
    s += ln(cx, cy, cx, cy + 6, SEPIA, 1.4) + circ(cx, cy - 2, 7, p5Ink(isNew, r() < .5 ? '#4f7d3a' : '#62904a'), 1.2, SEPIA);
  }
  return s;
}
// Low round hills: the southern hills, the east hills and the foothills.
function p5MapHills(isNew) {
  let s = '';
  for (const [x, y, w] of [[480, 760, 90], [580, 724, 80], [800, 740, 96], [930, 700, 84], [1060, 750, 90], [960, 470, 70], [1080, 520, 80], [1010, 420, 60], [300, 168, 60], [720, 270, 66], [850, 268, 56]]) {
    const [cx, cy] = p5M(x, y), ww = w * P5M.k;
    s += pth(`M${f(cx - ww)} ${f(cy)} Q${f(cx - ww * .6)} ${f(cy - ww * .62)} ${f(cx)} ${f(cy - ww * .66)} Q${f(cx + ww * .6)} ${f(cy - ww * .62)} ${f(cx + ww)} ${f(cy)}Z`, p5Ink(isNew, '#a9c27a'), 1.4, SEPIA);
  }
  return s;
}
// The river and the creek off the mountain, and the springs it rises from.
function p5MapRiver(isNew, springs = true) {
  const d = p5MapPath(P5_RIVER), c = p5MapPath(P5_CREEK);
  let s = pth(d, 'none', 9, SEPIA) + pth(d, 'none', 6.4, p5Ink(isNew, '#6a9fd0')) + pth(c, 'none', 5, SEPIA) + pth(c, 'none', 3, p5Ink(isNew, '#6a9fd0'));
  if (springs) {
    const [x, y] = p5M(680, 694);
    s += circ(x, y, 7, p5Ink(isNew, '#9cc6ea'), 1.6, SEPIA);
    for (const a of [-2.4, -1.6, -.8, 0]) s += pth(`M${f(x + Math.cos(a) * 10)} ${f(y + Math.sin(a) * 10)} q${f(Math.cos(a) * 4 + 2)} ${f(Math.sin(a) * 4 - 2)} ${f(Math.cos(a) * 8)} ${f(Math.sin(a) * 8)}`, 'none', 1.4, SEPIA);
  }
  return s;
}
function p5MapPath(pts) { return p5MPath(pts); }
// A tiny cottage for the map: a low wall under a thatched roof. Foot at
// (x, y).
function p5MapHut(x, y, isNew, k = 1) {
  return pth(`M${f(x - 7 * k)} ${f(y)} L${f(x - 7 * k)} ${f(y - 6 * k)} L${f(x + 7 * k)} ${f(y - 6 * k)} L${f(x + 7 * k)} ${f(y)}Z`, p5Ink(isNew, '#f2e8d0'), 1.2, SEPIA) +
    pth(`M${f(x - 10 * k)} ${f(y - 4 * k)} Q${f(x - 9 * k)} ${f(y - 12 * k)} ${f(x - 4 * k)} ${f(y - 14 * k)} L${f(x + 4 * k)} ${f(y - 14 * k)} Q${f(x + 9 * k)} ${f(y - 12 * k)} ${f(x + 10 * k)} ${f(y - 4 * k)}Z`, p5Ink(isNew, '#e0c068'), 1.2, SEPIA) +
    pth(`M${f(x + 2 * k)} ${f(y)} L${f(x + 2 * k)} ${f(y - 4 * k)} L${f(x + 5 * k)} ${f(y - 4 * k)} L${f(x + 5 * k)} ${f(y)}Z`, p5Ink(isNew, '#8a6040'), 0, 'none');
}
// The first store, for the map: a stone barn with a steep roof.
function p5MapStore(x, y, isNew) {
  return pth(`M${f(x - 15)} ${f(y)} L${f(x - 15)} ${f(y - 16)} L${f(x + 15)} ${f(y - 16)} L${f(x + 15)} ${f(y)}Z`, p5Ink(isNew, '#e6d8b8'), 1.6, SEPIA) +
    pth(`M${f(x - 19)} ${f(y - 14)} L${f(x - 10)} ${f(y - 30)} L${f(x + 10)} ${f(y - 30)} L${f(x + 19)} ${f(y - 14)}Z`, p5Ink(isNew, '#8a6040'), 1.6, SEPIA) +
    pth(`M${f(x - 5)} ${f(y)} L${f(x - 5)} ${f(y - 9)} Q${f(x)} ${f(y - 14)} ${f(x + 5)} ${f(y - 9)} L${f(x + 5)} ${f(y)}Z`, isNew ? '#e8c25a' : 'none', 1.2, SEPIA);
}
// The town's walls, for the map: a ring of stone with little towers, round
// the store and the first homes. Centre and size in the map's own units.
const P5_WALLS = { c: [664, 500], rx: 92, ry: 76 };
function p5MapWalls(isNew) {
  const [cx, cy] = p5M(...P5_WALLS.c), rx = P5_WALLS.rx * P5M.k, ry = P5_WALLS.ry * P5M.k;
  let s = ell(cx, cy, rx, ry, 'none', 8, SEPIA) + ell(cx, cy, rx, ry, 'none', 5, p5Ink(isNew, '#d8cba8'));
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4 + Math.PI / 8, x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry;
    s += rct(x - 4.5, y - 4.5, 9, 9, p5Ink(isNew, '#e9dfc6'), 1.4, SEPIA);
  }
  return s;
}
// A lord's or lady's house, for the map: a hall with a steep roof and a
// flag on a pole. Foot at (x, y), in the sheet's units.
function p5MapHall(x, y, flag, isNew) {
  return pth(`M${f(x - 10)} ${f(y)} L${f(x - 10)} ${f(y - 10)} L${f(x + 10)} ${f(y - 10)} L${f(x + 10)} ${f(y)}Z`, p5Ink(isNew, '#f2e8d0'), 1.4, SEPIA) +
    pth(`M${f(x - 13)} ${f(y - 9)} L${f(x - 4)} ${f(y - 20)} L${f(x + 4)} ${f(y - 20)} L${f(x + 13)} ${f(y - 9)}Z`, p5Ink(isNew, '#8a6040'), 1.4, SEPIA) +
    ln(x + 6, y - 18, x + 6, y - 34, SEPIA, 1.4) + pth(`M${f(x + 6)} ${f(y - 34)} L${f(x + 20)} ${f(y - 31)} L${f(x + 15)} ${f(y - 28)} L${f(x + 20)} ${f(y - 25)} L${f(x + 6)} ${f(y - 26)}Z`, p5Ink(isNew, flag), 1.2, SEPIA);
}
// A thin golden chain from (x0, y0) to (x1, y1): links one way, then the
// other, all along.
function p5MapChain(x0, y0, x1, y1, k = 1) {
  const d = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.floor(d / (7 * k))), a = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI;
  let s = '';
  for (let i = 0; i <= n; i++) {
    const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
    s += i % 2 ? ell(x, y, 4.4 * k, 2.4 * k, 'none', 1.8 * k, '#b8860b', { transform: `rotate(${f(a)} ${f(x)} ${f(y)})` })
      : ln(x - Math.cos(a * Math.PI / 180) * 4 * k, y - Math.sin(a * Math.PI / 180) * 4 * k, x + Math.cos(a * Math.PI / 180) * 4 * k, y + Math.sin(a * Math.PI / 180) * 4 * k, '#e6b422', 2.6 * k);
  }
  return s;
}
// The first lords' and ladies' houses on the hills, with their flags'
// colours (the two given on page 12 are the red and the blue).
const P5_HALLS = [[372, 214, '#b03a2c'], [1040, 404, '#2d5a87'], [872, 660, '#d4a22a'], [520, 690, '#62804a']];
// The lords' and ladies' houses that came after, by page 19.
const P5_HALLS2 = [[930, 300, '#7da2c5'], [1124, 372, '#d9806b'], [1110, 640, '#e6b422'], [430, 600, '#6a4327'], [792, 238, '#a6b97c'], [960, 770, '#b03a2c']];
// The Great Lake, where the quarry was, as in Part Two (MAP.lake and
// MAP_LAKE): its middle, and how far it reaches.
const P5_LAKE = { c: [676, 694], rx: 112, ry: 46 };
function p5LakeShore() {
  const pts = [];
  for (let i = 0; i < 72; i++) {
    const a = i / 72 * Math.PI * 2, wob = 1 + .05 * Math.sin(3 * a + .7) + .035 * Math.sin(5 * a + 2);
    pts.push(p5M(P5_LAKE.c[0] + P5_LAKE.rx * Math.cos(a) * wob, P5_LAKE.c[1] + P5_LAKE.ry * Math.sin(a) * wob));
  }
  return pts;
}
// The king's tall tower, for the map: a round shaft, the library room on
// top, a blue roof and the king's red flag. Foot at (x, y), in the
// sheet's units.
function p5MapTower(x, y, isNew) {
  return pth(`M${f(x - 5)} ${f(y)} L${f(x - 4)} ${f(y - 30)} L${f(x + 4)} ${f(y - 30)} L${f(x + 5)} ${f(y)}Z`, p5Ink(isNew, '#e9dfc6'), 1.4, SEPIA) +
    pth(`M${f(x - 7)} ${f(y - 30)} L${f(x - 7)} ${f(y - 40)} L${f(x + 7)} ${f(y - 40)} L${f(x + 7)} ${f(y - 30)}Z`, p5Ink(isNew, '#e9dfc6'), 1.4, SEPIA) +
    rct(x - 3, y - 38, 6, 6, isNew ? '#ffcf6a' : 'none', 1, SEPIA) +
    pth(`M${f(x - 9)} ${f(y - 40)} L${f(x)} ${f(y - 54)} L${f(x + 9)} ${f(y - 40)}Z`, p5Ink(isNew, '#56708c'), 1.4, SEPIA) +
    ln(x, y - 54, x, y - 64, SEPIA, 1.2) + pth(`M${f(x)} ${f(y - 64)} L${f(x + 11)} ${f(y - 61)} L${f(x)} ${f(y - 58)}Z`, p5Ink(isNew, '#b03a2c'), 1, SEPIA);
}

// The frame round the map, and the compass in the corner, the same on
// every stage.
function p5MapFrame() {
  const [x0, y0] = p5M(0, 0), [x1, y1] = p5M(1200, 800);
  let s = rct(x0, y0, x1 - x0, y1 - y0, 'none', 2, SEPIA) + rct(x0 - 5, y0 - 5, x1 - x0 + 10, y1 - y0 + 10, 'none', 1, SEPIA);
  const [cx, cy] = p5M(1120, 110);
  s += circ(cx, cy, 15, '#f7edd3', 1.2, SEPIA) + pth(`M${cx} ${cy - 13} L${cx + 5} ${cy + 3} L${cx} ${cy} L${cx - 5} ${cy + 3}Z`, '#9e2b2f', 1, SEPIA) + note(cx, cy - 18, 'N', 18, 'middle');
  return s;
}

// A name on the map, with a pale halo so it reads over the drawing.
function p5MapLabel(x, y, text, size, anchor = 'start') {
  return note(x, y, text, size, anchor).replace('<text ', '<text paint-order="stroke" stroke="#f7edd3" stroke-width="7" stroke-linejoin="round" ');
}

// The farms by page 19: little fields wherever there is open land, all
// the way up to the mountains (not in the forest, the river, the lake,
// the town, or on top of anything already there). Each is { mx, my } in
// the map's units, { x, y } in the sheet's, and its turn and colour.
function p5MapFarms() {
  const r = rng(519), cols = ['#e8cc6a', '#a9c27a', '#b58d5c', '#d9b860', '#c9d68a'], farms = [];
  const taken = P5_HALLS.concat(P5_HALLS2).map(([x, y]) => [x, y - 10, 40]).concat(P5_HUNGRY.map(([x, y]) => [x, y - 4, 34]));
  for (const [x, y, w] of [[480, 760, 90], [580, 724, 80], [800, 740, 96], [930, 700, 84], [1060, 750, 90], [960, 470, 70], [1080, 520, 80], [1010, 420, 60], [300, 168, 60], [720, 270, 66], [850, 268, 56]]) taken.push([x, y - w * .3, w * .75]);
  for (let gy = 206; gy < 790; gy += 30) for (let gx = 20 + (gy % 60 ? 18 : 0); gx < 1190; gx += 40) {
    const mx = gx + (r() - .5) * 14, my = gy + (r() - .5) * 10;
    if (!p5MapOpen(mx, my) || taken.some(([tx, ty, tr]) => Math.hypot(mx - tx, my - ty) < tr)) { r(); r(); continue; }
    const [x, y] = p5M(mx, my), rot = f((r() - .5) * 50), c = cols[Math.floor(r() * cols.length)];
    farms.push({ mx, my, x, y, rot, c });
  }
  return farms;
}
// How far the point (px, py) is from a line through pts.
function p5SegDist(px, py, pts) {
  let best = 1e9;
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1], [bx, by] = pts[i], dx = bx - ax, dy = by - ay;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)));
    best = Math.min(best, Math.hypot(px - ax - dx * t, py - ay - dy * t));
  }
  return best;
}
// Is (mx, my), in the map's units, open land for a farm: not in the
// forest, the lake, the town, the river or the creek, nor under the
// mountains?
function p5MapOpen(mx, my) {
  const forest = my > 290 && mx < 345 + (my - 300) * .16 + Math.sin(my * .045) * 16;
  const wall = ((mx - P5_WALLS.c[0]) / P5_WALLS.rx) ** 2 + ((my - P5_WALLS.c[1]) / P5_WALLS.ry) ** 2;
  const lake = ((mx - P5_LAKE.c[0]) / (P5_LAKE.rx + 26)) ** 2 + ((my - P5_LAKE.c[1]) / (P5_LAKE.ry + 22)) ** 2 < 1;
  return !(forest || lake || wall < 4.2 || my < 236 && mx < 600 || p5SegDist(mx, my, P5_RIVER) < 30 || p5SegDist(mx, my, P5_CREEK) < 20);
}

// The wise neighbours, by page 21: the people everyone near them took
// their hard questions to. In the map's units, each with the lord's or
// lady's house it is chained to (its place in P5_HALLS, then P5_HALLS2).
const P5_WISE = [[300, 284, 0], [385, 323, 0], [1113, 456, 1], [960, 643, 2], [874, 750, 2], [430, 692, 3], [579, 758, 3], [982, 347, 4], [854, 252, 4], [1060, 300, 5],
  [1144, 723, 6], [1150, 560, 6], [382, 524, 7], [516, 627, 7], [822, 344, 8], [711, 277, 8], [1032, 716, 9]];
// Where the tower stands, in the map's units.
const P5_TOWER = [674, 508];

// The golden chain everywhere, by page 21: every farm joined to its
// nearest wise neighbour by a fine chain, every wise neighbour to the
// nearest lord's or lady's house, and every house to the king's tower by
// a big one. On a few links, a question goes up (a red "?") and on
// others an answer comes back down (a scroll), each with an arrow the
// way it is going.
function p5MapGoldenChain() {
  const halls = P5_HALLS.concat(P5_HALLS2), near = (pts, x, y) => pts.reduce((b, p) => Math.hypot(p[0] - x, p[1] - y) < Math.hypot(b[0] - x, b[1] - y) ? p : b);
  const [tx, ty] = p5M(...P5_TOWER), tower = [tx, ty - 22];
  // a link from a to b, stopping short of each end by ea and eb
  const link = (a, b, ea, eb, k) => {
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d;
    return p5MapChain(a[0] + ux * ea, a[1] + uy * ea, b[0] - ux * eb, b[1] - uy * eb, k);
  };
  let s = '';
  // every farm to its wise neighbour, by a fine golden thread
  for (const m of p5MapFarms()) {
    const w = p5M(...near(P5_WISE, m.mx, m.my));
    s += ln(m.x, m.y, w[0], w[1] - 6, '#d4a22a', 1.3);
  }
  // every wise neighbour to its lord or lady
  for (const [mx, my, i] of P5_WISE) {
    const w = p5M(mx, my), h = p5M(...halls[i]);
    s += link([w[0], w[1] - 6], [h[0], h[1] - 10], 11, 13, .8);
  }
  // every lord's and lady's house to the king's tower
  for (const [mx, my] of halls) {
    const h = p5M(mx, my);
    s += link([h[0], h[1] - 10], tower, 13, 22, 1.15);
  }
  // the houses and the tower again, in colour, on top of their chains;
  // and the wise neighbours' cottages, each in a golden ring
  for (const [mx, my, flag] of halls) s += p5MapHall(...p5M(mx, my), flag, true);
  s += p5MapTower(tx, ty, true);
  for (const [mx, my] of P5_WISE) {
    const [x, y] = p5M(mx, my);
    s += circ(x, y - 6, 12, '#fbf0c8', 1.8, '#b8860b') + p5MapHut(x, y, true, .9);
  }
  // questions going up, answers coming down
  for (const [i, t, up] of P5_ASKS) {
    const h = p5M(...halls[i]), hall = [h[0], h[1] - 10];
    s += up ? p5MapAsk(hall, tower, t) : p5MapAnswer(tower, hall, t);
  }
  return s;
}
// Where the questions and answers are, on their way between a lord's or
// lady's house and the tower: [the house, how far along, going up?]. Two
// questions go up to the tower from houses in the west; two answers come
// back down from it to houses in the east.
const P5_ASKS = [[7, .55, true], [0, .5, true], [2, .55, false], [5, .62, false]];
// A question on its way: a red "?" in a little white bubble, part way
// from a to b, with a red arrow pointing on toward b.
function p5MapAsk(a, b, t) {
  const x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t;
  return p5MapArrowHead(x, y, b, '#9e2b2f') + circ(x, y, 10, '#fbf6ea', 1.6, SEPIA) +
    `<text x="${f(x)}" y="${f(y + 6.5)}" font-family="${HAND}" font-size="19" font-weight="bold" fill="#9e2b2f" text-anchor="middle">?</text>`;
}
// An answer on its way: a little scroll tied with red, part way from a to
// b, with an arrow pointing on toward b.
function p5MapAnswer(a, b, t) {
  const x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t;
  return p5MapArrowHead(x, y, b, '#2d5a87') + p5MapScroll(x, y);
}
function p5MapScroll(x, y) {
  return rct(x - 10, y - 5, 20, 10, '#fbf6ea', 1.5, SEPIA) + ell(x - 10, y, 2.8, 5, '#e9dcc0', 1.4, SEPIA) + ell(x + 10, y, 2.8, 5, '#e9dcc0', 1.4, SEPIA) + rct(x - 2, y - 5, 4, 10, '#9e2b2f', 0, 'none');
}
// A little arrow head, just beyond (x, y) on the way to b.
function p5MapArrowHead(x, y, b, colour) {
  const d = Math.hypot(b[0] - x, b[1] - y), ux = (b[0] - x) / d, uy = (b[1] - y) / d, cx = x + ux * 17, cy = y + uy * 17;
  return pth(`M${f(cx + ux * 15)} ${f(cy + uy * 15)} L${f(cx - uy * 6.5)} ${f(cy + ux * 6.5)} L${f(cx + uy * 6.5)} ${f(cy - ux * 6.5)}Z`, colour, 1.2, SEPIA);
}
// The names on the golden chain map, and the key under it.
function p5MapChainNames() {
  const [tx, ty] = p5M(...P5_TOWER);
  let s = p5MapLabel(tx + 12, ty - 52, 'the king', 22, 'start');
  // in the forest, where there is room: a wise neighbour, and a lord's or
  // lady's house, each with a line to the one it names
  const [wx, wy] = p5M(382, 524), [hx, hy] = p5M(430, 600);
  s += p5MapLabel(56, 300, 'wise neighbours', 18, 'start') + ln(176, 304, wx - 14, wy - 8, SEPIA, 1.4);
  s += p5MapLabel(58, 376, 'lords and ladies', 18, 'start') + ln(190, 370, hx - 14, hy - 12, SEPIA, 1.4);
  s += p5MapLabel(...p5M(1100, 214), 'every farm', 18, 'end');
  // the key
  s += p5MapAsk([66, 466], [96, 466], 0) + note(110, 472, 'a question, going up', 18);
  s += p5MapAnswer([326, 466], [356, 466], 0) + note(370, 472, 'the answer, coming down', 18);
  return s;
}

// The old lord's house: the one under the mountains in the north (its
// place in P5_HALLS, then P5_HALLS2).
const P5_OLD_LORD = 8;
// A link of the chain from a to b, stopping short of each end by ea and eb.
function p5MapLink(a, b, ea, eb, k) {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d;
  return p5MapChain(a[0] + ux * ea, a[1] + uy * ea, b[0] - ux * eb, b[1] - uy * eb, k);
}
// Page 26: the old lord was too grand to ask, so his link to the tower
// broke; now it is mended. Everything from page 21 is washed over, faded,
// and drawn again in colour are only the old lord's house, his wise
// neighbours with their threads to his farms, and the big chain from his
// house to the king's tower: brighter and bolder than the rest, glowing,
// with a sparkle where it was mended.
function p5MapMended() {
  const halls = P5_HALLS.concat(P5_HALLS2), [hmx, hmy, flag] = halls[P5_OLD_LORD];
  const near = (x, y) => P5_WISE.reduce((b, p) => Math.hypot(p[0] - x, p[1] - y) < Math.hypot(b[0] - x, b[1] - y) ? p : b);
  const [hx, hy] = p5M(hmx, hmy), hall = [hx, hy - 10];
  const [tx, ty] = p5M(...P5_TOWER), tower = [tx, ty - 22];
  // the wash that fades the rest
  let s = rct(P5M.x, P5M.y, 520, f(800 * P5M.k), '#f7eed8', 0, 'none', { opacity: .72 });
  // his farms, each with its thread to his wise neighbours
  for (const m of p5MapFarms()) {
    const w = near(m.mx, m.my);
    if (w[2] !== P5_OLD_LORD) continue;
    const [wx, wy] = p5M(w[0], w[1]);
    s += ln(m.x, m.y, wx, wy - 6, '#d4a22a', 1.3) + g(`translate(${f(m.x)},${f(m.y)}) rotate(${m.rot})`, rct(-8, -5.5, 16, 11, m.c, 1, SEPIA) + ln(-8, -2, 8, -2, SEPIA, .6) + ln(-8, 2, 8, 2, SEPIA, .6));
  }
  // his wise neighbours, each chained to his house
  for (const [mx, my, i] of P5_WISE) {
    if (i !== P5_OLD_LORD) continue;
    const w = p5M(mx, my);
    s += p5MapLink([w[0], w[1] - 6], hall, 11, 13, .8) + circ(w[0], w[1] - 6, 12, '#fbf0c8', 1.8, '#b8860b') + p5MapHut(w[0], w[1], true, .9);
  }
  // the mended link, glowing, from his house to the tower
  s += ln(hall[0], hall[1], tower[0], tower[1], '#ffe98a', 14, { opacity: .55, 'stroke-linecap': 'round' });
  s += p5MapLink(hall, tower, 13, 22, 1.5);
  s += p5MapHall(hx, hy, flag, true) + p5MapTower(tx, ty, true);
  const mx = (hall[0] + tower[0]) / 2, my = (hall[1] + tower[1]) / 2;
  s += star4(mx + 4, my - 4, 13, '#fff6c8') + star4(mx + 18, my - 18, 6, '#fff6c8') + star4(mx - 12, my + 10, 5, '#fff6c8');
  return s;
}
// The names on page 26's map, and the key under it: a broken link, too
// grand to ask, and the same link mended.
function p5MapMendedNames() {
  const halls = P5_HALLS.concat(P5_HALLS2), [hx, hy] = p5M(...halls[P5_OLD_LORD]), [tx, ty] = p5M(...P5_TOWER);
  let s = p5MapLabel(tx - 18, ty - 34, 'the king', 22, 'end');
  s += p5MapLabel(hx + 26, hy - 12, 'the old lord', 22, 'start');
  // the key: a broken link, its two ends hanging apart, and the mended one
  const dull = t => t.replace(/#e6b422/g, '#b9a27a').replace(/#b8860b/g, '#8f7a58');
  s += dull(p5MapChain(56, 462, 84, 468, 1.3) + p5MapChain(102, 468, 130, 462, 1.3));
  s += note(144, 472, 'too grand to ask', 20);
  s += arrow(296, 466, 336, 466, 2.4);
  s += ln(352, 465, 420, 465, '#ffe98a', 12, { opacity: .55, 'stroke-linecap': 'round' }) + p5MapChain(352, 465, 420, 465, 1.3) + star4(386, 454, 8, '#fff6c8');
  s += note(434, 472, 'mended', 20);
  return s;
}

// The map at a stage. Returns the drawing for the second picture's sheet
// (without the sheet itself).
function p5KingdomMap(stage) {
  const at = n => stage === n;
  let s = `<clipPath id="p5mapclip"><rect x="${P5M.x}" y="${P5M.y}" width="520" height="${f(800 * P5M.k)}"/></clipPath><g clip-path="url(#p5mapclip)">`;
  // the land, there from the start
  s += p5MapForest(at(0)) + p5MapHills(at(0)) + p5MapMountains(at(0)) + p5MapRiver(at(0), stage < 3);
  // the first people's huts by the river
  for (const [x, y] of [[704, 468], [730, 500], [708, 532]]) s += p5MapHut(...p5M(x, y), at(0), .9);
  if (stage >= 3) {
    // the Great Lake, filling the old quarry: the river now runs out of it
    const shore = p5LakeShore(), d = smooth(shore, true);
    s += pth(d, p5Ink(at(3), '#6a9fd0'), 2, SEPIA);
    for (const [x, y] of [[640, 690], [700, 706], [676, 674], [724, 684]]) {
      const [rx, ry] = p5M(x, y);
      s += pth(`M${f(rx - 6)} ${f(ry)} q3 -2 6 0 q3 2 6 0`, 'none', 1.2, at(3) ? '#2f5f8f' : SEPIA);
    }
  }
  if (stage >= 1 && stage < 3) {
    // the quarry, a little notch cut into the southern hills by the springs
    const [qx, qy] = p5M(640, 708);
    s += pth(`M${f(qx - 12)} ${f(qy - 8)} L${f(qx - 8)} ${f(qy + 6)} L${f(qx + 8)} ${f(qy + 6)} L${f(qx + 12)} ${f(qy - 8)}Z`, at(1) ? '#d9c9a4' : 'none', 1.6, SEPIA) + ln(qx - 7, qy - 1, qx + 7, qy - 1, SEPIA, 1);
  }
  if (stage >= 1) {
    // hungry huts on every hill, each with an arrow to the store
    const [sx, sy] = p5M(...P5_STORE);
    for (const [x, y] of P5_HUNGRY) {
      const [hx, hy] = p5M(x, y);
      s += p5MapHut(hx - 7, hy, at(1), .8) + p5MapHut(hx + 7, hy + 2, at(1), .8);
      if (at(1)) {
        const dx = sx - hx, dy = sy - 14 - hy, d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d;
        const a = [hx + ux * 18, hy - 6 + uy * 18], b = [sx - ux * 26, sy - 14 - uy * 26];
        s += ln(a[0], a[1], b[0], b[1], '#9e2b2f', 2.4, { 'stroke-dasharray': '6 5' });
        s += pth(`M${f(b[0] + ux * 9)} ${f(b[1] + uy * 9)} L${f(b[0] - uy * 6)} ${f(b[1] + ux * 6)} L${f(b[0] + uy * 6)} ${f(b[1] - ux * 6)}Z`, '#9e2b2f', 0, 'none');
      }
    }
    // the one full store, by the river
    s += p5MapStore(sx, sy, at(1));
  }
  if (stage >= 2) {
    // farms all round the walls: little fields of corn, grass and earth,
    // but none in the river
    const r = rng(512), cols = ['#e8cc6a', '#a9c27a', '#b58d5c', '#d9b860'];
    for (let i = 0; i < 22; i++) {
      const a = i / 22 * Math.PI * 2 + r() * .2, rad = 1.3 + r() * .5;
      const mx = P5_WALLS.c[0] + Math.cos(a) * P5_WALLS.rx * rad, my = P5_WALLS.c[1] + Math.sin(a) * P5_WALLS.ry * rad;
      if (P5_RIVER.some(([x, y]) => Math.hypot(x - mx, y - my) < 34)) continue;
      const [x, y] = p5M(mx, my), rot = f(a * 180 / Math.PI + 90);
      s += g(`translate(${f(x)},${f(y)}) rotate(${rot})`, rct(-8, -5.5, 16, 11, p5Ink(at(2), cols[i % 4]), 1, SEPIA) + ln(-8, -2, 8, -2, SEPIA, .6) + ln(-8, 2, 8, 2, SEPIA, .6));
    }
    s += p5MapWalls(at(2));
    // the first lords' and ladies' houses, each joined to the town by a
    // thin golden chain
    for (const [mx, my, flag] of P5_HALLS) {
      const [x, y] = p5M(mx, my), [cx, cy] = p5M(...P5_WALLS.c);
      const a = Math.atan2(y - 6 - cy, x - cx), ex = cx + Math.cos(a) * P5_WALLS.rx * P5M.k * 1.08, ey = cy + Math.sin(a) * P5_WALLS.ry * P5M.k * 1.08;
      if (at(2)) s += p5MapChain(ex, ey, x - Math.cos(a) * 12, y - 6 - Math.sin(a) * 12);
      s += p5MapHall(x, y, flag, at(2));
    }
  }
  if (stage >= 3) {
    // farms everywhere now, all the way up to the mountains
    for (const m of p5MapFarms()) s += g(`translate(${f(m.x)},${f(m.y)}) rotate(${m.rot})`, rct(-8, -5.5, 16, 11, p5Ink(at(3), m.c), 1, SEPIA) + ln(-8, -2, 8, -2, SEPIA, .6) + ln(-8, 2, 8, 2, SEPIA, .6));
    // more lords' and ladies' houses
    for (const [mx, my, flag] of P5_HALLS2) s += p5MapHall(...p5M(mx, my), flag, at(3));
    // the tower, in the middle of the walls, just beside the old store
    s += p5MapTower(...p5M(674, 508), at(3));
  }
  if (stage >= 4) s += p5MapGoldenChain();
  if (stage === 5) s += p5MapMended();
  s += '</g>' + p5MapFrame();
  // the names: only what this page is about
  if (at(0)) {
    s += haloNote(64, 150, 'the mountains', 22) + haloNote(250, 382, 'the river', 22);
    s += haloNote(...p5M(720, 712), 'springs', 22) + haloNote(...p5M(40, 470), 'the forest', 22);
    s += haloNote(...p5M(820, 790), 'the hills', 22) + haloNote(...p5M(16, 276), '← to the sea', 20);
    s += p5MapLabel(...p5M(760, 564), 'the first homes', 20);
  }
  if (at(1)) {
    const [sx, sy] = p5M(...P5_STORE);
    s += p5MapLabel(sx - 22, sy + 6, 'the store', 22, 'end') + p5MapLabel(548, 362, 'hungry homes', 22, 'end');
    s += p5MapLabel(...p5M(640, 762), 'quarry', 20, 'middle');
  }
  if (at(3)) {
    const [tx, ty] = p5M(674, 508), [lx, ly] = p5M(...P5_LAKE.c);
    s += p5MapLabel(tx + 12, ty - 52, 'the tower', 22, 'start');
    s += p5MapLabel(lx, ly + 8, 'the Great Lake', 20, 'middle');
    s += p5MapLabel(...p5M(1100, 214), 'farms up to the mountains', 18, 'end');
  }
  if (at(4)) s += p5MapChainNames();
  if (at(5)) s += p5MapMendedNames();
  if (at(2)) {
    const [cx, cy] = p5M(...P5_WALLS.c);
    s += p5MapLabel(cx + 4, cy - P5_WALLS.ry * P5M.k - 10, 'the walls', 20, 'middle');
    s += p5MapLabel(...p5M(260, 300), 'the first lords and ladies', 20, 'start');
    s += p5MapLabel(...p5M(870, 560), 'golden chain', 20, 'start');
    s += p5MapLabel(...p5M(520, 600), 'farms', 20, 'end');
  }
  return s;
}

// Beside page 3: the land long ago, before any king: only the river, the
// springs it rises from in the southern hills, the mountain, the forest,
// and a few huts by the river.
function p5Vig3() {
  return vigSheet('The Land, Long Ago', 503, 30) + p5KingdomMap(0);
}
// Beside page 5: the same map, with the one full store by the river and
// hungry huts on every hill, each with an arrow pointing at it.
function p5Vig5() {
  return vigSheet('Everyone Wants the Store', 505, 30) + p5KingdomMap(1);
}

/* ---------- pages 12, 19 and 21, polished ----------
   The same growing map, with fewer names and bigger ones (24 or more), so
   it reads at a glance on a small screen. p5KingdomMap draws each stage
   with its own small names, and Part Seven borrows it, so it is left as it
   was: dv5MapBody below is the same drawing without the names, and each
   page puts on its own. Page 21's golden chain is also bolder, with fewer
   wise neighbours, and one question and one answer on the move. */

// The map at a stage (2 to 5), the same as p5KingdomMap draws it, but
// without the names, and with page 21's bolder golden chain (under page
// 26's wash too, so the two pages match).
function dv5MapBody(stage) {
  const at = n => stage === n;
  let s = `<clipPath id="dv5mapclip"><rect x="${P5M.x}" y="${P5M.y}" width="520" height="${f(800 * P5M.k)}"/></clipPath><g clip-path="url(#dv5mapclip)">`;
  // the land, there from the start, and the first people's huts by the river
  s += p5MapForest(false) + p5MapHills(false) + p5MapMountains(false) + p5MapRiver(false, stage < 3);
  for (const [x, y] of [[704, 468], [730, 500], [708, 532]]) s += p5MapHut(...p5M(x, y), false, .9);
  if (stage >= 3) {
    // the Great Lake, filling the old quarry: the river now runs out of it
    s += pth(smooth(p5LakeShore(), true), p5Ink(at(3), '#6a9fd0'), 2, SEPIA);
    for (const [x, y] of [[640, 690], [700, 706], [676, 674], [724, 684]]) {
      const [rx, ry] = p5M(x, y);
      s += pth(`M${f(rx - 6)} ${f(ry)} q3 -2 6 0 q3 2 6 0`, 'none', 1.2, at(3) ? '#2f5f8f' : SEPIA);
    }
  } else {
    // the quarry, a little notch cut into the southern hills by the springs
    const [qx, qy] = p5M(640, 708);
    s += pth(`M${f(qx - 12)} ${f(qy - 8)} L${f(qx - 8)} ${f(qy + 6)} L${f(qx + 8)} ${f(qy + 6)} L${f(qx + 12)} ${f(qy - 8)}Z`, 'none', 1.6, SEPIA) + ln(qx - 7, qy - 1, qx + 7, qy - 1, SEPIA, 1);
  }
  // the huts on every hill, and the first store by the river
  const [sx, sy] = p5M(...P5_STORE);
  for (const [x, y] of P5_HUNGRY) {
    const [hx, hy] = p5M(x, y);
    s += p5MapHut(hx - 7, hy, false, .8) + p5MapHut(hx + 7, hy + 2, false, .8);
  }
  s += p5MapStore(sx, sy, false);
  // farms all round the walls (none in the river), the walls, and the
  // first lords' and ladies' houses, each joined to the town by a thin
  // golden chain on the page they are new
  const r = rng(512), cols = ['#e8cc6a', '#a9c27a', '#b58d5c', '#d9b860'];
  for (let i = 0; i < 22; i++) {
    const a = i / 22 * Math.PI * 2 + r() * .2, rad = 1.3 + r() * .5;
    const mx = P5_WALLS.c[0] + Math.cos(a) * P5_WALLS.rx * rad, my = P5_WALLS.c[1] + Math.sin(a) * P5_WALLS.ry * rad;
    if (P5_RIVER.some(([x, y]) => Math.hypot(x - mx, y - my) < 34)) continue;
    const [x, y] = p5M(mx, my), rot = f(a * 180 / Math.PI + 90);
    s += g(`translate(${f(x)},${f(y)}) rotate(${rot})`, rct(-8, -5.5, 16, 11, p5Ink(at(2), cols[i % 4]), 1, SEPIA) + ln(-8, -2, 8, -2, SEPIA, .6) + ln(-8, 2, 8, 2, SEPIA, .6));
  }
  s += p5MapWalls(at(2));
  for (const [mx, my, flag] of P5_HALLS) {
    const [x, y] = p5M(mx, my), [cx, cy] = p5M(...P5_WALLS.c);
    const a = Math.atan2(y - 6 - cy, x - cx), ex = cx + Math.cos(a) * P5_WALLS.rx * P5M.k * 1.08, ey = cy + Math.sin(a) * P5_WALLS.ry * P5M.k * 1.08;
    if (at(2)) s += p5MapChain(ex, ey, x - Math.cos(a) * 12, y - 6 - Math.sin(a) * 12, 1.3);
    s += p5MapHall(x, y, flag, at(2));
  }
  if (stage >= 3) {
    // farms everywhere now, all the way up to the mountains; more lords'
    // and ladies' houses; and the tower, in the middle of the walls
    for (const m of p5MapFarms()) s += g(`translate(${f(m.x)},${f(m.y)}) rotate(${m.rot})`, rct(-8, -5.5, 16, 11, p5Ink(at(3), m.c), 1, SEPIA) + ln(-8, -2, 8, -2, SEPIA, .6) + ln(-8, 2, 8, 2, SEPIA, .6));
    for (const [mx, my, flag] of P5_HALLS2) s += p5MapHall(...p5M(mx, my), flag, at(3));
    s += p5MapTower(...p5M(...P5_TOWER), at(3));
  }
  if (stage >= 4) s += dv5MapGoldenChain();
  if (stage === 5) s += dv5MapMended();
  return s + '</g>' + p5MapFrame();
}

// Page 21's wise neighbours: one for each lord's or lady's house, and two
// for the old lord's (page 26 shows those two again). Their places in
// P5_WISE.
const DV5_WISE = [1, 2, 3, 5, 7, 9, 10, 12, 14, 15, 16].map(i => P5_WISE[i]);
// Page 21's question and answer on the move: [the house, how far along,
// going up?]. A question goes up to the tower from a house in the west;
// an answer comes back down to a house in the east.
const DV5_ASKS = [[0, .5, true], [5, .66, false]];

// The golden chain everywhere, as p5MapGoldenChain draws it, but bolder
// and plainer: every farm joined to its nearest wise neighbour by a fine
// thread, every wise neighbour to its lord's or lady's house, and every
// house to the king's tower by a big chain.
function dv5MapGoldenChain() {
  const halls = P5_HALLS.concat(P5_HALLS2), near = (pts, x, y) => pts.reduce((b, p) => Math.hypot(p[0] - x, p[1] - y) < Math.hypot(b[0] - x, b[1] - y) ? p : b);
  const [tx, ty] = p5M(...P5_TOWER), tower = [tx, ty - 22];
  let s = '';
  for (const m of p5MapFarms()) {
    const w = p5M(...near(DV5_WISE, m.mx, m.my));
    s += ln(m.x, m.y, w[0], w[1] - 6, '#d9ad3c', .9, { opacity: .8 });
  }
  for (const [mx, my, i] of DV5_WISE) {
    const w = p5M(mx, my), h = p5M(...halls[i]);
    s += p5MapLink([w[0], w[1] - 6], [h[0], h[1] - 10], 12, 13, 1.05);
  }
  for (const [mx, my] of halls) {
    const h = p5M(mx, my);
    s += p5MapLink([h[0], h[1] - 10], tower, 13, 22, 1.45);
  }
  for (const [mx, my, flag] of halls) s += p5MapHall(...p5M(mx, my), flag, true);
  s += p5MapTower(tx, ty, true);
  for (const [mx, my] of DV5_WISE) {
    const [x, y] = p5M(mx, my);
    s += circ(x, y - 6, 12.5, '#fbf0c8', 2.2, '#b8860b') + p5MapHut(x, y, true, .9);
  }
  // a question going up, an answer coming down, a little bigger than
  // p5MapAsk and p5MapAnswer draw them
  for (const [i, t, up] of DV5_ASKS) {
    const h = p5M(...halls[i]), hall = [h[0], h[1] - 10];
    const [a, b] = up ? [hall, tower] : [tower, hall], x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t;
    s += g(`translate(${f(x)},${f(y)}) scale(1.3) translate(${f(-x)},${f(-y)})`, up ? p5MapAsk(a, b, t) : p5MapAnswer(a, b, t));
  }
  return s;
}

// Beside page 12: the walls round the town, farms all round them, and the
// first lords' and ladies' houses out on the hills, each joined to the
// town by a thin golden chain: the golden chain beginning.
function dv5Vig12() {
  let s = vigSheet('The Golden Chain Begins', 512, 30) + dv5MapBody(2);
  s += p5MapLabel(...p5M(486, 612), 'farms', 24, 'end');
  s += p5MapLabel(482, 234, 'lords and ladies', 24, 'end');
  s += p5MapLabel(...p5M(856, 566), 'golden chain', 24, 'start');
  return s;
}
// Beside page 19: the tower in the middle of the walls, the Great Lake
// where the quarry was, and farms and lords' and ladies' houses all the
// way to the mountains. It now matches Part Two's map.
function dv5Vig19() {
  const [tx, ty] = p5M(...P5_TOWER), [lx, ly] = p5M(...P5_LAKE.c);
  let s = vigSheet('The Tower at the Centre', 519, 30) + dv5MapBody(3);
  s += p5MapLabel(tx + 14, ty - 50, 'the tower', 28, 'start');
  s += p5MapLabel(lx, ly + 9, 'the Great Lake', 24, 'middle');
  return s;
}
// Beside page 21: the golden chain everywhere: every farm to a wise
// neighbour, every neighbour to a lord's or lady's house, and every house
// to the king's tower, with a question going up and an answer coming
// down. The names, and the key under the map.
function dv5Vig21() {
  const [tx, ty] = p5M(...P5_TOWER), [wx, wy] = p5M(382, 524), [hx, hy] = p5M(430, 600);
  let s = vigSheet('The Golden Chain', 521, 30) + dv5MapBody(4);
  s += p5MapLabel(tx + 14, ty - 50, 'the king', 26, 'start');
  s += p5MapLabel(46, 282, 'wise neighbours', 24, 'start') + ln(182, 290, wx - 9, wy - 15, SEPIA, 1.6);
  s += p5MapLabel(46, 374, 'lords and ladies', 24, 'start') + ln(201, 364, hx - 11, hy - 10, SEPIA, 1.6);
  s += p5MapLabel(...p5M(1100, 214), 'every farm', 24, 'end');
  s += g('translate(66,466) scale(1.3) translate(-66,-466)', p5MapAsk([66, 466], [96, 466], 0)) + note(120, 474, 'questions go up', 24);
  s += g('translate(318,466) scale(1.3) translate(-318,-466)', p5MapAnswer([318, 466], [348, 466], 0)) + note(370, 474, 'answers come down', 24);
  return s;
}

// Page 26's mending, as p5MapMended draws it, but over page 21's new
// chain: everything faded under a wash, and in colour only the old lord's
// house, his two wise neighbours with the threads to the farms nearest
// them (as on page 21), and the big chain from his house to the tower,
// mended, glowing, with a sparkle.
function dv5MapMended() {
  const halls = P5_HALLS.concat(P5_HALLS2), [hmx, hmy, flag] = halls[P5_OLD_LORD];
  const near = (x, y) => DV5_WISE.reduce((b, p) => Math.hypot(p[0] - x, p[1] - y) < Math.hypot(b[0] - x, b[1] - y) ? p : b);
  const [hx, hy] = p5M(hmx, hmy), hall = [hx, hy - 10];
  const [tx, ty] = p5M(...P5_TOWER), tower = [tx, ty - 22];
  let s = rct(P5M.x, P5M.y, 520, f(800 * P5M.k), '#f7eed8', 0, 'none', { opacity: .72 });
  for (const m of p5MapFarms()) {
    const w = near(m.mx, m.my);
    if (w[2] !== P5_OLD_LORD) continue;
    const [wx, wy] = p5M(w[0], w[1]);
    s += ln(m.x, m.y, wx, wy - 6, '#d4a22a', 1.3) + g(`translate(${f(m.x)},${f(m.y)}) rotate(${m.rot})`, rct(-8, -5.5, 16, 11, m.c, 1, SEPIA) + ln(-8, -2, 8, -2, SEPIA, .6) + ln(-8, 2, 8, 2, SEPIA, .6));
  }
  for (const [mx, my, i] of DV5_WISE) {
    if (i !== P5_OLD_LORD) continue;
    const w = p5M(mx, my);
    s += p5MapLink([w[0], w[1] - 6], hall, 12, 13, 1.05) + circ(w[0], w[1] - 6, 12.5, '#fbf0c8', 2.2, '#b8860b') + p5MapHut(w[0], w[1], true, .9);
  }
  s += ln(hall[0], hall[1], tower[0], tower[1], '#ffe98a', 14, { opacity: .55, 'stroke-linecap': 'round' });
  s += p5MapLink(hall, tower, 13, 22, 1.6);
  s += p5MapHall(hx, hy, flag, true) + p5MapTower(tx, ty, true);
  const mx = (hall[0] + tower[0]) / 2, my = (hall[1] + tower[1]) / 2;
  s += star4(mx + 4, my - 4, 13, '#fff6c8') + star4(mx + 18, my - 18, 6, '#fff6c8') + star4(mx - 12, my + 10, 5, '#fff6c8');
  return s;
}
// Beside page 26: the golden chain again, with the old lord's link mended,
// over the same chain as page 21's.
// Page 26's names and key, as p5MapMendedNames draws them (which Part
// Seven still borrows, so it is left as it is), but at 24, so they read on
// a phone.
function dv5MapMendedNames() {
  const halls = P5_HALLS.concat(P5_HALLS2), [hx, hy] = p5M(...halls[P5_OLD_LORD]), [tx, ty] = p5M(...P5_TOWER);
  let s = p5MapLabel(tx - 18, ty - 34, 'the king', 24, 'end');
  s += p5MapLabel(hx + 26, hy - 12, 'the old lord', 24, 'start');
  // the key: a broken link, its two ends hanging apart, and the mended one
  const dull = t => t.replace(/#e6b422/g, '#b9a27a').replace(/#b8860b/g, '#8f7a58');
  s += dull(p5MapChain(40, 462, 68, 468, 1.3) + p5MapChain(84, 468, 112, 462, 1.3));
  s += note(124, 473, 'too grand to ask', 24);
  s += arrow(302, 466, 338, 466, 2.4);
  s += ln(352, 465, 420, 465, '#ffe98a', 12, { opacity: .55, 'stroke-linecap': 'round' }) + p5MapChain(352, 465, 420, 465, 1.3) + star4(386, 454, 8, '#fff6c8');
  s += note(434, 473, 'mended', 24);
  return s;
}
function dv5Vig26() {
  return vigSheet('The Chain Mended', 526, 30) + dv5MapBody(5) + dv5MapMendedNames();
}
