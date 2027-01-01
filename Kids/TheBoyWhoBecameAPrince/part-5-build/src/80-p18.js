/* =====================================================================
   PAGE 18 · the king kept the rules as well: he waits his turn
   One queue, seen from near, at the hatch of the king's store: the small
   child with the bowl, the king, a goose, a farmer and a raider.
   (The people who can move are from 80-p17.js.)
   ===================================================================== */

// A bun, and half a bun with its soft inside showing. Foot at (0,0).
function bunV18(k = 1) {
  return g(`scale(${k})`, nearV17(tpShape('M-30 0 C-38 -34 -18 -44 0 -44 C18 -44 38 -34 30 0 Q0 6 -30 0Z', 'weld', 'a', 3.4) + pth('M-10 -34 L10 -22 M10 -34 L-10 -22', 'none', 3.6, TP.lime[0]) + pth('M-22 -20 q4 -12 12 -15', 'none', 2.4, TP.weld[1]), .9));
}
function halfBunV18(side = 1, k = 1) {
  return g(`scale(${side * k},${k})`, nearV17(tpShape('M0 2 C14 4 24 2 30 0 C38 -34 18 -44 2 -44 L-3 -32 L3 -22 L-4 -12Z', 'weld', 'a', 3.4) + tpShape('M0 2 L-4 -12 L3 -22 L-3 -32 L2 -44 C10 -40 11 -6 0 2Z', 'lime', 'c', 2.6), .9));
}
const bowlV18 = (inside = '') => nearV17(ell(0, -2, 22, 7, TP.walnut[0], 2.8, TP.ink)) + inside + nearV17(tpShape('M-22 -2 C-20 20 20 20 22 -2 Q0 8 -22 -2Z', 'walnut1', 'c', 2.8));

// The goose, waiting like everybody else. Her body stays where it is; her
// head can go anywhere. head: [x, y]; turn: degrees her beak points down;
// open: her beak is open; lump: how far down her neck something is going, 0 to 1.
const GOOSE_V18 = [528, 738];
function gooseNeckV18(head, turn = 0, open = 0, eye = 'open', lump = null) {
  const [hx, hy] = head, bx = GOOSE_V18[0] + 52, by = GOOSE_V18[1] - 164, dx = hx - bx, back = Math.max(-46, Math.min(20, -40 + Math.abs(dx - 40) * .3));
  const P0 = [bx, by], P1 = [bx + back, by - 70 + Math.max(0, hy - 420) * .5], P2 = [hx - 46, hy + 44], P3 = [hx - 8, hy + 4];
  const d = `M${f(P0[0] - 8)} ${f(P0[1] + 24)} L${f(P0[0])} ${f(P0[1])} C${f(P1[0])} ${f(P1[1])} ${f(P2[0])} ${f(P2[1])} ${f(P3[0])} ${f(P3[1])}`;
  let s = pth(d, 'none', 40, TP.ink) + pth(d, 'none', 33, TP.snow[0]);
  s += ell(bx - 3, by + 32, 25, 17, tpFill('snow', 'a'), 0, 'none') + pth(d, 'none', 2.4, TP.snow[1], { 'stroke-dasharray': '9 7' });
  if (lump !== null) {
    const t = 1 - lump, q = 1 - t, at = i => q * q * q * P0[i] + 3 * q * q * t * P1[i] + 3 * q * t * t * P2[i] + t * t * t * P3[i];
    s += circ(at(0), at(1), 27, TP.snow[0], 4, TP.ink) + pth(d, 'none', 30, TP.snow[0]);
  }
  let h = tpShape(`M14 4 L58 ${6 + open * 12} L20 ${14 + open * 5}Z`, 'weld', 'c', 3.4) + tpShape(`M16 -10 C34 -12 50 ${-4 - open * 6} 62 ${3 - open * 8} L16 9Z`, 'weld', 'a', 3.4) + tpShape('M-26 2 C-28 -26 12 -30 22 -10 C24 2 20 14 4 17 C-12 20 -26 16 -26 2Z', 'snow', 'a', 3.8);
  h += eye === 'shut' ? pth('M-4 -6 q7 7 14 0', 'none', 3.4, TP.ink) : circ(4, -7, 5.4, TP.ink, 0, 'none') + circ(6, -9, 1.8, '#fff', 0, 'none') + (eye === 'cross' ? pth('M-6 -19 L13 -12', 'none', 4, TP.ink) : '');
  return nearV17(s + g(`translate(${f(hx)},${f(hy)}) rotate(${f(turn)})`, h), .95);
}
function gooseBodyV18() {
  const [x, y] = GOOSE_V18;
  let s = '';
  for (const dx of [-16, 18]) s += tpLimb(`M${x + dx} ${y - 66} L${x + dx} ${y - 8}`, 8, 'weld') + tpShape(`M${x + dx - 8} ${y - 8} L${x + dx + 30} ${y - 4} L${x + dx + 30} ${y + 2} L${x + dx - 14} ${y + 2}Z`, 'weld', 'c', 3.4);
  s += tpShape(`M${x + 78} ${y - 170} C${x + 100} ${y - 110} ${x + 70} ${y - 50} ${x} ${y - 52} C${x - 60} ${y - 54} ${x - 84} ${y - 92} ${x - 122} ${y - 142} L${x - 84} ${y - 138} C${x - 46} ${y - 168} ${x + 10} ${y - 140} ${x + 36} ${y - 180}Z`, 'snow', 'a', 4.4);
  s += tpShape(`M${x + 34} ${y - 126} C${x + 32} ${y - 80} ${x - 20} ${y - 72} ${x - 96} ${y - 116} C${x - 60} ${y - 118} ${x - 30} ${y - 150} ${x + 34} ${y - 126}Z`, 'snow1', 'b', 3.6) + tpLine(`M${x + 16} ${y - 112} C${x} ${y - 96} ${x - 30} ${y - 94} ${x - 62} ${y - 104} M${x + 4} ${y - 122} C${x - 12} ${y - 110} ${x - 34} ${y - 108} ${x - 56} ${y - 112}`, 2.6);
  return nearV17(s, .95);
}
// The lion's arm, reaching over everybody from behind, and one enormous toe
// pointing. The tip of its claw is at (598, 152).
function lionArmV18() {
  let s = tpShape('M-40 10 C120 34 250 40 350 42 L372 232 C250 230 90 214 -40 196Z', 'weld1', 'a', 5);
  s += pth('M20 76 q40 10 84 12 M60 150 q46 10 96 12 M180 104 q36 8 70 8 M210 170 q36 8 60 6', 'none', 3.4, TP.walnut[1]);
  // three toes curled under, and then the one that points
  for (const [x, y] of [[372, 236], [424, 238], [468, 222]]) s += pth(`M${x - 14} ${y + 14} l8 24 l14 -26Z`, TP.snow[0], 3.6, TP.ink) + tpShape(`M${x - 38} ${y - 40} C${x - 46} ${y + 4} ${x - 30} ${y + 26} ${x - 2} ${y + 24} C${x + 26} ${y + 22} ${x + 36} ${y - 6} ${x + 26} ${y - 40}Z`, 'weld1', 'b', 4.6);
  s += tpShape('M334 128 C322 56 372 24 430 40 C482 52 540 88 566 120 C586 144 574 176 546 180 C520 184 500 180 486 196 C466 220 390 226 356 202 C340 188 336 156 334 128Z', 'weld1', 'c', 5) + tpLine('M430 158 C460 172 486 178 508 178', 4);
  s += pth('M566 122 C588 124 604 142 610 154 C596 164 582 172 566 172 C580 158 578 138 566 122Z', TP.snow[0], 3.8, TP.ink) + pth('M536 116 q14 14 10 36 M392 76 q24 -12 48 0', 'none', 3.4, TP.walnut[1]);
  return nearV17(s, .95);
}
// The rule, for people who can't read: one behind another, and the last of
// them has a crown on.
function ruleBoardV18() {
  let s = tpLine('M40 14 L105 -26 L170 14', 4) + circ(105, -28, 6, TP.slate[0], 3, TP.ink) + tpShape('M0 12 L210 12 L210 142 L0 142Z', 'walnut1', 'c', 4.6) + tpShape('M12 24 L198 24 L198 130 L12 130Z', 'lime', 'a', 3);
  s += tpShape('M166 44 L190 44 L190 118 L166 118Z', 'oat1', 'b', 3) + tpShape('M166 62 L180 62 L180 82 L166 82Z', 'walnut', 'c', 2.4);
  [['madder', 22], ['sage', 30], ['woad', 25], ['weld', 32]].forEach(([c, h], i) => {
    const x = 142 - i * 34;
    s += tpShape(`M${x - 10} 118 L${x - 6} ${118 - h} L${x + 6} ${118 - h} L${x + 10} 118Z`, i === 3 ? 'madder' : c, 'a', 2.6) + circ(x, 110 - h, 9, TP_SKIN[[1, 0, 2, 1][i]], 2.6, TP.ink) + circ(x + 4, 109 - h, 1.6, TP.ink, 0, 'none');
    if (i === 3) s += tpShape(`M${x - 9} ${103 - h} L${x - 10} ${90 - h} L${x - 4} ${97 - h} L${x} ${88 - h} L${x + 4} ${97 - h} L${x + 10} ${90 - h} L${x + 9} ${103 - h}Z`, 'weld', 'c', 2.2);
  });
  return nearV17(s + tpLine('M20 118 H190', 2.6), .95);
}

/* ---------- the queue ---------- */

const KEEPER_V18 = TP_FOLK[1], FARMER_V18 = Object.assign({}, TP_FOLK[3], { kerchief: 'woad', trim: 'madder' }), RAIDER_V18 = TP_RAIDERS[2], CHILD_V18 = FAMILY_Sacks5.small;
// Where each of them stands and how, waiting.
const QUEUE_V18 = {
  raider: { x: 150, y: 735, k: 2.2, near: { rest: [34, -92], hand: 'flat', item: g('translate(8,-16) scale(.95)', bowlV18()) }, mouth: 'smile', look: [.6, .2] },
  farmer: { x: 348, y: 735, k: 2.2, near: { rest: [34, -88], hand: 'flat', item: g('translate(8,-16) scale(.95)', bowlV18()) }, turn: -1, mouth: 'grin', eyes: 'happy' },
  king: { x: 716, y: 736, k: 2.06, far: { rest: [34, -84], hand: 'open', turn: 30 }, near: { rest: [50, -116], hand: 'flat', item: g('translate(8,-16) scale(1.05)', bowlV18()) }, mouth: 'line', look: [.5, .5], brow: 'up' },
  child: { x: 890, y: 738, k: 1.76, near: { rest: [34, -66], hand: 'flat', item: g('translate(8,-14)', bowlV18()) }, mouth: 'smile', look: [.5, -.6], brow: 'up', head: -10 },
  keeper: { x: 1086, y: 664, k: 1.95, face: -1, turn: 0, mouth: 'smile', look: [0, .5] }
};
const qV18 = (who, more) => Object.assign({}, QUEUE_V18[who], more);
const BUNS_V18 = [[972, 470], [1034, 470]], GOOSEHEAD_V18 = [606, 424];

function pQueueV18() {
  const gy = 640, sx = 590, hatch = 'M942 262 H1170 V478 H942Z';
  let s = tpGround() + tpCloud(330, 120, 170, 'snow');
  // inside the walls: cottages, and the wall behind them
  s += tpHills([[-20, 300], [160, 270], [360, 296], [620, 262]], 'sage1', 'a', 6, 181) + tpWall(0, 600, 372, 500, { mw: 44, gw: 30, mh: 30 });
  s += pth('M0 498 H600 V742 H0Z', tpFill('sage', 'b'), 0, 'none') + tpLine('M0 498 H600', 3.4) + tpCottage(262, 536, { k: .95, smoke: true }) + tpTree(36, 540, 200, 'sage', 'a');
  // the store: one big corner of it, the rule, and the hatch
  s += wallV17(sx, 1200, 40, gy) + tpLine(`M${sx} 40 V${gy}`, 4.6);
  s += `<g class="boardV18"><g class="wobbleV18">${g('translate(604,74)', ruleBoardV18())}</g></g>`;
  s += `<clipPath id="hatchV18"><path d="M700 200 H1170 V478 H700Z"/></clipPath>` + pth(hatch, tpFill('walnut', 'c'), 0, 'none');
  // shelves inside, with sacks and pots
  s += nearV17(tpLimb('M946 352 H1168', 6, 'walnut1') + [[966, 'sack'], [1140, 'sack']].map(([x]) => tpAt(x, 347, tpSack(40, 44), 1, 1)).join(''), .9);
  s += `<g clip-path="url(#hatchV18)">${manV17('keeper', KEEPER_V18, qV18('keeper'))}</g>` + tpLine(hatch, 5);
  s += nearV17(tpShape('M930 250 L1182 250 L1200 206 L948 206Z', 'walnut1', 'c', 4.4) + tpLimb('M944 262 L956 212 M1168 262 L1184 212', 5, 'walnut') + tpShape('M916 476 H1194 V500 H916Z', 'walnut1', 'a', 4.4) + tpShape('M940 500 L976 500 L944 560Z M1134 500 L1170 500 L1166 560Z', 'walnut', 'c', 3.6), .95);
  // the tray, and the last two buns in the kingdom
  s += nearV17(tpShape('M936 464 H1070 L1062 476 H944Z', 'slate1', 'c', 3.6), .95) + BUNS_V18.map(([x, y], i) => `<g class="bun${i}V18" transform="translate(${x},${y})">${bunV18(.8)}</g>`).join('');
  // the ground they stand on, worn bare by a great many queues
  s += pth(`M0 ${gy} H1200 V742 H0Z`, tpFill('sage1', 'a'), 0, 'none') + tpLine(`M0 ${gy} H1200`, 3.8) + pth('M0 690 C200 676 700 668 1200 672 V742 H0Z', tpFill('oat1', 'c'), 0, 'none') + tpLine('M0 690 C200 676 700 668 1200 672', 2.8);
  s += `<g data-tap="queueV18" data-px="700" data-py="300">${rct(60, 220, 900, 520, 'transparent', 0, 'none')}`;
  s += manV17('raider', RAIDER_V18, qV18('raider')) + manV17('farmer', FARMER_V18, qV18('farmer')) + `<g class="kingV18">${manV17('king', TP_KING2, qV18('king'))}</g>`;
  s += `<g class="gooseV18">${gooseBodyV18()}</g><g class="neckV18">${gooseNeckV18(GOOSEHEAD_V18)}</g>` + g('translate(640,726) scale(1.3)', bowlV18());
  s += `<g class="childV18">${manV17('child', CHILD_V18, qV18('child'))}</g><g class="bitsV18"></g></g>`;
  s += `<g class="lionArmV18" transform="translate(-760,-150)">${lionArmV18()}</g>`;
  s += tpRobin(1150, 184, .95, true);
  return s + tpBorder('stones', tpSunAt(7.4));
}

// The king goes back to his place, pink to the ears, and somebody small is
// kind about it. Used at the end of both of his tries.
function patV18(t, t0) { return t > t0 && t < t0 + 900 ? Math.abs(Math.sin((t - t0) / 900 * Math.PI * 3)) * 22 : 0; }

function tapQueueV18(c) {
  const svg = c.svg, $ = q => svg.querySelector('.' + q), n = svg.turnV18 || 0;
  const move = (who, sp, more) => moveV17(svg, who, sp, qV18(who, more));
  const neck = (...a) => setV17($('neckV18'), { html: gooseNeckV18(...a) });
  const bowlWith = (x) => g('translate(8,-16) scale(1.05)', bowlV18(x));
  // after the buns are gone there is a new tray, and everybody is back in
  // line, before the king tries it on again
  const pre = svg.sharedV18 ? 1000 : 0;
  const ready = t => {
    const q = keyV17(t, [[0, 0], [800, 1]]);
    move('king', TP_KING2, { x: 700 + 16 * q, face: q < .5 ? -1 : 1, mouth: 'smile', eyes: 'happy' });
    move('child', CHILD_V18, { x: 812 + 78 * q, walk: q < 1 ? t / 500 : undefined, mouth: 'grin', eyes: 'happy', face: 1 });
    move('farmer', FARMER_V18, { turn: 1, eyes: 'happy', mouth: 'smile' });
    move('raider', RAIDER_V18, { mouth: 'grin', eyes: 'happy' });
    move('keeper', KEEPER_V18, { mouth: 'grin', eyes: 'happy', up: Math.sin(q * Math.PI) * 14 });
    BUNS_V18.forEach(([x, y], i) => setV17($(`bun${i}V18`), { html: bunV18(.8), at: `translate(${x},${f(y - 90 * (1 - keyV17(t, [[200 + i * 150, 0], [600 + i * 150, 1]])))})`, op: f(keyV17(t, [[200 + i * 150, 0], [300 + i * 150, 1]])) }));
    setV17($('bitsV18'), { html: '' });
    neck(GOOSEHEAD_V18);
  };

  if (n === 0) {
    // the first try: on tiptoe, past the child, as if nobody could see him
    const played = playV17(c, pre + 6000, pre + 2700, T => {
      if (T < pre) return ready(T);
      const t = T - pre;
      const x = keyV17(t, [[300, 716], [1500, 812], [3700, 812], [4500, 716]]), going = t > 300 && t < 1500, back = t > 3700 && t < 4500;
      const pink = keyV17(t, [[2100, 0], [2500, 1], [5200, 1], [6000, 0]]);
      const calm = { mouth: 'line', brow: 'up' };
      move('king', TP_KING2, Object.assign({}, calm, {
        x, blush: pink, lean: keyV17(t, [[200, 0], [700, 12], [1900, 12], [2300, -4], [3600, -4], [4500, 0]]),
        up: going ? Math.abs(Math.sin((t - 300) / 200 * Math.PI)) * 7 : 0,
        walk: going ? (t - 300) / 800 : back ? 1 - (t - 3700) / 800 : undefined,
        turn: stepV17(t, [[0, 1], [2150, .3], [2250, 0], [2950, -.6], [3050, -1], [4550, 0], [4650, 1]]),
        eyes: stepV17(t, [[0, 'open'], [300, 'happy'], [1500, 'open'], [2150, 'wide'], [3600, 'open'], [4900, 'happy'], [5900, 'open']]),
        look: stepV17(t, [[0, [.5, .5]], [100, [-.8, 0]], [1500, [.6, 0]], [2200, [0, 0]], [2950, [.6, -.9]], [3600, [.3, .8]], [4700, [.5, .7]]]),
        mouth: stepV17(t, [[0, 'line'], [300, 'smile'], [1600, 'line'], [2150, 'o'], [2950, 'sad'], [4750, 'smile'], [5900, 'line']]),
        brow: stepV17(t, [[0, 'up'], [2150, 'sad'], [4750, 'up']]),
        head: keyV17(t, [[2950, 0], [3150, 8], [3600, 8], [4500, 0]])
      }));
      // one by one, everybody turns and looks
      const turnTo = (t0, a, b) => keyV17(t, [[t0, a], [t0 + 560, b], [5300, b], [5900, a]]);
      const stare = { eyes: t > 1900 && t < 5100 ? 'wide' : 'open', brow: t > 1900 && t < 4600 ? 'down' : t > 4600 ? 'up' : 'flat', mouth: t > 1900 && t < 4600 ? 'line' : 'smile' };
      const cough = t > 2350 && t < 2950, hk = cough ? Math.abs(Math.sin((t - 2350) / 100)) * 7 : 0;
      move('farmer', FARMER_V18, t < 1500 || t > 5900 ? {} : Object.assign({ turn: turnTo(1500, -1, 1), look: [.8, 0], lean: keyV17(t, [[1600, 0], [2100, 8], [4700, 8], [5300, 0]]) }, stare));
      move('raider', RAIDER_V18, t < 1500 || t > 5900 ? {} : Object.assign({ look: [.8, 0], lean: keyV17(t, [[1600, 0], [2100, 9], [4700, 9], [5300, 0]]), head: hk, near: cough ? { rest: [30, -150 - hk], hand: 'fist' } : undefined }, stare, cough ? { mouth: 'o', eyes: 'shut' } : {}, cough ? {} : { near: QUEUE_V18.raider.near }));
      const up = keyV17(t, [[1500, 0], [2100, 1], [4700, 1], [5400, 0]]);
      neck([GOOSEHEAD_V18[0] + 16 * up, GOOSEHEAD_V18[1] - 104 * up], keyV17(t, [[1500, 0], [2100, 10], [4700, 10], [5400, 0]]), 0, up > .5 ? 'cross' : 'open');
      const pat = patV18(t, 4700), kind = t > 4450 && t < 5750;
      move('child', CHILD_V18, { turn: kind ? 1 : turnTo(1650, 1, -1), face: kind ? -1 : 1, head: kind ? -12 : -10, look: [.5, -.6], eyes: t > 1900 && t < 4450 ? 'wide' : kind ? 'happy' : 'open', mouth: t > 1900 && t < 4450 ? 'o' : 'smile', near: kind ? { at: [798, 568 - pat], hand: 'open', turn: -10 } : QUEUE_V18.child.near, far: kind ? QUEUE_V18.child.near : undefined });
      move('keeper', KEEPER_V18, { look: t > 1700 && t < 5000 ? [-.9, 0] : [0, .5], brow: t > 1900 && t < 4600 ? 'down' : 'flat', mouth: t > 1900 && t < 4600 ? 'line' : 'smile', far: t > 2000 && t < 4600 ? { rest: [26, -84], hand: 'fist' } : undefined, near: t > 2000 && t < 4600 ? { rest: [-16, -86], hand: 'fist', bend: 1 } : undefined });
      // and a toe as big as a shield points at the rule
      const tap = t > 3000 && t < 3600 ? Math.abs(Math.sin((t - 3000) / 200 * Math.PI)) : 0, arm = keyV17(t, [[2450, [-760, -150]], [2950, [0, 0]], [3750, [0, 0]], [4400, [-760, -150]]]);
      setV17($('lionArmV18'), { at: `translate(${f(arm[0] - tap * 24)},${f(arm[1])})` });
      setV17($('wobbleV18'), { at: `rotate(${f(t > 3000 && t < 4300 ? Math.sin((t - 3000) / 90) * 5 * (1 - (t - 3000) / 1300) : 0)} 709 46)` });
      if (t >= 6000) { svg.turnV18 = 1; svg.sharedV18 = false; }
    });
    if (played) { c.pop(950, 156, 'tip… toe…', 40, pre + 500); c.pop(250, 236, 'ahem!', 46, pre + 2350); c.pop(470, 300, 'tap! tap! tap!', 38, pre + 3000); c.pop(850, 480, 'pat, pat', 34, pre + 4700); }
    return;
  }
  if (n === 1) {
    // the second try: bent double behind his bowl. The goose has had enough.
    const played = playV17(c, 6000, 2600, t => {
      const x = keyV17(t, [[500, 716], [1700, 850], [2700, 850], [3900, 716]]), low = keyV17(t, [[150, 0], [500, 1], [2250, 1], [2500, 0]]), going = t > 500 && t < 1700, drag = t > 2600 && t < 3950;
      const pink = keyV17(t, [[2300, 0], [2600, 1], [5200, 1], [6000, 0]]);
      const hide = { rest: [keyV17(t, [[150, 50], [500, 60]]), keyV17(t, [[150, -116], [500, -178]])], hand: 'flat', turn: -62, item: g('translate(-2,-14) rotate(-74) scale(1.5)', bowlV18()) };
      move('king', TP_KING2, {
        x, drop: low * 22, lean: low * 22 + keyV17(t, [[2600, 0], [2900, -16], [3700, -16], [4000, 0]]), blush: pink,
        feet: drag ? [[2, 0, -24], [34, 0, -28]] : undefined, walk: going ? (t - 500) / 480 : undefined,
        near: low > .4 ? hide : QUEUE_V18.king.near, up: t > 2280 && t < 2580 ? Math.sin((t - 2280) / 300 * Math.PI) * 60 : 0,
        crown: t > 2280 && t < 2760 ? [0, -Math.sin((t - 2280) / 480 * Math.PI) * 30, 8] : [0, 0, 0],
        eyes: stepV17(t, [[0, 'open'], [2280, 'wide'], [4000, 'open'], [4800, 'happy'], [5900, 'open']]), mouth: stepV17(t, [[0, 'line'], [2280, 'o'], [4000, 'sad'], [4700, 'smile'], [5900, 'line']]), brow: stepV17(t, [[0, 'up'], [3900, 'sad'], [4700, 'up']]),
        look: stepV17(t, [[0, [.5, .5]], [2280, [-.6, 0]], [4000, [.3, .8]]]), turn: stepV17(t, [[0, 1], [4000, 0], [4650, 1]])
      });
      // the goose: up, along, HONK, and then she takes hold of his hem
      const hem = [x - 62, 612];
      const nk = keyV17(t, [[1100, GOOSEHEAD_V18], [1700, [640, 340]], [2200, [744, 300]], [2420, [744, 300]], [2640, [812 - 62 - 30, 596]]]);
      const hold = t > 2640 && t < 3950;
      neck(hold ? [hem[0] - 46, hem[1] - 14] : t >= 3950 ? keyV17(t, [[3950, [716 - 108, 598]], [4700, GOOSEHEAD_V18]]) : nk, keyV17(t, [[1700, 0], [2200, 4], [2640, 22], [3950, 22], [4600, 0]]), t > 2200 && t < 2520 ? 1 : hold ? .25 : 0, t > 1500 && t < 4300 ? 'cross' : 'open');
      const turnTo = (t0, a, b) => keyV17(t, [[t0, a], [t0 + 560, b], [5200, b], [5800, a]]);
      const face = { eyes: t > 2500 && t < 5000 ? 'happy' : 'wide', mouth: t > 2500 ? 'grin' : 'o', brow: 'up', look: [.8, 0] };
      move('farmer', FARMER_V18, t < 1000 || t > 5800 ? {} : Object.assign({ turn: turnTo(1000, -1, 1), lean: keyV17(t, [[1000, 0], [1600, 7], [5000, 7], [5700, 0]]) }, face));
      move('raider', RAIDER_V18, t < 1000 || t > 5800 ? {} : Object.assign({ lean: keyV17(t, [[1000, 0], [1600, 8], [5000, 8], [5700, 0]]) }, face));
      const pat = patV18(t, 4650), kind = t > 4300 && t < 5750;
      move('child', CHILD_V18, { turn: kind ? 1 : turnTo(1900, 1, -1), face: kind ? -1 : 1, head: kind ? -12 : -10, look: [.5, -.6], eyes: t > 1900 && t < 4000 ? 'wide' : t > 4000 && t < 5750 ? 'happy' : 'open', mouth: t > 2300 && t < 4300 ? 'grin' : 'smile', near: kind ? { at: [798, 568 - pat], hand: 'open', turn: -10 } : QUEUE_V18.child.near, far: kind ? QUEUE_V18.child.near : undefined });
      move('keeper', KEEPER_V18, { look: t > 1300 && t < 5200 ? [-.9, .2] : [0, .5], eyes: t > 2600 && t < 4800 ? 'happy' : 'open', mouth: t > 2600 && t < 5200 ? 'grin' : 'smile' });
      if (t >= 6000) svg.turnV18 = 2;
    });
    if (played) { c.pop(450, 210, 'HONK!', 84, 2230); c.pop(850, 480, 'pat, pat', 34, 4650); }
    return;
  }
  // his turn at last: the very last bun
  const played = playV17(c, 7000, 6400, t => {
    const b0 = throwV17(t, 500, 1050, [972, 420], [952, 606], 90), b1 = throwV17(t, 2350, 2900, [1034, 420], [942, 486], 90);
    const has = t > 1050, kx = keyV17(t, [[1400, 716], [2200, 832], [3500, 832], [4200, 700]]);
    // the child: a bun in the bowl, then out of the way to eat it, then back to the king with half
    const cx = keyV17(t, [[1100, 890], [1900, 1030], [5300, 1030], [6200, 812]]), cw = (t > 1100 && t < 1900) || (t > 5300 && t < 6200);
    const bun = has && t < 2000 ? g('translate(0,2)', bunV18(.52)) : '', munch = Math.max(0, Math.sin(t / 120)), eats = t >= 2000 && t < 5300, gives = t >= 5300;
    move('child', CHILD_V18, { x: cx, walk: cw ? t / 420 : undefined, face: t > 1900 ? -1 : 1, mouth: eats ? (munch > .5 ? 'o' : 'smile') : 'grin', eyes: has ? 'happy' : 'wide', head: -12,
      near: eats ? { rest: [26, -104 - munch * 6], hand: 'fist', item: g('translate(4,12)', halfBunV18(1, .6)) } : gives ? { at: [cx - 56, keyV17(t, [[5900, 610], [6300, 566]])], hand: 'flat', item: g('translate(8,-4)', halfBunV18(1, .7)) } : { rest: [34, -66], hand: 'flat', item: g('translate(8,-14)', bowlV18(bun)) },
      far: gives || eats ? { rest: [30, -62], hand: 'flat', item: g('translate(8,-14)', bowlV18(gives ? g('translate(0,2)', halfBunV18(-1, .5)) : '')) } : undefined });
    // the buns fly off the tray
    setV17($('bun0V18'), { at: t < 500 ? `translate(972,${f(keyV17(t, [[150, 470], [450, 420]]))})` : `translate(${f(b0[0])},${f(b0[1])}) scale(${f(1 - .35 * Math.min(1, (t - 500) / 550))})`, op: has ? 0 : 1 });
    setV17($('bun1V18'), { at: t < 2350 ? `translate(1034,${f(keyV17(t, [[2000, 470], [2300, 420]]))})` : `translate(${f(b1[0])},${f(b1[1])})`, op: t > 2900 ? 0 : 1 });
    const reach = t > 100 && t < 560 ? [972, keyV17(t, [[150, 462], [450, 410]]) + 6] : t > 1950 && t < 2420 ? [1034, keyV17(t, [[2000, 462], [2300, 410]]) + 6] : null;
    move('keeper', KEEPER_V18, { look: t < 1200 ? [-.6, .9] : [-.8, .2], mouth: t > 2400 ? (t < 3400 ? 'o' : 'grin') : 'smile', eyes: t > 4200 ? 'happy' : 'open', brow: 'up', near: reach ? { at: reach, hand: 'open' } : t > 2900 && t < 3900 ? { rest: [44, -122], hand: 'flat' } : undefined, far: t > 2900 && t < 3900 ? { rest: [-44, -122], hand: 'flat', bend: -1 } : undefined });
    // the king: served, and the bun is broken in half
    const facing = t > 3500 ? -1 : 1, got = t > 2900, broke = t > 4300, given = t > 4950, gone = t > 5350;
    const walk = (t > 1400 && t < 2200) ? (t - 1400) / 800 : t > 3500 && t < 4200 ? (t - 3500) / 700 : undefined;
    const K = { x: kx, walk, face: facing, eyes: 'happy', mouth: 'smile', brow: 'up' };
    if (!got) Object.assign(K, { eyes: t > 1400 ? 'wide' : 'open', mouth: t > 1400 ? 'grin' : 'line', near: QUEUE_V18.king.near });
    else if (t < 3500) Object.assign(K, { near: { rest: [50, -116], hand: 'flat', item: g('translate(8,-16) scale(1.05)', bowlV18(g('translate(0,2)', bunV18(.6)))) }, turn: t > 3150 ? -1 : 1, eyes: t > 3150 ? 'wide' : 'happy', mouth: t > 3150 ? 'o' : 'grin' });
    else {
      const pull = keyV17(t, [[4150, 0], [4300, 7], [4450, 46]]), out = keyV17(t, [[4500, 0], [4900, 1]]);
      const mid = [kx - 104, 436], nearAt = [mid[0] + pull * .7 - 0, mid[1]], farAt = [mid[0] - pull, mid[1] - pull * .2];
      const handOut = [farAt[0] + (560 - farAt[0]) * out, farAt[1] + (440 - farAt[1]) * out];
      const after = keyV17(t, [[5000, 0], [5500, 1]]);
      K.far = { at: [handOut[0] + after * 60, handOut[1] + after * 150], hand: 'open', item: !broke || given ? '' : g('translate(8,0)', halfBunV18(1, .86)) };
      K.near = { at: [nearAt[0] - after * 4, nearAt[1] + after * 20], hand: gone ? 'flat' : 'open', item: !broke ? g('translate(10,2)', bunV18(.86)) : gone ? '' : g('translate(8,0)', halfBunV18(-1, .86)) };
      if (t > 4980 && t < 6100) Object.assign(K, { eyes: 'wide', mouth: 'o', look: [.5, .6] });
      if (t >= 6100) { K.face = 1; K.mouth = 'grin'; K.near = { at: [734, 548], hand: 'open', turn: 20 }; K.far = { at: [806, 490], hand: 'open', turn: 20 }; K.look = [.5, .5]; }
    }
    move('king', TP_KING2, K);
    // behind him: hope, then none, then half a bun
    const sad = t > 2900 && t < 4300;
    move('farmer', FARMER_V18, { turn: 1, lean: keyV17(t, [[4400, 0], [4800, 9], [5200, 9], [5600, 0]]), eyes: t > 5000 ? 'happy' : sad ? 'open' : 'wide', mouth: sad ? 'sad' : t > 5600 ? (Math.sin(t / 110) > .3 ? 'o' : 'smile') : t > 4300 ? 'grin' : 'smile', brow: sad ? 'sad' : 'up', look: [.7, .3],
      near: t > 4450 ? (t < 5050 ? { at: [keyV17(t, [[4450, 440], [4900, 532]]), keyV17(t, [[4450, 540], [4900, 450]])], hand: 'open', item: given ? g('translate(8,2)', halfBunV18(-1, .86)) : '' } : { rest: [keyV17(t, [[5050, 74], [5500, 32]]), keyV17(t, [[5050, -118], [5500, -146]])], hand: 'fist', item: g('translate(3,8)', halfBunV18(1, .8)) }) : QUEUE_V18.farmer.near });
    move('raider', RAIDER_V18, { eyes: t > 5350 ? 'happy' : sad ? 'open' : 'wide', mouth: sad ? 'sad' : t > 5350 ? 'grin' : 'smile', brow: sad ? 'sad' : 'up', look: [.7, .2] });
    // and the goose helps herself to the other half
    const nk = keyV17(t, [[2900, GOOSEHEAD_V18], [3400, [600, 520]], [4750, [600, 528]], [5050, [580, 430]], [5250, [596, 424]], [5400, [596, 424]], [5700, [600, 380]], [6400, GOOSEHEAD_V18]]);
    neck(nk, keyV17(t, [[2900, 0], [3400, 10], [4750, 0], [5050, -8], [5250, 0], [5700, -34], [6400, 0]]), t > 4980 && t < 5350 ? 1 : 0, t > 5600 && t < 6500 ? 'shut' : 'open', t > 5600 && t < 6500 ? (t - 5600) / 900 : null);
    // his hands come in front of the goose while he breaks the bun and hands it over
    const inFront = t > 3500 && t < 5380, kg = $('kingV18'), gn = $('neckV18');
    if (inFront !== !!(gn.compareDocumentPosition(kg) & 4)) inFront ? gn.after(kg) : svg.querySelector('.gooseV18').before(kg);
    setV17($('bitsV18'), { html: t > 4300 && t < 5100 ? [-20, -6, 8, 22].map((d, i) => circ(600 + d * (1 + (t - 4300) / 500), 440 + (t - 4300) / 4 + i % 2 * 12, 4, TP.weld[1], 2, TP.ink)).join('') : '' });
    if (t >= 7000) { svg.turnV18 = 0; svg.sharedV18 = true; }
  });
  if (played) { c.pop(870, 560, 'plop!', 36, 1030); c.pop(1040, 250, 'the very last one!', 34, 2450); c.pop(250, 236, 'ohhh…', 40, 3000); c.pop(440, 190, 'half each!', 54, 4300); c.pop(470, 300, 'gulp!', 50, 5600); }
}

/* ---------- beside it: every stone holds the others ---------- */
// A little stone bridge. Tap: one stone is pulled out and they all tumble
// down; tap again: they all go back, and somebody walks over.
const ARCH_V18 = { cx: 300, cy: 424, r0: 186, r1: 246, a: .6, n: 9, heap: [[186, 376, -14], [238, 380, 20], [208, 334, -40], [294, 378, 84], null, [350, 380, -18], [386, 334, 30], [404, 380, 70], [300, 332, 8]] };
function archStoneV18(k) {
  const A = ARCH_V18, w = (Math.PI - 2 * A.a) / A.n, h = w / 2, p = (r, q) => `${f(r * Math.sin(q))} ${f(-r * Math.cos(q) + 216)}`;
  const d = `M${p(A.r0, -h)} L${p(A.r1, -h)} A${A.r1} ${A.r1} 0 0 1 ${p(A.r1, h)} L${p(A.r0, h)} A${A.r0} ${A.r0} 0 0 0 ${p(A.r0, -h)}Z`;
  return pth(d, k === 4 ? '#e8c25a' : k % 2 ? '#ddcca6' : '#cdb98f', 2.2, SEPIA) + hatchFill(d, 'hatch', .2);
}
// Where stone k is when the bridge stands: its middle, and how it is turned.
function archPlaceV18(k) {
  const A = ARCH_V18, w = (Math.PI - 2 * A.a) / A.n, q = -Math.PI / 2 + A.a + w * (k + .5);
  return [A.cx + 216 * Math.sin(q), A.cy - 216 * Math.cos(q), q * 180 / Math.PI];
}
const stoneAtV18 = ([x, y, a]) => `translate(${f(x)},${f(y)}) rotate(${f(a)})`;
function bridgeWalkV18(x) { const d = x - ARCH_V18.cx, A = ARCH_V18; return Math.abs(d) < 203 ? A.cy - Math.sqrt(A.r1 * A.r1 - d * d) : 285; }
function walkerV18(x, face, step) {
  const sw = Math.sin(step) * 9;
  return g(`translate(${f(x)},${f(bridgeWalkV18(x))}) scale(${face},1)`, pth(`M-2 -28 L${f(-sw - 2)} 0 M2 -28 L${f(sw + 2)} 0`, 'none', 4, SEPIA) + pth('M-9 -52 L9 -52 L12 -24 L-12 -24Z', '#7fa0bd', 2, SEPIA) + circ(0, -62, 11, '#e8c9a0', 2, SEPIA) + circ(5, -63, 1.8, SEPIA, 0, 'none') + pth('M-11 -64 Q0 -80 11 -66Z', '#9e2b2f', 1.8, SEPIA) + pth(`M0 -46 L${f(12 + sw * .3)} -34`, 'none', 3.4, SEPIA));
}
function vArchV18() {
  let s = vigSheet('Every Stone Holds the Others', 118, 30);
  s += `<g data-tap="archV18">${rct(40, 90, 520, 372, 'transparent', 0, 'none')}`;
  // the stream, and a bank on each side for the bridge to push against
  s += pth('M120 376 H480 V414 H120Z', '#a9c6d6', 0, 'none') + pth('M150 384 q10 -6 20 0 t20 0 M262 380 q10 -6 20 0 t20 0 M390 384 q10 -6 20 0 t20 0 M200 402 q10 -6 20 0 t20 0 M330 402 q10 -6 20 0 t20 0', 'none', 1.8, SEPIA, { opacity: .6 });
  for (const m of [-1, 1]) { const X = v => 300 + m * v, d = `M${X(258)} 285 L${X(203)} 285 L${X(154)} 319 L${X(150)} 414 L${X(258)} 414Z`; s += pth(d, '#c2cc92', 2.2, SEPIA) + hatchFill(d, 'hatch', .25) + pth(`M${X(236)} 285 l3 -9 M${X(228)} 285 l-1 -10`, 'none', 1.5, '#6f8a3a'); }
  s += `<g class="stonesV18">${Array.from({ length: 9 }, (_, k) => `<g transform="${stoneAtV18(archPlaceV18(k))}">${archStoneV18(k)}</g>`).join('')}</g>`;
  s += `<g class="walkV18">${walkerV18(72, 1, 0)}</g>`;
  s += `<g class="standV18">${note(300, 448, 'each one leans on the next', 27, 'middle')}</g><g class="fellV18" opacity="0">${note(300, 448, 'one gone: they all fall!', 27, 'middle')}</g>`;
  return s + '</g>';
}
function tapArchV18(c) {
  const svg = c.svg, $ = q => svg.querySelector('.' + q), stones = [...$('stonesV18').children], from = svg.sideV18 || 72, to = from < 300 ? 528 : 72;
  const words = down => { setV17($('standV18'), { op: down ? 0 : 1 }); setV17($('fellV18'), { op: down ? 1 : 0 }); };
  const away = [300, 126, 0];
  if (!svg.downV18) {
    playV17(c, 2700, 2700, t => {
      const wig = t < 500 ? Math.sin(t / 32) * 4 : 0;
      stones.forEach((el, k) => {
        const home = archPlaceV18(k);
        if (k === 4) return setV17(el, { at: stoneAtV18(keyV17(t, [[400, [home[0], home[1], wig]], [900, away]])) });
        const out = Math.abs(k - 4), t0 = 860 + out * 190, [hx, hy, ha] = ARCH_V18.heap[k], q = Math.max(0, Math.min(1, (t - t0) / 520));
        const sag = t > 820 && t < t0 ? Math.sin((t - 820) / 40) * 1.6 : 0, b = t > t0 + 520 ? Math.max(0, Math.sin((t - t0 - 520) / 230 * Math.PI)) * (t < t0 + 750 ? 10 : 0) : 0;
        setV17(el, { at: stoneAtV18([home[0] + (hx - home[0]) * q, home[1] + (hy - home[1]) * q * q + sag - b, home[2] + (ha - home[2]) * q]) });
      });
      setV17($('walkV18'), { html: walkerV18(from, from < 300 ? 1 : -1, 0), at: `translate(0,${f(t > 900 && t < 1300 ? -Math.sin((t - 900) / 400 * Math.PI) * 16 : 0)})` });
      words(t > 1100);
      if (t >= 2700) svg.downV18 = true;
    });
    return;
  }
  const played = playV17(c, 4600, 1700, t => {
    stones.forEach((el, k) => {
      const home = archPlaceV18(k), out = Math.abs(k - 4), t0 = 80 + (4 - out) * 230;
      if (k === 4) return setV17(el, { at: stoneAtV18(keyV17(t, [[1250, away], [1600, home]])) });
      setV17(el, { at: stoneAtV18(keyV17(t, [[t0, ARCH_V18.heap[k]], [t0 + 480, home]])) });
    });
    const x = keyV17(t, [[1800, from], [4500, to]]), on = t > 1800 && t < 4500;
    setV17($('walkV18'), { html: walkerV18(x, to > from ? 1 : -1, on ? t / 90 : 0) });
    words(t < 1600);
    if (t >= 4600) { svg.downV18 = false; svg.sideV18 = to; }
  });
  if (played) c.pop(300, 150, 'click!', 32, 1560);
}
