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
// Both hands clasped low in front, for someone who is sorry.
EXTRA_POSES.clasp4 = ({ sx, sy, side, H }) => [[sx + side * H * .05, sy + H * .16], [side * H * .022, sy + H * .235]];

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
