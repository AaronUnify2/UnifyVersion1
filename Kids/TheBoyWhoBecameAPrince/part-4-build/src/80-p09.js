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

/* ---------- the money tin ----------
   Held upside down, and there is nothing in it. Its label is upside down too.
   0,0 is the middle of it, and its open end is at the bottom. */
const TIN_N9 = { x: 868, y: 590, w: 76, h: 56 };
function moneyTinN9() {
  const { w, h } = TIN_N9;
  let s = pth(`M${-w} ${-h} L${-w} ${h} A${w} 15 0 0 0 ${w} ${h} L${w} ${-h} A${w} 11 0 0 0 ${-w} ${-h}Z`, '#8fa3ad', 2.8);
  s += pth(`M${w * .5} ${-h - 8} L${w * .5} ${h + 12} A${w} 15 0 0 0 ${w - 1} ${h} L${w - 1} ${-h}Z`, 'rgba(50,70,85,.28)', 0, 'none') + pth(`M${-w + 11} ${-h + 4} V${h - 4}`, 'none', 5, 'rgba(255,255,255,.5)');
  s += pth(`M${-w} ${-h} A${w} 11 0 0 1 ${w} ${-h} A${w} 11 0 0 1 ${-w} ${-h}Z`, '#a9bac2', 2.4);
  // the label, with a coin on it, the wrong way up
  s += g('rotate(180)', pth(`M${-w + 7} -29 Q0 -39 ${w - 7} -29 V31 Q0 21 ${-w + 7} 31Z`, '#f3e6c4', 2) + `<text x="0" y="0" text-anchor="middle" font-family="${HAND}" font-style="italic" font-weight="bold" font-size="31" fill="${INK}">coins</text>` + marketCoin(0, 14, 9, 'silver'));
  // and the open end, quite dark inside
  s += ell(0, h, w, 15, '#6f828c', 2.8) + ell(0, h + .5, w - 8, 10, '#2a211b', 1.6);
  return s;
}
// What comes out of it. Each has the place where it comes out at 0,0.
function buttonN9() { return circ(0, 0, 12, '#b5392f', 2.2) + circ(0, 0, 8.4, 'none', 1.4, '#7d1f1c') + [[-3, -3], [3, -3], [-3, 3], [3, 3]].map(([x, y]) => circ(x, y, 1.5, INK, 0, 'none')).join(''); }
function spiderN9() {
  let s = '';
  for (const k of [-1, 1]) s += pth(`M${k * 7} -3 Q${k * 20} -20 ${k * 27} -4 M${k * 8} 0 Q${k * 24} -8 ${k * 30} 8 M${k * 8} 3 Q${k * 22} 4 ${k * 26} 19 M${k * 6} 6 Q${k * 15} 12 ${k * 17} 26`, 'none', 2.4);
  s += circ(0, 0, 14, '#5b4a66', 2.4) + pth('M-8 -10 q8 -4 16 0', 'none', 2, '#8d7a9a');
  for (const k of [-1, 1]) s += circ(k * 5.2, -1, 4.8, '#fff', 1.4) + circ(k * 5.2, 0, 2.1, INK, 0, 'none');
  return s + pth('M-4 7.5 Q0 11 4 7.5', 'none', 1.8);
}

/* ---------- page 9 ---------- */
// Page 9: “The cogs are broken,” said the woodcutters, “and we haven’t a
// single coin to mend them.” We have come in close, and are looking past the prince's shoulder
// at the great cog, on its post in front of the mill. There are only six teeth
// left in it, all of them broken. The biggest woodcutter pulls out an empty
// pocket, with one hand on the shoulder of the youngest, who is holding their
// money tin upside down. Tap the cog and a tooth drops out, plink; when the last one
// has gone the cog turns round once, sadly, and all the teeth hop back. Tap
// the moth and it flutters out and home again; tap the tin and he shakes it,
// and out comes an old leaf; then a button; then a spider, who waves.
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

  // the youngest, holding their money tin upside down
  const yX = 868, yY = 790, yK = 1.95, T = TIN_N9, inYoung = (x, y) => [(x - yX) / yK, (y - yY) / yK];
  const hL = [T.x - T.w - 5, T.y + 4], hR = [T.x + T.w + 5, T.y + 4];
  EXTRA_POSES.tinLN9 = () => [inYoung(770, 566), inYoung(...hL)];
  EXTRA_POSES.tinRN9 = () => [inYoung(966, 566), inYoung(...hR)];
  s += ell(yX, yY + 2, 92, 12, 'rgba(70,50,20,.24)', 0, 'none');
  s += `<g class="facesN9">${g(`translate(${yX},${yY}) scale(${yK})`, fineLines(person(penniless4(CUTTER_YOUNG), { arms: { L: 'tinLN9', R: 'tinRN9' }, face: { eyes: 'open', look: -1, brows: 'worried', mouth: 'frown' }, altFace: { eyes: 'closed', brows: 'worried', mouth: 'small' } }), .68))}</g>`;
  // the biggest one's hand on his shoulder
  for (let i = 0; i < 4; i++) s += limb(`M${onYoung[0] - 2 - i * 1} ${onYoung[1] - 10 + i * 8} L${onYoung[0] - 24 + i * 2} ${onYoung[1] - 2 + i * 8}`, 7, CUTTER_BIG.skin);
  s += `<g data-tap="tinN9" data-px="${T.x}" data-py="480">${rct(T.x - 100, T.y - 78, 200, 156, 'transparent', 0, 'none')}${g(`translate(${T.x},${T.y})`, `<g class="tinN9">${fineLines(moneyTinN9(), .9)}${rimFingers4(-T.w - 6, 4, 0, 4, CUTTER_YOUNG.skin, 10)}${rimFingers4(T.w + 6, 4, 0, 4, CUTTER_YOUNG.skin, 10)}</g>`)}`;
  s += `<g transform="translate(${T.x},${T.y + T.h + 4})"><g class="outN9" data-out="leaf" opacity="0">${g('scale(2.1)', autumnLeaf('#b8662a'))}</g><g class="outN9" data-out="button" opacity="0">${g('scale(1.35)', buttonN9())}</g><g class="outN9" data-out="thread" opacity="0">${ln(0, 0, 0, 100, '#fffdf4', 4) + ln(0, 0, 0, 100, '#6f6a60', 1.8)}</g><g class="outN9" data-out="spider" opacity="0">${g('scale(1.3)', spiderN9())}</g></g></g>`;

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
// Shake, shake, shake: and each time something different comes out, and it is
// never a coin. A dry leaf, which the wind takes; then a button, which
// bounces and rolls away; then a spider on her thread, who looks at us, and
// goes home again.
function tapTinN9(c) {
  const pg = c.pg;
  if (pg.tinBusyN9) return;
  pg.tinBusyN9 = true;
  const n = pg.tinN9 = ((pg.tinN9 ?? -1) + 1) % 3, tin = pg.querySelector('.pic .tinN9'), out = k => pg.querySelector(`.pic .outN9[data-out="${k}"]`);
  const SHAKE = 750, ms = [2900, 2500, 3900][n], ground = 128;
  c.pop(796, 322, 'shake, shake!', 40);
  c.later(() => c.pop([716, 690, 706][n], [740, 748, 740][n], ['…a leaf.', 'plink! A button.', '…oh! Hello.'][n], 38), SHAKE + [500, 380, 700][n]);
  playN00(c, ms, t => {
    const over = t >= ms, shake = t < SHAKE ? Math.sin(t / 26) * (1 - t / SHAKE * .4) : 0, u = Math.max(0, (t - SHAKE) / (ms - SHAKE));
    tin.setAttribute('transform', over || !shake ? '' : `translate(0,${f(shake * 9)}) rotate(${f(Math.sin(t / 41) * 4)})`);
    const put = (k, show, d) => { const e = out(k); e.setAttribute('opacity', over || !show ? 0 : show); e.setAttribute('transform', d); };
    if (n === 0) put('leaf', t < SHAKE ? 0 : u > .8 ? f((1 - u) * 5) : 1, `translate(${f(Math.sin(u * 11) * 34 * (1 - u) - 420 * Math.max(0, u - .55) ** 1.4)},${f(Math.min(1, u / .6) * 116 - Math.max(0, u - .6) * 90)}) rotate(${f(u * 300)})`);
    if (n === 1) {
      // falls, bounces twice, and rolls off behind the biggest woodcutter's shoes
      const w = t - SHAKE, h = w < 380 ? (w / 380) ** 2 : w < 680 ? 1 - .42 * (1 - ((w - 530) / 150) ** 2) : w < 860 ? 1 - .14 * (1 - ((w - 770) / 90) ** 2) : 1, x = 130 * Math.max(0, w - 200) / 1500;
      put('button', w < 0 ? 0 : w > 1500 ? f(Math.max(0, 1 - (w - 1500) / 240)) : 1, `translate(${f(x)},${f(ground * h)}) rotate(${f(x * 4.6)})`);
    }
    if (n === 2) {
      // down, a look round, and up again
      const w = t - SHAKE, d = throughN00(w, [[0, 0], [650, 96], [850, 84], [1000, 92], [2100, 92], [3000, 0]]), sway = Math.sin(w / 190) * 7 * Math.min(1, d / 90);
      put('thread', w > 0 && d > 1 ? 1 : 0, `rotate(${f(-sway * .55)}) scale(1,${f(d) / 100})`);
      put('spider', w > 0 && d > 1 ? f(Math.min(1, d / 14)) : 0, `rotate(${f(-sway * .55)}) translate(0,${f(d)}) rotate(${w > 1000 && w < 2100 ? f(Math.sin(w / 70) * 13) : 0})`);
    }
  }, [SHAKE + 900, SHAKE + 900, SHAKE + 1400][n], () => { pg.tinBusyN9 = false; });
}
