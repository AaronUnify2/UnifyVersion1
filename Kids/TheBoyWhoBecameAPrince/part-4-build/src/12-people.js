/* =====================================================================
   PART FOUR · the new people
   All of them are specs for person(), like everyone else in the book, with
   the costume hooks Part Three added (more, back, front).
   ===================================================================== */

/* ---------- the old lord ----------
   Clever, a little frail, and kind: a silver wig with a curl at each side,
   never quite straight; round spectacles; a moss-green coat and a lace
   cravat; and his badge, a small gold owl. He is only ever seen in his
   portrait and in the ogre's boasting. */
const LORD_GREEN = '#5f7350';
function owlBadge(x, y, k) {
  return g(`translate(${f(x)},${f(y)}) scale(${f(k)})`,
    pth('M-9 -10 L-6 -5 L0 -7 L6 -5 L9 -10 C12 0 10 12 0 14 C-10 12 -12 0 -9 -10Z', GOLD, 1.6) +
    circ(-4, -1, 3.4, '#fbf3dc', 1) + circ(4, -1, 3.4, '#fbf3dc', 1) + circ(-4, -1, 1.2, INK, 0, 'none') + circ(4, -1, 1.2, INK, 0, 'none') + pth('M-1.6 2.4 L0 5 L1.6 2.4Z', '#b07f27', .8));
}
// The wig, askew: powdered and parted in the middle, swept up off his brow
// in two soft puffs, with a pair of rolled curls at each side and a black
// ribbon behind.
function silverWig(cx, cy, r) {
  const W = '#e6e7e6', D = '#a3a8ad', at = (x, y) => `${f(cx + x * r)} ${f(cy + y * r)}`;
  let s = '';
  // the rolled curls over his ears, each with its spiral
  for (const k of [-1, 1]) for (const [y, q] of [[.5, .3], [.04, .34]]) {
    const x = k * 1.16;
    s += ell(cx + x * r, cy + y * r, r * q * 1.08, r * q * .8, W, 2.2);
    s += pth(`M${at(x - k * q * .7, y + .02)} C${at(x - k * q * .6, y - q * .62)} ${at(x + k * q * .75, y - q * .5)} ${at(x + k * q * .6, y + .04)} C${at(x + k * q * .46, y + q * .42)} ${at(x - k * q * .2, y + q * .36)} ${at(x - k * q * .12, y + .02)}`, 'none', 1.3, D);
  }
  // the two puffs, meeting at the parting
  for (const k of [-1, 1]) {
    s += pth(`M${at(k * .02, -.62)} C${at(k * .3, -.5)} ${at(k * .72, -.5)} ${at(k * .98, -.1)} C${at(k * 1.2, -.12)} ${at(k * 1.42, -.5)} ${at(k * 1.3, -.92)} C${at(k * 1.18, -1.44)} ${at(k * .5, -1.72)} ${at(k * .02, -1.34)}Z`, W, 2.4);
    // combed back from his brow in long sweeps
    for (const [x0, y0, x1, y1] of [[.2, -.6, .5, -1.4], [.48, -.52, .92, -1.2], [.76, -.36, 1.16, -.86]]) s += pth(`M${at(k * x0, y0)} Q${at(k * (x0 + .02), (y0 + y1) / 2 - .16)} ${at(k * x1, y1)}`, 'none', 1.3, D);
  }
  return s;
}
const OLD_LORD = {
  H: 250, headR: 22, torso: .31, skin: '#f0d3b4', hair: '#dfe0de', hairStyle: 'bald',
  shirt: LORD_GREEN, vest: LORD_GREEN, coat: true, pants: '#c9b98a', breeches: true, socks: '#f4efe2', shoes: '#3a2a1e',
  more: (cx, cy, r, e) => (e && e.red ? circ(cx - r * .52, cy + r * .32, r * .27, '#e0564a', 0, 'none', { opacity: .55 }) + circ(cx + r * .52, cy + r * .32, r * .27, '#e0564a', 0, 'none', { opacity: .55 }) : '') + g(`rotate(-9 ${f(cx)} ${f(cy)})`, silverWig(cx, cy, r)),
  back: G => { const y = G.headCY + G.r * .7; return pth(`M${f(G.r * .7)} ${f(y)} C${f(G.r * 1.5)} ${f(y + G.r * .3)} ${f(G.r * 1.5)} ${f(y + G.r * 1.6)} ${f(G.r * 1.1)} ${f(y + G.r * 2.1)} C${f(G.r * .9)} ${f(y + G.r * 1.4)} ${f(G.r * .7)} ${f(y + G.r * .9)} ${f(G.r * .3)} ${f(y + G.r * .5)}Z`, '#e6e7e6', 2) + pth(`M${f(G.r * 1.0)} ${f(y + G.r * .42)} l${f(G.r * .7)} ${f(-G.r * .26)} l${f(-G.r * .1)} ${f(G.r * .5)}Z M${f(G.r * 1.0)} ${f(y + G.r * .42)} l${f(G.r * .52)} ${f(G.r * .62)} l${f(-G.r * .42)} ${f(-G.r * .02)}Z`, SELLER_INK, 1.4); },
  front: G => {
    // the lace cravat, and his owl
    let s = pth(`M${f(-G.shW * .34)} ${f(G.shY - G.H * .012)} Q0 ${f(G.shY + G.H * .02)} ${f(G.shW * .34)} ${f(G.shY - G.H * .012)} L${f(G.shW * .26)} ${f(G.shY + G.H * .1)} l-4 -4 l-4 6 l-4 -5 l-4 5 l-4 -6 L${f(-G.shW * .26)} ${f(G.shY + G.H * .1)}Z`, '#fbf6ea', 1.8);
    return s + owlBadge(G.shW * .58, G.shY + G.H * .12, G.H / 300);
  }
};
const LORD_KIND = { eyes: 'open', brows: 'normal', mouth: 'smile', specs: true, old: true };

// His portrait, hanging on the wall from a nail at 0,0: a gold frame w wide,
// with his owl carved at the top. o.face: how he looks; o.who: him, or
// BLOWN_LORD, his painted wig blown back by a roar.
const BLOWN_LORD = Object.assign({}, OLD_LORD, { more: (cx, cy, r) => g(`translate(${f(-r * .42)},${f(-r * .3)}) rotate(-27 ${f(cx)} ${f(cy)})`, silverWig(cx, cy, r)) });
let LP_USES = 0;
function lordPortrait(w, o = {}) {
  const h = w * 1.26, id = 'lp' + (++LP_USES), k = w / 190;
  let s = ln(0, 0, -w * .3, 26 * k, '#5a4630', 2.4) + ln(0, 0, w * .3, 26 * k, '#5a4630', 2.4) + circ(0, 0, 4 * k, '#6d777e', 1.6);
  let q = rct(-w / 2, 0, w, h, '#a87a2a', 3) + rct(-w / 2 + 5 * k, 5 * k, w - 10 * k, h - 10 * k, GOLD, 2) + rct(-w / 2 + 17 * k, 17 * k, w - 34 * k, h - 34 * k, '#3b4636', 2.6);
  q += `<clipPath id="${id}"><rect x="${f(-w / 2 + 17 * k)}" y="${f(17 * k)}" width="${f(w - 34 * k)}" height="${f(h - 34 * k)}"/></clipPath>`;
  let pic = rct(-w / 2, 0, w, h, '#566049', 0, 'none') + circ(-w * .1, h * .4, w * .42, '#7c8463', 0, 'none', { opacity: .6 });
  // a shelf of books behind him
  pic += rct(-w / 2, h * .2, w, 4 * k, '#4a3420', 0, 'none');
  const r = rng(77), cols = ['#8e2f2a', '#2b4a8b', '#b8862f', '#6b3f7e', '#2f6b6b'];
  for (let x = -w * .42; x < w * .42;) { const bw = (7 + r() * 6) * k, bh = (18 + r() * 12) * k; pic += rct(x, h * .2 - bh, bw, bh, cols[Math.floor(r() * 5)], 1, '#2c2416'); x += bw; }
  pic += g(`translate(0,${f(h * .52 + OLD_LORD.H * 1.36 * k)}) scale(${f(1.7 * k)})`, person(o.who || OLD_LORD, { face: o.face || LORD_KIND, arms: { L: 'book', R: 'book' }, between: g('translate(0,-150)', closedBook(44, 54, '#8e2f2a')) }));
  q += `<g clip-path="url(#${id})">${pic}${rct(-w / 2, 0, w, h, 'rgba(90,60,20,.06)', 0, 'none')}</g>`;
  q += owlBadge(0, -4 * k, 1.5 * k);
  for (const [x, y] of [[-1, 0], [1, 0], [-1, 1], [1, 1]]) q += circ(x * (w / 2 - 6 * k), 6 * k + y * (h - 12 * k), 7 * k, GOLD, 1.8);
  return s + g(`translate(0,${f(26 * k)})`, q);
}

/* ---------- the turnip farmer ----------
   Round and worn out: a nightshirt tucked into his breeches, boots on the
   wrong feet, a red-striped nightcap with a bobble, and bags under his
   eyes. (The brothers' old father has a blue nightcap; this one's is red.) */
function stripyCap(cx, cy, r) {
  const at = (x, y) => `${f(cx + x * r)} ${f(cy + y * r)}`;
  const d = `M${at(-1.08, -.26)} C${at(-1.0, -1.3)} ${at(-.2, -1.74)} ${at(.7, -1.5)} C${at(1.5, -1.3)} ${at(1.86, -.6)} ${at(1.7, .2)} C${at(1.5, -.3)} ${at(1.3, -.5)} ${at(1.06, -.3)} Q${at(0, -.66)} ${at(-1.08, -.26)}Z`;
  let s = pth(d, '#f4ecd8', 2.4);
  s += pth(`M${at(-.98, -.72)} Q${at(0, -1.12)} ${at(1.16, -.62)} L${at(1.24, -.84)} Q${at(.1, -1.36)} ${at(-.88, -.98)}Z M${at(-.66, -1.22)} Q${at(.2, -1.5)} ${at(1.38, -.94)} L${at(1.5, -.68)} L${at(1.62, -.82)} Q${at(1.3, -1.3)} ${at(.5, -1.54)} Q${at(-.2, -1.58)} ${at(-.66, -1.22)}Z`, '#b5392f', 0, 'none');
  s += pth(d, 'none', 2.4);
  s += pth(`M${at(-1.1, -.22)} Q${at(0, -.6)} ${at(1.08, -.24)} L${at(1.06, -.48)} Q${at(0, -.84)} ${at(-1.06, -.46)}Z`, '#f4ecd8', 2);
  return s + circ(cx + r * 1.7, cy + r * .34, r * .24, '#f4ecd8', 2) + pth(`M${at(1.6, .28)} l${f(r * .1)} ${f(r * .1)} M${at(1.76, .24)} l${f(r * .04)} ${f(r * .14)}`, 'none', 1.2, '#b9a878');
}
const TURNIP_FARMER = {
  H: 226, headR: 26, torso: .35, skin: '#f0c09a', hair: '#b9854e', hairStyle: 'short', tum: true,
  shirt: '#f4ecd8', pants: '#7a6a4a', breeches: true, socks: '#b9b09a', shoes: '#4a3524',
  more: (cx, cy, r, e = {}) => {
    let s = '';
    // bags under his eyes, and a stubbly chin
    for (const k of [-1, 1]) s += pth(`M${f(cx + k * r * .36 - r * .17)} ${f(cy + r * .16)} q${f(r * .17)} ${f(r * .15)} ${f(r * .34)} 0`, 'none', 1.5, '#a8705a');
    const q = rng(19);
    for (let i = 0; i < 20; i++) { const a = .62 + q() * 1.9, d = .78 + q() * .16; s += circ(cx + Math.cos(a) * r * d, cy + Math.sin(a) * r * d, .9, '#8a5f36', 0, 'none', { opacity: .7 }); }
    // a huge yawn (yawn: how wide), with his tongue showing
    if (e.yawn) s += pth(`M${f(cx - r * .3)} ${f(cy + r * .42)} C${f(cx - r * .34)} ${f(cy + r * .22)} ${f(cx + r * .34)} ${f(cy + r * .22)} ${f(cx + r * .3)} ${f(cy + r * .42)} C${f(cx + r * .34)} ${f(cy + r * (.46 + .5 * e.yawn))} ${f(cx - r * .34)} ${f(cy + r * (.46 + .5 * e.yawn))} ${f(cx - r * .3)} ${f(cy + r * .42)}Z`, '#6e2420', 2) + ell(cx, cy + r * (.42 + .3 * e.yawn), r * .17, r * .11, '#d9776c', 0, 'none');
    // one eye propped wide open with a finger (the finger is propHand4)
    if (e.prop) {
      const ex = cx - r * .37, ey = cy - r * .02, id = 'eye' + (++EYE_USES);
      s += `<clipPath id="${id}"><ellipse cx="${f(ex)}" cy="${f(ey)}" rx="${f(r * .21)}" ry="${f(r * .27)}"/></clipPath>` + ell(ex, ey, r * .21, r * .27, '#fffdf6', 1.8);
      s += `<g clip-path="url(#${id})">` + pth(`M${f(ex - r * .2)} ${f(ey + r * .08)} l${f(r * .09)} ${f(-r * .04)} M${f(ex + r * .2)} ${f(ey + r * .1)} l${f(-r * .08)} ${f(-r * .05)} M${f(ex - r * .16)} ${f(ey - r * .12)} l${f(r * .07)} ${f(r * .05)}`, 'none', 1, '#d2614f') + circ(ex + r * .05, ey + r * .04, r * .1, INK, 0, 'none') + circ(ex + r * .085, ey, r * .032, '#fff', 0, 'none');
      s += `<g class="lid43">${ell(ex, ey - r * .62, r * .34, r * .4, '#e2ac84', 1.8)}</g></g>` + ell(ex, ey, r * .21, r * .27, 'none', 1.8);
    }
    return s + stripyCap(cx, cy, r);
  },
  front: G => {
    // a good round middle, then braces over the nightshirt, and its collar
    const top = G.shY + G.H * .07, b = G.waistY + G.H * .02, w = G.tw * 1.72;
    let s = pth(`M${f(-G.shW * .98)} ${f(top)} C${f(-w * 1.06)} ${f(top + G.H * .08)} ${f(-w * 1.12)} ${f(b - G.H * .06)} ${f(-w * .86)} ${f(b)} Q0 ${f(b + G.H * .05)} ${f(w * .86)} ${f(b)} C${f(w * 1.12)} ${f(b - G.H * .06)} ${f(w * 1.06)} ${f(top + G.H * .08)} ${f(G.shW * .98)} ${f(top)}`, '#f4ecd8', 2.5);
    s += pth(`M${f(-G.shW * .9)} ${f(top - 3)} L${f(G.shW * .9)} ${f(top - 3)} L${f(G.shW * .9)} ${f(top + 5)} L${f(-G.shW * .9)} ${f(top + 5)}Z`, '#f4ecd8', 0, 'none');
    for (const k of [-1, 1]) s += pth(`M${f(k * G.shW * .56)} ${f(G.shY - G.H * .008)} Q${f(k * G.tw * 1.2)} ${f(G.waistY - G.H * .12)} ${f(k * G.tw * .9)} ${f(G.waistY + G.H * .01)}`, 'none', 7, INK, { 'stroke-linecap': 'butt' }) + pth(`M${f(k * G.shW * .56)} ${f(G.shY - G.H * .008)} Q${f(k * G.tw * 1.2)} ${f(G.waistY - G.H * .12)} ${f(k * G.tw * .9)} ${f(G.waistY + G.H * .01)}`, 'none', 4, '#8a4a34', { 'stroke-linecap': 'butt' });
    s += pth(`M${f(-G.shW * .4)} ${f(G.shY - G.H * .01)} L0 ${f(G.shY + G.H * .04)} L${f(G.shW * .4)} ${f(G.shY - G.H * .01)} L${f(G.shW * .3)} ${f(G.shY + G.H * .05)} L0 ${f(G.shY + G.H * .05)} L${f(-G.shW * .3)} ${f(G.shY + G.H * .05)}Z`, '#fffaf0', 1.6);
    return s + pth(`M${f(-G.tw * 1.5)} ${f(G.waistY + G.H * .006)} Q0 ${f(G.waistY + G.H * .058)} ${f(G.tw * 1.5)} ${f(G.waistY + G.H * .006)} L${f(G.tw * 1.36)} ${f(G.waistY + G.H * .05)} Q0 ${f(G.waistY + G.H * .1)} ${f(-G.tw * 1.36)} ${f(G.waistY + G.H * .05)}Z`, '#7a6a4a', 2);
  }
};
let EYE_USES = 0;
const DOG_TIRED = { eyes: 'open', brows: 'worried', mouth: 'flat' };

// His dog: a big shaggy hound, fast asleep, whatever happens. Lying along
// the ground, chin at the left; the middle of him at 0,0. About 190 long.
function sleepyDog() {
  const F = '#8f6b48', D = '#6b4d32', W = '#f1e6d2';
  let s = ell(6, 2, 104, 9, 'rgba(40,40,20,.2)', 0, 'none');
  s += limb('M84 -22 C112 -24 118 -8 132 -10', 9, F);
  s += `<g class="dogbreath">${pth('M-44 0 C-60 -34 -20 -58 22 -58 C70 -60 104 -38 100 -8 C98 0 90 0 84 0Z', F, 2.8)}${pth('M26 -56 C48 -60 76 -50 84 -34 C66 -24 40 -28 26 -56Z', D, 0, 'none')}${pth('M-10 -50 l5 8 l5 -8 l5 8 l5 -9 M50 -30 q8 8 4 20 M-20 -30 l5 8 l5 -8', 'none', 1.8, D)}</g>`;
  // paws, stretched out
  s += pth('M78 2 C70 -12 88 -18 100 -12 C110 -8 110 2 106 2Z', W, 2.2) + limb('M-34 -10 L-74 -5', 11, F) + ell(-80, -4, 12, 7, W, 2.2) + pth('M-86 -5 l0 4 M-80 -6 l0 5', 'none', 1.4);
  // head, flat on the floor, with long ears
  let h = pth('M-44 -42 C-66 -54 -92 -44 -100 -28 C-124 -26 -136 -14 -132 -4 C-122 4 -84 4 -62 0 C-42 -4 -34 -24 -44 -42Z', F, 2.8);
  h += pth('M-98 -28 C-124 -26 -136 -14 -132 -4 C-122 4 -100 4 -84 2 C-84 -12 -88 -22 -98 -28Z', W, 0, 'none') + pth('M-44 -42 C-66 -54 -92 -44 -100 -28 C-124 -26 -136 -14 -132 -4 C-122 4 -84 4 -62 0 C-42 -4 -34 -24 -44 -42Z', 'none', 2.8);
  h += ell(-131, -15, 8, 6.5, INK, 0, 'none') + pth('M-122 -4 q14 5 28 0', 'none', 2) + pth('M-98 -27 q8 6 15 1', 'none', 2.6) + pth('M-102 -38 q8 -6 15 -2', 'none', 2, D);
  h += pth('M-62 -46 C-44 -54 -30 -40 -34 -18 C-38 2 -54 8 -62 -4 C-68 -18 -70 -38 -62 -46Z', D, 2.6);
  return s + h;
}

/* ---------- the muddy-field farmer and his family ----------
   Tall, thin and weathered: a wide brown felt hat with an ear of wheat in
   the band, an ochre waistcoat, a red neckerchief and a chin-beard the
   colour of rust. His wife in a headscarf, and two children, each with a
   spade. Nobody could mistake him for the turnip farmer, or for the farm
   brother in his straw hat and blue smock. */
function feltHat(cx, cy, r) {
  const at = (x, y) => `${f(cx + x * r)} ${f(cy + y * r)}`;
  let s = pth(`M${at(-2.0, -.34)} C${at(-1.5, -.86)} ${at(-1.0, -.7)} ${at(0, -.7)} C${at(1.0, -.7)} ${at(1.5, -.86)} ${at(2.0, -.34)} C${at(1.4, -.22)} ${at(.8, -.3)} ${at(0, -.3)} C${at(-.8, -.3)} ${at(-1.4, -.22)} ${at(-2.0, -.34)}Z`, '#6f5738', 2.4);
  s += pth(`M${at(-.94, -.6)} C${at(-.96, -1.3)} ${at(-.6, -1.66)} ${at(-.1, -1.5)} C${at(.3, -1.7)} ${at(.92, -1.46)} ${at(.94, -.6)} Q${at(0, -.4)} ${at(-.94, -.6)}Z`, '#7d6342', 2.4);
  s += pth(`M${at(-.95, -.6)} Q${at(0, -.42)} ${at(.95, -.6)} L${at(.94, -.82)} Q${at(0, -.64)} ${at(-.94, -.82)}Z`, '#3f3020', 1.4);
  s += pth(`M${at(.6, -.66)} Q${at(1.0, -1.3)} ${at(1.34, -1.6)}`, 'none', 2, '#b8912f');
  for (let i = 0; i < 5; i++) s += ell(cx + r * (1.0 + i * .09), cy - r * (1.18 + i * .12), r * .12, r * .06, '#e3bd55', 1, INK, { transform: `rotate(${i % 2 ? -10 : -80} ${f(cx + r * (1.0 + i * .09))} ${f(cy - r * (1.18 + i * .12))})` });
  return s;
}
const FIELD_FARMER = {
  H: 302, headR: 21, torso: .33, skin: '#dba57a', hair: '#9c5a30', hairStyle: 'short',
  shirt: '#ece0c4', rolled: true, vest: '#bd8a2f', pants: '#5b6550', shoes: '#4a3524',
  more: (cx, cy, r) => pth(`M${f(cx - r * .9)} ${f(cy + r * .3)} C${f(cx - r * .86)} ${f(cy + r * 1.2)} ${f(cx - r * .3)} ${f(cy + r * 1.66)} ${f(cx)} ${f(cy + r * 1.72)} C${f(cx + r * .3)} ${f(cy + r * 1.66)} ${f(cx + r * .86)} ${f(cy + r * 1.2)} ${f(cx + r * .9)} ${f(cy + r * .3)} C${f(cx + r * .62)} ${f(cy + r * .82)} ${f(cx + r * .3)} ${f(cy + r * .86)} ${f(cx)} ${f(cy + r * .86)} C${f(cx - r * .3)} ${f(cy + r * .86)} ${f(cx - r * .62)} ${f(cy + r * .82)} ${f(cx - r * .9)} ${f(cy + r * .3)}Z`, '#9c5a30', 2.2) +
    pth(`M${f(cx - r * .3)} ${f(cy + r * 1.06)} l${f(r * .06)} ${f(r * .4)} M${f(cx + r * .26)} ${f(cy + r * 1.06)} l${f(-r * .05)} ${f(r * .4)}`, 'none', 1.3, '#6e3c1c') + feltHat(cx, cy, r),
  front: G => pth(`M${f(-G.shW * .5)} ${f(G.shY - G.H * .012)} Q0 ${f(G.shY + G.H * .03)} ${f(G.shW * .5)} ${f(G.shY - G.H * .012)} Q${f(G.shW * .2)} ${f(G.shY + G.H * .05)} ${f(G.shW * .1)} ${f(G.shY + G.H * .03)} L${f(G.shW * .24)} ${f(G.shY + G.H * .1)} L${f(-G.shW * .04)} ${f(G.shY + G.H * .04)} Q${f(-G.shW * .3)} ${f(G.shY + G.H * .05)} ${f(-G.shW * .5)} ${f(G.shY - G.H * .012)}Z`, '#b5392f', 1.8) +
    patch(-G.tw * .5, G.waistY - G.H * .06, G.H * .04, G.H * .04, '#8f6a24', 6)
};
// A headscarf, tied under the chin.
function headscarf(col) {
  return (cx, cy, r) => {
    const at = (x, y) => `${f(cx + x * r)} ${f(cy + y * r)}`;
    let s = pth(`M${at(-1.0, .6)} C${at(-1.36, -.5)} ${at(-.9, -1.34)} ${at(0, -1.3)} C${at(.9, -1.34)} ${at(1.36, -.5)} ${at(1.0, .6)} C${at(.98, -.1)} ${at(.72, -.62)} ${at(0, -.66)} C${at(-.72, -.62)} ${at(-.98, -.1)} ${at(-1.0, .6)}Z`, col, 2.4);
    s += pth(`M${at(-1.0, .5)} Q${at(-.5, 1.1)} ${at(0, 1.1)} Q${at(.5, 1.1)} ${at(1.0, .5)}`, 'none', 3, col) + pth(`M${at(0, 1.06)} L${at(-.3, 1.5)} L${at(.02, 1.3)} L${at(.3, 1.52)}Z`, col, 1.8);
    for (const [x, y] of [[-.6, -.86], [0, -1.0], [.6, -.86], [-.98, -.3], [.98, -.3]]) s += circ(cx + x * r, cy + y * r, r * .07, '#fbf3dc', 0, 'none');
    return s;
  };
}
const FIELD_WIFE = {
  H: 258, headR: 21, torso: .31, skin: '#e8b58c', hair: '#5a3a22', hairStyle: 'short',
  shirt: '#4f7f86', rolled: true, dress: true, sash: '#f4ecd6', apronCol: '#efe3c6', pants: '#4f7f86', shoes: '#4a3524',
  more: headscarf('#c9772f')
};
const FIELD_GIRL = {
  H: 168, headR: 21, torso: .31, skin: '#ecb990', hair: '#9c5a30', hairStyle: 'short',
  shirt: '#c9772f', dress: true, sash: '#f4ecd6', pants: '#c9772f', shoes: '#4a3524',
  more: (cx, cy, r) => [-1, 1].map(k => limb(`M${f(cx + k * r * .94)} ${f(cy + r * .1)} C${f(cx + k * r * 1.4)} ${f(cy + r * .5)} ${f(cx + k * r * 1.3)} ${f(cy + r * .9)} ${f(cx + k * r * 1.36)} ${f(cy + r * 1.2)}`, r * .3, '#9c5a30') + circ(cx + k * r * 1.36, cy + r * 1.1, r * .15, '#4f7f86', 1.4)).join('')
};
const FIELD_BOY = {
  H: 140, headR: 20, torso: .31, skin: '#ecb990', hair: '#9c5a30', hairStyle: 'tousled',
  shirt: '#ece0c4', vest: '#5b6550', pants: '#8a6a44', breeches: true, socks: '#c9bd9c', shoes: '#4a3524'
};
// A spade, held by the middle of its shaft at 0,0.
function spade(len = 130) {
  return ln(0, -len * .5, 0, len * .3, INK, 8) + ln(0, -len * .5, 0, len * .3, '#b0844f', 4.6) + pth(`M-11 ${f(-len * .5)} h22`, 'none', 8, INK) + pth(`M-11 ${f(-len * .5)} h22`, 'none', 4.6, '#b0844f') +
    pth(`M-13 ${f(len * .26)} L13 ${f(len * .26)} L13 ${f(len * .46)} Q0 ${f(len * .66)} -13 ${f(len * .46)}Z`, '#8d9499', 2.2) + ln(0, len * .3, 0, len * .5, '#5f676c', 1.6);
}

/* ---------- the robbers without their hats ----------
   The same pair, bareheaded since the bridge. Standing still, the tall
   one's last few hairs are combed neatly over, which fools nobody. */
function combOver(cx, cy, r) {
  let s = '';
  for (const [y, b] of [[-.66, .42], [-.8, .34], [-.9, .2]]) s += pth(`M${f(cx - r * .74)} ${f(cy + r * (y + .18))} Q${f(cx)} ${f(cy + r * (y - b))} ${f(cx + r * .62)} ${f(cy + r * (y + .12))}`, 'none', 1.9, '#6a4a2a');
  return s + pth(`M${f(cx + r * .5)} ${f(cy - r * .82)} q${f(r * .3)} ${f(-r * .3)} ${f(r * .5)} ${f(-r * .16)}`, 'none', 1.7, '#6a4a2a');
}
const ROBBER_TALL_BARE = Object.assign({}, ROBBER_TALL, { hairStyle: 'bald', more: (cx, cy, r) => tallRobberFace(cx, cy, r) + combOver(cx, cy, r) });
const ROBBER_SHORT_BARE = RUNNER_SHORT;
