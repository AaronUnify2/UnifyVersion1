/* =====================================================================
   GRAIN GONE DAMP: the second king's lion at the cottage door
   He is much too big to come in, so he has put in his head and his two front
   paws. Tap the mice, and his eyes follow the whole line of them out and
   back. Tap him, or the damp sack, and he tries to blow the grain dry.
   (The picture is pDamp5, in 52-coins.js. Names here end in Damp5 too.)
   ===================================================================== */

// Where the middle of his head is, and how big he is.
const LION_DAMP5 = { x: 270, y: 503, k: 1.12 };
const DOOR_DAMP5 = 'M40 646 L40 262 Q270 128 500 262 L500 646Z';

// His face, as tpLionFace draws it, but his eyes can look about and he can
// blow. o.look: [x, y], how far his eyes turn; o.eyes: 'open' | 'shut';
// o.blow: his lips are pursed.
function lionFaceDamp5(o = {}) {
  let s = tpLionFace({ eyes: o.eyes || 'open' });
  const [lx, ly] = o.look || [0, 0];
  if (o.eyes !== 'shut') for (const d of [-1, 1]) {
    const x = d * 45, y = -18, id = `damp5eye${d > 0 ? 'r' : 'l'}`;
    // take out his eyes as they are, and put them back where he is looking
    s = s.replace(circ(x - d * 1, y - 1, 11, TP.weld[0], 2.4, TP.ink) + circ(x - d * 1, y - 1, 5.6, TP.ink, 0, 'none') + circ(x + 3, y - 5, 2.6, TP.snow[0], 0, 'none'), '');
    const white = `M${x - d * 20} ${y + 8} C${x - d * 14} ${y - 18} ${x + d * 14} ${y - 20} ${x + d * 21} ${y - 4} C${x + d * 14} ${y + 14} ${x - d * 8} ${y + 16} ${x - d * 20} ${y + 8}Z`;
    s += `<clipPath id="${id}"><path d="${white}"/></clipPath><g clip-path="url(#${id})">${circ(x - d + lx, y - 1 + ly, 11, TP.weld[0], 2.4, TP.ink) + circ(x - d + lx, y - 1 + ly, 5.6, TP.ink, 0, 'none') + circ(x + 3 + lx, y - 5 + ly, 2.6, TP.snow[0], 0, 'none')}</g>` + tpLine(white, 3.4);
  }
  // pursed lips in place of his smile
  if (o.blow) s = s.replace(tpLine('M0 65 C-8 78 -30 82 -44 70 M0 65 C8 78 30 82 44 70', 3.2), ell(0, 80, 13, 11, '#8c2f2a', 3.4, TP.ink) + pth('M-30 72 q-5 8 1 15 M30 72 q5 8 -1 15', 'none', 3, TP.ink));
  return s;
}
const lionAtDamp5 = (up = 0, size = 1, turn = 0) => `translate(${LION_DAMP5.x},${f(LION_DAMP5.y + up)}) rotate(${f(turn)}) scale(${f(LION_DAMP5.k * size)})`;
const LOOK_DAMP5 = [4, 3];

// The doorway: spring outside, and the lion in the way of most of it. In three
// layers, so that his face and paws come in over the doorstep.
function doorwayDamp5() {
  let out = rct(30, 130, 480, 530, 'url(#tp-linen)', 0, 'none') + tpSun(128, 262, 20);
  out += tpHills([[30, 352], [120, 334], [270, 300], [420, 330], [510, 346]], 'sage1', 'a', 0, 1701) + tpHills([[30, 470], [150, 440], [380, 440], [510, 470]], 'sage', 'b', 0, 1702);
  // the tree, in blossom
  out += tpTree(408, 364, 142, 'sage1', 'a');
  for (const [x, y] of [[374, 272], [394, 242], [422, 246], [444, 272], [400, 294], [432, 298], [408, 268]]) {
    for (let a = 0; a < 360; a += 72) out += g(`translate(${x},${y}) rotate(${a})`, ell(0, -6, 4.6, 6, '#f4d3cd', 1.8, TP.ink));
    out += circ(x, y, 3.2, TP.weld[0], 1.4, TP.ink);
  }
  out += tpSheep(94, 374, .74);
  let s = `<clipPath id="damp5dr"><path d="${DOOR_DAMP5}"/></clipPath>` + g('', out + `<g class="lionmaneDamp5" transform="${lionAtDamp5()}">${tpLionMane()}</g>`, { 'clip-path': 'url(#damp5dr)' });
  s += pth(DOOR_DAMP5, 'none', 20, TP.ink) + pth(DOOR_DAMP5, 'none', 13, TP.walnut[1]);
  // the doorstep, his paws on it, and his chin
  s += tpShape('M22 640 L518 640 L518 664 L22 664Z', 'oat1', 'c', 3.4);
  s += `<g class="lionfaceDamp5" transform="${lionAtDamp5()}">${lionFaceDamp5({ look: LOOK_DAMP5 })}</g>`;
  for (const [x, cls] of [[104, 'pawlDamp5'], [436, 'pawrDamp5']]) s += g(`translate(${x},694)`, `<g class="${cls}">${tpLionPaw(0, 146, x < 200 ? 'a' : 'b')}</g>`);
  return `<g data-tap="damp5lion" data-px="270" data-py="420">${s}</g>`;
}

// His breath: long curling lines from his lips across to the sacks. q: from 0,
// just leaving him, to 1, all gone by.
const BREATH_DAMP5 = [
  'M306 592 C400 580 430 436 530 440 C600 448 640 400 720 392 C800 384 838 420 872 392 C892 372 872 348 850 360',
  'M308 598 C400 600 440 520 540 522 C640 524 680 582 780 562 C860 546 900 590 948 560 C970 540 946 516 924 532',
  'M304 586 C410 572 440 352 550 346 C630 360 690 318 770 330 C830 340 850 320 866 300',
  'M308 606 C420 640 500 612 590 620 C690 630 760 664 860 636 C930 616 960 648 1000 620 C1018 602 996 582 976 596'
];
function breathDamp5(q) {
  let s = '';
  BREATH_DAMP5.forEach((d, i) => {
    const p = q * 1.62 - i * .06;
    if (p <= 0 || p >= 1.5) return;
    const from = Math.max(0, p - .5), long = Math.min(1, p) - from;
    if (long <= 0) return;
    const dash = { pathLength: 1, 'stroke-dasharray': `0 ${f3Damp5(from)} ${f3Damp5(long)} 2`, 'stroke-linecap': 'butt' };
    s += pth(d, 'none', 15, TP.ink, dash) + pth(d, 'none', 9, TP.snow[0], dash);
  });
  // and blossom from the tree outside, carried along with it
  for (let i = 0; i < 12; i++) {
    const p = (q - i % 4 * .09 - i * .012) / .62;
    if (p <= 0 || p >= 1) continue;
    const x = 410 + p * (380 + i * 24), y = 268 + (i * 37) % 130 * p + Math.sin(p * 7 + i) * 26 + p * p * 150;
    s += g(`translate(${f(x)},${f(y)}) rotate(${f(p * 400 + i * 50)})`, ell(0, 0, 10, 6.5, '#f4d3cd', 2.4, TP.ink));
  }
  return s;
}
const f3Damp5 = n => Math.round(n * 1000) / 1000;

// He breathes in, and blows, long and soft. The shoots lie over, a puff of
// green comes out of the sack, and up stand the shoots again, as damp as
// ever. Then there is another drip from the roof.
function blowDamp5(c) {
  const svg = c.svg, $ = q => svg.querySelector('.' + q), shoots = [...svg.querySelectorAll('.sproutDamp5')], folk = [...svg.querySelectorAll('.folkDamp5')];
  const ok = playV17(c, 5400, 1800, t => {
    const blow = t > 950 && t < 2750, size = keyV17(t, [[0, 1], [850, 1.045], [1100, 1.03], [2700, 1], [3100, 1]]), up = keyV17(t, [[0, 0], [850, -9], [1100, 4], [2700, 4], [3100, 0]]);
    const look = keyV17(t, [[0, LOOK_DAMP5], [300, [7, 0]], [2900, [7, 0]], [3500, [7, 0]], [3900, [7, -6]], [4350, [7, 1]], [4900, [7, 1]], [5300, LOOK_DAMP5]]);
    setV17($('lionmaneDamp5'), { at: lionAtDamp5(up, size) });
    setV17($('lionfaceDamp5'), { at: lionAtDamp5(up, size), html: lionFaceDamp5({ look: look.map(v => Math.round(v * 4) / 4), eyes: blow || (t > 4500 && t < 4720) ? 'shut' : 'open', blow }) });
    setV17($('breathDamp5'), { html: blow || (t > 900 && t < 3300) ? breathDamp5((t - 950) / 2200) : '' });
    // the shoots: over they go, trembling, and up again
    const lean = keyV17(t, [[1350, 0], [1700, 52], [2750, 46], [2980, -18], [3180, 9], [3380, 0]]);
    shoots.forEach((e, i) => setV17(e, { at: `rotate(${f(lean + (t > 1500 && t < 2750 ? Math.sin(t / 45 + i * 2) * 5 : 0))})` }));
    folk.forEach((e, i) => setV17(e, { at: `rotate(${f(keyV17(t, [[1100 + i * 90, 0], [1450 + i * 90, 3.5], [2600, 3], [3000, 0]]))})` }));
    // one more drip
    const fall = Math.max(0, Math.min(1, (t - 3650) / 420));
    setV17($('dropDamp5'), { op: t > 3350 && t < 4070 ? 1 : 0, at: `translate(884,${f(138 + fall * fall * 170)}) scale(${f(keyV17(t, [[3350, .2], [3650, 1]]))})` });
    setV17($('splashDamp5'), { op: t >= 4070 && t < 4400 ? 1 : 0 });
  });
  if (!ok) return;
  c.pop(600, 226, 'whoooosh…', 52, 1000);
  c.later(() => c.once(svg, 'damp5-puffing', 1900), 2500);
  c.pop(1040, 470, 'pfffff!', 44, 2750);
  c.pop(830, 250, 'drip…', 38, 4070);
}

// The mice stop dead. Then off they scamper, under his nose and away, and his
// eyes go with them; and back they creep, and so do his eyes.
function miceDamp5(c) {
  const svg = c.svg, $ = q => svg.querySelector('.' + q);
  const ok = playV17(c, 4700, 400, t => {
    const look = keyV17(t, [[0, LOOK_DAMP5], [200, [2, 7]], [900, [6, 7]], [1900, [-8, 6]], [2700, [-8, 5]], [4100, [2, 7]], [4350, [2, 7]], [4700, LOOK_DAMP5]]);
    const turn = keyV17(t, [[700, 0], [1100, -2], [1900, 4], [2700, 4], [4300, 0]]), up = keyV17(t, [[0, 0], [250, 5], [4300, 5], [4700, 0]]);
    setV17($('lionmaneDamp5'), { at: lionAtDamp5(up, 1, turn) });
    setV17($('lionfaceDamp5'), { at: lionAtDamp5(up, 1, turn), html: lionFaceDamp5({ look: look.map(v => Math.round(v * 4) / 4), eyes: t > 2420 && t < 2580 ? 'shut' : 'open' }) });
    // he lifts a paw to let them by
    setV17($('pawrDamp5'), { at: `translate(0,${f(keyV17(t, [[800, 0], [1000, -24], [1700, -24], [1950, 0]]))})` });
    setV17($('pawlDamp5'), { at: `translate(0,${f(keyV17(t, [[1100, 0], [1300, -24], [2100, -24], [2350, 0]]))})` });
  });
  if (!ok) return;
  c.once(svg, 'damp5-scamper', 4600);
  c.pop(270, 696, '…!', 46, 60);
  c.pop(300, 690, 'squeak, squeak, squeak!', 32, 1000);
}
