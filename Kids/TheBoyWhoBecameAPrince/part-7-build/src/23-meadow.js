/* =====================================================================
   PART SEVEN: THE TOP MEADOW (the cover, pages 3 and 4)
   The open meadow at the top of the track, Part Six's, with the forest
   grown tall round it: the summer sunset, the peak above, the wildflowers,
   the great wheel (weathered and mossy now) and Boots from behind, not
   looking.
   ===================================================================== */

// A summer sunset on something drawn for the daytime: every colour turned
// warm and a little darker; k (0 to 1) how far.
function sunset7(svg, k = 1) {
  return svg.replace(/#([0-9a-fA-F]{6})\b/g, (m, hex) => {
    const c = [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16));
    const w = [c[0] * (1 - .08 * k) + 20 * k, c[1] * (1 - .22 * k) + 6 * k, c[2] * (1 - .4 * k) + 12 * k];
    return '#' + w.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
  });
}

// The sky at a summer sunset, from deep blue overhead to gold at the
// horizon, filling the box given. id: the gradient's own name.
function sunsetSky7(id, x, y, w, h) {
  return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d6fae"/><stop offset=".42" stop-color="#b58cb0"/><stop offset=".72" stop-color="#f0ac8c"/><stop offset="1" stop-color="#f9d896"/></linearGradient>` +
    rct(x, y, w, h, `url(#${id})`, 0, 'none');
}
// A long thin cloud lit from below by the low sun.
function sunsetCloud7(x, y, w) {
  return pth(`M${f(x - w / 2)} ${f(y)} C${f(x - w * .3)} ${f(y - 14)} ${f(x - w * .1)} ${f(y - 10)} ${f(x)} ${f(y - 16)} C${f(x + w * .14)} ${f(y - 22)} ${f(x + w * .34)} ${f(y - 8)} ${f(x + w / 2)} ${f(y)} Q${f(x)} ${f(y + 8)} ${f(x - w / 2)} ${f(y)}Z`, '#f6c6a8', 1.6, '#b07a7a') +
    pth(`M${f(x - w * .36)} ${f(y + 1)} Q${f(x)} ${f(y + 6)} ${f(x + w * .4)} ${f(y + 1)}`, 'none', 2.4, '#ffe6b0');
}

// The top of the mountain seen from the meadow below it: bare rock, its
// left side in the low sun and its right in shadow, with the snow that
// lies there all summer. (cx, by) the middle of its foot, w wide, h tall.
// day: in the plain light of a summer morning (page 4), grey rock and white
// snow, instead of the sunset's pinks.
function peak7(cx, by, w, h, day = false) {
  const c = day ? { lit: '#b2aab4', shade: '#878096', gully: '#6a6478', snow: '#ffffff', snowShade: '#cbd3e8', line: '#56506a' }
    : { lit: '#c8a2ae', shade: '#8a7c9c', gully: '#6e6280', snow: '#fbe6e2', snowShade: '#c4bcd8', line: '#5a4c66' };
  const tx = cx + w * .04, ty = by - h, L = cx - w / 2, R = cx + w / 2;
  const outline = `M${f(L)} ${f(by)} C${f(L + w * .2)} ${f(by - h * .32)} ${f(tx - w * .16)} ${f(ty + h * .24)} ${f(tx)} ${f(ty)} C${f(tx + w * .14)} ${f(ty + h * .22)} ${f(R - w * .22)} ${f(by - h * .36)} ${f(R)} ${f(by)}Z`;
  let s = pth(outline, c.lit, 2.4, c.line);
  s += pth(`M${f(tx)} ${f(ty)} C${f(tx + w * .14)} ${f(ty + h * .22)} ${f(R - w * .22)} ${f(by - h * .36)} ${f(R)} ${f(by)} L${f(tx + w * .05)} ${f(by)} C${f(tx + w * .08)} ${f(by - h * .44)} ${f(tx + w * .01)} ${f(ty + h * .4)} ${f(tx)} ${f(ty)}Z`, c.shade, 0, 'none');
  // gullies down the rock
  for (const [a, b] of [[-.2, .5], [-.09, .64], [.16, .56], [.26, .7]]) s += pth(`M${f(tx + a * w * .5)} ${f(ty + h * .42)} q${f(a * 20)} ${f(h * .2)} ${f(a * 8)} ${f(h * b * .5)}`, 'none', 1.6, c.gully, { opacity: .6 });
  // the snow (pink in the sunset on the lit side)
  const cap = [[-.15, .38], [0, 0], [.16, .4], [.1, .32], [.06, .44], [.02, .3], [-.04, .4], [-.09, .31]];
  s += pth('M' + cap.map(([u, v]) => `${f(tx + u * w)} ${f(ty + v * h)}`).join(' L') + 'Z', c.snow, 2, '#7a6a86');
  s += pth(`M${f(tx)} ${f(ty)} L${f(tx + w * .16)} ${f(ty + h * .4)} L${f(tx + w * .1)} ${f(ty + h * .32)} L${f(tx + w * .06)} ${f(ty + h * .44)} L${f(tx + w * .02)} ${f(ty + h * .3)}Z`, c.snowShade, 0, 'none');
  return s;
}

// A stand of tall firs along the edge of the forest, from x0 to x1, their
// feet about gy; the back row shorter. h: the tallest. Drawn back to front.
function firStand7(x0, x1, gy, h, seed, rows = 3) {
  const r = rng(seed), trees = [];
  for (let row = 0; row < rows; row++) {
    const k = .6 + .4 * (row + 1) / rows, step = h * .28 * k;
    for (let x = x0 + r() * step; x < x1; x += step * (.8 + r() * .5)) trees.push([x, gy - (rows - 1 - row) * h * .07 + r() * 6, h * k * (.8 + r() * .25)]);
  }
  return trees.sort((a, b) => a[1] - b[1]).map(([x, y, th]) => fir(x, y, th)).join('');
}

// Wildflowers and grass scattered over a patch of meadow: n plants between
// x0 and x1, from y0 (far, small) to y1 (near, big), h the nearest's height.
function meadowFlowers7(x0, x1, y0, y1, n, h, seed) {
  const r = rng(seed), kinds = ['poppy', 'cornflower', 'buttercup', 'clover', 'daisy'], list = [];
  for (let i = 0; i < n; i++) list.push([x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), kinds[Math.floor(r() * 5)], r()]);
  return list.sort((a, b) => a[1] - b[1]).map(([x, y, kind, q]) => {
    const k = .35 + .65 * (y - y0) / (y1 - y0), hh = h * k * (.7 + q * .5);
    return (q < .4 ? grassTuft6(x - hh * .3, y + 2, hh * .7, '#6f9e46', Math.round(q * 1000)) : '') + flowerPlant6(kind, x, y, hh, { lean: (q - .5) * .3 });
  }).join('');
}

/* ---------- the great wheel, years on ---------- */
// The winding head at the top of the track, three-quarters on: the big
// spoked wheel with its handles at the near end, the fat drum running back
// from it with the rope round it, on its A-shaped trestle. Weathered grey
// now, with moss along its tops. Its foot (the wheel's) at (0, 0); the top
// of the trestle, where Boots sits, is WHEEL7.seat.
const WHEEL7 = { seat: [158, -150], wood: '#a39276', woodD: '#74664f', woodL: '#c4b498', moss: '#7d9a48', mossD: '#5e7a34' };
function greatWheel7() {
  const W = WHEEL7, hx = 0, hy = -104, rx = 44, ry = 100;
  const moss = (x, y, w, seed) => {
    const r = rng(seed);
    let s = '';
    for (let i = 0; i < 5; i++) s += ell(x + (i - 2) * w * .22 + (r() - .5) * 4, y + (r() - .5) * 3, w * (.16 + r() * .1), 4 + r() * 3, i % 2 ? W.moss : W.mossD, 1, INK);
    return s;
  };
  let s = ell(80, 4, 150, 10, 'rgba(40,50,20,.2)', 0, 'none');
  // the far trestle, an A with a bar across it and a block on top for the
  // drum's axle
  s += pth(`M120 0 L150 -146 L166 -146 L196 0 L182 0 L158 -120 L134 0Z`, W.wood, 2.4);
  s += rct(132, -66, 52, 10, W.woodD, 2) + rct(138, -160, 40, 16, W.wood, 2.4, INK, { rx: 3 });
  s += moss(158, -161, 34, 71);
  // the drum, running back from the wheel to the trestle, with the old
  // rope wound three times round it
  s += pth(`M${hx} ${hy - 32} L158 ${hy - 44} A14 32 0 0 1 158 ${hy + 20} L${hx} ${hy + 32}Z`, W.wood, 2.6);
  s += ell(158, hy - 12, 13, 32, W.woodD, 2.2);
  for (const x of [40, 74, 108]) s += pth(`M${x} ${hy - 38 + x * -.07} q-12 34 4 ${70 - x * .03}`, 'none', 4.4, INK) + pth(`M${x} ${hy - 38 + x * -.07} q-12 34 4 ${70 - x * .03}`, 'none', 2.6, '#cdb48a');
  s += pth(`M10 ${hy - 26} L150 ${hy - 38}`, 'none', 3, W.woodL, { opacity: .7 }) + moss(80, hy - 38, 60, 72);
  // the near trestle's leg, behind the wheel
  s += pth(`M-34 0 L-6 -96 L6 -96 L-18 0Z`, W.woodD, 2.2);
  // the ring of teeth and the pawl, between the wheel and the drum
  let teeth = 'M';
  for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, rr = i % 2 ? 26 : 32; teeth += `${f(hx + 6 + Math.cos(a) * rr * .45)} ${f(hy + Math.sin(a) * rr)} ${i < 23 ? 'L' : 'Z'}`; }
  s += pth(teeth, W.woodD, 1.8) + pth(`M14 ${hy - 46} L30 ${hy - 30} L24 ${hy - 26}Z`, W.woodD, 1.8);
  // the wheel: rim, spokes and the handles round it
  let spokes = '', pegs = '';
  for (let i = 0; i < 10; i++) {
    const a = i / 10 * Math.PI * 2 + .15, c = Math.cos(a), sn = Math.sin(a);
    spokes += `M${f(hx)} ${f(hy)} L${f(hx + c * rx * .92)} ${f(hy + sn * ry * .92)}`;
    pegs += `M${f(hx + c * rx)} ${f(hy + sn * ry)} L${f(hx + c * rx * 1.28)} ${f(hy + sn * ry * 1.14)}`;
  }
  s += pth(pegs, 'none', 7, INK) + pth(pegs, 'none', 4.4, W.woodL);
  s += pth(spokes, 'none', 6.4, INK) + pth(spokes, 'none', 4, W.wood);
  s += ell(hx, hy, rx, ry, 'none', 13, INK) + ell(hx, hy, rx, ry, 'none', 9.4, W.wood) + ell(hx - 3, hy, rx - 4, ry - 4, 'none', 1.4, W.woodD);
  s += ell(hx, hy, 12, 18, W.woodL, 2.2) + ell(hx, hy, 4, 6, INK, 0, 'none');
  // moss on the rim's top, lichen on the spokes, and a tuft of grass at
  // its foot
  s += moss(hx - 6, hy - ry + 4, 36, 73) + moss(hx + rx - 6, hy - 16, 18, 74);
  for (const [x, y] of [[-14, hy + 40], [16, hy - 50], [-20, hy - 30], [140, -100], [176, -40]]) s += circ(x, y, 3, '#d8d6a8', .8, '#8a8a60');
  s += grassTuft6(-20, 2, 26, '#6f9e46', 75) + grassTuft6(150, 2, 22, '#6f9e46', 76) + grassTuft6(196, 2, 18, '#6f9e46', 77);
  return s;
}

/* ---------- Boots, from behind ---------- */
// Boots sitting with his back to us, nose in the air, very obviously not
// looking: his ears are turned right round towards us all the same (a cat
// can turn each ear on its own), and his tail curls round his boots. Feet
// at (0, 0). o.ears: 'back' (turned to listen behind him) or 'up'; o.alt:
// both pairs, the upright one hidden (see style.css, .flick7).
function bootsBack7(o = {}) {
  const F = CAT.fur, D = CAT.dark, sw = 2.4, ears = o.ears || 'back';
  let s = '';
  // the tail, out to the right and curled round in front
  s += `<g class="ctail" style="transform-origin:20px 0px">${limb('M18 -6 C50 -2 62 -16 54 -34 C50 -42 40 -40 42 -32', 9, F) + pth('M34 -4 L36 2 M48 -10 L54 -8 M54 -24 L60 -26', 'none', 2.2, D)}</g>`;
  // the heels of his boots, peeping out under him
  for (const side of [-1, 1]) s += ell(side * 16, -3, 10, 6, LEATHER.boot, 2.2) + pth(`M${side * 16 - 8} 2 Q${side * 16} 5 ${side * 16 + 8} 2`, 'none', 2.2, LEATHER.sole);
  // his back, striped, broad at the bottom
  s += pth('M-28 -2 C-38 -26 -28 -54 -15 -64 L15 -64 C28 -54 38 -26 28 -2 Q0 4 -28 -2Z', F, sw);
  s += pth('M-24 -44 Q0 -52 24 -44 M-30 -30 Q0 -40 30 -30 M-30 -16 Q0 -26 30 -16 M0 -64 L0 -56', 'none', 2.4, D);
  // the back of his head, tipped up, nose in the air
  const hx = 0, hy = -80, hr = 22;
  // the ears: turned round, the pink of each ear facing us; or (o.alt)
  // both sets, the upright pair hidden, for a flick when he is tapped
  const earSet = back => {
    let e = '';
    for (const side of [-1, 1]) {
      if (back) {
        e += pth(`M${f(hx + side * hr * .95)} ${f(hy - hr * .2)} L${f(hx + side * hr * .9)} ${f(hy - hr * 1.3)} L${f(hx + side * hr * .18)} ${f(hy - hr * .82)}Z`, F, sw);
        e += pth(`M${f(hx + side * hr * .8)} ${f(hy - hr * .4)} L${f(hx + side * hr * .8)} ${f(hy - hr * 1.04)} L${f(hx + side * hr * .4)} ${f(hy - hr * .76)}Z`, CAT.pink, 0, 'none');
      } else {
        e += pth(`M${f(hx + side * hr * .95)} ${f(hy - hr * .3)} L${f(hx + side * hr * .82)} ${f(hy - hr * 1.38)} L${f(hx + side * hr * .12)} ${f(hy - hr * .86)}Z`, F, sw);
      }
    }
    return e;
  };
  if (o.alt) s += `<g class="earsB7">${earSet(true)}</g><g class="earsU7">${earSet(false)}</g>`;
  else s += earSet(ears === 'back');
  s += ell(hx, hy, hr, hr * .9, F, sw);
  s += pth(`M${hx} ${hy - hr * .88} L${hx} ${hy - hr * .3} M${hx - hr * .36} ${hy - hr * .8} L${hx - hr * .26} ${hy - hr * .36} M${hx + hr * .36} ${hy - hr * .8} L${hx + hr * .26} ${hy - hr * .36}`, 'none', sw * .8, D);
  // whiskers sticking out either side
  for (const side of [-1, 1]) for (let k = 0; k < 2; k++) s += ln(hx + side * hr * .9, hy + hr * (.3 + k * .14), hx + side * hr * 1.5, hy + hr * (.12 + k * .26), INK, .9, { opacity: .7 });
  return s;
}

/* ---------- the couple ---------- */
// An arm held out sideways and a little down, to take someone's hand.
EXTRA_POSES.clasp7 = ({ sx, sy, side, H }) => [[sx + side * H * .07, sy + H * .15], [sx + side * H * .19, sy + H * .2]];
// The princess with her long hair, feet at (0, 0).
function princessLong7(sp, o) {
  return longHair4(sp, -sp.H + sp.headR * 1.15) + person(sp, o);
}
