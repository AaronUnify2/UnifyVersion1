/* =====================================================================
   PAGE 36: HOME AGAIN, WITH ALL HIS SHIP COULD CARRY
   Low by the water at the end of the quay, where a small child is waiting.
   Each tap is the next step: the ship comes gliding in, and bump; down goes
   the anchor, SPLASH, and a fish gets a surprise; down goes the plank, and
   the books come down it, the owl riding on the pile; and then out she goes
   again for more.
   (The people who can move are from 80-p17.js; the ship is page 29's.)
   ===================================================================== */

// The water's top, the quay's top and its edge; how big the ship is; where
// the middle of it is, out at sea and at the quay.
const SEA_V36 = 588, QUAY_V36 = [526, 384], SHIP_V36 = { k: 1.55, out: 1092, home: 836 };
const CHILD_V36 = Object.assign({}, FAMILY_Sacks5.small), CHILDAT_V36 = { x: 76, y: 533, k: 1.8, face: 1, child: 1.36 };
// The king at the bow, on board: his feet are out of sight behind the castle.
const ABOARD_V36 = { x: -322, y: -176, k: 1.42, face: -1 };
// Where the plank goes, from the ship's rail down to the quay (the ship is
// at the quay), and the floor of the sea.
const PLANK_V36 = [[706, 446], [330, 524]], BED_V36 = 716;

// A big book lying flat, w long and h thick, its bottom-left corner at (0,0).
function bigBookV36(w, h, dye) {
  return tpShape(`M0 0 L0 ${-h} L${w} ${-h} L${w} 0Z`, dye, 'c', 3.4) + pth(`M${f(w * .12)} ${-h + 3} V-3 M${f(w * .2)} ${-h + 3} V-3 M${f(w * .84)} ${-h + 3} V-3`, 'none', 3, TP.weld[1]);
}
// The pile the owl sits on: four great books. Foot at (0,0), its middle.
const PILE_V36 = [[204, 30, 'madder', 4], [184, 24, 'weld', -8], [196, 28, 'sage', 6], [168, 22, 'madder1', -2]];
const PILEH_V36 = PILE_V36.reduce((n, b) => n + b[1], 0);
function pileV36(lean = 0) {
  let y = 0, s = '';
  PILE_V36.forEach(([w, h, dye, dx], i) => { s += g(`translate(${f(-w / 2 + dx + lean * i)},${f(-y)})`, bigBookV36(w, h, dye)); y += h; });
  return s;
}
// The owl on her pile. wings: 1 when they are up, for the ride.
const owlOnPileV36 = o => g(`translate(0,${-PILEH_V36 + 3}) scale(.84)`, tpOwl(o));
// Three books that come down first.
const LOOSE_V36 = [[92, 24, 'woad1'], [104, 26, 'madder'], [88, 22, 'sage1']];

// The fish. how: 'calm' | 'shock'.
function fishV36(how) {
  let b = `<g class="fishtailV36">${tpShape('M-40 0 L-76 -28 C-66 -8 -66 8 -76 28Z', 'weld', 'c', 4)}</g>`;
  b += tpShape('M-6 -24 C2 -44 20 -46 30 -40 L30 -22Z', 'weld', 'c', 3.6) + tpShape('M58 0 C40 -36 -26 -36 -48 0 C-26 36 40 36 58 0Z', 'madder1', 'a', 4.4);
  b += pth('M16 -24 C6 -10 6 10 16 24 M-4 -14 q-8 8 0 16 M-20 -10 q-8 8 0 16 M-8 6 q-8 6 0 12', 'none', 2.8, TP.madder[0]) + tpShape('M0 6 C-14 10 -22 22 -20 30 C-8 28 4 20 8 10Z', 'weld', 'a', 3.4);
  const big = how === 'shock';
  b += circ(36, -8, big ? 14 : 8.5, TP.snow[0], 3, TP.ink) + circ(big ? 36 : 38, -8, 4.4, TP.ink, 0, 'none');
  b += big ? ell(55, 9, 6, 8, '#8c2f2a', 3, TP.ink) + pth('M24 -30 q8 -8 20 -4', 'none', 3, TP.ink) : pth('M46 9 q6 3 9 -2', 'none', 3, TP.ink);
  return b;
}
// The ship: everything on it moves together. What is between the back and
// the front of it is the king, the owl, and the books.
function shipV36() {
  const S = p5Ship({ id: 'shipV36', sail: 'full', noAnchor: true }), K = SHIP_V36.k;
  const big = s => g(`scale(${-K},${K})`, nearV17(s, .8));
  // crates and piles of books, amidships, above the rail
  let load = '';
  for (const [x, y, n, w, sd] of [[170, -118, 7, 90, 361], [262, -118, 9, 84, 363]]) load += g(`translate(${x},${y}) scale(1.6)`, tpBookPile(0, 0, n, sd, w * .62));
  let s = big(S.back) + load + `<g class="pileV36" transform="translate(-52,-136)"><g class="owlAV36">${owlOnPileV36({ turn: -24 })}</g><g class="owlBV36" opacity="0">${owlOnPileV36({ pose: 'wings', eyes: 'big' })}</g><g class="owlCV36" opacity="0">${owlOnPileV36({ eyes: 'shut' })}</g>${pileV36()}</g>`;
  s += manV17('kingV36', KING_V32, kingAtV36());
  return s + big(S.front) + `<g class="anchorV36" transform="translate(-352,-38)"><g class="ropeV36"></g>${g('scale(1.6)', nearV17(p5TpAnchor(0, 0, 1), .8))}</g>`;
}
// The king at the bow, waving: q is how far over his hand is, -1 to 1.
// (The places are the ship's own.)
function kingAtV36(more) {
  return Object.assign({}, ABOARD_V36, { eyes: 'open', look: [.7, .3], mouth: 'grin', brow: 'up', lean: 4, near: { at: [-416, -452], hand: 'open', turn: -80 }, far: { at: [-392, -278], hand: 'fist', turn: 0 } }, more);
}
const childV36 = more => Object.assign({}, CHILDAT_V36, { eyes: 'wide', look: [.8, -.3], mouth: 'grin', brow: 'up', near: { at: [168, 330], hand: 'open', turn: -70 }, far: { rest: [22, -70], hand: 'open' } }, more);
// Where a place a little way along the plank is (0 the ship, 1 the quay).
const alongV36 = q => [PLANK_V36[0][0] + (PLANK_V36[1][0] - PLANK_V36[0][0]) * q, PLANK_V36[0][1] + (PLANK_V36[1][1] - PLANK_V36[0][1]) * q];
const SLOPE_V36 = -Math.atan2(PLANK_V36[1][1] - PLANK_V36[0][1], PLANK_V36[0][0] - PLANK_V36[1][0]) * 180 / Math.PI;
function plankV36() {
  const L = Math.hypot(PLANK_V36[0][0] - PLANK_V36[1][0], PLANK_V36[0][1] - PLANK_V36[1][1]) + 14;
  let s = tpShape(`M-10 0 L${f(L)} 0 L${f(L)} 15 L-10 15Z`, 'walnut1', 'a', 4.4);
  for (let x = 34; x < L - 20; x += 46) s += pth(`M${x} -1 v6`, 'none', 7, TP.ink);
  return s;
}

function pHomeV36() {
  let s = tpGround();
  s += tpCloud(210, 130, 170, 'snow') + tpCloud(470, 176, 110, 'snow');
  s += tpHills([[-20, 420], [140, 388], [330, 412], [520, 440], [700, 470], [900, 500]], 'sage1', 'a', 5, 361);
  s += tpCottage(238, 470, { k: .72, smoke: true }) + tpTree(486, 446, 92, 'sage', 'b');
  // the sea behind the ship
  s += pth('M0 486 H1200 V742 H0Z', tpFill('woad1', 'c'), 0, 'none') + tpLine('M384 486 H1200', 3.6) + p5Ripples(384, 1200, 486, 590, 3601, 'snow', 34);
  s += `<g data-tap="homeV36" data-px="660" data-py="200"><g class="shipV36" transform="translate(${SHIP_V36.out},${SEA_V36})">${shipV36()}</g></g>`;
  // the water cut open in front, so that we can see down into it
  const wave = 'M384 590 C430 580 470 598 520 590 S620 582 670 590 S770 600 820 590 S920 582 970 590 S1070 600 1120 590 S1180 586 1210 590';
  s += `<g data-tap="homeV36" data-hint="no">${pth(wave + ' V742 H384Z', tpFill('woad', 'c'), 0, 'none', { opacity: .74 })}`;
  s += tpShape(`M384 748 L384 ${BED_V36 + 8} C480 ${BED_V36 - 8} 560 ${BED_V36 + 10} 680 ${BED_V36} S900 ${BED_V36 + 12} 1000 ${BED_V36} S1140 ${BED_V36 + 6} 1210 ${BED_V36 - 2} V748Z`, 'oat1', 'b', 3.4);
  for (const [x, h, dye] of [[900, 76, 'sage'], [924, 54, 'sage1'], [1110, 84, 'sage'], [1134, 60, 'sage1'], [420, 50, 'sage']]) s += tpShape(`M${x - 7} ${BED_V36 + 10} C${x - 20} ${f(BED_V36 - h * .4)} ${x + 12} ${f(BED_V36 - h * .6)} ${x - 2} ${BED_V36 - h} C${x + 24} ${f(BED_V36 - h * .6)} ${x - 4} ${f(BED_V36 - h * .4)} ${x + 9} ${BED_V36 + 10}Z`, dye, 'a', 3);
  s += `<g class="sunkV36" opacity="0"></g>`;
  s += `<g class="fishV36" transform="translate(700,664)">${fishV36('calm')}</g><g class="bubV36"></g>`;
  s += tpLine(wave, 4) + pth('M430 604 q20 -8 40 0 M600 606 q20 -8 40 0 M860 604 q20 -8 40 0 M1040 606 q20 -8 40 0', 'none', 4, TP.snow[0]);
  s += `<g class="splashV36"></g></g>`;
  // the quay, a mooring post, and the plank waiting on its end beside it
  const [qy, qx] = QUAY_V36;
  s += wallV17(-10, qx, qy + 24, 744, 1.7) + tpLine(`M${qx} ${qy + 20} V744`, 5) + tpShape(`M-10 ${qy} L${qx + 8} ${qy} L${qx + 8} ${qy + 26} L-10 ${qy + 26}Z`, 'oat', 'a', 4.4);
  s += `<g data-tap="homeV36" data-hint="no"><g class="plankV36" transform="translate(338,524) rotate(-180)">${plankV36()}</g>${manV32('childV36', CHILD_V36, childV36())}`;
  LOOSE_V36.forEach(([w, h, dye], i) => { s += `<g class="loose${i}V36" opacity="0">${g(`translate(${-w / 2},0)`, bigBookV36(w, h, dye))}</g>`; });
  s += `<g class="rideV36" opacity="0"></g></g>`;
  s += nearV17(tpShape(`M352 ${qy + 4} L352 ${qy - 46} C352 ${qy - 64} 384 ${qy - 64} 384 ${qy - 46} L384 ${qy + 4}Z`, 'walnut', 'c', 4.4), 1);
  s += tpRobin(368, 444, .96, true);
  return s + tpBorder('waves', tpSunAt(18));
}

/* ---------- the steps ---------- */

// The places that change, put where they are for this moment. o.x: the ship;
// o.y: how far down it has bobbed; o.roll: degrees.
function shipAtV36(svg, x, y = 0, roll = 0) { setV17(svg.querySelector('.shipV36'), { at: `translate(${f(x)},${f(SEA_V36 + y)}) rotate(${f(roll)})` }); }
function splashV36(svg, t, t0, x, big) {
  const q = (t - t0) / 900; let s = '';
  if (q > 0 && q < 1) for (let i = 0; i < 11; i++) {
    const a = -Math.PI * (.12 + .76 * i / 10), v = big * (.7 + .5 * ((i * 7) % 5) / 4), px = x + Math.cos(a) * v * q * .9, py = SEA_V36 + Math.sin(a) * v * q * 1.9 + big * 1.9 * q * q;
    if (py < SEA_V36 + 14) s += tpShape(`M${f(px)} ${f(py - 20 * (1 - q * .5))} C${f(px + 16)} ${f(py - 2)} ${f(px + 12)} ${f(py + 13)} ${f(px)} ${f(py + 13)} C${f(px - 12)} ${f(py + 13)} ${f(px - 16)} ${f(py - 2)} ${f(px)} ${f(py - 20 * (1 - q * .5))}Z`, i % 2 ? 'snow' : 'woad1', 'a', 3.4);
  }
  setV17(svg.querySelector('.splashV36'), { html: s });
}
function bubblesV36(svg, t, t0, x, y, n = 6) {
  const q = (t - t0) / 1500; let s = '';
  if (q > 0 && q < 1) for (let i = 0; i < n; i++) { const p = q * 1.5 - i * .09; if (p > 0 && p < 1) { const Y = y - p * 110; if (Y > SEA_V36 + 8) s += circ(x + Math.sin(i * 2.4 + p * 7) * 14 + i * 5 - 14, Y, 5 + (i % 3) * 3, 'none', 3, TP.snow[0]); } }
  setV17(svg.querySelector('.bubV36'), { html: s });
}
const fishAtV36 = (svg, x, y, face, how) => setV17(svg.querySelector('.fishV36'), { at: `translate(${f(x)},${f(y)}) scale(${face},1)`, html: fishV36(how) });
const pileAtV36 = (svg, which, at, op = 1) => { setV17(svg.querySelector('.pileV36'), { at, op }); ['A', 'B', 'C'].forEach((k, i) => setV17(svg.querySelector(`.owl${k}V36`), { op: i === which ? 1 : 0 })); };
// The anchor: how far down it has gone; its rope goes back up to the ship.
function anchorV36(svg, d, turn = 0) {
  setV17(svg.querySelector('.anchorV36'), { at: `translate(-352,${f(-38 + d)}) rotate(${f(turn)})` });
  setV17(svg.querySelector('.ropeV36'), { html: d > 2 ? nearV17(tpLimb(`M0 -104 L0 ${f(-104 - d)}`, 5, 'oat1'), 1) : '' });
}
const AWAY_V36 = 1740, ANCHORDOWN_V36 = 150;

function tapHomeV36(c) {
  const svg = c.svg, $ = q => svg.querySelector('.' + q), n = svg.stepV36 || 0, { out, home } = SHIP_V36;
  const king = more => moveV17(svg, 'kingV36', KING_V32, kingAtV36(more)), child = more => moveV32(svg, 'childV36', CHILD_V36, childV36(more));
  const wave = t => ({ near: { at: [-416 + Math.sin(t / 110) * 26, -452 + Math.abs(Math.sin(t / 110)) * 8], hand: 'open', turn: -80 + Math.sin(t / 110) * 20 } });
  const wave2 = t => ({ near: { at: [166 + Math.sin(t / 95) * 20, 330], hand: 'open', turn: -70 + Math.sin(t / 95) * 20 }, up: 20 * Math.abs(Math.sin(t / 150)) });
  const next = k => { svg.stepV36 = k; };
  const pileHome = 'translate(-52,-136)';
  const fishSwim = t => { const q = t / 1600; fishAtV36(svg, 700 + Math.sin(q) * 60 - 0, 664 + Math.sin(q * 2.3) * 7, Math.cos(q) >= 0 ? 1 : -1, 'calm'); };

  if (n === 0) {
    // one: she comes gliding in, and bump
    const hit = 2300, ms = 4000;
    const ok = playV17(c, ms, 3000, t => {
      const q = Math.min(1, t / hit), x = out + (home - out) * (q * q * (3 - 2 * q) * .35 + .65 * q), b = wobbleV32(t, hit, 1500, 3);
      shipAtV36(svg, t < hit ? x : home + Math.abs(b) * 13, Math.sin(t / 260) * 3 * (1 - q) + b * 4, t < hit ? Math.sin(t / 420) * 1.1 : b * 2.6);
      const bump = t > hit && t < hit + 900;
      king(Object.assign(t < hit ? wave(t) : { near: { at: [-384, -270], hand: 'fist', turn: 0 } }, { lean: 4 + (t > hit ? 13 * Math.max(0, wobbleV32(t, hit - 90, 1100, 1.4)) : 0), crown: bump ? [5 * partV32(t, hit, hit + 120), 9 * partV32(t, hit, hit + 120), 13] : t >= hit + 900 ? [5 * (1 - partV32(t, hit + 900, hit + 1200)), 9 * (1 - partV32(t, hit + 900, hit + 1200)), 13 * (1 - partV32(t, hit + 900, hit + 1200))] : [0, 0, 0], eyes: bump ? 'shut' : 'open', mouth: bump ? 'o' : 'grin' }));
      pileAtV36(svg, bump ? 2 : 0, `translate(-52,${f(-136 - 16 * hopV32(t, hit, hit + 380))}) rotate(${f(b * 7)})`);
      child(Object.assign(t < hit ? wave2(t) : { near: { rest: [30, -74], hand: 'open' } }, t >= hit ? { up: 46 * hopV32(t, hit, hit + 420), mouth: bump ? 'o' : 'grin' } : {}));
      splashV36(svg, t, hit, 420, 44); fishSwim(t);
      if (t >= ms) { king({ near: { at: [-384, -270], hand: 'fist', turn: 0 } }); child({ near: { rest: [26, -74], hand: 'open' } }); next(1); }
    });
    if (ok) c.pop(262, 228, 'bump!', 76, hit - 40);
    return;
  }
  if (n === 1) {
    // two: splash! And there was somebody down there
    const fall = 700, wet = 1020, down = 1750, ms = 5200, AX = home - 352;
    const ok = playV17(c, ms, 2600, t => {
      const d = t < fall ? 0 : t < wet ? 80 * ((t - fall) / (wet - fall)) ** 2 : 80 + (ANCHORDOWN_V36 - 80) * partV32(t, wet, down);
      anchorV36(svg, d, Math.sin(t / 130) * (t > wet && t < down ? 8 : 0));
      shipAtV36(svg, home, t > wet ? 5 * wobbleV32(t, wet, 1200, 2) : 0, 1.4 * wobbleV32(t, wet, 1400, 2));
      king({ near: t < fall + 300 ? { at: keyV17(t, [[0, [-384, -270]], [420, [-450, -236]]]), hand: t < fall ? 'fist' : 'open', turn: 40 } : { at: keyV17(t, [[fall + 300, [-450, -236]], [1700, [-384, -270]]]), hand: 'fist', turn: 0 }, lean: keyV17(t, [[0, 4], [420, 17], [1400, 17], [2000, 4]]), look: t < 2800 ? [.5, .9] : [.7, .3], mouth: t > wet && t < 2400 ? 'o' : 'grin', eyes: t > wet && t < 2400 ? 'wide' : 'open' });
      splashV36(svg, t, wet, AX, 92);
      // the fish is swimming by when it lands right in front of his nose
      const fx = keyV17(t, [[0, 700], [900, 640], [1700, AX + 92], [2500, AX + 92], [2900, AX + 130], [3500, AX + 84], [4300, AX + 84], [5200, 700]]), jump = 30 * hopV32(t, down, down + 360);
      fishAtV36(svg, fx, 664 - jump, t < 4300 ? -1 : 1, t > down - 60 && t < 4200 ? 'shock' : 'calm');
      bubblesV36(svg, t, down + 60, AX + 30, 664, 8);
      child({ near: t > wet && t < 2700 ? { at: [164, 350], hand: 'open', turn: -60 } : { rest: [26, -74], hand: 'open' }, far: t > wet && t < 2700 ? { rest: [30, -84], hand: 'open', turn: -70 } : undefined, mouth: t > wet && t < 2400 ? 'o' : 'grin', up: 30 * hopV32(t, wet, 1400), look: [.9, .5] });
      if (t >= ms) next(2);
    });
    if (ok) { c.pop(262, 228, 'SPLASH!', 78, wet); c.pop(AX + 180, 640, '!', 90, down); }
    return;
  }
  if (n === 2) {
    // three: the plank, three books one after another, and then the owl
    const ms = 6600, flip = 800, ride = 3500, land = 4350;
    const ok = playV17(c, ms, 4000, t => {
      const th = Math.round(t < flip ? -180 + (SLOPE_V36 + 180) * (.35 * t / flip + .65 * (t / flip) ** 2) : SLOPE_V36 - 5 * Math.abs(wobbleV32(t, flip, 500, 1.5)));
      setV17($('plankV36'), { at: `translate(338,524) rotate(${t < flip + 500 ? th : f(SLOPE_V36)})` });
      shipAtV36(svg, home, 4 * wobbleV32(t, flip, 700, 2), 0);
      // three books: down the plank, off the end, and into the child's arms
      let held = 0;
      LOOSE_V36.forEach(([w, h], i) => {
        const t0 = 1100 + i * 620, q = (t - t0) / 420, el = $(`loose${i}V36`), top = LOOSE_V36.slice(0, i).reduce((v, b) => v + b[1], 0), rest = [176, 430 - top];
        if (q < 0) return setV17(el, { op: 0 });
        if (q < 1) { const [x, y] = alongV36(q * q); return setV17(el, { op: 1, at: `translate(${f(x)},${f(y - 1)}) rotate(${f(SLOPE_V36)})` }); }
        const p = throwV17(t, t0 + 420, t0 + 640, [322, 522], rest, 60), done = t >= t0 + 640;
        if (done) held = i + 1;
        setV17(el, { op: 1, at: `translate(${f(p[0])},${f(p[1] + (done ? 10 * hopV32(t, t0 + 640, t0 + 820) : 0))}) rotate(${f(done ? wobbleV32(t, t0 + 640, 500, 2) * 6 : (t - t0) * .9)})` });
      });
      const dip = [0, 1, 2].reduce((v, i) => v + 10 * hopV32(t, 1740 + i * 620, 1920 + i * 620), 0), fright = t > ride - 200 && t < land + 500;
      child({ near: { at: [190, 438 + dip], hand: 'flat', turn: 0 }, far: { at: [160, 438 + dip], hand: 'flat', turn: 0 }, mouth: fright ? 'o' : 'grin', look: [.9, fright ? -.2 : 0], lean: fright ? -7 : 2, x: CHILDAT_V36.x - 12 * partV32(t, ride - 200, land), up: 26 * hopV32(t, land, land + 300) });
      // the owl: a push, down she comes with her wings out, and a soft stop
      if (t < ride) pileAtV36(svg, t > ride - 500 ? 1 : 0, `translate(-52,${f(-136 - (t > ride - 500 ? 10 * hopV32(t, ride - 500, ride, 2) : 0))})`);
      else {
        const q = Math.min(1, (t - ride) / (land - ride)), p = alongV36(q * q), stop = t > land;
        pileAtV36(svg, 0, pileHome, 0);
        const X = stop ? 278 : Math.max(278, p[0] - 30), Y = stop ? QUAY_V36[0] : p[1] - 2;
        setV17($('rideV36'), { op: 1, at: `translate(${f(X)},${f(Y)}) rotate(${f(stop ? wobbleV32(t, land, 900, 2.5) * 6 : SLOPE_V36)})`, html: owlOnPileV36(stop ? (t > land + 700 ? { turn: t > land + 1100 ? -40 : 0, eyes: t > land + 1500 ? 'open' : 'big' } : { eyes: 'shut' }) : { pose: 'wings', eyes: 'big' }) + pileV36(stop ? 0 : -5) });
      }
      king({ near: t < 1000 ? { at: [-450, -240], hand: 'open', turn: 40 } : { at: [-384, -270], hand: 'fist', turn: 0 }, lean: t < 1000 ? 12 : 4, eyes: t > ride && t < land + 900 ? 'happy' : 'open', look: [.6, .6], mouth: 'grin' });
      if (t >= ms) next(3);
    });
    if (ok) { c.pop(480, 420, 'thump!', 52, flip); c.pop(560, 130, 'whooo-hoo!', 70, ride + 60); c.pop(278, 130, 'flump.', 60, land + 700); }
    return;
  }
  // four: the child carries the books away, the owl hops back on board, up
  // comes the plank, up comes the anchor, and out she goes for more
  const ms = 7600, up = 1900, turnT = 4300;
  const ok = playV17(c, ms, 1500, t => {
    // the pile trots off to the left, on the child's two feet, and comes back
    const w = keyV17(t, [[500, 0], [2300, -470]]), back = t > 5200, bx = keyV17(t, [[5400, -330], [6900, 0]]), walking = (t > 500 && t < 2300) || (t > 5400 && t < 6900), hop = walking ? 9 * Math.abs(Math.sin(t / 95)) : 0;
    const owlHop = t > 250;
    const P = { x: CHILDAT_V36.x + (back ? bx : w), up: hop, walk: walking ? t / 330 : undefined, face: back || t < 300 ? 1 : -1, lean: walking ? 5 : 2 };
    const fx = P.face, hands = back ? { near: { rest: [26, -74], hand: 'open' } } : { near: { at: [P.x + fx * 108, 438 - hop], hand: 'flat', turn: 0 }, far: { at: [P.x + fx * 82, 438 - hop], hand: 'flat', turn: 0 } };
    child(Object.assign(P, hands, t > 6900 ? wave2(t) : {}));
    LOOSE_V36.forEach((b, i) => { const top = LOOSE_V36.slice(0, i).reduce((v, q) => v + q[1], 0), q = t < 300 ? 1 : -1, e = keyV17(t, [[120, 1], [420, -1]]); setV17($(`loose${i}V36`), { op: t < 2400 ? 1 : 0, at: `translate(${f(P.x + 100 * e)},${f(430 - top - hop - (t < 420 ? 30 * hopV32(t, 120, 420) : 0))})` }); });
    // the big pile slides off after the child; the owl flies back to the ship
    const p = keyV17(t, [[250, [278, QUAY_V36[0] - PILEH_V36]], [900, [480, 335]], [1500, [home - 52, SEA_V36 - 136 - PILEH_V36]]]);
    setV17($('rideV36'), { op: t < 2500 ? 1 : 0, at: '', html: g(`translate(${f(278 + Math.min(0, keyV17(t, [[700, 0], [2300, -470]])))},${QUAY_V36[0]}) rotate(${f(t > 700 ? Math.sin(t / 80) * 1.4 : 0)})`, pileV36(t > 700 ? -3 : 0)) + (owlHop && t < 1500 ? g(`translate(${f(p[0])},${f(p[1] + 3 + Math.sin(t / 60) * 9)}) scale(.84)`, tpOwl({ pose: 'wings', eyes: 'open' })) : t < 1500 ? g(`translate(278,${QUAY_V36[0] - PILEH_V36 + 3}) scale(.84)`, tpOwl({ turn: -40 })) : '') });
    setV17($('plankV36'), { at: `translate(338,${f(524 - 4 * partV32(t, 1500, 2300))}) rotate(${f(SLOPE_V36 + (-180 - SLOPE_V36) * partV32(t, 1500, 2300))})` });
    anchorV36(svg, ANCHORDOWN_V36 * (1 - partV32(t, up, 2900)), t < 2900 ? Math.sin(t / 90) * 5 : 0);
    if (t > up + 500) splashV36(svg, t, up + 560, home - 352, 40);
    // out to sea, right out of the picture; and when she comes back into it
    // there are new books under the owl
    const away = t < turnT + 400, x = away ? keyV17(t, [[2700, home], [turnT + 300, AWAY_V36]]) : keyV17(t, [[turnT + 900, AWAY_V36], [ms, out]]);
    shipAtV36(svg, x, Math.sin(t / 240) * 3, Math.sin(t / 380) * 1.2 * (t < ms ? 1 : 0));
    // (no books under her until they have been to sea for some)
    pileAtV36(svg, 0, away ? `translate(-52,-44)` : pileHome, t > 1500 ? 1 : 0);
    king(Object.assign({}, t > 2700 ? wave(t) : { near: { at: keyV17(t, [[1500, [-384, -270]], [1900, [-450, -250]], [2700, [-384, -270]]]), hand: 'fist', turn: 20 } }, { turn: t > 2900 && t < turnT + 400 ? 1 : 1 }));
    fishSwim(t); if (t > 2900) bubblesV36(svg, t, 2900, 700, 640, 4);
    if (t >= ms) { shipAtV36(svg, out); fishAtV36(svg, 700, 664, 1, 'calm'); king({}); child({}); next(0); }
  });
  if (ok) { c.pop(560, 180, 'off for some more!', 60, 2600); }
}

/* ---------- the picture beside it: inside the ship (from 46-home.js, with
   fewer things in it, all of them bigger) ---------- */
function vInsideV36() {
  let s = vigSheet('Heavy Things Go Low', 536, 32);
  const WL = 292, D = 184, MID = 262;
  s += rct(36, WL, 528, 112, '#8fb8dc', 0, 'none');
  for (const [x, y] of [[52, 326], [506, 330], [60, 384], [500, 388]]) s += pth(`M${x} ${y} q9 -6 18 0 q9 6 18 0`, 'none', 2, '#3f6e9a', { opacity: .8 });
  const hull = `M84 ${D} C86 300 140 380 206 386 L394 386 C460 380 514 300 516 ${D}Z`;
  s += pth(`M66 ${D + 34} L90 ${D + 34} L104 350 L74 352Z`, '#8a6038', 2, SEPIA) + pth('M196 384 L404 384 L396 402 L204 402Z', '#6a4327', 2, SEPIA);
  s += pth(hull, '#efe1bf', 0, 'none');
  s += `<clipPath id="hullV36"><path d="${hull}"/></clipPath><g clip-path="url(#hullV36)">`;
  // the hold, packed with crates of books
  const r = rng(36);
  for (const [y, h] of [[326, 52], [384, 54]]) for (let x = 96; x < 510; x += 70) {
    s += rct(x, y - h, 66, h, '#c8a676', 2, SEPIA);
    for (let b = x + 5; b < x + 56;) { const w = 9 + r() * 5, bh = h - 10 - r() * 10; s += rct(b, y - 4 - bh, w, bh, ['#b03a2c', '#2d5a87', '#62804a', '#d4a22a', '#6a4327'][Math.floor(r() * 5)], 1.3, SEPIA); b += w + .6; }
  }
  s += rct(80, MID, 440, 8, '#a87d53', 1.8, SEPIA) + '</g>';
  // one hammock, with a sailor asleep in it
  s += ln(118, D + 6, 132, D + 24, SEPIA, 2) + ln(262, D + 6, 248, D + 24, SEPIA, 2);
  s += circ(152, D + 31, 13, '#e8c49a', 2, SEPIA) + pth(`M140 ${D + 27} Q148 ${D + 11} 165 ${D + 24}Z`, '#b03a2c', 1.8, SEPIA) + pth(`M149 ${D + 32} q4 3 7 0`, 'none', 1.8, SEPIA);
  s += pth(`M132 ${D + 24} Q190 ${D + 84} 248 ${D + 24} C226 ${D + 40} 190 ${D + 34} 164 ${D + 36} C150 ${D + 46} 140 ${D + 36} 132 ${D + 24}Z`, '#7da2c5', 2, SEPIA);
  s += note(176, D + 29, 'z', 20) + note(190, D + 22, 'z', 26);
  // three barrels
  for (const x of [358, 406, 454]) {
    s += pth(`M${x - 18} ${MID} C${x - 24} ${MID - 20} ${x - 24} ${MID - 38} ${x - 18} ${MID - 56} L${x + 18} ${MID - 56} C${x + 24} ${MID - 38} ${x + 24} ${MID - 20} ${x + 18} ${MID}Z`, '#b58a5c', 2, SEPIA) + ln(x - 21, MID - 14, x + 21, MID - 14, '#6d777e', 3.4) + ln(x - 21, MID - 43, x + 21, MID - 43, '#6d777e', 3.4);
  }
  // the mast, the deck, the two castles and the planks of the side
  s += rct(292, 92, 16, 292, '#6a4327', 2, SEPIA);
  s += pth(`M84 ${D} C86 300 140 380 206 386 L394 386 C460 380 514 300 516 ${D}`, 'none', 13, SEPIA) + pth(`M84 ${D} C86 300 140 380 206 386 L394 386 C460 380 514 300 516 ${D}`, 'none', 9, '#a87d53');
  s += rct(74, D - 5, 452, 10, '#a87d53', 2, SEPIA);
  for (const [a, b] of [[74, 166], [434, 526]]) { let d = `M${a} ${D - 5} L${a} 146`; for (let x = a; x < b - 4; x += 26.4) d += ` h13.2 v7 h13.2 v-7`; s += pth(d.replace(/ v-7$/, '') + ` L${b} ${D - 5}Z`, '#d9c49a', 2, SEPIA); }
  s += rct(222, 98, 156, 18, '#f7edd3', 2, SEPIA, { rx: 9 }) + [246, 280, 320, 354].map(x => ln(x, 98, x + 2, 116, SEPIA, 2)).join('');
  for (const [a, b] of [[36, 92], [508, 564]]) { let d = `M${a} ${WL}`; for (let x = a; x < b - 8; x += 18) d += ' q4.5 -5 9 0 q4.5 5 9 0'; s += pth(d, 'none', 2.6, '#3f6e9a'); }
  s += note(40, 128, 'hammock', 28) + ln(104, 136, 138, D + 12, SEPIA, 2) + note(560, 128, 'barrels', 28, 'end') + ln(470, 134, 420, MID - 62, SEPIA, 2);
  s += note(300, 431, 'books: the heaviest', 28, 'middle') + ln(238, 412, 238, 366, SEPIA, 2);
  s += note(300, 466, 'Weight low down stops a ship tipping over.', 26, 'middle');
  return s;
}
