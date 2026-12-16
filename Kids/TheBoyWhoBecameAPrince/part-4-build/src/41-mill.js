/* =====================================================================
   THE WINDMILL · page 9, the broken cog
   ===================================================================== */

/* ---------- the great cog ----------
   The same cog as in the second pictures, but as big as a cartwheel and seen
   from close up: 16 stout oak teeth, a ring, a hub and a square hole for the
   shaft. o.gone: the teeth that have snapped off, leaving splintered stubs;
   o.loose: one that is only hanging on (drawn apart, so that it can wobble);
   o.col: the colour of the wood. Its middle is at 0,0. */
const COG_OLD4 = '#c99f63';
function cogTooth4(R, col) {
  // one tooth, pointing along +x, its root at R
  return pth(`M${R - 8} -18 L${R + 30} -13 Q${R + 34} 0 ${R + 30} 13 L${R - 8} 18Z`, col, 2.6, INK) + pth(`M${R + 2} -6 h20 M${R + 4} 5 h17`, 'none', 1.4, 'rgba(90,50,20,.55)');
}
function snappedTooth4(R, k = 0) {
  // what is left of a tooth that has gone: a stub of fresh, pale splinters
  const z = [[10, 3, 15, 5, 12, 2], [5, 13, 4, 11, 3, 9], [12, 4, 9, 2, 14, 6]][k % 3];
  let d = `M${R - 8} -18 L${R + z[0]} -17`;
  z.forEach((v, i) => { d += ` L${R + v} ${f(-15 + i * 6)}`; });
  return pth(d + ` L${R + z[2]} 17 L${R - 8} 18Z`, '#f4dfae', 2.2, INK) + pth(`M${R - 4} -9 h9 M${R - 4} -1 h7 M${R - 4} 8 h9`, 'none', 1.3, '#b98a4a');
}
function greatCog4(R, o = {}) {
  const col = o.col || COG_OLD4, gone = o.gone || [], N = 16, at = i => i * 360 / N;
  let s = '';
  for (let i = 0; i < N; i++) if (i !== o.loose) s += g(`rotate(${f(at(i))})`, gone.includes(i) ? snappedTooth4(R, i) : cogTooth4(R, col));
  if (o.loose !== undefined) s += g(`rotate(${f(at(o.loose))})`, snappedTooth4(R, 1) + `<g class="loose49">${g(`translate(5,5) rotate(17 ${R} 0)`, cogTooth4(R, col))}</g>`);
  s += circ(0, 0, R, col, 3.2, INK);
  // the rim, made of eight curved pieces pegged together
  s += pth(arcBand(R * .7, R - 2, -.6, 2.5), 'rgba(90,50,20,.16)', 0, 'none') + circ(0, 0, R * .7, 'none', 2.4, SEPIA);
  for (let i = 0; i < 8; i++) s += g(`rotate(${i * 45 + 11.25})`, ln(R * .7, 0, R - 2, 0, SEPIA, 2) + circ(R * .85, -9, 3.4, '#7a5632', 1, SEPIA) + circ(R * .85, 9, 3.4, '#7a5632', 1, SEPIA));
  // boards across the middle, with their grain
  const q = R * .7 - 2;
  for (const y of [-.62, -.2, .22, .64]) { const w = Math.sqrt(1 - y * y) * q; s += ln(-w, y * q, w, y * q, SEPIA, 1.8); }
  for (const [x, y, l] of [[-.5, -.42, .4], [.1, -.4, .5], [-.8, .02, .3], [.45, .04, .34], [-.5, .44, .36], [.2, .42, .4], [-.2, -.78, .3], [-.1, .8, .28]]) s += pth(`M${f(x * q)} ${f(y * q)} q${f(l * q * .5)} ${f(-5)} ${f(l * q)} 0`, 'none', 1.3, 'rgba(90,50,20,.5)');
  // the two cross bars, the hub with its iron band, and the hole for the shaft
  for (const a of [45, 135]) s += g(`rotate(${a})`, rct(-q + 4, -13, q * 2 - 8, 26, col, 2.2, INK) + ln(-q + 14, -4, -R * .34, -4, 'rgba(90,50,20,.5)', 1.3) + ln(R * .34, 5, q - 14, 5, 'rgba(90,50,20,.5)', 1.3) + circ(-q + 18, 0, 4, '#5f676d', 1.2) + circ(q - 18, 0, 4, '#5f676d', 1.2));
  s += circ(0, 0, R * .3, '#6d777e', 2.6) + circ(0, 0, R * .25, col, 2) + hatchFill(arcBand(R * .12, R * .25, -.6, 2.5), 'hatch', .7) + rct(-R * .11, -R * .11, R * .22, R * .22, '#2f2016', 2);
  // a crack, running in from where the teeth went
  if (gone.length) { const a = at(gone[Math.floor(gone.length / 2)]) + 6; s += g(`rotate(${f(a)})`, pth(`M${R - 1} 0 L${f(R * .9)} 7 L${f(R * .83)} -3 L${f(R * .74)} 5 L${f(R * .66)} -1`, 'none', 3, INK)); }
  return s;
}
// A tooth that has come right off, lying on the ground.
function fallenTooth4(x, y, rot, k = 1) {
  return ell(x, y + 13 * k, 34 * k, 6 * k, 'rgba(70,50,20,.26)', 0, 'none') + g(`translate(${x},${y}) rotate(${rot}) scale(${k})`, pth('M-30 -13 Q-34 0 -30 13 L14 17 L20 9 L12 5 L23 -1 L13 -6 L19 -12 L12 -18Z', COG_OLD4, 2.6) + pth('M12 -18 L19 -12 L13 -6 L23 -1 L12 5 L20 9 L14 17 L6 16 L8 4 L3 -4 L8 -17Z', '#f4dfae', 1.6, '#b98a4a') + pth('M-22 -5 h22 M-22 5 h18', 'none', 1.4, 'rgba(90,50,20,.55)'));
}

/* ---------- empty pockets ----------
   A trouser pocket pulled inside out: its pale lining hanging at the hip. */
function emptyPocket4(G, side) {
  const x = side * G.tw * .86, y = G.waistY + G.H * .05, w = G.H * .036, h = G.H * .088, o = side * G.H * .022;
  return pth(`M${f(x - w)} ${f(y)} C${f(x - w * 1.25 + o)} ${f(y + h * .6)} ${f(x - w * .9 + o)} ${f(y + h)} ${f(x + o)} ${f(y + h * 1.04)} C${f(x + w * 1.1 + o)} ${f(y + h)} ${f(x + w * 1.3 + o)} ${f(y + h * .5)} ${f(x + w)} ${f(y)} Q${f(x)} ${f(y + h * .12)} ${f(x - w)} ${f(y)}Z`, '#f6efdc', 2, INK) +
    pth(`M${f(x - w * .3)} ${f(y + h * .24)} q${f(o * .5)} ${f(h * .26)} ${f(o * .4)} ${f(h * .46)} M${f(x + w * .4)} ${f(y + h * .2)} q${f(o * .4)} ${f(h * .2)} ${f(o * .5)} ${f(h * .36)}`, 'none', 1.2, '#b3a37e') + pth(`M${f(x - w * 1.1)} ${f(y)} Q${f(x)} ${f(y + h * .14)} ${f(x + w * 1.1)} ${f(y)}`, 'none', 2.6, INK);
}
const penniless4 = sp => Object.assign({}, sp, { front: (G, o) => emptyPocket4(G, -1) + emptyPocket4(G, 1) + (sp.front ? sp.front(G, o) : '') });
// A little brown moth, its wings folded out flat.
function moth4() {
  let s = '';
  for (const k of [-1, 1]) s += `<g class="wing49">${pth(`M${k * 2} -4 C${k * 10} -18 ${k * 25} -17 ${k * 24} -6 C${k * 23} 1 ${k * 12} 3 ${k * 2} 1Z`, '#b79a74', 1.8) + pth(`M${k * 2} 1 C${k * 12} 2 ${k * 19} 7 ${k * 15} 13 C${k * 10} 17 ${k * 4} 10 ${k * 2} 5Z`, '#a3845c', 1.6) + circ(k * 15, -8, 3, '#6e5436', 0, 'none')}</g>`;
  return s + ell(0, 1, 3.4, 10, '#7a5f40', 1.6) + pth('M-1 -8 q-3 -8 -9 -9 M1 -8 q3 -8 9 -9', 'none', 1.5, INK);
}
// An empty leather purse, held upside down by its bottom: nothing falls out.
function emptyPurse4() {
  return pth('M-13 2 C-30 10 -27 42 -15 52 L15 52 C27 42 30 10 13 2 Q0 -6 -13 2Z', '#8a5a32', 2.2) + pth('M-16 52 Q-21 64 -24 70 L24 70 Q21 64 16 52Z', '#a8733f', 2) + ell(0, 70, 24, 5.5, '#3a2415', 1.8) + pth('M-17 52 Q0 57 17 52', 'none', 3, '#e3cfa0') + pth('M17 52 q10 4 9 15 M17 52 q15 1 18 12', 'none', 2, '#e3cfa0') + pth('M-14 14 q-6 12 -2 26', 'none', 1.5, 'rgba(255,255,255,.35)');
}

/* ---------- page 9 ---------- */
// The hand on the far arm's elbow, and the other up at his chin: the prince,
// thinking something through.
EXTRA_POSES.chin4 = ({ sx, sy, side, H, r, headCY }) => [[sx + side * H * .05, sy + H * .16], [side * r * .34, headCY + r * 1.06]];
EXTRA_POSES.elbow4 = ({ sx, sy, side, H }) => [[sx + side * H * .05, sy + H * .15], [-side * H * .105, sy + H * .155]];
function chinHand4(sp, side) {
  const [e, h] = armAt(sp, 'chin4', side), w = sp.H * .06, r = sp.headR, X = e[0] + (h[0] - e[0]) * .55, Y = e[1] + (h[1] - e[1]) * .55;
  let s = limb(`M${f(X)} ${f(Y)} L${f(h[0])} ${f(h[1])}`, w, sp.rolled ? sp.skin : sp.shirt);
  s += circ(h[0], h[1], w * .62, sp.skin, 2.2) + limb(`M${f(h[0] - side * 2)} ${f(h[1] - 2)} L${f(h[0] - side * r * .5)} ${f(h[1] - r * .26)}`, r * .16, sp.skin);
  return s;
}
// A hand held up and out to one side, with something hanging from it.
EXTRA_POSES.tip4 = ({ sx, sy, side, H }) => [[sx + side * H * .1, sy + H * .1], [sx + side * H * .15, sy - H * .05]];
// Four fingers curled over the rim of the cog, pointing in to its middle.
function rimFingers4(hx, hy, cx, cy, skin, w = 15) {
  const a = Math.atan2(cy - hy, cx - hx), ux = Math.cos(a), uy = Math.sin(a); let s = '';
  for (const k of [-1.5, -.5, .5, 1.5]) { const x = hx - uy * k * w * 1.02, y = hy + ux * k * w * 1.02; s += limb(`M${f(x - ux * 10)} ${f(y - uy * 10)} L${f(x + ux * (30 - Math.abs(k) * 4))} ${f(y + uy * (30 - Math.abs(k) * 4))}`, w, skin); }
  return s;
}
const COG49 = { x: 600, y: 402, R: 164 };
// Page 9: “The cogs are broken,” said the woodcutters, “and we haven’t a
// single coin to pay for new ones.” Close up, in front of the mill. The
// biggest woodcutter and the long thin one are holding up the great cog from
// inside it, as big as a cartwheel: three of its teeth have snapped clean off
// and another is hanging by a splinter. All their pockets are inside out, and
// the youngest is tipping up an empty purse. The prince looks at the cog and
// thinks. Behind them the sails are still going round and the saw is still
// not. Tap the loose tooth and it wobbles; tap the pocket and a moth flies
// out; tap the youngest and he shakes his purse.
function p4Page9() {
  const { x: cx, y: cy, R } = COG49, gy = 690;
  let s = middaySky('skyP4p9', 560);
  s += cloud(150, 96, 130) + cloud(1070, 80, 110);
  s += bareMountain(60, 640, 1100, 400, { track: false });
  s += pth('M-10 590 C160 576 300 584 420 574 C700 552 980 540 1210 528 L1210 810 L-10 810Z', '#cdb483', 2.4, '#9a7f4e');
  for (const [x, y, w] of [[40, 622, 14], [150, 606, 12], [268, 626, 14], [226, 650, 16]]) s += stump(x, y, w);
  // the mill, from close up: its doorway is dark, with nothing in it but the
  // shaft that has nothing to turn
  s += g(`translate(${cx},${gy}) scale(1.84)`, fineLines(windmillMill({ gust: true, nocog: true }), .66));
  s += pth('M-10 688 C200 678 480 690 700 686 C900 682 1060 680 1210 672 L1210 810 L-10 810Z', '#dcc797', 2.4, '#a98c58');
  s += pth('M-10 742 C260 728 420 752 640 744 C880 736 1040 748 1210 734', 'none', 2, '#b89c66');
  s += sawdust4(930, 712, 52) + sawdust4(330, 716, 40);
  // the prince, thinking
  const px = 134, py = 784, pk = 1.94;
  s += ell(px, py + 2, 104, 13, 'rgba(70,50,20,.24)', 0, 'none');
  s += g(`translate(${px},${py}) scale(${pk})`, fineLines(person(PRINCE, { arms: { L: 'elbow4', R: 'chin4' }, face: { eyes: 'open', look: 1, brows: 'puzzled', mouth: 'flat' } }) + chinHand4(PRINCE, 1), .68));
  // the youngest, tipping up the purse
  const yx = 1020, yy = 770, yk = 1.92, young = penniless4(CUTTER_YOUNG);
  s += ell(yx, yy + 2, 92, 12, 'rgba(70,50,20,.24)', 0, 'none');
  s += `<g data-tap="purse49" data-px="1090" data-py="330">${g(`translate(${yx},${yy}) scale(${yk})`, fineLines(person(young, { arms: { L: 'hip', R: 'tip4' }, held: { R: g('scale(.86)', `<g class="purse49">${emptyPurse4()}</g>`) }, face: { eyes: 'open', look: -1, brows: 'worried', mouth: 'frown' } }), .68))}</g>`;
  // the two who are holding it up, behind the cog
  const K = 2.02, men = [[CUTTER_BIG, 392, 778, -1, 1.1], [CUTTER_THIN, 812, 776, 1, 1]];
  let hands = '';
  for (const [sp, x, y, side, wide] of men) {
    const kx = K * wide, rim = (a, q = R + 12) => [cx + side * Math.cos(a * Math.PI / 180) * q, cy + Math.sin(a * Math.PI / 180) * q];
    const A = rim(24), B = rim(52), shX = x + side * sp.H * .12 * kx, shY = y - sp.H * .763 * K;
    const n = side < 0 ? 'big' : 'thin', skin = sp.skin;
    const elbow = [shX + side * 18, shY + 128];
    const loc = (P) => [(P[0] - x) / kx, (P[1] - y) / K];
    EXTRA_POSES['cogA4' + n] = () => [loc(elbow), loc(A)];
    EXTRA_POSES['cogB4' + n] = () => [loc([x - side * 96, shY + 96]), loc(B)];
    const arms = side < 0 ? { L: 'cogA4' + n, R: 'cogB4' + n } : { R: 'cogA4' + n, L: 'cogB4' + n };
    s += ell(x, y + 2, 108 * wide, 13, 'rgba(70,50,20,.24)', 0, 'none');
    s += g(`translate(${x},${y}) scale(${f(kx * 100) / 100},${K})`, fineLines(person(penniless4(sp), { arms, face: { eyes: 'open', look: -1, brows: 'worried', mouth: side < 0 ? 'small' : 'frown' } }), .68));
    // the fingers of both hands, round the front of the rim
    hands += rimFingers4(A[0], A[1], cx, cy, skin) + rimFingers4(B[0], B[1], cx, cy, skin);
  }
  // the moth that lives in the biggest one's pocket
  s += `<g data-tap="moth49" data-px="330" data-py="470">${rct(234, 466, 164, 176, 'transparent', 0, 'none')}<g class="moth49">${g('translate(304,566) rotate(-24) scale(1.3)', moth4())}</g></g>`;
  // the cog itself
  s += `<g data-tap="tooth49" data-px="600" data-py="150">${g(`translate(${cx},${cy}) rotate(-90)`, greatCog4(R, { gone: [0, 1, 15], loose: 2 }))}</g>` + hands;
  // the teeth that came off it
  s += fallenTooth4(520, 728, 24, 1.1) + fallenTooth4(640, 756, -154, 1.15) + fallenTooth4(706, 722, 70, 1);
  return s;
}
function tapTooth49(c) {
  c.once(c.el, 'wobbling49', 1500);
  c.pop(740, 150, 'creeeak…', 34);
}
function tapMoth49(c) {
  c.once(c.el, 'fluttering49', 3200);
  c.pop(214, 262, 'flutter, flutter', 30, 300);
}
function tapPurse49(c) {
  c.once(c.el, 'shaking49', 1500);
  c.pop(1080, 340, 'empty…', 34);
}
function p4Vig9() {
  return millChain4('Nothing Gets Through', 409, true);
}
