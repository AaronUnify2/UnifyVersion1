/* =====================================================================
   PAGE 9b · a whole pile of boards for one silver coin
   - the pile, drawn in proper perspective from low down, board by board
   - the notice, with a bite out of it
   - the king, and the boards that go running off past him
   - one tap: “sold!”, and what the king has to say about it
   - the second picture: what is in a board, all its time in one line
   - Boots in the corner, running on a log
   ===================================================================== */

/* ---------- the pile ----------
   Our eyes are low, so the pile towers over us. It stands cornerwise: its
   short side, where we see the cut ends of the boards, goes back to the left,
   and its long side goes back to the right. A place in it is (a, b, Y): a
   along the short side, b along the long one, Y up from the ground. */
const VIEW_N9b = { sky: 600, eye: 108.6, far: 1400 };                // where the horizon is, how high our eyes are, how long the lens is
const PILE_N9b = { X: -341, Z: 1591, rows: 26, wide: 11, board: 46, long: 700, th: 17, gap: 5, foot: 24 };
PILE_N9b.step = PILE_N9b.th + PILE_N9b.gap;
function atN9b(a, b, Y) {
  const X = PILE_N9b.X - a * .82 + b * .57, Z = PILE_N9b.Z + a * .57 + b * .82, s = VIEW_N9b.far / Z;
  return [600 + X * s, VIEW_N9b.sky - (Y - VIEW_N9b.eye) * s, s];
}
const lineN9b = pts => pts.map((p, i) => `${i ? 'L' : 'M'}${f(p[0])} ${f(p[1])}`).join(' ');
const quadN9b = (A, B, C, D, fill, sw = 1.5, col = '#6b4520') => pth(lineN9b([A, B, C, D]) + 'Z', fill, sw, col);
const ENDS_N9b = ['#f0d29a', '#e8c283', '#f4dcaa', '#dfb673'], SIDES_N9b = ['#d5a763', '#c99a56', '#dcb06e'];

// One row of boards, the i-th from the ground: its thin sticks first (they
// let the wind blow through), then the long side, then the cut ends.
function rowN9b(i, r) {
  const P = PILE_N9b, W = P.wide * P.board, L = P.long, y0 = P.foot + i * P.step, y1 = y0 + P.gap, y2 = y1 + P.th;
  let s = quadN9b(atN9b(0, 0, y0), atN9b(W, 0, y0), atN9b(W, 0, y2), atN9b(0, 0, y2), '#5b3e25', 0, 'none');
  s += quadN9b(atN9b(0, 0, y0), atN9b(0, L, y0), atN9b(0, L, y1), atN9b(0, 0, y1), '#4a3220', 0, 'none');
  for (const b of [8, L / 2 - 8, L - 26]) s += quadN9b(atN9b(0, b, y0), atN9b(0, b + 18, y0), atN9b(0, b + 18, y1), atN9b(0, b, y1), '#e6c68e', .9);
  // its top, for when it is the top one and our eyes are above it
  if (y2 < VIEW_N9b.eye) {
    s += quadN9b(atN9b(0, 0, y2), atN9b(W, 0, y2), atN9b(W, L, y2), atN9b(0, L, y2), '#efd5a2');
    for (let k = 1; k < P.wide; k++) { const A = atN9b(k * P.board, 0, y2), B = atN9b(k * P.board, L, y2); s += ln(A[0], A[1], B[0], B[1], '#a87a42', 1.1); }
  }
  // the long side: two boards, end to end, and the line of their grain
  const cut = L * (.38 + r() * .26);
  let grain = '';
  [[0, cut - 2], [cut + 2, L]].forEach(([b0, b1], k) => {
    s += quadN9b(atN9b(0, b0, y1), atN9b(0, b1, y1), atN9b(0, b1, y2), atN9b(0, b0, y2), SIDES_N9b[(i * 2 + k) % 3]);
    const m = [.12, .4, .7, .93].map((u, j) => atN9b(0, b0 + (b1 - b0) * u, y1 + P.th * (.3 + .4 * ((j + i) % 2) + (r() - .5) * .2)));
    grain += `M${f(m[0][0])} ${f(m[0][1])} C${f(m[1][0])} ${f(m[1][1])} ${f(m[2][0])} ${f(m[2][1])} ${f(m[3][0])} ${f(m[3][1])}`;
  });
  s += pth(grain, 'none', 1.1, 'rgba(95,58,22,.55)');
  // the cut ends, not quite in line, with the rings of the tree across them
  let rings = '';
  for (let k = P.wide - 1; k >= 0; k--) {
    const a = k * P.board + 1.5, e = a + P.board - 3, out = -r() * 6, up = k % 2 ? 1 : 0;
    s += quadN9b(atN9b(a, out, y1), atN9b(e, out, y1), atN9b(e, out, y2), atN9b(a, out, y2), ENDS_N9b[Math.floor(r() * 4)]);
    for (const w of [7, 14]) {
      const m = (a + e) / 2, q = up ? y1 + 1.5 : y2 - 1.5, t = up ? y1 + w + 3 : y2 - w - 3, A = atN9b(m - w, out, q), B = atN9b(m, out, t), C = atN9b(m + w, out, q);
      rings += `M${f(A[0])} ${f(A[1])} Q${f(B[0])} ${f(B[1])} ${f(C[0])} ${f(C[1])}`;
    }
  }
  return s + pth(rings, 'none', 1.1, 'rgba(150,98,44,.75)');
}
// What it stands on, which is all that is left when the boards have gone: a
// pale patch of ground, three beams on stones, and somebody who was asleep.
function pileFootN9b() {
  const P = PILE_N9b, W = P.wide * P.board, L = P.long;
  let s = quadN9b(atN9b(-26, -30, 0), atN9b(W + 14, -30, 0), atN9b(W + 14, L + 20, 0), atN9b(-26, L + 20, 0), '#b9a06c', 0, 'none');
  const beam = b => quadN9b(atN9b(0, b, P.foot - 5), atN9b(W, b, P.foot - 5), atN9b(W, b + 30, P.foot - 5), atN9b(0, b + 30, P.foot - 5), '#a9835a') + quadN9b(atN9b(0, b, 5), atN9b(W, b, 5), atN9b(W, b, P.foot - 5), atN9b(0, b, P.foot - 5), '#8a6644') + quadN9b(atN9b(0, b, 5), atN9b(0, b + 30, 5), atN9b(0, b + 30, P.foot - 5), atN9b(0, b, P.foot - 5), '#74532f');
  s += beam(L - 34) + beam(L / 2);
  const [hx, hy] = atN9b(24, 92, 0);
  s += g(`translate(${f(hx)},${f(hy)})`, hedgehogN9b());
  return s + beam(0);
}
// A hedgehog, half awake, 0,0 under the middle of him.
function hedgehogN9b() {
  let d = 'M-34 0';
  for (let i = 0; i <= 9; i++) { const a = Math.PI - i / 9 * Math.PI * .92, q = i / 9 * Math.PI * .92 + .17, b = Math.PI - q; d += ` L${f(Math.cos(a) * 33)} ${f(-Math.sin(a) * 30 - 2)} L${f(Math.cos(b) * 42)} ${f(-Math.sin(b) * 39 - 2)}`; }
  return ell(0, 1, 42, 5, 'rgba(60,40,20,.25)', 0, 'none') + pth(d + ' L32 0Z', '#7a5a3c', 2.2) + pth('M12 0 C10 -18 24 -24 36 -14 L50 -6 Q52 0 46 0Z', '#e9cfa4', 2.2) + circ(51, -6, 3.6, INK, 0, 'none') + circ(32, -11, 3.4, INK, 0, 'none') + circ(33, -12, 1.1, '#fff', 0, 'none') + pth('M-20 -10 l-6 -8 M-8 -14 l-4 -10 M6 -14 l-1 -10', 'none', 2, '#4b3522');
}
// The screen height of the top of the pile, when n rows are left (n can be
// 3.4: three rows, and one on its way).
const topN9b = n => PILE_N9b.foot + n * PILE_N9b.step;

/* ---------- the thin woodcutter, having his dinner on top of it ----------
   He sits on the edge with his legs hanging over, and he notices nothing at
   all. 0,0 is the edge he sits on. */
function dinnerN9b() {
  const sp = CUTTER_THIN, H = sp.H, seat = 138;
  EXTRA_POSES.breadN9b = ({ sx, sy }) => [[sx + 18, sy + 42], [15, sy + 24]];
  EXTRA_POSES.edgeN9b = ({ sx, sy }) => [[sx - 16, sy + 44], [sx - 21, -seat - 3]];
  const bread = g('rotate(-14)', pth('M-17 4 C-20 -10 16 -12 18 2 L16 9 L-15 9Z', '#d99a4e', 2) + pth('M-15 9 L16 9 L15 13 L-14 13Z', '#f4d35e', 1.6) + pth('M-14 13 L15 13 C16 20 -14 21 -14 13Z', '#e3ad62', 2));
  const body = person(sp, { arms: { L: 'edgeN9b', R: 'breadN9b' }, held: { R: g('translate(0,-9)', bread) }, face: { eyes: 'closed', brows: 'normal', mouth: 'smile' }, altFace: { eyes: 'closed', brows: 'shock', mouth: 'O' } });
  const legs = [-1, 1].map(k => limb(`M${k * 11} 0 Q${k * 17} 10 ${k * 16} 24 L${k * 17} 62`, H * .078, sp.pants) + ell(k * 20, 71, 16, 9, sp.shoes, 2.2)).join('');
  const soles = [-1, 1].map(k => limb(`M${k * 11} 0 L${k * 20} 10`, H * .078, sp.pants) + pth(`M${k * 22 - 11} 18 C${k * 22 - 13} -8 ${k * 22 + 13} -8 ${k * 22 + 11} 18 Q${k * 22} 24 ${k * 22 - 11} 18Z`, sp.shoes, 2.2)).join('');
  return `<clipPath id="lapN9b"><rect x="-120" y="-320" width="240" height="324"/></clipPath>` + g('', g(`translate(0,${seat})`, fineLines(body, .9)), { 'clip-path': 'url(#lapN9b)' }) + `${circ(-56, -4, 10.5, sp.skin, 2)}<g class="legsN9b">${legs}</g><g class="solesN9b" opacity="0">${soles}</g>`;
}

/* ---------- the notice ----------
   Nailed to a board on a post. Somebody has had an enormous bite out of the
   corner, paper, board and all. Nobody mentions it. A wasp likes the seal. */
function bittenOrderN9b() {
  const w = 134, h = 174, R = 92, n = 4;
  const at = i => { const a = Math.PI / 2 * i / n; return `${f(-w + Math.sin(a) * R * .95)} ${f(h - Math.cos(a) * R * 1.12)}`; };
  let bite = '';
  for (let i = 1; i <= n; i++) bite += ` A21.5 21.5 0 0 1 ${at(i)}`;
  const edge = `M${-w} ${-h} L${w} ${-h} L${w} ${h} L${at(n)}`, back = `M${at(0)}${bite}`;
  const shape = `M${at(0)}${bite} L${w} ${h} L${w} ${-h} L${-w} ${-h}Z`;
  let s = `<clipPath id="biteN9b"><path d="${shape}"/></clipPath>` + pth(shape, '#a67c4e', 0, 'none');
  s += `<g clip-path="url(#biteN9b)">${pth(`M${-w} -58 H${w} M${-w} 62 H${w}`, 'none', 2, '#6f5030')}${pth(`M-126 -120 q3 60 0 110 M127 -40 q-3 50 0 100 M-60 168 q50 -3 110 0`, 'none', 1.4, '#7d5a34')}${g('scale(1)', orderO4('coin'))}${pth(back, 'none', 15, '#f3dcae', { 'stroke-linecap': 'butt' })}${pth(back, 'none', 4, '#fffaf0', { 'stroke-linecap': 'butt' })}</g>`;
  s += pth(shape, 'none', 2.8);
  for (const [x, y] of [[-112, -150], [112, -152], [112, 148]]) s += circ(x, y, 5, '#8a8f94', 1.8) + circ(x - 1.5, y - 1.5, 1.5, '#e8edf0', 0, 'none');
  return s;
}
const waspN9b = () => `<g class="wingsN9b">${ell(-4, -13, 10, 6, 'rgba(255,255,255,.9)', 1.3, '#6b7a8a', { transform: 'rotate(-24 -4 -13)' })}${ell(7, -13, 9, 5.5, 'rgba(255,255,255,.9)', 1.3, '#6b7a8a', { transform: 'rotate(20 7 -13)' })}</g>` +
  pth('M-20 2 L-26 4 L-19 6Z', INK, 1) + ell(-7, 2, 14, 8, '#f3c133', 1.8) + pth('M-13 -4 q-3 6 0 12 M-6 -6 q-3 8 0 15 M1 -5 q-2 7 0 13', 'none', 3.4, INK, { 'stroke-linecap': 'butt' }) + circ(12, 0, 7, '#f3c133', 1.8) + circ(14, -1, 2, INK, 0, 'none') + pth('M15 -6 q5 -6 9 -5 M12 -7 q3 -7 7 -8', 'none', 1.5);

/* ---------- the king ---------- */
const KING_N9b = { x: 800, y: 792, k: 1.75 };
const kLocN9b = (X, Y) => [(X - KING_N9b.x) / KING_N9b.k, (Y - KING_N9b.y) / KING_N9b.k];
// An open hand: four fingers and a thumb, h the palm, a the way it points (in
// degrees), t which side the thumb is, w the width of his sleeve.
function handN9b([x, y], a, t, w, skin, spread = 15) {
  let s = ''; const at = (d, q) => { const r = (a + d) * Math.PI / 180; return [x + Math.cos(r) * q, y + Math.sin(r) * q]; };
  const finger = (d, q, wd) => { const p = at(d, q); return limb(`M${f(x)} ${f(y)} L${f(p[0])} ${f(p[1])}`, wd, skin); };
  s += finger(t * 68, w * 1.02, w * .33);
  for (const [i, q] of [[-1.5, 1.2], [-.5, 1.42], [.5, 1.4], [1.5, 1.16]]) {
    if (spread >= 12) { s += finger(i * spread, w * q, w * .3); continue; }
    // fingers held together, side by side
    const r = a * Math.PI / 180, ox = -Math.sin(r) * i * w * .36, oy = Math.cos(r) * i * w * .36;
    s += limb(`M${f(x + ox)} ${f(y + oy)} L${f(x + ox + Math.cos(r) * w * q)} ${f(y + oy + Math.sin(r) * w * q)}`, w * .3, skin);
  }
  return s + circ(x, y, w * .64, skin, 2.2) + circ(x, y, w * .58, skin, 0, 'none');
}
// A fist, or finger and thumb, with a coin in it.
function pinchN9b([x, y], w, skin) {
  return marketCoin(x - 1, y - w * 1.02, 9.4, 'silver') + circ(x - 1, y - w * 1.02, 9.4, 'none', 2.2) + circ(x, y, w * .66, skin, 2.2) +
    limb(`M${f(x - w * .42)} ${f(y)} L${f(x - w * .34)} ${f(y - w * .74)}`, w * .32, skin) + limb(`M${f(x + w * .42)} ${f(y)} L${f(x + w * .3)} ${f(y - w * .76)}`, w * .34, skin) + pth(`M${f(x - w * .3)} ${f(y + w * .1)} h${f(w * .55)} M${f(x - w * .28)} ${f(y + w * .32)} h${f(w * .5)}`, 'none', 1.3, 'rgba(110,60,30,.7)');
}
// The crown is a thing of its own, so that it can jump. Under it there is a
// good head of white hair, and one tuft that will not lie down.
function kingMoreN9b(cx, cy, r, e = {}) {
  const X = v => f(cx + v * r), Y = v => f(cy + v * r);
  let s = pth(`M${X(-1.05)} ${Y(.06)} C${X(-1.28)} ${Y(-.7)} ${X(-.8)} ${Y(-1.24)} ${X(0)} ${Y(-1.22)} C${X(.8)} ${Y(-1.24)} ${X(1.28)} ${Y(-.7)} ${X(1.05)} ${Y(.06)} L${X(.92)} ${Y(-.34)} C${X(.6)} ${Y(-.62)} ${X(-.6)} ${Y(-.62)} ${X(-.92)} ${Y(-.34)}Z`, KING.hair, 2.5);
  s += pth(`M${X(-.1)} ${Y(-1.18)} C${X(-.34)} ${Y(-1.32)} ${X(-.2)} ${Y(-1.46)} ${X(.02)} ${Y(-1.5)} C${X(-.04)} ${Y(-1.4)} ${X(.06)} ${Y(-1.34)} ${X(.2)} ${Y(-1.38)} C${X(.26)} ${Y(-1.34)} ${X(.24)} ${Y(-1.22)} ${X(.14)} ${Y(-1.16)}Z`, KING.hair, 2) + pth(`M${X(-.6)} ${Y(-.9)} Q${X(-.2)} ${Y(-1.06)} ${X(.1)} ${Y(-.84)} M${X(.3)} ${Y(-1)} Q${X(.66)} ${Y(-.92)} ${X(.84)} ${Y(-.56)}`, 'none', 1.5, '#b9b2a2');
  // dizzy: his eyes go round and round
  if (e.dizzy) for (const k of [-1, 1]) {
    const ex = cx + k * r * .38, ey = cy + r * .02; let d = `M${f(ex)} ${f(ey)}`;
    for (let i = 1; i <= 22; i++) { const a = i * .6 * k, q = r * .0112 * i; d += ` L${f(ex + Math.cos(a) * q)} ${f(ey + Math.sin(a) * q)}`; }
    s += circ(ex, ey, r * .28, '#fff', 1.8) + pth(d, 'none', 1.7);
  }
  // staring: as wide as his eyes will go. e.stare: which way, -1 to 1.
  if (e.stare !== undefined) for (const k of [-1, 1]) {
    const ex = cx + k * r * .37, ey = cy, n = r * (e.huge ? .29 : .22);
    s += ell(ex, ey, n, n * 1.1, '#fff', 1.8) + circ(ex + e.stare * n * .46, ey + (e.down ? n * .5 : 0), r * .085, INK, 0, 'none') + circ(ex + e.stare * n * .46 + r * .03, ey + (e.down ? n * .5 : 0) - r * .03, r * .028, '#fff', 0, 'none');
    s += pth(`M${f(ex - r * .2)} ${f(ey - n * 1.1 - r * .16)} Q${f(ex)} ${f(ey - n * 1.1 - r * .32)} ${f(ex + r * .2)} ${f(ey - n * 1.1 - r * .16)}`, 'none', r * .09, '#d8d2c4');
  }
  // shouting, with everything he has
  if (e.shout) s += pth(`M${X(-.36)} ${Y(.44)} C${X(-.3)} ${Y(.3)} ${X(.3)} ${Y(.3)} ${X(.36)} ${Y(.44)} C${X(.46)} ${Y(.86)} ${X(.24)} ${Y(1.14)} ${X(0)} ${Y(1.14)} C${X(-.24)} ${Y(1.14)} ${X(-.46)} ${Y(.86)} ${X(-.36)} ${Y(.44)}Z`, '#7a2a24', 2.2) + pth(`M${X(-.25)} ${Y(.98)} C${X(-.16)} ${Y(.76)} ${X(.16)} ${Y(.76)} ${X(.25)} ${Y(.98)} C${X(.14)} ${Y(1.13)} ${X(-.14)} ${Y(1.13)} ${X(-.25)} ${Y(.98)}Z`, '#e8858a', 0, 'none') + pth(`M${X(-.31)} ${Y(.43)} C${X(-.2)} ${Y(.34)} ${X(.2)} ${Y(.34)} ${X(.31)} ${Y(.43)} L${X(.27)} ${Y(.54)} Q${X(0)} ${Y(.48)} ${X(-.27)} ${Y(.54)}Z`, '#fff', 0, 'none');
  return s;
}
const KINGLY_N9b = Object.assign({}, KING, { hat: null, more: kingMoreN9b });
// His skirts fly out when he spins.
const flareN9b = back => G => {
  const { H, shY, waistY, tw } = G, E = '#fbf6ea', hem = -H * .1, w = H * .36;
  let s = pth(`M${f(-tw * 1.2)} ${f(waistY - H * .06)} C${f(-tw * 1.6)} ${f(waistY + H * .14)} ${f(-w * .8)} ${f(hem - H * .08)} ${f(-w)} ${f(hem)} Q${f(-w * .6)} ${f(hem + H * .05)} ${f(-w * .32)} ${f(hem + H * .012)} T${f(w * .3)} ${f(hem + H * .012)} T${f(w)} ${f(hem)} C${f(w * .8)} ${f(hem - H * .08)} ${f(tw * 1.6)} ${f(waistY + H * .14)} ${f(tw * 1.2)} ${f(waistY - H * .06)}Z`, KING.shirt, 2.5);
  s += pth(`M${f(-w)} ${f(hem)} Q${f(-w * .6)} ${f(hem + H * .05)} ${f(-w * .32)} ${f(hem + H * .012)} T${f(w * .3)} ${f(hem + H * .012)} T${f(w)} ${f(hem)}`, 'none', 20, INK) + pth(`M${f(-w)} ${f(hem)} Q${f(-w * .6)} ${f(hem + H * .05)} ${f(-w * .32)} ${f(hem + H * .012)} T${f(w * .3)} ${f(hem + H * .012)} T${f(w)} ${f(hem)}`, 'none', 15, E);
  s += pth(`M${f(-tw * .8)} ${f(waistY)} Q${f(-tw)} ${f(waistY + H * .2)} ${f(-w * .6)} ${f(hem - 8)} M${f(tw * .8)} ${f(waistY)} Q${f(tw)} ${f(waistY + H * .2)} ${f(w * .6)} ${f(hem - 8)}`, 'none', 1.8, '#6d1a1e');
  if (back) s += pth(`M0 ${f(shY + H * .12)} L0 ${f(hem)}`, 'none', 1.8, '#6d1a1e');
  else s += pth(`M${f(-H * .03)} ${f(shY + H * .11)} L${f(-H * .06)} ${f(hem + 4)} L${f(H * .06)} ${f(hem + 4)} L${f(H * .03)} ${f(shY + H * .11)}Z`, E, 1.6);
  return s;
};
// The back of him: white hair all the way down, and no face.
const KING_BEHIND_N9b = Object.assign({}, KINGLY_N9b, {
  beard: false, front: G => {
    const { H, shW, shY, waistY, tw, hipW } = G;
    return pth(`M${f(-tw * 1.1)} ${f(shY + H * .04)} L${f(tw * 1.1)} ${f(shY + H * .04)} L${f(hipW * 1.6)} ${f(-H * .1)} L${f(-hipW * 1.6)} ${f(-H * .1)}Z`, KING.shirt, 0, 'none') + flareN9b(true)(G) +
      pth(`M${f(-shW * 1.08)} ${f(shY + H * .05)} Q${f(-shW * 1.1)} ${f(shY - H * .03)} ${f(-shW * .5)} ${f(shY - H * .03)} L${f(shW * .5)} ${f(shY - H * .03)} Q${f(shW * 1.1)} ${f(shY - H * .03)} ${f(shW * 1.08)} ${f(shY + H * .05)} Q${f(shW * .5)} ${f(shY + H * .15)} 0 ${f(shY + H * .14)} Q${f(-shW * .5)} ${f(shY + H * .15)} ${f(-shW * 1.08)} ${f(shY + H * .05)}Z`, '#fbf6ea', 2) + ermineSpots(-shW * .8, shY + H * .05, shW * 1.6, H * .06, 6);
  },
  more: (cx, cy, r) => { const X = v => f(cx + v * r), Y = v => f(cy + v * r); return pth(`M${X(-1.08)} ${Y(.2)} C${X(-1.3)} ${Y(-.7)} ${X(-.8)} ${Y(-1.24)} ${X(0)} ${Y(-1.22)} C${X(.8)} ${Y(-1.24)} ${X(1.3)} ${Y(-.7)} ${X(1.08)} ${Y(.2)} C${X(1.1)} ${Y(.8)} ${X(.8)} ${Y(1.3)} ${X(.5)} ${Y(1.42)} Q${X(.2)} ${Y(1.26)} ${X(0)} ${Y(1.46)} Q${X(-.2)} ${Y(1.26)} ${X(-.5)} ${Y(1.42)} C${X(-.8)} ${Y(1.3)} ${X(-1.1)} ${Y(.8)} ${X(-1.08)} ${Y(.2)}Z`, KING.hair, 2.5) + pth(`M${X(-.5)} ${Y(-.6)} Q${X(-.6)} ${Y(.4)} ${X(-.4)} ${Y(1.1)} M${X(.5)} ${Y(-.6)} Q${X(.6)} ${Y(.4)} ${X(.4)} ${Y(1.1)} M${X(0)} ${Y(-.7)} L${X(0)} ${Y(1.16)}`, 'none', 1.4, '#b9b2a2'); }
});
// Everything he does, one drawing for each. The elbows and hands are places
// in the picture.
const KING_DOES_N9b = {
  // as we first see him: “I never said that!”, one hand on his heart
  me: { L: [[700, 512], [774, 466]], R: [[890, 486], [930, 408]], face: { mouth: 'O', stare: -.5 }, hands: [['L', -8, -1, 7], ['R', -66, -1, 16]] },
  // his hand out for it, and then
  ask: { L: [[704, 512], [664, 452]], R: [[898, 500], [878, 560]], face: { eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' }, hands: [['R', 96, 1, 11], ['L', -104, 1, 13]] },
  // given the coin: a hand held out flat for it, pleased
  take: { L: [[704, 508], [668, 462]], R: [[898, 500], [878, 560]], face: { eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' }, hands: [['R', 96, 1, 11]], coin: true },
  // watching the boards go by: first rather pleased, then not so sure
  nod: { L: [[704, 508], [668, 462]], R: [[898, 500], [878, 560]], face: { eyes: 'open', look: 1, brows: 'normal', mouth: 'smile' }, hands: [['R', 96, 1, 11]], coin: true },
  hmm: { L: [[704, 508], [668, 462]], R: [[898, 500], [878, 560]], face: { brows: 'shock', mouth: 'small', stare: .9 }, hands: [['R', 70, 1, 18]], coin: true },
  spin: { L: [[690, 440], [620, 410]], R: [[910, 440], [980, 410]], sp: Object.assign({}, KINGLY_N9b, { front: flareN9b(false) }), face: { brows: 'shock', mouth: 'O', dizzy: true }, hands: [['R', -20, -1, 18]], coin: true },
  back: { L: [[690, 440], [620, 410]], R: [[910, 440], [980, 410]], sp: KING_BEHIND_N9b, face: {}, hands: [['L', 200, 1, 18]], coinR: true },
  dizzy: { L: [[690, 486], [632, 452]], R: [[912, 480], [962, 430]], face: { brows: 'puzzled', mouth: 'puzzled', dizzy: true }, hands: [['R', -50, -1, 18]], coin: true },
  // one coin?
  look: { L: [[690, 512], [664, 420]], R: [[898, 500], [878, 560]], face: { brows: 'puzzled', mouth: 'small', stare: -.9, down: true }, hands: [['R', 96, 1, 11]], coin: true },
  gone: { L: [[690, 512], [664, 420]], R: [[898, 500], [878, 560]], face: { brows: 'shock', mouth: 'small', stare: -1, huge: true }, hands: [['R', 60, 1, 20]], coin: true },
  shout: { L: [[690, 350], [664, 248]], R: [[910, 350], [892, 244]], face: { stare: 0, huge: true, shout: true, mouth: 'small' }, hands: [['R', -78, -1, 18]], coin: true },
  phew: { L: [[704, 508], [668, 462]], R: [[886, 512], [816, 496]], face: { eyes: 'closed', brows: 'normal', mouth: 'smile' }, hands: [['R', 190, 1, 7]], coin: true },
  gave: { L: [[704, 512], [664, 452]], R: [[886, 512], [816, 496]], face: { eyes: 'closed', brows: 'normal', mouth: 'smile' }, hands: [['R', 190, 1, 7], ['L', -104, 1, 13]] }
};
function kingDoesN9b(name) {
  const d = KING_DOES_N9b[name], loc = p => kLocN9b(...p), w = KING.H * .06, sp = d.sp || KINGLY_N9b;
  EXTRA_POSES['kL' + name + 'N9b'] = () => d.L.map(loc);
  EXTRA_POSES['kR' + name + 'N9b'] = () => d.R.map(loc);
  let s = person(sp, { arms: { L: 'kL' + name + 'N9b', R: 'kR' + name + 'N9b' }, face: d.face });
  for (const [side, a, t, spread] of d.hands) s += handN9b(loc(d[side][1]), a, t, w, KING.skin, spread);
  if (d.coin) s += pinchN9b(loc(d.L[1]), w, KING.skin);
  if (d.coinR) s += pinchN9b(loc(d.R[1]), w, KING.skin);
  return fineLines(s, .7);
}

/* ---------- the boards on the run ----------
   Somebody's legs, running to the right: two drawings, turn and turn about. */
function legsN9b(x, k, pants, shoes, far) {
  const A = [`M0 -96 L26 -62 L20 -14`, `M0 -96 L-14 -52 L-52 -34`], B = [`M0 -96 L8 -52 L-4 -12`, `M0 -96 L18 -58 L-16 -30`];
  const shoe = (px, py, r) => g(`translate(${px},${py}) rotate(${r})`, pth('M-10 -8 L-10 8 L20 8 C22 -2 8 -4 6 -8Z', shoes, 2.4));
  const one = (L, sh) => limb(L[1], 20, far) + shoe(...sh[1]) + limb(L[0], 20, pants) + shoe(...sh[0]);
  return g(`translate(${x},0) scale(${k})`, `<g class="stepAN9b">${one(A, [[22, -10, -14], [-58, -30, 78]])}</g><g class="stepBN9b">${one(B, [[-2, -8, 4], [-22, -24, 52]])}</g>`);
}
// A load of boards seen from the side, n high, w wide, its bottom at y.
function loadN9b(y, w, n, th, seed) {
  const r = rng(seed); let s = '';
  for (let i = 0; i < n; i++) { const dx = (r() - .5) * th * 1.1; s += plank(-w / 2 + dx, y - (i + 1) * th, w, th, SIDES_N9b[Math.floor(r() * 3)]); }
  return s;
}
// The four loads, each bigger than the one before, 0,0 on the ground under them.
function runnersN9b() {
  const out = [];
  // one: the biggest woodcutter, with one board
  const big = CUTTER_BIG; EXTRA_POSES.onShoulderN9b = ({ sx, side }) => [[sx + side * 24, -178], [side * 62, -207]];
  let s = person(big, { arms: { L: 'onShoulderN9b', R: 'onShoulderN9b' }, legs: 'stride', face: { eyes: 'open', look: 1, brows: 'normal', mouth: 'grin' } });
  s += plank(-150, -226, 300, 19, SIDES_N9b[0]) + [-1, 1].map(k => rimFingers4(k * 62, -211, k * 62, -260, big.skin, 7.5)).join('');
  out.push(g('scale(1.42,1.36)', fineLines(s, .85)));
  // two: the one with the beard, looking over the top of six
  const two = WOODCUTTER; EXTRA_POSES.underN9b = ({ sx, side }) => [[sx + side * 20, -130], [side * 54, -100]];
  s = person(two, { arms: { L: 'underN9b', R: 'underN9b' }, legs: 'stride', face: { eyes: 'open', look: 1, brows: 'shock', mouth: 'flat' } });
  s += loadN9b(-104, 250, 6, 17, 5) + [-1, 1].map(k => rimFingers4(k * 54, -100, k * 54, -150, two.skin, 7.5)).join('');
  out.push(g('scale(1.36)', fineLines(s, .85)));
  // three: nothing but a cap, a great many boards, and a pair of legs
  s = legsN9b(0, 1, WOODCUTTER2.pants, WOODCUTTER2.shoes, '#3c3128') + g('translate(0,-272)', head(WOODCUTTER2, 0, 0, 23, { eyes: 'up', brows: 'shock' })) + loadN9b(-84, 262, 11, 17, 9) + [-1, 1].map(k => rimFingers4(k * 84, -80, k * 84, -130, WOODCUTTER2.skin, 8)).join('');
  out.push(g('scale(1.36)', fineLines(s, .85)));
  // four: all the rest of it, on ever so many legs
  s = [-170, -58, 54, 166].map((x, i) => legsN9b(x, 1.28, [big.pants, two.pants, CUTTER_THIN.pants, WOODCUTTER2.pants][i], '#33261c', '#3c3128')).join('') + loadN9b(-106, 500, 29, 25, 21) + [-170, -58, 54, 166].map(x => rimFingers4(x + 24, -102, x + 24, -150, big.skin, 10)).join('');
  out.push(s);
  return out;
}

/* ---------- page 9b ---------- */
const COIN_N9b = [664, 656], HELD_N9b = [666, 430];            // the coin on its block, and where his hand will have it
// Page 9b: “Our foreman told us the king said to sell a whole pile of boards
// for one silver coin.” “I never said that!” said the king. From low down:
// the pile goes up and up, and beside it, on a chopping block, is one small
// coin. The youngest shows the king: that, for that.
function p4PageN9b() {
  const P = PILE_N9b, r = rng(909), K = KING_N9b;
  let s = middaySky('skyN9b', 600);
  s += cloud(700, 92, 120) + cloud(1120, 440, 70) + cloud(66, 250, 84);
  s += bareMountain(560, 636, 1180, 400, { track: false });
  s += pth('M-10 612 C240 596 520 610 760 600 C940 594 1080 600 1210 592 L1210 810 L-10 810Z', '#cdb483', 2.4, '#9a7f4e');
  for (const [x, y, w] of [[36, 640, 12], [668, 628, 10], [744, 640, 13], [610, 620, 9], [1186, 640, 12], [330, 622, 9], [190, 626, 10], [470, 632, 11]]) s += stump(x, y, w);
  s += g('translate(966,654) scale(.4)', windmillMill({ gust: true, nocog: true }));
  s += pth('M-10 664 C260 652 620 668 900 660 C1040 656 1130 660 1210 654 L1210 810 L-10 810Z', '#dcc797', 2, '#b39a64');
  s += pth('M30 786 q30 -6 60 0 M420 770 q24 -5 50 1 M960 786 q40 -7 76 0 M1120 700 q24 -4 50 1', 'none', 2, '#b89c66');
  // ---- where the pile stands, and the pile ----
  s += `<g class="pileN9b">${pileFootN9b()}`;
  for (let i = 0; i < P.rows; i++) s += `<g class="rowN9b">${rowN9b(i, r)}</g>`;
  const seat = atN9b(118, -6, topN9b(P.rows));
  s += `<g class="dinnerN9b" transform="translate(${f(seat[0])},${f(seat[1])})">${g(`scale(${f(seat[2] * 100) / 100})`, dinnerN9b())}</g></g>`;
  s += sawdust4(44, 742, 60) + sawdust4(606, 700, 44);

  // ---- the notice on its post ----
  s += ell(1046, 742, 60, 8, 'rgba(70,50,20,.26)', 0, 'none') + timber(1030, 14, 30, 728, '#8a6a48');
  s += `<g data-tap="waspN9b" data-px="1046" data-py="212"><g transform="translate(1046,212)"><g class="flapN9b">${bittenOrderN9b()}</g></g><g transform="translate(1088,322)"><g class="waspN9b">${g('scale(-1.15,1.15)', waspN9b())}</g></g></g>`;

  // ---- the first three loads go by behind everybody ----
  const load = runnersN9b();
  for (let i = 0; i < 3; i++) s += `<g class="loadN9b" visibility="hidden" transform="translate(-900,742)">${load[i]}</g>`;

  // ---- the prince, under the notice, working it out ----
  EXTRA_POSES.thinkN9b = ({ sx, sy, H, r, headCY }) => [[sx + H * .12, sy + H * .11], [r * .62, headCY + r * 1.16]];
  s += ell(1088, 772, 76, 9, 'rgba(70,50,20,.24)', 0, 'none') + g('translate(1088,770) scale(1.56)', fineLines(person(PRINCE, { arms: { L: 'hip', R: 'thinkN9b' }, face: { eyes: 'open', look: -1, brows: 'puzzled', mouth: 'puzzled' }, altFace: { eyes: 'wide', brows: 'shock', mouth: 'O' } }), .75)).replace('<g transform="translate(1088', '<g class="princeN9b" transform="translate(1088');

  // ---- the biggest woodcutter ----
  s += `<g class="bigN9b">${ell(612, 738, 78, 9, 'rgba(70,50,20,.24)', 0, 'none')}${g('translate(612,736) scale(1.5,1.36)', fineLines(person(CUTTER_BIG, { arms: { L: 'hip', R: 'gesture' }, face: { eyes: 'open', look: 1, brows: 'worried', mouth: 'say' } }), .8))}</g>`;

  // ---- the king ----
  s += ell(K.x, K.y + 2, 130, 13, 'rgba(70,50,20,.26)', 0, 'none');
  s += `<g class="kingN9b" transform="translate(${K.x},${K.y}) scale(${K.k})"><g class="turnN9b">`;
  for (const name in KING_DOES_N9b) s += `<g class="doesN9b" data-does="${name}"${name === 'me' ? '' : ' opacity="0"'}>${kingDoesN9b(name)}</g>`;
  s += `<g class="crownN9b">${fineLines(courtHat(KING, 0, -268.95, 27), .7)}</g></g></g>`;
  s += `<g class="whirlN9b" opacity="0">${[[-96, 470, 1], [-10, 560, 1.15], [70, 660, 1.3], [-150, 400, .8]].map(([d, y, k]) => g(`translate(${K.x},${y}) scale(${k})`, pth('M-118 -6 C-60 26 60 26 118 -6', 'none', 7, 'rgba(255,255,255,.85)') + pth('M-96 -16 C-40 8 50 6 92 -14', 'none', 4, 'rgba(255,255,255,.7)'))).join('')}</g>`;

  // ---- the youngest, showing him ----
  const yx = 508, yy = 790, yk = 1.68, inY = (x, y) => [(x - yx) / yk, (y - yy) / yk], w = CUTTER_YOUNG.H * .06;
  const young = (arms, hands, face) => { const nm = 'y' + face.pose; EXTRA_POSES[nm + 'LN9b'] = () => arms.L.map(p => inY(...p)); EXTRA_POSES[nm + 'RN9b'] = () => arms.R.map(p => inY(...p)); return fineLines(person(CUTTER_YOUNG, { arms: { L: nm + 'LN9b', R: nm + 'RN9b' }, face }) + hands.map(([p, a, t, sp]) => handN9b(inY(...p), a, t, w, CUTTER_YOUNG.skin, sp)).join(''), .72); };
  s += ell(yx, yy + 2, 88, 11, 'rgba(70,50,20,.24)', 0, 'none') + `<g class="youngN9b" transform="translate(${yx},${yy}) scale(${yk})">`;
  s += `<g class="ydoesN9b" data-does="show">${young({ L: [[418, 590], [398, 530]], R: [[582, 606], [616, 640]] }, [[[398, 530], -108, 1, 17], [[616, 640], 12, -1, 11]], { pose: 'show', eyes: 'open', look: 1, brows: 'worried', mouth: 'say' })}</g>`;
  s += `<g class="ydoesN9b" data-does="pay" opacity="0">${young({ L: [[430, 620], [442, 690]], R: [[590, 560], [604, 492]] }, [[[442, 690], 90, -1, 9], [[604, 492], -58, -1, 15]], { pose: 'pay', eyes: 'open', look: 1, brows: 'normal', mouth: 'flat' })}</g>`;
  s += `<g class="ydoesN9b" data-does="solemn" opacity="0">${young({ L: [[430, 620], [442, 690]], R: [[576, 612], [528, 592]] }, [[[442, 690], 90, -1, 9], [[528, 592], 188, 1, 8]], { pose: 'solemn', eyes: 'closed', brows: 'worried', mouth: 'flat' })}</g></g>`;

  // ---- the chopping block, with the coin on it ----
  s += `<g class="blockN9b">${ell(664, 786, 74, 10, 'rgba(70,50,20,.3)', 0, 'none')}${pth('M610 676 L604 776 Q606 786 620 786 L708 786 Q722 786 724 776 L718 676Z', '#7a5636', 2.6)}${pth('M622 700 q-3 40 -5 76 M640 704 q3 36 0 78 M690 704 q-2 38 3 76 M708 698 q2 40 4 72 M666 722 q-3 24 0 54', 'none', 2, '#543820')}${ell(664, 676, 54, 15, '#ecd09a', 2.4)}${ell(664, 676, 36, 9.5, 'none', 1.3, '#b98a4a')}${ell(664, 676, 17, 4.4, 'none', 1.3, '#b98a4a')}</g>`;
  s += `<g class="coinN9b" transform="translate(${COIN_N9b})">${circ(0, 0, 15, '#fff', 0, 'none', { opacity: .01 })}${marketCoin(0, 0, 15, 'silver')}${circ(0, 0, 15, 'none', 2.4)}${g('translate(17,-15)', star4(0, 0, 11, '#fffbea', { class: 'twink4' }))}</g>`;

  // ---- and all the rest of it, right in front of us ----
  s += `<g class="loadN9b" visibility="hidden" transform="translate(-900,818)">${load[3]}</g>`;
  // what can be tapped, over the top of it all
  s += `<g data-tap="soldN9b" data-px="664" data-py="600">${pth(lineN9b([atN9b(506, 0, 0), atN9b(0, 0, 0), atN9b(0, 700, 0), atN9b(0, 700, 596), atN9b(0, 0, 596), atN9b(506, 0, 596)]) + 'Z', 'transparent', 0, 'none')}${rct(430, 250, 490, 540, 'transparent', 0, 'none')}</g>`;
  return s;
}

/* ---------- the tap ----------
   SOLD! The youngest solemnly pays the king one coin. Off go the boards: one,
   then six, then a stack with a cap on top, and then all the rest, on ever so
   many legs, so fast that the king spins like a top. And there he stands,
   with nothing where the pile used to be, and one small coin. “ONE coin?! I
   never said that!” His crown jumps right off. So they bring it all back.
   Times in milliseconds. go: when each load sets off, how long it takes, and
   where from and to. */
const WHEN_N9b = {
  coin: 120, caught: 520,
  go: [{ at: 620, ms: 1250, from: 640, to: 1420, rows: 1 }, { at: 1180, ms: 900, from: 600, to: 1430, rows: 6 }, { at: 1640, ms: 640, from: 560, to: 1430, rows: 8 }, { at: 2000, ms: 680, from: -420, to: 1560, rows: 11 }],
  spin: 2320, still: 3200, look: 3480, gone: 3980, shout: 4500, back: 5250, full: 6000, pay: 6020, end: 6500
};
// When each row leaves (the top one first), and when it comes home (the
// bottom one first).
const LEAVE_N9b = (() => { const out = []; WHEN_N9b.go.forEach(l => { for (let i = 0; i < l.rows; i++) out.push(l.at - 60 + i * Math.min(70, 330 / l.rows)); }); return out.reverse(); })();
const COME_N9b = i => WHEN_N9b.back + 130 + i * (WHEN_N9b.full - WHEN_N9b.back - 260) / PILE_N9b.rows;
const showOneN9b = (els, name) => els.forEach(e => e.setAttribute('opacity', e.dataset.does === name ? 1 : 0));

function drawN9b(el, t) {
  const W = WHEN_N9b, n = PILE_N9b.rows, over = t <= 0 || t >= W.end;
  // the pile: how much of it there is
  let left = 0, moving = 0;
  el.rows.forEach((row, i) => {
    const out = slideN00(t, LEAVE_N9b[i], LEAVE_N9b[i] + 210), home = slideN00(t, COME_N9b(i), COME_N9b(i) + 110), here = t < W.back ? 1 - out : home;
    left += here; if (here > 0 && here < 1) moving++;
    const gone = here <= 0;
    row.setAttribute('visibility', gone ? 'hidden' : 'visible');
    row.setAttribute('transform', here >= 1 || gone ? '' : t < W.back ? `translate(${f(out * 210)},${f(out * 26 - Math.sin(out * Math.PI) * 16)})` : `translate(0,${f((1 - home) * -46)})`);
  });
  // the thin one goes down with it, and up with it, and eats his dinner
  const hop = t > W.full - 130 && t < W.full + 250 ? Math.sin((t - W.full + 130) / 380 * Math.PI) * 26 : 0;
  const seat = atN9b(118, -6, topN9b(left)), low = left < 2.6;
  el.dinner.setAttribute('transform', `translate(${f(seat[0])},${f(seat[1] - hop)})`);
  el.legs.setAttribute('opacity', low ? 0 : 1); el.soles.setAttribute('opacity', low ? 1 : 0);
  el.munch.style.opacity = !over && Math.floor(t / 210) % 2 ? 1 : 0;

  // the loads going by, and the biggest one coming back
  W.go.forEach((l, i) => {
    let u = (t - l.at) / l.ms, a = l.from, b = l.to, turn = 1;
    if (i === 3 && t >= W.back) { u = (t - W.back) / (W.full - W.back + 60); a = 1560; b = -420; turn = -1; }
    const on = u > 0 && u < 1, x = a + (b - a) * u, y = i < 3 ? 742 : 818;
    el.loads[i].setAttribute('visibility', on ? 'visible' : 'hidden');
    if (!on) return;
    const beat = [150, 110, 75, 62][i], step = Math.floor(t / beat) % 2;
    el.loads[i].setAttribute('transform', `translate(${f(x)},${f(y - Math.abs(Math.sin(t / beat * Math.PI)) * [9, 9, 10, 12][i])}) rotate(${f(Math.sin(t / beat * Math.PI) * [1.6, 1.8, 2, 1.1][i])}) scale(${turn},1)`);
    el.loads[i].querySelectorAll('.stepAN9b').forEach(e => e.setAttribute('visibility', step ? 'hidden' : 'inherit'));
    el.loads[i].querySelectorAll('.stepBN9b').forEach(e => e.setAttribute('visibility', step ? 'inherit' : 'hidden'));
  });
  // the biggest woodcutter is off carrying until the boards come home
  const home = W.back + 330;
  el.big.setAttribute('visibility', t >= W.go[0].at && t < home ? 'hidden' : 'visible');

  // the king
  let does = 'me', sx = 1, lean = 0, up = 0, squash = 1, crown = 0, roll = 0;
  if (!over) {
    const bump = W.go.map(l => l.at + l.ms * .5);
    if (t < W.caught) does = t < 160 ? 'me' : 'ask';
    else if (t < W.go[0].at + 420) does = 'take';
    else if (t < W.go[1].at + 420) does = 'nod';
    else if (t < W.spin) does = 'hmm';
    else if (t < W.still) {
      // round and round, slowing down
      const u = (t - W.spin) / (W.still - W.spin), turns = 5.5 * (1 - (1 - u) ** 1.8), c = Math.cos(turns * Math.PI * 2);
      does = c >= 0 ? 'spin' : 'back'; sx = Math.max(.12, Math.abs(c)); up = Math.sin(u * Math.PI) * 14; lean = Math.sin(u * 20) * 5;
    } else if (t < W.look) { does = 'dizzy'; lean = Math.sin((t - W.still) / 60) * 5 * (1 - (t - W.still) / (W.look - W.still)); }
    else if (t < W.gone) does = 'look';
    else if (t < W.shout) { does = 'gone'; lean = -7 * slideN00(t, W.gone, W.gone + 160); }
    else if (t < W.back + 480) {
      does = 'shout';
      const u = t - W.shout; up = u < 320 ? Math.sin(u / 320 * Math.PI) * 30 : 0; squash = 1 + .05 * Math.exp(-u / 200) * Math.cos(u / 40); lean = u > 320 && u < 760 ? Math.sin(u / 28) * 1.4 : 0;
      // up goes the crown, over and over, and down on his head again
      const v = u / 900; if (v < 1) { crown = 4 * 80 * v * (1 - v); roll = 360 * slideN00(v, 0, 1); }
    } else does = t < W.pay ? 'phew' : 'gave';
    if (t < W.spin) for (const b of bump) { const d = t - b; if (d > 0 && d < 240) crown += Math.sin(d / 240 * Math.PI) * 5; }
  }
  showOneN9b(el.does, does);
  const K = KING_N9b;
  el.king.setAttribute('transform', `translate(${K.x},${f(K.y - up)}) rotate(${f(lean)}) scale(${f(K.k / Math.sqrt(squash))},${f(K.k * squash)})`);
  el.turn.setAttribute('transform', `scale(${f(sx * 100) / 100},1)`);
  el.crown.setAttribute('transform', crown || roll ? `translate(0,${f(-crown)}) rotate(${f(roll)} 0 -300)` : '');
  el.whirl.setAttribute('opacity', !over && t > W.spin && t < W.still ? f(.9 * Math.sin((t - W.spin) / (W.still - W.spin) * Math.PI)) : 0);

  // the youngest, and the coin: to the king's hand, and back to the block
  showOneN9b(el.ydoes, over || t >= W.end - 120 ? 'show' : t < W.caught + 250 ? 'pay' : t < W.pay - 200 ? 'solemn' : 'pay');
  const held = t >= W.caught && t < W.pay, going = !over && !held;
  el.coin.setAttribute('visibility', held ? 'hidden' : 'visible');
  let p = COIN_N9b, high = 0, spin = 1;
  if (going && t < W.caught) { const u = slideN00(t, W.coin, W.caught); p = mixPtN9b(COIN_N9b, HELD_N9b, u); high = 4 * 70 * u * (1 - u); spin = u > 0 ? Math.cos(u * Math.PI * 4) : 1; }
  if (going && t >= W.pay) { const u = slideN00(t, W.pay, W.end - 90); p = mixPtN9b(HELD_N9b, COIN_N9b, u); high = 4 * 50 * u * (1 - u); spin = Math.cos(u * Math.PI * 4); }
  el.coin.setAttribute('transform', `translate(${f(p[0])},${f(p[1] - high)}) scale(${f(Math.max(.14, Math.abs(spin)) * 100) / 100},1)`);

  // the wind of it: the notice flaps, and the prince stares
  const gust = (a, ms) => t > a && t < a + ms ? Math.sin((t - a) / ms * Math.PI) * Math.sin((t - a) / 45) : 0;
  el.flap.setAttribute('transform', over ? '' : `rotate(${f(3.4 * gust(W.go[3].at + 360, 700) + 2.4 * gust(W.shout, 600))})`);
  el.prince.style.opacity = !over && t > W.go[2].at + 300 && t < W.full ? 1 : 0;
}
const mixPtN9b = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];

// The moving parts of this page, looked up once.
function partsN9b(pg) {
  if (pg._partsN9b) return pg._partsN9b;
  const one = q => pg.querySelector('.pic ' + q), all = q => [...pg.querySelectorAll('.pic ' + q)];
  return pg._partsN9b = { rows: all('.rowN9b'), dinner: one('.dinnerN9b'), legs: one('.dinnerN9b .legsN9b'), soles: one('.solesN9b'), munch: one('.dinnerN9b .altface'), loads: all('.loadN9b'), big: one('.bigN9b'), king: one('.kingN9b'), turn: one('.turnN9b'), does: all('.doesN9b'), crown: one('.crownN9b'), whirl: one('.whirlN9b'), ydoes: all('.ydoesN9b'), coin: one('.coinN9b'), flap: one('.flapN9b'), prince: one('.princeN9b .altface') };
}
function tapSoldN9b(c) {
  const pg = c.pg, W = WHEN_N9b;
  if (pg._busyN9b) return;
  pg._busyN9b = true;
  const el = partsN9b(pg), still = reduceMotion.matches;
  if (still) c.pop(500, 130, 'I never said that!', 66);
  else {
    c.pop(600, 372, 'one coin!', 42, 60);
    c.later(() => c.pop(300, 340, 'whoosh!', 72), W.go[3].at + 420);
    c.later(() => c.pop(450, 372, '…one coin?', 44), W.look + 60);
    c.later(() => { c.pop(500, 84, 'ONE coin?!', 56); c.pop(500, 160, 'I never said that!', 66, 220); c.sparks(KING_N9b.x, 300, 16, ['#fff4c0', '#f0d47a', '#ffffff'], 190, 2); }, W.shout);
    c.later(() => { c.pop(300, 620, 'THUMP!', 62); c.sparks(330, 690, 16, ['#ecd09a', '#dcc797', '#fff8e0'], 220, 2); }, W.full - 60);
  }
  playN00(c, W.end, t => drawN9b(el, t), W.shout + 200, () => { pg._busyN9b = false; });
}
// The notice: the wasp flies round it, and comes straight back to the seal.
function tapWaspN9b(c) {
  const el = c.el.querySelector('.waspN9b');
  if (el._busy || c.pg._busyN9b) return;
  el._busy = true;
  c.pop(960, 430, 'bzzzz!', 36);
  playN00(c, 1900, t => {
    const u = slideN00(t, 0, 1900), a = u * Math.PI * 2;
    el.setAttribute('transform', t >= 1900 ? '' : `translate(${f(-150 * Math.sin(a) * (1 + .2 * Math.sin(a * 2)))},${f(-120 * (1 - Math.cos(a)) + Math.sin(t / 45) * 7 * Math.sin(u * Math.PI))}) scale(${a < Math.PI * .5 || a > Math.PI * 1.5 ? 1 : -1},1)`);
  }, 950, () => { el._busy = false; });
}

/* ---------- beside the words: what is in a board ----------
   The line of time is itself a board, and it is to scale: one line of grain
   for every year. Eighty of them are growing; then a cut too thin to draw any
   thinner; and one year more for drying. Tap it and the years go by. */
const TIME_N9b = { x: 48, year: 6.15, years: 80, top: 262, deep: 50 };
const yearN9b = n => TIME_N9b.x + n * TIME_N9b.year;
// A mountain pine, h tall, standing at 0,0.
function pineN9b(h) {
  if (h < 24) return pth(`M0 0 V${-h * .6}`, 'none', 2.4, SEPIA) + pth(`M0 ${-h * .35} q-9 -2 -10 -9 q8 0 10 9 q2 -9 10 -9 q-1 8 -10 9Z M0 ${-h * .5} q-5 -6 0 -13 q5 7 0 13Z`, '#6f9a48', 1.5, '#3f6427');
  const w = h * .46, t = Math.max(3.5, h * .07);
  let s = rct(-t / 2, -h * .22, t, h * .22, '#8a5a34', 1.6, SEPIA);
  for (const [b, e, k] of [[.14, .56, 1], [.36, .78, .78], [.58, 1, .54]]) s += pth(`M${f(-w / 2 * k)} ${f(-h * b)} Q${f(-w * .14 * k)} ${f(-h * (b + e) * .47)} 0 ${f(-h * e)} Q${f(w * .14 * k)} ${f(-h * (b + e) * .47)} ${f(w / 2 * k)} ${f(-h * b)} Q0 ${f(-h * (b - .045))} ${f(-w / 2 * k)} ${f(-h * b)}Z`, '#4f8552', 1.8, '#274a2c');
  return s;
}
const TREES_N9b = [[1, 16], [20, 62], [40, 104], [60, 138], [79, 164]];
function vTimeN9b() {
  const T = TIME_N9b, y0 = T.top, y1 = y0 + T.deep, end = yearN9b(80), dry = yearN9b(81);
  let s = vigSheet('What Is In a Board?', 4092, 32);
  s += `<g data-tap="yearsN9b" data-px="300" data-py="240">${rct(22, 74, 556, 404, 'transparent', 0, 'none')}`;
  // the trees: the same one, getting bigger
  s += TREES_N9b.map(([n, h]) => `<g transform="translate(${f(yearN9b(n) + (n === 79 ? -28 : n === 1 ? 6 : 0))},${y0})"><g class="treeN9b">${pineN9b(h)}</g></g>`).join('');
  // the board
  s += rct(T.x, y0, dry - T.x, T.deep, '#f3e2ba', 2.6, SEPIA);
  s += `<clipPath id="yearsClipN9b"><rect class="yearsWideN9b" x="${T.x}" y="${y0 - 4}" width="${f(end - T.x)}" height="${T.deep + 8}"/></clipPath><g clip-path="url(#yearsClipN9b)">${rct(T.x, y0, end - T.x, T.deep, '#dfb673', 0, 'none')}`;
  const r = rng(80);
  let thin = '', bold = '';
  for (let n = 1; n < T.years; n++) { const x = yearN9b(n), q = (r() - .5) * 2.4, d = `M${f(x)} ${y0 + 1} q${f(q)} ${T.deep / 2} 0 ${T.deep - 2}`; if (n % 10) thin += d; else bold += d; }
  s += pth(thin, 'none', 1.3, '#a9763a') + pth(bold, 'none', 3, '#7a4a1c') + '</g>';
  s += `<g class="dryN9b">${rct(end, y0, dry - end, T.deep, '#e07b28', 0, 'none')}</g><g class="cutN9b">${ln(end, y0 - 7, end, y1 + 7, '#9e2b2f', 3)}</g>`;
  s += rct(T.x, y0, dry - T.x, T.deep, 'none', 2.6, SEPIA);
  s += `<g class="sayN9b">${note(50, 122, 'one line', 26) + note(50, 152, 'for each year', 26) + pth('M104 164 Q98 214 121 254', 'none', 1.8, SEPIA)}</g><text class="countN9b" opacity="0" x="118" y="158" text-anchor="middle" font-family="${HAND}" font-style="italic" font-weight="bold" font-size="66" fill="${SEPIA}">80</text>`;
  // what each part of it is
  s += pth(`M${T.x} ${y1 + 9} q0 12 12 12 H${f((T.x + end) / 2 - 12)} q12 0 12 11 q0 -11 12 -11 H${end - 14} q10 0 10 -12`, 'none', 2, SEPIA) + note((T.x + end) / 2, y1 + 64, 'growing: about 80 years', 30, 'middle');
  s += pth(`M${end - 1} ${y1 + 10} V${y1 + 78} H96 V${y1 + 88}`, 'none', 2, '#9e2b2f') + pth(`M${dry - 2} ${y1 + 8} V${y1 + 112} H494`, 'none', 2, '#c0631a');
  s += `<g transform="translate(92,438)"><g class="sawN9b">${pth('M-44 -14 L34 -22 L34 2 L-40 8Z', '#c9d1d6', 2, SEPIA) + pth('M-40 8 l5 7 l5 -8 l5 7 l5 -8 l5 7 l5 -8 l5 7 l5 -8 l5 7 l5 -8 l5 7 l5 -8 l5 7 l5 -8 l5 7 l4 -7', '#c9d1d6', 2, SEPIA) + pth('M30 -26 C44 -34 58 -24 54 -8 C52 6 42 10 30 6Z M38 -14 q8 -4 7 4 q-2 5 -7 4Z', '#a8703c', 2.2, SEPIA, { 'fill-rule': 'evenodd' })}</g></g>` + note(156, 432, 'cut and sawn:', 25) + note(156, 461, 'a few days', 25);
  let pile = '';
  for (let i = 0; i < 4; i++) pile += rct(-32 + (i % 2) * 3, -12 - i * 15, 64, 9.5, SIDES_N9b[i % 3], 1.8, SEPIA) + (i < 3 ? rct(-26, -18 - i * 15, 7, 6, '#8a6038', 1, SEPIA) + rct(20, -18 - i * 15, 7, 6, '#8a6038', 1, SEPIA) : '');
  s += `<g transform="translate(366,466)"><g class="stackN9b">${pile}</g></g>` + note(412, 432, 'drying:', 25) + note(412, 461, 'one year', 25);
  return s + '</g>';
}
function tapYearsN9b(c) {
  const box = c.el;
  if (box._busy) return;
  box._busy = true;
  const q = k => box.querySelector(k), trees = box.querySelectorAll('.treeN9b'), wide = q('.yearsWideN9b'), count = q('.countN9b'), GROW = 2500, CUT = 2900, DRY = 3500, END = 4300;
  playN00(c, END, t => {
    const n = Math.min(80, t / GROW * 80), over = t >= END;
    wide.setAttribute('width', f(n * TIME_N9b.year));
    trees.forEach((el, i) => { const u = Math.max(0, Math.min(1, (n - TREES_N9b[i][0] + 7) / 7)), k = over ? 1 : u * (1 + .25 * Math.sin(u * Math.PI)); el.setAttribute('transform', k === 1 ? '' : `scale(${f(k * 100) / 100})`); });
    q('.sayN9b').setAttribute('opacity', over ? 1 : 0);
    count.setAttribute('opacity', over ? 0 : 1);
    count.textContent = t < DRY ? Math.round(n) : 81;
    q('.cutN9b').setAttribute('opacity', t >= CUT - 300 ? 1 : 0);
    q('.dryN9b').setAttribute('opacity', t >= DRY ? 1 : 0);
    q('.sawN9b').setAttribute('transform', t > CUT - 300 && t < CUT + 200 ? `translate(${f(Math.sin(t / 32) * 12)},0)` : '');
    q('.stackN9b').setAttribute('transform', t > DRY && t < DRY + 400 ? `translate(0,${f(-Math.sin((t - DRY) / 400 * Math.PI) * 12)})` : '');
  }, GROW, () => { box._busy = false; });
}

/* ---------- Boots in the corner ----------
   The mountain is the other way! So he hops down on to one of the logs, and
   runs. He runs as hard as he can, and the log goes round and round, and he
   stays exactly where he is. */
Object.assign(CORNER_LIFE, {
  r9b: { h: 112, says: ['Faster!', 'Nearly there!', '…Oh.'], draw: () =>
    rdEdge(g('translate(38,0)', rdPeak(28, 26)) + pth('M-52 1 L56 1', 'none', 2.4, '#7a8a4a') +
      g('translate(-8,-18)', rdDo('rdRollN09b', rdLogEnd(0, 0, 17) + pth('M-14 -8 l6 3 M10 11 l-5 -5', 'none', 2.4, '#9a6a34'))) +
      pth('M-32 -2 l8 -9 l3 9Z M9 -1 l3 -8 l7 9Z', '#c9c4b6', 1.8) +
      g('translate(-8,-26) scale(.76)', rdDo('rdBobN09b', rdRun())) + rdPuff(-38, -8, .5)) }
});
