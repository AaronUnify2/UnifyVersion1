/* =====================================================================
   PAGE 32: IN EVERY LAND HE LEARNED HOW THEY DID THINGS THERE
   A friendly miller shows the third king three things, and the king draws
   each one in his book while the owl keeps his ink (on her head). They are
   the very three that the prince will use in Part Four: the windmill with
   its patched sail, the swales, and the bushes with red berries along them.
   Tap the windmill, the cloud or the hill, and the little bush.
   (The people who can move are from 80-p17.js.)
   First, a few things that pages 36, 37 and 41 use as well.
   ===================================================================== */

/* ---------- things these pages share ---------- */

// The third king at the four ages he is seen at, always in the same blue
// and the same gold crown. His old self wears spectacles, which are drawn by
// kingHeadV32 so that they go over his eyes.
const KING_V32 = TP_KING3;
const OLDKING_V32 = Object.assign({}, TP_KING3_OLD, { specs: false, thin: false });
// A person, like manV17 and moveV17, but with spectacles if specs is given.
function specsV32(sp, html) {
  const r = sp.H * .11, cx = r * .12, cy = -sp.H + r;
  return html + circ(cx + r * .5, cy - r * .13, r * .36, '#ffffff', 2.6, TP.ink, { 'fill-opacity': .18 }) + pth(`M${f(cx + r * .86)} ${f(cy - r * .16)} L${f(cx + r * 1.02)} ${f(cy - r * .1)} M${f(cx + r * .14)} ${f(cy - r * .12)} L${f(cx - r * .22)} ${f(cy - r * .04)}`, 'none', 2.4, TP.ink);
}
// P.child: how many times bigger the head is, for somebody small.
function headPlaceV32(sp, P, at) { const y = f(-sp.H * .78 + 3), x = f(sp.H * .0132); return P.child ? `translate(${x},${y}) scale(${P.child}) translate(${-x},${-y}) ${at}` : at; }
function manV32(id, sp, P) {
  const s = manV17(id, sp, P), q = partsV17(sp, P);
  return s.replace(`<g transform="${q.headAt}">${q.head}`, `<g transform="${headPlaceV32(sp, P, q.headAt)}">${P.specs ? specsV32(sp, q.head) : q.head}`);
}
function moveV32(svg, id, sp, P) {
  const h = svg.querySelector('.man-' + id).children[1].children[2], q = partsV17(sp, P);
  moveV17(svg, id, sp, P);
  setV17(h, { html: P.specs ? specsV32(sp, q.head) : q.head, at: headPlaceV32(sp, P, q.headAt) });
}
// How far through something is at time t, from 0 to 1, eased.
function partV32(t, t0, t1) { return keyV17(t, [[t0, 0], [t1, 1]]); }
// A little bounce: up and down again n times between t0 and t1, 0 to 1.
function hopV32(t, t0, t1, n = 1) { return t <= t0 || t >= t1 ? 0 : Math.abs(Math.sin((t - t0) / (t1 - t0) * Math.PI * n)); }
// A wobble that dies away after t0: -1 to 1, n times in ms.
function wobbleV32(t, t0, ms, n) { return t <= t0 || t >= t0 + ms ? 0 : Math.sin((t - t0) / ms * Math.PI * 2 * n) * (1 - (t - t0) / ms); }
// A curl of wind, w long, from (x, y).
function windV32(x, y, w) {
  const d = `M${x} ${y} C${f(x + w * .3)} ${y - 20} ${f(x + w * .6)} ${y + 20} ${f(x + w)} ${y} C${f(x + w + 20)} ${y - 10} ${f(x + w + 12)} ${y - 32} ${f(x + w - 8)} ${y - 24}`;
  return pth(d, 'none', 10, TP.ink) + pth(d, 'none', 5.4, TP.snow[0]);
}

/* ---------- this page ---------- */

const KINGAT_V32 = { x: 206, y: 742, k: 2.42, face: 1 }, MILLERAT_V32 = { x: 846, y: 744, k: 2.5, face: -1 };
const MILLER_V32 = Object.assign({}, TP_MILLER, { thin: false });
// The king's book, held open so that we can see what he draws in it.
const BOOK_V32 = [362, 506];
// The windmill's foot, its size, and its hub.
const MILL_V32 = { x: 1030, y: 664, k: .8 };
// The hole for the bush, and where the miller holds the bush up.
const HOLE_V32 = [600, 712], HELD_V32 = [728, 590];
// The swales: how far down, how wide.
const SWALES_V32 = [[318, 15], [418, 21], [534, 28]];
const HILL_V32 = [[30, 668], [120, 548], [226, 404], [326, 290], [436, 216], [560, 198], [676, 240], [772, 336], [868, 470], [990, 668]];

// The ends of a line across the hill at height y, and the line itself:
// bowed a little, as the swales are in Part Four.
function acrossV32(y, dy = 0, from = 0, to = 1) {
  const edge = (list) => { for (let i = 1; i < list.length; i++) { const [x0, y0] = list[i - 1], [x1, y1] = list[i]; if (y <= y0 && y >= y1) return x0 + (x1 - x0) * (y0 - y) / (y0 - y1 || 1); } return list[0][0]; };
  const a = edge(HILL_V32.slice(0, 6)) - 20, b = edge(HILL_V32.slice(5).reverse()) + 20, pts = [];
  for (let i = 0; i <= 14; i++) { const q = from + (to - from) * i / 14, x = a + (b - a) * q; pts.push([x, y + dy - (b - a) * .035 * Math.sin(q * Math.PI) + 3 * Math.sin(x / 70 + y)]); }
  return pts;
}
// A bush like the ones on the prince's banks: round and green, with red
// berries. Foot at (0,0), about 60 wide and 66 high. bare: how few of its
// berries are out yet.
function bushV32(berries = 1) {
  let s = tpLimb('M0 2 L0 -22 M-2 -12 L-12 -28 M2 -12 L12 -28', 4, 'walnut') +
    tpShape('M-24 -18 C-40 -22 -40 -44 -25 -46 C-25 -62 -6 -70 4 -62 C18 -70 34 -58 28 -45 C42 -40 38 -20 23 -18 C14 -10 -14 -10 -24 -18Z', 'sage', 'a', 3.2) +
    pth('M-20 -34 q7 -9 14 0 M2 -46 q7 -9 14 0 M4 -26 q7 -8 13 0 M-10 -52 q5 -6 10 0', 'none', 2.2, TP.sage[1]);
  if (berries > .02) for (const [x, y] of [[-24, -28], [-12, -42], [-2, -28], [10, -54], [20, -36], [14, -22]]) s += circ(x, y, 4.2 * berries, TP.madder[0], 1.6, TP.ink);
  return s;
}
// The bush he plants: bigger, with its roots in a ball of sacking. Foot of
// the ball at (0,0); held by its stem at (0,-62).
function plantV32(berries) {
  return tpLimb('M0 -26 L0 -84', 7, 'walnut') + g('translate(0,-70) scale(2.1)', bushV32(berries)) +
    tpShape('M-34 -4 C-44 -26 -30 -42 -10 -38 L10 -38 C30 -42 44 -26 34 -4 C20 4 -20 4 -34 -4Z', 'oat1', 'c', 4) + pth('M-16 -37 L-8 -28 L8 -28 L16 -37 M-22 -20 L20 -14 M-18 -8 L22 -24', 'none', 2.6, TP.inkLight) + tpLimb('M-9 -38 L9 -38', 4, 'walnut');
}

/* ---------- the windmill ---------- */

// Its four sails, with the patch on one of them that the prince's mill has.
function sailsV32() {
  const R = 262, x0 = R * .2, w = R * .2;
  let s = '';
  for (let i = 0; i < 4; i++) {
    let t = tpShape(`M${f(x0)} 4 L${R - 22} 4 L${R - 22} ${f(w)} L${f(x0)} ${f(w)}Z`, 'snow', 'a', 3.4);
    for (let j = 1; j < 7; j++) t += pth(`M${f(x0 + (R - 22 - x0) * j / 7)} 6 L${f(x0 + (R - 22 - x0) * j / 7)} ${f(w - 2)}`, 'none', 2, TP.inkLight);
    t += pth(`M${f(x0)} ${f(w * .55)} L${R - 22} ${f(w * .55)}`, 'none', 2, TP.inkLight);
    if (i === 1) t += g(`translate(${f(R * .62)},${f(w * .52)}) rotate(8)`, tpShape('M-21 -16 L21 -16 L21 16 L-21 16Z', 'weld', 'c', 3) + pth('M-16 -11 H16 V11 H-16Z', 'none', 2, TP.ink, { 'stroke-dasharray': '4 4' }));
    s += g(`rotate(${i * 90 + 22})`, t + tpLimb(`M0 0 L${R} 0`, 10, 'walnut'));
  }
  return s + circ(0, 0, 22, tpFill('walnut', 'c'), 3.6, TP.ink) + circ(0, 0, 10, TP.weld[0], 2.8, TP.ink);
}
function millV32() {
  const M = MILL_V32;
  const body = p5TpWindmill(0, 0, 1, { cls: 'XX' });
  // the tower is page 30's, and the sails are this page's own
  return g(`translate(${M.x},${M.y}) scale(${M.k})`, body.slice(0, body.indexOf('<g transform="translate(0,-452)"')).replace(/^<g[^>]*>/, '') + g('translate(0,-452)', `<g class="sailsV32" transform="rotate(0)">${circ(0, 0, 268, 'transparent', 0, 'none')}${sailsV32()}</g>`));
}

/* ---------- the swales ---------- */

// Rows of green shoots in the ground below each swale, h high (0 to 1).
// gold: the crop is ripe.
function rowsV32(h, gold) {
  if (h < .03) return '';
  const S = SWALES_V32, rows = [];
  S.forEach(([y, w], j) => { const next = j < 2 ? S[j + 1][0] : 640; for (const q of j < 2 ? [.62, .98] : [.5, .74, .98]) rows.push([y, w * 1.9 + (next - y - w * 1.9) * q - 6, 10 + j * 4]); });
  let d = '', ears = '';
  for (const [y, dy, k] of rows) {
    const P = acrossV32(y + dy, 0).filter(p => p), a = P[0][0] + 34, b = P[P.length - 1][0] - 34;
    for (let x = a; x < b; x += k * 1.7) {
      let i = 1; while (i < P.length - 1 && P[i][0] < x) i++;
      const [x0, y0] = P[i - 1], [x1, y1] = P[i], yy = y0 + (y1 - y0) * (x - x0) / (x1 - x0), t = k * 1.5 * h;
      d += `M${f(x)} ${f(yy)} v${f(-t)} M${f(x)} ${f(yy - t * .45)} q${f(-k * .2)} ${f(-k * .5 * h)} ${f(-k * .55 * h)} ${f(-k * .5 * h)} M${f(x)} ${f(yy - t * .45)} q${f(k * .2)} ${f(-k * .5 * h)} ${f(k * .55 * h)} ${f(-k * .5 * h)} `;
      if (gold) ears += `M${f(x)} ${f(yy - t)} v${f(-k * .7)} `;
    }
  }
  return pth(d, 'none', 3.6, gold ? TP.weld[0] : TP.sage[0]) + (gold ? pth(ears, 'none', 7, TP.ink) + pth(ears, 'none', 4.4, TP.weld[1]) : '');
}
// Where the rain runs: from the top down to the first swale, over its edge
// to the second, and over that to the third.
const STREAMS_V32 = [
  ['M500 214 C486 240 506 262 490 306', 'M540 212 C556 240 534 268 552 308', 'M588 232 C606 258 592 276 612 312', 'M440 244 C428 264 440 284 424 312'],
  ['M462 330 C450 356 470 376 456 406', 'M560 326 C574 352 556 378 572 406', 'M646 334 C656 358 648 380 664 410'],
  ['M420 436 C408 466 430 492 414 524', 'M530 430 C546 462 522 490 538 518', 'M650 436 C664 466 650 492 668 522', 'M730 448 C738 476 734 500 748 528']
];
function hillV32() {
  const top = smooth(HILL_V32), d = top + 'Z';
  let s = `<clipPath id="hillV32"><path d="${d}"/></clipPath><g clip-path="url(#hillV32)">${pth(d, tpFill('weld1', 'b'), 0, 'none')}`;
  s += `<g class="lushV32" opacity="0">${pth(d, tpFill('sage1', 'b'), 0, 'none')}</g>`;
  SWALES_V32.forEach(([y, w], j) => {
    const mid = acrossV32(y), line = pts => smooth(pts), half = (a, b) => line(acrossV32(y, 0, a, b));
    // the damp earth just below it, then the bank, the ditch and the water
    s += `<g class="dampV32" opacity="0">${pth(line(acrossV32(y, w * 2.1)), 'none', w * 1.6, TP.walnut[1], { opacity: .45 })}</g>`;
    s += pth(line(acrossV32(y, w * 1.05)), 'none', w * 1.2 + 7, TP.ink) + pth(line(acrossV32(y, w * 1.05)), 'none', w * 1.2, TP.walnut[1]) + pth(line(acrossV32(y, w * .86)), 'none', w * .24, TP.oat[1]);
    s += pth(line(mid), 'none', w + 7, TP.ink) + pth(line(mid), 'none', w, TP.walnut[0]);
    for (const [a, b] of [[.5, 0], [.5, 1]]) s += pth(half(a, b), 'none', w * .8, TP.woad[1], { class: `fill${j}V32`, pathLength: 1, 'stroke-dasharray': '0 3', 'stroke-linecap': 'butt' }) + pth(line(acrossV32(y, -w * .12, a, b)), 'none', w * .2, TP.snow[0], { class: `fill${j}V32`, pathLength: 1, 'stroke-dasharray': '0 3', 'stroke-linecap': 'butt' });
  });
  STREAMS_V32.forEach((list, j) => { for (const q of list) s += pth(q, 'none', 15, TP.ink, { class: `run${j}V32`, pathLength: 1, 'stroke-dasharray': '0 3', style: 'opacity:0' }) + pth(q, 'none', 9, TP.woad[1], { class: `run${j}V32`, pathLength: 1, 'stroke-dasharray': '0 3', style: 'opacity:0' }); });
  s += '<g class="rowsV32"></g></g>' + tpLine(top, 4);
  // the bushes along the banks
  SWALES_V32.forEach(([y, w], j) => {
    const P = acrossV32(y, w * 1.5), n = [3, 4, 5][j], k = [.62, .8, 1.02][j];
    for (let i = 0; i < n; i++) { const p = P[Math.round(2 + i * 10 / (n - 1))]; s += g(`translate(${f(p[0])},${f(p[1])})`, `<g class="bankV32" data-k="${k}" transform="scale(${f(k * .8)})">${bushV32(0)}</g>`); }
  });
  return s;
}

/* ---------- what he draws in his book ---------- */

const SKETCH_V32 = {
  mill: () => 'M-10 20 L-6 -6 L6 -6 L10 20Z M-7 -6 Q0 -18 7 -6 M0 -8 L16 -22 M0 -8 L-16 6 M0 -8 L-14 -24 M0 -8 L14 8 M6 -18 L12 -12 M-10 -16 L-4 -20',
  rain: () => 'M-20 -4 Q0 -22 20 -4 M-20 8 Q0 -8 20 8 M-20 20 Q0 4 20 20 M-10 -28 l-3 8 M2 -30 l-3 8 M12 -28 l-3 8',
  bush: () => 'M0 20 L0 4 M-12 6 C-24 2 -18 -14 -8 -14 C-4 -26 12 -22 12 -12 C22 -8 18 6 8 6Z M-6 20 L6 20'
};
const PLACES_V32 = { mill: [24, -70], rain: [41, -30], bush: [57, -74] };
// The open book, its pages to us. Its spine is at (0,0). got: what is drawn
// in it so far (all on the page his arm does not cover), and how much of each (0 to 1).
function bookV32(got) {
  const w = 164, h = 104;
  let s = tpShape(`M${-w / 2 - 6} -8 L${-w / 2 - 6} ${-h - 4} L${w / 2 + 6} ${-h - 4} L${w / 2 + 6} -8 L0 6Z`, 'madder', 'c', 3.6);
  s += pth(`M0 0 C-30 -14 -58 -14 ${-w / 2} -6 L${-w / 2} ${-h + 6} C-58 ${-h - 4} -30 ${-h - 2} 0 ${-h + 12} C30 ${-h - 2} 58 ${-h - 4} ${w / 2} ${-h + 6} L${w / 2} -6 C58 -14 30 -14 0 0Z`, TP.snow[0], 3.2, TP.ink) + pth(`M0 0 L0 ${-h + 12}`, 'none', 2.6, TP.ink);
  s += pth('M-64 -78 H-18 M-64 -66 H-22 M-64 -54 H-18', 'none', 2.4, TP.snow[1]);
  for (const k in PLACES_V32) if (got[k]) s += g(`translate(${PLACES_V32[k]}) scale(.86)`, pth(SKETCH_V32[k](), 'none', 2.8, TP.woad[0], { pathLength: 1, 'stroke-dasharray': `${f(Math.max(.01, got[k]) * 100) / 100} 2` }));
  return s;
}
// A quill, its point at (0,0).
const quillV32 = () => tpShape('M4 -6 C10 -34 30 -66 54 -84 C56 -58 42 -28 10 -8Z', 'snow', 'a', 3.2) + pth('M0 0 L44 -70', 'none', 3, TP.ink) + pth('M18 -30 l14 -2 M26 -44 l16 -4', 'none', 2, TP.inkLight);
// The ink pot that rides on the owl's head. Foot at (0,0).
const inkpotV32 = () => tpShape('M-24 0 C-30 -18 -22 -30 -10 -32 L10 -32 C22 -30 30 -18 24 0Z', 'slate', 'c', 4) + tpShape('M-14 -32 L-16 -41 L16 -41 L14 -32Z', 'slate1', 'c', 3.4) + ell(0, -41, 14, 4, TP.ink, 2, TP.ink);

/* ---------- everybody, and how they usually stand ---------- */

const PEN_V32 = [322, 372];
const kingV32 = more => Object.assign({}, KINGAT_V32, { lean: 3, eyes: 'open', look: [.8, -.2], mouth: 'smile', brow: 'up', far: { at: [BOOK_V32[0] + 8, BOOK_V32[1] + 10], hand: 'flat', turn: -6 }, near: { at: [PEN_V32[0] - 6, PEN_V32[1] + 14], hand: 'fist', turn: -20 } }, more);
const millerV32 = more => Object.assign({}, MILLERAT_V32, { lean: 2, eyes: 'open', look: [.7, .1], mouth: 'grin', brow: 'up', near: { at: HELD_V32, hand: 'fist', turn: 0 } }, more);
const owlV32 = turn => `<g class="owlV32">${tpOwl({ turn, eyes: 'open' })}</g>`;
// Something given in the picture's own places and sizes, drawn as part of a
// person posed as P: over his clothes and under his near arm.
function wornV32(sp, P, html) {
  return g(`rotate(${f(-(P.lean || 0))} 2 ${f(-sp.H * .27)}) translate(0,${f(-(P.drop || 0))}) scale(${f(1000 * P.face / P.k) / 1000},${f(1000 / P.k) / 1000}) translate(${f(-P.x)},${f(-(P.y - (P.up || 0)))})`, html);
}
// The same for something in the near hand, its own (0,0) in his fist.
function heldV32(P, html) { return g(`rotate(${f(-(P.lean || 0))}) scale(${f(1000 * P.face / P.k) / 1000},${f(1000 / P.k) / 1000})`, html); }
// The king with his book and his pen, its point at the place "at".
function writerV32(at, more, got) {
  const P = kingV32(Object.assign({}, more));
  P.near = { at: [at[0] + 20, at[1] - 26], hand: 'fist', turn: 205, item: '' };
  P.near.item = heldV32(P, g('translate(-20,26) scale(1.15)', thickV32(quillV32())));
  P.extra = wornV32(KING_V32, P, g(`translate(${BOOK_V32[0]},${BOOK_V32[1]}) rotate(-3)`, thickV32(bookV32(got))));
  return P;
}
// Lines a bit thicker, for what will be made finer again by nearV17.
function thickV32(s) { return s.replace(/stroke-width="([\d.]+)"/g, (m, w) => `stroke-width="${f(w * 1.66)}"`); }
// Puts the book, the pen, and the hands that hold them in their places.
// at: where the pen's point is; got: what is in the book.
function writeV32(svg, at, more, got) {
  moveV17(svg, 'kingV32', KING_V32, writerV32(at, more, got));
}

function pLearnV32() {
  let s = tpGround();
  s += tpCloud(300, 104, 130, 'snow') + tpHills([[-20, 560], [120, 520], [260, 548], [700, 560], [900, 520], [1060, 498], [1220, 520]], 'sage1', 'a', 0, 321);
  s += `<g class="gustV32" opacity="0">${windV32(610, 132, 130) + windV32(560, 196, 90) + windV32(700, 96, 90)}</g>`;
  s += `<g data-tap="millV32" data-px="1010" data-py="300">${millV32()}</g>`;
  s += tpHills([[700, 664], [860, 648], [1040, 656], [1220, 644]], 'sage', 'b', 0, 322);
  // the hill with its swales, and the cloud that waters it
  s += `<g data-tap="rainV32" data-px="530" data-py="200">${hillV32()}<g class="dropsV32" opacity="0"></g><g class="cloudV32">${tpCloud(540, 130, 250, 'slate1')}</g></g>`;
  // the ground close by
  s += pth('M0 652 C200 636 420 650 620 644 C840 638 1020 652 1200 642 V742 H0Z', tpFill('sage', 'a'), 0, 'none') + tpLine('M0 652 C200 636 420 650 620 644 C840 638 1020 652 1200 642', 4);
  s += pth([[70, 716], [470, 690], [500, 724], [720, 700], [940, 700], [1090, 690], [1150, 724]].map(([x, y]) => `M${x - 7} ${y - 11} L${x} ${y} L${x + 7} ${y - 11}`).join(' '), 'none', 2.6, tpDarker(TP.sage[0], .3));
  // the hole that is ready for the bush
  const [hx, hy] = HOLE_V32;
  s += ell(hx, hy, 52, 13, TP.walnut[0], 4, TP.ink);
  // the owl, with the ink on her head
  s += tpAt(84, 744, owlV32(20), 1, 1.12) + `<g class="inkV32" transform="translate(88,432)">${inkpotV32()}</g>`;
  // the king, his book and his pen
  s += manV17('kingV32', KING_V32, writerV32(PEN_V32, {}, {}));
  // the miller, the bush in his hand, and his spade stuck in the ground
  s += g('translate(968,722) rotate(6)', nearV17(tpLimb('M0 0 L0 -250', 12, 'walnut1') + tpLimb('M-24 -252 L24 -252', 10, 'walnut1') + tpShape('M-30 -64 L30 -64 L28 0 L-28 0Z', 'slate1', 'c', 4), .95)) + tpShape('M922 730 C932 708 956 712 968 706 C986 700 1008 712 1016 730Z', 'walnut1', 'b', 3.6);
  s += `<g data-tap="bushV32" data-px="640" data-py="380">${rct(540, 440, 230, 290, 'transparent', 0, 'none')}<g class="sapV32" transform="translate(${HELD_V32[0]},${HELD_V32[1] + 62})">${plantV32(0)}</g>${manV17('millerV32', MILLER_V32, millerV32())}</g>`;
  s += `<g class="earthV32" style="pointer-events:none"><path d=""/></g>`;
  // the heap of earth in front of the hole
  s += tpShape(`M${hx - 62} ${hy + 20} C${hx - 50} ${hy + 2} ${hx - 20} ${hy + 10} ${hx} ${hy + 8} C${hx + 24} ${hy + 10} ${hx + 50} ${hy + 2} ${hx + 64} ${hy + 20}Z`, 'walnut1', 'b', 3.6);
  s += tpRobin(1136, 516, 1, true);
  return s + tpBorder('sheaf', tpSunAt(17));
}

/* ---------- the taps ---------- */

// After each thing he is shown, the king dips his pen and draws it. t0: when
// he starts; takes about 1500 milliseconds. Returns the king's pose, and the
// place of the pen.
function jotV32(t, t0, what, got) {
  const [px, py] = PLACES_V32[what], X = BOOK_V32[0] + px, Y = BOOK_V32[1] + py, q = Math.max(0, Math.min(1, (t - t0 - 560) / 760));
  const scrib = [X + Math.sin(q * 34) * 14, Y + Math.cos(q * 23) * 14];
  const at = t < t0 + 560 ? keyV17(t, [[t0, PEN_V32], [t0 + 220, [118, 386]], [t0 + 320, [96, 398]], [t0 + 560, [X, Y]]]) : t < t0 + 1320 ? scrib : keyV17(t, [[t0 + 1320, scrib], [t0 + 1560, PEN_V32]]);
  const g2 = Object.assign({}, got);
  if (t > t0 + 560 || !got[what]) g2[what] = q;
  const busy = t > t0 + 300 && t < t0 + 1400;
  return { at, got: g2, pose: t < t0 ? {} : { look: t < t0 + 340 ? [-.9, .3] : busy ? [.5, .9] : [.8, -.1], mouth: busy ? 'line' : 'grin', eyes: t > t0 + 1400 && t < t0 + 1700 ? 'happy' : 'open', head: busy && t > t0 + 560 ? 6 : 0, brow: busy ? 'flat' : 'up' } };
}
function inkWobbleV32(svg, a, dy = 0) { setV17(svg.querySelector('.inkV32'), { at: `translate(88,${f(432 + dy)}) rotate(${f(a)})` }); }

function tapMillV32(c) {
  const svg = c.svg, $ = q => svg.querySelector('.' + q), got = svg.gotV32 || {}, ms = 4700;
  const ok = playV17(c, ms, 1500, t => {
    // a gust: the sails spin up, whirl, and come to rest where they began
    const blow = keyV17(t, [[100, 0], [700, 1], [2500, 1], [3300, 0]]), q = Math.min(1, t / 3900), turn = 1440 * (q < .5 ? 2 * q * q : 1 - 2 * (1 - q) * (1 - q));
    setV17($('sailsV32'), { at: `rotate(${f(t >= ms ? 0 : turn)})` });
    setV17($('gustV32'), { op: f(blow), at: `translate(${f(-120 + t * .1)},0)` });
    const sway = blow * Math.sin(t / 70) * 3;
    setV17($('sapV32'), { at: svg.inV32 ? `translate(${HOLE_V32[0]},${HOLE_V32[1] + 12}) rotate(${f(sway - blow * 5)})` : `translate(${HELD_V32[0]},${HELD_V32[1] + 62}) rotate(${f(sway - blow * 4)} 0 -62)` });
    inkWobbleV32(svg, blow * Math.sin(t / 90) * 9);
    const j = jotV32(t, 3000, 'mill', got), hold = t < 2900;
    // he holds on to his crown, and looks up at it with his mouth open
    writeV32(svg, hold ? keyV17(t, [[150, PEN_V32], [480, [226, 226]], [2500, [226, 226]], [2900, PEN_V32]]) : j.at, hold ? { eyes: t > 300 ? 'wide' : 'open', look: [.9, -.7], mouth: t > 300 ? 'o' : 'smile', head: -7 * blow, lean: 3 - 4 * blow, crown: [0, blow * Math.sin(t / 60) * 1.6, -blow * 7] } : j.pose, j.got);
    millerV32Move(svg, { lean: 2 + blow * 2, mouth: 'grin', eyes: t > 700 && t < 2600 ? 'happy' : 'open', far: t > 200 && t < 3000 ? { at: keyV17(t, [[200, [866, 560]], [650, [968, 372]], [2500, [968, 372]], [3000, [866, 560]]]), hand: 'open', turn: -52, bend: -1 } : undefined });
    if (t >= ms) svg.gotV32 = Object.assign({}, got, { mill: 1 });
  });
  if (ok) { c.pop(490, 620, 'whoosh, whoosh!', 54, 500); c.pop(380, 690, 'scritch, scratch', 42, 3500); }
}
function millerV32Move(svg, more) {
  const inn = svg.inV32;
  moveV17(svg, 'millerV32', MILLER_V32, millerV32(Object.assign(inn ? { near: { rest: [20, -104], hand: 'fist' } } : {}, more)));
}
// Falling rain, all over the hill, at time t.
function dropsV32(t) {
  const r = rng(32); let d = '';
  for (let i = 0; i < 54; i++) { const x = 400 + r() * 290, y = 168 + (r() * 300 + t * .62) % 300; if (y < yOn(HILL_V32, x) + 120) d += `M${f(x - (y - 168) * .12)} ${f(y)} l-4 26 `; }
  return pth(d, 'none', 7, TP.ink) + pth(d, 'none', 3.8, TP.woad[1]);
}
// Puts the hill as it is when the water has got q[0], q[1], q[2] of the way
// along each swale, r[0…2] of the way down to it, and the crops are h high.
function hillAtV32(svg, o) {
  const dash = (cls, v) => svg.querySelectorAll('.' + cls).forEach(e => { const w = `${f(v * 1000) / 1000} 3`; if (e._d !== w) { e.setAttribute('stroke-dasharray', w); e.style.opacity = v > .004 ? 1 : 0; e._d = w; } });
  for (const j of [0, 1, 2]) { dash(`fill${j}V32`, o.fill[j]); dash(`run${j}V32`, o.run[j]); }
  svg.querySelectorAll('.runoffV32');
  setV17(svg.querySelector('.lushV32'), { op: f(o.lush) });
  svg.querySelectorAll('.dampV32').forEach((e, j) => setV17(e, { op: f(o.fill[j]) }));
  setV17(svg.querySelector('.rowsV32'), { html: rowsV32(Math.round(o.h * 20) / 20, o.gold) });
  svg.querySelectorAll('.bankV32').forEach(e => { const k = +e.dataset.k, b = Math.round(o.berries * 8) / 8; setV17(e, { at: `scale(${f(k * (.8 + .3 * o.bush))})`, html: bushV32(b) }); });
}
function tapRainV32(c) {
  const svg = c.svg, $ = q => svg.querySelector('.' + q), got = svg.gotV32 || {};
  if (!svg.wetV32) {
    const ms = 6400;
    const ok = playV17(c, ms, 5200, t => {
      const wet = keyV17(t, [[150, 0], [500, 1], [2700, 1], [3300, 0]]), run = [0, 1, 2].map(j => partV32(t, 500 + j * 800, 1150 + j * 800)), fill = [0, 1, 2].map(j => partV32(t, 1000 + j * 800, 1800 + j * 800));
      setV17($('cloudV32'), { at: `translate(${f(Math.sin(t / 130) * 5 * wet)},${f(14 * wet)})` });
      setV17($('dropsV32'), { op: f(wet), html: wet > .02 ? dropsV32(t) : '' });
      const dry = partV32(t, 2900, 3600), grow = partV32(t, 3500, 4700);
      hillAtV32(svg, { run: run.map(v => v * (1 - dry)), fill, lush: grow, h: grow, gold: false, bush: partV32(t, 3700, 4700), berries: partV32(t, 4100, 4900) });
      const j = jotV32(t, 4700, 'rain', got), eye = t < 1100 ? [.9, -.8] : t < 3200 ? [.9, -.2] : [.9, .3];
      writeV32(svg, j.at, t < 4700 ? { eyes: t > 400 ? 'wide' : 'open', look: eye, mouth: t > 3600 ? 'grin' : 'o', lean: 3 + 4 * partV32(t, 900, 2400) - 4 * partV32(t, 4300, 4700) } : j.pose, j.got);
      millerV32Move(svg, { eyes: t > 3600 && t < 4800 ? 'happy' : 'open', look: [.8, t < 1500 ? -.7 : 0] });
      if (t >= ms) { svg.wetV32 = true; svg.gotV32 = Object.assign({}, got, { rain: 1 }); }
    });
    if (ok) { c.pop(560, 190, 'pitter, patter…', 48, 300); c.pop(560, 402, 'caught!', 56, 2000); c.pop(560, 600, 'and up it comes!', 50, 3900); }
    return;
  }
  // the next tap: it has soaked in, the crop turns gold, and it is cut
  const ok = playV17(c, 3600, 1600, t => {
    const soak = 1 - partV32(t, 100, 1100), cut = 1 - partV32(t, 2300, 3100), gold = t > 900;
    hillAtV32(svg, { run: [0, 0, 0], fill: [0, 1, 2].map(() => soak), lush: 1 - partV32(t, 700, 1700), h: cut, gold, bush: cut, berries: 1 - partV32(t, 2500, 3100) });
    writeV32(svg, PEN_V32, { mouth: gold ? 'grin' : 'o', eyes: gold ? 'happy' : 'wide', look: [.8, .2] }, got);
    millerV32Move(svg, { eyes: gold ? 'happy' : 'open' });
    if (t >= 3600) svg.wetV32 = false;
  });
  if (ok) { c.pop(560, 400, 'and it’s ripe!', 54, 1000); }
}
function tapBushV32(c) {
  const svg = c.svg, $ = q => svg.querySelector('.' + q), got = svg.gotV32 || {}, [hx, hy] = HOLE_V32, IN = [hx, hy + 12], UP = [HELD_V32[0], HELD_V32[1] + 62];
  const earth = q => setV17($('earthV32'), { html: q ? tpShape(`M${hx - 56} ${hy + 8} C${hx - 44} ${f(hy - 50 * q)} ${hx + 44} ${f(hy - 50 * q)} ${hx + 56} ${hy + 8}Z`, 'walnut', 'b', 3.6) : '' });
  if (!svg.inV32) {
    const ms = 5200;
    const ok = playV17(c, ms, 2600, t => {
      // down into the hole with a bump; he treads the earth down; and it stands
      const p = keyV17(t, [[150, UP], [620, [hx, 560]], [900, IN]]), stomp = hopV32(t, 1300, 2200, 3), stand = wobbleV32(t, 2300, 900, 3), pop = partV32(t, 2400, 3000);
      setV17($('sapV32'), { at: `translate(${f(p[0])},${f(p[1])}) rotate(${f(t < 900 ? 0 : t < 2300 ? -12 * partV32(t, 1000, 1250) + 12 * partV32(t, 2000, 2300) : stand * 9)}) scale(${f(1 + .12 * hopV32(t, 2400, 2900))})`, html: plantV32(Math.round(pop * 8) / 8) });
      earth(partV32(t, 1100, 1700));
      const letGo = t > 1050, h = letGo ? keyV17(t, [[1050, [hx + 4, IN[1] - 62]], [1350, [690, 560]], [2000, [690, 560]], [2300, [hx + 74, 560]], [2900, [hx + 74, 560]], [3300, [752, 570]]]) : [p[0], p[1] - 62];
      const x = keyV17(t, [[1000, MILLERAT_V32.x], [1300, 760], [2250, 760], [2900, MILLERAT_V32.x]]);
      millerV32Move(svg, { x, near: { at: h, hand: letGo ? 'open' : 'fist', turn: letGo ? 30 : 0 }, lean: keyV17(t, [[300, 2], [850, 17], [1200, 12], [2300, 6], [3000, 2]]), feet: t > 1250 && t < 2250 ? [[-15, 0, 0], [44, -30 * stomp - 2, -12 * stomp]] : undefined, look: [.5, .9], eyes: t > 2500 && t < 3600 ? 'happy' : 'open', mouth: 'grin' });
      const j = jotV32(t, 3500, 'bush', got), b = Math.max(stomp, t > 850 && t < 1000 ? 1 : 0);
      inkWobbleV32(svg, 0, -b * 5);
      writeV32(svg, j.at, t < 3500 ? { look: [.9, .7], eyes: t > 850 ? 'wide' : 'open', mouth: t > 2400 ? 'grin' : 'o', lean: 3 + 6 * partV32(t, 300, 900) - 6 * partV32(t, 2900, 3500), up: b * 5 } : j.pose, j.got);
      if (t >= ms) { svg.inV32 = true; svg.gotV32 = Object.assign({}, got, { bush: 1 }); millerV32Move(svg, {}); }
    });
    if (ok) { c.pop(480, 620, 'pat, pat, pat!', 50, 1300); c.pop(590, 380, 'there!', 56, 2500); }
    return;
  }
  // the king would like to see that once more, please
  const ok = playV17(c, 2400, 900, t => {
    const pull = t < 900, p = pull ? [IN[0], IN[1] + Math.sin(t / 40) * 2] : keyV17(t, [[900, IN], [1150, [hx + 20, 560]], [1700, UP]]);
    setV17($('sapV32'), { at: `translate(${f(p[0])},${f(p[1])}) rotate(${f(pull ? Math.sin(t / 60) * 4 : wobbleV32(t, 900, 800, 2) * 14)})`, html: plantV32(1 - Math.round(partV32(t, 1500, 2200) * 8) / 8) });
    earth(t < 900 ? 1 : 1 - partV32(t, 900, 1000));
    const h = t < 350 ? keyV17(t, [[0, [752, 570]], [350, [hx + 4, IN[1] - 62]]]) : [p[0], p[1] - 62];
    millerV32Move(svg, { near: { at: h, hand: t > 320 ? 'fist' : 'open', turn: 0 }, lean: keyV17(t, [[0, 2], [350, 16], [900, 10], [1150, -6], [1700, 2]]), eyes: t > 350 && t < 900 ? 'shut' : 'open', mouth: pull ? 'line' : 'grin' });
    writeV32(svg, PEN_V32, { mouth: t < 900 ? 'grin' : 'o', eyes: t > 880 && t < 1500 ? 'wide' : 'open', look: [.9, .5], up: 18 * hopV32(t, 920, 1200) }, got);
    inkWobbleV32(svg, 0, -14 * hopV32(t, 950, 1250));
    if (t >= 2400) svg.inV32 = false;
  });
  if (ok) { c.pop(370, 150, 'again, please!', 48, 0); c.pop(610, 560, 'POP!', 64, 880); }
}

/* ---------- the picture beside it: a mill that turns to face the wind ----------
   The windmill cut open. The wind turns the sails, a shaft brings the turning
   down the middle, and the millstones at the bottom grind the corn to flour.
   Only the cap on top turns to face the wind: the miller walks round the
   gallery with its long tail pole. Tap it: the wind changes, and round he goes. */
const TURN_V32 = { x: 306, g: 438, cap: 204, hub: 184, gal: 318 };
// The cap, its sails and its tail pole when it has turned a degrees (0: to
// the left, 180: to the right) and the sails have gone spin degrees round.
// What is behind the tower comes first, then what is in front.
function capV32(a, spin) {
  const T = TIMBER4, M = TURN_V32, q = a * Math.PI / 180, c = Math.cos(q), w = .27 + .73 * Math.abs(Math.sin(q)), X = M.x;
  const tip = [X + 128 * c, M.gal - 22];
  let back = ln(X + 26 * c, M.cap - 8, tip[0], tip[1], SEPIA, 11) + ln(X + 26 * c, M.cap - 8, tip[0], tip[1], T.beam, 7);
  back += g(`translate(${f(X + 106 * c)},${M.gal + 4}) scale(${c < 0 ? -.31 : .31},.31)`, person(FARMER, { arms: { L: 'pushL', R: 'pushL' }, face: { eyes: 'open', brows: 'normal', mouth: 'small' } }));
  let front = pth(`M${X - 56} ${M.cap + 4} C${X - 54} ${M.cap - 34} ${X - 26} ${M.cap - 52} ${X} ${M.cap - 52} C${X + 26} ${M.cap - 52} ${X + 54} ${M.cap - 34} ${X + 56} ${M.cap + 4} Q${X} ${M.cap + 14} ${X - 56} ${M.cap + 4}Z`, T.cap, 2.8, SEPIA);
  for (const t of [.35, .7]) front += pth(`M${f(X - 53 + t * 8)} ${f(M.cap + 2 - t * 34)} Q${X} ${f(M.cap - t * 46)} ${f(X + 53 - t * 8)} ${f(M.cap + 2 - t * 34)}`, 'none', 1.5, '#392f28');
  const hx = X - 74 * c;
  front += ln(X - 30 * c, M.hub, hx, M.hub, SEPIA, 13) + ln(X - 30 * c, M.hub, hx, M.hub, T.beam, 8);
  let sails = '';
  for (let i = 0; i < 4; i++) sails += g(`rotate(${f(i * 90 + 40 + spin)})`, millSail(262, i === 1));
  front += g(`translate(${f(hx)},${M.hub}) scale(${f(.37 * w * 100) / 100},.37)`, sails) + ell(hx, M.hub, 9 * Math.max(.6, w), 9, T.cap, 2, SEPIA) + circ(hx, M.hub, 3.6, GOLD, 1, SEPIA);
  return [back, front];
}
// The works inside, when the shaft has gone turn degrees round; pour: the
// flour is running (0 to 1).
function worksV32(turn, pour) {
  const M = TURN_V32, X = M.x, mark = i => Math.sin((turn + i) * Math.PI / 180), seen = i => Math.cos((turn + i) * Math.PI / 180) > 0;
  let s = rct(X - 7, M.cap, 14, 142, '#b58a5c', 2, SEPIA);
  for (const i of [0, 120, 240]) if (seen(i)) s += ln(X + mark(i) * 6, M.cap + 12, X + mark(i) * 6, 342, '#6a4327', 2.4);
  // the two stones: the top one turns, the bottom one stays still
  s += rct(X - 48, 366, 96, 20, '#b9b3a6', 2.4, SEPIA, { rx: 4 }) + rct(X - 48, 344, 96, 20, '#d3cdc0', 2.4, SEPIA, { rx: 4 });
  for (const i of [0, 60, 120, 180, 240, 300]) if (seen(i)) s += ln(X + mark(i) * 45, 347, X + mark(i) * 45, 361, SEPIA, 2);
  // flour, out of the side and into the sack
  const sx = X + 34;
  s += pth(`M${X + 36} 378 L${X + 50} 378 L${X + 44} 392 L${X + 24} 392Z`, '#c9a46e', 2, SEPIA);
  let d = '';
  for (let y = 394 + (turn * .14) % 7; y < 412; y += 7) d += `M${f(sx - 4)} ${f(y)} h.1 M${f(sx + 4)} ${f(y + 3)} h.1 `;
  s += pth(d, 'none', 5, '#fffdf4', { 'stroke-linecap': 'round', opacity: pour }) + g(`translate(${sx},436)`, pth('M-17 0 C-23 -12 -19 -24 -14 -28 L14 -28 C19 -24 23 -12 17 0Z', '#e9dcbc', 2.2, SEPIA) + pth('M-13 -28 Q0 -40 13 -28Z', '#fffdf4', 2, SEPIA));
  return s;
}
function turnArrowsV32(left) { return [136, 176, 216].map(y => left ? arrow(44, y, 150, y, 3.4) : arrow(560, y, 454, y, 3.4)).join('') + note(left ? 92 : 510, 120, 'wind', 28, 'middle'); }
function vMillV32() {
  const T = TIMBER4, M = TURN_V32, X = M.x, G = M.g, half = y => 46 + 26 * (y - M.cap) / (G - 20 - M.cap), t0 = G - 20;
  let s = vigSheet('A Mill That Turns to Face the Wind', 517, 29);
  const [back, front] = capV32(0, 0);
  s += pth(`M40 ${G} H560`, 'none', 2.6, SEPIA);
  s += `<g data-tap="turnV32">${rct(40, 90, 520, 350, 'transparent', 0, 'none')}<g class="windLV32">${turnArrowsV32(true)}</g><g class="windRV32" opacity="0">${turnArrowsV32(false)}</g>`;
  // the gallery's far side, the pole and the miller, and then the tower
  const gw = half(M.gal) + 52;
  s += `<g class="capBackV32">${back}</g>`;
  s += pth(`M${X - 78} ${G} L${X - 74} ${t0} L${X + 74} ${t0} L${X + 78} ${G}Z`, '#cfc6b2', 2.4, SEPIA);
  s += pth(`M${X - half(t0)} ${t0} L${X - 46} ${M.cap} L${X + 46} ${M.cap} L${X + half(t0)} ${t0}Z`, T.board, 2.8, SEPIA);
  for (let y = t0 - 15; y > M.cap + 6; y -= 15) s += ln(X - half(y), y, X + half(y), y, T.line, 1.2);
  // cut open down the middle
  const cut = `M${X - 27} ${M.cap + 4} L${X - 30} 312 L${X - 54} 330 L${X - 56} ${G - 2} L${X + 58} ${G - 2} L${X + 56} 330 L${X + 30} 312 L${X + 27} ${M.cap + 4}Z`;
  s += pth(cut, '#f4e6c4', 2.4, SEPIA) + `<g class="worksV32">${worksV32(0, 1)}</g>`;
  // the near side of the gallery, each side of the cut
  for (const m of [-1, 1]) {
    s += ln(X + m * (gw - 8), M.gal + 6, X + m * half(M.gal + 36), M.gal + 38, SEPIA, 7) + ln(X + m * (gw - 8), M.gal + 6, X + m * half(M.gal + 36), M.gal + 38, T.beam, 4);
    s += rct(m < 0 ? X - gw : X + half(M.gal) - 4, M.gal, gw - half(M.gal) + 4, 8, T.beam, 2, SEPIA);
    for (let i = 0; i < 3; i++) s += ln(X + m * (gw - 4 - i * 22), M.gal, X + m * (gw - 4 - i * 22), M.gal - 22, T.beam, 3.4);
    s += ln(X + m * gw, M.gal - 22, X + m * (half(M.gal) + 2), M.gal - 22, T.beam, 4);
  }
  s += `<g class="capFrontV32">${front}</g></g>`;
  // the names
  s += note(40, 372, 'only the', 26) + note(40, 400, 'cap turns', 26);
  s += note(450, 366, 'millstones', 26) + ln(444, 358, X + 50, 356, SEPIA, 1.8) + note(450, 412, 'flour', 26) + ln(444, 406, X + 54, 420, SEPIA, 1.8);
  s += note(300, 470, 'He walks the pole round, and the sails face the wind.', 24, 'middle');
  return s;
}
function tapTurnV32(c) {
  const svg = c.svg, $ = q => svg.querySelector('.' + q), from = svg.turnedV32 ? 180 : 0, to = 180 - from, L = $(from ? 'windRV32' : 'windLV32'), R = $(from ? 'windLV32' : 'windRV32'), m = from ? -1 : 1, ms = 6200;
  playV17(c, ms, 3000, t => {
    const a = keyV17(t, [[1100, from], [3000, to]]), q = Math.max(0, Math.min(1, (t - 2900) / (ms - 2900))), slow = t < 700 ? 90 * (1 - (1 - t / 700) ** 2) : 90;
    const spin = t < 2900 ? slow : 90 + 1350 * (q < .6 ? q * q / .6 * .9 : .54 + .46 * (1 - ((1 - q) / .4) ** 2));
    const [back, front] = capV32(a, t >= ms ? 0 : spin);
    setV17($('capBackV32'), { html: back }); setV17($('capFrontV32'), { html: front });
    setV17($('worksV32'), { html: worksV32(t >= ms ? 0 : spin, t < 500 || t > 3500 ? 1 : 0) });
    setV17(L, { op: f(1 - partV32(t, 100, 600)), at: '' });
    setV17(R, { op: f(partV32(t, 500, 1000)), at: `translate(${f(-m * (t > 500 && t < ms ? 10 * Math.sin(t / 160) : 0))},0)` });
    if (t >= ms) svg.turnedV32 = !from;
  });
}
