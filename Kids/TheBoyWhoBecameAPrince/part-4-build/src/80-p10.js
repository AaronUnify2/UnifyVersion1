/* =====================================================================
   PAGE 10 · chip, chip, chip, one tooth at a time
   - the cog, which starts as a plain wheel of wood and is cut tooth by tooth
   - the prince at his bench, and the four who are watching
   - the second picture: what makes a good tooth
   ===================================================================== */

// Where the cog stands on the bench (x, y) and how big it is beside the
// great cog of page 9 (k); how far it goes up when he holds it up (up); and
// which way in the chisel comes (way, in degrees: nearly flat, from the left).
const CARVE10 = { x: 664, y: 487, k: .86, up: -184, way: 190, bench: 655 };
// The wood it is carved from: the same pale new oak as on page 11.
const NEW_OAK10 = '#f0d6a0';
// Its sixteen gaps, numbered round the rim. The first ten are cut already.
// Then he cuts these, and misses one out without noticing: number 13.
const CUTS10 = [10, 11, 12, 14, 15], MISSED10 = 13;
const gapDeg10 = i => (i + .5) * 22.5;

// The wood still to come out of gap i: it covers the gap and half of the
// tooth on either side, so that the teeth in it can't be seen yet, only
// pencilled on. Drawn in the great cog's own units, R 164.
function uncut10(i) {
  const R = 164, a = 11.25 * Math.PI / 180, q = R + 33, p = (r, t) => `${f(Math.cos(t) * r)} ${f(Math.sin(t) * r)}`;
  const wood = pth(`M${p(R - 5, -a - .006)} L${p(q, -a - .006)} A${q} ${q} 0 0 1 ${p(q, a + .006)} L${p(R - 5, a + .006)} A${R - 5} ${R - 5} 0 0 0 ${p(R - 5, -a - .006)}Z`, NEW_OAK10, 0, 'none') + pth(`M${p(q, -a - .012)} A${q} ${q} 0 0 1 ${p(q, a + .012)}`, 'none', 3, INK);
  // the pencil lines: the sides of the two teeth, and how deep to cut
  const side = k => g(`rotate(${k * 11.25})`, pth(`M${R + 29} ${-k * 13} L${R} ${-k * 17}`, 'none', 2, '#8a6a4a', { 'stroke-dasharray': '6 5' }));
  return `<g transform="rotate(${f(gapDeg10(i))})"><g class="uncutN10" data-gap="${i}">${wood}${side(-1)}${side(1)}${pth(`M${p(R + 1, -.09)} A${R} ${R} 0 0 1 ${p(R + 1, .09)}`, 'none', 2, '#8a6a4a', { 'stroke-dasharray': '6 5' })}</g></g>`;
}
// The piece that comes out of a gap: a fat little wedge, its middle at 0,0.
function waste10(k = 1) {
  return g(`scale(${k})`, pth('M-15 -24 Q-19 0 -15 24 L15 14 Q12 0 15 -14Z', NEW_OAK10, 2.6) + pth('M-9 -12 L8 -7 M-11 3 L10 2 M-9 14 L6 9', 'none', 1.5, 'rgba(90,50,20,.55)'));
}

// A place in the picture, measured from somebody's feet, in their own units,
// when they are drawn k times as big and leaning over by so many degrees.
function leanTo10(dx, dy, lean, k) {
  const a = -lean * Math.PI / 180;
  return [(dx * Math.cos(a) - dy * Math.sin(a)) / k, (dx * Math.sin(a) + dy * Math.cos(a)) / k];
}

/* ---------- the prince, with his cape off and his sleeves up ---------- */
const PRINCE_CARVER10 = Object.assign({}, PRINCE, {
  rolled: true, back: null,
  front: G => {
    const bw = G.hipW * 1.3, bottom = G.waistY + G.H * .2;
    let s = pth(`M${f(-bw)} ${f(bottom)} Q0 ${f(bottom + G.H * .015)} ${f(bw)} ${f(bottom)}`, 'none', 4, GOLD);
    return s + rct(-G.tw * 1.12, G.waistY - G.H * .022, G.tw * 2.24, G.H * .036, GOLD, 1.6) + rct(-G.H * .022, G.waistY - G.H * .03, G.H * .044, G.H * .052, '#f3d34a', 1.4, INK, { rx: 2 });
  },
  // the tip of his tongue, when he is working very carefully
  more: (cx, cy, r, e) => e && e.tongue ? pth(`M${f(cx + r * .1)} ${f(cy + r * .47)} q${f(r * .03)} ${f(r * .2)} ${f(r * .13)} ${f(r * .16)} q${f(r * .09)} ${f(-r * .05)} ${f(r * .03)} ${f(-r * .21)}Z`, '#e07a78', 1.1) : ''
});
// His cape, hanging from a peg by its collar.
function capeOnPeg10() {
  let s = pth('M-26 8 C-34 90 -62 210 -70 316 Q-46 334 -24 318 Q0 336 26 318 Q48 332 66 314 C58 200 34 90 26 8Z', '#a3243a', 2.6);
  s += pth('M-69 306 Q-46 326 -24 309 Q0 327 26 309 Q48 323 65 304', 'none', 5, GOLD) + pth('M-10 30 Q-24 170 -30 306 M8 30 Q10 180 22 306 M20 40 Q38 170 46 300', 'none', 1.8, '#7a1a2a');
  s += pth('M-30 2 Q0 26 30 2 L26 24 Q0 42 -26 24Z', '#b93049', 2.4) + circ(-20, 15, 5.5, GOLD, 1.6) + circ(20, 15, 5.5, GOLD, 1.6);
  return s + pth('M-6 8 Q0 -12 6 8', 'none', 2.4, INK) + limb('M0 -6 L-3 4', 9, '#b0844f');
}
// Four knuckles, to show that a hand is closed round something.
function knuckles10(x, y, rot) {
  return g(`translate(${f(x)},${f(y)}) rotate(${f(rot)})`, pth('M-9 -13 q4 9 1 17 M-1 -15 q4 9 1 18 M7 -13 q4 8 1 15', 'none', 1.8, 'rgba(110,60,30,.75)'));
}

// The prince at the bench. how: 0 for the mallet up, 1 for half-way down,
// 2 for the blow, when the chisel goes right into the wood.
function princeCarving10(how) {
  const { x: cx, y: cy, k, way } = CARVE10, px = 226, py = 794, pk = 2.36, a = way * Math.PI / 180, lean = 5;
  // from the picture's measurements to his own, when he is leaning over
  const loc = (X, Y) => leanTo10(X - px, Y - py, lean, pk), deep = how === 2 ? 168 * k : 198 * k, long = 1.75;
  // the chisel: its point at the rim, and its blunt end 82 units further out
  const tip = [cx + Math.cos(a) * deep, cy + Math.sin(a) * deep], ux = -Math.cos(a), uy = -Math.sin(a);
  const butt = [tip[0] - ux * 82 * long, tip[1] - uy * 82 * long], grip = [butt[0] + ux * 21 * long, butt[1] + uy * 21 * long];
  // the mallet: its handle square to the chisel when it lands
  const big = 1.55, turn = [-122, -98, -80][how], t = turn * Math.PI / 180;
  const head = [[118, 306], [226, 376], [butt[0] - 17 * big, butt[1] - 4]][how], hand = [head[0] - Math.cos(t) * 70 * big, head[1] - Math.sin(t) * 70 * big];
  EXTRA_POSES['chiselN10' + how] = () => [loc(360, 506), loc(grip[0], grip[1])];
  EXTRA_POSES['malletN10' + how] = () => [loc([104, 132, 158][how], [486, 500, 506][how]), loc(hand[0], hand[1])];
  let s = ell(px, py + 1, 104, 11, 'rgba(50,30,10,.3)', 0, 'none');
  s += g(`translate(${px},${py}) rotate(${lean}) scale(${pk})`, fineLines(person(PRINCE_CARVER10, {
    arms: { L: 'malletN10' + how, R: 'chiselN10' + how },
    held: { L: g(`scale(${f(big / pk * 100) / 100})`, mallet(0, 0, turn - lean).replace('translate(0,0) ', '').replace(/^<g transform="rotate\((.*?)\)">/, '<g transform="rotate($1) translate(-11,0)">')), R: g(`scale(${f(long / pk * 1000) / 1000}) rotate(${way - 180 - lean})`, chisel(-21, 0, 0)) },
    face: how === 2 ? { eyes: 'closed', brows: 'shock', mouth: 'grin' } : { eyes: 'open', look: 1, lookDown: true, brows: 'normal', mouth: 'smile', tongue: true }, tilt: 5
  }), .66));
  return s + knuckles10(grip[0], grip[1], 8) + knuckles10(hand[0], hand[1], turn + 90);
}
// The prince holding the cog up. look: 'proud', 'oops' or 'joy'.
const HOLD10 = { x: 418, hands: [[152, 186], [112, 186]] };
function princeHolding10(look) {
  const px = HOLD10.x, py = 794, pk = 2.36, { x: cx, y: cy, up } = CARVE10;
  const P = HOLD10.hands.map(([d, r]) => [cx + Math.cos(d * Math.PI / 180) * r, cy + up + Math.sin(d * Math.PI / 180) * r]), loc = (X, Y) => [(X - px) / pk, (Y - py) / pk];
  EXTRA_POSES.liftLN10 = () => [loc(400, 462), loc(P[0][0], P[0][1])];
  EXTRA_POSES.liftRN10 = () => [loc(530, 500), loc(P[1][0], P[1][1])];
  const face = { proud: { eyes: 'closed', brows: 'shock', mouth: 'grin' }, oops: { eyes: 'open', look: 1, brows: 'shock', mouth: 'O' }, joy: { eyes: 'open', look: 1, brows: 'normal', mouth: 'grin' } }[look];
  return ell(px, py + 1, 104, 11, 'rgba(50,30,10,.3)', 0, 'none') + g(`translate(${px},${py}) scale(${pk})`, fineLines(person(PRINCE_CARVER10, { arms: { L: 'liftLN10', R: 'liftRN10' }, face, tilt: look === 'proud' ? -6 : 4 }), .66));
}

/* ---------- the four who are watching, behind the bench ---------- */
// A little sawdust that has settled on a nose, and on the cheek beside it.
const dusty10 = sp => Object.assign({}, sp, { more: (cx, cy, r, e) => (sp.more ? sp.more(cx, cy, r, e) : '') + pth(`M${f(cx - r * .17)} ${f(cy + r * .2)} Q${f(cx - r * .13)} ${f(cy + r * .03)} ${f(cx + r * .02)} ${f(cy + r * .04)} Q${f(cx + r * .19)} ${f(cy + r * .05)} ${f(cx + r * .2)} ${f(cy + r * .21)} Q${f(cx)} ${f(cy + r * .29)} ${f(cx - r * .17)} ${f(cy + r * .2)}Z`, '#f3dca2', 1, '#a8834a') + [[-.34, .2], [.36, .14], [-.28, .34], [.3, .32], [.1, -.14]].map(([x, y]) => circ(cx + x * r, cy + y * r, r * .035, '#f3dca2', .6, '#a8834a')).join('') });
// Who they are, where their feet would be if the bench weren't in the way,
// how big, and how far they lean in.
const WATCHERS10 = [
  ['big', CUTTER_BIG, 1002, 806, 2.04, -5], ['king', dusty10(KING), 1140, 822, 1.84, -5],
  ['young', CUTTER_YOUNG, 914, 816, 1.78, -5], ['princess', dusty10(PRINCESS), 1062, 866, 1.84, -5]
];
// mood: 'watch', 'point' (at the lump he has missed) or 'joy'.
function watcher10([who, sp, x, y, k, lean], mood) {
  const loc = (X, Y) => leanTo10(X - x, Y - y, lean, k);
  const B = CARVE10.bench - 2;
  // both hands on the edge of the bench, or one of them pointing
  const pose = (name, e, h) => { EXTRA_POSES[name] = () => [loc(e[0], e[1]), loc(h[0], h[1])]; return name; };
  let arms, finger = '';
  const pointAt = (e, h) => { const d = Math.atan2(CARVE10.y + CARVE10.up - 108 - h[1], CARVE10.x + 128 - h[0]), w = sp.H * .024 * k; finger = limb(`M${f(h[0])} ${f(h[1])} L${f(h[0] + Math.cos(d) * w * 5)} ${f(h[1] + Math.sin(d) * w * 5)}`, w * 1.5, sp.skin); return pose('pointN10' + who, e, h); };
  if (who === 'big') arms = mood === 'point' ? { L: pointAt([890, 392], [884, 280]), R: 'down' } : mood === 'joy' ? { L: 'up', R: 'down' } : { L: 'down', R: 'down' };
  if (who === 'king') arms = mood === 'joy' ? { L: 'clap', R: 'clap' } : mood === 'point' ? { L: 'heart', R: 'down' } : { L: 'heart', R: 'down' };
  if (who === 'young') arms = { L: pose('benchLN10', [862, 590], [888, B - 8]), R: pose('benchRN10', [982, 590], [952, B - 8]) };
  if (who === 'young' && mood === 'point') arms.L = pointAt([838, 556], [846, 462]);
  if (who === 'princess') arms = { L: pose('edgeLN10', [1010, 618], [1034, B - 8]), R: pose('edgeRN10', [1118, 618], [1096, B - 8]) };
  if (who === 'princess' && mood === 'point') arms.L = pointAt([968, 540], [974, 446]);
  if (mood === 'joy' && (who === 'young' || who === 'princess')) arms = { L: 'clap', R: 'clap' };
  const face = mood === 'joy' ? { eyes: 'closed', brows: 'normal', mouth: 'grin' } : mood === 'point' ? { eyes: 'open', look: -1, brows: 'shock', mouth: 'O' } : { eyes: 'open', look: -1, brows: who === 'big' || who === 'king' ? 'shock' : 'normal', mouth: who === 'king' ? 'small' : 'smile' };
  const SNEEZE = { eyes: 'closed', brows: 'worried', mouth: 'O' };
  const one = person(sp, Object.assign({ arms, face }, who === 'princess' || who === 'king' ? { altFace: SNEEZE } : {}));
  return g(`translate(${x},${y}) rotate(${lean}) scale(${k})`, fineLines(one, .72)) + finger;
}

/* ---------- page 10 ---------- */
// One pattern of things for each moment, shown by classes on the page:
//   carving (no class), liftedN10 (the cog is up), provedN10 (and something is
//   wrong with it: they point), doneN10 (and it is finished: they clap).
function p4Page10N10() {
  const C = CARVE10, B = C.bench;
  let s = middaySky('skyP4N10', 560);
  s += cloud(520, 116, 92) + cloud(900, 92, 84);
  s += bareMountain(900, 560, 1100, 400, { track: false });
  s += pth('M340 566 C560 548 780 556 960 540 C1060 532 1140 534 1210 530 L1210 810 L340 810Z', '#cdb483', 2.4, '#9a7f4e');
  for (const [x, y, w] of [[450, 592, 11], [548, 576, 9], [520, 626, 13], [830, 572, 10], [424, 640, 12]]) s += stump(x, y, w);
  s += pth('M340 690 C560 676 900 690 1210 676 L1210 810 L340 810Z', '#dcc797', 0, 'none');
  // ---- the side of the saw shed, and its floor of trodden sawdust ----
  s += rct(-10, 0, 386, 700, '#7d5a3c', 0, 'none');
  for (let x = 34; x < 360; x += 47) s += ln(x, 50, x, 694, '#6a4a30', 2.2);
  s += pth('M-10 694 L1210 694 L1210 810 L-10 810Z', '#dcc797', 2.2, '#a98c58');
  s += pth('M20 742 q40 -7 80 0 M300 720 q40 -6 70 1 M150 778 q34 -5 60 0 M340 788 q30 -5 50 0', 'none', 2, '#b89c66');
  s += timber(352, 46, 32, 652, '#8f6c46') + pth('M384 168 L462 50 L494 50 L384 212Z', '#84623e', 2.4);
  s += timber(-10, 0, 1220, 50, '#8a6844');
  // a shelf, with his rule and his glue pot on it, and the robin
  s += rct(214, 176, 132, 12, '#a67c4e', 2.4) + pth('M232 188 v22 l20 -22 M330 188 v22 l-20 -22', 'none', 4, '#6f5336');
  s += pth('M306 176 v-26 h28 v26Z', '#6d777e', 2.2) + ell(320, 150, 14, 4, '#e0b878', 1.8) + ln(324, 150, 334, 124, '#b0844f', 5);
  // his cape on its peg, and the broken cog, to copy from
  s += g('translate(88,112)', capeOnPeg10());
  s += ell(92, 740, 104, 10, 'rgba(50,30,10,.3)', 0, 'none') + g('translate(84,628) rotate(-62) scale(.56)', fineLines(greatCog4(164, { gone: [0, 1, 15] }), 1.2));
  // the light round the finished cog, behind everybody
  s += `<g class="glowN10">${circ(C.x, C.y + C.up, 340, 'url(#sunGlow)', 0, 'none')}</g>`;
  // ---- the four who are watching ----
  s += `<clipPath id="overBenchN10"><rect x="300" y="40" width="910" height="${B - 30}"/></clipPath><g clip-path="url(#overBenchN10)">`;
  for (const w of WATCHERS10) {
    const two = w[0] === 'king' || w[0] === 'princess', tap = two ? ` data-tap="sneezeN10" data-px="${w[2]}" data-py="${w[0] === 'king' ? 200 : 420}"` : '';
    s += `<g class="bobN10"${tap}><g class="watchN10">${watcher10(w, 'watch')}</g><g class="pointN10">${watcher10(w, 'point')}</g><g class="joyN10"><g class="hopN10">${watcher10(w, 'joy')}</g></g></g>`;
  }
  s += '</g>';
  // ---- the bench: one great squared timber, lying on the ground ----
  s += ell(840, 776, 400, 12, 'rgba(70,50,20,.3)', 0, 'none');
  s += rct(458, B + 12, 770, 108, '#b98d58', 2.8) + rct(458, B, 770, 15, '#d9b27a', 2.6);
  s += pth(`M500 ${B + 36} q160 -8 320 2 t360 0 M560 ${B + 62} q140 7 300 -2 t330 4 M478 ${B + 88} q90 -6 210 2 M800 ${B + 96} q150 -8 380 0`, 'none', 1.8, '#8a6236') + pth(`M760 ${B + 50} q20 -12 42 0 q-20 12 -42 0Z`, 'none', 1.8, '#8a6236');
  // ---- holding it up: the prince behind it ----
  for (const look of ['proud', 'oops', 'joy']) s += `<g class="${look}N10">${princeHolding10(look)}</g>`;
  // the tools, put down on the ground while he does
  s += `<g class="toolsN10">${ell(108, 770, 84, 6, 'rgba(50,30,10,.25)', 0, 'none')}${g('translate(34,764) scale(1.55)', mallet(0, 0, -5))}${g('translate(196,786) scale(1.55)', chisel(0, 0, -4))}</g>`;
  // ---- the cog ----
  s += `<g data-tap="chipN10" data-px="${C.x}" data-py="230">${circ(C.x, C.y, 210, 'transparent', 0, 'none')}${rct(150, 220, 340, 560, 'transparent', 0, 'none')}`;
  s += `<g transform="translate(${C.x},${C.y})"><g class="liftN10"><g class="turnN10" style="transform:rotate(${f(C.way - gapDeg10(CUTS10[0]))}deg)">${g(`scale(${C.k})`, fineLines(greatCog4(164, { col: NEW_OAK10 }).replace('rgba(90,50,20,.16)', 'none'), 1.05) + [10, 11, 12, 13, 14, 15].map(uncut10).join(''))}</g>${g(`scale(${C.k})`, pth(arcBand(164 * .7, 162, -.6, 2.5), 'rgba(90,50,20,.13)', 0, 'none'))}`;
  s += `<g class="ringN10">${circ(128, -108, 50, 'none', 6, '#b5392f', { 'stroke-dasharray': '15 9' })}</g></g></g>`;
  // the two chocks that stop it rolling away
  for (const d of [-1, 1]) s += pth(`M${C.x + d * 160} ${B} L${C.x + d * 54} ${B} Q${C.x + d * 92} ${B - 12} ${C.x + d * 124} ${B - 42}Z`, '#9a6c3e', 2.6);
  // his fingers, round the front of the rim
  s += `<g class="handsN10">${HOLD10.hands.map(([d, r]) => rimFingers4(C.x + Math.cos(d * Math.PI / 180) * r, C.y + C.up + Math.sin(d * Math.PI / 180) * r, C.x, C.y + C.up, PRINCE.skin, 14)).join('')}</g>`;
  // ---- the prince, carving ----
  for (const how of [0, 1, 2]) s += `<g class="carveN10 carve${how}N10">${princeCarving10(how)}</g>`;
  s += '</g>';
  // ---- the heap of shavings: one more handful for every chip ----
  const r = rng(1010);
  // one layer: a mound w wide each way and h high, strewn with curls and bits
  const layer = (x, w, h, n) => {
    const top = u => 802 - h * Math.pow(Math.cos(u * Math.PI / 2), 1.5);
    let t = pth(`M${f(x - w)} 802 C${f(x - w * .55)} ${f(802 - h * .2)} ${f(x - w * .4)} ${f(802 - h)} ${x} ${f(802 - h)} C${f(x + w * .4)} ${f(802 - h)} ${f(x + w * .55)} ${f(802 - h * .2)} ${f(x + w)} 802Z`, '#ecd09a', 2, '#a8834a');
    for (let i = 0; i < n; i++) { const u = (i + r()) / n * 1.5 - .75; t += shaving(x + u * w - 10, top(u) + 2 + r() * h * .62, 1.2 + r() * .7, r() * 360); }
    for (let i = 0; i < 2; i++) { const u = r() * 1.1 - .55; t += g(`translate(${f(x + u * w)},${f(top(u) + h * .25)}) rotate(${f(r() * 180)})`, waste10(.8)); }
    return t;
  };
  s += layer(478, 96, 40, 7);
  for (let n = 0; n < 6; n++) s += `<g class="heapN10" data-heap="${n}">${layer(478 + (n % 2 ? 8 : -6), 112 + n * 12, 54 + n * 13, 9 + n)}</g>`;
  // the piece that flies off: on to the heap, or (once) right over to the king
  const a = C.way * Math.PI / 180, wx = C.x + Math.cos(a) * 182 * C.k, wy = C.y + Math.sin(a) * 182 * C.k;
  s += `<g transform="translate(${f(wx)},${f(wy)})"><g class="flyN10">${g(`rotate(${C.way - 180})`, waste10(1))}</g><g class="tingN10">${g(`rotate(${C.way - 180})`, waste10(1))}</g></g>`;
  for (const [x, y, k, d] of [[500, 130, 13, 0], [858, 120, 15, .5], [872, 400, 11, 1], [560, 90, 10, 1.4]]) s += `<g class="starN10">${star4(x, y, k, '#fffbea', { class: 'twink4', style: `animation-delay:${d}s` })}</g>`;
  return s;
}

/* ---------- the taps ----------
   Each tap cuts one more gap, and so frees one more tooth. After the fifth he
   thinks it is finished and holds it up, but one gap is still solid wood: a
   great fat tooth where there should be two. They all point. The next tap
   cuts it, and up it goes again, perfect. The tap after that starts a new one. */
function turnCog10(pg, deg) {
  // always on round the same way, to the angle asked for
  const el = pg.querySelector('.turnN10'), now = pg._rotN10 ?? CARVE10.way - gapDeg10(CUTS10[0]);
  let to = deg; while (to > now + .01) to -= 360;
  pg._rotN10 = to; el.style.transform = `rotate(${f(to)}deg)`;
}
function chipOut10(c, gap, n) {
  // one blow of the mallet: 0 half-way, 60 ms the blow, then up again
  const pg = c.pg, set = k => { pg.classList.remove('swing1N10', 'swing2N10'); if (k) pg.classList.add(`swing${k}N10`); };
  set(1);
  c.later(() => {
    set(2);
    pg.querySelector(`.uncutN10[data-gap="${gap}"]`).classList.add('cutN10');
    c.once(pg.querySelector(n === 2 ? '.tingN10' : '.flyN10'), 'goN10', n === 2 ? 1500 : 900);
    c.sparks(496, 440, 10, ['#f1d9a6', '#e3c08a', '#fbf3dc'], 120, 1.4);
    c.pop(404, 306, 'chip!', 46);
    c.once(pg, 'bobbingN10', 400);
  }, 70);
  c.later(() => { const h = pg.querySelector(`.heapN10[data-heap="${n}"]`); if (h) h.classList.add('inN10'); }, 620);
  c.later(() => set(0), 300);
  if (n === 2) c.later(() => { c.pop(1120, 190, 'ting!', 42); c.once(pg, 'tingingN10', 700); }, 690);
}
function tapChipN10(c) {
  const pg = c.pg;
  // a finger quicker than the prince: remember one tap, and do it next
  if (pg._busyN10) { pg._moreN10 = pg._busyN10 === 'chip'; return; }
  const n = pg._stepN10 || 0;
  const free = ms => c.later(() => { pg._busyN10 = ''; if (pg._moreN10) { pg._moreN10 = false; tapChipN10(c); } }, ms);
  pg._busyN10 = 'chip';
  if (n < CUTS10.length) {
    pg._stepN10 = n + 1;
    chipOut10(c, CUTS10[n], n);
    if (n < CUTS10.length - 1) { c.later(() => turnCog10(pg, CARVE10.way - gapDeg10(CUTS10[n + 1])), 420); free(780); return; }
    // the last one, he thinks: up it goes, and then they all see it
    pg._busyN10 = 'show';
    c.later(() => { pg.classList.add('liftedN10'); turnCog10(pg, -40 - gapDeg10(MISSED10)); c.pop(400, 190, 'ta-da!', 54, 300); }, 950);
    c.later(() => { pg.classList.add('provedN10'); c.pop(1000, 150, 'one’s missing!', 44); }, 2500);
    c.later(() => c.pop(420, 190, 'oh!', 46), 3300);
    free(3500);
    return;
  }
  pg._busyN10 = 'show';
  if (n === CUTS10.length) {
    // down again, and one more chip
    pg._stepN10 = n + 1;
    pg.classList.remove('liftedN10', 'provedN10');
    turnCog10(pg, CARVE10.way - gapDeg10(MISSED10));
    c.later(() => chipOut10(c, MISSED10, 5), 650);
    c.later(() => { pg.classList.add('liftedN10', 'doneN10'); turnCog10(pg, -90); }, 1500);
    c.later(() => {
      c.sparks(CARVE10.x, CARVE10.y + CARVE10.up, 26, ['#fff4c0', '#f0d47a', '#ffffff'], 250, 3);
      c.pop(CARVE10.x + 20, 110, 'hooray!', 54);
    }, 2150);
    free(3200);
    return;
  }
  // and now another one
  pg._stepN10 = 0;
  pg.classList.remove('liftedN10', 'doneN10');
  turnCog10(pg, CARVE10.way - gapDeg10(CUTS10[0]));
  c.later(() => pg.querySelectorAll('.cutN10').forEach(e => e.classList.remove('cutN10')), 300);
  pg.querySelectorAll('.heapN10').forEach(e => e.classList.remove('inN10'));
  c.pop(430, 200, 'another!', 44, 200);
  free(900);
}
// The king and the princess, with sawdust up their noses.
function tapSneezeN10(c) {
  const el = c.el, king = el.dataset.px > 1100, x = king ? 1104 : 1016, y = king ? 322 : 500;
  if (el._sneezing) return;
  el._sneezing = true; setTimeout(() => { el._sneezing = false; }, 1500);
  c.pop(king ? 930 : x - 20, king ? 170 : y - 130, 'ah… ah…', 32);
  c.later(() => {
    c.once(el, 'sneezingN10', 650);
    c.pop(king ? 1064 : x - 30, king ? 156 : y - 70, king ? 'ATCHOO!' : 'tchoo!', king ? 52 : 40);
    c.sparks(x, y, 18, ['#f3dca2', '#ecd09a', '#fbf3dc'], 130, 2);
  }, 700);
}

/* ---------- beside the words: what makes a good tooth ----------
   Two pairs of cogs. In the top pair every tooth is the same and the gaps
   are the same, so each tooth drops into the next gap, and round they go. In
   the bottom pair one tooth is too fat to go into a gap, so there it jams.
   One cog of ten teeth, as one piece of wood: P is how far out it meets the
   other; fat: the tooth that is too wide, painted red. */
function gear10(P, fat = -1, col = WOOD) {
  const N = 10, p = (r, a) => `${f(Math.cos(a) * r)} ${f(Math.sin(a) * r)}`, lo = P - 11, hi = P + 9;
  let d = '', red = '';
  for (let i = 0; i < N; i++) {
    const m = i / N * Math.PI * 2, k = i === fat ? 1.85 : 1, w0 = .185 * k, w1 = .098 * k * (i === fat ? 1.15 : 1);
    const t = `${p(lo, m - w0)} L${p(hi, m - w1)} A${hi} ${hi} 0 0 1 ${p(hi, m + w1)} L${p(lo, m + w0)}`;
    d += `${i ? ' A' + lo + ' ' + lo + ' 0 0 1 ' : 'M'}${t}`;
    if (i === fat) red = pth('M' + t, '#d9695c', 2.4, SEPIA);
  }
  d += ` A${lo} ${lo} 0 0 1 ${p(lo, -.185 * (fat === 0 ? 1.85 : 1))}Z`;
  let s = pth(d, col, 2.4, SEPIA) + red + hatchFill(arcBand(P * .3, P - 12, -.6, 2.5), 'hatch', .6) + circ(0, 0, P * .6, 'none', 1.3, SEPIA);
  for (let i = 0; i < 4; i++) s += g(`rotate(${i * 90 + 45})`, ln(P * .28, 0, P * .6, 0, SEPIA, 1.3));
  return s + circ(0, 0, P * .28, col, 1.8, SEPIA) + rct(-P * .11, -P * .11, P * .22, P * .22, '#3a2617', 0, 'none');
}
// Where the two bottom cogs stick, in degrees: the fat tooth of the left one
// against a tooth of the right one.
const JAM10 = { left: -38, right: -16 };
function p4Vig10N10() {
  const P = 68, x1 = 116, x2 = x1 + P * 2 + 1, ya = 168, yb = 362, mid = (x1 + x2) / 2;
  let s = vigSheet('What Makes a Good Tooth', 4110, 32);
  const pair = (y, a, b, k, fat) => `<g transform="translate(${x1},${y})"><g class="${k}LN10">${g(`rotate(${a})`, gear10(P, fat))}</g></g><g transform="translate(${x2},${y})"><g class="${k}RN10">${g(`rotate(${b})`, gear10(P, -1, '#c49a62'))}</g></g>`;
  const mark = (y, ok) => circ(388, y, 21, '#fffaf0', 3, ok ? '#4f7d3a' : '#b5392f') + pth(ok ? `M378 ${y + 1} l8 9 l13 -19` : `M380 ${y - 8} l16 16 M396 ${y - 8} l-16 16`, 'none', 5.5, ok ? '#4f7d3a' : '#b5392f');
  s += `<g data-tap="meshN10" data-px="300" data-py="260">${rct(24, 78, 552, 380, 'transparent', 0, 'none')}`;
  s += pair(ya, 0, 18, 'good', -1) + turnArrow4(x1, ya, 88, -172, -130, 5) + turnArrow4(x2, ya, 88, -8, -50, 5);
  s += mark(ya - 44, true) + note(418, ya - 35, 'all the same:', 27) + note(368, ya + 12, 'each tooth fits', 26) + note(368, ya + 44, 'the next gap', 26);
  s += ln(44, 264, 556, 264, SEPIA, 1.4, { 'stroke-dasharray': '7 7', opacity: .55 });
  s += `<g class="jamN10">${pair(yb, JAM10.left, JAM10.right, 'bad', 0)}</g>`;
  s += `<g class="burstN10">${[-122, -90, -58].map(d => { const q = d * Math.PI / 180, bx = mid, by = yb - 36; return ln(bx + Math.cos(q) * 22, by + Math.sin(q) * 22, bx + Math.cos(q) * 40, by + Math.sin(q) * 40, '#b5392f', 5); }).join('')}</g>`;
  s += mark(yb - 44, false) + note(418, yb - 35, 'one too fat:', 27) + note(368, yb + 12, 'it won’t go in,', 26) + note(368, yb + 44, 'and it all jams', 26);
  return s + '</g>';
}
// Both pairs turn. The top one goes right round; the bottom one is wound
// back a little, comes round again, and sticks in the very same place.
function tapMeshN10(c) {
  if (c.el._turning) return;
  c.el._turning = true; setTimeout(() => { c.el._turning = false; }, 4300);
  c.once(c.el, 'meshingN10', 4250);
  c.pop(184, 480, 'clonk!', 36, 3150);
}
