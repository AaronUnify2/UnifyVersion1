/* =====================================================================
   PAGE 5: the first king builds his grain store, one job for each tap
   A row of stones, another row, the roof, and then the sacks. Everything
   goes along a chain of hands: from one man to the next, to the king, and
   the king puts it in its place. His squirrel is inside.
   (the jointed people, dollV3 and the rest, are in 80-p03-dolls.js)
   ===================================================================== */

const GY_V5 = 704;
// The store: its left and right ends, its door, and how high a row is.
const STORE_V5 = { x0: 690, x1: 1150, d0: 800, d1: 1040, row: 84 };
const rowTopV5 = n => GY_V5 - 6 - n * STORE_V5.row;
// Everyone in the chain: who, where he stands, and how big he is.
const CHAIN_V5 = [{ sp: TP_FOLK[2], x: 196, k: 2 }, { sp: TP_FOLK[3], x: 360, k: 2 }, { sp: TP_KING1, x: 530, k: 2 }];
// How he stands with nothing to do.
const IDLE_V5 = [{ eyes: 'open', mouth: 'smile', n: [18, -74], f: [-6, -74] }, { eyes: 'open', mouth: 'smile', n: [18, -74], f: [-6, -74] }, { eyes: 'open', mouth: 'smile', n: [26, -98], f: [30, -100] }];

/* ---------- stones and sacks ---------- */
// A stone, its middle at (0,0), w wide.
function stoneV5(w, dye = 'oat', k = 'a') {
  const h = STORE_V5.row / 2, a = w / 2;
  return tpShape(`M${-a} ${-h} H${a} V${h} H${-a}Z`, dye, k, 3.4) + ln(-a + w * .18, -h * .4, -a + w * .36, -h * .4, TP.inkLight, 2) + ln(a - w * .42, h * .4, a - w * .2, h * .4, TP.inkLight, 2);
}
// Half of the arch over the door: side -1 is the left half. 150 wide.
function archV5(side) {
  const h = STORE_V5.row / 2;
  return tpShape(`M${-75 * side} ${h} L${-75 * side} ${-h} L${75 * side} ${-h} L${75 * side} ${-h + 34} C${10 * side} ${-h + 34} ${-45 * side} ${h - 22} ${-45 * side} ${h}Z`.replace(/--/g, ''), 'oat1', side < 0 ? 'a' : 'b', 3.4) + ln(20 * side, -h * .6, 48 * side, -h * .6, TP.inkLight, 2);
}
const sackV5 = () => closeV3(g('translate(0,46) scale(1.62)', tpSack(50, 58, 'oat')), 1.4);
// Where each thing goes. Stones: the middle of its place in the wall. w: how
// wide it is, so that hands can be put to its edges.
const PLACES_V5 = {
  l3: { at: [745, rowTopV5(3) + 42], w: 110, art: () => stoneV5(110, 'oat', 'b') }, r3: { at: [1095, rowTopV5(3) + 42], w: 110, art: () => stoneV5(110, 'oat1', 'a') },
  l4: { at: [730, rowTopV5(4) + 42], w: 80, art: () => stoneV5(80, 'oat', 'a') }, r4: { at: [1110, rowTopV5(4) + 42], w: 80, art: () => stoneV5(80, 'oat', 'b') },
  a4: { at: [845, rowTopV5(4) + 42], w: 150, art: () => archV5(1) }, b4: { at: [995, rowTopV5(4) + 42], w: 150, art: () => archV5(-1) },
  s1: { at: [852, 652], w: 84, sack: 1 }, s2: { at: [992, 652], w: 84, sack: 1 }, s3: { at: [922, 650], w: 84, sack: 1 }, s4: { at: [886, 586], w: 84, sack: 1 }, s5: { at: [962, 584], w: 84, sack: 1 }
};

/* ---------- the page ---------- */
function storeBackV5() {
  // the far wall, seen through the door and over the top: the same four rows
  const S = STORE_V5;
  let s = '';
  for (let n = 1; n <= 4; n++) s += `<g class="back${n}V5" ${n > 2 ? 'opacity="0"' : ''}>${stonesV10(S.x0 + 20, S.x1 - 20, rowTopV5(n), rowTopV5(n - 1), ['walnut'], { ch: 84, bw: 96 })}</g>`;
  return s + rct(S.d0 - 20, GY_V5 - 16, S.d1 - S.d0 + 40, 18, tpFill('walnut', 'c'), 0, 'none');
}
function storeFrontV5() {
  const S = STORE_V5, c = (x, n, w, dye, k) => g(`translate(${x},${rowTopV5(n) + 42})`, stoneV5(w, dye, k));
  let s = c(745, 1, 110, 'oat1', 'a') + c(1095, 1, 110, 'oat', 'b') + c(718, 2, 56, 'oat', 'a') + c(773, 2, 54, 'oat1', 'b') + c(1067, 2, 54, 'oat', 'b') + c(1122, 2, 56, 'oat1', 'a');
  for (const n of ['l3', 'r3', 'l4', 'r4', 'a4', 'b4']) s += `<g class="${n}V5" opacity="0">${g(`translate(${PLACES_V5[n].at})`, PLACES_V5[n].art())}</g>`;
  // the roof: slates in rows, each row's edge in little scallops
  const top = 156, bot = rowTopV5(4) + 10, xa = t => 772 - t * 118, xb = t => 1068 + t * 118;
  let roof = tpShape(`M${xa(0)} ${top} L${xb(0)} ${top} L${xb(1)} ${bot} L${xa(1)} ${bot}Z`, 'walnut1', 'c', 4);
  for (let r = 1; r <= 5; r++) {
    const t = r / 5, y = top + (bot - top) * t, n = 7 + r, a = xa(t), w = (xb(t) - a) / n;
    let d = `M${f(a)} ${f(y - 10)}`;
    for (let i = 0; i < n; i++) d += ` q${f(w / 2)} ${r === 5 ? 16 : 18} ${f(w)} 0`;
    roof += r === 5 ? '' : tpLine(d, 2.6);
  }
  roof += tpShape(`M${xa(0) - 12} ${top + 8} L${xa(0) - 6} ${top - 14} L${xb(0) + 6} ${top - 14} L${xb(0) + 12} ${top + 8}Z`, 'walnut', 'a', 3.4);
  s += `<g class="roofV5" transform="translate(0,-460)">${roof}</g><g class="ropeV5" opacity="0"></g>`;
  // the door: one great leaf of planks, its hinges on the left
  const w = S.d1 - S.d0, h = GY_V5 - 8 - (rowTopV5(4) + 34);
  let door = tpShape(`M0 0 L0 ${-h + 50} C0 ${-h + 24} ${w / 2 - 65} ${-h} ${w / 2} ${-h} C${w / 2 + 65} ${-h} ${w} ${-h + 24} ${w} ${-h + 50} L${w} 0Z`, 'walnut1', 'c', 4);
  for (let i = 1; i < 6; i++) door += tpLine(`M${i * w / 6} -3 V${-h + [0, 26, 9, 3, 9, 26][i]}`, 2.2);
  for (const y of [-70, -210]) door += tpShape(`M-2 ${y - 9} L${w * .74} ${y - 9} L${w * .8} ${y} L${w * .74} ${y + 9} L-2 ${y + 9}Z`, 'slate', 'a', 2.8);
  door += circ(w - 30, -140, 13, 'none', 8, TP.ink) + circ(w - 30, -140, 13, 'none', 3.6, TP.weld[0]);
  s += `<g transform="translate(${S.d0},${GY_V5 - 6})"><g class="doorV5" opacity="0">${door}</g></g>`;
  // the end of his tail, when the door has shut on it
  return s + `<g transform="translate(${S.d1 - 4},560)"><g class="tipV5" opacity="0">${tpShape('M0 -24 C30 -34 62 -30 78 -8 C86 8 70 26 48 22 C30 20 14 24 0 24Z', 'tawny', 'b', 3.6) + pth('M14 -12 q16 -6 32 2 M14 6 q16 -4 30 4 M58 -14 l8 6', 'none', 2.4, TP.walnut[0])}</g></g>`;
}
function pV5() {
  let s = tpGround();
  s += tpCloud(600, 112, 170, 'snow') + tpCloud(1000, 104, 130, 'snow');
  // the hills the stone is cut from: a little quarry, and a man with a pick
  s += tpHills([[-20, 250], [150, 196], [330, 214], [560, 268], [760, 292], [980, 256], [1220, 276]], 'sage1', 'a', 16, 501);
  s += tpShape('M96 212 L112 322 L352 322 L338 226 Q220 190 96 212Z', 'oat1', 'c', 3.4);
  for (const [x, y, w] of [[128, 288, 60], [190, 288, 62], [254, 288, 60], [150, 256, 56], [208, 256, 60]]) s += tpBlock(x, y, w, 32, 'oat', 'a');
  s += tpAt(176, 256, tpPerson(TP_FOLK[4], { arms: 'pick', stride: .3, hold: g('rotate(-30)', tpLimb('M0 0 L0 -48', 4, 'walnut') + tpShape('M-24 -50 Q0 -64 24 -50 L20 -44 Q0 -54 -20 -44Z', 'oat1', 'c', 2.4)) }), 1, .46);
  for (const [x, gy, h, d, k] of [[430, 244, 92, 'tawny', 'a'], [500, 262, 78, 'weld', 'b'], [1010, 262, 96, 'madder1', 'a'], [1090, 264, 110, 'tawny', 'b'], [1172, 276, 90, 'weld', 'a'], [830, 284, 80, 'tawny1', 'a']]) s += tpTree(x, gy, h, d, k);
  s += tpHills([[-20, 372], [180, 340], [420, 372], [700, 400], [1000, 384], [1220, 396]], 'sage', 'b', 20, 502);
  // the field, cut, with its sheaves stood up to dry
  s += tpHills([[-20, 470], [300, 452], [640, 474], [900, 462], [1220, 474]], 'weld1', 'c', 0, 503);
  for (const [x, y] of [[276, 520], [448, 538], [1178, 540]]) s += tpStook(x, y, 1);
  s += tpHills([[-20, 612], [300, 604], [700, 618], [1220, 606]], 'sage', 'a', 12, 504);
  // the sacks from the harvest, waiting; they go in last
  s += `<g class="heapV5">`;
  [[22, 660], [96, 664], [58, 592], [30, 718], [108, 722]].forEach(([x, y], i) => { s += `<g class="wait${i}V5">${g(`translate(${x},${y - 46})`, sackV5())}</g>`; });
  s += '</g>';
  // the store, his squirrel inside it, and the sacks he has to stamp down
  s += `<g data-tap="buildV5" data-px="920" data-py="420" data-n="0" class="storeV5">${rct(660, 150, 520, 560, 'transparent', 0, 'none')}` + storeBackV5();
  for (const n of ['s1', 's2', 's3', 's4', 's5']) s += `<g class="${n}V5" opacity="0">${g(`translate(${PLACES_V5[n].at})`, sackV5())}</g>`;
  s += `<g class="sqV5" transform="translate(934,${GY_V5 - 12}) scale(.94)">${tpSquirrel({ cheeks: .6, eyes: 'open', hold: tpNut() })}</g>` + storeFrontV5() + '</g>';
  // the chain of hands; then what they are carrying, and their fingers round it
  s += `<g data-tap="buildV5" data-px="526" data-py="260">` + rct(0, 280, 660, 440, 'transparent', 0, 'none');
  CHAIN_V5.forEach((M, i) => { s += `<g class="man${i}V5" transform="translate(${M.x},${GY_V5})"><g class="doll${i}V5" transform="scale(${M.k})">${dollV3(M.sp, IDLE_V5[i], { k: M.k })}</g></g>`; });
  s += `<g class="loadsV5"></g>` + CHAIN_V5.map((M, i) => `<g class="grip${i}V5" opacity="0">${g(`rotate(-20) scale(${M.k})`, closeV3(handV3(M.sp), M.k))}</g>`).join('') + '</g>';
  // a few stones still to go, at the front
  s += g('translate(606,710) scale(.58)', stoneV5(110, 'oat1', 'b')) + g('translate(652,722) scale(.48)', stoneV5(96, 'oat', 'a'));
  s += tpRobin(1176, 660, .9, true);
  s = drawChainV5(s);
  return s + tpBorder('sheaf', tpSunAt(4));
}

/* ---------- the chain of hands ---------- */
// The way along the chain, in thousandths of a second from when it is picked
// up: where its middle is, and (the last number) who has it: 0, 1 or 2.
const WAY_V5 = [[0, 92, 660, 0], [200, 128, 524, 0], [330, 252, 512, 0], [430, 290, 510, 1], [590, 424, 510, 1], [690, 462, 506, 2], [880, 604, 494, 2]];
const HOLD_KING_V5 = 880, HOLD_FIRST_V5 = 200, THROW_V5 = 620;
// Where a thing is at a moment: it is picked up at start; it waits at stop
// (if it has one) until go; and then the king heaves it to its place.
function loadAtV5(L, t) {
  let u = t - L.start;
  if (L.stop !== undefined && u > L.stop) u = Math.max(L.stop, t - (L.go ?? 1e9) + L.stop);
  if (u < 0) return null;
  const to = L.place && PLACES_V5[L.place].at;
  if (u <= HOLD_KING_V5 || !to) {
    let i = 0;
    while (i < WAY_V5.length - 2 && u >= WAY_V5[i + 1][0]) i++;
    const a = WAY_V5[i], b = WAY_V5[i + 1], q = easeV3(goV3(u, a[0], b[0]));
    return { x: a[1] + (b[1] - a[1]) * q, y: a[2] + (b[2] - a[2]) * q - Math.sin(q * Math.PI) * 8, who: q > .5 ? b[3] : a[3], turn: 0 };
  }
  // heave: down a little first, and then up and over
  const v = u - HOLD_KING_V5, dip = goV3(v, 0, 240), fly = goV3(v, 240, THROW_V5), [, x0, y0] = WAY_V5[6];
  if (v >= THROW_V5) return { landed: true };
  const up = PLACES_V5[L.place].sack ? 90 : 120, e = fly;
  return { x: x0 - 26 * Math.sin(dip * Math.PI / 2) * (1 - fly) + (to[0] - x0) * e, y: y0 + 46 * Math.sin(dip * Math.PI / 2) * (1 - fly) + (to[1] - y0) * e - up * Math.sin(e * Math.PI), who: fly > .3 ? -1 : 2, turn: 0, flying: fly > 0 };
}
// How everybody stands, at a moment, for what is going along the chain.
function chainPosesV5(loads, t) {
  const now = loads.map(L => [L, loadAtV5(L, t)]), soon = loads.map(L => loadAtV5(L, t + 260));
  return CHAIN_V5.map((M, i) => {
    const mine = now.find(([, p]) => p && p.who === i), P = Object.assign({}, IDLE_V5[i]);
    let face = 1, grip = null;
    if (mine) {
      const [L, p] = mine, w = PLACES_V5[L.place || 'l3'].w;
      face = p.x < M.x ? -1 : 1;
      const px = p.x + face * w * .16, py = p.y + 36;
      P.n = [face * (px - M.x) / M.k, (py - GY_V5) / M.k, 1]; P.f = [face * (p.x - face * w * .2 - M.x) / M.k, (py - 6 - GY_V5) / M.k, 1];
      P.drop = Math.max(0, (p.y - 500) / 12); P.bend = p.y > 540 ? Math.min(40, (p.y - 540) * .34) : -5; P.N = [18, 0, 0]; P.F = [-16, 0, 0];
      P.mouth = p.flying ? 'O' : i === 2 ? 'grin' : 'line'; if (p.flying) { P.drop = 0; P.bend = 4; }
      grip = [px, py];
    } else if (soon.some(p => p && p.who === i)) { face = -1; P.n = [44, -112]; P.f = [40, -106]; }
    return { P, face, grip };
  });
}
// The first picture: one stone with the king, one just picked up.
const FIRST_V5 = [{ place: 'l3', start: -5000, stop: HOLD_KING_V5 }, { place: 'r3', start: -3000, stop: HOLD_FIRST_V5 }];
const loadArtV5 = (L, p) => `<g transform="translate(${f(p.x)},${f(p.y)})">${PLACES_V5[L.place].sack ? sackV5() : PLACES_V5[L.place].art()}</g>`;
// Puts the people and stones of the first picture into the drawing.
function drawChainV5(s) {
  const now = chainPosesV5(FIRST_V5, 0);
  s = s.replace('<g class="loadsV5"></g>', `<g class="loadsV5">${FIRST_V5.map(L => loadArtV5(L, loadAtV5(L, 0))).join('')}</g>`);
  CHAIN_V5.forEach((M, i) => {
    const q = now[i]; if (i === 1) { q.face = -1; q.P.n = [44, -112]; q.P.f = [40, -106]; }
    s = s.replace(`<g class="man${i}V5" transform="translate(${M.x},${GY_V5})"><g class="doll${i}V5" transform="scale(${M.k})">${dollV3(M.sp, IDLE_V5[i], { k: M.k })}</g></g>`, `<g class="man${i}V5" transform="translate(${M.x},${GY_V5}) scale(${q.face},1)"><g class="doll${i}V5" transform="scale(${M.k})">${dollV3(M.sp, q.P, { k: M.k })}</g></g>`);
    if (q.grip) s = s.replace(`<g class="grip${i}V5" opacity="0">`, `<g class="grip${i}V5" transform="translate(${f(q.grip[0])},${f(q.grip[1])})">`);
  });
  return s;
}

/* ---------- the four jobs ---------- */
// What goes along the chain in each of the jobs done by hand.
const JOBS_V5 = [
  // another row, one stone at each side of the door; and two more made ready
  { long: 3100, loads: [{ place: 'l3', start: -5000, stop: 880, go: 0 }, { place: 'r3', start: -3000, stop: 200, go: 560 }, { place: 'l4', start: 1560, stop: 880 }, { place: 'r4', start: 2500, stop: 200 }] },
  // the top row: two ends, and the two halves of the arch
  { long: 4300, loads: [{ place: 'l4', start: -5000, stop: 880, go: 0 }, { place: 'r4', start: -3000, stop: 200, go: 520 }, { place: 'a4', start: 1280 }, { place: 'b4', start: 2180 }] },
  null,
  // the sacks, one after another
  { long: 6600, loads: ['s1', 's2', 's3', 's4', 's5'].map((place, i) => ({ place, start: 60 + i * 460 })) }
];
// When a load lands.
const landsV5 = L => (L.stop === undefined ? L.start : L.go === undefined ? 1e9 : L.go - L.stop) + HOLD_KING_V5 + THROW_V5;
// The rope the roof hangs on goes up out of the picture, over a beam, and
// down again to the three of them.
const ROPE_V5 = [654, TP_TOP];

function tapBuildV5(c) {
  const q = cls => c.svg.querySelector('.' + cls + 'V5'), store = q('store'), n = +store.dataset.n, show = (cls, on) => q(cls).setAttribute('opacity', on ? 1 : 0);
  const men = CHAIN_V5.map((M, i) => q('man' + i)), dolls = CHAIN_V5.map((M, i) => q('doll' + i)), grips = CHAIN_V5.map((M, i) => q('grip' + i)), loadsAt = q('loads'), sq = q('sq'), roof = q('roof'), rope = q('rope'), door = q('door'), tip = q('tip');
  const put = (i, face, P, hop = 0) => { men[i].setAttribute('transform', `translate(${f(CHAIN_V5[i].x + (P.X || 0))},${f(GY_V5 - hop)}) scale(${face},1)`); poseV3(dolls[i], CHAIN_V5[i].sp, CHAIN_V5[i].k, P); };
  const squirrel = (x, y, sx = 1, sy = 1) => sq.setAttribute('transform', `translate(${f(x)},${f(y)}) scale(${f(.94 * sx * 100) / 100},${f(.94 * sy * 100) / 100})`);
  const doorTo = k => door.setAttribute('transform', `scale(${f(k * 1000) / 1000},1)`), floor = GY_V5 - 12;
  // put everything back as it was in the first picture
  const startAgain = () => {
    for (const k of ['l3', 'r3', 'l4', 'r4', 'a4', 'b4', 's1', 's2', 's3', 's4', 's5', 'back3', 'back4', 'door', 'tip', 'rope']) show(k, false);
    for (let i = 0; i < 5; i++) show('wait' + i, true);
    roof.setAttribute('transform', 'translate(0,-460)'); show('sq', true); squirrel(934, floor);
  };
  if (c.svg.busyV3) return;
  const fresh = n === 4, job = fresh ? 0 : n, J = JOBS_V5[job], loads = J && J.loads, quiet = reduceMotion.matches;
  // (what has been built fades away, rather than being gone all at once)
  if (fresh) { c.once(c.svg, 'freshV5', 500); startAgain(); }
  // the stones or sacks that are on their way: each drawn once, then moved
  let carried = [];
  if (loads) { loadsAt.innerHTML = loads.map(L => loadArtV5(L, { x: -300, y: 0 })).join(''); carried = [...loadsAt.children]; }
  const landed = {};
  const chain = t => {
    loads.forEach((L, i) => {
      const p = loadAtV5(L, t);
      if (p && p.landed) {
        show(L.place, true); carried[i].setAttribute('opacity', 0);
        // the row behind goes up with the row in front
        if (L.place === 'r3') show('back3', true);
        if (L.place === 'b4') show('back4', true);
        if (!landed[L.place] && !quiet && t < J.long) { landed[L.place] = true; if (!PLACES_V5[L.place].sack) c.sparks(PLACES_V5[L.place].at[0], PLACES_V5[L.place].at[1] + 40, 8, [TP.oat[0], TP.oat[1]], 90); }
      } else if (p) carried[i].setAttribute('transform', `translate(${f(p.x)},${f(p.y)})`);
      if (PLACES_V5[L.place].sack && t > L.start) show('wait' + [2, 1, 0, 4, 3][i], false);
    });
    chainPosesV5(loads, t).forEach(({ P, face, grip }, i) => {
      if (i === 1 && !grip && job === 0 && t >= J.long) { face = -1; P.n = [44, -112]; P.f = [40, -106]; }
      put(i, face, P); grips[i].setAttribute('opacity', grip ? 1 : 0); if (grip) grips[i].setAttribute('transform', `translate(${f(grip[0])},${f(grip[1])})`);
    });
  };
  // how long ago (0 to 1) the last of some moments was
  const since = (t, times, ms) => times.reduce((m, a) => t >= a && t < a + ms ? (t - a) / ms : m, null);

  let frame;
  if (job < 2) {
    // stones: he ducks as each one goes over his head
    const over = loads.filter(L => L.place !== 'l3' && L.place !== 'l4' && landsV5(L) < 1e6).map(L => landsV5(L) - 330);
    frame = t => {
      chain(t);
      const d = since(t, over, 480); squirrel(934, floor, 1, d === null ? 1 : 1 - .3 * Math.sin(d * Math.PI));
    };
  } else if (job === 2) {
    // the roof: let down on a rope, a bit at a time, and then all at once
    loadsAt.innerHTML = '';
    frame = t => {
      const step = easeV3(goV3(t, 500, 900)) + easeV3(goV3(t, 1150, 1550)) + easeV3(goV3(t, 1800, 2200)), fall = goV3(t, 2500, 2760), hit = goV3(t, 2760, 3240);
      const y = -460 + step * 105 + 145 * fall * fall, bounce = hit > 0 && hit < 1 ? 14 * Math.abs(Math.sin(hit * Math.PI * 2)) * (1 - hit) : 0;
      roof.setAttribute('transform', `translate(0,${f(Math.min(0, y) - bounce)})`);
      const on = t > 120 && t < 3300, slip = fall > 0, pull = step % 1;
      // the rope: from the roof up to the beam, and from the beam down to them
      const hold = CHAIN_V5.map((M, i) => [M.x + 74, 470 + i * -14 + 26 * Math.sin(pull * Math.PI)]);
      rope.setAttribute('opacity', on ? 1 : 0);
      if (on) rope.innerHTML = tpLimb(`M920 ${f(150 + Math.min(0, y))} L920 40`, 6, 'oat') + tpLimb(slip ? `M${ROPE_V5[0]} 40 Q690 250 640 ${f(430 + 200 * fall)}` : `M${ROPE_V5[0]} 40 L${hold[2].map(f)} L${hold[1].map(f)} L${hold[0].map(f)} Q190 640 130 690`, 6, 'oat');
      CHAIN_V5.forEach((M, i) => {
        let P = Object.assign({}, IDLE_V5[i]), hop = 0;
        const grab = easeV3(goV3(t, 120, 420));
        if (t < 2500) {
          const h = [(hold[i][0] - M.x) / M.k, (hold[i][1] - GY_V5) / M.k, 1];
          P = mixPoseV5(P, { lean: -11 - 5 * Math.sin(pull * Math.PI), drop: 8, n: h, f: [h[0] - 7, h[1] + 7, 1], N: [34, 0, -6], F: [-6, 0, 0], eyes: pull > .05 && pull < .95 ? 'tight' : 'open', mouth: pull > .05 && pull < .95 ? 'eek' : 'line' }, grab);
        } else if (t < 3700) {
          // whump! and everybody jumps
          const b = goV3(t, 2760, 3060); hop = b > 0 && b < 1 ? 46 * Math.sin(b * Math.PI) : 0;
          P = Object.assign(P, { eyes: 'big', look: [1, t < 2760 ? -1 : 0], mouth: 'O', n: [44, -150], f: [34, -156], lean: t < 2760 ? -8 : 0 });
        } else P = Object.assign(P, { mouth: 'grin', eyes: 'glad' });
        if (t >= 4200) P = Object.assign({}, IDLE_V5[i]);
        put(i, 1, P, hop); grips[i].setAttribute('opacity', 0);
      });
      const b = goV3(t, 2760, 3200); squirrel(934, floor - (b > 0 && b < 1 ? 20 * Math.sin(b * Math.PI) : 0), 1, 1 - .25 * goV3(t, 2600, 2760) * (1 - goV3(t, 2900, 3200)));
      // and the door is hung, wide open
      if (t > 3400) { show('door', true); doorTo(-.2 * easeV3(goV3(t, 3400, 3700))); }
    };
  } else {
    // the sacks: he hops up on each one and stamps it down; then the door
    const lands = loads.map(landsV5), up = [0, 0, 64, 88, 122, 128], shut = 3900;
    frame = t => {
      chain(Math.min(t, 3899));
      const k = lands.filter(a => t >= a).length, last = k ? lands[k - 1] : 0, b = goV3(t, last, last + 330), stamp = since(t, lands.map(a => a + 330), 130);
      const from = up[Math.max(0, k - 1)], to = up[k], squash = k > 3 ? .86 - (k - 4) * .08 : 1;
      if (t < shut) squirrel(k ? 922 : 934, floor - (k ? from + (to - from) * b + 54 * Math.sin(b * Math.PI) : 0), 1, squash * (stamp === null ? 1 : 1 - .18 * Math.sin(stamp * Math.PI)));
      ['s1', 's2', 's3', 's4', 's5'].forEach((n2, i) => { const p = stamp !== null && i < k ? 1 - .12 * Math.sin(stamp * Math.PI) : 1; q(n2).setAttribute('transform', `translate(0,${f(698 * (1 - p))}) scale(1,${f(p * 1000) / 1000})`); });
      // once: it springs open again. Twice, with everybody pushing: shut, but
      // for the end of a tail
      const one = easeV3(goV3(t, shut, shut + 420)), back = goV3(t, shut + 460, shut + 800), two = easeV3(goV3(t, shut + 1050, shut + 1450));
      doorTo(-.2 + 1.06 * one - .42 * Math.sin(back * Math.PI / 2) + .56 * two + (two >= 1 ? .03 * Math.sin(goV3(t, shut + 1450, shut + 1900) * Math.PI * 3) * (1 - goV3(t, shut + 1450, shut + 1900)) : 0));
      if (two >= 1) show('sq', false);
      const whisk = goV3(t, shut + 1900, shut + 2060);
      tip.setAttribute('opacity', two >= 1 && whisk < 1 ? 1 : 0);
      tip.setAttribute('transform', `scale(${f((1 - whisk) * 100) / 100 || .01},1) rotate(${f(Math.sin(t / 45) * 9)})`);
      if (t >= shut) {
        // the king's shoulder to the door, and the others' to the king
        const go = easeV3(goV3(t, shut, shut + 260)), dx = (110 * (1 - easeV3(goV3(t, shut + 2160, shut + 2600)))) * go, push = Math.max(one * (1 - back), two);
        const edge = STORE_V5.d0 - 40;
        CHAIN_V5.forEach((M, i) => {
          const P = Object.assign({}, IDLE_V5[i], { X: dx + (i < 2 ? 14 * i : 0) });
          if (t < shut + 2060) Object.assign(P, { lean: 13 * go, drop: 5, n: [i === 2 ? (edge - M.x - 110) / M.k + 22 : 62, -128], f: [i === 2 ? (edge - M.x - 110) / M.k + 20 : 58, -138], N: [10, 0, 0], F: [-34, 2, 24], eyes: push > .2 ? 'tight' : 'open', mouth: push > .2 ? 'eek' : 'line' });
          else if (t < J.long) Object.assign(P, { eyes: 'glad', mouth: 'grin' });
          const walk = goV3(t, shut + 2160, shut + 2600);
          if (go < 1) Object.assign(P, stepsV10(go * 2, 22, 12)); else if (walk > 0 && walk < 1) Object.assign(P, stepsV10(-walk * 3, 20, 12));
          put(i, 1, P);
        });
      }
    };
  }
  const ran = sceneV3(c, J ? J.long : 4200, frame, () => {
    store.dataset.n = job + 1;
    // (stones that are only waiting stay in their hands)
    if (job === 3) { doorTo(1); show('door', true); show('sq', false); tip.setAttribute('opacity', 0); }
  });
  if (!ran || quiet) return;
  if (job < 2) {
    const big = loads.filter(L => landsV5(L) < 1e6);
    big.forEach((L, i) => { const [x, y] = PLACES_V5[L.place].at, a = landsV5(L); c.pop(i % 2 ? 660 : 440, i % 2 ? 290 : 230, i % 2 ? 'hup!' : 'heave!', 40, a - 560); c.pop(x, y - 70, 'thump!', i > 1 ? 56 : 46, a); });
  } else if (job === 2) {
    c.pop(300, 250, 'steady…', 40, 480); c.pop(430, 190, 'steady…', 40, 1130); c.pop(570, 250, 'steady…', 40, 1800);
    c.pop(400, 160, 'oops!', 54, 2480); c.pop(920, 300, 'WHUMP!', 90, 2760);
    c.later(() => c.sparks(920, 380, 22, [TP.oat[0], TP.oat[1], TP.snow[0]], 260), 2760);
  } else {
    loads.forEach((L, i) => c.pop([770, 1080, 850, 1000, 925][i], [330, 330, 264, 264, 198][i], 'stamp!', 40, landsV5(L) + 330));
    c.pop(700, 250, 'push…', 44, 4000); c.pop(900, 300, 'boing!', 50, 4380); c.pop(470, 210, 'PUSH!', 58, 4980); c.pop(1080, 500, 'pop!', 44, 5820); c.pop(300, 270, 'phew!', 46, 6060);
  }
}
// Part of the way from one way of standing to another.
function mixPoseV5(a, b, t) {
  const A = Object.assign({}, DOLL_REST_V3, a), B = Object.assign({}, DOLL_REST_V3, b), out = {};
  for (const k in B) out[k] = A[k] === null || B[k] === null ? B[k] : mixV3(A[k], B[k], t);
  return out;
}

/* ---------- beside it: How a Store Keeps Grain Good ---------- */
// The store, cut open. Grain goes bad if it is damp or warm, and mice eat it.
// So: a steep roof, thick stone walls, and a floor lifted up on little stone
// mushrooms, with air blowing under it. (The Romans built theirs so, and
// English farmers put theirs on mushroom stones.)
function vV5() {
  let s = vigSheet('How a Store Keeps Grain Good', 5105, 30);
  const gl = 408, fl = 334, x0 = 176, x1 = 424, th = 32;
  s += rct(44, gl, 512, 20, '#d9bd8e', 0, 'none') + hatchFill(`M44 ${gl} H556 V${gl + 20} H44Z`, 'hatch', .45) + ln(44, gl, 556, gl, SEPIA, 2.4);
  // the rain, running off the roof
  s += pth('M70 122 C52 120 52 98 72 98 C76 82 102 80 108 94 C128 90 136 116 118 122Z', '#b8c2ca', 2, SEPIA);
  for (const [x, y] of [[74, 136], [92, 146], [110, 134], [66, 164], [130, 156]]) s += ln(x + 4, y, x - 1, y + 13, '#4a7fb0', 2.6);
  // inside: warm straw colour, then the grain, heaped
  s += rct(x0 + th, 196, x1 - x0 - th * 2, fl - 196, '#f6e8c6', 0, 'none');
  s += `<clipPath id="heapcutV5"><path d="M${x0 + th} ${fl} V262 C250 226 350 226 ${x1 - th} 262 V${fl}Z"/></clipPath><g clip-path="url(#heapcutV5)">` + rct(x0, 200, x1 - x0, 140, '#e8c25a', 0, 'none');
  const r = rng(5051); for (let i = 0; i < 190; i++) s += ell(x0 + th + r() * (x1 - x0 - th * 2), 236 + r() * 96, 4.4, 2.7, '#f2d98a', .9, '#a87a2c', { transform: '' });
  s += '</g>' + pth(`M${x0 + th} 262 C250 226 350 226 ${x1 - th} 262`, 'none', 2.2, SEPIA);
  // the walls: thick, cut through; a hole at the foot of each for the air
  for (const x of [x0, x1 - th]) {
    for (let y = 196, i = 0; y < gl - 44; y += 24, i++) s += rct(x, y, th, 24, i % 2 ? '#ddcca6' : '#cdb68e', 1.6, SEPIA);
    s += rct(x, gl - 20, th, 20, '#cdb68e', 1.6, SEPIA);
  }
  // the floor, and the stone mushrooms it stands on
  s += rct(x0 + th, fl, x1 - x0 - th * 2, 10, '#a27a4c', 1.8, SEPIA);
  for (const x of [240, 300, 360]) s += pth(`M${x - 8} ${gl} L${x - 6} 366 H${x + 6} L${x + 8} ${gl}Z`, '#d9d2c0', 1.8, SEPIA) + pth(`M${x - 23} 366 C${x - 22} 346 ${x + 22} 346 ${x + 23} 366Z`, '#d9d2c0', 2, SEPIA);
  // the roof
  s += pth('M140 204 L232 104 H368 L460 204 H424 L356 128 H244 L176 204Z', '#a27a4c', 2.4, SEPIA) + hatchFill('M140 204 L232 104 H368 L460 204 H424 L356 128 H244 L176 204Z', 'hatch', .5);
  const blue = (d, x, y, a) => pth(d, 'none', 3.4, '#4a7fb0') + g(`translate(${x},${y}) rotate(${a})`, pth('M-10 -7 L0 0 L-10 7', 'none', 3.4, '#4a7fb0'));
  s += blue('M206 112 L136 188', 134, 190, 133) + blue('M134 190 V232', 134, 234, 90);
  // the air, in at one side and out at the other
  s += blue(`M108 ${gl - 32} H214`, 218, gl - 32, 0) + blue(`M384 ${gl - 32} H470`, 474, gl - 32, 0);
  // a mouse, who has climbed as far as she can
  s += g(`translate(322,${gl})`, pth('M4 -4 C20 -2 22 -14 30 -8', 'none', 2, SEPIA) + pth('M-8 0 C-12 -14 -10 -28 -3 -34 L5 -32 C12 -22 13 -8 8 0Z', '#a9a196', 1.8, SEPIA) + pth('M-5 -20 L-15 -25 M-6 -14 L-15 -17', 'none', 2.2, SEPIA) + circ(6, -37, 5, '#d8b8ae', 1.5, SEPIA) + pth('M-7 -46 C0 -46 7 -38 3 -31 C-3 -28 -8 -34 -7 -46Z', '#a9a196', 1.8, SEPIA) + circ(-2.5, -38, 1.5, SEPIA, 0, 'none'));
  // names
  s += note(484, 118, 'steep roof:', 25, 'middle') + note(484, 144, 'rain runs off', 25, 'middle');
  s += note(504, 244, 'thick walls:', 25, 'middle') + note(504, 270, 'it stays cool', 25, 'middle') + ln(428, 250, 444, 248, SEPIA, 1.4);
  s += note(92, 318, 'air blows', 25, 'middle') + note(92, 344, 'under: dry', 25, 'middle');
  return s + note(300, 460, 'Mice can’t climb round a stone mushroom!', 26, 'middle');
}
const TAPS_V5 = { buildV5: tapBuildV5 };
const NOTE_V5 = 'Tapestry, close up: the first king’s grain store, half built, in an autumn field with the little stone quarry on the hill behind. Two rows of stones are up, with a gap for the door, and his squirrel stands inside with a nut. The king himself, his sleeves rolled up, carries a big stone to the wall, and two of his people pass up the next one from hand to hand; the harvest waits behind them in sacks. The robin stands by the wall. Each tap does one job. First: heave, thump, a stone goes on at each side of the door, and the squirrel ducks. Second: the top row, and the two halves of the arch. Third: all three let the roof down on a rope, steady, steady, steady, oops, WHUMP, and everybody jumps. Fourth: five sacks hop along the chain of hands, the squirrel stamps each one down and gets nearer and nearer the top, and it takes two goes and everybody pushing to shut the door, with the end of his tail left sticking out until, pop, he pulls it in. The next tap starts again from the half-built store. Beside it, how a store keeps grain good: the store cut open, with a steep roof so the rain runs off, thick stone walls so it stays cool, and a floor up on little stone mushrooms, so that air blows under it and keeps it dry, and a mouse can’t climb up.';
