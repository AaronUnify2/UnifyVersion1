/* =====================================================================
   PART SIX · WHAT GROWS ON THE MOUNTAIN
   - the wildflowers: poppy, cornflower, buttercup, clover and oxeye daisy,
     the same shapes as on the border's vine (wildflower6), at three sizes:
     near (a whole plant), middling (a head on a stem) and far (a dot of
     colour). Poppies and cornflowers came in with the sown grain;
     buttercups and clover with the hay; daisies with both.
   - their seed heads, for autumn
   - the saplings: a little fir (and one with its roots in a ball of soil,
     ready to plant), a rowan, a hawthorn, a birch, and the lime for the
     manor garden
   - slope6: the slope close up, at each stage, for the pages that stand
     on it (2, 3, 4, 7, 11, 13)
   ===================================================================== */

const STEM6 = { poppy: '#7fa850', cornflower: '#7f9a6a', buttercup: '#6f9e3e', clover: '#6f9a48', daisy: '#6f9e46' };

/* ---------- flower heads, face on, centred on (0, 0), r across ---------- */
function flowerHead6(kind, r) {
  const sw = Math.max(.6, r * .07);
  // small and far: the border's simple shapes
  if (r < 6) {
    if (kind === 'daisy') {
      let s = '';
      for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; s += circ(Math.cos(a) * r * .5, Math.sin(a) * r * .5, r * .32, '#fbfaf2', 0, 'none'); }
      return s + circ(0, 0, r * .3, '#efc53a', 0, 'none');
    }
    const map = { poppy: 0, cornflower: 1, buttercup: 2, clover: 3 };
    return wildflower6(map[kind], r * 1.4);
  }
  let s = '';
  if (kind === 'poppy') {
    // four papery petals, the back two darker, creased from the middle
    for (const [a, col] of [[-2.3, '#c22a20'], [-.84, '#c22a20'], [2.3, '#dc3a2d'], [.84, '#dc3a2d']]) {
      const x = Math.cos(a) * r * .36, y = Math.sin(a) * r * .36;
      s += circ(x, y, r * .6, col, sw, '#7a1a12');
      s += pth(`M${f(x * .4)} ${f(y * .4)} L${f(x * 1.7)} ${f(y * 1.7)} M${f(x * .5)} ${f(y * .5)} L${f(x * 1.5 + y * .5)} ${f(y * 1.5 - x * .5)}`, 'none', sw * .6, '#9e2018', { opacity: .7 });
    }
    s += circ(0, 0, r * .3, '#2a1f1a', 0, 'none');
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; s += circ(Math.cos(a) * r * .32, Math.sin(a) * r * .32, r * .05, '#1a1410', 0, 'none'); }
    s += circ(0, 0, r * .15, '#8a9a6a', sw * .6, '#2a1f1a');
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; s += ln(0, 0, Math.cos(a) * r * .14, Math.sin(a) * r * .14, '#2a1f1a', sw * .5); }
    return s;
  }
  if (kind === 'cornflower') {
    // a ring of funnel florets with toothed tips, small dark ones inside
    for (let i = 0; i < 9; i++) {
      const a = i / 9 * Math.PI * 2;
      s += g(`rotate(${f(a * 180 / Math.PI)})`, pth(`M${f(-r * .08)} ${f(-r * .22)} L${f(-r * .3)} ${f(-r * .88)} L${f(-r * .18)} ${f(-r * .78)} L${f(-r * .1)} ${f(-r * .96)} L0 ${f(-r * .82)} L${f(r * .1)} ${f(-r * .96)} L${f(r * .18)} ${f(-r * .78)} L${f(r * .3)} ${f(-r * .88)} L${f(r * .08)} ${f(-r * .22)}Z`, i % 2 ? '#4a7ad0' : '#3a66bb', sw, '#22407a'));
    }
    s += circ(0, 0, r * .26, '#4a3a8a', sw, '#22407a');
    for (const [x, y] of [[-.1, -.08], [.1, -.06], [0, .1], [-.12, .1], [.12, .1]]) s += circ(x * r, y * r, r * .06, '#8a7ad0', 0, 'none');
    return s;
  }
  if (kind === 'buttercup') {
    // five round, shiny petals
    for (let i = 0; i < 5; i++) {
      const a = i / 5 * Math.PI * 2 - Math.PI / 2, x = Math.cos(a) * r * .44, y = Math.sin(a) * r * .44;
      s += circ(x, y, r * .44, '#f4cf2c', sw, '#a8780a');
      s += ell(x - r * .1, y - r * .14, r * .14, r * .08, 'rgba(255,255,255,.75)', 0, 'none', { transform: `rotate(-30 ${f(x - r * .1)} ${f(y - r * .14)})` });
    }
    s += circ(0, 0, r * .24, '#e0a020', sw, '#a8780a');
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; s += circ(Math.cos(a) * r * .2, Math.sin(a) * r * .2, r * .045, '#b8760a', 0, 'none'); }
    return s + circ(0, 0, r * .09, '#8aa640', 0, 'none');
  }
  if (kind === 'clover') {
    // a round head of little pink florets, pale at their tips
    s += ell(0, 0, r * .62, r * .7, '#c9629a', sw, '#7a2a5a');
    for (let row = 0; row < 5; row++) {
      const y = -r * .52 + row * r * .26, n = [3, 5, 5, 5, 3][row], span = [.5, .9, 1, .9, .55][row];
      for (let i = 0; i < n; i++) {
        const x = (i - (n - 1) / 2) / ((n - 1) / 2 || 1) * r * .5 * span;
        s += pth(`M${f(x)} ${f(y + r * .14)} L${f(x - r * .09)} ${f(y - r * .04)} Q${f(x)} ${f(y - r * .14)} ${f(x + r * .09)} ${f(y - r * .04)}Z`, (row + i) % 2 ? '#e8a0c4' : '#f4c4da', sw * .5, '#9a3a70');
      }
    }
    return s;
  }
  // the oxeye daisy: white rays round a yellow middle
  for (let i = 0; i < 18; i++) {
    const a = i / 18 * 360;
    s += g(`rotate(${f(a)})`, ell(0, -r * .56, r * .12, r * .42, '#fbfaf2', sw * .8, '#a8a490'));
  }
  s += circ(0, 0, r * .28, '#efc53a', sw, '#b8861a');
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; s += circ(Math.cos(a) * r * .14, Math.sin(a) * r * .14, r * .045, '#c8901a', 0, 'none'); }
  return s;
}

// A seed head, for when the flowers have gone over, centred on (0, 0).
function seedHead6(kind, r) {
  const sw = Math.max(.6, r * .07);
  if (kind === 'poppy') {
    // the pepper-pot: an urn with a flat, ribbed lid
    return pth(`M${f(-r * .4)} ${f(-r * .3)} C${f(-r * .62)} ${f(r * .2)} ${f(-r * .3)} ${f(r * .72)} 0 ${f(r * .74)} C${f(r * .3)} ${f(r * .72)} ${f(r * .62)} ${f(r * .2)} ${f(r * .4)} ${f(-r * .3)}Z`, '#a89a62', sw, '#5a4a2a') +
      ell(0, -r * .36, r * .5, r * .16, '#7a6a42', sw, '#4a3a22') + pth(`M${f(-r * .4)} ${f(-r * .36)} L${f(r * .4)} ${f(-r * .36)} M${f(-r * .2)} ${f(-r * .48)} L${f(r * .2)} ${f(-r * .24)} M${f(r * .2)} ${f(-r * .48)} L${f(-r * .2)} ${f(-r * .24)}`, 'none', sw * .6, '#4a3a22');
  }
  if (kind === 'clover') return ell(0, 0, r * .55, r * .62, '#8a6a42', sw, '#4a3420') + pth(`M${f(-r * .3)} ${f(-r * .2)} l${f(r * .2)} ${f(r * .1)} M${f(r * .1)} ${f(-r * .3)} l${f(r * .2)} ${f(r * .1)} M${f(-r * .2)} ${f(r * .2)} l${f(r * .2)} ${f(r * .1)}`, 'none', sw * .6, '#5a4028');
  if (kind === 'daisy') return circ(0, 0, r * .32, '#8a6a32', sw, '#4a3420') + circ(0, 0, r * .16, '#6a4a22', 0, 'none');
  if (kind === 'cornflower') return pth(`M${f(-r * .3)} ${f(r * .4)} C${f(-r * .4)} 0 ${f(-r * .3)} ${f(-r * .3)} 0 ${f(-r * .32)} C${f(r * .3)} ${f(-r * .3)} ${f(r * .4)} 0 ${f(r * .3)} ${f(r * .4)}Z`, '#9a8a5a', sw, '#4a3a22') + pth(`M${f(-r * .26)} ${f(-r * .3)} l${f(-r * .1)} ${f(-r * .3)} M0 ${f(-r * .34)} l0 ${f(-r * .34)} M${f(r * .26)} ${f(-r * .3)} l${f(r * .1)} ${f(-r * .3)}`, 'none', sw, '#d9ccb0');
  // a dandelion clock (buttercups just drop their seeds: they stand for the
  // fluffy ones here)
  let s = '';
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; s += ln(0, 0, Math.cos(a) * r * .7, Math.sin(a) * r * .7, '#e8e2d4', sw * .5) + circ(Math.cos(a) * r * .72, Math.sin(a) * r * .72, r * .07, '#fbf8f0', 0, 'none'); }
  return circ(0, 0, r * .78, 'rgba(255,255,255,.35)', sw * .5, '#c8c0b0') + s + circ(0, 0, r * .1, '#8a7a5a', 0, 'none');
}

/* ---------- a whole plant ---------- */
// A wildflower standing at (x, gy), h tall to the middle of its head, which
// is h * .16 across (o.r to change it). o.lean leans it (h's to the right);
// o.seed: gone to seed; o.bud: a poppy's nodding bud beside it; o.tilt:
// how far the head tips back (1 face on, .6 seen a little from the side).
function flowerPlant6(kind, x, gy, h, o = {}) {
  const r = o.r || h * .16, lean = (o.lean || 0) * h, hx = x + lean, hy = gy - h, sw = Math.max(1, h * .028);
  const stem = o.seed ? '#b8a468' : STEM6[kind];
  const stemD = `M${f(x)} ${f(gy)} Q${f(x + lean * .2)} ${f(gy - h * .55)} ${f(hx)} ${f(hy + r * .4)}`;
  let s = pth(stemD, 'none', sw + 1.2, o.seed ? '#6a5a32' : '#3f5a2a') + pth(stemD, 'none', sw, stem);
  // leaves, near the ground, when the plant is big enough to show them
  if (h > 40) {
    const L = h * .2, lw = Math.max(1, h * .012), leafCol = o.seed ? '#a89a5a' : STEM6[kind];
    const leaf = (side, y, len, wide) => pth(`M${f(x)} ${f(y)} Q${f(x + side * len * .5)} ${f(y - len * wide)} ${f(x + side * len)} ${f(y - len * .5)} Q${f(x + side * len * .5)} ${f(y - len * .05)} ${f(x)} ${f(y)}Z`, leafCol, lw, SEPIA);
    if (kind === 'clover') {
      for (const [dx, dy] of [[-L * .9, -L * .2], [L * .7, -L * .5]]) {
        s += ln(x, gy - h * .1, x + dx, gy + dy - h * .1, stem, sw);
        for (const a of [-.9, 0, .9]) s += g(`translate(${f(x + dx)},${f(gy + dy - h * .1)}) rotate(${f(a * 50)})`, ell(0, -L * .28, L * .2, L * .3, '#7aa650', lw, SEPIA) + pth(`M${f(-L * .1)} ${f(-L * .3)} L0 ${f(-L * .2)} L${f(L * .1)} ${f(-L * .3)}`, 'none', lw, '#d8e8c0'));
      }
    } else if (kind === 'cornflower') {
      s += leaf(-1, gy - h * .3, L * 1.2, .12) + leaf(1, gy - h * .5, L, .12);
    } else if (kind === 'buttercup') {
      for (const side of [-1, 1]) s += g(`translate(${f(x + side * L * .6)},${f(gy - L * .2)})`, pth(`M0 ${f(L * .2)} L${f(-L * .4)} ${f(-L * .2)} L${f(-L * .15)} ${f(-L * .12)} L${f(-L * .2)} ${f(-L * .5)} L0 ${f(-L * .24)} L${f(L * .2)} ${f(-L * .5)} L${f(L * .15)} ${f(-L * .12)} L${f(L * .4)} ${f(-L * .2)}Z`, '#6f9e3e', lw, SEPIA));
    } else if (kind === 'poppy') {
      s += pth(`M${f(x)} ${f(gy - h * .1)} L${f(x - L * .3)} ${f(gy - h * .2)} L${f(x - L * .5)} ${f(gy - h * .16)} L${f(x - L * .7)} ${f(gy - h * .28)} L${f(x - L * .95)} ${f(gy - h * .24)} L${f(x - L * .8)} ${f(gy - h * .12)} L${f(x - L * .4)} ${f(gy - h * .06)}Z`, leafCol, lw, SEPIA);
    } else {
      s += leaf(-1, gy - h * .05, L * .8, .3) + leaf(1, gy - h * .25, L * .6, .3);
    }
  }
  if (o.bud && kind === 'poppy') {
    const bx = x - h * .22, by = gy - h * .74;
    s += pth(`M${f(x)} ${f(gy - h * .4)} Q${f(bx)} ${f(by - h * .2)} ${f(bx)} ${f(by)}`, 'none', sw, stem) + ell(bx, by + r * .4, r * .3, r * .44, '#8aa650', Math.max(.6, sw * .6), SEPIA);
  }
  const head = o.seed ? seedHead6(kind, r) : flowerHead6(kind, r);
  return s + g(`translate(${f(hx)},${f(hy)}) scale(1,${o.tilt || .86})`, head);
}

/* ---------- grass and hay, close ---------- */
// A tuft of grass blades at (x, gy), h tall.
function grassTuft6(x, gy, h, col = '#6f9e46', seed = 1, edge = '#4a6a2a') {
  const r = rng(seed);
  let d = '';
  for (let i = 0; i < 5; i++) {
    const bx = x + (i - 2) * h * .1, lean = (i - 2) * h * .16 + (r() - .5) * h * .2, bh = h * (.6 + r() * .4), w = Math.max(1, h * .04);
    d += `M${f(bx - w)} ${f(gy)} Q${f(bx + lean * .3)} ${f(gy - bh * .6)} ${f(bx + lean)} ${f(gy - bh)} Q${f(bx + lean * .3 + w)} ${f(gy - bh * .6)} ${f(bx + w)} ${f(gy)}Z`;
  }
  return pth(d, col, Math.max(.5, h * .016), edge);
}
// A forkful of hay lying on the ground, (x, gy) its middle, w across.
function hayTuft6(x, gy, w, seed) {
  const r = rng(seed);
  let s = ell(x, gy - w * .06, w * .5, w * .14, '#d8bb6a', 0, 'none');
  let dark = '', light = '';
  for (let i = 0; i < 12; i++) {
    const a = (r() - .5) * .9, l = w * (.35 + r() * .4), sx = x + (r() - .5) * w * .7, sy = gy - r() * w * .18;
    const seg = `M${f(sx - Math.cos(a) * l * .5)} ${f(sy - Math.sin(a) * l * .5)} q${f(Math.cos(a) * l * .5)} ${f(-w * (.04 + r() * .06))} ${f(Math.cos(a) * l)} ${f(Math.sin(a) * l)}`;
    if (i % 3) light += seg; else dark += seg;
  }
  return s + pth(dark, 'none', Math.max(.8, w * .03), '#a8863a') + pth(light, 'none', Math.max(.8, w * .026), '#f2df9c');
}

/* ---------- saplings ---------- */
// A little fir, knee-high in its first year, (x, gy) its foot, h tall: three
// tiers of fresh green, a soft new tip.
function littleFir6(x, gy, h) {
  const sw = Math.max(.8, h * .03);
  let s = rct(x - h * .035, gy - h * .14, h * .07, h * .14, '#6b4a2e', sw, SEPIA);
  for (let i = 0; i < 3; i++) {
    const tb = gy - h * .1 - i * h * .25, tt = tb - h * .42, w = h * .36 * (1 - i * .24);
    s += pth(`M${f(x)} ${f(tt)} Q${f(x - w * .3)} ${f(tb - h * .14)} ${f(x - w)} ${f(tb)} Q${f(x)} ${f(tb - h * .06)} ${f(x + w)} ${f(tb)} Q${f(x + w * .3)} ${f(tb - h * .14)} ${f(x)} ${f(tt)}Z`, i === 2 ? '#5f9a52' : '#3f7a4a', sw, SEPIA);
    s += pth(`M${f(x - w * .5)} ${f(tb - h * .03)} Q${f(x - w * .2)} ${f(tb - h * .1)} ${f(x)} ${f(tb - h * .2)}`, 'none', sw * .8, '#8cc27a');
  }
  return s + ell(x, gy - h * .97, h * .03, h * .07, '#b8e08a', sw * .6, SEPIA);
}
// The same little fir, lifted, with its roots in a ball of soil, ready to
// plant (page 12).
function firRootball6(x, gy, h) {
  const b = h * .2, top = gy - b * 1.5;
  let s = pth(`M${f(x - b)} ${f(top)} C${f(x - b * 1.3)} ${f(top + b * .9)} ${f(x - b * .6)} ${f(gy)} ${f(x)} ${f(gy)} C${f(x + b * .6)} ${f(gy)} ${f(x + b * 1.3)} ${f(top + b * .9)} ${f(x + b)} ${f(top)} Q${x} ${f(top + b * .3)} ${f(x - b)} ${f(top)}Z`, '#6a4a2e', Math.max(1, h * .025), SEPIA);
  s += pth(`M${f(x - b * .6)} ${f(top + b * .5)} q${f(-b * .3)} ${f(b * .4)} ${f(-b * .5)} ${f(b * .5)} M${f(x + b * .4)} ${f(top + b * .8)} q${f(b * .3)} ${f(b * .3)} ${f(b * .6)} ${f(b * .3)} M${f(x)} ${f(gy - b * .3)} q${f(-b * .1)} ${f(b * .3)} ${f(b * .1)} ${f(b * .5)}`, 'none', Math.max(1, h * .015), '#e8d8b8');
  for (const [dx, dy] of [[-.4, .3], [.3, .5], [-.1, .8], [.5, .2]]) s += circ(x + dx * b, top + dy * b, b * .07, '#4a3220', 0, 'none');
  return s + littleFir6(x, top + b * .2, h - b * 1.3);
}
// A broad-leaved sapling, as tall as a child (h), its foot at (x, gy).
// kind: rowan (feathery leaves, red berries in autumn), hawthorn (thorny,
// with white may blossom in spring and red haws in autumn), birch (white
// bark with black marks, little three-cornered leaves), lime (heart-shaped
// leaves: the one for the manor garden). season colours the leaves.
function sapling6(kind, x, gy, h, season = 'summer') {
  const r = rng(Math.round(x + gy + h)), sw = Math.max(1, h * .014);
  const leafCol = { rowan: '#5f9a3e', hawthorn: '#4f8a38', birch: '#7ab04a', lime: '#7aaa48' }[kind];
  const autumnCol = { rowan: '#d0602a', hawthorn: '#a8782e', birch: '#e8b83a', lime: '#e0c048' }[kind];
  const col = season === 'autumn' ? autumnCol : leafCol;
  const bark = kind === 'birch' ? '#f2eee4' : kind === 'lime' ? '#7a6a5a' : '#6b4a2e';
  const tw = h * .035;
  // the stem and a few branches
  const branches = [[.35, -1, .3], [.5, 1, .34], [.65, -1, .26], [.78, 1, .22], [.88, -1, .14]];
  let wood = pth(`M${f(x - tw)} ${f(gy)} L${f(x - tw * .4)} ${f(gy - h)} L${f(x + tw * .4)} ${f(gy - h)} L${f(x + tw)} ${f(gy)}Z`, bark, sw * 1.4, SEPIA);
  if (kind === 'birch') for (let i = 1; i < 6; i++) wood += pth(`M${f(x - tw * .7)} ${f(gy - h * i * .14)} l${f(tw * .7)} ${f(-h * .01)}`, 'none', Math.max(1, h * .012), INK);
  const tips = [[x, gy - h]];
  for (const [t, side, len] of branches) {
    const bx = x, by = gy - h * t, ex = x + side * h * len, ey = by - h * len * .55;
    wood += pth(`M${f(bx)} ${f(by)} Q${f(bx + side * h * len * .5)} ${f(by - h * .02)} ${f(ex)} ${f(ey)}`, 'none', Math.max(1.2, h * .018), kind === 'birch' ? '#5a4030' : bark === '#f2eee4' ? '#6b4a2e' : bark);
    tips.push([ex, ey], [bx + side * h * len * .55, by - h * .06]);
    if (kind === 'hawthorn') wood += ln(bx + side * h * len * .3, by - h * .02, bx + side * h * len * .34, by - h * .06, SEPIA, 1.2);
  }
  // leaves along the twigs
  let leaves = '', extra = '';
  for (const [lx, ly] of tips) {
    for (let i = 0; i < (kind === 'rowan' ? 2 : 4); i++) {
      const px = lx + (r() - .5) * h * .14, py = ly + (r() - .5) * h * .1, a = (r() - .5) * 120, L = h * (kind === 'lime' ? .07 : .055);
      if (kind === 'rowan') {
        // a feathery leaf: a midrib with leaflets in pairs
        let lf = ln(0, 0, 0, -L * 2.6, SEPIA, Math.max(.6, sw * .6));
        for (let j = 0; j < 4; j++) lf += ell(-L * .32, -L * (.5 + j * .55), L * .32, L * .14, col, sw * .6, SEPIA) + ell(L * .32, -L * (.5 + j * .55), L * .32, L * .14, col, sw * .6, SEPIA);
        lf += ell(0, -L * 2.7, L * .14, L * .3, col, sw * .6, SEPIA);
        leaves += g(`translate(${f(px)},${f(py)}) rotate(${f(a)})`, lf);
      } else if (kind === 'lime') {
        leaves += g(`translate(${f(px)},${f(py)}) rotate(${f(a)})`, pth(`M0 0 C${f(-L * 1.1)} ${f(-L * .2)} ${f(-L * .9)} ${f(-L * 1.4)} 0 ${f(-L * 1.1)} C${f(L * .9)} ${f(-L * 1.4)} ${f(L * 1.1)} ${f(-L * .2)} 0 0Z`, col, sw * .7, SEPIA));
      } else if (kind === 'birch') {
        leaves += g(`translate(${f(px)},${f(py)}) rotate(${f(a)})`, pth(`M0 0 L${f(-L * .55)} ${f(-L * .7)} L0 ${f(-L * 1.3)} L${f(L * .55)} ${f(-L * .7)}Z`, col, sw * .7, SEPIA));
      } else {
        leaves += g(`translate(${f(px)},${f(py)}) rotate(${f(a)})`, pth(`M0 0 C${f(-L * .7)} ${f(-L * .3)} ${f(-L * .6)} ${f(-L * 1)} ${f(-L * .2)} ${f(-L * .9)} L0 ${f(-L * 1.2)} L${f(L * .2)} ${f(-L * .9)} C${f(L * .6)} ${f(-L * 1)} ${f(L * .7)} ${f(-L * .3)} 0 0Z`, col, sw * .7, SEPIA));
      }
    }
    if (kind === 'rowan' && season === 'autumn') for (let j = 0; j < 5; j++) extra += circ(lx + (r() - .5) * h * .06, ly + h * .03 + r() * h * .04, h * .014, '#c41e1a', .6, SEPIA);
    if (kind === 'hawthorn' && season === 'autumn') for (let j = 0; j < 3; j++) extra += circ(lx + (r() - .5) * h * .08, ly + r() * h * .05, h * .016, '#a8201a', .6, SEPIA);
    if (kind === 'hawthorn' && season === 'spring') for (let j = 0; j < 3; j++) extra += circ(lx + (r() - .5) * h * .1, ly + (r() - .5) * h * .08, h * .02, '#fbf6ee', .6, '#c8b8a8');
  }
  return wood + leaves + extra;
}

/* ---------- the slope, close up ---------- */
// The ground of the mountainside close up, filling w x h, the far edge at
// the top (smaller) and the near edge at the bottom (bigger). Drawn with
// what lies on it at each stage: bare earth and stumps; the hay blanket
// with stumps poking through; the green coming up through the hay; the
// meadow in flower (drifts of each kind together); the flowers gone to seed
// with a little fir beside each stump. o.seed varies it; o.season for the
// saplings stage (autumn, or summer for flowers among the young firs).
function slope6(stage, w, h, o = {}) {
  const r = rng(o.seed || 6301), k = y => .3 + .9 * (y / h);
  const base = { bare: '#b9935e', track: '#b9935e', hay: '#d7bb6a', fuzz: '#c4d888', flowers: '#8dbb58', saplings: o.season === 'summer' ? '#93bd5c' : '#c9bb78' }[stage] || '#8dbb58';
  let s = rct(0, 0, w, h, base, 0, 'none');
  // where each kind of flower grows thickest: a slow wave across the slope
  const drift = (x, y) => { const v = Math.sin(x / 140 + y / 90) + Math.sin(x / 70 - y / 50) * .6; const kinds = ['poppy', 'cornflower', 'buttercup', 'clover', 'daisy']; return kinds[Math.floor((v + 1.6) / 3.2 * 5 + 5) % 5]; };
  // rows across the slope, back to front, things on a jittered grid
  const items = [];
  for (let y = 6; y < h + 20; y += 12 * k(y)) {
    for (let x = -20; x < w + 20; x += 26 * k(y)) items.push([x + (r() - .5) * 20 * k(y), y + (r() - .5) * 8 * k(y), r(), r()]);
  }
  items.sort((a, b) => a[1] - b[1]);
  // a few stumps, each on its own spot (and, at the saplings stage, a fir)
  const stumps = [];
  for (let i = 0; i < Math.round(w * h / 26000); i++) stumps.push([40 + r() * (w - 80), 30 + r() * (h - 40)]);
  stumps.sort((a, b) => a[1] - b[1]);
  let next = 0, out = '';
  const putStumps = y => {
    while (next < stumps.length && stumps[next][1] <= y) {
      const [x, sy] = stumps[next++], sz = 20 * k(sy);
      if (stage === 'hay' || stage === 'fuzz') out += ell(x, sy + sz * .1, sz * 1.8, sz * .45, '#c9a956', 0, 'none');
      out += stump(x, sy, sz);
      if (stage === 'hay' || stage === 'fuzz') out += hayTuft6(x - sz * 1.1, sy + sz * .1, sz * 1.6, x) + hayTuft6(x + sz * 1.2, sy + sz * .15, sz * 1.4, x + 1);
      if (stage === 'saplings') out += littleFir6(x + sz * 2.2, sy + 2, sz * 4);
    }
  };
  for (const [x, y, q, q2] of items) {
    putStumps(y);
    const kk = k(y);
    if (stage === 'bare' || stage === 'track') {
      if (q < .25) out += ell(x, y, 4 * kk, 2.4 * kk, '#8a7a6a', 1, SEPIA);
      else if (q < .5) out += pth(`M${f(x - 10 * kk)} ${f(y)} q${f(8 * kk)} ${f(-3 * kk)} ${f(18 * kk)} ${f(1 * kk)}`, 'none', 1.4, '#8a6a3c', { opacity: .7 });
      continue;
    }
    if (stage === 'hay') { out += hayTuft6(x, y, 34 * kk, Math.round(x * 3 + y)); continue; }
    if (stage === 'fuzz') {
      out += hayTuft6(x, y, 30 * kk, Math.round(x * 3 + y));
      if (q < .7) out += grassTuft6(x + 6 * kk, y + 2, (7 + q2 * 6) * kk, q2 < .5 ? '#9ccc62' : '#86bc52', Math.round(x + y), '#6a9a3e');
      continue;
    }
    if (stage === 'flowers') {
      if (q > .5) out += grassTuft6(x, y, 14 * kk, '#7aac4c', Math.round(x + y * 3), '#4f7a30');
      if (q < .5) out += flowerPlant6(drift(x, y), x + 8 * kk, y, (36 + q2 * 24) * kk, { lean: (q2 - .5) * .3, bud: q2 < .2 });
      continue;
    }
    // saplings: grasses gone over, seed heads, a few late flowers
    const autumn = o.season !== 'summer';
    if (q > .55) out += grassTuft6(x, y, 15 * kk, autumn ? '#d2c27a' : '#7aac4c', Math.round(x + y * 3), autumn ? '#9a8a4a' : '#4f7a30');
    if (q < .3) out += flowerPlant6(drift(x, y), x + 8 * kk, y, (34 + q2 * 26) * kk, { seed: autumn && q > .05, lean: (q2 - .5) * .4 });
  }
  putStumps(h * 2);
  return s + out;
}
