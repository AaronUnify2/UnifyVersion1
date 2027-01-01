/* =====================================================================
   PAGE 9 · the cog that has hardly a tooth left in its head
   ===================================================================== */

/* ---------- the cog, and its six wobbly teeth ----------
   It stands out of doors on a post, on a wooden pin through its middle, so
   that it can turn. It had sixteen teeth. Ten have gone already; the other
   six are broken and crooked. at: where round the rim each one is (degrees, 0
   at the right); lean: how crooked it is; len: how much of it is left; to:
   where it comes to rest on the ground [x, y, which way it lies]. */
const COG_N9 = { x: 548, y: 446, R: 184 };
const TEETH_N9 = [
  { at: -157.5, lean: -14, len: 40, to: [352, 752, 190] },
  { at: -112.5, lean: 16, len: 34, to: [504, 744, 12] },
  { at: -45, lean: -12, len: 42, to: [704, 740, -10] },
  { at: 0, lean: 18, len: 31, to: [742, 770, 172] },
  { at: 67.5, lean: -16, len: 37, to: [616, 772, 8] },
  { at: 135, lean: 12, len: 33, to: [428, 776, -14] }
];
// Which one goes first, second, and so on.
const LOSE_ORDER_N9 = [2, 0, 3, 5, 1, 4];
// One broken tooth, pointing along +x, its root at 0,0: split, with a
// splintery end.
function brokenToothN9(len, k) {
  const z = [[0, -12, 3, -9, 5, -14], [-4, 5, -10, 2, -7, 4], [4, -6, 7, -12, 0, -9]][k % 3];
  const end = z.map((v, i) => `L${f(len + v)} ${f(-15 + i * 6)}`).join(' ');
  return pth(`M-14 -14 L0 -20 L${len - 2} -17 ${end} L${len - 2} 17 L0 20 L-14 14Z`, COG_OLD4, 2.6) +
    pth(`M${len - 2} -17 ${end} L${len - 2} 17 L${len - 15} 15 L${len - 9} 4 L${len - 17} -3 L${len - 10} -11Z`, '#f4dfae', 1.5, '#b98a4a') +
    pth(`M2 -6 h${len - 22} M1 9 h${len - 20}`, 'none', 1.5, 'rgba(90,50,20,.55)') + pth(`M4 2 l8 -5 l6 6 l8 -4`, 'none', 2, INK);
}
// Where a tooth sits while it is still in the rim: [x, y, angle].
function toothHomeN9(t) {
  const a = t.at * Math.PI / 180;
  return [COG_N9.x + Math.cos(a) * (COG_N9.R - 2), COG_N9.y + Math.sin(a) * (COG_N9.R - 2), t.at + t.lean];
}
const placeN9 = ([x, y, a]) => `translate(${f(x)},${f(y)}) rotate(${f(a)})`;
// The wheel without any teeth at all: the same wheel as greatCog4(), its teeth
// taken away, with a pale scar at each place where one used to be.
function baldCogN9(R) {
  let teeth = '', scars = '';
  for (let i = 0; i < 16; i++) { teeth += g(`rotate(${f(i * 22.5)})`, cogTooth4(164, COG_OLD4)); scars += g(`rotate(${f(i * 22.5)})`, pth('M163 -14 L155 -12 L158 -5 L153 1 L157 7 L154 13 L163 14Z', '#f4dfae', 1.3, '#b98a4a')); }
  const crack = pth('M159 30 L148 34 L138 22 L124 30 L110 22', 'none', 3, INK) + g('rotate(200)', pth('M163 8 L150 2 L140 12 L128 4', 'none', 2.6, INK));
  // the pin it turns on
  const pin = circ(0, 0, 13, '#9a7146', 2.4) + circ(0, 0, 6, 'none', 1.3, '#5f3d22');
  return g(`scale(${f(R / 164 * 1000) / 1000})`, greatCog4(164).slice(teeth.length) + scars + crack + pin);
}

/* ---------- the foreman's sign ----------
   “a whole pile, one coin!”, its middle at 0,0. Somebody has taken an
   enormous bite out of one corner. Nobody mentions it. */
function bittenSignN9() {
  const w = 130, h = 70, B = 84, n = 3;
  const at = i => { const a = Math.PI - i / n * Math.PI / 2; return [w + Math.cos(a) * B, -h + Math.sin(a) * B]; };
  // the marks of the teeth: one wide scoop for each
  let bite = '';
  for (let i = 1; i <= n; i++) { const a = Math.PI - (i - .5) / n * Math.PI / 2, [x, y] = at(i); bite += ` Q${f(w + Math.cos(a) * (B + 28))} ${f(-h + Math.sin(a) * (B + 28))} ${f(x)} ${f(y)}`; }
  const [x0, y0] = at(0);
  const edge = `M${-w + 5} ${-h} L${f(x0)} ${f(y0)}${bite} L${w} ${h - 5} Q${w} ${h} ${w - 5} ${h} L${-w + 5} ${h} Q${-w} ${h} ${-w} ${h - 5} L${-w} ${-h + 5} Q${-w} ${-h} ${-w + 5} ${-h}Z`;
  let s = pth(edge, '#ecd9ae', 0, 'none');
  s += pth(`M${-w + 10} ${-h + 20} q60 -6 110 0 M${-w + 12} ${h - 10} q90 -7 180 1`, 'none', 1.3, '#c9b184');
  // fresh, pale wood all along the bite
  s += `<clipPath id="biteN9"><path d="${edge}"/></clipPath><g clip-path="url(#biteN9)">${pth(`M${f(x0)} ${f(y0)}${bite}`, 'none', 17, '#fffaf0', { 'stroke-linecap': 'butt' })}</g>` + pth(edge, 'none', 2.8);
  s += note(-42, -18, 'a whole pile,', 28, 'middle') + note(-46, 22, 'one coin!', 28, 'middle') + marketCoin(50, 22, 18, 'silver');
  return s;
}

/* ---------- page 9 ---------- */
// Page 9: “The cogs are broken,” said the woodcutters, “and we haven’t a
// single coin to mend them. Our foreman sells all our wood for next to
// nothing.” We have come in close, and are looking past the prince's shoulder
// at the great cog, on its post in front of the mill. There are only six teeth
// left in it, all of them broken. The biggest woodcutter pulls out an empty
// pocket, with one hand on the shoulder of the youngest, who is holding the
// foreman's sign. Tap the cog and a tooth drops out, plink; when the last one
// has gone the cog turns round once, sadly, and all the teeth hop back. Tap
// the moth and it flutters out and home again; tap the sign and it rocks.
function p4PageN9() {
  const { x: cx, y: cy, R } = COG_N9;
  let s = middaySky('skyN9', 560);
  s += cloud(150, 96, 130) + cloud(1070, 80, 110);
  s += bareMountain(60, 640, 1100, 400, { track: false });
  s += pth('M-10 590 C160 576 300 584 420 574 C700 552 980 540 1210 528 L1210 810 L-10 810Z', '#cdb483', 2.4, '#9a7f4e');
  for (const [x, y, w] of [[40, 622, 14], [330, 616, 12], [352, 650, 15]]) s += stump(x, y, w);
  // the mill, from close up, with nothing in its doorway but the bare shaft
  s += g('translate(640,690) scale(1.84)', fineLines(windmillMill({ gust: true, nocog: true }), .66));
  s += pth('M-10 688 C200 678 480 690 700 686 C900 682 1060 680 1210 672 L1210 810 L-10 810Z', '#dcc797', 2.4, '#a98c58');
  s += sawdust4(970, 706, 52) + sawdust4(300, 712, 40);
  // the post, on two crossed feet
  s += ell(cx, 728, 150, 13, 'rgba(70,50,20,.26)', 0, 'none');
  s += timber(cx - 128, 704, 256, 24, '#8a6a48') + timber(cx - 21, 214, 42, 500, '#9a7a54') + pth(`M${cx - 21} 214 l8 -11 h26 l8 11`, '#b2905f', 2.4);
  for (const k of [-1, 1]) s += pth(`M${cx + k * 20} 640 L${cx + k * 92} 704 L${cx + k * 64} 704 L${cx + k * 20} 664Z`, '#8a6a48', 2.4);
  // three teeth that came out before we got here
  s += fallenTooth4(466, 718, 24, .85) + fallenTooth4(634, 716, -160, .85) + fallenTooth4(772, 704, 64, .8);
  // the cog and its last six teeth
  s += `<g data-tap="toothN9" data-px="${cx}" data-py="200">${circ(cx, cy, R + 44, 'transparent', 0, 'none')}`;
  s += TEETH_N9.map((t, i) => `<g class="toothShadeN9" opacity="0">${ell(t.to[0] + (Math.abs(t.to[2]) > 90 ? -16 : 16), t.to[1] + 19, 36, 6, 'rgba(70,50,20,.26)', 0, 'none')}</g>`).join('');
  const teeth = TEETH_N9.map((t, i) => `<g class="toothN9" transform="${placeN9(toothHomeN9(t))}">${brokenToothN9(t.len, i)}</g>`).join('');
  s += g(`translate(${cx},${cy})`, `<g class="wheelN9">${baldCogN9(R)}</g>`) + teeth + '</g>';

  // the biggest woodcutter, pulling out one of his pockets
  const bX = 1054, bY = 778, bK = 2.05, wide = 1.1, K = bK * wide, big = Object.assign({}, CUTTER_BIG, { front: (G, o) => emptyPocket4(G, -1) + CUTTER_BIG.front(G, o) });
  const inBig = (x, y) => [(x - bX) / K, (y - bY) / bK], pinch = [1160, 634], onYoung = [930, 470];
  EXTRA_POSES.pocketN9 = () => [inBig(1188, 500), inBig(...pinch)];
  EXTRA_POSES.comfortN9 = () => [inBig(928, 400), inBig(...onYoung)];
  s += ell(bX, bY + 2, 116, 13, 'rgba(70,50,20,.24)', 0, 'none');
  s += `<g class="facesN9">${g(`translate(${bX},${bY}) scale(${f(K * 100) / 100},${bK})`, fineLines(person(big, { arms: { L: 'comfortN9', R: 'pocketN9' }, face: { eyes: 'open', look: -1, brows: 'worried', mouth: 'say' }, altFace: { eyes: 'closed', brows: 'worried', mouth: 'frown' } }), .68))}</g>`;
  // the lining of that pocket, pulled right out, with his hand on the end of it
  s += pth(`M1088 564 C1094 596 1124 624 ${pinch[0] - 8} ${pinch[1] + 9} L${pinch[0] - 2} ${pinch[1] - 9} C1140 608 1124 592 1119 561 Q1104 571 1088 564Z`, '#f6efdc', 1.9) + pth('M1099 574 C1106 598 1122 614 1142 628 M1111 572 C1116 592 1128 606 1146 619', 'none', 1.3, '#b3a37e') + pth('M1083 562 Q1103 573 1124 558', 'none', 3);
  s += circ(pinch[0] + 4, pinch[1], 15, CUTTER_BIG.skin, 1.7);
  for (let i = 0; i < 4; i++) s += limb(`M${pinch[0] + 4} ${pinch[1] - 11 + i * 7} L${pinch[0] - 15 + Math.abs(i - 1.5) * 2} ${pinch[1] - 10 + i * 7}`, 5, CUTTER_BIG.skin);

  // the youngest, holding up the foreman's sign
  const yX = 868, yY = 790, yK = 1.95, sign = [862, 578], inYoung = (x, y) => [(x - yX) / yK, (y - yY) / yK];
  const hL = [sign[0] - 132, sign[1] + 48], hR = [sign[0] + 132, sign[1] + 38];
  EXTRA_POSES.signLN9 = () => [inYoung(756, 552), inYoung(...hL)];
  EXTRA_POSES.signRN9 = () => [inYoung(978, 552), inYoung(...hR)];
  s += ell(yX, yY + 2, 92, 12, 'rgba(70,50,20,.24)', 0, 'none');
  s += `<g class="facesN9">${g(`translate(${yX},${yY}) scale(${yK})`, fineLines(person(penniless4(CUTTER_YOUNG), { arms: { L: 'signLN9', R: 'signRN9' }, face: { eyes: 'open', look: -1, brows: 'worried', mouth: 'frown' }, altFace: { eyes: 'closed', brows: 'worried', mouth: 'small' } }), .68))}</g>`;
  // the biggest one's hand on his shoulder
  for (let i = 0; i < 4; i++) s += limb(`M${onYoung[0] - 2 - i * 1} ${onYoung[1] - 10 + i * 8} L${onYoung[0] - 24 + i * 2} ${onYoung[1] - 2 + i * 8}`, 7, CUTTER_BIG.skin);
  s += `<g data-tap="signN9" data-px="${sign[0]}" data-py="480">${g(`translate(${sign})`, `<g class="signN9">${fineLines(bittenSignN9(), .9)}${rimFingers4(hL[0] - sign[0], hL[1] - sign[1], 0, 40, CUTTER_YOUNG.skin, 10)}${rimFingers4(hR[0] - sign[0], hR[1] - sign[1], 0, 40, CUTTER_YOUNG.skin, 10)}</g>`)}</g>`;

  // the moth, asleep on his other pocket
  s += `<g data-tap="mothN9" data-px="1030" data-py="500">${rct(982, 536, 96, 96, 'transparent', 0, 'none')}${g('translate(1030,590)', `<g class="mothN9">${g('rotate(-18) scale(1.25)', moth4())}</g>`)}</g>`;

  // the prince, near us, from behind
  s += g('translate(158,908) scale(2.36)', fineLines(princeBack4({ L: [[-50, -140], [-56, -96]], R: [[52, -144], [66, -174]] }, false), .7));
  return s;
}

// Each tap: the next tooth wobbles, drops out, bounces twice and lies still.
// After the last one, the cog, quite smooth, turns round once and stops with a
// sad little rock to and fro; then the teeth hop back in, one after another.
function tapToothN9(c) {
  const pg = c.pg;
  if (pg.endingN9) return;
  const n = pg.goneN9 || 0, i = LOSE_ORDER_N9[n], t = TEETH_N9[i], home = toothHomeN9(t), last = n === TEETH_N9.length - 1;
  const el = pg.querySelectorAll('.pic .toothN9')[i], shade = pg.querySelectorAll('.pic .toothShadeN9')[i];
  pg.goneN9 = n + 1;
  if (last) pg.endingN9 = true;
  const out = [home[0] + Math.cos(t.at * Math.PI / 180) * 16, home[1] + Math.sin(t.at * Math.PI / 180) * 16], [X, Y, turn] = t.to;
  // how long it takes to fall that far, and then two bounces
  const pull = 170, fall = Math.sqrt((Y - out[1]) / 1500) * 1000, up = 300, hop = 180, all = pull + fall + up + hop;
  c.later(() => {
    c.pop(Math.max(150, X), Y - 56 - (n % 2) * 36, ['plink!', 'plonk!', 'plink!', 'plunk!', 'plink!', '…plink.'][n], 38);
    pg.querySelectorAll('.pic .facesN9').forEach(e => c.once(e, 'winceN9', 420));
  }, pull + fall);
  const spin = turn - home[2];
  playN00(c, all, ms => {
    if (ms < pull) { const u = ms / pull; el.setAttribute('transform', placeN9([home[0] + (out[0] - home[0]) * u, home[1] + (out[1] - home[1]) * u, home[2] + 9 * Math.sin(u * Math.PI * 3)])); return; }
    const w = ms - pull, u = Math.min(1, w / (all - pull)), x = out[0] + (X - out[0]) * (1 - (1 - u) ** 1.5);
    let y = Y;
    if (w < fall) y = out[1] + (Y - out[1]) * (w / fall) ** 2;
    else if (w < fall + up) { const v = (w - fall) / up; y = Y - 4 * 62 * v * (1 - v); }
    else if (ms < all) { const v = (w - fall - up) / hop; y = Y - 4 * 17 * v * (1 - v); }
    el.setAttribute('transform', placeN9([x, y, home[2] + spin * u]));
    shade.setAttribute('opacity', w < fall ? 0 : 1);
  }, all, () => { if (last) sadSpinN9(c); });
}
function sadSpinN9(c) {
  const pg = c.pg, wheel = pg.querySelector('.pic .wheelN9'), teeth = pg.querySelectorAll('.pic .toothN9'), shades = pg.querySelectorAll('.pic .toothShadeN9');
  c.pop(COG_N9.x, 190, 'creeeeak…', 46, 250);
  playN00(c, 2300, t => {
    const a = t < 300 ? 0 : t < 1750 ? 372 * (1 - (1 - (t - 300) / 1450) ** 2.2) : 360 + 12 * Math.cos((t - 1750) / 550 * Math.PI * 1.5) * (1 - (t - 1750) / 550);
    wheel.setAttribute('transform', `rotate(${f(a % 360)})`);
  }, 2300, () => {
    c.pop(COG_N9.x, 190, 'hup, hup, hup!', 40);
    playN00(c, 1500, t => teeth.forEach((el, i) => {
      const k = TEETH_N9[i], a = k.to, b = toothHomeN9(k), u = slideN00(t, i * 170, i * 170 + 560), high = Math.max(70, 150 - Math.abs(b[1] - a[1]) * .2);
      el.setAttribute('transform', placeN9([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - 4 * high * u * (1 - u), a[2] + (b[2] - a[2]) * u]));
      shades[i].setAttribute('opacity', u > .05 ? 0 : 1);
    }), 1500, () => { pg.goneN9 = 0; pg.endingN9 = false; });
  });
}
function tapMothN9(c) {
  if (c.el.classList.contains('flutteringN9')) return;
  c.once(c.el, 'flutteringN9', 3600);
  c.pop(880, 290, 'flutter, flutter', 30, 500);
}
function tapSignN9(c) {
  c.once(c.el, 'rockingN9', 1500);
  c.sparks(944, 556, 7, ['#f1e2bf', '#fffaf0', '#d9bf88'], 60);
  c.pop(790, 486, 'creak, creak', 32);
}
