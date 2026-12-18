/* =====================================================================
   THE MUDDY FIELD · page 17, bushes on the banks
   ===================================================================== */

/* ---------- a bush for the bank ----------
   Round and leafy, with red berries, its foot at 0,0 and about 100 tall.
   o.ball: its roots wrapped up in sacking, ready to be planted; o.seed. */
function bankBush4(o = {}) {
  const r = rng(o.seed || 7), blobs = [[-30, -34, 22], [28, -32, 23], [-18, -60, 22], [18, -62, 23], [0, -40, 26], [0, -80, 18]];
  let s = limb('M0 2 L-2 -26', 7, '#7a5230') + limb('M0 -10 L-18 -34 M0 -10 L18 -34', 5, '#7a5230');
  for (const [x, y, q] of blobs) s += circ(x, y, q + 2.6, INK, 0, 'none');
  for (const [x, y, q] of blobs) s += circ(x, y, q, '#5f9440', 0, 'none') + circ(x - q * .24, y - q * .26, q * .6, '#86b956', 0, 'none');
  let leaves = '';
  for (let i = 0; i < 12; i++) { const a = r() * 6.28, d = 8 + r() * 30; leaves += `M${f(Math.cos(a) * d - 5)} ${f(-50 + Math.sin(a) * d * .9)} q5 5 10 0`; }
  s += pth(leaves, 'none', 2, '#39632a');
  for (let i = 0; i < 9; i++) { const a = i * .74 + r(), d = 14 + r() * 24; s += circ(Math.cos(a) * d, -50 + Math.sin(a) * d * .95, 3.8, '#c8392f', 1.2); }
  if (o.ball) s += pth('M-24 0 C-30 22 -18 34 0 34 C18 34 30 22 24 0 Q0 -8 -24 0Z', '#c9a871', 2.4) + pth('M-22 2 Q0 10 22 2', 'none', 3.4, '#8a6a3a') + pth('M-14 12 h7 M2 18 h8 M-8 24 h7 M10 10 h6', 'none', 1.5, '#8a6a3a');
  return s;
}
// Where the sky has cleared: pale and clean, with a rainbow.
function rainbow4(cx, cy, r, w) {
  return ['#d9574a', '#e99a45', '#f1d35e', '#6fb35c', '#3f78cc', '#7d58b8'].map((c, i) => circ(cx, cy, r - i * w, 'none', w + .6, c, { opacity: .62 })).join('');
}

/* ---------- page 17 ---------- */
// Hands low in front, holding something up by its sides.
EXTRA_POSES.carry4 = ({ sx, sy, side, H }) => [[sx + side * H * .055, sy + H * .155], [side * H * .105, sy + H * .28]];
// Page 17: Along the banks they planted bushes, so the roots would hold the
// soil, and the king nodded slowly to himself. The rain has gone over, and
// everything is washed and shining, with a rainbow on the mountain. The whole
// family is planting a row of bushes along the bank, and the prince, his cape
// thrown back, is planting with them. Behind, every other bank has its row
// already. In the carriage the king is nodding to himself. The princess isn't
// looking at the field at all: she is looking at the prince. Tap the little
// bush and it springs up; tap the king and he nods; tap the princess and
// she looks quickly the other way.
function p4Page17() {
  const r = rng(4170);
  let s = `<defs><linearGradient id="skyP4p17" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="420"><stop offset="0" stop-color="#5aa5d8"/><stop offset=".7" stop-color="#b9dcec"/><stop offset="1" stop-color="#f3ecd2"/></linearGradient></defs>` + rct(0, 0, 1200, 800, 'url(#skyP4p17)', 0, 'none');
  s += `<clipPath id="bow417"><rect x="0" y="0" width="1200" height="330"/></clipPath><g clip-path="url(#bow417)">${rainbow4(430, 420, 396, 11)}</g>`;
  s += northMountain(620, 330, 1400, 280) + rainCloud4(1090, 40, 360, 0) + cloud(96, 70, 110);
  const top = x => 232 - 24 * Math.sin(Math.max(0, Math.min(1, x / 1200)) * Math.PI) + 5 * Math.sin(x / 62);
  s += bareSlope4(top, 350, 4171);
  // the field: three more banks behind, each with its row of bushes
  s += pth('M-10 338 C260 318 520 312 760 318 C960 322 1100 330 1210 338 L1210 810 L-10 810Z', '#8a6339', 2.4, MUD4.edge);
  const line = (y, b) => { const p = []; for (let x = -40; x <= 1240; x += 80) p.push([x, y - b * Math.sin((x + 40) / 1280 * Math.PI)]); return p; };
  const yAt = (y, b, x) => y - b * Math.sin((x + 40) / 1280 * Math.PI);
  for (const [y, b, w, k, n] of [[352, 24, 11, .26, 40], [410, 28, 15, .36, 50], [486, 32, 20, .5, 66]]) {
    s += pth(smooth(line(y + w * 1.02, b)), 'none', w * 1.1 + 5, MUD4.edge) + pth(smooth(line(y + w * 1.02, b)), 'none', w * 1.1, '#b98f5e');
    s += pth(smooth(line(y, b)), 'none', w + 5, MUD4.edge) + pth(smooth(line(y, b)), 'none', w, '#8fb9d4') + pth(smooth(line(y - w * .1, b)), 'none', w * .5, '#d5e9f4') + pth(smooth(line(y - w * .18, b)), 'none', w * .16, '#ffffff', { 'stroke-dasharray': `${w * 4} ${w * 2} ${w * 1.6} ${w * 2}` });
    for (let x = 14; x < 1200; x += n) s += g(`translate(${x},${f(yAt(y, b, x) + w * 1.3)}) scale(${k})`, pth('M-34 0 C-46 -40 -30 -72 0 -76 C30 -72 46 -40 34 0Z', '#5f9440', 5) + pth('M-22 -24 C-26 -48 -14 -60 2 -62', 'none', 8, '#8fc05e'));
    const dots = []; for (let x = 24; x < 1200; x += 34 + w) dots.push([x, yAt(y, b, x) + w * 3.1]); s += seeds4(dots, .5 + k * .5);
  }
  // the track, and the carriage on it, its windows towards us
  s += pth('M-10 584 C300 560 700 556 1210 570 L1210 626 C800 610 300 618 -10 642Z', '#d8c293', 2, '#a08a58') + pth('M-10 606 C300 584 700 580 1210 592', 'none', 4, '#bda56f', { 'stroke-dasharray': '50 18' });
  const cx = 930, cy = 634, ck = 2.06;
  s += ell(cx, cy + 2, 250, 12, 'rgba(40,24,10,.3)', 0, 'none') + g(`translate(${cx},${cy}) scale(${ck})`, fineLines(royalCoach(), .62));
  for (const x of [-58, 58]) s += g(`translate(${cx},${cy}) scale(${ck})`, ln(x, -184, x, -232, INK, 1.8) + pth(`M${x} -232 L${x + 30} -224 L${x} -214Z`, '#9e2b2f', 1.1));
  const lean = (id, sp, wx, k, inner, dy) => { const X = cx + wx * ck, Y = cy - 116 * ck; return `<clipPath id="${id}"><path d="M${f(X - 100)} 180 H${f(X + 100)} V${f(Y - 34)} H${f(X + 48)} V${f(Y + 4)} H${f(X - 48)} V${f(Y - 34)} H${f(X - 100)}Z"/></clipPath><g clip-path="url(#${id})">${g(`translate(${f(X)},${f(Y + sp.H * k - dy)}) scale(${k})`, fineLines(inner, .86))}</g>${rct(X - 50, Y - 2, 100, 10, GOLD, 2, INK, { rx: 4 })}`; };
  s += `<g data-tap="peek417" data-px="${f(cx - 35 * ck)}" data-py="300">${rct(cx - 190, cy - 360, 188, 250, 'transparent', 0, 'none')}${lean('winA417', PRINCESS, -35, 1.16, `<g class="peek417">${person(PRINCESS, { arms: { L: 'down', R: 'down' }, face: { eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' }, altFace: { eyes: 'open', look: 1, brows: 'shock', mouth: 'small' } })}</g><g class="blush417">${[-1, 1].map(k => circ(k * 12.4, -PRINCESS.H + PRINCESS.headR * 1.47, 7, '#e0564a', 0, 'none', { opacity: .6 })).join('')}</g>`, 80)}</g>`;
  s += `<g data-tap="nod417" data-px="${f(cx + 35 * ck)}" data-py="290">${rct(cx + 2, cy - 360, 188, 250, 'transparent', 0, 'none')}${lean('winB417', KING, 35, 1.06, `<g class="nodK417">${person(KING, { arms: { L: 'beard', R: 'down' }, face: { eyes: 'down', brows: 'normal', mouth: 'smile' } }) + beardHand(KING, -1)}</g>`, 88)}</g>`;
  // the nearest swale, full of sky, and its bank
  s += pth('M-10 660 C300 634 800 632 1210 650 L1210 690 C800 672 300 676 -10 702Z', '#8fb9d4', 3, MUD4.edge) + pth('M-10 668 C300 643 800 641 1210 659 L1210 674 C800 656 300 660 -10 686Z', '#d5e9f4', 0, 'none') + pth('M40 672 C200 658 360 652 480 650 M560 649 C640 648 700 648 760 649 M860 652 C980 656 1080 660 1160 665', 'none', 5, '#ffffff');
  s += pth('M-10 698 C300 672 800 668 1210 686 L1210 810 L-10 810Z', '#b98f5e', 3, MUD4.edge) + pth('M-10 712 C300 688 800 684 1210 702', 'none', 9, '#d3ad7a') + pth('M-10 784 C300 766 800 762 1210 778 L1210 810 L-10 810Z', '#8a6339', 2.2, MUD4.edge);
  // the row of bushes along it
  const bank = x => 752 - 12 * Math.sin((x + 40) / 1280 * Math.PI);
  for (const [x, k, sd] of [[22, .92, 3], [866, .98, 5], [962, 1.04, 8], [1062, .96, 11], [1160, 1.02, 14]]) s += ell(x, bank(x) + 2, 34 * k, 7, '#7a5632', 1.8, MUD4.edge) + g(`translate(${x},${f(bank(x))}) scale(${k})`, bankBush4({ seed: sd }));
  // the one that is only just in: tap it and it springs up
  s += `<g data-tap="bush417" data-px="768" data-py="640">${rct(712, 616, 150, 180, 'transparent', 0, 'none')}${ell(768, bank(768) + 2, 34, 8, '#7a5632', 1.8, MUD4.edge)}<g class="bush417">${g(`translate(768,${f(bank(768))}) scale(.94)`, bankBush4({ seed: 21 }))}</g></g>`;
  // the family, and the prince, planting
  const K = 1.28, folk = (sp, x, y, o, k = K, extra = '') => ell(x, y + 2, 58 * k / 1.28, 8, 'rgba(50,30,10,.4)', 0, 'none') + g(`translate(${x},${y}) scale(${k})`, fineLines(person(sp, o) + extra, .84));
  const inArms = (sp, sc, seed) => { const [, h] = armAt(sp, 'carry4', 1); return g(`translate(0,${f(h[1] - 10 * sc)}) scale(${sc})`, bankBush4({ ball: true, seed })) + [-1, 1].map(k => circ(k * h[0], h[1], sp.H * .0375, sp.skin, 2.2)).join(''); };
  const [, dig] = armAt(FIELD_FARMER, 'digL4', -1);
  s += folk(FIELD_FARMER, 124, 772, { arms: { L: 'digL4', R: 'digR4' }, face: { eyes: 'open', look: 1, lookDown: true, brows: 'normal', mouth: 'smile' }, between: g(`translate(${f(dig[0] + 12)},${f(dig[1] + 30)}) rotate(-14)`, spade(176)) });
  s += folk(FIELD_WIFE, 270, 780, { arms: { L: 'carry4', R: 'carry4' }, face: { eyes: 'down', brows: 'normal', mouth: 'smile' } }, K, inArms(FIELD_WIFE, .64, 31));
  s += folk(FIELD_BOY, 384, 788, { arms: { L: 'carry4', R: 'carry4' }, face: { eyes: 'open', look: 1, brows: 'normal', mouth: 'grin' } }, 1.46, inArms(FIELD_BOY, .36, 34));
  s += folk(PRINCE, 526, 786, { arms: { L: 'carry4', R: 'carry4' }, face: { eyes: 'down', brows: 'normal', mouth: 'smile' } }, 1.58, inArms(PRINCE, .6, 37));
  s += folk(FIELD_GIRL, 676, 786, { arms: { L: 'hip', R: 'scatter' }, face: { eyes: 'open', look: 1, lookDown: true, brows: 'normal', mouth: 'grin' } }, 1.42);
  // everything shining
  for (const [x, y, q, d] of [[196, 668, 10, 0], [440, 656, 8, 1.1], [612, 652, 9, 2], [1040, 664, 10, .6], [870, 690, 8, 1.6], [1120, 690, 8, 2.4], [330, 402, 6, .4], [760, 470, 7, 1.4]]) s += star4(x, y, q, '#fffef2', { class: 'twink4', style: `animation-delay:${d}s`, 'stroke-width': .6 });
  return s;
}
function tapBush417(c) {
  c.once(c.el, 'springing417', 1500);
  c.pop(768, 620, 'spring!', 40, 300);
}
function tapNod417(c) {
  c.once(c.el, 'nodding417', 2400);
  c.pop(1070, 250, 'mm-hmm…', 34);
}
function tapPeek417(c) {
  c.once(c.el, 'cheer', 1900);
  c.once(c.el, 'peeking417', 1900);
  c.pop(800, 276, 'oh!', 38);
}

// Page 17, beside the words, polished: under the bank. A bush, not a tree: a
// clump of thin stems straight from the ground, low and wide, with the red
// berries of the bushes in the big picture. Under it, a thick mat of fine
// roots, spreading wider than the bush, holding the soil of the bank together
// like a net, so the water in the swale can't wash it away.
function dv4Bush17(seed) {
  const r = rng(seed), tips = [];
  let s = '', blobs = [];
  // the stems, all from one clump at the ground, fanning out low and wide
  for (const a of [-74, -56, -38, -20, -4, 12, 28, 46, 62, 78]) {
    const q = a * Math.PI / 180, L = 58 + r() * 22 - Math.abs(a) * .12, x = Math.sin(q) * L * 1.25, y = -Math.cos(q) * L * .9;
    s += limb(`M${f(a / 12)} 0 Q${f(x * .3)} ${f(y * .6)} ${f(x)} ${f(y)}`, 2.6, '#7a5230');
    tips.push([x, y]);
  }
  // little clumps of leaves at the tips and along the stems, with gaps between
  for (const [x, y] of tips) blobs.push([x, y, 12 + r() * 3], [x * .7 + (r() - .5) * 8, y * .66, 9 + r() * 3]);
  for (const [x, y, q] of blobs) s += circ(x, y, q + 2.4, INK, 0, 'none');
  for (const [x, y, q] of blobs) s += circ(x, y, q, '#5f9440', 0, 'none') + circ(x - q * .24, y - q * .26, q * .58, '#86b956', 0, 'none');
  let leaves = '';
  for (const [x, y] of blobs) leaves += `M${f(x - 4)} ${f(y + 1)} q4 4 8 0`;
  s += pth(leaves, 'none', 1.8, '#39632a');
  for (let i = 0; i < 12; i++) { const [x, y, q] = blobs[Math.floor(r() * blobs.length)]; s += circ(x + (r() - .5) * q, y + (r() - .5) * q, 3.6, '#c8392f', 1.2); }
  return s;
}
// Fine roots, branching and branching again, from x, y heading along ang.
function dv4Roots17(x, y, ang, len, w, depth, r) {
  const x1 = x + Math.cos(ang) * len, y1 = y + Math.sin(ang) * len, bend = (r() - .5) * len * .5;
  let s = pth(`M${f(x)} ${f(y)} Q${f((x + x1) / 2 - Math.sin(ang) * bend)} ${f((y + y1) / 2 + Math.cos(ang) * bend)} ${f(x1)} ${f(y1)}`, 'none', w, '#b07a48');
  if (depth > 0) for (const turn of [-.5, .45, depth > 2 ? 0 : null]) if (turn !== null) s += dv4Roots17(x1, y1, ang + turn + (r() - .5) * .5, len * (.62 + r() * .2), Math.max(1.2, w * .66), depth - 1, r);
  return s;
}
function dv4UnderBank() {
  let s = vigSheet('Under the Bank', 417, 30);
  const X = 150, W = 108, C = cutHill4(34, 190, 566, 344, 450, [X], W, 96), u = C.level[0], bx = X + W * 1.12;
  s += pth(C.ground, SOIL4, 2.8, SEPIA) + hatchFill(C.ground, 'crossHatch', .14) + pth(C.banks[0], '#b98f5e', 2.4, SEPIA);
  s += pth(C.pools[0], '#9cc3e0', 2.6, '#4a6f8e');
  // the mat of fine roots, held inside the ground
  const r = rng(4171);
  let roots = '';
  for (const a of [.12, .5, .9, 1.3, 1.6, 1.95, 2.35, 2.75, 3.05]) roots += dv4Roots17(bx, u - 2, a, 40 + r() * 12, 3.6, 4, r);
  s += `<clipPath id="dv4ground17"><path d="${C.ground}"/></clipPath>` + g('', pth(roots.replace(/<path d="([^"]*)"[^>]*\/>/g, '$1 '), 'none', 0, 'none') + roots.replace(/stroke-width="([\d.]+)"/g, (m, w) => `stroke-width="${f(Number(w) + 1.8)}"`).replace(/#b07a48/g, SEPIA) + roots, { 'clip-path': 'url(#dv4ground17)' });
  s += g(`translate(${f(bx)},${f(u - 7)}) scale(1.05)`, dv4Bush17(41));
  // what is what
  s += note(404, 148, 'a bush:', 25) + note(404, 176, 'many stems', 25) + pth(`M398 168 Q368 166 ${f(bx + 52)} ${f(u - 40)}`, 'none', 2.2, SEPIA);
  s += haloNote(330, 390, 'a net of fine roots', 25) + pth(`M384 368 Q380 336 ${f(bx + 76)} ${f(u + 66)}`, 'none', 2.2, SEPIA);
  return s + note(300, 474, 'Fine roots hold the bank together.', 24, 'middle');
}
