/* =====================================================================
   THE TAPESTRY: how the king's tale of long ago is drawn (pages 3 to 40)
   Woven linen, seven old dyes, charcoal outlines worked like stem stitch,
   and fills laid in fine parallel stitches. Flat shapes, no shading, and
   the bare linen for the sky, as in old tapestries.
   Every tapestry picture is 1200 × 800, with a woven band along the top
   and the bottom (0–58 and 742–800); the scene sits between them.
   ===================================================================== */

// The dyes: each has a deep shade (0) and a pale one (1).
const TP = {
  linen: '#eadcbf', thread: '#cdb994',
  ink: '#2f2520', inkLight: '#6a5646',
  madder: ['#b03a2c', '#d9806b'],
  woad: ['#2d5a87', '#7da2c5'],
  weld: ['#d4a22a', '#eed27e'],
  walnut: ['#6a4327', '#a87d53'],
  sage: ['#62804a', '#a6b97c'],
  oat: ['#e2cfa4', '#c4ab78'],
  // undyed white wool, for snow and ice, with a grey-blue for its shadows
  snow: ['#f8f5ec', '#d9dfe2'],
  // lime-wash, for the cottage walls: a warm white, so they still show up
  // against the snow
  lime: ['#f2e8d0', '#e1d3b2'],
  // storm grey, for rain clouds
  slate: ['#6f7782', '#a3aab2']
};
const TP_DYES = ['madder', 'woad', 'weld', 'walnut', 'sage', 'oat', 'snow', 'lime', 'slate'];
// Skin, in three tones, so the people of long ago are all sorts.
const TP_SKIN = ['#f0d6b4', '#d8a274', '#a46c45'];
const TP_TOP = 58, TP_BOTTOM = 742;

// A colour a little darker, for the stitches that run across a fill.
function tpDarker(hex, k) {
  const n = parseInt(hex.slice(1), 16), c = [n >> 16, n >> 8 & 255, n & 255].map(v => Math.round(v * (1 - k)));
  return '#' + c.map(v => v.toString(16).padStart(2, '0')).join('');
}

// The patterns: the linen's crossing threads, and, for every dye, fine
// stitches laid at three angles (a, b and c), so neighbouring shapes can
// be told apart the way they are in a real tapestry. Added to the page once.
(function tapestryDefs() {
  let d = `<pattern id="tp-linen" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="${TP.linen}"/>` +
    `<path d="M0 .6H5M.6 0V5" stroke="${TP.thread}" stroke-width=".9" opacity=".55"/></pattern>`;
  for (const name of TP_DYES) TP[name].forEach((c, i) => {
    for (const [k, a] of [['a', 32], ['b', -32], ['c', 90]]) {
      d += `<pattern id="tp-${name}${i}${k}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(${a})">` +
        `<rect width="6" height="6" fill="${c}"/><path d="M0 1.5H6M0 4.5H6" stroke="${tpDarker(c, .2)}" stroke-width="1.2" opacity=".6"/></pattern>`;
    }
  });
  document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${d}</defs></svg>`);
})();

// A fill laid in stitches: dye is a name ('madder') with an optional shade
// ('madder1' is the pale one); k is the angle of the stitches (a, b or c).
function tpFill(dye, k = 'a') {
  const m = dye.match(/^([a-z]+)(\d?)$/);
  return `url(#tp-${m[1]}${m[2] || 0}${k})`;
}
// A charcoal outline worked in stem stitch: a thick line with its twist
// showing as a fine broken line along it.
function tpLine(d, sw = 3.6) {
  return pth(d, 'none', sw, TP.ink) + pth(d, 'none', f(sw * .32), TP.inkLight, { 'stroke-dasharray': `${f(sw * 1.2)} ${f(sw)}` });
}
// A shape: stitched fill and stem-stitch outline.
function tpShape(d, dye, k = 'a', sw = 3.6) {
  return pth(d, tpFill(dye, k), 0, 'none') + tpLine(d, sw);
}
// A thick stitched stroke, for arms, legs, ropes and stalks.
function tpLimb(d, w, dye, k = 'c') {
  return pth(d, 'none', w + 7, TP.ink) + pth(d, 'none', w, TP[dye.replace(/\d$/, '')][+(dye.slice(-1) === '1')]);
}

// The bare linen, the whole picture.
function tpGround() {
  return rct(0, 0, 1200, 800, 'url(#tp-linen)', 0, 'none');
}

/* ---------- the woven bands along the top and bottom ---------- */

// One little picture for the band, about 40 tall, centred on (0,0).
function tpMotif(kind, i) {
  if (kind === 'sheaf') {
    let s = '';
    for (const a of [-22, -11, 0, 11, 22]) s += tpLimb(`M0 14 L${f(Math.sin(a * Math.PI / 180) * 26)} ${f(-14)}`, 2, 'weld');
    for (const a of [-22, -11, 0, 11, 22]) {
      const x = Math.sin(a * Math.PI / 180) * 28, y = -16;
      s += ell(x, y, 4, 7.5, TP.weld[1], 1.6, TP.ink, { transform: `rotate(${a} ${f(x)} ${y})` });
    }
    return s + tpShape('M-9 2 L9 2 L8 8 L-8 8Z', 'walnut', 'c', 2);
  }
  if (kind === 'reeds') {
    return tpLimb('M-8 18 Q-10 0 -6 -18', 1.6, 'sage') + tpLimb('M4 18 Q6 -2 10 -14', 1.6, 'sage') +
      ell(-6, -14, 3.6, 8, TP.walnut[0], 1.4, TP.ink) + tpLimb('M-2 18 Q-1 4 0 -4', 1.6, 'sage1');
  }
  if (kind === 'stones') {
    return tpShape('M-18 16 L-18 2 L-2 2 L-2 16Z', 'oat', 'a', 2) + tpShape('M2 16 L2 2 L18 2 L18 16Z', 'oat1', 'b', 2) + tpShape('M-10 -2 L-10 -16 L10 -16 L10 -2Z', 'oat', 'c', 2);
  }
  if (kind === 'coins') {
    return circ(-8, 4, 11, TP.oat[0], 2.4, TP.ink) + circ(-8, 4, 6, 'none', 1.4, TP.inkLight) + circ(9, -6, 11, TP.weld[1], 2.4, TP.ink) + circ(9, -6, 6, 'none', 1.4, TP.inkLight);
  }
  if (kind === 'waves') {
    return tpLine('M-22 4 C-14 -10 -6 -10 0 2 C6 14 14 14 22 0', 3) + pth('M-14 -2 C-10 -8 -6 -8 -4 -2', 'none', 2, TP.woad[1]);
  }
  if (kind === 'chain') {
    // a piece of golden daisy chain: a thread with a flower on it
    let s = tpLine('M-26 -2 C-14 8 14 8 26 -2', 3);
    for (let i = 0; i < 5; i++) { const a = (i * 72 - 90) * Math.PI / 180; s += circ(f(Math.cos(a) * 7), f(4 + Math.sin(a) * 7), 6, TP.weld[0], 2.2, TP.ink); }
    return s + circ(0, 4, 4.4, TP.madder[0], 1.8, TP.ink);
  }
  if (kind === 'books') {
    const cols = ['madder', 'woad', 'sage'];
    return tpShape('M-18 16 L-18 -12 L-6 -12 L-6 16Z', cols[i % 3], 'c', 2) + tpShape('M-5 16 L-5 -16 L6 -16 L6 16Z', cols[(i + 1) % 3], 'c', 2) + tpShape('M7 16 L11 -10 L21 -8 L17 17Z', cols[(i + 2) % 3], 'c', 2);
  }
  return '';
}
// The band along the top and the bottom: oat, divided into panels by
// slanting bars as old tapestries are, with a little picture in each.
// sunT: how far the sun has sunk in the corner, 0 to 1 (null for none).
function tpBorder(kind, sunT = null) {
  let s = '';
  for (const [y0, y1] of [[0, TP_TOP], [TP_BOTTOM, 800]]) {
    s += rct(0, y0, 1200, y1 - y0, tpFill('oat1', 'c'), 0, 'none');
    const cy = (y0 + y1) / 2;
    for (let x = 0, i = 0; x < 1200; x += 100, i++) {
      s += tpLine(`M${x + 6} ${y1 - 4} L${x + 30} ${y0 + 4}`, 2.4);
      // leave the corner clear for the little sun
      if (sunT !== null && y0 === 0 && x + 66 > 1090) continue;
      s += g(`translate(${x + 66},${cy})`, tpMotif(kind, i));
    }
    s += tpLine(`M0 ${y0 + 2}H1200`, 3) + tpLine(`M0 ${y1 - 2}H1200`, 3);
  }
  if (sunT !== null) s += tpSunset(1150, 29, sunT);
  return s;
}
// The little sun in the corner of the top band, sinking a little lower on
// every page while the king tells his tale in the carriage at sunset.
function tpSunset(cx, cy, t) {
  const r = 24, sy = cy - 6 + t * 26;
  let s = circ(cx, cy, r + 3, TP.woad[1], 2.6, TP.ink);
  s += `<clipPath id="tpsun${Math.round(t * 100)}"><circle cx="${cx}" cy="${cy}" r="${r + 1}"/></clipPath>`;
  let inner = circ(cx, sy, 11, TP.weld[0], 2, TP.ink);
  for (let k = 0; k < 8; k++) inner += ln(cx + Math.cos(k * .785) * 14, sy + Math.sin(k * .785) * 14, cx + Math.cos(k * .785) * 19, sy + Math.sin(k * .785) * 19, TP.weld[0], 2.2);
  inner += rct(cx - r - 2, cy + 8, r * 2 + 4, r, tpFill('sage', 'c'), 0, 'none') + ln(cx - r, cy + 8, cx + r, cy + 8, TP.ink, 2);
  return s + `<g clip-path="url(#tpsun${Math.round(t * 100)})">${inner}</g>` + circ(cx, cy, r + 3, 'none', 2.6, TP.ink);
}

// The crowned robin, woven: the same little bird who hides in every picture
// of the book, in wool. Same wrapper as Part Three's crownRobin, so he hops
// when tapped. (x, y) is the middle of his body; feet 22 × s below.
function tpRobin(x, y, s, flip) {
  let b = tpShape('M-28 -2 L-14 -6 L-12 6Z', 'walnut', 'c', 2.2) +
    tpShape('M-14 4 C-16 -8 -6 -16 6 -14 C16 -12 20 -2 16 6 C10 14 -6 14 -14 4Z', 'walnut1', 'a', 2.4) +
    tpShape('M3 -11 C12 -8 16 0 12 8 C6 10 0 6 -1 -2Z', 'madder', 'c', 1.6) +
    tpShape('M1 -21 C8 -25 17 -21 17 -14 C17 -8 10 -7 4 -9 C0 -12 -1 -18 1 -21Z', 'walnut1', 'b', 2.2) +
    tpShape('M9 -14 C14 -14 17 -10 15 -7 L8 -9Z', 'madder', 'c', 1.2) +
    circ(11, -17, 1.9, TP.ink, 0, 'none') + pth('M16 -17 L24 -14 L16 -12Z', TP.ink, 1, TP.ink) +
    tpLimb('M2 11 L0 22', 2.4, 'walnut') + tpLimb('M7 11 L7 22', 2.4, 'walnut');
  b += tpShape('M2 -21 L2.6 -31 L6.4 -26 L9 -33.6 L11.6 -26 L15.4 -31 L16 -21Z', 'weld', 'c', 1.8);
  return `<g class="robin" data-tap="robin" data-hint="no" data-px="${f(x)}" data-py="${f(y - 46 * s)}">` +
    g(`translate(${f(x)},${f(y)}) scale(${f(flip ? -s : s)},${f(s)})`, circ(-2, -4, 32, 'transparent', 0, 'none') + `<g class="rb">${b}</g>`) + '</g>';
}

/* ---------- the land ---------- */

// A band of rolling hills, the way tapestries draw them: round humps with
// a stitched edge, filled down to the bottom band. pts: [x, y] along the top.
function tpHills(pts, dye, k = 'a', tufts = 0, seed = 1) {
  const top = smooth(pts);
  const d = top + ` L${pts[pts.length - 1][0]} ${TP_BOTTOM} L${pts[0][0]} ${TP_BOTTOM}Z`;
  let s = pth(d, tpFill(dye, k), 0, 'none') + tpLine(top, 3.6);
  // little V stitches for grass
  const r = rng(seed);
  for (let i = 0; i < tufts; i++) {
    const x = pts[0][0] + r() * (pts[pts.length - 1][0] - pts[0][0]);
    const y = yOn(pts, x) + 22 + r() * 120;
    s += pth(`M${f(x - 5)} ${f(y - 8)} L${f(x)} ${f(y)} L${f(x + 5)} ${f(y - 8)}`, 'none', 2, tpDarker(TP[dye.replace(/\d$/, '')][+(dye.slice(-1) === '1')], .3));
  }
  return s;
}
// The height of a line of points at x (straight between points).
function yOn(pts, x) {
  for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], t = (x - x0) / (x1 - x0 || 1);
    return y0 + (y1 - y0) * t;
  }
  return pts[pts.length - 1][1];
}
// The river: a band of woad with pale wavy lines along it.
function tpRiver(y0, y1, seed = 3) {
  let s = rct(0, y0, 1200, y1 - y0, tpFill('woad', 'c'), 0, 'none');
  const r = rng(seed);
  for (let row = 0; row < 3; row++) {
    const y = y0 + (row + .7) * (y1 - y0) / 3.4;
    for (let x = -40 + r() * 60; x < 1200; x += 120 + r() * 50) {
      s += pth(`M${f(x)} ${f(y)} C${f(x + 14)} ${f(y - 9)} ${f(x + 28)} ${f(y - 9)} ${f(x + 42)} ${f(y)} C${f(x + 56)} ${f(y + 9)} ${f(x + 70)} ${f(y + 9)} ${f(x + 84)} ${f(y)}`, 'none', 3, TP.woad[1]);
    }
  }
  return s + tpLine(`M0 ${y0}H1200`, 3.6);
}
// A tree as tapestries draw it: a stout trunk and a round crown with
// curling stitches inside. Foot at (x, gy).
function tpTree(x, gy, h, dye = 'sage', k = 'a') {
  const cr = h * .34, cy = gy - h + cr;
  let s = tpShape(`M${f(x - h * .05)} ${gy} L${f(x - h * .035)} ${f(cy + cr * .5)} L${f(x + h * .035)} ${f(cy + cr * .5)} L${f(x + h * .05)} ${gy}Z`, 'walnut', 'c', 3);
  s += tpShape(`M${f(x - cr)} ${f(cy)} C${f(x - cr)} ${f(cy - cr * 1.3)} ${f(x + cr)} ${f(cy - cr * 1.3)} ${f(x + cr)} ${f(cy)} C${f(x + cr)} ${f(cy + cr * .9)} ${f(x - cr)} ${f(cy + cr * .9)} ${f(x - cr)} ${f(cy)}Z`, dye, k, 3.4);
  for (const [dx, dy] of [[-.4, -.2], [.35, -.35], [0, .25]]) {
    const cx = x + dx * cr, yy = cy + dy * cr;
    s += pth(`M${f(cx - cr * .22)} ${f(yy)} C${f(cx - cr * .22)} ${f(yy - cr * .3)} ${f(cx + cr * .22)} ${f(yy - cr * .3)} ${f(cx + cr * .22)} ${f(yy)}`, 'none', 2.4, TP[dye.replace(/\d$/, '')][1]);
  }
  return s;
}
// A dressed block of stone. Top-left at (x, y).
function tpBlock(x, y, w, h, dye = 'oat', k = 'a') {
  return tpShape(`M${x} ${y} L${x + w} ${y} L${x + w} ${y + h} L${x} ${y + h}Z`, dye, k, 3) +
    ln(x + w * .2, y + h * .3, x + w * .34, y + h * .3, TP.inkLight, 1.6) + ln(x + w * .6, y + h * .62, x + w * .78, y + h * .62, TP.inkLight, 1.6);
}
// Stones laid in courses, the joints staggered, filling the box from x0
// to x1 and from top down to gy. Used by the store and the walls.
function tpStones(x0, x1, top, gy, ch = 30) {
  let s = '';
  for (let row = 0, y = gy; y > top + 1; row++) {
    const h = Math.min(ch, y - top), y0 = y - h;
    let x = x0 - (row % 2 ? 26 : 0);
    for (let i = 0; x < x1; i++) {
      const bw = 52 + ((row * 7 + i * 5) % 3) * 8, a = Math.max(x, x0), b = Math.min(x + bw, x1);
      if (b - a > 4) s += pth(`M${f(a)} ${f(y0)} L${f(b)} ${f(y0)} L${f(b)} ${f(y)} L${f(a)} ${f(y)}Z`, tpFill((row + i) % 3 ? 'oat' : 'oat1', (row + i) % 2 ? 'a' : 'b'), 0, 'none') +
        pth(`M${f(a)} ${f(y0)} L${f(b)} ${f(y0)} L${f(b)} ${f(y)}`, 'none', 1.8, TP.inkLight);
      x += bw;
    }
    y = y0;
  }
  return s;
}
// A sack of grain, tied at the neck. Foot at (0,0), about 46 × 56.
function tpSack(w = 46, h = 56, dye = 'oat', tied = true) {
  // a plump body, wider at the bottom, gathered in at the neck
  const d = `M${f(-w * .2)} ${f(-h * .84)} C${f(-w * .58)} ${f(-h * .64)} ${f(-w * .64)} ${f(-h * .1)} ${f(-w * .44)} 0 L${f(w * .44)} 0 C${f(w * .64)} ${f(-h * .1)} ${f(w * .58)} ${f(-h * .64)} ${f(w * .2)} ${f(-h * .84)}Z`;
  let s = tpShape(d, dye, 'c', 3) + tpLine(`M${f(-w * .16)} ${f(-h * .66)} Q${f(-w * .26)} ${f(-h * .4)} ${f(-w * .2)} ${f(-h * .18)}`, 1.8);
  if (!tied) return s;
  // the gathered top, a little tuft above the tie
  s += tpShape(`M${f(-w * .12)} ${f(-h * .84)} C${f(-w * .36)} ${f(-h * .92)} ${f(-w * .34)} ${f(-h * 1.1)} ${f(-w * .14)} ${f(-h * 1.04)} C${f(-w * .06)} ${f(-h * 1.14)} ${f(w * .08)} ${f(-h * 1.14)} ${f(w * .14)} ${f(-h * 1.04)} C${f(w * .34)} ${f(-h * 1.1)} ${f(w * .36)} ${f(-h * .92)} ${f(w * .12)} ${f(-h * .84)}Z`, dye, 'a', 2.4);
  return s + tpLimb(`M${f(-w * .2)} ${f(-h * .85)} L${f(w * .2)} ${f(-h * .85)}`, 3, 'walnut');
}
// A sheaf of wheat standing in the stubble. Foot at (x, gy).
function tpStook(x, gy, k = 1) {
  return g(`translate(${f(x)},${f(gy - 34 * k)}) scale(${f(k * 1.6)})`, tpMotif('sheaf', 0));
}

/* ---------- long ago: huts, pots, snow and the seasons ---------- */

// An English cottage: lime-washed walls under a deep thatched roof that
// comes down low, with a ridge cut in points along the top, an eyebrow
// window in the thatch, a plank door, and a chimney. Foot at (x, gy); the
// door is on the right (o.flip puts it on the left). o.k: its size.
// o.smoke: a wisp from the chimney (a fire lit). o.snow: snow on the roof
// and heaped round the walls. o.poor: a poor cottage, for the people in
// the hills: patched, sagging thatch with ragged eaves, no eyebrow window
// and no fancy ridge, a crack in the wall and the window boarded up.
function tpCottage(x, gy, o = {}) {
  // w: half the wall's length; ov: how far the thatch hangs past the wall;
  // rw: half the ridge; ex: the middle of the eyebrow window
  const w = 84, ov = 16, rw = 50, ex = -6, poor = !!o.poor;
  const E = w + ov, eave = -48, rid = -128;
  let s = '';
  // the chimney first, so the thatch covers its foot
  const cx = 64, ct = poor ? -150 : -162;
  s += tpShape(`M${cx - 10} -100 L${cx - 9} ${ct} L${cx + 9} ${ct} L${cx + 10} -100Z`, 'oat', 'c', 2.8);
  s += pth(`M${cx - 9} ${ct + 14} L${cx + 9} ${ct + 14}M${cx - 9} ${ct + 28} L${cx + 9} ${ct + 28}`, 'none', 1.6, TP.inkLight);
  if (!poor) s += tpShape(`M${cx - 13} ${ct} L${cx - 13} ${ct - 7} L${cx + 13} ${ct - 7} L${cx + 13} ${ct}Z`, 'walnut', 'c', 2.4);
  const cTop = poor ? ct : ct - 7;
  if (o.snow) s += tpShape(`M${cx - (poor ? 11 : 15)} ${cTop + 1} Q${cx} ${cTop - 12} ${cx + (poor ? 11 : 15)} ${cTop + 1}Z`, 'snow', 'a', 2.2);
  if (o.smoke && !o.snow) {
    // a curl of smoke, drifting off
    const t = cTop - 2;
    s += tpShape(`M${cx - 5} ${t} C${cx - 14} ${t - 18} ${cx + 8} ${t - 28} ${cx - 2} ${t - 44} C${cx - 8} ${t - 56} ${cx + 16} ${t - 66} ${cx + 26} ${t - 72} C${cx + 22} ${t - 60} ${cx + 6} ${t - 54} ${cx + 10} ${t - 42} C${cx + 18} ${t - 28} ${cx - 2} ${t - 18} ${cx + 5} ${t}Z`, 'snow1', 'c', 2);
  }
  // the walls
  s += tpShape(`M${-w} 0 L${-w + 2} -60 L${w - 2} -60 L${w} 0Z`, 'lime', 'b', 3.2);
  // the bit of wall that shows under the eyebrow in the thatch
  if (!poor) s += pth(`M${ex - 16} ${eave} L${ex - 16} ${eave - 32} L${ex + 16} ${eave - 32} L${ex + 16} ${eave}Z`, tpFill('lime', 'b'), 0, 'none');
  // the windows downstairs, with their sills; boarded up in a poor cottage
  for (const wx of [-56, ex]) {
    s += tpShape(`M${wx - 14} -38 L${wx - 14} -16 L${wx + 14} -16 L${wx + 14} -38Z`, poor ? 'walnut' : (o.glow ? 'weld1' : 'woad'), 'a', 2.6);
    if (poor) s += tpLimb(`M${wx - 17} -34 L${wx + 17} -20`, 3, 'oat') + tpLimb(`M${wx - 17} -20 L${wx + 17} -34`, 3, 'oat');
    else s += pth(`M${wx} -38 L${wx} -16 M${wx - 14} -27 L${wx + 14} -27`, 'none', 2, TP.ink);
    s += tpLimb(`M${wx - 18} -14 L${wx + 18} -14`, 2.6, 'walnut');
  }
  // the plank door, with its latch
  const d0 = 26, d1 = 58;
  s += tpShape(`M${d0} 0 L${d0} -34 Q${(d0 + d1) / 2} -46 ${d1} -34 L${d1} 0Z`, 'walnut', 'c', 3);
  s += pth(`M${d0 + 11} -1 L${d0 + 11} -39 M${d1 - 11} -1 L${d1 - 11} -39`, 'none', 1.6, TP.inkLight) + circ(d0 + 5, -18, 2.4, TP.weld[0], 1.2, TP.ink);
  if (poor) s += tpLine('M-32 -58 L-28 -47 L-34 -37 L-29 -26', 1.8);
  // the thatch. Its bottom edge: smooth and rolled, rising over the
  // eyebrow window; or, on a poor cottage, ragged
  let edge;
  if (poor) {
    edge = '';
    for (let i = 0, n = 20; i <= n; i++) edge += ` L${f(E - 4 - i * (2 * E - 8) / n)} ${i % 2 ? eave + 8 : eave - 1}`;
  } else {
    edge = ` L${ex + 26} ${eave + 4} C${ex + 14} ${eave + 4} ${ex + 14} ${eave - 28} ${ex} ${eave - 28} C${ex - 14} ${eave - 28} ${ex - 14} ${eave + 4} ${ex - 26} ${eave + 4} L${-E + 4} ${eave + 4}`;
  }
  const top = poor ? `Q0 ${rid + 10} ${rw} ${rid}` : `Q0 ${rid - 6} ${rw} ${rid}`;
  const roof = `M${-E + 4} ${eave + 4} Q${-E - 4} ${eave + 4} ${-E} ${eave - 8} C${-E + 6} ${rid + 40} ${-rw - 24} ${rid} ${-rw} ${rid} ${top} C${rw + 24} ${rid} ${E - 6} ${rid + 40} ${E} ${eave - 8} Q${E + 4} ${eave + 4} ${E - 4} ${eave + 4}${edge}Z`;
  s += tpShape(roof, 'weld1', 'c', 3.4);
  const straw = tpDarker(TP.weld[1], .35);
  // the straw, laid from the ridge down to the eaves
  for (const [x0, x1] of [[-56, -88], [-36, -62], [-18, -34], [10, 24], [28, 52], [46, 80]]) {
    s += pth(`M${x0} ${rid + 6} Q${f((x0 + x1) / 2 + (x1 < 0 ? -4 : 4))} ${f((rid + eave) / 2)} ${x1} ${eave - 6}`, 'none', 2, straw);
  }
  if (!poor) {
    // the thick rolled edge of the thatch
    s += pth(`M${-E + 2} ${eave - 6} L${ex - 26} ${eave - 6} C${ex - 16} ${eave - 6} ${ex - 16} ${eave - 38} ${ex} ${eave - 38} C${ex + 16} ${eave - 38} ${ex + 16} ${eave - 6} ${ex + 26} ${eave - 6} L${E - 2} ${eave - 6}`, 'none', 2, straw);
    // the eyebrow window
    s += tpShape(`M${ex - 10} ${eave} L${ex - 10} ${eave - 10} Q${ex} ${eave - 22} ${ex + 10} ${eave - 10} L${ex + 10} ${eave}Z`, o.glow ? 'weld1' : 'woad', 'a', 2.2);
    if (!o.snow) {
      // the ridge, cut in points, pinned with crossed rods
      let zig = '';
      for (let i = 0, n = 13; i <= n; i++) zig += ` L${f(rw + 4 - i * (2 * rw + 8) / n)} ${i % 2 ? rid + 14 : rid + 6}`;
      s += tpShape(`M${-rw - 6} ${rid + 2} Q0 ${rid - 10} ${rw + 6} ${rid + 2}${zig}Z`, 'weld', 'a', 2.6);
      for (let xx = -40; xx <= 40; xx += 13.3) s += pth(`M${f(xx - 4)} ${rid - 1} L${f(xx + 4)} ${rid + 7} M${f(xx + 4)} ${rid - 1} L${f(xx - 4)} ${rid + 7}`, 'none', 1.6, TP.walnut[0]);
    }
  } else {
    // ragged patches of newer straw on the old thatch
    s += tpShape(`M-70 -96 L-58 -110 L-40 -106 L-34 -88 L-46 -78 L-66 -82Z`, 'oat1', 'c', 2.2);
    s += tpShape(`M20 -98 L38 -104 L52 -92 L48 -72 L30 -68 L18 -80Z`, 'oat1', 'c', 2.2);
    s += pth('M-60 -104 L-58 -84M-50 -106 L-48 -82M30 -98 L31 -74M40 -100 L40 -72', 'none', 1.4, tpDarker(TP.oat[1], .3));
  }
  if (o.snow) {
    // a thick cap of snow over the roof, its edge hanging in drips, with
    // the thatch showing below it
    const lo = poor ? -66 : -90, hi = lo - 12;
    let drip = '';
    for (let i = 0, n = 14; i <= n; i++) drip += ` L${f(E - 4 - i * (2 * E - 8) / n)} ${i % 2 ? hi : lo}`;
    const capTop = poor ? `Q0 ${rid + 4} ${rw} ${rid - 6}` : `Q0 ${rid - 12} ${rw} ${rid - 6}`;
    s += tpShape(`M${-E + 4} ${lo} C${-E + 6} ${rid + 34} ${-rw - 24} ${rid - 6} ${-rw} ${rid - 6} ${capTop} C${rw + 24} ${rid - 6} ${E - 6} ${rid + 34} ${E - 4} ${lo}${drip}Z`, 'snow', 'a', 3);
    // the heaps have a stitched top edge only, so they melt into the snow
    // on the ground
    const heapL = `M${-w - 22} 4 C${-w - 10} -18 ${-w + 16} -16 ${d0 - 4} -6`;
    const heapR = `M${d1 + 4} -8 C${w - 6} -18 ${w + 14} -14 ${w + 24} 4`;
    s += pth(`${heapL} L${d0 - 4} 6 L${-w - 22} 6Z`, tpFill('snow', 'b'), 0, 'none') + tpLine(heapL, 2.6);
    s += pth(`${heapR} L${w + 24} 6 L${d1 + 4} 6Z`, tpFill('snow', 'b'), 0, 'none') + tpLine(heapR, 2.6);
  }
  return tpAt(x, gy, s, o.flip ? -1 : 1, o.k || 1);
}
// A clay pot. Foot at (0,0). o.empty: you can see it is empty (dark
// inside); o.tipped: lying on its side; o.full: heaped with grain.
function tpPot(o = {}) {
  const body = 'M-16 -48 C-38 -40 -40 -8 -20 0 L20 0 C40 -8 38 -40 16 -48Z';
  let s = tpShape(body, 'madder', 'c', 3) + tpLine('M-30 -24 Q0 -16 30 -24', 2);
  s += tpShape('M-20 -46 L-22 -54 L22 -54 L20 -46Z', 'madder1', 'a', 2.6);
  if (o.full) s += tpShape('M-20 -54 C-14 -68 14 -68 20 -54Z', 'weld', 'b', 2.4);
  else s += ell(0, -54, 20, o.tipped ? 13 : 5, TP.walnut[0], 2.4, TP.ink);
  return o.tipped ? g('translate(26,-20) rotate(-84)', s) : s;
}
// Snow falling, as white knots dotted over an area.
function tpSnowKnots(seed, x0, x1, y0, y1, n, r = 4.4) {
  const rr = rng(seed);
  let s = '';
  for (let i = 0; i < n; i++) s += circ(rr() * (x1 - x0) + x0, rr() * (y1 - y0) + y0, r * (.8 + rr() * .4), TP.snow[0], 1.6, TP.inkLight);
  return s;
}
// A grey winter cloud. Centre at (x, y).
function tpCloud(x, y, w = 160, dye = 'snow1') {
  const h = w * .32;
  const d = `M${f(x - w / 2)} ${f(y + h / 2)} C${f(x - w * .62)} ${f(y)} ${f(x - w * .36)} ${f(y - h * .4)} ${f(x - w * .2)} ${f(y - h * .2)} C${f(x - w * .14)} ${f(y - h * 1.1)} ${f(x + w * .2)} ${f(y - h * 1.1)} ${f(x + w * .22)} ${f(y - h * .3)} C${f(x + w * .4)} ${f(y - h * .6)} ${f(x + w * .62)} ${f(y)} ${f(x + w / 2)} ${f(y + h / 2)}Z`;
  return tpShape(d, dye, 'c', 3);
}
// The summer sun, as tapestries show it: a round face of weld with rays.
function tpSun(x, y, r = 34) {
  let s = '';
  for (let k = 0; k < 12; k++) {
    const a = k * Math.PI / 6, r2 = r * (k % 2 ? 1.45 : 1.7);
    s += tpShape(`M${f(x + Math.cos(a - .14) * r * 1.02)} ${f(y + Math.sin(a - .14) * r * 1.02)} L${f(x + Math.cos(a) * r2)} ${f(y + Math.sin(a) * r2)} L${f(x + Math.cos(a + .14) * r * 1.02)} ${f(y + Math.sin(a + .14) * r * 1.02)}Z`, 'weld', 'c', 2.2);
  }
  return s + tpShape(`M${x - r} ${y} A${r} ${r} 0 1 1 ${x + r} ${y} A${r} ${r} 0 1 1 ${x - r} ${y}Z`, 'weld1', 'a', 3);
}
// Ice on a winter river: flat white floes between x0 and x1.
function tpIce(x0, x1, y0, y1, seed = 5) {
  const r = rng(seed);
  let s = '';
  for (let row = 0; row < 3; row++) {
    const y = y0 + 10 + row * (y1 - y0 - 20) / 3;
    for (let x = x0 + r() * 40; x < x1 - 40; x += 70 + r() * 60) {
      const w = 40 + r() * 50, h = 12 + r() * 8;
      s += tpShape(`M${f(x)} ${f(y + h)} L${f(x + w * .1)} ${f(y)} L${f(x + w * .9)} ${f(y + 2)} L${f(x + w)} ${f(y + h - 2)}Z`, 'snow', row % 2 ? 'a' : 'b', 2.2);
    }
  }
  return s;
}
// A bare bush poking out of the snow. Foot at (x, gy).
function tpBareBush(x, gy, k = 1) {
  let s = '';
  for (const [a, l] of [[-40, 44], [-14, 56], [12, 50], [38, 40]]) {
    const ex = x + Math.sin(a * Math.PI / 180) * l * k, ey = gy - Math.cos(a * Math.PI / 180) * l * k;
    s += tpLimb(`M${x} ${gy} Q${f((x + ex) / 2 + 4)} ${f((gy + ey) / 2)} ${f(ex)} ${f(ey)}`, 3, 'walnut');
  }
  return s;
}
