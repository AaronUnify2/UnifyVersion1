/* =====================================================================
   PART SEVEN: PICKING THE GARDEN WITH THEIR MOTHER
   Late summer in the manor's kitchen garden, behind the house: beans,
   berries, carrots, peas and sunflowers, and one enormous pumpkin.
   Between page 12 (mending the cart with their father) and the baking
   with their mother, whose apron the princess already has on here.
   ===================================================================== */

/* ---------- things that grow ---------- */

const LEAF_Harvest7 = { green: '#6f9e46', dark: '#4a6a2a', light: '#8fbf5a', stem: '#5f8a3a' };

// A stem: a thin green line with an ink edge.
function stemHarvest7(d, w = 4, col = LEAF_Harvest7.stem) { return pth(d, 'none', w + 3, INK) + pth(d, 'none', w, col); }

// A heart-shaped bean leaf, hanging from its stalk at (0, 0), s long.
function beanLeafHarvest7(x, y, s, a, col = LEAF_Harvest7.green) {
  return g(`translate(${f(x)},${f(y)}) rotate(${f(a)})`, pth(`M0 0 C${f(s * .75)} ${f(-s * .35)} ${f(s * .75)} ${f(s * .45)} 0 ${f(s)} C${f(-s * .75)} ${f(s * .45)} ${f(-s * .75)} ${f(-s * .35)} 0 0Z`, col, 1.7) + ln(0, s * .08, 0, s * .8, LEAF_Harvest7.dark, 1.2));
}
// A long runner bean, hanging from (0, 0).
function beanPodHarvest7(x, y, len, a = 0) {
  return g(`translate(${f(x)},${f(y)}) rotate(${f(a)})`, pth(`M-1 0 C-6 ${f(len * .3)} -6 ${f(len * .7)} 3 ${f(len)} C7 ${f(len * .7)} 6 ${f(len * .3)} 3 0Z`, '#8cc152', 1.7) + pth(`M0 ${f(len * .15)} Q-1 ${f(len * .5)} 2 ${f(len * .82)}`, 'none', 1.1, '#5f8a3a'));
}
// Beans climbing a wigwam of poles, its middle on the ground at (x, gy),
// h tall: heart-shaped leaves, scarlet flowers and long hanging beans.
function wigwamHarvest7(x, gy, h, seed) {
  const r = rng(seed), feet = [-66, -26, 24, 64], top = -h * .9;
  let s = ell(0, 2, 84, 11, '#7a5636', 2, SEPIA), back = '', front = '';
  const at = (fx, t) => [fx * (1 - t) - Math.sign(fx) * t * 7 + (t > .9 ? 0 : 0), top * t];
  for (const fx of feet) {
    const end = [-Math.sign(fx) * 14, -h];
    s += ln(fx, 0, end[0], end[1], INK, 8) + ln(fx, 0, end[0], end[1], '#c09a62', 4.6);
  }
  s += pth(`M-9 ${f(top + 5)} L9 ${f(top - 3)} M-9 ${f(top - 3)} L9 ${f(top + 5)}`, 'none', 4, '#e8d9b0');
  for (const fx of feet) {
    // the vine winding up its pole
    let d = `M${fx} 0`;
    for (let t = .08; t < .92; t += .08) { const [px, py] = at(fx, t), k = Math.round(t / .08) % 2 ? 9 : -9; d += ` Q${f(px + k * 1.5)} ${f(py + 8)} ${f(px + k * .3)} ${f(py)}`; }
    back += stemHarvest7(d, 2.6);
    for (let t = .07; t < .98; t += .062) {
      const [px, py] = at(fx, t);
      front += beanLeafHarvest7(px + (r() - .5) * 28, py + (r() - .5) * 12 - 8, 24 + r() * 9, (r() - .5) * 120, r() < .45 ? LEAF_Harvest7.light : r() < .5 ? LEAF_Harvest7.green : '#5d8a3c');
    }
  }
  // the scarlet flowers and the beans, over the leaves
  for (let i = 0; i < 9; i++) { const fx = feet[i % 4], [px, py] = at(fx, .2 + r() * .72); front += circ(px - 4, py - 4, 4.4, '#e0402f', 1.3) + circ(px + 4, py - 2, 4.4, '#e0402f', 1.3) + circ(px, py + 4, 4.2, '#f06a4a', 1.3); }
  for (let i = 0; i < 8; i++) { const fx = feet[i % 4], [px, py] = at(fx, .28 + (i * .37 % 1) * .5); front += beanPodHarvest7(px + (r() - .5) * 18, py, 44 + r() * 14, (r() - .5) * 14); }
  return g(`translate(${x},${gy})`, s + back + front);
}

// A fat pea pod, w long, lying along x from (0, 0); open shows the peas.
function peaPodHarvest7(w, open) {
  const h = w * .15;
  let s = pth(`M0 0 Q${f(w * .15)} ${f(-h)} ${f(w * .5)} ${f(-h)} Q${f(w * .85)} ${f(-h)} ${f(w)} ${f(-h * .3)} Q${f(w * .85)} ${f(h * 1.2)} ${f(w * .5)} ${f(h * 1.2)} Q${f(w * .15)} ${f(h * 1.2)} 0 0Z`, open ? '#a9d06c' : '#7fb84a', Math.max(1.6, w * .035));
  if (open) for (let i = 0; i < 5; i++) s += circ(w * (.2 + i * .15), h * .05, h * (i === 0 || i === 4 ? .62 : .78), '#5fa336', Math.max(1.2, w * .02)) + circ(w * (.185 + i * .15), -h * .18, h * .2, '#cdeb9a', 0, 'none');
  else for (let i = 0; i < 4; i++) s += pth(`M${f(w * (.2 + i * .16))} ${f(h * .2)} q${f(w * .05)} ${f(h * .5)} ${f(w * .1)} 0`, 'none', 1.2, '#4f7f2c');
  return s + pth(`M0 0 l${f(-w * .1)} ${f(-w * .06)}`, 'none', Math.max(2, w * .05), LEAF_Harvest7.stem);
}
// A row of peas scrambling up twiggy sticks, from x0 to x1 along gy.
function peaRowHarvest7(x0, x1, gy, h) {
  const r = rng(57);
  let s = pth(`M${x0 - 14} ${gy + 6} Q${(x0 + x1) / 2} ${gy - 14} ${x1 + 14} ${gy + 6} Q${(x0 + x1) / 2} ${gy + 18} ${x0 - 14} ${gy + 6}Z`, '#7a5636', 2, SEPIA), leaves = '', pods = '';
  for (let x = x0; x <= x1; x += 32) {
    const lean = (r() - .5) * 16;
    s += pth(`M${f(x)} ${gy} L${f(x + lean)} ${gy - h} M${f(x + lean * .5)} ${f(gy - h * .5)} l14 -30 M${f(x + lean * .66)} ${f(gy - h * .66)} l-13 -26`, 'none', 3.4, '#8a6038');
    for (let t = .06; t < 1; t += .12) {
      const px = x + lean * t + (r() - .5) * 24, py = gy - h * t, col = r() < .5 ? LEAF_Harvest7.light : '#79ad54';
      leaves += ell(px - 8, py, 9.5, 6.6, col, 1.5, INK, { transform: `rotate(${f(-20 - r() * 24)} ${f(px - 8)} ${f(py)})` }) + ell(px + 8, py, 9.5, 6.6, col, 1.5, INK, { transform: `rotate(${f(20 + r() * 24)} ${f(px + 8)} ${f(py)})` });
    }
    leaves += pth(`M${f(x + lean)} ${f(gy - h)} q3 -16 12 -14 q8 4 1 9`, 'none', 2, LEAF_Harvest7.stem);
    pods += g(`translate(${f(x + 2)},${f(gy - h * (.3 + r() * .5))}) rotate(${f(64 + r() * 36)})`, peaPodHarvest7(36));
    const fx = x + 13, fy = gy - h * (.24 + r() * .6);
    pods += circ(fx - 4, fy, 5, '#fffdf6', 1.3) + circ(fx + 4, fy, 5, '#fffdf6', 1.3) + circ(fx, fy + 3, 3.4, '#f3dfe8', 1.1);
  }
  return s + leaves + pods;
}

// One raspberry, its middle at (0, 0), r across.
function berryHarvest7(x, y, r) {
  let s = circ(x, y, r * 1.12, '#a81f45', 1.6);
  for (const [dx, dy] of [[-.5, -.4], [.1, -.55], [.6, -.25], [-.65, .2], [0, .05], [.55, .35], [-.2, .62]]) s += circ(x + dx * r, y + dy * r, r * .36, '#d23a63', .8, '#8a1838') + circ(x + dx * r - r * .1, y + dy * r - r * .12, r * .1, '#f7a9bd', 0, 'none');
  return s + pth(`M${f(x - r * .7)} ${f(y - r * .9)} L${f(x)} ${f(y - r * 1.4)} L${f(x + r * .7)} ${f(y - r * .9)} L${f(x)} ${f(y - r * .7)}Z`, LEAF_Harvest7.stem, 1.1);
}
// The raspberry canes, tied in to two wires, their foot along gy.
function canesHarvest7(x0, x1, gy, h) {
  const r = rng(91);
  let s = pth(`M${x0 - 20} ${gy + 6} Q${(x0 + x1) / 2} ${gy - 12} ${x1 + 20} ${gy + 6} Q${(x0 + x1) / 2} ${gy + 18} ${x0 - 20} ${gy + 6}Z`, '#7a5636', 2, SEPIA), leaves = '', fruit = '';
  s += rct(x0 - 12, gy - h, 10, h, '#a87a4e', 2.2);
  for (const t of [.45, .85]) s += ln(x0 - 7, gy - h * t, x1 + 30, gy - h * t, '#8a8f94', 2);
  for (let i = 0; i * 32 + x0 + 12 < x1 + 10; i++) {
    const x = x0 + 12 + i * 32, bend = (i % 2 ? 1 : -1) * 18, P = t => [x + bend * t * t, gy - h * 1.08 * t];
    s += pth(`M${x} ${gy} Q${x} ${f(gy - h * .6)} ${pt(P(1))}`, 'none', 6, INK) + pth(`M${x} ${gy} Q${x} ${f(gy - h * .6)} ${pt(P(1))}`, 'none', 3.4, '#9a7a4a');
    for (let t = .14; t <= 1.02; t += .13) {
      const [px, py] = P(t), k = Math.round(t * 10) % 2 ? 1 : -1, col = r() < .5 ? '#5d8f45' : '#79ad54';
      for (const a of [-46, 0, 46]) leaves += g(`translate(${f(px + k * 5)},${f(py)}) rotate(${f(k * 74 + a + (r() - .5) * 20)})`, pth('M0 0 Q9 -9 0 -24 Q-9 -9 0 0Z', col, 1.6) + ln(0, -3, 0, -19, LEAF_Harvest7.dark, 1));
    }
    for (const t of [.36, .55, .7, .88]) { const [px, py] = P(t + r() * .05), k = r() < .5 ? -1 : 1; fruit += pth(`M${f(px)} ${f(py - 8)} q${f(k * 8)} -4 ${f(k * 11)} 5`, 'none', 2, LEAF_Harvest7.stem) + berryHarvest7(px + k * 11, py + 8, 7.4); }
  }
  return s + leaves + fruit;
}

// A sunflower, its foot at (0, 0), h tall.
function sunflowerHarvest7(x, gy, h, lean = 0, R = 40) {
  let s = stemHarvest7(`M0 0 Q${f(lean * .2)} ${f(-h * .6)} ${f(lean)} ${f(-h)}`, 7);
  for (const [t, k] of [[.24, 1], [.4, -1], [.56, 1], [.7, -1]]) s += g(`translate(${f(lean * t * t)},${f(-h * t)}) rotate(${k * 98})`, pth('M0 0 C20 -10 22 -34 0 -54 C-22 -34 -20 -10 0 0Z', '#6a9a44', 2) + ln(0, -4, 0, -42, LEAF_Harvest7.dark, 1.4));
  let fl = '';
  for (let ring = 0; ring < 2; ring++) for (let i = 0; i < 15; i++) fl += g(`rotate(${f(i * 24 + ring * 12)})`, pth(`M${f(-R * .19)} ${f(-R * .5)} Q${f(-R * .2)} ${f(-R * .88)} 0 ${f(-R * (ring ? 1 : 1.1))} Q${f(R * .2)} ${f(-R * .88)} ${f(R * .19)} ${f(-R * .5)}Z`, ring ? '#f7c62f' : '#e6a21e', 1.5));
  fl += circ(0, 0, R * .58, '#6e431f', 2);
  for (let i = 1; i < 34; i++) { const a = i * 2.4, d = R * .088 * Math.sqrt(i); fl += circ(Math.cos(a) * d, Math.sin(a) * d, R * .038, i % 2 ? '#a9713c' : '#3f2612', 0, 'none'); }
  return g(`translate(${x},${gy})`, s + g(`translate(${f(lean)},${f(-h)})`, fl));
}

// Feathery carrot tops, growing up from (0, 0), h tall.
function carrotTopHarvest7(h) {
  let d = '';
  for (const [a, k] of [[-26, .8], [-10, 1], [8, .94], [24, .78]]) {
    const q = (a - 90) * Math.PI / 180, ux = Math.cos(q), uy = Math.sin(q), L = h * k;
    d += `M0 0 L${f(ux * L)} ${f(uy * L)} `;
    for (let t = .36; t < 1; t += .16) for (const v of [-1, 1]) { const w = L * .24 * (1.25 - t); d += `M${f(ux * L * t)} ${f(uy * L * t)} l${f(ux * w * .8 - uy * v * w)} ${f(uy * w * .8 + ux * v * w)} `; }
  }
  return pth(d, 'none', 5.4, LEAF_Harvest7.dark) + pth(d, 'none', 3, '#82b84c');
}
// A carrot, its crown at (0, 0), its point len below; w across. kind
// 'legs' grew round a stone and has two legs.
function carrotHarvest7(len, w, kind, top = 44) {
  let s = top ? carrotTopHarvest7(top) : '';
  if (kind === 'legs') {
    for (const k of [-1, 1]) s += `<g class="leg${k < 0 ? 'A' : 'B'}Harvest7">${pth(`M${f(k * w * .46 - w * .26)} ${f(len * .4)} Q${f(k * w * .8 - w * .2)} ${f(len * .7)} ${f(k * w * .75)} ${f(len)} Q${f(k * w * .95 + w * .2)} ${f(len * .7)} ${f(k * w * .46 + w * .26)} ${f(len * .4)}Z`, '#ee8a2c', 2.2)}</g>`;
    s += pth(`M${f(-w * .5)} ${f(len * .06)} Q0 ${f(-len * .06)} ${f(w * .5)} ${f(len * .06)} Q${f(w * .78)} ${f(len * .34)} ${f(w * .6)} ${f(len * .52)} Q0 ${f(len * .64)} ${f(-w * .6)} ${f(len * .52)} Q${f(-w * .78)} ${f(len * .34)} ${f(-w * .5)} ${f(len * .06)}Z`, '#ee8a2c', 2.2);
    return s + pth(`M${f(-w * .4)} ${f(len * .2)} q${f(w * .2)} 3 ${f(w * .36)} 1 M${f(w * .1)} ${f(len * .34)} q${f(w * .2)} 2 ${f(w * .38)} -1`, 'none', 1.5, '#b85f14');
  }
  s += pth(`M${f(-w * .5)} ${f(len * .05)} Q0 ${f(-len * .07)} ${f(w * .5)} ${f(len * .05)} Q${f(w * .46)} ${f(len * .5)} ${f(w * .06)} ${f(len)} Q${f(-w * .46)} ${f(len * .5)} ${f(-w * .5)} ${f(len * .05)}Z`, '#ee8a2c', Math.max(1.6, w * .09));
  return s + pth(`M${f(-w * .42)} ${f(len * .2)} q${f(w * .2)} 3 ${f(w * .38)} 1 M${f(w * .02)} ${f(len * .36)} q${f(w * .16)} 2 ${f(w * .3)} -1 M${f(-w * .28)} ${f(len * .54)} q${f(w * .14)} 2 ${f(w * .26)} 0`, 'none', 1.5, '#b85f14');
}

// A pumpkin leaf: big, rough, five-lobed, its stalk at (0, 0).
function pumpkinLeafHarvest7(x, y, s, a, col = '#5f9440') {
  const d = [[.22, .02], [.62, -.16], [.52, -.46], [.86, -.72], [.42, -.82], [.26, -1.12], [0, -.94]];
  const all = d.concat(d.slice(0, -1).reverse().map(([u, v]) => [-u, v]));
  let p = `M0 0`;
  all.forEach(([u, v], i) => { const q = i ? all[i - 1] : [0, 0]; p += ` Q${f((u + q[0]) * .56 * s)} ${f((v + q[1]) * .5 * s)} ${f(u * s)} ${f(v * s)}`; });
  return g(`translate(${f(x)},${f(y)}) rotate(${f(a)})`, pth(p + 'Z', col, 2.2) + pth(`M0 0 L0 ${f(-s * .84)} M0 ${f(-s * .2)} L${f(s * .56)} ${f(-s * .56)} M0 ${f(-s * .2)} L${f(-s * .56)} ${f(-s * .56)}`, 'none', 1.6, '#a9cc7c'));
}
// The pumpkin, its foot at (0, 0), w wide and h tall: fat ribs, the
// outermost first, lit from the upper left. Its stalk is drawn with the vine.
function pumpkinHarvest7(w, h, sw = 3) {
  let s = '';
  for (const [dx, rx, k, col] of [[.36, .14, .8, '#d2691c'], [.24, .16, .92, '#e07a22'], [-.36, .14, .8, '#e88728'], [-.24, .16, .92, '#ee8f2c'], [.12, .15, .98, '#ea8426'], [-.12, .15, .98, '#f39a34'], [0, .125, 1, '#f08e2a']]) {
    s += ell(dx * w, -h * (.49 + (1 - k) * .04), rx * w, h * .49 * k, col, sw);
    s += pth(`M${f(dx * w - rx * w * .5)} ${f(-h * (.5 + .34 * k))} Q${f(dx * w - rx * w * .84)} ${f(-h * .6)} ${f(dx * w - rx * w * .72)} ${f(-h * .4)}`, 'none', sw * 1.7, 'rgba(255,226,150,.5)', { 'stroke-linecap': 'round' });
    s += pth(`M${f(dx * w + rx * w * .42)} ${f(-h * .14)} Q${f(dx * w + rx * w * .84)} ${f(-h * .3)} ${f(dx * w + rx * w * .84)} ${f(-h * .5)}`, 'none', sw * 1.5, 'rgba(150,60,10,.3)', { 'stroke-linecap': 'round' });
  }
  return s;
}
// Its stalk: ridged, thick and green, at the top middle (0, 0). cut: the
// broken end shows pale.
function stalkHarvest7(cut) {
  let s = pth('M-24 10 C-14 0 -13 -16 -8 -34 L16 -40 C14 -20 16 0 26 10 Q0 20 -24 10Z', '#6a8a3a', 2.6) + pth('M-8 6 Q-2 -14 0 -32 M10 6 Q7 -12 9 -34', 'none', 1.6, LEAF_Harvest7.dark);
  if (cut) s += ell(4, -37, 13, 6, '#dfe8a8', 2.2, INK, { transform: 'rotate(-12 4 -37)' });
  return s;
}

/* ---------- baskets, and Boots ---------- */

// The big garden basket: its foot at (0, 0). What is in it goes between the
// back rim and the front.
function basketHarvest7(w, h, inside) {
  let s = pth(`M${f(-w * .46)} ${-h} C${f(-w * .4)} ${f(-h * 2.5)} ${f(w * .4)} ${f(-h * 2.5)} ${f(w * .46)} ${-h}`, 'none', 10, INK) + pth(`M${f(-w * .46)} ${-h} C${f(-w * .4)} ${f(-h * 2.5)} ${f(w * .4)} ${f(-h * 2.5)} ${f(w * .46)} ${-h}`, 'none', 6, '#b98a4e');
  s += ell(0, -h, w * .5, h * .2, '#7a5630', 2.2) + (inside || '');
  const front = `M${f(-w * .5)} ${-h} Q0 ${f(-h * .6)} ${f(w * .5)} ${-h} L${f(w * .4)} 0 Q0 ${f(h * .16)} ${f(-w * .4)} 0Z`;
  s += pth(front, '#c99a5c', 2.6);
  for (let i = 1; i < 4; i++) { const t = i / 4, hw = w * (.5 - .1 * t); s += pth(`M${f(-hw)} ${f(-h * (1 - t))} Q0 ${f(-h * (1 - t) + h * (.4 - .26 * t))} ${f(hw)} ${f(-h * (1 - t))}`, 'none', 2, '#8a6034'); }
  for (let i = -3; i <= 3; i++) s += ln(i * w * .135, -h + h * .2 * (1 - i * i / 12), i * w * .11, h * .04, '#8a6034', 1.8);
  return s + pth(`M${f(-w * .5)} ${-h} Q0 ${f(-h * .6)} ${f(w * .5)} ${-h}`, 'none', 8, INK) + pth(`M${f(-w * .5)} ${-h} Q0 ${f(-h * .6)} ${f(w * .5)} ${-h}`, 'none', 4.4, '#d9ae70');
}

// Boots lounging on the round top of the pumpkin, one boot dangling, his
// chin on his paw: the very picture of not helping. Lies along y = 0.
function loungeHarvest7(eyes, talk) {
  const F = CAT.fur, D = CAT.dark, W = CAT.white, sw = 2.4;
  let s = limb('M44 -10 C66 -6 74 18 62 36 C56 48 68 54 74 46', 9, F) + pth('M66 8 L73 5 M62 28 L68 32', 'none', 2.2, D);
  s += bootLeg([36, -8], [50, 8], [40, 24], 1);
  s += pth('M-36 -4 C-40 -28 -16 -36 8 -35 C36 -34 52 -26 52 -10 C52 4 36 7 8 2 C-14 -2 -30 6 -36 -4Z', F, sw);
  for (const x of [-6, 8, 22, 36]) s += pth(`M${x} -34 Q${x + 4} -26 ${x + 1} -19`, 'none', 2.2, D);
  s += bootLeg([26, -6], [18, 10], [22, 30], -1);
  s += catArm([-20, -6], [-26, 14], [-20, 30]);
  s += g('rotate(-8 -44 -22)', catHead(-46, -28, 20, eyes, false, talk ? 'gasp' : 0));
  // the other paw, propping up his chin
  return s + catArm([-24, -4], [-52, 4], [-52, -9]);
}

/* ---------- the family, at work ---------- */

// The princess as at the baking table: her apron, her sleeves rolled.
const PICKER_Harvest7 = Object.assign({}, PRINCESS, { rolled: true, front: apronCake7 });

// The littlest, with raspberry all round her mouth and down her front.
const LITTLEST_Harvest7 = Object.assign({}, LITTLEST7, {
  front: G => LITTLEST7.front(G) + [[-.05, .1, .02], [.05, .14, .016], [-.09, .36, .022], [.02, .4, .014]].map(([x, y, q]) => ell(x * G.H, G.shY + y * G.H, q * G.H, q * G.H * .8, 'rgba(190,40,90,.75)', 0, 'none')).join(''),
  more: (cx, cy, r) => {
    // one smudge, in one go, all round the mouth
    let s = '';
    for (const [x, y, q] of [[-.34, .44, .13], [.36, .46, .13], [-.3, .58, .12], [.3, .62, .13], [-.16, .72, .1], [.02, .77, .11], [.17, .73, .1], [.52, .34, .07], [-.55, .3, .06], [.1, .2, .06]]) s += circ(cx + x * r, cy + y * r, q * r, '#c22a5c', 0, 'none');
    s = `<g opacity=".6">${s}</g>`;
    return s + LITTLEST7.more(cx, cy, r);
  }
});

// The princess kneeling in the grass, one hand on her basket, the other up
// to take a bean; her knees at the ground, (0, 0) below her waist.
function motherHarvest7(face) {
  const sp = PRINCESS, r = sp.headR, D = sp.shirt, Dd = '#4a76b0', ap = '#f4ead2', cuff = '#7ba5de';
  const hx = 12, hy = -158;
  let s = pth('M-84 3 C-92 -18 -72 -44 -34 -66 L26 -66 C52 -48 74 -24 84 1 Q0 12 -84 3Z', D, 2.5) + pth('M-82 -3 Q0 6 82 -4 L84 1 Q0 12 -84 3Z', sp.trim, 1.3);
  s += pth('M-50 -48 Q-62 -22 -60 -2 M58 -40 Q64 -20 64 -2', 'none', 1.6, Dd);
  // her long hair, down her back
  s += g(`translate(${hx},0)`, longHair4(sp, hy));
  // the arm she holds out for the bean
  s += limb('M34 -118 L62 -108', 15, D);
  // the bodice and the apron
  s += pth('M-22 -122 Q-10 -134 8 -133 Q34 -134 40 -118 Q38 -90 28 -62 L-26 -62 Q-26 -96 -22 -122Z', D, 2.5);
  s += pth('M-12 -108 Q8 -104 28 -108 L26 -66 C46 -48 54 -26 58 -6 Q8 4 -40 -4 C-38 -28 -30 -50 -20 -66Z', ap, 2.2) + pth('M-12 -108 L-13 -124 M28 -108 L28 -125', 'none', 7, INK) + pth('M-12 -108 L-13 -124 M28 -108 L28 -125', 'none', 4, ap);
  s += pth('M-24 -70 Q2 -65 28 -70 L28 -60 Q2 -55 -26 -60Z', '#e2d3b0', 1.6) + pth('M-10 -48 Q-20 -28 -20 -8 M24 -48 Q34 -28 36 -8', 'none', 1.4, 'rgba(120,90,50,.45)');
  s += limb(`M${hx - 4} ${hy + 30} L${hx - 2} ${hy + 14}`, 12, sp.skin);
  s += g(`rotate(7 ${hx} ${hy + r})`, head(sp, hx, hy, r, face));
  s += limb('M62 -108 L92 -126', 12, sp.skin) + limb('M62 -108 L68 -112', 14, cuff) + circ(95, -128, 8, sp.skin, 2.2);
  // the near arm, resting on the basket
  s += limb('M-16 -114 L-30 -78', 15, D) + limb('M-30 -78 L-6 -44', 12, sp.skin) + limb('M-30 -78 L-26 -72', 14, cuff) + circ(-3, -41, 8, sp.skin, 2.2);
  return s;
}

// Reaching up for a bean with one hand, handing one down with the other.
EXTRA_POSES.pickHarvest7 = ({ sx, sy, side, H }) => [[sx + side * H * .1, sy - H * .1], [sx + side * H * .13, sy - H * .27]];
EXTRA_POSES.giveHarvest7 = ({ sx, sy, side, H }) => [[sx + side * H * .12, sy + H * .08], [sx + side * H * .26, sy + H * .06]];
// Both hands together in front, low, on the carrot's leaves.
EXTRA_POSES.tugHarvest7 = ({ sx, sy, side, H }) => [[sx + side * H * .09, sy + H * .1], [side * H * .035, sy + H * (side < 0 ? .16 : .22)]];
// A berry on its way to her mouth.
EXTRA_POSES.eatHarvest7 = ({ sx, sy, side, H, r, headCY }) => [[sx + side * H * .15, sy + H * .06], [side * r * .72, headCY + r * .86]];
// Both arms out to the right, on the rope.
EXTRA_POSES.ropeHarvest7 = ({ sx, sy, side, H }) => side < 0 ? [[sx + H * .1, sy + H * .13], [H * .2, sy + H * .1]] : [[sx + H * .1, sy + H * .1], [H * .32, sy + H * .07]];

/* ---------- where things are ---------- */

const P_Harvest7 = {
  pumpkin: [852, 700, 424, 318], mother: [376, 706, 1.3], eldest: [568, 704, 1.3], middle: [140, 752, 1.3], little: [1112, 768, 1.36], canes: [1062, 1190, 640, 226],
  basket: [440, 728], punnet: [1050, 782],
  // the tug of war: feet, size and lean, from the pumpkin back
  line: [['mum', 566, 744, 1.24, -15], ['eldest', 438, 748, 1.24, -17], ['middle', 330, 750, 1.24, -17], ['little', 230, 752, 1.28, -17]], boots: [72, 752, 1.25],
  // the carrots in their row: x, length, width, kind
  carrots: [[250, 78, 26, ''], [318, 84, 30, ''], [382, 17, 9, 'tiny'], [446, 74, 27, 'legs'], [522, 80, 28, '']]
};

// Where a person's hands are on the rope, in the picture's own measure.
function ropeHandsHarvest7(sp, x, y, k, lean) {
  const H = sp.H, r = sp.headR, headCY = -H + r * 1.15, shY = headCY + r * .92 + H * .03, a = lean * Math.PI / 180;
  return [-1, 1].map(side => {
    const [u, v] = EXTRA_POSES.ropeHarvest7({ sx: side * H * .14 * .86, sy: shY + H * .03, side, H })[1];
    return [x + k * (u * Math.cos(a) - v * Math.sin(a)), y + k * (u * Math.sin(a) + v * Math.cos(a))];
  });
}
const SPECS_Harvest7 = { mum: PICKER_Harvest7, eldest: ELDEST7, middle: MIDDLE7, little: LITTLEST_Harvest7 };

// The rope, thick and twisted, through these places.
function ropeLineHarvest7(pts) {
  const d = 'M' + pts.map(pt).join(' L');
  return pth(d, 'none', 9.5, INK, { 'stroke-linejoin': 'round' }) + pth(d, 'none', 6, '#dcbf83', { 'stroke-linejoin': 'round' }) + pth(d, 'none', 5, 'rgba(130,90,40,.55)', { 'stroke-dasharray': '2 7' });
}
// The rope round the pumpkin's middle, in the pumpkin's own measure.
function girdleHarvest7() {
  const [, , w, h] = P_Harvest7.pumpkin, d = `M${f(-w * .49)} ${f(-h * .52)} C${f(-w * .3)} ${f(-h * .37)} ${f(w * .3)} ${f(-h * .37)} ${f(w * .49)} ${f(-h * .52)}`;
  return pth(d, 'none', 10.5, INK) + pth(d, 'none', 7, '#dcbf83') + pth(d, 'none', 6, 'rgba(130,90,40,.55)', { 'stroke-dasharray': '2 8' }) + ell(-w * .478, -h * .51, 9, 11, '#dcbf83', 2.4);
}

// Everyone on the rope, all pulling the same way (heave), with the eldest
// calling. Boots is not here: he is on top of the pumpkin.
function teamHarvest7() {
  const faces = {
    mum: { eyes: 'open', look: 1, brows: 'worried', mouth: 'grin' }, eldest: { eyes: 'closed', brows: 'cross', mouth: 'talk', sweat: true },
    middle: { eyes: 'closed', brows: 'cross', mouth: 'growl' }, little: { eyes: 'closed', brows: 'cross', mouth: 'O' }
  };
  const [px, py, w, h] = P_Harvest7.pumpkin, rope = [[px - w * .48, py - h * .51]];
  let back = '', shade = '', who = '';
  for (const [name, x, y, k, lean] of P_Harvest7.line) {
    const sp = SPECS_Harvest7[name], o = { arms: { L: 'ropeHarvest7', R: 'ropeHarvest7' }, legs: 'stride', face: faces[name], tilt: name === 'mum' ? 4 : 8 };
    const hands = ropeHandsHarvest7(sp, x, y, k, lean);
    rope.push(hands[1], hands[0]);
    shade += ell(x, y + 2, sp.H * .3 * k, 7, 'rgba(40,40,10,.25)', 0, 'none');
    who = g(`translate(${x},${y}) rotate(${lean}) scale(${k})`, name === 'mum' ? princessLong7(sp, o) : person(sp, o)) + who;
  }
  // the end of it, trailing on the ground until Boots takes it up
  const [rx, ry] = rope[rope.length - 1], tail = `M${f(rx)} ${f(ry)} C${f(rx - 26)} ${f(ry + 6)} ${f(rx - 26)} ${f(ry + 66)} ${f(rx - 40)} 748 C${f(rx - 52)} 764 ${f(rx - 86)} 740 ${f(rx - 104)} 754`;
  back = `<g class="trailHarvest7">${pth(tail, 'none', 9.5, INK) + pth(tail, 'none', 6, '#dcbf83') + pth(tail, 'none', 5, 'rgba(130,90,40,.55)', { 'stroke-dasharray': '2 7' })}</g>`;
  // the hands again, over the rope
  let fists = '';
  for (const [name, x, y, k, lean] of P_Harvest7.line) for (const [hx, hy] of ropeHandsHarvest7(SPECS_Harvest7[name], x, y, k, lean)) fists += circ(hx, hy, SPECS_Harvest7[name].H * .06 * .62 * k + 1.6, SPECS_Harvest7[name].skin, 2.6);
  return shade + `<g class="tugHarvest7">${back}${who}${ropeLineHarvest7(rope)}${fists}</g>`;
}
// Boots at the end of the rope at last, sitting down, giving it one paw.
function lazyPawHarvest7() {
  const b = P_Harvest7.boots;
  const [name, x, y, k, lean] = P_Harvest7.line[3], hand = ropeHandsHarvest7(SPECS_Harvest7[name], x, y, k, lean)[0];
  const paw = [b[0] + 62 * b[2], b[1] - 62 * b[2]];
  return ell(b[0], b[1] + 2, 50, 7, 'rgba(40,40,10,.25)', 0, 'none') + ropeLineHarvest7([hand, paw, [paw[0] + 4, paw[1] + 40]]) + circ(hand[0], hand[1], 7.2, LITTLEST7.skin, 2.6) + `<g class="pawHarvest7">` + g(`translate(${b[0]},${b[1]}) scale(${b[2]})`, bootsCat('beg', { eyes: 'smug', reach: 1 }) + sitBoot(-1) + sitBoot(1)) + '</g>';
}

// Someone sat down with a bump, legs out in front and the soles of their
// shoes to us. The ground is at (0, 0) under them.
function plonkHarvest7(sp, o) {
  const H = sp.H, r = sp.headR, waistY = -H + r * 1.15 + r * .92 + H * .03 + H * sp.torso, id = 'plonkHarvest7_' + H;
  const skirt = sp.dress || sp.H === LITTLEST7.H, col = sp.shirt;
  let s = `<clipPath id="${id}"><rect x="${-H}" y="${f(-H * 1.6)}" width="${2 * H}" height="${f(H * 1.6 + waistY + H * .05)}"/></clipPath>`;
  s += g(`translate(0,${f(-H * .11 - waistY)})`, `<g clip-path="url(#${id})">${sp === PICKER_Harvest7 ? princessLong7(sp, o) : person(sp, o)}</g>`);
  let legs = '';
  for (const k of [-1, 1]) {
    const x = k * H * .2, y = H * .02;
    legs += limb(`M${f(k * H * .08)} ${f(-H * .06)} L${f(x)} ${f(y)}`, H * .075, sp.socks || (sp.H === LITTLEST7.H ? sp.pants : '#f6f1e4'));
    legs += ell(x + k * H * .015, y - H * .005, H * .048, H * .066, sp.shoes, 2.6, INK, { transform: `rotate(${k * 24} ${f(x)} ${f(y)})` }) + ell(x + k * H * .015, y - H * .005, H * .026, H * .04, 'rgba(255,230,190,.3)', 0, 'none', { transform: `rotate(${k * 24} ${f(x)} ${f(y)})` });
  }
  if (!skirt) return s + legs;
  const lap = `M${f(-H * .1)} ${f(-H * .13)} C${f(-H * .2)} ${f(-H * .12)} ${f(-H * .27)} ${f(-H * .05)} ${f(-H * .25)} ${f(H * .005)} Q0 ${f(H * .06)} ${f(H * .25)} ${f(H * .005)} C${f(H * .27)} ${f(-H * .05)} ${f(H * .2)} ${f(-H * .12)} ${f(H * .1)} ${f(-H * .13)} Q0 ${f(-H * .1)} ${f(-H * .1)} ${f(-H * .13)}Z`;
  s += legs + pth(lap, col, 2.4) + pth(`M${f(-H * .1)} ${f(-H * .08)} Q${f(-H * .15)} ${f(-H * .04)} ${f(-H * .15)} ${f(H * .01)} M${f(H * .1)} ${f(-H * .08)} Q${f(H * .15)} ${f(-H * .04)} ${f(H * .15)} ${f(H * .01)}`, 'none', 1.5, 'rgba(40,50,90,.4)');
  if (sp === PICKER_Harvest7) s += pth(`M${f(-H * .08)} ${f(-H * .125)} Q0 ${f(-H * .1)} ${f(H * .08)} ${f(-H * .125)} L${f(H * .15)} ${f(H * .02)} Q0 ${f(H * .05)} ${f(-H * .15)} ${f(H * .02)}Z`, '#f4ead2', 2);
  return s;
}
// Everyone over backwards in a heap, laughing.
function heapHarvest7() {
  const laugh = { eyes: 'closed', mouth: 'talk' }, at = (x, y, rot, k, svg) => g(`translate(${x},${y}) rotate(${rot}) scale(${k})`, svg);
  let s = ell(310, 746, 290, 16, 'rgba(40,40,10,.28)', 0, 'none');
  s += `<g class="mumHarvest7">` + at(306, 716, -5, 1.3, plonkHarvest7(PICKER_Harvest7, { arms: { L: 'fling', R: 'fling' }, face: laugh, tilt: -8 })) + '</g>';
  s += at(140, 734, -20, 1.28, plonkHarvest7(MIDDLE7, { arms: { L: 'reach7', R: 'fling' }, face: laugh, tilt: 10 }));
  // the eldest flat on his back, his feet in the air
  s += at(556, 700, -70, 1.28, person(ELDEST7, { arms: { L: 'fling', R: 'down' }, legs: 'hop', face: laugh }));
  // and the littlest on top of him
  return s + `<g class="topHarvest7">` + at(462, 672, 6, 1.3, plonkHarvest7(LITTLEST_Harvest7, { arms: { L: 'up', R: 'up' }, face: { eyes: 'open', mouth: 'talk' } })) + '</g>';
}

/* ---------- the big picture ---------- */

// The garden itself, behind everybody.
function gardenHarvest7() {
  let s = rct(-10, -10, 1220, 820, 'url(#skyDay)', 0, 'none') + cloud(560, 84, 140) + cloud(1060, 118, 110);
  s += mountain6('forest', { season: 'summer', cx: 690, by: 428, w: 600, carts: [.5, .5] });
  s += pth('M-10 404 C300 396 760 416 1210 400 L1210 500 L-10 500Z', '#a9c566', 2.2, '#6f8f4e');
  s += g('translate(196,436) scale(.5)', fineLines(manorHouse({}) + lordFlag7(), .6)) + leafyTree(1160, 452, 220, 5, 'summer') + leafyTree(452, 440, 120, 8, 'summer');
  // the garden wall, warm stone with a coping, and grass this side of it
  s += rct(-10, 430, 1220, 74, '#d3bd90', 2.6) + rct(-10, 420, 1220, 15, '#e6d6ae', 2.4);
  const r = rng(45);
  let d = '';
  for (let j = 0; j < 3; j++) for (let x = -20 + (j % 2) * 26; x < 1210; x += 52 + r() * 16) d += `M${f(x)} ${436 + j * 22} v22 `;
  s += pth('M0 458 H1200 M0 480 H1200 ' + d, 'none', 1.4, 'rgba(110,80,40,.45)');
  s += rct(-10, 502, 1220, 310, '#a3c667', 2.2, '#6f8f4e');
  s += meadow(46, 10, 1190, 530, 730, 46, '#7aa650', ['#fdfcf6', '#f3d23a']);
  // a narrow bed for the sunflowers
  s += pth('M-10 506 C200 498 1000 498 1210 506 L1210 526 C1000 534 200 536 -10 526Z', '#7a5636', 2, SEPIA);
  // sunflowers along the wall, the beans, the peas, the canes
  s += sunflowerHarvest7(470, 520, 246, -8, 36) + sunflowerHarvest7(1012, 520, 214, 10, 34) + sunflowerHarvest7(700, 520, 268, 6, 42) + sunflowerHarvest7(262, 520, 176, 6, 30);
  s += peaRowHarvest7(16, 208, 616, 126);
  s += wigwamHarvest7(330, 590, 300, 12) + wigwamHarvest7(596, 640, 390, 31);
  return s;
}
// The pumpkin's own patch of leaves and vine. joined: the stalk still on the
// vine; or the vine sprung back.
function vineHarvest7(joined) {
  const [x, y, , h] = P_Harvest7.pumpkin, tx = x + 6, ty = y - h * .985 - 34;
  const curl = (cx, cy, k) => pth(`M${cx} ${cy} q${14 * k} -16 ${22 * k} -4 q${4 * k} 12 ${-8 * k} 10 q${-9 * k} -4 0 -9`, 'none', 2.8, LEAF_Harvest7.stem);
  if (joined) return stemHarvest7(`M${tx} ${ty} C${tx + 60} ${ty - 34} ${x + 190} ${y - 290} ${x + 212} ${y - 150} C${x + 222} ${y - 70} ${x + 204} ${y - 20} ${x + 176} ${y + 14}`, 9, '#6a9a3e') + curl(x + 128, ty + 30, 1) + pumpkinLeafHarvest7(x + 176, y - 246, 50, 38) + pumpkinLeafHarvest7(x + 214, y - 122, 46, 74, '#74a850');
  return `<g class="twangHarvest7">` + stemHarvest7(`M${x + 176} ${y + 14} C${x + 230} ${y - 40} ${x + 240} ${y - 120} ${x + 196} ${y - 150} C${x + 160} ${y - 172} ${x + 140} ${y - 130} ${x + 170} ${y - 120} C${x + 190} ${y - 116} ${x + 190} ${y - 136} ${x + 178} ${y - 136}`, 9, '#6a9a3e') + pumpkinLeafHarvest7(x + 222, y - 90, 46, 74, '#74a850') + '</g>';
}

// Page 13: “Then they picked the garden with their mother: beans and
// berries, carrots and peas, and one enormous pumpkin that wouldn't budge.”
function pHarvest7() {
  const P = P_Harvest7, [px, py, pw, ph] = P.pumpkin;
  let s = gardenHarvest7();
  const shade = (x, y, rx) => ell(x, y, rx, 8, 'rgba(50,60,10,.26)', 0, 'none');

  // ---- the raspberries ----
  const [cx0, cx1, cy, ch] = P.canes;
  const canes = canesHarvest7(cx0, cx1, cy, ch);

  // ---- the pumpkin on its vine, Boots on top ----
  let patch = pth(`M${px - 250} ${py + 6} C${px - 190} ${py - 34} ${px + 180} ${py - 36} ${px + 250} ${py + 4} C${px + 190} ${py + 36} ${px - 200} ${py + 36} ${px - 250} ${py + 6}Z`, '#7a5636', 2, SEPIA);
  for (const [dx, dy, k, a, c] of [[-196, -14, 58, -64, '#5f9440'], [-150, -30, 50, -30, '#74a850'], [196, -20, 60, 52, '#5f9440'], [150, -36, 50, 20, '#74a850']]) patch += pumpkinLeafHarvest7(px + dx, py + dy, k, a, c);
  let near = '';
  for (const [dx, dy, k, a, c] of [[-206, 18, 48, -78, '#74a850'], [-160, 26, 44, 18, '#5f9440'], [176, 24, 46, -24, '#5f9440'], [224, 14, 44, 66, '#74a850']]) near += pumpkinLeafHarvest7(px + dx, py + dy, k, a, c);
  // a yellow flower, and a baby pumpkin
  near += g(`translate(${px + 118},${py + 16})`, [0, 72, 144, 216, 288].map(a => g(`rotate(${a})`, pth('M0 0 Q-12 -14 0 -28 Q12 -14 0 0Z', '#f7c62f', 1.8))).join('') + circ(0, 0, 5, '#e6951e', 1.4));
  near += g(`translate(${px - 96},${py + 26})`, pumpkinHarvest7(42, 30, 1.8) + pth('M-3 -28 l1 -9 l6 -1 l1 10Z', '#6a8a3a', 1.6));
  const pump = g(`translate(${px},${py})`, pumpkinHarvest7(pw, ph, 3.4) + girdleHarvest7());
  const boots = (e, t) => g(`translate(${px - 66},${py - ph * .97}) rotate(-6) scale(1.42)`, loungeHarvest7(e, t));
  // ---- canes behind the pumpkin's right edge, then the pumpkin ----
  s += `<g data-tap="berryHarvest7" data-px="${P.little[0]}" data-py="${P.little[1] - 200}">${rct(1066, 400, 134, 260, 'transparent', 0, 'none')}${canes}</g>`;
  s += patch;
  s += `<g class="vineOnHarvest7">${vineHarvest7(true)}</g><g class="vineOffHarvest7 hideHarvest7">${vineHarvest7(false)}</g>`;
  s += `<g data-tap="pumpkinHarvest7" data-px="${px}" data-py="${py - ph - 80}">` +
    `<g class="slideHarvest7"><g class="rockHarvest7">${pump}${g(`translate(${px + 6},${py - ph * .985})`, `<g class="vineOnHarvest7">${stalkHarvest7(false)}</g><g class="vineOffHarvest7 hideHarvest7">${stalkHarvest7(true)}</g>`)}` +
    `<g class="topBootsHarvest7"><g class="yawnAHarvest7">${boots('smug')}</g><g class="yawnBHarvest7 hideHarvest7">${boots('closed', true)}</g></g></g></g></g>`;
  // the end of the rope, lying where they dropped it
  s += `<g class="restHarvest7">${pth(`M${f(px - pw * .478)} ${f(py - ph * .5)} C${px - 236} ${py - 90} ${px - 214} ${py - 20} ${px - 226} ${py + 22}`, 'none', 9.5, INK) + pth(`M${f(px - pw * .478)} ${f(py - ph * .5)} C${px - 236} ${py - 90} ${px - 214} ${py - 20} ${px - 226} ${py + 22}`, 'none', 6, '#dcbf83')}`;
  for (const [rx, ry, dy] of [[38, 12, 26], [30, 9, 20], [21, 6, 15]]) s += ell(px - 246, py + dy, rx, ry, 'none', 9, INK) + ell(px - 246, py + dy, rx, ry, 'none', 5.6, '#dcbf83');
  s += '</g>' + near;

  // ---- the littlest and her punnet: one for the basket, two for her ----
  const [lx, ly, lk] = P.little, [bx, by] = P.punnet;
  // (the arm going to her mouth is drawn again, over her chin)
  const L7 = LITTLEST_Harvest7, H7 = L7.H, headY = -H7 + L7.headR * 1.15, shY = headY + L7.headR * .92 + H7 * .03;
  const [el, ha] = EXTRA_POSES.eatHarvest7({ sx: -H7 * .1204, sy: shY + H7 * .03, side: -1, H: H7, r: L7.headR, headCY: headY });
  const toMouth = limb(`M${pt(el)} L${pt(ha)}`, H7 * .06, L7.shirt) + berryHarvest7(ha[0] + 6, ha[1] - 4, 5.4) + circ(ha[0], ha[1], H7 * .037, L7.skin, 2.2);
  const lit = face => g(`translate(${lx},${ly}) scale(${lk})`, person(L7, { arms: { L: 'eatHarvest7', R: 'reach7' }, held: { R: berryHarvest7(6, -5, 5.6) }, face }) + toMouth);
  s += `<g data-tap="berryHarvest7" data-px="${lx}" data-py="${ly - 200}">${rct(lx - 74, ly - 168, 150, 200, 'transparent', 0, 'none')}`;
  s += `<g class="restHarvest7">${shade(lx, ly + 2, 52)}<g class="munchAHarvest7">${lit({ eyes: 'open', look: -1, mouth: 'talk' })}</g><g class="munchBHarvest7 hideHarvest7">${lit({ eyes: 'closed', mouth: 'grin' })}</g></g>`;
  s += g(`translate(${bx},${by})`, basketHarvest7(62, 32, berryHarvest7(-8, -31, 7) + berryHarvest7(9, -30, 7)));
  [[1100, 478, bx - 1100, by - 42 - 478], [1160, 500, lx - 1160, ly - 128 - 500], [1132, 462, lx - 1132, ly - 128 - 462]].forEach(([x, y, dx, dy], i) => s += `<g class="flyHarvest7 fly${i + 1}Harvest7" style="--dx:${f(dx)}px;--dy:${f(dy)}px">${berryHarvest7(x, y, 9)}</g>`);
  s += '</g>';

  // ---- the princess and the eldest, picking beans ----
  const [mx, my, mk] = P.mother, [ex, ey, ek] = P.eldest, [kx, ky] = P.basket;
  s += `<g data-tap="beanHarvest7" data-px="${(mx + ex) / 2}" data-py="${my - 268}">${rct(mx - 90, my - 250, 300, 220, 'transparent', 0, 'none')}<g class="restHarvest7">${shade(mx, my + 5, 120)}${shade(ex, ey + 3, 60)}`;
  s += g(`translate(${ex},${ey}) scale(${ek})`, person(ELDEST7, { arms: { L: 'giveHarvest7', R: 'pickHarvest7' }, held: { R: beanPodHarvest7(1, -2, 30, 8) }, face: { eyes: 'open', look: -1, lookDown: true, mouth: 'talk' } }));
  s += g(`translate(${mx},${my}) scale(${mk})`, motherHarvest7({ eyes: 'open', look: 1, mouth: 'smile' })) + '</g>';
  // the basket: beans, peas and a carrot or two
  let veg = '';
  for (const [x, a] of [[-30, -24], [-18, -8], [12, 14], [30, 30]]) veg += g(`translate(${x},-44) rotate(${180 + a})`, beanPodHarvest7(0, 0, 38, 0));
  veg += g('translate(-2,-66) rotate(-24)', peaPodHarvest7(34)) + g('translate(-44,-52) rotate(-50)', peaPodHarvest7(32)) + g('translate(24,-54) rotate(-120)', carrotHarvest7(38, 17, '', 26));
  // the bean he hands her, which drops in
  const hand = [ex - ELDEST7.H * .38 * ek, ey - ELDEST7.H * .615 * ek];
  s += `<g class="restHarvest7"><g class="dropHarvest7">${beanPodHarvest7(hand[0] - 2, hand[1] - 6, 50, 12)}</g></g>`;
  s += g(`translate(${kx},${ky})`, basketHarvest7(118, 50, veg)) + '</g>';

  // ---- the carrots: pop, pop, pip, and one that runs away ----
  s += `<g data-tap="carrotHarvest7" data-px="330" data-py="640">${rct(30, 700, 530, 110, 'transparent', 0, 'none')}`;
  s += pth('M-10 770 C120 748 420 748 566 766 C590 772 590 790 570 800 L-10 812Z', '#8a6240', 2.2, SEPIA);
  // the middle princess, heaving at a very long one
  const [wx, wy, wk] = P.middle;
  s += `<g class="restHarvest7">${shade(wx, wy + 2, 52)}${g(`translate(${wx},${wy}) rotate(-7) scale(${wk})`, person(MIDDLE7, { arms: { L: 'tugHarvest7', R: 'tugHarvest7' }, face: { eyes: 'closed', mouth: 'grin' }, tilt: -5, between: g(`translate(0,-52) rotate(7)`, carrotHarvest7(78, 24, '', 36)) }))}</g>`;
  s += g('translate(52,772)', carrotTopHarvest7(46)) + g('translate(8,776)', carrotTopHarvest7(40));
  P.carrots.forEach(([x, len, w, kind], i) => {
    const y = 770 + (i % 2) * 3;
    s += `<g class="popHarvest7 ${kind}Harvest7" style="--i:${i}">${g(`translate(${x},${y})`, carrotHarvest7(len, w, kind, kind === 'tiny' ? 46 : 48))}</g>`;
  });
  s += pth('M-10 776 C30 768 60 780 96 774 C150 766 180 782 230 776 C280 768 300 784 352 777 C400 770 430 784 480 777 C520 770 548 776 572 782 C580 796 574 812 566 816 L-10 816Z', '#6b4a2e', 2.2, SEPIA);
  for (const [x, y] of [[30, 792], [88, 798], [150, 788], [206, 797], [276, 790], [336, 799], [402, 790], [470, 797], [530, 791]]) s += circ(x, y, 2.8, '#4a3220', 0, 'none') + circ(x + 24, y + 3, 2, '#9a7450', 0, 'none');
  s += '</g>';

  // ---- the tug of war, and how it ends ----
  s += `<g class="teamHarvest7 hideHarvest7">${teamHarvest7()}</g>`;
  s += `<g class="lazyHarvest7 hideHarvest7">${lazyPawHarvest7()}</g>`;
  s += `<g class="heapHarvest7 hideHarvest7">${heapHarvest7()}</g>`;
  return s;
}

/* ---------- the taps ---------- */

// Tap to fix, nearly: everyone on the rope. Heave! Heave! It will not budge.
// Boots yawns, climbs down off the top of it, sits at the end of the rope
// and gives it one paw. POP! Over they all go, and up on top he gets again.
// Then everything goes back by itself.
function tapPumpkinHarvest7(c) {
  const pg = c.pg, [px, py, , ph] = P_Harvest7.pumpkin;
  if (pg._busyHarvest7) return;
  pg._busyHarvest7 = true;
  const step = (ms, on, off = []) => setTimeout(() => { pg.classList.add(...on); if (off.length) pg.classList.remove(...off); }, ms);
  step(0, ['pullHarvest7', 'heave1Harvest7']);
  c.pop(290, 450, 'heave!', 54, 250);
  step(1500, ['heave2Harvest7'], ['heave1Harvest7']);
  c.pop(400, 370, 'HEAVE!', 72, 1650);
  step(2900, ['yawnHarvest7'], ['heave2Harvest7']);
  c.pop(px - 130, py - ph - 96, 'yaaawn…', 40, 2950);
  // down he comes, and gives it one paw
  step(4100, ['downHarvest7'], ['yawnHarvest7']);
  step(5000, ['heave1Harvest7']);
  c.pop(116, 540, 'one paw…', 38, 4700);
  step(5900, ['outHarvest7'], ['pullHarvest7', 'heave1Harvest7', 'downHarvest7']);
  c.pop(600, 330, 'POP!', 120, 5880);
  c.later(() => c.sparks(px + 20, py - ph, 20, ['#f3922e', '#8fbf5a', '#fff4c0', '#5f9440'], 240, 3), 5900);
  c.pop(196, 470, 'ha ha ha!', 46, 6900);
  c.pop(430, 520, 'hee hee!', 40, 7400);
  setTimeout(() => { pg.classList.remove('outHarvest7'); pg._busyHarvest7 = false; }, 9200);
}
// Pop, pop, pip, and one that gets up and runs.
function tapCarrotHarvest7(c) {
  if (c.pg._busyHarvest7 || c.el.classList.contains('poppingHarvest7')) return;
  c.once(c.el, 'poppingHarvest7', 5200);
  const C = P_Harvest7.carrots;
  c.pop(C[0][0], 650, 'pop!', 40, 100);
  c.pop(C[1][0] + 6, 604, 'pop!', 44, 600);
  c.pop(C[2][0], 680, 'pip!', 26, 1150);
  c.pop(C[4][0], 640, 'pop!', 44, 1600);
  c.pop(C[3][0] - 40, 570, 'off I go!', 40, 2350);
}
// One for the basket, two for the littlest.
function tapBerryHarvest7(c) {
  const el = c.pg.querySelectorAll('[data-tap="berryHarvest7"]')[1];
  if (c.pg._busyHarvest7 || el.classList.contains('eatingHarvest7')) return;
  c.once(el, 'eatingHarvest7', 3900);
  const [lx, ly] = P_Harvest7.little;
  c.pop(P_Harvest7.punnet[0] - 10, 700, 'plop!', 34, 560);
  c.pop(lx - 10, ly - 196, 'gulp!', 38, 1300);
  c.pop(lx - 10, ly - 210, 'gulp!', 44, 2050);
  c.pop(lx - 16, ly - 196, 'mmm…', 40, 2850);
}
// The eldest lets go of his bean, and into the basket it goes.
function tapBeanHarvest7(c) {
  if (c.pg._busyHarvest7) return;
  c.once(c.el, 'beaningHarvest7', 1900);
  c.pop(560, 420, 'snap!', 40, 0);
  c.pop(478, 640, 'plip!', 34, 700);
}

/* ---------- beside page 13: which part do we eat? ---------- */

// Five plants in one bed. In each, only the part we eat is coloured in; the
// rest of the plant is left in pale ink. Carrot: a root. Lettuce: leaves.
// Peas: seeds. Broccoli: flower buds. Pumpkin: a fruit (it holds the seeds).
function vHarvest7() {
  let s = vigSheet('Which Part Do We Eat?', 713, 34);
  const pale = '#e9dfc2', edge = '#a48f66', soil = 318;
  // the bed, cut away to show the roots
  s += rct(36, soil, 528, 78, '#d9c096', 0, 'none') + pth(`M36 ${soil} Q90 ${soil - 5} 150 ${soil} T300 ${soil} T450 ${soil} T564 ${soil}`, 'none', 3, SEPIA);
  const roots = (x, k = 1) => pth(`M${x} ${soil} q${-3 * k} 22 ${-16 * k} 38 M${x} ${soil} q2 26 0 50 M${x} ${soil} q${4 * k} 20 ${18 * k} 34 M${x - 3} ${soil + 18} q-14 6 -20 6 M${x + 3} ${soil + 16} q12 4 22 2`, 'none', 2.4, edge);
  const xs = [84, 190, 302, 408, 512];
  // the root: a carrot, its leaves pale
  s += g(`translate(${xs[0]},${soil + 2})`, carrotTopHarvest7(108).replace(new RegExp(LEAF_Harvest7.dark, 'g'), edge).replace(/#82b84c/g, pale));
  s += g(`translate(${xs[0]},${soil - 4})`, carrotHarvest7(72, 42, '', 0));
  // the leaf: a lettuce
  s += roots(xs[1]);
  for (const [a, k, col] of [[-64, .96, '#6fae3e'], [64, .96, '#6fae3e'], [-38, 1.08, '#82bf4c'], [38, 1.08, '#82bf4c'], [-14, 1.1, '#97cf5e'], [14, 1.1, '#97cf5e'], [0, .8, '#b4e07c']]) {
    const L = 100 * k;
    s += g(`translate(${xs[1]},${soil - 2}) scale(.72,.92) rotate(${a})`, pth(`M-7 0 C-34 ${f(-L * .35)} -30 ${f(-L * .6)} -26 ${f(-L * .74)} q-6 -12 5 -14 q3 -12 13 -7 q8 -10 16 0 q10 -5 13 7 q11 2 5 14 C30 ${f(-L * .6)} 34 ${f(-L * .35)} 7 0Z`, col, 2.2) + pth(`M0 -4 L0 ${f(-L * .72)} M0 ${f(-L * .3)} L-14 ${f(-L * .54)} M0 ${f(-L * .3)} L14 ${f(-L * .54)}`, 'none', 2, '#e6f3c4'));
  }
  // the seed: a pea plant, pale, and its peas green
  s += roots(xs[2]);
  const px = xs[2];
  s += pth(`M${px} ${soil} C${px - 12} 270 ${px + 12} 210 ${px - 2} 118`, 'none', 7, edge) + pth(`M${px} ${soil} C${px - 12} 270 ${px + 12} 210 ${px - 2} 118`, 'none', 4, pale) + pth(`M${px - 2} 118 q4 -14 14 -10 q6 8 -2 9`, 'none', 2.4, edge);
  for (const [y, k] of [[296, 1], [150, -1], [132, 1]]) for (const q of [0, 1]) s += ell(px + k * (18 + q * 15), y - 4 - q * 12, 14, 9, pale, 2, edge, { transform: `rotate(${k * -36} ${px + k * (18 + q * 15)} ${y - 4 - q * 12})` });
  const pod = w => peaPodHarvest7(w, true).replace('#a9d06c', pale).replace(INK, edge).replace(LEAF_Harvest7.stem, edge);
  s += g(`translate(${px - 42},218) rotate(-10)`, pod(92)) + g(`translate(${px - 36},272) rotate(8)`, pod(80));
  // the flower: broccoli, all buds, with one or two just opening yellow
  const bx = xs[3];
  s += roots(bx);
  for (const [a, L] of [[-58, 60], [58, 60], [-32, 56], [32, 56]]) s += g(`translate(${bx},${soil - 24}) rotate(${a})`, pth(`M-3 0 C-24 ${-L * .5} -18 ${-L} 0 ${-L} C18 ${-L} 24 ${-L * .5} 3 0Z`, pale, 2.2, edge) + ln(0, -6, 0, -L * .8, edge, 1.6));
  s += pth(`M${bx - 11} ${soil} L${bx - 9} 232 L${bx - 34} 200 L${bx + 34} 200 L${bx + 9} 232 L${bx + 11} ${soil}Z`, pale, 2.4, edge);
  for (const [dx, dy, q] of [[-33, 0, 17], [33, 0, 17], [-20, -23, 19], [20, -23, 19], [0, -36, 18], [-12, 3, 18], [12, 3, 18], [0, -14, 19]]) {
    s += circ(bx + dx, 190 + dy, q, '#4f8f45', 2.2);
    for (let i = 0; i < 7; i++) { const t = i * 2.4, e = q * .28 * Math.sqrt(i); s += circ(bx + dx + Math.cos(t) * e, 190 + dy + Math.sin(t) * e, 2.6, i % 2 ? '#7fbf62' : '#69aa52', .8, '#2f5f2a'); }
  }
  for (const [dx, dy] of [[-26, -38], [30, -30], [6, -56]]) s += [0, 1, 2, 3].map(i => circ(bx + dx + Math.cos(i * 1.57) * 4, 190 + dy + Math.sin(i * 1.57) * 4, 3.8, '#f7d23a', 1.1)).join('');
  // the fruit: a pumpkin on a pale vine
  const fx = xs[4];
  s += roots(fx + 26);
  const vine = `M${fx + 26} ${soil} C${fx + 50} 260 ${fx + 40} 176 ${fx + 2} 196 L${fx} 232`;
  s += pth(vine, 'none', 8, edge) + pth(vine, 'none', 4.6, pale);
  for (const [x, y, k, a] of [[fx + 24, 192, 44, -14], [fx - 6, 200, 38, -58]]) s += pumpkinLeafHarvest7(x, y, k, a, pale).replace(new RegExp(INK, 'g'), edge).replace(/#a9cc7c/g, edge);
  s += g(`translate(${fx - 6},${soil + 2})`, pumpkinHarvest7(92, 82, 2.2)) + pth(`M${fx - 11} 240 l3 -12 l9 0 l3 12Z`, pale, 2, edge);
  // the words
  ['root', 'leaf', 'seed', 'flower', 'fruit'].forEach((t, i) => s += note(xs[i], 424, t, 30, 'middle'));
  return s + note(300, 460, 'The part we eat is coloured in.', 26, 'middle');
}
const ROBIN_Harvest7 = [532, 399, .95, false];
const TAPS_Harvest7 = { pumpkinHarvest7: tapPumpkinHarvest7, carrotHarvest7: tapCarrotHarvest7, berryHarvest7: tapBerryHarvest7, beanHarvest7: tapBeanHarvest7 };
const NOTE_Harvest7 = 'Late summer in the manor’s kitchen garden, the house behind it over the wall and the mountain green beyond. Runner beans climb their poles, peas scramble up sticks, raspberries hang ripe and sunflowers look over the wall, with the robin perched on it. The princess, in her apron with her sleeves rolled up, kneels by a big basket, and the eldest picks beans and hands them to her. The middle princess heaves a very long carrot out of the row. The littlest, raspberry all round her mouth and down her front, is eating more than she puts in her basket. In the middle of it all is one enormous pumpkin, far bigger than the children, with a rope round it from the last try, and Boots, in his boots, lounging on top. Tap the pumpkin: the princess and the children line up on the rope, “heave!”, “HEAVE!”, and it doesn’t budge. Boots yawns, “yaaawn…”, climbs down, sits at the end of the rope and gives it “one paw…”. “POP!” Over they all go backwards in a heap, laughing, and Boots is on top of the pumpkin again; then everything goes back by itself. Tap the carrots: up they come, “pop!”, “pop!”, a tiny one, “pip!”, another, “pop!”, and one with two legs that runs off along the row, “off I go!”, and back. Tap the littlest or the raspberries: one for the basket, “plop!”, and two for her, “gulp!”, “gulp!”, “mmm…”. Tap the princess or the eldest: “snap!”, and a bean drops into the basket, “plip!”. Beside it, which part we eat: five plants in one bed, the part we eat coloured in and the rest left pale: “root” (a carrot), “leaf” (a lettuce), “seed” (peas in their pods), “flower” (broccoli, all buds) and “fruit” (a pumpkin). Under it: “The part we eat is coloured in.”';
