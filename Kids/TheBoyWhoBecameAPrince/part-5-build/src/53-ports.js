/* =====================================================================
   PART FIVE: THE THIRD KING IN FOREIGN PORTS (30 December 2026)
   Off the edge of his maps, then to a river city of Song-dynasty China, a
   pepper port in old southern India, and round Baghdad at night. At every
   port everything changes: roofs, boats, trees, clothes, animals and food.
   Only the king, his owl and his ship come from home. He is the foreigner,
   and he is there to learn. Writing is only ever drawn as wavy lines.
   ===================================================================== */

/* ---------- more dyes, and the people of the ports ---------- */

// Three more dyes for far-off lands, each a deep shade and a pale one:
// black (hair, scholars' hats), brown skin (for people who wear a cloth
// round the waist in the heat) and the green of glazed tiles.
const TP_DYES_Ports5 = { sootports: ['#3d3431', '#6e625a'], skinports: ['#8f5836', '#b57c52'], tileports: ['#3c8a72', '#86bda5'] };
Object.assign(TP, TP_DYES_Ports5);
(function dyesPorts5() {
  let d = '';
  for (const name of Object.keys(TP_DYES_Ports5)) TP_DYES_Ports5[name].forEach((c, i) => {
    for (const [k, a] of [['a', 32], ['b', -32], ['c', 90]]) {
      d += `<pattern id="tp-${name}${i}${k}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(${a})">` +
        `<rect width="6" height="6" fill="${c}"/><path d="M0 1.5H6M0 4.5H6" stroke="${tpDarker(c, .2)}" stroke-width="1.2" opacity=".6"/></pattern>`;
    }
  });
  document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${d}</defs></svg>`);
})();

// Things to wear on the head, each drawn round a head of size r centred at
// (0,0), facing right.
const HATS_Ports5 = {
  // China: a soft black cloth wrapped round the head and tied behind
  cloth: r => tpShape(`M${f(r * .86)} ${f(-r * .5)} C${f(r * .8)} ${f(-r * 1.2)} ${f(r * .2)} ${f(-r * 1.5)} ${f(-r * .4)} ${f(-r * 1.42)} C${f(-r * 1.1)} ${f(-r * 1.3)} ${f(-r * 1.2)} ${f(-r * .6)} ${f(-r * 1.02)} ${f(-r * .1)} C${f(-r * .5)} ${f(-r * .5)} ${f(r * .2)} ${f(-r * .5)} ${f(r * .86)} ${f(-r * .5)}Z`, 'sootports', 'c', 2.8) +
    tpLimb(`M${f(-r * 1.02)} ${f(-r * .3)} q${f(-r * .5)} ${f(r * .1)} ${f(-r * .5)} ${f(r * .7)} M${f(-r * 1.02)} ${f(-r * .3)} q${f(-r * .2)} ${f(r * .4)} ${f(-r * .1)} ${f(r * .8)}`, 2.6, 'sootports'),
  // China: a scholar's black hat, with a step at the back and two long
  // stiff wings (the far one half hidden behind it)
  wings: r => tpLimb(`M${f(-r * .7)} ${f(-r * .5)} L${f(-r * 2.3)} ${f(-r * .3)}`, 3.4, 'sootports') +
    tpShape(`M${f(r * .9)} ${f(-r * .46)} L${f(r * .8)} ${f(-r * 1.12)} L${f(r * .06)} ${f(-r * 1.16)} L${f(0)} ${f(-r * 1.74)} L${f(-r * .98)} ${f(-r * 1.62)} L${f(-r * 1.08)} ${f(-r * .2)} C${f(-r * .5)} ${f(-r * .5)} ${f(r * .3)} ${f(-r * .5)} ${f(r * .9)} ${f(-r * .46)}Z`, 'sootports', 'c', 2.8),
  // China: hair combed up into a high knot with a pin through it
  knot: r => circ(-r * .28, -r * 1.38, r * .48, tpFill('sootports', 'a'), 2.8, TP.ink) + tpLimb(`M${f(-r * .9)} ${f(-r * 1.2)} L${f(r * .4)} ${f(-r * 1.5)}`, 2.6, 'weld') + circ(r * .4, -r * 1.5, r * .14, TP.madder[0], 1.8, TP.ink),
  // China: two little buns, for a child
  buns: r => circ(-r * .62, -r * .98, r * .36, tpFill('sootports', 'a'), 2.6, TP.ink) + circ(r * .3, -r * 1.04, r * .36, tpFill('sootports', 'a'), 2.6, TP.ink) + tpLimb(`M${f(-r * .8)} ${f(-r * .72)} l${f(r * .36)} 0 M${f(r * .1)} ${f(-r * .82)} l${f(r * .36)} 0`, 2.4, 'madder'),
  // China: a boatman's wide hat of plaited bamboo
  straw: r => tpShape(`M${f(-r * 1.7)} ${f(-r * .42)} L${f(-r * .1)} ${f(-r * 1.6)} L${f(r * 1.6)} ${f(-r * .56)}Z`, 'weld1', 'a', 2.8) + pth(`M${f(-r * .1)} ${f(-r * 1.5)} L${f(-r * .7)} ${f(-r * .52)} M${f(-r * .1)} ${f(-r * 1.5)} L${f(r * .6)} ${f(-r * .58)}`, 'none', 1.6, TP.inkLight),
  // India: long hair wound into a knot at the back, with a gold earring;
  // flowers round it for the women
  coil: r => circ(-r * 1.06, -r * .18, r * .46, tpFill('sootports', 'a'), 2.8, TP.ink) + circ(-r * .3, r * .46, r * .15, TP.weld[0], 1.8, TP.ink),
  flowers: r => circ(-r * 1.08, -r * .1, r * .5, tpFill('sootports', 'a'), 2.8, TP.ink) + [[-1.5, -.42], [-1.62, -.02], [-1.42, .34], [-1.1, .46]].map(([x, y]) => circ(x * r, y * r, r * .17, TP.snow[0], 1.8, TP.ink)).join('') + circ(-r * .3, r * .48, r * .16, TP.weld[0], 1.8, TP.ink),
  // Baghdad: a turban, wound round and round, its end hanging behind.
  // t: its dye
  turban: (r, t = 'snow') => tpShape(`M${f(-r * .8)} ${f(-r * .5)} C${f(-r * 1.2)} ${f(r * .3)} ${f(-r * 1.3)} ${f(r * .9)} ${f(-r * 1.16)} ${f(r * 1.3)} L${f(-r * .74)} ${f(r * 1.2)} C${f(-r * .8)} ${f(r * .6)} ${f(-r * .7)} ${f(r * .2)} ${f(-r * .5)} ${f(-r * .2)}Z`, t, 'c', 2.6) +
    tpShape(`M${f(r * .98)} ${f(-r * .42)} C${f(r * 1.2)} ${f(-r * 1.06)} ${f(r * .7)} ${f(-r * 1.62)} ${f(-r * .1)} ${f(-r * 1.6)} C${f(-r * 1)} ${f(-r * 1.6)} ${f(-r * 1.5)} ${f(-r * .9)} ${f(-r * 1.16)} ${f(-r * .16)} C${f(-r * .5)} ${f(-r * .5)} ${f(r * .3)} ${f(-r * .56)} ${f(r * .98)} ${f(-r * .42)}Z`, t, 'a', 3) +
    pth(`M${f(-r * 1.2)} ${f(-r * .5)} C${f(-r * .5)} ${f(-r * 1.1)} ${f(r * .3)} ${f(-r * 1.1)} ${f(r * 1.02)} ${f(-r * .74)} M${f(-r * 1.0)} ${f(-r * 1.06)} C${f(-r * .3)} ${f(-r * 1.4)} ${f(r * .4)} ${f(-r * 1.36)} ${f(r * .84)} ${f(-r * 1.14)}`, 'none', 2, TP.inkLight),
  // Baghdad: a tall felt cap, as many scholars wore
  tall: (r, t = 'madder') => tpShape(`M${f(r * .9)} ${f(-r * .5)} L${f(r * .44)} ${f(-r * 1.9)} Q${f(-r * .06)} ${f(-r * 2.16)} ${f(-r * .5)} ${f(-r * 1.86)} L${f(-r * 1.06)} ${f(-r * .3)} C${f(-r * .5)} ${f(-r * .54)} ${f(r * .3)} ${f(-r * .58)} ${f(r * .9)} ${f(-r * .5)}Z`, t, 'c', 2.8) + pth(`M${f(-r * .96)} ${f(-r * .6)} C${f(-r * .4)} ${f(-r * .84)} ${f(r * .3)} ${f(-r * .88)} ${f(r * .82)} ${f(-r * .78)}`, 'none', 2.6, TP.weld[1])
};
// A person of the ports: tpPerson, with their own hat and clothes on top.
// sp.hat: a name from the list above; sp.hatDye: its colour; sp.collar: a
// dye for the band of a robe round the neck; sp.wrap: a dye for a
// cloth wound round the waist and down to the calves; sp.shawl: a dye for
// a cloth over the far shoulder and across the chest.
function personPorts5(sp, o = {}) {
  const r = sp.H * .11, cx = r * .12, cy = -sp.H + r, sy = -sp.H + r * 2 + 3, wy = -sp.H * .5;
  let s = '';
  if (sp.wrap) {
    // the wrap, worn over the legs, with its pleats and a border
    const hem = -sp.H * .11, st = (o.stride ?? .4) * 9;
    s += tpShape(`M-19 ${f(wy - 5)} L20 ${f(wy - 5)} C30 ${f(wy + 26)} ${f(30 + st)} ${f(hem - 20)} ${f(28 + st)} ${f(hem)} L${f(-24 - st)} ${f(hem)} C${f(-26 - st)} ${f(hem - 20)} -26 ${f(wy + 26)} -19 ${f(wy - 5)}Z`, sp.wrap, 'b', 3);
    s += pth(`M4 ${f(wy + 4)} C2 ${f(wy + 34)} 6 ${f(hem - 20)} 4 ${f(hem - 8)} M12 ${f(wy + 4)} C14 ${f(wy + 34)} 16 ${f(hem - 20)} 17 ${f(hem - 8)}`, 'none', 2, TP.inkLight) + pth(`M${f(-23 - st)} ${f(hem - 5)} L${f(27 + st)} ${f(hem - 5)}`, 'none', 4, TP[sp.edge || 'madder'][0]);
  }
  if (sp.shawl) s += tpShape(`M-12 ${f(sy + 2)} L2 ${f(sy - 5)} C10 ${f(sy + 20)} 16 ${f(wy - 20)} 19 ${f(wy - 4)} L2 ${f(wy - 2)} C-2 ${f(wy - 24)} -10 ${f(sy + 24)} -12 ${f(sy + 2)}Z`, sp.shawl, 'c', 2.6);
  // the near arm again, over the clothes
  if (sp.wrap || sp.shawl) {
    const { S, near: [ex, ey, hx, hy] } = tpArms(sp, o.arms);
    s += tpLimb(`M${S[0]} ${f(S[1])} L${ex} ${f(ey)} L${hx} ${f(hy)}`, sp.thin ? 9 : 11, sp.tunic) + circ(hx, hy, 6.5, sp.skin, 2.6, TP.ink);
    if (o.hold) s += g(`translate(${hx},${f(hy)})`, o.hold);
  }
  // the band of the collar, crossed over at the front
  if (sp.collar) s += tpLimb(`M${f(-r * .5)} ${f(sy - 3)} Q${f(cx)} ${f(sy + 6)} ${f(r * .72)} ${f(sy - 2)}`, 4, sp.collar);
  if (sp.hat) s += g(`translate(${f(cx)},${f(cy)})`, HATS_Ports5[sp.hat](r, sp.hatDye));
  // drawn without the lean, then leant all together
  const all = tpPerson(sp, Object.assign({}, o, { lean: 0 })) + s;
  return o.lean ? g(`rotate(${o.lean})`, all) : all;
}
// The same person sitting cross-legged on the ground: everything above the
// hips, brought down to sit, with the legs folded in front. id: for the
// clip. sp.lap: a dye for a robe spread over the knees.
function seatPorts5(id, sp, o = {}) {
  const drop = seatDropPorts5(sp), cut = -sp.H * .27 + 2;
  let s = `<clipPath id="${id}"><rect x="-170" y="${f(-sp.H - 120)}" width="340" height="${f(sp.H + 120 + cut)}"/></clipPath>`;
  const legs = sp.lap || sp.wrap || sp.hose, w = sp.lap ? 17 : 14;
  s += tpLimb('M-6 -20 L-40 -12 L0 -7', w, legs) + ell(6, -6, 11, 6, sp.lap || !sp.wrap ? TP.walnut[0] : sp.skin, 2.6, TP.ink);
  s += g(`translate(0,${f(drop)})`, g('', (sp.crown ? tpPerson(sp, o) : personPorts5(sp, o)), { 'clip-path': `url(#${id})` }));
  s += tpLimb('M8 -20 L46 -13 L4 -6', w, legs) + ell(-4, -4, 11, 6, sp.lap || !sp.wrap ? TP.walnut[0] : sp.skin, 2.6, TP.ink);
  if (sp.lap) s += tpShape('M-30 -24 C-54 -22 -58 -6 -48 0 L54 0 C62 -8 56 -22 28 -26 C10 -16 -10 -16 -30 -24Z', sp.lap, 'a', 3) + pth('M-34 -4 C-14 -16 14 -14 36 -4', 'none', 2.2, TP.inkLight);
  return s;
}
function seatDropPorts5(sp) { return sp.H * .27 - 14; }
// Where a sitting person's hand is, in the picture.
function seatHandPorts5(x, gy, k, sp, arms, face = 1, which = 'near') {
  const [px, py] = tpArms(sp, arms)[which].slice(2);
  return [x + face * k * px, gy + k * (py + seatDropPorts5(sp))];
}
// Lines that stand for writing, n of them, w wide, from (x, y) down: some
// curling, some up and down, some in dashes, so that each scholar's looks
// different; but never real letters.
function linesPorts5(x, y, w, n, gap, kind = 0, sw = 1.8) {
  let d = '', dash = {};
  for (let i = 0; i < n; i++) {
    const yy = y + i * gap, l = w * [1, .86, .94, .7][i % 4];
    if (kind === 1) { d += `M${f(x)} ${f(yy)}`; for (let q = 0; q < l; q += 6) d += ` l3 ${q % 12 ? 3 : -3} l3 ${q % 12 ? -3 : 3}`; }
    else if (kind === 2) { d += `M${f(x)} ${f(yy)} l${f(l)} 0`; dash = { 'stroke-dasharray': '7 5 3 5' }; }
    else { d += `M${f(x)} ${f(yy)}`; for (let q = 0; q < l; q += 12) d += ' q3 -4 6 0 q3 4 6 0'; }
  }
  return pth(d, 'none', sw, TP.ink, dash);
}
// Hanging greenery and trees of the far lands.
// A palm: a leaning ringed trunk and a crown of long fronds. Foot at
// (x, gy), h tall; lean: how far its top is to the side. nuts: a dye.
function palmPorts5(x, gy, h, lean = 0, nuts = 'walnut') {
  const tx = x + lean, ty = gy - h, w = h * .035;
  let s = tpShape(`M${f(x - w * 1.4)} ${gy} Q${f(x + lean * .2 - w)} ${f(gy - h * .5)} ${f(tx - w * .7)} ${f(ty)} L${f(tx + w * .7)} ${f(ty)} Q${f(x + lean * .2 + w)} ${f(gy - h * .5)} ${f(x + w * 1.4)} ${gy}Z`, 'walnut1', 'c', 3);
  for (let t = .1; t < .95; t += .09) {
    const cx = (1 - t) * (1 - t) * x + 2 * t * (1 - t) * (x + lean * .2) + t * t * tx, cy = gy - h * t;
    s += pth(`M${f(cx - w * .9)} ${f(cy)} Q${f(cx)} ${f(cy + 5)} ${f(cx + w * .9)} ${f(cy)}`, 'none', 2, TP.walnut[0]);
  }
  const L = h * .36 + 20;
  for (const [a, k, dye] of [[-168, .8, 'sage1'], [-12, .8, 'sage1'], [-140, 1, 'sage'], [-40, 1, 'sage'], [-105, .8, 'sage1'], [-72, .8, 'sage1'], [165, .95, 'sage'], [15, .95, 'sage']]) {
    const r = a * Math.PI / 180, l = L * k, ex = Math.cos(r) * l, ey = Math.sin(r) * l * .7 + l * .34, mx = ex * .55, my = Math.sin(r) * l * .8 - l * .1;
    s += tpShape(`M${f(tx)} ${f(ty)} Q${f(tx + mx)} ${f(ty + my - l * .13)} ${f(tx + ex)} ${f(ty + ey)} Q${f(tx + mx * .9)} ${f(ty + my + l * .14)} ${f(tx)} ${f(ty)}Z`, dye, 'b', 2.6);
    s += pth(`M${f(tx)} ${f(ty)} Q${f(tx + mx)} ${f(ty + my)} ${f(tx + ex)} ${f(ty + ey)}`, 'none', 1.8, tpDarker(TP.sage[0], .3));
  }
  for (const [dx, dy] of [[-8, 8], [8, 9], [0, 15]]) s += circ(tx + dx, ty + dy, h * .024 + 3, tpFill(nuts, 'a'), 2.2, TP.ink);
  return s;
}

/* ---------- page 29: PastMaps5 ---------- */

// The torn edge of the king's biggest map, down across the picture.
const TORN_PastMaps5 = (() => {
  const r = rng(2901), pts = [];
  for (let i = 0; i <= 38; i++) { const t = i / 38; pts.push([f(424 - 96 * t + 20 * Math.sin(t * 9) + (r() - .5) * 20), f(TP_TOP + t * (TP_BOTTOM - TP_TOP))]); }
  return pts;
})();
// A little place drawn on the map: a patch of land with a castle, a
// spire or a farm on it. Drawn the way he draws his own home.
function placePastMaps5(x, y, k, kind, flag) {
  let s = '';
  if (kind === 'castle') {
    s += tpShape('M-30 0 L-30 -24 L-22 -24 L-22 -18 L-12 -18 L-12 -42 L-4 -42 L-4 -36 L4 -36 L4 -42 L12 -42 L12 -18 L22 -18 L22 -24 L30 -24 L30 0Z', 'oat1', 'a', 2.8) + tpShape('M-6 0 L-6 -10 Q0 -17 6 -10 L6 0Z', 'walnut', 'c', 2);
    s += tpLimb('M0 -42 L0 -62', 2.4, 'walnut') + tpShape('M1 -63 L20 -57 L1 -51Z', flag, 'c', 2);
  } else if (kind === 'spire') {
    s += tpShape('M-24 0 L-24 -16 L-2 -28 L20 -16 L20 0Z', 'madder1', 'a', 2.6) + tpShape('M12 0 L12 -32 L20 -58 L28 -32 L28 0Z', 'slate1', 'c', 2.6);
  } else {
    s += tpShape('M-24 0 L-24 -14 L24 -14 L24 0Z', 'lime', 'a', 2.4) + tpShape('M-30 -12 L-16 -32 L16 -32 L30 -12Z', 'weld', 'c', 2.6);
  }
  return g(`translate(${x},${y}) scale(${k})`, s);
}
// The map itself: the sea in pale ink, home at the top with its red flag,
// the neighbours' lands all down the coast, each with its castle, and the
// ship's way past them in red stitches, off the edge.
function mapPastMaps5() {
  const edge = TORN_PastMaps5.map(p => p.join(' ')).join(' L');
  const sheet = `M0 ${TP_TOP} L${edge} L0 ${TP_BOTTOM}Z`;
  let s = pth(sheet, tpFill('lime', 'a'), 0, 'none');
  const r = rng(2902);
  for (let i = 0; i < 26; i++) { const x = 180 + r() * 150, y = 80 + r() * 640; s += pth(`M${f(x)} ${f(y)} q6 -5 12 0 q6 5 12 0`, 'none', 2, TP.woad[1]); }
  // the coast, with a blue line along it
  const land = 'M0 58 L150 58 C176 92 128 120 150 158 C170 192 226 188 224 230 C222 264 168 262 160 300 C152 336 212 340 218 380 C222 416 168 424 160 458 C152 492 196 506 190 548 C186 590 146 596 150 642 C154 690 176 700 170 742 L0 742Z';
  s += pth(land, 'none', 13, TP.woad[1]) + tpShape(land, 'sage1', 'b', 3);
  // the lines between one land and the next
  s += pth('M0 210 C60 196 90 180 150 168 M0 372 C60 350 100 330 158 306 M0 520 C60 500 100 476 158 462', 'none', 3, TP.walnut[0], { 'stroke-dasharray': '10 7' });
  s += placePastMaps5(74, 158, 1.25, 'castle', 'madder') + placePastMaps5(160, 238, .95, 'spire') + placePastMaps5(66, 304, .95, 'farm') + placePastMaps5(64, 454, .95, 'castle', 'sage') + placePastMaps5(158, 402, .95, 'castle', 'weld') + placePastMaps5(70, 660, 1, 'spire') + placePastMaps5(146, 556, .8, 'farm');
  for (const [x, y] of [[24, 236], [48, 246], [116, 516], [22, 570], [112, 700], [24, 716], [24, 112], [124, 112]]) s += tpTree(x, y, 40, 'sage', 'a');
  // the way he has come: down past them all, and off the edge
  s += pth('M170 126 C250 130 268 200 262 290 C256 390 236 440 246 510 C254 566 290 602 342 612', 'none', 5, TP.madder[0], { 'stroke-dasharray': '13 10' });
  // the torn edge: a pale band of torn threads, then the edge itself
  const inner = TORN_PastMaps5.map(([x, y], i) => `${f(x - 9 - (i % 3) * 3)} ${y}`).reverse().join(' L');
  s += pth(`M${edge} L${inner}Z`, TP.snow[0], 0, 'none') + pth(`M${inner}`, 'none', 1.4, TP.inkLight) + tpLine(`M${edge}`, 3.4);
  return s;
}
// The Southern Cross and the two bright stars that point to it, from their
// true places in the sky, tilted as it rises: [x, y, size].
const CROSS_PastMaps5 = (() => {
  // hours and degrees: the top star, the foot, the two arms, the little
  // fifth star, then the two pointers
  const S = [[12.5194, -57.113, 17], [12.4433, -63.099, 20], [12.7954, -59.689, 19], [12.2524, -58.749, 14], [12.356, -60.401, 8], [14.0637, -60.373, 18], [14.6601, -60.834, 21]];
  const rad = Math.PI / 180, d0 = -60 * rad, K = 20.5, tilt = -13 * rad;
  return S.map(([h, d, r]) => {
    const a = (h - 12.5) * 15 * rad, D = d * rad, c = Math.sin(d0) * Math.sin(D) + Math.cos(d0) * Math.cos(D) * Math.cos(a);
    // east is to the left, for someone looking up and south
    const x = -Math.cos(D) * Math.sin(a) / c / rad * K, y = -(Math.cos(d0) * Math.sin(D) - Math.sin(d0) * Math.cos(D) * Math.cos(a)) / c / rad * K;
    return [f(1096 + x * Math.cos(tilt) - y * Math.sin(tilt)), f(184 + x * Math.sin(tilt) + y * Math.cos(tilt)), r];
  });
})();

// Night, and the ship sails right off the edge of the map. On the left is
// the map, with home and the neighbours' lands and the ship's way past them
// in red stitches; its edge is torn, and beyond it is the real dark sea,
// with stars the king has never seen, the Southern Cross among them. He
// holds a map that is no use at all now. The enormous owl is green with
// seasickness and hugs the mast.
function pPastMaps5() {
  const SX = 608, SY = 636, SK = 1, HZ = 470;
  let s = tpGround();
  // the night and the sea
  s += rct(0, TP_TOP, 1200, HZ - TP_TOP, tpFill('woad', 'c'), 0, 'none') + rct(0, TP_TOP, 1200, HZ - TP_TOP, TP.ink, 0, 'none', { opacity: .46 });
  s += rct(0, HZ, 1200, 60, tpFill('woad', 'c'), 0, 'none') + tpLine(`M0 ${HZ} L1200 ${HZ}`, 3);
  const C = CROSS_PastMaps5, keep = C.map(([x, y]) => [x, y, 56]).concat([[1096, 184, 110]]), r = rng(2903);
  let stars = '';
  for (let i = 0, n = 0; i < 700 && n < 36; i++) {
    const x = 440 + r() * 740, y = 76 + r() * (HZ - 100);
    if (x > SX - 226 && x < SX + 186 && y > 150) continue;
    if (keep.some(([kx, ky, d]) => Math.hypot(x - kx, y - ky) < d)) continue;
    keep.push([x, y, 50]);
    stars += tpStar(x, y, 5 + r() * 6, r() < .3 ? 'weld1' : 'snow');
    n++;
  }
  s += stars;
  // the Southern Cross (tap it: its lines are drawn, star to star)
  let cross = rct(800, 74, 390, 340, 'transparent', 0, 'none');
  cross += pth(`M${C[0][0]} ${C[0][1]} L${C[1][0]} ${C[1][1]}`, 'none', 5, TP.weld[1], { pathLength: 1, class: 'lnPastMaps5' }) + pth(`M${C[3][0]} ${C[3][1]} L${C[2][0]} ${C[2][1]}`, 'none', 5, TP.weld[1], { pathLength: 1, class: 'lnPastMaps5 ln2PastMaps5' });
  for (const [x, y, q] of C) cross += circ(x, y, q * 1.5, TP.weld[1], 0, 'none', { opacity: .16 });
  cross += `<g class="starsPastMaps5">${C.slice(0, 5).map(([x, y, q], i) => tpStar(x, y, q, i ? 'snow' : 'weld1')).join('')}</g>` + C.slice(5).map(([x, y, q]) => tpStar(x, y, q, 'snow')).join('');
  s += `<g data-tap="crossPastMaps5" data-px="1096" data-py="130">${cross}</g>`;
  // the far waves
  s += p5WaveRow(506, 10, 90, 20, 'a') + p5WaveRow(548, 14, 120, 70, 'b') + p5WaveRow(596, 18, 150, 0, 'c');
  // the map, with the ship half off it
  s += mapPastMaps5();

  // the ship, and everyone on board
  const K = TP_KING3, sailors = TP_SAILORS;
  const look = tpAt(P5S.mast - 18, P5S.nest + 26, tpPerson(sailors[2], { arms: 'point', mouth: 'o', eyes: 'big' }), 1, .4);
  const ship = p5Ship({ id: 'p5cPastMaps5', sail: 'full', lookout: look });
  let crew = p5Aboard(-212, P5S.castleFloor, sailors[3], { arms: 'push', eyes: 'big', mouth: 'o' }) + tpLimb(`M-196 ${P5S.castleFloor} L-176 -148`, 5, 'walnut');
  crew += p5Aboard(212, P5S.castleFloor, sailors[1], { arms: 'skyward', mouth: 'o', eyes: 'big' });
  // the king, with his map held out: the known world in one corner, and
  // all the rest of it blank
  const map = g('rotate(6)', tpShape('M-24 -46 C-4 -52 24 -40 46 -48 L44 26 C24 34 0 20 -22 28Z', 'lime', 'a', 2.8) + tpShape('M-23 -45 C-14 -48 -8 -48 -2 -47 C2 -38 -8 -34 -6 -26 C-6 -18 -16 -16 -23 -16Z', 'sage1', 'b', 2) + pth('M-14 -10 C0 0 10 -10 20 2', 'none', 2.6, TP.madder[0], { 'stroke-dasharray': '5 4' }));
  crew += p5Aboard(-100, P5S.waistFloor, K, { arms: 'read', eyes: 'big', mouth: 'o', hold: map });
  // the owl, hugging the mast with one wing
  const owl = cls => {
    let o = tpOwl({ sick: true, eyes: cls === 'green2PastMaps5' ? 'shut' : 'half' });
    if (cls === 'green2PastMaps5') o = o.replace(/tp-sage1/g, 'tp-sage0') + ell(-52, -196, 16, 11, TP.sage[1], 0, 'none', { opacity: .7 }) + ell(52, -196, 16, 11, TP.sage[1], 0, 'none', { opacity: .7 });
    return `<g class="${cls}">${o}</g>`;
  };
  const wing = tpShape('M-54 -186 C-82 -194 -112 -184 -138 -166 C-154 -172 -174 -164 -170 -152 C-182 -146 -180 -134 -168 -132 C-174 -122 -166 -112 -152 -116 C-128 -100 -88 -66 -48 -48 C-36 -92 -36 -146 -54 -186Z', 'walnut1', 'b', 3.4) + pth('M-164 -150 L-136 -146 M-164 -133 L-134 -130 M-150 -118 L-126 -120', 'none', 2.6, TP.walnut[0]) + tpFeathers([[-104, -160], [-78, -168], [-114, -134], [-88, -142], [-64, -148], [-94, -114], [-68, -122], [-72, -92], [-54, -98]], TP.walnut[0], 18, 2.6);
  const oy = P5S.waistFloor + 6;
  crew += `<g class="owlPastMaps5" data-tap="owlPastMaps5" data-px="${SX + 60}" data-py="${SY - 260}">${g(`translate(62,${oy}) rotate(-5) scale(${P5S.pk})`, owl('green1PastMaps5') + owl('green2PastMaps5') + wing)}</g>`;
  s += `<g class="shipPastMaps5">${g(`translate(${SX},${SY}) scale(${SK})`, ship.back + crew + ship.front)}</g>`;
  // the near waves, which stop at the torn edge of the map
  s += `<clipPath id="p5cPastMaps5m"><path d="M${TORN_PastMaps5.map(p => p.join(' ')).join(' L')} L1200 742 L1200 58Z"/></clipPath>` + g('', p5WaveRow(652, 24, 190, 40, 'a') + p5WaveRow(706, 24, 240, 120, 'b'), { 'clip-path': 'url(#p5cPastMaps5m)' });
  // the robin, on a corner of the map
  s += tpRobin(372, 118, .72, false);
  return s + tpBorder('waves', tpSunAt(16.4));
}
function tapOwl_PastMaps5(c) {
  c.once(c.el.closest('svg'), 'queasyPastMaps5', 3200);
  c.pop(690, 340, 'hoooo…', 36, 500);
}
function tapCross_PastMaps5(c) {
  c.once(c.el.closest('svg'), 'drawingPastMaps5', 3800);
  c.pop(1010, 380, 'the Southern Cross!', 30, 1300);
}

// Beside it: why the stars change. The Earth is round. A ship far north
// sees the North Star high in the sky; at the equator it is right down on
// the horizon; further south the bulge of the Earth hides it, and new
// stars have come up. True from anywhere: it says which way each looks.
function vPastMaps5() {
  let s = vigSheet('New Stars in the South', 529, 32);
  // the Earth, with its equator, and the North Star straight above the
  // North Pole
  const cx = 142, cy = 298, R = 98;
  s += circ(cx, cy, R, '#8fb8dc', 2.6, SEPIA);
  const lands = 'M88 232 C104 214 134 210 146 224 C156 236 130 244 132 260 C134 276 108 282 96 268 C84 258 78 244 88 232Z M116 300 C138 292 160 306 158 326 C156 348 142 366 132 372 C124 358 122 340 112 326 C106 316 108 304 116 300Z';
  s += pth(lands, '#d9c49a', 1.6, SEPIA) + hatchFill(lands, 'hatch', .35);
  s += pth(`M${cx - R} ${cy} Q${cx} ${cy + 24} ${cx + R} ${cy}`, 'none', 1.8, SEPIA, { 'stroke-dasharray': '7 5' });
  s += ln(cx, 200, cx, 160, SEPIA, 2, { 'stroke-dasharray': '6 5' }) + star4(cx, 128, 22, GOLD);
  s += note(cx + 24, 122, 'North', 24) + note(cx + 24, 146, 'Star', 24);
  // the ship in three places down the side, each standing on the Earth
  const ship = g('scale(1.15)', pth('M-15 -4 L15 -4 L10 4 L-11 4Z', '#a87d53', 1.4, SEPIA) + ln(0, -4, 0, -27, '#6a4327', 2) + pth('M-9 -24 L9 -24 C12 -17 12 -11 9 -7 L-9 -7 C-6 -11 -6 -17 -9 -24Z', '#f7edd3', 1.4, SEPIA));
  const rows = [[-46, 162], [0, 284], [38, 406]];
  rows.forEach(([a, y], i) => {
    const t = a * Math.PI / 180, x0 = cx + R * Math.cos(t), y0 = cy + R * Math.sin(t);
    s += g(`translate(${f(x0)},${f(y0)}) rotate(${a + 90})`, ship);
    s += circ(x0 - 26 * Math.cos(t), y0 - 26 * Math.sin(t), 13, '#f7edd3', 1.4, SEPIA) + note(x0 - 26 * Math.cos(t), y0 - 26 * Math.sin(t) + 8, String(i + 1), 24, 'middle');
    // what the sailors see from there: sky, sea and stars
    const X = 326, W = 118, H = 92, top = y - 52, sea = top + 68;
    s += rct(X, top, W, H, '#33506e', 0, 'none') + rct(X, sea, W, H - 68, '#6d9cc6', 0, 'none') + ln(X, sea, X + W, sea, SEPIA, 2);
    for (const [dx, dy] of [[12, 14], [100, 30], [26, 44], [104, 56], [84, 12]]) if (!(i === 2 && dx > 80 && dy < 20)) s += circ(X + dx, top + dy, 1.8, '#f7edd3', 0, 'none');
    if (i < 2) { s += star4(X + W / 2, i ? sea - 9 : top + 18, 13, '#f3d34a'); }
    else {
      const P = [[62, 8, 7], [56, 58, 8], [40, 32, 7], [76, 24, 7], [68, 40, 3.6]];
      s += pth(`M${X + 62} ${top + 8} L${X + 56} ${top + 58} M${X + 40} ${top + 32} L${X + 76} ${top + 24}`, 'none', 1.6, '#f3d34a') + P.map(([dx, dy, q]) => star4(X + dx, top + dy, q, '#f7edd3')).join('');
    }
    s += rct(X, top, W, H, 'none', 2.4, SEPIA) + circ(X, top, 15, '#f7edd3', 1.6, SEPIA) + note(X, top + 8, String(i + 1), 24, 'middle');
    const words = [['up high'], ['very low'], ['gone! New', 'stars rise']][i];
    s += note(X + W + 12, top + (words.length > 1 ? 40 : 54), words[0], 24) + (words[1] ? note(X + W + 12, top + 68, words[1], 24) : '');
  });
  s += note(142, 436, 'the round', 24, 'middle') + note(142, 462, 'Earth hides it', 24, 'middle');
  return s;
}
const ROBIN_PastMaps5 = null;
const TAPS_PastMaps5 = { owlPastMaps5: tapOwl_PastMaps5, crossPastMaps5: tapCross_PastMaps5 };
const NOTE_PastMaps5 = 'Tapestry night. On the left lies the king’s map: home at the top with its red flag, and all down the coast the neighbours’ lands, each with its own castle, spire or farm. Red stitches show the way he has come, past every one of them, and right off the edge. The edge is torn paper, and beyond it is the real sea, dark and wide. The ship is sailing out over the tear under stars the king has never seen, with the Southern Cross high on the right and the two bright stars that point to it. The king holds out a little map that has hardly anything on it. Beside him the enormous owl is green and seasick, with one wing wrapped round the mast. The robin sits on the map. Tap the owl: the ship rolls and she turns even greener, “hoooo…”. Tap the stars: golden lines join up the Southern Cross. Beside it, the round Earth with a ship in three places. Far north, the North Star is up high; at the equator it is very low; and in the south the round Earth hides it, and new stars rise.';

/* ---------- page 31: China5 ---------- */

// The people of the river city: working people in short jackets with
// crossed collars and trousers, a scholar in a long robe and a black hat
// with stiff wings, a woman in a long skirt, and children.
const FOLK_China5 = {
  papermaker: { H: 190, skin: TP_SKIN[1], hair: 'sootports', tunic: 'woad1', k: 'a', hose: 'oat1', collar: 'snow', hat: 'cloth', sleeves: 'rolled' },
  printer: { H: 194, skin: TP_SKIN[1], hair: 'sootports', beard: 'short', tunic: 'oat', k: 'b', hose: 'slate', collar: 'slate', hat: 'cloth', apron: 'slate1' },
  scholar: { H: 200, skin: TP_SKIN[0], hair: 'sootports', beard: 'short', tunic: 'tileports1', k: 'c', hose: 'walnut', gown: true, collar: 'snow', trim: 'tileports', hat: 'wings' },
  woman: { H: 184, skin: TP_SKIN[0], hair: 'sootports', tunic: 'madder1', k: 'a', hose: 'walnut', gown: true, collar: 'weld1', trim: 'madder', hat: 'knot' },
  cook: { H: 188, skin: TP_SKIN[1], hair: 'sootports', tunic: 'weld1', k: 'b', hose: 'woad', collar: 'snow', hat: 'cloth', apron: 'snow' },
  girl: { H: 134, skin: TP_SKIN[1], hair: 'sootports', tunic: 'madder', k: 'b', hose: 'oat', collar: 'weld1', hat: 'buns', thin: true },
  boy: { H: 122, skin: TP_SKIN[0], hair: 'sootports', tunic: 'sage1', k: 'c', hose: 'walnut1', collar: 'snow', hat: 'buns', thin: true },
  boatman: { H: 188, skin: TP_SKIN[1], hair: 'sootports', tunic: 'walnut1', k: 'a', hose: 'oat1', collar: 'oat', hat: 'straw' }
};
// A roof of round grey tiles, its long slopes curving down and its corners
// turning up. The eaves run from x0 to x1 at y; the ridge is h higher.
function roofChina5(x0, x1, y, h, o = {}) {
  const w = x1 - x0, a = o.inset ?? w * .2, r0 = x0 + a, r1 = x1 - a, ry = y - h, up = o.up ?? Math.min(22, h * .24), dye = o.dye || 'slate', q = o.gap || 13;
  const eave = `Q${f(x0 + w * .06)} ${y + 1} ${f(x0 + w * .16)} ${y + 2} L${f(x1 - w * .16)} ${y + 2} Q${f(x1 - w * .06)} ${y + 1} ${f(x1)} ${f(y - up)}`;
  let s = tpShape(`M${f(x0)} ${f(y - up)} ${eave} C${f(x1 - a * .5)} ${f(y - h * .24)} ${f(r1 + a * .1)} ${f(y - h * .6)} ${f(r1)} ${f(ry)} L${f(r0)} ${f(ry)} C${f(r0 - a * .1)} ${f(y - h * .6)} ${f(x0 + a * .5)} ${f(y - h * .24)} ${f(x0)} ${f(y - up)}Z`, dye, 'c', 3.2);
  // the rows of tiles, from the ridge to the eaves, and the round tile ends
  let d = '';
  const n = Math.round(w / q), lift = t => up * Math.pow(Math.max(0, Math.abs(t - .5) * 2 - .68) / .32, 2);
  for (let i = 1; i < n; i++) {
    const t = i / n, bx = x0 + w * t, tx = r0 + (r1 - r0) * t, by = y - 3 - lift(t);
    d += `M${f(tx)} ${f(ry + 4)} Q${f(tx + (bx - tx) * .3)} ${f(y - h * .4)} ${f(bx)} ${f(by - 2)} `;
  }
  s += pth(d, 'none', 2, tpDarker(TP[dye.replace(/\d$/, '')][+(dye.slice(-1) === '1')], .34));
  for (let i = 1; i < n; i++) { const t = i / n; s += circ(x0 + w * t, y - 1 - lift(t), q * .27, TP.slate[1], 1.4, TP.ink); }
  // the ridge, its ends curling up
  return s + tpShape(`M${f(r0 - 8)} ${f(ry - 15)} C${f(r0 - 12)} ${f(ry - 6)} ${f(r0 - 6)} ${f(ry - 4)} ${f(r0 + 8)} ${f(ry - 6)} L${f(r1 - 8)} ${f(ry - 6)} C${f(r1 + 6)} ${f(ry - 4)} ${f(r1 + 12)} ${f(ry - 6)} ${f(r1 + 8)} ${f(ry - 15)} C${f(r1 + 16)} ${f(ry - 4)} ${f(r1 + 8)} ${f(ry + 5)} ${f(r1)} ${f(ry + 5)} L${f(r0)} ${f(ry + 5)} C${f(r0 - 8)} ${f(ry + 5)} ${f(r0 - 16)} ${f(ry - 4)} ${f(r0 - 8)} ${f(ry - 15)}Z`, dye === 'slate' ? 'sootports1' : 'slate', 'c', 2.6);
}
// A small house across the river: white walls, red posts and a tiled roof.
function houseChina5(x, gy, w, h, rh) {
  let s = tpShape(`M${x - w / 2} ${gy} L${x - w / 2} ${gy - h} L${x + w / 2} ${gy - h} L${x + w / 2} ${gy}Z`, 'lime', 'a', 2.6);
  for (let i = 0; i <= 3; i++) s += tpLimb(`M${f(x - w / 2 + 4 + i * (w - 8) / 3)} ${gy} L${f(x - w / 2 + 4 + i * (w - 8) / 3)} ${gy - h}`, 4, 'madder');
  s += tpShape(`M${f(x - w * .14)} ${gy} L${f(x - w * .14)} ${f(gy - h * .8)} L${f(x + w * .14)} ${f(gy - h * .8)} L${f(x + w * .14)} ${gy}Z`, 'walnut', 'c', 2);
  return s + roofChina5(x - w / 2 - 20, x + w / 2 + 20, gy - h + 6, rh, { gap: 11 });
}
// A tall pagoda, eight storeys, each with its own little curved roof.
function pagodaChina5(x, gy, k) {
  let s = tpShape('M-46 0 L-42 -12 L42 -12 L46 0Z', 'oat', 'a', 2.6), y = -12, w = 34;
  for (let i = 0; i < 8; i++) {
    const h = 25 - i * 1.2;
    s += tpShape(`M${f(-w)} ${f(y)} L${f(-w + 1)} ${f(y - h)} L${f(w - 1)} ${f(y - h)} L${f(w)} ${f(y)}Z`, 'walnut1', 'b', 2.6) + tpShape(`M-6 ${f(y)} L-6 ${f(y - h * .5)} Q0 ${f(y - h * .84)} 6 ${f(y - h * .5)} L6 ${f(y)}Z`, 'sootports', 'c', 1.8);
    y -= h;
    s += tpShape(`M${f(-w - 13)} ${f(y - 5)} Q${f(-w - 2)} ${f(y + 3)} ${f(-w + 8)} ${f(y + 3)} L${f(w - 8)} ${f(y + 3)} Q${f(w + 2)} ${f(y + 3)} ${f(w + 13)} ${f(y - 5)} Q${f(w - 2)} ${f(y - 7)} ${f(w - 5)} ${f(y - 11)} L${f(-w + 5)} ${f(y - 11)} Q${f(-w + 2)} ${f(y - 7)} ${f(-w - 13)} ${f(y - 5)}Z`, 'tileports', 'c', 2.4);
    y -= 10; w -= 2.7;
  }
  s += tpLimb(`M0 ${f(y)} L0 ${f(y - 38)}`, 4, 'weld');
  for (const [dy, r] of [[-8, 9], [-18, 7], [-27, 5]]) s += ell(0, y + dy, r, 3.4, TP.weld[0], 2, TP.ink);
  return g(`translate(${x},${gy}) scale(${k})`, s);
}
// A weeping willow by the river. Foot at (x, gy), h tall.
function willowChina5(x, gy, h, seed) {
  const r = rng(seed);
  let s = tpLimb(`M${x} ${gy} C${x - h * .06} ${gy - h * .3} ${x + h * .08} ${gy - h * .5} ${x} ${gy - h * .72}`, h * .07, 'walnut') + tpLimb(`M${x + 2} ${gy - h * .5} Q${x + h * .1} ${gy - h * .7} ${x + h * .2} ${gy - h * .76}`, h * .035, 'walnut');
  s += tpShape(`M${x - h * .3} ${gy - h * .66} C${x - h * .34} ${gy - h * .96} ${x - h * .02} ${gy - h * 1.06} ${x + h * .1} ${gy - h * .98} C${x + h * .34} ${gy - h * .98} ${x + h * .4} ${gy - h * .76} ${x + h * .32} ${gy - h * .64} C${x + h * .1} ${gy - h * .74} ${x - h * .1} ${gy - h * .74} ${x - h * .3} ${gy - h * .66}Z`, 'sage1', 'a', 2.8);
  for (let i = 0; i < 13; i++) {
    const px = x - h * .32 + i * h * .056, top = gy - h * (.72 + Math.sin(i / 12 * Math.PI) * .16), l = h * (.3 + r() * .22), sw = (r() - .5) * 10;
    s += pth(`M${f(px)} ${f(top)} q${f(sw)} ${f(l * .5)} ${f(sw * .5)} ${f(l)}`, 'none', 7, TP.ink) + pth(`M${f(px)} ${f(top)} q${f(sw)} ${f(l * .5)} ${f(sw * .5)} ${f(l)}`, 'none', 3.8, TP.sage[i % 2]);
  }
  return s;
}
// The great bridge of the old scroll: one leap over the river with no legs
// in the water, its arch woven from two sets of straight timbers, each
// holding the other up. cx: its middle; a: half its span; b: the foot of
// the arch; h: its rise. Gives { back, front, deck }: deck(x) is where
// people's feet go; the front rail is drawn over them.
function bridgeChina5(cx, a, b, h) {
  const at = t => [cx + a * t, b - h * (1 - t * t)], deck = x => b - h * (1 - Math.pow((x - cx) / a, 2)) - 26;
  let back = '', front = '';
  const run = (ts, dx, dye, w) => {
    let q = '';
    for (let i = 1; i < ts.length; i++) { const [x0, y0] = at(ts[i - 1]), [x1, y1] = at(ts[i]); q += tpLimb(`M${f(x0)} ${f(y0 + dx)} L${f(x1)} ${f(y1 + dx)}`, w, dye); }
    return q;
  };
  const A = [-1, -.62, -.21, .21, .62, 1], B = [-.86, -.42, 0, .42, .86];
  // the deck, a band along the arch
  let top = '', bot = '';
  for (let i = 0; i <= 30; i++) { const x = cx - a - 26 + i * (2 * a + 52) / 30, y = deck(x); top += `${i ? 'L' : 'M'}${f(x)} ${f(y)} `; bot = `L${f(x)} ${f(y + 15)} ` + bot; }
  // the far rail
  const rail = (dy, w, dye) => { let d = ''; for (let i = 0; i <= 30; i++) { const x = cx - a - 26 + i * (2 * a + 52) / 30; d += `${i ? 'L' : 'M'}${f(x)} ${f(deck(x) + dy)} `; } return tpLimb(d, w, dye); };
  back += rail(-26, 2.6, 'madder1');
  front += run(A, 14, 'madder', 11) + run(B, 6, 'madder1', 11);
  // the ends of the cross-timbers that lock the two sets together
  for (const t of A.slice(1, -1).concat(B)) { const [x, y] = at(t); front += circ(x, y + 10, 8, tpFill('weld1', 'c'), 2.6, TP.ink) + circ(x, y + 10, 2.6, TP.inkLight, 0, 'none'); }
  front += tpShape(top + bot + 'Z', 'walnut1', 'c', 3);
  front += rail(-22, 3.4, 'madder');
  for (let x = cx - a - 20; x <= cx + a + 20; x += 27) front += tpLimb(`M${f(x)} ${f(deck(x) + 2)} L${f(x)} ${f(deck(x) - 24)}`, 3.4, 'madder');
  // the stone banks it leaps from
  front += tpShape(`M${cx - a - 60} ${b + 110} L${cx - a - 60} ${b - 22} L${cx - a + 2} ${b - 22} L${cx - a + 22} ${b + 110}Z`, 'oat', 'a', 3.2) + tpShape(`M${cx + a + 60} ${b + 110} L${cx + a + 60} ${b - 22} L${cx + a - 2} ${b - 22} L${cx + a - 22} ${b + 110}Z`, 'oat', 'a', 3.2);
  front += tpLine(`M${cx - a - 60} ${b + 4} L${cx - a + 6} ${b + 4} M${cx - a - 60} ${b + 30} L${cx - a + 10} ${b + 30} M${cx + a + 60} ${b + 4} L${cx + a - 6} ${b + 4} M${cx + a + 60} ${b + 30} L${cx + a - 10} ${b + 30}`, 1.8);
  return { back, front, deck };
}
// A river boat of the old scroll: broad and flat, high square ends, a
// cabin with a roof of rounded matting, and a mast on two legs, let down to
// go under the bridge. Water line at y 0, bow to the right, 330 long.
function boatChina5() {
  let s = '';
  // the two-legged mast, lying back along the roof
  s += tpLimb('M60 -36 L-128 -92 M76 -34 L-128 -92', 5, 'walnut') + tpLimb('M-128 -92 L-150 -98', 3, 'oat1');
  s += tpShape('M-108 -26 L-108 -52 Q-104 -72 -86 -74 L20 -74 Q40 -72 44 -52 L44 -26Z', 'weld1', 'a', 3);
  for (let x = -88; x < 40; x += 20) s += tpLine(`M${x} -28 L${x} -72`, 1.8);
  s += tpLine('M-108 -50 L44 -50', 1.8);
  for (const x of [-78, -38, 2]) s += tpShape(`M${x - 11} -32 L${x - 11} -48 L${x + 11} -48 L${x + 11} -32Z`, 'walnut', 'c', 2);
  s += tpShape('M-176 -40 L-150 -46 L-140 -26 L112 -26 L142 -46 L166 -40 L140 14 L-150 14Z', 'walnut1', 'c', 3.4);
  s += tpLine('M-160 -20 C-60 -10 60 -10 152 -20 M-154 -4 C-60 4 60 4 146 -4', 2);
  return s;
}
// A two-humped camel with packs, walking to the right. Feet at (0,0).
function camelChina5() {
  let s = '';
  for (const [x, dx] of [[-52, -8], [-36, 8], [34, -8], [50, 8]]) s += tpLimb(`M${x} -60 L${x + dx * .3} -30 L${x + dx} -4`, 8, 'walnut1') + ell(x + dx + 3, -3, 8, 4, TP.walnut[0], 2, TP.ink);
  s += tpLimb('M-66 -82 Q-82 -70 -78 -50', 3, 'walnut');
  s += tpShape('M-70 -72 C-74 -98 -58 -102 -48 -98 C-46 -128 -26 -130 -18 -100 L8 -100 C14 -130 36 -128 40 -98 C54 -96 62 -84 74 -76 C82 -90 80 -118 92 -134 C100 -142 122 -138 124 -128 C124 -120 110 -118 106 -114 C102 -90 96 -62 74 -56 C40 -48 -50 -46 -70 -72Z', 'walnut1', 'a', 3);
  s += tpShape('M-22 -106 L14 -106 L22 -56 L-28 -56Z', 'madder', 'c', 2.6) + tpLine('M-26 -72 L20 -72', 2) + tpLimb('M-40 -118 L30 -118', 8, 'oat');
  s += circ(106, -130, 2.2, TP.ink, 0, 'none') + tpShape('M92 -134 L88 -146 L97 -138Z', 'walnut1', 'c', 2) + pth('M112 -120 L122 -122', 'none', 1.8, TP.ink);
  // the shaggy beard under its neck
  return s + pth('M98 -106 l4 10 M94 -92 l6 10 M88 -78 l6 8', 'none', 3, TP.walnut[0]);
}
// One inky footprint of the owl: three toes in front and one behind,
// pointing right. Centre at (x, y), turned a degrees.
function printChina5(x, y, a = 0, k = 1) {
  return g(`translate(${f(x)},${f(y)}) rotate(${a}) scale(${k})`, pth('M-2 0 L13 0 M-2 0 L10 -9 M-2 0 L10 9 M-2 0 L-10 0', 'none', 5.4, TP.sootports[0]));
}
// A steamer of buns: two round bamboo trays, one on the other.
function steamerChina5(x, y) {
  let s = '';
  for (let i = 0; i < 2; i++) s += tpShape(`M${x - 34} ${y - i * 20} L${x - 34} ${y - 18 - i * 20} L${x + 34} ${y - 18 - i * 20} L${x + 34} ${y - i * 20}Z`, 'weld1', 'c', 2.6) + tpLine(`M${x - 34} ${y - 12 - i * 20} L${x + 34} ${y - 12 - i * 20}`, 1.6);
  for (const dx of [-22, 0, 22]) s += tpShape(`M${x + dx - 12} ${y - 38} C${x + dx - 13} ${y - 52} ${x + dx - 4} ${y - 54} ${x + dx} ${y - 58} C${x + dx + 4} ${y - 54} ${x + dx + 13} ${y - 52} ${x + dx + 12} ${y - 38}Z`, 'snow', 'a', 2.4);
  return s;
}

// A great river city of China about a thousand years ago. Behind, the
// arched timber bridge crowded with people, a boat with its mast let down
// going under, willows, a pagoda and curved tiled roofs. In front, a paper
// workshop open to the street: a papermaker lifts a sheet out of his vat,
// sheets dry on the white wall, and a printer rubs a page from a carved
// block. The king watches, his chin in his hand. The owl has walked through
// the ink and then all along the clean sheets; the children point at her,
// and the grown-ups look at the king's odd clothes.
function pChina5() {
  let s = tpGround();
  const P = FOLK_China5, k = .72, GY = 690;
  // the far bank: hills, a pagoda and roofs
  s += tpCloud(330, 116, 130, 'snow') + tpCloud(1080, 108, 120, 'snow');
  s += tpHills([[-20, 330], [180, 296], [420, 330], [700, 300], [980, 322], [1220, 296]], 'sage1', 'a', 0, 311);
  s += pagodaChina5(610, 408, .98);
  s += houseChina5(1120, 420, 130, 52, 56) + houseChina5(980, 420, 104, 44, 48) + houseChina5(1192, 446, 110, 52, 54);
  s += rct(0, 416, 1200, 60, tpFill('sage', 'b'), 0, 'none') + tpLine('M0 416 L1200 416', 3);
  // the river
  s += tpRiver(446, 612, 312) + p5Ripples(500, 1200, 470, 610, 313);
  s += willowChina5(1150, 470, 210, 314);
  // a camel with its packs, on the far bank, seen under the arch
  s += tpAt(850, 452, camelChina5(), 1, .5);
  // the bridge, with the crowd on it
  const br = bridgeChina5(860, 272, 494, 142);
  const crowd = [['girl', 'point', 1], ['scholar', 'down', 1], ['boatman', 'carry', 1, 'sack'], ['girl', 'lift', 1], ['woman', 'give', -1], ['cook', 'wave', -1], ['papermaker', 'down', 1], ['boy', 'point', -1], ['printer', 'beckon', -1], ['woman', 'down', 1], ['boatman', 'point', -1], ['scholar', 'chin', -1], ['cook', 'carry', -1, 'sack'], ['girl', 'down', -1], ['woman', 'give', -1], ['papermaker', 'point', -1]];
  let folk = '';
  crowd.forEach(([who, arms, face, load], i) => {
    const x = 606 + i * 35 + (i % 3) * 4, sp = Object.assign({}, P[who], i % 4 === 1 ? { tunic: 'madder1' } : i % 4 === 3 ? { tunic: 'woad1' } : {});
    folk += tpAt(x, br.deck(x) + 2, personPorts5(sp, { arms, mouth: i % 2 ? 'smile' : 'o', load: load ? tpSack(44, 54) : undefined }), face, .37);
  });
  // two traders' umbrellas of oiled paper up on the bridge
  for (const [x, dye] of [[736, 'weld'], [972, 'madder1']]) folk += tpLimb(`M${x} ${f(br.deck(x))} L${x} ${f(br.deck(x) - 84)}`, 3, 'walnut') + tpShape(`M${x - 38} ${f(br.deck(x) - 72)} Q${x} ${f(br.deck(x) - 118)} ${x + 38} ${f(br.deck(x) - 72)}Z`, dye, 'c', 2.8) + pth(`M${x} ${f(br.deck(x) - 95)} L${x - 14} ${f(br.deck(x) - 73)} M${x} ${f(br.deck(x) - 95)} L${x + 14} ${f(br.deck(x) - 73)}`, 'none', 1.6, TP.inkLight);
  s += br.back + folk;
  // the boat beneath, its crew poling it through
  let boat = boatChina5();
  boat += tpAt(-124, -28, personPorts5(P.boatman, { arms: 'push', mouth: 'o', hold: tpLimb('M-34 -70 L30 74', 4, 'weld1') }), 1, .36) + tpAt(92, -28, personPorts5(P.papermaker, { arms: 'wave', mouth: 'o' }), 1, .36);
  s += g('translate(860,556)', boat);
  s += pth('M676 572 q14 -8 28 0 q14 8 28 0 M1010 572 q14 -8 28 0 q14 8 28 0', 'none', 3.4, TP.snow[0]);
  s += br.front;
  // the street on this side
  const bank = 'M-20 742 L-20 588 L560 588 C760 584 980 594 1220 586 L1220 742Z';
  s += pth(bank, tpFill('oat', 'a'), 0, 'none') + tpLine('M520 588 C760 584 980 594 1220 586', 3.4);
  for (const [x, y] of [[590, 620], [760, 610], [1010, 622], [900, 730], [1150, 724], [700, 736]]) s += pth(`M${x} ${y} l16 -3 M${x + 24} ${y + 5} l10 -2`, 'none', 2.2, TP.oat[1]);

  // the paper workshop: a floor, a white wall, red posts and a curved roof
  const W0 = 26, W1 = 544;
  s += pth(`M${W0} 440 L${W1} 440 L${W1} ${GY} L${W0} ${GY}Z`, tpFill('lime', 'a'), 0, 'none');
  s += tpShape(`M${W0 - 20} ${GY + 14} L${W0 - 20} ${GY - 6} L${W1 + 24} ${GY - 6} L${W1 + 24} ${GY + 14}Z`, 'oat1', 'c', 3);
  // sheets drying on the wall, still held on by their damp
  for (const [x, y, a] of [[100, 456, 0], [166, 456, 0], [232, 456, 0], [120, 524, 0], [186, 524, 0]]) s += g(`rotate(${a} ${x} ${y})`, tpShape(`M${x} ${y} L${x + 56} ${y} L${x + 56} ${y + 58} L${x} ${y + 58}Z`, 'snow', 'a', 2.4));
  // printed pages, hung up on a cord
  s += tpLine('M316 450 Q424 470 536 450', 2.2);
  for (const [x, y, pic] of [[336, 458, 0], [402, 463, 1], [468, 459, 0]]) {
    s += tpShape(`M${x} ${y} L${x + 48} ${y} L${x + 48} ${y + 62} L${x} ${y + 62}Z`, 'snow', 'a', 2.4);
    if (pic) s += pth(`M${x + 24} ${y + 40} q-14 -6 -10 -18 q10 0 11 12 q2 -18 12 -18 q2 14 -10 22 M${x + 24} ${y + 40} l0 14`, 'none', 2.2, TP.sootports[0]);
    else for (let q = 0; q < 4; q++) s += g(`translate(${x + 9 + q * 10},${y + 7}) rotate(90)`, linesPorts5(0, 0, 48, 1, 0, 0, 1.8));
  }
  for (const x of [W0 + 6, 306, W1 - 6]) s += tpLimb(`M${x} ${GY - 6} L${x} 440`, 9, 'madder') + tpShape(`M${x - 13} ${GY - 4} L${x - 9} ${GY - 16} L${x + 9} ${GY - 16} L${x + 13} ${GY - 4}Z`, 'oat', 'c', 2.4);
  s += tpLimb(`M${W0 - 4} 440 L${W1 + 4} 440`, 9, 'madder');
  s += roofChina5(-26, 596, 436, 104, { inset: 78, up: 26, gap: 15 });
  // the papermaker, lifting the screen out of the vat with a new wet sheet
  // on it
  const po = { arms: 'give', mouth: 'smile', stride: .3, lean: 4 }, ph = tpHandAt(76, GY, k, P.papermaker, po);
  s += tpAt(76, GY, personPorts5(P.papermaker, po), 1, k);
  s += tpShape(`M108 ${GY - 6} L104 ${GY - 48} L214 ${GY - 48} L210 ${GY - 6}Z`, 'walnut1', 'c', 3.2) + ell(159, GY - 48, 54, 9, TP.lime[0], 3, TP.ink) + pth(`M126 ${GY - 48} q8 -4 16 0 M168 ${GY - 46} q8 -4 16 0`, 'none', 2, TP.oat[1]) + tpLimb(`M106 ${GY - 30} L212 ${GY - 30}`, 3, 'walnut');
  const sc = [ph[0] + 34, ph[1] - 4];
  s += tpShape(`M${f(sc[0] - 38)} ${f(sc[1] + 6)} L${f(sc[0] + 46)} ${f(sc[1] - 6)} L${f(sc[0] + 62)} ${f(sc[1] + 6)} L${f(sc[0] - 22)} ${f(sc[1] + 20)}Z`, 'weld1', 'c', 2.8) + tpShape(`M${f(sc[0] - 28)} ${f(sc[1] + 6)} L${f(sc[0] + 42)} ${f(sc[1] - 4)} L${f(sc[0] + 52)} ${f(sc[1] + 5)} L${f(sc[0] - 18)} ${f(sc[1] + 16)}Z`, 'snow', 'a', 2);
  for (const dx of [-8, 14, 36]) s += pth(`M${f(sc[0] + dx)} ${f(sc[1] + 18)} l0 7`, 'none', 3.4, TP.woad[1]);
  s += circ(ph[0], ph[1], 6.5 * k, P.papermaker.skin, 2.6 * k, TP.ink);

  // the printer at his bench: the carved block, inked, with a page on it
  // (tap him: the page lifts off, printed)
  const T0 = 300, T1 = 446, TT = GY - 66, pr = { arms: 'give', mouth: 'smile', lean: 7, stride: .3 };
  let work = rct(214, 500, 246, 200, 'transparent', 0, 'none');
  work += tpAt(262, GY, personPorts5(P.printer, pr), 1, k);
  const hh = tpHandAt(262, GY, k, P.printer, pr);
  work += tpTable(T0 - 14, T1, TT, GY - 4);
  work += tpShape(`M314 ${TT} L314 ${TT - 13} L398 ${TT - 13} L398 ${TT}Z`, 'sootports1', 'c', 2.8) + pth(`M320 ${TT - 6} l72 0`, 'none', 2, TP.sootports[0], { 'stroke-dasharray': '5 3' });
  // the clean page lying on the block, and the round pad that rubs it
  work += `<g class="flatChina5">${tpShape(`M310 ${TT - 14} L402 ${TT - 14} L400 ${TT - 19} L312 ${TT - 19}Z`, 'snow', 'a', 2.2)}</g>`;
  work += `<g class="padChina5">${tpShape(`M${f(hh[0] - 2)} ${TT - 20} L${f(hh[0] + 24)} ${TT - 20} L${f(hh[0] + 18)} ${TT - 31} L${f(hh[0] + 4)} ${TT - 31}Z`, 'walnut', 'c', 2.2)}</g>`;
  // the printed page, once it is lifted (only while it lifts)
  let page = tpShape('M-46 0 L-42 -80 L42 -80 L46 0Z', 'snow', 'a', 2.6);
  for (let q = 0; q < 6; q++) page += g(`translate(${-34 + q * 11},-72) rotate(90)`, linesPorts5(0, 0, 58, 1, 0, 0, 2.2));
  work += `<g class="liftChina5">${g(`translate(356,${TT - 20})`, page)}</g>`;
  // his ink bowl
  work += tpShape(`M412 ${TT} C406 ${TT - 14} 438 ${TT - 14} 434 ${TT}Z`, 'tileports', 'c', 2.4) + ell(423, TT - 11, 11, 3, TP.sootports[0], 1.8, TP.ink) + tpLimb(`M424 ${TT - 12} L434 ${TT - 34}`, 2.6, 'weld1');
  s += `<g data-tap="printChina5" data-px="350" data-py="540">${work}</g>`;

  // the king, chin in hand, learning; everyone looks at him
  s += tpAt(496, GY, tpPerson(TP_KING3, { arms: 'chin', eyes: 'big', mouth: 'smile' }), -1, k);
  // the townspeople, on the right: two children pointing at the owl, a
  // woman and a scholar surprised at the king's clothes
  s += tpAt(778, GY, personPorts5(P.girl, { arms: 'point', mouth: 'o', eyes: 'big' }), -1, k * 1.04) + tpAt(842, GY + 2, personPorts5(P.boy, { arms: 'lift', mouth: 'smile' }), -1, k * 1.04);
  s += tpAt(908, GY, personPorts5(P.woman, { arms: 'shush', mouth: 'smile' }), -1, k) + tpAt(976, GY, personPorts5(P.scholar, { arms: 'chin', mouth: 'line' }), -1, k);
  // the bun-seller, his steamers on a stove
  s += tpAt(1160, GY, personPorts5(P.cook, { arms: 'give', mouth: 'o' }), -1, k);
  s += tpShape(`M1042 ${GY} L1048 ${GY - 44} L1124 ${GY - 44} L1130 ${GY}Z`, 'madder1', 'a', 3) + tpShape(`M1072 ${GY} L1072 ${GY - 18} Q1086 ${GY - 30} 1100 ${GY - 18} L1100 ${GY}Z`, 'sootports', 'c', 2.4) + pth(`M1078 ${GY - 2} l5 -11 l4 7 l5 -9 l3 13`, TP.weld[0], 1.4, TP.ink);
  s += steamerChina5(1086, GY - 44) + tpSteam(1066, GY - 108, .6) + tpSteam(1104, GY - 106, .55);

  // the owl. She has walked through the ink, and all along the row of
  // clean sheets laid out on the mat (tap her: more prints)
  const mat = tpShape('M40 736 L52 706 L960 706 L972 736Z', 'weld1', 'c', 2.8);
  let sheets = '';
  for (let i = 0; i < 9; i++) { const x = 62 + i * 100; sheets += tpShape(`M${x} 732 L${x + 6} 710 L${x + 92} 710 L${x + 90} 732Z`, 'snow', 'a', 2.2); }
  let prints = '', more = '';
  [[596, 718], [560, 726], [522, 716], [486, 727], [450, 717], [414, 726], [378, 716], [340, 727]].forEach(([x, y], i) => { prints += printChina5(x, y, i % 2 ? 6 : -6, .8); });
  [[694, 726], [730, 716], [768, 727], [806, 716], [844, 726], [884, 717], [922, 726]].forEach(([x, y], i) => { more += `<g class="moreChina5" style="animation-delay:${f(.25 + i * .22)}s">${printChina5(x, y, i % 2 ? 6 : -6, .8)}</g>`; });
  s += mat + sheets + prints + more;
  // the bowl of ink she trod in
  s += g('translate(318,722) rotate(-24)', tpShape('M-20 0 C-18 -20 18 -20 20 0Z', 'tileports', 'c', 2.4)) + tpShape('M300 730 C284 722 262 730 270 736 C286 742 336 740 336 730Z', 'sootports', 'a', 2);
  s += `<g data-tap="owlChina5" data-px="654" data-py="470"><g class="owlChina5">${tpAt(654, 722, tpOwl({ eyes: 'big' }) + ell(-30, -4, 24, 7, TP.sootports[0], 2, TP.ink) + ell(30, -4, 24, 7, TP.sootports[0], 2, TP.ink), 1, k)}</g></g>`;
  return s + tpRobin(446, 311, .62, true) + tpBorder('books', tpSunAt(17.25));
}
function tapPrint_China5(c) {
  c.once(c.el.closest('svg'), 'printingChina5', 3400);
  c.pop(330, 500, 'rub, rub…', 26, 100);
  c.pop(420, 520, 'ta-da!', 30, 1300);
}
function tapOwl_China5(c) {
  c.once(c.el.closest('svg'), 'steppingChina5', 4200);
  c.pop(700, 470, 'pit!', 28, 250);
  c.pop(770, 500, 'pat!', 28, 700);
  c.pop(840, 480, 'oops!', 32, 1700);
}

// Beside it: how bark becomes paper, in five steps, the way it was made in
// China: strip the bark, boil it and pound it soft, stir the pulp in
// water, lift a thin layer on a screen, and dry the sheet.
function vChina5() {
  let s = vigSheet('From Bark to Paper', 531, 34);
  const BARK = '#8a5f3a', PULP = '#efe6cd', WATER = '#8fb8dc', WOOD = '#b98f5e';
  const step = (x, y, n, words, art) => {
    s += g(`translate(${x},${y})`, art) + tag(x - 66, y - 98, n, 20);
    words.forEach((w, i) => { s += note(x, y + 30 + i * 25, w, 24, 'middle'); });
  };
  // 1. a branch of the mulberry tree, its bark peeling off in strips
  let a = pth('M-52 -14 L44 -74 L52 -62 L-44 0Z', '#e8cf9c', 2, SEPIA) + pth('M-52 -14 L-6 -43 L4 -32 L-44 0Z', BARK, 2, SEPIA) + pth('M-6 -43 C-2 -66 18 -84 40 -84 C30 -72 16 -58 4 -32Z', BARK, 2, SEPIA) + pth('M4 -32 C16 -14 36 -8 56 -12 C44 -22 24 -30 12 -37Z', '#a87a4e', 2, SEPIA);
  a += pth('M46 -72 C52 -92 70 -94 76 -84 C74 -72 58 -66 48 -68Z', '#7f9e54', 1.6, SEPIA) + pth('M48 -70 L70 -84', 'none', 1.4, SEPIA) + ln(-40, -14, -14, -31, SEPIA, 1.2) + ln(-34, -8, -6, -26, SEPIA, 1.2);
  step(112, 198, 1, ['strip the bark'], a);
  // 2. boiled in a pot over the fire, then pounded with a mallet
  a = pth('M-60 -50 C-62 -16 -50 -12 -34 -12 C-18 -12 -6 -16 -8 -50Z', '#6b645e', 2, SEPIA) + ell(-34, -50, 26, 6, PULP, 1.8, SEPIA) + pth('M-52 0 q4 -12 8 -4 q4 -14 9 -2 q5 -12 9 -1 q4 -8 8 7Z', '#dd8a3a', 1.6, SEPIA) + pth('M-44 -62 q-6 -8 0 -16 q6 -8 0 -16 M-26 -62 q-6 -8 0 -16 q6 -8 0 -16', 'none', 1.8, SEPIA);
  a += pth('M12 0 L8 -20 L64 -20 L60 0Z', '#c9bda2', 2, SEPIA) + pth('M18 -20 C20 -32 52 -32 54 -20Z', PULP, 1.8, SEPIA) + g('rotate(24 36 -50)', rct(24, -56, 24, 28, WOOD, 2, SEPIA, { rx: 3 }) + rct(32, -98, 8, 42, WOOD, 2, SEPIA));
  step(300, 198, 2, ['boil it, pound it'], a);
  // 3. a tub of water, the threads of bark stirred all through it
  a = pth('M-58 -62 L-46 0 L46 0 L58 -62Z', WOOD, 2.2, SEPIA) + pth('M-54 -40 L54 -40 M-50 -18 L50 -18', 'none', 2, SEPIA) + ell(0, -62, 58, 13, WATER, 2.2, SEPIA);
  const r = rng(5310);
  for (let i = 0; i < 16; i++) { const t = r() * 6.28, q = r() * .8, x = Math.cos(t) * 50 * q, y = -62 + Math.sin(t) * 10 * q; a += pth(`M${f(x - 5)} ${f(y)} q5 ${i % 2 ? -5 : 5} 10 0`, 'none', 2, PULP); }
  a += pth('M10 -64 L34 -112 L42 -108 L20 -60Z', WOOD, 2, SEPIA) + pth('M-22 -84 A30 9 0 0 1 4 -88', 'none', 2, SEPIA) + arrowHead(4, -88, .1, 9, 2);
  step(488, 198, 3, ['stir in water'], a);
  // 4. a screen lifted flat out of the tub, the water running through it
  a = pth('M-70 -72 L34 -72 L66 -50 L-38 -50Z', WOOD, 2.2, SEPIA) + pth('M-58 -69 L32 -69 L52 -54 L-36 -54Z', PULP, 1.6, SEPIA);
  for (let i = 0; i < 6; i++) a += pth(`M${-28 + i * 16} -44 l0 ${12 + i % 3 * 5}`, 'none', 2.6, '#4f86b8');
  for (let i = 0; i < 9; i++) { const x = -40 + r() * 74, y = -66 + r() * 8; a += pth(`M${f(x)} ${f(y)} q5 ${i % 2 ? -4 : 4} 10 0`, 'none', 1.3, SEPIA, { opacity: .7 }); }
  a += pth('M-60 -8 L-56 2 L64 2 L68 -8Z', WOOD, 2, SEPIA) + ell(4, -8, 64, 8, WATER, 2, SEPIA);
  step(180, 388, 4, ['lift a thin layer', 'on a screen'], a);
  // 5. the sheet brushed on to a wall to dry
  a = rct(-62, -98, 124, 100, '#e9dcc0', 2.2, SEPIA) + pth('M-62 -40 h40 M20 -40 h42 M-62 -70 h20 M36 -70 h26', 'none', 1.2, SEPIA, { opacity: .5 }) + pth('M-40 -86 L40 -86 L40 -12 L-30 -12 C-36 -12 -44 -20 -40 -30Z', '#fffaf0', 2.2, SEPIA) + pth('M-30 -12 C-32 -22 -34 -26 -40 -30 C-32 -30 -24 -26 -22 -12Z', '#dccfae', 1.6, SEPIA);
  a += circ(84, -88, 13, '#f3d34a', 1.8, SEPIA);
  for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4; a += ln(84 + Math.cos(t) * 17, -88 + Math.sin(t) * 17, 84 + Math.cos(t) * 23, -88 + Math.sin(t) * 23, GOLD, 2); }
  step(404, 388, 5, ['dry it flat:', 'paper!'], a);
  s += arrow(180, 154, 214, 154, 2.4) + arrow(372, 154, 408, 154, 2.4) + arrow(272, 336, 318, 336, 2.4);
  s += note(300, 474, 'It is thousands of tiny threads, all tangled.', 24, 'middle');
  return s;
}
const ROBIN_China5 = null;
const TAPS_China5 = { printChina5: tapPrint_China5, owlChina5: tapOwl_China5 };
const NOTE_China5 = 'Tapestry: a river city of China about a thousand years ago. A great arched bridge of woven red timbers leaps the river with no legs in the water, crowded with people, and a boat with a roof of matting goes under it with its mast let down. A two-humped camel walks along the far bank, and there are willows, a pagoda and curved roofs of grey tiles. In front is a paper workshop, open to the street. A papermaker lifts a new sheet out of his vat, sheets dry on the white wall, and a printer rubs a page from a carved block. The king stands with his chin in his hand, watching and learning. The owl has trodden in the ink and walked along a row of clean sheets. A girl points at her, a small boy throws up his arms, and a woman and a scholar look at the king’s odd clothes, while a cook sells hot buns. The robin sits on the workshop roof. Tap the printer: “rub, rub…”, and the printed page lifts off, “ta-da!”. Tap the owl: “pit! pat! oops!”, and more inky prints cross the sheets. Beside it, how bark becomes paper in five steps: strip the bark, boil it and pound it, stir it in water, lift a thin layer on a screen, and dry it flat.';

/* ---------- page 32: India5 ---------- */

// The people of the pepper port. It is hot: they wear long cloths wound
// round the waist, some with a second cloth over the shoulder, gold
// earrings, and long hair tied in a knot.
const FOLK_India5 = {
  teacher: { H: 198, skin: TP.skinports[0], hair: 'snow1', beard: 'long', tunic: 'skinports', k: 'c', hose: 'skinports', wrap: 'snow', edge: 'weld', shawl: 'snow', hat: 'coilw' },
  pupil: { H: 178, skin: TP.skinports[1], hair: 'sootports', tunic: 'skinports1', k: 'c', hose: 'skinports1', wrap: 'lime', edge: 'madder', hat: 'coil', thin: true },
  girl: { H: 160, skin: TP.skinports[0], hair: 'sootports', tunic: 'madder', k: 'a', hose: 'skinports', wrap: 'madder', edge: 'weld', shawl: 'weld', hat: 'flowers', thin: true },
  merchant: { H: 192, skin: TP.skinports[1], hair: 'sootports', beard: 'short', tunic: 'skinports1', k: 'c', hose: 'skinports1', wrap: 'tileports1', edge: 'madder', shawl: 'weld1', hat: 'coil' },
  carrier: { H: 186, skin: TP.skinports[0], hair: 'sootports', tunic: 'woad', k: 'b', hose: 'skinports', wrap: 'woad', edge: 'weld', shawl: 'woad1', hat: 'flowers' }
};
HATS_Ports5.coilw = r => circ(-r * 1.02, -r * .5, r * .42, tpFill('snow1', 'a'), 2.8, TP.ink) + circ(-r * .3, r * .46, r * .15, TP.weld[0], 1.8, TP.ink);
// A digit for the dust board, h tall, its top left at (x, y): drawn as one
// stroke, so that the zero can be traced.
function digitIndia5(n, x, y, h, sw = 7) {
  const d = { 0: 'M.3 0 C-.06 0 -.06 1 .3 1 C.66 1 .66 0 .3 0', 1: 'M.08 .2 L.32 0 L.32 1', 2: 'M.02 .24 C.02 -.08 .6 -.08 .58 .26 C.56 .54 .14 .72 0 1 L.62 1' }[n].replace(/-?\d*\.\d+|\d+/g, v => f(+v * h));
  return g(`translate(${f(x)},${f(y)})`, pth(d, 'none', sw, TP.walnut[0], n ? {} : { pathLength: 1, class: 'zeroIndia5' }));
}
// A stone temple of the south: a pillared hall, and over it the tall tower,
// storey on narrower storey, every one with its row of little carved
// shrines, and a round stone dome with a golden pot on top. Foot of the
// tower's middle at (x, gy).
function templeIndia5(x, gy, k) {
  let s = '', y = 0;
  const box = (w0, w1, h, dye, c) => { s += tpShape(`M${f(-w0)} ${f(y)} L${f(-w1)} ${f(y - h)} L${f(w1)} ${f(y - h)} L${f(w0)} ${f(y)}Z`, dye, c, 3); y -= h; };
  box(122, 118, 16, 'oat1', 'c'); box(108, 108, 52, 'walnut1', 'a');
  for (const px of [-92, -58, 58, 92]) s += tpShape(`M${px - 8} ${y + 52} L${px - 6} ${y + 8} L${px + 6} ${y + 8} L${px + 8} ${y + 52}Z`, 'oat1', 'c', 2.2) + tpShape(`M${px - 11} ${y + 9} L${px - 11} ${y + 2} L${px + 11} ${y + 2} L${px + 11} ${y + 9}Z`, 'oat', 'c', 1.8);
  s += tpShape(`M-24 ${y + 52} L-24 ${y + 12} L24 ${y + 12} L24 ${y + 52}Z`, 'sootports', 'c', 2.8);
  box(120, 116, 10, 'oat1', 'c');
  // the storeys, each a step in, with its row of shrines along the edge
  let w = 100;
  for (let i = 0; i < 8; i++) {
    const h = 27 - i * 1.1;
    box(w, w - 5, h, i % 2 ? 'oat1' : 'walnut1', i % 2 ? 'b' : 'a');
    const n = Math.max(3, Math.round(w * 2 / 25)), sw = (w * 2 - 6) / n;
    for (let j = 0; j < n; j++) {
      const cx = -w + 3 + sw * (j + .5), hh = h * .74;
      s += tpShape(`M${f(cx - sw * .38)} ${f(y + h - 2)} L${f(cx - sw * .38)} ${f(y + h - hh * .5)} Q${f(cx - sw * .44)} ${f(y + h - hh)} ${f(cx)} ${f(y + h - hh - 2)} Q${f(cx + sw * .44)} ${f(y + h - hh)} ${f(cx + sw * .38)} ${f(y + h - hh * .5)} L${f(cx + sw * .38)} ${f(y + h - 2)}Z`, i % 2 ? 'oat' : 'weld1', 'c', 1.8) + circ(cx, y + h - hh * .42, sw * .12, TP.walnut[0], 0, 'none');
    }
    s += tpLine(`M${f(-w - 1)} ${f(y)} L${f(w + 1)} ${f(y)}`, 3.4);
    w -= 9;
  }
  // the neck, the dome and the golden pot
  box(24, 24, 9, 'walnut1', 'c');
  s += tpShape(`M-38 ${f(y + 1)} C-48 ${f(y - 24)} -24 ${f(y - 44)} 0 ${f(y - 48)} C24 ${f(y - 44)} 48 ${f(y - 24)} 38 ${f(y + 1)}Z`, 'oat1', 'a', 3.2) + pth(`M-15 ${f(y)} Q-21 ${f(y - 26)} -5 ${f(y - 44)} M15 ${f(y)} Q21 ${f(y - 26)} 5 ${f(y - 44)}`, 'none', 2, TP.inkLight);
  s += tpShape(`M-5 ${f(y - 46)} C-15 ${f(y - 54)} -9 ${f(y - 66)} -3 ${f(y - 67)} L0 ${f(y - 80)} L3 ${f(y - 67)} C9 ${f(y - 66)} 15 ${f(y - 54)} 5 ${f(y - 46)}Z`, 'weld', 'c', 2.4);
  return g(`translate(${x},${gy}) scale(${k})`, s);
}
// A sewn boat, drawn up on the beach: its planks laced together with rope
// through little holes, and not a nail anywhere. Foot centred at (x, gy),
// about 230 long.
function boatIndia5(x, gy, k, dye, face = 1) {
  const hull = 'M-116 -66 C-104 -20 -70 0 -20 0 L34 0 C78 -2 108 -26 122 -72 C80 -50 -70 -48 -116 -66Z';
  let s = tpShape('M-116 -66 C-60 -78 70 -84 122 -72 C80 -50 -70 -48 -116 -66Z', 'walnut', 'b', 3);
  for (const bx of [-60, -4, 54]) s += tpLimb(`M${bx - 8} -76 L${bx + 6} -54`, 5, 'walnut1');
  s += tpShape(hull, dye, 'a', 3.4);
  // the seams, and the stitches across them in crosses
  for (const [d, x0, x1, fy] of [['M-104 -42 C-60 -28 74 -28 112 -46', -92, 102, t => -42 + 40 * t * (1 - t) - 4 * t], ['M-84 -20 C-40 -10 60 -10 92 -24', -68, 80, t => -20 + 28 * t * (1 - t) - 4 * t]]) {
    s += tpLine(d, 2.2);
    for (let i = 0; i <= 12; i++) { const t = i / 12, sx = x0 + (x1 - x0) * t, sy = fy(t); s += pth(`M${f(sx - 4)} ${f(sy - 6)} L${f(sx + 4)} ${f(sy + 6)} M${f(sx + 4)} ${f(sy - 6)} L${f(sx - 4)} ${f(sy + 6)}`, 'none', 2, TP.oat[0]); }
  }
  s += tpLimb('M-116 -66 C-70 -48 80 -50 122 -72', 4, 'oat1');
  return tpAt(x, gy, s, face, k);
}
// A trading ship of these seas, far off, under one long slanting sail.
function dhowIndia5(x, y, k) {
  return g(`translate(${x},${y}) scale(${k})`, tpLimb('M0 0 L8 -74', 4, 'walnut') + tpShape('M-46 -34 L58 -112 C62 -64 50 -34 40 -12 C10 -14 -20 -20 -46 -34Z', 'weld1', 'c', 3) + tpShape('M-62 -12 L70 -22 L48 10 L-44 10Z', 'walnut', 'a', 3));
}
// An elephant, facing right, carrying a log in her trunk. Feet at (0,0),
// 150 tall.
function elephantIndia5() {
  let s = tpLimb('M-86 -96 Q-100 -70 -92 -44', 4, 'slate') + tpShape('M-60 -60 L-62 0 L-36 0 L-30 -56Z M20 -60 L18 0 L44 0 L48 -60Z', 'slate', 'b', 3);
  s += tpShape('M-88 -70 C-96 -132 -40 -146 0 -140 C30 -138 56 -128 62 -104 L58 -50 C20 -38 -50 -36 -78 -46Z', 'slate1', 'a', 3.4);
  s += tpShape('M-82 -60 L-84 0 L-56 0 L-48 -50Z M36 -60 L36 0 L64 0 L66 -66Z', 'slate1', 'c', 3) + pth('M-82 -5 l6 0 M-72 -5 l6 0 M40 -5 l6 0 M50 -5 l6 0', 'none', 4, TP.lime[0]);
  // a woven cloth on her back
  s += tpShape('M-56 -142 C-30 -150 0 -148 18 -140 L14 -88 L-52 -88Z', 'madder', 'c', 3) + pth('M-52 -98 L14 -98', 'none', 4, TP.weld[0]);
  // the log, and her trunk curled round it
  s += tpLimb('M94 -46 L186 -58', 15, 'walnut1') + ell(188, -58, 5, 9, TP.oat[0], 2.4, TP.ink);
  s += tpShape('M46 -132 C60 -158 104 -156 112 -124 C116 -104 122 -88 136 -80 C146 -74 146 -52 134 -40 C122 -34 116 -44 124 -52 C128 -60 116 -64 106 -74 C96 -84 78 -76 66 -84 C50 -94 42 -112 46 -132Z', 'slate1', 'b', 3.4);
  s += tpShape('M92 -84 C100 -70 112 -64 126 -68 C112 -80 104 -84 100 -92Z', 'snow', 'a', 2.4);
  s += circ(92, -122, 3, TP.ink, 0, 'none') + pth('M84 -132 q8 -5 14 0', 'none', 2, TP.ink);
  return s + tpShape('M60 -134 C34 -148 22 -118 34 -92 C40 -78 56 -80 62 -96 C70 -110 70 -124 60 -134Z', 'slate', 'a', 3);
}
// A round basket heaped with peppercorns: black ones, or green and red
// ones fresh off the vine. Foot at (x, gy), w wide.
function pepperIndia5(x, gy, w, fresh, seed) {
  const r = rng(seed), h = w * .42;
  let s = tpShape(`M${f(-w * .44)} ${f(-h)} C${f(-w * .3)} ${f(-h * 1.9)} ${f(w * .3)} ${f(-h * 1.9)} ${f(w * .44)} ${f(-h)}Z`, fresh ? 'sage' : 'sootports', 'a', 2.6);
  for (let i = 0; i < 26; i++) { const t = r() * 2 - 1, q = r(); s += circ(t * w * .36, -h - q * h * .62 * (1 - t * t), 3.4, fresh ? (r() < .3 ? TP.madder[0] : TP.sage[1]) : TP.sootports[r() < .4 ? 1 : 0], 1.2, TP.ink); }
  return g(`translate(${x},${gy})`, s + tpBasket(w));
}
// The banyan: a wide low crown on a thick twisted trunk, with roots hanging
// from its branches down to the ground. Only what is behind the people.
function banyanIndia5() {
  let s = '';
  // roots that have reached the ground and grown into props
  for (const [x, w, top] of [[330, 9, 250], [372, 6, 250], [742, 10, 250], [806, 7, 240], [884, 9, 250]]) s += tpLimb(`M${x} ${top} C${x + 6} 370 ${x - 8} 500 ${x + 2} 628`, w, 'walnut1') + tpLimb(`M${x + 2} 628 l-9 10 M${x + 2} 628 l10 10`, w * .5, 'walnut1');
  s += tpShape('M508 640 C534 600 536 520 530 440 C520 360 470 310 430 260 L470 240 C510 290 540 300 566 320 C580 290 580 270 584 240 L622 240 C622 290 620 320 632 344 C660 310 690 300 726 250 L760 268 C716 330 670 370 662 440 C656 520 664 600 694 640 C660 632 640 640 620 646 C600 636 576 640 560 648 C544 636 524 636 508 640Z', 'walnut1', 'a', 3.8);
  s += tpLine('M566 620 C580 540 576 460 566 380 M604 630 C602 550 612 470 604 370 M640 610 C630 540 630 470 640 400', 2.6);
  // short roots, still on their way down
  const r = rng(3201);
  for (let i = 0; i < 17; i++) { const x = 300 + i * 38 + r() * 14; if (x > 500 && x < 690) continue; s += pth(`M${f(x)} 236 q${f(r() * 6 - 3)} 40 ${f(r() * 6 - 3)} ${f(60 + r() * 70)}`, 'none', 5, TP.ink) + pth(`M${f(x)} 236 q0 40 0 ${f(56 + r() * 60)}`, 'none', 2.2, TP.walnut[1]); }
  s += tpShape('M252 236 C214 196 262 150 306 158 C308 108 384 88 430 112 C462 70 560 66 600 96 C650 62 746 72 776 108 C832 84 896 112 896 156 C948 154 976 206 938 238 C914 262 880 258 860 246 C830 270 780 266 756 250 C720 274 660 270 634 252 C600 274 540 272 510 252 C474 274 420 270 396 250 C360 268 290 266 252 236Z', 'sage', 'a', 3.8);
  for (let i = 0; i < 46; i++) { const x = 276 + r() * 640, y = 112 + r() * 128; if (Math.hypot((x - 596) / 330, (y - 176) / 76) > 1) continue; s += pth(`M${f(x - 11)} ${f(y)} Q${f(x)} ${f(y - 12)} ${f(x + 11)} ${f(y)} Q${f(x)} ${f(y + 8)} ${f(x - 11)} ${f(y)}Z`, TP.sage[1], 1.6, TP.ink); }
  return s;
}

// A warm port in the south of India, about a thousand years ago. In the
// shade of a banyan an old teacher sits on the ground with his pupils, and
// the king is one of them, cross-legged like the rest. On the dust board
// are 2, 1 and 0, over a dish of two mangoes, a dish of one, and an empty
// dish. Behind stand the temple's carved tower and the sea, with sewn boats
// on the sand and the king's own ship at anchor; the owl has been at
// the pepper.
function pIndia5() {
  let s = tpGround();
  const P = FOLK_India5, k = .86, GY = 694, HZ = 392;
  s += tpSun(1104, 128, 32);
  // the sea, the ships, and the beach
  s += rct(0, HZ, 1200, 180, tpFill('woad', 'c'), 0, 'none') + p5Ripples(0, 1200, HZ + 6, 560, 321) + tpLine(`M0 ${HZ} L1200 ${HZ}`, 3);
  s += dhowIndia5(700, 424, .5) + dhowIndia5(848, 416, .36);
  const own = p5Ship({ id: 'p5cIndia5', sail: 'furled' });
  s += g('translate(1030,470) scale(.42)', own.back + p5Aboard(-104, P5S.waistFloor, TP_SAILORS[0], { arms: 'wave', mouth: 'smile' }) + own.front) + pth('M900 478 q14 -8 28 0 q14 8 28 0 q14 -8 28 0 q14 8 28 0 q14 -8 28 0 q14 8 28 0 q14 -8 28 0', 'none', 5, TP.woad[0]) + pth('M912 482 q14 -8 28 0 q14 8 28 0 M1040 482 q14 -8 28 0 q14 8 28 0', 'none', 3, TP.snow[0]);
  const beach = [[-20, 470], [160, 478], [360, 500], [560, 528], [760, 546], [980, 548], [1220, 530]];
  s += pth(smooth(beach.map(([x, y]) => [x, y - 9])) + ' L1220 742 L-20 742Z', TP.snow[0], 0, 'none');
  s += tpHills(beach, 'weld1', 'b', 0, 322);
  // the temple and its palms, and the elephant at work
  s += templeIndia5(140, 520, 1.12) + palmPorts5(30, 540, 210, -8);
  s += tpAt(452, 562, elephantIndia5(), -1, .54);
  // the boats, sewn, up on the sand
  s += boatIndia5(986, 596, .7, 'oat1', -1) + boatIndia5(792, 586, .92, 'walnut1', 1);
  s += palmPorts5(1176, 640, 400, -44);
  s += banyanIndia5();
  // the shade under it
  s += ell(620, 700, 350, 36, TP.walnut[0], 0, 'none', { opacity: .2 });
  // the market side: a merchant with his scales, and a woman with a basket
  // of bananas and mangoes on her head
  const fruit = g('translate(4,-186)', tpShape('M-26 -20 C-34 -46 -16 -62 4 -58 C-8 -48 -8 -34 -2 -20Z M-8 -20 C-14 -46 0 -60 18 -54 C8 -44 6 -32 10 -20Z', 'weld', 'c', 2.4) + ell(16, -30, 13, 10, tpFill('madder1', 'a'), 2.4, TP.ink) + ell(28, -24, 11, 9, tpFill('weld1', 'b'), 2.4, TP.ink) + g('scale(.8)', tpBasket(86)).replace('scale(.8)', 'translate(0,8) scale(.8,.72)'));
  s += tpAt(62, GY, personPorts5(P.carrier, { arms: 'lift', mouth: 'smile', stride: .7 }) + fruit, 1, k * .94);
  const mo = { arms: 'point', mouth: 'o' }, mh = tpHandAt(262, GY, k, P.merchant, mo, -1);
  s += tpAt(262, GY, personPorts5(P.merchant, mo), -1, k);
  // his balance: pepper in one pan, coins in the other
  s += g(`translate(${f(mh[0])},${f(mh[1])})`, tpLine('M0 0 L0 10', 2.4) + tpLimb('M-28 12 L28 12', 3, 'weld') + pth('M-28 12 L-40 48 M-28 12 L-16 48 M28 12 L16 48 M28 12 L40 48', 'none', 1.8, TP.ink) + tpShape('M-44 48 L-12 48 Q-28 64 -44 48Z', 'weld', 'c', 2.2) + tpShape('M12 48 L44 48 Q28 64 12 48Z', 'weld', 'c', 2.2) + tpShape('M-40 48 Q-28 34 -16 48Z', 'sootports', 'a', 2) + tpCoinFlat(24, 46, 7) + tpCoinFlat(32, 45, 7));
  s += pepperIndia5(150, GY + 24, 78, true, 323) + pepperIndia5(228, GY + 34, 72, false, 324);

  // the lesson. The teacher, on a mat, holds the tip of his finger over the
  // zero
  const TX = 392, BX = 446, BY = 584;
  s += ell(TX, GY + 2, 74, 10, tpFill('madder1', 'c'), 2.8, TP.ink);
  s += tpAt(TX, GY, seatPorts5('p5cIndia5t', P.teacher, { arms: 'give', mouth: 'o' }), 1, k);
  // the dust board: a tray of fine sand, stood up on blocks to show it
  let board = rct(BX - 8, BY - 22, 214, 150, 'transparent', 0, 'none');
  board += tpShape(`M${BX + 12} ${GY + 6} L${BX + 20} ${BY + 60} L${BX + 34} ${BY + 60} L${BX + 28} ${GY + 6}Z M${BX + 170} ${GY + 6} L${BX + 164} ${BY + 60} L${BX + 178} ${BY + 60} L${BX + 186} ${GY + 6}Z`, 'walnut', 'c', 2.6);
  board += tpShape(`M${BX} ${BY + 74} L${BX + 4} ${BY - 14} L${BX + 194} ${BY - 14} L${BX + 198} ${BY + 74}Z`, 'walnut', 'a', 3.4) + tpShape(`M${BX + 11} ${BY + 64} L${BX + 14} ${BY - 5} L${BX + 184} ${BY - 5} L${BX + 187} ${BY + 64}Z`, 'oat', 'c', 2.4);
  board += digitIndia5(2, BX + 26, BY + 7, 44) + digitIndia5(1, BX + 86, BY + 7, 44);
  board += `<g class="dustIndia5">${tpShape(`M${BX + 122} ${BY + 60} L${BX + 124} ${BY - 1} L${BX + 180} ${BY - 1} L${BX + 183} ${BY + 60}Z`, 'oat', 'c', .01)}</g>` + digitIndia5(0, BX + 138, BY + 5, 48, 8);
  // the three dishes in front: two mangoes, one, and none at all
  const mango = (x, y) => tpShape(`M${x - 11} ${y} C${x - 13} ${y - 14} ${x + 4} ${y - 19} ${x + 11} ${y - 9} C${x + 15} ${y + 1} ${x - 5} ${y + 5} ${x - 11} ${y}Z`, 'weld', 'a', 2.2) + pth(`M${x + 4} ${y - 14} l3 -6`, 'none', 2.4, TP.walnut[0]);
  [[38, 2], [100, 1], [162, 0]].forEach(([dx, n]) => {
    const x = BX + dx, y = GY + 24;
    board += ell(x, y - 6, 27, 8, tpFill('madder1', 'c'), 2.6, TP.ink) + ell(x, y - 7, 18, 4, TP.madder[0], 1.6, TP.ink);
    if (n === 2) board += mango(x - 11, y - 7) + mango(x + 11, y - 7);
    if (n === 1) board += mango(x, y - 7);
  });
  s += `<g data-tap="boardIndia5" data-px="${BX + 98}" data-py="${BY - 50}">${board}</g>`;
  // the pupils, and the king, a pupil himself
  s += tpAt(706, GY - 14, seatPorts5('p5cIndia5a', P.girl, { arms: 'point', mouth: 'smile' }), -1, k);
  s += tpAt(788, GY + 8, seatPorts5('p5cIndia5b', P.pupil, { arms: 'chin', mouth: 'smile' }), -1, k);
  s += tpAt(884, GY + 6, seatPorts5('p5cIndia5k', TP_KING3, { arms: 'chin', eyes: 'big', mouth: 'o' }), -1, k);

  // the owl among the pepper (tap her: ah… ah… HOO!)
  s += pepperIndia5(972, GY + 2, 84, false, 326) + pepperIndia5(1160, GY - 8, 92, true, 325);
  const OX = 1066, OY = GY + 14;
  let owl = rct(OX - 96, OY - 268, 192, 276, 'transparent', 0, 'none');
  owl += `<g class="owl1India5">${tpAt(OX, OY, tpOwl({ eyes: 'half' }), 1, k)}</g>`;
  owl += `<g class="owl2India5">${tpAt(OX, OY, tpOwl({ pose: 'wings', eyes: 'shut' }), 1, k)}</g>`;
  s += `<g data-tap="owlIndia5" data-px="${OX}" data-py="${OY - 280}">${owl}</g>`;
  const front = pepperIndia5(OX - 30, GY + 40, 96, false, 327);
  s += front;
  // pepper on her beak, and a tickly little cloud of it
  const dr = rng(328);
  let dots = '';
  for (let i = 0; i < 24; i++) dots += circ(OX - 40 + (dr() - .5) * 90, OY - 70 - dr() * 74, 2 + dr() * 1.6, TP.sootports[0], 0, 'none');
  s += `<g class="specksIndia5">${dots}</g>`;
  let puff = '';
  for (const [dx, dy, r] of [[-96, -96, 30], [-60, -70, 36], [-14, -84, 32], [-126, -64, 24], [-80, -126, 24]]) puff += circ(OX + dx, OY + dy, r, tpFill('sootports1', 'a'), 2.4, TP.ink);
  for (let i = 0; i < 26; i++) puff += circ(OX - 180 + dr() * 230, OY - 170 + dr() * 140, 3, TP.sootports[0], 0, 'none');
  s += `<g class="puffIndia5">${puff}</g>`;
  return s + tpRobin(710, 508, .62, false) + tpBorder('waves', tpSunAt(17.5));
}
function tapOwl_India5(c) {
  c.once(c.el.closest('svg'), 'sneezingIndia5', 3600);
  c.pop(1010, 420, 'ah…', 28, 100);
  c.pop(1070, 380, 'ah…', 34, 800);
  c.pop(980, 420, 'HOO!', 54, 1650);
}
function tapBoard_India5(c) {
  c.once(c.el.closest('svg'), 'writingIndia5', 3000);
  c.pop(600, 540, 'zero!', 34, 1700);
}

// Beside it: what a zero can do. One mango; put a zero on the end, and it
// is ten mangoes; one more zero, and it is ten rows of ten.
function vIndia5() {
  let s = vigSheet('What Zero Can Do', 532, 34);
  const RED = '#b03a2c';
  const num = (x, y, t, size) => `<text x="${x}" y="${y}" font-family="${HAND}" font-size="${size}" fill="${SEPIA}" text-anchor="middle">1${t ? `<tspan fill="${RED}">${t}</tspan>` : ''}</text>`;
  const mango = (x, y, k, leaf) => g(`translate(${f(x)},${f(y)}) scale(${k})`, pth('M-13 6 C-17 -3 -6 -13 4 -12 C14 -11 17 -1 11 4 C6 8 0 6 -4 9 C-8 12 -12 10 -13 6Z', '#eeb443', 1.8 / k, SEPIA) + pth('M4 -12 C14 -11 17 -1 11 4 C6 8 0 6 -4 9 C4 2 10 -4 4 -12Z', '#d9713a', 0, 'none', { opacity: .6 }) + (leaf ? ln(4, -12, 7, -18, SEPIA, 2 / k) + pth('M7 -16 C12 -24 22 -24 26 -18 C20 -12 12 -12 7 -16Z', '#7f9e54', 1.5 / k, SEPIA) : ''));
  // one
  s += mango(108, 246, 3.1, true);
  // ten: two rows of five
  for (let i = 0; i < 10; i++) s += mango(212 + (i % 5) * 30, 232 + Math.floor(i / 5) * 34, .92, false);
  // a hundred: ten rows of ten
  for (let i = 0; i < 100; i++) s += mango(400 + (i % 10) * 17.4, 164 + Math.floor(i / 10) * 17.4, .52, false);
  s += num(108, 390, '', 58) + num(272, 390, '0', 58) + num(478, 390, '00', 58);
  s += pth('M136 366 C160 344 196 344 220 362', 'none', 2.4, SEPIA) + arrowHead(220, 362, .7, 12, 2.4) + pth('M318 370 C344 354 384 354 412 368', 'none', 2.4, SEPIA) + arrowHead(412, 368, .6, 12, 2.4);
  s += note(178, 334, '× 10', 26, 'middle') + note(364, 344, '× 10', 26, 'middle');
  s += note(300, 436, 'A zero on the end of a number', 26, 'middle') + note(300, 466, 'makes it ten times bigger.', 26, 'middle');
  return s;
}
const ROBIN_India5 = null;
const TAPS_India5 = { owlIndia5: tapOwl_India5, boardIndia5: tapBoard_India5 };
const NOTE_India5 = 'Tapestry: a warm port in the south of India about a thousand years ago. A carved stone temple tower stands behind the palms, an elephant carries a log, and boats lie on the sand with their planks sewn together with rope. The king’s own ship is at anchor. A woman carries fruit on her head and a merchant weighs pepper. In the shade of a banyan an old teacher sits by his dust board, a tray of fine sand to write in, and the king sits cross-legged with the other pupils. On the board are 2, 1 and 0, and in front of it a dish of two mangoes, a dish of one, and an empty dish. The owl has been at the pepper, and it is all down her front. The robin sits on a boat. Tap the owl: “ah… ah… HOO!”, and she sneezes with her wings wide open in a cloud of pepper. Tap the dust board: the zero is smoothed away and written again, “zero!”. Beside it, what zero can do: one mango, ten mangoes and a hundred mangoes. A zero on the end of a number makes it ten times bigger.';

/* ---------- page 33: Baghdad5 ---------- */

// The scholars of Baghdad came from many lands, and dressed as they did at
// home: turbans, tall felt caps, long robes with a woven band on the sleeve.
const FOLK_Baghdad5 = {
  reader: { H: 200, skin: TP_SKIN[2], hair: 'snow1', beard: 'long', tunic: 'tileports', k: 'a', hose: 'walnut', gown: true, trim: 'weld', hat: 'turban', hatDye: 'snow' },
  s1: { H: 190, skin: TP_SKIN[1], hair: 'sootports', beard: 'short', tunic: 'weld', k: 'b', hose: 'walnut', lap: 'weld', hat: 'turban', hatDye: 'madder1' },
  s2: { H: 194, skin: TP_SKIN[0], hair: 'walnut', beard: 'long', tunic: 'madder', k: 'a', hose: 'walnut', lap: 'madder', hat: 'tall', hatDye: 'woad' },
  s3: { H: 184, skin: TP.skinports[0], hair: 'sootports', tunic: 'oat', k: 'c', hose: 'walnut', lap: 'oat', hat: 'turban', hatDye: 'tileports1' },
  tugger: { H: 194, skin: TP_SKIN[1], hair: 'sootports', beard: 'short', tunic: 'woad1', k: 'c', hose: 'walnut', gown: true, trim: 'madder', hat: 'turban', hatDye: 'weld1' },
  ferry: { H: 180, skin: TP_SKIN[2], hair: 'sootports', tunic: 'oat1', k: 'a', hose: 'walnut1', hat: 'turban', hatDye: 'snow1' }
};
// A crenellated wall along the curve of the round city: pts along its top,
// h tall, with round towers on it.
function wallBaghdad5(rx, ry, cx, cy, h, a0, a1, dye) {
  let top = '', bot = '';
  const n = 48, at = i => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; };
  for (let i = 0; i <= n; i++) { const [x, y] = at(i), up = i % 2 ? 0 : 7; top += `${i ? 'L' : 'M'}${f(x)} ${f(y - h - up)} `; if (i < n) top += `L${f(at(i + 1)[0])} ${f(y - h - up)} `; bot = `L${f(x)} ${f(y)} ` + bot; }
  let s = tpShape(top + bot + 'Z', dye, 'a', 2.8);
  for (let i = 4; i < n; i += 8) { const [x, y] = at(i); s += tpShape(`M${f(x - 9)} ${f(y + 2)} L${f(x - 8)} ${f(y - h - 9)} L${f(x + 8)} ${f(y - h - 9)} L${f(x + 9)} ${f(y + 2)}Z`, dye, 'c', 2.4); }
  return s;
}
// A brick arch, pointed at the top: its path, from x0 to x1, sprung at y1
// with its foot at y0.
function archBaghdad5(x0, x1, y0, y1) {
  const m = (x0 + x1) / 2, w = x1 - x0;
  return `M${x0} ${y0} L${x0} ${y1} C${x0} ${f(y1 - w * .3)} ${f(m - w * .2)} ${f(y1 - w * .48)} ${m} ${f(y1 - w * .58)} C${f(m + w * .2)} ${f(y1 - w * .48)} ${x1} ${f(y1 - w * .3)} ${x1} ${y1} L${x1} ${y0}Z`;
}
// The round city, far off: its ring of walls and towers, the houses inside,
// and in the very middle the palace with its great green dome and, on the
// top, the horseman with his lance.
function cityBaghdad5(cx, cy) {
  let s = wallBaghdad5(150, 42, cx, cy, 26, 180, 360, 'oat1') + ell(cx, cy + 4, 146, 42, tpFill('walnut1', 'c'), 0, 'none');
  for (const [x, y, w] of [[-104, 6, 30], [-70, -8, 28], [74, -8, 30], [106, 6, 26], [-86, 24, 34], [90, 24, 32], [-44, 30, 30], [48, 30, 28]]) s += tpShape(`M${cx + x - w / 2} ${cy + y} L${cx + x - w / 2} ${cy + y - 20} L${cx + x + w / 2} ${cy + y - 20} L${cx + x + w / 2} ${cy + y}Z`, 'oat', 'b', 2) + rct(cx + x - 4, cy + y - 14, 7, 8, TP.weld[0], 1.4, TP.ink);
  // the palace, its arched hall, and the dome
  s += tpShape(`M${cx - 50} ${cy + 12} L${cx - 50} ${cy - 62} L${cx + 50} ${cy - 62} L${cx + 50} ${cy + 12}Z`, 'oat1', 'c', 3) + tpShape(archBaghdad5(cx - 20, cx + 20, cy + 12, cy - 26), 'weld', 'a', 2.6);
  for (const x of [-38, 38]) s += tpShape(archBaghdad5(cx + x - 7, cx + x + 7, cy - 14, cy - 34), 'weld', 'a', 2);
  s += tpShape(`M${cx - 38} ${cy - 62} L${cx - 38} ${cy - 82} L${cx + 38} ${cy - 82} L${cx + 38} ${cy - 62}Z`, 'oat', 'a', 2.8);
  s += tpShape(`M${cx - 42} ${cy - 82} C${cx - 47} ${cy - 124} ${cx - 34} ${cy - 158} ${cx} ${cy - 164} C${cx + 34} ${cy - 158} ${cx + 47} ${cy - 124} ${cx + 42} ${cy - 82}Z`, 'tileports', 'a', 3.4) + pth(`M${cx - 16} ${cy - 84} Q${cx - 24} ${cy - 124} ${cx - 4} ${cy - 156} M${cx + 16} ${cy - 84} Q${cx + 24} ${cy - 124} ${cx + 4} ${cy - 156}`, 'none', 2.4, TP.tileports[1]);
  // the horseman
  s += tpLimb(`M${cx} ${cy - 162} L${cx} ${cy - 176}`, 3, 'weld') + g(`translate(${cx},${cy - 176})`, tpShape('M-18 0 L-14 -10 L-16 -15 L8 -15 L15 -24 L23 -19 L18 -15 L13 -6 L16 0 L11 0 L8 -6 L-9 -6 L-13 0Z', 'weld', 'c', 1.8) + tpShape('M-5 -14 L-3 -26 L4 -26 L4 -14Z', 'weld', 'a', 1.6) + circ(0, -30, 4, TP.weld[0], 1.6, TP.ink) + tpLine('M-4 -17 L28 -31', 2.2));
  s += wallBaghdad5(150, 42, cx, cy + 6, 30, 180, 0, 'oat');
  // the gate in front
  s += tpShape(`M${cx - 26} ${cy + 52} L${cx - 26} ${cy - 2} L${cx + 26} ${cy - 2} L${cx + 26} ${cy + 52}Z`, 'oat1', 'a', 3) + tpShape(archBaghdad5(cx - 13, cx + 13, cy + 52, cy + 26), 'weld', 'c', 2.4);
  for (let i = 0; i < 4; i++) s += tpShape(`M${cx - 26 + i * 14} ${cy - 2} l0 -8 l9 0 l0 8Z`, 'oat1', 'c', 2);
  return s;
}
// A lamp of green glass on three chains, its flame showing through. (x, y):
// where it hangs from; l: how long the chains are. n: its number, for the
// tap.
function lampBaghdad5(x, y, l, n) {
  const c = y + l;
  let s = rct(x - 40, y, 80, l + 60, 'transparent', 0, 'none');
  s += `<g class="glowBaghdad5">${circ(x, c + 18, 62, TP.weld[1], 0, 'none', { opacity: .34 })}${circ(x, c + 18, 40, TP.lime[0], 0, 'none', { opacity: .5 })}</g>`;
  s += `<g class="flareBaghdad5">${circ(x, c + 14, 104, TP.weld[1], 0, 'none', { opacity: .4 })}${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return pth(`M${f(x + Math.cos(a) * 48)} ${f(c + 12 + Math.sin(a) * 48)} L${f(x + Math.cos(a) * (i % 2 ? 70 : 84))} ${f(c + 12 + Math.sin(a) * (i % 2 ? 70 : 84))}`, 'none', 5, TP.weld[0]); }).join('')}</g>`;
  s += tpLine(`M${x} ${y} L${x} ${c - 26} M${x} ${c - 26} L${x - 17} ${c} M${x} ${c - 26} L${x + 17} ${c}`, 2);
  s += `<g class="flameBaghdad5">${tpShape(`M${x} ${c - 20} C${x + 14} ${c - 2} ${x + 10} ${c + 10} ${x} ${c + 10} C${x - 10} ${c + 10} ${x - 14} ${c - 2} ${x} ${c - 20}Z`, 'weld', 'a', 2.4)}${pth(`M${x} ${c - 8} C${x + 6} ${c} ${x + 4} ${c + 8} ${x} ${c + 8} C${x - 4} ${c + 8} ${x - 6} ${c} ${x} ${c - 8}Z`, TP.madder[1], 0, 'none')}</g>`;
  s += tpShape(`M${x - 20} ${c} L${x + 20} ${c} C${x + 16} ${c + 12} ${x + 22} ${c + 22} ${x + 14} ${c + 32} L${x - 14} ${c + 32} C${x - 22} ${c + 22} ${x - 16} ${c + 12} ${x - 20} ${c}Z`, 'tileports1', 'a', 2.8) + tpShape(`M${x - 7} ${c + 32} L${x + 7} ${c + 32} L${x} ${c + 42}Z`, 'weld', 'c', 2);
  return `<g class="lampBaghdad5" data-tap="lampBaghdad5" data-px="${x}" data-py="${c - 20}">${s}</g>`;
}
// An astrolabe: a brass disc with its pointer and a ring to hang it by, for
// finding the time and the way from the stars. Centre (x, y).
function astrolabeBaghdad5(x, y, r) {
  let s = circ(x, y - r - 9, 7, 'none', 6, TP.ink) + circ(x, y - r - 9, 7, 'none', 3, TP.weld[0]) + circ(x, y, r, tpFill('weld', 'a'), 3.2, TP.ink) + circ(x, y, r * .8, tpFill('weld1', 'b'), 2, TP.ink);
  for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12; s += ln(x + Math.cos(a) * r * .84, y + Math.sin(a) * r * .84, x + Math.cos(a) * r * .95, y + Math.sin(a) * r * .95, TP.ink, 1.6); }
  s += circ(x, y + r * .16, r * .46, 'none', 2, TP.ink) + circ(x, y - r * .1, r * .6, 'none', 1.6, TP.inkLight) + pth(`M${f(x - r * .7)} ${y} Q${x} ${f(y - r * .4)} ${f(x + r * .7)} ${y}`, 'none', 1.8, TP.inkLight);
  return s + g(`rotate(-32 ${x} ${y})`, tpShape(`M${f(x - r * .9)} ${y} L${x} ${y - 5} L${f(x + r * .9)} ${y} L${x} ${y + 5}Z`, 'walnut1', 'c', 2)) + circ(x, y, 4, TP.madder[0], 1.8, TP.ink);
}
// A low desk with a scribe's page and ink on it. Its middle at (x, gy).
function deskBaghdad5(x, gy, kind) {
  let s = tpShape(`M${x - 34} ${gy} L${x - 34} ${gy - 30} L${x - 26} ${gy - 30} L${x - 26} ${gy}Z M${x + 26} ${gy} L${x + 26} ${gy - 30} L${x + 34} ${gy - 30} L${x + 34} ${gy}Z`, 'walnut', 'c', 2.4);
  s += tpShape(`M${x - 42} ${gy - 28} L${x - 34} ${gy - 48} L${x + 40} ${gy - 48} L${x + 46} ${gy - 28}Z`, 'walnut1', 'a', 2.8);
  s += tpShape(`M${x - 24} ${gy - 31} L${x - 18} ${gy - 46} L${x + 16} ${gy - 46} L${x + 20} ${gy - 31}Z`, 'snow', 'a', 2) + linesPorts5(x - 16, gy - 42, 30, 3, 4.2, kind, 1.5);
  return s + tpShape(`M${x + 28} ${gy - 36} l0 -10 l10 0 l0 10Z`, 'sootports', 'c', 2);
}

// Baghdad by night, about twelve hundred years ago. On the left, across the
// river, the round city with its ring of walls, the green dome in the very
// middle and the horseman on top; a boatman crosses in a round boat like a
// basket. On the right the House of Wisdom is cut open: arches full of
// books lying flat on their shelves, lamps on chains, an astrolabe on the
// wall. A scholar reads aloud, and three others from three lands write it
// down, each in his own writing. The king carries books. The owl has fallen
// asleep on a scroll that someone needs.
function pBaghdad5() {
  let s = tpGround();
  const P = FOLK_Baghdad5, k = .8, GY = 690, X0 = 336, X1 = 1210;
  // the night, and the stars over the city
  s += rct(0, TP_TOP, 1200, 560, tpFill('woad', 'c'), 0, 'none') + rct(0, TP_TOP, 1200, 560, TP.ink, 0, 'none', { opacity: .42 });
  const r = rng(3301);
  for (let i = 0; i < 26; i++) { const x = 14 + r() * 310, y = 74 + r() * 260; if (Math.abs(x - 164) < 66 && y > 200) continue; s += tpStar(x, y, 5 + r() * 5, r() < .3 ? 'weld1' : 'snow'); }
  // the far bank, the round city and the river
  s += tpHills([[-20, 452], [90, 440], [240, 444], [360, 452]], 'walnut1', 'b', 0, 331);
  s += palmPorts5(22, 470, 128, -4, 'walnut') + cityBaghdad5(164, 456) + palmPorts5(316, 480, 136, 6, 'walnut') + palmPorts5(52, 522, 92, -10, 'walnut');
  s += pth('M0 540 L340 540 L340 742 L0 742Z', tpFill('woad', 'c'), 0, 'none') + p5Ripples(0, 330, 548, 742, 332) + tpLine('M0 540 L340 540', 3.4);
  // lamplight on the water
  for (const [x, y, w] of [[164, 556, 34], [160, 570, 24], [168, 584, 30], [300, 640, 28], [306, 660, 20], [298, 682, 26]]) s += pth(`M${x - w / 2} ${y} l${w} 0`, 'none', 3, TP.weld[1], { opacity: .8 });
  // the round boat, woven of reeds like a basket, and its boatman
  let boat = tpAt(-4, -14, personPorts5(P.ferry, { arms: 'push', mouth: 'smile', hold: tpLimb('M-16 -64 L20 62', 4, 'walnut1') + tpShape('M14 50 L30 48 L30 80 L20 82Z', 'walnut1', 'c', 2.4) }), 1, .56);
  boat += tpBookPile(-44, -30, 3, 333, 36);
  boat += tpShape('M-78 -34 C-86 0 -56 20 0 20 C56 20 86 0 78 -34 C40 -24 -40 -24 -78 -34Z', 'walnut', 'a', 3.4) + pth('M-80 -20 C-40 -8 40 -8 80 -20 M-76 -4 C-40 8 40 8 76 -4', 'none', 2.2, TP.walnut[1], { 'stroke-dasharray': '9 5' }) + tpLimb('M-78 -34 C-40 -24 40 -24 78 -34', 4, 'walnut1');
  s += g('translate(150,650)', boat) + pth('M50 668 q14 -8 28 0 q14 8 28 0 M196 670 q14 -8 28 0 q14 8 28 0', 'none', 3.2, TP.snow[0]);

  // the House of Wisdom, cut open: brick walls, a row of battlements, the
  // warm room inside
  let roof = `M${X0} 128`;
  for (let x = X0; x < X1 - 6; x += 47) roof += ` L${x} 100 L${x + 12} 88 L${x + 24} 100 L${x + 24} 114 L${Math.min(X1, x + 47)} 114`;
  s += tpShape(`${roof} L${X1} 742 L${X0} 742Z`, 'oat1', 'a', 3.6);
  for (let row = 0; row < 3; row++) s += pth(`M${X0 + 4} ${126 + row * 9} L${X1 - 4} ${126 + row * 9}`, 'none', 1.6, TP.inkLight, { 'stroke-dasharray': row % 2 ? '16 4' : '22 3' });
  s += tpShape(`M${X0 + 26} ${GY} L${X0 + 26} 156 L${X1 - 26} 156 L${X1 - 26} ${GY}Z`, 'weld1', 'b', 3.2);
  // three great arches full of shelves, the books lying flat on them in
  // piles
  const bays = [[388, 588], [658, 858], [928, 1128]];
  bays.forEach(([a, b], i) => {
    const d = archBaghdad5(a, b, 520, 292), id = 'p5cBaghdad5' + i;
    s += tpShape(d, 'walnut', 'a', 4) + `<clipPath id="${id}"><path d="${d}"/></clipPath>`;
    let q = '';
    const br = rng(3310 + i);
    for (let y = 252; y <= 512; y += 52) {
      for (let x = a + 22; x < b - 8; x += 42) q += tpBookPile(x, y, 2 + Math.floor(br() * 2.4), Math.floor(br() * 9999), 34);
      q += tpShape(`M${a} ${y} L${b} ${y} L${b} ${y + 8} L${a} ${y + 8}Z`, 'walnut1', 'c', 2.2);
    }
    s += g('', q, { 'clip-path': `url(#${id})` }) + pth(d, 'none', 13, TP.ink) + pth(d, 'none', 7, TP.tileports[0]) + pth(d, 'none', 2, TP.tileports[1], { 'stroke-dasharray': '5 9' });
  });
  // the wall below, and the floor with its carpet
  s += tpShape(`M${X0 + 26} 514 L${X1 - 26} 514 L${X1 - 26} 526 L${X0 + 26} 526Z`, 'oat', 'c', 2.8);
  s += tpShape(`M${X0 + 4} ${GY - 6} L${X1 - 4} ${GY - 6} L${X1 - 4} 741 L${X0 + 4} 741Z`, 'oat', 'c', 3) + tpShape(`M392 736 L406 ${GY + 2} L880 ${GY + 2} L890 736Z`, 'madder', 'c', 3) + pth(`M404 728 L416 ${GY + 10} L870 ${GY + 10} L878 728Z`, 'none', 3, TP.weld[0]);
  for (let x = 440; x < 860; x += 46) s += tpShape(`M${x} ${GY + 30} l11 -9 l11 9 l-11 9Z`, 'woad', 'a', 1.8);
  s += astrolabeBaghdad5(893, 336, 32);
  for (const [i, x, l] of [[1, 488, 40], [2, 623, 126], [3, 893, 66], [4, 1028, 40]]) s += lampBaghdad5(x, 158, l, i);

  // the king, his arms full of books up to his chin
  const K = TP_KING3, oK = { arms: 'push', mouth: 'smile', eyes: 'big', stride: .6 };
  const kh = tpHandAt(384, GY, k, K, oK), kf = tpHandAt(384, GY, k, K, oK, 1, 'far');
  s += tpAt(384, GY, tpPerson(K, oK), 1, k) + tpBookPile((kh[0] + kf[0]) / 2 + 10, kh[1] - 3, 5, 334, 46);
  s += circ(kh[0], kh[1], 6.5 * k, K.skin, 2.6 * k, TP.ink);
  // the scribes, each with his desk and his own writing, pen in hand
  const pen = g('rotate(24)', tpLimb('M0 12 L0 -24', 2.6, 'weld1') + tpShape('M-2 12 L2 12 L0 20Z', 'sootports', 'c', 1.2));
  [[480, 's1', 0], [594, 's2', 1], [708, 's3', 2]].forEach(([x, who, kind], i) => {
    s += tpAt(x, GY + 10, seatPorts5('p5cBaghdad5s' + i, P[who], { arms: 'give', mouth: 'line', hold: pen }), 1, k);
    s += deskBaghdad5(x + 46, GY + 24, kind);
  });
  // the reader, reading aloud
  s += tpAt(822, GY + 4, personPorts5(P.reader, { arms: 'read', mouth: 'o', hold: g('translate(-4,6)', tpBookOpen(52, 'madder')) }), -1, k * 1.04);

  // the scroll on its long low table, the owl asleep on it, and the scholar
  // who needs it, pulling
  const OX = 1082, SY = GY - 20;
  let pull = rct(876, 430, 290, 270, 'transparent', 0, 'none');
  pull += tpShape(`M972 ${GY + 6} L972 ${SY + 6} L984 ${SY + 6} L984 ${GY + 6}Z M1148 ${GY + 6} L1148 ${SY + 6} L1160 ${SY + 6} L1160 ${GY + 6}Z`, 'walnut', 'c', 2.4) + tpShape(`M960 ${SY + 8} L960 ${SY - 2} L1168 ${SY - 2} L1168 ${SY + 8}Z`, 'walnut1', 'a', 2.8);
  const to = { arms: 'push', lean: -9, mouth: 'o', stride: .8 }, th = tpHandAt(908, GY + 4, k, P.tugger, to);
  const scroll = `M${f(th[0])} ${f(th[1] - 5)} C${f(th[0] + 24)} ${f(th[1] + 6)} 976 ${SY - 12} 1000 ${SY - 11} L1160 ${SY - 11} L1160 ${SY - 3} L1000 ${SY - 3} C970 ${SY - 3} ${f(th[0] + 16)} ${f(th[1] + 18)} ${f(th[0] - 2)} ${f(th[1] + 7)}Z`;
  pull += `<g class="tugBaghdad5">${tpAt(908, GY + 4, personPorts5(P.tugger, to), 1, k)}</g>`;
  pull += `<g class="pullBaghdad5">${tpShape(scroll, 'snow', 'a', 2.8)}</g>` + ell(1163, SY - 9, 8, 13, tpFill('snow1', 'c'), 2.6, TP.ink);
  pull += `<g class="tugBaghdad5">${circ(th[0], th[1], 6.5 * k, P.tugger.skin, 2.6 * k, TP.ink)}</g>`;
  pull += `<g class="snoreBaghdad5">${tpAt(OX, SY - 8, tpOwl({ pose: 'sleep' }), 1, k)}</g>` + p5Zzz(1128, 420, 1);
  s += `<g data-tap="owlBaghdad5" data-px="1010" data-py="450">${pull}</g>`;
  return s + tpRobin(358, 92, .62, true) + tpBorder('books', tpSunAt(17.75));
}
function tapOwl_Baghdad5(c) {
  c.once(c.el.closest('svg'), 'tuggingBaghdad5', 3400);
  c.pop(910, 470, 'tug!', 30, 200);
  c.pop(890, 440, 'tuuug!', 34, 1100);
  c.pop(1060, 430, 'zzz…', 32, 2100);
}
function tapLamp_Baghdad5(c) {
  c.once(c.el, 'flaringBaghdad5', 1900);
  c.pop(+c.el.dataset.px, +c.el.dataset.py + 110, 'fwoosh!', 28, 150);
}

// Beside it: how one book becomes many. One person reads it aloud and four
// write it down, so there are four copies; each of those is copied by four
// more, and there are sixteen, enough to send to other cities. If one city
// loses its books, the others still have theirs.
function vBaghdad5() {
  let s = vigSheet('One Book Becomes Many', 533, 32);
  const COL = ['#a5483a', '#3f6e9a', '#c9962f', '#5e7f45'];
  // a closed book, standing a little open
  const book = (x, y, w, col) => g(`translate(${f(x)},${f(y)})`, rct(-w / 2, -w * .66, w, w * 1.32, col, 2, SEPIA, { rx: 2 }) + rct(w / 2 - w * .16, -w * .6, w * .16, w * 1.2, '#f7edd3', 1.2, SEPIA) + rct(-w * .24, -w * .34, w * .48, w * .24, '#f0d58a', 1.2, SEPIA));
  // a scribe at his desk: head, cap and robe, with a pen on a page
  const scribe = (x, y, col, face) => g(`translate(${x},${y}) scale(${face},1)`, pth('M-24 24 C-24 -4 -14 -14 0 -14 C14 -14 20 0 22 24Z', col, 1.8, SEPIA) + circ(0, -25, 11, '#d8a274', 1.8, SEPIA) + pth('M-13 -27 C-14 -44 12 -44 12 -28 C4 -32 -6 -32 -13 -27Z', '#f7edd3', 1.8, SEPIA) + pth('M2 -4 L20 6', 'none', 6, SEPIA) + pth('M2 -4 L20 6', 'none', 3, col) + ln(16, 14, 28, -10, SEPIA, 2.2) + pth('M8 24 L12 13 L36 13 L40 24Z', '#fffaf0', 1.6, SEPIA));
  s += book(300, 118, 40, COL[0]) + note(340, 128, '1 book', 28);
  const xs = [110, 236, 362, 488];
  // four people write it down at once
  xs.forEach((x, i) => {
    s += arrow(300 + (x - 300) * .2, 156, x + (300 - x) * .06, 176, 2);
    s += scribe(x, 226, COL[i], i < 2 ? 1 : -1);
    // and each book is copied four times more
    for (let j = 0; j < 4; j++) {
      const bx = x - 45 + j * 30;
      s += ln(x, 262, bx, 296, SEPIA, 1.8) + book(bx, 316, 23, COL[(i + j) % 4]);
    }
  });
  s += note(56, 140, '4 people copy it', 26);
  s += note(300, 368, '16 books', 28, 'middle');
  // and off they go to other cities
  const roads = [[108, 'dome'], [236, 'pagoda'], [364, 'temple'], [492, 'castle']];
  for (const [x, kind] of roads) {
    s += pth(`M${300 + (x - 300) * .42} 376 Q${300 + (x - 300) * .8} 380 ${x} 398`, 'none', 2.2, SEPIA, { 'stroke-dasharray': '7 6' });
    let c = '';
    if (kind === 'dome') c = rct(-26, -18, 52, 18, '#d9c49a', 1.8, SEPIA) + pth('M-14 -18 C-20 -34 -6 -42 0 -46 C6 -42 20 -34 14 -18Z', '#5f9a84', 1.8, SEPIA);
    if (kind === 'pagoda') for (let i = 0; i < 3; i++) c += rct(-14 + i * 3, -14 - i * 16, 28 - i * 6, 14, '#e8dcc0', 1.6, SEPIA) + pth(`M${-24 + i * 4} ${-13 - i * 16} Q${-14 + i * 3} ${-15 - i * 16} ${-10 + i * 3} ${-21 - i * 16} L${10 - i * 3} ${-21 - i * 16} Q${14 - i * 3} ${-15 - i * 16} ${24 - i * 4} ${-13 - i * 16}Z`, '#7d8590', 1.6, SEPIA);
    if (kind === 'temple') for (let i = 0; i < 5; i++) c += rct(-24 + i * 4.4, -10 - i * 9, 48 - i * 8.8, 9, i % 2 ? '#d9c49a' : '#c08e5e', 1.6, SEPIA) + (i === 4 ? circ(0, -50, 5, GOLD, 1.6, SEPIA) : '');
    if (kind === 'castle') c = rct(-24, -20, 48, 20, '#d9c49a', 1.8, SEPIA) + rct(-8, -42, 16, 42, '#cdb585', 1.8, SEPIA) + pth('M-8 -42 v-6 h5 v6 M3 -42 v-6 h5 v6 M-24 -20 v-6 h6 v6 M18 -20 v-6 h6 v6', '#cdb585', 1.6, SEPIA);
    s += g(`translate(${x},446)`, c);
  }
  s += note(300, 474, 'and off to other cities', 26, 'middle');
  return s;
}
const ROBIN_Baghdad5 = null;
const TAPS_Baghdad5 = { owlBaghdad5: tapOwl_Baghdad5, lampBaghdad5: tapLamp_Baghdad5 };
const NOTE_Baghdad5 = 'Tapestry: Baghdad at night, about twelve hundred years ago. Across the river is the round city, with its ring of walls, and in the very middle a great green dome with a golden horseman on top. A boatman crosses in a round boat like a basket, with books on board. On the right the House of Wisdom is cut open to show arches full of books lying flat on their shelves, lamps on chains, and an astrolabe on the wall. A scholar reads aloud while three others, each dressed as they do in his own land, write it down, each in his own kind of writing. The king carries a pile of books. The owl has fallen asleep on a scroll that another scholar needs. The robin sits on the roof. Tap the owl: the scholar tugs and tuuugs, but she doesn’t budge, “zzz…”. Tap a lamp: “fwoosh!”, it flares up. Beside it, how one book becomes many: four people copy it, then each of those is copied four times, and there are sixteen, enough to send off to other cities.';
