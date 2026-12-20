/* =====================================================================
   THE WINDMILL · page 10, half the mountain
   ===================================================================== */

/* ---------- the prince from behind ----------
   Standing with his back to us in his crimson cape, his head turned to the
   right far enough to see his cheek, one eye and the end of his nose. arms:
   { L: [elbow, hand], R: [elbow, hand] }, in his own units. Feet at 0,0.
   talk: true opens his mouth, for when he is the one speaking. */
function princeBack4(arms, talk) {
  const sp = PRINCE, H = sp.H, r = sp.headR, cy = -H + r * 1.15, neckY = cy + r * .92, shY = neckY + H * .03, shW = H * .14, w = H * .06;
  let s = '';
  // legs and shoes
  for (const k of [-1, 1]) s += limb(`M${f(k * shW * .4)} ${f(-H * .34)} L${f(k * shW * .5)} ${f(-H * .03)}`, H * .07, sp.socks) + ell(k * shW * .52, -H * .016, H * .046, H * .028, sp.shoes, 2.5);
  s += pth(`M${f(-shW * .95)} ${f(shY + H * .1)} L${f(shW * .95)} ${f(shY + H * .1)} L${f(shW * 1.08)} ${f(-H * .26)} Q0 ${f(-H * .24)} ${f(-shW * 1.08)} ${f(-H * .26)}Z`, sp.vest, 2.5);
  // the arms come out from under the cape
  for (const k of [-1, 1]) {
    const [e, h] = k < 0 ? arms.L : arms.R, sx = k * shW * .84, sy = shY + H * .035;
    const arm = limb(`M${f(sx)} ${f(sy)} L${f(e[0])} ${f(e[1])} L${f(h[0])} ${f(h[1])}`, w * 1.08, sp.shirt);
    let hand = '';
    const a = Math.atan2(h[1] - e[1], h[0] - e[0]);
    for (const b of [-.42, -.1, .22]) hand += limb(`M${f(h[0])} ${f(h[1])} L${f(h[0] + Math.cos(a + b) * w * 1.25)} ${f(h[1] + Math.sin(a + b) * w * 1.25)}`, w * .34, sp.skin);
    hand += limb(`M${f(h[0])} ${f(h[1])} L${f(h[0] + Math.cos(a - 1.1) * w * .95)} ${f(h[1] + Math.sin(a - 1.1) * w * .95)}`, w * .34, sp.skin) + circ(h[0], h[1], w * .6, sp.skin, 2.2);
    s += arm + hand;
  }
  // the neck, and the cape from his shoulders to his heels, with its gold hem
  s += rct(-r * .34, neckY - r * .3, r * .68, r * .6, sp.skin, 2.5);
  const b = -H * .055, W = shW * 1.75;
  s += pth(`M${f(-shW * .62)} ${f(shY - H * .03)} Q${f(-shW * 1.12)} ${f(shY - H * .02)} ${f(-shW * 1.14)} ${f(shY + H * .05)} C${f(-shW * 1.2)} ${f(-H * .5)} ${f(-W * .92)} ${f(-H * .24)} ${f(-W)} ${f(b)} Q${f(-W * .5)} ${f(b + H * .035)} 0 ${f(b + H * .02)} Q${f(W * .5)} ${f(b + H * .04)} ${f(W)} ${f(b - H * .004)} C${f(W * .92)} ${f(-H * .24)} ${f(shW * 1.2)} ${f(-H * .5)} ${f(shW * 1.14)} ${f(shY + H * .05)} Q${f(shW * 1.12)} ${f(shY - H * .02)} ${f(shW * .62)} ${f(shY - H * .03)} Q0 ${f(shY + H * .01)} ${f(-shW * .62)} ${f(shY - H * .03)}Z`, '#a3243a', 2.5);
  s += pth(`M${f(-W + 3)} ${f(b - 4)} Q${f(-W * .5)} ${f(b + H * .018)} 0 ${f(b + H * .003)} Q${f(W * .5)} ${f(b + H * .022)} ${f(W - 3)} ${f(b - 5)}`, 'none', 4, GOLD);
  for (const [x0, x1, k] of [[-.5, -.95, 1], [-.12, -.3, .8], [.26, .42, 1], [.6, 1.16, .9]]) s += pth(`M${f(shW * x0)} ${f(shY + H * .06)} C${f(shW * x0)} ${f(-H * .5)} ${f(shW * x1)} ${f(-H * .34)} ${f(shW * x1)} ${f(b - H * .05)}`, 'none', 2 * k, 'rgba(70,10,24,.6)');
  s += pth(`M${f(-shW * .66)} ${f(shY - H * .026)} Q0 ${f(shY + H * .026)} ${f(shW * .66)} ${f(shY - H * .026)} L${f(shW * .5)} ${f(shY - H * .058)} Q0 ${f(shY - H * .02)} ${f(-shW * .5)} ${f(shY - H * .058)}Z`, '#8a1c30', 2.2) + pth(`M${f(-shW * .62)} ${f(shY - H * .024)} Q0 ${f(shY + H * .028)} ${f(shW * .62)} ${f(shY - H * .024)}`, 'none', 2.6, GOLD);
  // his head, turned to the right: a cheek, an eye and the tip of a nose
  const X = u => f(u * r), Y = v => f(cy + v * r);
  let hd = pth(`M${X(.55)} ${Y(-.86)} C${X(.86)} ${Y(-.6)} ${X(.94)} ${Y(-.34)} ${X(.96)} ${Y(-.06)} Q${X(1.2)} ${Y(.1)} ${X(1.14)} ${Y(.2)} Q${X(1.08)} ${Y(.28)} ${X(.96)} ${Y(.25)} C${X(.98)} ${Y(.5)} ${X(.86)} ${Y(.86)} ${X(.5)} ${Y(.97)} C${X(.1)} ${Y(1.08)} ${X(-.5)} ${Y(.9)} ${X(-.7)} ${Y(.6)} L${X(-.4)} ${Y(-.7)}Z`, sp.skin, 2.5);
  hd += circ(r * .58, cy + r * .38, r * .18, '#e88f7e', 0, 'none', { opacity: .45 });
  hd += ell(r * .74, cy + r * .02, r * .13, r * .16, '#fff', 1.4) + ell(r * .8, cy + r * .02, r * .075, r * .11, INK, 0, 'none') + pth(`M${X(.58)} ${Y(-.3)} Q${X(.74)} ${Y(-.42)} ${X(.88)} ${Y(-.27)}`, 'none', 1.8) + (talk ? ell(r * .68, cy + r * .58, r * .1, r * .1, '#7a2a24', 1.5) : pth(`M${X(.66)} ${Y(.6)} Q${X(.78)} ${Y(.52)} ${X(.9)} ${Y(.55)}`, 'none', 1.8));
  hd += pth(`M${X(.94)} ${Y(-.34)} L${X(.76)} ${Y(-.5)} L${X(.62)} ${Y(-.28)} L${X(.5)} ${Y(-.46)} L${X(.42)} ${Y(.06)} L${X(.26)} ${Y(-.06)} C${X(.1)} ${Y(.1)} ${X(.14)} ${Y(.5)} ${X(.2)} ${Y(.62)} L${X(.06)} ${Y(.82)} L${X(-.06)} ${Y(.7)} L${X(-.22)} ${Y(.98)} L${X(-.36)} ${Y(.78)} L${X(-.56)} ${Y(.96)} L${X(-.66)} ${Y(.66)} L${X(-.92)} ${Y(.62)} C${X(-1.26)} ${Y(-.1)} ${X(-1.1)} ${Y(-1.04)} ${X(-.34)} ${Y(-1.24)} L${X(-.2)} ${Y(-1.36)} L${X(-.04)} ${Y(-1.25)} C${X(.5)} ${Y(-1.28)} ${X(1.02)} ${Y(-.9)} ${X(.94)} ${Y(-.34)}Z`, sp.hair, 2.5);
  hd += pth(`M${X(-.62)} ${Y(-.7)} q${X(.3)} ${f(-r * .34)} ${X(.7)} ${f(-r * .26)} M${X(-.78)} ${Y(-.1)} q${X(.04)} ${f(r * .3)} ${X(.2)} ${f(r * .5)} M${X(-.3)} ${Y(-.2)} q${X(-.04)} ${f(r * .34)} ${X(.08)} ${f(r * .6)} M${X(.1)} ${Y(-.86)} q${X(.3)} ${f(r * .06)} ${X(.44)} ${f(r * .3)}`, 'none', 1.5, '#5a3418');
  hd += ell(r * .3, cy + r * .2, r * .16, r * .22, sp.skin, 2) + pth(`M${X(.27)} ${Y(.12)} q${X(.1)} ${f(r * .06)} ${X(.03)} ${f(r * .18)}`, 'none', 1.3, 'rgba(120,60,30,.7)');
  return s + hd;
}

/* ---------- rows and rows of stumps ----------
   A bare hillside rising in front of us, with a stump wherever a tree used
   to be: big ones close by, tiny ones far up. Far stumps are gathered into a
   few long outlines, so that hundreds of them are no trouble to draw.
   top(x): how high the bare ground reaches; keep(x, y): where one may stand. */
function stumpRows4(top, keep, seed) {
  const r = rng(seed); let far = '', farTop = '', near = '';
  for (let j = 0; j < 15; j++) {
    const t = j / 14, w = 3.4 + 21 * t ** 1.55, gap = w * (5 - 1.1 * t), dy = 12 + 372 * t ** 1.75;
    for (let x = -20 + (j % 2) * gap * .5; x < 1230; x += gap) {
      const X = x + (r() - .5) * gap * .34, Y = top(X) + dy + (r() - .5) * w * 1.3, k = w * (.86 + r() * .28);
      if (!keep(X, Y, k)) continue;
      if (w > 9) { near += fineLines(stump(X, Y, k), Math.min(1, .45 + w / 34)); continue; }
      far += `M${f(X - k)} ${f(Y)} l${f(k * .14)} ${f(-k)} h${f(k * 1.72)} l${f(k * .14)} ${f(k)}Z`;
      farTop += `M${f(X - k * .86)} ${f(Y - k)} a${f(k * .86)} ${f(k * .32)} 0 1 0 ${f(k * 1.72)} 0 a${f(k * .86)} ${f(k * .32)} 0 1 0 ${f(-k * 1.72)} 0Z`;
    }
  }
  return pth(far, '#7a5636', 1.1, '#4a2e18') + pth(farTop, '#e8c893', .9, '#4a2e18') + near;
}

/* ---------- page 10 ---------- */
// How high the bare ground goes, page 10.
const bareTop410 = x => 300 - 44 * Math.sin(Math.max(0, Math.min(1, (x - 60) / 1080)) * Math.PI) + 10 * Math.sin(x / 92) + 6 * Math.sin(x / 37);
// Both hands clasped low in front, for someone who is sorry.
EXTRA_POSES.clasp4 = ({ sx, sy, side, H }) => [[sx + side * H * .05, sy + H * .16], [side * H * .022, sy + H * .235]];
const ASHAMED4 = { eyes: 'down', brows: 'worried', mouth: 'frown' };
// The youngest one's cap, held in both hands.
function capInHands4() {
  return pth('M-25 -6 C-25 -26 22 -28 25 -8 Q38 -5 37 2 L12 2 Q-6 -3 -25 -6Z', CUTTER_YOUNG.hatCol, 2.2) + pth('M-18 -8 Q0 -14 18 -9', 'none', 1.3, 'rgba(30,20,10,.5)');
}
// Page 10: “Where did all the money go?” asked the prince. “The foreman sold
// it for next to nothing,” they mumbled. We are standing behind the prince,
// looking up the mountain. Where there used to be a forest there is nothing
// but rows and rows of stumps, hundreds of them, right up to the last dark
// edge of the woods. His arm sweeps across it all as he turns to the
// woodcutters, and not one of them can look him in the eye. Beside him the
// seller's old sign leans on a post: a whole pile, one coin. Tap the sign and
// it rocks; tap the woodcutters and they shuffle and mumble; tap the one tree
// left standing and it falls.
function p4Page10() {
  let s = middaySky('skyP4p10', 420);
  s += cloud(196, 78, 120) + cloud(1010, 64, 104);
  s += northMountain(640, 476, 1560, 436);
  // the bare ground, from the edge of the woods down to our feet
  let edge = `M-10 ${f(bareTop410(-10))}`;
  for (let x = 20; x <= 1220; x += 24) edge += ` L${x} ${f(bareTop410(x))}`;
  s += pth(edge + ' L1220 810 L-10 810Z', '#cdb07c', 2.2, '#8a6a3c');
  s += pth('M-10 470 C260 424 520 444 760 430 C960 420 1100 446 1210 434 L1210 810 L-10 810Z', '#d6bc8a', 0, 'none') + pth('M-10 640 C240 606 520 632 760 618 C960 608 1100 626 1210 616 L1210 810 L-10 810Z', '#dfc998', 0, 'none');
  // gullies, where the rain has begun to wash the soil away
  for (const [x, y, k] of [[270, 300, 1], [470, 286, 1.2], [700, 280, 1.1], [930, 300, 1], [1120, 320, .9]]) s += pth(`M${x} ${y} q${f(16 * k)} ${f(50 * k)} ${f(-8 * k)} ${f(96 * k)} t${f(20 * k)} ${f(120 * k)}`, 'none', 3 * k, '#a9793f', { opacity: .55 });
  const clear = (x, y) => !(y > 640 && (x < 285 || (x > 300 && x < 530) || (x > 610 && x < 1180))) && !(x > 330 && x < 480 && y > 420) && !(x > 640 && x < 1150 && y > 400) && y < 786 && !(x < 262 && y > 540);
  s += stumpRows4(bareTop410, clear, 4110);
  // the one tree they left
  s += `<g data-tap="tree410" data-px="560" data-py="190">${rct(470, 214, 180, 140, 'transparent', 0, 'none')}<g class="tree410">${fir(560, 330, 74)}</g><g class="dust410">${[[604, 330, 12], [628, 326, 9], [584, 334, 8]].map(([x, y, q]) => circ(x, y, q, '#eadcb6', 1.2, '#b39a64')).join('')}</g></g>`;
  // the seller's sign, leaning on a post
  s += ell(150, 742, 116, 12, 'rgba(70,50,20,.24)', 0, 'none') + timber(186, 566, 20, 176, '#8f7a5e') + pth('M186 566 l10 -10 l10 10', '#a59072', 2.2);
  s += `<g data-tap="sign410" data-px="150" data-py="570">${rct(8, 592, 262, 172, 'transparent', 0, 'none')}<g class="sign410">${priceBoard(138, 674, 236, ['a whole pile,', 'one coin!'], 722, 7, 27)}</g></g>`;
  s += longGrass(58, 744, 40, 26, 4101, '#b3a55e') + longGrass(238, 746, 30, 22, 4102, '#b3a55e');
  // the woodcutters, looking at their boots
  const K = 1.42, men = [[WOODCUTTER, 838, 738, { L: 'down', R: 'down' }], [CUTTER_THIN, 976, 748, { L: 'elbow4', R: 'down' }], [CUTTER_YOUNG, 1106, 760, { L: 'hold', R: 'hold' }], [CUTTER_BIG, 696, 756, { L: 'clasp4', R: 'clasp4' }]];
  s += '<g data-tap="mumble410" data-px="880" data-py="330">';
  men.forEach(([sp, x, y, arms], i) => {
    const young = sp === CUTTER_YOUNG, wide = sp === CUTTER_BIG ? 1.12 : 1, who = young ? Object.assign({}, sp, { hat: null }) : sp;
    const [hx, hy] = [0, -sp.H + sp.headR * 2.07 + sp.H * .06 + sp.H * .2];
    s += ell(x, y + 2, 78 * wide, 10, 'rgba(70,50,20,.24)', 0, 'none') + `<g class="mumble410" style="animation-delay:${i * 130}ms">` + g(`translate(${x},${y}) scale(${f(K * wide * 100) / 100},${K})`, fineLines(person(who, { arms, face: ASHAMED4, tilt: [4, -5, -4, 3][i] }) + (young ? g(`translate(${hx},${f(hy + 8)})`, capInHands4()) : ''), .78)) + '</g>';
  });
  s += '</g>';
  // the prince, from behind
  s += ell(420, 782, 120, 10, 'rgba(70,50,20,.26)', 0, 'none');
  s += g('translate(420,782) scale(1.72)', fineLines(princeBack4({ L: [[-62, -176], [-104, -212]], R: [[56, -150], [86, -172]] }, true), .74));
  return s;
}
function tapSign410(c) {
  c.once(c.el, 'rocking410', 1700);
  c.pop(150, 560, 'creak, creak', 32);
}
function tapMumble410(c) {
  c.once(c.el, 'mumbling410', 2100);
  c.pop(770, 320, 'mumble…', 34);
  c.pop(990, 316, 'mumble…', 30, 520);
}
function tapTree410(c) {
  c.once(c.el, 'falling410', 3800);
  c.pop(540, 220, 'crack…', 32);
  c.pop(650, 280, 'thud.', 34, 1000);
}

// Page 10, beside the words: what comes in, and what they need. A whole pile
// of boards brings in one coin; one new cog costs twelve. The two lots of
// coins stand side by side, and dashes over the one coin show how many are
// missing.
function p4Vig10() {
  let s = vigSheet('Coins In, Coins Needed', 410, 30);
  const gy = 432, r = 36, n = 12, th = r * .3, L = 158, R = 442;
  s += ln(300, 104, 300, 466, SEPIA, 1.6, { 'stroke-dasharray': '7 7', opacity: .6 });
  s += boardHeap(52, 214, 212, 8, 14, 412);
  s += g(`translate(${R},160)`, cog(46, 16, '#ecc98a')) + star4(R + 72, 112, 12, '#f5c542') + star4(R - 74, 196, 9, '#f5c542');
  s += note(L, 250, 'brings in', 27, 'middle') + note(R, 250, 'costs', 27, 'middle');
  // the coins that aren't there
  const top = gy - n * th - r * .24;
  s += pth(`M${L - r} ${f(gy - th * 2.6)} V${f(top)} A${r} ${r * .5} 0 0 1 ${L + r} ${f(top)} V${f(gy - th * 2.6)}`, 'none', 2, '#b5392f', { 'stroke-dasharray': '7 6' }) + pth(`M${L - r} ${f(top)} A${r} ${r * .5} 0 0 0 ${L + r} ${f(top)}`, 'none', 1.6, '#b5392f', { 'stroke-dasharray': '7 6' });
  s += ell(L, gy + 4, r * 1.3, 9, 'rgba(92,58,30,.18)', 0, 'none') + ell(R, gy + 4, r * 1.3, 9, 'rgba(92,58,30,.18)', 0, 'none');
  s += coinStack(L, gy, 1, r) + coinStack(R, gy, n, r);
  s += note(L, 468, 'one coin', 25, 'middle') + note(R, 468, 'twelve coins', 25, 'middle');
  return s;
}
