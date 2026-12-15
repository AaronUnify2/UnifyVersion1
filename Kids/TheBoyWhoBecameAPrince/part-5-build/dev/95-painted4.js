/* =====================================================================
   DEV ONLY: page 4 as a faded old painting, to set beside the tapestry so
   Aaron can choose the look of the king's tale. The same scene as p5Page4,
   drawn in the book's own painted style (Part Three's people, store and
   trees), then aged: colours drained and warmed, a darker varnish at the
   edges, fine cracks, and a gilt frame in place of the woven band.
   Not part of the book; shown as an extra page straight after page 4.
   ===================================================================== */

// An iron band for the first king's crown, in the painted style.
function p5IronCrown(cx, cy, r) {
  let s = pth(`M${f(cx - r * .94)} ${f(cy - r * .62)} L${f(cx - r * 1)} ${f(cy - r * 1.36)} L${f(cx - r * .5)} ${f(cy - r * 1.02)} L${f(cx)} ${f(cy - r * 1.5)} L${f(cx + r * .5)} ${f(cy - r * 1.02)} L${f(cx + r * 1)} ${f(cy - r * 1.36)} L${f(cx + r * .94)} ${f(cy - r * .62)}Z`, '#6a6660', 1.8);
  s += rct(cx - r * .98, cy - r * .9, r * 1.96, r * .3, '#55514c', 1.8);
  for (const k of [-.55, 0, .55]) s += circ(cx + k * r, cy - r * .75, r * .07, '#9a948a', .8);
  // a short brown beard
  s += pth(`M${f(cx - r * .86)} ${f(cy + r * .1)} C${f(cx - r * .8)} ${f(cy + r * 1.2)} ${f(cx + r * .8)} ${f(cy + r * 1.2)} ${f(cx + r * .86)} ${f(cy + r * .1)} Q${f(cx + r * .5)} ${f(cy + r * .7)} ${f(cx)} ${f(cy + r * .66)} Q${f(cx - r * .5)} ${f(cy + r * .7)} ${f(cx - r * .86)} ${f(cy + r * .1)}Z`, '#6a4327', 2);
  return s + pth(`M${f(cx - r * .2)} ${f(cy + r * .5)} Q${f(cx)} ${f(cy + r * .58)} ${f(cx + r * .2)} ${f(cy + r * .5)}`, 'none', 2, INK);
}
const P5_KING1_PAINT = { H: 300, headR: 27, torso: .3, skin: '#f1cba6', hair: '#6a4327', hairStyle: 'short', shirt: '#7a5030', coat: true, pants: '#9e3a2c', shoes: '#3a2a1e', more: p5IronCrown };
const P5_FOLK_PAINT = [
  { H: 262, headR: 22, torso: .31, skin: '#d8a274', hair: '#4a2e1c', hairStyle: 'short', shirt: '#c0574a', coat: true, pants: '#7a5a3a', shoes: '#3a2a1e' },
  { H: 254, headR: 22, torso: .31, skin: '#f1cba6', hair: '#d9b25a', hairStyle: 'short', shirt: '#4f7fae', coat: true, pants: '#b9a27a', shoes: '#3a2a1e', hat: 'cap', hatCol: '#9e3a2c' },
  { H: 266, headR: 22, torso: .31, skin: '#a46c45', hair: '#2e2018', hairStyle: 'short', beard: true, shirt: '#5f7f45', coat: true, pants: '#5a3a24', shoes: '#3a2a1e' },
  { H: 256, headR: 22, torso: .31, skin: '#f1cba6', hair: '#a8432f', hairStyle: 'long', shirt: '#d8b040', dress: true, sash: '#9e3a2c', pants: '#d8b040', shoes: '#3a2a1e' },
  { H: 262, headR: 22, torso: .31, skin: '#d8a274', hair: '#4a2e1c', hairStyle: 'short', shirt: '#2d5a87', coat: true, pants: '#b9a27a', shoes: '#3a2a1e' }
];

// Fine cracks in old paint: short wandering lines that branch.
function p5Cracks(seed, n) {
  const r = rng(seed);
  let d = '';
  for (let i = 0; i < n; i++) {
    let x = r() * 1200, y = r() * 800, a = r() * Math.PI * 2;
    d += `M${f(x)} ${f(y)}`;
    for (let k = 0, m = 3 + Math.floor(r() * 4); k < m; k++) {
      a += (r() - .5) * 1.3;
      const len = 10 + r() * 26;
      x += Math.cos(a) * len; y += Math.sin(a) * len;
      d += ` L${f(x)} ${f(y)}`;
    }
  }
  return pth(d, 'none', .9, '#2a1a08', { opacity: .28, 'stroke-linejoin': 'round' });
}

// The gilt frame round the painting: wide at the top and bottom like the
// tapestry's bands, with the same sheaves, painted in gold, and the sun.
function p5GiltFrame(sunT) {
  let s = '';
  for (const [y0, y1] of [[0, TP_TOP], [TP_BOTTOM, 800]]) {
    s += rct(0, y0, 1200, y1 - y0, '#8a6324', 0, 'none');
    s += rct(0, y0 + 5, 1200, y1 - y0 - 10, '#b48a3e', 0, 'none');
    s += ln(0, y0 + 5, 1200, y0 + 5, '#e3c27a', 2) + ln(0, y1 - 5, 1200, y1 - 5, '#5a3e14', 2);
    for (let x = 66, i = 0; x < 1200; x += 100, i++) {
      if (y0 === 0 && x > 1090) continue;
      s += g(`translate(${x},${(y0 + y1) / 2}) scale(.9)`, pth(tpMotifPath(), '#f0d590', 1.4, '#5a3e14'));
    }
  }
  s += rct(0, TP_TOP, 10, TP_BOTTOM - TP_TOP, '#8a6324', 0, 'none') + rct(1190, TP_TOP, 10, TP_BOTTOM - TP_TOP, '#8a6324', 0, 'none');
  s += rct(10, TP_TOP, 1180, TP_BOTTOM - TP_TOP, 'none', 3, '#5a3e14');
  const cx = 1150, cy = 29, r = 22, sy = cy - 6 + sunT * 26;
  s += circ(cx, cy, r + 3, '#e8d2a0', 2.4, '#5a3e14');
  s += `<clipPath id="p5sunp"><circle cx="${cx}" cy="${cy}" r="${r + 1}"/></clipPath>`;
  s += `<g clip-path="url(#p5sunp)">${circ(cx, sy, 11, '#e0a83a', 1.6, '#5a3e14')}${rct(cx - r - 2, cy + 8, r * 2 + 4, r, '#7f8f5a', 0, 'none')}</g>`;
  return s;
}
// A gold sheaf, as one outline, for the frame.
function tpMotifPath() {
  return 'M-4 18 L-3 2 C-14 -2 -20 -10 -18 -20 C-10 -16 -6 -10 -3 -4 C-6 -12 -4 -20 0 -24 C4 -20 6 -12 3 -4 C6 -10 10 -16 18 -20 C20 -10 14 -2 3 2 L4 18Z';
}

function p5Page4Painted() {
  let s = rct(0, 0, 1200, 800, 'url(#skyGold)', 0, 'none') + cloud(560, 130, 100) + cloud(260, 110, 80);
  // the far hills, with the quarry cut into them and a man at work there
  s += pth(smooth([[-20, 300], [150, 238], [330, 258], [520, 298], [720, 322], [920, 300], [1080, 286], [1220, 304]]) + ' L1220 800 L-20 800Z', '#a7b47c', 2.4, SEPIA);
  s += pth('M118 246 L132 340 L338 340 L326 262 Q230 232 118 246Z', '#d9c49a', 2.4, SEPIA) + pth('M118 246 L132 340 L338 340 L326 262 Q230 232 118 246Z', 'url(#ashlar)', 0, 'none', { opacity: .5 });
  for (const [x, y, w] of [[146, 306, 56], [202, 306, 58], [260, 306, 56], [168, 274, 54], [222, 274, 56]]) s += rct(x, y, w, 32, '#e6d8b8', 2, SEPIA);
  s += g('translate(232,274) scale(.3)', person(P5_FOLK_PAINT[2], { arms: { L: 'up', R: 'up' }, face: { eyes: 'open', mouth: 'O' },
    held: { R: pth('M-10 40 L-10 -150', 'none', 9, '#7a4a2a') + pth('M-80 -120 Q-10 -180 60 -130', 'none', 12, '#6a6660') } }));
  s += leafyTree(470, 300, 110, 41, 'autumn') + leafyTree(1010, 292, 100, 42, 'autumn');
  // the nearer hills and the road down from the quarry
  s += pth(smooth([[-20, 410], [180, 380], [420, 404], [640, 432], [860, 424], [1040, 440], [1220, 446]]) + ' L1220 800 L-20 800Z', '#7f9a5a', 2.4, SEPIA);
  s += pth('M232 342 C300 380 380 392 450 430 C520 468 600 500 680 560', 'none', 30, SEPIA) + pth('M232 342 C300 380 380 392 450 430 C520 468 600 500 680 560', 'none', 25, '#d8c49a');
  // the sledge with its block, and two people hauling it
  s += g('translate(360,404) rotate(24)', rct(-120, -6, 128, 10, '#7a4a2a', 2, SEPIA) + rct(-108, -64, 92, 58, '#e6d8b8', 2.2, SEPIA) + rct(-108, -64, 92, 58, 'url(#ashlar)', 0, 'none', { opacity: .5 }));
  for (const [sp, x, y] of [[P5_FOLK_PAINT[0], 440, 436], [P5_FOLK_PAINT[4], 500, 466]]) {
    const k = .42, hy = y - k * 148;
    s += ln(376, 393, x - 7, hy, '#6a4a2a', 3);
    s += g(`translate(${x},${y}) scale(${k})`, person(sp, { arms: { L: 'hold', R: 'hold' }, face: { eyes: 'open', mouth: 'O' } }));
  }
  s += leafyTree(80, 400, 130, 43, 'autumn');
  // the stubble field, with sheaves stood up to dry
  s += pth(smooth([[-20, 562], [260, 548], [560, 566], [860, 556], [1220, 562]]) + ' L1220 800 L-20 800Z', '#d8b860', 2.4, SEPIA);
  for (const x of [56, 140, 224, 308]) s += stook(x, 640, .8);
  // the store by the river (the book's own grain store)
  s += grainStore(760, 640);
  // the river
  s += pth('M-20 648 L1220 648 L1220 800 L-20 800Z', 'url(#water)', 2.4, SEPIA);
  // people carrying sacks to the store, and the king among them
  const carry = (sp, x, k, mouth) => g(`translate(${x},642) scale(${k})`, person(sp, { arms: { L: 'carry', R: 'carry' }, face: { eyes: 'open', mouth }, between: g(`translate(0,${-sp.H * .5})`, grainSack(sp.H * .25, sp.H * .29)) }));
  s += carry(P5_FOLK_PAINT[1], 420, .56, 'smile') + carry(P5_FOLK_PAINT[3], 520, .56, 'smile') + carry(P5_FOLK_PAINT[0], 610, .56, 'smile');
  s += carry(P5_KING1_PAINT, 700, .56, 'grin');
  s += crownRobin(1100, 300, .9, true);
  // now age it: drain and warm the colours, darken the edges, add cracks
  return `<g filter="url(#p5-faded)">${s}</g>` + rct(0, 0, 1200, 800, 'url(#p5-varnish)', 0, 'none') +
    rct(0, 0, 1200, 800, '#b08a40', 0, 'none', { opacity: .1 }) + p5Cracks(77, 170) + p5GiltFrame(tpSunAt(4));
}

// Shown straight after page 4, with the same words, only in the dev build.
PAGES.splice(5, 0, Object.assign({}, PAGES[4], { art: p5Page4Painted }));
