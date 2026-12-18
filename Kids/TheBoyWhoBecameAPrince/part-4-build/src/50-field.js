/* =====================================================================
   THE MUDDY FIELD · pages 13 to 18, a grey afternoon, then rain, then sun
   - the sky clouding over, and one dark cloud that grows from page to page
   - the field: mud, and the channels the rain has cut in it
   - page 13, and the field before and after the rain
   - page 14, and two mountains in the rain (Part Six copies this one)
   ===================================================================== */

/* ---------- the weather ----------
   dull: how far the afternoon has clouded over, 0 (page 13) to 1 (rain). */
function greySky4(id, dull, h = 560) {
  const mix = (a, b) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - dull) + parseInt(b.slice(i, i + 2), 16) * dull).toString(16).padStart(2, '0')).join('');
  return `<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${h}"><stop offset="0" stop-color="${mix('#86a9c2', '#5f6d7c')}"/><stop offset=".6" stop-color="${mix('#b6cbd4', '#8a97a2')}"/><stop offset="1" stop-color="${mix('#e4e4d4', '#b4bab8')}"/></linearGradient></defs>` + rct(0, 0, 1200, 800, `url(#${id})`, 0, 'none');
}
// The rain cloud, w wide, its middle at (x, y). dark: 0 grey, 1 nearly black.
function rainCloud4(x, y, w, dark = 0) {
  const body = dark > .5 ? '#5b626e' : '#868d99', lit = dark > .5 ? '#737b88' : '#a6acb6', edge = dark > .5 ? '#3c424d' : '#5f6672';
  const blobs = [[-.4, .06, .13], [-.27, -.04, .17], [-.08, -.13, .21], [.14, -.1, .19], [.31, -.01, .15], [.42, .07, .11], [.02, .05, .2], [-.18, .08, .15], [.2, .08, .16]];
  let a = '', b = '', c = '';
  for (const [u, v, r] of blobs) { a += circ(x + u * w, y + v * w, r * w + 3.2, edge, 0, 'none'); b += circ(x + u * w, y + v * w, r * w, body, 0, 'none'); }
  for (const [u, v, r] of [[-.28, -.08, .11], [-.09, -.19, .13], [.13, -.15, .11], [.3, -.05, .08]]) c += circ(x + u * w, y + v * w, r * w, lit, 0, 'none');
  const curl = (u, v, k) => `M${f(x + u * w)} ${f(y + v * w)} q${f(w * .05 * k)} ${f(-w * .07 * k)} ${f(w * .11 * k)} 0`;
  return a + b + c + pth(curl(-.34, .06, 1) + curl(-.12, .02, 1.2) + curl(.12, .05, 1.1) + curl(.3, .08, .8), 'none', 2.4, edge, { opacity: .7 });
}

/* ---------- mud, and the water's way down it ----------
   A channel the rain has cut: it follows the points, from w0 wide at the top
   to w1 at the bottom, with a little brown water still lying in it. */
const MUD4 = { far: '#a57f50', near: '#805a35', dark: '#5f4126', edge: '#4a2f1a', wet: '#94795a', shine: '#e6dcc2' };
function channelShape4(pts, w0, w1, m) {
  const c = alongCurve(pts, 13), side = k => c.map(([x, y, a, u], i) => { const w = (w0 + (w1 - w0) * u ** 1.2) * m * (1 + .14 * Math.sin(i * 2.1 + k)) * .5; return [x - Math.sin(a) * w * k, y + Math.cos(a) * w * k * .72]; });
  return smooth(side(1).concat(side(-1).reverse()), true);
}
// Any number of channels: [points, w0, w1] each. All their banks are drawn
// first and all their water after, so that where two meet they run together.
function channels4(list, o = {}) {
  let banks = '', bed = '', water = '', d = '';
  for (const [p, a, b] of list) {
    const q = channelShape4(p, a, b, 1);
    banks += pth(q, MUD4.edge, 4.4, MUD4.edge, { 'stroke-linejoin': 'round' }); bed += pth(q, MUD4.dark, 0, 'none'); water += pth(channelShape4(p, a, b, .58), o.col || MUD4.wet, 0, 'none');
    const c = alongCurve(p, 34);
    for (let i = 5; i < c.length - 2; i += 7) { const [x, y, g0, u] = c[i], l = 3 + b * .2 * u, n = b * .09 * u; d += `M${f(x - Math.cos(g0) * l)} ${f(y - Math.sin(g0) * l)} q${f(Math.cos(g0) * l + Math.sin(g0) * n)} ${f(Math.sin(g0) * l - Math.cos(g0) * n)} ${f(Math.cos(g0) * l * 2)} ${f(Math.sin(g0) * l * 2)}`; }
  }
  return banks + bed + water + pth(d, 'none', o.shine || 2, o.shineCol || MUD4.shine, { opacity: .8 });
}
const channel4 = (p, a, b, o) => channels4([[p, a, b]], o);
// The bare mountainside above the field: the ground where the trees used to
// be, from top(x) down to its foot, and nothing on it but stumps.
function bareSlope4(top, foot, seed) {
  let d = `M-10 ${f(top(-10))}`;
  for (let x = 20; x <= 1220; x += 24) d += ` L${x} ${f(top(x))}`;
  return pth(d + ` L1220 ${foot + 30} L-10 ${foot + 30}Z`, '#c9ab78', 2, '#8a6a3c') + stumpRows4(top, (x, y) => y < foot - 6, seed);
}
// Seeds, lying here and there: [x, y] each, k: their size.
function seeds4(list, k = 1) {
  return pth(list.map(([x, y]) => `M${f(x - 4.2 * k)} ${f(y)} q${f(4.2 * k)} ${f(-4.6 * k)} ${f(8.4 * k)} 0 q${f(-4.2 * k)} ${f(4.6 * k)} ${f(-8.4 * k)} 0Z`).join(''), '#f4d98c', 1.4 * Math.min(1, k), '#8a5e22');
}
// What is left of the furrows: rows across the hill, broken wherever the
// water has been.
function oldFurrows4(rows, seed) {
  const r = rng(seed); let d = '', lit = '';
  for (const [y, gap, w] of rows) for (let x = -20 + r() * 40; x < 1220; x += gap * (1.2 + r())) {
    const l = gap * (.4 + r() * .6), yy = y + 5 * Math.sin(x / 160);
    d += `M${f(x)} ${f(yy)} q${f(l / 2)} ${f(-w)} ${f(l)} 0`; lit += `M${f(x + 3)} ${f(yy - w * .9)} q${f(l / 2)} ${f(-w)} ${f(l - 8)} 0`;
  }
  return pth(d, 'none', 3, '#6f4c2b', { opacity: .6 }) + pth(lit, 'none', 2, '#c49b68', { opacity: .55 });
}
// A fence post, leaning; its foot at (x, y).
function leaningPost4(x, y, h, lean) {
  return g(`rotate(${lean} ${x} ${y})`, timber(x - 8, y - h, 16, h + 6, '#8a7a63') + pth(`M${x - 8} ${y - h} L${x - 2} ${y - h - 9} L${x + 3} ${y - h - 2} L${x + 8} ${y - h - 6} L${x + 8} ${y - h}Z`, '#a39277', 2));
}

// An empty sack, held upside down by its bottom corners, its mouth hanging
// open. Its top edge is 60 wide, at 0,0.
function emptySack4() {
  let s = pth('M-31 -2 C-38 24 -33 52 -38 82 L38 82 C33 52 38 24 31 -2 Q0 8 -31 -2Z', '#d8bd88', 2.5) + pth('M-38 82 Q0 70 38 82 Q0 98 -38 82Z', '#6e5433', 2.2);
  s += pth('M-30 22 h8 M-28 40 h7 M22 16 h9 M22 58 h9 M-4 12 q4 8 0 16 M12 60 q-4 8 0 14 M-18 62 q4 6 2 12', 'none', 1.6, '#a88a54');
  // an ear of wheat, printed on it the right way up, and so upside down now
  s += g('translate(0,40) rotate(180)', ln(0, 18, 0, -16, '#8a5e22', 2.2) + [-10, -2, 6].map(y => ell(-5, y, 5.4, 3, '#c9932f', 1.2, '#8a5e22', { transform: `rotate(40 -5 ${y})` }) + ell(5, y, 5.4, 3, '#c9932f', 1.2, '#8a5e22', { transform: `rotate(-40 5 ${y})` })).join('') + ell(0, -18, 3, 5.4, '#c9932f', 1.2, '#8a5e22'));
  return s;
}
EXTRA_POSES.upend4 = ({ sx, sy, side, H }) => [[sx + side * H * .1, sy + H * .11], [side * H * .098, sy + H * .1]];

/* ---------- page 13 ---------- */
// Page 13: “That afternoon, they came to a farmer standing in a field of
// nothing but mud.” The emptiest page in the book. The bare mountain, with
// one grey cloud sitting on it, and from its foot a great brown field coming
// right down to us, cut to ribbons by the rain. All alone in the middle of it
// stands one thin farmer, shaking out a sack with nothing in it. His seeds
// have been washed down to the bottom, by our feet. The carriage has just
// stopped, far off at the edge. Tap the sack and one last seed drops out; tap
// the puddle and it goes blorp; tap the worm and it looks out.
function p4Page13() {
  const r = rng(4130);
  let s = greySky4('skyP4p13', .1, 420);
  s += northMountain(650, 356, 1340, 310);
  s += bareSlope4(x => 262 - 34 * Math.sin(Math.max(0, Math.min(1, (x - 40) / 1140)) * Math.PI) + 7 * Math.sin(x / 80), 350, 4132);
  s += `<g data-tap="cloud413" data-px="640" data-py="60"><g class="cloud413">${rainCloud4(650, 96, 290, .2)}</g></g>`;
  // a strip of tired grass, with the road along it and what is left of a fence
  s += pth('M-10 352 C200 338 420 350 640 344 C860 338 1040 346 1210 334 L1210 420 L-10 420Z', '#a9a66e', 2, '#7c7a4a');
  s += pth('M-10 376 C120 370 260 366 372 372 C330 384 120 390 -10 394Z', '#dccb9c', 1.4, '#a8916a');
  // the gullies the rain comes down, over the grass and into the field
  s += channels4([[[[150, 262], [128, 300], [104, 350], [96, 402]], 3, 6], [[[352, 248], [338, 286], [330, 340], [318, 402]], 3, 6], [[[560, 236], [540, 280], [548, 336], [520, 402]], 3, 7], [[[836, 236], [860, 282], [852, 340], [872, 396]], 3, 6], [[[1060, 256], [1084, 300], [1074, 346], [1088, 394]], 3, 6]], { shine: 1.4 });
  for (const [x, h, l] of [[430, 22, 4], [478, 24, -6], [566, 20, 14], [724, 23, -3], [772, 22, 5], [858, 24, -12], [1004, 22, 3], [1052, 23, 8], [1150, 22, -5]]) s += g(`rotate(${l} ${x} 384)`, rct(x - 3, 384 - h, 6, h, '#8a7a63', 1.4));
  s += ln(430, 372, 478, 370, '#8a7a63', 3) + ln(724, 371, 772, 369, '#8a7a63', 3) + ln(1004, 370, 1040, 378, '#8a7a63', 3);
  s += ell(196, 392, 130, 7, 'rgba(50,40,20,.22)', 0, 'none') + g('translate(172,390) scale(.56)', fineLines(`<g class="trundle">${northCoach({ king: { eyes: 'open', brows: 'worried', mouth: 'small' } })}</g>`, 1.1));
  // the field
  s += `<defs><linearGradient id="mudP13" gradientUnits="userSpaceOnUse" x1="0" y1="390" x2="0" y2="800"><stop offset="0" stop-color="${MUD4.far}"/><stop offset="1" stop-color="${MUD4.near}"/></linearGradient></defs>`;
  s += pth('M-10 404 C180 394 420 402 640 394 C860 386 1040 396 1210 384 L1210 810 L-10 810Z', 'url(#mudP13)', 2.6, MUD4.edge);
  s += oldFurrows4([[424, 60, 2], [448, 70, 3], [478, 84, 4], [514, 100, 5], [558, 118, 6], [610, 140, 7], [672, 166, 8], [744, 196, 9]], 4131);
  // the channels, from the foot of the mountain right down to us
  s += channels4([[[[96, 396], [130, 440], [84, 500], [120, 580], [40, 690], [60, 840]], 6, 46], [[[318, 396], [290, 450], [340, 520], [280, 610], [330, 710], [270, 850]], 6, 56], [[[520, 396], [552, 448], [500, 520], [540, 610], [462, 720], [500, 850]], 7, 62], [[[872, 390], [838, 440], [886, 510], [826, 600], [880, 700], [820, 850]], 6, 60], [[[1088, 388], [1120, 440], [1066, 510], [1130, 600], [1070, 710], [1130, 850]], 6, 52],
    [[[700, 394], [716, 430], [690, 470], [630, 524], [536, 606]], 4, 20], [[[200, 394], [214, 440], [250, 496], [300, 570]], 4, 16], [[[980, 388], [966, 440], [920, 490], [868, 540]], 4, 18]]);
  // lumps of mud, wet on top
  for (let i = 0; i < 26; i++) { const x = r() * 1200, t = r(), y = 430 + t * 330, k = .4 + t * 1.1; s += ell(x, y, 20 * k, 6 * k, MUD4.near, 1.4, MUD4.edge, { opacity: .75 }) + ell(x - 3 * k, y - 2.4 * k, 10 * k, 2 * k, '#c9b48f', 0, 'none', { opacity: .6 }); }
  // the farmer's footprints, all the way across to where he is standing
  for (let i = 0; i < 13; i++) { const t = i / 12, x = 1004 - 300 * t, y = 742 - 108 * t + (i % 2) * 9; s += ell(x, y, 11 - 3 * t, 4.6 - 1.2 * t, MUD4.dark, 1.2, MUD4.edge, { transform: `rotate(16 ${f(x)} ${f(y)})` }); }
  // and the farmer, all by himself
  const fx = 676, gy = 618, K = .8;
  s += ell(fx, gy, 54, 8, MUD4.dark, 1.6, MUD4.edge);
  const man = person(FIELD_FARMER, { arms: { L: 'upend4', R: 'upend4' }, face: { eyes: 'down', brows: 'worried', mouth: 'frown' } });
  const top = -FIELD_FARMER.H + FIELD_FARMER.headR * 2.07 + FIELD_FARMER.H * .06 + FIELD_FARMER.H * .1;
  s += `<g data-tap="seed413" data-px="${fx}" data-py="400">${rct(fx - 74, gy - 260, 148, 270, 'transparent', 0, 'none')}<g class="seed413">${seeds4([[fx + 4, gy + top * K + 76]], 1.3)}</g><g class="shake413">${g(`translate(${fx},${gy}) scale(${K})`, g(`translate(0,${f(top)})`, '') + man + g(`translate(0,${f(top)})`, emptySack4()) + [-1, 1].map(k => circ(k * FIELD_FARMER.H * .098, top, FIELD_FARMER.H * .06 * .62, FIELD_FARMER.skin, 2.2)).join(''))}</g></g>`;
  s += pth(`M${fx - 58} ${gy + 2} q14 -9 30 -3 q12 5 26 0 q14 -6 28 0 q16 5 30 -1 L${fx + 56} ${gy + 9} Q${fx} ${gy + 16} ${fx - 58} ${gy + 9}Z`, MUD4.near, 0, 'none');
  // all his seeds, washed down to the bottom
  const pile = [];
  for (let i = 0; i < 46; i++) pile.push([232 + r() * 300, 750 + r() * 36]);
  s += pth('M186 806 C230 744 326 734 390 742 C470 732 552 750 596 806Z', '#93693e', 2, MUD4.edge) + seeds4(pile.sort((a, b) => a[1] - b[1]), 1.5);
  // a puddle that goes blorp
  s += `<g data-tap="blorp413" data-px="960" data-py="690">${rct(866, 672, 180, 128, 'transparent', 0, 'none')}${ell(956, 754, 80, 19, MUD4.wet, 2.4, MUD4.edge)}${pth('M900 750 q22 -8 46 -4 M966 762 q20 5 40 -2', 'none', 2.4, MUD4.shine)}<g class="bubble413">${circ(956, 750, 17, 'rgba(160,138,110,.95)', 2.4, MUD4.edge)}${pth('M947 744 q3 -8 11 -9', 'none', 2.6, '#efe8d8')}</g></g>`;
  // a worm's hole
  s += `<g data-tap="worm413" data-px="104" data-py="690">${rct(14, 648, 180, 150, 'transparent', 0, 'none')}${ell(104, 760, 40, 12, MUD4.near, 2, MUD4.edge)}${ell(104, 757, 17, 6, '#2f1e12', 0, 'none')}<clipPath id="worm413c"><rect x="60" y="640" width="90" height="119"/></clipPath><g clip-path="url(#worm413c)"><g class="worm413">${limb('M104 800 L104 746', 13, '#e2a09a')}${ln(98, 757, 110, 757, '#b8716c', 1.6)}${ln(98, 766, 110, 766, '#b8716c', 1.6)}${ln(98, 776, 110, 776, '#b8716c', 1.6)}${circ(100.6, 745, 1.8, INK, 0, 'none')}${circ(107.4, 745, 1.8, INK, 0, 'none')}${pth('M101 750.5 q3 2 6 0', 'none', 1.4)}</g></g></g>`;
  // what is left of the gate, with the robin on it
  s += leaningPost4(1106, 706, 112, 7) + leaningPost4(1000, 688, 74, -13) + pth('M1010 636 L1100 668', 'none', 11, INK) + pth('M1010 636 L1100 668', 'none', 7, '#9a8a70');
  return s;
}
function tapSeed413(c) {
  c.once(c.el, 'shaking413', 2400);
  c.pop(846, 452, 'shake, shake…', 30);
  c.pop(766, 606, 'plip.', 28, 1300);
}
function tapBlorp413(c) {
  c.once(c.el, 'blorping413', 1900);
  c.pop(956, 704, 'blorp!', 36, 900);
}
function tapWorm413(c) {
  c.once(c.el, 'worming413', 2600);
  c.pop(116, 660, 'wriggle…', 28, 400);
}
function tapCloud413(c) {
  c.once(c.el, 'grumbling4', 1500);
  c.pop(640, 190, 'grumble…', 34);
}

// Page 13, beside the words: the same field twice, seen from above, with the
// mountain along the top of both. Before: neat rows, every seed in its place.
// After: channels all running the same way, and the seeds in a heap at the
// bottom.
function fieldPanel4(x, after) {
  const w = 206, y0 = 98, y1 = 416, id = after ? 'fp4b' : 'fp4a', r = rng(after ? 88 : 87);
  let s = rct(x, y0, w, 96, '#cfdbe0', 0, 'none') + pth(`M${x - 6} 192 C${x + 30} 160 ${x + 56} 136 ${x + 84} 114 L${x + 103} 106 L${x + 124} 116 C${x + 152} 140 ${x + 176} 164 ${x + w + 6} 190 L${x + w + 6} 200 L${x - 6} 200Z`, '#8f96b6', 1.8, '#4a5276') + pth(`M${x + 80} 117 L${x + 103} 105 L${x + 128} 119 L${x + 116} 128 L${x + 106} 120 L${x + 94} 130Z`, '#eef0f8', 1.2, '#4a5276') + pth(`M${x - 6} 204 C${x + 36} 168 ${x + 70} 156 ${x + 104} 158 C${x + 146} 156 ${x + 178} 172 ${x + w + 6} 204Z`, '#c9ab78', 1.6, '#8a6a3c');
  for (const [u, v] of [[40, 188], [74, 174], [110, 180], [144, 172], [172, 190]]) s += stump(x + u, v, 5.4);
  s += rct(x, 198, w, y1 - 198, after ? '#8f683e' : '#a9793f', 0, 'none');
  if (!after) for (let j = 0; j < 7; j++) {
    const y = 222 + j * 28;
    s += pth(`M${x} ${y + 6} q${w / 2} -9 ${w} 0`, 'none', 9, '#86592b');
    const row = []; for (let i = 0; i < 8; i++) row.push([x + 15 + i * 25, y + 3 - 4.4 * Math.sin((15 + i * 25) / w * Math.PI)]);
    s += seeds4(row, 1.25);
  } else {
    for (const [p, a, b] of [[[[30, 196], [44, 240], [24, 300], [46, 360], [36, 400]], 6, 20], [[[84, 196], [70, 250], [96, 310], [76, 360], [88, 400]], 7, 24], [[[132, 196], [150, 246], [124, 300], [146, 356], [130, 400]], 7, 24], [[[182, 196], [170, 250], [188, 306], [168, 360], [178, 400]], 6, 20]]) s += channel4(p.map(([u, v]) => [x + u, v]), a, b, { col: '#8fb0c4' });
    const heap = []; for (let i = 0; i < 56; i++) heap.push([x + 10 + r() * (w - 20), 384 + r() * 26]);
    s += pth(`M${x} ${y1} L${x} 392 Q${x + 50} 368 ${x + 104} 376 Q${x + 160} 366 ${x + w} 390 L${x + w} ${y1}Z`, '#7a5530', 1.8, SEPIA) + seeds4(heap.sort((a, b) => a[1] - b[1]), 1.25);
  }
  return `<clipPath id="${id}"><rect x="${x}" y="${y0}" width="${w}" height="${y1 - y0}" rx="6"/></clipPath><g clip-path="url(#${id})">${s}</g>` + rct(x, y0, w, y1 - y0, 'none', 2.6, SEPIA, { rx: 6 });
}
function p4Vig13() {
  let s = vigSheet('Before and After the Rain', 413, 30);
  s += fieldPanel4(38, false) + fieldPanel4(356, true);
  s += note(141, 450, 'before', 27, 'middle') + note(459, 450, 'after', 27, 'middle');
  s += note(300, 222, 'downhill', 24, 'middle') + straightArrow4(300, 240, 300, 372, 9);
  return s;
}

/* ---------- page 14 ---------- */
// The farmer's arm flung up towards the mountain, and his pointing finger.
EXTRA_POSES.upslope4 = ({ sx, sy, side, H }) => [[sx + side * H * .145, sy - H * .03], [sx + side * H * .265, sy - H * .135]];
function pointingHand4(sp, pose, side) {
  const [e, h] = armAt(sp, pose, side), a = Math.atan2(h[1] - e[1], h[0] - e[0]), w = sp.H * .06, c = Math.cos(a), n = Math.sin(a);
  return limb(`M${f(h[0])} ${f(h[1])} L${f(h[0] + c * w * 1.5)} ${f(h[1] + n * w * 1.5)}`, w * .34, sp.skin) + circ(h[0], h[1], w * .62, sp.skin, 2.2) + pth(`M${f(h[0] - n * w * .3 + c * 2)} ${f(h[1] + c * w * .3 + n * 2)} q${f(-c * w * .3)} ${f(-n * w * .3)} ${f(-c * w * .5 + n * w * .2)} ${f(-n * w * .5 - c * w * .2)}`, 'none', 1.5);
}
// Page 14: “Every time it rains,” said the farmer, “the water rushes down the
// mountain and washes all my seeds away.” We are looking up past him now,
// along his pointing arm, to where the water comes from: the whole bare
// mountainside, with nothing left on it to hold the rain back, and gullies
// running from top to bottom and straight into his field. The cloud has grown
// darker. The king is leaning right out of the carriage window to see, and the
// prince looks from the mountain to the farmer. Tap the slope and water comes
// trickling down; tap the cloud and it grumbles; tap the king and he strokes
// his beard.
const RUNS414 = [[[[236, 300], [262, 352], [222, 420], [252, 500], [214, 600], [238, 700], [200, 840]], 7, 50], [[[418, 262], [396, 330], [434, 410], [392, 500], [430, 600], [384, 700], [420, 840]], 8, 58], [[[592, 258], [618, 326], [576, 400], [622, 490], [574, 590], [628, 700], [590, 840]], 8, 60], [[[760, 282], [736, 350], [782, 430], [738, 520], [786, 620], [748, 720], [790, 840]], 7, 54], [[[1010, 330], [1040, 400], [1000, 480], [1050, 570], [1010, 680], [1050, 840]], 6, 46]];
function p4Page14() {
  const top = x => 318 - 66 * Math.sin(Math.max(0, Math.min(1, (x + 40) / 1200)) * Math.PI) + 8 * Math.sin(x / 70);
  let s = greySky4('skyP4p14', .5, 420);
  s += northMountain(520, 470, 1480, 440);
  s += `<g data-tap="cloud414" data-px="520" data-py="60"><g class="cloud414">${rainCloud4(520, 112, 430, 1)}</g></g>`;
  s += bareSlope4(top, 560, 4140);
  // his field, at the bottom of it all
  s += `<defs><linearGradient id="mudP14" gradientUnits="userSpaceOnUse" x1="0" y1="560" x2="0" y2="800"><stop offset="0" stop-color="${MUD4.far}"/><stop offset="1" stop-color="${MUD4.near}"/></linearGradient></defs>`;
  s += pth('M-10 566 C200 552 420 572 640 562 C860 554 1040 566 1210 552 L1210 810 L-10 810Z', 'url(#mudP14)', 2.6, MUD4.edge) + oldFurrows4([[592, 90, 4], [628, 110, 5], [674, 130, 6], [730, 160, 8]], 4141);
  s += `<g data-tap="trickle414" data-px="620" data-py="400">${rct(150, 280, 660, 300, 'transparent', 0, 'none')}${channels4(RUNS414, { shine: 2.2 })}`;
  // the water that comes when it rains (only when the slope is tapped)
  s += `<g class="trickle414">${RUNS414.map(([p, a, b], i) => `<path class="run414" style="animation-delay:${i * 130}ms" d="${smooth(p)}" fill="none" stroke="#a9cde6" stroke-width="${f((a + b) * .26)}" stroke-linecap="round" pathLength="100"/>`).join('')}</g></g>`;
  // the carriage has come right up on the left, and the king is leaning out
  const cy = 846, ck = 2.5, cx = 118;
  s += ell(136, 800, 330, 20, 'rgba(50,30,10,.3)', 0, 'none');
  s += g(`translate(${cx},${cy}) scale(${-ck},${ck})`, fineLines(royalCoach() + windowFace(PRINCESS, 14, -156, 42, 40, { eyes: 'open', brows: 'worried', mouth: 'small' }, 11), .56));
  const wx = cx + 35 * ck, wy = cy - 116 * ck, kk = 1.36;
  s += `<clipPath id="lean414"><path d="M${f(wx - 130)} 200 H${f(wx + 150)} V${f(wy - 46)} H${f(wx + 58)} V${f(wy + 4)} H${f(wx - 60)} V${f(wy - 46)} H${f(wx - 130)}Z"/></clipPath>`;
  s += `<g data-tap="king414" data-px="200" data-py="390">${rct(wx - 74, wy - 170, 160, 190, 'transparent', 0, 'none')}<g clip-path="url(#lean414)">${g(`translate(${f(wx + 4)},${f(wy + 300 * kk - 100)}) rotate(4 0 -260) scale(${kk})`, `<g class="nod43">${fineLines(person(KING, { arms: { L: 'down', R: 'beard' }, face: { eyes: 'open', look: 1, brows: 'worried', mouth: 'small' } }) + beardHand(KING, 1), .8)}</g>`)}</g>`;
  s += rct(wx - 60, wy - 2, 120, 12, GOLD, 2.2, INK, { rx: 4 }) + '</g>';
  // the prince, seen from behind, looking from the mountain to the farmer
  s += ell(496, 800, 110, 12, 'rgba(40,24,10,.35)', 0, 'none') + g('translate(496,792) scale(1.66)', fineLines(princeBack4({ L: [[-40, -136], [-36, -100]], R: [[54, -146], [34, -116]] }), .74));
  // the farmer, close to us, pointing up at it
  const K = 2.02, fx = 950, fy = 852;
  const sack = g('translate(-4,6) rotate(8) scale(.95)', emptySack4());
  s += g(`translate(${fx},${fy}) scale(${K})`, fineLines(person(FIELD_FARMER, { arms: { L: 'upslope4', R: 'down' }, held: { R: sack }, face: { eyes: 'open', look: -1, brows: 'worried', mouth: 'O' } }) + pointingHand4(FIELD_FARMER, 'upslope4', -1), .64));
  return s;
}
function tapTrickle414(c) {
  c.once(c.el, 'trickling414', 3400);
  c.pop(620, 250, 'trickle, trickle…', 34);
  c.pop(690, 640, 'whoosh!', 40, 1300);
}
function tapCloud414(c) {
  c.once(c.el, 'grumbling4', 1500);
  c.pop(520, 256, 'grrrumble…', 40);
}
function tapKing414(c) {
  c.once(c.el, 'stroking', 2000);
  c.pop(330, 372, 'hmmm…', 36);
}

// Page 14, beside the words: two mountains in the rain. Where there are trees
// the rain soaks in (dashed blue arrows, going down into the ground, as in
// Part One); where there are none it all rushes off (one solid band, carrying
// the soil and the seeds away with it). Part Six uses this one again.
function rainDrop4(x, y) {
  return ln(x, y - 32, x, y - 18, '#4a6f8e', 2, { opacity: .6 }) + g(`translate(${x},${y}) scale(1.6)`, pth('M0 -8 C4 -2 5 2 0 6 C-5 2 -4 -2 0 -8Z', '#9cc3e0', 1.2, '#4a6f8e'));
}
function rainyMountain4(x, trees) {
  // its middle at x, 208 wide, its foot at y = 400
  const gy = 400, h = u => 400 - 196 * Math.cos(Math.min(1, Math.abs(u) / 104) * Math.PI / 2) ** 1.25, side = trees ? 0 : 1;
  let d = `M${x - 104} ${gy}`; for (let u = -104; u <= 104; u += 4) d += ` L${x + u} ${f(h(u))}`;
  let s = rainCloud4(x, 138, 140, 1) + [[-84, 232], [-48, 204], [50, 202], [86, 230]].map(([u, y]) => rainDrop4(x + u, y)).join('');
  s += pth(d + 'Z', '#dcc095', 2.2, SEPIA) + hatchFill(d + 'Z', 'crossHatch', .16);
  s += pth(`M${x - 30} ${f(h(-30))} Q${x} 186 ${x + 30} ${f(h(30))} L${x + 18} ${f(h(18) + 22)} L${x + 6} ${f(h(6) + 12)} L${x - 8} ${f(h(8) + 24)} L${x - 18} ${f(h(18) + 12)}Z`, '#f2f3f8', 1.6, '#4a5276');
  if (trees) {
    for (const u of [-38, 38, -60, 60, -80, 80, -98, 98]) s += fir(x + u, h(u) + 3, 46 + (Math.abs(u) % 3) * 4);
    const seep = (u, v, l) => { const a = h(u) + 12; return pth(`M${x + u} ${f(a)} Q${x + (u + v) / 2 + 4} ${f(a + l * .5)} ${x + v} ${f(a + l)}`, 'none', 4, '#4a6f8e', { 'stroke-dasharray': '9 5' }) + pth(`M${x + v - 9} ${f(a + l - 9)} L${x + v} ${f(a + l + 3)} L${x + v + 9} ${f(a + l - 9)}`, 'none', 4, '#4a6f8e'); };
    s += seep(-62, -54, 46) + seep(-28, -20, 74) + seep(28, 20, 74) + seep(62, 54, 46);
  } else {
    for (const k of [-1, 1]) {
      let p = ''; for (let u = 20; u <= 98; u += 6) p += `${p ? ' L' : 'M'}${x + k * u} ${f(h(u) - 6)}`;
      const end = `${p} Q${x + k * 106} ${gy - 7} ${x + k * 112} ${gy - 4}`;
      s += pth(end, 'none', 15, '#4a6f8e', { 'stroke-linejoin': 'round' }) + pth(end, 'none', 10.6, '#9cc3e0', { 'stroke-linejoin': 'round' });
      s += pth(`M${x + k * 102} ${gy - 22} L${x + k * 128} ${gy + 2} L${x + k * 94} ${gy + 8}Z`, '#9cc3e0', 2.2, '#4a6f8e');
      for (const u of [34, 56, 76, 90]) s += circ(x + k * u, h(u) - 7, 3.6, '#7a5230', 1.2, SEPIA);
      s += seeds4([[x + k * 41, h(41) - 5], [x + k * 63, h(63) - 6], [x + k * 84, h(84) - 6]], 1.1);
      // the stumps, with the water pouring round them
      for (const u of [48, 70]) s += stump(x + k * u, h(u) + 1, 12);
    }
  }
  return s;
}
// Page 14, beside the words, polished: the two mountains in the rain again,
// smaller, each with a lens on its slope. Under the trees the ground is a
// sponge: fallen leaves, moss, and dark crumbly soil full of roots, which
// soak the rain in and hold it. On the bare slope the ground is hard and
// smooth, and the rain runs straight off it, taking soil and seeds along.
function dv4Lens14(cx, cy, R, trees, id) {
  const r = rng(trees ? 1401 : 1402), slope = trees ? .12 : .3, top = x => -6 + x * slope;
  let s = rct(-R, -R, R * 2, R * 2, '#dfe9ef', 0, 'none');
  for (let i = 0; i < 9; i++) { const x = -R + 10 + i * 19, y = -R + 8 + (i % 3) * 14; s += ln(x, y, x - 5, y + 16, '#4a6f8e', 2.4, { opacity: .8 }); }
  if (trees) {
    // dark, crumbly forest soil, full of fine roots and drops of water
    s += pth(`M${-R} ${f(top(-R))} L${R} ${f(top(R))} L${R} ${R} L${-R} ${R}Z`, '#5a3c24', 0, 'none');
    s += pth(`M${-R} ${f(top(-R) + 58)} L${R} ${f(top(R) + 58)} L${R} ${R} L${-R} ${R}Z`, '#8a6a46', 0, 'none');
    for (let i = 0; i < 7; i++) { const x = -R + 14 + i * 24; s += pth(`M${x} ${f(top(x) + 10)} q${f(-8 + r() * 16)} 20 ${f(-6 + r() * 12)} 40 t${f(-10 + r() * 20)} 30`, 'none', 2, '#e8c99a', { opacity: .9 }); }
    for (let i = 0; i < 16; i++) { const x = -R + 10 + r() * (R * 2 - 20); s += circ(x, top(x) + 16 + r() * 44, 3.4, '#8fc0e8', 1.2, '#2f5a7e'); }
    // moss, then a deep blanket of fallen leaves on top
    for (let x = -R; x < R; x += 13) s += circ(x + 6, top(x + 6) - 1, 7, '#6f9440', 1.4, '#3f5f22');
    for (let i = 0; i < 26; i++) { const x = -R + r() * R * 2; s += g(`translate(${f(x)},${f(top(x) - 4 - r() * 12)}) rotate(${f(-40 + r() * 80)}) scale(.9)`, autumnLeaf(['#c8702a', '#d9a23a', '#b8562a', '#9a6a2a'][i % 4])); }
    // the rain going down into it, and staying
    for (const x of [-30, 30]) s += pth(`M${x} ${f(top(x) - 40)} L${x} ${f(top(x) + 34)}`, 'none', 4, '#2f6fa8', { 'stroke-dasharray': '9 5' }) + arrowHead(x, top(x) + 38, Math.PI / 2, 14, 4).replace(SEPIA, '#2f6fa8');
  } else {
    // hard, bare, smooth ground, and the rain running off it in a sheet
    s += pth(`M${-R} ${f(top(-R))} L${R} ${f(top(R))} L${R} ${R} L${-R} ${R}Z`, '#c9a06a', 0, 'none') + pth(`M${-R} ${f(top(-R) + 4)} L${R} ${f(top(R) + 4)} L${R} ${R} L${-R} ${R}Z`, 'url(#hatch)', 0, 'none', { opacity: .35 });
    s += pth(`M${-R} ${f(top(-R) - 10)} L${R} ${f(top(R) - 10)} L${R} ${f(top(R) + 1)} L${-R} ${f(top(-R) + 1)}Z`, '#9cc3e0', 2, '#4a6f8e');
    for (const [x, c] of [[-38, '#7a5230'], [-6, '#e9d27a'], [26, '#7a5230'], [52, '#7a5230']]) s += circ(x, top(x) - 4, 4, c, 1.2, SEPIA);
    const a = Math.atan(slope);
    s += pth(`M${-R + 18} ${f(top(-R + 18) - 30)} L${R - 30} ${f(top(R - 30) - 30)}`, 'none', 5, '#2f6fa8') + arrowHead(R - 24, top(R - 24) - 30, a, 16, 5).replace(SEPIA, '#2f6fa8');
  }
  return `<clipPath id="dv4lens14${id}"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath><g clip-path="url(#dv4lens14${id})">${g(`translate(${cx},${cy})`, s)}</g>` + circ(cx, cy, R, 'none', 9, SEPIA) + circ(cx, cy, R, 'none', 5.4, '#c9a04b');
}
function dv4Sponge() {
  let s = vigSheet('Two Mountains in the Rain', 414, 30);
  s += ln(300, 96, 300, 444, SEPIA, 1.6, { 'stroke-dasharray': '7 7', opacity: .6 });
  // the two mountains, as before but smaller, and where each lens looks
  for (const [x, trees, lx, ly] of [[156, true, 112, 214], [444, false, 488, 214]]) {
    s += g(`translate(${f(x - 162 * .6)},28) scale(.6)`, rainyMountain4(162, trees)) + ln(x - 128, 268, x + 128, 268, SEPIA, 2.2);
    const cx = x < 300 ? 150 : 450, k = lx < cx ? -1 : 1;
    s += pth(`M${lx - 9} ${ly + 5} L${cx - 52} 296 M${lx + 9} ${ly + 5} L${cx + 52} 296`, 'none', 2.2, SEPIA, { 'stroke-dasharray': '6 6' }) + circ(lx, ly, 10, 'rgba(255,255,255,.4)', 2.6, SEPIA);
  }
  s += dv4Lens14(150, 346, 70, true, 'a') + dv4Lens14(450, 346, 70, false, 'b');
  s += note(150, 444, 'with trees: soaks in', 24, 'middle') + note(450, 444, 'bare: rushes off', 24, 'middle');
  return s + note(300, 476, 'Leaves, moss and roots: a sponge.', 24, 'middle');
}
function p4Vig14() {
  let s = vigSheet('Two Mountains in the Rain', 414, 30);
  s += ln(300, 104, 300, 466, SEPIA, 1.6, { 'stroke-dasharray': '7 7', opacity: .6 }) + ln(34, 400, 290, 400, SEPIA, 2.2) + ln(310, 400, 566, 400, SEPIA, 2.2);
  s += rainyMountain4(162, true) + rainyMountain4(438, false);
  s += note(162, 434, 'with trees,', 25, 'middle') + note(162, 462, 'the rain soaks in', 25, 'middle') + note(438, 434, 'with no trees,', 25, 'middle') + note(438, 462, 'it all rushes off', 25, 'middle');
  return s;
}
