/* =====================================================================
   PART SEVEN, PAGE 7: THE SAME ROOM, LATER
   The fire burned low, the full moon in the tall window, and everyone
   asleep but three.
   ===================================================================== */

// The two older children asleep on the rug, side by side under a quilt,
// their heads on a big cushion: the eldest in his nightcap, the middle
// with her plaits. Their middle at (0,0), the quilt's hem at about y = 60.
function sleepers77() {
  let s = ell(0, 66, 190, 16, 'rgba(10,10,30,.3)', 0, 'none');
  // the cushion behind their heads
  s += pth('M-150 -10 C-156 -46 -120 -58 -60 -56 L60 -56 C120 -58 156 -46 150 -10 C146 8 120 12 0 10 C-120 12 -146 8 -150 -10Z', '#e8dcc0', 2.4) + pth('M-130 -40 Q0 -54 130 -40', 'none', 2, 'rgba(120,100,70,.3)');
  // their heads, asleep
  s += head(ELDEST_NIGHT7, -50, -16, ELDEST7.headR, { eyes: 'closed', mouth: 'small' }) + ELDEST_NIGHT7.more(-50, -16, ELDEST7.headR);
  s += MIDDLE_NIGHT7.more(46, -12, MIDDLE7.headR) + head(MIDDLE_NIGHT7, 46, -12, MIDDLE7.headR, { eyes: 'closed', mouth: 'smile' });
  // the quilt, pulled up to their chins
  s += patchQuilt7(-170, 170, 8, 62, 'quilt77b');
  // a hand out on top of the quilt
  s += circ(-2, 22, 7, '#f4d3b2', 1.8);
  return s;
}

// A hand cupped beside the mouth, whispering.
EXTRA_POSES.whisper7 = ({ sx, sy, side, H, r, headCY }) => [[sx + side * H * .12, sy + H * .1], [side * r * 1.05, headCY + r * .62]];

// Where things are on page 16.
const P7_CHAIR77 = { x: 664, y: 794, k: 1.04 };
const P7_BOOTS77 = { x: 1010, y: 722, k: 1.3 };
const P7_LITTLE77 = { x: 900, y: 732, k: 1.06 };
const P7_SLEEP77 = { x: 292, y: 734, k: 1.02 };

// Page 16: “One night, the littlest princess tiptoed over to Boots and
// whispered a question in his ear. Boots opened one eye, and smiled.” The
// same room, later: the fire low, the full moon in the window and its light
// across the floor. The two older children are asleep on the rug. The
// littlest, in her nightgown, on tiptoe beside the cushion, whispers in
// Boots's ear; he has one green eye open and a tiny smile. The prince
// watches from his chair, one eyebrow up. The princess's chair is empty,
// her shawl over its arm. Tap the littlest (or
// Boots): “psst…”, a tiny “?”, and Boots's eye shuts, then opens again
// with his smile.
function p7Page7() {
  const C = P7_CHAIR77, B = P7_BOOTS77, L = P7_LITTLE77, Z = P7_SLEEP77;
  let s = hearthRoom7({ low: true });
  s += hearthBlaze7(true);
  s += g('translate(700,706)', hearthRug7(760));
  // the moonlight, from the window across the floor
  s += pth('M116 492 L416 492 L640 800 L300 800Z', 'rgba(210,222,255,.13)', 0, 'none');
  s += roomLight7('dark77', true);
  // the princess's empty chair, her shawl over its arm
  s += g('translate(118,772) scale(.86)', armchair('back') + armchair('front') + pth('M92 -170 C120 -186 150 -170 140 -120 L136 -60 Q124 -50 112 -60 L104 -120Z', '#d8c49a', 2.2) + pth('M104 -110 L136 -110', 'none', 3, '#9e2b2f'));
  // the prince in his chair, watching
  s += g(`translate(${C.x},${C.y}) scale(${C.k})`, readingChair76(C, true));
  // the older two, asleep on the rug
  s += g(`translate(${Z.x},${Z.y}) scale(${Z.k})`, sleepers77());
  s += pth('M116 492 L416 492 L640 800 L300 800Z', 'rgba(210,222,255,.08)', 0, 'none');
  // Boots on his cushion, his boots beside him, and the littlest at his ear
  const awake = curledBoots7('wink', true), asleep = curledBoots7('closed');
  s += g(`translate(${B.x + 126},${B.y - 4})`, bootsPair7());
  s += g(`translate(${B.x},${B.y})`, velvetCushion(176));
  const kid = person(LITTLEST_NIGHT7, { arms: { L: 'down', R: 'whisper7' }, tilt: 14, face: { eyes: 'open', look: 1, mouth: 'small' } });
  s += `<g data-tap="psst77" data-px="${L.x}" data-py="${L.y - 100}">${rct(L.x - 50, L.y - 140, 230, 150, 'transparent', 0, 'none')}` +
    g(`translate(${L.x},${L.y}) scale(${L.k}) rotate(10)`, kid) +
    g(`translate(${B.x + 4},${B.y - 34}) scale(${B.k})`, `<g class="awake77">${awake}</g><g class="asleep77">${asleep}</g>`) +
    `<g class="ask77">${g(`translate(${L.x + 44},${L.y - 184})`, circ(0, 0, 18, '#fbf8ef', 1.8, SEPIA) + circ(-12, 20, 4, '#fbf8ef', 1.2, SEPIA) + `<text x="0" y="8" text-anchor="middle" font-family="${HAND}" font-size="26" font-weight="bold" fill="#9e2b2f">?</text>`)}</g></g>`;
  return s;
}
function tapPsst77(c) {
  if (c.el.classList.contains('asking77')) return;
  c.once(c.el, 'asking77', 3400);
  c.pop(P7_LITTLE77.x - 40, P7_LITTLE77.y - 160, 'psst…', 28, 300);
}

// A question on its way up the chain: a red "?" in a white bubble, part way
// from a to b, with a red arrow on toward b. An answer on its way down: a
// little scroll tied with red, with a blue arrow. (Part Five's marks,
// drawn bigger.)
function chainArrow7(x, y, b, col) {
  const d = Math.hypot(b[0] - x, b[1] - y), ux = (b[0] - x) / d, uy = (b[1] - y) / d, cx = x + ux * 26, cy = y + uy * 26;
  return pth(`M${f(cx + ux * 20)} ${f(cy + uy * 20)} L${f(cx - uy * 9)} ${f(cy + ux * 9)} L${f(cx + uy * 9)} ${f(cy - ux * 9)}Z`, col, 1.4, SEPIA);
}
function chainAsk7(a, b, t) {
  const x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t;
  return chainArrow7(x, y, b, '#9e2b2f') + circ(x, y, 16, '#fbf6ea', 2, SEPIA) + `<text x="${f(x)}" y="${f(y + 9)}" font-family="${HAND}" font-size="28" font-weight="bold" fill="#9e2b2f" text-anchor="middle">?</text>`;
}
function chainAnswer7(a, b, t) {
  const x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t;
  return chainArrow7(x, y, b, '#2d5a87') + rct(x - 16, y - 8, 32, 16, '#fbf6ea', 1.8, SEPIA) + ell(x - 16, y, 4, 8, '#e9dcc0', 1.6, SEPIA) + ell(x + 16, y, 4, 8, '#e9dcc0', 1.6, SEPIA) + rct(x - 3, y - 8, 6, 16, '#9e2b2f', 0, 'none');
}
// Someone's head and shoulders, in a round gold frame of radius R at
// (x, y). k makes them bigger or smaller in it.
function chainBust7(x, y, R, sp, face, id, extra = '') {
  const k = R * .4 / sp.headR, hy = -sp.H + sp.headR * 1.15;
  const inner = rct(-R, -R, 2 * R, 2 * R, '#efe3c4', 0, 'none') + g(`translate(0,${f(-R * .12 - hy * k)}) scale(${f(k)})`, person(sp, { arms: { L: 'down', R: 'down' }, face })) + extra;
  return g(`translate(${x},${y})`, `<clipPath id="${id}"><circle cx="0" cy="0" r="${R}"/></clipPath><g clip-path="url(#${id})">${inner}</g>` + circ(0, 0, R + 4, 'none', 8, GOLD) + circ(0, 0, R + 8, 'none', 1.8, INK) + circ(0, 0, R, 'none', 1.8, INK));
}
function chainPlace7(x, y, R, inner, id) {
  return g(`translate(${x},${y})`, `<clipPath id="${id}"><circle cx="0" cy="0" r="${R}"/></clipPath><g clip-path="url(#${id})">${rct(-R, -R, 2 * R, 2 * R, '#efe3c4', 0, 'none') + inner}</g>` + circ(0, 0, R + 4, 'none', 8, GOLD) + circ(0, 0, R + 8, 'none', 1.8, INK) + circ(0, 0, R, 'none', 1.8, INK));
}

// Page 16, beside the words: the smallest link. The golden chain one last
// time, as Part Five drew it, running down from the king's tower to the
// prince's house, a wise neighbour, a farmer, a child, and at the very end
// the smallest link of all: a child asking a cat. A question goes up one
// link and an answer comes down another.
function p7Vig7() {
  let s = vigSheet('The Smallest Link', 707, 30);
  // where the frames hang, from the top of the chain to the bottom: each
  // further down is bigger, and the last, the smallest link, is biggest
  const R = [18, 20, 22, 24, 26, 46], A = [522, 104], u = [-.795, .607];
  const P = [];
  let t = 0;
  R.forEach((r, i) => { if (i) t += R[i - 1] + r + 46; P.push([A[0] + u[0] * t, A[1] + u[1] * t, r]); });
  // the chain itself, bold, between the frames
  for (let i = 0; i < 5; i++) {
    const [ax, ay, ar] = P[i], [bx, by, br] = P[i + 1];
    s += p5MapChain(ax + u[0] * (ar + 8), ay + u[1] * (ar + 8), bx - u[0] * (br + 8), by - u[1] * (br + 8), 2.2);
  }
  // the king's tower, the prince's house with the new lord's green flag, a
  // wise neighbour, a farmer, a child
  s += chainPlace7(P[0][0], P[0][1], P[0][2], g('translate(0,20) scale(.5)', p5MapTower(0, 0, true)), 'cl7a');
  s += chainPlace7(P[1][0], P[1][1], P[1][2], g('translate(-6,12) scale(1)', p5MapHall(0, 0, '#4f7d3a', true)), 'cl7b');
  s += chainBust7(P[2][0], P[2][1], P[2][2], FIELD_WIFE, { eyes: 'open', mouth: 'smile', old: true }, 'cl7c');
  s += chainBust7(P[3][0], P[3][1], P[3][2], FIELD_FARMER, { eyes: 'open', mouth: 'smile' }, 'cl7d');
  s += chainBust7(P[4][0], P[4][1], P[4][2], ELDEST7, { eyes: 'open', mouth: 'grin' }, 'cl7e');
  // the smallest link: the littlest, whispering in Boots's ear
  const [cx, cy, cr] = P[5];
  const small = rct(-cr, -cr, 2 * cr, 2 * cr, '#efe3c4', 0, 'none') + rct(-cr, 16, 2 * cr, cr, '#8e2238', 0, 'none') +
    head(LITTLEST_NIGHT7, -16, 2, 17, { eyes: 'open', look: 1, mouth: 'small' }) + LITTLEST_NIGHT7.more(-16, 2, 17) + circ(3, 11, 5, LITTLEST7.skin, 1.4) +
    catHead(20, 10, 19, 'wink') + pth('M14 18.5 Q20 22 26 18.5', 'none', 1.4, INK);
  s += chainPlace7(cx, cy, cr, small, 'cl7f');
  // a question going up one link, an answer coming down another
  s += chainAsk7([P[4][0], P[4][1]], [P[3][0], P[3][1]], .5);
  s += chainAnswer7([P[2][0], P[2][1]], [P[3][0], P[3][1]], .5);
  // the names
  const left = (i, text) => note(P[i][0] - P[i][2] - 16, P[i][1] + 8, text, 24, 'end');
  const right = (i, text, dy = 8) => note(P[i][0] + P[i][2] + 16, P[i][1] + dy, text, 24);
  s += left(0, 'the king') + left(1, 'the prince') + right(2, 'a wise', -4) + right(2, 'neighbour', 22) + right(3, 'a farmer') + right(4, 'a child');
  s += right(5, 'a child', -2) + right(5, 'asking a cat', 24);
  s += note(300, 470, 'Anyone can ask, and anyone might know.', 24, 'middle');
  return s;
}
