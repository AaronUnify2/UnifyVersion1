/* =====================================================================
   PART FIVE: THE CARRIAGE AT SUNSET (pages 1 and 2)
   The same evening as the end of Part Four, a little later. Drawn the
   book's own way, not as a tapestry: the tale of long ago starts on page 3.
   The carriage, the old lord's house, the bare mountain, the map of the
   north and the inside of the carriage are Part Four's own drawings
   (borrowed/part-4.js).
   ===================================================================== */

// Evening light on something drawn for the daytime: every colour warmed
// and dimmed, and (k, 0 to 1) mixed with the mauve haze of far-off things.
function p5Evening(svg, k = 0) {
  const haze = [140, 123, 143];
  return svg.replace(/#([0-9a-fA-F]{6})\b/g, (m, hex) => {
    const c = [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16));
    const lit = [c[0] * .96 + 12, c[1] * .84 + 6, c[2] * .74 + 6];
    return '#' + lit.map((v, i) => Math.round(Math.min(255, v * (1 - k) + haze[i] * k)).toString(16).padStart(2, '0')).join('');
  });
}
// A long cloud lit pink and gold from underneath by the low sun.
function p5SunsetCloud(x, y, w) {
  const top = `M${x - w / 2} ${y} Q${x - w / 4} ${y - 16} ${x} ${y - 7} Q${x + w / 4} ${y - 19} ${x + w / 2} ${y} Q${x} ${y + 12} ${x - w / 2} ${y}Z`;
  return pth(top, '#c99aa8', 0, 'none', { opacity: .8 }) + pth(`M${x - w * .44} ${y + 1} Q${x} ${y + 11} ${x + w * .44} ${y + 1}`, 'none', 4, '#ffd49a', { opacity: .85, 'stroke-linecap': 'round' });
}
// A long evening shadow falling away to the right, from the sun behind us.
function p5ShadowRight(x, y, len, h, o = .2) {
  return ell(x + len / 2, y, len / 2, h / 2, `rgba(60,40,70,${o})`, 0, 'none');
}
// A puddle in the mud, holding the colours of the sky: gold at its far
// edge, where it shows the low sky, and mauve nearer us. Two ovals run
// together, so no two puddles are quite the same shape.
function p5Puddle(x, y, w, seed) {
  const q = rng(seed), h = w * .22, blobs = [[x, y, w, h]];
  for (let i = 0; i < 2; i++) blobs.push([f(x + (q() - .5) * w * 1.1), f(y + (q() - .5) * h * .8), f(w * (.4 + q() * .3)), f(h * (.7 + q() * .3))]);
  let s = blobs.map(([a, b, c, d]) => ell(a, b, c + 2, d + 1.6, '#4e381f', 0, 'none')).join('');
  s += blobs.map(([a, b, c, d]) => ell(a, b, c, d, 'url(#pud5)', 0, 'none')).join('');
  return s + pth(`M${f(x - w * .5)} ${f(y - h * .2)} Q${x} ${f(y - h * .5)} ${f(x + w * .45)} ${f(y - h * .15)}`, 'none', 2, '#fff0c4', { 'stroke-linecap': 'round', opacity: .8 });
}
// The colours a puddle holds (see p5Puddle).
function p5PuddleSky() {
  return '<linearGradient id="pud5" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe0a0"/><stop offset=".55" stop-color="#f0a872"/><stop offset="1" stop-color="#b48c98"/></linearGradient>';
}
// A broken-down fence: posts leaning every which way, and a rail fallen at
// one end. pts: the foot of each post and its height; lean in degrees.
function p5OldFence(pts) {
  let s = '';
  for (let i = 0; i + 1 < pts.length; i++) {
    const [x0, y0, h0] = pts[i], [x1, y1, h1] = pts[i + 1];
    s += ln(x0, y0 - h0 * .78, x1, y1 - h1 * .78, '#6e5236', 4.4);
    // the lower rail has come away from the last post and dropped
    s += i === pts.length - 2 ? ln(x0, y0 - h0 * .38, x1 - 4, y1 - 2, '#6e5236', 4.4) : ln(x0, y0 - h0 * .38, x1, y1 - h1 * .38, '#6e5236', 4.4);
  }
  for (const [x, y, h, lean] of pts) s += g(`translate(${x},${y}) rotate(${lean})`, rct(-3.5, -h, 7, h, '#7e5e3c', 1.8, '#3e2c1c'));
  return s;
}

/* ---------- page 1 ---------- */

// Where the old lord's house stands in the picture, and how big.
const P5_HOUSE1 = { x: 1076, y: 500, k: .24 };
// The flagpole on the house, drawn bigger than the house would draw it so
// it can be seen from so far off: the foot of the pole, and its top.
const P5_POLE1 = [P5_HOUSE1.x, P5_HOUSE1.y - 384 * P5_HOUSE1.k, P5_HOUSE1.y - 384 * P5_HOUSE1.k - 82];

// The old lord's house, far off, with its windows dark and nothing on its
// flagpole. Part Four's house draws its own pole and rope; they are taken
// off here and drawn again bigger, so the rope can move in the wind.
function p5FarHouse() {
  const { x, y, k } = P5_HOUSE1;
  let house = manorHouse({ ogre: true });
  for (const bit of [/<line x1="0" y1="-420" x2="0" y2="-540"[^>]*\/>/g, /<circle cx="0" cy="-544" r="7"[^>]*\/>/, /<path d="M3 -530 q10 40 2 96"[^>]*\/>/]) {
    if (!bit.test(house)) throw new Error('Part Four’s flagpole has changed: page 1 needs a look');
    house = house.replace(bit, '');
  }
  return p5Evening(g(`translate(${x},${y}) scale(${k})`, house), .32);
}
function p5Flagpole1() {
  const [x, foot, top] = P5_POLE1;
  let s = ln(x, foot, x, top, '#4a3a40', 4.4) + ln(x, foot, x, top, '#d8c3a8', 2) + circ(x, top - 3, 3.6, GOLD, 1.4);
  // the rope, from the top of the pole down to a cleat, with nothing on it
  s += `<g class="rope1">${pth(`M${x + 1.5} ${top + 3} Q${x + 7} ${f((top + foot) / 2)} ${x + 2} ${foot - 6}`, 'none', 1.4, '#5a4a40')}</g>`;
  return s;
}

// The princess and the prince side by side at the back window, as Part
// Three draws them, but smiling quietly instead of grinning.
function p5TwoAtWindow1() {
  const id = 'cw' + (++CW_USES), x = -56, y = -156, w = 42, h = 40;
  return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/></clipPath>` +
    `<g clip-path="url(#${id})">${head(PRINCESS, x + w * .3, y + h * .66, 9, { eyes: 'open', look: 1, mouth: 'smile' })}${head(PRINCE, x + w * .74, y + h * .64, 9, { eyes: 'open', look: 1, mouth: 'smile' })}</g>` +
    rct(x, y, w, h, 'none', 2, INK, { rx: 4 });
}
function tapClink1(c) {
  c.once(c.el, 'clinking1', 2800);
  c.pop(P5_POLE1[0] - 40, f(P5_POLE1[2] - 20), 'clink… clink…', 26);
}

// Page 1, beside the words: a flag says who is home. The old lord's house
// twice, as the evening comes on. On the left his green flag flies from the
// pole on the middle gable, the windows are lit and smoke rises from a
// chimney: the lord is at home. On the right the same house with a bare
// pole and no lights: he is away. (In the big picture the pole is bare.)
// True: a great house flew its lord's flag only when he was there, as the
// royal flag still does over a palace.
function dv5Vig1() {
  let s = vigSheet('A Flag Says Who Is Home', 501, 30);
  const W = 258, top = 88, H = 236, foot = top + H - 20, k = .38;
  [[30, true, ['flag up:', 'the lord is home']], [312, false, ['bare pole:', 'he is away']]].forEach(([x0, home, words], i) => {
    const cx = x0 + W / 2;
    let p = rct(x0, top, W, H, home ? '#f1dcb4' : '#d6dde6', 0, 'none');
    // a faint evening star or two over the empty house; a warm sky over
    // the one with its lord at home
    if (!home) p += star4(x0 + 40, top + 34, 5, '#fff6c8') + star4(x0 + 214, top + 56, 4, '#fff6c8');
    p += rct(x0, foot - 4, W, top + H - foot + 4, '#a9c27a', 0, 'none') + ln(x0, foot - 4, x0 + W, foot - 4, SEPIA, 1.6);
    // smoke from the chimney, when someone is at home to light the fire
    if (home) for (const [dx, dy, r] of [[98, 180, 6], [103, 192, 8], [99, 206, 10], [108, 220, 12]]) p += circ(cx + dx, foot - dy, r, '#e2ddd3', 1.2, '#b5ada0', { opacity: .92 });
    p += g(`translate(${cx},${foot}) scale(${k})`, manorHouse({ lit: home, flag: home }));
    s += `<clipPath id="dv1p${i}"><rect x="${x0}" y="${top}" width="${W}" height="${H}" rx="12"/></clipPath>` + g('', p, { 'clip-path': `url(#dv1p${i})` }) + rct(x0, top, W, H, 'none', 2.4, SEPIA, { rx: 12 });
    s += note(cx, top + H + 34, words[0], 28, 'middle') + note(cx, top + H + 62, words[1], 26, 'middle');
  });
  s += note(300, 432, 'A great house flew its lord’s flag', 24, 'middle') + note(300, 460, 'only when he was at home.', 24, 'middle');
  return s;
}

/* ---------- page 2 ---------- */

// The evening going past the carriage windows: a sky like the one outside on
// page 1, for a window from y0 to y1.
function p5WindowSky(id, y0, y1) {
  return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${y0}" x2="0" y2="${y1}"><stop offset="0" stop-color="#7c6c9c"/><stop offset=".45" stop-color="#d79e98"/><stop offset=".8" stop-color="#f6bb7c"/><stop offset="1" stop-color="#ffdf9a"/></linearGradient>`;
}

// A round gold medallion with a portrait in it, like those in the long
// gallery of a palace. id: a name for its clip.
function p5Medal(id, x, y, R, bg, portrait) {
  return `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${R}"/></clipPath><g clip-path="url(#${id})">${circ(x, y, R, bg, 0, 'none')}${portrait}</g>` +
    circ(x, y, R, 'none', 9, GOLD) + circ(x, y, R + 4.5, 'none', 2, SEPIA) + circ(x, y, R - 4.5, 'none', 1.6, SEPIA);
}
// One of the three kings of long ago, head and shoulders, woven, facing on
// along the line.
function p5WovenKing(sp, x, y) {
  return g(`translate(${x},${y})`, tpShape('M-54 76 C-54 46 -26 36 0 36 C26 36 54 46 56 76Z', sp.tunic, sp.k, 3) + tpLine('M-18 38 Q0 52 18 38', 3) + tpHead(sp, 0, 4, 30, { mouth: 'smile' }));
}
