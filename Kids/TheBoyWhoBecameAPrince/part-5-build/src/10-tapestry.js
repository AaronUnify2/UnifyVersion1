/* =====================================================================
   THE TAPESTRY: how the king's tale of long ago is drawn (pages 3 to 21)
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
  oat: ['#e2cfa4', '#c4ab78']
};
const TP_DYES = ['madder', 'woad', 'weld', 'walnut', 'sage', 'oat'];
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
  // the faded painting: colours drained a little and warmed, as old varnish does
  d += '<filter id="p5-faded" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="' +
    '.62 .30 .08 0 .05  .20 .66 .10 0 .03  .16 .26 .46 0 0  0 0 0 1 0"/></filter>';
  d += '<radialGradient id="p5-varnish" cx=".5" cy=".46" r=".72"><stop offset=".55" stop-color="#5a3a14" stop-opacity="0"/>' +
    '<stop offset="1" stop-color="#3a2408" stop-opacity=".55"/></radialGradient>';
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
