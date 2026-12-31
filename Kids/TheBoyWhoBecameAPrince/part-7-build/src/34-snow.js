/* =====================================================================
   PART SEVEN · PAGE 8: THE HOUSE IN THE SNOW
   Pulling back from the warm window: the manor at the foot of the
   mountain on a snowy night, laid out like Part One's first picture (the
   farmhouse in the snow): the house in the same place and the same size,
   the same night sky, firs and bare trees either side, the path to the
   door, the woodpile, and the snow falling. Behind it, the mountain is a
   forest again, dark firs dusted white.
   ===================================================================== */

// The mountain at its forest stage on a snowy night (Part Six's mountain6,
// redone for the night). One forest, old and new: the floor of the new wood
// is as dark as the old one, so the firs read as a forest with snow on it,
// not a snowfield with trees dotted over it. Only the top meadow and the
// line of the track are open snow. Every fir has snow on its top and on a
// lower tier; the rowans, birches and hawthorns are bare, rimed grey; and
// the snow is lit blue-white by the moon, brighter than anything round it.
// o.cx, o.by, o.w as for mountain6.
function snowyMountain7(o = {}) {
  let m = mountain6('forest', Object.assign({}, o, { season: 'winter', light: null }));
  // the wood's floor (the cutting's own outline): dark, like the old wood
  m = m.split(`d="${mtnCutPath6()}" fill="#e8eef6"`).join(`d="${mtnCutPath6()}" fill="#3f5a4c"`);
  // the old wood's band, the same
  m = m.split('fill="#55755a"').join('fill="#3f5a4c"');
  // the bare broad-leaved trees: a haze of grey twigs with snow on top
  m = m.replace(/fill="#(6a5a48|5a4a3c|7a6a5a)"/g, 'fill="#5c6472"').replace(/fill="#(8a7a64|7a6a58|9a8a78)"/g, 'fill="#d4dbe8"');
  // a second tier of snow on every fir, below the cap
  let tiers = '';
  for (const t of m.matchAll(/M(-?[\d.]+) (-?[\d.]+) L(-?[\d.]+) (-?[\d.]+) L(-?[\d.]+) (-?[\d.]+)Z/g)) {
    const [x, y, x1, y1] = [+t[1], +t[2], +t[3], +t[4]], h = y1 - y, w = x1 - x;
    if (h < 3 || h > 40 || Math.abs(+t[5] - (x - w)) > .2) continue;
    const ty = y + h * .66, tw = w * .66;
    tiers += `M${f(x - tw)} ${f(ty + h * .06)} Q${f(x - tw * .5)} ${f(ty - h * .1)} ${f(x)} ${f(ty - h * .14)} Q${f(x + tw * .5)} ${f(ty - h * .1)} ${f(x + tw)} ${f(ty + h * .06)} Q${f(x + tw * .4)} ${f(ty)} ${f(x)} ${f(ty + h * .02)} Q${f(x - tw * .4)} ${f(ty)} ${f(x - tw)} ${f(ty + h * .06)}Z`;
  }
  // (after the caps that mountain6 puts on them)
  const at = m.indexOf('/>', m.indexOf('fill="#f2f5fb"')) + 2;
  m = m.slice(0, at) + pth(tiers, '#eef2f9', .4, '#b8c4d8') + m.slice(at);
  return nightSnow7(m);
}

// Night on a snowy drawing: the snow (any white with a little blue in it)
// stays bright, lit blue-white by the moon; everything else goes dark and
// blue (as night7, a little further).
function nightSnow7(svg) {
  return svg.replace(/#([0-9a-fA-F]{6})\b/g, (m, hex) => {
    const c = [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16)), lum = (c[0] + c[1] + c[2]) / 765;
    let d;
    if (lum > .84 && c[2] >= c[0]) d = [c[0] * .78, c[1] * .83, c[2] * .95];
    else d = [c[0] * .45 + 12, c[1] * .48 + 14, c[2] * .57 + 32];
    return '#' + d.map(v => Math.round(Math.min(255, v)).toString(16).padStart(2, '0')).join('');
  });
}

// Where things stand on page 18, as on Part One's first page: the house's
// middle and ground (Part One's farmhouse is at 600, 604), and its size.
const P7_HOUSE78 = { x: 600, y: 604, k: .58 };

// A low stone wall along the garden, with snow along its top: from x0 to
// x1, its foot at gy.
function snowyWall7(x0, x1, gy) {
  let s = rct(x0, gy - 46, x1 - x0, 48, '#b7ab90', 2.6) + rct(x0, gy - 46, x1 - x0, 48, 'url(#ashlar)', 0, 'none', { opacity: .55 });
  s += rct(x0 - 4, gy - 54, x1 - x0 + 8, 11, '#d3c8ae', 2.4);
  let d = `M${x0 - 8} ${gy - 52}`;
  for (let x = x0 - 8; x < x1 + 8; x += 24) d += ` Q${x + 12} ${gy - 68} ${Math.min(x + 24, x1 + 8)} ${gy - 52}`;
  return s + pth(d + ` L${x1 + 8} ${gy - 46} L${x0 - 8} ${gy - 46}Z`, '#f4f7fc', 1.6, '#9fb0cc');
}

// Footprints up the path to the door: a pair of boots, and beside them a
// cat's paw prints, wandering. From (x0, y0), near and big, to (x1, y1).
function prints78(x0, y0, x1, y1) {
  let s = '';
  for (let i = 0; i < 9; i++) {
    const t = i / 8, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t, k = 1 - t * .6;
    s += ell(x + (i % 2 ? 10 : -10) * k, y, 7 * k, 3.4 * k, '#b8c6dc', 0, 'none');
    const px = x + 46 * k + Math.sin(i * 1.3) * 10 * k, py = y + 6 * k;
    s += circ(px, py, 3 * k, '#b8c6dc', 0, 'none') + circ(px - 3.4 * k, py - 3.6 * k, 1.3 * k, '#b8c6dc', 0, 'none') + circ(px, py - 4.6 * k, 1.3 * k, '#b8c6dc', 0, 'none') + circ(px + 3.4 * k, py - 3.6 * k, 1.3 * k, '#b8c6dc', 0, 'none');
  }
  return s;
}

// Page 17: "And that is the story of how a boy became a prince." Pulling back
// from the warm window to the house on a snowy night, as on Part One's
// first page. Taps, as there: a window glows brighter, the chimney puffs,
// and a big snowflake drifts down.
function p7Page8() {
  const H = P7_HOUSE78, r = rng(11);
  let s = rct(0, 0, 1200, 800, 'url(#skyDusk)', 0, 'none');
  // the same stars, and the same moon, as on Part One's first page
  for (let i = 0; i < 36; i++) s += star4(r() * 1200, r() * 320, 3 + r() * 5);
  s += pth('M1018 96 A52 52 0 1 0 1078 176 A42 42 0 1 1 1018 96Z', GOLD, 2);
  // the mountain behind, a forest under snow, and the snowy valley floor
  s += snowyMountain7({ cx: 600, by: 590, w: 1180, noTrack: true });
  s += pth('M-10 560 C200 548 420 566 600 560 C800 554 1000 546 1210 556 L1210 620 L-10 620Z', '#c9d2e8', 1.8, '#7c88aa');
  // firs either side of the house, and the two big bare trees
  s += fir(214, 592, 250, true) + fir(286, 578, 196, true) + fir(918, 580, 224, true) + fir(988, 596, 268, true);
  s += bareTree(110, 612, 600, 5) + bareTree(1090, 616, 640, 9);
  // smoke from the long room's chimney
  const [px, py] = MANOR_POTS7.right, sx = H.x + px * H.k, sy = H.y + py * H.k;
  s += pth(`M${f(sx)} ${f(sy)} C${f(sx - 12)} ${f(sy - 28)} ${f(sx + 18)} ${f(sy - 42)} ${f(sx + 10)} ${f(sy - 66)} C${f(sx + 2)} ${f(sy - 90)} ${f(sx + 32)} ${f(sy - 106)} ${f(sx + 26)} ${f(sy - 134)} C${f(sx + 22)} ${f(sy - 154)} ${f(sx + 44)} ${f(sy - 168)} ${f(sx + 58)} ${f(sy - 174)}`, 'none', 13, 'rgba(225,230,240,.42)');
  for (let i = 0; i < 4; i++) s += circ(sx, sy - 2, 14, 'rgba(235,238,245,.8)', 0, 'none', { class: 'puff', style: `animation-delay:${i * 1.75}s` });
  // the snowy ground, and the lamplight on it
  s += pth('M-10 588 C200 568 380 600 600 596 C820 592 1000 572 1210 590 L1210 810 L-10 810Z', 'url(#snowGround)', 2, '#9fb0cc');
  // the house, its lamps lit: the long room (right, downstairs), the hall
  // and the nursery upstairs
  s += g(`translate(${H.x},${H.y}) scale(${H.k})`, manorNight7(['rightDown', 'mainDownL', 'midUp', 'leftUp'], { snow: true }));
  s += ell(H.x + 290 * H.k, H.y + 24, 112, 24, 'url(#glowWarm)', 0, 'none') + ell(H.x - 146 * H.k, H.y + 22, 80, 18, 'url(#glowWarm)', 0, 'none');
  // the long room's window: it glows, and glows brighter when tapped
  const w = MANOR_WIN7.rightDown, wx = H.x + w[0] * H.k, wy = H.y + w[1] * H.k, ww = w[2] * H.k, wh = w[3] * H.k;
  s += `<g data-tap="glow78" data-px="${f(wx + ww / 2)}" data-py="${f(wy - 14)}">${rct(wx - 10, wy - 10, ww + 20, wh + 20, 'transparent', 0, 'none')}` +
    rct(wx, wy, ww, wh, '#fff6c8', 0, 'none', { class: 'glowpulse glow78', opacity: .25 }) + circ(wx + ww / 2, wy + wh / 2, ww * 1.2, 'url(#glowWarm)', 0, 'none', { class: 'halo78' }) + '</g>';
  // the chimney: tap it for a puff (the puffs wait, hidden, on its pots)
  let burst = '';
  for (let i = 0; i < 8; i++) burst += circ(sx + (i % 3 - 1) * 6, sy, 11 + (i % 4) * 3, 'rgba(242,244,250,.95)', 1.2, '#9fb0cc', { style: `--dx:${-30 + i * 14}px;--dy:${-110 - (i * 37) % 120}px;animation-delay:${i * 110}ms` });
  s += `<g class="burst78">${burst}</g>`;
  s += `<g data-tap="chimney78" data-px="${f(sx)}" data-py="${f(sy - 30)}">${rct(sx - 40, sy - 70, 80, 110, 'transparent', 0, 'none')}</g>`;
  // the path to the door, trodden, with a boy's boot prints and a cat's
  s += pth('M574 606 C552 660 486 724 446 810 L556 810 C584 730 618 662 626 606Z', '#e3eaf5', 0, 'none');
  s += prints78(470, 790, 598, 618);
  // the garden walls either side, as the fences are on Part One's page
  s += snowyWall7(20, 330, 708) + snowyWall7(870, 1180, 708);
  // banks of snow in front
  s += pth('M-10 720 C150 700 260 740 380 760 L380 810 L-10 810Z', '#f8fafd', 2, '#b3c2da');
  s += pth('M860 760 C960 730 1080 735 1210 720 L1210 810 L840 810Z', '#f8fafd', 2, '#b3c2da');
  s += snowfall(21);
  // a big snowflake, high in the sky: tap it and it drifts down
  s += `<g data-tap="flake78" data-px="160" data-py="250">${circ(160, 250, 40, 'transparent', 0, 'none')}<g class="flake78">${g('translate(160,250) scale(.5)', bigFlake7())}</g></g>`;
  return s;
}

// A snowflake: six arms, each with two pairs of side branches. Centred on
// (0, 0), about 100 across.
function bigFlake7() {
  let arm = ln(0, 0, 0, -48, '#ffffff', 6) + ln(-12, -26, 0, -16, '#ffffff', 4.4) + ln(12, -26, 0, -16, '#ffffff', 4.4) + ln(-9, -40, 0, -32, '#ffffff', 3.6) + ln(9, -40, 0, -32, '#ffffff', 3.6);
  let s = '';
  for (let i = 0; i < 6; i++) s += g(`rotate(${i * 60})`, arm);
  return `<g stroke-linecap="round">${s.split('#ffffff').join('#9fb0cc').replace(/stroke-width="([\d.]+)"/g, (m, w) => `stroke-width="${+w + 2.4}"`)}${s}</g>` + circ(0, 0, 7, '#fff', 2, '#9fb0cc');
}

// Tap the long room's window: it glows brighter for a moment.
function tapGlow78(c) { c.once(c.el, 'glowing78', 2400); }
// Tap the chimney: a puff of smoke, and "puff! puff!".
function tapChimney78(c) {
  c.once(c.pg, 'puffing78', 2600);
  c.pop(Number(c.el.dataset.px) + 90, Number(c.el.dataset.py) - 60, 'puff! puff!', 36);
}
// Tap the big snowflake: it drifts down, turning, and fades; then it is back.
function tapFlake78(c) { c.once(c.el, 'drifting78', 4200); }
