/* =====================================================================
   PART SEVEN, THE END: UNDER THE LIME
   The book's last picture. A summer afternoon in the manor garden, under
   the big lime grown from the sapling the prince and the princess planted
   at the end of Part Six, humming with bees in its flowers. Everyone is
   reading. The prince sits on the grass with his knees up and a book on
   them, just as the boy sat under his tree at the very start; the eldest
   sits facing him the same way. The middle princess reads on the rug. The
   littlest sits on the princess's lap with her book upside down. Boots
   lies along the low branch above the prince, reading over his shoulder,
   and the robin sits on the branch beside him.
   ===================================================================== */

// Where things are on the end page (feet, and how big).
const P7_LIME_E = { x: 820, y: 700, cx: 790, cy: 196, rx: 480, ry: 246 };
const P7_PRINCE_E = { x: 656, y: 736, k: 1.1 };
const P7_ELDEST_E = { x: 384, y: 744, k: 1.1 };
const P7_MIDDLE_E = { x: 214, y: 764, k: 1.12 };
const P7_MOTHER_E = { x: 1008, y: 752, k: 1.08 };
const P7_BOOTS_E = { x: 720, y: 520, k: 1.05 };
// the low branch, from the trunk out to the left: its ends and the bend
// between them, and where along it (t from 0 to 1) any point is
const P7_BRANCH_E = [[806, 520], [640, 536], [430, 560]];
function branchAt7(t) {
  const [a, b, c] = P7_BRANCH_E, u = 1 - t;
  return [u * u * a[0] + 2 * u * t * b[0] + t * t * c[0], u * u * a[1] + 2 * u * t * b[1] + t * t * c[1]];
}

/* ---------- reading on the grass ---------- */

// Someone sitting on the grass side on, facing right, knees up and a book
// open on them: the boy's own way of reading under his tree in Part One
// (boySit 'read'), for anyone drawn with person()'s colours. Feet of the
// sitter at (0, 0), drawn at sp's height.
function sitRead7(sp, face, book) {
  const k = sp.H / BOY.H, r = sp.headR / k;
  let s = '';
  for (const [hip, knee, foot] of [[[-6, -16], [38, -56], [72, -6]], [[10, -16], [54, -50], [88, -4]]]) {
    s += limb(`M${hip[0]} ${hip[1]} L${knee[0]} ${knee[1]}`, 19, sp.pants);
    s += limb(`M${knee[0]} ${knee[1]} L${foot[0]} ${foot[1]}`, 15, sp.socks || sp.pants);
    s += ell(foot[0] + 7, foot[1] + 1, 12, 7, sp.shoes, 2.5);
  }
  const sx = -4, sy = -88;
  s += rct(sx - 8, sy - 10, 16, 16, sp.skin, 2.5);
  s += pth(`M${sx - 26} ${sy + 6} Q${sx - 26} ${sy - 3} ${sx - 18} ${sy - 3} L${sx + 18} ${sy - 3} Q${sx + 26} ${sy - 3} ${sx + 26} ${sy + 6} L24 -8 Q2 0 -22 -8Z`, sp.vest || sp.shirt, 2.5);
  s += pth(`M${sx - 10} ${sy - 3} L${sx} ${sy + 20} L${sx + 10} ${sy - 3}Z`, sp.shirt, 2);
  for (let i = 0; i < 3; i++) s += circ(sx + 1 + i * 2, sy + 26 + i * 10, 2.2, GOLD, 1);
  const arms = [[[sx - 22, sy + 8], [sx - 12, -42], [26, -62]], [[sx + 22, sy + 8], [40, -44], [64, -70]]];
  for (const [sh, el, ha] of arms) s += limb(`M${f(sh[0])} ${f(sh[1])} L${f(el[0])} ${f(el[1])} L${f(ha[0])} ${f(ha[1])}`, 12, sp.shirt);
  s += g('translate(45,-68) rotate(-8)', book);
  for (const [, , ha] of arms) s += circ(ha[0], ha[1], 7.5, sp.skin, 2.2);
  const hx = sx + 6, hy = sy - r * 1.02;
  s += g(`rotate(10 ${hx} ${f(hy + r)})`, head(sp, hx, hy, r, face));
  return g(`scale(${f(k)})`, s);
}

// Someone sitting on the rug in a skirt, front on, the skirt spread round
// them, with o's arms and face (and o.between for what is in their lap).
// Feet at (0, 0).
function sitSkirt7(sp, o) {
  const H = sp.H, r = sp.headR, headCY = -H + r * 1.15, shY = headCY + r * .92 + H * .03, waistY = shY + H * sp.torso;
  const seat = H * .1, hipW = H * .14 * .8, id = 'skirt7_' + (++PERCH_USES7);
  let s = '';
  // toes peeping out from under the hem
  for (const side of [-1, 1]) s += ell(side * H * .16, -H * .012, H * .05, H * .026, sp.shoes, 2.2);
  // the skirt, spread round her on the rug
  const w0 = hipW * 1.1, w1 = H * .3;
  s += pth(`M${f(-w0)} ${f(-seat - H * .02)} C${f(-w1 * .9)} ${f(-seat)} ${f(-w1 * 1.1)} ${f(-H * .03)} ${f(-w1)} ${f(-H * .006)} Q0 ${f(H * .024)} ${f(w1)} ${f(-H * .006)} C${f(w1 * 1.1)} ${f(-H * .03)} ${f(w1 * .9)} ${f(-seat)} ${f(w0)} ${f(-seat - H * .02)}Z`, sp.shirt, 2.4);
  s += pth(`M${f(-w1 * .5)} ${f(-seat * .6)} Q${f(-w1 * .3)} ${f(-H * .02)} ${f(-w1 * .4)} ${f(-H * .004)} M${f(w1 * .5)} ${f(-seat * .6)} Q${f(w1 * .3)} ${f(-H * .02)} ${f(w1 * .4)} ${f(-H * .004)}`, 'none', 1.4, 'rgba(30,40,80,.3)');
  // the body above the waist
  s += `<clipPath id="${id}"><rect x="${-H}" y="${f(-H * 2)}" width="${2 * H}" height="${f(H * 2 - seat - H * .015)}"/></clipPath>`;
  s += `<g clip-path="url(#${id})">${g(`translate(0,${f(-seat - waistY)})`, person(sp, o))}</g>`;
  return s;
}

// A picture book, open, with pictures on its pages: a little house with a
// red roof, and the sun over a green hill. Turned upside down, the sun is
// at the bottom, so you can tell. Centred at (0, 0), 2w across.
function pictureBook7(w, cover = '#9e2b2f') {
  const h = w * .62;
  let s = pth(`M${-w * 1.04} ${f(-h * .44)} Q${f(-w * .5)} ${f(-h * .6)} 0 ${f(-h * .42)} Q${f(w * .5)} ${f(-h * .6)} ${f(w * 1.04)} ${f(-h * .44)} L${f(w * 1.04)} ${f(h * .62)} Q${f(w * .5)} ${f(h * .46)} 0 ${f(h * .62)} Q${f(-w * .5)} ${f(h * .46)} ${-w * 1.04} ${f(h * .62)}Z`, cover, 2);
  s += pth(`M${-w} ${f(-h * .5)} Q${f(-w * .5)} ${f(-h * .66)} 0 ${f(-h * .48)} L0 ${f(h * .5)} Q${f(-w * .5)} ${f(h * .32)} ${-w} ${f(h * .46)}Z`, '#fbf3dc', 1.6);
  s += pth(`M${w} ${f(-h * .5)} Q${f(w * .5)} ${f(-h * .66)} 0 ${f(-h * .48)} L0 ${f(h * .5)} Q${f(w * .5)} ${f(h * .32)} ${w} ${f(h * .46)}Z`, '#fbf3dc', 1.6);
  // the house
  const hx = -w * .5, hy = h * .18, u = w * .2;
  s += rct(hx - u, hy - u * 1.1, u * 2, u * 1.1, '#f1e0b8', 1.2, SEPIA) + pth(`M${f(hx - u * 1.3)} ${f(hy - u * 1.1)} L${f(hx)} ${f(hy - u * 2.2)} L${f(hx + u * 1.3)} ${f(hy - u * 1.1)}Z`, '#c0392b', 1.2, SEPIA) + rct(hx - u * .3, hy - u * .7, u * .6, u * .7, '#6e4e34', 1, SEPIA);
  // the sun over the hill
  const sx = w * .5;
  s += pth(`M${f(w * .1)} ${f(h * .34)} Q${f(sx)} ${f(-h * .02)} ${f(w * .9)} ${f(h * .32)}Z`, '#7fb050', 1.2, SEPIA) + circ(sx, -h * .2, u * .55, '#f6c83a', 1.2, SEPIA);
  return s;
}

/* ---------- the big lime ---------- */

// A spray of lime flowers: a long pale leaf-wing (the bract), and hanging
// from it on a thin stalk a little cluster of creamy yellow flowers. Hung
// from (0, 0), sz long.
function limeFlowers7(sz) {
  let s = pth(`M0 0 C${f(-sz * .16)} ${f(sz * .3)} ${f(-sz * .1)} ${f(sz * .7)} ${f(-sz * .02)} ${f(sz * .9)} C${f(sz * .1)} ${f(sz * .7)} ${f(sz * .14)} ${f(sz * .3)} 0 0Z`, '#d6e4a0', 1.2, SEPIA);
  s += pth(`M0 ${f(sz * .3)} Q${f(sz * .2)} ${f(sz * .5)} ${f(sz * .3)} ${f(sz * .66)}`, 'none', 1.2, '#8aa040');
  for (const [dx, dy] of [[.3, .7], [.42, .64], [.2, .78], [.36, .84], [.48, .76]]) s += circ(sz * dx, sz * dy, sz * .07, '#f6e8a0', 1, '#a89a40');
  return s;
}
// A honeybee, sz long, facing left, its wings up. Centred at (0, 0).
function bee7(sz) {
  let s = ell(sz * .1, -sz * .3, sz * .24, sz * .16, 'rgba(255,255,255,.8)', 1, SEPIA) + ell(-sz * .08, -sz * .32, sz * .2, sz * .14, 'rgba(255,255,255,.8)', 1, SEPIA);
  s += ell(0, 0, sz * .45, sz * .27, '#f2c02e', 1.2, INK);
  s += pth(`M${f(-sz * .04)} ${f(-sz * .26)} L${f(-sz * .04)} ${f(sz * .26)} M${f(sz * .16)} ${f(-sz * .24)} L${f(sz * .16)} ${f(sz * .24)}`, 'none', sz * .1, INK);
  return s + circ(-sz * .42, -sz * .02, sz * .16, INK, 0, 'none');
}

// The lime, grown big: a broad smooth trunk, wide spreading limbs, and a
// great round crown of heart-shaped leaves (Part Six's sapling's leaf and
// greens), with the low branch reaching out to the left. Drawn in place.
function bigLime7() {
  const L = P7_LIME_E, r = rng(7801);
  const bark = '#7a6a5a', barkD = '#5e5044', leafCol = '#7aaa48', leafLight = '#90bc61', leafDark = '#5d8137';
  let s = '';
  // the trunk, flaring at the foot into roots, and its limbs
  s += pth(`M${L.x - 86} ${L.y + 6} Q${L.x - 44} ${L.y - 10} ${L.x - 40} ${L.y - 70} L${L.x - 34} ${L.y - 330} L${L.x + 34} ${L.y - 330} L${L.x + 40} ${L.y - 70} Q${L.x + 44} ${L.y - 10} ${L.x + 90} ${L.y + 6} Q${L.x} ${L.y - 4} ${L.x - 86} ${L.y + 6}Z`, bark, 3);
  s += pth(`M${L.x - 14} ${L.y - 20} Q${L.x - 22} ${L.y - 140} ${L.x - 12} ${L.y - 300} M${L.x + 16} ${L.y - 60} Q${L.x + 24} ${L.y - 170} ${L.x + 14} ${L.y - 310}`, 'none', 2, barkD);
  for (const [x2, y2, w] of [[L.x - 300, L.y - 470, 22], [L.x - 60, L.y - 560, 26], [L.x + 220, L.y - 500, 24], [L.x + 360, L.y - 380, 18]]) s += limb(`M${L.x} ${L.y - 320} Q${(L.x + x2) / 2} ${L.y - 380} ${x2} ${y2}`, w, bark);
  // the crown: overlapping clumps, outlined as one shape
  const blobs = [];
  for (let i = 0; i < 26; i++) {
    const a = i / 26 * Math.PI * 2 + r() * .1;
    blobs.push([L.cx + Math.cos(a) * L.rx * .84, L.cy + Math.sin(a) * L.ry * .8, 70 + r() * 30]);
  }
  for (let i = 0; i < 16; i++) { const a = r() * Math.PI * 2, d = Math.sqrt(r()) * .6; blobs.push([L.cx + Math.cos(a) * L.rx * d, L.cy + Math.sin(a) * L.ry * d, 90 + r() * 40]); }
  let crown = '';
  for (const [x, y, br] of blobs) crown += circ(x, y, br + 3.4, INK, 0, 'none');
  for (const [x, y, br] of blobs) crown += circ(x, y, br, leafCol, 0, 'none');
  for (const [x, y, br] of blobs) if (y < L.cy + L.ry * .3) crown += circ(x - br * .25, y - br * .28, br * .55, leafLight, 0, 'none');
  for (const [x, y, br] of blobs) if (y > L.cy - L.ry * .2) crown += pth(`M${f(x - br * .7)} ${f(y + br * .35)} Q${f(x)} ${f(y + br * .95)} ${f(x + br * .7)} ${f(y + br * .35)}`, 'none', 2, leafDark);
  // the shade under the crown, where the limbs go in
  crown += ell(L.cx, L.cy + L.ry * .62, L.rx * .62, L.ry * .2, leafDark, 0, 'none', { opacity: .5 });
  s += crown;
  // heart-shaped leaves round the edge
  const leaf = (x, y, a, len) => g(`translate(${f(x)},${f(y)}) rotate(${f(a)})`, pth(`M0 0 C${f(-len * 1.1)} ${f(-len * .2)} ${f(-len * .9)} ${f(-len * 1.4)} 0 ${f(-len * 1.1)} C${f(len * .9)} ${f(-len * 1.4)} ${f(len * 1.1)} ${f(-len * .2)} 0 0Z`, leafCol, 1.4, SEPIA));
  for (let i = 0; i < 40; i++) {
    const a = i / 40 * Math.PI * 2 + .05, x = L.cx + Math.cos(a) * L.rx * 1.02, y = L.cy + Math.sin(a) * L.ry * 1.02;
    s += leaf(x, y, a * 180 / Math.PI + 90 + (r() - .5) * 30, 14);
  }
  return s;
}
// The low branch, with its leaves and a few flowers.
function lowBranch7() {
  const [a, b, c] = P7_BRANCH_E;
  let s = limb(`M${a[0]} ${a[1]} Q${b[0]} ${b[1]} ${c[0]} ${c[1]}`, 26, '#7a6a5a') + pth(`M${a[0] - 16} ${a[1] + 6} Q${b[0]} ${b[1] + 6} ${c[0] + 14} ${c[1] + 2}`, 'none', 1.6, '#5e5044');
  const leaf = (x, y, ang, len) => g(`translate(${f(x)},${f(y)}) rotate(${f(ang)})`, pth(`M0 0 C${f(-len * 1.1)} ${f(-len * .2)} ${f(-len * .9)} ${f(-len * 1.4)} 0 ${f(-len * 1.1)} C${f(len * .9)} ${f(-len * 1.4)} ${f(len * 1.1)} ${f(-len * .2)} 0 0Z`, '#7aaa48', 1.4, SEPIA));
  for (const [tt, dy, ang] of [[1, -4, -80], [1, 6, -130], [1, 8, 170], [.94, -10, -30], [.86, -12, -10], [.8, 10, 160], [.72, -12, -40], [.66, 10, 150]]) {
    const [x, y] = branchAt7(tt);
    s += leaf(x - (tt === 1 ? 10 : 0), y + dy, ang, 18);
  }
  for (const tt of [.9, .76]) { const [x, y] = branchAt7(tt); s += g(`translate(${f(x)},${f(y + 8)}) rotate(-10)`, limeFlowers7(34)); }
  return s;
}

/* ---------- Boots on the branch ---------- */

// Boots lying along the low branch on his tummy, facing left, his head
// hanging over to look down at the prince's book; one front paw and one
// booted back leg dangling, his tail hanging down behind. His tummy on the
// branch at (0, 0).
function bootsBranch7() {
  const F = CAT.fur, D = CAT.dark, W = CAT.white, sw = 2.4;
  let s = '';
  // the tail, hanging down behind and curling up at the tip
  s += limb('M42 -10 C64 4 60 34 54 52 C50 64 62 70 68 60', 9, F) + pth('M58 22 L64 20 M56 40 L62 42', 'none', 2.2, D);
  // his body, along the branch
  s += pth('M-34 -6 C-36 -26 -16 -34 8 -32 C34 -30 50 -24 50 -10 C50 0 36 4 8 4 C-16 4 -32 4 -34 -6Z', F, sw);
  for (const x of [-6, 8, 22, 36]) s += pth(`M${x} -31 Q${x + 4} -24 ${x + 1} -18`, 'none', 2.2, D);
  // the back leg, booted, dangling below the branch
  s += bootLeg([30, -4], [34, 14], [30, 32], -1);
  // the front paw hanging down, the other tucked under his chin
  s += catArm([-24, -4], [-28, 14], [-26, 30]);
  // his head, tipped down to read
  s += g('rotate(26 -36 -14)', catHead(-50, -18, 19, 'down'));
  s += circ(-40, -2, 6.4, W, 1.6);
  return s;
}

/* ---------- the plan, one last time ---------- */

// Boots's plan scroll from Part Two (planScroll), small: its first three
// steps (a coin, boots and a bag, and the step nobody knew) ticked long
// ago, and the crown ticked now (the .tickE mark). Centred at (0, 0).
function planTicked7() {
  let s = g('scale(.3)', planScroll(0, 0));
  const tick = (x, cls) => `<g${cls ? ` class="${cls}"` : ''}>${pth(`M${x - 12} -4 L${x - 3} 6 L${x + 14} -14`, 'none', 7, '#fbf6ea') + pth(`M${x - 12} -4 L${x - 3} 6 L${x + 14} -14`, 'none', 4, '#3f7a3a')}</g>`;
  for (let i = 0; i < 3; i++) s += tick(-76.5 + i * 51 + 12, '');
  return s + tick(76.5 + 12, 'tickE');
}

// The end page.
function p7End() {
  const L = P7_LIME_E, P = P7_PRINCE_E, E = P7_ELDEST_E, M = P7_MIDDLE_E, Q = P7_MOTHER_E, B = P7_BOOTS_E;
  let s = rct(-10, -10, 1220, 820, 'url(#skyDay)', 0, 'none') + cloud(130, 90, 120);
  // the garden wall and the house beyond it, on the left
  s += g('translate(150,572) scale(.92)', fineLines(manorHouse({}), .5));
  s += gardenWall7(-10, 1210, 574) + leafyTree(1160, 560, 260, 8, 'summer');
  // the lawn, and the shade under the tree, dappled with sun
  s += rct(-10, 572, 1220, 240, '#93b85c', 0, 'none');
  s += ell(800, 744, 520, 92, '#6f9446', 0, 'none');
  const q = rng(7802);
  for (let i = 0; i < 26; i++) s += ell(360 + q() * 900, 680 + q() * 120, 10 + q() * 16, 4 + q() * 3, '#a2c46a', 0, 'none', { opacity: .8 });
  for (let i = 0; i < 40; i++) { const x = q() * 1200, y = 600 + q() * 60; s += circ(x, y, 2.6, '#fbf6ea', .8, SEPIA) + circ(x, y, 1, '#f0c040', 0, 'none'); }
  // the lime
  s += bigLime7();
  // the rug, spread on the grass
  const rug = 'M150 708 L1130 700 L1180 804 L110 812Z';
  let check = '';
  for (let x = 100; x < 1200; x += 46) check += pth(`M${x} 700 L${x + 12} 812`, 'none', 14, 'rgba(158,43,47,.35)');
  check += pth('M120 730 L1150 722 M110 770 L1170 762', 'none', 14, 'rgba(158,43,47,.35)');
  s += pth(rug, '#efe3c6', 2.4) + `<clipPath id="rugE"><path d="${rug}"/></clipPath><g clip-path="url(#rugE)">${check}</g>` + pth(rug, 'none', 2.4, INK);
  // the middle princess, cross-legged with her book on her lap
  const midSp = MIDDLE7;
  const midBook = g(`translate(0,${f(-midSp.H + midSp.headR * 2.07 + midSp.H * .03 + midSp.H * midSp.torso - 10)}) rotate(4)`, pictureBook7(26, '#4f7d3a'));
  s += g(`translate(${M.x},${M.y}) scale(${M.k})`, sitSkirt7(midSp, { arms: { L: 'lapbook7', R: 'lapbook7' }, between: midBook, face: { eyes: 'open', lookDown: true, mouth: 'smile' } }));
  // the eldest and his father, facing each other, reading the same way
  s += g(`translate(${E.x},${E.y}) scale(${E.k})`, sitRead7(ELDEST7, { eyes: 'down', mouth: 'grin' }, openBook(24, '#2b4a8b')));
  s += g(`translate(${P.x},${P.y}) scale(${-P.k},${P.k})`, sitRead7(PRINCE_HOME7, { eyes: 'down', mouth: 'smile' }, openBook(26, '#8e2f2a')));
  // the princess, with the littlest on her lap: the littlest's book is
  // upside down (tap it: her mother turns it the right way up, and back it
  // goes)
  const Ms = PRINCESS, mr = Ms.headR, mHeadCY = -Ms.H + mr * 1.15, mWaist = mHeadCY + mr * .92 + Ms.H * .03 + Ms.H * Ms.torso;
  s += g(`translate(${Q.x},${Q.y}) scale(${Q.k})`, longHair4(Ms, mHeadCY - Ms.H * .1 - mWaist) + sitSkirt7(Ms, { arms: { L: 'lapbook7', R: 'lapbook7' }, face: { eyes: 'open', look: -1, lookDown: true, mouth: 'smile' } }));
  const Y = LITTLEST7;
  const flip = `<g class="flipE">${g('rotate(180)', pictureBook7(28, '#5f8fcf'))}</g>`;
  const ybook = g(`translate(0,${f(-Y.H + Y.headR * 2.07 + Y.H * .03 + Y.H * Y.torso - 18)})`, flip);
  s += `<g data-tap="flipE" data-px="${Q.x - 8}" data-py="${Q.y - 130}">${rct(Q.x - 76, Q.y - 128, 136, 146, 'transparent', 0, 'none')}` +
    g(`translate(${Q.x - 8},${Q.y + 14}) scale(${Q.k})`, perched7(Y, { arms: { L: 'lapbook7', R: 'lapbook7' }, between: ybook, face: { eyes: 'open', lookDown: true, mouth: 'smile' } }, 6, .08)) + '</g>';
  // the low branch, and Boots along it, reading over the prince's shoulder;
  // his plan waits in his boot (tap him)
  s += lowBranch7();
  s += `<g data-tap="planE" data-px="${B.x}" data-py="${B.y - 70}">${rct(B.x - 70, B.y - 60, 140, 110, 'transparent', 0, 'none')}${g(`translate(${B.x},${B.y}) scale(${B.k})`, bootsBranch7())}` +
    `<g class="scrollE">${g(`translate(${B.x - 20},${B.y - 104})`, planTicked7())}</g></g>`;
  // the lime's flowers, and the bees in them (tap them)
  let bees = '';
  for (const [x, y] of [[980, 300], [1040, 250], [1110, 320], [940, 360], [1080, 380], [1150, 220], [1000, 180]]) bees += g(`translate(${x},${y}) rotate(${f((q() - .5) * 30)})`, limeFlowers7(40));
  for (const [x, y, d] of [[1010, 270, 0], [1086, 340, .2], [960, 330, .4], [1128, 246, .1]]) bees += `<g class="beeE" style="--d:${d}s">${g(`translate(${x},${y})`, bee7(20))}</g>`;
  s += `<g data-tap="beesE" data-px="1050" data-py="260">${rct(920, 160, 260, 240, 'transparent', 0, 'none')}${bees}</g>`;
  for (const [x, y] of [[420, 250], [500, 170], [640, 90], [820, 70], [560, 330], [700, 380], [880, 400], [380, 360]]) s += g(`translate(${x},${y}) rotate(${f((q() - .5) * 30)})`, limeFlowers7(36));
  return s;
}
// Tap the littlest's book: her mother turns it the right way up, "there!";
// and back it goes, upside down again, with a giggle.
function tapFlipE(c) {
  if (c.el.classList.contains('turningE')) return;
  c.once(c.el, 'turningE', 3000);
  c.pop(P7_MOTHER_E.x + 70, P7_MOTHER_E.y - 210, 'there!', 30, 300);
  c.pop(P7_MOTHER_E.x - 60, P7_MOTHER_E.y - 160, 'hee hee!', 28, 2200);
}
// Tap the bees in the lime's flowers: "bzz".
function tapBeesE(c) {
  c.once(c.el, 'buzzingE', 1600);
  c.pop(1060, 200, 'bzz…', 30);
}
// Tap Boots: he pulls his plan from his boot (Part Two's), ticks the very
// last step, the crown, "tick!", rolls it up and goes back to reading.
function tapPlanE(c) {
  if (c.el.classList.contains('planningE')) return;
  c.once(c.el, 'planningE', 4000);
  c.pop(P7_BOOTS_E.x + 90, P7_BOOTS_E.y - 160, 'tick!', 34, 1600);
}

// The end page, beside the words: why it is cool under a tree on a hot
// day. The lime from the side, the sun beating down on the open grass
// beside it. The sun's rays stop in the leaves; the leaves give off water
// (it rises from them in little wisps), drawn up from the ground by the
// roots; and that, with the shade, keeps the air under the tree cool.
function p7VigE() {
  let s = vigSheet('Cool Under a Tree', 799, 30);
  const gy = 362, tx = 280, cx = 280, cy = 226, rx = 128, ry = 80;
  const topAt = x => cy - ry * Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2));
  // the ground: the soil under the grass, where the roots drink
  s += rct(28, gy + 10, 544, 30, '#c8a878', 0, 'none') + pth(`M28 ${gy + 40} L572 ${gy + 40}`, 'none', 1.4, 'rgba(90,60,30,.4)');
  // the sunny grass, bright, and the shade cast by the tree
  s += rct(28, gy, 544, 12, '#b8d070', 0, 'none') + pth(`M196 ${gy} L536 ${gy} L536 ${gy + 12} L196 ${gy + 12}Z`, '#6f9446', 0, 'none') + ln(28, gy, 572, gy, SEPIA, 2);
  // the roots, and water drops in the soil
  s += pth(`M${tx - 10} ${gy} Q${tx - 40} ${gy + 20} ${tx - 90} ${gy + 30} M${tx} ${gy} Q${tx - 6} ${gy + 22} ${tx - 20} ${gy + 38} M${tx + 10} ${gy} Q${tx + 50} ${gy + 18} ${tx + 100} ${gy + 30}`, 'none', 3.6, '#7a6a5a');
  for (const [x, y] of [[tx - 60, gy + 26], [tx + 60, gy + 24]]) s += pth(`M${x} ${y - 7} Q${x + 5} ${y} ${x} ${y + 4} Q${x - 5} ${y} ${x} ${y - 7}Z`, '#6aa8e0', 1, SEPIA);
  // the trunk, and a dashed arrow up it: the water, from the roots to the
  // leaves
  s += pth(`M${tx - 18} ${gy + 2} Q${tx - 12} ${gy - 30} ${tx - 12} ${gy - 70} L${tx - 10} ${cy + 40} L${tx + 10} ${cy + 40} L${tx + 12} ${gy - 70} Q${tx + 12} ${gy - 30} ${tx + 18} ${gy + 2}Z`, '#7a6a5a', 2.2, SEPIA);
  s += pth(`M${tx} ${gy + 26} L${tx} ${cy + 76}`, 'none', 2.4, '#4a8ad0', { 'stroke-dasharray': '6 6' }) + pth(`M${tx - 7} ${cy + 86} L${tx} ${cy + 74} L${tx + 7} ${cy + 86}`, 'none', 2.4, '#4a8ad0');
  // the crown of the lime
  const r = rng(7991), blobs = [];
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; blobs.push([cx + Math.cos(a) * rx * .78, cy + Math.sin(a) * ry * .74, 30 + r() * 10]); }
  for (let i = 0; i < 6; i++) blobs.push([cx + (r() - .5) * rx, cy + (r() - .5) * ry * .8, 40]);
  let crown = ell(cx, cy, rx * .8, ry * .76, SEPIA, 0, 'none');
  for (const [x, y, br] of blobs) crown += circ(x, y, br + 2.4, SEPIA, 0, 'none');
  crown += ell(cx, cy, rx * .8 - 2.4, ry * .76 - 2.4, '#7aaa48', 0, 'none');
  for (const [x, y, br] of blobs) crown += circ(x, y, br, '#7aaa48', 0, 'none');
  for (const [x, y, br] of blobs) if (y < cy) crown += circ(x - br * .25, y - br * .28, br * .5, '#90bc61', 0, 'none');
  s += crown;
  // the sun, and its rays: stopped by the leaves, or beating on the grass
  const sx = 64, sy = 132;
  s += circ(sx, sy, 24, '#f6d36a', 2, SEPIA);
  for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; s += ln(sx + Math.cos(a) * 31, sy + Math.sin(a) * 31, sx + Math.cos(a) * 40, sy + Math.sin(a) * 40, '#d8a83a', 2.4); }
  for (const [x, y] of [[156, 196], [150, 236], [166, 272]]) { const a = Math.atan2(y - sy, x - sx); s += arrow7(sx + Math.cos(a) * 44, sy + Math.sin(a) * 44, x, y, '#e0a020', 2.6); }
  { const a = Math.atan2(gy - 4 - sy, 186 - sx); s += arrow7(sx + Math.cos(a) * 44, sy + Math.sin(a) * 44, 186, gy - 4, '#e0a020', 2.6); }
  // water rising from the leaves into the air, in little wisps
  for (const x of [330, 362, 392]) { const y = topAt(x) - 4; s += pth(`M${x} ${f(y)} q-7 -9 0 -18 q7 -9 0 -18`, 'none', 2.6, '#6aa8e0'); }
  // shimmering heat over the sunny grass, and cool air in the shade
  for (const x of [46, 86, 126]) s += pth(`M${x} ${gy - 54} q-5 -6 0 -12 q5 -6 0 -12`, 'none', 2, '#e07a3a', { opacity: .8 });
  for (const x of [372, 422, 472]) s += pth(`M${x} ${gy - 64} q10 -6 20 0 q10 6 20 0`, 'none', 2, '#6aa8e0');
  s += note(100, 112, 'the leaves catch the sun', 24);
  s += note(418, 140, 'and breathe out', 24) + note(418, 166, 'water, which', 24) + note(418, 192, 'cools the air', 24);
  s += note(34, 342, 'hot in the sun', 24);
  s += note(330, 342, 'cool in the shade', 24);
  s += note(300, 450, 'Leaves give off water, like sweat,', 24, 'middle') + note(300, 476, 'and that cools the air under a tree.', 24, 'middle');
  return s;
}
