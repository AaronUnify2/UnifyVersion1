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

// Page 1: “At sunset, on the last stretch of road, the king grew quiet.
// These lands were in such a muddle, their lord must be missing.”
// The sun is going down behind the carriage, in the west, and it throws long
// shadows to the right. Ahead, at the foot of the bare mountain, stands the
// old lord's house, its windows dark and its flagpole empty. All round are
// stumps and muddy fields with the sky in their puddles. At the front window
// the king looks out, quiet. Tap the carriage and he says "hmm…"; tap the
// flagpole and its empty rope clinks in the wind.
function p5Page1() {
  const r = rng(5011);
  let s = eveningSky4() + p5PuddleSky();
  // the sun, going down behind the hills
  s += circ(150, 456, 270, 'url(#glowWarm)', 0, 'none') + circ(150, 456, 50, '#fff0bd', 0, 'none');
  for (const [x, y, w] of [[340, 156, 300], [720, 92, 230], [1030, 200, 250], [560, 270, 210], [180, 318, 180], [880, 330, 160]]) s += p5SunsetCloud(x, y, w);
  s += star4(1096, 62, 7, '#fff6d0') + star4(944, 38, 5, '#fff6d0');
  // the far hills, mauve in the haze
  s += pth('M-10 478 C110 452 240 470 360 458 C460 448 540 470 640 466 C780 460 900 440 1040 452 C1110 458 1160 448 1210 452 L1210 560 L-10 560Z', '#8c7b8f', 2, '#665a6e');
  // the bare mountain, in the last of the light
  s += p5Evening(bareMountain(610, 506, 900, 384), .3);
  // the far fields, under the mountain
  s += pth('M-10 486 C200 474 420 494 640 488 C840 482 1000 496 1210 488 L1210 560 L-10 560Z', '#97805e', 2, '#6e5a3e');
  s += p5FarHouse();
  const px = P5_POLE1[0], py = P5_POLE1[2];
  s += `<g data-tap="clink1" data-px="${px}" data-py="${f(py - 30)}">${rct(px - 70, f(py - 30), 140, 150, 'transparent', 0, 'none')}${p5Flagpole1()}</g>`;
  // the muddy fields, all stumps, with the road winding through them
  s += pth('M-10 512 C240 500 520 522 780 510 C940 502 1080 512 1210 506 L1210 810 L-10 810Z', '#86653f', 2.4, '#5e4426');
  for (const [y, a, b] of [[536, 560, 900], [552, 600, 980], [570, 640, 1040], [530, 120, 420], [548, 60, 470], [568, 0, 500]]) s += pth(`M${a} ${y + 4} Q${(a + b) / 2} ${y - 6} ${b} ${y}`, 'none', 2.4, '#6b4c2c', { opacity: .7 });
  [[230, 592, 46], [470, 560, 30], [930, 548, 34], [1150, 566, 26], [80, 624, 36], [700, 548, 22]].forEach(([x, y, w], i) => { s += p5Puddle(x, y, w, 5020 + i); });
  // the road, from behind us, round and away to the house
  s += pth('M-10 676 C160 664 360 660 560 652 C760 644 900 620 980 580 C1030 554 1050 530 1062 506 L1088 506 C1082 534 1070 566 1036 600 C960 668 780 712 560 724 C360 734 160 740 -10 750Z', '#d8b47e', 2.2, '#8a6a40');
  s += pth('M40 708 C300 696 620 690 880 650 M960 618 C1010 584 1040 552 1070 516', 'none', 3, 'rgba(140,100,60,.35)', { 'stroke-linecap': 'round' });
  // a puddle on the road itself, under the carriage
  s += p5Puddle(820, 700, 34, 5027);
  s += p5OldFence([[874, 624, 34, -6], [918, 606, 30, 4], [958, 588, 27, -14], [994, 572, 24, 22]]);
  for (let i = 0; i < 40; i++) {
    const t = r(), y = 520 + t * 150, x = r() * 1200, w = 7 + t * 12;
    // not on the road, nor where the carriage goes
    const roadY = x < 560 ? 664 - (x / 560) * 12 : 652 - ((x - 560) / 520) * 146;
    if (y > roadY - 30 - t * 10 && y < roadY + 80) continue;
    if (x > 1000 && y < 560) continue;
    s += stump(x, y, w);
  }
  // the carriage, with its long shadow running on ahead of it
  s += p5ShadowRight(330, 712, 620, 40);
  const coach = northCoach({ king: { eyes: 'open', look: 1, lookDown: true, brows: 'worried', mouth: 'flat' }, two: false }) + p5TwoAtWindow1();
  const lamps = [-92, 92].map(x => circ(x, -163, 30, 'url(#glowWarm)', 0, 'none') + circ(x, -163, 3.4, '#fff6c8', 0, 'none')).join('');
  const hmm = `<g class="kh1">${windowFace(KING, 14, -156, 42, 40, { eyes: 'open', look: -1, brows: 'puzzled', mouth: 'puzzled' }, 11.5)}</g>`;
  s += `<g data-tap="hmm1" data-px="380" data-py="390">${g('translate(330,700) scale(1.46)', rct(-72, -262, 176, 90, 'transparent', 0, 'none') + p5Evening(coach + hmm) + lamps)}</g>`;
  // the verge in front, and a big old stump for the robin
  s += pth('M-10 760 C240 744 560 770 860 756 C1000 750 1120 742 1210 736 L1210 810 L-10 810Z', '#8a8a4a', 2.4, '#5f5f2e');
  s += stump(1104, 770, 30);
  s += longGrass(30, 806, 200, 66, 5012, '#7a7a3a') + longGrass(940, 806, 120, 50, 5013, '#7a7a3a');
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
function tapHmm1(c) {
  c.once(c.el, 'hmming1', 2600);
  c.pop(400, 330, 'hmm…', 40);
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
// Page 2: “Do you know how my family came to be kings?” he asked the prince.
// Inside the carriage, as on Part Four's page 18, with the low sun coming in
// gold through the window. The king leans in towards the prince and asks.
// The princess, between them, smiles with her eyes shut: she has heard this
// story many, many times. The prince turns to the king, all ears. Tap the
// princess and she mouths "long, long ago…" along with him; tap the prince
// and he leans in.
function p5Page2() {
  let s = coachInside4();
  // through the middle window, the stumps and the mud going by, and the sun
  const fields = p5WindowSky('skyWin5', 196, 420) + rct(360, 190, 170, 230, 'url(#skyWin5)', 0, 'none') + circ(392, 372, 110, 'url(#glowWarm)', 0, 'none') + circ(392, 372, 20, '#fff0bd', 0, 'none') +
    pth('M360 360 C400 350 460 358 530 346 L530 430 L360 430Z', '#8c7b8f', 1.6, '#665a6e') + pth('M360 378 C420 370 470 376 530 368 L530 430 L360 430Z', '#86653f', 2, '#5e4426') +
    [[388, 402, 8], [430, 396, 6], [470, 406, 9], [504, 394, 6]].map(([x, y, w]) => stump(x, y, w)).join('') + ell(450, 414, 22, 4, '#f0a872', 1.4, '#4e381f');
  s += coachWindow4(372, 206, 142, 204, fields, .7);
  // through the far one, the bare mountain in the last of the light
  const mount = p5WindowSky('skyWin5b', 196, 420) + rct(930, 190, 190, 230, 'url(#skyWin5b)', 0, 'none') + p5Evening(bareMountain(1024, 426, 300, 196), .25);
  s += coachWindow4(946, 206, 156, 204, mount, .5);
  // the seats
  s += velvetSeat4(84, 372, 560, 424, 724) + velvetSeat4(486, 1130, 560, 424, 724);
  const k = 1.84, fy = 762;
  // the prince, at the far end, turned to the king
  const prince = princeCapeSeated4() + seated(PRINCE, { arms: { L: 'hold', R: 'hold' }, face: { eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' } }, 98);
  s += `<g data-tap="lean2" data-px="860" data-py="300">` + rct(800, 340, 144, 424, 'transparent', 0, 'none') + ell(872, fy + 2, 92, 10, 'rgba(20,8,24,.4)', 0, 'none') + `<g class="lean2">${g(`translate(872,${fy}) scale(${k})`, fineLines(prince, .74))}</g></g>`;
  // the princess: she knows how this story goes
  const pr = royalSeated(PRINCESS, { arms: 'lap', face: { eyes: 'closed', brows: 'normal', mouth: 'smile' }, alt: { eyes: 'closed', brows: 'normal', mouth: 'O' } });
  s += `<g data-tap="mouth2" data-px="640" data-py="300">` + ell(640, fy + 2, 130, 11, 'rgba(20,8,24,.4)', 0, 'none') + g(`translate(640,${fy}) scale(${k})`, fineLines(longHair4(PRINCESS, -202) + pr, .74)) + '</g>';
  // the king, leaning in to ask
  s += ell(246, fy + 4, 140, 12, 'rgba(20,8,24,.4)', 0, 'none');
  s += g(`translate(246,${fy + 2}) rotate(4) scale(1.94)`, fineLines(kingSeated({ arms: 'rest', face: { specs: false, eyes: 'open', look: 1, brows: 'normal', mouth: 'small' } }), .74));
  // the lamp, lit
  s += circ(764, 262, 90, 'url(#glowWarm)', 0, 'none', { opacity: .7 }) + ln(764, 168, 764, 226, '#d9a844', 4) + pth('M744 238 L764 222 L784 238Z', '#d9a844', 2.4) + rct(747, 238, 34, 42, 'rgba(255,220,130,.95)', 2.4, INK, { rx: 4 }) +
    pth('M764 273 C756 265 761 256 764 248 C767 256 772 265 764 273Z', '#ff9d2e', 1.4, '#d9681a') + rct(743, 280, 42, 8, '#d9a844', 2.2);
  // the low sun, slanting in gold through the window and across the carriage
  s += '<linearGradient id="beam5" gradientUnits="userSpaceOnUse" x1="443" y1="206" x2="700" y2="640"><stop offset="0" stop-color="#ffc478" stop-opacity=".3"/><stop offset="1" stop-color="#ffc478" stop-opacity="0"/></linearGradient>';
  s += pth('M380 214 L506 214 L880 690 L620 690Z', 'url(#beam5)', 0, 'none');
  return g('translate(606,800) scale(1.17) translate(-606,-790)', s);
}
function tapMouth2(c) {
  c.once(c.el, 'mouthing2', 2600);
  c.pop(640, 150, 'long, long ago…', 30);
}
function tapLean2(c) {
  c.once(c.el, 'leaning2', 2200);
  c.pop(900, 160, 'how?', 36);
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
// Page 2, beside the words: the line of kings. The first, second and third
// kings of the tale, woven as on the pages that follow, each with what he
// gave the kingdom: a sack of grain, a coin and a book. Then a dotted line
// of crowns for all the kings in between, and at the end of it, this king.
function p5Vig2() {
  let s = vigSheet('The Line of Kings', 502, 30);
  const R = 58, top = 166, low = 364;
  const kings = [[TP_KING1, 110, 'oat1', g('translate(150,232) scale(.64)', tpSack(46, 56, 'oat')), 'first king'],
    [TP_KING2, 300, 'oat1', g('translate(344,212)', tpCoin(20)), 'second king'],
    [TP_KING3_OLD, 490, 'oat1', g('translate(534,232) scale(.78)', tpBookOpen(46, 'madder')), 'third king']];
  kings.forEach(([sp, x, bg, gift, label], i) => {
    s += p5Medal('lk5' + i, x, top, R, tpFill(bg, 'a'), p5WovenKing(sp, x, top)) + gift + note(x, top + R + 38, label, 24, 'middle');
    if (i < 2) s += ln(x + R + 12, top, x + 190 - R - 16, top, SEPIA, 3) + arrowHead(x + 190 - R - 14, top, 0, 13, 3);
  });
  // all the kings in between
  s += pth(`M${490 + R + 6} ${top + 26} C600 ${top + 90} 590 ${low - 10} 520 ${low}`, 'none', 3.4, SEPIA, { 'stroke-dasharray': '2 9', 'stroke-linecap': 'round' });
  const crowns = [470, 410, 350, 290, 230], ends = [520].concat(crowns.flatMap(x => [x + 22, x - 22]), [110 + R + 18]);
  for (let i = 0; i < ends.length; i += 2) s += ln(ends[i], low, ends[i + 1], low, SEPIA, 3.4, { 'stroke-dasharray': '2 9', 'stroke-linecap': 'round' });
  s += arrowHead(110 + R + 14, low, Math.PI, 13, 3) + crowns.map(x => crown(x, low + 2, .2)).join('');
  s += note(350, low + 50, 'and many more', 24, 'middle');
  // and this king, in the carriage today
  const now = rct(40, low + 40, 140, 60, '#9e2b2f', 2.6) + pth(`M60 ${low + 48} Q110 ${low + 74} 160 ${low + 48} L160 ${low + 36} Q110 ${low + 56} 60 ${low + 36}Z`, '#fbf6ea', 2.2) + head(KING, 110, low + 4, 30, { eyes: 'open', mouth: 'smile' });
  s += p5Medal('lk5now', 110, low, R, '#f2d9a8', now) + note(110, low + R + 36, 'the king today', 24, 'middle');
  return s;
}
