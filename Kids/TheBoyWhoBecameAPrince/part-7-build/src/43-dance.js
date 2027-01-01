/* =====================================================================
   PART SEVEN, new pages (30 December 2026): the wedding dance, pages 9
   and 10. The same top meadow and the same clothes as the wedding (page
   29-wedding.js), now that evening has come: lanterns strung between the
   firs, the first stars out, and the cake on its table.
   ===================================================================== */

/* ---------- the meadow by lantern light, for both pages ---------- */

// Evening on something drawn for the day, a little (people, near the
// lanterns) or a lot (the forest and the peak).
const eveDance7 = (svg, k = .13) => shade6(svg, '#3b2f6e', k, 1 - k * .35);

// A little lantern of coloured glass hanging from a string at (0, 0), in
// its own pool of light.
function lanternDance7(col, k = 1) {
  return g(`scale(${k})`, circ(0, 30, 62, 'url(#glowWarm)', 0, 'none', { opacity: .75 }) + ln(0, -2, 0, 9, INK, 2.4) +
    pth('M-13 18 L-8 9 L8 9 L13 18Z', '#4a4440', 1.8, INK) + pth('M-14 18 C-20 30 -18 42 -11 50 L11 50 C18 42 20 30 14 18Z', col, 2, INK) +
    pth('M0 46 C-7 40 -4 32 0 25 C4 32 7 40 0 46Z', '#fff6c8', 0, 'none') + pth('M-6 19 C-10 30 -9 42 -5 49 M6 19 C10 30 9 42 5 49', 'none', 1.2, 'rgba(60,36,16,.6)') + rct(-12, 50, 24, 6, '#4a4440', 1.8, INK, { rx: 2 }));
}
// A string of lanterns hung between two trees, sagging in the middle.
function lanternStringDance7(x0, y0, x1, y1, sag, n, k = 1) {
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 + sag * 2, cols = ['#ffcb52', '#e8604a', '#ffd97a', '#7fb0e8', '#ffb84a', '#a6cf6a'];
  let s = pth(`M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}`, 'none', 3, '#2a2030');
  for (let i = 1; i <= n; i++) {
    const t = i / (n + 1), u = 1 - t, x = u * u * x0 + 2 * u * t * cx + t * t * x1, y = u * u * y0 + 2 * u * t * cy + t * t * y1;
    s += g(`translate(${f(x)},${f(y)})`, lanternDance7(cols[i % 6], k));
  }
  return s;
}
// The meadow in the evening, and everything that stands behind the dancers.
function meadowDance7(seed) {
  let s = `<linearGradient id="skyDance7" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#25305f"/><stop offset=".36" stop-color="#5f5a92"/><stop offset=".58" stop-color="#c98a90"/><stop offset=".72" stop-color="#f3bd8a"/></linearGradient>`;
  s += rct(-10, -10, 1220, 820, 'url(#skyDance7)', 0, 'none');
  const r = rng(seed);
  for (let i = 0; i < 34; i++) { const x = r() * 1200, y = 10 + r() * 230; s += i % 6 ? circ(x, y, 1.3 + r() * 1.2, '#fff6dc', 0, 'none') : star4(x, y, 6, '#fff6dc', { 'stroke-width': 0 }); }
  s += eveDance7(peak7(610, 540, 720, 450, false), .3);
  s += eveDance7(firStand7(-20, 1220, 536, 130, 7401, 2), .34);
  s += eveDance7(firStand7(-60, 230, 590, 390, 7402) + firStand7(990, 1260, 590, 390, 7403), .28);
  s += pth('M-10 552 C300 526 500 532 600 530 C760 528 950 534 1210 552 L1210 810 L-10 810Z', '#7f9e62', 2.4, '#4d6240');
  // the lantern light on the grass
  s += `<radialGradient id="floorDance7"><stop offset="0" stop-color="#ffe6a0" stop-opacity=".75"/><stop offset=".6" stop-color="#ffd27a" stop-opacity=".32"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>` + ell(600, 690, 640, 150, 'url(#floorDance7)', 0, 'none');
  s += eveDance7(meadowFlowers7(0, 1200, 552, 610, 46, 40, seed + 1), .16);
  return s;
}
// The strings of lanterns, over everything far off: a small far one and a
// big near one. The robin sits in the middle of the near one, at y 240.
function lightsDance7() {
  return lanternStringDance7(222, 288, 996, 284, 44, 8, .5) + lanternStringDance7(92, 178, 1088, 190, 58, 10, .95);
}

// A fiddle, its body's middle at (0, 0), its neck pointing up; about 100
// from its tail to its scroll at k = 1. Detail for the big one.
function fiddleDance7(k = 1, detail = false) {
  const sw = Math.max(1.4, 1.5 * Math.min(1.7, k)), W = '#b5622a';
  const S = v => f(v * k);
  let s = '';
  // the scroll and its pegs
  s += pth(`M${S(-3)} ${S(-62)} L${S(-3.4)} ${S(-72)} C${S(-8)} ${S(-78)} ${S(-2)} ${S(-85)} ${S(3)} ${S(-80)} C${S(6)} ${S(-76)} ${S(3)} ${S(-73)} ${S(3)} ${S(-62)}Z`, '#8a4a20', sw, INK);
  for (const [x, y] of [[-1, -64], [1, -66.5], [-1, -69], [1, -71.5]]) s += ln(S(x * 3), S(y), S(x * 9), S(y - .6), '#2a1e14', sw * 1.5) + circ(S(x * 9.6), S(y - .6), 1.7 * k, '#2a1e14', 0, 'none');
  // the box
  s += pth(`M0 ${S(-26)} C${S(16)} ${S(-28)} ${S(19)} ${S(-14)} ${S(14)} ${S(-7)} C${S(9)} ${S(-3)} ${S(9)} ${S(4)} ${S(15)} ${S(8)} C${S(25)} ${S(20)} ${S(17)} ${S(34)} 0 ${S(33)} C${S(-17)} ${S(34)} ${S(-25)} ${S(20)} ${S(-15)} ${S(8)} C${S(-9)} ${S(4)} ${S(-9)} ${S(-3)} ${S(-14)} ${S(-7)} C${S(-19)} ${S(-14)} ${S(-16)} ${S(-28)} 0 ${S(-26)}Z`, W, sw * 1.3, INK);
  if (detail) s += pth(`M${S(-11)} ${S(-20)} C${S(-16)} ${S(-12)} ${S(-7)} ${S(-8)} ${S(-7)} ${S(0)} M${S(-15)} ${S(14)} C${S(-19)} ${S(22)} ${S(-14)} ${S(29)} ${S(-6)} ${S(29)}`, 'none', 1.6 * k, 'rgba(255,214,150,.45)');
  // the two curly sound holes
  for (const d of [-1, 1]) s += pth(`M${S(d * 5.4)} ${S(-3)} C${S(d * 3.4)} ${S(1)} ${S(d * 8.6)} ${S(7)} ${S(d * 7)} ${S(12)}`, 'none', 1.3 * k, '#2a1408') + circ(S(d * 5), S(-3), 1.1 * k, '#2a1408', 0, 'none') + circ(S(d * 7.6), S(12), 1.2 * k, '#2a1408', 0, 'none');
  // the black fingerboard and the tailpiece, the strings, and the bridge
  s += pth(`M${S(-2.6)} ${S(-62)} L${S(2.6)} ${S(-62)} L${S(3.6)} ${S(-9)} L${S(-3.6)} ${S(-9)}Z`, '#2a1e18', sw * .8, INK) + pth(`M${S(-3.4)} ${S(15)} L${S(3.4)} ${S(15)} L${S(1.6)} ${S(31)} L${S(-1.6)} ${S(31)}Z`, '#2a1e18', sw * .8, INK);
  let st = '';
  for (const x of (detail ? [-1.8, -.6, .6, 1.8] : [-1, 1])) st += `M${S(x * .9)} ${S(-62)} L${S(x * 1.3)} ${S(4)} L${S(x * 1.2)} ${S(16)}`;
  s += pth(st, 'none', detail ? .42 * k : 1, '#f4ecd6');
  return s + pth(`M${S(-5)} ${S(5)} L${S(-4)} ${S(2.6)} L${S(4)} ${S(2.6)} L${S(5)} ${S(5)}Z`, '#ecca86', sw * .7, INK);
}
// The arms of a fiddler: one hand out along the neck, one on the bow.
EXTRA_POSES.neckDance7 = ({ sx, sy, side, H }) => [[sx + side * H * .09, sy + H * .13], [sx + side * H * .19, sy + H * .01]];
EXTRA_POSES.bowDance7 = ({ sx, sy, side, H }) => [[sx + side * H * .12, sy + H * .13], [sx + side * H * .1, sy - H * .02]];
// The thin woodcutter, playing his fiddle, its box against his chest.
function fiddlerDance7() {
  const sp = CUTTER_THIN, n = armAt6(sp, 'neckDance7', -1)[1], b = armAt6(sp, 'bowDance7', 1)[1];
  const cx = 2, cy = n[1] + 22, a = Math.atan2(n[1] - cy, n[0] - cx) * 180 / Math.PI + 90;
  const bow = g(`translate(${f(b[0])},${f(b[1])}) rotate(${f(Math.atan2(cy - 4 - b[1], cx - 26 - b[0]) * 180 / Math.PI)})`, ln(-6, 0, 116, 0, INK, 5) + ln(-6, 0, 116, 0, '#8a4a20', 2.6) + ln(0, 6, 114, 5, '#f6f0e0', 2.4) + rct(0, 0, 9, 7, '#2a1e18', 0, 'none'));
  return person(sp, { arms: { L: 'neckDance7', R: 'bowDance7' }, face: { eyes: 'closed', mouth: 'smile' }, tilt: -10, between: g(`translate(${cx},${f(cy)}) rotate(${f(a)})`, fiddleDance7(1.25)) + `<g class="Dance7-bow">${bow}</g>` }) + buttonhole7(sp, .7, 1);
}

// Someone dancing or watching: feet at (x, y), k their size. o.lean tips
// them over; o.cls is the class of the group round them.
function guestDance7(sp, x, y, k, o = {}, extra = '') {
  return ell(x, y + 3, sp.H * k * .17, 7 * k + 1, 'rgba(40,40,30,.28)', 0, 'none') +
    g(`translate(${x},${y}) scale(${k}) rotate(${o.lean || 0})`, `<g class="${o.cls || 'Dance7-bob'}">${eveDance7(person(sp, o) + extra)}</g>`);
}

/* ---------- page 9: Dance7 ---------- */
// The brothers danced, the robbers danced, and the king danced with a turkey.

const KING_Dance7 = { x: 502, y: 744, k: .97 };
const TURKEY_Dance7 = { x: 752, y: 746, k: 1.32 };

// The king's arm, held out long and level, as one does in a minuet.
EXTRA_POSES.minuetDance7 = ({ sx, sy, side, H }) => [[sx + side * H * .12, sy + H * .125], [sx + side * H * .24, sy + H * .075]];
// Two people arm in arm: each one's inside elbow through the other's.
EXTRA_POSES.linkDance7 = ({ sx, sy, side, H }) => [[sx + side * H * .13, sy + H * .1], [sx + side * H * .04, sy - H * .01]];

// The very large turkey, dressed for a wedding: tail spread, a crimson bow
// at his throat, a wildflower behind his ear, and his far wing lifted
// into the king's hand. Facing right, feet at (0, 0).
// tip: where the wing's end is held.
function turkeyDance7(tip) {
  const T = TURKEY, root = [30, -112];
  // the lifted wing: long feathers, longest at the end
  const dx = tip[0] - root[0], dy = tip[1] - root[1], L = Math.hypot(dx, dy), a = Math.atan2(dy, dx) * 180 / Math.PI;
  let wing = '';
  for (let i = 4; i >= 0; i--) wing += g(`rotate(${9 + i * 13})`, pth(`M0 -8 Q${f(L * .5)} -14 ${f(L * (.98 - i * .09))} 0 Q${f(L * .5)} 13 0 9Z`, i % 2 ? T.body : '#946038', 2) + pth(`M${f(L * (.78 - i * .08))} -5 l3 11`, 'none', 4, T.tip));
  wing += pth(`M-8 -13 Q${f(L * .5)} -20 ${f(L)} -2 Q${f(L * .5)} 14 -4 14Z`, T.dark, 2.2) + pth(`M${f(L * .26)} -9 l3 15 M${f(L * .48)} -10 l3 14 M${f(L * .7)} -8 l2 10`, 'none', 3, T.tip);
  let s = g(`translate(${root[0]},${root[1]}) rotate(${f(a)})`, wing);
  s += turkeyFull({ fan: true, fanS: 1.75, fanY: -112, eyes: 'closed', plump: 1 });
  // the bow, half way up his neck
  s += g('translate(60,-151) rotate(18)', pth('M0 0 L-21 -13 L-20 12Z M0 0 L21 -13 L20 12Z', '#b5243a', 2) + pth('M-2 4 L-9 25 L-1 21 L2 6Z M2 4 L11 23 L3 22Z', '#b5243a', 1.8) + circ(0, 0, 5.4, '#d23a50', 1.8));
  return s + g('translate(61,-205) rotate(-24)', leaf7(13) + wildflower7(3, 17));
}

// A dancer's swirl on the grass: two thin curved lines.
function swirlDance7(x, y, w) {
  return pth(`M${x - w} ${y - 6} Q${x - w * .7} ${y + 12} ${x - w * .1} ${y + 13} M${x + w} ${y - 4} Q${x + w * .8} ${y + 11} ${x + w * .3} ${y + 14}`, 'none', 2.6, 'rgba(255,246,214,.75)', { 'stroke-linecap': 'round' });
}

function pDance7() {
  const K = KING_Dance7, T = TURKEY_Dance7;
  let s = meadowDance7(7901);
  // the arch the wedding was under, and the bride and groom dancing by it
  s += eveDance7(flowerArch7(924, 1070, 600, 388), .16);
  s += guestDance7(PRINCE_CROWNED7, 970, 604, .58, { arms: { L: 'hip', R: 'clasp7' }, face: { eyes: 'open', look: 1, mouth: 'smile' }, lean: -3 });
  s += guestDance7(BRIDE7, 1027, 604, .58, { arms: { L: 'clasp7', R: 'fling' }, face: { eyes: 'closed', mouth: 'smile' }, lean: 3 });
  // the music, on the left
  s += ell(152, 607, 34, 6, 'rgba(40,40,30,.28)', 0, 'none') + g('translate(152,604) scale(.62)', `<g class="Dance7-bob">${eveDance7(fiddlerDance7())}</g>`);
  for (const [x, y, k] of [[206, 402, 1], [232, 372, .8], [250, 412, .7]]) s += g(`translate(${x},${y}) scale(${k})`, ell(0, 0, 7, 5, '#fff3cc', 0, 'none', { transform: 'rotate(-20)' }) + pth('M6 -2 V-26 q8 3 9 13', 'none', 2.4, '#fff3cc'));
  // the queen and the old farmer, taking it gently, his stick and all
  s += guestDance7(QUEEN_OLD7, 398, 612, .62, { arms: { L: 'fling', R: 'clasp7' }, face: old7({ eyes: 'closed', mouth: 'smile' }), lean: 2 });
  s += ell(306, 615, 34, 6, 'rgba(40,40,30,.28)', 0, 'none') + g('translate(306,612) scale(.62)', `<g class="Dance7-bob">${eveDance7(person(FATHER_OLD7, { arms: { L: 'down', R: 'clasp7' }, held: { L: walkingStick7(118) }, face: old7({ eyes: 'open', look: 1, mouth: 'grin' }) }) + buttonhole7(FATHER_OLD7, .6))}</g>`);
  s += lightsDance7();

  // the brothers, arm in arm and going round: tap them for another turn
  s += swirlDance7(180, 748, 120);
  s += `<g data-tap="brothersDance7" data-px="180" data-py="440">${rct(66, 470, 236, 280, 'transparent', 0, 'none')}<g class="Dance7-reel">` +
    guestDance7(SAWYER, 134, 744, .84, { arms: { L: 'up', R: 'linkDance7' }, legs: 'stride', face: { eyes: 'open', look: 1, mouth: 'grin' }, lean: -5 }, buttonhole7(SAWYER, .7)) +
    guestDance7(FARMER, 229, 744, .84, { arms: { L: 'linkDance7', R: 'up' }, legs: 'stride', face: { eyes: 'open', look: -1, mouth: 'grin' }, lean: 5 }, hatPosy7(FARMER, .86, -.84, .7, 40)) + '</g></g>';

  // the robbers' jig: two drawings of each, kicking one way and the other;
  // the tall one's hat is on its own, as it flies off
  const jig = (sp, x, extra, arms) => {
    const pose = legs => eveDance7(person(sp, { arms, legs, face: { eyes: 'open', look: x > 1040 ? -1 : 1, mouth: 'grin' } }));
    return ell(x, 747, sp.H * .16, 7, 'rgba(40,40,30,.28)', 0, 'none') + g(`translate(${x},744) scale(.84)`, `<g class="Dance7-hop"><g class="Dance7-a">${pose('stride')}</g><g class="Dance7-b">${pose('hop')}</g>${extra}</g>`);
  };
  const tr = ROBBER_TALL.headR, hat = `<g class="Dance7-hat">${eveDance7(g(`translate(0,${f(-ROBBER_TALL.H + tr * (1.15 - .62))})`, newFloppyHat7(tr)) + hatPosy7(ROBBER_TALL, .8, -.8, .7, 34))}</g>`;
  s += swirlDance7(1048, 750, 130);
  s += `<g data-tap="robbersDance7" data-px="1050" data-py="440">${rct(910, 462, 270, 290, 'transparent', 0, 'none')}` +
    jig(ROBBER_SHORT7, 980, eveDance7(buttonhole7(ROBBER_SHORT, .7, 1)), { L: 'hip', R: 'up' }) + jig(ROBBER_TALL_BARE, 1114, eveDance7(buttonhole7(ROBBER_TALL, .7, 1)) + hat, { L: 'up', R: 'hip' }) + '</g>';

  // the king and the turkey, very solemn, in the middle of it all
  const hand = armAt6(KING_OLD7, 'minuetDance7', 1)[1], hx = K.x + hand[0] * K.k, hy = K.y + hand[1] * K.k;
  s += ell(K.x, K.y + 4, 84, 11, 'rgba(40,40,30,.32)', 0, 'none') + ell(T.x, T.y + 4, 84, 11, 'rgba(40,40,30,.32)', 0, 'none') + swirlDance7(T.x, T.y + 2, 108);
  s += `<g data-tap="kingDance7" data-px="640" data-py="380">${rct(410, 440, 460, 310, 'transparent', 0, 'none')}`;
  s += g(`translate(${T.x},${T.y}) scale(${-T.k},${T.k})`, `<g class="Dance7-twirl">${eveDance7(turkeyDance7([(T.x - hx) / T.k - 2, (hy - T.y) / T.k + 3]), .08)}</g>`);
  s += g(`translate(${K.x},${K.y}) scale(${K.k})`, `<g class="Dance7-king">${eveDance7(person(KING_OLD7, { arms: { L: 'hip', R: 'minuetDance7' }, face: old7({ eyes: 'closed', brows: 'shock', mouth: 'flat' }) }), .08)}</g>`) + '</g>';
  // Boots, on a stump in front, watching the king's feet, not at all impressed
  s += eveDance7(stump(366, 796, 40) + g('translate(366,762) scale(.92)', bootsCat('sit', { eyes: 'smug', boots: true })), .1);
  s += eveDance7(meadowFlowers7(0, 330, 772, 806, 9, 56, 7911) + meadowFlowers7(850, 1200, 772, 806, 9, 56, 7912), .16);
  return s;
}

// SECOND PICTURE. A fiddle on its side with the bow across its strings, and
// close up, a string caught by the hairs and springing free.
function vDance7() {
  let s = vigSheet('How a Fiddle Sings', 109, 30);
  // the sound, going out from the box
  for (const [r1, o] of [[82, .9], [98, .6], [114, .35]]) s += pth(`M${f(196 - r1 * 1.02)} ${f(196 - r1 * .56)} Q${f(196 - r1 * 1.36)} 196 ${f(196 - r1 * 1.02)} ${f(196 + r1 * .56)}`, 'none', 4, '#c8501e', { opacity: o });
  s += g('translate(206,196) rotate(90)', fiddleDance7(3.4, true));
  // the bow, standing across the strings, between the bridge and the board
  const bx = 222;
  s += pth(`M${bx + 10} 92 Q${bx + 21} 200 ${bx + 9} 304`, 'none', 8, SEPIA) + pth(`M${bx + 10} 92 Q${bx + 21} 200 ${bx + 9} 304`, 'none', 5, '#8a4a20');
  s += ln(bx, 98, bx, 298, SEPIA, 8.4) + ln(bx, 98, bx, 298, '#fbf6e8', 6) + rct(bx - 6, 284, 18, 20, '#2a1e18', 1.8, SEPIA, { rx: 3 }) + pth(`M${bx - 4} 100 L${bx + 12} 88 L${bx + 14} 98Z`, '#8a4a20', 1.8, SEPIA);
  // labels
  s += note(264, 118, 'the bow rubs the strings', 25) + note(296, 270, 'the box makes it loud', 25) + ln(290, 262, 252, 244, SEPIA, 1.6);
  s += pth('M44 318 H556', 'none', 1.4, SEPIA, { 'stroke-dasharray': '3 7' });
  // close up: the hairs grip the string and pull it, then it slips
  const hairs = (x) => { let h = rct(x - 66, 344, 132, 13, '#fbf6e8', 1.8, SEPIA); for (let i = 0; i < 12; i++) h += ln(x - 60 + i * 11, 348 + i % 3 * 3, x - 52 + i * 11, 348 + i % 3 * 3, '#b9a988', 1); return h; };
  const pin = (x, y) => circ(x, y, 4.4, '#8a4a20', 1.6, SEPIA);
  // (the string seen end to end, held at both ends below and above)
  s += pth('M70 412 L142 362 L184 412', 'none', 6, SEPIA) + pth('M70 412 L142 362 L184 412', 'none', 3, '#e8d29a') + pin(70, 412) + pin(184, 412) + hairs(127) + arrow7(150, 334, 192, 334, '#c8501e', 3);
  s += note(127, 442, 'grip', 27, 'middle');
  s += arrow7(214, 388, 246, 388, SEPIA, 3);
  for (const [q, o] of [[26, .35], [-26, .35], [13, .6], [-13, .6]]) s += pth(`M272 398 Q330 ${398 + q * 1.5} 388 398`, 'none', 2.6, '#c8a24a', { opacity: o });
  s += pth('M272 398 L388 398', 'none', 6, SEPIA) + pth('M272 398 L388 398', 'none', 3, '#e8d29a') + pin(272, 398) + pin(388, 398) + hairs(330);
  s += note(330, 442, 'slip!', 27, 'middle');
  s += note(414, 366, 'hundreds of', 25) + note(414, 396, 'times every', 25) + note(414, 426, 'second', 25);
  return s + note(300, 474, 'Grip and slip shake the string, and it sings.', 24, 'middle');
}

const ROBIN_Dance7 = [592, 218, 1, true];

// Tap the king: he twirls the turkey right round under his hand, three
// times, and neither of them smiles.
function tapKingDance7(c) {
  c.once(c.el, 'Dance7-twirling', 2600);
  c.pop(TURKEY_Dance7.x + 20, 410, 'gobble!', 42, 300);
  c.pop(TURKEY_Dance7.x - 30, 370, 'gobble-obble!', 30, 1100);
}
// Tap the robbers: they kick, first one way, then the other, and the tall
// one's hat flies off and lands back on his head.
function tapRobbersDance7(c) {
  c.once(c.el, 'Dance7-kicking', 2400);
  c.pop(980, 470, 'hey!', 36, 100);
  c.pop(1000, 430, 'my hat!', 32, 900);
}
// Tap the brothers: round they go.
function tapBrothersDance7(c) {
  c.once(c.el, 'Dance7-reeling', 2000);
  c.pop(180, 430, 'yee-ha!', 38, 100);
}
const TAPS_Dance7 = { kingDance7: tapKingDance7, robbersDance7: tapRobbersDance7, brothersDance7: tapBrothersDance7 };
const NOTE_Dance7 = 'The wedding dance, in the same meadow as evening comes: a violet and peach sky, the first stars, and strings of coloured glass lanterns hung between the firs, with the robin sitting on the nearest string. In the very middle the king, in full robes and with his eyes shut, dances a solemn minuet, holding out his hand to a very large turkey with its tail spread, a crimson bow at its throat and a daisy behind its ear. On the left the two brothers whirl arm in arm; on the right the two robbers dance a jig in their new hats. Behind them the thin woodcutter plays the fiddle, the queen dances with the old father, and the bride and groom dance under the flower arch. Boots sits on a stump, not impressed. Tap the king: he twirls the turkey, “gobble!”. Tap the robbers: they kick, and the tall one’s hat flies off and lands back on his head. Tap the brothers: they go round. Beside it, how a fiddle sings: a fiddle on its side with the bow across its strings (“the bow rubs the strings”, “the box makes it loud”), and close up, the bow’s hairs gripping the string and letting it slip, hundreds of times every second. “Grip and slip shake the string, and it sings.”';

/* ---------- page 10: BootsDance7 ---------- */
// “I could always dance,” said Boots. “You just never asked me.” So the princess asked him.

// The round table the cake stands on, 74 high, feet at (0, 0).
function cakeTableDance7() {
  return ell(0, 4, 128, 14, 'rgba(40,40,30,.3)', 0, 'none') + pth('M-122 -74 L-112 -6 q14 12 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 L122 -74Z', '#f6ecd4', 2.6, INK) +
    pth('M-92 -58 L-86 -6 M-50 -52 L-48 0 M-4 -52 L-2 0 M42 -52 L46 0 M88 -58 L84 -6', 'none', 1.8, 'rgba(120,90,50,.4)') + ell(0, -74, 122, 21, '#fdf6e4', 2.6, INK);
}
// The wedding cake is the one the princess makes on page 7 (42-kitchen.js,
// weddingCakeCake7 and its two helpers, copied here): change both together.
// A little fir made of sugar, h tall, its foot at (0, 0): pale green
// icing, dusted white.
function sugarFirDance7(h) {
  let s = rct(-h * .06, -h * .16, h * .12, h * .16, '#e8c896', 1.2);
  for (const [y, w] of [[-.1, .34], [-.36, .27], [-.62, .19]]) s += pth(`M${f(-w * h)} ${f(y * h)} Q0 ${f((y + .07) * h)} ${f(w * h)} ${f(y * h)} L0 ${f((y - .4) * h)}Z`, '#a9d49a', 1.6) + pth(`M${f(-w * h * .9)} ${f((y - .03) * h)} q${f(w * h * .45)} ${f(h * .06)} ${f(w * h * .9)} ${f(h * .01)} t${f(w * h * .9)} ${f(-h * .01)}`, 'none', h * .045, '#ffffff', { 'stroke-linecap': 'round' });
  return s;
}
// A tier of the cake: w across, h high, its foot's middle at (0, 0), white
// icing hanging over the edge in drips.
function tierDance7(w, h, seed) {
  const r = rng(seed), a = w / 2, e = w * .075;
  let s = pth(`M${f(-a)} ${f(-h)} V0 Q0 ${f(e * 2)} ${f(a)} 0 V${f(-h)}Z`, '#f6dfae', 2.6);
  s += pth(`M${f(-a)} ${f(-h * .3)} Q0 ${f(-h * .3 + e * 2)} ${f(a)} ${f(-h * .3)}`, 'none', 5, '#e0a63e') + pth(`M${f(a * .7)} ${f(-h + e)} V${f(e * .9)} Q${f(a * .9)} ${f(e * .6)} ${f(a)} 0 V${f(-h)}Z`, 'rgba(150,100,40,.16)', 0, 'none');
  let d = `M${f(-a)} ${f(-h)}`;
  const n = Math.round(w / 22);
  for (let i = 0; i < n; i++) {
    const x0 = -a + w * i / n, x1 = -a + w * (i + 1) / n, sag = x => e * (1 - (x / a) * (x / a)), L = h * (.16 + r() * .24);
    d += ` L${f(x0)} ${f(-h + sag(x0) + 5)} Q${f(x0 + 1)} ${f(-h + sag(x0) + L + 5)} ${f((x0 + x1) / 2)} ${f(-h + sag((x0 + x1) / 2) + L + 6)} Q${f(x1 - 1)} ${f(-h + sag(x1) + L + 5)} ${f(x1)} ${f(-h + sag(x1) + 5)}`;
  }
  return s + pth(d + ` V${f(-h)}Z`, '#fffdf8', 2.2) + ell(0, -h, a, e, '#fffdf8', 2.4);
}
// The wedding cake, on its stand, its foot at (0, 0), about 330 tall.
function weddingCakeDance7() {
  let s = pth('M-44 0 Q-14 -8 -14 -26 H14 Q14 -8 44 0Z', '#fbf8ee', 2.4) + ell(0, -28, 142, 14, '#fbf8ee', 2.6) + pth('M-138 -26 Q0 2 138 -26', 'none', 4, '#3f68b0');
  const tiers = [[236, 84, -34], [168, 76, -122], [104, 66, -200]];
  tiers.forEach(([w, h, y], i) => { s += g(`translate(0,${y})`, tierDance7(w, h, 21 + i)); });
  // sugar flowers in swags on every tier: the mountain's own, poppies,
  // cornflowers, buttercups and daisies
  const flowers = (w, y, n, sz, k0) => { let q = ''; for (let i = 0; i < n; i++) { const t = -1 + 2 * (i + .5) / n, x = t * w * .47, yy = y + w * .075 * (1 - t * t) + (i % 2 ? 7 : 0); q += g(`translate(${f(x - sz * .4)},${f(yy + sz * .3)}) rotate(${i % 2 ? 30 : 150})`, leaf7(sz * .9, '#8fc07a')) + g(`translate(${f(x)},${f(yy)})`, wildflower7((i + k0) % 4, sz)); } return q; };
  s += flowers(236, -52, 9, 25, 0) + flowers(168, -138, 7, 23, 1) + flowers(104, -214, 5, 20, 2);
  // little sugar firs standing on the ledges, like the mountain's forest
  for (const [x, y, h] of [[-101, -116, 44], [101, -116, 44], [-88, -112, 34], [88, -112, 34], [-68, -196, 40], [68, -196, 40]]) s += g(`translate(${x},${y})`, sugarFirDance7(h));
  s += g('translate(32,-266)', sugarFirDance7(44)) + g('translate(4,-262)', sugarFirDance7(62));
  return s;
}
// The cake at the size it is on this page.
const cakeDance7 = () => g('translate(0,2) scale(.84)', weddingCakeDance7());

// Boots’s dance, step by step. elegant: up on one toe, the other boot
// pointed, one paw curved over his head.
BOOTS_POSES.toeDance7 = {
  facing: 0, H: [0, -62], S: [-2, -112], wh: 24, ws: 18, head: [-5, -135, -7],
  legs: [[[-8, -62], [-7, -38], [-4, -13]], [[10, -62], [34, -50], [57, -34]]],
  arms: [[[-17, -106], [-40, -128], [-22, -164]], [[14, -106], [40, -102], [62, -116]]],
  tail: 'M14 -52 C40 -48 48 -78 66 -80 C82 -80 80 -62 70 -64'
};
// the leap: legs right out either side, paws up
BOOTS_POSES.splitDance7 = {
  facing: 0, H: [0, -62], S: [0, -110], wh: 25, ws: 19, head: [0, -133, 0],
  legs: [[[-12, -60], [-42, -58], [-72, -50]], [[12, -60], [42, -58], [72, -50]]],
  arms: [[[-16, -104], [-40, -122], [-56, -150]], [[16, -104], [40, -122], [56, -150]]],
  tail: 'M4 -48 C10 -24 -14 -16 -6 2 C2 14 16 6 10 -4'
};
// the slide: on both knees, leaning back, arms flung wide
BOOTS_POSES.kneesDance7 = {
  facing: 1, H: [-6, -32], S: [-20, -82], wh: 24, ws: 18, head: [-19, -106, -12],
  legs: [[[-10, -30], [28, -14], [-6, -8]], [[-2, -30], [38, -14], [4, -8]]],
  arms: [[[-26, -78], [-52, -92], [-74, -112]], [[-12, -78], [14, -96], [38, -114]]],
  tail: 'M-22 -26 C-48 -20 -70 -34 -76 -58 C-78 -72 -64 -74 -64 -62'
};

const FLOOR_BootsDance7 = { x: 590, y: 748, k: 1.5 };   // where he dances
const CAKE_BootsDance7 = { x: 994, y: 762, k: .98 };    // the cake’s table

// What is left of a sugar fir, an icing cap and his head, coming out of the
// middle of the cake; its neck at (0, 0).
function headBootsDance7() {
  let s = `<g>${catHead(0, -26, 33, 'bright', false, 'gasp')}</g>`;
  s += pth('M-31 -44 C-36 -62 -16 -72 -6 -64 C2 -76 26 -68 28 -52 C36 -46 30 -36 24 -42 C20 -34 14 -42 12 -48 C6 -40 -2 -44 -4 -50 C-10 -40 -18 -40 -20 -46 C-24 -38 -32 -38 -31 -44Z', '#fffaf0', 2.2, INK);
  s += g('translate(2,-60) rotate(9)', sugarFirDance7(56));
  // icing on his nose and one cheek, and a sugar flower over his ear
  s += pth('M-6 -23 q6 -7 12 0 q-1 7 -6 7 q-5 0 -6 -7Z', '#fffaf0', 1.4, INK) + pth('M-28 -16 q9 -5 11 2 q0 8 -7 7 q-6 -2 -4 -9Z', '#f9cdd8', 1.4, INK);
  return s + g('translate(30,-42)', wildflower7(2, 20));
}
// A splash of cake and icing, centred at (0, 0).
function splatBootsDance7(w) {
  const r = rng(7955), pts = [];
  for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2, d = w * (i % 2 ? .36 : .5) * (.86 + r() * .28); pts.push([Math.cos(a) * d, Math.sin(a) * d * .84]); }
  return pth(smooth(pts, true), '#fffaf0', 2.4, INK) + ell(0, 0, w * .33, w * .28, '#e8b866', 2, '#8a5a24') + ell(0, 2, w * .27, w * .22, '#5f3a1e', 0, 'none');
}

function pBootsDance7() {
  const B = FLOOR_BootsDance7, C = CAKE_BootsDance7;
  let s = meadowDance7(7951);
  s += eveDance7(flowerArch7(522, 678, 586, 380), .16);
  // everyone in a ring, standing back to clap
  const k = .6, clap = { L: 'clap', R: 'clap' };
  const ring = [
    [FARMER, 44, 606, clap, 1, hatPosy7(FARMER, .86, -.84, .7, 40)], [SAWYER, 112, 602, { L: 'up', R: 'down' }, 1, buttonhole7(SAWYER, .7)],
    [FATHER_OLD7, 180, 600, clap, 1], [QUEEN_OLD7, 246, 596, clap, 1], [PRINCE_CROWNED7, 494, 594, clap, 1, buttonhole7(PRINCE, .6)],
    [FIELD_FARMER, 652, 592, clap, -1, hatPosy7(FIELD_FARMER, .8, -.78, .7, 40)], [FIELD_WIFE, 716, 594, clap, -1], [FIELD_GIRL, 764, 598, { L: 'up', R: 'up' }, -1], [FIELD_BOY, 804, 602, clap, -1],
    [ROBBER_TALL7, 1166, 602, { L: 'up', R: 'down' }, -1], [ROBBER_SHORT7, 1104, 604, clap, -1]
  ];
  for (const [sp, x, y, arms, look, extra] of ring) s += guestDance7(sp, x, y, k, { arms, face: { eyes: 'open', look, mouth: 'grin' }, cls: 'Dance7-bob' }, extra || '');
  // the king, and his partner, who has taken his arm
  s += ell(396, 598, 36, 6, 'rgba(40,40,30,.28)', 0, 'none') + g('translate(398,598) scale(.68)', eveDance7(turkeyFull({ fan: true, plump: 1 }) + g('translate(60,-151) rotate(18)', pth('M0 0 L-21 -13 L-20 12Z M0 0 L21 -13 L20 12Z', '#b5243a', 2) + circ(0, 0, 5.4, '#d23a50', 1.8))));
  s += guestDance7(KING_OLD7, 322, 598, k, { arms: { L: 'down', R: 'hip' }, face: old7({ eyes: 'open', look: 1, mouth: 'smile' }) });
  s += ell(858, 601, 34, 6, 'rgba(40,40,30,.28)', 0, 'none') + g(`translate(858,598) scale(${k})`, `<g class="Dance7-bob">${eveDance7(fiddlerDance7())}</g>`);
  s += lightsDance7();

  // the princess, asking him: she sinks in a curtsey, holding out her hand
  s += ell(268, 752, 120, 13, 'rgba(40,40,30,.3)', 0, 'none');
  s += g('translate(268,748) scale(1.12,1.04) rotate(4)', eveDance7(person(BRIDE7, { arms: { L: 'lean', R: 'reach' }, tilt: 15, face: { eyes: 'open', look: 1, mouth: 'talk' } }), .08));

  // the cake on its table; under its icing, the places where he goes in and
  // where he comes out (shown one after the other when he is tapped)
  const inside = `<g class="BootsDance7-in">${g('translate(-88,-66)', splatBootsDance7(120))}${g('translate(-92,-64)', `<g class="BootsDance7-kick">${g('translate(-66,-34) rotate(108) scale(1.35)', bootAlone(-1)) + g('translate(-78,14) rotate(82) scale(1.35)', bootAlone(-1))}</g>`)}</g>`;
  const out = `<g class="BootsDance7-out">${g('translate(0,-136)', splatBootsDance7(124))}<clipPath id="outBootsDance7"><rect x="-120" y="-330" width="240" height="212"/></clipPath><g clip-path="url(#outBootsDance7)">${g('translate(0,-122)', `<g class="BootsDance7-pop">${headBootsDance7()}</g>`)}</g>${g('translate(0,16)', pth('M-46 -138 C-34 -122 -20 -132 -8 -124 C6 -116 22 -132 46 -138 C44 -112 22 -102 0 -102 C-22 -102 -44 -112 -46 -138Z', '#fffaf0', 2.2, INK))}</g>`;
  s += `<g data-tap="bootsBootsDance7" data-px="${B.x}" data-py="${B.y - 270}">`;
  s += rct(870, 390, 250, 380, 'transparent', 0, 'none');
  s += g(`translate(${C.x},${C.y}) scale(${C.k})`, eveDance7(cakeTableDance7(), .08) + g('translate(0,-74)', `<g class="BootsDance7-cake">${eveDance7(cakeDance7(), .05)}${inside}${out}</g>`));
  // Boots, in his polished boots: one group for each step of the dance
  const at = inner => g(`scale(${B.k})`, inner);
  s += g(`translate(${B.x},${B.y})`, rct(-80, -250, 190, 262, 'transparent', 0, 'none') +
    `<g class="BootsDance7-shadow">${ell(0, 4, 56, 9, 'rgba(40,40,30,.32)', 0, 'none')}</g>` +
    `<g class="BootsDance7-toe">${at(bootsUp('toeDance7', { eyes: 'smug', talk: true }))}</g>` +
    `<g class="BootsDance7-leap">${at(bootsUp('splitDance7', { eyes: 'closed' }))}</g>` +
    `<g class="BootsDance7-slide">${at(bootsUp('kneesDance7', { eyes: 'closed', talk: 'gasp' }) + pth('M-46 2 H-96 M-40 -10 H-120 M-52 -24 H-104', 'none', 3, 'rgba(255,246,214,.9)'))}</g>`);
  // bits of cake flying
  const r = rng(7957);
  let bits = '';
  for (let i = 0; i < 16; i++) {
    const a = -Math.PI * (.06 + .88 * r()), d = 110 + r() * 130;
    bits += `<g class="BootsDance7-bit" style="--dx:${f(Math.cos(a) * d)}px;--dy:${f(Math.sin(a) * d)}px">${g(`translate(910,640)`, i % 4 === 0 ? wildflower7(i / 4 % 4, 22) : circ(0, 0, 5 + r() * 6, ['#fffaf0', '#f9cdd8', '#e8b866'][i % 3], 1.8, INK))}</g>`;
  }
  s += bits + '</g>';
  s += eveDance7(meadowFlowers7(0, 180, 774, 806, 6, 54, 7961) + meadowFlowers7(360, 520, 784, 806, 3, 40, 7962) + meadowFlowers7(700, 860, 784, 806, 3, 40, 7963), .16);
  return s;
}

// SECOND PICTURE. The box step on a wooden floor: a shoe print for each step
// of the left foot and a paw print for each step of the right.
function vBootsDance7() {
  let s = vigSheet('Steps on the Floor', 110, 30);
  // the floor, in boards
  s += rct(62, 118, 476, 292, '#ecd6a6', 2.2, SEPIA, { rx: 4 });
  for (let i = 1; i < 6; i++) s += ln(62, 118 + i * 48.7, 538, 118 + i * 48.7, '#c9a970', 1.4);
  for (const [x, y] of [[180, 0], [400, 1], [250, 2], [430, 3], [150, 4], [340, 5]]) s += ln(x, 118 + y * 48.7, x, 118 + (y + 1) * 48.7, '#c9a970', 1.4);
  const L = '#5a3a22', R = '#c0601e';
  const at = { 1: [176, 186], 2: [438, 186], 3: [364, 186], 4: [438, 342], 5: [176, 342], 6: [250, 342] };
  // the way each foot goes, in dashes
  const way = (a, b, col) => {
    const [x1, y1] = at[a], [x2, y2] = at[b], d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d, p = 40;
    return pth(`M${f(x1 + ux * p)} ${f(y1 + uy * p)} L${f(x2 - ux * p)} ${f(y2 - uy * p)}`, 'none', 3.2, col, { 'stroke-dasharray': '9 6' }) + arrowHead(x2 - ux * p, y2 - uy * p, Math.atan2(uy, ux), 11, 3.2);
  };
  s += way(5, 1, L) + way(3, 5, L) + way(6, 2, R) + way(2, 4, R);
  s += pth(`M210 174 H320`, 'none', 3.2, L, { 'stroke-dasharray': '9 6' }) + arrowHead(324, 174, 0, 11, 3.2);
  s += pth(`M404 356 H292`, 'none', 3.2, R, { 'stroke-dasharray': '9 6' }) + arrowHead(288, 356, Math.PI, 11, 3.2);
  // the prints, and their numbers
  for (const n of [1, 3, 5]) s += bootPrint7(at[n][0], at[n][1], -90, true, 3.1);
  for (const n of [2, 4, 6]) s += pawPrint7(at[n][0], at[n][1], -90, 4.4);
  for (const [n, dx, dy] of [[1, -46, 0], [2, 50, 0], [3, 0, -50], [4, 50, 0], [5, -46, 0], [6, 0, 44]]) {
    const [x, y] = at[n];
    s += circ(x + dx, y + dy, 17, '#fbf4de', 2, n % 2 ? L : R) + note(x + dx, y + dy + 9, String(n), 27, 'middle');
  }
  s += note(300, 104, 'Shoe: left foot.  Paw: right foot.', 25, 'middle');
  s += note(300, 440, 'Start with your feet on 5 and 6, then step', 24, 'middle') + note(300, 469, 'one to six. You will end where you began!', 24, 'middle');
  return s;
}

const ROBIN_BootsDance7 = [592, 218, 1, true];

// Tap Boots (or the cake): he spins, leaps, slides on his knees, and slides
// right on into the cake. Nothing moves but his boots. Then out comes his
// head, with a sugar fir on it. (All the timing is in the style sheet.)
function tapBootsBootsDance7(c) {
  if (c.pg.classList.contains('BootsDance7-go')) return;
  const B = FLOOR_BootsDance7, C = CAKE_BootsDance7;
  c.once(c.pg, 'BootsDance7-go', 9000);
  c.pop(B.x, B.y - 262, 'olé!', 44, 250);
  c.pop(B.x + 60, B.y - 330, 'hup!', 44, 1200);
  c.pop(B.x + 200, B.y - 210, 'wheeeee!', 44, 2100);
  c.pop(C.x - 40, C.y - 350, 'SPLAT!', 64, 2850);
  c.pop(C.x - 120, C.y - 370, '…', 60, 4200);
  c.pop(C.x - 40, C.y - 390, 'ta-da!', 50, 5700);
}
const TAPS_BootsDance7 = { bootsBootsDance7: tapBootsBootsDance7 };
const NOTE_BootsDance7 = 'The same lantern-lit dance, with the others standing back in a ring to clap: the brothers, the old father, the queen, the king with his turkey, the prince, the farmer’s family and the robbers, while the thin woodcutter fiddles. The princess in her wedding dress sinks in a curtsey and holds out her hand to Boots, who has the floor to himself, talking and dancing at once, up on one polished toe with a paw curved over his head. On the right stands the wedding cake on its round table, three tiers with sugar flowers and little sugar firs. Tap Boots: he spins, leaps with his legs right out, slides on his knees and slides right on into the cake, “SPLAT!”; only his two boots stick out, kicking; there is a pause; then out of the middle comes his head, with a sugar fir on it, “ta-da!”. Then he is back on the floor and the cake is as good as new. Beside it, the steps of a real dance, the box step, on a wooden floor: shoe prints for the left foot and paw prints for the right, numbered one to six with arrows, to try yourself. “Start with your feet on 5 and 6, then step one to six. You will end where you began!”';
