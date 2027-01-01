/* =====================================================================
   THE WINDMILL · page 12, the great saw sings again
   ===================================================================== */

/* ---------- page 12 ---------- */
// Where the new cog goes (x, y), how big it is, and how far away the prince
// is holding it up; the little cog it turns; and the saw.
const COG412 = { x: 408, y: 440, R: 84, dx: -222, dy: -176 };
const SAW412 = { x: 786, y: 452, R: 100 };
// The great cog at the size it is here. o: as for greatCog4.
function cog412(o = {}) {
  return g(`rotate(-90) scale(${f(COG412.R / 164 * 1000) / 1000})`, fineLines(greatCog4(164, o), 1.25));
}
// Both arms straight up, hands wide apart, holding something big overhead.
EXTRA_POSES.aloft2 = ({ sx, sy, side, H }) => [[sx + side * H * .09, sy - H * .12], [sx + side * H * .06, sy - H * .3]];
// Page 12: “The prince carved a brand-new cog, the great saw sang again, and
// soon there were coins in the woodcutters’ pockets.” Inside the mill, laid
// out just like the page in Part One where he fitted his very first cog: he
// is up on a crate again, on the left, holding up a shining new cog beside
// the empty place where it goes, with his shavings and tools on the floor;
// but this one is as big as a cartwheel. The old one leans on the wall. The
// king is impressed, and the princess is smiling. Tap the prince or his cog and
// it goes on with a click: everything turns, the saw sings, the sawdust flies
// and the woodcutters cheer, with silver coins held up in their hands (the
// coins come only once the saw is cutting, a moment after it starts: “soon”).
// Then pop, pop, the coins hop down into their pockets, and there they stay.
// Tap again and it comes off, to be fitted again.
function p4Page12() {
  const C = COG412, S = SAW412, fy = 610, r2 = 42, c2x = C.x + C.R + r2 + 13;
  let s = '';
  // ---- the back wall, with its posts, and the open side of the shed ----
  s += rct(0, 0, 1200, 800, '#7d5a3c', 0, 'none');
  for (let x = 30; x < 1200; x += 46) s += ln(x, 70, x, fy, '#6a4a30', 2);
  const ox = 560, oy = 128, ow = 486, oh = 300;
  s += `<clipPath id="open412"><rect x="${ox}" y="${oy}" width="${ow}" height="${oh}"/></clipPath><g clip-path="url(#open412)">${middaySky('skyP4p12', 420)}${cloud(650, 172, 70)}${cloud(930, 160, 60)}${bareMountain(830, 400, 760, 220, { track: false })}${pth(`M540 366 C680 352 860 360 1060 348 L1060 440 L540 440Z`, '#cdb483', 2, '#9a7f4e')}${[[600, 376, 8], [664, 384, 9], [742, 378, 8], [884, 380, 9], [960, 374, 8], [1018, 384, 9]].map(([x, y, w]) => stump(x, y, w)).join('')}</g>`;
  s += rct(ox, oy, ow, oh, 'none', 14, INK) + rct(ox, oy, ow, oh, 'none', 9, '#93734a');
  // beams overhead, and the posts that hold them up
  s += timber(-10, 44, 1220, 34, '#8a6844') + timber(-10, 0, 1220, 22, '#6f5336');
  for (const x of [20, 520, 1064]) s += timber(x, 78, 30, fy - 78, '#8f6c46');
  for (const [x, k] of [[50, 1], [520, -1], [550, 1], [1064, -1]]) s += pth(`M${x} 150 L${x + k * 62} 78 L${x + k * 88} 78 L${x} 182Z`, '#84623e', 2.4);
  s += hangingLantern(1132, 78, 60);
  // ---- the floor ----
  s += rct(0, fy, 1200, 200, '#b98e5c', 2.6);
  for (const [y, w] of [[632, 1.6], [662, 2], [700, 2.2], [746, 2.4]]) s += ln(0, y, 1200, y, '#8f6a40', w);
  for (const [x, y0, y1] of [[160, 610, 632], [480, 610, 632], [900, 610, 632], [300, 632, 662], [700, 632, 662], [1050, 632, 662], [110, 662, 700], [560, 662, 700], [930, 662, 700], [380, 700, 746], [800, 700, 746], [220, 746, 800], [660, 746, 800], [1080, 746, 800]]) s += ln(x, y0, x, y1, '#8f6a40', 2);
  // the old cog, leaning on the wall
  s += ell(90, 622, 96, 9, 'rgba(50,30,10,.3)', 0, 'none') + g('translate(84,520) rotate(38)', cog412({ gone: [0, 1, 15] }));
  // ---- the machinery: the shaft from the sails, and where the cog goes ----
  s += rct(C.x - 13, 78, 26, C.y - 78 + 34, '#a67c4e', 2.6) + `<g class="shaft412">${ln(C.x - 6, 80, C.x - 6, C.y + 32, '#7c5730', 3)}${ln(C.x + 5, 80, C.x + 5, C.y + 32, '#c79d6c', 3)}</g>`;
  s += pth(`M${C.x - 46} ${fy + 8} L${C.x - 24} ${C.y + 30} L${C.x + 24} ${C.y + 30} L${C.x + 46} ${fy + 8}Z`, '#84623e', 2.6) + rct(C.x - 34, C.y + 22, 68, 16, '#6d777e', 2.4);
  // ---- the woodcutters, behind the bench ----
  const K = 1.2, HOPE = { eyes: 'open', brows: 'worried', mouth: 'smile' }, JOY = { eyes: 'closed', brows: 'normal', mouth: 'grin' };
  // the coin each of them holds up once the saw is cutting again: silver,
  // like the coins beside the words
  const pay = `<g class="pay412">${marketCoin(0, -17, 14, 'silver')}</g>`;
  s += '<g data-tap="cheer412" data-px="800" data-py="200">';
  let front = '';
  [[WOODCUTTER, 984, 646, -1, 'hip'], [CUTTER_THIN, 652, 644, -1, 'tie'], [CUTTER_BIG, 868, 650, -1, 'clasp4'], [CUTTER_YOUNG, 562, 782, -1, 'clap']].forEach(([sp, x, y, look, pose], i) => {
    const at = `translate(${x},${y}) scale(${f(K * (sp === CUTTER_BIG ? 1.1 : 1) * 100) / 100},${K})`, d = `style="animation-delay:${i * 90}ms"`;
    // the youngest is in front of the turning cogs, so he keeps his hands lower
    const kx = K * (sp === CUTTER_BIG ? 1.1 : 1), high = sp === CUTTER_YOUNG ? 'wave' : 'up';
    let man = `<g class="wait412">${g(at, fineLines(person(sp, { arms: { L: pose, R: pose }, face: Object.assign({ look }, HOPE) }), .86))}</g><g class="joy412"><g class="hop412" ${d}>${g(at, fineLines(person(sp, { arms: { L: high, R: high }, held: { L: pay, R: pay }, face: JOY }), .86))}</g></g>`;
    // the coins hop into his pockets, and then he stands there, proud and jingling
    man += hoppingCoins11(sp, x, y, kx, K, i * 60, high) + `<g class="richMenN11"><g class="patN11" ${d}>${g(at, fineLines(person(wealthy11(sp), { arms: { L: 'hip', R: 'hip' }, face: { eyes: 'closed', brows: 'normal', mouth: 'grin' } }), .86))}</g></g>`;
    // the youngest is at the front, where we can see his pockets best
    if (sp === CUTTER_YOUNG) front = ell(x, y + 2, 62, 8, 'rgba(50,30,10,.28)', 0, 'none') + man; else s += man;
  });
  s += '</g>';
  // the long shaft out to the saw, on its trestles
  for (const x of [c2x + 66]) s += pth(`M${x - 20} ${fy + 14} L${x - 8} ${S.y - 2} h16 L${x + 20} ${fy + 14}Z`, '#84623e', 2.4);
  s += rct(c2x, C.y - 9, S.x - c2x, 18, '#a67c4e', 2.6) + `<g class="shaft412 long412">${ln(c2x + 8, C.y - 3, S.x - 20, C.y - 3, '#c79d6c', 2.6)}</g>` + rct(c2x + 52, C.y - 14, 28, 28, '#6d777e', 2.4);
  s += g(`translate(${c2x},${C.y})`, `<g class="cogB412">${fineLines(g('rotate(22.5) scale(1.62)', cog(26, 8, COG_OLD4)), 1.1)}</g>`);
  // ---- the saw on its bench ----
  s += `<g data-tap="saw412" data-px="786" data-py="330">${g(`translate(${S.x},${S.y})`, `<g class="sawblade412">${fineLines(sawBlade(S.R), 1.2)}</g>`)}`;
  for (const x of [640, 938]) s += timber(x, S.y + 16, 22, 206, '#8f6c46');
  s += ln(650, 606, 950, 606, INK, 13) + ln(650, 606, 950, 606, '#93734a', 8);
  // the log, waiting on the bench with its end against the blade
  s += `<g class="log412">${rct(S.x + 22, S.y - 50, 206, 50, '#8a5a34', 2.8, INK, { rx: 22 })}${pth(`M${S.x + 60} ${S.y - 36} h108 M${S.x + 76} ${S.y - 18} h118`, 'none', 1.8, '#5f3d22')}${ell(S.x + 34, S.y - 25, 15, 24, '#e6c088', 2.6)}${ell(S.x + 34, S.y - 25, 9, 15, 'none', 1.3, '#a7783f')}${circ(S.x + 34, S.y - 25, 2.6, '#a7783f', 0, 'none')}</g>`;
  s += timber(622, S.y, 356, 22, '#b0844f') + '</g>';
  // sawdust flying off the blade, once it turns, and the heap underneath
  let dust = '';
  for (const [x, y, q, d] of [[-40, 64, 5, 0], [-66, 92, 4, .12], [-20, 108, 5, .24], [-88, 70, 3.4, .36], [-54, 124, 4, .48], [-4, 84, 3.6, .18], [-104, 110, 3.4, .06], [-30, 140, 4.4, .42], [-76, 146, 3.6, .3]]) dust += `<g class="dust412" style="animation-delay:${d}s">${circ(S.x + x, S.y + y, q, '#f0d59c', 1, '#a8834a')}</g>`;
  s += sawdust4(760, 652, 66) + `<g class="run412">${dust}${sawdust4(736, 656, 88)}</g>`;
  s += `<g data-tap="cheer412" data-px="562" data-py="560">${front}</g>`;
  // ---- the king and the princess, who have come in to see ----
  s += `<g data-tap="proud412" data-px="1080" data-py="330">`;
  s += ell(984, 778, 78, 9, 'rgba(50,30,10,.28)', 0, 'none') + g('translate(984,776) scale(1.3)', fineLines(person(PRINCESS, { arms: { L: 'clap', R: 'clap' }, face: { eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' }, altFace: { eyes: 'closed', brows: 'normal', mouth: 'grin' } }), .82));
  s += ell(1114, 784, 88, 10, 'rgba(50,30,10,.28)', 0, 'none') + g('translate(1114,782) scale(1.3)', `<g class="nodK412">${fineLines(person(KING, { arms: { L: 'heart', R: 'down' }, face: { eyes: 'open', look: -1, brows: 'shock', mouth: 'smile' }, altFace: { eyes: 'closed', brows: 'normal', mouth: 'smile' } }), .82)}</g>`) + '</g>';
  // ---- the prince on his crate, with the new cog ----
  const px = C.x + C.dx, py = 714, pk = 1.5;
  s += ell(px, 792, 100, 10, 'rgba(50,30,10,.3)', 0, 'none') + rct(px - 74, py - 6, 148, 78, '#c49a5a', 2.8) + ln(px - 74, py + 20, px + 74, py + 20, SEPIA, 2) + ln(px - 74, py + 46, px + 74, py + 46, SEPIA, 2) + pth(`M${px - 60} ${py - 4} v74 M${px + 60} ${py - 4} v74`, 'none', 2, 'rgba(90,58,30,.5)');
  // his shavings and tools
  const r = rng(412);
  for (let i = 0; i < 13; i++) s += shaving(290 + r() * 250, 716 + r() * 58, 1.1 + r() * .6, r() * 360);
  s += mallet(300, 766, -10) + chisel(424, 756, 8);
  s += `<g data-tap="fit412" data-px="${C.x}" data-py="300">`;
  // the place where the cog goes
  s += `<g class="unfit412">${circ(C.x, C.y, C.R + 15, 'rgba(255,246,220,.26)', 2.8, '#fff3d0', { 'stroke-dasharray': '9 7' })}${circ(C.x, C.y, 13, '#3a2617', 2.4)}${haloNote(C.x - 22, C.y + 62, 'here', 30)}</g>`;
  s += rct(C.x - 110, C.y - 110, 220, 220, 'transparent', 0, 'none');
  s += `<g class="unfit412">${g(`translate(${C.x + C.dx},${C.y + C.dy})`, `<g class="glow412">${circ(0, 0, C.R * 2, 'url(#sunGlow)', 0, 'none')}</g>`)}</g>`;
  s += `<g class="newcog412" style="--from:translate(${C.dx}px,${C.dy}px)">${g(`translate(${C.x},${C.y})`, `<g class="cogA412">${cog412({ col: '#f0d6a0' })}</g>`)}</g>`;
  s += g(`translate(${px},${py}) scale(${pk})`, fineLines(person(PRINCE, { arms: { L: 'aloft2', R: 'aloft2' }, face: { eyes: 'open', look: 1, brows: 'normal', mouth: 'grin' } }), .78));
  s += '</g>';
  for (const [x, y, k, d] of [[-112, -70, 11, 0], [104, -86, 13, .7], [112, 44, 9, 1.4], [-104, 56, 9, 2]]) s += `<g class="unfit412">${star4(px + x, C.y + C.dy + y, k, '#fffbea', { class: 'twink4', style: `animation-delay:${d}s` })}</g>`;
  return s;
}
function sing412(c, ms) {
  c.pop(770, 726, 'zzzing…', 46, ms);
  c.pop(880, 716, '♪', 46, ms + 300); c.pop(662, 710, '♫', 42, ms + 700);
}
// The cog goes on, click, and everything starts; tapped again, it comes off.
function tapFit412(c) {
  const pg = c.pg;
  if (pg._fitting) return;
  pg._fitting = true; setTimeout(() => { pg._fitting = false; }, 1500);
  if (pg.classList.contains('fitted412')) {
    pg.classList.remove('sawing412');
    emptyAgain11(pg);
    c.later(() => pg.classList.remove('fitted412'), 250);
    return;
  }
  pg.classList.add('fitted412');
  c.later(() => {
    pg.classList.add('sawing412');
    c.sparks(COG412.x, COG412.y, 16, ['#fff4c0', '#f0d47a', '#ffffff'], 130, 3);
    c.pop(COG412.x, COG412.y - 120, 'click!', 44);
    sing412(c, 500);
    c.pop(850, 150, 'clink, clink!', 34, 1700);
    payDay11(c, 2900);
  }, 1050);
}
function tapSaw412(c) {
  if (!c.pg.classList.contains('sawing412')) { tapFit412(c); return; }
  c.sparks(786, 372, 18, ['#f1d9a6', '#e3c08a', '#fbf3dc'], 200, .9);
  sing412(c, 0);
}
function tapCheer412(c) {
  c.once(c.pg, 'cheering412', 2000);
  c.pop(840, 180, c.pg.classList.contains('richN11') ? 'jingle, jingle!' : 'hooray!', 44);
}
function tapProud412(c) {
  c.once(c.el, 'cheer', 2200);
  c.once(c.el, 'nodding412', 1900);
  c.pop(1070, 350, 'well, well!', 34);
}

// Page 12, beside the words: where the coins go. A fair price brings coins to
// the woodcutters, and they spend them with the baker, the smith and at the
// market. There are coins all along every arrow, so you can see which way
// they are going.
function horseshoe4() {
  return pth('M-15 24 C-34 -4 -24 -34 0 -34 C24 -34 34 -4 15 24', 'none', 15, SEPIA) + pth('M-15 24 C-34 -4 -24 -34 0 -34 C24 -34 34 -4 15 24', 'none', 11.4, '#8d979f') + [[-22, 2], [-20, -14], [-10, -28], [10, -28], [20, -14], [22, 2]].map(([x, y]) => circ(x, y, 1.9, '#2f2a26', 0, 'none')).join('');
}
function coinArrow4(x1, y1, x2, y2, n) {
  let s = straightArrow4(x1, y1, x2, y2, 6);
  for (let i = 0; i < n; i++) { const t = (i + .55) / (n + .6); s += marketCoin(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, 13, 'silver'); }
  return s;
}
function p4Vig12() {
  let s = vigSheet('Where the Coins Go', 412, 32);
  // the boards, sold at a fair price
  for (let i = 0; i < 4; i++) s += plank(40 + (i % 2) * 8, 162 - i * 20, 132, 20, ['#e3c08a', '#d9b27a', '#e8c894'][i % 3]);
  s += note(112, 212, 'a fair price', 25, 'middle') + coinArrow4(188, 142, 266, 142, 2);
  // the woodcutter, his pockets full now
  s += ell(312, 262, 34, 6, 'rgba(92,58,30,.2)', 0, 'none') + g('translate(312,260) scale(.56,.52)', person(CUTTER_BIG, { arms: { L: 'up', R: 'hip' }, face: { eyes: 'open', mouth: 'grin' } }));
  for (const [x, y] of [[293, 206], [300, 200], [326, 206], [332, 199]]) s += marketCoin(x, y, 7, 'silver');
  s += note(362, 160, 'the woodcutters', 25) + note(362, 190, 'get paid', 25);
  // and on to the baker, the smith and the market
  s += coinArrow4(274, 266, 152, 342, 3) + coinArrow4(312, 274, 312, 338, 1) + coinArrow4(350, 266, 472, 342, 3);
  const shop = (x, inner, t) => circ(x, 396, 45, '#fffaf0', 2.4, SEPIA) + g(`translate(${x},396)`, inner) + note(x, 466, t, 25, 'middle');
  s += shop(112, g('translate(0,20) scale(1.25)', loaf4()), 'the baker') + shop(312, g('translate(0,5) scale(.92)', horseshoe4()), 'the smith');
  s += shop(508, g('translate(0,31) scale(.33)', stall(0, 0, 130, '#b5342a', '#f7efdb', basket(-34, -64, 56, 30, 'apples', 4) + basket(32, -64, 50, 30, 'apples', 9))), 'the market');
  return s;
}
