/* =====================================================================
   PART SIX · the second pictures for pages 4 and 5: the hay blanket
   ===================================================================== */

// A grain of wheat lying on the ground, (x, y) its middle, turned a.
function grain64(x, y, a = 0) {
  return g(`translate(${f(x)},${f(y)}) rotate(${f(a)})`, ell(0, 0, 8, 5, '#d9a84a', 1.4, SEPIA) + pth('M-5 0 Q0 -1.6 5 0', 'none', 1, '#8a6a2a'));
}
// A crystal of frost: six little arms, (x, y) its middle, r long.
function frost64(x, y, r) {
  let d = '';
  for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3, c = Math.cos(a) * r, s = Math.sin(a) * r; d += `M${f(x - c)} ${f(y - s)} L${f(x + c)} ${f(y + s)}`; }
  return pth(d, 'none', 4, '#7d97ad', { 'stroke-linecap': 'round' }) + pth(d, 'none', 2, '#ffffff', { 'stroke-linecap': 'round' });
}
// A raindrop falling, (x, y) its foot.
function drop64(x, y) {
  return ln(x, y - 34, x, y - 20, '#4a6f8e', 1.6, { opacity: .6 }) + g(`translate(${x},${y}) scale(1.5)`, pth('M0 -8 C4 -2 5 2 0 6 C-5 2 -4 -2 0 -8Z', '#9cc3e0', 1.2, '#4a6f8e'));
}

// Beside page 4: "A Blanket for the Seeds", in the look of Part One's "A
// blanket for the roots". The ground cut through: the bare earth, the
// grain lying on it, and the hay over it, its corner turned back on the
// left like the corner of a quilt so the seeds show. Frost settles on top
// of the hay, not on the seeds; the rain soaks slowly down through it
// instead of running off with the seeds; and under it the earth stays
// dark and damp, where the uncovered corner is pale and dry.
function p6Vig4() {
  let s = vigSheet('A Blanket for the Seeds', 604, 30);
  const G = 300, x0 = 40, x1 = 560, hx = 172;  // the ground; the block's ends; where the hay's turned-back corner is
  // the earth, cut away below the ground: dry and pale under the open
  // corner, dark and damp under the hay
  s += rct(x0, G, x1 - x0, 146, '#dcc095', 1.6, SEPIA) + hatchFill(`M${x0} ${G} h${x1 - x0} v146 h-${x1 - x0}Z`, 'crossHatch', .16);
  s += pth(`M${hx - 10} ${G} L${x1} ${G} L${x1} ${G + 40} C470 ${G + 46} 380 ${G + 36} 290 ${G + 44} C230 ${G + 48} ${hx + 20} ${G + 34} ${hx - 10} ${G + 26}Z`, '#b98a58', 0, 'none', { opacity: .55 });
  s += pth(`M${x0 + 14} ${G + 8} l14 10 l-4 12 M${x0 + 64} ${G + 6} l-8 14 l10 8 M${x0 + 104} ${G + 4} l10 12`, 'none', 1.4, '#a8865a');
  const r = rng(6041);
  // stones in the earth, clear of the label at the bottom left
  for (let i = 0; i < 12; i++) { const x = 70 + r() * 460, y = G + 60 + r() * 72; if (x < 360 && y > G + 88) continue; s += ell(x, y, 5 + r() * 6, 3 + r() * 3, '#c9ab7a', 1, SEPIA, { opacity: .8 }); }
  // the hay: a thick layer cut through, its strands lying every way, and
  // its corner on the left turned back in a roll
  const top = `M${hx} ${G - 8} C${hx + 6} ${G - 50} ${hx + 30} ${G - 62} 236 ${G - 60} C300 ${G - 70} 360 ${G - 56} 420 ${G - 64} C480 ${G - 70} 530 ${G - 58} ${x1} ${G - 62}`;
  s += pth(`${top} L${x1} ${G - 2} L${hx} ${G - 2}Z`, '#e8cf7e', 1.8, SEPIA);
  let dk = '', lt = '';
  for (let i = 0; i < 90; i++) {
    const x = hx + 16 + r() * (x1 - hx - 26), y = G - 10 - r() * 44, a = (r() - .5) * 1.2, l = 12 + r() * 16;
    const seg = `M${f(x)} ${f(y)} l${f(Math.cos(a) * l)} ${f(Math.sin(a) * l * .6)}`;
    if (i % 3) lt += seg; else dk += seg;
  }
  s += pth(dk, 'none', 1.6, '#a8863a') + pth(lt, 'none', 1.4, '#fff1b8');
  // the grain, lying on the earth all along: in the open corner, and
  // under the hay, seen where it is cut through
  for (const [x, a] of [[58, 10], [86, -14], [112, 22], [138, -6], [200, 8], [238, -18], [276, 12], [318, -8], [356, 16], [398, -10], [440, 6], [482, -16], [524, 10]]) s += grain64(x, G - 6, a);
  // the turned-back corner: a roll of hay
  s += ell(hx - 4, G - 30, 32, 28, '#e2c46e', 1.8, SEPIA) + pth(`M${hx - 4} ${G - 30} m-6 0 a6 6 0 1 1 12 0 a14 14 0 1 1 -26 4 a22 20 0 1 1 42 -4`, 'none', 1.6, '#a8863a');
  // frost on top of the hay, not on the seeds
  for (const [x, y, rr] of [[230, G - 70, 8], [262, G - 76, 6], [296, G - 72, 9], [330, G - 68, 6], [204, G - 64, 6]]) s += frost64(x, y, rr);
  // rain on the right, soaking slowly down through the hay into the earth
  for (const [x, y] of [[434, 176], [470, 160], [506, 184], [452, 212], [494, 222]]) s += drop64(x, y);
  const seep = (x1, x2, y2) => pth(`M${x1} ${G - 58} Q${x1 + 8} ${f((G - 58 + y2) / 2)} ${x2} ${y2}`, 'none', 3.2, '#4a6f8e', { 'stroke-dasharray': '7 4' }) +
    pth(`M${x2 - 7} ${y2 - 10} L${x2} ${y2 + 1} L${x2 + 7} ${y2 - 10}`, 'none', 3.2, '#4a6f8e');
  s += seep(452, 458, G + 30) + seep(492, 490, G + 24);
  // the labels
  s += ln(182, 136, 226, G - 82, SEPIA, 1.2) + note(42, 128, 'keeps off the frost', 24);
  s += note(470, 98, 'stops the rain', 24, 'middle') + note(470, 124, 'washing them away', 24, 'middle');
  s += ln(250, 402, 300, G + 2, SEPIA, 1.2) + note(150, 424, 'keeps them damp', 24, 'middle');
  s += note(300, 474, 'Under hay, seeds stay damp and safe until spring.', 24, 'middle');
  return s;
}

// One of Part Four's two mountains in the rain (rainyMountain4), drawn
// again for Part Six with a creek at its foot: its middle at x, 208 wide,
// its foot at y = 366. Bare, the rain rushes off down its sides in two
// brown streams, taking the mud and the seed with it, and the creek runs
// brown. Under hay, the drops sink in (dashed arrows down into the
// ground, as in Part One) and the creek runs clear over its stones.
function rainyMountain65(x, hay) {
  const gy = 366, h = u => gy - 176 * Math.cos(Math.min(1, Math.abs(u) / 104) * Math.PI / 2) ** 1.25;
  let d = `M${x - 104} ${gy}`; for (let u = -104; u <= 104; u += 4) d += ` L${x + u} ${f(h(u))}`;
  let s = rainCloud4(x, 132, 124, 1) + [[-84, 206], [-46, 182], [48, 180], [86, 204]].map(([u, y]) => rainDrop4(x + u, y)).join('');
  // the creek at its foot, in front
  const creek = `M${x - 118} ${gy + 12} Q${x} ${gy + 4} ${x + 118} ${gy + 12}`;
  s += pth(d + 'Z', '#dcc095', 2.2, SEPIA) + hatchFill(d + 'Z', 'crossHatch', .16);
  s += pth(`M${x - 28} ${f(h(-28))} Q${x} 176 ${x + 28} ${f(h(28))} L${x + 16} ${f(h(16) + 20)} L${x + 6} ${f(h(6) + 11)} L${x - 8} ${f(h(8) + 22)} L${x - 16} ${f(h(16) + 11)}Z`, '#f2f3f8', 1.6, '#4a5276');
  if (hay) {
    // the hay, a thick blanket over its slopes, stumps poking through
    let edge = ''; for (let u = -100; u <= 100; u += 4) if (Math.abs(u) > 26) edge += `${edge && Math.abs(u - 4) > 26 ? ' L' : 'M'}${x + u} ${f(h(u) + 3)}`;
    s += pth(edge, 'none', 13, SEPIA, { 'stroke-linejoin': 'round' }) + pth(edge, 'none', 9.6, '#ecd384', { 'stroke-linejoin': 'round' });
    const r = rng(x); let st = '';
    for (let i = 0; i < 40; i++) { const u = (r() < .5 ? -1 : 1) * (30 + r() * 70), y = h(u) + 1 + r() * 4, a = (r() - .5) * 1.4; st += `M${f(x + u)} ${f(y)} l${f(Math.cos(a) * 7)} ${f(Math.sin(a) * 4)}`; }
    s += pth(st, 'none', 1.2, '#a8863a');
    for (const u of [-70, 70]) s += stump(x + u, h(u) + 3, 10);
    const seep = (u, v, l) => { const a = h(u) + 12; return pth(`M${x + u} ${f(a)} Q${x + (u + v) / 2 + 4} ${f(a + l * .5)} ${x + v} ${f(a + l)}`, 'none', 4, '#3f6a8a', { 'stroke-dasharray': '9 5' }) + pth(`M${x + v - 9} ${f(a + l - 9)} L${x + v} ${f(a + l + 3)} L${x + v + 9} ${f(a + l - 9)}`, 'none', 4, '#3f6a8a'); };
    s += seep(-62, -54, 44) + seep(-34, -26, 66) + seep(34, 26, 66) + seep(62, 54, 44);
    // the creek, clear: you can see the stones on its bed
    s += pth(creek, 'none', 20, '#3f6a8a') + pth(creek, 'none', 15, '#a6d4ee');
    for (const u of [-90, -56, -20, 16, 52, 86]) s += ell(x + u, gy + 9 - Math.cos(u / 118 * Math.PI / 2) * 3, 4.6, 2.4, '#8a8f8c', 1, '#5f6466');
    s += pth(`M${x - 100} ${gy + 6} l24 -1 M${x - 30} ${gy + 4} l30 -1 M${x + 46} ${gy + 5} l24 0`, 'none', 2, '#ffffff', { 'stroke-linecap': 'round' });
  } else {
    // the rain rushing off down its sides, brown with the mud it takes
    for (const k of [-1, 1]) {
      let p = ''; for (let u = 20; u <= 98; u += 6) p += `${p ? ' L' : 'M'}${x + k * u} ${f(h(u) - 6)}`;
      const end = `${p} Q${x + k * 106} ${gy - 7} ${x + k * 112} ${gy - 2}`;
      s += pth(end, 'none', 16, '#4e2f16', { 'stroke-linejoin': 'round' }) + pth(end, 'none', 11.4, '#a4703c', { 'stroke-linejoin': 'round' });
      for (const u of [34, 56, 76, 90]) s += circ(x + k * u, h(u) - 7, 3.8, '#5a3a1e', 1.2, SEPIA);
      s += seeds4([[x + k * 45, h(45) - 5], [x + k * 66, h(66) - 6], [x + k * 85, h(85) - 6]], 1.1);
      for (const u of [48, 70]) s += stump(x + k * u, h(u) + 1, 12);
    }
    // the creek, brown with mud
    s += pth(creek, 'none', 20, '#4e2f16') + pth(creek, 'none', 15, '#a4703c');
    s += pth(`M${x - 102} ${gy + 9} q8 -5 16 0 q8 5 16 0 M${x - 40} ${gy + 6} q8 -5 16 0 q8 5 16 0 M${x + 22} ${gy + 6} q8 -5 16 0 q8 5 16 0 M${x + 70} ${gy + 9} q8 -5 16 0 q8 5 16 0`, 'none', 2, '#6e4622');
    for (const u of [-74, -8, 50]) s += ell(x + u, gy + 8, 5, 2.6, '#6e4622', 0, 'none');
    for (const k of [-1, 1]) s += pth(`M${x + k * 104} ${gy - 16} L${x + k * 124} ${gy + 4} L${x + k * 96} ${gy + 6}Z`, '#a4703c', 2.2, '#4e2f16');
  }
  return s;
}
// Beside page 5: "Now It Soaks In". Part Four's two mountains in the rain
// again, side by side: bare, the rain rushes off and the creek runs brown;
// under the hay, it sinks in and the creek runs clear.
function p6Vig5() {
  let s = vigSheet('Now It Soaks In', 605, 30);
  s += ln(300, 100, 300, 446, SEPIA, 1.6, { 'stroke-dasharray': '7 7', opacity: .6 });
  s += rainyMountain65(162, false) + rainyMountain65(438, true);
  s += note(162, 412, 'bare: it runs off,', 24, 'middle') + note(162, 438, 'the creek goes brown', 24, 'middle');
  s += note(438, 412, 'under hay: it soaks in,', 24, 'middle') + note(438, 438, 'the creek runs clear', 24, 'middle');
  s += note(300, 474, 'Hay catches each drop and lets it sink in slowly.', 24, 'middle');
  return s;
}
