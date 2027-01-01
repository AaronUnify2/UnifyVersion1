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

/* ---------- page 14 ---------- */
// The farmer's arm flung up towards the mountain, and his pointing finger.
EXTRA_POSES.upslope4 = ({ sx, sy, side, H }) => [[sx + side * H * .145, sy - H * .03], [sx + side * H * .265, sy - H * .135]];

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
function p4Vig14() {
  let s = vigSheet('Two Mountains in the Rain', 414, 30);
  s += ln(300, 104, 300, 466, SEPIA, 1.6, { 'stroke-dasharray': '7 7', opacity: .6 }) + ln(34, 400, 290, 400, SEPIA, 2.2) + ln(310, 400, 566, 400, SEPIA, 2.2);
  s += rainyMountain4(162, true) + rainyMountain4(438, false);
  s += note(162, 434, 'with trees,', 25, 'middle') + note(162, 462, 'the rain soaks in', 25, 'middle') + note(438, 434, 'with no trees,', 25, 'middle') + note(438, 462, 'it all rushes off', 25, 'middle');
  return s;
}
