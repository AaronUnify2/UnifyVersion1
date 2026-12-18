/* =====================================================================
   BORROWED FROM PART FOUR: a copy, made by tools/borrow.mjs from
   part-4.html at commit 63097db, on 2026-12-18.
   Do not edit it here: Part Four is where these are drawn. To change what
   is taken, edit borrow.json and run: node tools/borrow.mjs part-4.html
   Asked for:
     bareMountain, manorHouse, manorGate, longRoom, goldChain4,
     windmillMill, CUTTERS4, CUTTER_BIG, CUTTER_THIN, CUTTER_YOUNG,
     ROBBER_TALL_BARE, ROBBER_SHORT_BARE, FIELD_FARMER, FIELD_WIFE,
     swaleField4, northMap, fineLines, TURNIP_FARMER, FIELD_GIRL,
     FIELD_BOY
   Taken with them:
     stripyCap, EYE_USES, pawTrail, pawPrint, alongCurve, MINI,
     NORTH_ROAD, seeds4, swaleAt4, SWALES4, MUD4, swaleLine4, headscarf,
     feltHat, combOver, millSails, TIMBER4, millSail, MILL4, MILL_USES,
     millSaw, unopenedBooks, longTable, tableCoins, ROOM, longCurtains,
     lordPortrait, owlBadge, LORD_KIND, OLD_LORD, SELLER_INK,
     SELLER_PLUM, SELLER_HAT, silverWig, LORD_GREEN, LP_USES, roomView,
     MANOR, LR_USES, keepOutSign, longLog, manorIvy, manorGable,
     manorWindow, MANOR_USES, manorChimney
   Note: styled as Part Three styles them, not as in part-4.html:
     .flicker, .swing, .creak, .beam, .pouring
   want: {"bareMountain":"bareMountain","manorHouse":"manorHouse","manorGate":"manorGate","longRoom":"longRoom","goldChain4":"goldChain4","windmillMill":"windmillMill","CUTTERS4":"CUTTERS4","CUTTER_BIG":"CUTTER_BIG","CUTTER_THIN":"CUTTER_THIN","CUTTER_YOUNG":"CUTTER_YOUNG","ROBBER_TALL_BARE":"ROBBER_TALL_BARE","ROBBER_SHORT_BARE":"ROBBER_SHORT_BARE","FIELD_FARMER":"FIELD_FARMER","FIELD_WIFE":"FIELD_WIFE","swaleField4":"swaleField4","northMap":"northMap","fineLines":"fineLines","TURNIP_FARMER":"TURNIP_FARMER","FIELD_GIRL":"FIELD_GIRL","FIELD_BOY":"FIELD_BOY"}
   ===================================================================== */
/* =====================================================================
   PART FOUR · the ogre, the lion and the mouse
   All three are the sneaky seller. Whatever he turns into, he keeps his
   thin moustache, drawn here just as sellerHead draws it, so children can
   always tell it's him.
   ===================================================================== */

const SELLER_INK = '#1f1a1c', SELLER_PLUM = '#45324f', SELLER_HAT = '#2a2430';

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

/* =====================================================================
   PART FOUR · the windmill sawmill
   The woodcutters' mill on the lower slopes of the mountain: a tall tower
   of weathered timber on a stone foot, with four great cloth sails and an
   open saw shed built on to its side. Nothing like the kingdom's little
   red-capped grain mills. Parts Five and Six copy it.
   Foot of the tower at 0,0; about 560 tall to the tips of the sails' hub,
   the shed reaching out to the right as far as x = 400.
   o.still: the sails don't turn (a page with the class gusting48 whirls them); o.sawing: the saw turns and throws dust;
   o.broken: a tooth is gone from the cog in the open doorway; o.nocog: the
   cog has been taken out (page 9, which also needs a plain wall behind it); o.angle: how
   far round the sails have got (degrees).
   ===================================================================== */
const MILL4 = { hub: [0, -452], R: 262, saw: [268, -96], sawR: 66, cog: [0, -62] };
const TIMBER4 = { board: '#b39a7c', dark: '#8f7860', line: '#6f5c49', cap: '#57493f', beam: '#7c5f43' };

// One sail, pointing along +x from the hub: a lattice of laths on a long
// spar, with sailcloth laced over most of it, patched here and there.
function millSail(R, patched) {
  const x0 = R * .2, w = R * .2;
  let s = '';
  // the lattice
  s += rct(x0, 3, R - x0, w, '#e9ddc0', 2.4);
  for (let i = 1; i < 9; i++) s += ln(x0 + (R - x0) * i / 9, 3, x0 + (R - x0) * i / 9, w + 3, TIMBER4.line, 2);
  s += ln(x0, w * .52, R, w * .52, TIMBER4.line, 2);
  // the cloth, a little short of the tip and sagging between its ties
  let d = `M${f(x0 + 8)} 6 L${f(R - 26)} 6 L${f(R - 22)} ${f(w - 4)}`;
  for (let i = 0; i < 6; i++) { const a = R - 22 - (R - x0 - 30) * i / 6, b = R - 22 - (R - x0 - 30) * (i + 1) / 6; d += ` Q${f((a + b) / 2)} ${f(w - 13)} ${f(b)} ${f(w - 4)}`; }
  s += pth(d + 'Z', '#f3ead2', 2.2);
  for (let i = 1; i < 6; i++) s += ln(x0 + (R - x0) * i / 6.2, 10, x0 + (R - x0) * i / 6.2 - 3, w - 12, '#cdbf9c', 1.4);
  if (patched) s += g(`translate(${f(R * .62)},${f(w * .48)}) rotate(8)`, rct(-14, -11, 28, 22, '#c9a46a', 1.6) + rct(-11, -8, 22, 16, 'none', 1, SEPIA, { 'stroke-dasharray': '3 3' }));
  // the spar
  s += rct(0, -6, R + 4, 11, TIMBER4.beam, 2.4) + ln(8, 1.5, R, 1.5, 'rgba(30,18,8,.35)', 3);
  return s;
}
function millSails(o = {}) {
  let s = circ(0, 0, MILL4.R + 8, 'none', 0, 'none');
  for (let i = 0; i < 4; i++) s += g(`rotate(${i * 90 + (o.angle === undefined ? 22 : o.angle)})`, millSail(MILL4.R, i === 1));
  s += circ(0, 0, 21, TIMBER4.cap, 3) + circ(0, 0, 9, GOLD, 2);
  return `<g class="gust4">${circ(0, 0, MILL4.R + 8, 'none', 0, 'none')}<g class="${o.still ? '' : 'p4sails'}">${s}</g></g>`;
}

// The woodcutters' saw: a great round blade half sunk in its bench.
function millSaw(o = {}) {
  const [x, y] = MILL4.saw, R = MILL4.sawR;
  let s = g(`translate(${x},${y})`, `<g class="${o.sawing ? 'p4saw' : 'sawstill4'}">${sawBlade(R)}</g>`);
  // the bench in front of its lower half, and a log waiting on its rollers
  s += timber(146, y - 6, 250, 18, '#a88456');
  for (const px of [164, 372]) s += timber(px - 8, y + 12, 16, -y - 12, '#93734a');
  s += ln(164, -30, 372, -30, INK, 10) + ln(164, -30, 372, -30, '#93734a', 6);
  s += rct(312, y - 42, 118, 36, '#8a5a34', 2.8, INK, { rx: 16 }) + pth(`M326 ${y - 32} h70 M336 ${y - 20} h74`, 'none', 1.6, '#5f3d22') + ell(318, y - 24, 12, 18, '#e0b878', 2.6) + ell(318, y - 24, 7, 11, 'none', 1.2, '#a7783f') + circ(318, y - 24, 2.4, '#a7783f', 0, 'none');
  if (o.sawing) s += pth(`M220 0 Q262 -44 306 0Z`, '#ecd09a', 2);
  return s;
}

let MILL_USES = 0;
function windmillMill(o = {}) {
  const T = TIMBER4, w0 = 118, w1 = 70, top = -404;
  const side = (k, y) => k * (w0 + (w1 - w0) * (y + 44) / (top + 44));
  let s = ell(130, 4, 320, 18, 'rgba(40,40,20,.18)', 0, 'none');
  // ---- the saw shed, behind the tower's edge: posts, a plank roof ----
  s += pth('M96 -230 L416 -196 L416 0 L96 0Z', '#4b382a', 2.4);
  for (let x = 132; x < 416; x += 34) s += ln(x, -222 + (x - 96) * .1, x, 0, '#3a2a1e', 2);
  s += rct(96, -22, 322, 24, '#8d8676', 2.4) + pth('M150 -22 v24 M214 -22 v24 M282 -22 v24 M350 -22 v24', 'none', 1.6, '#5f594c');
  s += millSaw(o);
  for (const x of [128, 404]) s += timber(x - 8, -216 + (x > 300 ? 22 : 0), 16, 216 - (x > 300 ? 22 : 0), T.beam);
  // the shaft that brings the turning out to the saw
  s += rct(84, -70, 184, 12, '#9a7146', 2.2) + rct(84, -64, 184, 6, 'url(#hatch)', 0, 'none', { opacity: .8 });
  s += g('translate(268,-64)', circ(0, 0, 13, '#6d777e', 2.2) + circ(0, 0, 5, INK, 0, 'none'));
  s += pth('M74 -262 L438 -216 L444 -190 L74 -232Z', '#7b6a58', 3);
  for (let x = 96; x < 440; x += 27) s += ln(x, -259 + (x - 74) * .126, x + 1, -230 + (x - 74) * .113, '#4f4338', 1.6);
  // ---- the tower ----
  s += pth(`M${-w0} -44 L${-w1} ${top} L${w1} ${top} L${w0} -44Z`, T.board, 3.2);
  s += pth(`M${f(w1 * .34)} ${top} L${w1} ${top} L${w0} -44 L${f(w0 * .34)} -44Z`, T.dark, 0, 'none', { opacity: .55 });
  for (let y = -62, i = 0; y > top + 6; y -= 17, i++) {
    s += ln(side(-1, y), y, side(1, y), y, T.line, 1.8);
    for (const k of [-.62, -.1, .5]) { const x = side(1, y) * (k + (i % 3) * .13); s += ln(x, y, x * .995, y + 17, T.line, 1.2, { opacity: .7 }); }
  }
  for (const k of [-.34, .34]) s += ln(w0 * k, -44, w1 * k, top, T.line, 3);
  s += pth(`M${-w0} -44 L${-w1} ${top} M${w1} ${top} L${w0} -44`, 'none', 3.2);
  // its stone foot
  s += pth(`M${-w0 - 12} 2 L${-w0 - 4} -48 L${w0 + 4} -48 L${w0 + 12} 2Z`, '#a8a08e', 3);
  for (let i = 0; i < 2; i++) for (let x = -w0 + (i % 2) * 24 - 6; x < w0; x += 48) s += pth(`M${x} ${-48 + i * 25} v25`, 'none', 1.6, '#6f6959');
  s += ln(-w0 - 8, -23, w0 + 8, -23, '#6f6959', 1.8);
  // the open doorway, with the great cog inside it
  s += pth('M-54 0 L-54 -108 Q-54 -134 0 -136 Q54 -134 54 -108 L54 0Z', '#2f2219', 3);
  s += rct(-5, -134, 10, 134, '#9a7146', 2) + (o.nocog ? '' : g(`translate(${MILL4.cog[0]},${MILL4.cog[1]})`, g('scale(1.35)', cog(26, 12, WOOD, o.broken ? 8 : -1))));
  s += pth('M-60 0 L-60 -110 Q-60 -142 0 -144 Q60 -142 60 -110 L60 0', 'none', 11, INK) + pth('M-60 0 L-60 -110 Q-60 -142 0 -144 Q60 -142 60 -110 L60 0', 'none', 6.4, T.beam);
  // windows
  for (const [y, w] of o.nocog ? [[-342, 12]] : [[-272, 15], [-342, 12]]) s += rct(-w - 4, y - 4, w * 2 + 8, w * 2.6 + 8, T.beam, 2.4) + rct(-w, y, w * 2, w * 2.6, '#3b4a56', 1.8) + ln(0, y, 0, y + w * 2.6, T.beam, 3) + ln(-w, y + w * 1.3, w, y + w * 1.3, T.beam, 3);
  // the gallery round its middle
  const gy = -168, gx = side(1, gy) + 34;
  for (const x of [-gx + 14, -gx * .5, gx * .5, gx - 14]) s += pth(`M${f(x)} ${gy} L${f(x * .72)} ${gy + 38}`, 'none', 9, INK) + pth(`M${f(x)} ${gy} L${f(x * .72)} ${gy + 38}`, 'none', 5.4, T.beam);
  s += rct(-gx, gy - 8, gx * 2, 12, T.beam, 2.6);
  for (let i = 0; i <= 8; i++) s += ln(-gx + 5 + (gx * 2 - 10) * i / 8, gy - 8, -gx + 5 + (gx * 2 - 10) * i / 8, gy - 38, INK, 6) + ln(-gx + 5 + (gx * 2 - 10) * i / 8, gy - 8, -gx + 5 + (gx * 2 - 10) * i / 8, gy - 38, '#a88456', 3.2);
  s += ln(-gx, gy - 38, gx, gy - 38, INK, 8) + ln(-gx, gy - 38, gx, gy - 38, '#a88456', 4.6);
  // the cap: shingled, like an upturned boat
  s += pth(`M${-w1 - 16} ${top + 8} C${-w1 - 12} ${top - 64} -34 ${top - 104} 0 ${top - 106} C34 ${top - 104} ${w1 + 12} ${top - 64} ${w1 + 16} ${top + 8} Q0 ${top + 24} ${-w1 - 16} ${top + 8}Z`, T.cap, 3.2);
  s += `<clipPath id="capClip${++MILL_USES}"><path d="M${-w1 - 14} ${top + 8} C${-w1 - 10} ${top - 64} -34 ${top - 102} 0 ${top - 104} C34 ${top - 102} ${w1 + 10} ${top - 64} ${w1 + 14} ${top + 8} Q0 ${top + 22} ${-w1 - 14} ${top + 8}Z"/></clipPath>`;
  let sh = '';
  for (let i = 0; i < 6; i++) { let d = `M${-w1 - 18 - (i % 2) * 7} ${top + 4 - i * 18}`; for (let x = -w1 - 18; x < w1 + 26; x += 14) d += ' q7 8 14 0'; sh += pth(d, 'none', 1.8, '#392f28'); }
  s += `<g clip-path="url(#capClip${MILL_USES})">${sh}</g>`;
  s += ln(0, top - 106, 0, top - 126, INK, 5) + circ(0, top - 130, 7, GOLD, 2);
  // the sails
  s += g(`translate(${MILL4.hub[0]},${MILL4.hub[1]})`, circ(0, 0, 30, T.beam, 3) + millSails(o));
  return s;
}

/* =====================================================================
   PART FOUR · the old lord's house
   A grand old house of honey-coloured stone, three gables and tall brick
   chimneys, at the foot of the mountain. Parts Five, Six and Seven use it
   too, so it has two states: as the ogre has left it (o.ogre), and as it
   ought to be. The foot of the front steps at 0,0; about 800 wide and 470
   tall to the chimney tops.
   o.ogre: logs piled against it, garden trampled, a shutter hanging off;
   o.lit: lamps lit in the windows; o.flag: the old lord's flag flying
   (Part Four has only the empty pole).
   ===================================================================== */
const MANOR = { stone: '#dcc79d', shade: '#bda679', roof: '#6d6a80', roofDark: '#514e63', brick: '#a9593f', trim: '#efe3c6', door: '#4f6a50' };

// A stone window of n lights by m, leaded; (x, y) its top left corner.
function manorWindow(x, y, w, h, n, m, o = {}) {
  const pane = o.lit ? '#ffdf8e' : o.dark ? '#4b5560' : '#8fa9b8';
  let s = rct(x - 8, y - 8, w + 16, h + 16, MANOR.trim, 2.6) + rct(x, y, w, h, pane, 2.2) + rct(x, y, w, h, 'url(#leaded)', 0, 'none', { opacity: .35 });
  if (!o.lit) s += pth(`M${f(x + w * .1)} ${f(y + h * .5)} L${f(x + w * .44)} ${f(y + 4)} M${f(x + w * .2)} ${f(y + h * .62)} L${f(x + w * .6)} ${f(y + 8)}`, 'none', 2.4, 'rgba(255,255,255,.45)');
  for (let i = 1; i < n; i++) s += rct(x + w * i / n - 3, y, 6, h, MANOR.trim, 1.6);
  for (let i = 1; i < m; i++) s += rct(x, y + h * i / m - 2.5, w, 5, MANOR.trim, 1.6);
  return s + rct(x - 13, y + h + 7, w + 26, 8, MANOR.shade, 2);
}
// A cluster of tall brick chimneys, the middle of their foot at (x, y).
function manorChimney(x, y, h, n = 2) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const cx = x + (i - (n - 1) / 2) * 27;
    s += rct(cx - 11, y - h, 22, h, MANOR.brick, 2.6) + pth(`M${cx - 11} ${f(y - h * .72)} L${cx + 11} ${f(y - h * .52)} M${cx - 11} ${f(y - h * .48)} L${cx + 11} ${f(y - h * .28)} M${cx - 11} ${f(y - h * .9)} L${cx + 2} ${f(y - h * .78)}`, 'none', 2, '#7b3b28');
    s += rct(cx - 16, y - h - 9, 32, 11, '#c2745a', 2.4) + rct(cx - 8, y - h - 22, 16, 14, '#d08a6a', 2.2);
  }
  return s + rct(x - n * 16, y - 12, n * 32, 14, '#c2745a', 2.4);
}
// One gabled wing: its wall from x0 to x1, eaves at y1, the point at y2.
function manorGable(x0, x1, y1, y2) {
  const m = (x0 + x1) / 2;
  let s = pth(`M${x0} 0 L${x0} ${y1} L${m} ${y2} L${x1} ${y1} L${x1} 0Z`, MANOR.stone, 3) + pth(`M${x0} 0 L${x0} ${y1} L${m} ${y2} L${x1} ${y1} L${x1} 0Z`, 'url(#ashlar)', 0, 'none', { opacity: .3 });
  // coping stones up the slope, with a ball at the top and a step at each foot
  s += pth(`M${x0 - 10} ${y1 + 12} L${x0 - 10} ${y1 - 4} L${m} ${y2 - 14} L${x1 + 10} ${y1 - 4} L${x1 + 10} ${y1 + 12} L${x1 - 4} ${y1 + 12} L${m} ${y2 + 8} L${x0 + 4} ${y1 + 12}Z`, MANOR.trim, 2.8);
  return s + rct(m - 5, y2 - 26, 10, 14, MANOR.trim, 2.2) + circ(m, y2 - 33, 9, MANOR.trim, 2.4);
}
// Ivy climbing a wall: leaves scattered up a few stems.
function manorIvy(seed, pts, n) {
  const r = rng(seed); let s = pth(smooth(pts), 'none', 4, '#4a5a30');
  for (let i = 0; i < n; i++) {
    const t = r() * (pts.length - 1), k = Math.floor(t), u = t - k, a = pts[k], b = pts[Math.min(pts.length - 1, k + 1)];
    const x = a[0] + (b[0] - a[0]) * u + (r() - .5) * 46, y = a[1] + (b[1] - a[1]) * u + (r() - .5) * 26, q = 7 + r() * 5;
    s += pth(`M${f(x)} ${f(y + q)} C${f(x - q * 1.3)} ${f(y + q * .3)} ${f(x - q)} ${f(y - q)} ${f(x)} ${f(y - q * .5)} C${f(x + q)} ${f(y - q)} ${f(x + q * 1.3)} ${f(y + q * .3)} ${f(x)} ${f(y + q)}Z`, ['#5d7a3a', '#6f8c45', '#a8602e', '#4d6a33'][Math.floor(r() * 4)], 1.5);
  }
  return s;
}
// A long log lying on its side, cut end towards us at the left.
function longLog(x, y, len, r, rot = 0) {
  return g(`translate(${f(x)},${f(y)}) rotate(${rot})`, rct(0, -r, len, r * 2, '#7f5732', 2.8, INK, { rx: r }) + pth(`M${r * 2} ${f(-r * .4)} H${f(len * .6)} M${f(len * .3)} ${f(r * .3)} H${f(len * .86)}`, 'none', 1.6, '#573a1f') +
    ell(r * .7, 0, r * .72, r * .96, '#dcae6e', 2.6) + ell(r * .7, 0, r * .42, r * .58, 'none', 1.3, '#a7783f') + circ(r * .7, 0, r * .14, '#a7783f', 0, 'none'));
}

let MANOR_USES = 0;
function manorHouse(o = {}) {
  const M = MANOR, W = { lit: o.lit, dark: o.ogre && !o.lit };
  let s = ell(0, 6, 440, 20, 'rgba(40,40,20,.2)', 0, 'none');
  // chimneys behind the roof
  s += manorChimney(-262, -300, 150, 2) + manorChimney(-96, -318, 128, 2) + manorChimney(250, -304, 152, 3);
  // the long slate roof
  s += pth('M-396 -232 L-336 -352 L336 -352 L396 -232Z', M.roof, 3.2);
  let tiles = '';
  for (let i = 0; i < 7; i++) { let d = `M${-414 + (i % 2) * 9} ${-342 + i * 17}`; for (let k = 0; k < 46; k++) d += ' q9 8 18 0'; tiles += d; }
  s += `<clipPath id="manorRoof${++MANOR_USES}"><path d="M-393 -234 L-334 -350 L334 -350 L393 -234Z"/></clipPath><g clip-path="url(#manorRoof${MANOR_USES})">${pth(tiles, 'none', 1.5, M.roofDark)}</g>`;
  // the wall, and its windows
  s += rct(-380, -234, 760, 234, M.stone, 3) + rct(-380, -234, 760, 234, 'url(#ashlar)', 0, 'none', { opacity: .3 });
  s += rct(-386, -240, 772, 12, M.trim, 2.6) + rct(-384, -122, 768, 8, M.trim, 2) + rct(-388, -14, 776, 16, M.shade, 2.6);
  for (const x of [-172, 122]) s += manorWindow(x, -212, 50, 66, 2, 2, W) + manorWindow(x, -100, 50, 70, 2, 2, W);
  // the side wings, coming forward
  for (const k of [-1, 1]) {
    const a = k < 0 ? -376 : 206, b = a + 170, m = a + 85;
    s += manorGable(a, b, -244, -374) + rct(a - 3, -124, 176, 8, M.trim, 2) + rct(a - 5, -14, 180, 16, M.shade, 2.6);
    s += manorWindow(m - 20, -318, 40, 44, 2, 1, W) + manorWindow(m - 48, -212, 96, 68, 3, 2, W) + manorWindow(m - 52, -102, 104, 74, 3, 2, W);
  }
  // the middle: a porch, the owl over the door, and a window above it
  s += manorGable(-84, 84, -262, -388) + rct(-87, -144, 174, 8, M.trim, 2) + manorWindow(-42, -236, 84, 66, 3, 2, W) + manorWindow(-16, -334, 32, 36, 2, 1, W);
  s += rct(-66, -136, 132, 124, M.stone, 2.8) + pth('M-78 -134 L0 -176 L78 -134Z', M.trim, 2.8) + g('translate(0,-146)', owlBadge(0, 0, 1.25));
  for (const k of [-1, 1]) s += rct(k * 54 - 9, -130, 18, 118, M.trim, 2.6) + rct(k * 54 - 13, -134, 26, 9, M.trim, 2.4) + rct(k * 54 - 13, -20, 26, 9, M.trim, 2.4);
  s += pth('M-36 -10 L-36 -92 Q-36 -118 0 -120 Q36 -118 36 -92 L36 -10Z', M.door, 3) + pth('M0 -119 V-10 M-18 -108 V-12 M18 -108 V-12', 'none', 1.8, '#2f4433') + circ(9, -58, 4.4, GOLD, 1.6) + pth('M-34 -84 h16 M-34 -34 h16 M34 -84 h-16 M34 -34 h-16', 'none', 4, '#2c2a2a');
  for (let i = 0; i < 3; i++) s += rct(-58 - i * 12, -12 + i * 6, 116 + i * 24, 8, '#cfc3a6', 2.4);
  // ivy up the left-hand wing
  s += manorIvy(5, [[-366, 0], [-372, -80], [-352, -150], [-366, -220], [-330, -270]], 62) + manorIvy(8, [[-352, -120], [-300, -130], [-262, -126]], 18);
  // the flagpole on the middle gable: empty, in this part
  s += ln(0, -420, 0, -540, INK, 7) + ln(0, -420, 0, -540, '#cfc3a6', 3.6) + circ(0, -544, 7, GOLD, 2) + pth('M3 -530 q10 40 2 96', 'none', 1.6, '#8a7a5a');
  if (o.flag) s += `<g class="flag">${pth('M3 -536 L92 -518 L3 -484Z', LORD_GREEN, 2.6) + owlBadge(30, -512, 1.2)}</g>`;
  if (o.ogre) {
    // a shutter hanging off, a cracked pane stuffed with a rag, soot
    s += g('translate(298,-212) rotate(17)', rct(52, 2, 22, 70, M.door, 2.4) + pth('M56 16 h14 M56 30 h14 M56 44 h14 M56 58 h14', 'none', 1.8, '#2f4433'));
    s += pth('M-316 -84 l10 14 l-8 8 l14 12 M-306 -70 l12 -4 M-300 -62 l10 8', 'none', 2, '#e8eef0') + pth('M-286 -56 C-296 -70 -276 -80 -268 -68 C-258 -62 -268 -46 -286 -56Z', '#a9593f', 2);
    // logs heaped against the walls, up over the lower windows
    const pile = (x, rows, n, r, seed) => { const q = rng(seed); let t = ''; for (let j = 0; j < rows; j++) for (let i = 0; i < n - j; i++) t += g(`translate(${f(x + r + j * r + i * 2 * r + (q() - .5) * 3)},${f(-r - j * r * 1.74)})`, circ(0, 0, r, '#7a5230', 2.8) + circ(0, 0, r * .8, '#dcae6e', 1.6) + circ(0, 0, r * .52, 'none', 1.2, '#a7783f') + circ(0, 0, r * .22, 'none', 1.2, '#a7783f')); return t; };
    s += longLog(-452, -126, 190, 17, 5) + pile(-456, 5, 8, 18, 3) + longLog(208, -158, 220, 18, -7) + pile(190, 6, 8, 18, 9) + pile(-146, 2, 3, 15, 4);
    s += longLog(96, 2, 210, 15, 3) + longLog(-330, 8, 200, 14, -3);
  } else {
    // clipped bushes and flower beds either side of the steps
    for (const k of [-1, 1]) { s += pth(`M${k * 92} 0 C${k * 78} -46 ${k * 92} -92 ${k * 104} -96 C${k * 116} -92 ${k * 130} -46 ${k * 116} 0Z`, '#4f7a3a', 2.8) + pth(`M${k * 96} -30 q${k * 6} 6 ${k * 12} 2 M${k * 98} -58 q${k * 5} 5 ${k * 10} 1`, 'none', 1.8, '#31521f'); }
    const q = rng(31);
    for (const [a, b] of [[-360, -140], [140, 360]]) {
      s += pth(`M${a} 4 Q${(a + b) / 2} -26 ${b} 4Z`, '#5f8a42', 2.4);
      for (let x = a + 12; x < b - 8; x += 13) { const y = -4 - 11 * Math.sin((x - a) / (b - a) * Math.PI) - q() * 8; s += ln(x, 2, x, y, '#3f6a2c', 2) + circ(x, y, 5 + q() * 2, ['#d9534a', '#f0c04a', '#f4ecd6', '#8d6bb0'][Math.floor(q() * 4)], 1.5) + circ(x, y, 1.8, '#f6d24a', 0, 'none'); }
    }
  }
  return s;
}

// The front gate and garden wall, with the sign on it. (0,0) is the middle
// of the gateway at ground level. o.sign: the KEEP OUT sign, hanging by one
// nail (its group is .keepout, so it can creak); o.reach: how far the wall
// runs to each side; o.open: the gates standing open, and one of them broken.
function keepOutSign() {
  return circ(-44, -22, 4, '#6d777e', 1.6) + `<g class="keepout" style="transform-origin:-44px -22px">${g('rotate(13 -44 -22)', rct(-66, -34, 132, 62, '#c9a46c', 3, INK, { rx: 3 }) + pth('M-60 -14 h118 M-58 10 h114', 'none', 1.4, '#94713f') +
    `<text x="0" y="-6" text-anchor="middle" font-family="${HAND}" font-weight="bold" font-size="25" fill="#7b1f1c">KEEP</text><text x="0" y="20" text-anchor="middle" font-family="${HAND}" font-weight="bold" font-size="25" fill="#7b1f1c">OUT!</text>` + circ(-44, -22, 3.4, '#4d555b', 1) + circ(46, -24, 2.6, '#2c2016', 0, 'none'))}</g>`;
}
function manorGate(o = {}) {
  const R = o.reach || 620, w = 96;
  let s = '';
  for (const k of [-1, 1]) {
    s += rct(k < 0 ? -R : w + 20, -62, R - w - 20, 64, '#b7ab90', 3) + rct(k < 0 ? -R : w + 20, -62, R - w - 20, 64, 'url(#ashlar)', 0, 'none', { opacity: .6 }) + rct(k < 0 ? -R - 4 : w + 16, -72, R - w - 12, 13, '#d3c8ae', 2.6);
    // gateposts, each with a stone owl
    s += rct(k * (w + 22) - 24, -190, 48, 192, '#c6ba9d', 3) + rct(k * (w + 22) - 24, -190, 48, 192, 'url(#ashlar)', 0, 'none', { opacity: .35 }) + rct(k * (w + 22) - 31, -200, 62, 14, '#ddd2b8', 2.8) + rct(k * (w + 22) - 29, -8, 58, 12, '#ddd2b8', 2.6);
    s += g(`translate(${k * (w + 22)},-230)`, pth('M-17 30 C-24 4 -20 -18 -15 -28 L-9 -18 L0 -22 L9 -18 L15 -28 C20 -18 24 4 17 30Z', '#cfc4aa', 2.8) + circ(-7, -8, 6, '#e8dfca', 1.8) + circ(7, -8, 6, '#e8dfca', 1.8) + circ(-7, -8, 2, INK, 0, 'none') + circ(7, -8, 2, INK, 0, 'none') + pth('M-3 -1 L0 4 L3 -1Z', '#9a8e72', 1.4) + pth('M-8 12 q4 4 8 0 q4 4 8 0 M-6 20 q3 3 6 0 q3 3 6 0', 'none', 1.6, '#8f8468'));
  }
  // the wooden gates, shut, with a good gap underneath: just right for a cat
  const gap = o.gap === undefined ? 52 : o.gap;
  if (o.open) {
    // standing open: the right-hand one swung back against the wall, and the
    // left-hand one hanging by its bottom hinge
    for (const k of [-1, 1]) {
      let t = '';
      for (let i = 0; i < 5; i++) { const x = k * (8 + i * 9), h = 122 + (4 - i) * 8; t += pth(`M${x - 4} -14 L${x - 4} ${-h} L${x} ${-h - 9} L${x + 4} ${-h} L${x + 4} -14Z`, '#7d6142', 2.4); }
      t += pth(`M${k * 2} -30 L${k * 50} -30 M${k * 2} -108 L${k * 50} -108`, 'none', 10, INK, { 'stroke-linecap': 'butt' }) + pth(`M${k * 2} -30 L${k * 50} -30 M${k * 2} -108 L${k * 50} -108`, 'none', 6, '#94744c', { 'stroke-linecap': 'butt' });
      s += g(`translate(${k * (w + 4)},0) ${k < 0 ? 'rotate(13)' : ''} scale(${k < 0 ? -1 : 1},1)`, k < 0 ? g('scale(-1,1)', g('scale(-1,1)', t)) : g('scale(-1,1)', t));
    }
    return s;
  }
  for (const k of [-1, 1]) {
    for (let i = 0; i < 5; i++) { const x = k * (9 + i * 18), h = 122 + i * 8; s += pth(`M${x - 7} ${-gap} L${x - 7} ${-h} L${x} ${-h - 10} L${x + 7} ${-h} L${x + 7} ${-gap}Z`, '#7d6142', 2.4); }
    const a = -gap - 14, d = `M${k * 4} ${a} L${k * (w - 3)} ${a} M${k * 4} -112 L${k * (w - 3)} -112 M${k * 8} ${a} L${k * (w - 8)} -112`;
    s += pth(d, 'none', 10, INK, { 'stroke-linecap': 'butt' }) + pth(d, 'none', 6, '#94744c', { 'stroke-linecap': 'butt' });
    s += rct(k * (w - 4) - 5, a - 6, 10, 12, '#4d555b', 1.6) + rct(k * (w - 4) - 5, -118, 10, 12, '#4d555b', 1.6);
  }
  if (o.sign) s += g('translate(8,-98)', keepOutSign());
  return s;
}

/* =====================================================================
   PART FOUR · the long room
   One room, always the same, for pages 20 to 31: from the left, the tall
   window with its long curtains; the stack of books nobody has opened; the
   old lord's portrait, hanging crooked; the long polished table; and the
   great fireplace, stone cold. Only the light and what is going on in it
   change. (Part Five comes back to it, in front of the portrait.)
   o.light: 'rain' (a grey, wet afternoon), 'clear' (the rain is over) or
   'gold' (the low evening sun pouring in); o.view: what is outside, drawn
   in the picture's own coordinates; o.behind: anything that stands between
   the table and the wall; o.noTable, o.noCoins, o.noBooks, o.noPortrait; o.portrait: options
   for lordPortrait; o.swing: how it hangs (-8, crooked).
   ===================================================================== */
const ROOM = { floor: 566, win: [116, 92, 300, 400], rail: 70, portrait: [640, 92, 168], table: [520, 1092, 520], hearth: [910, 1150], books: [452, 712] };

// Outside the long room: the mountain, bare halfway up, the woodlot gone to
// stumps, and the farmer's muddy field far below.
function roomView(light) {
  const gold = light === 'gold', rain = light === 'rain';
  let s = rct(60, 60, 420, 470, gold ? 'url(#skyGold)' : rain ? '#93a1ae' : 'url(#skyDay)', 0, 'none');
  if (!gold) for (const [x, y, w] of rain ? [[170, 130, 150], [330, 118, 170], [250, 160, 150]] : [[360, 150, 90]]) s += rain ? cloud(x, y, w).replace(/#fdfdfb/g, '#75838f').replace(/#8fa6c4/g, '#55626e').replace(/#b8c8dc/g, '#5f6d79') : cloud(x, y, w);
  s += northMountain(300, 404, 470, 250, CUTTING.later, { wash: true, track: true });
  s += pth('M40 400 C140 384 300 396 480 386 L480 560 L40 560Z', gold ? '#c2a95c' : '#a9a064', 2.4, '#6a6234');
  const q = rng(12);
  for (let i = 0; i < 26; i++) { const x = 100 + q() * 340, y = 410 + q() * 84, k = .5 + (y - 400) / 130; s += rct(x - 7 * k, y - 9 * k, 14 * k, 10 * k, '#7a5636', 1.4, '#4a2e18') + ell(x, y - 9 * k, 7 * k, 3 * k, '#e3c08a', 1.2, '#4a2e18'); }
  if (rain) { let d = ''; for (let i = 0; i < 46; i++) { const x = 90 + q() * 350, y = 80 + q() * 400; d += `M${f(x)} ${f(y)} l-5 20`; } s += pth(d, 'none', 1.8, 'rgba(225,238,248,.75)'); }
  return s;
}

let LR_USES = 0;
function longRoom(o = {}) {
  const light = o.light || 'rain', gold = light === 'gold', dim = light === 'rain', F = ROOM.floor, id = 'lr' + (++LR_USES);
  const [wx, wy, ww, wh] = ROOM.win;
  const wall = gold ? '#dcc190' : dim ? '#a2937f' : '#bfae8f', oak = gold ? '#8f6238' : dim ? '#65503f' : '#7a5a3d', oakD = gold ? '#6d4726' : dim ? '#493a2f' : '#5a412c';
  let s = rct(-200, -200, 1600, F + 200, wall, 0, 'none');
  // faded paper, with the old lord's owls on it, peeling in one corner
  for (let y = 100; y < 350; y += 62) for (let x = 20 + (y % 124 ? 46 : 0); x < 1200; x += 92) s += g(`translate(${x},${y}) scale(.9)`, pth('M-9 -10 L-6 -5 L0 -7 L6 -5 L9 -10 C12 0 10 12 0 14 C-10 12 -12 0 -9 -10Z', 'none', 1.8, gold ? '#b79555' : dim ? '#8a7b68' : '#a6946f', { opacity: .7 }));
  // oak panelling up to the height of a man's chest, and the skirting
  s += rct(-200, 374, 1600, F - 374, oak, 2.6) + rct(-200, 366, 1600, 12, oakD, 2.4) + rct(-200, F - 24, 1600, 26, oakD, 2.6);
  for (let x = 12; x < 1200; x += 88) s += rct(x, 396, 66, F - 440, 'none', 2.4, oakD) + rct(x + 7, 403, 52, F - 454, 'none', 1.4, 'rgba(0,0,0,.28)');
  // the ceiling beam
  s += rct(-200, -20, 1600, 58, oakD, 3) + ln(-200, 30, 1400, 30, 'rgba(0,0,0,.3)', 6);
  for (const x of [34, 560, 880, 1170]) s += pth(`M${x - 17} 36 L${x - 17} 64 Q${x - 17} 88 ${x} 92 Q${x + 17} 88 ${x + 17} 64 L${x + 17} 36Z`, oak, 2.6);
  // the floor: wide old boards, running away from us
  s += rct(-200, F, 1600, 800 - F + 200, gold ? '#b98548' : dim ? '#7f664c' : '#9b7750', 2.8);
  for (let i = -9; i <= 9; i++) s += ln(600 + i * 74, F, 600 + i * 152, 800, gold ? '#85592c' : '#5b4632', 2);
  const q = rng(3);
  for (let i = 0; i < 18; i++) { const k = Math.floor(q() * 18) - 9, t = q(), y = F + 14 + t * 200, xa = 600 + k * (74 + 78 * (y - F) / (800 - F)), xb = 600 + (k + 1) * (74 + 78 * (y - F) / (800 - F)); s += ln(xa, y, xb, y, gold ? '#85592c' : '#5b4632', 1.8); }
  // the evening sun: a soft beam, and the window lying across the floor
  if (gold) {
    const P = (u, v) => [430 + u * 330 + v * 150, F + 26 + v * 176];
    s += `<linearGradient id="${id}b" gradientUnits="userSpaceOnUse" x1="${wx + ww * .5}" y1="${wy + wh * .4}" x2="680" y2="${F + 120}"><stop offset="0" stop-color="#ffedb0" stop-opacity=".7"/><stop offset="1" stop-color="#ffedb0" stop-opacity=".1"/></linearGradient>`;
    s += pth(`M${wx} ${wy} L${wx + ww} ${wy} L${pt(P(1, 0))} L${pt(P(1, 1))} L${pt(P(0, 1))} L${wx} ${wy + wh}Z`, `url(#${id}b)`, 0, 'none');
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
      const u0 = i / 3 + .02, u1 = (i + 1) / 3 - .02, v0 = j ? .4 : .02, v1 = j ? .98 : .34;
      s += pth(`M${pt(P(u0, v0))} L${pt(P(u1, v0))} L${pt(P(u1, v1))} L${pt(P(u0, v1))}Z`, 'rgba(255,240,178,.62)', 0, 'none');
    }
  }
  // ---- the window ----
  s += rct(wx - 22, wy - 22, ww + 44, wh + 44, MANOR.trim, 3) + `<clipPath id="${id}"><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}"/></clipPath><g clip-path="url(#${id})">${o.view || roomView(light)}</g>`;
  s += rct(wx, wy, ww, wh, 'url(#leaded)', 0, 'none', { opacity: .16 }) + rct(wx, wy, ww, wh, 'none', 3);
  for (let i = 1; i < 3; i++) s += rct(wx + ww * i / 3 - 6, wy, 12, wh, MANOR.trim, 2.2);
  s += rct(wx, wy + wh * .34 - 6, ww, 12, MANOR.trim, 2.2) + rct(wx - 36, wy + wh + 14, ww + 72, 16, MANOR.trim, 2.6);
  // ---- the fireplace, cold, with a heap of ash and the ogre's rubbish ----
  const [hx, hx1] = ROOM.hearth, hm = (hx + hx1) / 2;
  s += rct(hx, 246, hx1 - hx, F - 246, '#b9ab93', 3) + rct(hx, 246, hx1 - hx, F - 246, 'url(#ashlar)', 0, 'none', { opacity: .55 }) + rct(hx - 18, 228, hx1 - hx + 36, 24, '#d3c7ad', 3);
  s += pth(`M${hx + 42} ${F} L${hx + 42} 380 Q${hx + 42} 330 ${hm} 326 Q${hx1 - 42} 330 ${hx1 - 42} 380 L${hx1 - 42} ${F}Z`, '#2a211c', 3) + pth(`M${hx + 60} ${F} Q${hm} ${F - 44} ${hx1 - 60} ${F}Z`, '#857d74', 2.4);
  s += g(`translate(${hm},286)`, owlBadge(0, 0, 1.7)) + pth(`M${hx + 52} 350 L${hx + 78} 336 M${hx + 46} 372 L${hx + 92} 336 M${hx + 48} 350 Q${hx + 62} 356 ${hx + 70} 342`, 'none', 1.3, 'rgba(235,235,230,.6)');
  s += rct(hx - 34, F - 4, hx1 - hx + 68, 22, '#a3967f', 2.8);
  // ---- the portrait ----
  const [px, py, pw] = ROOM.portrait;
  if (!o.noPortrait) s += `<g class="portrait">${g(`translate(${px},${py}) rotate(${o.swing === undefined ? -8 : o.swing})`, lordPortrait(pw, o.portrait || {}))}</g>`;
  // ---- the curtains: rail, rings, and two long falls of faded teal ----
  s += `<g class="curtains">${longCurtains(gold, dim)}</g>`;
  if (o.behind) s += o.behind;
  if (!o.noTable) s += longTable(o);
  if (!o.noBooks) s += g(`translate(${ROOM.books[0]},${ROOM.books[1]})`, unopenedBooks());
  // the light: grey and flat in the rain, pouring in across the floor later
  if (dim) s += rct(-200, -200, 1600, 1300, 'rgba(38,34,56,.2)', 0, 'none', { 'pointer-events': 'none' });
  return s;
}
function longCurtains(gold, dim) {
  const C = gold ? '#5e8f97' : dim ? '#43636c' : '#4f7c86', D = gold ? '#417078' : dim ? '#2f4b54' : '#386069', y = ROOM.rail, [wx, , ww] = ROOM.win;
  let s = `<g class="rail4">${ln(48, y, 486, y, INK, 13) + ln(48, y, 486, y, '#8a6038', 8.6) + circ(44, y, 10, GOLD, 2.4) + circ(490, y, 10, GOLD, 2.4)}</g>`;
  for (const [a, b, k] of [[58, 134, 1], [398, 476, -1]]) {
    const L = 590, waist = 400, m = k > 0 ? a : b, tie = m + k * 34;
    const x0 = k > 0 ? a : b, x1 = k > 0 ? b : a;
    let d = `M${x0} ${y + 8} L${x1} ${y + 8} C${x1 - k * 2} ${y + 130} ${tie + k * 22} ${waist - 70} ${tie} ${waist} C${tie + k * 14} ${waist + 60} ${tie + k * 22} ${L - 40} ${tie + k * 26} ${L}`;
    for (let i = 0; i < 3; i++) d += ` q${-k * 10} 9 ${-k * 20} 0`;
    s += `<g class="fall4">` + pth(d + ` L${x0} ${L} Z`, C, 3);
    for (const [u, v] of [[.28, .3], [.56, .56], [.82, .84]]) s += pth(`M${f(x0 + (x1 - x0) * u)} ${y + 12} C${f(x0 + (x1 - x0) * u)} ${y + 150} ${f(x0 + k * 34 * v)} ${waist - 70} ${f(x0 + k * 34 * v)} ${waist} C${f(x0 + k * 40 * v)} ${waist + 60} ${f(x0 + k * 56 * v)} ${L - 60} ${f(x0 + k * 58 * v)} ${L}`, 'none', 2.2, D);
    s += pth(`M${x0 - k * 3} ${waist - 9} Q${f(x0 + k * 18)} ${waist + 9} ${tie + k * 4} ${waist - 7} L${tie + k * 4} ${waist + 8} Q${f(x0 + k * 18)} ${waist + 23} ${x0 - k * 3} ${waist + 6}Z`, GOLD, 2.2) + '</g>';
    for (let i = 0; i < 4; i++) { const x = a + 8 + (b - a - 16) * i / 3; s += `<g class="ring4">${circ(x, y, 9.5, 'none', 5, INK) + circ(x, y, 9.5, 'none', 2.6, '#d9b25a')}</g>`; }
  }
  return s;
}
// A tall stack of the old lord's books, never opened since, with a letter
// to the king on top, never sent. Its foot at 0,0; o.n books.
function unopenedBooks(o = {}) {
  const r = rng(14), cols = ['#8e2f2a', '#2b4a8b', '#4f7d3a', '#b8862f', '#6b3f7e', '#2f6b6b'], n = o.n || 8;
  let s = ell(0, 2, 62, 8, 'rgba(30,20,10,.25)', 0, 'none'), y = 0;
  for (let i = 0; i < n; i++) {
    const w = 92 + r() * 22 - i * 1.5, h = 15 + r() * 8, dx = (r() - .5) * 14;
    s += rct(dx - w / 2, y - h, w, h, cols[i % 6], 2.2, INK, { rx: 2 }) + rct(dx + w / 2 - 12, y - h + 3, 10, h - 6, '#f4ecd6', 1) + rct(dx - w / 2 + 12, y - h + 2, 5, h - 4, GOLD, 0, 'none') + rct(dx - w / 2 + 24, y - h * .64, w * .36, 3, GOLD, 0, 'none');
    y -= h;
  }
  // dust, a cobweb, and the letter
  s += pth(`M-40 ${f(y)} q10 -5 20 0 q12 -6 24 0 q10 -4 20 0`, 'none', 2, 'rgba(240,238,230,.8)');
  if (!o.noLetter) s += g(`translate(6,${f(y - 5)}) rotate(-5)`, rct(-34, -9, 68, 12, '#fbf6e6', 2) + pth('M-34 -9 L0 -1 L34 -9', 'none', 1.5) + circ(2, -1, 6, '#b5342a', 1.6));
  return s;
}
// The long table, seen from the side, its top at y = ROOM.table[2].
function longTable(o = {}) {
  const [x0, x1, y] = ROOM.table, T = '#7d4d2c', D = '#56331c';
  let s = ell((x0 + x1) / 2, 752, (x1 - x0) * .56, 16, 'rgba(25,15,8,.3)', 0, 'none');
  for (const x of [x0 + 46, x1 - 46]) {
    s += pth(`M${x - 13} ${y + 34} L${x - 13} ${y + 62} Q${x - 34} ${y + 96} ${x - 15} ${y + 132} Q${x - 26} ${y + 166} ${x - 13} ${y + 196} L${x - 22} 748 L${x + 22} 748 L${x + 13} ${y + 196} Q${x + 26} ${y + 166} ${x + 15} ${y + 132} Q${x + 34} ${y + 96} ${x + 13} ${y + 62} L${x + 13} ${y + 34}Z`, T, 3);
    s += pth(`M${x - 17} ${y + 62} h34 M${x - 15} ${y + 132} h30 M${x - 13} ${y + 196} h26`, 'none', 3, D);
  }
  s += rct(x0 + 40, y + 200, x1 - x0 - 80, 14, T, 2.6);
  s += rct(x0 + 18, y + 14, x1 - x0 - 36, 30, D, 2.8) + pth(`M${x0 - 14} ${y} L${x1 + 14} ${y} L${x1 + 8} ${y + 18} L${x0 - 8} ${y + 18}Z`, '#95603a', 3) + ln(x0, y + 5, x1, y + 5, 'rgba(255,230,180,.4)', 3);
  if (!o.noCoins) s += tableCoins(o);
  return s;
}
// What is on it: coins in towers and drifts, and one candle.
function tableCoins(o = {}) {
  const [x0, x1, y] = ROOM.table, r = rng(6);
  let s = '';
  for (const [x, n, q, silver] of [[x0 + 30, 11, 15, 0], [x0 + 62, 15, 15, 1], [x0 + 95, 8, 15, 0], [x0 + 128, 5, 15, 1], [x1 - 40, 13, 15, 0], [x1 - 73, 17, 15, 0], [x1 - 106, 9, 15, 1], [x1 - 138, 6, 15, 0]]) s += coinStack(x, y + 5, n, q, !!silver);
  for (const [cx, w, n] of [[x0 + 196, 44, 20], [x1 - 196, 48, 24]]) for (let i = 0; i < n; i++) { const t = i / n, sp = w * (1 - t); s += coinTilt(cx + (r() - .5) * 2 * sp, y + 1 - t * 34 - r() * 4, 12, (r() - .5) * 60); }
  s += g(`translate(${x1 - 4},${y + 2})`, rct(-17, -7, 34, 7, GOLD, 2) + rct(-6, -46, 12, 40, '#f4ecd6', 2) + pth('M-6 -42 q-5 12 0 20 M6 -44 q5 8 1 18', 'none', 2.4, '#e2d6b4') + `<g class="flicker">${pth('M0 -46 C-9 -56 -3 -64 0 -74 C3 -64 9 -56 0 -46Z', '#ffcf5a', 1.8)}</g>` + circ(0, -60, 46, 'url(#glowWarm)', 0, 'none'));
  return s;
}

/* ---------- the bare mountain ---------- */
// The Northern Mountain as it is all through Part Four, but without the
// felled trees lying on its slope: from close up they can seem to stick out
// of someone standing in front of them. o.logs puts them back.
function bareMountain(cx, by, w, h, o = {}) {
  const m = northMountain(cx, by, w, h, CUTTING.later, Object.assign({ wash: true, track: true }, o));
  return o.logs ? m : m.replace(/<g transform="translate\([^"]*\) rotate\([^"]*\) scale\([^"]*\)"[^>]*><rect x="-20" y="-3"[^>]*\/><circle[^>]*\/><line[^>]*\/><\/g>/g, '');
}

/* ---------- roads and tracks ---------- */
// Points every so often along a smooth curve: [x, y, angle, how far along 0–1].
function alongCurve(pts, n) {
  const out = [], seg = pts.length - 1, at = i => pts[Math.max(0, Math.min(seg, i))];
  const pos = u => {
    const i = Math.min(seg - 1, Math.floor(u * seg)), t = u * seg - i, p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
    const b = (a, c, d, e) => { const c1 = c + (d - a) / 6, c2 = d - (e - c) / 6, m = 1 - t; return m * m * m * c + 3 * m * m * t * c1 + 3 * m * t * t * c2 + t * t * t * d; };
    return [b(p0[0], p1[0], p2[0], p3[0]), b(p0[1], p1[1], p2[1], p3[1])];
  };
  for (let k = 0; k <= n; k++) {
    const u = k / n, p = pos(u), q = pos(Math.min(1, u + .004)), q0 = pos(Math.max(0, u - .004));
    out.push([p[0], p[1], Math.atan2(q[1] - q0[1], q[0] - q0[0]), u]);
  }
  return out;
}
// One paw print, pointing along ang; k is its size and flat squashes it, as
// when it is seen lying on the ground.
function pawPrint(x, y, ang, k, flat, col) {
  return g(`translate(${f(x)},${f(y)}) scale(1,${flat}) rotate(${f(ang * 180 / Math.PI + 90)}) scale(${f(k * 10) / 10})`,
    ell(0, 2, 4, 3.4, col, 0, 'none') + circ(-4.2, -3.2, 1.7, col, 0, 'none') + circ(-1.4, -5.2, 1.7, col, 0, 'none') + circ(1.6, -5.2, 1.7, col, 0, 'none') + circ(4.3, -3.2, 1.7, col, 0, 'none'));
}
// Paw prints all along a curve. size(u) and gap(u) say how big they are and
// how far apart, u being how far along (0 to 1), so they can shrink away
// into the distance.
function pawTrail(pts, size, gap, flat = 1, col = '#a0612e') {
  const c = alongCurve(pts, 260); let next = 0, run = 0, side = 1, s = '';
  for (let i = 1; i < c.length; i++) {
    run += Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]);
    if (run < next) continue;
    const [x, y, a, u] = c[i], k = size(u);
    s += pawPrint(x - Math.sin(a) * side * k * 5, y + Math.cos(a) * side * k * 5 * flat, a, k, flat, col);
    side = -side; next = run + gap(u);
  }
  return s;
}

/* ---------- the map of the north ---------- */
// Grown from Part Three's “Two Roads North”. The bridge on the left, the
// bare mountain in the middle, and the road running east round its foot:
// the turnip farm, the windmill, the muddy field, and the old lord's house.
// All flat parchment, 600 × 500, the same every time.
//   o.coach: how far along the road the carriage is (0 at the bridge, 1 at
//            the house); a red dotted line shows the way it has come
//   o.boots: how far along Boots is; his paw prints run all the way there
const NORTH_ROAD = [[86, 364], [160, 378], [232, 392], [306, 398], [380, 390], [446, 366], [506, 322]];
const MINI = {
  farm: () => pth('M-26 0 L-26 -22 L-30 -22 L-12 -42 L16 -42 L30 -22 L26 -22 L26 0Z', '#efe0b8', 2, SEPIA) + pth('M-33 -20 L-13 -44 L17 -44 L33 -20Z', '#c9a04b', 2, SEPIA) + rct(-6, -16, 12, 16, '#7a4d2b', 1.6, SEPIA) + rct(10, -52, 8, 12, '#b9aa90', 1.6, SEPIA),
  turnip: () => pth('M0 -16 C13 -18 15 -3 4 3 L0 11 L-4 3 C-15 -3 -13 -18 0 -16Z', '#f7f1e6', 1.8, SEPIA) + pth('M-11 -9 C-9 -18 9 -18 11 -9 C6 -6 -6 -6 -11 -9Z', '#a35c9a', 0, 'none') + pth('M0 -16 C-2 -24 -10 -28 -13 -28 M0 -16 C0 -26 2 -30 4 -33 M0 -16 C3 -24 10 -26 14 -26', 'none', 3.4, '#5f8a3a', { 'stroke-linecap': 'round' }),
  mill: () => pth('M-15 0 L-10 -48 L10 -48 L15 0Z', '#b98f5e', 2, SEPIA) + pth('M-13 -46 Q0 -66 13 -46Z', '#6a5a4a', 2, SEPIA) + rct(-5, -14, 10, 14, '#4a3526', 1.4, SEPIA) + g('translate(0,-50) rotate(24)', [0, 90, 180, 270].map(a => g(`rotate(${a})`, ln(0, 0, 0, -36, SEPIA, 3) + rct(2, -35, 10, 26, '#f7efdb', 1.5, SEPIA))).join('')) + circ(0, -50, 3.6, SEPIA, 0, 'none'),
  field: () => pth('M-40 0 L-24 -30 L38 -30 L34 0Z', '#a8794a', 2, SEPIA) + pth('M-14 -30 C-8 -20 -22 -12 -16 0 M6 -30 C14 -20 2 -12 8 0 M24 -30 C30 -20 18 -10 24 0', 'none', 3.4, '#6e4824', { 'stroke-linecap': 'round' }),
  house: () => pth('M-38 0 L-38 -32 L38 -32 L38 0Z', '#e0cda2', 2, SEPIA) + pth('M-43 -30 L-27 -56 L27 -56 L43 -30Z', '#7f6a78', 2, SEPIA) + pth('M-28 -28 L-16 -50 L-4 -28Z M4 -28 L16 -50 L28 -28Z', '#e0cda2', 2, SEPIA) + rct(-6, -19, 12, 19, '#5a3a24', 1.6, SEPIA) + rct(-29, -20, 11, 11, '#8fb0c4', 1.4, SEPIA) + rct(18, -20, 11, 11, '#8fb0c4', 1.4, SEPIA) + rct(-2, -72, 8, 18, '#a89a88', 1.6, SEPIA)
};
function northMap(title, seed, o = {}) {
  let s = vigSheet(title, seed, 30);
  s += g('translate(306,286) scale(1.16)', miniMountain(0, 0, true));
  // the muddy creek, down off the bare slope and under the bridge
  const creek = 'M184 282 C170 306 112 316 100 352 C92 388 96 420 72 468';
  s += pth(creek, 'none', 15, '#5a5a44') + pth(creek, 'none', 11, '#949680');
  s += pth('M134 316 q4 -3 8 0 M92 400 q4 -3 8 0 M84 436 q4 -3 8 0', 'none', 1.4, '#dfe6e0', { 'stroke-linecap': 'round' });
  // the road: in from the west, over the bridge, round the mountain's foot
  const all = [[28, 374], [56, 364]].concat(NORTH_ROAD);
  s += pth(smooth(all), 'none', 15, SEPIA, { opacity: .55 }) + pth(smooth(all), 'none', 12, '#ecd6a2');
  const at = t => { const c = alongCurve(NORTH_ROAD, 200); return c[Math.round(t * 200)]; };
  s += g('translate(98,366) rotate(6)', rct(-17, -12, 34, 24, '#b0844f', 2, SEPIA) + ln(-8, -12, -8, 12, SEPIA, 1.2) + ln(1, -12, 1, 12, SEPIA, 1.2) + ln(10, -12, 10, 12, SEPIA, 1.2) + ln(-20, -13, 20, -13, SEPIA, 3) + ln(-20, 13, 20, 13, SEPIA, 3));
  // the places along it
  const place = (x, y, k, inner, lx, ly, label, anchor = 'middle') => g(`translate(${x},${y}) scale(${k})`, inner) + note(lx, ly, label, 24, anchor);
  s += place(226, 368, .92, MINI.farm() + g('translate(44,-6) scale(1.05)', MINI.turnip()), 232, 436, 'farm');
  s += place(322, 374, .98, MINI.mill(), 322, 442, 'windmill');
  s += place(424, 358, .92, MINI.field(), 430, 428, 'field');
  s += place(512, 306, 1, MINI.house(), 508, 222, 'old house');
  s += note(62, 336, 'bridge', 24, 'middle');
  s += g('translate(534,436)', compassRose(26));
  // Boots's paw prints, then the carriage's dotted line, then the two of them
  const upTo = t => { const c = alongCurve(NORTH_ROAD, 40).filter(p => p[3] <= t); return c.map(p => [p[0], p[1]]); };
  if (o.boots) {
    s += pawTrail(upTo(o.boots), () => 1, () => 13, 1, '#b4551e');
    if (o.showBoots !== false) { const [x, y] = at(o.boots); s += g(`translate(${f(x + 14)},${f(y + 5)}) scale(.36)`, bootsDash()); }
  }
  const went = [[28, 374], [56, 364]].concat(upTo(o.coach || .001));
  s += pth(smooth(went), 'none', 4, '#9e2b2f', { 'stroke-dasharray': '3 9', 'stroke-linecap': 'round' });
  const [cx, cy] = at(o.coach || 0);
  s += g(`translate(${f(cx)},${f(cy + 6)}) scale(.25)`, royalCoach());
  return s;
}

/* ---------- coming in close ---------- */
// The people are drawn with ink lines that look right at ordinary size. Seen
// from close up the lines would come out much too fat, so this thins every
// ink line in a drawing (k: how much) and leaves its arms, legs and ropes
// as thick as they were.
function fineLines(svg, k) {
  const pair = (m, a, d, w1, b, w2) => `${a}#${f(+w2 + (w1 - w2) * k)}${b}#${w2}"`;
  svg = svg.replace(/(<path d="([^"]*)" fill="none" stroke="[^"]*" stroke-width=")([\d.]+)("[^>]*\/><path d="\2" fill="none" stroke="[^"]*" stroke-width=")([\d.]+)"/g, pair);
  svg = svg.replace(/(<line (x1="[^"]*" y1="[^"]*" x2="[^"]*" y2="[^"]*") stroke="[^"]*" stroke-width=")([\d.]+)("[^>]*\/><line \2 stroke="[^"]*" stroke-width=")([\d.]+)"/g, pair);
  return svg.replace(/stroke-width="(#?)([\d.]+)"/g, (m, done, w) => `stroke-width="${done || +w > 4 ? w : Math.round(w * k * 100) / 100}"`);
}

/* =====================================================================
   THE WINDMILL · pages 8 to 12, at midday
   - the woodcutters (the same five on every page)
   - the mountain side round the mill, bleached and dusty
   - page 8, and the chain from the wind to the saw (pages 8 and 9)
   ===================================================================== */

/* ---------- the woodcutters ----------
   The biggest one does the talking, and shakes the prince's hand on page 11:
   a great barrel of a man with a ginger beard and rolled-up sleeves. With him
   are Part Three's two, a long thin one in a red neckerchief, and the
   youngest, whose cap is too big for him. */
const CUTTER_BIG = {
  H: 292, headR: 25, torso: .35, skin: '#e0ac82', hair: '#b5602a', hairStyle: 'short', beard: true, rolled: true, tum: true,
  shirt: '#8a4a34', vest: '#5a4a38', pants: '#4a5048', shoes: '#33261c',
  front: G => patch(G.tw * .55, G.waistY - G.H * .05, G.H * .05, G.H * .045, '#8a7a4a', -7) + rct(-G.tw * 1.28, G.waistY - G.H * .012, G.tw * 2.56, G.H * .036, '#3a2a1e', 1.6) + rct(-G.H * .02, G.waistY - G.H * .016, G.H * .04, G.H * .044, '#b8a070', 1.4)
};
const CUTTER_THIN = {
  H: 288, headR: 20, torso: .33, skin: '#e8bd96', hair: '#3a2c20', hairStyle: 'bald', rolled: true,
  shirt: '#c9bd98', vest: '#6a6248', pants: '#54483c', shoes: '#33261c',
  front: G => pth(`M${f(-G.shW * .46)} ${f(G.shY - G.H * .012)} Q0 ${f(G.shY + G.H * .03)} ${f(G.shW * .46)} ${f(G.shY - G.H * .012)} L${f(G.shW * .1)} ${f(G.shY + G.H * .09)} L0 ${f(G.shY + G.H * .04)}Z`, '#b5392f', 1.8)
};
const CUTTER_YOUNG = {
  H: 226, headR: 23, torso: .31, skin: '#efc6a0', hair: '#8a5a32', hairStyle: 'tousled', rolled: true, hat: 'cap', hatCol: '#6a5a3a',
  shirt: '#7a8a5a', vest: '#4f4638', pants: '#6a5a48', shoes: '#33261c'
};
const CUTTERS4 = [CUTTER_BIG, WOODCUTTER, CUTTER_THIN, WOODCUTTER2, CUTTER_YOUNG];

/* ---------- mud, and the water's way down it ----------
   A channel the rain has cut: it follows the points, from w0 wide at the top
   to w1 at the bottom, with a little brown water still lying in it. */
const MUD4 = { far: '#a57f50', near: '#805a35', dark: '#5f4126', edge: '#4a2f1a', wet: '#94795a', shine: '#e6dcc2' };
// Seeds, lying here and there: [x, y] each, k: their size.
function seeds4(list, k = 1) {
  return pth(list.map(([x, y]) => `M${f(x - 4.2 * k)} ${f(y)} q${f(4.2 * k)} ${f(-4.6 * k)} ${f(8.4 * k)} 0 q${f(-4.2 * k)} ${f(4.6 * k)} ${f(-8.4 * k)} 0Z`).join(''), '#f4d98c', 1.4 * Math.min(1, k), '#8a5e22');
}

/* =====================================================================
   THE MUDDY FIELD · page 16, the swales catch the rain
   ===================================================================== */

/* ---------- the field with its swales ----------
   The hillside seen from high up. Five long ditches run right across it,
   following the hill, each with its bank on the downhill side.
   SWALES4: [how far down the picture, how much the hill bulges, how wide]. */
const SWALES4 = [[286, 34, 13], [358, 42, 18], [448, 50, 24], [562, 58, 31], [706, 66, 40]];
function swaleLine4(j, dy = 0) {
  const [y0, b] = SWALES4[j], pts = [];
  for (let x = -40; x <= 1240; x += 64) pts.push([x, y0 + dy - b * Math.sin(Math.max(0, Math.min(1, (x + 40) / 1280)) * Math.PI) + (4 + j * 1.6) * Math.sin(x / (120 + j * 14) + j * 1.9)]);
  return pts;
}
// The middle of swale j, at x.
function swaleAt4(j, x) {
  const [y0, b] = SWALES4[j];
  return y0 - b * Math.sin(Math.max(0, Math.min(1, (x + 40) / 1280)) * Math.PI) + (4 + j * 1.6) * Math.sin(x / (120 + j * 14) + j * 1.9);
}
// o.full: the ditches brimming with silver water; o.rows: neat rows sown on
// the ground between them; o.from: where the rows start on the ground
// below the fourth swale, if something is standing at its left-hand end.
function swaleField4(o = {}) {
  let s = '';
  for (let j = 0; j < SWALES4.length; j++) {
    const w = SWALES4[j][2], mid = smooth(swaleLine4(j)), bank = smooth(swaleLine4(j, w * 1.02));
    // the damp soil below, where the water is soaking in
    if (o.full) s += pth(smooth(swaleLine4(j, w * 1.9)), 'none', w * 1.9, '#5f4128', { opacity: .5 });
    // the bank, the ditch, and the water in it
    s += pth(bank, 'none', w * 1.12 + 5, MUD4.edge) + pth(bank, 'none', w * 1.12, '#b98f5e') + pth(smooth(swaleLine4(j, w * .84)), 'none', w * .26, '#d0a975');
    s += pth(mid, 'none', w + 5, MUD4.edge) + pth(mid, 'none', w, o.full ? '#8fb1c6' : MUD4.dark);
    if (o.full) s += pth(smooth(swaleLine4(j, -w * .06)), 'none', w * .64, '#c9dde8') + pth(smooth(swaleLine4(j, -w * .14)), 'none', w * .2, '#f4fafc', { 'stroke-dasharray': `${f(w * 4.4)} ${f(w * 1.6)} ${f(w * 1.8)} ${f(w * 2.4)}` });
    if (o.rows && j < SWALES4.length) {
      const gap = (j + 1 < SWALES4.length ? SWALES4[j + 1][0] : 860) - SWALES4[j][0], n = j < 2 ? 1 : 2;
      for (let q = 0; q < n; q++) {
        const dy = w * 1.75 + (gap - w * 2.6) * (q + .8) / (n + .5), line = swaleLine4(j, dy);
        s += pth(smooth(line), 'none', 3 + j, '#6b4728', { opacity: .75 });
        const dots = []; for (let x = Math.max(20 + j * 9 + q * 13, o.from && j === 3 ? o.from : 0); x < 1200; x += 30 + j * 9) dots.push([x, swaleAt4(j, x) + dy - 1]);
        s += seeds4(dots, .62 + j * .2);
      }
    }
  }
  return s;
}
// A golden chain, link by link, along a list of points.
function goldChain4(pts, k = 1) {
  let s = '', i = 0;
  for (let j = 1; j < pts.length; j++) {
    const [x0, y0] = pts[j - 1], [x1, y1] = pts[j], d = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(d / (13 * k))), a = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI;
    for (let m = 0; m < n; m++, i++) {
      const t = (m + .5) / n;
      s += g(`translate(${f(x0 + (x1 - x0) * t)},${f(y0 + (y1 - y0) * t)}) rotate(${f(a)}) scale(${k})`, i % 2 ? rct(-9, -2.6, 18, 5.2, '#f0c94e', 1.6, '#7a5a12', { rx: 2.6 }) : ell(0, 0, 9, 6, 'none', 5.4, '#7a5a12') + ell(0, 0, 9, 6, 'none', 2.8, '#f0c94e'));
    }
  }
  return s;
}
