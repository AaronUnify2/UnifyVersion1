/* =====================================================================
   PAGE 10: the walls, and the raiders who bump their noses on them
   Night, at the foot of the wall, close up. The wall has great ribs of
   stone standing out from it (as strong walls do), and each raider walks
   into one of his own.
   (the jointed people, dollV3 and the rest, are in 80-p03-dolls.js)
   ===================================================================== */

const GROUND_V10 = 704, TOP_V10 = 166, K_V10 = 1.9;
// The left edge of each rib of the wall: where the noses go.
const RIBS_V10 = [326, 594, 858, 1122];
// Big dressed stones, seen close up. From x0 to x1, top down to gy.
function stonesV10(x0, x1, top, gy, dyes, o = {}) {
  const ch = o.ch || 62, bw = o.bw || 116;
  let s = '';
  for (let row = 0, y = gy; y > top + 1; row++) {
    const h = Math.min(ch, y - top), y0 = y - h;
    let x = x0 - (row % 2 ? bw * .5 : 0);
    for (let i = 0; x < x1; i++) {
      const w = bw + ((row * 7 + i * 5) % 3 - 1) * bw * .16, a = Math.max(x, x0), b = Math.min(x + w, x1);
      if (b - a > 5) s += pth(`M${f(a)} ${f(y0)} L${f(b)} ${f(y0)} L${f(b)} ${f(y)} L${f(a)} ${f(y)}Z`, tpFill(dyes[(row * 2 + i) % dyes.length], (row + i) % 2 ? 'a' : 'b'), 0, 'none') +
        pth(`M${f(a)} ${f(y0)} L${f(b)} ${f(y0)} L${f(b)} ${f(y)}`, 'none', 2.6, TP.ink);
      x += w;
    }
    y = y0;
  }
  return s;
}
// A lump of snow sitting on a stone edge, w wide. Its flat bottom at (0,0).
function lumpV10(w, h) {
  return tpShape(`M${f(-w / 2)} 0 C${f(-w * .58)} ${f(-h * .7)} ${f(-w * .24)} ${f(-h * 1.1)} 0 ${f(-h)} C${f(w * .26)} ${f(-h * 1.12)} ${f(w * .6)} ${f(-h * .6)} ${f(w / 2)} 0 C${f(w * .3)} ${f(h * .22)} ${f(w * .14)} ${f(-h * .04)} 0 ${f(h * .14)} C${f(-w * .2)} ${f(h * .26)} ${f(-w * .34)} ${f(-h * .06)} ${f(-w / 2)} 0Z`, 'snow', 'a', 3);
}

/* ---------- the raiders, and how each of them stands ---------- */
// How far in front of his middle the end of someone's nose is, when it is
// flat against a stone.
const noseV10 = (sp, lean = 0) => { const r = sp.H * .11; return K_V10 * (r * .12 + r * 1.14 + Math.sin(lean * Math.PI / 180) * sp.H * .89); };
const RAIDERS_V10 = {
  // the tall one: nose first, straight into it, arms at his sides
  tall: { sp: TP_RAIDERS[2], rib: 1, rest: { lean: 3, flat: 1, eyes: 'tight', mouth: 'wobble', N: [20, 0, 0], F: [-16, 0, 0], n: [16, -72], f: [-8, -72] } },
  // the red-haired one: has bounced right off, sat down in the snow, and is
  // rubbing it better
  red: { sp: TP_RAIDERS[1], rib: 2, rest: { X: 0, drop: 44, bend: -8, flat: 1, eyes: 'shut', mouth: 'sad', N: [58, 2, -62], F: [46, -3, -50], n: [36, -146], f: [-26, -50] } },
  // the eldest, with the smallest sitting on his shoulders
  under: { sp: TP_RAIDERS[0], rib: 3, rest: { drop: 12, bend: 5, mid: [0, 0, 0, 0], eyes: 'big', look: [.2, -1], mouth: 'eek', N: [22, 0, 0], F: [-20, 0, 0], n: [26, -104], f: [30, -100] } },
  over: { sp: TP_RAIDERS[3], rib: 3, rest: { bend: 4, head: -14, eyes: 'big', look: [.3, -1], mouth: 'o', n: [38, -184], f: [24, -190], N: [34, 2, 70], F: [28, 0, 70] } },
  // and the careful one, who has been watching
  careful: { sp: TP_RAIDERS[4], rib: 0, rest: { bend: 8, drop: 6, eyes: 'big', look: [1, 0], mouth: 'line', N: [26, 0, 0], F: [-22, 3, 34], n: [50, -140], f: [-22, -84] } }
};
const atV10 = who => { const R = RAIDERS_V10[who]; return { careful: 92, tall: RIBS_V10[1] - noseV10(R.sp, 3), red: RIBS_V10[2] - 132, under: RIBS_V10[3] - noseV10(R.sp) - 20, over: 0 }[who]; };

function pV10() {
  let s = tpGround();
  // a dark winter night, a thin moon and the stars
  s += rct(0, TP_TOP, 1200, 150, tpFill('woad', 'a'), 0, 'none');
  const r = rng(1001);
  for (let i = 0; i < 26; i++) s += circ(20 + i * 46 + r() * 20, 72 + r() * 60, 1.6 + r() * 1.8, TP.snow[0], 0, 'none');
  s += tpShape('M708 72 C668 74 660 124 700 132 C714 134 722 128 726 124 C694 122 686 92 708 72Z', 'weld1', 'c', 2.8);
  // who is at home: the lion cub, peering over between the teeth of the wall
  // (his paws are on the edge, in front of it: they are drawn after the wall),
  // and a farmer with his lantern
  s += `<g data-tap="upV10" data-px="210" data-py="120"><g class="cubV10" transform="${cubPlaceV10(0, 0)}">${cubV6(CUB_V10, CUBK_V10)}</g></g>`;
  const farmer = TP_FOLK[4];
  s += `<g data-tap="lampV10" data-px="900" data-py="110"><g class="farmerV10" transform="translate(936,368) scale(1.5)">${dollV3(farmer, FARMER_V10, { k: 1.5 })}</g><g class="lampV10">${circ(906, 88, 40, TP.weld[1], 0, 'none', { opacity: .45 })}${g('translate(906,122) scale(.74)', closeV3(tpShape('M-15 -22 L-15 -54 L15 -54 L15 -22Z', 'weld1', 'c', 3) + tpShape('M-19 -54 L0 -70 L19 -54Z', 'walnut', 'c', 3) + tpShape('M-19 -8 L-19 -22 L19 -22 L19 -8Z', 'walnut', 'c', 2.6), 1))}</g></g>`;
  // the wall: teeth along the top, and the great face of it
  // (the first two are one, so that there is room for the cub)
  let teeth = '';
  for (const x of TEETH_V10) teeth += stonesV10(Math.max(0, x), Math.min(1200, x + 92), TOP_V10 - 42, TOP_V10, ['slate1'], { ch: 42, bw: 92 }) + tpLine(`M${Math.max(0, x)} ${TOP_V10} L${Math.max(0, x)} ${TOP_V10 - 42} L${Math.min(1200, x + 92)} ${TOP_V10 - 42} L${Math.min(1200, x + 92)} ${TOP_V10}`, 3.6);
  s += teeth + stonesV10(0, 1200, TOP_V10, GROUND_V10, ['slate1', 'slate1', 'slate', 'slate1', 'slate1']) + tpLine(`M0 ${TOP_V10} H1200`, 3.8);
  for (const x of TEETH_V10) s += tpAt(x + 46, TOP_V10 - 42, lumpV10(100, 17));
  // the cub's two front paws, hooked over the edge
  s += `<g data-tap="upV10"><g class="pawsV10">${[-50, 24].map(d => `<g transform="translate(${CUBX_V10 + d},${TOP_V10 + 16}) scale(${CUBK_V10})">${tpLionPaw(0, 42, d > 0 ? 'b' : 'a')}</g>`).join('')}</g></g>`;
  // the ribs, lighter, standing out from it, each with a sloping top
  for (const x of RIBS_V10) {
    const w = x > 1100 ? 90 : 52;
    s += pth(`M${x - 10} ${GROUND_V10 - 30} L${x} 250 L${x} ${GROUND_V10 - 30}Z`, TP.ink, 0, 'none', { opacity: .16 }) + stonesV10(x, x + w, 262, GROUND_V10 - 22, ['oat1', 'oat'], { ch: 74, bw: w * 1.5 }) + tpShape(`M${x - 7} 262 L${x + 8} 226 L${x + w - 4} 226 L${x + w + 4} 262Z`, 'oat1', 'c', 3) + tpLine(`M${x} ${GROUND_V10 - 22} V262 M${x + w} ${GROUND_V10 - 22} V262`, 3.8) + `<g transform="translate(${x + w / 2 + 1},228)"><g class="capV10">${lumpV10(w - 2, 15)}</g></g>`;
  }
  // the snow on the ground, drifted up against the stones
  const drift = [[-20, 676], [120, 682], [262, 664], [420, 684], [552, 662], [700, 684], [840, 664], [980, 682], [1124, 660], [1220, 670]];
  s += pth(smooth(drift) + ` L1220 ${TP_BOTTOM} L-20 ${TP_BOTTOM}Z`, tpFill('snow', 'b'), 0, 'none') + tpLine(smooth(drift), 3.4);
  for (const [x0, x1] of [[10, 84], [400, 500], [664, 740], [928, 1010]]) for (let x = x0, i = 0; x < x1; x += 34, i++) s += ell(x, i % 2 ? 728 : 714, 10, 4.4, '#c6ced3', 0, 'none');
  // the raiders
  const put = (who, inner) => `<g class="${who}V10" transform="translate(${f(atV10(who))},${GROUND_V10})">${inner}</g>`;
  const doll = (who, o = {}) => `<g class="doll-${who}V10" transform="scale(${K_V10})">${dollV3(RAIDERS_V10[who].sp, RAIDERS_V10[who].rest, Object.assign({ k: K_V10 }, o))}</g>`;
  const sack = closeV3(tpEmptySack(), K_V10), stars = n => `<g class="starsV10 stars${n}V10">${tpBonk(0, 0)}</g>`;
  s += `<g data-tap="bonkV10" data-px="420" data-py="260">` + rct(0, 270, 1200, 460, 'transparent', 0, 'none');
  s += put('careful', doll('careful', { hands: 'flat', farHold: sack, hat: g('translate(-4,-176) scale(.62)', closeV3(lumpV10(92, 46), 1)) }));
  s += put('tall', doll('tall', { farHold: sack })) + put('red', doll('red'));
  // the smallest sits on the eldest one's shoulders: his body behind the other's
  // head, and one leg over in front, held by the ankle
  const leg = closeV3(tpLimb('M-2 -146 L24 -134 L25 -106', 10, 'walnut') + g('translate(25,-104) rotate(58)', ell(7, 2, 13, 7, TP.walnut[0], 2.6, TP.ink)), K_V10);
  s += put('under', `<g class="swayV10">${g(`translate(${SADDLE_V10})`, doll('over'))}${doll('under', { mid: leg })}</g>`);
  s += g(`translate(${RIBS_V10[1] - 2},276)`, stars(1)) + g(`translate(${RIBS_V10[2] - 22},330)`, stars(2)) + g(`translate(${RIBS_V10[3] - 2},300)`, stars(3));
  s += '</g>';
  // the lump of snow that comes down on the careful one
  s += `<g class="lumpV10" transform="translate(${LUMP_V10})">${lumpV10(46, 18)}</g>`;
  s += tpRobin(1166, 196, .9, true);
  return s + tpBorder('stones', tpSunAt(6));
}
// Where the smallest one sits, measured from the eldest one's feet.
const SADDLE_V10 = [-16, -182], LUMP_V10 = [238, 166];
// The teeth along the top of the wall: the left edge of each.
const TEETH_V10 = [14, 260, 416, 572, 728, 884, 1040, 1196];
// The cub, on the walkway behind the wall: three quarters of the size of the
// farmer beside him, as he is on the other pages. Up and along: how far he has moved.
const CUBX_V10 = 174, CUBK_V10 = 1.13, CUB_V10 = { turn: .25, look: [3, 8], eyes: 'big', mouth: 'calm' };
const cubPlaceV10 = (along, up) => `translate(${f(CUBX_V10 + along)},${f(300 - up)}) scale(${CUBK_V10})`;
const FARMER_V10 = { bend: 20, head: 22, eyes: 'big', look: [.8, 1], mouth: 'smile', n: [40, -128], f: [20, -124] };

/* ---------- bonk, bink, bunk ---------- */
// How his feet go while he walks: how far each is from the middle, and how
// high it is lifted. turn: how many steps he has taken.
function stepsV10(turn, long, high) {
  const a = turn * Math.PI, foot = b => [6 + Math.cos(b) * long, Math.max(0, -Math.sin(b)) * high, Math.max(0, -Math.sin(b)) * 14];
  return { N: foot(a), F: foot(a + Math.PI) };
}
// What each of them does, moment by moment (in thousandths of a second). X is
// how far he has moved from where he stands when nothing is happening.
const DOES_V10 = {
  tall: [[0, { X: 0 }], [60, { X: 0 }], [300, { X: -14, lean: -6, flat: 0, eyes: 'open', mouth: 'o' }], [560, { X: -56, lean: -4, flat: 0, head: -12, eyes: 'glad', mouth: 'smile' }], [660, { X: -56, lean: -4, flat: 0, head: -12, eyes: 'glad', mouth: 'smile' }],
    [900, { X: 2, lean: 3, flat: 1, head: -4, eyes: 'tight', mouth: 'O', n: [-20, -84], f: [-30, -84] }, 'hit'], [1040, { X: -8, lean: -2, flat: 1, eyes: 'big', mouth: 'O', n: [40, -96], f: [34, -96] }], [1300, { X: 0 }]],
  red: [[0, {}], [500, {}], [900, { X: -34, drop: 0, bend: 0, N: [16, 0, 0], F: [-12, 0, 0], eyes: 'open', mouth: 'line', n: [14, -70], f: [-8, -70] }], [1120, { X: -40, drop: 8, bend: 14, N: [24, 0, 0], F: [-26, 2, 20], eyes: 'open', mouth: 'grin', n: [30, -96], f: [-26, -84] }],
    [1440, { X: 54, drop: 0, bend: 0, lean: 6, N: [18, 0, 0], F: [-26, 8, 40], eyes: 'tight', mouth: 'O', n: [-16, -110], f: [-22, -100] }, 'hit'], [1530, { X: 50, drop: 2, bend: -4, lean: 2, N: [18, 0, 0], F: [-20, 4, 20], eyes: 'big', mouth: 'O', n: [30, -150], f: [20, -150] }],
    [1900, { X: 0, drop: 47, bend: -18, N: [60, 26, -72], F: [50, 18, -66], eyes: 'big', mouth: 'O', n: [40, -110], f: [-34, -46] }, 'hit'], [2100, { X: 0, drop: 44, bend: -10, eyes: 'big', mouth: 'O', n: [20, -60], f: [-26, -50] }], [2700, { eyes: 'big', mouth: 'wobble', n: [20, -60], f: [-26, -50] }], [3000, {}]],
  under: [[0, {}], [1500, {}], [1800, { X: -36, bend: 2, N: [14, 0, 0], F: [-26, 0, 0], eyes: 'big', mouth: 'eek' }], [2100, { X: 20, drop: 12, bend: 3, flat: 1, eyes: 'tight', mouth: 'O', N: [22, 0, 0], F: [-20, 4, 20] }, 'hit'], [2240, { X: 6, flat: 1, eyes: 'tight', mouth: 'O' }],
    [3000, { X: 0, drop: 20, flat: 1, eyes: 'big', mouth: 'wobble' }], [3600, {}]],
  over: [[0, {}], [1500, {}], [1800, { bend: -8, head: -6, eyes: 'big', mouth: 'o', n: [44, -170], f: [30, -176] }], [2180, { bend: 6, head: -6, eyes: 'big', mouth: 'eek' }], [2360, { bend: 15, head: 0, flat: 1, eyes: 'tight', mouth: 'O', n: [38, -184], f: [24, -190] }, 'hit'], [2600, { bend: -6, flat: 1, eyes: 'big', mouth: 'O', n: [20, -196], f: [-30, -170] }],
    [2860, { bend: 6, flat: 1, eyes: 'big', mouth: 'O', n: [-20, -186], f: [40, -170] }], [3120, { bend: -4, flat: 1, eyes: 'big', mouth: 'eek', n: [40, -180], f: [-20, -180] }], [3600, {}]],
  careful: [[0, {}], [2300, {}], [2700, { X: 0, head: -4, eyes: 'open', mouth: 'smile', n: [60, -146] }], [2900, { X: 0, drop: 10, n: [60, -142], mouth: 'line', eyes: 'big', look: [1, 0] }], [4100, { X: 96, drop: 8, n: [60, -142], eyes: 'big', look: [1, 0] }], [4200, { X: 98, n: [55, -142], eyes: 'big' }], [4320, { X: 98, n: [59, -148], eyes: 'big' }], [4420, { X: 98, n: [55, -148], eyes: 'big' }],
    [4620, { X: 98, drop: 0, bend: 0, head: -8, eyes: 'glad', mouth: 'grin', n: [54, -146], N: [16, 0, 0], F: [-12, 0, 0] }], [4960, { X: 98, drop: 0, bend: 0, head: -8, eyes: 'glad', mouth: 'grin', n: [54, -146], N: [16, 0, 0], F: [-12, 0, 0] }],
    [5040, { X: 96, drop: 16, bend: 2, head: 4, hat: 1, eyes: 'tight', mouth: 'wobble', n: [30, -96], f: [-20, -96], N: [20, 0, 0], F: [-14, 0, 0] }, 'hit'], [5160, { X: 96, drop: 4, bend: 0, hat: 1, eyes: 'big', look: [.3, -1], mouth: 'line', n: [16, -70], f: [-8, -70], N: [18, 0, 0], F: [-12, 0, 0] }],
    [5700, { X: 96, drop: 4, bend: 0, hat: 1, eyes: 'big', look: [0, 1], mouth: 'line', n: [16, -70], f: [-8, -70], N: [18, 0, 0], F: [-12, 0, 0] }], [6300, { X: 0, hat: 0 }]]
};
const LONG_V10 = 6300, HITS_V10 = [900, 1440, 2100];
function tapBonkV10(c) {
  const q = cls => c.svg.querySelector(cls), dolls = Object.keys(DOES_V10).map(who => [who, q(`.doll-${who}V10`), who === 'over' ? null : q(`.${who}V10`)]);
  const stars = [1, 2, 3].map(i => q(`.stars${i}V10`)), caps = c.svg.querySelectorAll('.capV10'), lump = q('.lumpV10'), sway = q('.swayV10'), cub = q('.cubV10'), paws = q('.pawsV10');
  const ran = sceneV3(c, LONG_V10, t => {
    for (const [who, el, at] of dolls) {
      const R = RAIDERS_V10[who], P = keyedV3(Object.assign({ X: 0 }, R.rest), DOES_V10[who], t);
      // walking: his feet take steps for as long as he is getting nearer
      if (who === 'careful' && t > 2900 && t < 4100) Object.assign(P, stepsV10((t - 2900) / 300, 26, 22), { drop: 6 + Math.abs(Math.sin((t - 2900) / 300 * Math.PI)) * -8 });
      if (who === 'careful' && t > 5700 && t < 6300) Object.assign(P, stepsV10(-(t - 5700) / 150, 20, 12));
      if (who === 'tall' && t > 660 && t < 900) Object.assign(P, stepsV10((t - 660) / 120, 24, 14));
      if (who === 'red' && t > 1120 && t < 1400) Object.assign(P, stepsV10((t - 1120) / 90, 26, 18));
      poseV3(el, R.sp, K_V10, P);
      if (at) moveV3(at, atV10(who) + P.X, GROUND_V10);
    }
    // the stars come out at each bump; the cap of snow on the rib hops
    HITS_V10.forEach((h, i) => {
      const u = (t - h) / 700, on = t >= h && u < 1;
      stars[i].setAttribute('transform', on ? `scale(${f(1.5 + Math.sin(u * 20) * .25)}) rotate(${f(u * 90)})` : '');
      stars[i].setAttribute('opacity', t < 250 || t > LONG_V10 - 60 || (i < 2 && t >= h) || on ? 1 : 0);
      caps[i + 1].setAttribute('transform', on && u < .5 ? `translate(0,${f(-26 * Math.sin(u * 2 * Math.PI))})` : '');
    });
    // the two of them sway about before they are steady again
    const w = goV3(t, 2360, 3500);
    sway.setAttribute('transform', w > 0 && w < 1 ? `rotate(${f(-7 * Math.sin(w * Math.PI * 4) * (1 - w))} 0 0)` : '');
    // the cub watches them come, one after another, and then leans out to see
    // the careful one, and his paw pushes the snow off the edge
    const l = easeV3(goV3(t, 4300, 4640)) * (1 - easeV3(goV3(t, 5300, 5800))), C = Object.assign({}, CUB_V10);
    if (t > 700 && t < 4000) { C.turn = .8; C.look = [7, 6]; if (t > 900 && t < 2700) C.mouth = 'o'; }
    if (t >= 4000 && t < 5900) { C.turn = -.1; C.look = [0, 9]; C.tilt = 8 * l; }
    poseCubV6(cub, CUBK_V10, C);
    cub.setAttribute('transform', cubPlaceV10(8 * l, 6 * l));
    paws.lastElementChild.setAttribute('transform', `translate(${f(CUBX_V10 + 24 + 16 * l)},${f(TOP_V10 + 16 + 3 * l)}) scale(${CUBK_V10})`);
    const fall = goV3(t, 4700, 5040), slide = goV3(t, 4560, 4740), back = goV3(t, 5900, 6300);
    lump.setAttribute('transform', `translate(${f(LUMP_V10[0] - 16 * slide * (t < 5040 ? 1 : 0))},${f(t < 5040 ? LUMP_V10[1] + 8 * slide + 176 * fall * fall : LUMP_V10[1])}) scale(${t < 5040 ? `${f(1 + .6 * fall)}` : `1,${Math.max(.01, back)}`})`);
    lump.setAttribute('opacity', t < 5040 || back > 0 ? 1 : 0);
  });
  if (!ran) return;
  const gold = [TP.weld[0], TP.weld[1]], at = reduceMotion.matches ? [0, 200, 400, 0, 0] : [...HITS_V10, 2360, 5040];
  c.pop(RIBS_V10[1] - 40, 232, 'BONK', 60, at[0]); c.pop(RIBS_V10[2] - 30, 280, 'bink', 44, at[1]); c.pop(938, 420, 'bunk', 52, at[2]); c.pop(946, 250, 'bonk!', 38, at[3]);
  if (reduceMotion.matches) return;
  c.later(() => c.sparks(RIBS_V10[1], 330, 10, gold, 90), at[0]); c.later(() => c.sparks(RIBS_V10[2], 370, 10, gold, 80), at[1]);
  c.pop(392, 410, 'pat, pat', 32, 4180); c.pop(84, 330, 'aha!', 40, 4560); c.pop(226, 262, 'plop!', 48, at[4]);
  c.later(() => c.sparks(200, 350, 16, [TP.snow[0], TP.snow[1]], 100), at[4]); c.later(() => c.sparks(140, 340, 12, [TP.snow[0], TP.snow[1]], 80), 6000);
}
// The cub ducks down behind the wall, and comes up again a bit at a time:
// his ears, and then his eyes, which look both ways.
function tapUpV10(c) {
  const cub = c.svg.querySelector('.cubV10'), paws = c.svg.querySelector('.pawsV10');
  const ran = sceneV3(c, 3000, t => {
    const down = easeV3(goV3(t, 0, 260)), ears = easeV3(goV3(t, 760, 1060)), eyes = easeV3(goV3(t, 1300, 1600)), up = easeV3(goV3(t, 2500, 2800));
    const C = Object.assign({}, CUB_V10), hid = -150 * down + 74 * ears + 64 * eyes + 12 * up, a = goV3(t, 1650, 1850), b = goV3(t, 2050, 2300);
    if (t > 1300 && t < 2700) { C.turn = -.8 * a + 1.6 * b; C.look = [f(-7 * a + 14 * b) / 1, 2]; }
    poseCubV6(cub, CUBK_V10, C);
    cub.setAttribute('transform', cubPlaceV10(0, hid));
    const grip = Math.min(1, down * 1.4) * (1 - eyes);   // his paws go too
    paws.setAttribute('opacity', grip > .5 ? 0 : 1);
  });
  if (!ran) return;
  c.pop(330, 104, 'who’s there?', 32, 1500);
}
function tapLampV10(c) {
  c.once(c.svg.querySelector('.lampV10'), 'swingV10', 1700);
  c.pop(900, 200, 'mind the wall!', 34, 200);
}

/* ---------- beside it: A Wall, Cut in Half ---------- */
// The same picture as before, tidied: clear of its title, and with every
// stone sitting across the gap between the two below it.
function vV10() {
  let s = vigSheet('A Wall, Cut in Half', 506, 32);
  const gl = 312;
  s += rct(44, gl, 512, 136, '#e9d9b6', 0, 'none') + hatchFill(`M44 ${gl} H556 V448 H44Z`, 'hatch', .35) + ln(44, gl, 556, gl, SEPIA, 2.4);
  for (let x = 54; x < 548; x += 21) if (x < 232 || x > 384) s += pth(`M${x} ${gl} l-3 -8 M${x + 4} ${gl} l2 -9`, 'none', 1.3, '#6f8a3a');
  // rows of stones, each row moved along by half a stone
  const rows = (x0, x1, y0, n, h, w, col) => {
    let c = '';
    for (let i = 0; i < n; i++) for (let x = x0 - (i % 2 ? w / 2 : 0); x < x1; x += w) { const a = Math.max(x, x0), b = Math.min(x + w, x1); c += rct(a, y0 + i * h, b - a, h, col, 1.6, SEPIA); }
    return c;
  };
  s += rows(238, 382, gl, 5, 23, 36, '#cdb68e') + rows(274, 346, 172, 7, 20, 36, '#ddcca6') + rct(272, 166, 76, 7, '#a98b5e', 1.6, SEPIA) + rct(272, 130, 18, 36, '#ddcca6', 1.8, SEPIA);
  // the farmer on the walkway, looking out over the edge; and a raider whose
  // tunnel has stopped at the footing
  s += p5InkPerson(322, 166, 70, { tunic: '#7da2c5', helmet: true, flip: true });
  s += p5InkPerson(104, gl, 78, { tunic: '#a6b97c', fur: '#a87d53' }) + ln(120, gl - 58, 150, gl + 8, '#8a6038', 4) + pth(`M143 ${gl + 6} l14 -6 l7 20 q-4 8 -13 4Z`, '#b8bec4', 1.8, SEPIA) + ln(106, gl - 46, 129, gl - 38, SEPIA, 3) + circ(130, gl - 38, 3.6, '#e8c9a0', 1.4, SEPIA);
  s += pth(`M160 ${gl + 30} C172 ${gl + 66} 196 ${gl + 86} 226 ${gl + 88}`, 'none', 3, '#9e2b2f', { 'stroke-dasharray': '8 7' }) + ln(231, gl + 74, 231, gl + 102, '#9e2b2f', 4);
  s += note(140, gl + 126, 'can’t dig under!', 26, 'middle');
  // the people's side: a cottage, safe
  s += g(`translate(484,${gl}) scale(.44)`, pth('M-66 0 L-66 -58 L66 -58 L66 0Z', '#f2e8d0', 3, SEPIA) + pth('M-84 -50 C-80 -100 -52 -128 -30 -130 Q0 -136 30 -130 C52 -128 80 -100 84 -50Z', '#e0c068', 3, SEPIA) + pth('M20 0 L20 -36 L44 -36 L44 0Z', '#8a6040', 2, SEPIA));
  s += note(150, 190, 'outside', 26, 'middle') + note(484, 226, 'inside', 26, 'middle');
  s += ln(350, 166, 388, 152, SEPIA, 1.4) + note(394, 152, 'walkway', 26) + ln(348, 262, 362, 262, SEPIA, 1.4) + note(366, 270, 'thick', 26);
  return s + ln(384, gl + 66, 398, gl + 66, SEPIA, 1.4) + note(404, gl + 74, 'deep footing', 26);
}
const TAPS_V10 = { bonkV10: tapBonkV10, upV10: tapUpV10, lampV10: tapLampV10 };
const NOTE_V10 = 'Tapestry, close up, at the foot of the second king’s great wall on a winter night, with a thin moon and stars over the top of it. The wall has tall ribs of stone standing out from it, and the raiders have walked into them in the dark: the tall one has his nose squashed flat; the red-haired one has sat down in the snow to rub his; the eldest has the smallest on his shoulders, reaching for the top and not quite getting there; and the careful one, on the left, comes last, with his hand held out in front. The lion cub peers over the top, between two teeth of the wall, all eyes, with his big front paws hooked over the edge, and a farmer with a lantern looks down. The robin is on the last rib. Tap the raiders: BONK, bink, bunk, one after another like a tune, each in his own way, and the snow hops on top of each rib; then the careful one tiptoes up, pat, pat, aha!, and the cub, who has watched it all, leans out to see, and his paw pushes a lump of snow off the edge, which comes down on the careful one’s head, plop. Tap the cub: he ducks down behind the wall, and then up come his ears, and then his eyes, looking both ways: who’s there? Tap the lantern: “mind the wall!”. Beside it, the wall cut in half: a deep stone footing so that nobody can dig under it, a thick wall with every stone sitting across two others, and a walkway along the top for the people who keep watch.';
