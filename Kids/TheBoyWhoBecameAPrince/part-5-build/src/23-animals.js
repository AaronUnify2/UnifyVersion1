/* =====================================================================
   THE KINGS' ANIMALS, woven: the first king's squirrel, the second king's
   lion and the third king's owl. Each faces right, feet at (0,0), as
   tpPerson's people do; place them with tpAt. They are as big as their
   kings, or bigger, because in a tapestry the things that matter are big.
   Parts that a page may want to move are wrapped in classes: beasthead,
   beasttail (all three), beastarm (the squirrel's near paw) and beastwing.
   ===================================================================== */

// One more dye, for the squirrel and the lion's mane: tawny, which is wool
// dyed twice, in the madder pot and then the weld pot. Its stitches are laid
// at the same three angles as the others.
TP.tawny = ['#b4602a', '#d99650'];
(function tawnyDefs() {
  let d = '';
  TP.tawny.forEach((c, i) => {
    for (const [k, a] of [['a', 32], ['b', -32], ['c', 90]]) {
      d += `<pattern id="tp-tawny${i}${k}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(${a})">` +
        `<rect width="6" height="6" fill="${c}"/><path d="M0 1.5H6M0 4.5H6" stroke="${tpDarker(c, .2)}" stroke-width="1.2" opacity=".6"/></pattern>`;
    }
  });
  document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${d}</defs></svg>`);
})();

// A hazelnut in its little frilled cap, about 26 across, centred on (0,0).
function tpNut() {
  return tpShape('M-12 -3 C-13 10 -5 15 0 17 C5 15 13 10 12 -3Z', 'weld', 'c', 2.8) +
    tpShape('M-15 -2 C-14 -14 14 -14 15 -2 L10 2 L5 -2 L0 3 L-5 -2 L-10 2Z', 'walnut', 'a', 2.6);
}

/* ---------- the squirrel ---------- */

// The squirrel, as tall as the first king (214), his tail taller (260).
// o.pose: 'stand' | 'bury' | 'offer' | 'point'; o.cheeks: 0 to 1, how full;
// o.eyes: 'open' | 'shut' | 'big' | 'side'; o.hold: drawn at his front paws;
// o.old: gone grey, with great white eyebrows.
function tpSquirrel(o = {}) {
  const coat = o.old ? 'slate1' : 'tawny', pale = o.old ? 'snow1' : 'tawny1', bare = coat === 'tawny' ? TP.tawny[0] : TP.slate[1];
  const pose = o.pose || 'stand', bury = pose === 'bury';
  // the tail first, behind him: up from his back, over in a great curl
  const tail = tpShape('M-14 -12 C-52 6 -104 -10 -120 -62 C-136 -116 -132 -190 -104 -232 C-84 -262 -44 -268 -26 -242 C-10 -218 -22 -190 -46 -190 C-38 -160 -30 -128 -38 -96 C-42 -72 -30 -58 -10 -50Z', coat, 'b', 3.8) +
    // the paler fur down the middle of it, and the long hairs
    tpShape('M-34 -26 C-70 -24 -96 -56 -100 -104 C-104 -160 -96 -206 -74 -230 C-62 -242 -44 -240 -42 -226 C-42 -214 -56 -212 -64 -202 C-72 -164 -58 -130 -64 -92 C-66 -62 -54 -42 -34 -26Z', pale, 'c', 0.01) +
    pth('M-112 -84 l14 -8 M-118 -122 l15 -6 M-116 -160 l15 -2 M-108 -196 l14 4 M-94 -44 l12 -12 M-44 -100 l-13 -8 M-42 -134 l-13 -6 M-50 -166 l-12 -4 M-72 -248 l8 13', 'none', 2.6, TP.walnut[0]);
  let s = `<g class="beasttail">${tail}</g>`;
  // the far back foot
  s += tpShape('M-4 -2 C-2 -16 20 -20 40 -10 C48 -6 46 0 38 0 L0 0Z', coat, 'c', 3);

  // the paws, for each pose: the elbow and the paw, far arm then near arm
  const ARM = {
    stand: [[34, -92, 50, -112], [18, -80, 44, -102]],
    offer: [[32, -84, 46, -92], [40, -84, 78, -104]],
    point: [[32, -84, 44, -92], [44, -112, 80, -136]],
    bury: [[34, -104, 74, -110], [22, -90, 64, -96]]
  }[pose];
  const arm = ([ex, ey, hx, hy]) => tpLimb(`M14 -112 L${ex} ${ey} L${hx} ${hy}`, 12, coat) + ell(hx, hy, 9, 8, bare, 2.8, TP.ink) +
    pth(`M${hx + 3} ${hy - 5} l6 -1 M${hx + 4} ${hy} l6 1`, 'none', 2, TP.ink);

  let up = arm(ARM[0]);
  // the body, a pear, with a cream front
  up += tpShape('M-8 -134 C-34 -112 -46 -62 -40 -26 C-34 -6 10 -2 28 -14 C44 -42 44 -96 30 -132Z', coat, 'a', 3.6);
  up += tpShape('M20 -130 C10 -98 6 -50 18 -16 C24 -14 28 -14 30 -18 C44 -48 42 -98 30 -132Z', 'lime', 'c', 2.4);

  // the head: a round skull, a blunt little nose, and those cheeks
  const c = Math.max(0, Math.min(1, o.cheeks || 0));
  let h = '';
  // the far ear, tufted
  h += tpShape('M30 -186 C28 -200 34 -210 44 -216 C46 -204 48 -192 42 -182Z', coat, 'b', 2.8);
  h += tpShape('M-20 -160 C-22 -186 0 -200 24 -196 C42 -193 52 -180 60 -166 C70 -160 72 -150 64 -144 C56 -132 40 -122 20 -122 C-4 -122 -18 -138 -20 -160Z', coat, 'a', 3.6);
  // the pale muzzle and chin
  h += tpShape('M36 -146 C44 -154 56 -156 66 -152 C70 -148 66 -142 62 -140 C54 -130 42 -124 28 -124 C26 -134 28 -140 36 -146Z', 'lime', 'c', 0.01);
  // the near ear, with its long tuft
  h += tpShape('M-4 -184 C-14 -200 -10 -212 -2 -222 C2 -214 6 -210 12 -206 C18 -198 18 -190 14 -182Z', coat, 'b', 3) + pth('M0 -190 C-2 -198 0 -204 2 -208', 'none', 2.4, TP.walnut[0]);
  // the nose, and the mouth with its two front teeth (none show when his
  // cheeks are full: he can't open it)
  h += ell(66, -154, 6, 5, TP.ink, 0, 'none');
  if (c < .5) h += pth('M58 -141 Q48 -132 40 -139', 'none', 2.8, TP.ink) + pth('M55 -139 l0 9 l-8 1 l0 -7Z', TP.snow[0], 1.8, TP.ink);
  // the near cheek, blown up like a bag, the shape of a nut or two inside
  if (c > 0) {
    const r = 11 + 24 * c, cx = 28 + 6 * c, cy = -140 + 6 * c;
    h += `<g class="beastcheek">${tpShape(`M${f(cx - r)} ${f(cy)} C${f(cx - r)} ${f(cy - r * 1.25)} ${f(cx + r)} ${f(cy - r * 1.25)} ${f(cx + r)} ${f(cy)} C${f(cx + r)} ${f(cy + r * 1.2)} ${f(cx - r)} ${f(cy + r * 1.2)} ${f(cx - r)} ${f(cy)}Z`, pale, 'c', 3.2)}` +
      pth(`M${f(cx - r * .5)} ${f(cy - r * .2)} q${f(r * .3)} ${f(-r * .42)} ${f(r * .62)} ${f(-r * .1)} M${f(cx)} ${f(cy + r * .42)} q${f(r * .3)} ${f(-r * .34)} ${f(r * .56)} 0`, 'none', 2.4, TP.walnut[0]) + '</g>';
    if (c >= .5) h += pth('M66 -146 q-3 5 -7 5', 'none', 2.6, TP.ink);
  }
  // the eye: big and bright, with a pale ring round it
  const ex = 34, ey = -170;
  if (o.eyes === 'shut') h += pth(`M${ex - 9} ${ey} Q${ex} ${ey + 9} ${ex + 10} ${ey - 1}`, 'none', 3.4, TP.ink);
  else {
    const big = o.eyes === 'big', side = o.eyes === 'side';
    h += ell(ex, ey, big ? 13 : 11, big ? 14 : 11, TP.snow[0], 2.4, TP.ink);
    h += circ(ex + (side ? -5 : 2.5), ey + 1, big ? 5 : 6.6, TP.ink, 0, 'none') + circ(ex + (side ? -3 : 5), ey - 2, 2, TP.snow[0], 0, 'none');
    if (big) h += pth(`M${ex - 10} ${ey - 20} q10 -7 20 0`, 'none', 2.6, TP.ink);
  }
  // very old, he has great white eyebrows
  if (o.old) h += tpShape('M20 -186 C24 -196 42 -196 50 -184 C54 -178 52 -172 48 -174 C42 -182 30 -182 22 -178Z', 'snow', 'c', 2.4);
  // whiskers
  h += pth('M60 -148 l20 -5 M60 -145 l20 3', 'none', 1.6, TP.ink);
  // (burying, his head is held up a little, to see what he is doing)
  up += `<g class="beasthead">${bury ? g('rotate(-26 10 -135)', h) : h}</g>`;
  // the thing he is holding, and the near arm in front of it
  const near = ARM[1], held = o.hold ? g(`translate(${near[2] + (pose === 'stand' ? 8 : 6)},${near[3] - 8})${bury ? ' rotate(-62)' : ''}`, o.hold) : '';
  up += `<g class="beastarm">${pose === 'stand' ? held + arm(near) : arm(near) + held}</g>`;
  // bent right over at the hips to bury: his paws reach the ground
  s += bury ? g('rotate(62 -8 -44)', up) : up;
  // the near back leg, folded, and the long foot
  s += tpShape('M-34 -20 C-42 -58 -6 -78 14 -54 C26 -38 22 -18 10 -10Z', coat, 'b', 3.4) +
    tpShape('M-22 -2 C-20 -16 4 -22 28 -12 C38 -8 36 0 28 0 L-18 0Z', pale, 'c', 3.2) + pth('M20 -8 l6 2 M14 -6 l6 3', 'none', 2, TP.ink);
  return s;
}

/* ---------- the lion ---------- */

// One ring of the mane: n pointed locks like flames, from radius r0 out to
// r1 (every other one a little shorter), each curling down towards the
// ground, so the whole mane is a sunburst.
function tpManeRing(n, r0, r1, dye, k, sw, off = 0) {
  let s = '', list = [];
  for (let i = 0; i < n; i++) list.push((i + off) / n * Math.PI * 2 - Math.PI / 2);
  // from the bottom up, so that the top locks lie over the lower ones
  list.sort((a, b) => Math.sin(b) - Math.sin(a));
  const half = Math.PI / n * 1.35;
  list.forEach((a) => {
    const i = Math.round((a + Math.PI / 2) / (Math.PI * 2) * n - off), R = i % 2 ? r1 * .9 : r1, side = Math.cos(a) > .01 ? 1 : Math.cos(a) < -.01 ? -1 : 0;
    const P = (ang, r) => `${f(Math.cos(ang) * r)} ${f(Math.sin(ang) * r)}`, tip = a + side * .055;
    const m = (r0 + R) / 2;
    s += tpShape(`M${P(a - half, r0)} C${P(a - half * 1.05, m)} ${P(tip - half * .5, R * .9)} ${P(tip, R)} C${P(tip + half * .55, R * .88)} ${P(a + half * 1.05, m)} ${P(a + half, r0)}Z`, dye, k, sw);
    // one long stitch down the middle of each lock
    s += pth(`M${P(a, r0 + (R - r0) * .3)} Q${P(a, m)} ${P(tip, R * .9)}`, 'none', 2.2, tpDarker(TP[dye.replace(/\d$/, '')][+(dye.slice(-1) === '1')], .32));
  });
  return s;
}
// His head and mane, centred on (0,0), 400 across. A broad brow, kind gold
// eyes, a great square muzzle, and the smallest of smiles.
// o.eyes: 'open' | 'shut' | 'one'; o.mouth: 'calm' | 'roar' | 'yawn'.
// (The mane and the face are drawn apart, so that a page can change his
// face without drawing his mane again.)
// o.mane: 'young' (a short, scruffy mane, just coming in, for the years before
// he was massive) | nothing: the whole sunburst.
function tpLionHead(o = {}) {
  return `<g class="beasthead"><g class="beastmane">${o.mane === 'young' ? tpYoungMane() : tpLionMane()}</g>${tpLionFace(o)}</g>`;
}
function tpCubFluff() {
  return circ(0, 0, 92, TP.weld[1], 0, 'none') + tpManeRing(24, 78, 122, 'weld1', 'b', 3.2);
}
function tpYoungMane() {
  return circ(0, 0, 104, TP.walnut[0], 0, 'none') + tpManeRing(22, 92, 156, 'tawny1', 'a', 3.4) + tpManeRing(20, 78, 128, 'weld', 'b', 3.2, .5);
}
function tpLionMane() {
  return circ(0, 0, 140, TP.walnut[0], 0, 'none') +
    tpManeRing(26, 112, 200, 'tawny', 'a', 3.6) + tpManeRing(26, 92, 168, 'tawny1', 'b', 3.2, .5) + tpManeRing(20, 74, 136, 'weld', 'a', 3.2);
}
function tpLionFace(o = {}) {
  const mouth = o.mouth || 'calm', roar = mouth === 'roar', yawn = mouth === 'yawn', wide = roar || yawn;
  const eyes = o.eyes || (yawn ? 'shut' : 'open');
  let s = '';
  // ears, round, poking out of the mane
  for (const d of [-1, 1]) {
    s += tpShape(`M${d * 58} -74 C${d * 56} -116 ${d * 110} -126 ${d * 116} -84 C${d * 116} -62 ${d * 100} -48 ${d * 82} -44Z`, 'weld1', 'c', 3.6) +
      tpShape(`M${d * 74} -76 C${d * 74} -100 ${d * 100} -104 ${d * 102} -82 C${d * 102} -70 ${d * 94} -62 ${d * 86} -58Z`, 'walnut1', 'b', 2.4);
  }
  // the jaw drops for a roar or a yawn, and the face is longer
  const j = wide ? 46 : 0, face = `M0 -92 C40 -94 82 -78 90 -34 C94 -8 84 14 82 34 C80 ${66 + j} 52 ${108 + j} 0 ${110 + j} C-52 ${108 + j} -80 ${66 + j} -82 34 C-84 14 -94 -8 -90 -34 C-82 -78 -40 -94 0 -92Z`;
  s += tpShape(face, 'weld1', 'c', 4);
  // a forelock over his brow
  s += tpShape('M-46 -92 C-40 -66 -26 -62 -20 -70 C-14 -50 -4 -46 0 -40 C4 -46 14 -50 20 -70 C26 -62 40 -66 46 -92 C28 -116 -28 -116 -46 -92Z', 'weld', 'b', 3.2) + pth('M-22 -90 l4 12 M0 -92 l0 30 M22 -90 l-4 12', 'none', 2.2, TP.walnut[0]);
  // the long broad nose, laid in the other way
  s += tpShape(`M-17 -34 C-14 -8 -20 10 -28 24 L28 24 C20 10 14 -8 17 -34Z`, 'weld1', 'a', 0.01) + pth('M-17 -30 C-14 -8 -19 8 -26 20 M17 -30 C14 -8 19 8 26 20', 'none', 2.6, TP.walnut[1]);
  // the open mouth, behind the muzzle
  if (wide) {
    const w = roar ? 50 : 42, top = 46, bot = roar ? 140 : 144;
    s += pth(`M${-w} ${top} C${-w - 4} ${bot - 26} ${-w * .6} ${bot} 0 ${bot} C${w * .6} ${bot} ${w + 4} ${bot - 26} ${w} ${top}Z`, TP.walnut[0], 0, 'none');
    s += roar ? tpShape(`M-32 ${bot - 12} C-34 ${bot - 48} -8 ${bot - 48} 0 ${bot - 36} C8 ${bot - 48} 34 ${bot - 48} 32 ${bot - 12} C18 ${bot} -18 ${bot} -32 ${bot - 12}Z`, 'madder1', 'c', 2.6)
      // yawning, his tongue curls up at the tip, as a cat's does
      : tpShape(`M-27 ${bot - 8} C-32 ${bot - 40} -24 ${bot - 56} -14 ${bot - 58} C-10 ${bot - 48} 10 ${bot - 48} 14 ${bot - 58} C24 ${bot - 56} 32 ${bot - 40} 27 ${bot - 8} C14 ${bot} -14 ${bot} -27 ${bot - 8}Z`, 'madder1', 'c', 2.6) + pth(`M0 ${bot - 12} l0 -24`, 'none', 2.2, TP.madder[0]);
    // the teeth: four big ones, and the little ones between
    const t = roar ? 1 : .8;
    for (const d of [-1, 1]) {
      s += pth(`M${d * 38} 62 L${d * 33} ${f(62 + 32 * t)} L${d * 21} 62Z`, TP.snow[0], 2.4, TP.ink) + pth(`M${d * 41} ${bot - 20} L${d * 34} ${f(bot - 20 - 24 * t)} L${d * 26} ${bot - 8}Z`, TP.snow[0], 2.4, TP.ink);
      s += pth(`M${d * 4} 60 l0 8 l${d * 7} 0 l0 -8Z`, TP.snow[0], 1.8, TP.ink);
    }
    s += tpLine(`M${-w} ${top} C${-w - 4} ${bot - 26} ${-w * .6} ${bot} 0 ${bot} C${w * .6} ${bot} ${w + 4} ${bot - 26} ${w} ${top}`, 3.4);
  } else {
    // the chin, with its little beard
    s += tpShape('M-26 72 C-26 96 -12 112 0 118 C12 112 26 96 26 72Z', 'lime', 'c', 3) + pth('M-8 98 l2 9 M8 98 l-2 9 M0 98 l0 12', 'none', 2, TP.inkLight);
  }
  // the muzzle: two great soft cheeks, with whisker dots and whiskers
  const m = wide ? -6 : 0;
  for (const d of [-1, 1]) {
    s += tpShape(`M0 ${34 + m} C${d * 12} ${20 + m} ${d * 56} ${20 + m} ${d * 62} ${48 + m} C${d * 64} ${76 + m} ${d * 20} ${90 + m} 0 ${66 + m}Z`, 'lime', d > 0 ? 'a' : 'b', 3.2);
    for (const [x, y] of [[28, 42], [40, 50], [28, 58]]) s += circ(d * x, y + m, 2.6, TP.walnut[0], 0, 'none');
    s += pth(`M${d * 46} ${48 + m} Q${d * 84} ${38 + m} ${d * 116} ${44 + m} M${d * 46} ${58 + m} Q${d * 82} ${60 + m} ${d * 110} ${72 + m}`, 'none', 2.2, TP.ink);
  }
  // the nose
  s += tpShape(`M-27 ${22 + m} C-14 ${14 + m} 14 ${14 + m} 27 ${22 + m} C24 ${38 + m} 10 ${44 + m} 0 ${50 + m} C-10 ${44 + m} -24 ${38 + m} -27 ${22 + m}Z`, 'walnut', 'c', 3) + pth(`M-14 ${26 + m} q7 -4 14 -2`, 'none', 2.4, TP.walnut[1]) + tpLine(`M0 ${50 + m} L0 ${64 + m}`, 3);
  // a small, contented smile
  if (!wide) s += tpLine('M0 65 C-8 78 -30 82 -44 70 M0 65 C8 78 30 82 44 70', 3.2);
  // the eyes, under a strong brow
  for (const d of [-1, 1]) {
    const x = d * 45, y = -18, shut = eyes === 'shut' || (eyes === 'one' && d < 0);
    if (shut) {
      s += tpLine(yawn ? `M${x - 19} ${y + 4} Q${x} ${y - 10} ${x + 19} ${y + 4}` : `M${x - 19} ${y - 3} Q${x} ${y + 13} ${x + 19} ${y - 3}`, 4);
    } else {
      s += tpShape(`M${x - d * 20} ${y + 8} C${x - d * 14} ${y - 18} ${x + d * 14} ${y - 20} ${x + d * 21} ${y - 4} C${x + d * 14} ${y + 14} ${x - d * 8} ${y + 16} ${x - d * 20} ${y + 8}Z`, 'snow', 'c', 3.4);
      s += circ(x - d * 1, y - 1, 11, TP.weld[0], 2.4, TP.ink) + circ(x - d * 1, y - 1, 5.6, TP.ink, 0, 'none') + circ(x + 3, y - 5, 2.6, TP.snow[0], 0, 'none');
    }
    // the brow: drawn down hard for a roar, lifted for a yawn
    const b = roar ? [16, -4] : yawn ? [-6, -8] : [2, -6];
    s += pth(`M${x - d * 24} ${y - 20 + b[0]} Q${x} ${y - 34 + b[1]} ${x + d * 26} ${y - 20 + b[1]}`, 'none', 6.4, TP.walnut[0]);
  }
  return s;
}
// A lion's paw, seen from the front, standing at (x, 0), w wide.
function tpLionPaw(x, w, k = 'c') {
  const h = w * .46;
  return tpShape(`M${f(x - w / 2)} 0 C${f(x - w * .6)} ${f(-h * .9)} ${f(x - w * .3)} ${f(-h * 1.1)} ${f(x)} ${f(-h)} C${f(x + w * .3)} ${f(-h * 1.1)} ${f(x + w * .6)} ${f(-h * .9)} ${f(x + w / 2)} 0Z`, 'weld1', k, 3.6) +
    tpLine(`M${f(x - w * .17)} -3 L${f(x - w * .15)} ${f(-h * .5)} M${f(x + w * .17)} -3 L${f(x + w * .15)} ${f(-h * .5)}`, 3);
}
// The tuft on the end of his tail, at (x, y), turned a degrees.
function tpLionTuft(x, y, a, k = 1) {
  return g(`translate(${x},${y}) rotate(${a}) scale(${k})`, tpShape('M-9 6 C-34 -14 -26 -44 -10 -56 C-8 -50 -6 -48 -4 -46 C-2 -58 4 -68 12 -76 C12 -64 14 -58 18 -50 C34 -34 28 -8 9 6Z', 'tawny', 'b', 3.4) + pth('M0 -4 C-6 -20 -4 -34 2 -48 M8 -8 C14 -20 12 -32 8 -40 M-10 -10 C-16 -20 -16 -30 -12 -38', 'none', 2.4, TP.walnut[0]));
}
// The lion, MASSIVE: sitting, he is 620 tall, about three times a king.
// o.pose: 'sit' (front on, behind the king) | 'lie' (lying, side on, about
// 760 long and 330 high) | 'head' (just his head and mane, 400 across,
// centred at (0,0), to rise over a wall); o.eyes: 'open' | 'shut' | 'one';
// o.mouth: 'calm' | 'roar' | 'yawn'. A page that draws those parts itself can
// leave out his tail (lying, o.tail: false) or his head (sitting,
// o.headless: true).
function tpLion(o = {}) {
  if (o.pose === 'head') return tpLionHead(o);
  if (o.pose === 'lie') {
    // lying like the lions on old shields: his body side on, his face to us
    let s = '';
    // the far front leg, stretched out ahead
    s += tpShape('M150 -70 C220 -74 300 -66 352 -58 C384 -50 386 -8 356 -6 L150 -6Z', 'weld1', 'b', 3.6);
    // the rounded rump, the dip of his back, the great shoulders, and the
    // belly along the ground
    s += tpShape('M-356 -50 C-376 -130 -336 -222 -240 -226 C-150 -228 -110 -180 -20 -190 C60 -200 120 -262 230 -240 C310 -200 280 -20 210 0 L-300 0 C-334 -2 -350 -20 -356 -50Z', 'weld1', 'a', 4);
    s += pth('M-118 -132 C-104 -92 -104 -60 -116 -34 M-84 -128 C-72 -96 -72 -68 -80 -46 M-52 -120 C-42 -96 -42 -74 -48 -56', 'none', 2.6, TP.walnut[1]);
    // the great folded back leg, its knee up in front, and its long paw
    s += tpShape('M-340 -10 C-366 -90 -330 -180 -246 -182 C-190 -182 -128 -150 -122 -104 C-118 -72 -148 -44 -176 -26 L-196 -10Z', 'weld1', 'c', 3.8);
    s += tpShape('M-262 0 C-272 -34 -200 -46 -112 -42 C-72 -40 -64 -2 -94 0Z', 'weld1', 'b', 3.6) + tpLine('M-98 -4 L-99 -21 M-120 -4 L-121 -22', 3);
    // the near front leg, elbow on the ground, paw out in front
    s += tpShape('M96 -96 C60 -60 66 -8 104 0 L318 0 C348 0 350 -46 316 -50 L200 -54 C180 -76 150 -110 96 -96Z', 'weld1', 'c', 3.8) + tpLine('M322 -6 L320 -24 M300 -5 L298 -24', 3);
    // the tail, round from behind and along the ground in front of him
    if (o.tail !== false) s += `<g class="beasttail">${tpLimb('M-350 -58 C-392 -20 -340 -6 -280 -10 C-200 -14 -120 -8 -40 -14', 15, 'weld1')}${tpLionTuft(-46, -13, 86, .9)}</g>`;
    s += g('translate(220,-168) scale(.8)', tpLionHead(o));
    return s;
  }
  // sitting, front on
  let s = `<g class="beasttail">${tpLimb('M150 -24 C250 -14 284 -90 250 -150 C238 -176 226 -190 230 -214', 17, 'weld1')}${tpLionTuft(230, -206, -6, 1)}</g>`;
  // the back and haunches, either side
  for (const d of [-1, 1]) {
    s += tpShape(`M${d * 70} -10 C${d * 60} -120 ${d * 130} -196 ${d * 184} -150 C${d * 236} -104 ${d * 238} -36 ${d * 206} -8Z`, 'weld1', d > 0 ? 'a' : 'b', 4);
    s += pth(`M${d * 196} -64 C${d * 196} -100 ${d * 178} -124 ${d * 154} -132`, 'none', 2.8, TP.walnut[1]);
    s += g(`translate(${d * 176},0)`, tpLionPaw(0, 96, d > 0 ? 'b' : 'a'));
  }
  // the chest and shoulders, down between the front legs
  s += tpShape('M-132 -390 C-172 -250 -140 -120 -118 -30 L118 -30 C140 -120 172 -250 132 -390Z', 'weld1', 'c', 4);
  s += tpShape('M-34 -40 C-44 -110 -40 -170 0 -210 C40 -170 44 -110 34 -40Z', 'lime', 'a', 0.01);
  // the two great front legs, straight as pillars, and their paws
  for (const d of [-1, 1]) {
    const out = `M${d * 142} -290 C${d * 148} -170 ${d * 124} -80 ${d * 124} -16`, inn = `L${d * 34} -16 C${d * 40} -90 ${d * 34} -150 ${d * 14} -214`;
    s += pth(`${out} ${inn}Z`, tpFill('weld1', d > 0 ? 'b' : 'a'), 0, 'none') + tpLine(out, 3.8) + tpLine(inn.replace('L', 'M'), 3.8);
    s += pth(`M${d * 112} -190 C${d * 114} -150 ${d * 104} -110 ${d * 104} -76`, 'none', 2.8, TP.walnut[1]);
    s += tpLionPaw(d * 80, 116);
  }
  // the end of his mane, hanging in points down his chest
  s += tpShape('M-138 -350 L-132 -240 L-104 -272 L-84 -204 L-52 -244 L-24 -170 L0 -214 L24 -170 L52 -244 L84 -204 L104 -272 L132 -240 L138 -350Z', 'tawny', 'b', 3.8);
  s += tpShape('M-118 -320 L-96 -262 L-70 -286 L-46 -226 L-20 -262 L0 -204 L20 -262 L46 -226 L70 -286 L96 -262 L118 -320Z', 'tawny1', 'a', 3.4);
  if (!o.headless) s += g('translate(0,-420)', tpLionHead(o));
  return s;
}

/* ---------- the lion, before he was massive ---------- */

// The second king's lion as a cub, sitting front on, feet at (0,0): about 190
// tall, so as high as a man's shoulder and as big as the squirrel was. He has
// enormous paws and a very large head, and has not grown into either. o.eyes,
// o.look and o.mouth: see tpCubHead. o.paw: one front paw lifted, to [x, y] (from
// his own feet, to our right). o.headless: leave out the head, for a page that moves it.
// Classes: beasttail, beasthead, beastarm (the front leg on our right).
function tpLionCub(o = {}) {
  let s = `<g class="beasttail">${tpLimb('M44 -12 C88 -4 108 -34 96 -66 C92 -78 86 -84 88 -94', 9, 'weld1')}${g('translate(88,-88) scale(.55)', tpLionTuft(0, 0, -4))}</g>`;
  // haunches, and the back paws sticking out in front
  for (const d of [-1, 1]) s += tpShape(`M${d * 20} -4 C${d * 20} -50 ${d * 42} -76 ${d * 62} -56 C${d * 78} -36 ${d * 78} -12 ${d * 68} -4Z`, 'weld1', d > 0 ? 'a' : 'b', 3.6) + g(`translate(${d * 58},0)`, tpLionPaw(0, 44, d > 0 ? 'b' : 'a'));
  // a round little body, paler down the front
  s += tpShape('M-36 -118 C-52 -80 -50 -30 -40 -1 L40 -1 C50 -30 52 -80 36 -118Z', 'weld1', 'c', 3.6) + tpShape('M-14 -24 C-22 -58 -18 -84 0 -100 C18 -84 22 -58 14 -24Z', 'lime', 'a', .01);
  // the front legs, short and thick, on paws two sizes too big
  for (const d of [-1, 1]) {
    const up = d > 0 && o.paw;
    s += `<g${d > 0 ? ' class="beastarm"' : ''}>` + (up ? tpLimb(`M26 -74 Q${f(26 + (up[0] - 26) * .5)} ${f(-60)} ${f(up[0])} ${f(up[1])}`, 24, 'weld1') + g(`translate(${f(up[0])},${f(up[1] + 12)})`, tpLionPaw(0, 42))
      : tpShape(`M${d * 40} -92 C${d * 44} -56 ${d * 38} -28 ${d * 38} -8 L${d * 12} -8 C${d * 14} -34 ${d * 14} -52 ${d * 8} -70Z`, 'weld1', d > 0 ? 'b' : 'a', 3.4) + tpLionPaw(d * 25, 42)) + '</g>';
  }
  if (!o.headless) s += g('translate(0,-134) scale(.6)', tpCubHead(o));
  return s;
}
// His head, centred on (0,0), about 230 across: round, all ears and eyes, with
// a small blunt nose. o.eyes: 'open' | 'shut' | 'big'; o.look: [x, y], where his
// eyes turn; o.mouth: 'calm' | 'o' | 'roar' (a very little one) | 'sad'.
function tpCubHead(o = {}) {
  const eyes = o.eyes || 'open', mouth = o.mouth || 'calm', [lx, ly] = o.look || [0, 0];
  let s = `<g class="beastmane">${tpCubFluff()}</g>`;
  for (const d of [-1, 1]) s += circ(d * 76, -72, 36, tpFill('weld1', 'c'), 5, TP.ink) + circ(d * 76, -70, 20, tpFill('walnut1', 'b'), 3, TP.ink);
  s += tpShape('M0 -94 C58 -96 98 -58 98 -4 C98 50 58 88 0 88 C-58 88 -98 50 -98 -4 C-98 -58 -58 -96 0 -94Z', 'weld1', 'c', 5);
  // a tuft over his brow: the mane, such as it is so far
  s += tpShape('M-26 -86 C-26 -110 -14 -120 -8 -128 C-4 -118 0 -118 6 -132 C12 -118 26 -108 26 -86 C20 -66 10 -64 4 -56 C0 -66 -18 -66 -26 -86Z', 'tawny1', 'b', 4);
  if (mouth !== 'calm' && mouth !== 'sad') s += ell(0, 62, mouth === 'roar' ? 26 : 13, mouth === 'roar' ? 25 : 14, '#8c2f2a', 4.5, TP.ink) + (mouth === 'roar' ? pth('M-15 46 l4 11 l5 -10 M15 46 l-4 11 l-5 -10', TP.snow[0], 2.6, TP.ink) : '');
  for (const d of [-1, 1]) {
    s += tpShape(`M0 26 C${d * 8} 16 ${d * 42} 16 ${d * 46} 36 C${d * 46} 56 ${d * 16} 62 0 46Z`, 'lime', d > 0 ? 'a' : 'b', 4);
    for (const [x, y] of [[22, 34], [32, 40]]) s += circ(d * x, y, 2.8, TP.walnut[0], 0, 'none');
    s += pth(`M${d * 40} 36 L${d * 84} 28 M${d * 40} 44 L${d * 80} 48`, 'none', 2.8, TP.ink);
  }
  s += tpShape('M-17 16 C-8 10 8 10 17 16 C15 26 6 30 0 34 C-6 30 -15 26 -17 16Z', 'walnut', 'c', 4);
  if (mouth === 'calm') s += tpLine('M0 34 L0 46 C-6 56 -22 57 -30 50 M0 46 C6 56 22 57 30 50', 4);
  if (mouth === 'sad') s += tpLine('M0 34 L0 50 M-20 66 Q0 52 20 66', 4);
  for (const d of [-1, 1]) {
    const x = d * 44, y = -16, r = eyes === 'big' ? 27 : 23;
    if (eyes === 'shut') s += tpLine(`M${x - 20} ${y - 2} Q${x} ${y + 18} ${x + 20} ${y - 2}`, 5.5);
    else s += circ(x, y, r, TP.snow[0], 4.5, TP.ink) + circ(x + lx, y + ly, r * .66, TP.weld[0], 3, TP.ink) + circ(x + lx, y + ly, r * .42, TP.ink, 0, 'none') + circ(x + lx + 5, y + ly - 7, 4.6, TP.snow[0], 0, 'none');
    s += pth(`M${x - 17} ${y - r - 12 + (mouth === 'sad' ? d * 5 : 0)} Q${x} ${y - r - 21} ${x + 17} ${y - r - 12 - (mouth === 'sad' ? d * 5 : 0)}`, 'none', 6, TP.walnut[0]);
  }
  return `<g class="beasthead">${s}</g>`;
}

/* ---------- the owl ---------- */

// Rows of feathers: little scallops filling a box of columns and rows.
function tpFeathers(pts, col, w = 15, sw = 2.4) {
  return pth(pts.map(([x, y]) => `M${f(x - w / 2)} ${f(y - w * .3)} Q${f(x - w * .4)} ${f(y + w * .5)} ${f(x)} ${f(y + w * .55)} Q${f(x + w * .4)} ${f(y + w * .5)} ${f(x + w / 2)} ${f(y - w * .3)}`).join(' '), 'none', sw, col);
}
// Her head, centred on (0,0), about 190 wide. The eyes and the beak are
// carried round her head as it turns, so at half way round only the back
// of it shows. p: the plumage; q: the pale face.
function tpOwlHead(o, p, q) {
  const turn = o.turn || 0, rad = d => d * Math.PI / 180;
  const eyes = o.eyes || (o.pose === 'sleep' ? 'shut' : o.sick ? 'half' : 'open');
  let s = '', ears = '';
  // the ear tufts, carried round too
  for (const d of [-1, 1]) {
    const x = 62 * Math.sin(rad(d * 62 + turn)), lean = 22 * Math.sin(rad(d * 62 + turn));
    ears += tpShape(`M${f(x - 22)} -34 C${f(x - 16)} -58 ${f(x + lean * .4 - 6)} -72 ${f(x + lean)} -86 C${f(x + lean * .6 + 12)} -66 ${f(x + 22)} -54 ${f(x + 22)} -32Z`, p, 'b', 3.2) + pth(`M${f(x)} -44 L${f(x + lean * .8)} -68`, 'none', 2.4, TP.walnut[0]);
  }
  s += ears + tpShape('M-94 4 C-98 -44 -52 -66 0 -66 C52 -66 98 -44 94 4 C92 48 50 66 0 66 C-50 66 -92 48 -94 4Z', p, 'a', 3.8);
  // the back of her head: rows of feathers, seen as she turns away
  let back = [];
  for (const [a, y] of [[-24, -26], [0, -26], [24, -26], [-36, -2], [-12, -2], [12, -2], [36, -2], [-24, 22], [0, 22], [24, 22]]) {
    const t = rad(180 + a + turn);
    if (Math.cos(t) > .35) back.push([82 * Math.sin(t), y]);
  }
  if (back.length) s += tpFeathers(back, TP.walnut[0], 18, 2.8);
  // the two round discs of her face
  const spot = (a, k = 1) => { const t = rad(a + turn); return { x: 82 * k * Math.sin(t), c: Math.cos(t) }; };
  const eyeAt = [-1, 1].map(d => Object.assign({ d }, spot(d * 28))).filter(e => e.c > .16);
  for (const e of eyeAt) s += g(`translate(${f(e.x)},-4) scale(${f(Math.min(1, e.c * 1.1))},1)`, tpShape('M-42 0 C-42 -54 42 -54 42 0 C42 54 -42 54 -42 0Z', q, 'c', 3) + pth('M-30 -14 l-6 -4 M-32 2 l-7 0 M-28 18 l-6 4 M30 -14 l6 -4 M32 2 l7 0 M28 18 l6 4 M-12 32 l-3 6 M12 32 l3 6', 'none', 2.2, TP.walnut[1]));
  for (const e of eyeAt) {
    let y = '';
    if (eyes === 'shut') y = tpLine('M-20 -4 Q0 14 20 -4', 3.8);
    else {
      const r = eyes === 'big' ? 30 : 25;
      y = circ(0, 0, r, TP.weld[eyes === 'big' ? 1 : 0], 3.4, TP.ink) + circ(0, 0, eyes === 'big' ? 11 : 14, TP.ink, 0, 'none') + circ(5, -6, 4.4, TP.snow[0], 0, 'none');
      // heavy lids: sleepy, or seasick
      if (eyes === 'half') y += tpShape('M-27 2 C-27 -36 27 -36 27 2Z', p, 'c', 3) + pth('M-18 28 q18 8 36 0', 'none', 2.4, TP.walnut[0]);
    }
    s += g(`translate(${f(e.x)},-6) scale(${f(Math.min(1, e.c * 1.1))},1)`, y);
  }
  // the brow, a V between her eyes, running up into the tufts
  const b = spot(0, 1.02), way = b.x < 0 ? -1 : 1;
  if (b.c > .3) s += g(`translate(${f(b.x * .72)},0) scale(${f(b.c * .92)},1)`, tpShape('M0 -12 C-10 -34 -36 -46 -62 -52 C-40 -60 -14 -56 0 -42 C14 -56 40 -60 62 -52 C36 -46 10 -34 0 -12Z', p, 'b', 3));
  // the beak: from the side it is a hook
  if (b.c > -.1) {
    const side = Math.abs(Math.sin(rad(turn))), w = Math.max(.35, b.c);
    s += g(`translate(${f(b.x)},8) scale(${way},1)`, tpShape(`M${f(-11 * w)} -8 C${f(-6 * w + side * 10)} -16 ${f(6 * w + side * 14)} -16 ${f(11 * w + side * 8)} -6 C${f(10 * w + side * 14)} 8 ${f(4 + side * 12)} 18 ${f(side * 9)} 26 C${f(-6 * w)} 16 ${f(-11 * w)} 4 ${f(-11 * w)} -8Z`, 'weld', 'c', 3) + (o.beak ? g(`translate(${f(side * 10)},18)`, o.beak) : ''));
  }
  // a little woozy wriggle of a mouth, and drops of sweat, when she is sick
  if (o.sick && b.c > .3) s += pth(`M${f(b.x - 16)} 44 q5 -7 10 0 q5 7 10 0 q5 -7 10 0`, 'none', 3, TP.ink) + tpShape('M84 -44 C76 -32 80 -24 86 -24 C92 -24 94 -34 84 -44Z', 'woad1', 'c', 2);
  return `<g class="beasthead">${s}</g>`;
}
// One spread wing, reaching out to the right from (0,0), about 230 long:
// three rows of feathers, the longest at the bottom.
function tpOwlWing(p) {
  let s = '';
  // the long flight feathers, fanned from the wrist
  for (const [a, l] of [[96, 118], [82, 142], [68, 168], [54, 192], [40, 212], [26, 226], [12, 232]]) {
    s += g(`rotate(${a - 18})`, tpShape(`M10 -14 C${f(l * .5)} -22 ${f(l - 12)} -20 ${l} -4 C${f(l - 4)} 14 ${f(l * .5)} 18 10 14Z`, a % 28 ? 'walnut1' : p, 'c', 3) + pth(`M${f(l * .55)} -2 L${f(l - 14)} -2 M${f(l * .62)} -14 l5 26 M${f(l * .76)} -14 l5 26`, 'none', 2.4, TP.walnut[0]));
  }
  s += tpShape('M-20 24 C10 60 84 66 140 22 C168 0 196 -34 186 -48 C140 -66 40 -60 -20 -30Z', p, 'a', 3.6);
  return s + tpFeathers([[18, -14], [50, -20], [82, -26], [114, -32], [146, -36], [28, 12], [62, 8], [96, 0], [128, -8], [44, 34], [80, 28]], TP.walnut[0], 22, 2.6);
}
// The owl, bigger than the third king: 300 tall, 210 wide.
// o.pose: 'sit' | 'wings' (spread, 620 across) | 'sleep'; o.turn: how far her
// head has turned, -180 to 180; o.eyes: 'open' | 'shut' | 'half' | 'big';
// o.sick: true for green; o.beak: drawn at her beak.
function tpOwl(o = {}) {
  const pose = o.pose || 'sit', sleep = pose === 'sleep', p = o.sick ? 'sage1' : 'walnut1', q = o.sick ? 'sage1' : 'lime';
  let s = '';
  // the tail, behind her feet
  s += `<g class="beasttail">${tpShape('M-34 -40 L-30 2 L-10 3 L10 3 L30 2 L34 -40Z', 'walnut', 'c', 3.2)}</g>`;
  if (pose === 'wings') for (const d of [-1, 1]) s += `<g class="beastwing">${g(`translate(${d * 78},-146) scale(${d},1)`, tpOwlWing(p))}</g>`;
  // the body, an egg, and her pale barred front
  s += tpShape('M-92 -190 C-112 -110 -98 -34 -54 -14 C-24 -2 24 -2 54 -14 C98 -34 112 -110 92 -190Z', p, 'b', 4);
  s += tpShape('M-62 -186 C-78 -110 -62 -40 0 -18 C62 -40 78 -110 62 -186Z', q, 'c', 3);
  const f1 = [];
  for (let r = 0; r < 5; r++) for (let i = 0; i < 4 - (r === 4) * 2; i++) f1.push([(i - (3 - (r === 4) * 2) / 2) * 26 + (r % 2 ? 7 : -7) * (r < 4), -144 + r * 25]);
  s += tpFeathers(f1, TP.walnut[1], 17, 3);
  // the folded wings, one down each side
  if (pose !== 'wings') for (const d of [-1, 1]) {
    s += `<g class="beastwing">${tpShape(`M${d * 78} -186 C${d * 116} -160 ${d * 118} -80 ${d * 70} -18 C${d * 54} -50 ${d * 48} -120 ${d * 78} -186Z`, 'walnut1', d > 0 ? 'a' : 'b', 3.6)}` +
      tpFeathers([[84, -140], [76, -116], [96, -116], [70, -90], [90, -88], [74, -62]].map(([x, y]) => [d * x, y]), TP.walnut[0], 18, 2.6) + '</g>';
  }
  // the feet: three thick toes each
  for (const d of [-1, 1]) {
    s += tpShape(`M${d * 16} -22 C${d * 14} -8 ${d * 10} -2 ${d * 14} 0 L${d * 50} 0 C${d * 54} -4 ${d * 48} -12 ${d * 46} -24Z`, 'weld', 'c', 3) + pth(`M${d * 26} -2 l0 -9 M${d * 38} -2 l0 -9`, 'none', 2.6, TP.ink);
  }
  // asleep, her head sinks down into her shoulders
  s += g(`translate(0,${sleep ? -196 : -214})`, tpOwlHead(o, p, q));
  return s;
}

/* ---------- Boots in the margin, while the lion is about ---------- */

// Hiding: gone, but for the tip of a tail puffed up like a bottle brush.
function p5MarginHideLion() {
  const F = CAT.fur, D = CAT.dark;
  // the tail: every hair on end
  let edge = 'M-9 -22';
  const L = [[-13, -34], [-24, -38], [-16, -46], [-29, -54], [-18, -60], [-29, -72], [-17, -75], [-24, -90], [-11, -88], [-10, -104], [0, -95], [10, -106], [12, -90], [25, -92], [18, -78], [30, -74], [19, -63], [30, -56], [17, -49], [25, -39], [13, -35], [9, -22]];
  for (const [x, y] of L) edge += ` L${x} ${y}`;
  let s = `<g class="ctail">${pth(edge + 'Z', F, 2.4)}${pth('M-14 -45 Q0 -38 14 -45 M-16 -61 Q0 -54 16 -61 M-14 -77 Q0 -70 14 -77 M-8 -90 Q0 -85 9 -90', 'none', 4, D)}</g>`;
  // tremble lines
  s += pth('M-38 -84 q-6 6 -2 12 M-40 -62 q-6 6 -2 12 M38 -86 q6 6 2 12 M40 -64 q6 6 2 12', 'none', 2, SEPIA);
  return s + p5HidingStone();
}
// A big smooth stone by the doorstep, about 90 wide and 34 high.
function p5HidingStone() {
  return pth('M-52 0 C-58 -20 -40 -32 -20 -32 C-8 -38 22 -37 32 -29 C50 -28 58 -12 52 0Z', '#cfc3a6', 2.6) + pth('M-36 -20 q10 -7 20 -5 M8 -27 q12 -2 20 4 M-20 -8 l12 3 M24 -10 l10 -2', 'none', 1.6, '#9a8e72') +
    pth('M-56 1 l-3 -9 M-51 1 l0 -11 M50 1 l2 -11 M56 1 l4 -8', 'none', 2, '#6f8a3a');
}
// Peeking: just his eyes, his ears and eight toes over the edge.
function p5MarginPeekLion() {
  let s = `<g class="ctail">${pth('M26 -26 L36 -40 L30 -44 L43 -52 L37 -58 L49 -62 L46 -70 L58 -66 L60 -54 L56 -52 L58 -42 L50 -42 L50 -32 L40 -24Z', CAT.fur, 2.2) + pth('M38 -44 L50 -38 M44 -58 L56 -50', 'none', 3, CAT.dark)}</g>`;
  s += `<g class="chead">${catHead(0, -38, 25, 'wide')}</g>` + p5HidingStone();
  for (const d of [-1, 1]) s += ell(d * 25, -30, 9, 6, CAT.white, 2) + pth(`M${d * 25 - 3} -26 l0 -5 M${d * 25 + 3} -26 l0 -5`, 'none', 1.2);
  return s;
}
P5_MARGIN.hideLion = { draw: p5MarginHideLion, size: 1, dx: -.1, dy: 0, top: 2.9 };
P5_MARGIN.peekLion = { draw: p5MarginPeekLion, size: 1.1, dx: -.1, dy: 0, top: 2.2 };
