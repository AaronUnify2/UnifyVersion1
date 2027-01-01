/* =====================================================================
   PAGE 38 · the great mill has stopped
   The mill of pages 39 and 40, from much nearer, with its front wall cut
   away: water, big wheel, big gear, little gear, stone. Nobody knows what is
   wrong. Tap each part in turn and the king tries it: yes, yes, yes… and
   aha! Three teeth have snapped off the little gear, and the gap has come
   round to face the big gear, so the big one turns and the little one
   doesn't. It isn't mended until page 40.
   Everything here ends in V38. The people are page 17's, seen from near.
   ===================================================================== */

// To three places, for sizes and fading (f keeps only one, and they would jump)
const fineV38 = n => Math.round(n * 1000) / 1000;

// The mill, from near: the middle of the waterwheel at (x, y), k times as big.
const MILL_V38 = { x: 208, y: 494, k: 1.32 };
const atMillV38 = (x, y) => [MILL_V38.x + x * MILL_V38.k, MILL_V38.y + y * MILL_V38.k];
const GEAR_V38 = atMillV38(MILL_Stopped5.bx, MILL_Stopped5.by), FLOOR_V38 = 720;
// Which teeth are gone: the ones that should be pushed by the big gear
const GONE_V38 = [9, 0, 1];

const KING_V38 = { id: 'king', sp: TP_KING3_OLD, x: 612, y: 724, k: 2.16 };
// The people who don't know, from the back to the front. at2 is where each
// one pokes his head in when the fault is found.
const CROWD_V38 = [
  { id: 'woman', sp: TP_WOMAN, x: 1152, y: 712, k: 2, at2: [1040, 10] },
  { id: 'smith', sp: TP_SMITHS[0], x: 930, y: 714, k: 2.08, at2: [846, 30] },
  { id: 'lord', sp: TP_LORD, x: 1052, y: 724, k: 2, at2: [944, 28] },
  { id: 'miller', sp: TP_MILLER_Stopped5, x: 812, y: 728, k: 2.1, at2: [772, 20] },
  { id: 'child', sp: FAMILY_Sacks5.small, x: 968, y: 736, k: 1.9, at2: [700, 12] }
];
function kingV38(more = {}) {
  const x = more.x || KING_V38.x;
  return Object.assign({ x, y: KING_V38.y, k: KING_V38.k, face: -1, lean: 10, head: 4, eyes: 'open', look: [.7, .3], brow: 'sad', mouth: 'line', near: { at: [x - 66, 404], hand: 'fist', turn: 250 }, far: { rest: [-44, -92], hand: 'fist', bend: 1 } }, more);
}
// Scratching their heads.
function crowdV38(w, more = {}) {
  const P = { x: w.x, y: w.y, k: w.k, face: -1, lean: 2, eyes: 'open', look: [.5, -.2], brow: 'sad', mouth: 'line' };
  const top = w.y - w.k * w.sp.H;
  if (w.id === 'woman') P.near = { rest: [18, -w.sp.H * .5], hand: 'fist' };
  else if (w.id === 'child') Object.assign(P, { eyes: 'wide', near: { rest: [24, -w.sp.H * .62], hand: 'fist', turn: 260 } });
  else if (w.id === 'lord') P.near = { at: [w.x - w.k * 14, top + w.k * 44], hand: 'fist', turn: 255 };
  else if (w.id === 'smith') P.near = { rest: [20, -w.sp.H * .52], hand: 'open', turn: 40 };
  else P.near = { at: [w.x - w.k * 1, top + w.k * 2], hand: 'open', turn: 210, bend: -1 };
  return Object.assign(P, more);
}

/* ---------- things ---------- */

// A tick in a round badge of wool, for a part that works.
function tickV38() { return circ(0, 0, 30, tpFill('snow', 'a'), 4, TP.ink) + pth('M-15 1 L-4 13 L16 -13', 'none', 14, TP.ink) + pth('M-15 1 L-4 13 L16 -13', 'none', 7.5, TP.sage[0]); }
// Water leaping up under the wheel: two heaps of foam with scalloped tops,
// and drops flying everywhere. q: 0 to 1, how far through.
function splashV38(q) {
  if (q <= 0 || q >= 1) return '';
  const up = Math.sin(q * Math.PI), r = rng(381);
  const heap = (cx, base, rx, h, n, dye) => {
    let d = `M${f(cx - rx)} ${base} `, px = cx - rx, py = base;
    for (let i = 1; i <= n; i++) {
      const a = Math.PI * (1 - i / n), x = cx + rx * Math.cos(a), y = base - h * up * Math.sin(a) * (i % 2 ? .9 : 1.1), R = Math.hypot(x - px, y - py) * .56;
      d += `A${f(R)} ${f(R)} 0 0 1 ${f(x)} ${f(y)} `; px = x; py = y;
    }
    return tpShape(d + 'Z', dye, 'c', 3.8);
  };
  let drops = '';
  for (let i = 0; i < 26; i++) {
    const a = -Math.PI * (.14 + r() * .72), v = 260 + r() * 260, x = 184 + (r() - .5) * 120 + Math.cos(a) * v * q * 1.2, y = 620 + Math.sin(a) * v * 1.7 * q + 560 * q * q, k = 9 + r() * 10;
    if (y < 680 && x > 20) drops += tpShape(`M${f(x)} ${f(y - k * 1.5)} C${f(x + k)} ${f(y - k * .2)} ${f(x + k * .8)} ${f(y + k)} ${f(x)} ${f(y + k)} C${f(x - k * .8)} ${f(y + k)} ${f(x - k)} ${f(y - k * .2)} ${f(x)} ${f(y - k * 1.5)}Z`, i % 2 ? 'snow' : 'woad1', 'c', 3);
  }
  return drops + heap(186, 694, 158, 196, 9, 'snow') + heap(186, 708, 142, 108, 9, 'woad1');
}
// The little waves on the stream, moved along by d.
function wavesV38(d, big = 0) {
  let s = '';
  for (const [x, y] of [[10, 676], [120, 690], [232, 674], [64, 712], [180, 722], [300, 708]]) { const X = ((x + d) % 380 + 380) % 380 - 20, h = 8 + big * 8; s += pth(`M${f(X)} ${y} c10 ${f(-h)} 20 ${f(-h)} 30 0 c10 ${f(h)} 20 ${f(h)} 30 0`, 'none', 3.6, TP.woad[1]); }
  return s;
}
// His magnifying glass, held over the place where the two gears meet: you
// see them twice as big, and the three missing teeth. a: how far the big gear
// has turned; j: the little gear's jiggle. The middle of the glass is at (0,0).
const LENS_V38 = { x: 322, y: 408, r: 158 };
function lensV38(a, j) {
  const M = MILL_Stopped5, K = MILL_V38.k * 1.95, mx = M.bx * .605, my = M.by * .605, R = LENS_V38.r;
  let s = tpLimb(`M${f(R * .76)} ${f(R * .62)} L${f(R * 1.2)} ${f(R * .98)}`, 20, 'walnut');
  s += circ(0, 0, R, tpFill('oat1', 'b'), 0, 'none');
  s += `<g clip-path="url(#glassV38)">${g(`scale(${K}) translate(${f(-mx)},${f(-my)})`, nearV17(g(`rotate(${f(a)})`, tpGearStopped5(M.big, 'weld', M.ang)) + g(`translate(${M.bx},${M.by}) rotate(${f(j)})`, tpGearStopped5(M.small, 'walnut', FIT_Stopped5, GONE_V38)), .6))}</g>`;
  s += pth(`M${f(-R * .74)} ${f(-R * .36)} C${f(-R * .62)} ${f(-R * .62)} ${f(-R * .36)} ${f(-R * .78)} ${f(-R * .1)} ${f(-R * .82)}`, 'none', 9, TP.snow[0], { opacity: .8 });
  return s + circ(0, 0, R, 'none', 20, TP.ink) + circ(0, 0, R, 'none', 13, TP.weld[0]);
}
// One broken tooth.
const toothV38 = () => tpShape('M-12 -8 L10 -9 L13 0 L8 8 L-12 8 L-7 0Z', 'walnut', 'c', 3.2);
function owlV38(o = {}) { return tpAt(1076, 560, tpOwl(Object.assign({ turn: -26 }, o)), 1, 1.5); }

/* ---------- the picture ---------- */

function pMillV38() {
  const { x, y, k } = MILL_V38, M = MILL_Stopped5;
  let s = tpGround() + tpCloud(1120, 128, 150, 'snow') + tpCloud(860, 112, 110, 'snow');
  s += tpHills([[700, 330], [860, 300], [1040, 320], [1220, 296]], 'sage1', 'a', 0, 3804);
  s += g('translate(836,356) scale(.42)', tpTallTower(0, 0, { id: 'stoppedV38t' })) + tpWall(770, 910, 322, 366, { mw: 20, gw: 13, mh: 14 });
  s += tpHills([[-20, 470], [300, 440], [700, 430], [940, 384], [1220, 400]], 'sage', 'b', 12, 3802);
  s += tpHills([[-20, 620], [600, 610], [900, 580], [1220, 592]], 'sage1', 'a', 16, 3803);
  // the owl, behind everybody, and much taller
  s += `<g class="owlV38">${owlV38()}</g>`;
  // the stream
  s += pth('M-20 650 L366 650 Q350 694 372 742 L-20 742Z', tpFill('woad', 'c'), 0, 'none') + tpLine('M-20 650 L366 650 Q350 694 372 742', 3.8) + `<g class="wavesV38">${wavesV38(0)}</g>`;
  // the mill and its works
  const gear = `<g class="smallV38">${tpGearStopped5(M.small, 'walnut', FIT_Stopped5, GONE_V38)}</g>`;
  const mill = tpMillStopped5(0, 0, { id: 'stoppedV38m', gear, c: { wheel: 'wheelV38', big: 'bigV38', cage: 'cageV38', stone: 'stoneV38' } });
  s += g(`translate(${x},${y}) scale(${k})`, nearV17(mill, .84));
  for (const [tx, ty, a] of [[398, 714, 10], [440, 722, -28], [364, 724, 42]]) s += g(`translate(${tx},${ty}) rotate(${a})`, toothV38());
  s += `<g class="splashV38" style="pointer-events:none"></g>`;
  // his magnifying glass, when he finds it
  s += `<clipPath id="glassV38"><circle cx="0" cy="0" r="${LENS_V38.r}"/></clipPath>`;
  // the places to tap
  const pad = (key, d, px, py) => `<g data-tap="${key}" data-px="${f(px)}" data-py="${f(py)}">${pth(d, 'transparent', 0, 'none')}</g>`, disc = (cx, cy, r) => `M${f(cx - r)} ${f(cy)} a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0 a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0Z`;
  s += pad('stoneV38', 'M300 60 H560 V250 H300Z', 408, 120) + pad('wheelV38', disc(x, y, 210), 60, 330) + pad('waterV38', 'M26 648 H366 V742 H26Z', 110, 700) + pad('bigV38', disc(x, y, 138), x, y) + pad('littleV38', disc(GEAR_V38[0], GEAR_V38[1], 96), GEAR_V38[0], GEAR_V38[1] - 20);
  // what has been tried so far, and a twinkle on what to try next
  TRY_V38.forEach(([, tx, ty], i) => {
    if (i < 3) s += `<g class="tick${i}V38" opacity="0" transform="translate(${tx},${ty})" style="pointer-events:none">${tickV38()}</g>`;
    s += `<g class="next${i}V38" opacity="${i ? 0 : 1}" transform="translate(${tx},${ty})" style="pointer-events:none"><g class="beckV38">${tpSpark(0, 0, 26, 'snow')}</g></g>`;
  });
  // the robin, up on the floor by the stones
  s += tpRobin(648, atMillV38(0, M.floor)[1] - 22 * .95, .95, true);
  // everybody
  s += `<g data-tap="whoV38" data-px="980" data-py="300">${pth('M770 330 H940 V190 H1200 V742 H770Z', 'transparent', 0, 'none')}<g class="crowdV38">${CROWD_V38.map(w => manV17(w.id + 'V38', w.sp, crowdV38(w))).join('')}</g></g>`;
  s += `<g style="pointer-events:none"><g class="lensV38"></g>${manV17('kingV38', KING_V38.sp, kingV38())}</g>`;
  return s + tpBorder('books', tpSunAt(19));
}
// What he tries, in the order the push goes: [name, where its tick goes]
const TRY_V38 = [['water', 92, 706], ['wheel', 70, 352], ['big', 208, 420], ['little', GEAR_V38[0], GEAR_V38[1]]];

/* ---------- trying each part ---------- */

function turnV38(svg, a, little = 0) {
  for (const q of ['wheel', 'big']) setV17(svg.querySelector(`g.${q}V38`), { at: `rotate(${f(a)})` });
  setV17(svg.querySelector('g.smallV38'), { at: `rotate(${f(little)})` });
}
function ticksV38(svg) {
  const ok = svg._okV38 || (svg._okV38 = {}), next = TRY_V38.findIndex(([n]) => !ok[n]);
  TRY_V38.forEach(([n], i) => {
    if (i < 3) setV17(svg.querySelector(`.tick${i}V38`), { op: ok[n] ? 1 : 0 });
    setV17(svg.querySelector(`.next${i}V38`), { op: i === next ? 1 : 0 });
  });
}
// One thing tried: king(t) and mill(t) say what happens; at "yes" the tick
// goes on, and all of them nod.
function tryV38(c, name, ms, yes, king, mill) {
  const svg = c.svg, i = TRY_V38.findIndex(([n]) => n === name), tick = svg.querySelector(`.tick${i}V38`), [, tx, ty] = TRY_V38[i];
  svg._okV38 = svg._okV38 || {};
  return playV17(c, ms, yes + 200, t => {
    const end = t >= ms, nod = t > yes && t < yes + 900 ? Math.sin((t - yes) / 900 * Math.PI * 4) * 11 : 0;
    mill(end ? 0 : t, end);
    moveV17(svg, 'kingV38', KING_V38.sp, kingV38(end ? {} : t < yes ? king(t) : Object.assign({}, king(t), { mouth: 'smile', brow: 'up', head: 4 + nod, eyes: 'open' })));
    for (const w of CROWD_V38) moveV17(svg, w.id + 'V38', w.sp, crowdV38(w, end ? {} : t < yes ? (t > 140 ? { eyes: 'wide', brow: 'up', look: [.9, .2], lean: 7, mouth: 'o' } : {}) : { eyes: 'open', brow: 'up', mouth: 'smile', look: [.8, .1], lean: 5, head: nod }));
    if (t > yes) { svg._okV38[name] = true; ticksV38(svg); setV17(tick, { at: `translate(${tx},${ty}) scale(${fineV38(end ? 1 : keyV17(t, [[yes, .2], [yes + 170, 1.5], [yes + 330, 1]]))})` }); }
  });
}
// Where he points: as far as his arm will go toward something.
const pointV38 = (x, y, more) => { const kx = (more && more.x) || KING_V38.x, sx = kx - 24, sy = 396, d = Math.hypot(x - sx, y - sy), l = Math.min(d, (more && more.far1) || 112); return Object.assign({ near: { at: [sx + (x - sx) / d * l, sy + (y - sy) / d * l], hand: 'point' } }, more); };
const quietV38 = c => reduceMotion.matches;

function tapWaterV38(c) {
  const svg = c.svg, $ = q => svg.querySelector(`.${q}V38`);
  const ok = tryV38(c, 'water', 1900, 700, t => pointV38(250, 660, { lean: 15, look: [.8, .8], eyes: t < 700 && t > 200 ? 'wide' : 'open', mouth: 'o', brow: 'up' }), (t, end) => {
    setV17($('splash'), { html: splashV38(end ? 0 : (t - 60) / 1000) });
    setV17($('waves'), { html: wavesV38(end ? 0 : keyV17(t, [[0, 0], [1900, 380]]), end ? 0 : Math.sin(t / 1900 * Math.PI)) });
  });
  if (!ok || quietV38(c)) return;
  c.later(() => c.pop(262, 300, 'SPLOOSH!', 84), 120);
  c.later(() => c.pop(560, 250, 'yes!', 64), 720);
}
function tapWheelV38(c) {
  const svg = c.svg;
  const ok = tryV38(c, 'wheel', 2100, 950, () => pointV38(330, 380, { look: [.9, -.1], mouth: 'o', brow: 'up' }), (t, end) => turnV38(svg, end ? 0 : keyV17(t, [[60, 0], [420, 11], [520, 8], [1250, 45], [2100, 45]]) * (t > 2090 ? 0 : 1)));
  if (!ok || quietV38(c)) return;
  c.later(() => c.pop(230, 250, 'creeeeak…', 70), 120);
  c.later(() => c.pop(560, 250, 'yes!', 64), 970);
}
function tapBigV38(c) {
  const svg = c.svg;
  // tooth by tooth: clunk, clunk, clunk
  const ok = tryV38(c, 'big', 2100, 950, () => pointV38(300, 480, { look: [.9, .2], mouth: 'o', brow: 'up' }), (t, end) => turnV38(svg, end ? 0 : keyV17(t, [[80, 0], [200, 24], [260, 22.5], [380, 22.5], [500, 46.5], [560, 45], [680, 45], [800, 69], [860, 67.5], [1000, 67.5], [1120, 91], [1180, 90]])));
  if (!ok || quietV38(c)) return;
  c.later(() => c.pop(120, 330, 'clunk!', 60), 110);
  c.later(() => c.pop(230, 250, 'clunk!', 70), 420);
  c.later(() => c.pop(330, 330, 'CLUNK!', 80), 720);
  c.later(() => c.pop(560, 250, 'yes!', 64), 970);
}
// The little gear: the big one goes round, and the little one does not. Up
// comes his magnifying glass, and there it is.
function tapLittleV38(c) {
  const svg = c.svg, $ = q => svg.querySelector(`.${q}V38`), ms = 6400, aha = 2250, out = 5700;
  const ok = playV17(c, ms, 3600, t => {
    const end = t >= ms, turn = keyV17(t, [[100, 0], [1100, 45]]) + 45 * keyV17(t, [[2700, 0], [5200, 1]]), far = keyV17(t, [[aha, 0], [aha + 380, 1], [out - 100, 1], [out + 450, 0]]);
    // it only jiggles when a tooth goes through the gap
    const j = end || (t > 1100 && t < 2700) || t > 5200 ? 0 : Math.sin(t / 45) * 1.8;
    turnV38(svg, end ? 0 : turn, j);
    const lens = end ? 0 : keyV17(t, [[1150, 0], [1750, 1], [out, 1], [out + 400, 0]]), hx = LENS_V38.x + LENS_V38.r * 1.2, hy = LENS_V38.y + LENS_V38.r * .98;
    const hop = Math.max(0, Math.sin(Math.min(1, Math.max(0, (t - aha) / 340)) * Math.PI));
    // the glass and the hand that holds it go up together
    const hand = [hx + 34 * (1 - lens), hy + 90 * (1 - lens)];
    setV17($('lens'), { html: lens > .02 ? lensV38(turn, j) : '', at: `translate(${f(hand[0])},${f(hand[1])}) scale(${fineV38(Math.max(.05, lens))}) translate(${f(-LENS_V38.r * 1.2)},${f(-LENS_V38.r * .98)})` });
    const look = t < 1150 ? pointV38(410, 440, { look: [.9, .2], brow: 'sad', mouth: 'line' }) :
      t < out + 400 ? { lean: 14, head: 6, eyes: t > 1700 ? 'wide' : 'open', look: [1, .4], brow: t > aha ? 'up' : 'sad', mouth: t > aha ? 'grin' : 'line', near: { at: hand, hand: 'grip', turn: 145 }, up: hop * 24, crown: [0, -hop * 26, 0] } : {};
    moveV17(svg, 'kingV38', KING_V38.sp, kingV38(end ? {} : look));
    // and everybody has to see
    CROWD_V38.forEach((w, i) => {
      const q = end ? 0 : keyV17(t, [[aha + 200 + i * 90, 0], [aha + 620 + i * 90, 1], [out - 100, 1], [out + 450, 0]]), [x2, lean] = w.at2;
      moveV17(svg, w.id + 'V38', w.sp, crowdV38(w, q > .02 ? { x: w.x + (x2 - w.x) * q, lean: 2 + lean * q, eyes: 'wide', look: [1, .1], brow: 'up', mouth: 'o', near: { rest: [18, -w.sp.H * .48], hand: 'fist' } } : t > 900 && !end ? { eyes: 'wide', brow: 'up', look: [.9, .1] } : {}));
    });
    setV17($('owl'), { html: owlV38(end ? {} : t > aha + 500 && t < out ? { turn: -48, eyes: 'big' } : t > 400 && t < aha ? { turn: -34, eyes: 'half' } : {}), at: `translate(${f(-74 * far)},${f(-10 * far)}) rotate(${f(-10 * far)} 1076 560)` });
    if (end) { svg._okV38 = {}; ticksV38(svg); } else for (let i = 0; i < 4; i++) setV17($(`next${i}`), { op: 0 });
  });
  if (!ok || quietV38(c)) return;
  c.later(() => c.pop(300, 250, 'tick, tick…', 52), 160);
  c.later(() => c.pop(560, 190, 'AHA!', 120), aha + 20);
  c.later(() => c.pop(1010, 660, 'ooooh!', 84), aha + 900);
}
// The stone is at the far end of it all: nothing gets that far.
function tapStoneV38(c) {
  const svg = c.svg, ms = 1500;
  const ok = playV17(c, ms, 500, t => {
    const end = t >= ms, j = end ? 0 : Math.sin(t / 30) * 5 * keyV17(t, [[0, 1], [700, 0]]);
    setV17(svg.querySelector('g.stoneV38'), { at: `translate(${f(j)},0)` });
    moveV17(svg, 'kingV38', KING_V38.sp, kingV38(end ? {} : { look: [.8, -1], head: -14, lean: 4, brow: 'sad', mouth: 'sad' }));
  });
  if (!ok || quietV38(c)) return;
  c.pop(420, 130, 'stuck!', 66, 60);
}
// Ask anybody: one after another, they haven't the faintest idea.
function tapWhoV38(c) {
  const svg = c.svg, order = ['miller', 'smith', 'lord', 'child', 'woman'], ms = 3300;
  const ok = playV17(c, ms, 900, t => {
    const end = t >= ms;
    for (const w of CROWD_V38) {
      const q = end ? 0 : Math.max(0, Math.sin(Math.min(1, Math.max(0, (t - 80 - order.indexOf(w.id) * 430) / 800)) * Math.PI));
      moveV17(svg, w.id + 'V38', w.sp, crowdV38(w, q > .02 ? { up: q * 12, eyes: 'shut', brow: 'up', mouth: 'sad', head: 9 * q, near: { rest: [26 + 20 * q, -w.sp.H * (.5 + .12 * q)], hand: 'flat', turn: 20 }, far: { rest: [-26 - 20 * q, -w.sp.H * (.5 + .12 * q)], hand: 'flat', turn: 160, bend: -1 } } : {}));
    }
    // and the owl, last and biggest
    const o = end ? 0 : Math.sin(Math.min(1, Math.max(0, (t - 2200) / 1000)) * Math.PI);
    setV17(svg.querySelector('.owlV38'), { html: owlV38(o > .1 ? { pose: 'wings', eyes: 'shut', turn: 0 } : {}), at: `translate(0,${f(-o * 18)})` });
  });
  if (!ok || quietV38(c)) return;
  c.later(() => c.pop(800, 300, 'no idea!', 54), 120);
  c.later(() => c.pop(880, 170, 'nor me!', 54), 550);
  c.later(() => c.pop(950, 640, 'dunno!', 60), 1410);
  c.later(() => c.pop(980, 170, 'HOO?', 90), 2350);
}
/* ---------- beside it: where is it stuck? ---------- */

const CHECK_V38 = [[100, 160], [300, 160], [500, 160], [424, 326], [176, 326]];
function vStuckV38() {
  let s = vigSheet('Where Is It Stuck?', 536, 32);
  const tick = (i, x, y) => `<g transform="translate(${x},${y})"><g class="yes${i}V38">${pth('M-13 0 l9 11 l18 -25', 'none', 13, '#f7edd3') + pth('M-13 0 l9 11 l18 -25', 'none', 7.5, '#4f7d3a')}</g></g>`;
  const at = CHECK_V38;
  s += arrow(156, 160, 214, 160, 3) + arrow(374, 160, 420, 160, 3) + arrow(540, 250, 496, 290, 3) + arrow(344, 326, 262, 326, 3);
  // 1: the water, running off a wooden trough
  let [x, y] = at[0];
  s += pth(`M${x - 48} ${y - 40} L${x - 6} ${y - 34} C${x + 30} ${y - 30} ${x + 36} ${y - 4} ${x + 38} ${y + 44} L${x + 8} ${y + 44} C${x + 8} ${y + 6} ${x + 4} ${y - 14} ${x - 10} ${y - 16} L${x - 48} ${y - 20}Z`, '#8fb8dc', 2, SEPIA);
  s += `<path class="runV38" d="M${x - 44} ${y - 30} L${x - 8} ${y - 26} C${x + 18} ${y - 22} ${x + 24} ${y + 2} ${x + 24} ${y + 38}" fill="none" stroke="#3f6e9a" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="15 11"/>` + rct(x - 50, y - 19, 44, 9, '#b58d5c', 1.8, SEPIA) + tick(0, x - 24, y + 28);
  // 2: the waterwheel, 3: the big gear
  [x, y] = at[1];
  let w = '';
  for (let i = 0; i < 8; i++) w += g(`rotate(${i * 45})`, rct(38, -7, 16, 14, '#c9a46e', 1.6, SEPIA) + ln(0, 0, 40, 0, '#8a6038', 5));
  s += g(`translate(${x},${y})`, `<g class="v1V38">${w + circ(0, 0, 41, 'none', 9, SEPIA) + circ(0, 0, 41, 'none', 5.6, '#a87d53') + circ(0, 0, 9, '#8a6038', 1.8, SEPIA)}</g>`) + tick(1, x + 56, y + 40);
  [x, y] = at[2];
  s += g(`translate(${x},${y})`, `<g class="v2V38">${g('scale(1.05)', cog(42, 16, '#e0b868'))}</g>`) + tick(2, x + 46, y + 46);
  // 4: the little gear, three teeth gone
  [x, y] = at[3];
  let teeth = '';
  for (let i = 0; i < 10; i++) teeth += GONE_V38.includes(i) ? g(`rotate(${i * 36 + 196})`, pth('M33 -6 L38 -2 L34 1 L37 6', 'none', 2.2, SEPIA)) : g(`rotate(${i * 36 + 196})`, rct(32, -6, 14, 12, '#b0794a', 2, SEPIA));
  s += g(`translate(${x},${y})`, `<g class="v3V38">${teeth + circ(0, 0, 35, '#b0794a', 2.2, SEPIA) + circ(0, 0, 22, 'none', 1.6, SEPIA) + circ(0, 0, 8, '#5e4230', 1.8, SEPIA)}</g>`);
  s += `<g transform="translate(${x},${y})"><g class="ringV38">${circ(0, 0, 60, 'none', 6, '#b03a2c', { 'stroke-dasharray': '13 8' })}${pth('M44 26 l24 24 M68 26 l-24 24', 'none', 14, '#f7edd3')}${pth('M44 26 l24 24 M68 26 l-24 24', 'none', 8, '#b03a2c')}</g></g>`;
  // 5: the millstone, standing still
  [x, y] = at[4];
  s += ell(x, y + 26, 62, 18, '#9aa3a9', 2, SEPIA) + pth(`M${x - 62} ${y - 8} L${x - 62} ${y + 14} C${x - 60} ${y + 38} ${x + 60} ${y + 38} ${x + 62} ${y + 14} L${x + 62} ${y - 8}Z`, '#b8bec4', 2, SEPIA) + ell(x, y - 8, 62, 18, '#ced4d8', 2, SEPIA) + ell(x, y - 8, 11, 4, '#5e4230', 1.6, SEPIA);
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + .3; s += ln(x + Math.cos(a) * 18, y - 8 + Math.sin(a) * 5.4, x + Math.cos(a) * 54, y - 8 + Math.sin(a) * 15.6, SEPIA, 1.4); }
  s += note(98, 242, '1 water', 26, 'middle') + note(300, 242, '2 wheel', 26, 'middle') + note(474, 242, '3 big gear', 26, 'middle');
  s += note(424, 408, '4 little gear', 26, 'middle') + note(176, 408, '5 stone', 26, 'middle');
  s += note(300, 446, 'Start at 1. The first part', 26, 'middle') + note(300, 473, 'that doesn’t move needs mending.', 26, 'middle');
  return `<g data-tap="checkV38" data-px="300" data-py="120">${rct(20, 16, 560, 468, 'transparent', 0, 'none')}${s}</g>`;
}
// Follow the push from the start: yes, yes, yes, and there it stops.
function tapCheckV38(c) {
  const svg = c.svg, $ = q => svg.querySelector(`.${q}V38`), ms = 6600, on = [700, 1700, 2700], bad = 4000;
  const ok = playV17(c, ms, 5000, t => {
    const end = t >= ms, go = end ? 0 : t, pop = (t0) => end ? 1 : keyV17(t, [[t0, .01], [t0 + 170, 1.5], [t0 + 330, 1]]);
    const run = (from) => Math.max(0, Math.min(go, 5600) - from);
    $('run').setAttribute('stroke-dashoffset', f(-run(100) / 9));
    setV17($('v1'), { at: `rotate(${f(run(1000) / 24)})` });
    setV17($('v2'), { at: `rotate(${f(run(2000) / 24)})` });
    setV17($('v3'), { at: `rotate(${f(!end && t > 3000 && t < 5600 ? Math.sin(t / 42) * 3.4 : 0)})` });
    for (let i = 0; i < 3; i++) setV17($(`yes${i}`), { at: `scale(${fineV38(pop(on[i]))})` });
    setV17($('ring'), { at: `scale(${fineV38(pop(bad) + (!end && t > bad + 400 ? Math.sin(t / 110) * .04 : 0))})` });
  });
  if (!ok || quietV38(c)) return;
  c.later(() => c.pop(300, 322, 'aha!', 50), bad);
}
const TAPS_V38 = { checkV38: tapCheckV38, waterV38: tapWaterV38, wheelV38: tapWheelV38, bigV38: tapBigV38, littleV38: tapLittleV38, stoneV38: tapStoneV38, whoV38: tapWhoV38 };

const NOTE_V38 = 'Tapestry: the great mill from close to, with its front wall cut away, so you can see all its works in order: the stream, the big waterwheel, a big golden gear, a little brown gear, and the millstones upstairs under their hopper of grain. Nothing moves. Three teeth have snapped off the little gear and lie on the floor, but nobody has noticed. The old third king, white-bearded, in crown and spectacles, stands by the works with his fist under his chin, thinking. Outside, the miller, a smith, a lord in his furs, a woman and a child have no idea, and the enormous owl looks over all their heads. The king’s tower is far off, and the crowned robin stands on the upstairs floor. A twinkle shows what to try next. Tap the water: “SPLOOSH!”, it runs, yes! Tap the waterwheel: “creeeeak…”, it turns, yes! Tap the big gear: “clunk, clunk, CLUNK!”, it turns, yes! Each gets a tick, and everybody nods. Tap the little gear: the big gear goes round but the little one only jiggles; the king holds up his magnifying glass, and there, twice as big, is the gap where the teeth should be. “AHA!” Everybody crowds up behind him to see: “ooooh!”. It isn’t mended yet. Tap the millstone: stuck! Tap the people: one after another they shrug, “no idea!”, “nor me!”, “dunno!”, and last of all the owl, “HOO?”. Beside it, how to find what is stuck: water, wheel, big gear, little gear, stone, in order; tap, and each one is tried in turn, tick, tick, tick, until the little gear doesn’t turn and is ringed in red: the first part that doesn’t turn is the one to mend.';
