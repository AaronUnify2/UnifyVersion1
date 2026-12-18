/* =====================================================================
   BORROWED FROM PART FOUR: a copy, made by tools/borrow.mjs from
   part-4.html at commit 7660a3d, on 2026-12-18.
   Do not edit it here: Part Four is where these are drawn. To change what
   is taken, edit borrow.json and run: node tools/borrow.mjs part-4.html
   Asked for:
     bareMountain, manorHouse, manorGate, windmillMill, cuttersTent,
     CUTTERS4, CUTTER_BIG, CUTTER_THIN, CUTTER_YOUNG, ROBBER_TALL_BARE,
     ROBBER_SHORT_BARE, FIELD_FARMER, FIELD_WIFE, FIELD_GIRL, FIELD_BOY,
     spade, swaleField4, rainyMountain4, p4Vig14, northMap,
     princeTurned4, princeBack4, fineLines, bankBush4, TURNIP_FARMER,
     sleepyDog, turnipRow, turnipCottage, henHouse, farmHedge
   Taken with them:
     HEN_USES, TURNIP_P, TURNIP_W, COTTAGE4, turnipPlant, LEAF_G,
     turnipLeaf, turnipHole, stripyCap, EYE_USES, pawTrail, pawPrint,
     alongCurve, MINI, NORTH_ROAD, seeds4, rainDrop4, rainCloud4,
     swaleAt4, SWALES4, MUD4, swaleLine4, headscarf, feltHat, combOver,
     millSails, TIMBER4, millSail, MILL4, MILL_USES, millSaw,
     keepOutSign, longLog, LORD_GREEN, manorIvy, owlBadge, manorGable,
     MANOR, manorWindow, MANOR_USES, manorChimney
   Note: styled as Part Three styles them, not as in part-4.html:
     .flap, .creak, .beam, .pouring
   want: {"bareMountain":"bareMountain","manorHouse":"manorHouse","manorGate":"manorGate","windmillMill":"windmillMill","cuttersTent":"cuttersTent","CUTTERS4":"CUTTERS4","CUTTER_BIG":"CUTTER_BIG","CUTTER_THIN":"CUTTER_THIN","CUTTER_YOUNG":"CUTTER_YOUNG","ROBBER_TALL_BARE":"ROBBER_TALL_BARE","ROBBER_SHORT_BARE":"ROBBER_SHORT_BARE","FIELD_FARMER":"FIELD_FARMER","FIELD_WIFE":"FIELD_WIFE","FIELD_GIRL":"FIELD_GIRL","FIELD_BOY":"FIELD_BOY","spade":"spade","swaleField4":"swaleField4","rainyMountain4":"rainyMountain4","p4Vig14":"p4Vig14","northMap":"northMap","princeTurned4":"princeTurned4","princeBack4":"princeBack4","fineLines":"fineLines","bankBush4":"bankBush4","TURNIP_FARMER":"TURNIP_FARMER","sleepyDog":"sleepyDog","turnipRow":"turnipRow","turnipCottage":"turnipCottage","henHouse":"henHouse","farmHedge":"farmHedge"}
   ===================================================================== */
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

// The woodcutters' camp beside the mill: a canvas tent, its flap tied back.
// Its middle at 0,0, about 150 wide.
function cuttersTent() {
  let s = ell(0, 3, 92, 9, 'rgba(40,40,20,.18)', 0, 'none');
  s += pth('M-84 2 C-56 -30 -26 -76 -6 -116 L8 -116 C28 -76 58 -30 88 2Z', '#d8c9a4', 3) + pth('M8 -116 C28 -76 58 -30 88 2 L34 2 C28 -40 16 -82 8 -116Z', '#b9a77e', 0, 'none');
  s += pth('M-32 2 C-22 -40 -8 -78 1 -104 C10 -78 24 -40 32 2Z', '#4a3a2c', 2.6) + pth('M-32 2 C-22 -40 -8 -78 1 -104 C-4 -70 -14 -44 -24 -34 C-20 -22 -28 -8 -32 2Z', '#efe3c6', 2.4);
  s += pth('M-84 2 C-56 -30 -26 -76 -6 -116 L8 -116 C28 -76 58 -30 88 2Z', 'none', 3) + g('translate(56,-22) rotate(22)', rct(-10, -9, 20, 18, '#b08a5a', 1.5) + rct(-7, -6, 14, 12, 'none', 1, SEPIA, { 'stroke-dasharray': '2.5 2.5' }));
  s += ln(0, -118, 4, -128, INK, 4) + ln(-82, 2, -102, 8, '#8a7a5a', 2) + ln(86, 2, 106, 8, '#8a7a5a', 2);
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

/* =====================================================================
   THE TURNIP FARM · pages 2 to 7
   Everything here is drawn once and stands in the same place on every page:
   the cottage on the left, the henhouse beside it, a hedge with the road
   behind it, and the turnip patch in front.
   - turnips: pulled up, growing, and seen from above
   - the cottage, the henhouse, the hedge and the patch
   - the robbers creeping on tiptoe, with their arms full
   - page 2
   ===================================================================== */

/* ---------- turnips ---------- */
const TURNIP_P = '#9c4f92', TURNIP_W = '#f8f2e4';
// One turnip leaf, its foot at 0,0, growing straight up, about 56 long.
function turnipLeaf(col, rib = '#dfe8b8') {
  return pth('M-1.6 0 C-3 -8 -3 -14 -3 -18 C-8 -17 -11 -21 -9 -25 C-15 -27 -16 -35 -11 -38 C-13 -46 -6 -55 0 -58 C6 -55 13 -46 11 -38 C16 -35 15 -27 9 -25 C11 -21 8 -17 3 -18 C3 -14 3 -8 1.6 0Z', col, 1.8) + pth('M0 -2 C1 -20 0 -36 0 -50 M0 -28 l-6 -5 M0 -28 l6 -5 M0 -38 l-6 -5 M0 -38 l6 -5', 'none', 1.3, rib);
}
const LEAF_G = ['#4f8a3c', '#62a046', '#78b254', '#57923f', '#6ca84c'];
// A turnip growing: its purple shoulders above the soil, the ground at 0.
function turnipPlant(seed) {
  const r = rng(seed), lean = (r() - .5) * 8;
  let s = ell(0, 1, 27, 7, '#5d3d22', 0, 'none');
  const fan = [[-58, .74, 3], [56, .76, 0], [-36, .94, 1], [34, .92, 4], [-12, 1.06, 2], [13, 1.0, 0]];
  for (const [a, k, c] of fan) s += g(`translate(${f(a * .05)},-15) rotate(${f(a + lean + (r() - .5) * 10)}) scale(${f((k + (r() - .5) * .14) * 100) / 100})`, turnipLeaf(LEAF_G[(c + Math.floor(r() * 2)) % 5]));
  s += pth('M-20 2 C-24 -12 -12 -19 0 -18 C12 -19 24 -12 20 2 Q0 8 -20 2Z', TURNIP_W, 2.2) + pth('M-21 -3 C-22 -14 -12 -19 0 -18 C12 -19 22 -14 21 -3 C14 0 10 -4 4 -2 C-2 1 -8 -4 -21 -3Z', TURNIP_P, 0, 'none');
  s += pth('M-20 2 C-24 -12 -12 -19 0 -18 C12 -19 24 -12 20 2', 'none', 2.2) + pth('M-13 -10 q4 -4 9 -4', 'none', 2.2, 'rgba(255,255,255,.55)', { 'stroke-linecap': 'round' });
  return s + pth('M-28 3 q7 -5 13 0 t13 0 t13 0 t15 0 L24 8 L-24 8Z', '#7a5230', 0, 'none');
}
// Where a turnip was: a hole, with the soil thrown up round it.
function turnipHole() {
  return pth('M-30 4 C-28 -5 -12 -8 0 -7 C14 -8 28 -4 30 4 C20 9 -20 9 -30 4Z', '#8f6238', 1.6, '#4f331c') + ell(0, 0, 18, 4.6, '#3d2614', 0, 'none') + circ(-34, 5, 3, '#8f6238', 1, '#4f331c') + circ(36, 3, 2.4, '#8f6238', 1, '#4f331c');
}

/* ---------- the farm, piece by piece ---------- */
// The turnip farmer's cottage: low and whitewashed, its straw roof patched
// and pulled down over its eyes, with a round-topped green door and a
// crooked chimney. Its middle at 0 and the ground at 0; about 270 wide and
// 230 high. o.smoke: smoke from the chimney; o.lit: a light in the window.
const COTTAGE4 = { w: 112, wall: 92, ridge: 196 };
function turnipCottage(o = {}) {
  const W = COTTAGE4.w, H = COTTAGE4.wall;
  let s = '';
  if (o.smoke !== false) s += `<g class="smoke4">${pth('M62 -236 C50 -256 80 -270 66 -294 C54 -314 84 -328 72 -352', 'none', 10, 'rgba(240,238,232,.8)', { 'stroke-linecap': 'round' })}</g>`;
  s += pth('M44 -150 L48 -226 L78 -224 L80 -140Z', '#b9ad98', 2.6) + pth('M43 -226 L82 -223 L81 -234 L44 -237Z', '#9d917d', 2.2) + pth('M47 -204 h30 M46 -184 h32 M60 -204 v20 M54 -226 v22', 'none', 1.2, '#857a68');
  s += rct(-W, -H, W * 2, H, '#f3ead6', 2.8);
  // the stones showing through where the whitewash has worn away
  for (const [x, y] of [[-104, -18], [-78, -12], [74, -14], [98, -22], [-98, -72], [90, -74]]) s += rct(x - 11, y - 7, 24, 12, '#d6c8ab', 1.2, '#a8987a', { rx: 4 });
  s += pth(`M${-W} -8 Q0 -3 ${W} -8 L${W} 0 L${-W} 0Z`, '#8f9a5c', 0, 'none');
  // the door, its top half open, and the window with turnip-purple shutters
  s += pth('M-52 0 L-52 -60 Q-30 -88 -8 -60 L-8 0Z', '#6b4a2e', 2.4) + pth('M-47 0 L-47 -58 Q-30 -80 -13 -58 L-13 0Z', '#2f2018', 2) + rct(-47, -34, 34, 34, '#5b7f4a', 2) + ln(-36, -34, -36, 0, '#3f5c34', 1.4) + ln(-25, -34, -25, 0, '#3f5c34', 1.4) + circ(-18, -18, 2.4, GOLD, 1);
  s += rct(-60, -3, 60, 8, '#a9a08e', 2, INK, { rx: 3 });
  s += rct(34, -66, 40, 36, o.lit ? 'url(#winLight)' : '#56708c', 2.4) + ln(54, -66, 54, -30, INK, 2.2) + ln(34, -48, 74, -48, INK, 2.2) + (o.lit ? '' : pth('M39 -36 L50 -62', 'none', 2, 'rgba(255,255,255,.45)'));
  for (const x of [18, 76]) s += rct(x, -68, 14, 40, TURNIP_P, 2) + ln(x + 4, -58, x + 10, -58, '#6f3468', 1.4) + ln(x + 4, -40, x + 10, -40, '#6f3468', 1.4);
  // the roof: old straw, sagging a little in the middle, with two patches
  const roof = `M${-W - 24} -80 C${-W + 6} -128 -84 -180 -66 -${COTTAGE4.ridge} Q0 -184 64 -${COTTAGE4.ridge - 2} C86 -178 ${W - 4} -128 ${W + 24} -80 Q${W * .5} -94 0 -86 Q${-W * .5} -94 ${-W - 24} -80Z`;
  s += pth(roof, '#cfa957', 3);
  let straw = '';
  for (let i = 1; i < 16; i++) { const t = i / 16; straw += `M${f(-62 + t * 124)} -188 Q${f(-92 + t * 184)} -140 ${f(-W - 16 + t * (W * 2 + 32))} -90 `; }
  s += pth(straw, 'none', 1.3, '#a17f38') + pth('M-68 -194 Q0 -182 66 -193 L72 -180 Q0 -168 -74 -180Z', '#b48f43', 2.2) + pth('M-58 -186 l8 8 l8 -8 l8 9 l8 -8 l8 8 l8 -8 l8 8 l8 -8 l8 8 l8 -9 l8 8 l8 -8 l8 8', 'none', 1.4, '#7d5f28');
  s += g('translate(-62,-124) rotate(-10)', rct(-17, -13, 34, 26, '#e3c678', 1.6) + pth('M-10 -13 v26 M-2 -13 v26 M6 -13 v26', 'none', 1, '#a17f38')) + g('translate(88,-112) rotate(16)', rct(-12, -10, 24, 20, '#e3c678', 1.6) + pth('M-5 -10 v20 M3 -10 v20', 'none', 1, '#a17f38'));
  s += pth(`M${-W - 24} -80 Q${-W * .5} -94 0 -86 Q${W * .5} -94 ${W + 24} -80`, 'none', 7, '#b48f43') + pth(`M${-W - 24} -77 Q${-W * .5} -90 0 -82 Q${W * .5} -90 ${W + 24} -77`, 'none', 2.2);
  return s;
}
// The henhouse: a wooden box on legs with a little ramp. Ground at 0, its
// middle at 0; about 110 wide and 104 high.
function henHouse(o = {}) {
  let s = ell(4, 2, 62, 7, 'rgba(48,56,104,.15)', 0, 'none');
  for (const x of [-38, 38]) s += timber(x - 4, -30, 8, 30, '#6e4c2c');
  s += rct(-48, -76, 96, 48, '#a9794a', 2.6);
  for (let x = -36; x < 48; x += 12) s += ln(x, -75, x, -29, SEPIA, 1.1, { opacity: .6 });
  s += pth('M-58 -70 L-6 -104 L58 -72 L54 -64 L-6 -93 L-54 -62Z', '#8d4a36', 2.4) + pth('M-50 -66 L-6 -96 L50 -68 L48 -60 L-48 -60Z', '#a9794a', 0, 'none') + pth('M-24 -80 V-62 M-12 -88 V-62 M0 -88 V-62 M12 -84 V-62 M24 -78 V-62', 'none', 1.1, SEPIA, { opacity: .6 }) + pth('M-58 -70 L-6 -104 L58 -72 L54 -64 L-6 -93 L-54 -62Z', '#8d4a36', 2.4);
  s += pth('M-20 -29 L-20 -52 Q-8 -66 4 -52 L4 -29Z', '#3a261a', 2) + (o.hen === false ? '' : `<clipPath id="hh${++HEN_USES}"><path d="M-20 -29 L-20 -52 Q-8 -66 4 -52 L4 -29Z"/></clipPath><g clip-path="url(#hh${HEN_USES})">${hen(-11, -29, .74, false)}</g>`);
  s += rct(20, -58, 18, 14, '#3a261a', 1.8) + ln(29, -58, 29, -44, '#a9794a', 2);
  s += pth('M-20 -29 L2 -29 L-30 2 L-54 2Z', '#b98a55', 2.2) + pth('M-23 -22 L-3 -22 M-32 -13 L-13 -13 M-41 -5 L-22 -5', 'none', 2.2, '#7a5630');
  return s;
}
let HEN_USES = 0;
// The hedge along the road: hawthorn, turning for autumn, with red berries.
function farmHedge(x0, x1, gy, h, seed) {
  const r = rng(seed), bl = [];
  for (let x = x0; x <= x1; x += h * .3) bl.push([x + (r() - .5) * 6, gy - h * (.62 + r() * .16), h * (.28 + r() * .08)], [x + h * .12, gy - h * (.3 + r() * .08), h * (.3 + r() * .06)]);
  bl.sort((a, b) => a[1] - b[1]);
  const id = 'hdg' + seed; let s = `<clipPath id="${id}"><rect x="${f(x0 - h)}" y="${f(gy - h * 2)}" width="${f(x1 - x0 + h * 2)}" height="${f(h * 2)}"/></clipPath><g clip-path="url(#${id})">`;
  for (const [x, y, q] of bl) s += circ(x, y, q + 2.6, INK, 0, 'none');
  s += rct(x0, gy - h * .4, x1 - x0, h * .4, '#4c6e34', 0, 'none');
  bl.forEach(([x, y, q], i) => { const c = i % 7 === 3 ? ['#a8652c', '#c98a3a'] : i % 5 === 1 ? ['#6f7a30', '#97a046'] : ['#4c6e34', '#6f9447']; s += circ(x, y, q, c[0], 0, 'none') + circ(x - q * .25, y - q * .28, q * .5, c[1], 0, 'none'); });
  for (const [x, y, q] of bl) { const a = r() * 6.3; if (r() < .55) s += circ(x + Math.cos(a) * q * .5, y + Math.sin(a) * q * .5, h * .035 + 1.2, '#c4302b', .8, '#6e1c1e'); s += pth(`M${f(x - 4)} ${f(y + q * .3)} q4 4 8 0`, 'none', 1.4, '#334d24'); }
  return s + '</g>';
}
// The turnip patch: ridges of dark soil running across, nearer and bigger
// towards us, with turnips growing along them. rows: [ground, size, seed,
// [the places along the row that have been robbed]], x from x0 to x1.
function turnipRow(y, k, seed, gone = [], x0 = -20, x1 = 1220) {
  const step = 66 * k, r = rng(seed); let s = '', n = Math.ceil((x1 - x0) / step);
  // the ridge, lit along its top
  let top = `M${f(x0)} ${f(y + 3 * k)}`;
  for (let i = 0; i < n; i++) top += ` q${f(step * .5)} ${f(-9 * k)} ${f(step)} 0`;
  s += pth(top + ` L${f(x1 + step)} ${f(y + 24 * k)} L${f(x0)} ${f(y + 24 * k)}Z`, '#8a5c34', 1.6, '#5a3a20') + pth(top, 'none', 3 * k, '#a87a4a', { transform: `translate(0,${f(4 * k)})` });
  for (let i = 0; i < n; i++) {
    const x = x0 + step * (i + .5) + (r() - .5) * step * .14;
    s += g(`translate(${f(x)},${f(y)}) scale(${k})`, gone.includes(i) ? turnipHole() : turnipPlant(seed * 31 + i));
  }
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

/* =====================================================================
   THE WINDMILL · page 10, half the mountain
   ===================================================================== */

/* ---------- the prince from behind ----------
   Standing with his back to us in his crimson cape, his head turned to the
   right far enough to see his cheek, one eye and the end of his nose. arms:
   { L: [elbow, hand], R: [elbow, hand] }, in his own units. Feet at 0,0. */
function princeBack4(arms) {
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
  hd += ell(r * .74, cy + r * .02, r * .13, r * .16, '#fff', 1.4) + ell(r * .8, cy + r * .02, r * .075, r * .11, INK, 0, 'none') + pth(`M${X(.58)} ${Y(-.3)} Q${X(.74)} ${Y(-.42)} ${X(.88)} ${Y(-.27)}`, 'none', 1.8) + pth(`M${X(.66)} ${Y(.6)} Q${X(.78)} ${Y(.52)} ${X(.9)} ${Y(.55)}`, 'none', 1.8);
  hd += pth(`M${X(.94)} ${Y(-.34)} L${X(.76)} ${Y(-.5)} L${X(.62)} ${Y(-.28)} L${X(.5)} ${Y(-.46)} L${X(.42)} ${Y(.06)} L${X(.26)} ${Y(-.06)} C${X(.1)} ${Y(.1)} ${X(.14)} ${Y(.5)} ${X(.2)} ${Y(.62)} L${X(.06)} ${Y(.82)} L${X(-.06)} ${Y(.7)} L${X(-.22)} ${Y(.98)} L${X(-.36)} ${Y(.78)} L${X(-.56)} ${Y(.96)} L${X(-.66)} ${Y(.66)} L${X(-.92)} ${Y(.62)} C${X(-1.26)} ${Y(-.1)} ${X(-1.1)} ${Y(-1.04)} ${X(-.34)} ${Y(-1.24)} L${X(-.2)} ${Y(-1.36)} L${X(-.04)} ${Y(-1.25)} C${X(.5)} ${Y(-1.28)} ${X(1.02)} ${Y(-.9)} ${X(.94)} ${Y(-.34)}Z`, sp.hair, 2.5);
  hd += pth(`M${X(-.62)} ${Y(-.7)} q${X(.3)} ${f(-r * .34)} ${X(.7)} ${f(-r * .26)} M${X(-.78)} ${Y(-.1)} q${X(.04)} ${f(r * .3)} ${X(.2)} ${f(r * .5)} M${X(-.3)} ${Y(-.2)} q${X(-.04)} ${f(r * .34)} ${X(.08)} ${f(r * .6)} M${X(.1)} ${Y(-.86)} q${X(.3)} ${f(r * .06)} ${X(.44)} ${f(r * .3)}`, 'none', 1.5, '#5a3418');
  hd += ell(r * .3, cy + r * .2, r * .16, r * .22, sp.skin, 2) + pth(`M${X(.27)} ${Y(.12)} q${X(.1)} ${f(r * .06)} ${X(.03)} ${f(r * .18)}`, 'none', 1.3, 'rgba(120,60,30,.7)');
  return s + hd;
}
// The rain cloud, w wide, its middle at (x, y). dark: 0 grey, 1 nearly black.
function rainCloud4(x, y, w, dark = 0) {
  const body = dark > .5 ? '#5b626e' : '#868d99', lit = dark > .5 ? '#737b88' : '#a6acb6', edge = dark > .5 ? '#3c424d' : '#5f6672';
  const blobs = [[-.4, .06, .13], [-.27, -.04, .17], [-.08, -.13, .21], [.14, -.1, .19], [.31, -.01, .15], [.42, .07, .11], [.02, .05, .2], [-.18, .08, .15], [.2, .08, .16]];
  let a = '', b = '', c = '';
  for (const [u, v, r] of blobs) { a += circ(x + u * w, y + v * w, r * w + 3.2, edge, 0, 'none'); b += circ(x + u * w, y + v * w, r * w, body, 0, 'none'); }
  for (const [u, v, r] of [[-.28, -.08, .11], [-.09, -.19, .13], [.13, -.15, .11], [.3, -.05, .08]]) c += circ(x + u * w, y + v * w, r * w, lit, 0, 'none');
  const curl = (u, v, k) => `M${f(x + u * w)} ${f(y + v * w)} q${f(w * .05 * k)} ${f(-w * .07 * k)} ${f(w * .11 * k)} 0`;
  return a + b + c + pth(curl(-.34, .06, 1) + curl(-.12, .02, 1.2) + curl(.12, .05, 1.1) + curl(.3, .08, .8), 'none', 2.4, edge, { opacity: .7 });
}

/* ---------- mud, and the water's way down it ----------
   A channel the rain has cut: it follows the points, from w0 wide at the top
   to w1 at the bottom, with a little brown water still lying in it. */
const MUD4 = { far: '#a57f50', near: '#805a35', dark: '#5f4126', edge: '#4a2f1a', wet: '#94795a', shine: '#e6dcc2' };
// Seeds, lying here and there: [x, y] each, k: their size.
function seeds4(list, k = 1) {
  return pth(list.map(([x, y]) => `M${f(x - 4.2 * k)} ${f(y)} q${f(4.2 * k)} ${f(-4.6 * k)} ${f(8.4 * k)} 0 q${f(-4.2 * k)} ${f(4.6 * k)} ${f(-8.4 * k)} 0Z`).join(''), '#f4d98c', 1.4 * Math.min(1, k), '#8a5e22');
}

// Page 14, beside the words: two mountains in the rain. Where there are trees
// the rain soaks in (dashed blue arrows, going down into the ground, as in
// Part One); where there are none it all rushes off (one solid band, carrying
// the soil and the seeds away with it). Part Six uses this one again.
function rainDrop4(x, y) {
  return ln(x, y - 32, x, y - 18, '#4a6f8e', 2, { opacity: .6 }) + g(`translate(${x},${y}) scale(1.6)`, pth('M0 -8 C4 -2 5 2 0 6 C-5 2 -4 -2 0 -8Z', '#9cc3e0', 1.2, '#4a6f8e'));
}
function rainyMountain4(x, trees) {
  // its middle at x, 208 wide, its foot at y = 400
  const gy = 400, h = u => 400 - 196 * Math.cos(Math.min(1, Math.abs(u) / 104) * Math.PI / 2) ** 1.25, side = trees ? 0 : 1;
  let d = `M${x - 104} ${gy}`; for (let u = -104; u <= 104; u += 4) d += ` L${x + u} ${f(h(u))}`;
  let s = rainCloud4(x, 138, 140, 1) + [[-84, 232], [-48, 204], [50, 202], [86, 230]].map(([u, y]) => rainDrop4(x + u, y)).join('');
  s += pth(d + 'Z', '#dcc095', 2.2, SEPIA) + hatchFill(d + 'Z', 'crossHatch', .16);
  s += pth(`M${x - 30} ${f(h(-30))} Q${x} 186 ${x + 30} ${f(h(30))} L${x + 18} ${f(h(18) + 22)} L${x + 6} ${f(h(6) + 12)} L${x - 8} ${f(h(8) + 24)} L${x - 18} ${f(h(18) + 12)}Z`, '#f2f3f8', 1.6, '#4a5276');
  if (trees) {
    for (const u of [-38, 38, -60, 60, -80, 80, -98, 98]) s += fir(x + u, h(u) + 3, 46 + (Math.abs(u) % 3) * 4);
    const seep = (u, v, l) => { const a = h(u) + 12; return pth(`M${x + u} ${f(a)} Q${x + (u + v) / 2 + 4} ${f(a + l * .5)} ${x + v} ${f(a + l)}`, 'none', 4, '#4a6f8e', { 'stroke-dasharray': '9 5' }) + pth(`M${x + v - 9} ${f(a + l - 9)} L${x + v} ${f(a + l + 3)} L${x + v + 9} ${f(a + l - 9)}`, 'none', 4, '#4a6f8e'); };
    s += seep(-62, -54, 46) + seep(-28, -20, 74) + seep(28, 20, 74) + seep(62, 54, 46);
  } else {
    for (const k of [-1, 1]) {
      let p = ''; for (let u = 20; u <= 98; u += 6) p += `${p ? ' L' : 'M'}${x + k * u} ${f(h(u) - 6)}`;
      const end = `${p} Q${x + k * 106} ${gy - 7} ${x + k * 112} ${gy - 4}`;
      s += pth(end, 'none', 15, '#4a6f8e', { 'stroke-linejoin': 'round' }) + pth(end, 'none', 10.6, '#9cc3e0', { 'stroke-linejoin': 'round' });
      s += pth(`M${x + k * 102} ${gy - 22} L${x + k * 128} ${gy + 2} L${x + k * 94} ${gy + 8}Z`, '#9cc3e0', 2.2, '#4a6f8e');
      for (const u of [34, 56, 76, 90]) s += circ(x + k * u, h(u) - 7, 3.6, '#7a5230', 1.2, SEPIA);
      s += seeds4([[x + k * 41, h(41) - 5], [x + k * 63, h(63) - 6], [x + k * 84, h(84) - 6]], 1.1);
      // the stumps, with the water pouring round them
      for (const u of [48, 70]) s += stump(x + k * u, h(u) + 1, 12);
    }
  }
  return s;
}
function p4Vig14() {
  let s = vigSheet('Two Mountains in the Rain', 414, 30);
  s += ln(300, 104, 300, 466, SEPIA, 1.6, { 'stroke-dasharray': '7 7', opacity: .6 }) + ln(34, 400, 290, 400, SEPIA, 2.2) + ln(310, 400, 566, 400, SEPIA, 2.2);
  s += rainyMountain4(162, true) + rainyMountain4(438, false);
  s += note(162, 434, 'with trees,', 25, 'middle') + note(162, 462, 'the rain soaks in', 25, 'middle') + note(438, 434, 'with no trees,', 25, 'middle') + note(438, 462, 'it all rushes off', 25, 'middle');
  return s;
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

/* =====================================================================
   THE MUDDY FIELD · page 17, bushes on the banks
   ===================================================================== */

/* ---------- a bush for the bank ----------
   Round and leafy, with red berries, its foot at 0,0 and about 100 tall.
   o.ball: its roots wrapped up in sacking, ready to be planted; o.seed. */
function bankBush4(o = {}) {
  const r = rng(o.seed || 7), blobs = [[-30, -34, 22], [28, -32, 23], [-18, -60, 22], [18, -62, 23], [0, -40, 26], [0, -80, 18]];
  let s = limb('M0 2 L-2 -26', 7, '#7a5230') + limb('M0 -10 L-18 -34 M0 -10 L18 -34', 5, '#7a5230');
  for (const [x, y, q] of blobs) s += circ(x, y, q + 2.6, INK, 0, 'none');
  for (const [x, y, q] of blobs) s += circ(x, y, q, '#5f9440', 0, 'none') + circ(x - q * .24, y - q * .26, q * .6, '#86b956', 0, 'none');
  let leaves = '';
  for (let i = 0; i < 12; i++) { const a = r() * 6.28, d = 8 + r() * 30; leaves += `M${f(Math.cos(a) * d - 5)} ${f(-50 + Math.sin(a) * d * .9)} q5 5 10 0`; }
  s += pth(leaves, 'none', 2, '#39632a');
  for (let i = 0; i < 9; i++) { const a = i * .74 + r(), d = 14 + r() * 24; s += circ(Math.cos(a) * d, -50 + Math.sin(a) * d * .95, 3.8, '#c8392f', 1.2); }
  if (o.ball) s += pth('M-24 0 C-30 22 -18 34 0 34 C18 34 30 22 24 0 Q0 -8 -24 0Z', '#c9a871', 2.4) + pth('M-22 2 Q0 10 22 2', 'none', 3.4, '#8a6a3a') + pth('M-14 12 h7 M2 18 h8 M-8 24 h7 M10 10 h6', 'none', 1.5, '#8a6a3a');
  return s;
}

/* ---------- page 18 ---------- */
// The prince's head, turned right away to the window: the same as from
// behind, on page 10, put on his shoulders as he sits.
function princeTurned4(seatH, arms) {
  const sp = PRINCE, face = { eyes: 'open', mouth: 'smile' }, r = sp.headR, cy = -sp.H + r * 1.15;
  const plain = seated(sp, { arms, face }, seatH), usual = head(sp, 0, cy, r, face);
  const from = princeBack4({ L: [[0, 0], [0, 0]], R: [[0, 0], [0, 0]] }), turned = from.slice(from.lastIndexOf('<path', from.indexOf('#e88f7e'))).replace(/M([\d.-]+) ([\d.-]+) Q([\d.-]+) ([\d.-]+) ([\d.-]+) ([\d.-]+)" fill="none" stroke="#3a2617" stroke-width="1.8"([^>]*)>(?!.*stroke-width="1.8")/, (m, a, b, c, e, g1, h) => `M${a} ${f(+b - 2)} Q${c} ${f(+e + 4.4)} ${g1} ${f(+h - 2)}" fill="none" stroke="#3a2617" stroke-width="1.8"/>`);
  return plain.replace(usual, turned);
}
