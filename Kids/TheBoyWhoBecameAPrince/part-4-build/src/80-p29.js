/* ---------- page 29 ---------- */
// POOF! The ogre as a teapot, a giraffe, a snail and a goose, one after the
// other, each as big as the room, and each with his own small hat, his own
// eyebrows, his thin moustache and his own opinion of himself. Something of
// his grey-green skin is in every one, and something of his plum-coloured coat.
// All of them are drawn in the picture's own coordinates, 1200 x 800.

const SK_N29 = { s: OGRE.skin, d: OGRE.shade, l: OGRE.light, plum: SELLER_PLUM, plumL: '#6b5278', plumD: '#2c2033' };

// A long soft shape (a neck, a leg) along a line of points, as wide at each of
// them as w says. Gives its two sides, for drawing and for putting spots on.
function tubeN29(pts, w, steps = 26) {
  const n = pts.length - 1, L = [], R = [], mid = [];
  const at = (list, u) => {
    const i = Math.min(n - 1, Math.floor(u * n)), t = u * n - i, v = k => list[Math.max(0, Math.min(n, k))];
    const one = (a, b, c, d) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
    return Array.isArray(list[0]) ? [0, 1].map(q => one(v(i - 1)[q], v(i)[q], v(i + 1)[q], v(i + 2)[q])) : one(v(i - 1), v(i), v(i + 1), v(i + 2));
  };
  for (let i = 0; i <= steps; i++) {
    const u = i / steps, p = at(pts, u), q = unit(at(pts, Math.max(0, u - .01)), at(pts, Math.min(1, u + .01))), half = at(w, u) / 2;
    mid.push({ p, q, half });
    L.push([p[0] + q[1] * half, p[1] - q[0] * half]);
    R.push([p[0] - q[1] * half, p[1] + q[0] * half]);
  }
  return { L, R, mid, d: `M${L.map(pt).join(' L')} L${R.slice().reverse().map(pt).join(' L')}Z` };
}
// Drawn with no line across either end, so that it grows out of what is under it.
function openTubeN29(t, fill, sw, from = 2) {
  const side = p => `M${p.slice(from).map(pt).join(' L')}`;
  return pth(t.d, fill, 0, 'none') + pth(side(t.L) + ' ' + side(t.R), 'none', sw);
}

// His eyes, brows, nose, moustache and smirk, as on ogreHead, for putting on
// anything at all. o.apart: how far out his eyes are; o.noNose, o.noMouth,
// o.noEyes. He has three looks: smug, shut (very pleased), and wide (surprised).
function eyesN29(o = {}) {
  const a = o.apart || 25, S = o.skin || SK_N29.s, D = o.lid || SK_N29.d, all = { smug: '', shut: '', wide: '' };
  for (const k of [-1, 1]) {
    const x = k * a, y = -26;
    all.smug += ell(x, y, 13, 12, '#f3edc8', 2.4) + circ(x + (o.look || 0), y + 3, 5.2, INK, 0, 'none') + circ(x + 1.8 + (o.look || 0), y + 1, 1.6, '#fff', 0, 'none') + pth(`M${x - 15} ${y + 1} Q${x} ${y - 20} ${x + 15} ${y + 1} Q${x} ${y - 5} ${x - 15} ${y + 1}Z`, D, 2) + pth(`M${x - 9} ${y + 15} q9 5 18 0`, 'none', 1.6, D);
    all.shut += pth(`M${x - 14} ${y + 1} Q${x} ${y - 13} ${x + 14} ${y + 1}`, 'none', 3.2) + pth(`M${x - 9} ${y + 12} q9 5 18 0`, 'none', 1.6, D);
    all.wide += circ(x, y - 1, 16, '#f3edc8', 2.6) + circ(x + (o.look || 0), y, 4.4, INK, 0, 'none') + circ(x + 1.6 + (o.look || 0), y - 2, 1.4, '#fff', 0, 'none');
  }
  const e = a - 25, brow = (l, r) => pth(`M${-44 - e} ${l} Q${-24 - e} ${l - 8} ${-8 - e} ${l} M${8 + e} ${r} Q${28 + e} ${r - 16} ${48 + e} ${r - 2}`, 'none', 8, SELLER_INK);
  return `<g class="smugN29">${all.smug}${brow(-42, -50)}</g><g class="shutN29">${all.shut}${brow(-46, -52)}</g><g class="wideN29">${all.wide}${brow(-60, -62)}</g>`;
}
function faceN29(o = {}) {
  let s = o.noEyes ? '' : eyesN29(o);
  if (!o.noMouth) {
    s += `<g class="smirkN29">${pth('M-46 42 C-22 58 22 60 54 30', 'none', 4) + pth('M54 30 q8 -4 10 -12', 'none', 3)}</g>`;
    s += `<g class="ohN29">${ell(0, 56, 15, 13, '#5a1f22', 2.8)}</g>`;
    for (const [x, y, k] of [[-30, 52, 1], [32, 49, 1.15]]) s += pth(`M${x - 8} ${y} L${x + 1} ${f(y - 24 * k)} L${x + 8} ${y - 1}Z`, '#f4ecd2', 1.8);
  }
  s += thinMoustache(0, 25, 92, 5.4);
  if (!o.noNose) s += circ(0, 4, 21, OGRE.nose, 3) + ell(-6, -4, 6, 4, 'rgba(255,255,255,.4)', 0, 'none') + pth('M-12 14 q4 5 8 1 M12 14 q-4 5 -8 1', 'none', 2, '#7d544e');
  return s;
}
const hatN29 = (x, y, a) => g(`translate(${x},${y}) rotate(${a})`, sellerHatOnly(27));
const buttonN29 = (x, y, r = 9) => circ(x, y, r, GOLD, 2.2) + circ(x, y, r * .58, 'none', 1.2, '#8a6420');

/* ---- the teapot ---- */
// Its feet at 0,0: they are his own, sticking out underneath.
function teapotN29() {
  const S = SK_N29.s, D = SK_N29.d, L = SK_N29.l, P = SK_N29.plum;
  let s = '';
  // the handle
  const hd = 'M226 -338 C300 -402 404 -372 398 -262 C392 -170 318 -122 232 -128';
  s += inkedSmaller4(hd, 46, S, 1) + pth(hd, 'none', 10, L, { transform: 'translate(-4,-9)', opacity: .8 }) + pth('M246 -136 C330 -130 388 -176 404 -250', 'none', 7, D, { opacity: .6 });
  for (const [x, y, a] of [[258, -362, -32], [272, -132, 6]]) s += g(`translate(${x},${y}) rotate(${a})`, rct(-10, -28, 20, 56, P, 2.6, INK, { rx: 5 }) + ln(-5, -20, -5, 20, SK_N29.plumL, 2.4));
  // the spout, with a lip on it
  s += pth('M-214 -116 C-322 -122 -338 -262 -388 -372 L-412 -398 C-398 -424 -350 -436 -326 -424 L-336 -396 C-314 -330 -292 -282 -214 -268Z', S, 3.4);
  s += pth('M-226 -128 C-312 -140 -328 -262 -374 -366 C-340 -280 -322 -180 -222 -168Z', D, 0, 'none', { opacity: .5 }) + pth('M-334 -378 C-312 -318 -288 -276 -226 -256', 'none', 8, L, { opacity: .9, transform: 'translate(-9,8)' });
  s += pth('M-412 -398 C-398 -424 -350 -436 -326 -424 C-334 -402 -388 -384 -412 -398Z', '#4a3a30', 3) + pth('M-392 -366 Q-358 -372 -334 -392', 'none', 5, GOLD);
  // short legs and enormous feet
  s += `<g class="feetN29">` + limb('M-84 -56 L-92 -34', 50, S) + limb('M84 -56 L92 -34', 50, S) + ogreFoot(-96, -1) + ogreFoot(96, 1) + '</g>';
  // the great round body
  const body = 'M-122 -446 C-222 -430 -276 -324 -270 -222 C-264 -124 -190 -56 -106 -46 Q0 -34 106 -46 C190 -56 264 -124 270 -222 C276 -324 222 -430 122 -446 Q0 -432 -122 -446Z';
  s += `<clipPath id="potN29"><path d="${body}"/></clipPath>` + pth(body, S, 0, 'none');
  let in4 = pth('M-300 -260 C-250 -110 -120 -66 20 -70 C160 -74 250 -150 290 -300 L320 0 L-320 0Z', D, 0, 'none', { opacity: .42 });
  // a band of his coat round the bottom, torn edge and all, and gold round the top
  let band = 'M-290 -148';
  for (let i = 0; i <= 15; i++) { const x = -290 + i * 38.7, b = 34 * (1 - (x / 290) ** 2); band += ` L${f(x)} ${f(-148 + b)} L${f(x + 19)} ${f(-170 + b - (i % 2 ? 10 : 0))}`; }
  in4 += pth(band + ' L320 0 L-320 0Z', P, 2.8) + pth('M-280 -116 Q0 -52 280 -116', 'none', 4, GOLD) + pth('M-262 -96 Q0 -34 262 -96', 'none', 2, SK_N29.plumL);
  in4 += pth('M-240 -408 Q0 -366 240 -408', 'none', 5, GOLD) + pth('M-250 -394 Q0 -352 250 -394', 'none', 2, D);
  for (let i = -6; i <= 6; i++) in4 += circ(i * 34, -372 - (i * i) * .9 + 2, 4, GOLD, 1.2);
  // the window shining in the glaze
  in4 += pth('M-226 -330 C-216 -360 -196 -384 -172 -396 L-158 -356 C-176 -344 -190 -326 -200 -302Z M-232 -312 L-206 -286 C-212 -262 -212 -244 -210 -226 L-238 -232 C-240 -262 -238 -290 -232 -312Z', 'rgba(255,255,255,.5)', 0, 'none') + pth('M236 -286 C244 -240 236 -196 214 -160', 'none', 7, L, { opacity: .9 });
  s += `<g clip-path="url(#potN29)">${in4}</g>` + pth(body, 'none', 3.6);
  s += g('translate(-8,-254) scale(2.08)', faceN29());
  // the lid: it lifts when he toots
  s += pth('M-122 -446 Q0 -432 122 -446 Q0 -462 -122 -446Z', '#4a3a30', 2.6);
  s += `<g class="lidN29">${pth('M-140 -446 C-140 -462 -126 -466 -118 -476 C-96 -520 -44 -536 0 -536 C44 -536 96 -520 118 -476 C126 -466 140 -462 140 -446 Q0 -424 -140 -446Z', S, 3.4)}${pth('M-112 -476 Q0 -454 112 -476', 'none', 4.6, GOLD)}${pth('M-92 -490 C-74 -514 -46 -522 -20 -524', 'none', 8, 'rgba(255,255,255,.55)')}${pth('M136 -450 Q0 -430 -136 -450', 'none', 2, D)}${circ(0, -546, 17, P, 3) + circ(-5, -551, 4, SK_N29.plumL, 0, 'none')}${hatN29(4, -562, -8)}</g>`;
  return s;
}
const POT_N29 = [700, 772], POUR_N29 = [[209, 436], [225, 596]];

/* ---- the giraffe ---- */
// Where the middle of its neck goes, from the shoulder to the back of its head,
// at the three moments that matter: up through the ceiling, on the way back
// down through the hole, and bent over, under the beam.
const NECK_N29 = {
  low: [[722, 440], [716, 350], [706, 262], [700, 214]],
  up: [[722, 440], [712, 240], [704, 20], [700, -190]],
  thru: [[722, 440], [838, 300], [800, 96], [704, 92]],
  bent: [[722, 440], [726, 214], [586, 110], [448, 200]]
};
// The neck, its mane and its patches; and then the head, hanging on the end.
function neckN29(p) {
  const t = tubeN29(p, [150, 96, 78, 66], 34), D = '#8a5a30';
  let s = '';
  // his slicked-down hair makes a very smart mane
  const edge = [], tips = [];
  t.mid.forEach(({ p: m, q, half }, i) => { if (i > 3) for (const [k, j] of [[5, 0], [19, .5]]) { const x = m[0] - q[1] * half, y = m[1] + q[0] * half; if (!j) edge.push([x + q[1] * 9, y - q[0] * 9]); tips.push([x - q[1] * k - q[0] * 7 * j, y + q[0] * k - q[1] * 7 * j]); } });
  s += pth(`M${tips.map(pt).join(' L')} L${edge.reverse().map(pt).join(' L')}Z`, SELLER_INK, 2.6);
  s += openTubeN29(t, '#e9c574', 3.4, 0);
  for (const [u, side, r] of [[4, .42, 20], [4, -.5, 17], [7, -.1, 20], [10, .52, 18], [11, -.42, 20], [13, .16, 17], [16, .48, 15], [16, -.5, 16], [20, .02, 18], [24, -.44, 13], [24, .46, 13], [28, .05, 14], [32, -.4, 10], [32, .45, 10]]) {
    const { p: m, q, half } = t.mid[u], x = m[0] + q[1] * half * side, y = m[1] - q[0] * half * side, a = Math.atan2(q[1], q[0]) * 180 / Math.PI;
    s += g(`translate(${f(x)},${f(y)}) rotate(${f(a + u * 31 % 20)})`, patchN29(r, u));
  }
  return s;
}
// One brown patch, with flat sides, as giraffes have.
function patchN29(r, seed) {
  const q = rng(seed + 90), n = 6; let d = '';
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, k = r * (.86 + q() * .34); d += `${i ? 'L' : 'M'}${f(Math.cos(a) * k * 1.12)} ${f(Math.sin(a) * k * .92)} `; }
  return pth(d + 'Z', '#a9683a', 5, '#a9683a');
}
// Its head, facing us, the top of its neck at 0,0.
function giraffeHeadN29() {
  const Y = '#e9c574', S = SK_N29.s, D = SK_N29.d;
  let s = '';
  for (const k of [-1, 1]) {
    // ears, and the two small horns
    s += pth(`M${k * 50} 6 C${k * 76} -22 ${k * 116} -30 ${k * 134} -14 C${k * 122} 14 ${k * 84} 30 ${k * 54} 26Z`, Y, 3) + pth(`M${k * 66} 8 C${k * 84} -8 ${k * 106} -14 ${k * 118} -10 C${k * 106} 8 ${k * 86} 16 ${k * 66} 16Z`, OGRE.nose, 0, 'none', { opacity: .7 });
    s += limb(`M${k * 27} -36 L${k * 36} -82`, 15, Y) + ell(k * 37, -88, 13, 12, SELLER_INK, 2.4);
  }
  // the long face, widening into a big soft grey-green muzzle
  s += pth('M0 -56 C-44 -56 -66 -32 -66 4 C-66 40 -56 66 -60 100 L60 100 C56 66 66 40 66 4 C66 -32 44 -56 0 -56Z', Y, 3.4);
  s += g('translate(-40,-28)', patchN29(11, 2)) + g('translate(2,-34)', patchN29(13, 5)) + g('translate(44,-20)', patchN29(9, 7));
  s += pth('M-54 66 C-88 78 -96 118 -84 142 C-70 170 -36 176 0 176 C36 176 70 170 84 142 C96 118 88 78 54 66 C30 54 -30 54 -54 66Z', S, 3.4) + pth('M-84 138 C-64 160 64 160 84 138 C72 168 36 174 0 174 C-36 174 -72 168 -84 138Z', D, 0, 'none', { opacity: .5 });
  s += ell(-22, 86, 9, 6, '#5d685f', 1.8) + ell(22, 86, 9, 6, '#5d685f', 1.8);
  s += g('translate(0,42) scale(1.28)', eyesN29({ apart: 31, lid: '#c89a4c' }));
  s += `<g class="smirkN29">${pth('M-50 134 C-26 152 24 154 58 124', 'none', 4.2) + pth('M58 124 q8 -4 9 -12', 'none', 3)}</g><g class="ohN29">${ell(0, 146, 16, 14, '#5a1f22', 2.8)}</g>`;
  for (const [x, y, k] of [[-32, 146, 1], [34, 142, 1.1]]) s += pth(`M${x - 8} ${y} L${x + 1} ${f(y - 22 * k)} L${x + 8} ${y - 1}Z`, '#f4ecd2', 1.8);
  s += thinMoustache(0, 110, 118, 7);
  return s + `<g class="baldN29">${hatN29(0, -60, -8)}</g>`;
}
// What it brings back down with it: somebody's nest, with somebody in it.
function nestN29() {
  let s = '';
  for (const [x, h] of [[-22, 0], [2, -7], [25, 1]]) {
    s += circ(x, -25 + h, 13, '#b9a27e', 2.2) + pth(`M${x - 9} ${-24 + h} L${x} ${-10 + h} L${x + 9} ${-24 + h} L${x} ${-32 + h}Z`, '#e8a33a', 1.8) + pth(`M${x - 5} ${-24 + h} L${x} ${-15 + h} L${x + 5} ${-24 + h} L${x} ${-28 + h}Z`, '#8e2f2a', 0, 'none');
    s += circ(x - 6, -32 + h, 2, INK, 0, 'none') + circ(x + 6, -32 + h, 2, INK, 0, 'none') + pth(`M${x - 3} ${-38 + h} q3 -8 6 -6`, 'none', 2);
  }
  s += pth('M-54 -14 C-50 16 -26 24 0 24 C26 24 50 16 54 -14 Q0 2 -54 -14Z', '#8a6438', 3);
  return s + pth('M-60 -10 L-30 -2 M-50 2 L10 -4 M-36 14 L40 2 M-20 20 L52 -8 M-64 -18 L-34 -10 M30 -8 L64 -20 M8 18 L50 10', 'none', 3, '#5f4322') + pth('M-46 -4 L-4 6 M4 10 L44 -2', 'none', 2.4, '#b58a50');
}
// A leg with a knobbly knee and a grey-green hoof.
function giraffeLegN29(x0, y0, x1, x2, far) {
  const Y = far ? '#cfa95c' : '#e9c574';
  let s = pth(tubeN29([[x0, y0], [(x0 + x1) / 2, y0 + 70], [x1, 640], [x2, 700], [x2, 752]], [78, 52, 36, 26, 30]).d, Y, 3.2);
  s += ell(x1, 640, 20, 17, Y, 0, 'none') + pth(`M${x1 - 17} 632 q-5 9 1 17 M${x1 - 6} 646 q7 5 14 0`, 'none', 2.2, '#a67c38');
  s += pth(`M${x2 - 17} 744 L${x2 + 17} 744 L${x2 + 23} 773 L${x2 - 25} 773Z`, far ? SK_N29.d : SK_N29.s, 3) + ln(x2 - 1, 758, x2 - 1, 772, INK, 2);
  if (!far) s += g(`translate(${x0 - 6},${y0 + 44})`, patchN29(15, x0)) + g(`translate(${f((x0 + x1) / 2 + 6)},${y0 + 92})`, patchN29(10, x1));
  return s;
}
// The hole in the ceiling, with the sky in it.
function holeN29() {
  let s = pth('M604 66 L618 44 L608 20 L622 -6 L790 -6 L784 16 L798 34 L782 58 L760 48 L742 64 L724 52 L704 66 L684 50 L664 70 L642 54Z', '#4a3526', 3) + pth('M626 40 L622 14 L632 -6 L778 -6 L772 18 L782 34 L762 34 L742 46 L720 36 L700 48 L680 34 L660 50 L644 38Z', '#a9d2ee', 2.4);
  for (const [x, y, a] of [[634, 30, 24], [770, 26, -30], [664, 42, 8]]) s += g(`translate(${x},${y}) rotate(${a})`, rct(-5, -14, 10, 38, '#c79a62', 2.2));
  return s + pth('M600 74 l-14 20 l9 12 l-11 18 M792 66 l16 16 l-6 14 l14 18 M640 76 l-5 18', 'none', 2.4, '#8a7a5c');
}
// Bits of plaster: [x, where on the floor it ends up, size, when it falls]
const PLASTER_N29 = [[620, 770, 20, 0], [660, 748, 13, .12], [742, 776, 24, .06], [790, 752, 15, .2], [586, 742, 11, .3], [700, 782, 15, .36], [838, 778, 12, .26], [548, 776, 15, .42]];
const plasterN29 = () => PLASTER_N29.map(([x, y, r, at], i) => `<g class="bitN29" style="animation-delay:${at}s">${g(`translate(${x},${y}) rotate(${i * 47})`, pth(`M${-r} ${f(-r * .3)} L${f(-r * .2)} ${f(-r * .8)} L${f(r * .9)} ${f(-r * .5)} L${r} ${f(r * .4)} L${f(r * .1)} ${f(r * .8)} L${f(-r * .8)} ${f(r * .5)}Z`, i % 3 ? '#efe6d2' : '#d8c8a6', 2.4) + ln(-r * .4, 0, r * .5, -r * .1, '#c3b28c', 1.8))}</g>`).join('');
function giraffeN29() {
  const Y = '#e9c574', P = SK_N29.plum;
  let s = holeN29() + ell(880, 772, 250, 18, 'rgba(40,25,15,.26)', 0, 'none');
  s += `<g class="tailN29">${inkedSmaller4('M1056 452 C1088 480 1084 540 1074 586', 12, Y, .8) + pth('M1066 578 C1050 612 1062 650 1078 664 C1096 640 1098 606 1084 578Z', SELLER_INK, 2.4)}</g>`;
  s += giraffeLegN29(788, 520, 806, 812, true) + giraffeLegN29(956, 520, 944, 938, true);
  s += giraffeLegN29(716, 520, 716, 714) + giraffeLegN29(1012, 510, 1030, 1022);
  // the deep chest, and the back sloping down behind
  const body = 'M700 372 C740 346 800 372 880 400 C960 420 1046 410 1064 470 C1078 530 1046 566 990 568 C900 584 800 590 730 566 C676 548 654 500 662 440 C668 408 680 384 700 372Z';
  s += `<clipPath id="girN29"><path d="${body}"/></clipPath>` + pth(body, Y, 0, 'none');
  let on = '';
  for (const [x, y, r] of [[690, 470, 22], [716, 524, 20], [1042, 470, 20], [1010, 520, 22], [1030, 556, 14], [776, 560, 18], [940, 556, 20], [860, 566, 16], [676, 424, 14]]) on += g(`translate(${x},${y})`, patchN29(r, x));
  on += pth('M650 540 C740 590 980 600 1090 530 L1090 620 L650 620Z', '#c9a04b', 0, 'none', { opacity: .55 });
  s += `<g clip-path="url(#girN29)">${on}</g>` + pth(body, 'none', 3.4);
  // his coat makes a saddle blanket, and his belt a girth
  s += pth(`M764 360 C820 376 920 412 984 412 L992 520${tornEdge(992, 520, 764, 500, 7, 24)}Z`, P, 3.2) + pth('M780 378 C840 396 920 424 974 426', 'none', 3, SK_N29.plumL) + pth('M816 396 q-6 60 -2 100 M900 420 q4 50 0 92', 'none', 2, SK_N29.plumD);
  s += pth('M858 398 C872 460 872 530 862 582 L888 580 C898 530 896 460 884 404Z', '#5a3a24', 2.8) + g('translate(880,500) rotate(4)', rct(-19, -16, 38, 32, GOLD, 2.6, INK, { rx: 4 }) + rct(-10, -8, 20, 16, '#5a3a24', 1.8));
  for (const x of [790, 940]) s += buttonN29(x, x === 790 ? 400 : 434);
  // everything that moves when he does is drawn by giraffePoseN29
  s += `<g class="neckN29">${fineLines(neckN29(NECK_N29.bent), 1)}</g>`;
  s += pth('M632 406 C664 464 764 468 808 392 C824 436 800 494 728 502 C664 498 630 456 632 406Z', SK_N29.plumL, 3) + pth('M644 434 C676 480 764 482 806 424', 'none', 2.4, SK_N29.plum) + buttonN29(720, 478, 11);
  s += `<g class="headN29" transform="translate(448,212) rotate(-5)"><g class="gheadN29">${giraffeHeadN29()}</g><g class="nestN29"><g class="nesthopN29">${g('translate(0,-70) rotate(4)', nestN29())}</g></g></g>`;
  return s + plasterN29();
}

/* ---- the snail ---- */
function snailN29() {
  const S = SK_N29.s, D = SK_N29.d, L = SK_N29.l, P = SK_N29.plum, cx = 790, cy = 462;
  let s = ell(730, 774, 420, 14, 'rgba(40,25,15,.26)', 0, 'none');
  // the soft body: a long foot, and a neck standing straight up at the front
  const body = 'M1128 770 C1080 750 1010 690 930 668 L590 660 C560 610 548 560 548 500 C548 430 506 388 446 388 C386 388 346 430 348 492 C350 560 384 590 384 650 C384 700 340 716 326 748 Q318 774 346 774 L1110 776 Q1136 776 1128 770Z';
  s += `<clipPath id="snaN29"><path d="${body}"/></clipPath>` + pth(body, S, 0, 'none');
  let on = pth('M300 740 C480 716 900 730 1140 752 L1140 790 L300 790Z', L, 0, 'none', { opacity: .8 }) + pth('M584 660 C556 610 524 560 520 480 C560 540 600 640 700 690 L930 700 L930 650Z', D, 0, 'none', { opacity: .5 });
  // wrinkles and lumps
  on += pth('M404 604 q50 24 118 6 M398 640 q66 26 150 4 M390 680 q100 26 200 4 M640 706 q60 14 120 2 M820 712 q60 12 110 0 M980 728 q40 8 70 2', 'none', 2.6, D);
  for (const [x, y, r] of [[610, 712, 7], [470, 712, 6], [930, 704, 7], [370, 540, 5], [1010, 742, 5], [548, 690, 5]]) on += circ(x, y, r, L, 1.6, D);
  s += `<g clip-path="url(#snaN29)">${on}</g>` + pth(body, 'none', 3.6);
  // the frill along the bottom of its foot: it ripples when he goes
  let fr = ''; for (let x = 346; x < 1110; x += 30) fr += `M${x} 768 q15 -11 30 0 `;
  s += `<g class="frillN29">${pth(fr, 'none', 2.6, D)}</g>`;
  // the shell: his coat, rolled up, gold braid and all, and
  // its torn hem shows all along underneath.
  let hem = '';
  for (let i = 0; i <= 30; i++) { const a = (8 + i * 5.3) * Math.PI / 180, k = i % 2 ? 282 - (i % 4) * 4 : 254; hem += `${i ? 'L' : 'M'}${f(cx + Math.cos(a) * k)} ${f(cy + Math.sin(a) * k)} `; }
  s += `<g class="shellN29">` + pth(hem + `L${cx - 150} ${cy} L${cx + 150} ${cy}Z`, P, 3) + circ(cx, cy, 242, P, 3.8) + `<clipPath id="sheN29"><circle cx="${cx}" cy="${cy}" r="240"/></clipPath>`;
  let sh = circ(cx + 26, cy + 34, 226, SK_N29.plumD, 0, 'none', { opacity: .35 }) + circ(cx - 16, cy - 20, 220, P, 0, 'none');
  const turn = a => { const r = 236 * Math.pow(.745, a / (Math.PI * 2) * 2.05); return [cx - 10 * (1 - r / 236) + Math.cos(a + 2.2) * r, cy + 18 * (1 - r / 236) + Math.sin(a + 2.2) * r]; };
  // ribs across each turn, a broad pale stripe, and the spiral itself in gold
  for (let i = 4; i < 88; i++) { const a = i / 88 * Math.PI * 6, p = turn(a), q = turn(a + Math.PI * 2), m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; sh += pth(`M${pt(p)} Q${f(m[0] + Math.sin(a) * 9)} ${f(m[1] - Math.cos(a) * 9)} ${pt(q)}`, 'none', 2.2, SK_N29.plumD, { opacity: .8 }); }
  const spiral = k => { let d = ''; for (let i = 0; i <= 150; i++) { const a = i / 150 * Math.PI * 7.6, p = turn(a), q = turn(a + Math.PI * 2); d += `${i ? 'L' : 'M'}${f(p[0] + (q[0] - p[0]) * k)} ${f(p[1] + (q[1] - p[1]) * k)} `; } return d; };
  sh += pth(spiral(.36), 'none', 17, SK_N29.plumL, { opacity: .75 }) + pth(spiral(0), 'none', 13, INK) + pth(spiral(0), 'none', 7.5, GOLD);
  sh += pth(`M${cx - 196} ${cy - 84} C${cx - 168} ${cy - 150} ${cx - 120} ${cy - 190} ${cx - 62} ${cy - 206}`, 'none', 15, 'rgba(255,255,255,.3)');
  s += `<g clip-path="url(#sheN29)">${sh}</g>` + circ(cx, cy, 242, 'none', 3.8);
  s += g('translate(946,352) rotate(18)', rct(-26, -24, 52, 48, '#8a6f96', 2.6, INK, { rx: 3 }) + pth('M-32 -14 h12 M-32 6 h12 M20 -12 h12 M20 10 h12 M-10 -30 v12 M10 -30 v12 M-8 18 v12 M12 18 v12', 'none', 2.4, '#e6dcc0')) + '</g>';
  // two more feelers, then the eyes, up on their stalks
  s += `<g class="sheadN29">`;
  for (const k of [-1, 1]) s += inkedSmaller4(`M${446 + k * 66} 588 q${k * 22} 0 ${k * 30} -16`, 12, S, .8);
  for (const [k, ex, ey] of [[-1, 376, 232], [1, 514, 216]]) {
    s += pth(tubeN29([[446 + k * 32, 446], [446 + k * 42, 340], [ex - k * 2, 280], [ex, ey]], [46, 34, 28, 34]).d, S, 3.2) + pth(`M${446 + k * 30} 372 q9 5 18 0 M${446 + k * 40} 330 q8 5 16 0`, 'none', 2, D) + circ(ex, ey, 46, S, 3.4);
    s += `<g class="smugN29">${circ(ex, ey + 2, 33, '#f3edc8', 3) + circ(ex - 4, ey + 11, 12.5, INK, 0, 'none') + circ(ex, ey + 6, 4, '#fff', 0, 'none') + pth(`M${ex - 38} ${ey + 4} Q${ex} ${ey - 52} ${ex + 38} ${ey + 4} Q${ex} ${ey - 12} ${ex - 38} ${ey + 4}Z`, D, 2.8)}</g>`;
    s += `<g class="shutN29">${pth(`M${ex - 32} ${ey + 6} Q${ex} ${ey - 24} ${ex + 32} ${ey + 6}`, 'none', 5)}</g>`;
    s += `<g class="wideN29">${circ(ex, ey, 38, '#f3edc8', 3) + circ(ex - 4, ey + 2, 10, INK, 0, 'none') + circ(ex, ey - 2, 3.4, '#fff', 0, 'none')}</g>`;
    s += k < 0 ? pth(`M${ex - 40} ${ey - 50} Q${ex + 4} ${ey - 72} ${ex + 36} ${ey - 48}`, 'none', 17, SELLER_INK) : pth(`M${ex - 36} ${ey - 56} Q${ex + 8} ${ey - 92} ${ex + 44} ${ey - 58}`, 'none', 17, SELLER_INK);
  }
  s += ell(446, 446, 78, 36, S, 0, 'none') + g('translate(440,484) scale(1.5)', faceN29({ noEyes: true }) + pth('M-9 74 L1 102 L11 74Z', SELLER_INK, 1.6));
  s += hatN29(446, 398, -6);
  return s + '</g>';
}
// A wooden ruler on the floor, for measuring how far he has gone.
const rulerN29 = () => { let s = rct(212, 767, 190, 17, '#dcb673', 2.4); for (let i = 0; i <= 12; i++) s += ln(220 + i * 14.5, 768, 220 + i * 14.5, i % 2 ? 773 : 777, INK, 1.6); return s; };

/* ---- the goose ---- */
// A big open wing, its shoulder at 0,0, spread up and back. o.far: the one on
// the other side of him.
function wingN29(far) {
  const S = far ? SK_N29.d : SK_N29.s, L = far ? SK_N29.s : SK_N29.l;
  let s = '';
  const plume = (a, len, w, x, y, col) => g(`translate(${x},${y}) rotate(${a})`, pth(`M${-w * .5} 0 C${-w * .7} ${-len * .5} ${-w * .5} ${-len * .94} 0 ${-len} C${w * .5} ${-len * .94} ${w * .7} ${-len * .5} ${w * .5} 0Z`, col, 3) + pth(`M0 ${-len * .12} L0 ${-len * .9}`, 'none', 1.8, D2));
  const D2 = '#68756c';
  for (let i = 0; i < 9; i++) s += plume(70 - i * 10.5, 250 + i * 13 - (i > 6 ? (i - 6) * 20 : 0), 54, 60 - i * 9, -10 - i * 5, i % 2 ? S : L);
  for (let i = 0; i < 7; i++) s += plume(74 - i * 13, 142 + i * 6, 50, 48 - i * 9, -4 - i * 5, i % 2 ? L : S);
  return s + pth('M-44 8 C-56 -50 -30 -96 2 -108 C44 -96 92 -50 96 4 C70 36 -14 44 -44 8Z', S, 3) + pth('M-18 -40 q14 14 28 0 M14 -56 q14 14 28 0 M10 -16 q14 14 28 0 M42 -26 q14 14 28 0', 'none', 2.2, D2);
}
function gooseN29() {
  const S = SK_N29.s, D = SK_N29.d, L = SK_N29.l, P = SK_N29.plum, W = '#eceadd';
  let s = `<g class="gshadowN29">${ell(742, 776, 300, 18, 'rgba(40,25,15,.3)', 0, 'none')}</g><g class="gooseupN29">`;
  s += `<g class="openN29">${g('translate(690,452) rotate(-22)', `<g class="flapN29">${wingN29(true)}</g>`)}</g>`;
  // flat feet, far too small for the job
  for (const x of [668, 800]) s += limb(`M${x} 720 L${x - 4} 756`, 24, '#d98d5a') + pth(`M${x + 20} 774 L${x + 12} 752 C${x - 10} 744 ${x - 30} 752 ${x - 72} 768 Q${x - 66} 778 ${x - 50} 773 Q${x - 40} 781 ${x - 24} 774 Q${x - 10} 781 ${x + 20} 774Z`, '#d98d5a', 3) + pth(`M${x - 2} 756 L${x - 46} 770 M${x + 2} 758 L${x - 20} 771`, 'none', 2, '#9d5b34');
  // an enormous body, like a sack of turnips, with a small white tail
  s += pth('M1000 470 C1052 430 1104 404 1132 404 C1122 424 1130 430 1144 438 C1124 444 1126 456 1136 470 C1116 472 1076 540 1020 570Z', W, 3.4) + pth('M1046 470 L1102 434 M1050 500 L1104 462', 'none', 2.2, '#b9b6a4');
  const body = 'M560 360 C640 350 720 392 820 400 C920 404 1010 420 1040 470 C1074 560 990 700 860 738 C760 762 620 758 540 700 C460 640 430 540 462 450 C480 400 510 366 560 360Z';
  s += `<clipPath id="gooN29"><path d="${body}"/></clipPath>` + pth(body, S, 0, 'none');
  let on = pth('M420 560 C520 700 820 720 1080 520 L1080 800 L420 800Z', W, 0, 'none') + pth('M440 640 C560 770 840 780 1040 620 L1040 800 L440 800Z', '#cfcbb8', 0, 'none', { opacity: .8 });
  let dn = ''; const q = rng(29);
  for (let i = 0; i < 46; i++) { const x = 480 + q() * 520, y = 470 + q() * 250; dn += `M${f(x)} ${f(y)} q9 11 18 0 `; }
  on += pth(dn, 'none', 2.2, D, { opacity: .75 });
  s += `<g clip-path="url(#gooN29)">${on}</g>` + pth(body, 'none', 3.6);
  // his belt, on its very last hole
  s += pth('M470 612 C560 690 720 716 800 708 C900 700 990 640 1036 560 L1040 592 C996 668 906 730 804 738 C700 744 560 722 484 644Z', '#5a3a24', 3) + g('translate(640,702) rotate(10)', rct(-27, -23, 54, 46, GOLD, 2.8, INK, { rx: 5 }) + rct(-14, -11, 28, 22, '#5a3a24', 2)) + [700, 728, 756].map(x => circ(x, 724, 3.4, INK, 0, 'none')).join('');
  // the near wing: folded, or spread
  s += `<g class="foldN29">`;
  s += pth('M650 440 C760 410 940 440 1078 540 C1052 548 1046 552 1030 566 C1014 560 1004 572 986 590 C966 580 954 592 938 610 C914 596 900 606 880 620 C770 634 660 590 638 520 C630 486 634 456 650 440Z', S, 3.4);
  for (const [x, y, n] of [[680, 476, 5], [690, 512, 6], [716, 548, 5]]) for (let i = 0; i < n; i++) s += pth(`M${x + i * 44} ${y + i * 9} q16 28 40 10`, 'none', 2.6, D);
  s += pth('M878 498 C950 510 1010 530 1052 546 M860 530 C920 544 970 560 1006 568 M836 560 C890 576 930 586 960 592', 'none', 2.6, D) + pth('M664 456 C740 430 850 444 930 474', 'none', 7, L, { opacity: .9 }) + '</g>';
  s += `<g class="openN29">${g('translate(760,500)', `<g class="flapN29">${wingN29()}</g>`)}</g>`;
  // the long neck, in an S, with the coat's collar round the bottom of it
  s += `<g class="gneckN29">` + openTubeN29(tubeN29([[560, 490], [500, 420], [478, 340], [500, 270], [486, 206]], [150, 118, 88, 80, 90]), S, 3.4, 4);
  s += pth('M452 330 q12 10 24 0 M476 352 q12 10 24 0 M468 300 q12 10 24 0 M490 316 q12 10 24 0 M470 384 q12 10 24 0', 'none', 2.2, D);
  s += pth('M414 458 C450 420 560 396 640 420 C650 440 640 466 624 478 L600 470 L580 496 L552 480 L528 508 L502 488 L474 514 L456 486 L426 500 C410 486 408 470 414 458Z', P, 3.2) + pth('M432 462 C480 430 560 416 626 434', 'none', 4, SK_N29.plumL) + buttonN29(508, 462, 10);
  // his head; the beak has taken the place of his nose
  s += ell(482, 178, 88, 84, S, 3.6) + pth('M404 204 C420 250 520 262 562 206 C550 246 512 262 482 262 C446 262 414 240 404 204Z', D, 0, 'none', { opacity: .45 });
  s += pth('M434 110 C440 84 462 92 482 92 C502 92 530 82 534 112 C516 100 500 100 482 102 C464 100 448 100 434 110Z', SELLER_INK, 2);
  s += g('translate(482,186) scale(1.5)', eyesN29({ apart: 27 }));
  const beak = '#d98d5a';
  s += `<g class="jawN29">${pth('M446 218 C446 250 460 262 482 262 C504 262 518 250 518 218Z', '#7a2a24', 3) + pth('M444 232 C446 262 462 272 482 272 C502 272 518 262 520 232 C510 246 496 250 482 250 C468 250 454 246 444 232Z', beak, 3)}</g>`;
  s += g('translate(482,216)', thinMoustache(0, 0, 176, 8.4));
  s += pth('M456 172 C462 158 502 158 508 172 C516 196 534 206 532 222 C516 240 448 240 432 222 C430 206 448 196 456 172Z', beak, 3.4) + pth('M466 176 C470 168 490 166 498 174', 'none', 5, '#f0b98c') + ell(471, 194, 4, 6, '#7d4a2a', 0, 'none') + ell(493, 194, 4, 6, '#7d4a2a', 0, 'none');
  return s + hatN29(486, 92, -8) + '</g></g>';
}
// Feathers that come off with all that flapping.
const featherN29 = (x, y, a, i) => `<g class="featherN29" style="animation-delay:${f(.5 + i * .22)}s">${g(`translate(${x},${y}) rotate(${a})`, pth('M0 26 C-14 6 -10 -20 0 -30 C10 -20 14 6 0 26Z', i % 2 ? SK_N29.l : SK_N29.s, 2.2) + ln(0, 34, 0, -18, INK, 1.6))}</g>`;

/* ---- and the ogre again ---- */
// Himself, in the place where page 30 begins; from the belt up he can bow.
function ogreN29() {
  const [x, y, k] = PLACE427.ogre;
  const s = ogreSide4().replace('<g class="puffed427">', '<g class="bowN29"><g class="puffed427">') + '</g>';
  return g(`translate(${x},${y}) scale(${k})`, fineLines(s, .95));
}

/* ---- Boots ---- */
(() => {
  const tail = 'M-16 -46 C-40 -46 -54 -68 -48 -92 C-44 -108 -30 -106 -34 -96', P = (o, head) => Object.assign({}, BOOTS_POSES.stand, { tail, arms: o, head: head || [0, -127, 0] });
  BOOTS_POSES.teaN29 = P([[[-16, -98], [-30, -80], [-14, -68]], [[16, -98], [36, -84], [50, -100]]], [0, -127, 3]);
  BOOTS_POSES.sipN29 = P([[[-16, -98], [-30, -80], [-14, -68]], [[16, -98], [40, -88], [27, -106]]], [0, -128, -5]);
  BOOTS_POSES.cardN29 = P([[[-16, -98], [-33, -80], [-22, -63]], [[16, -98], [40, -98], [46, -126]]]);
  BOOTS_POSES.yawnN29 = P([[[-16, -98], [-33, -80], [-22, -63]], [[16, -98], [36, -82], [50, -96]]], [-2, -127, -5]);
})();
// A cup to match the teapot, moustache and all. The middle of its foot at 0,0.
function cupN29(steam) {
  let s = inkedSmaller4('M15 -19 C27 -23 28 -7 13 -8', 4, SK_N29.s, .55) + ell(0, 0, 21, 4.4, SK_N29.s, 1.8) + pth('M-17 -24 C-17 -8 -10 -2 0 -2 C10 -2 17 -8 17 -24Z', SK_N29.s, 1.9) + pth('M-16 -19 Q0 -14 16 -19', 'none', 1.8, GOLD) + ell(0, -24, 17, 4, SK_N29.l, 1.7) + ell(0, -23.6, 13.4, 2.6, '#8a4a20', .8);
  s += g('translate(0,-11.5)', thinMoustache(0, 0, 17, 1.7));
  return steam ? `<g class="steamN29">${pth('M-5 -32 q-5 -6 0 -12 q5 -6 0 -12 M6 -32 q-4 -5 0 -11 q4 -5 0 -10', 'none', 3, '#fffdf4', { opacity: .85 })}</g>` + s : s;
}
// His marks out of ten, on a card.
const cardN29 = (x, y, n) => g(`translate(${x},${y}) rotate(6)`, rct(-2.5, -6, 5, 30, '#b98a52', 1.6) + rct(-19, -46, 38, 42, '#fbf6e6', 2, INK, { rx: 3 }) + `<text x="0" y="-14" text-anchor="middle" font-family="${HAND}" font-weight="bold" font-size="32" fill="#b5342a">${n}</text>`);
const BOOTS_N29 = [124, 776, 1.78];
function bootsN29() {
  const [x, y, k] = BOOTS_N29, paw = (px, py) => circ(px, py, 7.2, CAT.white, 1.7) + pth(`M${px - 3} ${py + 1} v4 M${px + 1} ${py + 1} v4`, 'none', 1);
  const cup = (px, py, steam) => g(`translate(${px},${py})`, cupN29(steam));
  let s = `<g class="b0N29">${bootsUp('teaN29', { eyes: 'smug', altEyes: 'closed', talk: true }) + `<g class="bcupN29">${cup(56, -103, true)}</g>` + paw(50, -99)}</g>`;
  s += `<g class="b1N29">${bootsUp('sipN29', { eyes: 'closed' }) + g('rotate(-24 20 -112)', cup(18, -103, false)) + paw(29, -104)}</g>`;
  // a yawn, with the cup held well out of the way
  const [hx, hy, tilt] = BOOTS_POSES.yawnN29.head;
  s += `<g class="b2N29">${bootsUp('yawnN29', { eyes: 'closed' }) + `<g class="gapeN29">${g(`rotate(${tilt} ${hx} ${hy + 18})`, catYawnSmaller4(hx, hy, 22, 3))}</g>` + cup(56, -99, false) + paw(50, -95)}</g>`;
  s += `<g class="b3N29">${bootsUp('cardN29', { eyes: 'smug', altEyes: 'closed' }) + cardN29(47, -138, 2) + paw(46, -126)}</g>`;
  return ell(x, y + 4, 80, 9, 'rgba(30,20,10,.32)', 0, 'none') + `<g class="jumpN29">${g(`translate(${x},${y}) scale(${k})`, fineLines(s, .85))}</g>`;
}

// Page 29: POOF! The ogre was a teapot. POOF! He was a giraffe. “Not bad,”
// said Boots. “But a lion would be much too hard for you.” The page opens in a
// puff of smoke, and there in the middle of the long room is a colossal
// teapot, with Boots holding out a cup. Each tap, and POOF! he is something
// else: a giraffe, a snail, a goose, himself again, and then the teapot.
function pN29() {
  let s = `<g class="roomN29">${longRoom({ light: 'clear', noTable: true })}</g>`;
  const [tx, ty] = POT_N29;
  const form = (n, inner) => `<g class="form${n}N29"><g class="proud${n}N29">${inner}</g></g>`;
  s += `<g data-tap="nextN29" data-px="700" data-py="300">${rct(330, 60, 760, 730, 'transparent', 0, 'none')}`;
  s += form(0, ell(tx, 776, 300, 18, 'rgba(40,25,15,.3)', 0, 'none') + `<g class="tipN29">${g(`translate(${tx},${ty})`, teapotN29())}</g>`);
  s += form(1, giraffeN29()) + form(2, rulerN29() + `<g class="creepN29">${snailN29()}</g>`) + form(3, gooseN29() + [[420, 360, 20], [960, 330, -40], [860, 300, 60], [610, 300, -20]].map(([x, y, a], i) => featherN29(x, y, a, i)).join('')) + form(4, ogreN29());
  s += '</g>';
  // tea, and steam
  const [[ax, ay], [bx, by]] = POUR_N29;
  s += `<g style="pointer-events:none"><g class="streamN29">${pth(`M${ax + 6} ${ay} C${bx} ${ay + 30} ${bx - 2} ${by - 40} ${bx} ${by}`, 'none', 13, INK) + pth(`M${ax + 6} ${ay} C${bx} ${ay + 30} ${bx - 2} ${by - 40} ${bx} ${by}`, 'none', 8, '#8a4a20') + pth(`M${ax + 4} ${ay + 8} C${bx - 2} ${ay + 34} ${bx - 4} ${by - 40} ${bx - 2} ${by}`, 'none', 2, '#d08a4a')}</g>`;
  s += `<g class="form0N29">${[[322, 300, .34], [300, 236, .48], [326, 160, .62]].map(([x, y, k], i) => `<g class="tootN29 toot${i}N29">${g(`translate(${x},${y}) scale(${k})`, fineLines(bigPuff4(), 1.3))}</g>`).join('')}</g></g>`;
  s += `<g data-tap="bootsN29" data-px="124" data-py="500">${rct(30, 500, 200, 290, 'transparent', 0, 'none')}${bootsN29()}</g>`;
  // the last of the smoke along the floor, and the next POOF! waiting
  s += `<g style="pointer-events:none">${floorSmoke4([[1120, 774, .6, .3], [500, 794, .42, .2], [1010, 788, .4, .2]])}`;
  s += `<g class="puff421 poofN29">${g('translate(700,420) scale(5.4,4.4)', fineLines(bigPuff4(), .34))}</g></g>`;
  return s;
}

/* What the taps do. The page's class says what he is: at1N29 a giraffe, at2N29
   a snail, at3N29 a goose, at4N29 himself, and none of them the teapot; and
   act0N29 to act4N29 that he is showing it off. Whatever he is doing stops at
   the next tap. */
const FORMS_N29 = ['at0N29', 'at1N29', 'at2N29', 'at3N29', 'at4N29'], ACTS_N29 = ['act0N29', 'act1N29', 'act2N29', 'act3N29', 'act4N29'];
const MOODS_N29 = ['b1showN29', 'b2showN29', 'b3showN29', 'nodN29', 'jumpsN29', 'pleasedN29', 'gaspN29', 'nestsN29', 'thudN29'];
// Something for later in this act: forgotten if he has turned into something
// else by then.
function laterN29(pg, fn, ms) { pg._waitN29.push(setTimeout(() => { if (pg.isConnected) fn(); }, ms)); }
// Put the giraffe's neck and head wherever they are between two poses.
function giraffePoseN29(pg, a, b, t) {
  const A = NECK_N29[a], B = NECK_N29[b], p = A.map((m, i) => [m[0] + (B[i][0] - m[0]) * t, m[1] + (B[i][1] - m[1]) * t]);
  const neck = pg.querySelector('.neckN29'), head = pg.querySelector('.headN29');
  if (!neck) return;
  neck.innerHTML = neckN29(p);
  const end = p[3], lean = b === 'bent' ? -5 * t : 0;
  head.setAttribute('transform', `translate(${f(end[0])},${f(end[1] + 16)}) rotate(${f(lean)})`);
}
// Up through the ceiling; a look round; and down again with a nest on. When
// each bit begins and ends, in milliseconds.
const UP_N29 = [['low', 'up', 120, 420], ['up', 'thru', 2100, 2650], ['thru', 'bent', 2650, 3300]];
function giraffeMovesN29(pg) {
  const me = pg._playN29 = {}, t0 = performance.now(), end = UP_N29[2][3];
  giraffePoseN29(pg, 'low', 'up', 0);
  const step = () => {
    if (pg._playN29 !== me || !pg.isConnected) return;
    const t = performance.now() - t0;
    let [a, b, s, e] = UP_N29[0];
    for (const u of UP_N29) if (t >= u[2]) [a, b, s, e] = u;
    const k = Math.max(0, Math.min(1, (t - s) / (e - s)));
    giraffePoseN29(pg, a, b, b === 'up' ? k * k : k * k * (3 - 2 * k));
    if (t < end) requestAnimationFrame(step);
  };
  step();
}
const mouthN29 = (pg, ms) => playMouth(pg.querySelectorAll('.b0N29 .catlow'), ms, catTalk, true);
// Boots says something, at (x, y).
function saysN29(c, word, size, ms) { laterN29(c.pg, () => { c.pop(190, 486, word, size); mouthN29(c.pg, 260 + word.length * 60); }, ms); }
const SHOWS_N29 = [
  // the teapot: toot, toot; he pours; and Boots has a sip
  c => {
    const pg = c.pg, p = pg.classList, L = (fn, ms) => laterN29(pg, fn, ms);
    p.add('pleasedN29');
    L(() => c.pop(200, 330, 'toot!', 58), 350);
    L(() => c.pop(290, 170, 'TOOOOT!', 92), 900);
    L(() => p.remove('pleasedN29'), 1700);
    L(() => c.pop(330, 744, 'glug, glug, glug', 42), 2300);
    L(() => { p.add('b1showN29'); c.pop(310, 640, 'slurp.', 44); }, 3900);
    L(() => { p.remove('b1showN29'); c.once(pg, 'nodN29', 900); }, 5000);
    saysN29(c, 'mm. rather nice.', 38, 5050);
  },
  // the giraffe: CRUNCH
  c => {
    const pg = c.pg, p = pg.classList, L = (fn, ms) => laterN29(pg, fn, ms);
    p.remove('nestsN29');
    giraffeMovesN29(pg);
    L(() => { c.pop(920, 210, 'CRUNCH!', 110); c.sparks(700, 60, 16, ['#efe6d2', '#d8c8a6'], 190, 2); c.once(pg, 'jumpsN29', 500); }, 330);
    L(() => c.pop(480, 130, 'ooh. what a view!', 46), 1200);
    L(() => p.add('nestsN29'), 1500);
    L(() => c.pop(330, 110, 'cheep! cheep!', 44), 3250);
    L(() => c.once(pg, 'nodN29', 1100), 3900);
    saysN29(c, 'not bad.', 48, 3900);
  },
  // the snail: he goes, he really does
  c => {
    const pg = c.pg, p = pg.classList, L = (fn, ms) => laterN29(pg, fn, ms);
    L(() => c.pop(850, 200, 'and… he’s… off!', 52), 500);
    L(() => { p.add('b2showN29'); c.pop(170, 480, 'yaaaAAAWN', 48); playMouth(pg.querySelectorAll('.b2N29 .catlow'), 1700, t => t < 500 ? Math.sin(t / 500 * Math.PI / 2) : t < 1250 ? 1 - .07 * Math.sin(t / 130) : Math.max(0, 1 - (t - 1250) / 420)); }, 2200);
    L(() => p.remove('b2showN29'), 3900);
    L(() => { p.add('pleasedN29'); c.pop(850, 180, 'one WHOLE inch!', 70); }, 4100);
    L(() => p.remove('pleasedN29'), 6000);
  },
  // the goose: flap, flap, FLAP; one centimetre; thud
  c => {
    const pg = c.pg, p = pg.classList, L = (fn, ms) => laterN29(pg, fn, ms);
    L(() => c.pop(290, 190, 'HONK!', 88), 200);
    L(() => c.pop(1000, 290, 'flap flap', 48), 800);
    L(() => c.pop(930, 150, 'flap flap FLAP', 62), 1600);
    L(() => { p.add('pleasedN29'); c.pop(330, 690, 'I’m flying!', 50); c.svg.lastElementChild.style.animationDuration = '1s'; }, 2450);
    L(() => { p.remove('pleasedN29'); p.add('gaspN29'); c.once(pg, 'thudN29', 900); c.once(pg, 'jumpsN29', 500); c.pop(760, 640, 'THUD!', 120); c.sparks(740, 760, 14, ['#efe4cb', '#d9c9a4'], 260, 1.4); }, 3150);
    L(() => p.remove('gaspN29'), 4200);
    L(() => { p.add('b3showN29'); c.pop(150, 440, 'two.', 50); }, 4300);
  },
  // and himself, with a bow
  c => {
    const pg = c.pg, L = (fn, ms) => laterN29(pg, fn, ms);
    L(() => c.pop(300, 190, 'Ta-daaa!', 88), 250);
    L(() => c.once(pg, 'nodN29', 1100), 1900);
    saysN29(c, 'but a lion…?', 46, 2100);
    L(() => c.pop(480, 360, 'a LION?', 66), 3300);
  }
];
// Turn into form n.
function becomeN29(c, n) {
  const pg = c.pg, p = pg.classList;
  (pg._waitN29 || []).forEach(clearTimeout);
  pg._waitN29 = [];
  pg._playN29 = null;
  pg._busyN29 = true;
  const swap = () => {
    p.remove(...FORMS_N29, ...ACTS_N29, ...MOODS_N29);
    p.add(FORMS_N29[n]);
    giraffePoseN29(pg, 'thru', 'bent', 1);
    p.add('nestsN29');
    if (reduceMotion.matches) {
      if (n === 2) p.add('b2showN29');
      if (n === 3) p.add('b3showN29');
      return;
    }
    void pg.getBoundingClientRect();
    p.add(ACTS_N29[n]);
    SHOWS_N29[n](c);
  };
  // whatever anybody was saying goes up in smoke too
  c.svg.querySelectorAll('.pop').forEach(e => e.remove());
  c.pop(700, 480, 'POOF!', 150);
  // gone as soon as the smoke is, so that we can see what he has become
  c.svg.lastElementChild.style.animationDuration = '1.15s';
  if (reduceMotion.matches) { swap(); pg._busyN29 = false; return; }
  c.once(pg.querySelector('.poofN29'), 'go', 900);
  laterN29(pg, () => { pg._waitN29 = []; swap(); laterN29(pg, () => { pg._busyN29 = false; }, 800); }, 260);
}
const whatN29 = pg => Math.max(0, FORMS_N29.findIndex(x => pg.classList.contains(x)));
function tapNextN29(c) {
  if (!c.pg._busyN29) becomeN29(c, (whatN29(c.pg) + 1) % 5);
}
// The page opens with the smoke still clearing, and the teapot showing off.
function startN29(c) {
  if (!reduceMotion.matches) becomeN29(c, 0);
}
// Tap Boots: another sip, whatever is going on.
function tapBootsN29(c) {
  const p = c.pg.classList;
  if (p.contains('b1showN29')) return;
  p.remove('b2showN29', 'b3showN29');
  p.add('b1showN29');
  c.pop(190, 486, 'slurp.', 46);
  setTimeout(() => p.remove('b1showN29'), 1100);
}
const TAPS_N29 = { nextN29: tapNextN29, bootsN29: tapBootsN29 };

/* ---- beside the words: how tall is a giraffe? ---- */
// A real giraffe, its front feet at 0,0, facing left. One metre is 42 here, so
// it is 210 to the tips of its horns: about five metres. Its neck and head are
// a group of their own, so that it can lean.
function realGiraffeN29() {
  const Y = '#e6bd6a', far = '#cda356', B = '#a5683a', line = SEPIA;
  const leg = (x0, x1, col) => pth(`M${x0 - 9} -92 C${x0 - 7} -70 ${x1 - 6} -60 ${x1 - 4} -44 C${x1 - 6} -30 ${x1 - 4} -18 ${x1 - 4} -7 L${x1 + 4} -7 C${x1 + 4} -20 ${x1 + 5} -32 ${x1 + 5} -44 C${x1 + 7} -60 ${x0 + 11} -70 ${x0 + 11} -92Z`, col, 1.8, line) + pth(`M${x1 - 5} -8 L${x1 + 5} -8 L${x1 + 7} 0 L${x1 - 8} 0Z`, '#4a3a2c', 1.5, line);
  const spot = (x, y, r, seed) => g(`translate(${x},${y})`, patchN29(r, seed).replace(/#a9683a/g, B).replace('stroke-width="5"', 'stroke-width="1"'));
  let s = ell(36, 1, 66, 5, 'rgba(60,45,25,.18)', 0, 'none') + pth('M78 -118 C90 -104 88 -84 84 -68', 'none', 2.6, line) + ell(83, -61, 3.6, 9, '#4a3a2c', 1, line);
  s += leg(14, 15, far) + leg(62, 58, far) + leg(2, 0, Y) + leg(72, 72, Y);
  s += `<g class="leanN29"><g class="rneckN29">`;
  // the neck, its short mane, and its head
  s += pth('M26 -126 L-28 -198', 'none', 7, '#7a4a2a') + pth('M-10 -100 C-24 -122 -34 -156 -44 -188 L-28 -200 C-14 -172 6 -146 30 -130 L24 -96Z', Y, 1.8, line);
  for (const [x, y, r, n] of [[-31, -178, 5, 1], [-23, -162, 6, 2], [-19, -143, 6.4, 3], [-7, -150, 4.6, 4], [-8, -128, 7, 5], [6, -136, 6, 6], [-4, -112, 6, 7], [10, -118, 7, 8]]) s += spot(x, y, r, n);
  s += pth('M-30 -202 L-32 -210 M-38 -201 L-41 -209', 'none', 3.6, line) + circ(-32, -210, 2.6, '#4a3a2c', 1, line) + circ(-41, -209, 2.6, '#4a3a2c', 1, line);
  s += pth('M-24 -198 C-16 -206 -8 -206 -4 -200 C-10 -194 -18 -192 -24 -192Z', Y, 1.6, line);
  s += pth('M-24 -194 C-26 -204 -40 -206 -48 -200 C-58 -194 -68 -188 -76 -184 C-82 -180 -80 -172 -72 -172 C-62 -170 -50 -174 -42 -178 C-32 -180 -24 -186 -24 -194Z', Y, 1.8, line) + pth('M-64 -190 C-72 -187 -80 -183 -80 -178 C-78 -172 -68 -171 -62 -173 C-66 -178 -66 -184 -64 -190Z', '#c9b189', 0, 'none');
  s += circ(-44, -193, 2.6, INK, 0, 'none') + circ(-44.8, -193.8, .9, '#fff', 0, 'none') + pth('M-77 -176 q7 2 12 -1', 'none', 1.3, line) + circ(-75, -181, 1, INK, 0, 'none');
  s += '</g></g>';
  s += pth('M-10 -104 C-4 -122 18 -134 36 -130 C54 -128 76 -124 82 -108 C86 -94 82 -82 66 -80 C44 -76 18 -76 2 -82 C-10 -86 -14 -94 -10 -104Z', Y, 0, 'none') + pth('M24 -131 C40 -132 76 -126 82 -108 C86 -94 82 -82 66 -80 C44 -76 18 -76 2 -82 C-9 -86 -13 -94 -11 -102', 'none', 1.8, line);
  for (const [x, y, r, n] of [[2, -98, 6, 1], [16, -106, 7, 2], [14, -88, 6.4, 3], [31, -118, 7, 4], [32, -98, 7.4, 5], [47, -112, 7, 6], [48, -92, 7, 7], [63, -106, 7, 8], [64, -89, 6, 9], [75, -100, 4.6, 10], [18, -121, 5, 11], [60, -119, 5, 12]]) s += spot(x, y, r, n);
  return s;
}
// Page 29, beside the words: how tall is a giraffe? A house with its front off,
// like a dolls' house, a grown man, and a giraffe, all to scale, 42 to the
// metre. The man is 1.8 metres, the front door 2, the sill of the upstairs
// window 4, the top of the roof 8, and the giraffe 5: just right for looking in
// upstairs. Tap it, and it does.
function vN29() {
  const gy = 462, m = 42, at = n => gy - n * m, B = '#6b4a2e', W = '#efe3c8';
  let s = vigSheet('How Tall Is a Giraffe?', 2929, 32);
  // a measuring stick, in metres
  s += ln(40, gy, 566, gy, SEPIA, 2.4) + rct(66, at(8), 12, 8 * m, '#e3c58e', 1.8, SEPIA);
  for (let n = 1; n <= 8; n++) s += ln(66, at(n), 78, at(n), SEPIA, 2) + note(58, at(n) + 8, String(n), 24, 'end');
  s += note(38, 106, 'metres', 24);
  // the house: back walls, floors, roof
  const x0 = 98, x1 = 306, eaves = 5.7;
  s += pth(`M${x0 + 8} ${at(eaves)} L${(x0 + x1) / 2} ${at(7.7)} L${x1 - 8} ${at(eaves)}Z`, '#d9c7a0', 0, 'none') + rct(x0 + 8, at(eaves), x1 - x0 - 16, (eaves - 2.9) * m, '#dbe3d3', 0, 'none') + rct(x0 + 8, at(2.8), x1 - x0 - 16, 2.8 * m, '#f0dcb8', 0, 'none');
  for (let x = x0 + 24; x < x1 - 16; x += 20) s += ln(x, at(eaves) + 4, x, at(2.9) - 4, '#c3d0bd', 2);
  // upstairs: a bed by the window, and somebody up too early
  s += rct(214, at(3.5), 76, 14, '#8a5f36', 1.8, SEPIA) + rct(210, at(4), 7, 1.1 * m - 2, '#8a5f36', 1.8, SEPIA) + pth(`M218 ${at(3.5)} q4 -11 18 -9 l52 2 l0 8Z`, '#c0453a', 1.8, SEPIA) + rct(218, at(3.5) - 11, 18, 9, '#fbf6e6', 1.5, SEPIA, { rx: 4 });
  s += g(`translate(264,${at(3.5)}) scale(.215)`, person(BOY, { face: { eyes: 'wide', mouth: 'smile' }, arms: { L: 'down', R: 'wave' } }));
  s += rct(112, at(4.1), 44, 1.2 * m, '#a87a4c', 1.8, SEPIA) + ln(112, at(3.5), 156, at(3.5), SEPIA, 1.6) + circ(134, at(3.8), 2, GOLD, 1, SEPIA) + circ(134, at(3.2), 2, GOLD, 1, SEPIA) + rct(122, at(5.2), 26, 24, '#cfe3f0', 1.8, SEPIA);
  // downstairs: the front door, seen from inside, and the stairs
  s += rct(124, at(2), 40, 2 * m, '#4f7d3a', 2.2, SEPIA) + rct(130, at(1.85), 28, 30, 'none', 1.4, '#2f5222') + rct(130, at(.95), 28, 30, 'none', 1.4, '#2f5222') + circ(158, at(1), 2.6, GOLD, 1, SEPIA);
  s += pth(`M196 ${gy} ${Array.from({ length: 8 }, (_, i) => `L${196 + i * 12} ${f(at((i + 1) * .345))} L${208 + i * 12} ${f(at((i + 1) * .345))}`).join(' ')} L292 ${gy}Z`, '#b98a52', 1.8, SEPIA);
  // what holds it all up; the window is a gap in the right-hand wall
  s += rct(x0, at(eaves), 9, eaves * m, W, 2, SEPIA) + rct(x1 - 9, at(4), 9, 4 * m, W, 2, SEPIA) + rct(x1 - 9, at(eaves), 9, .25 * m, W, 2, SEPIA);
  s += rct(x0, at(2.9), x1 - x0, 7, B, 1.8, SEPIA) + rct(x1 - 15, at(4) - 3, 24, 6, B, 1.6, SEPIA);
  s += pth(`M${x0 - 14} ${at(eaves) + 7} L${(x0 + x1) / 2} ${at(8)} L${x1 + 14} ${at(eaves) + 7} L${x1 + 4} ${at(eaves) + 12} L${(x0 + x1) / 2} ${at(7.66)} L${x0 - 4} ${at(eaves) + 12}Z`, '#a8503c', 2, SEPIA);
  // how high it comes: five metres
  s += ln(x1 + 12, at(5), 560, at(5), '#c0302a', 2.2, { 'stroke-dasharray': '7 6' }) + note(470, 184, 'a giraffe:', 27, 'middle') + note(470, 216, '5 metres', 27, 'middle');
  // the giraffe, and a man to look up at it
  s += `<g data-tap="peepN29" data-px="420" data-py="250">${rct(312, 236, 190, 232, 'transparent', 0, 'none')}<g class="walkN29">${g(`translate(404,${gy})`, realGiraffeN29())}</g></g>`;
  s += g(`translate(536,${gy}) scale(${f(1.8 * m / 236 * 100) / 100})`, person(MAN_N29, { face: { eyes: 'up', mouth: 'smile' }, arms: { L: 'hip', R: 'hip' } }));
  return s;
}
const MAN_N29 = { H: 236, headR: 21, torso: .33, skin: '#eec39a', hair: '#5a3a24', hairStyle: 'short', shirt: '#4f6f9a', pants: '#6b5540', shoes: '#3d2b1f' };
function tapPeepN29(c) {
  c.once(c.el, 'peepsN29', 3200);
  c.pop(268, 232, 'good morning!', 32, 900);
}
TAPS_N29.peepN29 = tapPeepN29;
const NOTE_N29 = 'The long room, and in the middle of it a colossal teapot, grey-green like the ogre, standing on his own great feet, with his curly moustache, his smug eyebrows, his tusks, and his tiny hat for a knob. Beside it stands Boots, very polite, holding a cup with a moustache of its own. The page opens in a puff of smoke, and the teapot toots twice, pours, and Boots has a sip. Then each tap is another POOF! A giraffe, whose head goes CRUNCH through the ceiling, admires the view, and comes down again with a nest of chicks on it (“not bad”); a huge snail in a shell rolled out of the ogre’s coat, who goes one whole inch while Boots yawns; an enormous goose who flaps and flaps, gets a hand’s breadth off the floor, and THUD (Boots holds up a card: 2); the ogre himself, bowing, until Boots says “but a lion…?”; and then the teapot again. Tap Boots for another sip. Beside it, a giraffe next to a grown man and a house with its front off, all to scale: at five metres, it is just the right height to look in at the upstairs window, and if you tap it, it does.';
