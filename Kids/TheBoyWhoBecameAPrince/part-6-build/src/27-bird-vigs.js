/* =====================================================================
   PART SIX · THE SECOND PICTURES FOR PAGES 8 AND 9
   ===================================================================== */

/* ---------- page 11: how birds plant seeds ---------- */
// A rowan in berry, its foot at (x, gy), h tall: a slim grey stem, a round
// crown of feathery leaves, and bunches of red berries hanging from it.
function rowan68(x, gy, h, seed) {
  const r = rng(seed), cy = gy - h * .62, cw = h * .42;
  let s = pth(`M${f(x - h * .04)} ${f(gy)} Q${f(x - h * .01)} ${f(gy - h * .3)} ${f(x - h * .03)} ${f(cy)} L${f(x + h * .02)} ${f(cy)} Q${f(x + h * .03)} ${f(gy - h * .3)} ${f(x + h * .04)} ${f(gy)}Z`, '#8a7c6c', 1.8, SEPIA);
  s += pth(`M${f(x)} ${f(gy - h * .42)} Q${f(x + h * .12)} ${f(gy - h * .5)} ${f(x + h * .22)} ${f(gy - h * .62)} M${f(x)} ${f(gy - h * .5)} Q${f(x - h * .1)} ${f(gy - h * .58)} ${f(x - h * .2)} ${f(gy - h * .7)}`, 'none', 4, '#8a7c6c');
  // the crown: overlapping blobs, darker underneath
  const blobs = [[-.55, .25, .5], [.55, .2, .5], [0, .35, .62], [-.3, -.25, .55], [.32, -.22, .55], [0, -.55, .5]];
  for (const [dx, dy, rr] of blobs) s += ell(x + dx * cw, cy + dy * cw + 4, rr * cw, rr * cw * .8, '#4f8a38', 0, 'none');
  for (const [dx, dy, rr] of blobs) s += ell(x + dx * cw, cy + dy * cw, rr * cw, rr * cw * .8, '#6fa648', 1.6, SEPIA);
  for (const [dx, dy, rr] of blobs) s += ell(x + dx * cw, cy + dy * cw, rr * cw * .98, rr * cw * .78, '#6fa648', 0, 'none');
  // feathery leaves inside the crown, darker
  for (let i = 0; i < 14; i++) {
    const a = r() * Math.PI * 2, d = Math.sqrt(r()) * cw * .62, L = h * .022;
    s += g(`translate(${f(x + Math.cos(a) * d * 1.1)},${f(cy + Math.sin(a) * d * .8)}) rotate(${f(r() * 360)})`, featherLeaf68(L, '#5a9440', '#3e6a2c'));
  }
  // feathery leaves sticking out all round
  for (let i = 0; i < 16; i++) {
    const a = -Math.PI * .95 + i / 15 * Math.PI * 1.25 + (r() - .5) * .2, L = h * .028;
    const px = x + Math.cos(a) * cw * .9, py = cy - cw * .05 + Math.sin(a) * cw * .7;
    s += g(`translate(${f(px)},${f(py)}) rotate(${f(a * 180 / Math.PI + 90)})`, featherLeaf68(L, '#7cb452', SEPIA));
  }
  // the berries, in bunches
  for (const [dx, dy] of [[-.62, .3], [-.18, .5], [.3, .42], [.66, .22], [-.4, -.12], [.12, .04]]) {
    const bx = x + dx * cw, by = cy + dy * cw;
    s += pth(`M${f(bx)} ${f(by - 10)} L${f(bx)} ${f(by - 2)}`, 'none', 1.2, SEPIA);
    for (let j = 0; j < 9; j++) {
      const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 9;
      s += circ(bx + Math.cos(a) * d, by + 2 + Math.sin(a) * d * .7 + d * .3, 4, '#e0482a', 1, SEPIA);
    }
  }
  return s;
}
// One rowan leaf, its stalk at 0,0 pointing up: a midrib with four pairs of
// leaflets and one at the tip. L sets its size.
function featherLeaf68(L, col, edge) {
  let lf = ln(0, 0, 0, -L * 2.6, edge, 1);
  for (let j = 0; j < 4; j++) lf += ell(-L * .34, -L * (.5 + j * .55), L * .34, L * .15, col, .8, edge) + ell(L * .34, -L * (.5 + j * .55), L * .34, L * .15, col, .8, edge);
  return lf + ell(0, -L * 2.75, L * .15, L * .32, col, .8, edge);
}
// A rowan seedling, h tall, its foot at (x, gy): two round seed leaves low
// down and three feathery leaves above; under the ground, the split seed it
// came from and its first root.
function seedling68(x, gy, h) {
  let s = pth(`M${f(x + 1)} ${f(gy + 6)} Q${f(x - 2)} ${f(gy + 18)} ${f(x + 2)} ${f(gy + 28)} M${f(x)} ${f(gy + 14)} l-6 8 M${f(x + 1)} ${f(gy + 20)} l6 6`, 'none', 1.6, '#fbf6ea');
  s += g(`translate(${f(x + 3)},${f(gy + 6)}) rotate(-30)`, ell(-3, 0, 4.4, 2.6, '#d8b878', 1, SEPIA) + ell(3, 1, 4.4, 2.6, '#c8a868', 1, SEPIA));
  s += pth(`M${f(x)} ${f(gy + 6)} Q${f(x - 3)} ${f(gy - h * .5)} ${f(x)} ${f(gy - h)}`, 'none', 2.4, '#7a6a3a');
  s += ell(x - 9, gy - h * .26, 8, 4.2, '#8cc45a', 1.2, SEPIA) + ell(x + 8, gy - h * .3, 8, 4.2, '#8cc45a', 1.2, SEPIA);
  for (const [t, a] of [[.6, -58], [.72, 52], [1, 0]]) s += g(`translate(${f(x - 1.5)},${f(gy - h * t)}) rotate(${a})`, featherLeaf68(h * .14, '#7cb452', SEPIA));
  return s;
}
// A sprinkle of seeds falling from (x, y) to the ground at gy, then the seed
// lying there.
function fallingSeeds68(x, y, gy) {
  return pth(`M${f(x)} ${f(y)} Q${f(x + 6)} ${f((y + gy) / 2)} ${f(x + 2)} ${f(gy - 8)}`, 'none', 2, SEPIA, { 'stroke-dasharray': '2 6', 'stroke-linecap': 'round' });
}
// The rowan seed, small, pale and pointed, as it comes out of the bird.
function seed68(x, y, k = 1, a = 0) {
  return g(`translate(${f(x)},${f(y)}) rotate(${a}) scale(${k})`, ell(0, 0, 5, 3, '#d8b878', 1.2, SEPIA) + ell(-1.4, -.8, 1.8, .9, '#f4e2b4', 0, 'none'));
}
// A thrush eats a rowan berry at the edge of the old wood, flies far out
// over the mountain, sits on a stump and drops the seed; a rowan seedling
// comes up beside the stump.
function p6Vig8() {
  let s = vigSheet('How Birds Plant Seeds', 608, 30);
  const G = 370;
  // the ground: the dark edge of the old wood at the left, the open slope of
  // the mountain at the right, and the soil under it
  s += rct(40, G, 520, 34, '#9a7652', 0, 'none');
  s += pth(`M40 ${G} L560 ${G}`, 'none', 2, SEPIA);
  s += pth(`M40 ${G + 34} L560 ${G + 34}`, 'none', 1.6, SEPIA);
  { const r = rng(6801); for (let i = 0; i < 9; i++) s += ell(60 + r() * 480, G + 10 + r() * 18, 3 + r() * 3, 2 + r() * 1.4, '#c4a47a', 1, SEPIA); }
  s += fir(58, G, 176) + fir(222, G, 128) + fir(150, G, 150);
  s += rowan68(128, G, 230, 6802);
  for (let i = 0; i < 4; i++) s += grassTuft6(60 + i * 52, G, 14, '#4f7e36', 6810 + i);
  for (let i = 0; i < 7; i++) s += grassTuft6(330 + i * 34, G, 18 + (i % 3) * 4, '#7fb050', 6820 + i);
  // the thrush in the rowan, a berry in its beak
  s += birdAt6('thrush', 196, 220, .95, false, 'perch', { berry: true });
  // its flight, far out over the mountain
  s += pth('M228 204 Q330 112 428 250', 'none', 3, SEPIA, { 'stroke-dasharray': '3 9', 'stroke-linecap': 'round' });
  s += arrowHead(428, 250, Math.atan2(250 - 112, 428 - 330), 14, 3);
  s += birdAt6('thrush', 328, 180, .6, false, 'fly');
  // the stump on the mountain, the thrush on it, the seed dropping beside
  // it, and the seedling that grows there
  s += stump(436, G, 46);
  s += birdAt6('thrush', 432, G - 46 * .9 - 22 * .95 * 1.5, .95, true, 'perch');
  s += fallingSeeds68(474, G - 64, G - 26) + seed68(477, G - 40, .9, 30) + seed68(476, G - 24, .9, -20);
  s += seedling68(508, G, 86);
  // what happens where
  s += note(128, 112, 'eats a berry here', 24, 'middle');
  s += note(328, 110, 'flies far away', 24, 'middle');
  s += note(460, 440, 'drops the seed there', 24, 'middle');
  s += note(300, 476, 'Seeds ride inside birds, then grow where they land.', 24, 'middle');
  return s;
}

/* ---------- page 12: bees save honey for winter ---------- */
// The outline of a skep's dome, w across its foot at (cx, by), h tall.
function dome69(cx, by, w, h) {
  return `M${f(cx - w / 2)} ${f(by)} C${f(cx - w / 2 - w * .04)} ${f(by - h * .62)} ${f(cx - w * .3)} ${f(by - h)} ${f(cx)} ${f(by - h)} C${f(cx + w * .3)} ${f(by - h)} ${f(cx + w / 2 + w * .04)} ${f(by - h * .62)} ${f(cx + w / 2)} ${f(by)}Z`;
}
// A point on a skep's dome, t from 0 (the left foot) over the top to 1 (the
// right foot).
function domePt69(cx, by, w, h, t) {
  const bez = (p0, p1, p2, p3, u) => (1 - u) ** 3 * p0 + 3 * (1 - u) ** 2 * u * p1 + 3 * (1 - u) * u * u * p2 + u ** 3 * p3;
  if (t < .5) { const u = t * 2; return [bez(cx - w / 2, cx - w / 2 - w * .04, cx - w * .3, cx, u), bez(by, by - h * .62, by - h, by - h, u)]; }
  const u = t * 2 - 1;
  return [bez(cx, cx + w * .3, cx + w / 2 + w * .04, cx + w / 2, u), bez(by - h, by - h, by - h * .62, by, u)];
}
// A comb seen face on: rows of six-sided cells filling the clip `clip`
// (an id), each coloured by kind(x, y): honey, pollen, brood or empty.
function comb69(clip, x0, y0, x1, y1, R) {
  const dx = R * Math.sqrt(3), dy = R * 1.5;
  let cells = { honey: '', pollen: '', brood: '', open: '' };
  return (kind) => {
    for (let row = 0; y0 + row * dy < y1 + R; row++) {
      for (let col = 0; x0 + col * dx < x1 + R; col++) {
        const x = x0 + col * dx + (row % 2 ? dx / 2 : 0), y = y0 + row * dy, k = kind(x, y);
        if (!k) continue;
        let d = '';
        for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; d += (i ? 'L' : 'M') + f(x + Math.cos(a) * R * .96) + ' ' + f(y + Math.sin(a) * R * .96); }
        cells[k] += d + 'Z';
      }
    }
    const lw = { 'stroke-linejoin': 'round' };
    return `<g clip-path="url(#${clip})">${pth(cells.honey, '#f2c64e', 1, '#b07a1a', lw)}${pth(cells.pollen, '#e88a2a', 1, '#a05a1a', lw)}${pth(cells.brood, '#e2c08a', 1, '#9a7448', lw)}${pth(cells.open, '#f6e6b8', 1, '#b89858', lw)}</g>`;
  };
}
// One skep cut in half, its foot at (cx, by), w across and h tall: the coils
// of straw cut through all round, the hollow inside, and the comb hanging
// in it. honeyTo: how far down the honey comes (0 the top, 1 the foot);
// brood: whether there are young bees in the lower part. hole: a crown
// hole at the top. door: a door at the right foot.
function skepCut69(id, cx, by, w, h, o = {}) {
  const t = Math.max(10, w * .075), iw = w - t * 2, ih = h - t;
  let s = `<clipPath id="${id}"><path d="${dome69(cx, by, iw, ih)}"/></clipPath>`;
  s += pth(dome69(cx, by, w, h), '#d9b25a', 2.2, SEPIA);
  s += pth(dome69(cx, by, iw, ih), '#4a3424', 1.6, SEPIA);
  // the comb, hanging from the roof of the hollow, rounded at its foot
  const cTop = by - ih, cBot = by - ih * (o.brood ? .12 : .2), bx = cx, byr = by - ih * .3, Rb = ih * .38;
  const combD = `M${f(cx - iw * .44)} ${f(by - ih * .5)} Q${f(cx - iw * .44)} ${f(cBot)} ${f(cx)} ${f(cBot)} Q${f(cx + iw * .44)} ${f(cBot)} ${f(cx + iw * .44)} ${f(by - ih * .5)} L${f(cx + iw * .5)} ${f(cTop - 4)} L${f(cx - iw * .5)} ${f(cTop - 4)}Z`;
  s += `<clipPath id="${id}c"><path d="${combD}"/></clipPath>`;
  s += `<g clip-path="url(#${id})">` + comb69(id + 'c', cx - iw / 2, cTop - 6, cx + iw / 2, cBot, Math.max(5, w * .028))((x, y) => {
    if (!o.brood) return 'honey';
    const d = Math.hypot((x - bx) * .8, y - byr);
    return d < Rb ? 'brood' : d < Rb + 10 ? 'pollen' : 'honey';
  }) + pth(combD, 'none', 1.6, '#8a5a1a') + '</g>';
  // the straw coils, cut through, all round the wall
  const n = Math.round(h / (t * .78));
  for (let i = 0; i <= n; i++) {
    const p = domePt69(cx, by, w - t, h - t / 2, i / n);
    s += circ(p[0], p[1], t * .52, '#e6c473', 1.2, SEPIA) + circ(p[0], p[1], t * .22, '#c89a42', 0, 'none');
  }
  if (o.hole) s += rct(cx - w * .1, by - h - 2, w * .2, t + 4, '#4a3424', 0, 'none');
  if (o.door) s += rct(cx + w / 2 - t * 1.4, by - t * 1.1, t * 1.8, t * 1.1, '#4a3424', 0, 'none');
  return s;
}
function p6Vig9() {
  let s = vigSheet('Bees Save Honey for Winter', 609, 30);
  const cx = 196, by = 404, w = 256, h = 214;
  // the bench
  s += rct(48, by, 300, 12, '#9a7046', 1.8, SEPIA) + rct(68, by + 12, 12, 34, '#6a4a2a', 1.6, SEPIA) + rct(316, by + 12, 12, 34, '#6a4a2a', 1.6, SEPIA);
  // the hive, cut in half: brood low down, honey above and round it
  s += skepCut69('skep69', cx, by, w, h, { brood: true, hole: true, door: true });
  // the little cap on top, over the hole, full of honey
  s += skepCut69('cap69', cx, by - h + 6, 118, 74, {});
  // a few bees at work on the comb
  s += g(`translate(${cx - 40},${by - 80}) rotate(-20)`, beeStill(6)) + g(`translate(${cx + 34},${by - 60}) rotate(160)`, beeStill(6)) + g(`translate(${cx + 6},${by - 140}) rotate(80)`, beeStill(5.4));
  // a bee home from a clover flower with nectar
  s += flowerPlant6('clover', 520, by + 44, 118);
  s += pth(`M506 ${by - 82} Q440 ${by - 70} ${cx + w / 2 + 14} ${by - 14}`, 'none', 2, SEPIA, { 'stroke-dasharray': '2 7', 'stroke-linecap': 'round' });
  s += g(`translate(446,${by - 64}) scale(-1,1)`, beeStill(9));
  // what is whose
  s += note(352, 140, 'the spare: ours', 24) + ln(348, 132, cx + 52, by - h - 20, SEPIA, 1.4);
  s += note(386, 206, 'theirs: honey', 24) + note(386, 232, 'for the winter', 24) + ln(382, 214, cx + 84, by - 150, SEPIA, 1.4);
  s += note(386, 288, 'young bees', 24) + ln(382, 282, cx + 40, by - 50, SEPIA, 1.4);
  s += note(462, by - 24, 'nectar', 24, 'middle');
  s += note(300, 476, 'Bees eat their honey all winter, so take only the spare.', 24, 'middle');
  return s;
}
