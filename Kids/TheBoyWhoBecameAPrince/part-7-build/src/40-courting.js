/* =====================================================================
   PART SEVEN, PAGE 3: STILL SHE CAME, AND STILL HE STOPPED
   One bend of one path through the forest they planted, in three arched
   windows, a few summers apart: the firs are knee-high, then shoulder-high,
   then far overhead. In each she comes with her basket, and he has stopped
   in the middle of something.
   ===================================================================== */

// The three windows (their left edges), and how big each one is.
const WIN_Basket7 = { xs: [18, 415, 812], y: 56, w: 370, h: 728, rise: 84 };

// The princess's basket, hanging from a hand at (0, 0): wicker, a checked
// cloth, and honey cakes shaped like flowers.
function wickerBasket7() {
  let s = pth('M-25 34 Q-24 2 0 1 Q24 2 25 34', 'none', 7, INK) + pth('M-25 34 Q-24 2 0 1 Q24 2 25 34', 'none', 3.6, '#b98a4e');
  [[-15, 28, '#f2c23a'], [2, 25, '#f7f1e0'], [18, 28, '#e79aa8']].forEach(([x, y, c]) => {
    for (let i = 0; i < 6; i++) s += circ(x + 6.4 * Math.cos(i * 1.047), y + 6.4 * Math.sin(i * 1.047), 4.2, c, 1.2, SEPIA);
    s += circ(x, y, 3.6, '#c98a3a', 1.1, SEPIA);
  });
  s += pth('M-31 33 H31 L25 66 Q0 71 -25 66Z', '#c99a5c', 2.4) + pth('M-29 43 H29 M-27 54 H27', 'none', 1.8, '#8a6034');
  for (let x = -20; x <= 20; x += 10) s += ln(x, 35, x * .86, 66, '#8a6034', 1.6);
  return s + pth('M-31 33 L-21 33 L-26 48Z M-9 33 L13 33 L3 52Z M22 33 L31 33 L27 46Z', '#d2453a', 1.6) + ln(-32, 33, 32, 33, INK, 5) + ln(-31, 33, 31, 33, '#d9ae70', 2.4);
}
// The princess, basket on her arm, on her way up the path.
function callingBasket7(look = 1) {
  return person(PRINCESS, { arms: { L: 'down', R: 'down' }, held: { R: wickerBasket7() }, face: { eyes: 'open', look, mouth: 'smile' } });
}

// The prince's wheelbarrow, seen from the side, going to the left; its
// wheel on the ground at (-44, 0). Three little firs are riding in it.
function barrowBasket7() {
  let s = `<g class="loadBasket7">${littleFir6(-18, -34, 46) + littleFir6(24, -36, 50) + littleFir6(3, -32, 58)}</g>`;
  s += ln(-44, -18, 88, -44, INK, 9) + ln(-44, -18, 88, -44, '#b0844f', 5.4) + ln(34, -32, 44, 0, INK, 8) + ln(34, -32, 44, 0, '#8a6038', 4.6);
  s += pth('M-46 -50 L50 -58 L36 -28 L-24 -20Z', '#4f8a44', 2.6) + pth('M-40 -44 L44 -51', 'none', 3, '#f0d47a');
  return s + `<g class="wheelBasket7">${wheel7(-44, -18, 18, false)}</g>`;
}

// The ground of every window: the grass, and the same bend of the same
// path, with the same mossy stone beside it, so that you can see it is one
// place. horizon: how far up the grass goes.
function bendBasket7(grass, path, horizon) {
  let s = pth(`M-10 ${horizon} Q180 ${horizon - 26} 390 ${horizon + 10} V740 H-10Z`, grass, 2, '#6f8f4e');
  s += pth(`M196 ${horizon - 10} C250 ${horizon + 40} 330 ${horizon + 50} 300 ${horizon + 96} C262 ${horizon + 150} 40 540 -14 640 L-14 740 L390 740 L390 610 C330 560 396 ${horizon + 130} 372 ${horizon + 80} C340 ${horizon + 30} 250 ${horizon + 30} 212 ${horizon - 10}Z`, path, 1.8, '#a08a5a');
  s += pth(`M12 ${horizon + 92} q2 -34 30 -36 q32 0 34 36Z`, '#9aa0a0', 2.2) + pth(`M16 ${horizon + 74} q8 -20 28 -19 q16 2 24 14 q-14 2 -20 10 q-14 -8 -32 -5Z`, '#7ba04a', 1.6);
  return s;
}
// He has stopped: "oh!"
const OH_Basket7 = { eyes: 'open', look: -1, brows: 'worried', mouth: 'O' };

// The first summer: an open hillside, firs no higher than your knee. He was
// wheeling young trees, and has let go of the barrow.
function firstBasket7() {
  let s = rct(-5, -90, 390, 840, 'url(#skyDay)', 0, 'none') + cloud(110, 150, 76) + cloud(300, 214, 54);
  s += mountain6('saplings', { season: 'summer', cx: 230, by: 400, w: 330, noTrack: true });
  s += bendBasket7('#a9c765', '#e0cf9f', 376);
  for (const [x, y, h] of [[30, 398, 24], [70, 392, 22], [118, 402, 26], [160, 428, 30], [96, 440, 32], [142, 474, 38], [350, 404, 24], [196, 462, 32], [22, 520, 48], [356, 520, 48], [346, 440, 30]]) s += littleFir6(x, y, h);
  const him = `<g class="hopBasket7">${g('translate(246,594) scale(.86)', person(PRINCE, { arms: { L: 'fling', R: 'fling' }, face: OH_Basket7 }))}</g>`;
  s += `<g data-tap="ohOneBasket7" data-px="264" data-py="400">${ell(250, 596, 46, 7, 'rgba(60,60,20,.25)', 0, 'none') + ell(98, 602, 46, 7, 'rgba(60,60,20,.25)', 0, 'none') + g('translate(94,600) scale(.86)', callingBasket7()) + him}</g>`;
  // the barrow, off down the hill by itself, and the bush it is making for
  let b = rct(20, 616, 340, 116, 'transparent', 0, 'none');
  b += `<g class="upBasket7">${g('translate(62,724) scale(.98)', bootsCat('beg', { eyes: 'wide', reach: 2, point: 2 }))}</g>`;
  b += `<g class="bushBasket7">${bush(62, 734, 56)}</g>`;
  b += `<g class="barrowBasket7">${pth('M352 660 l22 -6 M356 676 l24 -4 M350 692 l22 0', 'none', 3, '#fffaf0')}${g('translate(262,706) rotate(-7)', barrowBasket7())}</g>`;
  return s + `<g data-tap="rollBasket7" data-px="200" data-py="640">${b}</g>`;
}
// Some summers on: shoulder-high. He was sawing a log for a gate post, and
// has stopped with the saw half-way through.
function secondBasket7() {
  let s = rct(-5, -90, 390, 840, 'url(#skyDay)', 0, 'none') + cloud(250, 160, 84);
  s += mountain6('young', { season: 'summer', cx: 230, by: 400, w: 330, noTrack: true });
  s += bendBasket7('#94b956', '#dccaa0', 376);
  for (const [x, y, h] of [[24, 396, 84], [70, 392, 76], [116, 398, 88], [158, 402, 80], [352, 400, 84], [318, 392, 72], [90, 430, 110], [150, 448, 120], [340, 446, 120], [20, 510, 178], [362, 530, 190]]) s += littleFir6(x, y, h);
  let m = ell(98, 640, 46, 7, 'rgba(60,60,20,.25)', 0, 'none') + ell(258, 632, 46, 7, 'rgba(60,60,20,.25)', 0, 'none');
  m += g('translate(94,638) scale(.86)', callingBasket7());
  m += `<g class="hopBasket7">${g('translate(252,630) scale(.86)', person(PRINCE, { arms: { L: 'wave', R: 'hip' }, face: OH_Basket7 }))}</g>`;
  // the log on its trestle, the saw in the cut, sawdust under it, and Boots
  // sitting on the end
  m += pth('M196 714 q22 -20 44 0Z', '#ecd29a', 1.6, SEPIA);
  for (const x of [180, 316]) m += ln(x - 16, 714, x + 13, 652, INK, 9) + ln(x + 16, 714, x - 13, 652, INK, 9) + ln(x - 16, 714, x + 13, 652, '#b0844f', 5.4) + ln(x + 16, 714, x - 13, 652, '#b0844f', 5.4);
  m += rct(142, 652, 212, 28, '#8a6040', 2.6, INK, { rx: 6 }) + pth('M160 661 h50 M236 670 h60 M250 660 h34', 'none', 1.6, '#5f3f26') + ell(142, 666, 8, 14, '#ecd0a0', 2.2) + ell(142, 666, 4, 7, 'none', 1.4, '#a8783c') + ln(218, 652, 218, 668, '#2e2014', 4);
  m += `<g transform="translate(4,16)"><g class="sawBasket7">${pth('M178 636 L250 622 L252 640 L180 652Z', '#c3cbce', 2) + pth('M181 652 l6 3 l4 -5 l6 3 l4 -5 l6 3 l4 -5 l6 3 l4 -5 l6 3 l4 -5 l6 3 l4 -5 l6 3 l4 -5', 'none', 1.8) + pth('M248 618 q24 -10 28 8 q-2 18 -24 18Z M256 624 q10 -4 12 4 q-2 7 -10 7Z', '#a0522d', 2.2, INK, { 'fill-rule': 'evenodd' })}</g></g>`;
  m += g('translate(318,656) scale(.8)', bootsCat('sit', { eyes: 'wide' }) + sitBoot(-1) + sitBoot(1));
  return s + `<g data-tap="ohTwoBasket7" data-px="272" data-py="400">${rct(150, 600, 210, 118, 'transparent', 0, 'none') + m}</g>`;
}
// And some summers after that: the firs go up out of the picture. He was up
// a ladder, hanging a box for the birds to nest in.
function thirdBasket7() {
  let s = rct(-5, -90, 390, 840, '#cfe0c0', 0, 'none');
  for (const [x, y, h] of [[40, 400, 330], [110, 392, 300], [176, 396, 340], [250, 390, 310], [330, 398, 350]]) s += fir(x, y, h).replace(/#2c5240/g, '#7fa283').replace(/#5a3d27/g, '#8c7c66');
  for (const [x, y, h] of [[4, 420, 430], [146, 416, 400], [366, 420, 440]]) s += fir(x, y, h).replace(/#2c5240/g, '#4f7a5a');
  s += bendBasket7('#86a552', '#d2c094', 400);
  // sunlight coming down between them
  for (const [x, w] of [[60, 50], [170, 36]]) s += pth(`M${x} -20 h${w} l130 780 h-${w + 40}Z`, '#fff6d0', 0, 'none', { opacity: .28 });
  // the two that stand by the path, their first branches far overhead
  s += firTrunk7(22, 560, 640) + firCrown7(22, -330, 250, 250) + firTrunk7(300, 640, 760) + firCrown7(306, -360, 220, 290);
  let m = ell(98, 690, 46, 7, 'rgba(40,50,20,.3)', 0, 'none');
  // the nesting box on the trunk
  m += pth('M286 300 L302 282 L330 292 L330 300Z', '#7a4a2a', 2.2) + rct(290, 299, 36, 44, '#c99a5c', 2.2) + circ(308, 316, 7, '#2e2014', 1.6) + ln(308, 332, 308, 338, INK, 4);
  // the ladder, and him on it
  const L = (x1, y1, x2, y2, w) => ln(x1, y1, x2, y2, INK, w + 4) + ln(x1, y1, x2, y2, '#c9995a', w);
  let up = L(196, 706, 222, 330, 7) + L(278, 706, 282, 330, 7);
  for (let i = 0; i < 9; i++) { const y = 676 - i * 40, t = (706 - y) / 376; up += L(196 + 26 * t, y, 278 + 4 * t, y, 5); }
  up += g('translate(246,556) scale(.86)', person(PRINCE, { arms: { L: 'wave', R: 'down' }, held: { R: g('rotate(14)', rct(-3, -8, 6, 38, '#b0844f', 1.8) + rct(-13, 26, 26, 13, '#6d777e', 2)) }, face: { eyes: 'open', look: -1, lookDown: true, brows: 'worried', mouth: 'O' } }));
  m += `<g class="swayBasket7">${up}</g>`;
  m += g('translate(94,688) scale(.86)', callingBasket7());
  // Boots, holding the ladder, but not looking at it
  m += ell(318, 722, 40, 6, 'rgba(40,50,20,.3)', 0, 'none') + g('translate(318,720) scale(-.9,.9)', bootsUp('reach', { eyes: 'wide' }));
  return s + `<g data-tap="ohThreeBasket7" data-px="250" data-py="330">${m}</g>`;
}

// Page 3: "And still the princess came with her basket, and still the
// prince stopped, every single time."
function pBasket7() {
  const W = WIN_Basket7;
  let s = rct(-10, -10, 1220, 820, '#e9dbb4', 0, 'none');
  // lime leaves in the corners between the windows
  for (const [x, k] of [[24, 1], [401, -1], [401, 1], [798, -1], [798, 1], [1176, -1]]) s += pth(`M${x} 96 C${x + k * 8} 76 ${x + k * 10} 58 ${x + k * 24} 40`, 'none', 2.4, '#7a8a4a') + g(`translate(${x + k * 26},38) rotate(${k * 40})`, pth('M0 8 C-14 2 -13 -14 0 -20 C13 -14 14 2 0 8Z M0 8 V-12', '#8fae4e', 1.6, '#5f7a34'));
  [firstBasket7, secondBasket7, thirdBasket7].forEach((draw, i) => {
    // the taps' own places are given inside the window: move them to the page
    const inside = draw().replace(/data-px="(-?[\d.]+)" data-py="(-?[\d.]+)"/g, (m, x, y) => `data-px="${+x + W.xs[i]}" data-py="${+y + W.y}"`);
    s += panel('winBasket7' + i, W.xs[i], W.y, W.w, W.h, W.rise, inside);
  });
  return s;
}
// Each window: whatever he is doing, he stops. "oh!"
function ohBasket7(i, x, y, word) {
  const X = WIN_Basket7.xs[i];
  return c => {
    c.once(c.el, 'ohBasket7', 1900);
    if (word) c.pop(X + x + 6, WIN_Basket7.y + 590, word, 30, 50);
    c.pop(X + x, WIN_Basket7.y + y, 'oh!', 50, word ? 1000 : 150);
  };
}
// The barrow rolls down the hill into the bush, and up comes Boots.
function tapRollBasket7(c) {
  const X = WIN_Basket7.xs[0], Y = WIN_Basket7.y;
  c.once(c.el, 'rollingBasket7', 3600);
  c.pop(X + 230, Y + 606, 'trundle, trundle…', 30, 100);
  c.pop(X + 128, Y + 650, 'crunch!', 42, 1050);
  c.pop(X + 104, Y + 566, 'mrrow!', 40, 1500);
}

/* ---------- beside page 3: how to read a young fir ---------- */
// Beside page 3: a fir makes one new ring of branches a year, at the foot
// of that year's new shoot; so the rings can be counted, and the gap
// between two of them is how far it grew that year. (The first few years,
// when it is tiny, leave no rings, so you add a few for them.)
function vBasket7() {
  let s = vigSheet('How to Read a Young Fir', 703, 30);
  const cx = 168, gy = 404, top = 92, rings = [[366, 116], [316, 98], [258, 78], [202, 56], [148, 34]];
  s += pth(`M40 ${gy} Q168 ${gy - 12} 300 ${gy}`, '#a6c46a', 2, SEPIA);
  s += pth(`M${cx - 9} ${gy - 4} L${cx - 2} ${top + 8} L${cx + 2} ${top + 8} L${cx + 9} ${gy - 4}Z`, '#8a6040', 2, SEPIA);
  // a branch: from the trunk at y, out to one side, needles all along it
  const branch = (y, len, k, lift, col) => {
    const at = t => [cx + k * len * t, y - lift * Math.sin(t * 2.2) + 10 * t * t];
    let d = '', stem = `M${cx} ${y}`;
    for (let t = .14; t <= 1.001; t += 7 / len) { const [x, yy] = at(t), n = 13 - 5 * t; d += `M${f(x)} ${f(yy)} l${f(k * n * .7)} ${f(-n)} M${f(x)} ${f(yy)} l${f(k * n * .7)} ${f(n)} `; stem += ` L${f(x)} ${f(yy)}`; }
    return pth(d, 'none', 3.4, col, { 'stroke-linecap': 'round' }) + pth(stem, 'none', 3.2, '#6e4e34');
  };
  rings.forEach(([y, len], i) => {
    const col = ['#2f6a42', '#37744a', '#3f7e4c', '#4c8c50', '#5f9a52'][i];
    // two going away behind, two out to the sides
    for (const k of [-1, 1]) s += branch(y, len * .56, k, len * .3, '#2a5a3a') + branch(y, len, k, 12, col);
    s += ell(cx, y, 10 - i, 4, '#6e4e34', 1.6, SEPIA);
  });
  // this year's shoot, pale and soft
  let d = '';
  for (let y = top + 4; y < 140; y += 6) d += `M${cx} ${y} l-7 -6 M${cx} ${y} l7 -6 `;
  s += pth(d, 'none', 3.2, '#a6d070') + ln(cx, top, cx, 144, '#8ab050', 3.4);
  // the rings, numbered
  rings.forEach(([y, len], i) => { const x = cx - len - 24; s += circ(Math.max(38, x), y + 4, 14, '#f6d56a', 1.8, SEPIA) + note(Math.max(38, x), y + 12, String(i + 1), 24, 'middle'); });
  // the names
  s += arrow7(326, 116, 186, 116, SEPIA, 2) + note(334, 124, 'this year’s new shoot', 24);
  s += arrow7(326, 200, cx + 72, 202, SEPIA, 2) + note(334, 196, 'one ring of branches', 24) + note(334, 222, 'for each year', 24);
  s += pth('M292 262 h12 v52 h-12', 'none', 2.4, '#9e2b2f') + note(334, 284, 'the gap: how far it', 24) + note(334, 310, 'grew that year', 24);
  s += ln(304, 288, 326, 288, '#9e2b2f', 2.4);
  s += note(334, 362, '5 rings: about', 24) + note(334, 388, '8 or 9 years old', 24);
  s += note(300, 444, 'Count the rings, then add three or four', 24, 'middle') + note(300, 470, 'for the years when it was tiny.', 24, 'middle');
  return s;
}
const ROBIN_Basket7 = [600, 62, .9, false];
const TAPS_Basket7 = { ohOneBasket7: ohBasket7(0, 264, 356), ohTwoBasket7: ohBasket7(1, 270, 396, 'zzip, zzip'), ohThreeBasket7: ohBasket7(2, 226, 318, 'creak…'), rollBasket7: tapRollBasket7 };
const NOTE_Basket7 = 'One bend of one path through the forest they planted, in three gold arched windows, a few summers apart, with the same mossy stone beside it each time. In the first the firs are knee-high; the prince has let go of a barrow of little trees, which is rolling away downhill towards a bush. In the second they are shoulder-high; he has stopped with the saw half-way through a log, and Boots sits on the end of it. In the third they go up out of the picture; he is up a ladder with a hammer, by a new nesting box, and Boots is holding the ladder but looking at the basket. In every one the princess has come with her basket of flower-shaped honey cakes. The robin perches on the middle window. Tap each window: “oh!” (after “zzip, zzip” in the second and “creak…” in the third). Tap the barrow: “trundle, trundle…”, “crunch!” into the bush, and up comes Boots, “mrrow!”. Beside it, how to read a young fir, its rings of branches numbered 1 to 5: “this year’s new shoot”, “one ring of branches for each year”, “the gap: how far it grew that year”, “5 rings: about 8 or 9 years old”. Under it: “Count the rings, then add three or four for the years when it was tiny.”';
