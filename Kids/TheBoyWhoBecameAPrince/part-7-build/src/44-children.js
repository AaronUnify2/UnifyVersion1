/* =====================================================================
   PART SEVEN, PAGES 12 AND 16: THE CHILDREN, OUT AND IN
   Page 12: a spring morning outside the manor workshop, mending a toy
   cart with their father, planting, and asking why. (With their mother,
   on page 14, they bake.) Page 16: the long room of page 15 (hearthRoom7),
   seen from a step to the right, so that the door to the kitchen shows.
   ===================================================================== */

/* ---------- page 12: the workshop and the cart ---------- */

// The manor's workshop: a timber-framed outbuilding with a slate roof like
// the house's and its wide door standing open on a bench and tools. Its
// front corner's foot at (0, 0); it runs 350 to the left of there.
function workshopMorning7() {
  const W = 350, H = 236, oak = '#7a5636', D = '#5a3e26';
  let s = rct(-W, -H, W, H, '#ecdfc0', 2.6) + hatchFill(`M${-W} ${-H} h${W} v24 h${-W}Z`, 'hatch', .4);
  // the frame
  for (const x of [-W, -314, -112, -14]) s += rct(x, -H, 14, H, oak, 2);
  s += rct(-W, -H, W, 13, oak, 2) + rct(-98, -124, 84, 11, oak, 2) + pth('M-98 0 L-24 -113 L-14 -113 L-14 -104 L-84 0Z', oak, 2);
  // inside the open door: a bench under a wall of tools
  s += `<clipPath id="shopMorning7"><rect x="-300" y="-206" width="188" height="206"/></clipPath><g clip-path="url(#shopMorning7)">` + rct(-300, -206, 188, 206, '#5a4632', 0, 'none');
  for (let i = 1; i < 6; i++) s += ln(-300 + i * 32, -206, -300 + i * 32, -40, '#48371f', 2);
  s += rct(-300, -40, 188, 40, '#8a7350', 0, 'none');
  // a saw, a wheel waiting for spokes, and hammers, on pegs
  s += pth('M-288 -176 L-228 -166 L-228 -150 L-288 -168Z', '#b8c0c4', 1.6) + pth('M-228 -170 q18 -2 18 12 q-4 12 -18 8Z', '#a06a3c', 1.8);
  s += circ(-172, -152, 24, 'none', 9, INK) + circ(-172, -152, 24, 'none', 5.4, '#c9955a') + pth('M-196 -152 h48 M-172 -176 v48', 'none', 3, '#8a5a2c');
  for (const x of [-138, -124]) s += ln(x, -178, x, -138, INK, 5.4) + ln(x, -178, x, -138, '#b0844f', 3) + rct(x - 9, -184, 18, 10, '#6d777e', 1.6);
  s += rct(-292, -84, 150, 10, '#b0844f', 2) + rct(-284, -74, 9, 50, '#8a6038', 1.8) + rct(-160, -74, 9, 50, '#8a6038', 1.8);
  s += rct(-276, -98, 40, 14, '#d9b47c', 1.6) + pth('M-220 -84 l6 -22 h16 l6 22Z', '#5f8fae', 1.6) + ln(-210, -106, -214, -128, '#8a6038', 3) + ln(-202, -106, -196, -126, '#8a6038', 3);
  s += '</g>' + rct(-300, -206, 188, 206, 'none', 2.6);
  // its door, folded back against the wall
  s += rct(-112, -204, 34, 204, '#4f6a50', 2.4) + ln(-95, -204, -95, 0, '#3a5040', 1.6) + rct(-112, -180, 28, 6, '#5a5f66', 1.4) + rct(-112, -40, 28, 6, '#5a5f66', 1.4);
  // the roof, in the house's slates
  s += pth(`M${-W - 30} ${-H + 8} L${-W - 30} ${-H - 104} L-34 ${-H - 104} L26 ${-H + 8}Z`, MANOR.roof, 2.6);
  for (let r = 0; r < 4; r++) { let d = ''; const y = -H - 82 + r * 24, x1 = -30 + r * 14; for (let x = -W - 30 + (r % 2) * 14; x < x1 - 14; x += 28) d += `M${x} ${y} q14 10 28 0 `; s += pth(d, 'none', 1.6, MANOR.roofDark); }
  s += pth(`M${-W - 30} ${-H + 8} L26 ${-H + 8} L26 ${-H + 18} L${-W - 30} ${-H + 18}Z`, MANOR.trim, 2.2);
  // the sign over the door: a gold cog
  return s + g(`translate(-206,${-H - 4})`, circ(0, 0, 27, '#4f6a50', 2.4) + cog(17, 10, GOLD) + circ(0, 0, 5, '#4f6a50', 1.6));
}

// The children's cart, side on, going to the right; wheels on the ground at
// y = 0, about 240 long. It goes by clockwork: a key at the back and a cog
// in its side. Its front slopes down to a scoop. Drawn in parts, so that
// Boots can sit in it: the back of it first, then the front.
const CART_Morning7 = { rear: -64, front: 64, r: 31 };
function cartBackMorning7() {
  const C = CART_Morning7;
  let s = `<g class="turnMorning7">${wheel7(0, 0, 25, true)}</g>`;
  s = g(`translate(${C.rear + 16},-34)`, s) + g(`translate(${C.front + 16},-34)`, s);
  // the key that winds it, at the back
  s += ln(-104, -72, -124, -72, INK, 7) + ln(-104, -72, -124, -72, '#b8c0c4', 4) + `<g class="keyMorning7">${ell(-134, -80, 7, 9, 'none', 5.6, INK) + ell(-134, -64, 7, 9, 'none', 5.6, INK) + ell(-134, -80, 7, 9, 'none', 2.8, GOLD) + ell(-134, -64, 7, 9, 'none', 2.8, GOLD)}</g>`;
  return s + pth('M-96 -104 L104 -104 L132 -44 L-96 -44Z', '#3a5a34', 2.4);
}
function cartFrontMorning7() {
  let s = pth('M-104 -96 L66 -96 L84 -52 L140 -42 L136 -30 L-98 -30Z', '#4f8a44', 2.8);
  s += pth('M-101 -84 L68 -84 M-99 -42 L82 -42', 'none', 4, '#f0d47a');
  // the works, behind a little window
  s += rct(-88, -78, 60, 32, '#2e2014', 2, INK, { rx: 4 }) + g('translate(-68,-62)', `<g class="turnMorning7">${cog(12, 9, '#d9b46a')}</g>`) + g('translate(-46,-60) rotate(18)', `<g class="turnMorning7">${cog(8, 6, '#e8cf8a')}</g>`);
  // a red star on the side, and the axles
  s += star4(24, -64, 13, '#d2352b');
  return s;
}
function hubMorning7(x) { return circ(x, -CART_Morning7.r, 7, '#8a5a2c', 2) + circ(x, -CART_Morning7.r, 2.6, INK, 0, 'none'); }

// The middle princess up to her knees in the hole she has dug, with a
// rowan sapling in it. The hole's middle at (0, 0).
function diggingMorning7() {
  const k = 1.14, sink = 44;
  let s = ell(0, -2, 92, 22, '#4a3220', 2.4) + ell(6, 4, 78, 15, '#33210f', 0, 'none');
  s += `<clipPath id="holeMorning7"><path d="M-300 -400 H300 V0 L80 0 Q0 22 -80 0 L-300 0Z"/></clipPath><g clip-path="url(#holeMorning7)">`;
  s += sapling6('rowan', 38, 14, 176, 'spring');
  s += g(`translate(-22,${sink * k + 6}) scale(${k})`, person(MIDDLE7, { arms: { L: 'hip', R: 'reach' }, face: { eyes: 'open', look: 1, mouth: 'talk' } })) + '</g>';
  // the near edge of the hole, and the earth she threw out
  s += pth('M-94 -2 C-60 22 60 24 92 -2 C104 10 98 22 80 26 C30 36 -40 36 -84 26 C-102 20 -106 8 -94 -2Z', '#7a5636', 2.2, SEPIA);
  s += pth('M-150 30 C-146 6 -128 -10 -110 -8 C-94 -8 -84 8 -78 28 Q-114 38 -150 30Z', '#6b4a2e', 2.2, SEPIA);
  for (const [x, y] of [[-130, 12], [-112, 2], [-98, 18], [-60, 24], [20, 28], [58, 22]]) s += circ(x, y, 2.6, '#4a3220', 0, 'none');
  return s;
}
// A fat pink worm, wriggling, hanging from a hand at (0, 0).
function wormMorning7() {
  const d = 'M-16 -2 C-26 -12 -30 4 -20 8 C-8 12 -8 -8 2 -4 C14 0 12 14 24 10 C32 6 28 -4 22 -6';
  return pth(d, 'none', 9.5, INK) + pth(d, 'none', 6, '#e08a8a') + pth('M-3 -5 L1 2', 'none', 6.4, '#c86a70') + circ(21, -5, 1.2, INK, 0, 'none');
}
// The eldest holding the big book open on his two hands, looking it up.
EXTRA_POSES.bigbookMorning7 = ({ sx, sy, side, H }) => [[sx + side * H * .1, sy + H * .14], [side * H * .24, sy + H * .2]];
function readerMorning7() {
  const y = -ELDEST7.H * .5;
  const book = g(`translate(0,${f(y + 12)})`, bigBook(46));
  return person(ELDEST7, { arms: { L: 'bigbookMorning7', R: 'bigbookMorning7' }, between: book, face: { eyes: 'open', look: -1, lookDown: true, mouth: 'talk' } });
}

// Where things are (feet, and how big), how far the cart rolls, and where
// Boots is sitting, right in its way.
const P_Morning7 = { cart: [668, 742, 1.14], roll: 330, dad: [420, 746, 1.12], reader: [628, 652, 1.12], little: [900, 670, 1.16], hole: [150, 742], boots: [1078, 742, 1.1] };

// Page 12: "In the mornings they went out with the prince, to plant things
// and mend things and ask him why. And when he didn't know, they looked it
// up together."
function pMorning7() {
  const P = P_Morning7, C = CART_Morning7, [cx, cy, k] = P.cart;
  let s = rct(-10, -10, 1220, 820, 'url(#skyDay)', 0, 'none') + cloud(500, 96, 130) + cloud(1090, 74, 110);
  // the mountain, green again, and the house across the lawn
  s += mountain6('forest', { season: 'spring', cx: 620, by: 470, w: 620, carts: [.9, .1] });
  s += pth('M-10 446 C300 432 760 456 1210 440 L1210 810 L-10 810Z', '#a3c667', 2.4, '#6f8f4e');
  s += g('translate(980,474) scale(.46)', fineLines(manorHouse({}) + lordFlag7(), .6));
  s += leafyTree(1172, 520, 210, 5, 'spring') + leafyTree(500, 494, 150, 8, 'spring');
  s += g('translate(352,566)', workshopMorning7());
  // the yard's gravel before the door, daisies in the grass
  s += pth('M30 566 L262 566 C330 600 420 610 520 616 C400 650 120 650 -10 624 L-10 580Z', '#dccaa0', 2, '#a08a5a');
  s += meadow(127, 20, 1190, 590, 790, 46, '#7aa650', ['#fdfcf6', '#f3d23a', '#fdfcf6']);
  // the middle princess, planting
  s += `<g data-tap="digMorning7" data-px="${P.hole[0]}" data-py="${P.hole[1] - 170}"><g class="digMorning7">${g(`translate(${P.hole})`, diggingMorning7())}</g></g>`;
  // tools on the grass: a mallet, a saw and the pot of grease
  s += g('translate(302,776) rotate(-14)', rct(-6, -4, 62, 8, '#b0844f', 1.8, INK, { rx: 4 }) + rct(-34, -14, 34, 28, '#8a6038', 2, INK, { rx: 4 }));
  s += g('translate(540,782)', pth('M-24 0 L-20 -30 L20 -30 L24 0Z', '#8d9499', 2.2) + ell(0, -30, 20, 6, '#e3c05a', 2) + ln(6, -30, 22, -58, INK, 6) + ln(6, -30, 22, -58, '#b0844f', 3.4));
  // the eldest, looking it up, and the littlest with a worm
  s += ell(P.reader[0], P.reader[1] + 2, 44, 6, 'rgba(50,70,20,.25)', 0, 'none') + g(`translate(${P.reader[0]},${P.reader[1]}) scale(${P.reader[2]})`, `<g data-tap="bookMorning7" data-px="${P.reader[0]}" data-py="420">${rct(-64, -176, 128, 176, 'transparent', 0, 'none') + readerMorning7()}</g>`);
  s += ell(P.little[0], P.little[1] + 2, 40, 6, 'rgba(50,70,20,.25)', 0, 'none');
  s += `<g data-tap="wormMorning7" data-px="${P.little[0]}" data-py="500">${g(`translate(${P.little[0]},${P.little[1]}) scale(${P.little[2]})`, person(LITTLEST7, { arms: { L: 'down', R: 'wave' }, held: { R: `<g class="wrigMorning7">${g('translate(2,2)', wormMorning7())}</g>` }, face: { eyes: 'open', look: 1, mouth: 'talk' } }))}</g>`;
  // ---- the cart: tap it (or the wheel, or their father) and it is mended ----
  let m = rct(330, 560, 220, 200, 'transparent', 0, 'none') + rct(530, 650, 300, 110, 'transparent', 0, 'none');
  // Boots, washing, right in the way
  const [bx, by, bk] = P.boots;
  m += ell(bx, by + 2, 46, 6, 'rgba(50,70,20,.25)', 0, 'none') + `<g class="satMorning7">${g(`translate(${bx},${by}) scale(${bk})`, bootsCat('lick', {}) + sitBoot(-1) + sitBoot(1))}</g>`;
  // the prince on one knee, holding up the wheel that came off
  const hand = [78, -112];
  m += ell(P.dad[0] + 6, P.dad[1] + 2, 90, 8, 'rgba(50,70,20,.25)', 0, 'none');
  m += g(`translate(${P.dad[0]},${P.dad[1]}) scale(${P.dad[2]})`, kneelBestOne7({ far: [[40, -96], hand], near: [[10, -84], [46, -84]], face: { eyes: 'open', look: 1, mouth: 'smile' } }));
  // the cart, down on its back axle until the wheel goes on
  const ax = cx + C.rear * k, ay = cy - C.r * k;
  const near = x => g(`translate(${x},${-C.r})`, `<g class="turnMorning7">${wheel7(0, 0, C.r, false)}</g>`);
  m += `<g class="rollMorning7">` + ell(cx + 10, cy + 3, 150, 8, 'rgba(50,70,20,.28)', 0, 'none') + g(`translate(${cx},${cy}) scale(${k})`, `<g class="tiltMorning7">` + cartBackMorning7() +
    `<g class="rideMorning7">${g('translate(22,-50) scale(1.04)', bootsCat('beg', { eyes: 'wide', reach: 2, point: 2 }))}</g>` + cartFrontMorning7() + hubMorning7(C.rear) + hubMorning7(C.front) +
    near(C.front) + `<g class="onMorning7">${near(C.rear)}</g></g>`) + '</g>';
  // where the wheel goes, softly glowing
  m += `<g class="hereMorning7">${circ(ax, ay + 20, C.r * k + 4, 'rgba(255,248,206,.35)', 3, SEPIA, { 'stroke-dasharray': '8 6' })}</g>`;
  // the wheel in his hand, which flies onto the axle
  const wx = P.dad[0] + (hand[0] + 4) * P.dad[2], wy = P.dad[1] + (hand[1] - 24) * P.dad[2];
  m += `<g class="flyMorning7" style="--to:translate(${f(ax - wx)}px,${f(ay - wy)}px) rotate(360deg)">${g(`translate(${f(wx)},${f(wy)}) scale(${k})`, circ(0, 0, C.r * 1.9, 'url(#sunGlow)', 0, 'none', { class: 'glowMorning7' }) + wheel7(0, 0, C.r, false))}</g>`;
  m += circ(P.dad[0] + hand[0] * P.dad[2], P.dad[1] + hand[1] * P.dad[2], 8.4, PRINCE.skin, 2.4);
  s += `<g data-tap="cartMorning7" class="shopMorning7" data-px="${cx}" data-py="${cy - 160}">${m}</g>`;
  return s;
}
// Tap to fix: the wheel flies onto its axle, clunk; the cart sits up level,
// click; and off it goes, whirr!, and scoops up Boots. Tap again and
// everything goes back.
function tapCartMorning7(c) {
  const [cx, cy] = P_Morning7.cart, el = c.el;
  if (el._busyMorning7) return;
  el._busyMorning7 = true;
  if (el.classList.contains('fixedMorning7')) {
    el.classList.remove('fixedMorning7');
    c.pop(cx + 200, cy - 170, 'back it comes…', 32, 100);
    setTimeout(() => { el._busyMorning7 = false; }, 1500);
    return;
  }
  el.classList.add('fixedMorning7');
  c.pop(cx - 90, cy - 150, 'clunk!', 46, 700);
  c.pop(cx - 20, cy - 190, 'click!', 46, 1250);
  c.later(() => c.sparks(cx - 73, cy - 36, 14, ['#fff4c0', '#f0d47a', '#ffffff'], 120, 3), 850);
  c.pop(cx + 200, cy - 150, 'whirr!', 54, 1900);
  c.pop(P_Morning7.boots[0] - 40, cy - 210, 'mrrow?!', 46, 2950);
  setTimeout(() => { el._busyMorning7 = false; }, 3900);
}
function tapWormMorning7(c) {
  c.once(c.el, 'wriggleMorning7', 1700);
  c.pop(P_Morning7.little[0] - 6, 498, 'why is it wiggly?', 34, 100);
}
function tapDigMorning7(c) {
  c.once(c.el, 'diggingMorning7', 1300);
  c.pop(P_Morning7.hole[0] + 24, 548, 'why do trees have toes?', 30, 100);
}
function tapBookMorning7(c) {
  c.once(c.el, 'turning', 1400);
  c.pop(P_Morning7.reader[0], 438, 'here it is!', 36, 500);
}

/* ---------- beside page 12: why wheels squeak ---------- */
// The rough edge of a piece of wood, magnified, from x0 to x1 along y:
// fibres and splinters sticking out. up: 1 if the wood is above the edge.
function roughMorning7(x0, x1, y, up, seed, col) {
  const r = rng(seed);
  let d = `M${x0} ${y - up * 96} L${x0} ${y}`, x = x0;
  while (x < x1 - 14) { const w = 9 + r() * 9; d += ` L${f(x + w * .5)} ${f(y + up * (6 + r() * 9))} L${f(x + w)} ${f(y - up * r() * 3)}`; x += w; }
  let s = pth(d + ` L${x1} ${y} L${x1} ${y - up * 96}Z`, col, 2.2, SEPIA);
  for (let i = 1; i < 6; i++) s += pth(`M${x0} ${y - up * i * 15} q${f((x1 - x0) / 4)} ${4 + i} ${f((x1 - x0) / 2)} 0 t${f((x1 - x0) / 2)} 0`, 'none', 1.3, 'rgba(90,55,25,.55)');
  return s;
}
// Beside page 12: why wheels squeak. A wooden wheel on a wooden axle, and,
// through a round glass, the place where the two of them touch: dry, the
// rough wood catches and slips, catches and slips, and that shaking is the
// squeak; with a dab of grease between them they slide.
function vMorning7() {
  let s = vigSheet('Why Wheels Squeak', 712, 30);
  [168, 432].forEach((x, i) => {
    const R = 92, y = 236, id = 'lensMorning7' + i;
    // the wheel, small, on its axle, and the lines out to the glass
    s += ln(x - 90, 380, x - 62, y + 66, SEPIA, 1.6) + ln(x - 84, 386, x + 20, y + 88, SEPIA, 1.6);
    s += g(`translate(${x - 90},386)`, wheel7(0, 0, 27, false) + circ(0, 0, 5, '#8a6038', 1.6, SEPIA));
    s += `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${R}"/></clipPath><g clip-path="url(#${id})">` + rct(x - R, y - R, 2 * R, 2 * R, i ? '#f3cf5a' : '#f7edd3', 0, 'none');
    const gap = i ? 20 : 3;
    s += roughMorning7(x - R - 6, x + R + 6, y - gap, 1, 121 + i, '#d9a866') + roughMorning7(x - R + 2, x + R + 8, y + gap, -1, 125 + i, '#b88450');
    if (i) for (const [dx, dy] of [[-60, 2], [-30, -3], [2, 3], [34, -2], [64, 3]]) s += ell(x + dx, y + dy, 9, 3, 'rgba(255,248,200,.8)', 0, 'none');
    s += '</g>' + circ(x, y, R + 4, 'none', 9, '#8a5f36') + circ(x, y, R + 9, 'none', 1.6, SEPIA) + circ(x, y, R, 'none', 1.6, SEPIA);
    s += note(x, y - 48, 'wheel', 24, 'middle') + note(x, y + 62, 'axle', 24, 'middle');
    // sliding
    s += arrow7(x - 34, y - 34, x + 34, y - 34, '#9e2b2f', 3);
    s += note(x, 118, i ? 'with grease' : 'dry', 28, 'middle');
    if (!i) for (const k of [-1, 1]) for (const q of [0, 1]) s += pth(`M${x + k * (106 + q * 9)} ${y - 18} q${k * 8} 6 0 12 q${-k * 8} 6 0 12 q${k * 8} 6 0 12`, 'none', 2.4, '#9e2b2f');
    s += note(x + 44, 376, i ? 'it slides:' : 'it catches', 24, 'middle') + note(x + 44, 402, i ? 'quiet' : 'and slips: squeak!', 24, 'middle');
  });
  s += note(300, 446, 'Rough wood shakes as it rubs, and the shaking', 24, 'middle') + note(300, 471, 'is the squeak. Grease keeps the two apart.', 24, 'middle');
  return s;
}
const ROBIN_Morning7 = [312, 206, .95, false];
const TAPS_Morning7 = { cartMorning7: tapCartMorning7, wormMorning7: tapWormMorning7, digMorning7: tapDigMorning7, bookMorning7: tapBookMorning7 };
const NOTE_Morning7 = 'A bright spring morning by the manor workshop, its wide door open on a bench and tools and a gold cog over it, with the robin on its roof; across the lawn are the manor, flying the green flag, and the mountain, thick with trees. The prince kneels in his shirtsleeves, holding up a wheel that has come off the children’s green clockwork cart. The eldest looks something up in the big book, the middle princess is up to her knees in a hole, planting a young rowan, and the littlest holds up a fat pink worm. Boots sits washing, right in the cart’s way. Tap the wheel, the cart or the prince: the wheel flies onto its axle, “clunk!”, the cart sits up level, “click!”, and off it goes, “whirr!”, and scoops up Boots, “mrrow?!”; tap again and it all goes back. Tap the middle princess: “why do trees have toes?”. Tap the littlest: the worm wriggles, “why is it wiggly?”. Tap the eldest: a page turns, “here it is!”. Beside it, why wheels squeak: the wheel and its axle seen through a magnifying glass, “dry” (“it catches and slips: squeak!”) and “with grease” (“it slides: quiet”). Under it: “Rough wood shakes as it rubs, and the shaking is the squeak. Grease keeps the two apart.”';

/* ---------- page 16: the long room, a step to the right ---------- */

const PAN_OneMore7 = 340;   // how far to the right of page 15's view we stand
const DOOR_OneMore7 = { x0: 1246, x1: 1424, top: 262, floor: 566 };
// More of the long room, past the hearth: the same paper, panelling and
// boards (longRoom draws them only as far as 1200), and the door to the
// kitchen standing open on the glow of the oven. In the room's own
// coordinates.
function kitchenDoorOneMore7() {
  const wall = '#bfae8f', oak = '#7a5a3d', oakD = '#5a412c', F = ROOM.floor, D = DOOR_OneMore7;
  let s = rct(1200, 38, 420, F - 38, wall, 0, 'none');
  for (let y = 100; y < 350; y += 62) for (let x = 1216 + (y % 124 ? 46 : 0); x < 1600; x += 92) s += g(`translate(${x},${y}) scale(.9)`, pth('M-9 -10 L-6 -5 L0 -7 L6 -5 L9 -10 C12 0 10 12 0 14 C-10 12 -12 0 -9 -10Z', 'none', 1.8, '#a6946f', { opacity: .7 }));
  s += rct(1196, 374, 420, F - 374, oak, 0, 'none') + rct(1196, 366, 420, 12, oakD, 0, 'none') + pth('M1196 366 H1620 M1196 378 H1620', 'none', 2.4) + rct(1196, F - 24, 420, 26, oakD, 0, 'none') + pth(`M1196 ${F - 24} H1620 M1196 ${F + 2} H1620`, 'none', 2.6);
  for (let x = 1450; x < 1600; x += 88) s += rct(x, 396, 66, F - 440, 'none', 2.4, oakD) + rct(x + 7, 403, 52, F - 454, 'none', 1.4, 'rgba(0,0,0,.28)');
  // the floorboards, running on
  s += `<clipPath id="boardsOneMore7"><rect x="1390" y="${F}" width="260" height="300"/></clipPath><g clip-path="url(#boardsOneMore7)">` + rct(1390, F + 1, 260, 300, '#9b7750', 0, 'none');
  for (let i = 4; i < 15; i++) s += ln(600 + i * 74, F, 600 + i * 152, 800, '#5b4632', 2);
  s += '</g>' + rct(1196, -20, 420, 58, oakD, 0, 'none') + pth('M1196 38 H1620', 'none', 3) + ln(1196, 30, 1620, 30, 'rgba(0,0,0,.3)', 6);
  s += pth('M1471 36 L1471 64 Q1471 88 1488 92 Q1505 88 1505 64 L1505 36Z', oak, 2.6);
  s += pth(`M${D.x0 - 18} ${D.floor} V${D.top - 18} H${D.x1 + 18} V${D.floor}Z`, oakD, 2.8);
  return s;
}
// Through the door: the kitchen's warm wall, a shelf of blue and white
// plates, and the mouth of the bread oven, glowing.
function kitchenGlowOneMore7() {
  const { x0, x1, top, floor } = DOOR_OneMore7;
  let s = `<clipPath id="kitOneMore7"><rect x="${x0}" y="${top}" width="${x1 - x0}" height="${floor - top}"/></clipPath><g clip-path="url(#kitOneMore7)">` + rct(x0, top, 200, 320, '#f0c67a', 0, 'none');
  s += rct(x0, 520, 200, 60, '#b0713a', 2, SEPIA) + rct(x0, 306, 200, 8, '#8a5a34', 1.8, SEPIA);
  for (let i = 0; i < 5; i++) s += circ(x0 + 22 + i * 40, 288, 17, '#fbf6ea', 1.8, SEPIA) + circ(x0 + 22 + i * 40, 288, 11, 'none', 2.4, '#4a78b8');
  // the oven, brick, at the back on the right
  s += pth(`M${x1 - 84} 524 V384 Q${x1 - 30} 348 ${x1 + 20} 384 V524Z`, '#b5673f', 2.2, SEPIA) + pth(`M${x1 - 62} 480 V430 Q${x1 - 30} 398 ${x1 + 4} 430 V480Z`, '#3a1810', 2, SEPIA) + pth(`M${x1 - 56} 480 Q${x1 - 30} 430 ${x1} 480Z`, '#f08a2a', 0, 'none') + pth(`M${x1 - 44} 480 Q${x1 - 30} 450 ${x1 - 14} 480Z`, '#ffd24a', 0, 'none');
  s += circ(x1 - 30, 450, 150, 'url(#glowWarm)', 0, 'none');
  return s + '</g>' + rct(x0, top, x1 - x0, floor - top, 'none', 2.6);
}

// One finger held up: "one more". The hand, and the finger over it (held,
// with the hand at (0, 0)); H: how tall they are.
EXTRA_POSES.oneOneMore7 = ({ sx, sy, side, H }) => [[sx + side * H * .13, sy + H * .06], [sx + side * H * .11, sy - H * .13]];
function fingerOneMore7(sp) { return ln(0, 0, 0, -sp.H * .125, INK, sp.H * .042 + 4.4) + ln(0, 0, 0, -sp.H * .125, sp.skin, sp.H * .042); }

// A round honey bun, w across, its foot at (0, 0).
function bunOneMore7(w) {
  return pth(`M${-w / 2} 0 C${-w * .56} ${-w * .5} ${-w * .24} ${-w * .64} 0 ${-w * .64} C${w * .24} ${-w * .64} ${w * .56} ${-w * .5} ${w / 2} 0 Q0 ${w * .1} ${-w / 2} 0Z`, '#d98f3a', 2) + pth(`M${-w * .28} ${-w * .4} Q${-w * .06} ${-w * .58} ${w * .16} ${-w * .5}`, 'none', 3, '#ffe0a0') +
    circ(w * .16, -w * .26, 1.5, '#fff3c0', 0, 'none') + circ(-w * .1, -w * .22, 1.5, '#fff3c0', 0, 'none') + circ(w * .02, -w * .38, 1.5, '#fff3c0', 0, 'none');
}
// The tray of them, just out of the oven, its middle at (0, 0).
function trayOneMore7() {
  let s = '';
  for (const x of [-42, -14, 14, 42]) s += g(`translate(${x},-9)`, bunOneMore7(29));
  for (const x of [-56, -28, 0, 28, 56]) s += g(`translate(${x},0)`, bunOneMore7(30));
  s += pth('M-82 -5 H82 L76 9 Q0 15 -76 9Z', '#a9713c', 2.6) + ln(-72, 1, 72, 1, '#d19a5c', 2);
  let steam = '';
  for (let i = 0; i < 5; i++) steam += pth(`M${-44 + i * 22} -36 q-9 -14 0 -26 q9 -12 0 -26`, 'none', 4, '#fffaf0', { style: `animation-delay:${f(i * .5)}s`, opacity: .8 });
  return s + `<g class="steam">${steam}</g>`;
}

// Page 14's armchair a while later: the prince with the big book, looking
// round at them, already turning back to page one; the littlest beside him
// and the eldest up on the arm, in their night things, each with one
// finger up. (See readingChair76: the same chair, at the same size.)
function chairOneMore7() {
  const night = (sp, x, seat, o, d) => g(`translate(${x},0)`, `<g class="askOneMore7" style="animation-delay:${d}s">${perched7(sp, o, seat, .2)}</g>`);
  const ask = (sp, side, look) => ({ arms: { L: side < 0 ? 'oneOneMore7' : 'down', R: side > 0 ? 'oneOneMore7' : 'down' }, held: { [side < 0 ? 'L' : 'R']: fingerOneMore7(sp) }, face: { eyes: 'open', look, mouth: 'talk' } });
  let s = g('scale(1.36,.98)', armchair('back'));
  s += `<g data-tap="kidsOneMore7" data-px="120" data-py="400">` + rct(-150, -262, 100, 150, 'transparent', 0, 'none') + night(LITTLEST_NIGHT7, -82, SEAT7 + 18, ask(LITTLEST_NIGHT7, -1, 1), 0) + '</g>';
  const sp = PRINCE_HOME7, H = sp.H, r = sp.headR, waistY = -H + r * 1.15 + r * .92 + H * .03 + H * sp.torso;
  const book = `<g data-tap="bookOneMore7" data-px="300" data-py="560">${g(`translate(0,${f(waistY - 14)})`, rct(-76, -70, 152, 84, 'transparent', 0, 'none') + bigBook(44))}</g>`;
  s += seated(sp, { arms: { L: 'lapbook7', R: 'lapbook7' }, between: book, face: { eyes: 'open', look: 1, mouth: 'grin', brows: 'puzzled' } }, SEAT7);
  s += patchQuilt7(-122, 122, -SEAT7 - 8, -40, 'quiltOneMore7') + g('scale(1.36,.98)', armchair('front'));
  return s + `<g data-tap="kidsOneMore7" data-px="120" data-py="400">` + night(ELDEST_NIGHT7, -160, 196 * .98 - 8, ask(ELDEST_NIGHT7, -1, 1), .15) + '</g>';
}

// Boots awake on his cushion, sitting up, one paw high and one claw out.
// His feet at (0, 0).
function bootsOneOneMore7() {
  const was = catArm([13, -74], [36, -86], [62, -100]), now = catArm([13, -74], [32, -82], [33, -110]);
  const claw = pth('M31 -116 C30 -124 32 -131 38 -135 C38 -128 38 -121 36 -116Z', '#fffdf4', 1.8);
  return bootsCat('beg', { reach: 2, point: 1, eyes: 'bright' }).replace(was, claw + now);
}

const P_OneMore7 = { chair: [300, 794, 1.04], middle: [528, 774, 1.08], boots: [688, 722, 1.24], mum: [962, 716, 1.12] };

// Page 15: "And there was always something warm from the oven, and always
// time for one more."
function pOneMore7() {
  const P = P_OneMore7, pan = svg => g(`translate(${-PAN_OneMore7},0)`, svg);
  // the room as on page 15, and the rest of it
  let s = pan(hearthRoom7() + night7(kitchenDoorOneMore7(), .62) + kitchenGlowOneMore7());
  s += `<g data-tap="fireOneMore7" data-px="690" data-py="470">${pan(hearthBlaze7(false).replace(/arch7B/g, 'archOneMore7'))}</g>`;
  s += pan(g('translate(700,706)', hearthRug7(760)));
  // the light from the kitchen, lying across the boards
  s += pth('M906 566 L1084 566 L1190 800 L760 800Z', 'rgba(255,206,110,.3)', 0, 'none');
  s += roomLight7('darkOneMore7', false).replace('cx="760"', 'cx="560"').replace('cx="1030"', 'cx="690"').replace('cx="640"', 'cx="300"') + circ(995, 480, 300, 'url(#glowWarm)', 0, 'none', { opacity: .55 });
  // the candle on its table, the chair, and everyone in it
  s += pan(g('translate(404,760)', candleTable7()));
  s += g(`translate(${P.chair[0]},${P.chair[1]}) scale(${P.chair[2]})`, chairOneMore7());
  // the middle princess has hopped down to ask
  s += ell(P.middle[0], P.middle[1] + 2, 44, 7, 'rgba(20,10,10,.3)', 0, 'none');
  s += `<g data-tap="kidsOneMore7" data-px="${P.middle[0]}" data-py="560"><g class="askOneMore7" style="animation-delay:.3s">${g(`translate(${P.middle[0]},${P.middle[1]}) scale(${P.middle[2]})`, person(MIDDLE_NIGHT7, { arms: { L: 'down', R: 'oneOneMore7' }, held: { R: fingerOneMore7(MIDDLE7) }, face: { eyes: 'open', look: -1, mouth: 'talk' } }))}</g></g>`;
  // Boots on his cushion, asking too; his boots beside him
  const [bx, by, bk] = P.boots;
  s += g(`translate(${bx + 118},${by + 6})`, bootsPair7()) + g(`translate(${bx},${by})`, velvetCushion(176));
  s += `<g data-tap="clawOneMore7" data-px="${bx}" data-py="${by - 200}"><g class="askOneMore7" style="animation-delay:.45s">${g(`translate(${bx},${by - 38}) scale(${bk})`, bootsOneOneMore7())}</g></g>`;
  // the princess, in from the kitchen with the buns
  const mum = P.mum, tray = `translate(0,${f(-PRINCESS.H + PRINCESS.headR * 2.07 + PRINCESS.H * .3)})`;
  s += ell(mum[0], mum[1] + 2, 64, 9, 'rgba(20,10,10,.3)', 0, 'none');
  s += g(`translate(${mum[0]},${mum[1]}) scale(${mum[2]})`, person(PRINCESS, { arms: { L: 'carry', R: 'carry' }, between: `<g data-tap="bunsOneMore7" data-px="${mum[0]}" data-py="500">${g(tray, rct(-90, -70, 180, 90, 'transparent', 0, 'none') + trayOneMore7())}</g>`, face: { eyes: 'open', look: -1, mouth: 'smile' } }));
  return s;
}
function tapKidsOneMore7(c) {
  c.once(c.pg, 'askingOneMore7', 2000);
  c.pop(150, 452, 'one more!', 40, 100);
  c.pop(236, 396, 'one more!', 36, 450);
  c.pop(540, 560, 'one more!', 40, 800);
  c.pop(P_OneMore7.boots[0], 540, 'mew more!', 34, 1200);
}
function tapClawOneMore7(c) {
  c.once(c.el, 'clawOneMore7', 1200);
  c.pop(P_OneMore7.boots[0], 536, 'mew more!', 42, 100);
}
function tapBunsOneMore7(c) {
  c.once(c.el, 'steaming', 2600);
  c.pop(P_OneMore7.mum[0] - 60, 480, 'mmm…', 44, 250);
}
function tapBookOneMore7(c) {
  c.once(c.el, 'turning', 1400);
  c.pop(330, 520, 'once upon a time…', 34, 500);
}
function tapFireOneMore7(c) {
  c.once(c.el, 'roar', 1600);
  c.sparks(690, 430, 14, ['#f3d34a', '#fff3c0', '#e6bd55'], 140);
}

/* ---------- beside page 16: how warmth travels ---------- */
// Beside page 16: the three ways warmth gets from a hot thing to you.
// Touching: a bun in two cold hands. Rising: warm air and steam going up
// off it to a cold nose. Shining: the fire's glow, straight across a room.
function vOneMore7() {
  let s = vigSheet('How Warmth Travels', 715, 30);
  const red = '#c8482a', hot = (x1, y1, x2, y2) => arrow7(x1, y1, x2, y2, red, 3.4);
  // touching
  let x = 122;
  s += circ(x, 236, 74, 'url(#glowWarm)', 0, 'none') + g(`translate(${x},262)`, bunOneMore7(76));
  for (const k of [-1, 1]) {
    s += g(`translate(${x + k * 46},252) scale(${k},1)`, limb('M36 58 L22 20', 20, '#5f8fcf') + pth('M30 22 C14 26 -4 18 -10 2 C-14 -10 -10 -26 0 -26 C8 -24 6 -12 10 -8 C22 -8 32 6 30 22Z', '#f4d3b2', 2.2) + pth('M-8 -6 Q2 -4 6 6 M-6 4 Q2 6 5 14', 'none', 1.3, 'rgba(90,50,30,.6)'));
    s += hot(x + k * 16, 240, x + k * 40, 240);
  }
  // rising
  x = 300;
  s += head(LITTLEST_NIGHT7, x, 184, 28, { eyes: 'closed', mouth: 'smile' });
  s += ell(x, 324, 62, 10, '#fbf6ea', 2, SEPIA) + ell(x, 321, 44, 5, 'none', 2, '#4a78b8') + g(`translate(${x},318)`, bunOneMore7(62));
  for (const dx of [-24, 0, 24]) s += pth(`M${x + dx} 270 q-9 -10 0 -22 q8 -11 0 -21`, 'none', 4, red) + pth(`M${x + dx - 8} 236 L${x + dx} 225 L${x + dx + 8} 236`, 'none', 4, red);
  // shining
  x = 478;
  s += rct(x - 78, 232, 66, 100, '#cfc1a2', 2.2, SEPIA) + pth(`M${x - 72} 332 V270 Q${x - 46} 244 ${x - 20} 270 V332Z`, '#24150e', 2, SEPIA) + rct(x - 84, 224, 78, 11, '#e6d9bb', 2, SEPIA);
  s += pth(`M${x - 62} 326 C${x - 68} 300 ${x - 50} 292 ${x - 46} 268 C${x - 42} 292 ${x - 24} 300 ${x - 30} 326Z`, '#f08a2a', 1.6, '#b5441a') + pth(`M${x - 54} 326 C${x - 56} 312 ${x - 48} 306 ${x - 46} 294 C${x - 44} 306 ${x - 36} 312 ${x - 38} 326Z`, '#ffd24a', 0, 'none');
  s += g(`translate(${x + 44},334) scale(.94)`, bootsCat('sit', { eyes: 'closed' }));
  for (const [a, b] of [[-26, 268], [-16, 288], [-16, 308]]) s += hot(x + a, b, x + a + 36, b - (300 - b) * .1);
  // their names
  [[122, 'touching', 'straight into', 'cold hands'], [300, 'rising', 'up with the', 'warm air'], [478, 'shining', 'across the', 'room, like light']].forEach(([x, a, b, c]) => {
    s += note(x, 114, a, 28, 'middle') + note(x, 366, b, 24, 'middle') + note(x, 392, c, 24, 'middle');
  });
  s += note(300, 440, 'Warmth always goes from the hot thing', 25, 'middle') + note(300, 468, 'to the cold one.', 25, 'middle');
  return s;
}
const ROBIN_OneMore7 = [790, 208, .9, true];
const TAPS_OneMore7 = { kidsOneMore7: tapKidsOneMore7, clawOneMore7: tapClawOneMore7, bunsOneMore7: tapBunsOneMore7, bookOneMore7: tapBookOneMore7, fireOneMore7: tapFireOneMore7 };
const NOTE_OneMore7 = 'The long room of the page before, by the same firelight, seen from a step to the right, so that the door to the kitchen shows, glowing. The princess comes in from it with a tray of steaming honey buns. The prince is still in the big armchair with the book. The littlest, beside him under the quilt, the eldest, in his nightcap on the arm of the chair, and the middle princess, who has hopped down onto the rug, are all in their night things, each holding up one finger. Boots sits up on his velvet cushion by the fire, his boots off beside him, with one claw up as well. The robin is on the mantel. Tap the children: “one more!”, “one more!”, “one more!”, and “mew more!” from Boots. Tap Boots: “mew more!”. Tap the buns: they steam, “mmm…”. Tap the book: a page turns, “once upon a time…”. Tap the fire: sparks fly up. Beside it, how warmth travels: “touching: straight into cold hands” (a hot bun), “rising: up with the warm air” (to the littlest’s nose) and “shining: across the room, like light” (from the fire to Boots). Under it: “Warmth always goes from the hot thing to the cold one.”';
