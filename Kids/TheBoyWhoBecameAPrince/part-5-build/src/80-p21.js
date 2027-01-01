/* =====================================================================
   PAGE 21: THE MINT
   One long machine across the page, worked by tapping: pump, pump, the
   fire goes white; the silver runs down into the moulds; a blank rolls on
   to the die; CLANG; and the new coin spins into the bucket, tsss, and on
   to the king's pile. Each tap is the next step. The people are drawn with
   closeV20 and moved with playV20, from page 20's file.
   ===================================================================== */

// The smith with the hammer is a raider we know, in an apron; his helper,
// who holds the stamp, is the youngest of them.
const HAMMER_V21 = Object.assign({}, TP_DIGGERS[2], { apron: 'walnut', sleeves: 'rolled', ragged: false });
const HELPER_V21 = Object.assign({}, TP_DIGGERS[3], { sleeves: 'rolled', ragged: false });
// Where everybody stands (the feet are out of sight behind the bench), how
// big, which way they face, and how long the two parts of an arm are.
const WHO_V21 = {
  bellows: { sp: TP_SMITHS[1], x: 118, y: 764, k: 2.55, face: 1, l: [102, 98] },
  helper: { sp: HELPER_V21, x: 566, y: 742, k: 2.62, face: 1, l: [104, 104] },
  hammer: { sp: HAMMER_V21, x: 902, y: 762, k: 2.62, face: -1, l: [112, 106] },
  king: { sp: TP_KING2, x: 1112, y: 772, k: 2.42, face: -1, l: [112, 110] }
};
const DIE_V21 = [738, 604];
// Where a hand must be to hold (x, y) in the picture, measured the way
// reachV20 wants it: from that person's shoulder, as if they faced right.
function handV21(who, x, y) {
  const w = WHO_V21[who], S = closeV20(w.sp, w.k).S;
  return reachV20((x - w.x) * w.face - S[0], y - w.y - S[1], w.l[0], w.l[1]);
}
// An arm for one of them, drawn on its own so that it can go in front of
// the bench. name: its class; to: the place in the picture its hand holds.
function armForV21(who, name, to, hand) {
  const w = WHO_V21[who], S = closeV20(w.sp, w.k).S;
  return g(`translate(${f(w.x)},${f(w.y)}) scale(${w.face},1)`, g(`translate(${f(S[0])},${f(S[1])})`, armV20(w.sp, name, { l1: w.l[0], l2: w.l[1], w: who === 'helper' ? 26 : 30, pose: handV21(who, ...to), hand })));
}
// The same arm moved along a list of [milliseconds, [x, y]] in the picture.
function reachToV21(pg, who, name, keys) {
  const list = betweenV20(keys).map(([t, p]) => [t, handV21(who, ...p)]);
  for (const [k, i] of [['A', 0], ['B', 1]]) playV20(pg, pg.querySelector(`.${name}${k}`), 'transform', list.map(([t, a]) => [t, `rotate(${f(a[i])}deg)`]));
}

/* ---------- the coin ---------- */

// The king's head in profile, facing right, about 80 tall, centred on (0,0),
// with his square beard, his crown of towers, and (there is no kind way to
// put this) his nose. c: the colours { line, face, hair, crown }, sw: lines.
function kingHeadV21(c, sw) {
  const P = (d, fill) => pth(d, fill, sw, c.line);
  return P('M-26 40 C-26 30 -18 26 -12 24 L-12 8 L14 8 L14 24 C22 26 30 30 30 40Z', c.hair) +
    P('M-16 -14 L17 -15 L18 -8 C20 -6 33 1 32 6 C31 10 22 9 19 9 L19 16 L14 24 L-10 24 C-18 14 -20 0 -16 -14Z', c.face) +
    P('M-18 -14 L-5 -14 C-7 -4 -3 2 -3 10 L8 15 L20 14 L19 34 L-9 34 C-18 24 -24 4 -18 -14Z', c.hair) +
    P('M-20 -13 L20 -15 L19 -24 L-19 -22Z', c.crown) +
    P('M-19 -22 L-19 -35 L-9 -35.5 L-9 -23Z M-4 -23 L-4 -37 L6 -37 L6 -23.500Z M10 -23.5 L10 -36 L19 -36.5 L19 -24Z', c.crown) +
    circ(10, -5, 2.6, c.line, 0, 'none') + pth('M4 -11 L15 -12', 'none', sw, c.line) + pth('M11 19 L18 18.5', 'none', sw, c.line);
}
const SILVERS_V21 = { line: TP.ink, face: TP.snow[1], hair: '#7f93a6', crown: TP.snow[0] }, HOTS_V21 = { line: '#7c2f16', face: '#ffe9a0', hair: '#ee9a3c', crown: '#fff6cf' };
// A coin seen face on, r across its half, looking left. hot: fresh from
// the die, and glowing.
function coinV21(r, hot) {
  const c = hot ? HOTS_V21 : SILVERS_V21;
  let s = circ(0, 0, r, hot ? '#f6b84a' : tpFill('snow1', 'c'), 4, c.line) + circ(0, 0, r * .86, hot ? '#f9cd6a' : '#eef2f4', 2, c.line);
  for (let i = 0; i < 24; i++) s += circ(Math.cos(i * Math.PI / 12) * r * .93, Math.sin(i * Math.PI / 12) * r * .93, r * .028, c.line, 0, 'none');
  return s + g(`scale(${f(-r / 50 * 100) / 100},${f(r / 50 * 100) / 100})`, kingHeadV21(c, 2.6 * 42 / r));
}
// A coin lying flat. Centre (x, y).
function flatV21(x, y, r, fill = TP.snow[0]) { return pth(`M${x - r} ${y} v7 a${r} ${f(r * .36)} 0 0 0 ${2 * r} 0 v-7Z`, tpFill('snow1', 'c'), 3, TP.ink) + ell(x, y, r, r * .36, fill, 3, TP.ink) + ell(x, y, r * .68, r * .22, 'none', 1.6, TP.inkLight); }

/* ---------- the furnace ---------- */

// Flames filling the furnace's mouth, about 150 wide, foot at (0,0), in
// three colours from the outside in.
function flamesV21(h, dyes) {
  const A = 'M-76 0 C-92 -40 -70 -62 -66 -96 C-54 -78 -48 -84 -46 -112 C-30 -92 -28 -112 -22 -150 C-8 -122 -2 -128 6 -162 C18 -130 24 -122 30 -140 C40 -116 44 -98 52 -110 C64 -86 92 -46 76 0Z';
  const at = (k, j) => A.replace(/-?\d+(\.\d+)?/g, (() => { let i = 0; return n => f(n * (i++ % 2 ? k * h : j)); })());
  return tpShape(at(1, 1), dyes[0], 'c', 4) + tpShape(at(.72, .72), dyes[1], 'a', 3) + tpShape(at(.44, .46), dyes[2], 'c', 2.4);
}
// A lump of ore in the dish, streaked with silver.
function oreV21(x, y, w, a) { return g(`translate(${x},${y}) rotate(${a})`, tpOre(w)); }

// Four gold sparkles round whatever is ready to be tapped.
function readyV21(w, h) {
  return [[-w, -h, 17], [w, -h, 13], [-w, h, 12], [w, h, 17]].map(([x, y, r], i) => g(`translate(${x},${y})`, `<g class="beckV21" style="animation-delay:${i * -.3}s">${tpSpark(0, 0, r, 'weld1')}</g>`)).join('');
}
// Where the sparkles go before each step: the bellows (twice), the little
// gate, the hammer, and the coin.
const READY_V21 = [[160, 506, 100, 66], [160, 506, 100, 66], [497, 540, 44, 44], [738, 540, 66, 76], [738, 548, 62, 62]];

function pageV21() {
  let s = tpGround();
  // the workshop: lime-washed walls and great beams
  s += rct(0, 58, 1200, 560, tpFill('lime1', 'a'), 0, 'none');
  for (const x of [24, 668, 1180]) s += tpLimb(`M${x} 58 L${x} 620`, 24, 'walnut');
  s += tpLimb('M0 84 L1200 84', 24, 'walnut') + tpLimb('M668 250 L742 96', 15, 'walnut') + tpLimb('M668 250 L594 96', 15, 'walnut');
  // a small high window, with the town wall outside
  s += pth('M780 126 H900 V226 H780Z', 'url(#tp-linen)', 0, 'none') + tpCloud(834, 158, 66, 'snow') + tpWall(780, 900, 204, 226, { mw: 18, gw: 12, mh: 12 }) + tpLine('M780 126 H900 V226 H780Z', 5) + tpLimb('M840 128 V226', 7, 'walnut') + tpLimb('M770 232 H910', 9, 'walnut');
  // tongs and ladles on pegs, to jump about when the hammer lands
  s += tpLimb('M932 124 H1050', 9, 'walnut1');
  s += g('translate(956,126)', `<g class="swingV21">${tpLimb('M-3 0 L12 96', 6, 'slate1') + tpLimb('M5 0 L-10 96', 6, 'slate1') + circ(1, 32, 5, TP.slate[1], 2.6, TP.ink)}</g>`);
  s += g('translate(1022,126)', `<g class="swingV21">${tpLimb('M0 0 L0 56', 5, 'walnut1') + tpShape('M-20 54 H20 C20 84 -20 84 -20 54Z', 'slate', 'c', 3.4)}</g>`);

  s += tpLimb('M556 278 H668', 10, 'walnut1');

  // the furnace: a chimney, a clay dome and a great stone mouth
  let fur = `<g class="haloV21" style="opacity:0;pointer-events:none">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => { const a = -Math.PI * (i + .2) / 11.4, b = a - .13, q = (t, r) => `${f(372 + Math.cos(t) * r)} ${f(470 + Math.sin(t) * r)}`; return pth(`M${q(a, 90)} L${q(a, 1300)} L${q(b, 1300)} L${q(b, 90)}Z`, TP.weld[1], 0, 'none', { opacity: .55 }); }).join('')}</g>`;
  fur += tpStones(326, 418, 58, 262) + tpLine('M326 58 L326 262 M418 58 L418 262', 5);
  fur += tpShape('M254 372 C254 300 312 292 326 246 L418 246 C432 292 490 300 490 372Z', 'oat', 'c', 5) + pth('M286 340 q14 -26 32 -36 M440 300 q20 14 28 38', 'none', 3, TP.inkLight);
  fur += tpStones(246, 498, 366, 618, 42) + tpLine('M246 618 L246 366 L498 366 L498 618', 5);
  const mouth = 'M282 594 L282 486 A90 90 0 0 1 462 486 L462 594Z';
  fur += pth(mouth, tpFill('walnut', 'c'), 0, 'none') + `<clipPath id="mouthV21"><path d="${mouth}"/></clipPath><g clip-path="url(#mouthV21)">`;
  fur += `<g class="glow1V21" style="opacity:0">${pth(mouth, tpFill('madder', 'a'), 0, 'none')}</g><g class="glow2V21" style="opacity:0">${pth(mouth, tpFill('weld', 'a'), 0, 'none')}</g>`;
  fur += `<g class="fire0V21">${g('translate(372,586)', `<g class="lickV21">${flamesV21(.96, ['madder', 'tawny', 'tawny1'])}</g>`)}</g>`;
  fur += `<g class="fire1V21" style="opacity:0">${g('translate(372,588)', `<g class="lickV21">${g('scale(1.1,1)', flamesV21(1.16, ['madder', 'tawny', 'weld']))}</g>`)}</g>`;
  fur += `<g class="fire2V21" style="opacity:0">${g('translate(372,590)', `<g class="lickV21">${g('scale(1.3,1)', flamesV21(1.34, ['weld1', 'snow', 'snow']))}</g>`)}</g>`;
  // the dish, heaped with ore; when it is hot enough the silver runs out of
  // the rock and lies shining in the bottom
  fur += `<g class="ore0V21">${oreV21(330, 538, 46, 8) + oreV21(414, 540, 44, -14) + oreV21(372, 536, 52, 30) + oreV21(350, 506, 42, -20) + oreV21(394, 506, 44, 12) + oreV21(372, 478, 40, 0)}</g>`;
  fur += `<g class="ore1V21" style="opacity:0">${tpRock(334, 540, 34, 'walnut', 'b') + tpRock(372, 536, 40, 'walnut', 'a') + tpRock(410, 541, 32, 'walnut', 'b')}<g class="dripV21">${ell(352, 546, 5, 9, TP.snow[0], 2.4, TP.ink) + ell(394, 540, 5, 9, TP.snow[0], 2.4, TP.ink)}</g></g>`;
  fur += tpShape('M290 552 L454 552 C450 584 430 592 414 594 L330 594 C314 592 294 584 290 552Z', 'slate', 'c', 4.4);
  fur += ell(372, 553, 80, 10, TP.walnut[0], 4, TP.ink) + `<g class="poolV21" style="opacity:0">${ell(372, 553, 78, 9, '#ffffff', 3, TP.ink) + pth('M322 553 q14 -6 26 0 M388 555 q16 -6 34 -1', 'none', 3, TP.weld[0])}</g></g>` + tpLine(mouth.replace('Z', ''), 6);
  // the flare that leaps right out of the mouth when it roars
  fur += g('translate(372,560)', `<g class="flareV21" style="opacity:0;pointer-events:none">${g('scale(1.75,1)', flamesV21(2.1, ['madder', 'tawny', 'weld']))}${g('scale(1.1,1)', flamesV21(1.5, ['weld1', 'snow', 'snow']))}</g>`);
  s += `<g data-tap="mintV21" data-hint="no">${fur}</g>`;

  // everybody's bodies, behind the bench
  const parts = {};
  for (const k in WHO_V21) parts[k] = closeV20(WHO_V21[k].sp, WHO_V21[k].k);
  const stand = (k, name, usual, more = '', fars = '') => { const w = WHO_V21[k], G = parts[k]; return `<g class="jumpV21 ${name}JumpV21">${g(`translate(${f(w.x)},${f(w.y)}) scale(${w.face},1)`, `<g class="${name}BodyV21">${fars}${G.legs}${G.body}${headsV20(G, name, usual).replace(/<\/g><\/g>$/, more + '</g></g>')}</g>`)}</g>`; };
  const B = parts.bellows, tache = tpShape('M-8 -5 C8 -14 27 -4 25 15 C24 36 13 50 19 74 C0 64 -12 46 -14 26 C-16 12 -16 2 -8 -5Z', 'snow', 'b', 4) + pth('M4 4 C14 14 2 34 8 56 M-5 8 C2 20 -6 32 -2 44', 'none', 2.6, TP.inkLight);
  let ppl = stand('bellows', 'b', { eyes: 'open' }, g(`translate(${f(B.c[0] + B.r * .84)},${f(B.c[1] + B.r * .36)}) translate(${f(-B.neck[0])},${f(-B.neck[1])})`, `<g class="tacheV21">${g('scale(1.25)', tache)}</g>`));
  ppl += stand('helper', 'h', { eyes: 'open', mouth: 'line' }) + stand('king', 'k', { eyes: 'open', mouth: 'smile' });
  ppl += `<g class="jumpV21 sJumpV21">${armForV21('hammer', 'sf', [896, 560])}</g>` + stand('hammer', 's', { eyes: 'open' });
  s += `<g data-tap="mintV21" data-hint="no">${ppl}</g>`;

  // the bench they all work at: a thick oak top on a stone front
  let bench = tpShape('M-10 604 L1210 604 L1210 654 L-10 654Z', 'walnut1', 'c', 5) + tpShape('M-10 654 L1210 654 L1210 678 L-10 678Z', 'walnut', 'c', 4);
  bench += pth('M40 616 H230 M130 632 H300 M420 640 H520 M800 642 H900 M960 622 H1090 M1100 640 H1180', 'none', 2.4, TP.inkLight) + tpStones(0, 1200, 680, 744, 32) + pth('M0 682 H1200', 'none', 5, TP.ink);

  // the bellows: two boards with a leather bag between them, hinged at the
  // iron nose that blows into the fire
  let bel = tpLimb('M262 582 L300 578', 15, 'slate');
  bel += g('translate(0,612)', `<g class="bagV21" style="transform:scale(1,1)">${g('translate(0,-612)', tpShape('M46 444 C70 470 40 480 52 500 C30 520 62 530 46 552 C34 576 60 590 50 612 L262 604 L262 566Z', 'tawny', 'b', 4.4) + pth('M54 498 L258 576 M50 550 L258 588 M90 474 C100 510 88 550 96 606 M150 500 C158 530 150 566 156 606 M206 532 C212 556 206 582 210 604', 'none', 3, tpDarker(TP.tawny[0], .4)))}</g>`);
  bel += tpLimb('M34 616 L268 612', 17, 'walnut');
  bel += g('translate(262,566)', `<g class="boardV21" style="transform:rotate(0deg)">${tpLimb('M0 0 L-232 -130', 17, 'walnut1') + circ(-60, -34, 4, TP.ink, 0, 'none') + circ(-170, -95, 4, TP.ink, 0, 'none')}</g>`);
  bel += tpShape('M236 548 L284 556 L288 618 L238 620Z', 'slate', 'a', 4.4) + circ(262, 568, 8, TP.slate[1], 3, TP.ink);
  s += `<g data-tap="mintV21" data-hint="no">${bench}</g><g data-tap="mintV21"><g class="jumpV21 bJumpV21"><g class="ready0V21">${bel}</g>${armForV21('bellows', 'bf', bellowsHandsV21(0)[1])}${armForV21('bellows', 'bn', bellowsHandsV21(0)[0])}</g></g>`;
  // a puff of air out of the nose of the bellows
  s += g('translate(300,560)', `<g class="whooshV21" style="opacity:0;pointer-events:none">${pth('M0 0 q26 -14 50 -4 M4 14 q30 -8 58 4 M-2 28 q28 2 50 14', 'none', 6, TP.snow[0])}</g>`);

  // the gutter out of the dish, its little gate, the row of moulds, and the
  // slope down to the die
  let tray = tpShape('M440 566 L452 552 L556 580 L556 604 L540 606Z', 'slate', 'c', 4.4);
  tray += tpShape('M508 592 L530 574 L690 590 L712 604 L706 634 L508 634Z', 'oat', 'a', 4.6) + pth('M508 608 L706 612', 'none', 3, TP.inkLight);
  tray += pth('M536 585 L672 594', 'none', 10, TP.ink);
  const pit = [[552, 600], [612, 603], [670, 606]];
  for (const [x, y] of pit) tray += pth(`M${x - 6} ${y - 14} L${x - 2} ${y}`, 'none', 9, TP.ink) + ell(x, y, 25, 9, TP.walnut[0], 4, TP.ink);
  const line = (cls, d, w) => pth(d, 'none', w, '#ffffff', { class: cls, pathLength: 1, 'stroke-dasharray': '1 3', style: 'stroke-dashoffset:1' });
  const run = 'M446 559 L500 574 L534 584 L672 594';
  tray += line('runV21', run, 13).replace('#ffffff', TP.weld[0]) + line('runV21', run, 7);
  pit.forEach(([x, y], i) => { tray += g(`translate(${x},${y})`, `<g class="fill${i}V21" style="transform:scale(0)">${ell(0, 0, 23, 8, TP.weld[1], 3, TP.ink) + ell(0, 0, 16, 5, '#ffffff', 0, 'none')}</g><g class="set${i}V21" style="opacity:0">${ell(0, 0, 23, 8, TP.snow[1], 3, TP.ink) + pth('M-12 -1 q12 -5 24 0', 'none', 2.4, '#ffffff')}</g>`); });
  // the gate: a slate on a peg, across the gutter
  tray += g('translate(497,570)', `<g class="gateV21"><g class="ready2V21">${tpLimb('M0 -46 L0 -18', 7, 'walnut1') + circ(0, -50, 9, TP.madder[0], 3.4, TP.ink) + tpShape('M-15 -24 L15 -20 L15 8 L-15 2Z', 'slate1', 'b', 4)}</g></g>`);
  s += `<g data-tap="mintV21" data-hint="no"><g class="jumpV21">${tray}</g></g>`;

  // the stump and the lower die; the blank; the stamp in the helper's hands
  const [dx, dy] = DIE_V21;
  let die = tpShape(`M${dx - 50} 622 L${dx + 50} 622 L${dx + 58} 744 L${dx - 58} 744Z`, 'walnut', 'a', 5) + pth(`M${dx - 24} 642 L${dx - 28} 738 M${dx + 20} 640 L${dx + 24} 738`, 'none', 3, TP.inkLight) + ell(dx, 622, 50, 13, TP.walnut[1], 4.4, TP.ink);
  die += tpShape(`M${dx - 34} ${dy} L${dx - 34} 622 C${dx - 20} 632 ${dx + 20} 632 ${dx + 34} 622 L${dx + 34} ${dy}Z`, 'slate', 'c', 4) + ell(dx, dy, 34, 9, TP.slate[1], 4, TP.ink);
  const blank = circ(0, 0, 26, '#f4f6f6', 4, TP.ink) + circ(0, 0, 19, 'none', 2, TP.inkLight) + pth('M-10 -10 L8 -16', 'none', 4, '#ffffff');
  die += g(`translate(${dx},${dy - 2})`, `<g class="blankV21" style="transform:translate(0px,0px) scale(1,.34);opacity:0">${blank}</g>`);
  const coin = `<g class="flyV21" style="transform:translate(0px,0px);opacity:0"><g class="turnV21"><g class="spinV21">${`<g class="coldV21">${coinV21(40)}</g><g class="hotV21">${coinV21(40, true)}</g>`}</g></g></g>`;
  const stamp = tpShape('M-22 -92 L22 -92 L24 -76 L20 -72 L20 0 L-20 0 L-20 -72 L-24 -76Z', 'slate1', 'c', 4.4) + pth('M-10 -66 V-8 M8 -66 V-8', 'none', 2.4, TP.inkLight) + ell(0, 0, 20, 5, TP.slate[0], 3.4, TP.ink);
  s += `<g data-tap="mintV21" data-hint="no">${die}<g class="jumpV21 hJumpV21">${armForV21('helper', 'hf', stampHandsV21(1)[1])}${`<g class="stampV21" style="transform:${stampAtV21(1)}">${stamp}</g>`}${armForV21('helper', 'hn', stampHandsV21(1)[0])}</g></g>`;

  // the bucket, with water in it: its back, and then (over the coin) its front
  const bx = 914, by = 568;
  const bucketBack = ell(bx, by, 52, 15, TP.walnut[0], 4.4, TP.ink) + `<g class="waterV21">${ell(bx, by + 5, 46, 10, TP.woad[1], 0, 'none') + pth(`M${bx - 26} ${by + 4} q12 -6 24 0 q12 6 24 0`, 'none', 3, TP.snow[0])}</g>`;
  let bucket = pth(`M${bx - 52} ${by} A52 15 0 0 0 ${bx + 52} ${by} L${bx + 42} 656 A42 11 0 0 1 ${bx - 42} 656Z`, tpFill('walnut1', 'c'), 5, TP.ink);
  for (const d of [-26, 0, 26]) bucket += ln(bx + d, by + 15 - Math.abs(d) * .1, bx + d * .8, 664, TP.inkLight, 2.6);
  for (const [y, w] of [[596, 50], [638, 45]]) bucket += pth(`M${bx - w} ${y} A${w} 14 0 0 0 ${bx + w} ${y}`, 'none', 11, TP.ink) + pth(`M${bx - w + 1} ${y} A${w} 14 0 0 0 ${bx + w - 1} ${y}`, 'none', 5, TP.slate[1]);
  // the king's pile, on a red cushion. Up to five new coins, then it topples
  const px = 1022, py = 606;
  let pile = tpShape(`M${px - 62} 640 C${px - 76} 628 ${px - 70} 608 ${px - 54} 608 L${px + 54} 608 C${px + 70} 608 ${px + 76} 628 ${px + 62} 640 C${px + 30} 648 ${px - 30} 648 ${px - 62} 640Z`, 'madder', 'a', 4.4) + circ(px - 66, 612, 6, TP.weld[0], 3, TP.ink) + circ(px + 66, 612, 6, TP.weld[0], 3, TP.ink);
  for (const [x, y] of [[-36, 2], [36, 3], [-34, -6], [35, -5], [-37, -14], [2, 12], [1, 4], [3, -4]]) pile += flatV21(px + x, py + y, 27);
  for (let i = 0; i < 5; i++) pile += `<g class="more${i}V21" style="opacity:0">${flatV21(px + [1, 4, -2, 3, 0][i], py - 12 - i * 9, 27)}</g>`;
  pile += g(`translate(${px + 1},${py - 48})`, `<g class="topV21">${coinV21(38)}</g>`);
  s += `<g data-tap="mintV21" data-hint="no"><g class="jumpV21">${g('translate(0,-14)', bucketBack)}</g>${g(`translate(${dx},${dy - 44})`, coin)}<g class="jumpV21">${g('translate(0,-14)', bucket)}</g><g class="jumpV21"><g class="pileV21">${pile}</g></g>`;
  // the two arms that work in front of everything: the king's, and the
  // smith's with the hammer
  s += `<g class="jumpV21 kJumpV21">${armForV21('king', 'kf', [1106, 606])}${armForV21('king', 'kn', KINGREST_V21)}</g>`;
  const ham = g('rotate(90)', tpLimb('M0 26 L0 -124', 12, 'walnut1') + tpShape('M-46 -146 L46 -146 L50 -140 L50 -104 L46 -98 L-46 -98 L-50 -104 L-50 -140Z', 'slate', 'a', 5) + pth('M-36 -136 H30', 'none', 4, TP.slate[1]));
  s += `<g class="jumpV21 sJumpV21"><g class="hammerV21" style="transform:${hammerAtV21(HAMREST_V21)}"><g class="ready3V21">${ham}</g></g>${armForV21('hammer', 'sn', HAMREST_V21)}</g></g>`;
  // steam, splashes, and the sparkles that show what is ready
  for (const [x, y, w, i] of [[880, 540, 100, 0], [946, 534, 110, 1], [914, 504, 130, 2]]) s += g(`translate(${x},${y})`, `<g class="steam${i}V21" style="opacity:0;pointer-events:none">${puffV20(w, 'snow')}</g>`);
  // the robin, on her little shelf, who has to hold on
  s += `<g class="jumpV21">${tpRobin(600, 250, 1.1, false)}</g>`;
  s += READY_V21.map(([x, y, w, h], i) => g(`translate(${x},${y})`, `<g class="sparks${i}V21" style="opacity:0;pointer-events:none">${readyV21(w, h)}</g>`)).join('');
  return s + tpBorder('coins', tpSunAt(9));
}

/* ---------- where the hands and the tools are ---------- */

// The bellows: pushed down p (0 open, 1 shut): how far the top board has
// turned, and where the smith's two hands are on it.
function bellowsHandsV21(p) {
  const a = -p * 24.5 * Math.PI / 180, at = (x, y) => [262 + x * Math.cos(a) - y * Math.sin(a), 566 + x * Math.sin(a) + y * Math.cos(a)];
  return [at(-76, -54), at(-122, -80)];
}
// The stamp: held up clear of the die (1) or standing on it (0).
function stampAtV21(up) { return `translate(${f(DIE_V21[0] - up * 8)}px,${f(DIE_V21[1] - 4 - up * 62)}px) rotate(${f(up * -7)}deg)`; }
function stampHandsV21(up) { const x = DIE_V21[0] - up * 12, y = DIE_V21[1] - 4 - up * 62; return [[x - 14, y - 34], [x - 12, y - 58]]; }
// The hammer: [x, y of the hand, turn]. 0 is the handle lying to the left
// with the head at the end of it, flat on the stamp.
const HAMREST_V21 = [846, 408, 148], HAMUP_V21 = [890, 236, 168], HAMHIT_V21 = [DIE_V21[0] + 122, DIE_V21[1] - 146, 0];
function hammerAtV21([x, y, a]) { return `translate(${f(x)}px,${f(y)}px) rotate(${f(a + 180)}deg)`; }
const KINGREST_V21 = [1086, 540];

// Keys for the hammer, worked out for the hand as well.
function hammerV21(pg, keys) {
  const path = betweenV20(keys);
  playV20(pg, pg.querySelector('.hammerV21'), 'transform', path.map(([t, p]) => [t, hammerAtV21(p)]));
  reachToV21(pg, 'hammer', 'sn', keys.map(([t, p, e]) => [t, p, e]));
}
// The stamp and the helper's hands. keys: [milliseconds, [how far up], how]
function stampV21(pg, keys) {
  const path = betweenV20(keys);
  playV20(pg, pg.querySelector('.stampV21'), 'transform', path.map(([t, [u]]) => [t, stampAtV21(u)]));
  for (const [name, i] of [['hn', 0], ['hf', 1]]) {
    const list = path.map(([t, [u]]) => [t, handV21('helper', ...stampHandsV21(u)[i])]);
    for (const [k, j] of [['A', 0], ['B', 1]]) playV20(pg, pg.querySelector(`.${name}${k}`), 'transform', list.map(([t, a]) => [t, `rotate(${f(a[j])}deg)`]));
  }
}
// Puts the sparkles on step i, once everything has settled, and sets the
// thing itself wobbling.
function readyAtV21(pg, i) {
  for (let j = 0; j < 5; j++) { const e = pg.querySelector(`.sparks${j}V21`); if (e) e.style.opacity = j === i ? 1 : 0; }
  for (const k of [0, 2, 3]) pg.querySelector(`.ready${k}V21`).classList.toggle('wobV21', k === (i === 1 ? 0 : i));
  pg.querySelector('.spinV21').classList.toggle('whirlV21', i === 4);
}
function startV21(c) { readyAtV21(c.pg, c.pg._atV20 || 0); }

/* ---------- the five steps ---------- */

// 1 and 2: pump the bellows, and the fire goes from red to gold to white
function pumpV21(c, hot) {
  const pg = c.pg, q = k => pg.querySelector(k), G = closeV20(WHO_V21.bellows.sp, WHO_V21.bellows.k);
  readyAtV21(pg, -1);
  const keys = [[0, 0], [170, 1, 'in'], [300, 1], [620, 0]], path = betweenV20(keys.map(([t, p, e]) => [t, [p], e]));
  playV20(pg, q('.boardV21'), 'transform', path.map(([t, [p]]) => [t, `rotate(${f(-p * 24.5)}deg)`]));
  playV20(pg, q('.bagV21'), 'transform', path.map(([t, [p]]) => [t, `scale(1,${f((1 - p * .55) * 100) / 100})`]));
  for (const [name, i] of [['bn', 0], ['bf', 1]]) {
    const list = path.map(([t, [p]]) => { const h = bellowsHandsV21(p)[i]; return [t, handV21('bellows', h[0], h[1] - p * 44)]; });
    for (const [k, j] of [['A', 0], ['B', 1]]) playV20(pg, q(`.${name}${k}`), 'transform', list.map(([t, a]) => [t, `rotate(${f(a[j])}deg)`]));
  }
  // he puts his weight on it (his arms go down with him)
  const down = path.map(([t, [p]]) => [t, `translate(0px,${f(p * 44)}px)`]);
  playV20(pg, q('.bBodyV21'), 'transform', down);
  for (const k of ['bn', 'bf']) { const e = q(`.${k}A`).parentNode; playV20(pg, e, 'transform', path.map(([t, [p]]) => [t, `translate(${f(G.S[0])}px,${f(G.S[1] + p * 44)}px)`])); }
  playV20(pg, q('.whooshV21'), 'opacity', [[90, 0], [130, 1], [420, 1, 'ease-in'], [560, 0]]);
  playV20(pg, q('.whooshV21'), 'transform', [[90, 'translate(-20px,0px) scale(.6)', 'ease-out'], [560, 'translate(60px,-6px) scale(1.2)']]);
  // the fire
  if (!hot) {
    // (what is left from the last time round is cleared away)
    for (const i of [0, 1, 2]) { playV20(pg, q(`.set${i}V21`), 'opacity', [[0, q(`.set${i}V21`).style.opacity], [200, 0]]); q(`.fill${i}V21`).style.transform = 'scale(0)'; }
    playV20(pg, q('.poolV21'), 'opacity', [[0, q('.poolV21').style.opacity], [1, 0]]);
    q('.ore0V21').style.opacity = 1; q('.ore1V21').style.opacity = 0;
  }
  const [a, b] = hot ? ['.fire1V21', '.fire2V21'] : ['.fire0V21', '.fire1V21'];
  playV20(pg, q(a), 'opacity', [[150, 1], [300, 0]]);
  playV20(pg, q(b), 'opacity', [[150, 0], [260, 1]]);
  playV20(pg, q(b), 'transform', [[150, 'translate(0px,90px)', 'cubic-bezier(.2,.8,.3,1.4)'], [480, 'translate(0px,-16px)', 'ease-in-out'], [700, 'translate(0px,0px)']]);
  playV20(pg, q(hot ? '.glow2V21' : '.glow1V21'), 'opacity', [[150, 0], [320, 1]]);
  playV20(pg, q('.haloV21'), 'opacity', hot ? [[150, .35, 'ease-out'], [320, 1, 'ease-in-out'], [900, .6]] : [[150, 0, 'ease-out'], [320, .7, 'ease-in-out'], [800, .35]]);
  if (hot) {
    // the silver comes out of the rock
    playV20(pg, q('.ore0V21'), 'opacity', [[250, 1], [650, 0]]);
    playV20(pg, q('.ore1V21'), 'opacity', [[250, 0], [650, 1]]);
    playV20(pg, q('.poolV21'), 'opacity', [[350, 0], [800, 1]]);
  }
  playV20(pg, q('.flareV21'), 'opacity', hot ? [[160, 0, 'step-end'], [170, 1], [520, 1, 'ease-in'], [640, 0]] : [[0, 0], [1, 0]]);
  playV20(pg, q('.flareV21'), 'transform', [[160, 'scale(.5,.2)', 'cubic-bezier(.2,.8,.3,1.2)'], [330, 'scale(1,1)'], [440, 'scale(.94,.9)'], [640, 'scale(.5,.3)']]);
  // and his moustache gets the worst of it
  const far = hot ? 94 : 54;
  playV20(pg, q('.tacheV21'), 'transform', [[170, 'rotate(0deg)', 'ease-out'], [300, `rotate(${far}deg)`], [400, `rotate(${far - 22}deg)`], [500, `rotate(${far + 6}deg)`], [600, `rotate(${far - 20}deg)`], [700, `rotate(${far}deg)`, 'ease-in-out'], [1000, 'rotate(-16deg)', 'ease-in-out'], [1200, 'rotate(0deg)']]);
  playV20(pg, q('.bHeadV20'), 'transform', [[170, 'rotate(0deg)', 'ease-out'], [300, `rotate(${hot ? -16 : -8}deg)`], [700, `rotate(${hot ? -13 : -6}deg)`, 'ease-in-out'], [1000, 'rotate(0deg)']]);
  facesV20(pg, 'b', [[0, 0], [170, 1], [720, hot ? 2 : 0], [1300, 0], [1310, 0]]);
  if (hot) { facesV20(pg, 'h', [[200, 0], [260, 2], [1100, 0], [1110, 0]]); facesV20(pg, 's', [[200, 0], [260, 2], [1100, 0], [1110, 0]]); }
  c.soon(() => c.pop(hot ? 380 : 330, hot ? 176 : 190, hot ? 'ROOOAAAR!' : 'whoosh!', hot ? 104 : 76), 150);
  if (hot) c.soon(() => c.sparks(372, 430, 20, ['#fff4c0', '#eed27e', '#ffffff'], 300, 3), 200);
  c.soon(() => readyAtV21(pg, hot ? 2 : 1), hot ? 800 : 560);
}
// 3: up with the gate, and the silver runs
function runV21(c) {
  const pg = c.pg, q = k => pg.querySelector(k);
  readyAtV21(pg, -1);
  playV20(pg, q('.gateV21'), 'transform', [[0, 'translate(0px,0px)', 'ease-out'], [130, 'translate(0px,-44px)'], [1000, 'translate(0px,-44px)', 'ease-in'], [1150, 'translate(0px,0px)']]);
  pg.querySelectorAll('.runV21').forEach(e => { playV20(pg, e, 'strokeDashoffset', [[90, '1', 'ease-in'], [480, '0'], [820, '0', 'ease-in'], [1150, '-1']]); });
  playV20(pg, q('.poolV21'), 'opacity', [[500, 1], [1100, 0]]);
  [0, 1, 2].forEach(i => {
    playV20(pg, q(`.fill${i}V21`), 'transform', [[300 + i * 110, 'scale(.1)', 'ease-out'], [520 + i * 110, 'scale(1)']]);
    playV20(pg, q(`.fill${i}V21`), 'opacity', [[290, 1], [780, 1], [1000, 0]]);
    playV20(pg, q(`.set${i}V21`), 'opacity', i === 1 ? [[700, 0], [900, 1, 'step-end'], [960, 0]] : [[750, 0], [1000, 1]]);
  });
  // the middle one jumps up on its edge, rolls down the slope, and falls
  // flat on the die, where the stamp comes down on it
  playV20(pg, q('.blankV21'), 'opacity', [[950, 0, 'step-end'], [960, 1]]);
  playV20(pg, q('.blankV21'), 'transform', [[950, 'translate(-126px,1px) scale(1,.34) rotate(0deg)', 'ease-out'], [1090, 'translate(-122px,-62px) scale(1,1) rotate(0deg)', 'ease-in'], [1190, 'translate(-108px,-26px) scale(1,1) rotate(60deg)', 'ease-in'], [1560, 'translate(-4px,-25px) scale(1,1) rotate(360deg)'], [1640, 'translate(0px,0px) scale(1,.34) rotate(360deg)']]);
  stampV21(pg, [[1600, [1]], [1820, [0], 'in']]);
  playV20(pg, q('.hHeadV20'), 'transform', [[900, 'rotate(0deg)', 'ease-in-out'], [1500, 'rotate(12deg)']]);
  facesV20(pg, 'h', [[300, 0], [420, 2], [1500, 0], [1510, 0]]);
  c.soon(() => c.sparks(500, 560, 8, ['#ffffff', '#fff4c0'], 60, 2), 120);
  c.soon(() => c.pop(560, 712, 'glub, glub, glub', 54), 260);
  c.soon(() => readyAtV21(pg, 3), 1800);
}
// 4: CLANG, and everything jumps
function clangV21(c) {
  const pg = c.pg, q = k => pg.querySelector(k);
  readyAtV21(pg, -1);
  hammerV21(pg, [[0, HAMREST_V21], [190, HAMUP_V21, 'out'], [310, HAMHIT_V21, 'in'], [420, HAMHIT_V21], [560, [HAMHIT_V21[0], HAMHIT_V21[1] - 44, 14], 'out'], [960, HAMREST_V21]]);
  facesV20(pg, 's', [[0, 0], [200, 1], [480, 2], [1300, 0], [1310, 0]]);
  facesV20(pg, 'h', [[0, 0], [60, 1], [620, 2], [1500, 0], [1510, 0]]);
  facesV20(pg, 'b', [[300, 0], [320, 2], [1200, 0], [1210, 0]]);
  facesV20(pg, 'k', [[300, 0], [320, 1], [760, 2], [1400, 0], [1410, 0]]);
  // everything that is not nailed down
  const up = [34, 78, 62, 6, 46, 30, 84, 40, 70, 52, 38];
  pg.querySelectorAll('.jumpV21').forEach((e, i) => {
    // (two hands on one stamp, and two halves of one person, go together)
    const h = e.classList.contains('hJumpV21') ? 62 : e.classList.contains('sJumpV21') ? 0 : e.classList.contains('kJumpV21') ? 50 : e.classList.contains('bJumpV21') ? 40 : up[i % up.length] * .7;
    playV20(pg, e, 'transform', [[310, 'translate(0px,0px)', 'ease-out'], [430, `translate(0px,${f(-h)}px)`, 'ease-in'], [560, 'translate(0px,0px)', 'ease-out'], [630, `translate(0px,${f(-h * .25)}px)`, 'ease-in'], [700, 'translate(0px,0px)']]);
  });
  // the helper goes on ringing for some time
  const ring = [[700, 'translate(0px,0px)']];
  for (let i = 0; i < 12; i++) ring.push([730 + i * 40, `translate(${f((i % 2 ? -1 : 1) * (10 - i * .7))}px,0px)`]);
  playV20(pg, q('.hBodyV21'), 'transform', ring.concat([[1240, 'translate(0px,0px)']]));
  playV20(pg, q('.hHeadV20'), 'transform', [[300, 'rotate(12deg)'], [360, 'rotate(-14deg)', 'ease-in-out'], [1200, 'rotate(0deg)']]);
  pg.querySelectorAll('.swingV21').forEach((e, i) => playV20(pg, e, 'transform', [[310, 'rotate(0deg)', 'ease-out'], [450, `rotate(${30 - i * 12}deg)`, 'ease-in-out'], [750, `rotate(${-22 + i * 6}deg)`, 'ease-in-out'], [1050, 'rotate(12deg)', 'ease-in-out'], [1350, 'rotate(0deg)']]));
  // up with the stamp: and there is the coin
  stampV21(pg, [[330, [0]], [660, [0]], [880, [1], 'out']]);
  playV20(pg, q('.blankV21'), 'opacity', [[330, 1], [700, 1, 'step-end'], [710, 0]]);
  playV20(pg, q('.hotV21'), 'opacity', [[0, 1], [1, 1]]);
  playV20(pg, q('.coldV21'), 'opacity', [[0, 0], [1, 0]]);
  playV20(pg, q('.flyV21'), 'opacity', [[700, 0, 'step-end'], [710, 1]]);
  playV20(pg, q('.flyV21'), 'transform', [[700, 'translate(0px,40px) scale(1,.34)', 'ease-out'], [860, 'translate(0px,-96px) scale(1,1)', 'ease-in'], [1020, 'translate(0px,0px) scale(1,1)']]);
  c.soon(() => { c.pop(690, 182, 'CLANG!', 140); c.sparks(DIE_V21[0], DIE_V21[1] - 90, 26, ['#fff4c0', '#eed27e', '#ffffff', '#e0803a'], 260, 5); }, 300);
  c.soon(() => readyAtV21(pg, 4), 1000);
}
// 5: across the page, tsss, and on to the pile; and is it like him?
function coolV21(c) {
  const pg = c.pg, q = k => pg.querySelector(k), n = pg._coinsV21 || 0;
  readyAtV21(pg, -1);
  const X = 914 - DIE_V21[0], W = 546 - (DIE_V21[1] - 44), tall = n * 9, land = -26 - tall, PX = 1023 - DIE_V21[0];
  // (the way a thrown thing goes: fast, slow at the top, and fast again)
  const arc = (t0, t1, x0, y0, x1, y1, high, big) => { const out = []; for (let i = 0; i <= 10; i++) { const u = i / 10; out.push([t0 + (t1 - t0) * u, `translate(${f(x0 + (x1 - x0) * u)}px,${f(y0 + (y1 - y0) * u - high * 4 * u * (1 - u))}px) scale(${f((1 + big * 4 * u * (1 - u)) * 100) / 100})`]); } return out; };
  playV20(pg, q('.flyV21'), 'transform', arc(0, 600, 0, 0, X, W + 60, 330, .9).concat([[950, `translate(${X}px,${W + 60}px) scale(1)`]], arc(960, 1330, X, W + 40, PX, land, 170, .3).slice(1)));
  const turns = [];
  for (let i = 0; i <= 24; i++) turns.push([i * 55.4, `scale(${f(Math.cos(i * Math.PI / 4) * 100) / 100 || .04},1)`]);
  playV20(pg, q('.turnV21'), 'transform', turns);
  playV20(pg, q('.hotV21'), 'opacity', [[0, 1], [640, 1], [700, 0]]);
  playV20(pg, q('.coldV21'), 'opacity', [[0, 0], [600, 0, 'step-end'], [601, 1]]);
  // the one that was on top lies down, and the new one takes its place
  const full = n === 5;
  playV20(pg, q('.topV21'), 'opacity', [[1180, 1], [1240, 0]]);
  if (!full) playV20(pg, q(`.more${n}V21`), 'opacity', [[1200, 0], [1240, 1]]);
  q('.flyV21').style.opacity = 1;
  for (const [i, x, y] of [[0, -70, -130], [1, 56, -150], [2, -6, -220]]) {
    playV20(pg, q(`.steam${i}V21`), 'opacity', [[590, 0, 'step-end'], [600, 1], [1300, .9, 'ease-in'], [2100, 0]]);
    playV20(pg, q(`.steam${i}V21`), 'transform', [[590, 'translate(0px,30px) scale(.3)', 'ease-out'], [2100, `translate(${x}px,${y}px) scale(2.2)`]]);
  }
  playV20(pg, q('.waterV21'), 'transform', [[600, 'translate(0px,0px)', 'ease-out'], [680, 'translate(0px,-12px)', 'ease-in-out'], [900, 'translate(0px,0px)']]);
  playV20(pg, q('.pileV21'), 'transform', [[1330, 'translate(0px,0px)', 'ease-out'], [1390, 'translate(0px,7px)', 'ease-in-out'], [1500, 'translate(0px,0px)']]);
  facesV20(pg, 's', [[0, 0], [60, 2], [1300, 0], [1310, 0]]);
  facesV20(pg, 'h', [[0, 0], [60, 2], [1300, 0], [1310, 0]]);
  // the king leans over for a look, and then has to make sure
  const nose = [1036, 300], nose2 = [1023, 305];
  playV20(pg, q('.kHeadV20'), 'transform', [[300, 'rotate(-8deg)', 'ease-in-out'], [600, 'rotate(0deg)'], [1330, 'rotate(0deg)', 'ease-out'], [1600, 'rotate(17deg)'], [2150, 'rotate(17deg)', 'ease-in-out'], [2400, 'rotate(0deg)'], [3100, 'rotate(0deg)', 'ease-in-out'], [3350, 'rotate(15deg)'], [3800, 'rotate(15deg)', 'ease-in-out'], [4100, 'rotate(0deg)']]);
  facesV20(pg, 'k', [[200, 0], [1400, 2], [2500, 1], [3100, 2], [4000, 0], [4010, 0]]);
  reachToV21(pg, 'king', 'kn', [[2050, KINGREST_V21], [2400, nose], [2560, nose2], [2720, nose], [2880, nose2], [3040, nose], [3700, nose], [4050, KINGREST_V21]]);
  // and the fire dies down
  for (const [k, list] of [['.fire2V21', [[900, 1], [1700, 0]]], ['.glow2V21', [[900, 1], [1700, 0]]], ['.glow1V21', [[1500, 1], [2600, 0]]], ['.fire1V21', [[900, 0], [1500, 1], [1900, 1], [2700, 0]]], ['.fire0V21', [[1900, 0], [2500, 1]]], ['.haloV21', [[900, .6], [2200, 0]]], ['.ore1V21', [[1900, 1], [2600, 0]]], ['.ore0V21', [[1900, 0], [2600, 1]]], ['.set0V21', [[1900, 1], [2600, 0]]], ['.set2V21', [[1900, 1], [2600, 0]]]]) playV20(pg, q(k), 'opacity', list);
  c.soon(() => c.pop(700, 150, 'wheeee!', 66), 120);
  c.soon(() => { c.pop(880, 716, 'TSSSSS!', 84); c.sparks(914, 556, 12, ['#7da2c5', '#ffffff'], 120, 3); }, 590);
  c.soon(() => { if (!full) c.pop(1100, 712, 'tink!', 56); c.sparks(1022, 560, 8, ['#ffffff', '#fff4c0'], 70, 4); }, 1330);
  c.soon(() => c.pop(1010, 160, 'hmmmm…', 62), 2500);
  // the flying coin becomes the one on top of the pile
  const settle = () => {
    pg._coinsV21 = full ? 0 : n + 1;
    playV20(pg, q('.flyV21'), 'opacity', [[0, 1], [1, 0]]);
    playV20(pg, q('.topV21'), 'opacity', [[0, 1], [1, 1]]);
    q('.topV21').style.transform = `translate(0px,${-pg._coinsV21 * 9}px)`;
    if (full) for (let i = 0; i < 5; i++) q(`.more${i}V21`).style.opacity = 0;
  };
  if (full) c.soon(() => toppleV21(c), 1360);
  c.soon(settle, full ? 2000 : 1345);
  c.soon(() => readyAtV21(pg, 0), 1800);
}
// Six new coins is one too many: the pile goes over, and is stacked again.
function toppleV21(c) {
  const pg = c.pg;
  playV20(pg, pg.querySelector('.pileV21'), 'transform', [[0, 'translate(0px,0px)'], [600, 'translate(0px,0px)']]);
  for (let i = 0; i < 5; i++) playV20(pg, pg.querySelector(`.more${i}V21`), 'transform', [[0, 'translate(0px,0px)', 'ease-in-out'], [200, `translate(${i * 5}px,0px)`, 'ease-in'], [620, `translate(${-120 + i * 62}px,${150 + i * 9}px) rotate(${(i - 2) * 50}deg)`, 'step-end'], [640, 'translate(0px,0px)']]);
  c.pop(1060, 712, 'clatter!', 72, 150);
}
const STEPS_V21 = [
  { ms: 480, go: c => pumpV21(c, false) },
  { ms: 620, go: c => pumpV21(c, true) },
  { ms: 1840, go: runV21 },
  { ms: 800, go: clangV21 },
  // (longer when the pile is going to topple)
  { ms: pg => pg._coinsV21 === 5 ? 2050 : 1500, go: coolV21 }
];

/* ---------- beside page 21: how the king got on the coin ---------- */

// The stamp's face, with the king's head hollowed out of it; and the coin,
// with the king's head standing up on it. The same head, mirrored.
const DENT_V21 = { line: '#3b2c22', face: '#59616a', hair: '#454c54', crown: '#59616a' }, RAISED_V21 = { line: SEPIA, face: '#f8fafb', hair: '#c3cdd5', crown: '#ffffff' };
function vigV21() {
  let s = vigSheet('How the King Got on the Coin', 521, 31);
  const cy = 226, R = 92, L = 164, C = 436;
  // the coin, lying on its block, on the right
  let coin = rct(C - 112, cy - 112, 224, 224, '#c9a877', 2.4, SEPIA, { rx: 16 }) + hatchFill(`M${C - 112} ${cy - 112} h224 v224 h-224Z`, 'hatch', .16);
  coin += circ(C + 4, cy + 5, R, '#8c6a44', 0, 'none', { opacity: .5 }) + circ(C, cy, R, P5_SILVER, 3, SEPIA);
  const head = (k, c) => { let rim = ''; for (let i = 0; i < 28; i++) rim += circ(Math.cos(i * Math.PI / 14) * (R - 9), Math.sin(i * Math.PI / 14) * (R - 9), 3.4, c === DENT_V21 ? '#454c54' : '#ffffff', 1, c.line); return rim + g(`scale(${k * 1.72},1.72) translate(-2,1)`, kingHeadV21(c, 1.5)); };
  coin += g(`translate(${C},${cy})`, `<g class="faceV21">${g('translate(3,4)', g('scale(-1.72,1.72) translate(-2,1)', kingHeadV21({ line: '#8d98a1', face: '#8d98a1', hair: '#8d98a1', crown: '#8d98a1' }, 1.5)), { opacity: .6 }) + head(-1, RAISED_V21)}</g>`);
  // the stamp, opened back like the cover of a book so that its face shows
  const hinge = (L + C) / 2;
  let die = rct(L - 112, cy - 112, 224, 224, '#8d979e', 2.4, SEPIA, { rx: 16 }) + circ(L, cy, R, '#a9b3b9', 3, SEPIA) + g(`translate(${L},${cy})`, head(1, DENT_V21) + g('scale(1.72) translate(-2,1)', pth('M-16 -14 L-16 -34 M-4 -23 L-4 -36 M10 -23 L10 -35 M-18 -13 C-22 2 -18 24 -9 33', 'none', 2.4, '#2a2f34')));
  // its back, which is what you see once it has been shut
  const back = rct(C - 112, cy - 112, 224, 224, '#8d979e', 2.4, SEPIA, { rx: 16 }) + circ(C, cy, 54, '#a9b3b9', 2.4, SEPIA);
  s += coin;
  s += g(`translate(${hinge},0)`, `<g class="leafV21">${g(`translate(${-hinge},0)`, die)}</g>`);
  s += g(`translate(${hinge},0)`, `<g class="backV21" style="transform:scale(0,1)">${g(`translate(${-hinge},0)`, back)}</g>`);
  for (const y of [cy - 70, cy + 70]) s += rct(hinge - 22, y - 13, 44, 26, '#6d777e', 2, SEPIA, { rx: 8 }) + circ(hinge, y, 5, '#cfd6da', 1.6, SEPIA);
  // the hammer waits above
  s += g(`translate(${C + 96},96)`, `<g class="tapperV21" style="opacity:0">${ln(-6, 0, 62, 44, SEPIA, 15) + ln(-6, 0, 62, 44, '#a87d53', 10) + g('rotate(32)', rct(-46, -28, 42, 62, '#6d777e', 2.4, SEPIA, { rx: 6 }))}</g>`);
  s += note(L, 378, 'the stamp', 30, 'middle') + note(C, 378, 'the coin', 30, 'middle');
  s += note(L, 408, 'carved in, back to front', 24, 'middle') + note(C, 408, 'the right way round', 24, 'middle');
  s += arrow(270, 438, 330, 438, 3.4);
  s += note(300, 466, 'press', 26, 'middle');
  return `<g data-tap="pressV21">${s}</g>`;
}
// Shut, clang, open: a plain silver disc, and then there he is.
function pressTapV21(c) {
  const pg = c.pg, q = k => pg.querySelector(k);
  if (pg._pressingV21) return;
  pg._pressingV21 = true;
  const list = [];
  const play = (k, prop, l) => { if (!reduceMotion.matches) playV20(list, q(k), prop, l); };
  play('.faceV21', 'opacity', [[0, 1], [220, 0], [1500, 0, 'step-end'], [1510, 1]]);
  play('.leafV21', 'transform', [[420, 'scale(1,1)', 'ease-in'], [680, 'scale(0,1.06)', 'step-end'], [1850, 'scale(0,1.06)', 'ease-out'], [2150, 'scale(1,1)']]);
  play('.backV21', 'transform', [[680, 'scale(0,1.06)', 'ease-out'], [940, 'scale(1,1)'], [1240, 'scale(1,1)'], [1290, 'scale(1.02,.96)'], [1380, 'scale(1,1)'], [1560, 'scale(1,1)', 'ease-in'], [1850, 'scale(0,1.06)']]);
  play('.tapperV21', 'opacity', [[880, 0], [980, 1], [1500, 1], [1620, 0]]);
  play('.tapperV21', 'transform', [[880, 'translate(40px,-20px) rotate(30deg)', 'ease-in-out'], [1100, 'translate(40px,-20px) rotate(46deg)', 'ease-in'], [1240, 'translate(-70px,110px) rotate(-26deg)'], [1340, 'translate(-70px,110px) rotate(-26deg)', 'ease-out'], [1560, 'translate(40px,-20px) rotate(30deg)']]);
  if (reduceMotion.matches) c.pop(436, 240, 'clang!', 60);
  else c.later(() => { c.pop(436, 250, 'CLANG!', 66); c.sparks(436, 226, 14, ['#fff4c0', '#eed27e', '#ffffff'], 150, 5); }, 1240);
  setTimeout(() => { pg._pressingV21 = false; }, reduceMotion.matches ? 300 : 2200);
}
