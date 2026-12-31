/* =====================================================================
   PART SIX, new pages (30 December 2026)
   PAGES 14 TO 16: HONEY CAKES IN THE MEADOW
   The meadow on the mountain's lowest slope, in high summer. The twelve
   flowers, growing and baked, come first, then the wicker basket, and
   then the three pages.
   ===================================================================== */

/* ---------- twelve summer flowers ----------
   Poppy, cornflower, buttercup, clover and daisy are the meadow's own
   (flowerHead6 in 12-plants.js). These seven are new, drawn the same way:
   face on, centred on (0, 0), r across from the middle. */
const FLOWERS_Petals6 = ['daisy', 'poppy', 'cornflower', 'buttercup', 'clover', 'rose', 'pansy', 'harebell', 'forget', 'edelweiss', 'foxglove', 'thistle'];
const NAMES_Petals6 = { daisy: 'daisy', poppy: 'poppy', cornflower: 'cornflower', buttercup: 'buttercup', clover: 'clover', rose: 'wild rose', pansy: 'wild pansy', harebell: 'harebell', forget: 'forget-me-not', edelweiss: 'edelweiss', foxglove: 'foxglove', thistle: 'thistle' };
function bloomPetals6(kind, r) {
  const sw = Math.max(.7, r * .05), R = v => f(v * r);
  // n copies of one petal, turned about the middle
  const ring = (n, d, off = 0) => { let s = ''; for (let i = 0; i < n; i++) s += g(`rotate(${f(off + i * 360 / n)})`, d); return s; };
  if (kind === 'rose') {
    // five heart-shaped petals, pink at the edge and pale in the middle,
    // and a ring of golden stamens
    const petal = pth(`M0 ${R(-.1)} C${R(-.34)} ${R(-.24)} ${R(-.66)} ${R(-.66)} ${R(-.4)} ${R(-.92)} C${R(-.24)} ${R(-1.06)} ${R(-.06)} ${R(-.98)} 0 ${R(-.84)} C${R(.06)} ${R(-.98)} ${R(.24)} ${R(-1.06)} ${R(.4)} ${R(-.92)} C${R(.66)} ${R(-.66)} ${R(.34)} ${R(-.24)} 0 ${R(-.1)}Z`, '#f29ab4', sw, '#a8476a') +
      pth(`M0 ${R(-.12)} C${R(-.22)} ${R(-.26)} ${R(-.3)} ${R(-.5)} ${R(-.14)} ${R(-.6)} Q0 ${R(-.52)} ${R(.14)} ${R(-.6)} C${R(.3)} ${R(-.5)} ${R(.22)} ${R(-.26)} 0 ${R(-.12)}Z`, '#fde3e8', 0, 'none');
    return ring(5, petal) + ring(15, ln(0, 0, 0, -r * .3, '#d99a1e', sw * .7) + circ(0, -r * .32, r * .045, '#f2c230', sw * .4, '#a8780a')) + circ(0, 0, r * .13, '#b8c860', sw * .7, '#7a8a30');
  }
  if (kind === 'pansy') {
    // two violet petals at the back, two pale ones at the sides, and one
    // broad yellow one below, with the whisker lines of its little face
    let s = '';
    for (const q of [-1, 1]) s += ell(q * r * .34, -r * .5, r * .4, r * .5, '#6a3fa0', sw, '#3e2166', { transform: `rotate(${q * 16} ${f(q * r * .34)} ${f(-r * .5)})` });
    for (const q of [-1, 1]) s += ell(q * r * .52, r * .06, r * .46, r * .37, '#b79be0', sw, '#5a3a8a', { transform: `rotate(${q * 14} ${f(q * r * .52)} ${f(r * .06)})` });
    s += pth(`M0 ${R(-.06)} C${R(-.5)} ${R(.1)} ${R(-.66)} ${R(.7)} ${R(-.24)} ${R(.9)} Q0 ${R(.8)} ${R(.24)} ${R(.9)} C${R(.66)} ${R(.7)} ${R(.5)} ${R(.1)} 0 ${R(-.06)}Z`, '#f7d24a', sw, '#9a6a12');
    s += pth(`M0 ${R(.1)} L0 ${R(.52)} M${R(-.07)} ${R(.12)} L${R(-.2)} ${R(.46)} M${R(.07)} ${R(.12)} L${R(.2)} ${R(.46)} M${R(-.16)} ${R(-.02)} L${R(-.46)} ${R(.04)} M${R(-.16)} ${R(.05)} L${R(-.42)} ${R(.17)} M${R(.16)} ${R(-.02)} L${R(.46)} ${R(.04)} M${R(.16)} ${R(.05)} L${R(.42)} ${R(.17)}`, 'none', sw * 1.1, '#46246e', { 'stroke-linecap': 'round' });
    return s + circ(0, r * .04, r * .1, '#e89a1e', sw * .7, '#7a4a0a');
  }
  if (kind === 'harebell') {
    // three nodding bells on thin stalks
    let s = pth(`M${R(-.16)} ${R(1)} C${R(-.2)} ${R(.3)} ${R(-.1)} ${R(-.5)} ${R(.04)} ${R(-.86)} M${R(-.1)} ${R(-.36)} Q${R(-.5)} ${R(-.7)} ${R(-.56)} ${R(-.3)} M${R(-.16)} ${R(.1)} Q${R(.3)} ${R(-.4)} ${R(.5)} ${R(-.1)} M${R(.04)} ${R(-.86)} Q${R(.3)} ${R(-1.02)} ${R(.36)} ${R(-.8)}`, 'none', sw * 1.8, '#5f8a3e', { 'stroke-linecap': 'round' });
    const bell = pth(`M${R(-.09)} 0 C${R(-.3)} ${R(.08)} ${R(-.26)} ${R(.34)} ${R(-.38)} ${R(.54)} L${R(-.2)} ${R(.48)} L${R(-.12)} ${R(.62)} L0 ${R(.5)} L${R(.12)} ${R(.62)} L${R(.2)} ${R(.48)} L${R(.38)} ${R(.54)} C${R(.26)} ${R(.34)} ${R(.3)} ${R(.08)} ${R(.09)} 0Z`, '#7d9ce6', sw, '#3a4f9a') + pth(`M${R(-.08)} ${R(.12)} Q${R(-.16)} ${R(.3)} ${R(-.16)} ${R(.44)} M${R(.08)} ${R(.12)} Q${R(.16)} ${R(.3)} ${R(.16)} ${R(.44)}`, 'none', sw * .7, '#4a62b4') + pth(`M${R(-.12)} ${R(.02)} L0 ${R(-.08)} L${R(.12)} ${R(.02)}Z`, '#5f8a3e', sw * .7, '#3f5a2a');
    return s + g(`translate(${R(-.56)},${R(-.32)}) rotate(8)`, bell) + g(`translate(${R(.36)},${R(-.82)}) rotate(-8)`, bell) + g(`translate(${R(.5)},${R(-.12)}) rotate(-6)`, bell);
  }
  if (kind === 'forget') {
    // a posy of little sky-blue flowers, each with a yellow eye
    let s = '';
    const one = ring(5, circ(0, -r * .2, r * .17, '#7fc0ee', sw, '#3a78a8')) + circ(0, 0, r * .13, '#fbf6e0', 0, 'none') + circ(0, 0, r * .09, '#f2b822', sw * .7, '#a8780a');
    for (const [x, y, a] of [[0, -.62, 0], [.6, -.2, 20], [.38, .5, 50], [-.38, .5, 10], [-.6, -.2, 40], [0, 0, 30]]) s += g(`translate(${R(x)},${R(y)}) rotate(${a})`, one);
    return s;
  }
  if (kind === 'edelweiss') {
    // a woolly white star of long and short leaves, small yellow buttons
    // in its middle
    const long = pth(`M0 0 C${R(-.22)} ${R(-.34)} ${R(-.16)} ${R(-.76)} 0 ${R(-1)} C${R(.16)} ${R(-.76)} ${R(.22)} ${R(-.34)} 0 0Z`, '#f6f4ea', sw, '#8f9078') + ln(0, -r * .3, 0, -r * .84, '#c9cbb4', sw);
    let s = ring(6, g('scale(1,.74)', long), 30) + ring(6, long);
    for (const [x, y] of [[0, 0], [.17, 0], [-.17, 0], [.085, .15], [-.085, .15], [.085, -.15], [-.085, -.15]]) s += circ(x * r, y * r, r * .1, '#e8c23a', sw * .7, '#8a6a14') + circ(x * r, y * r, r * .035, '#a87a1a', 0, 'none');
    return s;
  }
  if (kind === 'foxglove') {
    // a spire of bells, big ones at the bottom, buds at the top
    let s = ln(0, r, 0, -r * .9, '#5f8a3e', sw * 2);
    const bell = (x, y, k, a) => g(`translate(${R(x)},${R(y)}) rotate(${a}) scale(${k})`, pth(`M${R(-.1)} ${R(-.08)} C${R(-.24)} ${R(.1)} ${R(-.2)} ${R(.3)} ${R(-.27)} ${R(.46)} Q0 ${R(.62)} ${R(.27)} ${R(.46)} C${R(.2)} ${R(.3)} ${R(.24)} ${R(.1)} ${R(.1)} ${R(-.08)}Z`, '#d873b0', sw, '#8a2f6a') + ell(0, r * .46, r * .2, r * .09, '#f8dcec', sw * .7, '#8a2f6a') + circ(-r * .07, r * .45, r * .03, '#8a2f6a', 0, 'none') + circ(r * .06, r * .47, r * .03, '#8a2f6a', 0, 'none'));
    s += ell(0, -r * .94, r * .07, r * .1, '#a8c070', sw * .8, '#5f7a34') + ell(-r * .1, -r * .8, r * .08, r * .11, '#e8a8cc', sw * .8, '#8a2f6a') + ell(r * .11, -r * .72, r * .09, r * .12, '#e8a8cc', sw * .8, '#8a2f6a');
    return s + bell(-.16, -.6, .7, 26) + bell(.18, -.44, .82, -24) + bell(-.22, -.22, .94, 24) + bell(.24, 0, 1.02, -24) + bell(-.25, .26, 1.08, 22) + bell(.2, .46, 1.08, -14);
  }
  if (kind === 'thistle') {
    // a purple shaving brush in a prickly green cup
    let s = '';
    for (let i = 0; i < 13; i++) { const a = (-66 + i * 11) * Math.PI / 180, L = r * (.98 - Math.abs(i - 6) * .02); s += pth(`M${R(Math.sin(a) * .1)} ${R(.12)} L${f(Math.sin(a - .07) * L)} ${f(r * .12 - Math.cos(a - .07) * L)} L${f(Math.sin(a) * L * 1.08)} ${f(r * .12 - Math.cos(a) * L * 1.08)} L${f(Math.sin(a + .07) * L)} ${f(r * .12 - Math.cos(a + .07) * L)}Z`, i % 2 ? '#a85cc8' : '#c07fdc', sw * .7, '#6a2f88'); }
    s += pth(`M${R(-.36)} ${R(.06)} C${R(-.64)} ${R(.5)} ${R(-.4)} ${R(.94)} 0 ${R(.96)} C${R(.4)} ${R(.94)} ${R(.64)} ${R(.5)} ${R(.36)} ${R(.06)} Q0 ${R(-.1)} ${R(-.36)} ${R(.06)}Z`, '#7fa04e', sw, '#46602a');
    let d = '';
    for (const [y, n, w] of [[.2, 4, .34], [.42, 5, .44], [.64, 4, .36]]) for (let i = 0; i < n; i++) { const x = -w + i * 2 * w / (n - 1); d += `M${R(x - .1)} ${R(y + .14)} L${R(x * 1.16)} ${R(y - .08)} L${R(x + .1)} ${R(y + .14)}`; }
    return s + pth(d, 'none', sw, '#46602a');
  }
  return flowerHead6(kind, r);
}

/* ---------- the honey cakes ----------
   A cake is its flower, baked: a golden honey crust the shape of the
   petals (the flower itself, all in brown, twice, a little lower), and
   over it the same petals in soft sugar icing, with a shine of honey. */
function tintPetals6(svg, fn) {
  return svg.replace(/#([0-9a-fA-F]{6})\b/g, (m, hex) => '#' + fn([0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16))).map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join(''));
}
function cakePetals6(kind, r) {
  const b = bloomPetals6(kind, r);
  const crust = (fill, edge, sw) => b.replace(/fill="(?!none)[^"]*"/g, `fill="${fill}"`).replace(/stroke="(?!none)[^"]*"/g, `stroke="${edge}"`).replace(/stroke-width="[^"]*"/g, `stroke-width="${f(sw)}"`).replace(/ opacity="[^"]*"/g, '');
  // icing: the flower's own colours, paler and warmer, piped in honey brown
  const ice = tintPetals6(b, c => {
    const lum = (c[0] + c[1] + c[2]) / 3, k = lum < 95 ? .5 : .3, to = lum < 95 ? [150, 88, 42] : [255, 238, 200];
    return c.map((v, i) => v * (1 - k) + to[i] * k);
  });
  let s = ell(0, r * .24, r * (['foxglove', 'thistle', 'clover'].includes(kind) ? .8 : 1.02), r * .86, 'rgba(110,60,20,.22)', 0, 'none');
  s += g(`translate(0,${f(r * .2)}) scale(1.05)`, crust('#a8652a', '#7a4418', r * .13)) + g(`translate(0,${f(r * .1)}) scale(1.05)`, crust('#dc9c46', '#c07c30', r * .1)) + ice;
  // sugar, catching the light
  const q = rng(kind.length * 31 + kind.charCodeAt(0));
  let d = '';
  for (let i = 0; i < 16; i++) { const a = q() * 6.28, t = r * (.25 + q() * .5); d += `M${f(Math.cos(a) * t)} ${f(Math.sin(a) * t)}l.01 0`; }
  return s + pth(d, 'none', Math.max(1.2, r * .055), '#fffdf4', { 'stroke-linecap': 'round', opacity: .9 });
}

// A whole growing plant of any of the twelve: foot at (x, gy), h tall to
// the middle of its flower.
function plantPetals6(kind, x, gy, h, o = {}) {
  const r = o.r || h * .2, lean = (o.lean || 0) * h, hx = x + lean, hy = gy - h, w = Math.max(1.4, h * .026);
  const d = `M${f(x)} ${f(gy)} Q${f(x + lean * .2)} ${f(gy - h * .55)} ${f(hx)} ${f(hy + r * .8)}`;
  let s = pth(d, 'none', w + 1.6, '#3f5a2a') + pth(d, 'none', w, '#6f9e46');
  const leaf = (side, t, L, wide) => g(`translate(${f(x + lean * t * .5)},${f(gy - h * t)}) scale(${side},1)`, pth(`M0 0 Q${f(L * .4)} ${f(-L * wide)} ${f(L)} ${f(-L * .55)} Q${f(L * .6)} ${f(L * .1)} 0 0Z`, '#7aa650', Math.max(.8, h * .01), '#3f5a2a'));
  s += leaf(-1, .12, h * .22, .5) + leaf(1, .26, h * .2, .5) + (kind === 'rose' ? leaf(-1, .5, h * .17, .7) + leaf(1, .6, h * .15, .7) : '');
  // a small flower wants thin outlines, or it turns black
  return s + g(`translate(${f(hx)},${f(hy)})`, r < 12 ? fineLines(bloomPetals6(kind, r), .5) : bloomPetals6(kind, r));
}
// Grass and flowers scattered between y0 (far) and y1 (near), the nearer
// ones taller, up to h; clear(x, y) says where nothing may grow.
function growPetals6(seed, n, y0, y1, h, clear) {
  const r = rng(seed), list = [];
  for (let i = 0; i < n; i++) {
    const x = -20 + r() * 1240, y = y0 + Math.pow(r(), .85) * (y1 - y0);
    const v = Math.sin(x / 150 + y / 70) + Math.sin(x / 62 - y / 40) * .7;
    list.push([x, y, FLOWERS_Petals6[(Math.floor((v + 1.7) / 3.4 * 12) + (r() < .3 ? 5 : 0) + 24) % 12], r(), r()]);
  }
  return list.sort((a, b) => a[1] - b[1]).map(([x, y, kind, q, t]) => {
    const k = .3 + .7 * (y - y0) / Math.max(1, y1 - y0), hh = h * k * (.75 + q * .4);
    if (clear && clear(x, y, hh)) return '';
    return t < .55 ? grassTuft6(x, y, hh * .75, q < .5 ? '#6f9e46' : '#86b452', Math.round(x + y), '#4a6a2a') : plantPetals6(kind, x, y, hh, { lean: (q - .5) * .24 });
  }).join('');
}

/* ---------- the wicker basket ----------
   Plain willow, with two little handles at its ends. (0, 0) is the middle
   of its opening, w across the rim, h deep; open: how round the opening
   looks (how far above it we are). The back goes behind what is in it. */
function basketBackPetals6(w, open) {
  let s = '';
  for (const q of [-1, 1]) s += pth(`M${f(q * w * .47)} ${f(-w * .03)} C${f(q * w * .62)} ${f(-w * .13)} ${f(q * w * .66)} ${f(w * .04)} ${f(q * w * .5)} ${f(w * .05)}`, 'none', w * .036 + 4, '#5a3a1e') + pth(`M${f(q * w * .47)} ${f(-w * .03)} C${f(q * w * .62)} ${f(-w * .13)} ${f(q * w * .66)} ${f(w * .04)} ${f(q * w * .5)} ${f(w * .05)}`, 'none', w * .036, '#c89a5a');
  return s + ell(0, 0, w / 2, w * open / 2, '#8a5f34', w * .008 + 1, '#5a3a1e') + ell(0, w * .015, w * .46, w * open * .43, '#6a4524', 0, 'none');
}
function basketFrontPetals6(w, h, open, id) {
  const a = w / 2, b = w * open / 2, rows = 6, cols = 22;
  const body = `M${f(-a)} 0 A${f(a)} ${f(b)} 0 0 0 ${f(a)} 0 L${f(a * .86)} ${f(h * .72)} A${f(a * .86)} ${f(b * .9)} 0 0 1 ${f(-a * .86)} ${f(h * .72)}Z`;
  let s = pth(body, '#b88748', w * .008 + 1, '#5a3a1e'), weave = '';
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    // each strand goes over one stake and under the next, row about
    const t = (i + .5) / cols, th = Math.PI * (1 - t), x = Math.cos(th) * a * (1 - .14 * (j + .5) / rows), y = Math.sin(th) * b * (1 - .1 * j / rows) + h * .72 * (j + .55) / rows;
    const L = a * Math.PI / cols * (.25 + .75 * Math.sin(th)) * .98, tilt = -Math.cos(th) * open * 50;
    weave += ell(x, y, Math.max(1.4, L * .72), h * .72 / rows * .46, (i + j) % 2 ? '#d9ae6a' : '#c0904e', w * .0025 + .5, '#7a5228', { transform: `rotate(${f(tilt)} ${f(x)} ${f(y)})` });
  }
  s += `<clipPath id="${id}"><path d="${body}"/></clipPath><g clip-path="url(#${id})">${weave}</g>` + pth(body, 'none', w * .008 + 1, '#5a3a1e');
  // the plaited rim
  let rim = pth(`M${f(-a)} 0 A${f(a)} ${f(b)} 0 0 0 ${f(a)} 0`, 'none', w * .034 + 3, '#5a3a1e') + pth(`M${f(-a)} 0 A${f(a)} ${f(b)} 0 0 0 ${f(a)} 0`, 'none', w * .034, '#d2a45e'), tw = '';
  for (let i = 1; i < 30; i++) { const th = Math.PI * i / 30, x = Math.cos(th) * a, y = Math.sin(th) * b; tw += `M${f(x - w * .008)} ${f(y - w * .015)} l${f(w * .016)} ${f(w * .03)}`; }
  return s + rim + pth(tw, 'none', w * .004 + .8, '#7a5228');
}

/* ---------- page 14: Smell6 ---------- */
// One day the prince came hurrying by, with a spade in one hand and a plan in the other. Then he smelled honey cakes, and he stopped.
// He digs his heels in and leans right back, his cape still flying behind
// him, his nose up and his eyes shut. A golden ribbon of scent curls to
// his nose from the basket, where the princess kneels in the grass
// spreading a cloth. Tap the prince: he skids up again. Tap the scent: it
// curls under Boots, who floats up on it with his eyes shut.
const PRINCE_Smell6 = { x: 300, y: 716, k: 1.42 }, PRINCESS_Smell6 = { x: 1010, y: 720, k: 1.34 }, BASKET_Smell6 = { x: 752, y: 668 }, BOOTS_Smell6 = { x: 522, y: 742, k: 1.2 };
EXTRA_POSES.spadeSmell6 = ({ sx, sy, side, H }) => [[sx + side * H * .1, sy + H * .1], [sx + side * H * .22, sy + H * .02]];
EXTRA_POSES.planSmell6 = ({ sx, sy, side, H }) => [[sx + side * H * .1, sy + H * .11], [sx + side * H * .25, sy + H * .1]];
// His plan: a sheet of paper, unrolled and flapping, a wheel and a track
// drawn on it. Held at (0, 0), its top left corner.
function planSmell6() {
  let s = pth('M-6 -8 C14 -20 34 4 66 -12 L74 34 C44 50 24 26 0 40Z', '#f8efd6', 2, SEPIA);
  s += circ(24, 14, 8, 'none', 1.6, '#3f6a9a') + circ(24, 14, 2, '#3f6a9a', 0, 'none') + pth('M32 20 L60 4 M34 26 L63 10 M40 16 l5 8 M48 11 l5 8 M10 28 h8', 'none', 1.6, '#3f6a9a');
  return s + pth('M66 -12 q9 2 8 12 q-4 4 -6 2', '#e0d0a4', 1.6, SEPIA);
}
function princeSkidSmell6() {
  const sp = Object.assign({}, PRINCE, { back: null, pants: '#a3243a' }), H = sp.H, G = poseGeo6(sp), bottom = G.waistY + H * .2;
  let s = '';
  // the two legs braced out in front, heels down and toes up
  const leg = (hip, knee, heel) => limb(`M${pt(hip)} L${pt(knee)}`, 20, sp.pants) + limb(`M${pt(knee)} L${pt(heel)}`, 15, sp.socks) + g(`translate(${heel[0]},${heel[1]}) rotate(-34)`, pth('M-9 5 C-10 -8 0 -11 10 -8 C22 -6 30 -2 29 5Z', sp.shoes, 2.4));
  s += leg([-6, -76], [42, -52], [84, -8]) + leg([-22, -74], [18, -38], [50, -4]);
  // everything above, leaning back
  let up = '';
  // the cape, flying straight out behind
  up += pth(`M-26 ${f(G.shY)} C-60 ${f(G.shY - 26)} -96 ${f(G.shY + 14)} -134 ${f(G.shY - 18)} C-150 ${f(G.shY - 26)} -166 ${f(G.shY - 14)} -178 ${f(G.shY - 24)} C-172 ${f(G.shY + 12)} -178 ${f(G.shY + 44)} -160 ${f(G.shY + 74)} C-136 ${f(G.shY + 66)} -124 ${f(G.shY + 92)} -96 ${f(G.shY + 80)} C-66 ${f(G.shY + 70)} -44 ${f(G.shY + 82)} -16 ${f(G.shY + 66)} L24 ${f(G.shY)}Z`, '#a3243a', 2.5);
  up += pth(`M-178 ${f(G.shY - 22)} C-172 ${f(G.shY + 12)} -178 ${f(G.shY + 44)} -160 ${f(G.shY + 72)}`, 'none', 5, GOLD) + pth(`M-34 ${f(G.shY + 12)} C-70 ${f(G.shY)} -110 ${f(G.shY + 26)} -160 ${f(G.shY + 6)} M-30 ${f(G.shY + 38)} C-70 ${f(G.shY + 34)} -100 ${f(G.shY + 58)} -156 ${f(G.shY + 40)}`, 'none', 1.8, '#7a1a2a');
  const hands = { L: armAt6(sp, 'spadeSmell6', -1)[1], R: armAt6(sp, 'planSmell6', 1)[1] };
  const tools = g(`translate(${f(hands.L[0])},${f(hands.L[1])}) rotate(38) translate(0,14)`, spade(178)) + g(`translate(${f(hands.R[0])},${f(hands.R[1] - 8)}) rotate(-8)`, planSmell6());
  const body = person(sp, { arms: { L: 'spadeSmell6', R: 'planSmell6' }, tilt: -10, between: tools, face: { eyes: 'closed', brows: 'shock', mouth: 'smile' } });
  up += `<clipPath id="bodySmell6"><rect x="-260" y="-420" width="520" height="${f(420 + bottom + 3)}"/></clipPath><g clip-path="url(#bodySmell6)">${body}</g>`;
  return s + g('rotate(-15)', up);
}
// The princess kneeling, side on (facing right), both hands out in front,
// letting go of the cloth; as princessKneel6 draws her, with her arms
// raised and her head up.
function princessClothSmell6(face) {
  const base = princessKneel6(face), sp = PRINCESS, D = sp.shirt;
  const armFar = base.slice(base.indexOf(limb('M22 -118 L52 -80', 15, D)), base.indexOf(pth('M76 -26 L88 -34', 'none', 3, sp.trim)) + pth('M76 -26 L88 -34', 'none', 3, sp.trim).length);
  const armNear = base.slice(base.indexOf(limb('M6 -116 L34 -76', 15, D)));
  return base.replace(armFar, limb('M22 -116 L58 -92', 15, D) + limb('M58 -92 L98 -76', 13, D) + circ(102, -74, 8, sp.skin, 2.2) + pth('M90 -86 L86 -72', 'none', 3, sp.trim)).replace(armNear, limb('M6 -114 L38 -76', 15, D) + limb('M38 -76 L84 -58', 13, D) + circ(88, -56, 8, sp.skin, 2.2) + pth('M76 -68 L72 -55', 'none', 3, sp.trim)).replace('rotate(16 ', 'rotate(-4 ');
}
// Boots carried on the scent: hanging in the air, legs trailing, eyes shut.
function bootsFloatSmell6() {
  let s = g('rotate(-10)', bootsCat('held', { eyes: 'closed' }));
  for (const x of [21, 33]) s += g(`translate(${x},${x === 21 ? 24 : 19}) rotate(-6)`, rct(-6, -14, 12, 16, LEATHER.boot, 2.2) + pth('M-7 0 L7 0 Q15 2 14 8 L-7 8Z', LEATHER.boot, 2.2) + pth('M-8 -17 L8 -17 L7 -9 L-7 -9Z', LEATHER.cuff, 1.8));
  return s;
}
function pSmell6() {
  const P = PRINCE_Smell6, Q = PRINCESS_Smell6, K = BASKET_Smell6, B = BOOTS_Smell6;
  let s = `<linearGradient id="skySmell6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#69a5de"/><stop offset=".6" stop-color="#bcdcf0"/><stop offset="1" stop-color="#eef2de"/></linearGradient><linearGradient id="grassSmell6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9cc6c"/><stop offset="1" stop-color="#6fa344"/></linearGradient>`;
  s += rct(-10, -10, 1220, 820, 'url(#skySmell6)', 0, 'none') + cloud(130, 100, 130) + cloud(1080, 80, 120);
  s += mountain6('flowers', { cx: 720, by: 600, w: 1300 });
  s += pth('M-10 512 C220 462 520 500 760 484 C940 472 1080 452 1210 462 L1210 810 L-10 810Z', 'url(#grassSmell6)', 2, '#5f8a3e');
  // the meadow, growing thickest where nobody is
  s += growPetals6(6141, 210, 500, 660, 74, (x, y, h) => x > 90 && x < 1130 && y > 590);
  s += growPetals6(6142, 90, 660, 800, 88, (x, y, h) => x > 40 && x < 1150 && y < 792);
  // his skid: two furrows, and clods and grass thrown up
  s += pth(`M60 726 Q200 742 ${P.x + 74} 724 M96 742 Q240 756 ${P.x + 124} 734`, 'none', 9, '#8a6a3c', { 'stroke-linecap': 'round' }) + pth(`M60 724 Q200 739 ${P.x + 74} 721`, 'none', 2, '#5f4526');
  // the cloth, spread out on the grass, and the basket on it
  s += pth('M588 700 C640 664 700 656 760 660 C820 652 900 650 930 676 C920 716 900 742 872 762 C800 748 700 760 640 768 C600 752 580 730 588 700Z', '#f8f4e8', 2, '#a89a7c');
  s += `<clipPath id="clothSmell6"><path d="M588 700 C640 664 700 656 760 660 C820 652 900 650 930 676 C920 716 900 742 872 762 C800 748 700 760 640 768 C600 752 580 730 588 700Z"/></clipPath><g clip-path="url(#clothSmell6)">${pth('M590 712 Q760 676 940 690 M596 732 Q760 696 930 712 M610 752 Q760 720 910 738 M640 660 Q650 710 640 770 M700 650 Q712 700 706 764 M764 650 Q776 700 776 760 M828 646 Q842 700 838 760 M886 650 Q900 690 890 760', 'none', 5, 'rgba(110,150,200,.45)')}</g>`;
  s += g(`translate(${K.x},${K.y})`, ell(0, 62, 96, 12, 'rgba(60,50,20,.25)', 0, 'none') + basketBackPetals6(170, .34) + [['rose', -44, -12], ['daisy', 0, -20], ['buttercup', 44, -12], ['cornflower', -24, 6], ['poppy', 24, 6]].map(([kind, x, y]) => g(`translate(${x},${y})`, cakePetals6(kind, 21))).join('') + basketFrontPetals6(170, 66, .34, 'wickerSmell6'));
  // the princess, looking up at him, trying not to laugh
  s += ell(Q.x - 4, Q.y + 4, 120, 12, 'rgba(50,60,20,.25)', 0, 'none');
  s += g(`translate(${Q.x},${Q.y}) scale(${-Q.k},${Q.k})`, princessClothSmell6({ eyes: 'open', look: 1, brows: 'normal', mouth: 'grin' }));
  // the prince: tap him and he skids up again
  s += `<g data-tap="skidSmell6" data-px="${P.x - 40}" data-py="${P.y - 370}">${rct(P.x - 190, P.y - 330, 330, 340, 'transparent', 0, 'none')}<g class="skidSmell6">${ell(P.x + 30, P.y + 8, 110, 10, 'rgba(50,60,20,.28)', 0, 'none')}${g(`translate(${P.x},${P.y}) scale(${P.k})`, princeSkidSmell6())}` +
    // clods, torn grass and dust in front of his heels
    [[438, 716, 14], [462, 700, 9], [446, 684, 6], [420, 738, 12], [476, 724, 7]].map(([x, y, r]) => circ(x, y, r, 'rgba(240,226,190,.85)', 1.4, '#a89060')).join('') + pth('M456 672 l10 -12 M474 690 l14 -6 M440 660 l2 -14', 'none', 3, '#6f9e46', { 'stroke-linecap': 'round' }) + circ(484, 676, 4, '#7a5a34', 1, SEPIA) + circ(464, 650, 3, '#7a5a34', 1, SEPIA) + '</g></g>';
  // the scent of honey, curling from the basket over Boots to his nose
  const nose = [P.x - 66, P.y - 290], line = `M${K.x - 6} ${K.y - 34} C${K.x - 10} 560 ${K.x - 90} 590 ${K.x - 118} 540 C${K.x - 150} 470 ${K.x - 40} 440 ${K.x - 76} 390 C${K.x - 120} 330 ${K.x - 230} 400 ${K.x - 260} 450 C${K.x - 284} 480 ${K.x - 320} 440 ${K.x - 340} 392 C${K.x - 366} 330 ${f(nose[0] + 70)} 380 ${f(nose[0])} ${f(nose[1])}`;
  const scent = pth(line, 'none', 34, '#ffe9a0', { opacity: .42, 'stroke-linecap': 'round' }) + pth(line, 'none', 18, '#ffd462', { opacity: .6, 'stroke-linecap': 'round' }) + pth(line, 'none', 4, '#fffbe6', { opacity: .95, 'stroke-dasharray': '70 26', 'stroke-linecap': 'round', class: 'flowSmell6' });
  let blossoms = '';
  for (const [x, y, k] of [[694, 562, 8], [672, 432, 10], [560, 372, 8], [478, 466, 9], [402, 452, 7]]) blossoms += g(`translate(${x},${y})`, bloomPetals6('rose', k));
  s += `<g data-tap="scentSmell6" data-px="560" data-py="330">${pth(line, 'none', 74, 'transparent')}${scent + blossoms}</g>`;
  // Boots on the grass, nose up; and Boots on the breeze
  s += `<g class="sniffSmell6">${ell(B.x + 6, B.y + 2, 44, 6, 'rgba(50,60,20,.28)', 0, 'none') + g(`translate(${B.x},${B.y}) scale(${B.k})`, bootsCat('sit', { eyes: 'closed', boots: true, tilt: 12 }))}</g>`;
  s += `<g class="floatSmell6"><g class="bobSmell6">${pth(`M${B.x - 100} ${B.y - 88} q40 -30 76 0 t76 0 t70 -10`, 'none', 26, '#ffd462', { opacity: .6, 'stroke-linecap': 'round' }) + pth(`M${B.x - 100} ${B.y - 88} q40 -30 76 0 t76 0 t70 -10`, 'none', 4, '#fffbe6', { 'stroke-linecap': 'round' }) + g(`translate(${B.x},${B.y - 116}) scale(1.35)`, bootsFloatSmell6())}</g></g>`;
  // bees, on their way to have a look
  s += bees69([[860, 560, 9, 1], [676, 610, 8, 'L'], [806, 610, 7], [920, 470, 6], [1120, 560, 8, 'L']]);
  // the nearest grass and flowers
  const r = rng(6143);
  for (let i = 0; i < 34; i++) { const x = -10 + i * 37 + r() * 20; s += grassTuft6(x + 12, 812, 38 + r() * 20, i % 2 ? '#6f9e46' : '#5f9040', 6150 + i, '#3f6a2a'); if (i % 2) s += plantPetals6(FLOWERS_Petals6[(i * 5) % 12], x, 816, 50 + r() * 26, { lean: (r() - .5) * .3 }); }
  return s;
}
function tapSkidSmell6(c) {
  if (c.el.classList.contains('againSmell6')) return;
  c.once(c.el, 'againSmell6', 1700);
  c.pop(+c.el.dataset.px + 40, +c.el.dataset.py + 20, 'screeeech!', 42, 250);
}
function tapScentSmell6(c) {
  if (c.pg.classList.contains('wafting') || c.pg.classList.contains('waftSmell6')) return;
  c.once(c.pg, 'waftSmell6', 4200);
  c.pop(BOOTS_Smell6.x + 10, 640, 'mmmmm…', 38, 700);
}

// SECOND PICTURE. Twelve bees round one spoon of honey: a worker bee makes
// only about a twelfth of a teaspoon of honey in her whole life.
function vSmell6() {
  let s = vigSheet('A Spoonful of Honey', 114, 30);
  const C = [300, 252];
  // the bees, all the way round, each with the drop that is her whole life's work
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 - 90 + 15) * Math.PI / 180, x = C[0] + Math.cos(a) * 218, y = C[1] + Math.sin(a) * 124, left = x > C[0];
    const dx = C[0] + Math.cos(a) * 158, dy = C[1] + Math.sin(a) * 84;
    s += g(`translate(${f(x)},${f(y)}) scale(${left ? -1 : 1},1)`, beeStill(19));
    s += pth(`M${f(dx)} ${f(dy - 9)} C${f(dx + 8)} ${f(dy)} ${f(dx + 6)} ${f(dy + 7)} ${f(dx)} ${f(dy + 7)} C${f(dx - 6)} ${f(dy + 7)} ${f(dx - 8)} ${f(dy)} ${f(dx)} ${f(dy - 9)}Z`, '#f0a81e', 1.6, '#9a5a0a') + circ(dx - 2, dy + 1, 1.8, '#fff3c0', 0, 'none');
  }
  // the spoon, seen from above, brimming
  s += pth('M352 252 C400 246 420 244 436 246 Q446 252 436 258 C420 260 400 258 352 256Z', '#c9ced4', 2.2) + ell(300, 252, 62, 42, '#c9ced4', 2.4) + ell(300, 252, 54, 35, '#f0a81e', 1.8, '#9a5a0a') + ell(300, 256, 44, 25, '#f8bf3e', 0, 'none') + pth('M266 240 C276 228 296 224 314 226', 'none', 5, '#fff0b8', { 'stroke-linecap': 'round' });
  s += note(300, 426, 'Twelve bees, working all their lives,', 26, 'middle') + note(300, 456, 'make about one teaspoon of honey.', 26, 'middle');
  return s;
}
const ROBIN_Smell6 = [840, 644, .8, true];
const TAPS_Smell6 = { skidSmell6: tapSkidSmell6, scentSmell6: tapScentSmell6 };
const NOTE_Smell6 = 'The meadow on the lowest slope of the mountain, in high summer, the mill wheel and the track behind and every sort of flower in the grass. The prince comes hurrying in from the left, a spade in one hand and a plan flapping in the other, smells the honey cakes, and digs in both heels: he leans right back, two long skid marks behind him, his cape still flying, his eyes shut and a smile coming. A golden ribbon of scent, with wild roses in it, curls to his nose from a plain wicker basket on a checked cloth, where the princess kneels in the grass, watching him with a grin. Boots sits between them, sniffing with his eyes shut. The robin is on the basket’s handle. Tap the prince: he skids up all over again, “screeeech!” Tap the scent: it curls under Boots and he floats up on it, “mmmmm…”, and is set gently down. Beside it, twelve bees round one brimming teaspoon, each with one small drop: “Twelve bees, working all their lives, make about one teaspoon of honey.”';

/* ---------- page 15: Petals6 ---------- */
// Each little cake was shaped like a different flower. “What are the petals for?” asked the prince. “They’re not for anything,” said the princess. “They’re just lovely.”
// The heart of this part. Close to them in the long grass, the basket
// open between them: a dozen honey cakes, each a different flower. He
// holds up the wild rose, puzzled and enchanted; she smiles, sure of
// herself. Behind the basket, two ears and two very interested eyes. The
// same flowers grow all round them. Tap a cake: a real flower like it
// opens beside it. Tap Boots: a paw comes over the edge, and one cake is
// gone (he puts it back).
const PRINCE_Petals6 = { x: 262, y: 836, k: 2.86 }, PRINCESS_Petals6 = { x: 938, y: 830, k: 2.86 }, BASKET_Petals6 = { x: 600, y: 606, w: 560, open: .46 };
// Where the cakes lie: [flower, x, y], back row first.
const CAKES_Petals6 = [
  ['thistle', 432, 548], ['edelweiss', 526, 528], ['foxglove', 672, 526], ['harebell', 766, 546],
  ['forget', 396, 622], ['poppy', 494, 612], ['daisy', 600, 606], ['cornflower', 706, 612], ['pansy', 804, 622],
  ['clover', 530, 688], ['buttercup', 664, 688]
];
const CAKE_R_Petals6 = 47, HELD_Petals6 = [494, 330];
// The arms, given where each hand goes on the page.
const handPetals6 = (P, x, y) => [(x - P.x) / P.k, (y - P.y) / P.k];
EXTRA_POSES.holdPetals6 = ({ sx, sy, H }) => [[sx + H * .13, sy + H * .16], handPetals6(PRINCE_Petals6, 494, 392)];
EXTRA_POSES.kneePetals6 = ({ sx, sy, side, H }) => [[sx + side * H * .09, sy + H * .15], [sx + side * H * .02, sy + H * .33]];
EXTRA_POSES.showPetals6 = ({ sx, sy, side, H }) => [[sx + side * H * .055, sy + H * .165], handPetals6(PRINCESS_Petals6, 738, 466)];
EXTRA_POSES.lapPetals6 = ({ sx, sy, side, H }) => [[sx + side * H * .06, sy + H * .17], [sx - side * H * .03, sy + H * .33]];
// A hand with its fingers, (0, 0) its palm, the fingers pointing along
// angle a (degrees); open: spread a little, palm up.
function openHandPetals6(sp, a, flip) {
  let s = '';
  for (const [b, L] of [[-20, 14], [-7, 16], [6, 15.4], [19, 13]]) s += limb(`M0 0 L${f(Math.cos(b * Math.PI / 180) * L)} ${f(Math.sin(b * Math.PI / 180) * L)}`, 4.2, sp.skin);
  s += limb('M-2 -2 L6 -11', 4.6, sp.skin) + ell(0, 0, 8.6, 7.6, sp.skin, 2.2) + ell(3, 0, 7, 5.4, sp.skin, 0, 'none');
  return g(`rotate(${a}) scale(1,${flip ? -1 : 1})`, s);
}
// Warm cheeks over a face, and a brighter light in the eyes.
function glowPetals6(sp, tilt) {
  const r = sp.headR, cy = -sp.H + r * 1.15;
  return g(`rotate(${tilt} 0 ${f(cy + r)})`, [-1, 1].map(q => circ(q * r * .57, cy + r * .36, r * .23, '#e8604e', 0, 'none', { opacity: .34 })).join(''));
}
function princeSitPetals6() {
  const sp = PRINCE, G = poseGeo6(sp), bottom = G.waistY + sp.H * .2;
  // the cape, pooled on the grass behind him
  let s = pth(`M-30 ${f(G.shY)} C-52 -140 -84 -90 -96 -48 C-60 -36 60 -36 84 -46 C70 -90 48 -140 30 ${f(G.shY)}Z`, '#a3243a', 2.5) + pth('M-94 -51 C-60 -40 60 -40 82 -49', 'none', 4, GOLD) + pth('M-38 -140 Q-60 -90 -66 -48 M38 -140 Q54 -90 58 -46', 'none', 1.6, '#7a1a2a');
  const body = person(Object.assign({}, sp, { back: null }), { arms: { L: 'kneePetals6', R: 'holdPetals6' }, noFore: 'R', tilt: 7, face: { eyes: 'open', look: 1, brows: 'puzzled', mouth: 'say' } });
  // his legs, crossed on the grass
  s += limb('M22 -68 L72 -52', 24, sp.pants) + limb('M-20 -68 L-68 -52', 24, sp.pants);
  s += `<clipPath id="princePetals6"><rect x="-200" y="-330" width="400" height="${f(330 + bottom + 3)}"/></clipPath><g clip-path="url(#princePetals6)">${body}</g>`;
  s += limb('M72 -50 L4 -38', 16, sp.socks) + limb('M-68 -50 L-6 -36', 16, sp.socks) + ell(-14, -34, 15, 9, sp.shoes, 2.5) + ell(16, -34, 15, 9, sp.shoes, 2.5);
  return s + glowPetals6(sp, 7);
}
function princessSitPetals6() {
  const sp = PRINCESS, G = poseGeo6(sp), cut = G.waistY + sp.H * .02;
  const tilt = -7;
  let s = g(`rotate(${tilt} 0 ${f(-sp.H + sp.headR * 2.15)})`, longHair4(sp, -sp.H + sp.headR * 1.15));
  const body = person(sp, { arms: { L: 'showPetals6', R: 'lapPetals6' }, noFore: 'L', tilt, face: { eyes: 'open', look: -1, brows: 'normal', mouth: 'talk' } });
  s += `<clipPath id="princessPetals6"><rect x="-200" y="-330" width="400" height="${f(330 + cut + 2)}"/></clipPath><g clip-path="url(#princessPetals6)">${body}</g>`;
  // her gown, spread out round her on the grass
  s += pth(`M-28 ${f(cut)} C-56 -92 -84 -66 -92 -42 C-60 -28 60 -28 104 -40 C92 -66 56 -92 28 ${f(cut)} Q0 ${f(cut + 4)} -28 ${f(cut)}Z`, sp.shirt, 2.5) + pth('M-94 -46 C-60 -32 60 -32 106 -44 L103 -39 C60 -26 -60 -27 -92 -41Z', sp.trim, 1.4);
  s += pth(`M-18 ${f(cut + 6)} Q-40 -70 -46 -40 M4 ${f(cut + 6)} Q6 -70 2 -36 M20 ${f(cut + 6)} Q48 -72 58 -42`, 'none', 1.6, '#4a76b0');
  // the sash again, and the hand lying in her lap
  s += pth(`M${f(-G.tw * 1.04)} ${f(G.waistY - sp.H * .02)} L${f(G.tw * 1.04)} ${f(G.waistY - sp.H * .02)} L${f(G.tw * 1.08)} ${f(G.waistY + sp.H * .022)} L${f(-G.tw * 1.08)} ${f(G.waistY + sp.H * .022)}Z`, sp.sash, 1.6);
  const [e, h] = armAt6(sp, 'lapPetals6', 1);
  s += limb(`M${pt(e)} L${pt(h)}`, sp.H * .06, sp.shirt) + g(`translate(${f(h[0])},${f(h[1])})`, openHandPetals6(sp, 165));
  return s + glowPetals6(sp, tilt);
}
// One arm from the elbow down, drawn over everything else.
function forePetals6(sp, P, pose, side) {
  const [e, h] = armAt6(sp, pose, side);
  return g(`translate(${P.x},${P.y}) scale(${P.k})`, fineLines(limb(`M${pt(e)} L${pt(h)}`, sp.H * .06, sp.shirt), .6));
}
// The white cloth in the basket, its edge hanging over the front.
function clothPetals6(w, open) {
  const a = w * .485, b = w * open * .47;
  let s = ell(0, 6, a, b, '#fbf7ea', 2, '#b8a884');
  let folds = '';
  for (const [x1, y1, x2, y2] of [[-240, -20, -170, 40], [-120, 96, -80, 60], [40, 110, 30, 80], [180, 78, 130, 50], [246, -10, 190, 10], [-30, -112, -20, -70], [120, -96, 100, -60]]) folds += `M${x1} ${y1} Q${(x1 + x2) / 2 + 10} ${(y1 + y2) / 2 - 8} ${x2} ${y2}`;
  return s + pth(folds, 'none', 2, '#d8ccac', { 'stroke-linecap': 'round' });
}
function clothEdgePetals6(w, open) {
  const a = w / 2, b = w * open / 2, pts = [], drop = [];
  for (let i = 0; i <= 24; i++) {
    const th = Math.PI * (.82 - .64 * i / 24), x = Math.cos(th) * a * 1.0, y = Math.sin(th) * b;
    pts.push([x, y - 9]); drop.unshift([x * 1.01, y + 26 + 7 * Math.sin(i * .8) + (i > 8 && i < 16 ? 6 : 0)]);
  }
  const d = smooth(pts) + ' L' + pt(drop[0]) + smooth(drop).replace(/^M[-\d. ]+/, '') + 'Z';
  let s = pth(d, '#fbf7ea', 2.4, '#8f7f5c');
  // a stitched blue edge
  s += pth(smooth(drop.map(([x, y]) => [x, y - 9])), 'none', 5, '#6f9ccf') + pth(smooth(drop.map(([x, y]) => [x, y - 18])), 'none', 2, '#6f9ccf', { 'stroke-dasharray': '7 6' });
  let folds = '';
  for (const i of [4, 8, 13, 18, 21]) folds += `M${pt(pts[i])} q4 18 ${i % 2 ? 3 : -3} 34`;
  return s + pth(folds, 'none', 1.8, '#d0c4a2');
}
function pPetals6() {
  const P = PRINCE_Petals6, Q = PRINCESS_Petals6, K = BASKET_Petals6, r = CAKE_R_Petals6;
  let s = `<linearGradient id="skyPetals6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7db3e2"/><stop offset=".5" stop-color="#cfe5ee"/><stop offset=".75" stop-color="#fbeecb"/></linearGradient><linearGradient id="grassPetals6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b4d074"/><stop offset="1" stop-color="#6a9c40"/></linearGradient><filter id="softPetals6" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="3.2"/></filter>`;
  s += rct(-10, -10, 1220, 820, 'url(#skyPetals6)', 0, 'none');
  // the mountain in flower behind them, soft and far away
  s += circ(600, 250, 420, 'url(#sunGlow)', 0, 'none', { opacity: .5 });
  s += `<g filter="url(#softPetals6)" opacity=".86">${mountain6('flowers', { cx: 612, by: 520, w: 1040, noTrack: true })}</g>`;
  s += pth('M-10 452 C260 420 480 446 640 440 C860 430 1040 424 1210 436 L1210 810 L-10 810Z', 'url(#grassPetals6)', 0, 'none');
  s += growPetals6(6161, 150, 446, 600, 120, (x, y) => (Math.abs(x - 262) < 150 || Math.abs(x - 938) < 150) && y > 470);
  // tall flowers and grass at the two sides, behind them
  const q = rng(6162);
  for (const [kind, x, gy, h] of [['foxglove', 48, 640, 300], ['thistle', 104, 660, 236], ['harebell', 20, 690, 200], ['foxglove', 1158, 640, 320], ['rose', 1098, 650, 210], ['edelweiss', 1180, 700, 190]]) s += plantPetals6(kind, x, gy, h, { lean: (q() - .5) * .1, r: kind === 'foxglove' ? 62 : 36 });
  // the two of them
  s += g(`translate(${P.x},${P.y}) scale(${P.k})`, fineLines(princeSitPetals6(), .6));
  s += g(`translate(${Q.x},${Q.y}) scale(${Q.k})`, fineLines(princessSitPetals6(), .6));
  // Boots behind the basket: ears, eyes, and no more than that
  const bx = 600, by = 470;
  s += `<g data-tap="pawPetals6" data-px="${bx}" data-py="${by - 80}">${rct(bx - 80, by - 100, 160, 130, 'transparent', 0, 'none')}<g class="peerPetals6">${g(`translate(${bx},${by}) scale(3.1)`, fineLines(catHead(0, 0, 22, 'up') + sideEyesPetals6(0, 0, 22), .6))}</g></g>`;
  // the basket, the cloth and the cakes
  s += ell(K.x, K.y + 158, 300, 24, 'rgba(40,60,20,.35)', 0, 'none');
  s += g(`translate(${K.x},${K.y})`, basketBackPetals6(K.w, K.open) + clothPetals6(K.w, K.open));
  const cake = (kind, x, y, extra = '') => `<g data-tap="cakePetals6" data-kind="${kind}" data-px="${x}" data-py="${y}"${extra}>${circ(x, y, 58, 'transparent', 0, 'none')}${g(`translate(${x},${y}) scale(1,.9)`, cakePetals6(kind, kind === 'foxglove' || kind === 'harebell' ? r * 1.06 : r))}</g>`;
  // (what goes over the back of the basket is out of sight: this clip keeps
  // the paw and the cake it takes to the front of the far rim)
  const over = `<clipPath id="overPetals6"><path d="M${K.x - K.w / 2} ${K.y} A${K.w / 2} ${K.w * K.open / 2 + 3} 0 0 1 ${K.x + K.w / 2} ${K.y} V810 H${K.x - K.w / 2}Z"/></clipPath>`;
  s += over;
  for (const [kind, x, y] of CAKES_Petals6) s += kind === 'daisy' ? `<g clip-path="url(#overPetals6)"><g class="takenPetals6">${cake(kind, x, y)}</g></g>` : cake(kind, x, y);
  // his paw, coming over the edge between the cakes
  s += `<g clip-path="url(#overPetals6)"><g class="pawPetals6">${limb('M600 452 C604 490 602 520 600 556', 30, CAT.fur) + pth('M588 476 h26 M587 498 h27 M587 520 h26', 'none', 5, CAT.dark) + ell(600, 566, 30, 24, CAT.white, 3) + pth('M588 574 v12 M600 576 v13 M612 574 v12', 'none', 3)}</g></g>`;
  s += g(`translate(${K.x},${K.y})`, basketFrontPetals6(K.w, 190, K.open, 'wickerPetals6') + clothEdgePetals6(K.w, K.open));
  // the wild rose, held up in his hand
  const [hx, hy] = HELD_Petals6;
  s += forePetals6(PRINCE, P, 'holdPetals6', 1);
  s += circ(hx, hy, 96, 'url(#glowWarm)', 0, 'none', { opacity: .55 }) + g(`translate(494,392) scale(${P.k})`, fineLines([[-9, -15], [-3, -17], [10, -15]].map(([x, y]) => limb(`M${x * .5} 0 L${x} ${y}`, 4.6, PRINCE.skin)).join('') + ell(0, 1, 8.6, 7.6, PRINCE.skin, 2.2), .6));
  s += cake('rose', hx, hy);
  s += g(`translate(494,392) scale(${P.k})`, fineLines(limb('M5 3 L-2 -9', 5, PRINCE.skin) + ell(3, 3, 5, 4.4, PRINCE.skin, 0, 'none'), .6));
  // her open hand, over the cakes
  s += forePetals6(PRINCESS, Q, 'showPetals6', -1) + g(`translate(738,466) scale(${Q.k})`, fineLines(pth('M10 -11 L15 3', 'none', 3.6, GOLD) + openHandPetals6(PRINCESS, 168, true), .6));
  // the real flowers, each hidden until its cake is tapped
  let blooms = '';
  for (const [kind, x, y] of [...CAKES_Petals6, ['rose', hx, hy]]) {
    const dx = x < 600 ? -58 : 58, X = kind === 'rose' ? x + 88 : x + dx, Y = y - 40;
    blooms += `<g class="bloomPetals6" data-bloom="${kind}"><g class="openPetals6">${circ(X, Y, 78, 'url(#glowWarm)', 0, 'none') + g(`translate(${X},${Y})`, pth('M0 0 C-10 40 6 62 0 84', 'none', 7, '#3f5a2a') + pth('M0 0 C-10 40 6 62 0 84', 'none', 4, '#7aa650') + pth('M-3 48 Q-30 26 -40 44 Q-24 60 -3 48Z M0 58 Q26 36 38 52 Q22 70 0 58Z', '#7aa650', 1.8, '#3f5a2a') + bloomPetals6(kind, 50))}</g></g>`;
  }
  // the grass and flowers nearest us
  for (let i = 0; i < 30; i++) { const x = -10 + i * 42 + q() * 20, mid = x > 330 && x < 870; s += grassTuft6(x, 816, mid ? 22 + q() * 22 : 110 + q() * 40, i % 2 ? '#6f9e46' : '#5f9040', 6170 + i, '#3f6a2a'); }
  for (const [kind, x, h, rr] of [['daisy', 60, 150, 34], ['poppy', 142, 96, 34], ['pansy', 214, 126, 30], ['buttercup', 300, 80, 28], ['forget', 346, 60, 24], ['clover', 852, 58, 24], ['cornflower', 892, 92, 32], ['harebell', 966, 130, 36], ['daisy', 1046, 100, 32], ['poppy', 1120, 150, 36], ['buttercup', 1180, 92, 28]]) s += plantPetals6(kind, x, 814, h, { r: rr, lean: (q() - .5) * .16 });
  s += bees69([[700, 120, 12, 1], [400, 150, 9], [1130, 170, 11, 'L']]);
  return s + `<g style="pointer-events:none">${blooms}</g>`;
}
// Boots's eyes, looking down at the cakes.
function sideEyesPetals6(hx, hy, hr) {
  let s = '';
  for (const side of [-1, 1]) {
    const ex = hx + side * hr * .4, ey = hy - hr * .1;
    s += ell(ex, ey, hr * .25, hr * .27, '#b9d68e', hr * .06) + ell(ex, ey + hr * .09, hr * .12, hr * .16, INK, 0, 'none') + circ(ex + hr * .05, ey + hr * .02, hr * .045, '#fff', 0, 'none');
  }
  return s;
}
function tapCakePetals6(c) {
  const kind = c.el.dataset.kind, bloom = c.pg.querySelector(`[data-bloom="${kind}"]`);
  if (!bloom || bloom.classList.contains('nowPetals6')) return;
  c.once(bloom, 'nowPetals6', 2900);
  c.pop(+c.el.dataset.px + (kind === 'rose' ? 90 : 0), +c.el.dataset.py - 110, NAMES_Petals6[kind], 36, 350);
}
function tapPawPetals6(c) {
  if (c.pg.classList.contains('stealPetals6')) return;
  c.once(c.pg, 'stealPetals6', 4600);
  c.pop(600, 380, 'munch, munch…', 38, 1700);
  c.pop(600, 400, '…sorry.', 32, 3300);
}

// SECOND PICTURE. One shape, turned round a middle: five petals make a
// wild rose, six arms a snowflake, eight petals a cake.
function vPetals6() {
  let s = vigSheet('Shapes That Repeat', 115, 30);
  const C = [150, 196], turned = (n, draw, x, y, a = 0) => { let d = ''; for (let i = 0; i < n; i++) d += g(`translate(${x},${y}) rotate(${f(a + i * 360 / n)})`, draw); return d; };
  const rosePetal = R => pth(`M0 0 C${-R * .4} ${-R * .2} ${-R * .72} ${-R * .72} ${-R * .4} ${-R * .94} C${-R * .22} ${-R * 1.04} ${-R * .06} ${-R * .98} 0 ${-R * .84} C${R * .06} ${-R * .98} ${R * .22} ${-R * 1.04} ${R * .4} ${-R * .94} C${R * .72} ${-R * .72} ${R * .4} ${-R * .2} 0 0Z`, '#f29ab4', 2.2, '#a8476a') + pth(`M0 ${-R * .1} L0 ${-R * .6}`, 'none', 1.6, '#fde3e8');
  // one petal, and the places it will turn to
  let ghost = '';
  for (let i = 1; i < 5; i++) ghost += g(`translate(${C[0]},${C[1]}) rotate(${i * 72})`, pth('M0 0 C-26 -13 -47 -47 -26 -61 C-14 -68 -4 -64 0 -55 C4 -64 14 -68 26 -61 C47 -47 26 -13 0 0Z', 'none', 1.8, '#b08a80', { 'stroke-dasharray': '5 5' }));
  s += ghost + g(`translate(${C[0]},${C[1]})`, rosePetal(65)) + circ(C[0], C[1], 5, SEPIA, 0, 'none') + arcArrow(C[0], C[1], 82, -62, -8, 3);
  s += note(150, 302, 'one petal, turned', 25, 'middle') + note(150, 329, 'round a middle', 25, 'middle');
  s += arrow(252, 196, 312, 196, 3.4);
  s += g('translate(424,196)', bloomPetals6('rose', 84)) + note(424, 316, '5: a wild rose', 26, 'middle');
  // a snowflake and a cake, the same way
  const arm = pth('M0 0 L0 -48 M0 -20 L-12 -31 M0 -20 L12 -31 M0 -34 L-10 -43 M0 -34 L10 -43', 'none', 4.4, '#5f9ccc', { 'stroke-linecap': 'round' });
  s += circ(112, 398, 54, '#dcebf5', 1.6, '#8aa8bc') + turned(6, arm, 112, 398);
  s += note(176, 392, '6: a', 26) + note(176, 420, 'snowflake', 26);
  const slice = c => pth('M0 0 C-14 -14 -21 -36 0 -50 C21 -36 14 -14 0 0Z', c, 2, '#8a5426');
  s += g('translate(0,7)', turned(8, slice('#a8652a'), 370, 396)) + turned(8, slice('#f0bb62'), 370, 396) + turned(8, pth('M0 -14 C-7 -22 -8 -32 0 -40 C8 -32 7 -22 0 -14Z', '#fdeec6', 0, 'none'), 370, 396) + circ(370, 396, 11, '#e09a30', 2, '#8a5426');
  s += note(434, 390, '8: a honey', 26) + note(434, 418, 'cake', 26);
  return s + note(300, 474, 'Turn one shape round a middle.', 25, 'middle');
}
const ROBIN_Petals6 = [904, 586, 1.15, true];
const TAPS_Petals6 = { cakePetals6: tapCakePetals6, pawPetals6: tapPawPetals6 };
const NOTE_Petals6 = 'Close to the two of them, sitting in the long grass with the open basket between them and the mountain soft and blue behind. On a white cloth lie the honey cakes, golden underneath and iced in soft colours, every one a different flower: a thistle, an edelweiss, a foxglove, a harebell, a forget-me-not, a poppy, a daisy, a cornflower, a wild pansy, a clover and a buttercup. The prince holds up the twelfth, a wild rose, and looks at it, puzzled and enchanted. The princess smiles, quite sure of herself, her hand open over the cakes. Over the back of the basket come two ears and two very interested eyes: Boots. The same twelve flowers grow in the grass all round them. The robin is on the basket’s handle. Tap any cake: a real flower like it opens beside it, with its name. Tap Boots: a paw comes over the edge and the daisy cake is gone, “munch, munch…”, and then, “…sorry.”, it comes back. Beside it, how one shape turned round a middle makes a pattern: five petals a wild rose, six arms a snowflake, eight petals a honey cake.';

/* ---------- page 16: Sunset6 ---------- */
// So they sat in the long grass and watched the sun go down. And for once, the prince didn’t fix anything at all.
// From behind, small in a wide golden evening: the two of them side by
// side in the long grass, a hand each on Boots, who sits between them and
// has turned round to show us the crumbs on his chin. The basket is empty;
// the spade and the plan are forgotten behind them. Tap the sun: it sinks
// a little and the first star comes. Tap the spade: it falls over, and he
// doesn't look round.
const PAIR_Sunset6 = { x: 600, y: 662, k: 1.06 }, SPADE_Sunset6 = { x: 946, y: 716 };
// The prince sitting, from behind, his cape spread round him; ground at 0.
function princeBackSunset6() {
  const sp = PRINCE, r = sp.headR, cy = -126, X = u => f(u * r), Y = v => f(cy + v * r);
  let s = rct(-8, -108, 16, 18, sp.skin, 2.5);
  s += pth('M-20 -98 Q-36 -96 -38 -84 C-46 -52 -66 -22 -74 0 Q-38 12 0 8 Q40 13 76 0 C66 -22 46 -52 38 -84 Q36 -96 20 -98 Q0 -88 -20 -98Z', '#a3243a', 2.5) + pth('M-72 -3 Q-38 8 0 4 Q40 9 74 -3', 'none', 4, GOLD);
  s += pth('M-20 -84 C-26 -50 -38 -24 -42 2 M-2 -86 C-4 -50 -8 -24 -6 2 M16 -84 C22 -50 34 -26 38 2', 'none', 1.6, '#7a1a2a') + pth('M-22 -99 Q0 -86 22 -99 L18 -106 Q0 -96 -18 -106Z', '#8a1c30', 2.2);
  // the back of his head: ears, and hair that wants cutting
  s += circ(-r * .98, cy + 3, 5, sp.skin, 2) + circ(r * .98, cy + 3, 5, sp.skin, 2);
  s += pth(`M${X(-1.02)} ${Y(.3)} C${X(-1.3)} ${Y(-.7)} ${X(-.7)} ${Y(-1.3)} ${X(-.1)} ${Y(-1.2)} L${X(.04)} ${Y(-1.34)} L${X(.2)} ${Y(-1.2)} C${X(.9)} ${Y(-1.14)} ${X(1.24)} ${Y(-.5)} ${X(1.02)} ${Y(.3)} C${X(.96)} ${Y(.6)} ${X(.8)} ${Y(.8)} ${X(.62)} ${Y(1)} L${X(.44)} ${Y(.82)} L${X(.2)} ${Y(1.08)} L${X(0)} ${Y(.86)} L${X(-.24)} ${Y(1.08)} L${X(-.44)} ${Y(.82)} L${X(-.64)} ${Y(1)} C${X(-.8)} ${Y(.8)} ${X(-.96)} ${Y(.6)} ${X(-1.02)} ${Y(.3)}Z`, sp.hair, 2.5);
  return s + pth(`M${X(-.5)} ${Y(-.8)} q${X(.3)} -5 ${X(.7)} 0 M${X(-.6)} ${Y(-.1)} q3 9 1 17 M${X(.1)} ${Y(-.3)} q-3 11 1 20 M${X(.6)} ${Y(-.2)} q1 9 -2 17`, 'none', 1.5, '#5a3418');
}
// The princess sitting, from behind, her long hair down her back.
function princessBackSunset6() {
  const sp = PRINCESS, r = sp.headR, cy = -120, X = u => f(u * r), Y = v => f(cy + v * r);
  let s = pth('M-18 -94 Q-30 -92 -32 -82 C-30 -64 -30 -52 -34 -44 C-60 -34 -84 -14 -92 0 Q-40 14 0 9 Q44 14 90 0 C82 -14 60 -34 34 -44 C30 -52 30 -64 32 -82 Q30 -92 18 -94Z', sp.shirt, 2.5) + pth('M-91 -2 Q-40 10 0 5 Q44 10 89 -2 L90 2 Q44 16 0 11 Q-40 16 -92 2Z', sp.trim, 1.2);
  s += pth('M-34 -50 Q0 -42 34 -50 L35 -42 Q0 -33 -35 -42Z', sp.sash, 1.6) + pth('M-30 -36 Q-52 -18 -56 2 M-6 -34 Q-10 -14 -8 4 M26 -36 Q48 -18 52 2', 'none', 1.6, '#4a76b0');
  s += pth(`M${X(-1.04)} ${Y(.1)} C${X(-1.24)} ${Y(-.8)} ${X(-.6)} ${Y(-1.2)} 0 ${Y(-1.16)} C${X(.6)} ${Y(-1.2)} ${X(1.24)} ${Y(-.8)} ${X(1.04)} ${Y(.1)} C${X(1.2)} ${Y(1.2)} ${X(1.5)} ${Y(2.4)} ${X(1.1)} ${Y(3.3)} Q${X(.6)} ${Y(3.05)} 0 ${Y(3.5)} Q${X(-.6)} ${Y(3.05)} ${X(-1.1)} ${Y(3.3)} C${X(-1.5)} ${Y(2.4)} ${X(-1.2)} ${Y(1.2)} ${X(-1.04)} ${Y(.1)}Z`, sp.hair, 2.5);
  s += pth(`M${X(-.5)} ${Y(-.1)} C${X(-.7)} ${Y(1)} ${X(-.8)} ${Y(2)} ${X(-.6)} ${Y(2.9)} M0 ${Y(0)} C${X(-.1)} ${Y(1.2)} ${X(.1)} ${Y(2.2)} 0 ${Y(3.1)} M${X(.5)} ${Y(-.1)} C${X(.7)} ${Y(1)} ${X(.8)} ${Y(2)} ${X(.6)} ${Y(2.9)}`, 'none', 1.5, '#8a5218');
  // the back of her circlet
  return s + pth(`M${X(-1.06)} ${Y(-.36)} Q0 ${Y(.02)} ${X(1.06)} ${Y(-.36)}`, 'none', 5.4, INK) + pth(`M${X(-1.06)} ${Y(-.36)} Q0 ${Y(.02)} ${X(1.06)} ${Y(-.36)}`, 'none', 3, GOLD);
}
// Boots, sitting with his back to us, his head turned right round: eyes
// shut, very full, crumbs on his chin and one on his nose.
function bootsBackSunset6() {
  const F = CAT.fur, D = CAT.dark;
  let s = limb('M16 -6 C40 2 54 -8 48 -22 C44 -32 34 -28 38 -20', 9, F) + pth('M28 -5 L29 3 M41 -5 L46 1 M48 -18 L55 -18', 'none', 2.2, D);
  s += pth('M-26 0 C-36 -24 -26 -50 -14 -60 L14 -60 C26 -50 36 -24 26 0 Q0 6 -26 0Z', F, 2.4) + pth('M-10 -48 Q0 -42 10 -48 M-15 -36 Q0 -28 15 -36 M-18 -23 Q0 -14 18 -23 M-17 -11 Q0 -3 17 -11', 'none', 2.4, D);
  s += g('rotate(-5 0 -60)', catHead(0, -76, 22, 'closed'));
  for (const [x, y, k] of [[-7, -62, 1.8], [0, -59.6, 2.2], [6, -62.4, 1.6], [3, -56.6, 1.4], [-3, -56.8, 1.5], [9, -58, 1.3], [-10, -58, 1.3], [1.5, -70.6, 1.3]]) s += circ(x, y, k, '#e0a44a', .7, '#8a5426');
  return s;
}
function pSunset6() {
  const K = PAIR_Sunset6, S = SPADE_Sunset6;
  let s = `<linearGradient id="skySunset6" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="420"><stop offset="0" stop-color="#6f7fb4"/><stop offset=".3" stop-color="#c79ab0"/><stop offset=".6" stop-color="#f4b183"/><stop offset=".85" stop-color="#fdd183"/><stop offset="1" stop-color="#ffe7a6"/></linearGradient><linearGradient id="valeSunset6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9b86a"/><stop offset="1" stop-color="#8f9a4e"/></linearGradient><linearGradient id="hillSunset6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8a04a"/><stop offset=".35" stop-color="#6f8a3e"/><stop offset="1" stop-color="#3f5f32"/></linearGradient>`;
  s += rct(-10, -10, 1220, 820, 'url(#skySunset6)', 0, 'none');
  // long thin clouds, lit from below
  for (const [x, y, w, h, c] of [[250, 150, 210, 9, '#f6b9a0'], [380, 172, 150, 7, '#fbd0a0'], [930, 118, 240, 10, '#eeaaa6'], [820, 142, 130, 7, '#fbd0a0'], [1080, 226, 170, 8, '#fdd9a0'], [120, 246, 140, 7, '#fddca6'], [620, 74, 160, 7, '#d8a2b4']]) s += ell(x, y, w, h, c, 0, 'none', { opacity: .85 });
  s += `<g class="starSunset6">${circ(872, 66, 34, 'rgba(255,246,208,.25)', 0, 'none') + star4(872, 66, 17, '#fff8dc', { stroke: '#e8c860', 'stroke-width': 1.4 })}</g>`;
  // the sun, almost down: tap it
  s += circ(600, 322, 420, 'url(#sunGlow)', 0, 'none', { opacity: .9 });
  s += `<g data-tap="sunSunset6" data-px="600" data-py="230">${circ(600, 316, 100, 'transparent', 0, 'none')}<g class="sinkSunset6">${circ(600, 316, 82, '#ffdf8a', 0, 'none', { opacity: .5 }) + circ(600, 316, 64, '#ffcf5a', 2.4, '#e8923a') + circ(600, 316, 52, '#ffdf86', 0, 'none')}</g></g>`;
  // the far hills, one behind another
  s += pth('M-10 372 Q120 318 250 352 Q380 384 520 360 Q700 330 860 362 Q1020 320 1210 356 L1210 470 L-10 470Z', '#c98f86', 1.6, '#a86e6e') + pth('M-10 398 Q180 360 380 388 Q560 404 760 382 Q980 360 1210 392 L1210 480 L-10 480Z', '#b98a5e', 1.6, '#94683e');
  // the whole valley below: fields, hedges, and the river full of light
  s += pth('M-10 420 Q300 398 620 412 Q920 424 1210 404 L1210 700 L-10 700Z', 'url(#valeSunset6)', 1.6, '#8a7a3a');
  for (const [d, c] of [['M40 444 L230 430 L250 474 L20 490Z', '#e2c26a'], ['M250 430 L420 428 L430 466 L268 474Z', '#a9a852'], ['M800 430 L960 424 L1000 464 L812 472Z', '#d9b45c'], ['M976 424 L1160 420 L1200 456 L1014 464Z', '#9fa24e'], ['M60 508 L240 490 L250 540 L40 560Z', '#b8a850'], ['M930 486 L1130 474 L1170 526 L950 536Z', '#cfae58']]) s += pth(d, c, 1.4, '#7a7a34') + '';
  let rows = '';
  for (let i = 0; i < 5; i++) rows += `M${50 + i * 40} ${442 - i * 3} L${36 + i * 46} ${488 - i * 3} M${830 + i * 32} ${430 - i} L${842 + i * 36} ${470 - i}`;
  s += pth(rows, 'none', 1.2, '#b08a3c');
  s += pth('M600 408 C560 422 640 434 596 450 C540 470 680 484 640 512 C600 540 700 560 690 600 L800 600 C790 552 700 540 712 512 C730 478 610 470 640 450 C670 434 610 422 624 408Z', '#ffe6a0', 1.6, '#c8923e') + pth('M612 416 C590 426 640 436 612 450 C590 464 670 480 676 508', 'none', 4, '#fffbe2', { opacity: .9 });
  const r = rng(6181);
  let hedge = '';
  for (const [x0, y0, x1, y1] of [[250, 428, 268, 476], [20, 494, 250, 480], [430, 428, 440, 470], [800, 430, 812, 474], [966, 424, 1008, 466], [812, 478, 1200, 460], [250, 490, 256, 540]]) for (let t = 0; t <= 1; t += .07) hedge += circ(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, 4 + r() * 3, '#6f7a3a', 0, 'none');
  s += hedge;
  for (const [x, y, h] of [[330, 452, 34], [388, 446, 28], [470, 462, 40], [870, 456, 32], [1090, 446, 36], [150, 474, 36], [770, 520, 46]]) s += farTree(x, y, h, '#7a8440');
  // the manor and the windmill, a long way down
  const dusk = d => shade6(d, '#e8a060', .3, .92);
  s += g('translate(1016,520) scale(.17)', dusk(manorFr6({ lit: true }))) + g('translate(214,512) scale(.13)', dusk(windmillMill({ still: true })));
  // the slope they are sitting on
  s += pth('M-10 640 C240 566 440 566 620 574 C840 582 1040 600 1210 652 L1210 810 L-10 810Z', 'url(#hillSunset6)', 2, '#54682e');
  // the evening gathering, as the sun sinks; and the long shadows
  s += rct(-10, -10, 1220, 820, '#2c2a62', 0, 'none', { class: 'duskSunset6', 'pointer-events': 'none' });
  s += pth(`M${K.x - 176} ${K.y} C${K.x - 230} 730 ${K.x - 260} 780 ${K.x - 270} 810 L${K.x + 270} 810 C${K.x + 260} 780 ${K.x + 230} 730 ${K.x + 176} ${K.y}Z`, 'rgba(24,40,24,.32)', 0, 'none');
  const grown = (list, col) => list.map(([x, y, h], i) => grassTuft6(x, y, h, col, 6190 + i, '#3a5228')).join('');
  { const back = []; for (let i = 0; i < 60; i++) { const x = r() * 1200; back.push([x, 612 + Math.abs(x - 600) * .06 + r() * 30, 32 + r() * 26]); } s += grown(back.sort((a, b) => a[1] - b[1]), '#8f9a44'); }
  // the three of them, warm along one edge with the last of the light
  const warm = d => shade6(fineLines(d, .85), '#c9784a', .14, .93);
  const PX = -96, QX = 96;
  s += g(`translate(${K.x},${K.y}) scale(${K.k})`,
    g(`translate(${PX},0) rotate(3)`, warm(princeBackSunset6())) + g(`translate(${QX},0) rotate(-4)`, warm(princessBackSunset6())) +
    g('translate(0,4)', warm(bootsBackSunset6())) +
    // a hand each, on Boots
    warm(limb(`M${PX + 38} -74 L${PX + 60} -46`, 13, PRINCE.shirt) + limb(`M${PX + 60} -46 L-22 -40`, 12, PRINCE.shirt) + circ(-18, -40, 7.6, PRINCE.skin, 2.2) + limb(`M${QX - 32} -72 L${QX - 56} -40`, 13, PRINCESS.shirt) + limb(`M${QX - 56} -40 L22 -28`, 12, PRINCESS.shirt) + circ(18, -28, 7.4, PRINCESS.skin, 2.2)));
  s += grown([[408, 676, 50], [446, 684, 40], [500, 688, 26], [560, 690, 22], [640, 690, 24], [712, 688, 28], [764, 684, 42], [806, 674, 50]], '#6f8a3e');
  // the empty basket, tipped a little, with a few crumbs
  s += g('translate(330,700) rotate(-7)', ell(0, 52, 80, 10, 'rgba(20,34,20,.35)', 0, 'none') + warm(basketBackPetals6(140, .4) + pth('M-54 6 Q-20 24 10 18 Q40 12 56 4 Q40 -16 0 -18 Q-40 -16 -54 6Z', '#f4ecd6', 1.6, '#a89a7c') + [[-20, 6], [8, 10], [26, 2], [-4, -4]].map(([x, y]) => circ(x, y, 2.2, '#d99a48', .7, '#8a5426')).join('') + basketFrontPetals6(140, 58, .4, 'wickerSunset6')));
  // the plan, forgotten on the grass
  s += g('translate(790,700) rotate(9) scale(1.25)', pth('M-10 34 L74 30 L70 40 L-6 44Z', 'rgba(20,34,20,.3)', 0, 'none') + warm(planSmell6()));
  // the spade, stood in the turf: tap it and it falls over
  s += `<g data-tap="spadeSunset6" data-px="${S.x}" data-py="${S.y - 170}">${rct(S.x - 95, S.y - 180, 190, 210, 'transparent', 0, 'none')}<g class="fallSunset6">${g(`translate(${S.x},${S.y - 74}) rotate(5)`, warm(spade(170)))}</g>${pth(`M${S.x - 30} ${S.y + 18} Q${S.x - 14} ${S.y + 2} ${S.x + 4} ${S.y + 8} Q${S.x + 22} ${S.y + 2} ${S.x + 34} ${S.y + 18}Z`, '#5f5230', 1.6, '#3a3220')}</g>`;
  // long grass and sleepy flowers in front
  let near = '';
  for (let i = 0; i < 46; i++) { const x = -10 + i * 27 + r() * 16, mid = Math.abs(x - 600) < 330; near += grassTuft6(x, 814, (mid ? 44 : 84) + r() * 50, i % 2 ? '#5f7f3a' : '#4f7034', 6250 + i, '#2f4a26'); if (i % 3 === 0) near += plantPetals6(FLOWERS_Petals6[(i * 7) % 12], x + 8, 816, (mid ? 54 : 100) + r() * 40, { lean: (r() - .5) * .2 }); }
  s += shade6(near, '#a8683e', .22, .82);
  return s;
}
function tapSunSunset6(c) {
  if (c.pg.classList.contains('settingSunset6')) return;
  c.once(c.pg, 'settingSunset6', 6000);
}
function tapSpadeSunset6(c) {
  if (c.el.classList.contains('flumpSunset6')) return;
  c.once(c.el, 'flumpSunset6', 3600);
  c.pop(+c.el.dataset.px + 90, +c.el.dataset.py + 130, 'flump.', 32, 600);
}

// SECOND PICTURE. Not "Why Sunsets Are Red": Part Four's page 7 (“Red Sky
// at Night”) already shows that. This one shows what a sunset is: the
// round Earth, from over the North Pole, turning; the sun keeps still, and
// the two of them are carried out of its light. (From over the North Pole
// the Earth turns anticlockwise: noon, sunset, midnight, sunrise.)
function vSunset6() {
  let s = vigSheet('Where the Sun Goes', 116, 30);
  const C = [350, 262], R = 104;
  // the sun and its light, always from the same side
  s += pth(`M50 180 L${C[0]} ${C[1] - R} L${C[0]} ${C[1] + R} L50 344Z`, '#ffe9a0', 0, 'none', { opacity: .6 });
  let rays = '';
  for (const y of [180, 300, 338]) rays += `M118 ${y} H206 `;
  s += pth(rays, 'none', 3, '#eaa92e', { 'stroke-dasharray': '16 9' });
  s += pth('M30 176 C100 196 122 236 122 262 C122 290 100 328 30 348Z', '#ffc93e', 2.4, '#c8861e') + pth('M34 200 C82 214 98 242 98 262 C98 284 82 310 34 324Z', '#ffdc78', 0, 'none');
  // the Earth: its lit half and its dark half
  s += circ(C[0], C[1], R, '#8fc4dc', 0, 'none');
  s += `<clipPath id="earthSunset6"><circle cx="${C[0]}" cy="${C[1]}" r="${R}"/></clipPath><g clip-path="url(#earthSunset6)">${pth('M258 200 C300 170 330 190 352 176 C390 160 396 196 372 214 C350 226 344 250 316 248 C290 256 262 236 258 200Z M300 300 C330 284 372 292 380 316 C372 346 330 366 306 344 C290 330 286 312 300 300Z M412 226 C440 220 458 246 446 274 C430 296 408 280 404 258 C402 242 404 232 412 226Z', '#a6c878', 1.8, '#6f9048') + ell(C[0], C[1], 24, 20, '#f8fafa', 1.6, '#a8bcc4') + rct(C[0], C[1] - R, R, R * 2, 'rgba(30,34,90,.62)', 0, 'none')}</g>`;
  s += circ(C[0], C[1], R, 'none', 2.6, SEPIA) + circ(C[0], C[1], 3.4, SEPIA, 0, 'none');
  // four people-and-places round the edge, feet to the ground
  const at = (deg, d) => { const a = deg * Math.PI / 180; return g(`translate(${f(C[0] + Math.cos(a) * R)},${f(C[1] + Math.sin(a) * R)}) rotate(${deg + 90})`, d); };
  const small = (sp, k) => g(`scale(${k})`, sp === PRINCESS ? princessFr6({ face: { eyes: 'closed', mouth: 'smile' } }) : person(sp, { face: { eyes: 'closed', mouth: 'smile' } }));
  s += at(180, g('translate(0,0)', leafyTree(0, 2, 46, 61, 'summer')));
  s += at(98, small(PRINCE, .24)) + at(82, small(PRINCESS, .24));
  s += at(0, rct(-17, -20, 34, 20, '#e8dcc0', 1.8) + pth('M-22 -18 L0 -38 L22 -18Z', '#8a4a36', 1.8) + rct(-6, -14, 11, 10, '#ffd860', 1.4));
  s += at(270, g('scale(.62)', bootsCat('sit', { eyes: 'closed' })));
  // which way it turns
  s += arcArrow(C[0], C[1], R + 56, 44, 14, 4) + note(462, 402, 'the Earth', 25) + note(462, 428, 'turns', 25);
  s += note(176, 408, 'sunset', 26) + ln(250, 400, 306, 392, SEPIA, 1.6);
  s += note(478, 214, 'night', 26) + note(230, 128, 'sunrise', 26, 'middle') + ln(270, 124, 322, 128, SEPIA, 1.6) + note(208, 226, 'noon', 26, 'middle');
  return s + note(300, 450, 'The sun stays where it is.', 25, 'middle') + note(300, 475, 'It’s we who turn away from its light.', 25, 'middle');
}
const ROBIN_Sunset6 = [404, 684, .8, false];
const TAPS_Sunset6 = { sunSunset6: tapSunSunset6, spadeSunset6: tapSpadeSunset6 };
const NOTE_Sunset6 = 'A wide golden evening, seen from behind them, high on the slope. The prince and the princess sit side by side in the long grass, small against the sky, each with a hand on Boots, who sits between them with his back to us and his head turned round, his eyes shut and crumbs all over his chin. The whole valley lies below: the fields, the windmill, the manor and the river full of light, and the sun just touching the far hills. Behind them the basket is empty, and the spade and the plan are quite forgotten. The robin is on the basket’s handle. Tap the sun: it sinks a little way, the evening gathers and the first star comes out, and then it slowly rises again. Tap the spade: it falls over, “flump.”, and he doesn’t look round. Beside it, where the sun goes: the Earth from over the North Pole, half in the light and half in the dark, with noon, sunset, night and sunrise round its edge and an arrow for the way it turns. “The sun stays where it is. It’s we who turn away from its light.”';
