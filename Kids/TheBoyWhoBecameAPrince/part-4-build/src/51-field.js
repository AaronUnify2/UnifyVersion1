/* =====================================================================
   THE MUDDY FIELD · page 15, the first level line; page 16, the rain
   ===================================================================== */

/* ---------- a hillside, cut in half ----------
   The ground seen from the side, falling from (x0, y0) on the left to
   (x1, y1) on the right, down to the line gy. ditches: where each one is,
   measured along x; w: half as wide as a ditch; deep: how deep it is. Each
   has the soil that came out of it heaped in a bank on its downhill side,
   just as high as its uphill edge. Gives { ground, pools, banks, at, level }: the
   outline of the ground, the water each ditch holds when full, its bank, how high the
   slope is at x, and how high each ditch's level line is. */
function cutHill4(x0, y0, x1, y1, gy, ditches, w, deep) {
  const at = x => y0 + (y1 - y0) * (x - x0) / (x1 - x0), level = [], pools = [], banks = [];
  let d = `M${x0} ${gy} L${x0} ${y0}`;
  for (const x of ditches) {
    const u = at(x - w); level.push(u);
    const rise = `C${f(x + w * .25)} ${f(u + deep)} ${f(x + w * .42)} ${f(u + deep * .6)} ${f(x + w * .66)} ${f(u + deep * .18)}`, crest = `C${f(x + w * .8)} ${f(u - deep * .06)} ${f(x + w * .98)} ${f(u - 8)} ${f(x + w * 1.22)} ${f(u - 8)} C${f(x + w * 1.62)} ${f(u - 8)} ${f(x + w * 1.8)} ${f(at(x + w * 1.8) - deep * .3)} ${f(x + w * 2.5)} ${f(at(x + w * 2.5))}`;
    d += ` L${f(x - w)} ${f(u)} C${f(x - w * .78)} ${f(u + deep * .7)} ${f(x - w * .62)} ${f(u + deep)} ${f(x - w * .2)} ${f(u + deep)} ${rise} ${crest}`;
    // the soil that was dug out, lying on what used to be the ground
    banks.push(`M${f(x + w * .46)} ${f(at(x + w * .46))} L${f(x + w * .66)} ${f(u + deep * .18)} ${crest}Z`);
    pools.push(`M${f(x - w * .98)} ${f(u + 3)} C${f(x - w * .78)} ${f(u + deep * .7)} ${f(x - w * .62)} ${f(u + deep)} ${f(x - w * .2)} ${f(u + deep)} ${rise} L${f(x + w * .77)} ${f(u + 3)}Z`);
  }
  return { ground: d + ` L${x1} ${y1} L${x1} ${gy}Z`, pools, banks, at, level };
}
const SOIL4 = '#dcc095';

/* ---------- page 15 ---------- */
// An arm held down and out, with a stick in its hand; and one held out flat,
// as level as a tabletop.
EXTRA_POSES.scratchLine4 = ({ sx, sy, side, H }) => [[sx + side * H * .1, sy + H * .13], [sx + side * H * .25, sy + H * .17]];
EXTRA_POSES.flat4 = ({ sx, sy, side, H }) => [[sx + side * H * .13, sy + H * .07], [sx + side * H * .27, sy + H * .075]];
EXTRA_POSES.digL4 = ({ sx, sy, side, H }) => [[sx + side * H * .06, sy + H * .13], [side * H * .05, sy + H * .1]];
EXTRA_POSES.digR4 = ({ sx, sy, side, H }) => [[sx + side * H * .07, sy + H * .15], [side * H * .13, sy + H * .22]];
// What he is remembering: one of his books, open at a drawing of a ditch
// across a hill, in a round gold frame.
function bookMemory4(x, y, R) {
  let s = rct(-R, -R, R * 2, R * 2, '#cfb98c', 0, 'none') + circ(0, -R * .2, R * 1.1, '#e9dab2', 0, 'none');
  s += g(`translate(0,${f(R * .12)})`, openBook(R * .9, '#2f6b4a'));
  const k = R / 100;
  s += g(`translate(${f(47 * k)},${f(9 * k)}) scale(${f(k * .92)})`, rct(-37, -25, 74, 53, '#fbf3dc', 0, 'none') + pth('M-35 -20 L-14 -12 C-10 8 0 8 4 -8 Q11 -16 19 -8 L35 12 L35 27 L-35 27Z', SOIL4, 2, SEPIA) + ln(-30, -13, 26, -13, '#4a6f8e', 2.4, { 'stroke-dasharray': '6 4' }));
  return g(`translate(${x},${y})`, `<clipPath id="mem415"><circle cx="0" cy="0" r="${R}"/></clipPath><g clip-path="url(#mem415)">${s}</g>` + circ(0, 0, R + 4, 'none', 9, GOLD) + circ(0, 0, R + 9, 'none', 1.8, INK) + circ(0, 0, R - 1, 'none', 1.8, INK));
}
// Page 15: The prince remembered his books. “Dig long ditches across the hill,
// as level as a tabletop. They’re called swales.” Down at the level of the
// mud. With a stick the prince is scratching one long line right across the
// picture, across every gully, with his other arm held out to show how level
// it must be. The farmer and his wife have fetched the spades, and the
// children have started already. The cloud fills the whole sky, and the very
// first drop has just left it. Tap the stick and the line runs on to the end;
// tap the boy and he digs; tap the drop and it lands.
function p4Page15() {
  const r = rng(4150), top = x => 298 - 24 * Math.sin(Math.max(0, Math.min(1, x / 1200)) * Math.PI) + 6 * Math.sin(x / 66), LY = 694;
  let s = greySky4('skyP4p15', .78, 380);
  s += northMountain(760, 420, 1360, 290);
  s += rainCloud4(1010, 70, 520, 1) + rainCloud4(560, 48, 560, 1);
  s += bareSlope4(top, 430, 4150);
  s += `<defs><linearGradient id="mudP15" gradientUnits="userSpaceOnUse" x1="0" y1="440" x2="0" y2="800"><stop offset="0" stop-color="${MUD4.far}"/><stop offset="1" stop-color="${MUD4.near}"/></linearGradient></defs>`;
  s += pth('M-10 446 C200 432 420 446 640 438 C860 430 1040 442 1210 430 L1210 810 L-10 810Z', 'url(#mudP15)', 2.6, MUD4.edge);
  s += oldFurrows4([[470, 80, 4], [504, 96, 5], [546, 116, 6], [596, 140, 7], [760, 190, 9]], 4151);
  s += channels4([[[[132, 296], [160, 352], [126, 420], [156, 520], [104, 640], [140, 840]], 5, 56], [[[440, 280], [416, 344], [452, 420], [414, 520], [462, 640], [410, 840]], 5, 60], [[[700, 276], [726, 340], [690, 420], [738, 520], [684, 640], [742, 840]], 5, 62], [[[960, 284], [936, 346], [972, 426], [930, 520], [976, 640], [926, 840]], 5, 58], [[[1150, 296], [1172, 356], [1140, 430], [1180, 540], [1146, 660], [1184, 840]], 5, 50]], { shine: 2 });
  for (let i = 0; i < 16; i++) { const x = r() * 1200, y = 520 + r() * 250, k = .6 + (y - 520) / 260; if (Math.abs(y - LY) < 30) continue; s += ell(x, y, 20 * k, 6 * k, MUD4.near, 1.4, MUD4.edge, { opacity: .75 }) + ell(x - 3 * k, y - 2.4 * k, 10 * k, 2 * k, '#c9b48f', 0, 'none', { opacity: .6 }); }
  // the farmer and his wife, with their spades
  const K = 1.24, folk = (sp, x, y, o, k = K) => ell(x, y + 2, 66 * k / 1.24, 9, MUD4.dark, 0, 'none', { opacity: .5 }) + g(`translate(${x},${y}) scale(${k})`, fineLines(person(sp, o), .82));
  s += folk(FIELD_FARMER, 752, 634, { arms: { L: 'ear', R: 'carry' }, held: { R: g('translate(0,42)', spade(150)) }, face: { eyes: 'open', look: -1, brows: 'puzzled', mouth: 'smile' } });
  s += folk(FIELD_WIFE, 906, 640, { arms: { L: 'carry', R: 'hip' }, held: { L: g('translate(0,38)', spade(140)) }, face: { eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' } });
  // ---- the line ----
  const wig = (x0, x1) => { let d = `M${x0} ${LY}`; for (let x = x0 + 20; x <= x1; x += 20) d += ` L${x} ${f(LY + 1.6 * Math.sin(x / 13))}`; return d; };
  const groove = (x0, x1, extra = {}) => pth(wig(x0, x1), 'none', 15, MUD4.edge, extra) + pth(wig(x0, x1), 'none', 9, '#3c2616', extra);
  let crumbs = ''; for (let x = 4; x < 560; x += 13 + r() * 12) crumbs += ell(x, LY + 14 + r() * 7, 5 + r() * 5, 3.4 + r() * 2, '#b98f5e', 1.3, MUD4.edge);
  s += groove(-10, 584) + crumbs;
  s += pth(`M600 ${LY} H1210`, 'none', 4.4, '#f4e6bd', { 'stroke-dasharray': '16 13', opacity: .95 });
  s += `<g class="line415"><path d="${wig(584, 1210)}" pathLength="100" fill="none" stroke="${MUD4.edge}" stroke-width="15"/><path d="${wig(584, 1210)}" pathLength="100" fill="none" stroke="#3c2616" stroke-width="9"/></g>`;
  // the children, who have started
  const boyAt = [1044, 744], girl = [1144, 704];
  s += folk(FIELD_GIRL, girl[0] - 8, girl[1] - 30, { arms: { L: 'carry', R: 'down' }, held: { L: g('translate(0,26)', spade(112)) }, face: { eyes: 'open', look: -1, brows: 'normal', mouth: 'grin' } }, 1.36);
  s += `<g data-tap="dig415" data-px="${boyAt[0]}" data-py="500">${rct(boyAt[0] - 88, boyAt[1] - 236, 150, 250, 'transparent', 0, 'none')}${ell(boyAt[0], boyAt[1] + 2, 58, 9, MUD4.dark, 0, 'none', { opacity: .5 })}`;
  const [, hL] = armAt(FIELD_BOY, 'digL4', -1);
  s += `<g class="digger415">${g(`translate(${boyAt[0]},${boyAt[1]}) scale(1.5)`, fineLines(person(FIELD_BOY, { arms: { L: 'digL4', R: 'digR4' }, face: { eyes: 'down', brows: 'normal', mouth: 'grin' }, between: g(`translate(${f(hL[0] - 4)},${f(hL[1] + 12)}) rotate(24)`, spade(116)) }), .8))}</g>`;
  s += ell(boyAt[0] - 84, LY + 34, 34, 12, '#b98f5e', 2, MUD4.edge) + ell(boyAt[0] - 92, LY + 28, 16, 6, '#cda673', 0, 'none');
  s += `<g class="clods415">${[[-60, 8, 0], [-74, 6, .1], [-50, 5, .18], [-84, 5, .05]].map(([x, q, d]) => `<g class="clod415" style="animation-delay:${d}s">${circ(boyAt[0] + x, LY + 10, q, '#b98f5e', 1.4, MUD4.edge)}</g>`).join('')}</g></g>`;
  // ---- the prince, with his stick ----
  const px = 318, py = 786, pk = 1.78, [, h] = armAt(PRINCE, 'scratchLine4', 1), hx = px + h[0] * pk, hy = py + h[1] * pk, tip = [590, LY - 2];
  const back = [hx - (tip[0] - hx) * .42, hy - (tip[1] - hy) * .42];
  s += `<g data-tap="line415" data-px="620" data-py="560">${rct(180, 360, 440, 426, 'transparent', 0, 'none')}`;
  s += ell(px, py + 2, 108, 12, 'rgba(40,24,10,.35)', 0, 'none');
  s += `<g class="stick415">${pth(`M${f(back[0])} ${f(back[1])} L${tip[0]} ${tip[1]}`, 'none', 13, INK)}${pth(`M${f(back[0])} ${f(back[1])} L${tip[0]} ${tip[1]}`, 'none', 8, '#9a7346')}</g>`;
  s += g(`translate(${px},${py}) scale(${pk})`, fineLines(person(PRINCE, { arms: { L: 'flat4', R: 'scratchLine4' }, face: { eyes: 'open', look: 1, lookDown: true, brows: 'normal', mouth: 'smile' } }), .72)) + '</g>';
  // his books
  s += [[212, 320, 8], [190, 284, 11]].map(([x, y, q]) => circ(x, y, q, '#fbf3dc', 2.2)).join('') + bookMemory4(126, 170, 92);
  // the first drop of rain
  s += `<g data-tap="drop415" data-px="640" data-py="300">${rct(560, 130, 170, 250, 'transparent', 0, 'none')}<g class="drop415">${g('translate(640,236) scale(3)', pth('M0 -8 C4 -2 5 2 0 6 C-5 2 -4 -2 0 -8Z', '#b9dcf2', .9, '#3f6685') + pth('M-1.6 1 q.2 2 1.8 2.4', 'none', .9, '#fff'))}${ln(640, 172, 640, 200, '#dcebf5', 3, { opacity: .8 })}</g><g class="ring415">${ell(640, 660, 26, 8, 'none', 3, '#dcebf5')}${ell(640, 660, 13, 4, 'none', 2.4, '#dcebf5')}</g></g>`;
  return s;
}
function tapLine415(c) {
  c.once(c.pg, 'lining415', 4200);
  c.pop(730, 766, 'scraaatch…', 40, 200);
}
function tapDig415(c) {
  c.once(c.el, 'digging415', 1900);
  c.pop(900, 764, 'dig, dig!', 36);
}
function tapDrop415(c) {
  c.once(c.el, 'dropping415', 2400);
  c.pop(640, 640, 'plip!', 40, 640);
}

// Page 15, beside the words: a swale, cut in half. The ditch, with the soil
// from it heaped in a bank on the downhill side, and a dashed line from one
// edge to the other to show that it is level: so level that a little table
// stands straight on it.
function p4Vig15() {
  let s = vigSheet('A Swale, Cut in Half', 415, 32);
  const X = 236, W = 80, C = cutHill4(38, 158, 562, 378, 466, [X], W, 78), u = C.level[0];
  s += pth(C.ground, SOIL4, 2.6, SEPIA) + hatchFill(C.ground, 'crossHatch', .16) + pth(C.banks[0], '#b98f5e', 2.2, SEPIA);
  // the level line, and the table on it
  s += ln(112, u, 404, u, '#4a6f8e', 3.6, { 'stroke-dasharray': '11 8' }) + note(420, u + 2, 'level', 28);
  s += g(`translate(${X - 8},${f(u - 2)})`, rct(-46, -46, 92, 9, '#b0743c', 2.2, SEPIA) + [-38, 32].map(x => rct(x, -37, 6, 36, '#9a6232', 2, SEPIA)).join('') + circ(16, -56, 9.5, '#c8392f', 1.8, SEPIA) + pth('M16 -65 q1 -5 5 -6', 'none', 1.8, SEPIA) + pth('M-28 -46 L-30 -62 H-14 L-16 -46Z', '#fffaf0', 1.8, SEPIA));
  // the names of things
  s += note(X - 18, u + 118, 'the ditch', 28, 'middle') + ln(X - 18, u + 94, X - 16, u + 56, SEPIA, 2);
  s += note(438, u + 48, 'the bank', 28) + ln(432, u + 38, X + W * 1.75, u + 24, SEPIA, 2);
  s += g(`rotate(${f(Math.atan2(220, 524) * 180 / Math.PI)} 470 414)`, straightArrow4(404, 414, 552, 414, 8)) + note(392, 432, 'downhill', 28, 'end');
  return s;
}
