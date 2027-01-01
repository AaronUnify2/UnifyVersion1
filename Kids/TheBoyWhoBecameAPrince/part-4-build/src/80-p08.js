/* =====================================================================
   PAGE 8 · beside the words: how a windmill saws
   The same chain as before (the wind, the sails, the shaft, the cogs, the
   saw), but now a tap sets it going one link at a time, so that you can see
   the turning travel all the way from the wind to the saw.
   ===================================================================== */

// A turning pole, lying along +x from 0,0, L long and w thick, with a stripe
// wound round it: when the stripes slide along, the pole looks as if it turns.
function stripedShaft8(L, w, id, cls) {
  let stripes = '';
  for (let x = -264; x < L + 264; x += 24) stripes += pth(`M${x} ${w / 2} L${x + 12} ${-w / 2} h7 L${x + 7} ${w / 2}Z`, '#8a6038', 0, 'none');
  return `<clipPath id="${id}"><rect x="0" y="${-w / 2}" width="${f(L)}" height="${w}"/></clipPath>` + rct(0, -w / 2, L, w, '#cfa670', 0, 'none') + `<g clip-path="url(#${id})"><g class="${cls}">${stripes}</g></g>` + rct(0, -w / 2, L, w, 'none', 2, SEPIA);
}
// Something that lights up when its turn comes (k: 1 to 4).
const lit8 = (k, inner) => `<g class="litN8 lit${k}N8">${inner}</g>`;
const litTag8 = (x, y, k) => stepTag(x, y, k) + lit8(k, circ(x, y, 19, TURN4, 2, SEPIA) + `<text x="${x}" y="${y + 9}" font-family="${HAND}" font-weight="bold" font-size="27" fill="#fffaf0" text-anchor="middle">${k}</text>`);

function p4Vig8N8() {
  let s = vigSheet('How a Windmill Saws', 408, 30);
  const hx = 150, hy = 196, cy = 388, bx = 150, R1 = 52, R2 = 27, sx = 452, saw = 62, lx = bx + R1 + R2 - 3;
  s += `<g data-tap="chainN8" data-px="300" data-py="260">${rct(22, 74, 556, 400, 'transparent', 0, 'none')}`;
  // the tower, only its outline, so that we can see in
  s += pth(`M${hx - 62} 462 L${hx - 34} ${hy + 4} Q${hx} ${hy - 46} ${hx + 34} ${hy + 4} L${hx + 62} 462`, '#efe0ba', 2, SEPIA, { 'stroke-dasharray': '8 7' }) + ln(40, 462, 560, 462, SEPIA, 2.4);
  // the upright shaft, the long shaft on its trestles, the two cogs, and the saw
  s += g(`translate(${hx},${cy}) rotate(-90)`, stripedShaft8(cy - hy, 15, 'upN8', 'stripeAN8'));
  s += g(`translate(${lx},${cy})`, stripedShaft8(sx - lx, 15, 'alongN8', 'stripeBN8'));
  for (const x of [300, 366]) s += pth(`M${x - 12} 462 L${x - 5} ${cy + 8} h10 L${x + 12} 462Z`, '#b0844f', 1.8, SEPIA);
  s += `<g transform="translate(${bx},${cy})"><g class="cogAN8">${cog(R1, 16, WOOD)}</g></g><g transform="translate(${f(lx)},${cy})"><g class="cogBN8">${g('rotate(22.5)', cog(R2, 8, WOOD))}</g></g>`;
  s += `<g transform="translate(${sx},${cy})"><g class="sawN8">${sawBlade(saw)}</g></g>` + rct(sx - 92, cy - 2, 184, 12, '#b0844f', 2, SEPIA);
  s += `<g class="logN8">${rct(sx + 14, cy - 34, 96, 32, '#9a6a3c', 2, SEPIA, { rx: 14 })}${ell(sx + 22, cy - 18, 9, 15, '#e0b878', 1.8, SEPIA)}</g>`;
  for (const x of [sx - 78, sx + 78]) s += rct(x - 5, cy + 10, 10, 64, '#b0844f', 1.8, SEPIA);
  // the sails, and the wind
  let sails = '';
  for (let i = 0; i < 4; i++) sails += g(`rotate(${i * 90 + 24})`, rct(16, 2, 84, 24, '#f7efdb', 2, SEPIA) + [0, 1, 2, 3].map(k => ln(33 + k * 17, 2, 33 + k * 17, 26, SEPIA, 1.2)).join('') + rct(0, -4, 104, 7, '#8a6038', 1.8, SEPIA));
  s += `<g transform="translate(${hx},${hy})"><g class="sailsN8">${sails}${circ(0, 0, 10, GOLD, 2, SEPIA)}</g></g>`;
  s += `<g class="windN8">${windLines4([[30, 112, 52, .8], [26, 150, 36, .7]], '#5b93c4')}</g>`;
  // which way everything turns
  s += turnArrow4(hx, hy, 116, -62, -18) + turnArrow4(hx, hy, 116, 118, 158);
  s += pth(`M${hx - 24} 306 C${hx - 24} 318 ${hx + 18} 318 ${hx + 22} 306`, 'none', 9, SEPIA) + pth(`M${hx - 24} 306 C${hx - 24} 318 ${hx + 18} 318 ${hx + 22} 306`, 'none', 5.6, TURN4) + pth(`M${hx + 30} 296 L${hx + 12} 300 L${hx + 28} 314Z`, TURN4, 1.8, SEPIA);
  s += turnArrow4(sx, cy, saw + 16, -152, -92) + straightArrow4(272, cy - 24, 352, cy - 24);
  // the four steps, and the same numbers where each thing happens
  ['wind turns the sails', 'sails turn the shaft', 'cogs pass it on', 'the saw spins'].forEach((t, i) => {
    const y = 112 + i * 46, words = note(341, y + 8, t, 25);
    s += litTag8(316, y, i + 1) + words + lit8(i + 1, words.replace(`fill="${SEPIA}"`, 'fill="#b4500f"'));
  });
  return s + litTag8(62, 328, 1) + litTag8(198, 296, 2) + litTag8(256, 340, 3) + litTag8(516, 316, 4) + '</g>';
}
// The wind blows, and each thing starts the next: then they all slow down
// together, and come to rest just where they began.
function tapChainN8(c) {
  if (c.el._going) return;
  c.el._going = true; setTimeout(() => { c.el._going = false; }, 7000);
  c.once(c.el, 'goingN8', 6900);
  for (const ms of [2900, 3600, 4300, 5000]) c.later(() => c.sparks(412, 436, 7, ['#f1d9a6', '#e3c08a', '#fbf3dc'], 56, 1.2), ms);
  c.pop(478, 292, 'zzzing!', 32, 3000);
}
