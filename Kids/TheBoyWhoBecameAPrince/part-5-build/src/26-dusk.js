/* =====================================================================
   BACK IN THE CARRIAGE AT DUSK: pages 22 and 23
   The sun has just gone down. The same carriage as on page 2, lit now by
   its lamp, with the evening deep blue in the windows.
   ===================================================================== */

// The sky just after sundown, for a window from y0 to y1: deep blue at the
// top, and an orange glow still along the bottom.
function p5DuskSky(id, y0, y1) {
  return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${y0}" x2="0" y2="${y1}"><stop offset="0" stop-color="#27305c"/><stop offset=".48" stop-color="#4c4f86"/><stop offset=".74" stop-color="#a46e8e"/><stop offset=".9" stop-color="#ec955e"/><stop offset="1" stop-color="#ffc27a"/></linearGradient>`;
}
// A star, small and bright.
function p5Star(x, y, r) {
  return circ(x, y, r * 2.6, '#fff6cf', 0, 'none', { opacity: .18 }) + star4(x, y, r, '#fff6cf', { stroke: '#c9a44a', 'stroke-width': .8 });
}
// The lamp hung from the roof, lit; brighter now it is dark outside.
function p5Lamp() {
  return circ(764, 258, 150, 'url(#glowWarm)', 0, 'none', { opacity: .9 }) + circ(764, 258, 70, 'url(#glowWarm)', 0, 'none') +
    ln(764, 168, 764, 226, '#d9a844', 4) + pth('M744 238 L764 222 L784 238Z', '#d9a844', 2.4) + rct(747, 238, 34, 42, '#ffe7a6', 2.4, INK, { rx: 4 }) +
    pth('M764 274 C754 264 759 254 764 245 C769 254 774 264 764 274Z', '#ff9d2e', 1.4, '#d9681a') + pth('M764 270 C760 265 762 259 764 255 C766 259 768 265 764 270Z', '#fff2b0', 0, 'none') + rct(743, 280, 42, 8, '#d9a844', 2.2);
}
// The carriage at dusk, everything behind the people: the walls, the two
// windows with the evening outside, the seats, and the corners going dark
// round the lamp's light.
function p5DuskCoach() {
  let s = coachInside4();
  // through the middle window, the fields gone dark, and the first star
  const fields = p5DuskSky('skyDusk5', 196, 420) + rct(360, 190, 170, 230, 'url(#skyDusk5)', 0, 'none') + p5Star(472, 246, 7) + circ(412, 222, 1.6, '#fff6cf', 0, 'none') +
    pth('M360 360 C400 350 460 358 530 346 L530 430 L360 430Z', '#5a4f72', 1.6, '#3c3452') + pth('M360 378 C420 370 470 376 530 368 L530 430 L360 430Z', '#5b4636', 2, '#3a2b20') +
    [[388, 402, 8], [430, 396, 6], [470, 406, 9], [504, 394, 6]].map(([x, y, w]) => stump(x, y, w)).join('') + rct(360, 340, 170, 90, 'rgba(36,30,70,.45)', 0, 'none');
  s += coachWindow4(372, 206, 142, 204, fields, .7);
  // through the far one, the mountain dark against the last of the light
  const mount = p5DuskSky('skyDusk5b', 196, 420) + rct(930, 190, 190, 230, 'url(#skyDusk5b)', 0, 'none') + p5Star(1066, 226, 5) + circ(972, 244, 1.5, '#fff6cf', 0, 'none') +
    bareMountain(1024, 426, 300, 196) + rct(930, 190, 190, 240, 'rgba(40,34,84,.42)', 0, 'none');
  s += coachWindow4(946, 206, 156, 204, mount, .5);
  // the seats
  s += velvetSeat4(84, 372, 560, 424, 724) + velvetSeat4(486, 1130, 560, 424, 724);
  // the dark gathering in the corners
  s += '<radialGradient id="dusk5" gradientUnits="userSpaceOnUse" cx="764" cy="300" r="760"><stop offset="0" stop-color="#1c1638" stop-opacity="0"/><stop offset=".3" stop-color="#1c1638" stop-opacity=".06"/><stop offset="1" stop-color="#1c1638" stop-opacity=".42"/></radialGradient>';
  return s + rct(-10, -10, 1220, 820, 'url(#dusk5)', 0, 'none');
}
// The princess and the prince on their seat, as on page 2 (xs: where each
// sits), the princess with her hair down. Faces: theirs, and o.alt, a second
// face for her that a tap shows.
function p5Princess(x, face, alt) {
  const fy = 762, pr = royalSeated(PRINCESS, { arms: 'lap', face, alt });
  return ell(x, fy + 2, 130, 11, 'rgba(20,8,24,.4)', 0, 'none') + g(`translate(${x},${fy}) scale(1.84)`, fineLines(longHair4(PRINCESS, -202) + pr, .74));
}
function p5PrinceSeated(x, body) {
  const fy = 762;
  return ell(x, fy + 2, 92, 10, 'rgba(20,8,24,.4)', 0, 'none') + g(`translate(${x},${fy}) scale(1.84)`, fineLines(princeCapeSeated4() + body, .74));
}

/* ---------- page 22 ---------- */

// A hand held up, counting, palm towards us, with n fingers up (1 to 3):
// the first finger, then the middle one, then the third, the rest curled
// over with the thumb holding them down. Drawn a little larger than life so
// the fingers can be counted, with the wrist at (0,0).
function p5CountHand(n, skin) {
  let s = '';
  const fingers = [[-5.2, -10, -9, 15], [-.6, -11, -2, 17], [4, -10.4, 6, 15.5], [8, -8.6, 13, 12]];
  fingers.forEach(([x, y, tilt, len], i) => {
    if (i >= n) return;
    s += g(`translate(${x},${y}) rotate(${tilt})`, rct(-2.7, -len, 5.4, len + 4, skin, 1.7, INK, { rx: 2.7 }) + pth(`M-1.6 ${f(-len * .45)} h3.2`, 'none', .9, 'rgba(120,60,30,.5)'));
  });
  // the palm, and the fingers curled down over it
  s += pth('M-9 -8 C-10 -1 -9 6 -6 9 Q0 12 6 9 C10 5 11 -2 10.5 -8 Q1 -13 -9 -8Z', skin, 1.8);
  for (let i = n; i < 4; i++) { const [x, y] = fingers[i]; s += ell(x, y + 2.4, 2.9, 3.2, skin, 1.5); }
  // the thumb, folded across
  return s + pth('M-9.5 1 C-8 -4 -3 -5 2.5 -3 C4 -2.4 3.6 .4 2 .6 C-2 .4 -5 2.6 -7 4.4Z', skin, 1.5);
}
// Page 22: “Food, coins and wisdom,” said the king. Back in the carriage,
// nearer now: the sun has gone down, the lamp is lit, and the first star is
// out. The king counts the three gifts off on his fingers, the hand held
// up clear of his beard against the dark window; the princess and the
// prince look at him. Tap the king: he counts them again, one finger at a
// time: food… coins… and wisdom!
function p5Page22() {
  let s = p5DuskCoach() + p5Lamp();
  // the prince and the princess, turned to the king
  s += p5PrinceSeated(862, seated(PRINCE, { arms: { L: 'hold', R: 'hold' }, face: { eyes: 'open', look: -1, brows: 'normal', mouth: 'small' } }, 98));
  s += p5Princess(640, { eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' });
  // the king, counting
  const K = P5_KING22, hands = [['fing1', 1], ['fing2', 2], ['fing3', 3]].map(([cls, n]) => `<g class="${cls}">${g('translate(72,-170) rotate(-6) scale(1.42)', p5CountHand(n, KING.skin))}</g>`).join('');
  const king = fineLines(kingSeated({ arms: 'eatAway', face: { specs: false, eyes: 'open', look: 1, brows: 'normal', mouth: 'smile' } }) + hands, .74);
  s += ell(K.x, 766, 140, 12, 'rgba(20,8,24,.4)', 0, 'none');
  s += `<g data-tap="count22" data-px="${K.px}" data-py="${K.py}">` + rct(380, 330, 70, 110, 'transparent', 0, 'none') + g(`translate(${K.x},764) rotate(2) scale(1.94)`, king) + '</g>';
  return g(`translate(600,400) scale(${K.z}) translate(-540,-478)`, s);
}
// Where the king sits on page 22 (x, on the page-2 floor), how near we are
// (z), and where his counting hand ends up in the picture (px, py).
const P5_KING22 = { x: 270, z: 1.52, px: 419, py: 290 };
function tapCount22(c) {
  c.once(c.el, 'counting22', 2800);
  c.pop(372, 190, 'food…', 32);
  c.pop(500, 150, 'coins…', 32, 900);
  c.pop(700, 112, 'and wisdom!', 34, 1850);
}
// Page 22, beside the words: the three gifts. The three kings of the tale
// side by side, each over a woven picture of what he built: the grain
// store; the walls, with a bag of coins; and the tower of books. Under each,
// what it keeps safe for later: food, favours and knowledge, and how long
// each keeps: dry grain for years, silver for ever, and a book for
// hundreds of years. (Polished: the times added, every word at 24 or more.
// The pictures are as they were, a little smaller, to make room.)
function dv5Vig22() {
  let s = vigSheet('Three Gifts', 522, 30);
  // the pictures were first drawn with their ground at y 294 and what they
  // keep at 404; they are drawn the same here, scaled into a shorter space
  const cols = [110, 300, 490], R = 28, my = 116, top = 156, h = 116, w = 164, gy = 294, ky = 404, low = top + h;
  const gifts = [
    // the grain store
    g(`translate(${110 - 165 * .34},${gy}) scale(.34)`, tpStore(0, 0, 330, { hoist: false, beam: false })),
    // a stretch of the walls with a tower in it, and a bag of coins
    g(`translate(286,${gy}) scale(.36)`, tpWall(-210, -60, -120, 0) + tpWall(60, 210, -120, 0) + tpTower(-60, 60, -206, 0, [0])) +
      tpAt(348, gy + 2, tpSack(50, 54, 'weld', false), 1, .92) + tpAt(342, gy - 44, tpCoin(9), 1, 1) + tpAt(356, gy - 48, tpCoin(9), 1, 1) + tpAt(349, gy - 56, tpCoin(9), 1, 1) + tpAt(318, gy - 9, tpCoin(9), 1, 1),
    // the tower of books, with trees about it
    tpTree(436, gy, 58, 'sage', 'b') + tpTree(546, gy, 50, 'sage1', 'a') + g(`translate(490,${gy}) scale(.182)`, tpTallTower(0, 0, { id: 'tt22' }))
  ];
  const kept = [
    // (two sacks of grain, no loaf: bread doesn't keep for years)
    tpAt(94, ky, tpSack(46, 56, 'oat'), 1, .9) + tpAt(130, ky, tpSack(46, 56, 'oat'), 1, .78),
    tpAt(278, ky - 10, tpCoin(17), 1, 1) + tpAt(322, ky - 10, tpCoin(17), 1, 1) + tpAt(300, ky - 36, tpCoin(17), 1, 1),
    tpAt(490, ky, tpBookOpen(64, 'woad'), 1, 1)
  ];
  const kings = [TP_KING1, TP_KING2, TP_KING3_OLD], words = ['food', 'favours', 'knowledge'];
  const keeps = [['dry grain keeps', 'for years'], ['silver keeps', 'for ever'], ['a book keeps for', 'hundreds of years']];
  cols.forEach((x, i) => {
    // the king
    s += p5Medal('dg22k' + i, x, my, R, tpFill('oat1', 'a'), g(`translate(${x},${my}) scale(.49)`, p5WovenKing(kings[i], 0, 0)));
    // his gift, woven, on a little panel of its own
    const x0 = x - w / 2;
    s += `<clipPath id="dg22p${i}"><rect x="${x0}" y="${top}" width="${w}" height="${h}" rx="10"/></clipPath>`;
    s += g('', rct(x0, top, w, h, tpFill('woad1', 'a'), 0, 'none') + g(`translate(${x},${low - 8}) scale(.86) translate(${-x},${-gy})`, rct(x0 - 20, gy - 2, w + 40, 30, tpFill('sage', 'a'), 0, 'none') + pth(`M${x0 - 20} ${gy - 2} H${x0 + w + 20}`, 'none', 2, TP.ink) + gifts[i]), { 'clip-path': `url(#dg22p${i})` });
    s += rct(x0, top, w, h, 'none', 2.4, SEPIA, { rx: 10 });
    // what it keeps safe, and for how long
    s += ln(x, low + 6, x, low + 22, SEPIA, 3) + arrowHead(x, low + 24, Math.PI / 2, 11, 3);
    s += g(`translate(${x},${low + 76}) scale(.76) translate(${-x},${-ky})`, kept[i]);
    s += note(x, 376, words[i], 30, 'middle') + note(x, 404, keeps[i][0], 24, 'middle') + note(x, 428, keeps[i][1], 24, 'middle');
  });
  s += note(300, 470, 'all kept safe for later', 24, 'middle');
  return s;
}

/* ---------- page 23 ---------- */

// A plain gold coin, as the woodcutters were paid in. Centre (x, y).
function p5GoldCoin(x, y, r) {
  return circ(x, y, r, GOLD, 1.8, SEPIA) + circ(x, y, r * .72, 'none', 1.2, '#a87b22') + pth(`M${f(x - r * .3)} ${f(y - r * .44)} Q${f(x - r * .56)} ${f(y - r * .1)} ${f(x - r * .4)} ${f(y + r * .3)}`, 'none', 1.4, '#fff3c4');
}
// What the king remembers of the prince's journey north, in a little round
// picture of radius r centred at (0,0), drawn as Part Four drew it:
// 'robbers', keeping watch at night by lantern light; the 'windmill' working
// again, and the woodcutters' coins; the 'field', its swales full of rain;
// and 'boots', asleep on the grain sacks he saved from the rats. id: a name
// for its clip. The ring round it is left to the page.
function p5Memory(kind, id, r) {
  const k = r / 66;
  let s = '';
  if (kind === 'robbers') {
    s += rct(-r, -r, 2 * r, 2 * r, '#3d5078', 0, 'none') + circ(28 * k, -36 * k, 10 * k, '#f6e7a8', 1.6, SEPIA) + circ(-40 * k, -30 * k, 1.8 * k, '#fff6cf', 0, 'none') + circ(-14 * k, -48 * k, 1.4 * k, '#fff6cf', 0, 'none') + circ(50 * k, -6 * k, 1.4 * k, '#fff6cf', 0, 'none');
    s += pth(`M${-r} ${44 * k} Q0 ${34 * k} ${r} ${46 * k} L${r} ${r} L${-r} ${r}Z`, '#3b4a33', 1.6, SEPIA);
    const face = { eyes: 'open', brows: 'normal', mouth: 'smile' };
    s += g(`translate(${-22 * k},${72 * k}) scale(${f(.375 * k)})`, person(ROBBER_TALL_BARE, { face, arms: { L: 'down', R: 'hold' }, held: { R: g('scale(2.2)', lantern()) } }));
    s += g(`translate(${24 * k},${72 * k}) scale(${f(.4 * k)})`, person(ROBBER_SHORT_BARE, { face, arms: { L: 'hip', R: 'down' } }));
  }
  if (kind === 'windmill') {
    s += rct(-r, -r, 2 * r, 2 * r, '#a9d3ea', 0, 'none') + rct(-r, 48 * k, 2 * r, r, '#d9c48f', 1.8, SEPIA);
    s += g(`translate(${-8 * k},${60 * k}) scale(${f(.2 * k)})`, fineLines(windmillMill({ still: true, angle: 30 }), 2.4));
  }
  if (kind === 'field') {
    s += rct(-r, -r, 2 * r, 2 * r, '#8a6339', 0, 'none') + rct(-r, -r, 2 * r, 40 * k, '#cbe2ee', 0, 'none') + pth(`M${-r} ${-36 * k} Q0 ${-52 * k} ${r} ${-36 * k}`, 'none', 3, SEPIA);
    [-22, 8, 42].forEach((y, j) => {
      const d = `M${-r} ${f((y + 8) * k)} Q0 ${f((y - 8) * k)} ${r} ${f((y + 8) * k)}`;
      s += pth(d, 'none', 13 * k, SEPIA) + pth(d, 'none', 9 * k, '#a9cfe4');
      for (let x = -r + 10 * k + j * 6 * k; x < r - 4 * k; x += 22 * k) s += circ(x, (y + 12) * k - 8 * k * Math.sin((x + r) / (2 * r) * Math.PI), 7 * k, '#5f9440', 1.8, SEPIA);
    });
  }
  if (kind === 'boots') {
    // the barn: planks, a floor, and sacks of grain with Boots curled up on
    // top, fast asleep
    s += rct(-r, -r, 2 * r, 2 * r, '#c99a62', 0, 'none');
    for (let x = -r + 18 * k; x < r; x += 22 * k) s += ln(x, -r, x, r, '#9b6f3e', 1.4);
    s += rct(-r, 40 * k, 2 * r, r, '#8a6a44', 1.8, SEPIA);
    for (const [x, y, w] of [[-30, 50, 40], [6, 52, 42], [40, 50, 38], [-12, 22, 40], [22, 24, 38]]) s += g(`translate(${f(x * k)},${f(y * k)}) scale(${f(k)})`, grainSack(w, w * 1.06));
    s += g(`translate(${f(6 * k)},${f(-12 * k)}) scale(${f(.62 * k)})`, bootsCat('curl'));
    s += note(-30 * k, -26 * k, 'z', 18 * k, 'middle') + note(-42 * k, -42 * k, 'z', 22 * k, 'middle');
  }
  return `<clipPath id="${id}"><circle cx="0" cy="0" r="${f(r)}"/></clipPath><g clip-path="url(#${id})">${s}</g>`;
}
// A thought cloud from x0 to x1 and y0 to y1: n bumps, evenly spaced round
// a rounded oblong a little inside those edges, each bulging out.
function p5Cloud(x0, y0, x1, y1, n = 24) {
  const inset = 18, R = (y1 - y0) / 2 - inset, L = (x1 - x0) - 2 * inset - 2 * R, cy = (y0 + y1) / 2, xa = x0 + inset + R, xb = xa + L;
  const P = 2 * L + 2 * Math.PI * R;
  // the point a distance u round the oblong, clockwise from the top left
  const at = u => {
    if (u < L) return [xa + u, cy - R];
    u -= L;
    if (u < Math.PI * R) { const t = u / R - Math.PI / 2; return [xb + R * Math.cos(t), cy + R * Math.sin(t)]; }
    u -= Math.PI * R;
    if (u < L) return [xb - u, cy + R];
    u -= L;
    const t = u / R + Math.PI / 2;
    return [xa + R * Math.cos(t), cy + R * Math.sin(t)];
  };
  const pts = Array.from({ length: n }, (_, i) => at((i + .5) / n * P));
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  pts.forEach((p, i) => {
    const q = pts[(i + 1) % n], r = Math.hypot(q[0] - p[0], q[1] - p[1]) * .62;
    d += ` A${f(r)} ${f(r)} 0 0 1 ${f(q[0])} ${f(q[1])}`;
  });
  return pth(d + 'Z', '#fffaee', 3);
}
// Page 23: The king thought of the robbers, the windmill and the muddy
// field, and of a certain cat. The carriage at dusk, as on page 2. The
// prince has turned to look out at the mountain as it goes by; the king,
// his hand on his beard, looks at him, thinking. Above him, a thought cloud
// with the prince's journey in it: the robbers keeping watch, the
// windmill, the field with its swales full, and Boots asleep on the grain.
// The princess looks at her father: what is he thinking? Tap the cloud and
// the pictures in it come up one by one; tap the princess and she looks
// from one of them to the other.
function p5Page23() {
  let s = p5DuskCoach() + p5Lamp();
  s += p5PrinceSeated(872, princeTurned4(98, { L: 'hold', R: 'hold' }));
  s += `<g data-tap="glance23" data-px="640" data-py="300">` + p5Princess(640, { eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' }, { eyes: 'open', look: 1, brows: 'normal', mouth: 'small' }) + '</g>';
  s += ell(246, 766, 140, 12, 'rgba(20,8,24,.4)', 0, 'none');
  s += g('translate(246,764) rotate(4) scale(1.94)', fineLines(kingSeated({ arms: 'eat', face: { specs: false, eyes: 'open', look: 1, brows: 'normal', mouth: 'smile' } }), .74));
  s = g('translate(606,800) scale(1.17) translate(-606,-790)', s);
  // what he is thinking of, rising from his crown
  let t = circ(300, 190, 8, '#fffaee', 2.6) + circ(322, 162, 12, '#fffaee', 2.8) + circ(352, 132, 17, '#fffaee', 3) + p5Cloud(352, 16, 1004, 244);
  P5_THOUGHTS.forEach(([kind, x], i) => {
    t += `<g class="tb23 ${['tb23a', 'tb23b', 'tb23c', 'tb23d'][i]}">` + g(`translate(${x},116)`, p5Memory(kind, 'tm23' + i, 68)) + circ(x, 116, 68, 'none', 3, SEPIA) + '</g>';
  });
  return s + `<g data-tap="think23" data-px="676" data-py="118">${t}</g>`;
}
// The pictures in the king's thought cloud, in the order the words give
// them, and where each one is across the cloud.
const P5_THOUGHTS = [['robbers', 456, 'the robbers…'], ['windmill', 604, 'the windmill…'], ['field', 752, 'the muddy field…'], ['boots', 900, 'and Boots!']];
function tapThink23(c) {
  c.once(c.el, 'thinking23', 3400);
  P5_THOUGHTS.forEach(([kind, x, words], i) => c.pop(x, 222, words, 26, i * 800));
}
function tapGlance23(c) {
  c.once(c.el, 'glancing23', 3000);
  c.pop(716, 296, '?', 40);
}
// Page 23, beside the words: just like the kings. Four pairs, each joined
// by an "=": on the left of each, what the prince did on his journey, drawn
// as in Part Four; on the right, the same thing in the tale, woven. The
// robbers keeping watch = the raiders digging in the quarry: work for food
// (the prince's deal with the robbers, Part Four page 6, is the second
// king's deal with the raiders). Boots asleep on the grain he saved = the
// first king's store: grain kept safe. The windmill and the woodcutters'
// coins = the first coin: coins for work. The swales, from the prince's
// books = the tower of books: wisdom from books. (Polished: each name at
// 26, and no little z's over Boots, who is a little bigger.)
function dv5Vig23() {
  let s = vigSheet('Just Like the Kings', 523, 30);
  const r = 56, rows = [160, 344], cols = [159, 441];
  const woven = [
    // a raider digging in the quarry, his pickaxe up
    rct(-r, -r, 2 * r, 2 * r, tpFill('woad1', 'a'), 0, 'none') + rct(-r, 30, 2 * r, r, tpFill('oat1', 'b'), 0, 'none') + tpRock(26, 14, 60, 'oat1', 'b') + tpRock(40, -18, 40, 'oat', 'c') +
      tpAt(-20, 46, tpPerson(TP_DIGGERS[0], { arms: 'pick', stride: .5, hold: g('rotate(-38)', tpPickaxe(66)) }), 1, .34),
    // the first grain store
    rct(-r, -r, 2 * r, 2 * r, tpFill('woad1', 'a'), 0, 'none') + rct(-r, 36, 2 * r, r, tpFill('sage', 'a'), 0, 'none') + g(`translate(${-165 * .23},40) scale(.23)`, tpStore(0, 0, 330, { hoist: false, beam: false })),
    // the first coin
    rct(-r, -r, 2 * r, 2 * r, tpFill('oat1', 'a'), 0, 'none') + tpCoin(36),
    // the tower of books
    rct(-r, -r, 2 * r, 2 * r, tpFill('woad1', 'a'), 0, 'none') + rct(-r, 40, 2 * r, r, tpFill('sage', 'a'), 0, 'none') + g('translate(0,44) scale(.14)', tpTallTower(0, 0, { id: 'dt23' }))
  ];
  const pairs = [['robbers', 'work for food'], ['boots', 'grain kept safe'], ['windmill', 'coins for work'], ['field', 'wisdom from books']];
  pairs.forEach(([kind, words], i) => {
    const cx = cols[i % 2], cy = rows[i >> 1], a = cx - 71, b = cx + 71;
    let mem = kind === 'boots' ? dv5BootsOnGrain('dj23m' + i, r) : p5Memory(kind, 'dj23m' + i, r);
    // the woodcutters' coins, with the windmill
    if (kind === 'windmill') mem += p5GoldCoin(24, 30, 11) + p5GoldCoin(40, 24, 11) + p5GoldCoin(32, 12, 11);
    // and the book the prince learned about swales from
    if (kind === 'field') mem += g('translate(-2,32) rotate(-8) scale(.8)', openBook(28, '#2b4a8b'));
    s += g(`translate(${a},${cy})`, mem) + circ(a, cy, r, 'none', 3, SEPIA);
    s += p5Medal('dj23k' + i, b, cy, r, 'none', g(`translate(${b},${cy})`, woven[i]));
    s += note(cx, cy + 13, '=', 42, 'middle') + note(cx, cy + r + 34, words, 27, 'middle');
  });
  s += ln(300, 100, 300, 456, SEPIA, 1, { 'stroke-dasharray': '2 6' }) + ln(48, 262, 552, 262, SEPIA, 1, { 'stroke-dasharray': '2 6' });
  return s;
}
// Boots asleep on the grain sacks he saved from the rats, as p5Memory draws
// him in the king's thought cloud on page 23, but without the little z's,
// which are too small to read in the picture beside the words; and Boots
// himself a little bigger. A round picture of radius r centred at (0,0);
// id: a name for its clip.
function dv5BootsOnGrain(id, r) {
  const k = r / 66;
  let s = rct(-r, -r, 2 * r, 2 * r, '#c99a62', 0, 'none');
  for (let x = -r + 18 * k; x < r; x += 22 * k) s += ln(x, -r, x, r, '#9b6f3e', 1.4);
  s += rct(-r, 40 * k, 2 * r, r, '#8a6a44', 1.8, SEPIA);
  for (const [x, y, w] of [[-30, 50, 40], [6, 52, 42], [40, 50, 38], [-12, 22, 40], [22, 24, 38]]) s += g(`translate(${f(x * k)},${f(y * k)}) scale(${f(k)})`, grainSack(w, w * 1.06));
  s += g(`translate(${f(4 * k)},${f(-10 * k)}) scale(${f(.78 * k)})`, bootsCat('curl'));
  return `<clipPath id="${id}"><circle cx="0" cy="0" r="${f(r)}"/></clipPath><g clip-path="url(#${id})">${s}</g>`;
}
