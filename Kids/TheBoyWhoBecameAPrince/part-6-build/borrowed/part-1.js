/* =====================================================================
   BORROWED FROM PART ONE: a copy, made by tools/borrow.mjs from
   part-1.html at commit f872d59, on 2026-12-18.
   Do not edit it here: Part One is where these are drawn. To change what
   is taken, edit borrow.json and run: node tools/borrow.mjs part-1.html
   Asked for:
     sceneP22 (as p1Scene11), vigP22 (as p1VigPulleys),
     sceneP23 (as p1Scene26), vigP23 (as p1VigMulch)
   Taken with them:
     wheelbarrow, bootsFurUp, bottleBrushTail, wateringCan, boyKneel,
     sickTree, pulleyBlock, rope3, line3, LIFT3
   Drawn with Part Three's version, which is not the same as Part One's
   (rename one in borrow.json to take Part One's own):
     bootsCat, catHead, head, millInterior3d, person
   Note: styled as Part Three styles them, not as in part-1.html:
     .beam, .grow, .fall, .lift
   want: {"sceneP22":"p1Scene11","vigP22":"p1VigPulleys","sceneP23":"p1Scene26","vigP23":"p1VigMulch"}
   ===================================================================== */
// A line through several points in the mill, left open (for ropes and rails).
function line3(list, sw, col, extra = {}) {
  return pth('M' + list.map(p => P3(...p)).map(p => `${f(p[0])} ${f(p[1])}`).join(' L'), 'none', sw, col, Object.assign({ 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, extra));
}
// A rope: a dark edge with the hemp colour inside.
function rope3(list, sw = 3) { return line3(list, sw + 2, SEPIA) + line3(list, sw, '#c9a46a'); }

/* ---------- Page 12: a tree for a tree ---------- */

// The boy kneeling, leaning forward to work at the ground in front of him.
// Facing right; knees on the ground at y = 0. spread: his far arm reaches
// further out. sp: BOY, or BOY_OLDER for the smaller head of the older boy.
function boyKneel(spread, sp = BOY) {
  let s = '';
  for (const dx of [8, 0]) {
    s += limb(`M${16 + dx} -8 L${-30 + dx} -6`, 15, sp.socks) + ell(-40 + dx, -8, 12, 7, sp.shoes, 2.5);
    s += limb(`M${-6 + dx} -46 L${16 + dx} -8`, 19, sp.pants) + circ(16 + dx, -9, 9.5, sp.pants, 2.5);
  }
  // far arm steadies the sapling
  s += spread ? limb('M40 -80 L66 -54 L90 -26', 12, sp.shirt) + circ(90, -26, 7.5, sp.skin, 2.2) : limb('M40 -80 L58 -50 L80 -36', 12, sp.shirt) + circ(80, -36, 7.5, sp.skin, 2.2);
  // body, leaning forward
  s += pth('M-16 -63 Q8 -86 38 -94 Q52 -86 58 -60 Q30 -40 4 -29 Q-16 -36 -16 -63Z', sp.vest, 2.5);
  s += pth('M40 -92 L50 -74 L56 -64', 'none', 2, sp.shirt);
  for (let i = 0; i < 3; i++) s += circ(18 + i * 10, -54 + i * 6, 2.2, GOLD, 1);
  s += limb('M50 -84 L62 -94', 14, sp.skin);
  // near arm pats the soil
  s += limb('M48 -78 L66 -46 L70 -14', 12, sp.shirt);
  s += circ(70, -13, 7.5, sp.skin, 2.2);
  s += g('rotate(14 70 -78)', head(sp, 66, -95, sp.headR, { eyes: 'down', mouth: 'smile' }));
  return s;
}

// A watering can. flip: its spout points left.
function wateringCan(x, gy, sc, flip) {
  const body = pth('M-30 0 L-26 -50 L26 -50 L30 0Z', '#7f9c8c', 2.2, SEPIA) + hatchFill('M6 0 L6 -50 L26 -50 L30 0Z', 'hatchFine', .6) +
    pth('M26 -38 L70 -70 L74 -64 L30 -26', '#7f9c8c', 2, SEPIA) + ell(74, -70, 8, 5, '#6f8a7c', 1.6, SEPIA) +
    pth('M-26 -46 C-56 -50 -56 -10 -28 -12', 'none', 5, SEPIA) + pth('M-20 -50 Q0 -78 20 -50', 'none', 4, SEPIA) +
    ln(-28, -20, 28, -20, SEPIA, 1.2);
  return g(`translate(${x},${gy}) scale(${flip ? -sc : sc},${sc})`, body);
}

/* ---------- Page 22: ropes and pulleys ---------- */

// A pulley block with two sheaves side by side. Centre at (x, y).
function pulleyBlock(x, y) {
  let s = rct(x - 40, y - 26, 80, 52, '#b0844f', 2.2, SEPIA, { rx: 18 }) + hatchFill(`M${x + 6} ${y - 26} h34 v52 h-34Z`, 'hatch', .6);
  for (const dx of [-15, 15]) s += circ(x + dx, y, 15, WOOD, 1.6, SEPIA) + peg(x + dx, y, 3) + circ(x + dx, y, 11, 'none', 1, SEPIA, { opacity: .6 });
  return s;
}

// Page 22 (page 11 in the book): loading the cart for market with ropes and
// pulleys. A block and tackle hangs from the tie beam over the stack of boards,
// and slings go under the whole stack. The sawmill brother pulls the rope with
// one hand and all the boards rise together; the farm brother pushes the cart
// underneath; the sawmill brother lets the rope back and the boards come down
// onto the cart. The page opens with
// the boards on the floor, and a moment later they go up by themselves. Tap
// the brother (or the rope) to raise and lower them, and the cart to push it
// under (or back out). Raised, the stack goes up LIFT3.up metres; resting on
// the cart, LIFT3.bed; the cart rolls LIFT3.roll metres to get under it.
const LIFT3 = { up: 1.0, bed: .45, roll: 2.4 };
function p1Scene11() {
  const M = MILL3, B = M.boards, S = M3.S, TB = M.tieX, zc = (B.z0 + B.z1) / 2;
  const top = .96;                                          // the top of the stack: eight rows of boards
  const kb = .5 * S / 66, bh = 52 * kb / S;                 // how big the pulley blocks are drawn, and how tall (in metres)
  const topBlock = M.H - .12 - .08 - bh / 2;                // hanging from the tie beam on a short link
  const lowBlock = top + .3 + .08 + bh / 2;                 // over the slings and the spreader bar, with the boards on the floor
  const [tbx, tby] = P3(TB, topBlock, zc), [, lby] = P3(TB, lowBlock, zc), [, linkY] = P3(TB, M.H - .12, zc);
  const ropeTop = tby + bh * S / 2, ropeLen = (lby - bh * S / 2) - ropeTop;
  const up = LIFT3.up * S, bed = LIFT3.bed * S;
  // the cart, waiting to the left of the stack, and the farm brother ready to
  // push it. His hands go where person() puts 'pushL' hands: for someone ph
  // metres tall, reach in front of his feet and handUp above the floor.
  const ph = 1.7, reach = ph * (.14 * .86 + .2), handUp = ph * (.82 - 2.07 * FARMER.headR / FARMER.H);
  const cx0 = 5.0, cx1 = cx0 + 2.3, cz0 = B.z0 + .1, cz1 = B.z1 - .1, bedTop = LIFT3.bed;
  const wheel = (x, z) => front3(x, .2, z, `<g class="cartwheel3">${spokedWheel(.2 * S, 6)}</g>`);
  let cart = wheel(cx0 + .4, cz1 + .02) + wheel(cx1 - .4, cz1 + .02);
  cart += box3(cx0, cx1, bedTop - .1, bedTop, cz0, cz1, '#b0844f');
  for (let z = cz0 + .27; z < cz1 - .05; z += .27) cart += poly3([[cx0, bedTop, z], [cx1, bedTop, z]], 'none', 1, SEPIA, { opacity: .55 });
  cart += wheel(cx0 + .4, cz0 - .02) + wheel(cx1 - .4, cz0 - .02);
  const gripX = cx0 - .38, gripY = handUp;
  for (const z of [cz0 + .15, cz1 - .15]) cart += line3([[cx0 + .05, bedTop - .05, z], [gripX, gripY, z]], 7, SEPIA) + line3([[cx0 + .05, bedTop - .05, z], [gripX, gripY, z]], 4, '#9a6c3e');
  cart += line3([[gripX, gripY, cz0 + .1], [gripX, gripY, cz1 - .1]], 8, SEPIA) + line3([[gripX, gripY, cz0 + .1], [gripX, gripY, cz1 - .1]], 5, '#b0844f');
  const pb = ph * S / FARMER.H, [bfx, bfy] = P3(gripX - reach, 0, zc);
  const pusher = g(`translate(${f(bfx)},${f(bfy)}) scale(-${f3(pb)},${f3(pb)})`, person(FARMER, { arms: { L: 'pushL', R: 'pushL' }, face: { mouth: 'grin' } }));
  let mid = `<g data-tap="cart"><g class="cart3" style="--in:translateX(${f(LIFT3.roll * S)}px)"><g class="wiggle">${cart}</g>${pusher}</g></g>`;
  // the top block, and the four ropes down to the bottom block, which get
  // shorter as the bottom block rises
  mid += ln(tbx, linkY, tbx, tby - bh * S / 2, '#5a5f66', 4);
  const xs = [-15.5, -4.5, 4.5, 15.5].map(d => tbx + d * kb * 2);
  mid += `<g class="hoist3" style="--up:scaleY(${f3((ropeLen - up) / ropeLen)});--bed:scaleY(${f3((ropeLen - bed) / ropeLen)});transform-box:view-box;transform-origin:0 ${f(ropeTop)}px">` +
    xs.map(x => ln(x, ropeTop, x, ropeTop + ropeLen, '#c9a46a', 3) + ln(x, ropeTop, x, ropeTop + ropeLen, SEPIA, .8, { opacity: .5 })).join('') + '</g>';
  mid += g(`translate(${f(tbx)},${f(tby)}) scale(${f3(kb)})`, pulleyBlock(0, 0));
  // the bottom block, the spreader bar, the slings and the whole stack of
  // boards, which all rise and fall together
  let load = g(`translate(${f(tbx)},${f(lby)}) scale(${f3(kb)})`, pulleyBlock(0, 0));
  const spread = top + .3;
  const [hx0, hy0] = P3(TB, lowBlock - bh / 2, zc), [, hy1] = P3(TB, spread + .04, zc);
  load += pth(`M${f(hx0)} ${f(hy0)} L${f(hx0)} ${f(hy1 - 6)} Q${f(hx0)} ${f(hy1 + 2)} ${f(hx0 - 7)} ${f(hy1)}`, 'none', 4, '#5a5f66');
  for (let row = 0; row < 8; row++) load += boardRow3(B.x0, B.x1, row * .12, B.z0, 4);
  load += box3(B.x0 + .15, B.x1 - .15, spread, spread + .06, zc - .04, zc + .04, '#8a6038', 1.4);
  for (const sx of [B.x0 + .25, B.x1 - .25]) {
    load += rope3([[sx, spread, zc], [sx, top + .02, B.z1]], 2.4) + rope3([[sx, spread, zc], [sx, top + .02, B.z0], [sx, -.02, B.z0]], 2.4);
  }
  const [ftx, fty] = P3(B.x0 + .3, top + .22, zc - .2);
  load += `<g data-tap="feather" style="transform-box:fill-box;transform-origin:center">${feather(f(ftx), f(fty), .5 * S / 66, -40)}</g>`;
  mid += `<g class="hoist3" style="--up:translateY(${f(-up)}px);--bed:translateY(${f(-bed)}px)">${load}</g>`;
  // Boots, up on the log pile to watch
  const [bcx, bcy] = P3(2.75, M.pile.r * (1 + 2 * 1.72) + M.pile.r - .02, M.pile.z - 2 * M.pile.r);
  mid += catTap(f(bcx), f(bcy), .4, bootsCat('sit', { eyes: 'up', tilt: -10 }), f(bcx), f(bcy - 46));
  let s = millInterior3d({ boards: false, sawyer: false, log: false, marks: 'river', middle: mid });
  // the sawmill brother, pulling the rope with one hand: the rope runs from the
  // top block down through his hand to a coil on the floor
  const ps = 1.75 * S / SAWYER.H, SW = SAWYER;
  const sHeadCY = -SW.H + SW.headR * 1.15, sY = sHeadCY + SW.headR * .92 + SW.H * .06;
  const handL = [-(SW.H * .14 * .86 + SW.H * .09), sY - SW.H * .32];   // where person() puts a raised left hand
  const [fx, fy] = P3(9.85, 0, 1.1), hx = fx + handL[0] * ps, hy = fy + handL[1] * ps;
  const [cpx, cpy] = P3(9.55, 0, .45);
  const fall = `M${f(tbx + 30 * kb)} ${f(tby)} L${f(hx + 2)} ${f(hy + 4)}`;
  const tailD = `M${f(hx + 2)} ${f(hy + 4)} C${f(hx + 12)} ${f(hy + 60)} ${f(cpx + 26)} ${f(cpy - 70)} ${f(cpx + 14)} ${f(cpy - 3)}`;
  let pull = pth(fall, 'none', 30, 'transparent') + pth(fall, 'none', 5, SEPIA) + pth(fall, 'none', 3, '#c9a46a');
  pull += floor3(9.55, 0, .45, circ(0, 0, 18 * S / 66, 'none', 5, SEPIA) + circ(0, 0, 18 * S / 66, 'none', 3, '#c9a46a') + circ(0, 0, 12 * S / 66, 'none', 5, SEPIA) + circ(0, 0, 12 * S / 66, 'none', 3, '#c9a46a') +
    `<g class="pulled3">${circ(0, 0, 24 * S / 66, 'none', 5, SEPIA) + circ(0, 0, 24 * S / 66, 'none', 3, '#c9a46a')}</g>`);
  pull += pth(tailD, 'none', 5, SEPIA) + pth(tailD, 'none', 3, '#c9a46a');
  pull += g(`translate(${f(fx)},${f(fy)}) scale(${f3(ps)})`, person(SAWYER, { arms: { L: 'up', R: 'hip' }, face: { mouth: 'grin' } }));
  s += `<g data-tap="rope" data-px="${f(fx)}" data-py="${f(fy - 1.95 * S)}">${pull}</g>`;
  return s;
}

/* ---------- The sick apple tree (page 25 in the book) ---------- */

// The sick apple tree: bare branches with a few brown leaves still hanging on,
// standing just where leafyTree(x, gy, h) would stand. Its twigs keep inside
// that tree's outline, so leaves drawn over it later hide every one of them.
// tips, if it is given, collects the ends of the twigs (for leaves to fall from).
function sickTree(x, gy, h, seed, tips = []) {
  const r = rng(seed), w = h * .055, t = gy - h * .48;
  const cx = x, cy = gy - h * .66, rx = h * .42, ry = h * .32;
  const twigs = [];
  let leaves = '';
  function br(x1, y1, a, len, bw, d) {
    const x2 = x1 + Math.cos(a) * len, y2 = y1 + Math.sin(a) * len;
    // a twig that would poke out of the outline stops short, and ends there
    if (Math.hypot((x2 - cx) / rx, (y2 - cy) / ry) > 1) d = 0;
    const mx = (x1 + x2) / 2 + (r() - .5) * len * .2, my = (y1 + y2) / 2 + (r() - .5) * len * .2;
    twigs.push([`M${f(x1)} ${f(y1)} Q${f(mx)} ${f(my)} ${f(x2)} ${f(y2)}`, bw]);
    if (d <= 0) {
      tips.push([x2, y2]);
      if (r() < .42) leaves += g(`translate(${f(x2)},${f(y2 + 6)}) rotate(${f(-30 + r() * 60)})`, pth('M0 -7 C6 -4 6 4 0 9 C-6 4 -6 -4 0 -7Z', ['#a0662a', '#8a5a2a', '#c08a3a'][Math.floor(r() * 3)], 1.2, SEPIA));
      return;
    }
    const kids = r() < .3 ? 3 : 2;
    for (let i = 0; i < kids; i++) {
      const spread = (i - (kids - 1) / 2) * .72;
      br(x2, y2, a + spread + (r() - .5) * .3, len * (.72 + r() * .1), bw * .64, d - 1);
    }
  }
  br(x - w * 1.75, t - h * .07, -2.3, h * .16, w * .95, 4);
  br(x + w * 1.7, t - h * .08, -.85, h * .16, w * .95, 4);
  br(x, t + h * .04, -1.6, h * .17, w * .62, 4);
  const wood = colour => twigs.map(([d, bw]) => `<path d="${d}" stroke-width="${f(colour === INK ? bw + 4 : bw)}"/>`).join('');
  return trunk(x, gy, w, h * .48) +
    `<g fill="none" stroke="${INK}" stroke-linecap="round">${wood(INK)}</g><g fill="none" stroke="#6b4a2e" stroke-linecap="round">${wood('#6b4a2e')}</g>` + leaves;
}

/* ---------- Page 23: a blanket of mulch ---------- */

// A wheelbarrow facing left, heaped with mulch. Feet on the ground at gy.
function wheelbarrow(x, gy) {
  let s = ln(x + 40, gy - 52, x + 46, gy, SEPIA, 7) + ln(x + 40, gy - 52, x + 46, gy, '#8a6038', 4);
  s += pth(`M${x + 50} ${gy - 70} L${x + 160} ${gy - 82}`, 'none', 8, SEPIA) + pth(`M${x + 50} ${gy - 70} L${x + 160} ${gy - 82}`, 'none', 5, '#b0844f');
  s += pth(`M${x - 96} ${gy - 120} Q${x - 70} ${gy - 168} ${x - 30} ${gy - 150} Q${x - 4} ${gy - 186} ${x + 30} ${gy - 154} Q${x + 60} ${gy - 160} ${x + 74} ${gy - 120}Z`, '#6e4a2c', 2, SEPIA);
  const r = rng(x);
  for (let i = 0; i < 18; i++) {
    const px = x - 80 + r() * 140, py = gy - 126 - r() * 30;
    s += ln(px, py, px + 8 + r() * 8, py - 4 + r() * 8, i % 3 ? '#d9b25a' : '#c96a2a', 2);
  }
  s += pth(`M${x - 104} ${gy - 120} L${x + 80} ${gy - 120} L${x + 56} ${gy - 52} L${x - 74} ${gy - 52}Z`, '#7a8c6a', 2.2, SEPIA);
  s += hatchFill(`M${x - 10} ${gy - 120} L${x + 80} ${gy - 120} L${x + 56} ${gy - 52} L${x - 10} ${gy - 52}Z`, 'hatch', .55);
  s += ln(x - 108, gy - 120, x + 84, gy - 120, SEPIA, 4);
  s += g(`translate(${x - 110},${gy - 34})`, spokedWheel(34, 8));
  return s;
}

// Page 23 (page 26 in the book): the boy tucks a blanket of mulch round the
// roots of the sick apple tree and gives it a long drink. Tap the tree, the
// mulch or the watering can and it all happens at once: the mulch is tucked
// in, the can pours, and the bare twigs burst into fresh green leaf. Tap the
// wheelbarrow for the CRACK! gag: Boots, asleep on the mulch, tumbles out
// onto the grass, the empty barrow bangs back down, and he leaps up with his
// fur on end, turns round three times and goes back to sleep where he lands.
function p1Scene26() {
  let s = rct(0, 0, 1200, 800, 'url(#skyDay)', 0, 'none');
  s += cloud(560, 90, 160) + cloud(1010, 150, 120);
  s += hill(440, 26, 231, '#c9c78a', '#8a8a50', 2);
  for (let i = 0; i < 4; i++) s += appleTree(780 + i * 120, 500 + (i % 2) * 10, 130, 232 + i);
  s += pth('M-10 500 C300 486 800 500 1210 488 L1210 810 L-10 810Z', '#b9c27a', 2.5, SEPIA);
  s += meadow(233, 0, 1200, 520, 800, 80, '#6f7d31', ['#f3d34a', '#e9a23c']);
  // the sick tree, bare, as on the page before; over it, its new green
  // leaves, which grow in when it is tapped
  // leaves, which grow in when it is tapped: first a bud of leaves at the end
  // of every twig, then the whole tree fills in
  const cx = 470, cy = 690 - 500 * .66, rx = 500 * .44, ry = 500 * .34, tips = [];
  const bare = sickTree(470, 690, 500, 241, tips);
  let buds = '';
  tips.forEach(([x, y], i) => {
    buds += `<g class="bud" style="animation-delay:${(i * 137) % 900}ms">${circ(x + 7, y + 5, 10, '#4b7631', 2, INK)}${circ(x, y, 13, '#4b7631', 2, INK)}${circ(x - 2, y - 3, 9, '#79a948', 0, 'none')}${circ(x - 4, y - 6, 4, '#c0dd86', 0, 'none')}</g>`;
  });
  s += `<g data-tap="mulch" data-px="470" data-py="150">${bare}${buds}<g class="healthy">${canopy(cx, cy, rx + 12, ry + 8, 234, 'fresh')}</g></g>`;
  const r = rng(235);
  let fallen = '';
  for (let i = 0; i < 16; i++) fallen += g(`translate(${f(260 + r() * 440)},${f(600 + r() * 80)}) rotate(${f(r() * 360)})`, pth('M0 -6 C5 -4 6 3 0 6 C-6 3 -5 -4 0 -6Z', ['#a0662a', '#8a5a2a', '#c08a3a'][i % 3], 1));
  s += `<g class="sickleaves">${fallen}</g>`;
  // the blanket of mulch, tucked round the foot of the trunk
  let mulch = ell(470, 706, 214, 22, 'rgba(60,40,20,.25)', 0, 'none');
  mulch += pth('M276 706 Q284 680 330 682 Q376 668 420 678 Q470 664 520 678 Q566 668 612 682 Q656 680 664 706 Q470 724 276 706Z', '#6e4a2c', 2.2, SEPIA);
  mulch += hatchFill('M520 678 Q566 668 612 682 Q656 680 664 706 Q590 716 520 714Z', 'crossHatch', .4);
  for (let i = 0; i < 34; i++) {
    const px = 290 + r() * 360, py = 680 + r() * 24;
    mulch += ln(px, py, px + 8 + r() * 8, py - 4 + r() * 8, i % 3 ? '#d9b25a' : '#c96a2a', 2);
  }
  s += `<g data-tap="mulch" data-hint="no" data-px="470" data-py="150"><g class="mulchfluff">${mulch}</g></g>`;
  // the boy, older now, spreading it with his hands
  s += g('translate(726,700) scale(-1.62,1.62)', boyKneel(true, BOY_OLDER));
  for (let i = 0; i < 6; i++) s += circ(580 + r() * 20, 664 + i * 5, 2.5, '#6e4a2c', 0, 'none');
  // the watering can, which tips up and gives the roots a long drink
  s += `<g data-tap="can" data-px="470" data-py="150">${rct(270, 620, 140, 100, 'transparent', 0, 'none')}<g class="canpour">${wateringCan(320, 718, 1.1)}</g></g>`;
  let drops = '';
  for (let i = 0; i < 10; i++) {
    const x = 410 + (i % 4) * 6, y = 646 + (i % 3) * 5;
    drops += pth(`M${x} ${y} q3 5 0 8 q-3 -3 0 -8Z`, '#9cc6e6', .9, '#4a7a9a', { class: 'drop', style: `--fall:40px;animation-delay:${i * 60}ms` });
  }
  s += `<g class="drops">${drops}</g>`;
  // Boots, asleep on the warm mulch in the barrow, until it tips him out.
  // Where he lands on the grass (780, 786) the startled Boots and the
  // turning Boots wait, hidden, for their turn in the gag. They are kept
  // outside the barrow's tap, so the tap and its hint stay on the barrow.
  const startled = `<g class="b26fright"><g class="b26jump">${g('scale(.85)', bootsFurUp())}</g></g>`;
  const turning = `<g class="b26turn"><g class="b26spin">${g('scale(-.8,.8)', bootsCat('walk', { eyes: 'open' }))}</g></g>`;
  s += `<g data-tap="barrow" data-px="900" data-py="560"><g class="barrowtip">${wheelbarrow(950, 760)}</g>` +
    `<g class="tumblecat">${g('translate(940,640) scale(1.3)', `<g class="b26sleep">${bootsCat('curl')}</g>`)}</g></g>`;
  s += g('translate(780,786) scale(1.3)', startled + turning);
  return s;
}

// Boots startled awake, the way cats are: back arched high, fur standing on
// end in spikes, legs stiff, tail puffed straight up, eyes wide and mouth
// open in a yowl. Facing left, feet at y = 0, drawn to stand where his curled
// self lies. (From Part Two's old page 40, where it was bootsStartled.)
function bootsFurUp() {
  const F = CAT.fur, D = CAT.dark, W = CAT.white, sw = 2.4;
  let s = '';
  // the tail, straight up and puffed out like a bottle brush
  s += g('translate(34,-50) rotate(12) scale(.6)', bottleBrushTail());
  // the far legs, a shade darker, then the arched body, then the near legs
  for (const [x1, x2] of [[26, 32], [-16, -22]]) s += limb(`M${x1} -42 L${x2} -3`, 8.5, D) + ln(x2 - (x2 - x1) * .25, -11, x2, -3, W, 7.5);
  // the arch: an outer curve with fur sticking out in spikes, an inner curve
  const bez = (p0, p1, p2, p3, t) => {
    const u = 1 - t;
    return [0, 1].map(k => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]);
  };
  const O = [[-34, -36], [-32, -104], [40, -104], [40, -36]], I = [[28, -34], [26, -60], [-20, -60], [-22, -34]];
  let d = `M${O[0][0]} ${O[0][1]}`;
  const n = 16;
  for (let i = 1; i <= n; i++) {
    const t = i / n, [x, y] = bez(...O, t);
    if (i < n) {
      // a spike between this point and the last, pointing out from the arch
      const [mx, my] = bez(...O, t - .5 / n), cx = 3, cy = -66, len = Math.hypot(mx - cx, my - cy);
      d += ` L${f(mx + (mx - cx) / len * 8)} ${f(my + (my - cy) / len * 8)}`;
    }
    d += ` L${f(x)} ${f(y)}`;
  }
  for (let i = 0; i <= 12; i++) { const [x, y] = bez(...I, i / 12); d += ` L${f(x)} ${f(y)}`; }
  s += pth(d + 'Z', F, sw);
  for (let k = 1; k <= 4; k++) {
    const [x, y] = bez(...O, .2 + k * .14), [x2, y2] = bez(...I, 1 - (.2 + k * .14));
    s += pth(`M${f(x + (x2 - x) * .1)} ${f(y + (y2 - y) * .1)} Q${f((x + x2) / 2 + 3)} ${f((y + y2) / 2)} ${f(x + (x2 - x) * .6)} ${f(y + (y2 - y) * .6)}`, 'none', 2.4, D);
  }
  for (const [x1, x2] of [[34, 40], [-26, -32]]) s += limb(`M${x1} -40 L${x2} -3`, 9, F) + ln(x2 - (x2 - x1) * .25, -11, x2, -3, W, 7.5);
  // his head, low at the front of the arch, eyes wide, mouth open in a yowl
  s += catHead(-40, -50, 18, 'bright') + ell(-40, -39.5, 3.2, 3.8, '#6e2222', 1.2, INK);
  return s;
}

// Boots's tail with its fur all on end, like a bottle brush: straight up,
// fatter in the middle, every tuft standing up and out, and his stripes
// across it. Its foot is at (0,0). (Part Two's puffTail.)
function bottleBrushTail() {
  const r = rng(909), top = -96, n = 13;
  const half = t => 5.5 + 6.5 * Math.sin(Math.PI * Math.min(1, t * 1.15));
  const midX = t => 2.5 * Math.sin(Math.PI * t);
  let L = '', R = '';
  for (let i = 0; i < n; i++) {
    const t0 = i / n, t1 = (i + .55) / n, y0 = top * t0, y1 = top * t1;
    const w0 = half(t0), w1 = half(t1), lenL = 3.5 + r() * 5, lenR = 3.5 + r() * 5;
    L += ` L${f(midX(t0) - w0)} ${f(y0)} L${f(midX(t1) - w1 - lenL)} ${f(y1 - 5)}`;
    R = ` L${f(midX(t1) + w1 + lenR)} ${f(y1 - 5)} L${f(midX(t0) + w0)} ${f(y0)}` + R;
  }
  const tip = ` L${f(midX(1) - 4)} ${top} L${f(midX(1) - 3)} ${top - 9} L${f(midX(1))} ${top - 3} L${f(midX(1) + 4)} ${top - 10} L${f(midX(1) + 4)} ${top}`;
  let s = pth(`M-6 6${L}${tip}${R} L6 6Z`, CAT.fur, 2.4, INK);
  for (let k = 1; k <= 5; k++) {
    const t = k / 6.2, y = top * t, w = half(t) - 2, x = midX(t);
    s += pth(`M${f(x - w)} ${f(y + 3)} Q${f(x)} ${f(y - 3)} ${f(x + w)} ${f(y + 3)}`, 'none', 4, CAT.dark, { 'stroke-linecap': 'round' });
  }
  return s;
}

// Page 22 (11 in the book), beside the words: pull the rope four lengths, and
// the boards rise one. It moves with the boards in the big picture: drawn
// here with them down, and lifted when the page is 'raised'.
function p1VigPulleys() {
  let s = vigSheet('Pull four, lift one', 23);
  const bx = 270, ty = 150, by = 310, L = 40;
  s += timber(168, 98, 230, 16, '#9a6c3e') + ln(bx, 114, bx, 128, SEPIA, 3.4);
  const xs = [bx - 30, bx - 9, bx + 9, bx + 30];
  s += `<g class="hoist3" style="--up:scaleY(${f((by - ty - L) / (by - ty))});transform-box:view-box;transform-origin:0 ${ty}px">` +
    xs.map(x => ln(x, ty, x, by, '#c9a46a', 3.6) + ln(x, ty, x, by, SEPIA, .9, { opacity: .5 })).join('') + '</g>';
  s += pulleyBlock(bx, ty);
  xs.forEach((x, i) => s += tag(x, 196 + (i % 2) * 16, i + 1, 10));
  // the bottom block, and a little stack of boards hanging from it in two slings
  let hang = pulleyBlock(bx, by) + pth(`M${bx} ${by + 26} L${bx} ${by + 36}`, 'none', 4, '#5a5f66');
  hang += ln(bx, by + 36, bx - 30, by + 46, SEPIA, 2.4) + ln(bx, by + 36, bx + 30, by + 46, SEPIA, 2.4);
  const cols = ['#e3c08a', '#d9b27a', '#e8c894', '#e3c08a'];
  for (let i = 0; i < 4; i++) {
    const y = by + 46 + i * 11, dx = (i % 2) * 4 - 2;
    hang += rct(bx - 46 + dx, y, 92, 11, cols[i], 1.6, SEPIA) + rct(bx + 36 + dx, y + 1.5, 8, 8, '#f1d9a6', 1, SEPIA, { rx: 2 });
  }
  for (const x of [bx - 30, bx + 30]) hang += rct(x - 4, by + 44, 8, 48, 'none', 2.4, '#7a5a3a', { rx: 3 });
  s += `<g class="hoist3" style="--up:translateY(-${L}px)">${hang}</g>`;
  // the ruler for the boards: they rise one length
  s += ln(170, by + 46 - L, 170, by + 46, SEPIA, 2) + ln(162, by + 46 - L, 178, by + 46 - L, SEPIA, 2) + ln(162, by + 46, 178, by + 46, SEPIA, 2);
  s += note(118, by + 36, 'lift 1', 30, 'middle');
  // the pull rope, and its ruler, four lengths: the red rag on it shows how far
  const rx = 352;
  s += ln(bx + 30, ty, rx, ty + 8, '#c9a46a', 3.6) + ln(rx, ty + 8, rx, 470, '#c9a46a', 3.6);
  for (let k = 0; k <= 4; k++) s += ln(392, 260 + k * 40, 410, 260 + k * 40, SEPIA, 2) + (k ? note(424, 260 + k * 40 + 8, String(k), 24, 'start') : '');
  s += ln(401, 260, 401, 420, SEPIA, 1.6);
  s += `<g class="hoist3" style="--up:translateY(160px)">${pth(`M${rx - 3} 254 l-16 -8 l4 14 l12 -4 l14 10 l2 -14Z`, '#b3262c', 1.4, SEPIA)}${arrow(rx + 22, 232, rx + 22, 272, 2)}</g>`;
  s += note(486, 470, 'pull 4', 30, 'middle');
  return s;
}

// Page 23, beside the words: the tree's roots, as in a study from life, under
// their blanket of mulch, with a worm at work in the soil. The rain is drawn
// soaking down through the mulch to the roots; tap it and more rain falls.
function p1VigMulch() {
  let s = vigSheet('A blanket for the roots', 23, 30);
  const G = 262;
  // the soil, cut away below the ground
  s += rct(40, G, 520, 204, '#dcc095', 1.6, SEPIA) + hatchFill(`M40 ${G} h520 v204 h-520Z`, 'crossHatch', .16);
  const r = rng(231);
  for (let i = 0; i < 14; i++) s += ell(60 + r() * 480, G + 30 + r() * 160, 5 + r() * 6, 3 + r() * 3, '#c9ab7a', 1, SEPIA, { opacity: .8 });
  // the roots
  const big = `M300 ${G} C296 ${G + 40} 252 ${G + 64} 200 ${G + 90} C170 ${G + 104} 140 ${G + 130} 116 ${G + 168} M300 ${G} C306 ${G + 44} 352 ${G + 62} 404 ${G + 86} C436 ${G + 100} 462 ${G + 128} 484 ${G + 164} M300 ${G} C304 ${G + 60} 290 ${G + 120} 300 ${G + 190}`;
  const fine = `M220 ${G + 80} C212 ${G + 110} 198 ${G + 132} 204 ${G + 170} M384 ${G + 76} C392 ${G + 108} 400 ${G + 132} 392 ${G + 172} M262 ${G + 52} C240 ${G + 62} 214 ${G + 58} 186 ${G + 50} M338 ${G + 50} C360 ${G + 60} 384 ${G + 56} 412 ${G + 46} M150 ${G + 120} C130 ${G + 122} 110 ${G + 112} 92 ${G + 116} M452 ${G + 118} C474 ${G + 116} 494 ${G + 106} 512 ${G + 112} M296 ${G + 120} l-22 22 M300 ${G + 150} l20 18`;
  s += pth(big, 'none', 7, '#5a3d27') + pth(big, 'none', 4, '#9a7048') + pth(fine, 'none', 2.4, '#5a3d27');
  // a worm, busy in the soil
  const wd = 'M404 414 q12 -12 24 0 q12 12 24 0 q12 -12 24 0';
  s += `<g class="worm">${pth(wd, 'none', 11, SEPIA) + pth(wd, 'none', 8, '#e8a6a0')}${[414, 426, 438, 450, 462].map(x => ln(x, 405, x, 423, SEPIA, .8, { opacity: .5 })).join('')}${circ(477, 414, 1.4, INK, 0, 'none')}</g>`;
  // the blanket of mulch over the roots
  s += pth(`M150 ${G + 2} Q170 ${G - 22} 220 ${G - 18} Q300 ${G - 30} 380 ${G - 18} Q430 ${G - 22} 450 ${G + 2}Z`, '#7a5232', 2, SEPIA);
  for (let i = 0; i < 30; i++) {
    const x = 166 + r() * 268, y = G - 16 + r() * 14;
    s += ln(x, y, x + 6 + r() * 8, y - 3 + r() * 6, i % 3 ? '#d9b25a' : '#c96a2a', 2);
  }
  for (const x of [70, 100, 128, 474, 504, 534]) s += pth(`M${x - 6} ${G} l3 -12 M${x} ${G} l0 -15 M${x + 6} ${G} l-3 -12`, 'none', 1.8, '#5f8a3a');
  // the young tree
  s += pth(`M292 ${G - 18} L294 150 L306 150 L308 ${G - 18}Z`, '#7a5230', 1.8, SEPIA);
  s += circ(300, 134, 40, '#8cbd55', 1.8, SEPIA) + hatchFill(halfDisc(300, 134, 40), 'hatch', .5);
  for (const [x, y] of [[284, 122], [312, 116], [296, 146], [322, 140], [276, 142]]) s += circ(x, y, 5, '#c8392f', 1, SEPIA);
  // rain falling on the mulch, and soaking down through it to the roots
  const drop = (x, y) => ln(x, y - 34, x, y - 20, '#4a6f8e', 1.6, { opacity: .6 }) + g(`translate(${x},${y}) scale(1.5)`, pth('M0 -8 C4 -2 5 2 0 6 C-5 2 -4 -2 0 -8Z', '#9cc3e0', 1.2, '#4a6f8e'));
  for (const [x, y] of [[372, 198], [408, 182], [436, 208], [396, 226]]) s += drop(x, y);
  const seep = (x1, x2, y2) => pth(`M${x1} ${G + 4} Q${x1 + 8} ${f((G + 4 + y2) / 2)} ${x2} ${y2}`, 'none', 3.2, '#4a6f8e', { 'stroke-dasharray': '7 4' }) +
    pth(`M${x2 - 7} ${y2 - 10} L${x2} ${y2 + 1} L${x2 + 7} ${y2 - 10}`, 'none', 3.2, '#4a6f8e');
  s += seep(380, 386, G + 48) + seep(416, 412, G + 40);
  s += note(500, 178, 'the rain', 24, 'middle') + note(500, 204, 'soaks in', 24, 'middle');
  // the names of things
  s += ln(136, 236, 170, 250, SEPIA, 1.2) + note(62, 236, 'mulch', 26);
  s += ln(122, 318, 172, 344, SEPIA, 1.2) + note(56, 314, 'roots', 26);
  s += ln(506, 434, 482, 421, SEPIA, 1.2) + note(524, 455, 'a worm', 24, 'middle');
  s += `<g data-tap="roots">${rct(40, 90, 520, 376, 'transparent', 0, 'none')}</g>`;
  return s;
}
