/* ---------- page 25 ---------- */
// The ogre from behind, from the belt up: the same size as ogre(), its feet
// (if it had any) at 0,0. o.front: drawn over his back, under his head.
function ogreBack4(o = {}) {
  const S = OGRE.skin, P = SELLER_PLUM, D = '#2c2033';
  let s = pth('M-66 -440 C-110 -432 -142 -424 -156 -402 C-212 -350 -222 -262 -206 -190 C-196 -140 -190 -100 -196 -40 L196 -40 C190 -100 196 -140 206 -190 C222 -262 212 -350 156 -402 C142 -424 110 -432 66 -440Z', P, 3.2);
  // the seam up the middle of his back has burst, and the shirt shows
  s += pth('M0 -418 C-4 -380 2 -350 -2 -322', 'none', 2.4, D) + pth('M-2 -326 L-12 -300 L-5 -288 L-16 -262 L-7 -246 L-18 -214 L-6 -196 L-14 -160 L0 -140 L13 -166 L5 -196 L16 -220 L6 -246 L15 -268 L5 -290 L11 -304Z', OGRE.shirt, 2.2);
  s += pth('M-30 -286 l10 4 M-34 -252 l11 2 M-36 -214 l12 0 M30 -286 l-10 4 M34 -252 l-11 2 M34 -214 l-12 0', 'none', 2, '#cbb98f');
  s += pth('M-150 -392 C-132 -340 -128 -280 -140 -220 M150 -392 C132 -340 128 -280 140 -220 M-92 -420 q8 30 2 60 M92 -420 q-8 30 -2 60', 'none', 2, D);
  s += o.front || '';
  // the collar, standing up round a very thick neck
  s += pth('M-84 -436 C-70 -470 70 -470 84 -436 C60 -412 -60 -412 -84 -436Z', '#5c4569', 2.6);
  let h = '';
  for (const k of [-1, 1]) h += pth(`M${k * 62} -24 C${k * 92} -52 ${k * 128} -46 ${k * 136} -18 L${k * 118} -14 L${k * 124} 2 C${k * 104} 14 ${k * 78} 10 ${k * 66} 4Z`, S, 3) + pth(`M${k * 74} -12 C${k * 92} -26 ${k * 108} -28 ${k * 120} -26`, 'none', 2, OGRE.shade);
  h += pth('M-34 -84 C-58 -78 -64 -48 -70 -18 C-92 2 -96 40 -74 58 C-48 74 48 74 74 58 C96 40 92 2 70 -18 C64 -48 58 -78 34 -84 C14 -92 -14 -92 -34 -84Z', S, 3.2);
  h += pth('M-62 44 Q0 62 62 44 M-54 26 Q0 42 54 26', 'none', 2.4, OGRE.shade);
  for (const [x, y, r] of [[58, 8, 4.5], [-66, 22, 4]]) h += circ(x, y, r, OGRE.light, 1.5, OGRE.shade);
  // slicked-down hair, coming to a greasy fringe at the back
  h += pth('M-50 -68 C-42 -90 -16 -97 0 -96 C16 -97 42 -90 50 -68 C58 -52 60 -34 54 -14 L46 -22 L40 -4 L30 -14 L20 6 L10 -8 L0 12 L-10 -7 L-20 8 L-30 -13 L-40 -2 L-46 -21 L-55 -14 C-60 -34 -58 -52 -50 -68Z', SELLER_INK, 2.2);
  h += pth('M-28 -74 C-36 -56 -36 -40 -32 -24 M-8 -80 C-12 -56 -12 -38 -8 -16 M14 -80 C18 -56 18 -38 16 -14 M34 -70 C42 -54 40 -38 37 -22', 'none', 1.6, '#4a4347') + g('translate(-6,-92) rotate(8) scale(-1,1)', sellerHatOnly(21));
  return s + g('translate(0,-470)', `<g class="ogrehead">${h}</g>`);
}
// The edge of the trees that are left, page 25.
const cutTop425 = x => 292 - 34 * Math.sin(Math.max(0, Math.min(1, (x - 80) / 1000)) * Math.PI) + 8 * Math.sin(x / 70) + 4 * Math.sin(x / 31);
// What he is so proud of: the woodlot in front, cut to the ground and not one
// young tree in it, and the mountain behind, cut more than halfway up. Over
// in the west the rain is clearing.
function cutView425() {
  let s = greySky4('skyP4p25', .5, 330);
  s += `<linearGradient id="clear425" x1="0" y1="0" x2="1" y2=".3"><stop offset="0" stop-color="#fff0bd"/><stop offset=".42" stop-color="#fbe6b4" stop-opacity=".55"/><stop offset=".7" stop-color="#fbe6b4" stop-opacity="0"/></linearGradient>` + rct(0, 40, 1200, 330, 'url(#clear425)', 0, 'none');
  s += northMountain(520, 362, 1180, 282);
  s += rainCloud4(1070, 150, 380, .3) + rainCloud4(862, 92, 380, 0);
  // the last of the trees, along the edge of the cutting
  const r = rng(4251);
  for (let x = 70; x < 1180; x += 25 + r() * 15) if (Math.abs(x - 330) > 40) s += fir(x, cutTop425(x) + 6, 58 + r() * 26);
  s += bareSlope4(cutTop425, 470, 4252);
  // the woodcutters, either side of the next one
  const tx = 330, ty = cutTop425(330) + 22;
  s += `<g data-tap="chop425" data-px="${tx}" data-py="200">${rct(220, 170, 220, 150, 'transparent', 0, 'none')}<g class="tipper">${fir(tx, ty, 124)}</g>${g(`translate(${tx - 44},${f(ty + 18)}) scale(.27)`, fineLines(axeman(WOODCUTTER), 1.4)) + g(`translate(${tx + 44},${f(ty + 22)}) scale(-.27,.27)`, fineLines(axeman(WOODCUTTER2), 1.4))}</g>`;
  // the woodlot: a fence round nothing but stumps
  s += pth('M-10 470 C240 452 620 462 1210 450 L1210 810 L-10 810Z', '#a79f63', 2.4, '#6f6c40');
  for (let x = 20; x < 1200; x += 74) s += timber(x, 436 - x * .008, 8, 34, '#8a7a63');
  for (const y of [446, 458]) s += ln(10, y, 1200, y - 10, INK, 6) + ln(10, y, 1200, y - 10, '#a39277', 3.4);
  for (const [x, y, a, b] of [[170, 640, 90, 12], [470, 560, 70, 8], [560, 676, 110, 13]]) s += ell(x, y, a, b, '#8a7546', 2, '#6b5a34') + ell(x - 4, y - 1, a * .86, b * .7, '#c3cdd0', 0, 'none') + pth(`M${x - a * .5} ${y - 2} h${a * .5}`, 'none', 2, 'rgba(255,255,255,.8)');
  const q = rng(4253);
  [[494, 11, 62], [526, 15, 84], [568, 20, 110], [622, 27, 144], [690, 35, 182]].forEach(([y, w, gap], j) => {
    for (let x = 40 + (j % 2) * gap * .5; x < 1180; x += gap) { const X = x + (q() - .5) * gap * .22, Y = y + (q() - .5) * w * .7; s += ell(X + 4, Y + 1, w * 1.5, w * .3, 'rgba(60,50,20,.25)', 0, 'none') + fineLines(stump(X, Y, w), Math.min(1, .5 + w / 50)); }
  });
  return s;
}
// Page 25: “I had my woodcutters cut down every tree in the woodlot, and
// plant none. And when those were gone, I sent them up the mountain!” We are
// behind the ogre, at the big window, thrown wide open. With one great arm he
// shows off what he has done. Boots has jumped up on to the sill to look.
// Tap the woodcutters and another tree comes down; tap the ogre and he points
// harder; tap Boots and his ears twitch.
function p4Page25() {
  const W = { x: 92, y: 52, w: 1016, h: 632 };
  let s = rct(-10, -10, 1220, 820, '#8a7d6c', 0, 'none') + `<clipPath id="win425"><rect x="${W.x}" y="${W.y}" width="${W.w}" height="${W.h}"/></clipPath><g clip-path="url(#win425)">${cutView425()}</g>`;
  // the window frame, the two halves of the window folded back, and the sill
  s += pth(`M${W.x - 26} ${W.y - 26} H${W.x + W.w + 26} V${W.y + W.h} H${W.x + W.w} V${W.y} H${W.x} V${W.y + W.h} H${W.x - 26}Z`, MANOR.trim, 3.2);
  s += pth(`M${W.x} ${W.y} L${W.x + 74} ${W.y + 34} L${W.x + 74} ${W.y + W.h - 40} L${W.x} ${W.y + W.h}Z`, 'rgba(214,228,232,.42)', 3) + pth(`M${W.x + 8} ${W.y + 16} L${W.x + 66} ${W.y + 42} L${W.x + 66} ${W.y + W.h - 50} L${W.x + 8} ${W.y + W.h - 14}Z`, 'none', 9, MANOR.trim) + pth(`M${W.x + 4} ${W.y + 8} L${W.x + 70} ${W.y + 38} L${W.x + 70} ${W.y + W.h - 44} L${W.x + 4} ${W.y + W.h - 6}Z`, 'none', 1.6) + ln(W.x + 10, W.y + 226, W.x + 64, W.y + 232, MANOR.trim, 9);
  // the curtains
  for (const k of [-1, 1]) {
    const e = k < 0 ? -10 : 1210, m = k < 0 ? 78 : 1122;
    s += pth(`M${e} -10 L${m} -10 C${m + k * 4} 200 ${m - k * -20} 420 ${m + k * 24} 560 C${m + k * 10} 660 ${m} 740 ${m - k * 4} 810 L${e} 810Z`, '#4f7c86', 3.2) + pth(`M${m + k * 22} -10 C${m + k * 24} 240 ${m + k * 40} 460 ${m + k * 40} 560 C${m + k * 34} 680 ${m + k * 26} 740 ${m + k * 24} 810 M${m + k * 52} -10 C${m + k * 54} 300 ${m + k * 58} 520 ${m + k * 58} 810`, 'none', 2.6, '#386069');
  }
  s += rct(40, W.y + W.h, 1120, 26, MANOR.trim, 3.2) + rct(52, W.y + W.h + 26, 1096, 12, '#b8ad96', 2.6) + rct(-10, W.y + W.h + 38, 1220, 100, '#7a5a3d', 3);
  for (let x = 20; x < 1200; x += 150) s += rct(x, W.y + W.h + 54, 116, 90, 'none', 2.6, '#5a412c');
  // Boots, up on the sill
  s += ell(236, 692, 64, 8, 'rgba(30,20,10,.35)', 0, 'none') + `<g data-tap="sill425" data-px="236" data-py="480">${rct(160, 484, 160, 206, 'transparent', 0, 'none')}${g('translate(236,692) scale(1.5)', bootsBehind4())}</g>`;
  // the ogre, showing it all off
  const K = 1.72, oy = 1128, ox = 944, L = (x, y) => [(x - ox) / K, (y - oy) / K];
  s += `<g data-tap="proud425" data-px="900" data-py="130">${g(`translate(${ox},${oy}) scale(${K})`, fineLines(`<g class="jab425">${ogreArmAt(-1, 'point', L(712, 462), L(604, 470), L(528, 318))}</g>` + ogreBack4(), .74))}</g>`;
  return s;
}
function tapChop425(c) {
  c.once(c.el, 'chopping', 3600);
  c.pop(330, 150, 'chop, chop…', 34);
}
function tapProud425(c) {
  c.once(c.el, 'proud425', 1500);
  c.pop(470, 590, 'all of them!', 48);
}
function tapSill425(c) {
  c.once(c.el, 'pricking420', 1500);
  c.pop(236, 476, 'oh.', 38);
}
// Some logs, end on, stacked in a heap: n of them, its foot at (x, y).
function logHeap4(x, y, n, r) {
  let s = '', left = n, w = 1;
  while (w * (w + 1) / 2 < n) w++;
  const rows = []; for (let k = w; left > 0; k--) { rows.push(Math.min(k, left)); left -= k; }
  rows.forEach((m, j) => { for (let i = 0; i < m; i++) { const X = x + (i - (m - 1) / 2) * r * 2.06 + (m < w - j ? -(w - j - m) * r * 1.03 : 0), Y = y - r - j * r * 1.78; s += circ(X, Y, r, '#e3c08a', 1.8, SEPIA) + circ(X, Y, r * .5, 'none', 1.2, '#a87a42'); } });
  return s;
}
// Page 25, beside the words, polished: Part Three's two ways, as a chart of
// the wood each year brings. Cut them all, and year one brings one big pile,
// and after that nothing at all, only stumps. Cut one and plant one, and the
// wood stays standing and brings a smaller pile every year, for ever. (No
// counting of when the slow way catches up: real trees take many years to
// grow back, so that would not be true.)
function dv4TwoWays() {
  let s = vigSheet('Two Ways to Harvest a Forest', 425, 30);
  const xs = [114, 200, 286, 372, 458], A = 236, Bg = 404;
  // the years along the top
  s += note(54, 112, 'year', 24, 'middle');
  xs.forEach((x, i) => { s += stepTag(x, 104, i + 1); });
  s += note(532, 112, 'and on', 24, 'middle');
  for (const x of [157, 243, 329, 415, 501]) s += ln(x, 128, x, Bg + 6, SEPIA, 1.2, { 'stroke-dasharray': '3 6', opacity: .6 });
  // cut them all: one big pile, then nothing but stumps
  s += note(40, 152, 'cut them all', 26);
  s += ln(76, A, 566, A, SEPIA, 2.4) + hatchFill(`M76 ${A} h490 v8 h-490Z`, 'hatch', .5);
  xs.forEach((x, i) => { s += stump(x - 26, A, 14) + stump(x + 28, A, 13); if (i) s += stump(x, A, 12); });
  s += stump(520, A, 13) + stump(548, A, 12);
  s += logHeap4(xs[0], A - 1, 10, 9.4);
  s += note(330, 206, 'then none for a lifetime', 26, 'middle');
  // cut one, plant one: the wood stays, and a pile every year
  s += note(40, 286, 'cut one, plant one', 26);
  s += ln(76, Bg, 566, Bg, SEPIA, 2.4) + hatchFill(`M76 ${Bg} h490 v8 h-490Z`, 'hatch', .5);
  xs.forEach((x, i) => {
    // two grown trees, this year's stump, and the little one planted by it
    s += fir(x - 28, Bg, 92 - (i % 2) * 8) + fir(x + 4, Bg, 84 + (i % 2) * 8) + stump(x + 24, Bg, 12) + youngTree(x + 37, Bg, 36, 4260 + i, 'summer');
    s += logHeap4(x - 8, Bg - 1, 3, 9.4);
  });
  s += fir(518, Bg, 88) + fir(546, Bg, 76);
  return s + note(300, 462, 'Cut one, plant one: wood every year, for ever.', 24, 'middle');
}

/* ---------- page 26 ---------- */
// Page 26: “And when all the trees are gone?” asked Boots. The ogre just
// shrugged. Everything in one line, down the middle: the bare mountain in the
// window, the ogre in front of it with his hands turned up, and little Boots
// in front of him, looking up and waiting for an answer. Tap the ogre and he
// shrugs again; tap the coins and one rolls off the edge, and nobody picks it
// up; tap Boots.
function p4Page26() {
  const W = { x: 300, y: 64, w: 600, h: 470 };
  let s = rct(-10, -10, 1220, 600, '#b3a286', 0, 'none');
  for (let y = 40; y < 420; y += 72) for (let x = 24 + (y % 144 ? 0 : 54); x < 1200; x += 108) s += g(`translate(${x},${y}) scale(1.05)`, pth('M-9 -10 L-6 -5 L0 -7 L6 -5 L9 -10 C12 0 10 12 0 14 C-10 12 -12 0 -9 -10Z', 'none', 1.8, '#9b8b68', { opacity: .6 }));
  s += rct(-10, 440, 1220, 400, '#735539', 3) + rct(-10, 430, 1220, 14, '#553c29', 2.6);
  for (let x = 14; x < 1200; x += 120) s += rct(x, 466, 92, 240, 'none', 2.6, '#553c29');
  // the window and what is left of the mountain
  let v = `<linearGradient id="dull426" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bccacd"/><stop offset=".7" stop-color="#ebe5cc"/></linearGradient>` + rct(W.x, W.y, W.w, W.h, 'url(#dull426)', 0, 'none');
  for (const [x, y, w] of [[390, 130, 170], [820, 120, 200]]) v += cloud(x, y, w).replace(/#fdfdfb/g, '#d9dcd8').replace(/#8fa6c4/g, '#9aa5a8').replace(/#b8c8dc/g, '#b4bdbf');
  v += northMountain(600, 470, 690, 372, CUTTING.later, { wash: true });
  v += pth('M290 466 C420 452 760 452 910 464 L910 560 L290 560Z', '#8d6b45', 2.4, '#5f4527') + channels4([[[[420, 456], [440, 490], [410, 540]], 3, 9], [[[760, 456], [748, 486], [790, 540]], 3, 9]], {});
  s += rct(W.x - 24, W.y - 24, W.w + 48, W.h + 48, MANOR.trim, 3.2) + `<clipPath id="win426"><rect x="${W.x}" y="${W.y}" width="${W.w}" height="${W.h}"/></clipPath><g clip-path="url(#win426)">${v}</g>` + rct(W.x, W.y, W.w, W.h, 'none', 3);
  for (const x of [W.x + 150, W.x + 450]) s += rct(x - 6, W.y, 12, W.h, MANOR.trim, 2.4);
  // the curtains, hanging straight down on either side
  s += ln(150, 26, 1050, 26, INK, 15) + ln(150, 26, 1050, 26, '#8a6038', 10) + circ(144, 26, 12, GOLD, 2.6) + circ(1056, 26, 12, GOLD, 2.6);
  for (const k of [-1, 1]) {
    const a = 600 + k * 430, b = 600 + k * 300;
    s += pth(`M${a} 36 L${b} 36 C${b + k * 4} 200 ${b + k * 40} 340 ${b + k * 64} 420 C${b + k * 50} 520 ${b + k * 40} 600 ${b + k * 40} 680 L${a} 680Z`, '#4f7c86', 3.2);
    for (const t of [.25, .5, .75]) s += pth(`M${f(a + (b - a) * t)} 38 C${f(a + (b - a) * t)} 240 ${f(a - k * 60 * t)} 360 ${f(a - k * 62 * t)} 430 C${f(a - k * 66 * t)} 520 ${f(a - k * 80 * t)} 600 ${f(a - k * 84 * t)} 680`, 'none', 2.4, '#386069');
    s += pth(`M${a + k * 4} 408 Q${a - k * 34} 436 ${b + k * 58} 410 L${b + k * 58} 430 Q${a - k * 34} 456 ${a + k * 4} 430Z`, GOLD, 2.4);
    for (let i = 0; i < 4; i++) s += circ(a - k * (12 + i * 34), 26, 11, 'none', 5.6, INK) + circ(a - k * (12 + i * 34), 26, 11, 'none', 3, '#d9b25a');
  }
  // the ogre
  s += `<g data-tap="shrug426" data-px="600" data-py="230">${g('translate(600,934) scale(1.24)', fineLines(ogre({ arms: { L: 'shrug', R: 'shrug' }, eyes: 'smug', mouth: 'flat', noLegs: true }), .9))}</g>`;
  // the table, end to end, and his heaps of coins
  s += rct(-10, 700, 1220, 120, '#56331c', 3) + pth('M-10 664 L1210 664 L1210 704 L-10 704Z', '#95603a', 3.2) + ln(-10, 672, 1210, 672, 'rgba(255,230,180,.45)', 4);
  const q = rng(426), T = 676;
  let heap = '';
  for (const k of [-1, 1]) {
    for (const [dx, n, sil] of [[560, 13, 1], [522, 19, 0], [484, 24, 0], [446, 16, 1], [408, 20, 0], [370, 11, 0], [332, 6, 1]]) heap += coinStack(600 + k * dx, T, n + Math.round(q() * 2), 19, !!sil);
    for (let i = 0; i < 26; i++) { const t = i / 26; heap += coinTilt(600 + k * 262 + (q() - .5) * 120 * (1 - t), T - 3 - t * 40 - q() * 4, 14, (q() - .5) * 56); }
  }
  s += `<g data-tap="roll426" data-px="880" data-py="540">${rct(770, 560, 430, 120, 'transparent', 0, 'none')}${rct(0, 560, 430, 120, 'transparent', 0, 'none')}${heap}<g class="roll426">${g('translate(800,652)', circ(0, 0, 15, '#f0c94e', 2.4) + circ(0, 0, 10, 'none', 1.6, '#b8902e') + pth('M-5 -8 q6 -5 11 0', 'none', 2, '#fff3c0'))}</g></g>`;
  // Boots, waiting
  s += `<g data-tap="wait426" data-px="600" data-py="530">${g('translate(600,836) scale(2)', fineLines(bootsBehind4(), .8))}</g>`;
  return s;
}
function tapShrug426(c) {
  c.once(c.el, 'shrugging426', 1900);
  c.pop(600, 230, '…', 64);
}
function tapRoll426(c) {
  c.once(c.el, 'rolling426', 4200);
  c.pop(790, 560, 'tink…', 34, 700);
  c.pop(850, 620, 'tink…', 28, 1300);
}
function tapWait426(c) {
  c.once(c.el, 'pricking420', 1500);
  c.pop(600, 540, 'well?', 38);
}
// Page 26, beside the words: soil is slow. On the left, the ground under
// trees, cut through: a thin dark layer of topsoil, made slowly from rock,
// fallen leaves and worms, on paler subsoil and rock. A finger's depth of it
// takes hundreds of years to make. On the right, the same ground with the
// trees cut down, in one storm: the dark layer is washing down the slope into
// a brown river. So what happens when all the trees are gone.
function dv4Worm(x, y, k = 1) {
  const d = `M${x} ${y} q${8 * k} -7 ${16 * k} 0 t${16 * k} 0 t${14 * k} -2`;
  return pth(d, 'none', 9, SEPIA) + pth(d, 'none', 6, '#e8a6a0') + circ(x + 45 * k, y - 2, 1.3, INK, 0, 'none');
}
function dv4SoilSlow() {
  let s = vigSheet('Soil Is Slow', 426, 34);
  const gy = 232, ts = 268, ss = 328, by = 384, R = rng(4261);
  s += ln(300, 100, 300, 440, SEPIA, 1.6, { 'stroke-dasharray': '7 7', opacity: .6 });
  // ---- under the trees: the ground cut through ----
  const L0 = 40, L1 = 286;
  s += rct(L0, ss, L1 - L0, by - ss, '#a9a597', 2.2, SEPIA) + rct(L0, ss, L1 - L0, by - ss, 'url(#hatch)', 0, 'none', { opacity: .3 });
  s += pth(`M${L0} 356 L86 350 L120 362 L170 352 L214 360 L${L1} 354 M96 ${ss} L90 350 M160 353 L166 ${by} M232 ${ss} L238 357`, 'none', 1.8, SEPIA);
  s += rct(L0, ts, L1 - L0, ss - ts, '#c79f66', 2.2, SEPIA);
  for (let i = 0; i < 14; i++) s += ell(L0 + 10 + R() * (L1 - L0 - 20), ts + 10 + R() * 44, 3 + R() * 4, 2 + R() * 3, '#9e8a6e', 1, SEPIA);
  s += rct(L0, gy, L1 - L0, ts - gy, '#4e3420', 2.4, SEPIA);
  // the tree's roots, down through it all
  s += pth('M80 236 C78 262 66 290 70 318 M82 238 C92 262 108 276 114 300 M76 238 C66 252 54 262 48 276', 'none', 3, '#7a5634');
  s += dv4Worm(196, 260, 1) + note(130, 258, 'topsoil', 24, 'middle').replace(`fill="${SEPIA}"`, 'fill="#f6e7c8"');
  // the tree, and its leaves falling onto the ground
  s += leafyTree(80, gy, 108, 4262, 'autumn');
  for (const [x, y, r, c] of [[150, 214, 30, '#c8702a'], [190, 228, -60, '#d9a23a'], [240, 226, 80, '#b8562a'], [124, 228, 10, '#d9a23a'], [264, 230, -20, '#c8702a'], [176, 174, 50, '#d9a23a']]) s += g(`translate(${x},${y}) rotate(${r}) scale(.9)`, autumnLeaf(c));
  // how deep, and how long
  s += pth(`M${L1 - 8} ${gy + 1} h8 v${ts - gy - 2} h-8`, 'none', 2.6, SEPIA) + pth(`M${L1} ${f((gy + ts) / 2)} C${L1 + 8} 200 ${L1 - 4} 196 ${L1 - 14} 194`, 'none', 1.6, SEPIA);
  s += note(L1 - 4, 130, 'a finger deep:', 24, 'end') + note(L1 - 4, 158, 'hundreds', 24, 'end') + note(L1 - 4, 186, 'of years', 24, 'end');
  // ---- bare ground, in a storm ----
  const R0 = 314, R1 = 562, top = y => 212 + (y - R0) * .36;
  s += rainCloud4(392, 126, 118, 1);
  for (let i = 0; i < 9; i++) { const x = 346 + i * 18; s += ln(x, 156 + (i % 2) * 8, x - 8, 182 + (i % 2) * 8, '#4a6f8e', 2.2, { opacity: .75 }); }
  s += note(R1 - 6, 130, 'one storm', 24, 'end');
  const rv = 486, slope = `M${R0} ${top(R0)} L${rv} ${f(top(rv))}`;
  s += rct(R0, 300, R1 - R0, by - 300, '#a9a597', 2.2, SEPIA) + rct(R0, 300, R1 - R0, by - 300, 'url(#hatch)', 0, 'none', { opacity: .3 });
  s += pth(`${slope} L${rv} 300 L${R0} 300Z`, '#c79f66', 2.2, SEPIA);
  for (let i = 0; i < 9; i++) { const x = R0 + 10 + R() * (rv - R0 - 20); s += ell(x, f(top(x) + 14 + R() * (300 - top(x) - 20)), 3 + R() * 3, 2 + R() * 2, '#9e8a6e', 1, SEPIA); }
  // only scraps of topsoil left, washing off down the slope
  s += pth(`M${R0} ${f(top(R0))} L${rv} ${f(top(rv))} L${rv} ${f(top(rv) + 6)} L${R0 + 120} ${f(top(R0 + 120) + 5)} L${R0 + 60} ${f(top(R0 + 60) + 10)} L${R0} ${f(top(R0) + 14)}Z`, '#4e3420', 1.8, SEPIA);
  for (const x of [344, 410]) s += stump(x, top(x) + 2, 13);
  for (const [x0, x1] of [[330, 390], [380, 446], [430, 480]]) s += pth(`M${x0} ${f(top(x0) - 4)} Q${(x0 + x1) / 2} ${f(top((x0 + x1) / 2) - 10)} ${x1} ${f(top(x1) - 4)}`, 'none', 6, '#7a5634') + arrowHead(x1 + 4, top(x1) - 3, Math.atan(.36), 12, 3.4);
  // the brown river at the bottom, thick with it
  s += vigWater(rv, R1, top(rv) + 4, by, true).replace(/#949680/, '#8c6a46') + pth(`M${rv + 12} ${f(top(rv) + 26)} q14 -8 26 0 t26 0 M${rv + 20} ${f(top(rv) + 50)} q12 -8 24 0 q12 8 24 0`, 'none', 3, '#5e3e24', { opacity: .8 }) + rct(rv, f(top(rv) + 4), R1 - rv, f(by - top(rv) - 4), 'none', 2.2, SEPIA);
  s += note(163, 414, 'under trees', 24, 'middle') + note(437, 414, 'bare ground', 24, 'middle');
  return s + note(300, 462, 'Slow to make, quick to wash away.', 24, 'middle');
}
