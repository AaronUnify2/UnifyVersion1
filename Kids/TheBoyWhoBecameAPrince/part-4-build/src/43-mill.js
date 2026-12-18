/* =====================================================================
   THE WINDMILL · page 11, the prince's way
   ===================================================================== */

/* ---------- two hands, reaching out to shake ----------
   Seen from very close: an open hand with its thumb up, pointing right (dir
   1) or left (dir -1). Its wrist is at 0,0 and its fingers reach to 92.
   part: 'palm' draws the whole hand; 'fingers' only the fingers, to go round
   the front of the other hand once the two have met. */
function openHand4(dir, skin, part) {
  let fingers = '', s = '';
  for (const [x, y, l] of [[34, -15, 52], [38, -3, 54], [36, 9, 50], [30, 20, 40]]) fingers += limb(`M${x} ${y} L${f(x + l * .55)} ${y + 1} L${x + l} ${y + 3}`, 12.4, skin);
  if (part === 'palm') {
    s += limb('M12 -14 L24 -36 L36 -48', 14, skin) + fingers;
    s += pth('M-8 -17 C4 -24 22 -27 36 -24 C46 -21 48 -12 47 0 C48 14 44 25 34 28 C20 31 4 27 -8 18Z', skin, 2) + pth('M15 -13 C23 -6 25 4 20 14', 'none', 1.6, 'rgba(120,60,30,.55)') + pth('M32 -20 C41 -17 44 -10 43 2 C44 12 40 21 33 25', 'none', 8, skin);
  } else s = fingers;
  return g(`scale(${dir * 1.4},1.4)`, s);
}
// Reaching out from the shoulder, close up: these only say where the elbow
// goes, since the rest of each arm is drawn separately.
EXTRA_POSES.offerA4 = ({ sx, sy, side, H }) => [[sx + side * H * .07, sy + H * .19], [sx + side * H * .2, sy + H * .2]];
EXTRA_POSES.offerB4 = ({ sx, sy, side, H }) => [[sx + side * H * .07, sy + H * .2], [sx + side * H * .2, sy + H * .2]];

/* ---------- page 11 ---------- */
// Page 11: “Never sell a tree for less than it’s worth,” said the prince. “Do
// things my way, and I’ll get your mill turning again.” Close on two hands
// just about to meet: the prince's, in its white cuff, and the biggest
// woodcutter's, broad and hairy. Over them peer the other three, hardly
// daring to hope, and beyond them all the mill stands waiting with its sails
// going round. Tap the hands and they shake; tap the faces and they nod, one
// after another; tap the mill and a gust spins its sails.
function p4Page11() {
  let s = middaySky('skyP4p11', 470);
  s += cloud(404, 66, 96) + cloud(806, 92, 84);
  s += bareMountain(700, 420, 1300, 330, { track: false });
  s += pth('M-10 396 C200 372 420 384 600 372 C820 358 1040 372 1210 360 L1210 810 L-10 810Z', '#cdb483', 2.4, '#9a7f4e');
  for (const [x, y, w] of [[380, 400, 9], [446, 412, 10], [724, 392, 9], [800, 404, 10], [424, 452, 14], [760, 448, 13], [826, 470, 15], [352, 500, 17], [690, 420, 10], [508, 396, 8]]) s += stump(x, y, w);
  s += pth('M-10 560 C260 536 480 552 700 540 C900 530 1060 538 1210 528 L1210 810 L-10 810Z', '#dcc797', 0, 'none');
  // the mill, waiting
  s += `<g data-tap="mill411" data-px="600" data-py="60">${g('translate(586,384) scale(.62)', fineLines(windmillMill({ gust: true, nocog: true }), 1))}</g>`;
  // the three who are watching, between the other two
  const K = 1.9, HOPING = { eyes: 'open', brows: 'worried', mouth: 'smile' };
  s += '<g data-tap="nod411" data-px="600" data-py="300">';
  [[CUTTER_THIN, 716, 836, -1, 3], [WOODCUTTER, 482, 812, 1, -3], [CUTTER_YOUNG, 602, 800, 1, 0]].forEach(([sp, x, y, look, tilt], i) => {
    s += `<g class="nod411" style="animation-delay:${[300, 0, 600][i]}ms">${g(`translate(${x},${y}) scale(${K})`, fineLines(person(sp, { arms: sp === CUTTER_YOUNG ? { L: 'clap', R: 'clap' } : { L: 'down', R: 'down' }, face: Object.assign({ look }, HOPING), altFace: { eyes: 'open', look, brows: 'normal', mouth: 'grin' }, tilt }), .72))}</g>`;
  });
  s += '</g>';
  // the prince on the left and the biggest woodcutter on the right, each in a
  // group of his own, so that they can step in to shake hands
  const pk = 3.3, px = 186, py = 912, bk = 3.02, bx = 1014, by = 950, fine = .52, hy = 572;
  s += `<g class="leanA411">${g(`translate(${px},${py}) scale(${pk})`, fineLines(person(PRINCE, { arms: { L: 'hip', R: 'offerA4' }, noFore: 'R', face: { eyes: 'open', look: 1, brows: 'normal', mouth: 'smile' } }), fine))}</g>`;
  s += `<g class="leanB411">${g(`translate(${bx},${by}) scale(${f(bk * 108) / 100},${bk})`, fineLines(person(CUTTER_BIG, { arms: { L: 'offerB4', R: 'down' }, noFore: 'L', face: { eyes: 'open', look: -1, brows: 'worried', mouth: 'smile' } }), fine))}</g>`;
  // their forearms and hands
  const A = armAt(PRINCE, 'offerA4', 1)[0], B = armAt(CUTTER_BIG, 'offerB4', -1)[0];
  const ea = [px + A[0] * pk, py + A[1] * pk], eb = [bx + B[0] * bk * 1.08, by + B[1] * bk], wa = [455, hy - 4], wb = [745, hy - 4];
  const pw = PRINCE.H * .06 * pk, bw = CUTTER_BIG.H * .06 * bk;
  const hand = (w, dir, skin, part) => g(`translate(${w[0]},${w[1]}) rotate(${dir * 4})`, openHand4(dir, skin, part));
  const fore = (e, w, aw, col) => limb(`M${f(e[0])} ${f(e[1])} L${w[0]} ${w[1]}`, aw, col);
  const ta = Math.atan2(wa[1] - ea[1], wa[0] - ea[0]) * 180 / Math.PI;
  const cuff = g(`translate(${wa[0]},${wa[1]}) rotate(${f(ta)})`, pth(`M-26 ${f(-pw * .62)} Q-19 0 -26 ${f(pw * .62)} L6 ${f(pw * .6)} Q13 0 6 ${f(-pw * .6)}Z`, '#fffaf0', 2.8) + circ(-6, pw * .34, 3.6, GOLD, 1.2));
  const hairs = [.3, .46, .62, .78].map((t, i) => { const x = eb[0] + (wb[0] - eb[0]) * t, y = eb[1] + (wb[1] - eb[1]) * t + [-12, 8, -8, 12][i]; return `M${f(x)} ${f(y)} l-11 5`; }).join('');
  s += `<g data-tap="shake411" data-px="600" data-py="470">${rct(400, 478, 400, 190, 'transparent', 0, 'none')}`;
  s += `<g class="handB411">${fore(eb, wb, bw, CUTTER_BIG.skin)}${pth(hairs, 'none', 2.2, 'rgba(150,70,20,.6)')}${hand(wb, -1, CUTTER_BIG.skin, 'palm')}${ln(wb[0] + (eb[0] - wb[0]) * .22, wb[1] + (eb[1] - wb[1]) * .22, wb[0] + 10, wb[1] - 4, CUTTER_BIG.skin, bw * .78)}</g>`;
  s += `<g class="handA411">${fore(ea, wa, pw, PRINCE.shirt)}${hand(wa, 1, PRINCE.skin, 'palm')}${cuff}</g>`;
  s += `<g class="over411"><g class="handB411">${hand(wb, -1, CUTTER_BIG.skin, 'fingers')}</g></g></g>`;
  return s;
}
function tapShake411(c) {
  c.once(c.pg, 'shaking411', 2800);
  c.pop(600, 730, 'deal!', 48, 600);
}
function tapNod411(c) {
  c.once(c.el, 'nodding411', 2600);
  c.once(c.el, 'cheer', 2600);
  c.pop(600, 300, 'yes… yes!', 36, 200);
}
function tapMill411(c) {
  c.once(c.pg, 'gusting48', 3000);
  c.pop(414, 236, 'whoooosh!', 38);
}

// Page 11, beside the words: every part of a log. One log, end on, marked out
// for sawing: the heart in the middle boxed into a square post, boards from
// all round it, the curved slabs outside for firewood, and the bark for chips.
// Every saw cut makes sawdust, and that is bedding for the hens. Each has its
// coin beside it: never sell a tree for less than it's worth.
function dv4LogEnd(R) {
  // the log lying away from us, end on, its middle at 0,0: bark R deep
  const W = R - 9, c = 58, h = 24, t = 17;
  // its far end, and the side of the log between, as a short cylinder
  const dx = R * .24, dy = -R * .15, L = Math.hypot(dx, dy), nx = -dy / L * R, ny = dx / L * R;
  let s = circ(dx, dy, R, '#5e4028', 2.8, INK) + pth(`M${f(nx)} ${f(ny)} L${f(dx + nx)} ${f(dy + ny)} L${f(dx - nx)} ${f(dy - ny)} L${f(-nx)} ${f(-ny)}Z`, '#5e4028', 0, 'none');
  s += pth(`M${f(dx - nx * .2)} ${f(dy - ny * .2 - R * .55)} l-${f(dx)} ${f(-dy)} M${f(dx + nx * .5)} ${f(dy + ny * .5)} l-${f(dx)} ${f(-dy)}`, 'none', 1.6, '#3e2817');
  s += circ(0, 0, R, '#7a5634', 2.8, INK);
  for (const a of [10, 52, 96, 140, 186, 232, 276, 320]) { const q = a * Math.PI / 180; s += ln(Math.cos(q) * (W + 2), Math.sin(q) * (W + 2), Math.cos(q + .1) * (R - 2), Math.sin(q + .1) * (R - 2), '#4a2e18', 1.6); }
  // the wood: pale outside, darker heart, and its rings
  s += circ(0, 0, W, '#efd29c', 2, SEPIA);
  for (let r = 14; r < W; r += 11) s += circ(0, 0, r, 'none', 1.1, '#c79a5c', { opacity: .7 });
  // the four curved slabs outside the square, shaded: they go for firewood
  s += `<clipPath id="dv4slab"><circle r="${W}"/></clipPath>` + g('', pth(`M${-W} ${-W} H${W} V${W} H${-W}Z M${-c} ${-c} V${c} H${c} V${-c}Z`, '#dca668', 0, 'none', { 'fill-rule': 'evenodd' }) + pth(`M${-W} ${-W} H${W} V${W} H${-W}Z M${-c} ${-c} V${c} H${c} V${-c}Z`, 'url(#hatch)', 0, 'none', { 'fill-rule': 'evenodd', opacity: .45 }), { 'clip-path': 'url(#dv4slab)' });
  // the heart, boxed into a square post
  s += rct(-h, -h, h * 2, h * 2, '#c98d4e', 0, 'none') + circ(0, 0, 3, '#7a4a22', 0, 'none');
  // the saw lines, all chalked on
  const cut = { 'stroke-dasharray': '7 5' };
  let d = `M${-c} ${-c} H${c} V${c} H${-c}Z M${-h} ${-h} H${h} V${h} H${-h}Z`;
  d += ` M${-c} ${-c + t} H${c} M${-c} ${c - t} H${c} M${-c} ${-h} H${c} M${-c} ${h} H${c} M${-c + t} ${-h} V${h} M${c - t} ${-h} V${h}`;
  return s + pth(d, 'none', 4.6, '#fff8e6', { 'stroke-linejoin': 'miter' }) + pth(d, 'none', 2.4, '#6b2a1e', Object.assign({ 'stroke-linejoin': 'miter' }, cut));
}
// A heap of wood chips, its middle at 0 on the ground, w wide.
function dv4Chips(w, seed) {
  const r = rng(seed);
  let s = pth(`M${-w / 2} 0 Q${-w * .3} ${-w * .36} 0 ${-w * .4} Q${w * .3} ${-w * .36} ${w / 2} 0Z`, '#a7774a', 2.2, SEPIA);
  for (let i = 0; i < 26; i++) {
    const u = r() * 2 - 1, x = u * w * .42, top = -w * .38 * (1 - u * u), y = top * (.15 + r() * .75);
    s += g(`translate(${f(x)},${f(y)}) rotate(${f(r() * 180)})`, rct(-5, -2.2, 10, 4.4, ['#d9a868', '#7a5634', '#c48a4e'][i % 3], 1, SEPIA));
  }
  return s;
}
// One sawn fence post, square, with a point to drive in: its foot at 0,0.
function dv4Post(h) {
  let s = pth(`M-15 ${-h} L15 ${-h} L15 -18 L0 0 L-15 -18Z`, '#c98d4e', 2.4, SEPIA);
  s += pth(`M15 ${-h} L22 ${-h - 6} L22 -22 L15 -18Z`, '#a5703a', 2.2, SEPIA) + pth(`M-15 ${-h} L-8 ${-h - 6} L22 ${-h - 6} L15 ${-h}Z`, '#e0ae6e', 2.2, SEPIA);
  for (const x of [-7, 2, 9]) s += pth(`M${x} ${-h + 10} Q${x + 3} ${f(-h / 2)} ${x} -20`, 'none', 1.2, 'rgba(90,50,20,.55)');
  return s;
}
function dv4LogParts() {
  let s = vigSheet('Every Part of a Log', 4111, 30);
  const X = 300, Y = 252, R = 98, lead = (x0, y0, x1, y1) => pth(`M${x0} ${y0} L${x1} ${y1}`, 'none', 2, SEPIA) + circ(x0, y0, 4.5, SEPIA, 0, 'none');
  // where each part goes, drawn first so the log sits over the lines' ends
  s += lead(X - 30, Y - 50, 170, 188) + lead(X, Y, 452, 176) + lead(X - 76, Y + 12, 150, 340) + lead(X + 74, Y + 64, 456, 352);
  s += g(`translate(${X},${Y})`, dv4LogEnd(R));
  // the sawdust comes from every cut
  s += lead(X + 36, Y + 58, 290, 372);
  // the line ends, marked again on top of the log
  for (const [x, y] of [[X - 30, Y - 50], [X, Y], [X - 76, Y + 12], [X + 74, Y + 64], [X + 36, Y + 58]]) s += circ(x, y, 6.5, '#6b2a1e', 2.4, '#fff8e6');
  const coin = (x, y) => marketCoin(x, y, 14, 'silver');
  // boards, top left
  s += boardHeap(40, 186, 124, 4, 15, 4112) + note(98, 222, 'boards', 25, 'middle') + coin(190, 136);
  // the heart: a post, top right
  s += ell(486, 196, 34, 6, 'rgba(70,50,20,.2)', 0, 'none') + g('translate(478,196)', dv4Post(92)) + note(492, 232, 'a post', 25, 'middle') + coin(536, 150);
  // the slabs: firewood, bottom left
  s += g('translate(46,0)', logPile(0, 404, 17, 3).replace(/#7a5230/g, '#8a6038')) + note(96, 440, 'firewood', 25, 'middle') + coin(150, 316);
  // the bark: chips for paths, bottom right
  s += g('translate(506,404)', dv4Chips(112, 4113)) + note(500, 440, 'chips for paths', 25, 'middle') + coin(552, 348);
  // the sawdust from every cut: bedding for the hens
  let dust = pth('M244 406 Q300 362 356 406Z', '#efd8a6', 2, SEPIA);
  const q = rng(4114); for (let i = 0; i < 30; i++) { const u = q() * 2 - 1; dust += circ(300 + u * 46, 404 - (1 - u * u) * 34 * q(), 1.6, '#b98a4a', 0, 'none'); }
  s += dust + hen(314, 400, 1.15, true) + note(300, 440, 'sawdust for bedding', 25, 'middle') + coin(234, 378);
  return s + note(300, 470, 'Use it all: one log, many coins.', 24, 'middle');
}

