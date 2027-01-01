/* =====================================================================
   PAGE 22 · one silver coin, followed all the way round
   The king's hand, the raider's palm, a bite to see if it is real, over the
   counter of the store, a sack of grain, and then back along a wooden
   runway, clink, into the king's chest. One tap, one step.
   (The people who can move are from 80-p17.js.)
   ===================================================================== */

// The coin, big enough to see the king's crown on it. Centre at (0,0).
function coinV22(r = 33) {
  const k = r / 24;
  return g(`scale(${k})`, nearV17(circ(0, 0, 24, tpFill('snow', 'a'), 4, TP.ink) + circ(0, 0, 18, 'none', 1.8, TP.inkLight, { 'stroke-dasharray': '3 3' }) +
    tpShape('M-12 9 L-12 -2 L-13 -2 L-13 -10 L-6 -10 L-6 -5 L-3 -5 L-3 -10 L3 -10 L3 -5 L6 -5 L6 -10 L13 -10 L13 -2 L12 -2 L12 9Z', 'slate1', 'c', 2.6), .9));
}
const KING_V22 = { x: 196, y: 908, k: 3.1, mouth: 'smile', look: [.7, .2], brow: 'up', lean: 5 };
const MAN_V22 = TP_DIGGERS[0], MANAT_V22 = { x: 606, y: 890, k: 3.5 };
const KEEP_V22 = TP_FOLK[1], KEEPAT_V22 = { x: 1100, y: 800, k: 2.85, face: -1, look: [.6, .4], mouth: 'smile' };
// Places the coin stops: in the king's fingers, in the raider's palm, and on
// the counter; and the runway, from the store down to the chest.
const HIS_V22 = [376, 430], PALM_V22 = [418, 552], COUNTER_V22 = [950, 510];
const RUN_V22 = [[968, 150], [700, 168], [420, 186], [92, 204], [70, 216], [66, 254], [66, 500]];
// Where the coin is when it is q of the way along the runway, and how far it
// has turned.
function runV22(q) {
  const A = RUN_V22[0], B = RUN_V22[3], t = Math.min(1, q / .8), e = t * (.35 + .65 * t);
  if (q < .8) return [A[0] + (B[0] - A[0]) * e, A[1] + (B[1] - A[1]) * e - 33, -e * 2200];
  const d = (q - .8) / .2;
  return [92 - 26 * Math.min(1, d * 3), 171 + 360 * d * d, -2200 - d * 200];
}
// How the raider stands with his palm out, waiting to be paid.
const waitV22 = more => Object.assign({}, MANAT_V22, { face: -1, lean: 5, near: { at: PALM_V22, hand: 'flat', turn: 0 }, eyes: 'wide', look: [.6, .4], brow: 'up', mouth: 'smile' }, more);
const payV22 = more => Object.assign({}, KING_V22, { near: { at: HIS_V22, hand: 'open', turn: 34 } }, more);
const sackV22 = (k = 1, dye = 'lime') => g(`scale(${k})`, nearV17(tpSack(140, 168, dye), .95));

function pCoinV22() {
  const gy = 648;
  let s = tpGround() + tpCloud(330, 122, 170, 'snow') + tpCloud(640, 112, 130, 'snow');
  s += tpHills([[-20, 430], [180, 398], [400, 424], [640, 392], [900, 420]], 'sage1', 'a', 8, 221) + tpCottage(770, 500, { k: 1.1, smoke: true }) + tpTree(440, 500, 170, 'sage', 'b');
  s += tpHills([[-20, 500], [300, 486], [620, 504], [900, 490]], 'sage', 'b', 0, 222);
  // the store: its corner, the hatch and the counter
  s += pth(`M0 ${gy} H1200 V742 H0Z`, tpFill('sage1', 'a'), 0, 'none') + tpLine(`M0 ${gy} H1200`, 3.8);
  s += wallV17(884, 1200, 40, 720) + tpLine('M884 40 V720 H1200', 4.6);
  const hatch = 'M926 226 H1170 V518 H926Z';
  s += `<clipPath id="hatchV22"><path d="M700 180 H1170 V518 H700Z"/></clipPath>` + pth(hatch, tpFill('walnut', 'c'), 0, 'none');
  // sacks to the roof inside: that is why the coin is worth something
  s += `<g clip-path="url(#hatchV22)">${[[960, 344], [1050, 344], [1140, 344], [1000, 440], [1160, 440], [956, 512], [1160, 512]].map(([x, y]) => tpAt(x, y, sackV22(.72, 'oat1'))).join('')}</g>`;
  s += `<g clip-path="url(#hatchV22)">${manV17('keepV22', KEEP_V22, KEEPAT_V22)}</g>` + tpLine(hatch, 5);
  s += nearV17(tpShape('M880 516 H1196 V546 H880Z', 'walnut1', 'a', 4.6) + tpShape('M912 546 L962 546 L912 636Z M1114 546 L1164 546 L1164 636Z', 'walnut', 'c', 3.8), .95);
  // the runway: two planks with a dip between them, held up on forked posts
  const P = RUN_V22;
  for (const [x, foot] of [[292, 690], [748, 690]]) s += nearV17(tpLimb(`M${x} ${foot} L${x} ${f(P[0][1] + (P[3][1] - P[0][1]) * (968 - x) / 876 + 8)}`, 12, 'walnut'), .9);
  s += nearV17(tpShape(`M990 122 L996 164 L92 224 L92 204Z`, 'walnut', 'c', 4), .95);
  s += `<g class="rollV22" opacity="0">${coinV22()}</g>`;
  s += nearV17(tpShape(`M996 146 L996 172 L84 230 L84 204Z`, 'walnut1', 'a', 4) + [180, 420, 620, 860].map(x => pth(`M${x} ${f(204 - (x - 84) * .0636 + 7)} v12`, 'none', 4, TP.ink)).join(''), .95);
  // the pipe down to the chest, open at the front so you can see the coin go by
  s += `<g class="dropV22" opacity="0">${coinV22()}</g>`;
  s += nearV17(tpShape('M20 186 L30 244 L30 560 L40 560 L40 240 L84 230 L84 204 L60 196 L40 184Z', 'walnut1', 'c', 3.8) + tpShape('M94 246 L104 246 L104 560 L94 560Z', 'walnut1', 'c', 3.6), .95);
  // the king at his pay table, the raider with his palm held out
  s += `<g data-tap="coinV22" data-px="500" data-py="300">${rct(20, 180, 1160, 560, 'transparent', 0, 'none')}`;
  s += manV17('king', TP_KING2, payV22());
  s += nearV17(tpShape('M20 620 L196 620 L196 738 L20 738Z', 'walnut1', 'b', 4.4) + tpLine('M20 660 H196 M20 700 H196', 2.6), .95);
  s += `<g class="chestV22">${nearV17(tpShape('M18 566 L14 540 L134 540 L134 566Z', 'walnut', 'c', 4) + [[36, 548], [64, 542], [92, 544], [116, 550], [50, 536], [80, 534], [104, 538]].map(([x, y]) => ell(x, y, 17, 9, tpFill('snow', 'a'), 3.4, TP.ink)).join('') + tpShape('M18 560 L134 560 L130 622 L22 622Z', 'walnut', 'b', 4.4) + tpLimb('M20 588 L132 588', 5, 'weld') + tpShape('M66 576 L86 576 L86 602 L66 602Z', 'weld', 'c', 3.4), .95)}</g>`;
  s += `<g class="sackV22" opacity="0">${sackV22()}</g>`;
  s += manV17('man', MAN_V22, waitV22());
  s += `<g class="coinV22" transform="translate(${HIS_V22[0] + 24},${HIS_V22[1] + 28})">${coinV22()}</g></g>`;
  s += tpRobin(770, 118, 1, true);
  return s + tpBorder('coins', tpSunAt(10));
}

function tapCoinV22(c) {
  const svg = c.svg, $ = q => svg.querySelector('.' + q), n = svg.stepV22 || 0;
  const coin = (x, y, turn = 0, op = 1) => setV17($('coinV22'), { at: `translate(${f(x)},${f(y)}) rotate(${f(turn)})`, op });
  const man = more => moveV17(svg, 'man', MAN_V22, more), king = more => moveV17(svg, 'king', TP_KING2, payV22(more)), keep = more => moveV17(svg, 'keepV22', KEEP_V22, Object.assign({}, KEEPAT_V22, more));
  const H = [HIS_V22[0] + 24, HIS_V22[1] + 28], palmCoin = [PALM_V22[0] + 2, PALM_V22[1] - 44];
  // his coin, held up in front of him
  const own = { x: MANAT_V22.x, y: MANAT_V22.y, k: MANAT_V22.k };
  const next = k => { svg.stepV22 = k; };

  if (n === 0) {
    // one: into his palm
    const ok = playV17(c, 1900, 1500, t => {
      const q = keyV17(t, [[250, 0], [500, 1]]), p = throwV17(t, 420, 800, [H[0], H[1]], palmCoin, 26), b = t > 800 && t < 1050 ? Math.sin((t - 800) / 250 * Math.PI) : 0;
      king({ near: { at: [HIS_V22[0] + 24 * q, HIS_V22[1] - 6 * q], hand: 'open', turn: 34 + 30 * q }, mouth: t > 400 ? 'grin' : 'smile', eyes: t > 800 ? 'happy' : 'open' });
      coin(p[0], p[1] - b * 16, t > 420 && t < 800 ? (t - 420) * .95 : 0);
      man(waitV22({ near: { at: [PALM_V22[0], PALM_V22[1] + b * 12], hand: 'flat', turn: 0 }, mouth: t > 800 ? 'grin' : 'o', look: [.6, .6], up: t > 950 ? Math.abs(Math.sin((t - 950) / 300 * Math.PI)) * 12 * (t < 1550 ? 1 : 0) : 0 }));
      if (t >= 1900) next(1);
    });
    if (ok) c.pop(330, 600, 'plink!', 50, 760);
    return;
  }
  if (n === 1) {
    // two: is it real? He bites it. Ow. It is.
    const ok = playV17(c, 2900, 1300, t => {
      const mouthAt = [532, 312], h = keyV17(t, [[100, PALM_V22], [650, [mouthAt[0] + 2, mouthAt[1] + 40]], [1900, [mouthAt[0] + 2, mouthAt[1] + 40]], [2300, [486, 300]], [2900, [480, 440]]]);
      const bite = t > 800 && t < 1150, ow = t >= 1150 && t < 2050, shake = ow ? Math.sin(t / 26) * 5 * (1 - (t - 1150) / 900) : 0;
      man(waitV22({ near: { at: [h[0] + (ow ? -48 : 0), h[1] + (ow ? 62 : 0)], hand: 'fist', turn: -60 }, far: ow ? { at: [556, 352], hand: 'open', turn: -70 } : undefined, head: (bite ? 6 : ow ? -12 : 0) + shake, eyes: bite ? 'shut' : ow ? 'wide' : 'happy', mouth: bite ? 'line' : ow ? 'ow' : t < 800 ? 'o' : 'grin', brow: ow ? 'sad' : 'up', look: [-.2, -.9], up: ow ? Math.abs(Math.sin((t - 1150) / 225 * Math.PI)) * 20 : 0, blush: ow ? 1 : 0 }));
      const at = [h[0] + (ow ? -48 : 0) - 18, h[1] + (ow ? 62 : 0) - 36];
      coin(at[0], at[1] - (ow ? Math.abs(Math.sin((t - 1150) / 225 * Math.PI)) * 20 : 0), 0);
      king({ near: { rest: [30, -110], hand: 'fist' }, mouth: t > 900 ? 'grin' : 'smile', eyes: ow ? 'happy' : 'open', lean: 2 });
      if (t >= 2900) next(2);
    });
    if (ok) { c.pop(420, 250, 'crunch!', 50, 780); c.pop(400, 130, 'ow! It’s real!', 54, 1500); }
    return;
  }
  if (n === 2) {
    // three: to the store, and over the counter
    const ok = playV17(c, 3200, 3100, t => {
      const q = keyV17(t, [[100, 0], [1500, 1]]), x = 606 + 140 * q, face = t > 100 ? 1 : -1, w = t > 100 && t < 1500, up = w ? Math.abs(Math.sin((t - 100) / 350 * Math.PI)) * 12 : 0;
      const hold = [x + 128, 440 - up], on = [COUNTER_V22[0] - 34, COUNTER_V22[1] - 4], h = keyV17(t, [[1400, [746 + 128, 440]], [1900, on], [2050, on], [2350, [on[0] + 2, on[1] - 8]], [2900, [876, 560]]]);
      const hand = w ? hold : h, slide = keyV17(t, [[1950, 0], [2450, 1]]);
      man(Object.assign({}, own, { x, face, walk: w ? (t - 100) / 700 : undefined, up, lean: w ? 5 : keyV17(t, [[1500, 5], [1900, 12], [2400, 12], [2900, 3]]), eyes: w ? 'happy' : 'open', mouth: w ? 'grin' : 'smile', look: [.7, .4], brow: 'up', near: { at: t < 100 ? [480, 440] : hand, hand: t < 1900 ? 'fist' : 'open', turn: t < 1900 ? -30 : 10 } }));
      coin(t < 100 ? 462 : t < 1900 ? hand[0] + 18 : COUNTER_V22[0] - 16 + 104 * slide, t < 100 ? 404 : t < 1900 ? hand[1] - 36 : COUNTER_V22[1] - 30, slide * 250);
      king({ near: { rest: [12, -100], hand: 'fist' }, eyes: 'open', look: [.9, .1], mouth: 'smile', lean: 2 });
      keep({ mouth: t > 2300 ? 'grin' : 'smile', look: [.5, .8], near: t > 2200 ? { at: keyV17(t, [[2200, [1080, 560]], [2500, [1072, 500]]]), hand: 'flat', turn: -10 } : undefined });
      if (t >= 3200) next(3);
    });
    if (ok) c.pop(500, 130, 'one sack, please!', 46, 1900);
    return;
  }
  if (n === 3) {
    // four: thump
    const ok = playV17(c, 2900, 2800, t => {
      const lift = keyV17(t, [[300, [1040, 440]], [700, [984, 380]], [860, [966, 518]]]), thump = t > 860 && t < 1260 ? Math.sin((t - 860) / 400 * Math.PI * 2) * (1 - (t - 860) / 400) : 0;
      const arms = t > 1500 ? 1 : 0, q = keyV17(t, [[1700, 0], [2400, 1]]), at = [lift[0] - 84 * q, lift[1] + 120 * q];
      setV17($('sackV22'), { op: t > 250 ? 1 : 0, at: `translate(${f(at[0])},${f(at[1])}) scale(${f(1 + thump * .12)},${f(1 - thump * .16)})` });
      coin(1038, 480 - Math.max(0, thump) * 50, thump * 40);
      man(Object.assign({}, own, { x: 746 - 14 * q, face: 1, lean: keyV17(t, [[1400, 3], [1700, 10], [2400, -4]]), up: t > 860 && t < 1160 ? Math.sin((t - 860) / 300 * Math.PI) * 30 : 0, eyes: t > 860 && t < 1500 ? 'wide' : t >= 1500 ? 'happy' : 'open', mouth: t > 860 && t < 1500 ? 'o' : 'grin', brow: 'up', look: [.7, .2],
        near: t > 1400 ? { at: [at[0] - 10, at[1] - 66], hand: 'open', turn: 20 } : { at: keyV17(t, [[0, [876, 560]], [1400, [900, 470]]]), hand: 'open' }, far: arms ? { at: [at[0] - 20, at[1] - 128], hand: 'open', turn: -10 } : undefined }));
      keep({ mouth: t > 860 ? 'grin' : 'o', eyes: t > 860 ? 'happy' : 'wide', up: t > 860 && t < 1160 ? Math.sin((t - 860) / 300 * Math.PI) * 18 : 0, near: t > 250 && t < 1100 ? { at: [lift[0] + 60, lift[1] - 80], hand: 'open' } : { at: [1072, 500], hand: 'flat', turn: -10 }, far: t > 250 && t < 1100 ? { at: [lift[0] + 40, lift[1] - 130], hand: 'open' } : undefined });
      king({ near: { rest: [12, -100], hand: 'fist' }, eyes: t > 860 ? 'happy' : 'open', look: [.9, .1], mouth: 'grin', lean: 2, up: t > 860 && t < 1160 ? Math.sin((t - 860) / 300 * Math.PI) * 14 : 0 });
      if (t >= 2900) next(4);
    });
    if (ok) c.pop(480, 330, 'THUMP!', 72, 840);
    return;
  }
  // five: the coin rolls home, and the raider takes his sack home and is back
  // in time to be paid for the next day's work
  const ok = playV17(c, 5600, 5600, t => {
    const up = keyV17(t, [[200, [1038, 480]], [800, [968, 117]]]), q = Math.max(0, Math.min(1, (t - 900) / 2600)), r = runV22(q), rolling = t >= 850;
    coin(up[0], up[1], 0, rolling && t < 4700 ? 0 : 1);
    setV17($('rollV22'), { op: rolling && q < .8 ? 1 : 0, at: `translate(${f(r[0])},${f(r[1])}) rotate(${f(r[2])})` });
    setV17($('dropV22'), { op: rolling && q >= .8 && q < 1 ? 1 : 0, at: `translate(${f(r[0])},${f(r[1])}) rotate(${f(r[2])})` });
    keep({ near: t < 1100 ? { at: [up[0] + 20, up[1] + 24], hand: 'open', turn: -60 } : undefined, look: t > 900 && t < 3600 ? [.9, -.8] : [.6, .4], mouth: t < 3600 ? 'grin' : 'smile', eyes: 'open' });
    setV17($('chestV22'), { at: `translate(0,${f(t > 3500 && t < 3900 ? -Math.abs(Math.sin((t - 3500) / 200 * Math.PI)) * 8 : 0)})` });
    // the king watches it all the way, and takes it out again
    const dip = keyV17(t, [[3900, 0], [4250, 1], [4450, 1], [5100, 0]]), hk = [HIS_V22[0] + (170 - HIS_V22[0]) * dip, HIS_V22[1] + (540 - HIS_V22[1]) * dip];
    king({ turn: stepV17(t, [[0, 1], [2100, 0], [2500, -1], [4600, 1]]), look: t < 2100 ? [.6, -.9] : t < 2500 ? [0, -1] : t < 3300 ? [.5, -.9] : t < 4600 ? [.3, .9] : [.7, .2], eyes: t > 3500 && t < 3950 ? 'happy' : 'open', mouth: t > 3400 && t < 4600 ? 'grin' : 'smile', lean: keyV17(t, [[3900, 2], [4250, 7], [5100, 5]]), near: t < 3850 ? { rest: [12, -100], hand: 'fist' } : { at: hk, hand: 'open', turn: 34 + dip * 50 } });
    if (t >= 4450) coin(hk[0] + 24 - 14 * dip, hk[1] + 28, 0);
    // the raider: off with his sack, behind the king's back, and here again
    const out = t < 2500, x = out ? keyV17(t, [[250, 732], [2400, -260]]) : keyV17(t, [[2900, -260], [4300, 606]]), w = (t > 250 && t < 2400) || (t > 2900 && t < 4300), hop = w ? Math.abs(Math.sin(t / 130)) * 9 : 0;
    const el = $('man-man'), kg = $('man-king'), behind = t > 700 && t < 3900;
    if (behind !== !!(el.compareDocumentPosition(kg) & 4)) behind ? kg.before(el) : $('sackV22').after(el);
    if (behind !== !!($('sackV22').compareDocumentPosition(el) & 2 && $('sackV22').compareDocumentPosition(kg) & 4) ) { if (behind) el.before($('sackV22')); else el.before($('sackV22')); }
    const give = keyV17(t, [[4300, 0], [4800, 1]]);
    if (out) man(Object.assign({}, own, { x, up: hop, walk: w ? t / 420 : undefined, face: t > 250 ? -1 : 1, lean: 12, eyes: 'happy', mouth: 'grin', near: { rest: [20, -164], hand: 'fist' } }));
    else if (t < 4300) man(Object.assign({}, own, { x, up: hop, walk: w ? t / 360 : undefined, face: 1, lean: 9, eyes: 'wide', mouth: 'o', brow: 'up', near: { rest: [30, -110], hand: 'fist' } }));
    else man(waitV22({ near: { at: [PALM_V22[0] + 80 * (1 - give), PALM_V22[1] + 30 * (1 - give)], hand: 'flat', turn: 0 }, mouth: 'grin', eyes: t > 5000 ? 'wide' : 'happy' }));
    setV17($('sackV22'), { op: out ? 1 : 0, at: t < 250 ? 'translate(882,638)' : `translate(${f(x + 120)},${f(540 - hop)}) rotate(14)` });
    if (t >= 5600) next(0);
  });
  if (ok) { c.pop(560, 320, 'trundle, trundle…', 44, 1100); c.pop(220, 690, 'clink!', 60, 3480); c.pop(420, 130, 'next!', 50, 4900); }
}

/* ---------- the picture beside it: what a coin is worth (from 42-coins.js, with its labels given more room) ---------- */
function vCoinV22() {
  let s = vigSheet('What a Coin Is Worth', 510, 30);
  // one coin = one sack
  s += p5InkCoin(96, 150, 26) + note(150, 164, '=', 44, 'middle') + g('translate(206,184)', grainSack(50, 60));
  // the ground
  s += ln(40, 420, 560, 420, SEPIA, 2);
  for (const x of [60, 110, 240, 548]) s += pth(`M${x} 420 l4 -8 M${x + 6} 420 l2 -10 M${x + 12} 420 l-2 -8`, 'none', 1.2, SEPIA, { opacity: .7 });
  // the store, cut open: the back wall, sacks stacked to the roof
  let inside = rct(312, 214, 196, 206, '#efe0bf', 0, 'none') + pth('M302 220 L410 142 L518 220Z', '#efe0bf', 0, 'none');
  const rows = [[420, [336, 384, 432, 480]], [378, [348, 396, 444, 490]], [336, [336, 384, 432, 480]], [294, [348, 396, 444, 490]], [252, [336, 384, 432, 480]], [214, [364, 410, 456]], [178, [410]]];
  for (const [y, xs] of rows) for (const x of xs) inside += g(`translate(${x},${y})`, grainSack(y > 200 ? 42 : 36, y > 200 ? 42 : 32));
  // the walls and roof, cut through (hatched), and the hatch in the left
  // wall, its shutter propped open, a ledge under it
  const cut = (d) => pth(d, '#f6ead0', 1.8, SEPIA) + hatchFill(d, 'hatch', .5);
  let store = inside + cut('M300 420 L300 336 L312 336 L312 420Z') + cut('M300 296 L300 214 L312 214 L312 296Z') + cut('M508 214 L520 214 L520 420 L508 420Z');
  store += cut('M286 222 L410 128 L534 222 L518 222 L410 144 L302 222Z');
  store += pth('M300 296 L270 282 L272 276 L302 290Z', '#c9a46e', 1.6, SEPIA) + ln(286, 289, 296, 310, SEPIA, 1.4);
  store += rct(274, 336, 38, 7, '#c9a46e', 1.6, SEPIA);
  // the king's flag on the roof
  store += ln(410, 128, 410, 92, SEPIA, 2) + pth('M410 92 L446 98 L410 108Z', '#c96a5a', 1.4, SEPIA);
  s += g('translate(18,0)', store);
  // a raider outside, his coin held out; the sack he's swapped it for
  s += p5InkPerson(90, 420, 112, { tunic: '#c9b48a', fur: '#a87d53', give: true });
  s += p5InkCoin(128, 350, 9) + g('translate(232,420)', grainSack(40, 46));
  s += arrow(146, 340, 308, 312, 2.4) + note(212, 311, 'coin in', 24, 'middle', -10);
  s += arrow(296, 350, 254, 380, 2.4) + note(196, 398, 'sack out', 24, 'end');
  s += note(428, 456, 'always full', 28, 'middle');
  return s;
}
