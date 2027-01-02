/* =====================================================================
   PAGE 6: THE FIRST KING HANDS ON THE CROWN
   Harvest home, in front of the grain store of page 5, finished and full.
   Three taps. The crowning: the old king lifts the crown from his own white
   head, his son kneels, and it is set on the son's head; he rises, and
   everybody cheers. The years: the same place again and again, from when
   the son was tiny until now, one season after another. The squirrel: he
   plants an acorn.
   Page 29 is this page again, one lifetime later, with the son as the old
   king, so the crowning and the years are written here for both
   (CAST_V5B is page 6's, and CAST_V27B, in 80-p27b.js, is page 29's).
   (the jointed people, dollV3 and the rest, are in 80-p03-dolls.js)
   ===================================================================== */

// Where the ground is, how big the two kings are, where the father stands,
// and where the son does: standing, and kneeling (he steps back to kneel).
const GY_V5B = 706, K_V5B = 2, KX_V5B = 312, SX_V5B = [520, 556];
const bareV5B = sp => Object.assign({}, sp, { crown: null });

/* ---------- a jointed person whose head is in front of his arms ---------- */
// As dollV3, but the head is drawn last: so an arm lifted up goes behind it,
// and nobody's face is ever covered. Gives the drawing in two parts: what is
// behind the near arm, and the near arm and head.
function dollPartsV5B(sp, P, o = {}) {
  const all = dollV3(sp, P, o), a = all.indexOf('<g class="dhead"'), near = all.lastIndexOf('<path', all.indexOf('class="dn1"'));
  const mid = all.indexOf('<g class="dmid"'), b = mid > 0 ? mid : near, bodyAt = all.indexOf('<g class="dbody"'), open = all.slice(bodyAt, all.indexOf('>', bodyAt) + 1);
  return [all.slice(0, a) + '</g></g>', all.slice(0, all.indexOf('>') + 1) + open + all.slice(b, -8) + all.slice(a, b) + '</g></g>'];
}
const dollV5B = (sp, P, o) => dollPartsV5B(sp, P, o).join('');
// The two parts of a person, moved together as if they were one (for poseV3).
const bothV5B = (...els) => ({ querySelectorAll: q => els.flatMap(e => [...e.querySelectorAll(q)]) });

/* ---------- where things are on a person ---------- */
// A point on someone's body, or on his head (head = true), in the picture's
// own coordinates. M: { sp, x, y, k, face }; P: his pose.
function pointV5B(M, pose, [px, py], head) {
  const P = Object.assign({}, DOLL_REST_V3, pose), H = M.sp.H, sy = -H + H * .22 + 3, hy = -H * .27, D = Math.PI / 180;
  const turn = (x, y, cx, cy, a) => [cx + (x - cx) * Math.cos(a * D) - (y - cy) * Math.sin(a * D), cy + (x - cx) * Math.sin(a * D) + (y - cy) * Math.cos(a * D)];
  if (head) [px, py] = turn(px, py, 0, sy, P.head);
  [px, py] = turn(px, py, 2, hy, P.bend);
  [px, py] = turn(px + P.dx, py + P.drop, 0, 0, P.lean);
  return [M.x + M.face * M.k * px, M.y + M.k * py];
}
// The same the other way about: from a place in the picture to a place
// measured from someone's feet, as the hands of a pose are.
const fromFeetV5B = (M, [x, y]) => [M.face * (x - M.x) / M.k, (y - M.y) / M.k, 1];

/* ---------- the crown, when nobody is wearing it ---------- */
// It is drawn apart from both of them, and goes from one head to the other.
// Its place is the middle of the head it is on (or would be on), how far it is
// turned, and that head's size.
const CROWNR_V5B = 23.54;
const crownArtV5B = () => closeV3(tpCrownSide({}, 0, 0, CROWNR_V5B), K_V5B);
function crownOnV5B(M, pose) {
  const r = M.sp.H * .11, P = Object.assign({}, DOLL_REST_V3, pose), a = M.face * (P.head + P.bend + P.lean);
  const [x, y] = pointV5B(M, P, [r * (M.face < 0 ? .03 : .12), -M.sp.H + r], true);
  // (the crown leans a little to the front: for someone who faces left it is
  // tipped the other way)
  return { x, y, a: a + (M.face < 0 ? 6.5 : 0), r: r * M.k };
}
const crownAtV5B = c => `translate(${f(c.x)},${f(c.y)}) rotate(${f(c.a)}) scale(${f(c.r / CROWNR_V5B * 1000) / 1000})`;
// Where the two hands hold it: at the two ends of its band.
function crownGripV5B(c, side) {
  const [u, v] = side < 0 ? [-.97, -.72] : [.84, -.8], a = c.a * Math.PI / 180;
  return [c.x + c.r * (u * Math.cos(a) - v * Math.sin(a)), c.y + c.r * (u * Math.sin(a) + v * Math.cos(a))];
}

/* ---------- the crowning, moment by moment ---------- */
// (in thousandths of a second)
const WHEN_V5B = { reach: [250, 850], lift: [950, 1550], over: [1850, 3050], let: [3350, 3900], rise: [3750, 4650], cheer: [4500, 6300], back: [6400, 7100] };
const STAND_V5B = { eyes: 'open', mouth: 'smile', n: [13, -76, 1], f: [-3, -78, 1], head: 2 };
const KNEEL_V5B = { eyes: 'shut', mouth: 'smile', drop: 38, bend: 20, head: 13, N: [34, 0, 0], F: [-46, 2, 62], n: [34, -46, 1], f: [40, -43, 1] };
const SONKEYS_V5B = [[0, {}], [700, {}], [1000, { head: 14, drop: 6 }], [1600, KNEEL_V5B], [3750, KNEEL_V5B], [4650, { mouth: 'grin', eyes: 'glad', head: -2 }], [6300, { mouth: 'grin', eyes: 'glad', head: -2 }]];
const DADKEYS_V5B = [[0, {}], [850, { head: 2 }], [1550, { head: -9 }], [1900, { head: -9 }], [2700, { head: 9 }], [3350, { head: 12, bend: 3 }], [3900, { head: 9 }], [4650, { mouth: 'grin', eyes: 'glad', head: 0 }], [6300, { mouth: 'grin', eyes: 'glad', head: 0 }]];
const DADREST_V5B = { eyes: 'open', mouth: 'smile', head: 3, f: [-3, -80, 1] };
const spanV5B = (t, [a, b]) => easeV3(goV3(t, a, b));

// Everything about the two kings at a moment: how each stands, and the crown.
function crowningV5B(C, t) {
  const W = WHEN_V5B, son = { sp: C.son, x: SX_V5B[0], y: GY_V5B, k: K_V5B, face: -1 }, dad = { sp: C.father, x: KX_V5B, y: GY_V5B, k: K_V5B, face: 1 };
  son.x += (SX_V5B[1] - SX_V5B[0]) * (spanV5B(t, [800, 1600]) - spanV5B(t, W.rise));
  const S = keyedV3(STAND_V5B, SONKEYS_V5B, t), D = keyedV3(DADREST_V5B, DADKEYS_V5B, t);
  // the crown: on his own head, up, over, and down on to his son's
  const own = crownOnV5B(dad, D), his = crownOnV5B(son, S), up = spanV5B(t, W.lift), q = spanV5B(t, W.over);
  let c = { x: own.x + 6 * up, y: own.y - 54 * up, a: own.a * (1 - up), r: own.r };
  if (q > 0) {
    const a = [dad.x + 12, c.y], m = [dad.x + 124, c.y - 4], b = [his.x, his.y], w = (i) => (1 - q) * (1 - q) * a[i] + 2 * q * (1 - q) * m[i] + q * q * b[i];
    c = { x: w(0), y: w(1), a: his.a * easeV3(goV3(q, .35, 1)), r: own.r + (his.r - own.r) * q };
  }
  if (q >= 1) c = his;
  // his hands: the near one rests on his son's arm, goes up to the crown, and
  // comes back to his son's shoulder when the crown is on
  const on = spanV5B(t, W.reach) * (1 - spanV5B(t, W.let)), rest = pointV5B(son, S, [15, -.69 * son.sp.H]), low = [dad.x - 4, GY_V5B - 158];
  const nearAt = mixV3(rest, crownGripV5B(c, -1), on), farAt = mixV3(low, crownGripV5B(c, 1), on);
  // (letting go, the near one comes round in front of his son's face, not across it)
  const round = Math.sin(spanV5B(t, W.let) * Math.PI);
  nearAt[0] -= 46 * round; nearAt[1] += 14 * round;
  D.n = fromFeetV5B(dad, nearAt); D.f = fromFeetV5B(dad, farAt);
  const back = spanV5B(t, W.reach) - spanV5B(t, [1750, 2350]);
  D.elbowN = 1 - 2 * back - .55 * spanV5B(t, [1900, 2600]) * (1 - spanV5B(t, W.let)) || .01;
  D.elbowF = .3 + .7 * on - .92 * spanV5B(t, W.lift) * (1 - spanV5B(t, [2000, 2700])) || .01; S.elbowN = .6;
  return { dad, son, D, S, c, on, nearAt };
}
// How far down the king's animal has bowed his head, 0 to 1.
const bowV5B = t => easeV3(goV3(t, 2500, 3150)) * (1 - easeV3(goV3(t, 3800, 4500)));
// Everybody watching (i: each a little later than the one before): how someone stands, and how high he hops, at a moment.
function watchV5B(W, i, t) {
  const H = W.sp.H, late = i * 70, up = easeV3(goV3(t, WHEN_V5B.cheer[0] + late, WHEN_V5B.cheer[0] + 300 + late)) * (1 - easeV3(goV3(t, WHEN_V5B.cheer[1] - 400, WHEN_V5B.cheer[1])));
  const see = goV3(t, 1000, 1500) * (1 - goV3(t, 4300, 4600)), wave = Math.sin(t / 110 + i) * 5 * up, rest = Object.assign({ mouth: 'smile', eyes: 'open', n: [14, -H * .37], f: [0, -H * .38] }, W.rest);
  const P = Object.assign({}, rest, { head: (rest.head || 0) + 4 * see - 6 * up });
  P.f = mixV3(rest.f, [26 + wave, -H * 1.06], up);
  if (!W.holds) P.n = mixV3(rest.n, [-10 + wave, -H * 1.05], up);
  if (!W.holds) P.elbowN = .6 - 1.6 * up || .01;
  if (up > .4) { P.mouth = 'grin'; P.eyes = 'glad'; }
  const phase = (t - WHEN_V5B.cheer[0] - late) / 420;
  return { P, hop: up * 13 * W.k * Math.abs(Math.sin(phase * Math.PI)) };
}

/* ---------- drawing them ---------- */
const placeV5B = (M, hop = 0) => `translate(${f(M.x)},${f(M.y - hop)}) scale(${f(M.face * M.k)},${f(M.k)})`;
// A hand drawn again on top of what it holds.
const gripV5B = sp => closeV3(handV3(sp), K_V5B);
// The two kings and the crown, as they stand before anything happens (or at
// any other moment, t).
function kingsV5B(C, t = 0) {
  const q = crowningV5B(C, t), dad = dollPartsV5B(C.father, q.D, { k: K_V5B });
  return `<g class="dadAV5B" transform="${placeV5B(q.dad)}">${dad[0]}</g><g class="sonV5B" transform="${placeV5B(q.son)}">${dollV5B(C.son, q.S, { k: K_V5B })}</g>` +
    `<g class="dadBV5B" transform="${placeV5B(q.dad)}">${dad[1]}</g><g class="crownV5B" transform="${crownAtV5B(q.c)}">${crownArtV5B()}</g>` +
    `<g class="gripV5B" opacity="${q.on > .6 ? 1 : 0}" transform="translate(${q.nearAt.map(f)}) scale(${K_V5B})">${gripV5B(C.father)}</g>`;
}
const crowdV5B = C => C.crowd.map((W, i) => `<g class="watch${i}V5B" transform="${placeV5B(W)}">${dollV5B(W.sp, watchV5B(W, i, 0).P, { k: W.k, hold: W.hold, mid: W.mid, farHold: W.farHold })}</g>`).join('');
// Moves everybody in box (a group holding kingsV5B, crowdV5B and the animal)
// to a moment.
function showCrowningV5B(C, box, t) {
  const at = c => box.querySelector('.' + c + 'V5B'), q = crowningV5B(C, t);
  const A = at('dadA'), B = at('dadB'), dad = A._both || (A._both = bothV5B(A, B));
  poseV3(dad, C.father, K_V5B, q.D); poseV3(at('son'), C.son, K_V5B, q.S);
  at('son').setAttribute('transform', placeV5B(q.son)); at('crown').setAttribute('transform', crownAtV5B(q.c));
  at('grip').setAttribute('opacity', q.on > .6 ? 1 : 0); at('grip').setAttribute('transform', `translate(${q.nearAt.map(f)}) scale(${K_V5B})`);
  C.crowd.forEach((W, i) => { const w = watchV5B(W, i, t), el = at('watch' + i); el.setAttribute('transform', placeV5B(W, w.hop)); poseV3(el, W.sp, W.k, w.P); });
  C.bow(box, bowV5B(t), t);
}
// What comes down when they cheer: leaves here, blossom on page 29.
function fallingV5B(r) {
  const list = [];
  for (let i = 0; i < 30; i++) list.push({ x: 30 + r() * 1140, at: r() * 900, long: 1500 + r() * 700, sway: 20 + r() * 40, a: r() * 360, spin: 120 + r() * 200, k: 1 + r() * .6, n: i });
  return list;
}

function tapCrownV5B(c, C) {
  const box = c.svg.querySelector('.castV5B'), fallAt = c.svg.querySelector('.fallV5B'), quiet = reduceMotion.matches;
  if (c.svg.busyV3) return;
  // with no moving pictures, one tap shows him crowned, and the next one before
  if (quiet) { box.dataset.on = box.dataset.on === '1' ? '0' : '1'; showCrowningV5B(C, box, box.dataset.on === '1' ? 5400 : 0); return; }
  const drops = fallingV5B(rng(61));
  fallAt.innerHTML = drops.map(d => `<g opacity="0">${C.leaf(d.n)}</g>`).join('');
  const leaves = [...fallAt.children], [b0, b1] = WHEN_V5B.back;
  let again = null;
  sceneV3(c, b1, t => {
    if (t < b0) showCrowningV5B(C, box, t);
    drops.forEach((d, i) => {
      const u = goV3(t, WHEN_V5B.cheer[0] + d.at, WHEN_V5B.cheer[0] + d.at + d.long);
      leaves[i].setAttribute('opacity', u > 0 && u < 1 ? f(Math.min(1, u * 8, (1 - u) * 5)) : 0);
      leaves[i].setAttribute('transform', `translate(${f(d.x + Math.sin(u * 9 + i) * d.sway)},${f(70 + 650 * u)}) rotate(${f(d.a + d.spin * u)}) scale(${f(d.k)})`);
    });
    // and gently back: the first picture comes up over this one, which then goes
    if (t >= b0) {
      if (!again) { box.insertAdjacentHTML('afterend', `<g class="againV5B" opacity="0">${C.cast()}</g>`); again = box.nextElementSibling; }
      again.setAttribute('opacity', f(goV3(t, b0, b0 + 420) * 100) / 100); box.setAttribute('opacity', f((1 - goV3(t, b0 + 280, b1)) * 100) / 100);
    }
  }, () => { showCrowningV5B(C, box, 0); box.removeAttribute('opacity'); if (again) again.remove(); fallAt.innerHTML = ''; });
  c.pop(880, 240, C.hooray, 66, WHEN_V5B.cheer[0] + 100);
}

/* ---------- the years going by ---------- */
// The same place, four times: each is a season, and the son a few years older.
const YEAR_V5B = 1450;
function tapYearsV5B(c, C) {
  const at = c.svg.querySelector('.yearsV5B');
  if (c.svg.busyV3) return;
  const n = C.years.length, size = C.years.map(y => y.k).concat(K_V5B);
  // with no moving pictures, each tap shows the next of them, and then now
  if (reduceMotion.matches) {
    const i = at.dataset.n === undefined ? 0 : +at.dataset.n + 1;
    if (i >= n) { at.innerHTML = ''; delete at.dataset.n; } else { at.innerHTML = C.years[i].art(C.years[i]); at.dataset.n = i; }
    return;
  }
  at.innerHTML = C.years.map(y => `<g opacity="0">${y.art(y)}</g>`).join('');
  const layers = [...at.children], kids = layers.map(l => l.querySelector('.grewV5B')), all = n * YEAR_V5B + 450;
  sceneV3(c, all, t => layers.forEach((l, i) => {
    const a = i * YEAR_V5B, y = C.years[i], last = i === n - 1;
    // each comes up over the one before; the last goes, and it is now again
    l.setAttribute('opacity', f((last ? goV3(t, a, a + 420) * (1 - goV3(t, all - 450, all)) : t > a + YEAR_V5B + 440 ? 0 : goV3(t, a, a + 420)) * 100) / 100);
    // and he grows: from the size he was to the size he is
    const was = i ? size[i - 1] : y.k * .9, u = goV3(t, a + 150, a + 650), k = was + (y.k - was) * easeV3(u) + .05 * Math.sin(u * Math.PI);
    kids[i].setAttribute('transform', `translate(${y.x},${GY_V5B}) scale(${f(-k * 1000) / 1000},${f(k * 1000) / 1000})`);
  }), () => { at.innerHTML = ''; });
  C.years.forEach((y, i) => c.pop(y.pop[0], y.pop[1], y.says, 46, i * YEAR_V5B + 200));
}
// One of those times: the place, and the two of them in it.
// y: { season, dad, son (who, at that age), k (how big the son is), x (where
// he stands), D, S (how they stand), dadHold, sonHold, sonLoad }.
function yearV5B(C, y) {
  const d = dollPartsV5B(y.dad, y.D, { k: K_V5B, hold: y.dadHold }), M = { x: y.x, y: GY_V5B, k: y.k, face: -1 };
  return C.place(y.season, y.n) + C.beastThen(y) + `<g transform="${placeV5B({ x: KX_V5B, y: GY_V5B, k: K_V5B, face: 1 })}">${d[0]}</g>` +
    `<g class="grewV5B" transform="${placeV5B(M)}">${dollV5B(y.son, y.S, { k: y.k, hold: y.sonHold, load: y.sonLoad })}</g><g transform="${placeV5B({ x: KX_V5B, y: GY_V5B, k: K_V5B, face: 1 })}">${d[1]}</g>`;
}

/* ---------- the place: land, seasons, the store ---------- */
// The dyes of each season: far hill, near hill, field, the ground in front,
// and the trees.
const SEASON_V5B = {
  spring: { far: 'sage1', hill: 'sage', field: 'sage1', front: 'sage', trees: ['madder1', 'snow', 'madder1'], sky: 'snow' },
  summer: { far: 'sage1', hill: 'sage', field: 'weld', front: 'sage1', trees: ['sage', 'sage', 'sage1'], sky: 'snow' },
  autumn: { far: 'sage1', hill: 'sage', field: 'weld1', front: 'sage', trees: ['tawny', 'weld', 'madder1'], sky: 'snow' },
  winter: { far: 'snow', hill: 'snow1', field: 'snow', front: 'snow1', trees: ['snow', 'snow1', 'snow'], sky: 'slate1' }
};
const FAR_V5B = [[-20, 246], [150, 206], [330, 222], [520, 196], [700, 226], [980, 206], [1220, 232]];
const HILL_V5B = [[-20, 366], [180, 340], [420, 356], [700, 388], [1000, 372], [1220, 384]];
// The land as far as the front of the picture. mid: what stands in the valley
// between the far hill and the near one (the quarry, and later the lake).
function landV5B(season, mid) {
  const Z = SEASON_V5B[season], snow = season === 'winter';
  let s = tpGround() + tpCloud(560, 110, 170, Z.sky) + tpCloud(1010, 104, 130, Z.sky) + (snow ? tpCloud(300, 130, 190, Z.sky) : '') + (season === 'summer' ? tpSun(760, 118, 30) : '');
  s += tpHills(FAR_V5B, Z.far, 'a', snow ? 0 : 14, 511);
  for (const [x, gy, h, i, k] of [[250, 226, 84, 0, 'a'], [384, 224, 70, 1, 'b'], [652, 232, 78, 2, 'a']]) s += tpTree(x, gy, h, Z.trees[i], k);
  s += mid + tpHills(HILL_V5B, Z.hill, 'b', snow ? 0 : 18, 512);
  s += tpHills([[-20, 470], [300, 454], [640, 474], [900, 462], [1220, 472]], Z.field, 'c', 0, 513);
  if (season === 'autumn') for (const [x, y] of [[392, 514], [446, 508], [650, 534]]) s += tpStook(x, y, x > 600 ? 1 : .62);
  if (season === 'summer') for (let x = 30; x < 690; x += 27) s += tpLimb(`M${x} ${530 + x % 4 * 5} l${x % 3 - 1} -38`, 2, 'weld1') + ell(x + x % 3 - 1, 488 + x % 4 * 5, 4.6, 11, TP.weld[1], 2, TP.ink);
  if (season === 'spring') for (let x = 30; x < 690; x += 30) s += pth(`M${x} ${524 + x % 4 * 7} q-8 -8 -10 -18 M${x} ${524 + x % 4 * 7} q6 -9 9 -19`, 'none', 4, TP.sage[0]);
  return s;
}
const frontV5B = season => tpHills([[-20, 606], [300, 598], [700, 610], [1220, 600]], SEASON_V5B[season].front, 'a', season === 'winter' ? 0 : 12, 514) + (season === 'winter' ? tpSnowKnots(515, 20, 1180, 70, 720, 70) : '');
// The little quarry where the stone for the store was cut.
function quarryV5B(snow) {
  let s = tpShape('M408 250 L424 350 L640 350 L618 246 Q514 190 408 250Z', snow ? 'snow1' : 'oat1', 'c', 3.4);
  for (const [x, y, w] of [[440, 318, 56], [498, 318, 62], [562, 318, 52], [462, 286, 54], [518, 286, 60]]) s += tpBlock(x, y, w, 32, 'oat', 'a');
  return s;
}
// The king's store, finished: page 5's own stones and roof, its door standing
// open, and sacks inside up to the top. It is a little further off than on
// page 5. o.snow: snow on its roof. o.bough: a harvest garland over the door.
function storeV5B(o = {}) {
  let inside = '';
  [[852, 652], [992, 652], [922, 650], [846, 578], [918, 576], [996, 578], [862, 504], [930, 502], [990, 506], [900, 432], [962, 434]].forEach(([x, y]) => { inside += g(`translate(${x},${y})`, sackV5()); });
  let s = storeBackV5() + inside + storeFrontV5();
  for (const n of ['l3', 'r3', 'l4', 'r4', 'a4', 'b4']) s = s.replace(`<g class="${n}V5" opacity="0">`, '<g>');
  s = s.replace('translate(0,-460)', 'translate(0,0)').replace(/(class="back\dV5") opacity="0"/g, '$1').replace('class="doorV5" opacity="0"', 'class="doorV5" transform="scale(-.24,1)"');
  if (o.snow) s += tpShape('M748 168 L778 128 Q920 112 1062 128 L1092 168 L1118 226 Q1090 250 1062 226 Q1030 262 990 226 Q950 256 912 228 Q872 262 830 226 Q790 252 764 226 Q740 244 722 226Z', 'snow', 'a', 4);
  if (o.bough) {
    // corn, leaves and apples, hung in a curve over the door
    const on = t => [800 + 240 * t, 392 + 52 * Math.sin(t * Math.PI)];
    s += tpLine('M800 392 Q920 496 1040 392', 5);
    for (let i = 0; i <= 12; i++) { const [x, y] = on(i / 12); s += i % 3 === 1 ? circ(x, y + 6, 11, TP.madder[0], 3.4, TP.ink) : g(`translate(${f(x)},${f(y + 4)}) rotate(${i * 47})`, tpShape('M0 -15 C10 -6 10 6 0 15 C-10 6 -10 -6 0 -15Z', ['weld', 'sage', 'tawny'][i % 3], 'c', 3)); }
    for (const x of [800, 1040]) s += g(`translate(${x},404) scale(1.2)`, tpMotif('sheaf', 0));
  }
  return g('translate(126,42) scale(.8)', s);
}
// The shape of an oak, h tall, its foot at (x, gy): a short stout trunk, and a
// broad lumpy top. wide: half its width, as a part of its height.
function oakShapeV5B(x, gy, h, wide = .5) {
  const w = h * wide, cy = gy - h * .6, ry = h * .4, t = h * .06, lump = [[0, -1], [.62, -.82], [1, -.25], [.94, .34], [.5, .62], [0, .56], [-.5, .62], [-.94, .34], [-1, -.25], [-.62, -.82]];
  let top = `M${f(x)} ${f(cy - ry)}`;
  lump.forEach(([a, b], i) => { const [p, q] = lump[(i + 1) % lump.length]; top += ` Q${f(x + (a + p) / 2 * w * 1.42)} ${f(cy + (b + q) / 2 * ry * 1.42)} ${f(x + p * w)} ${f(cy + q * ry)}`; });
  const trunk = `M${f(x - t * 1.5)} ${gy} Q${f(x - t * .8)} ${f(gy - h * .1)} ${f(x - t * .8)} ${f(gy - h * .42)} L${f(x + t * .8)} ${f(gy - h * .42)} Q${f(x + t * .8)} ${f(gy - h * .1)} ${f(x + t * 1.5)} ${gy}Z`;
  const curl = [[-.5, -.3], [.1, -.55], [.55, -.1], [-.2, .15], [.3, .3], [-.65, .25]].map(([a, b]) => `M${f(x + a * w - w * .13)} ${f(cy + b * ry)} q${f(w * .13)} ${f(-ry * .2)} ${f(w * .26)} 0`).join(' ');
  return { top: top + 'Z', trunk, curl };
}
function oakV5B(x, gy, h, dye) {
  const o = oakShapeV5B(x, gy, h), name = dye.replace(/\d$/, '');
  return tpShape(o.trunk, 'walnut', 'c', 3) + tpShape(o.top, dye, 'a', 3.4) + pth(o.curl, 'none', 2.4, TP[name][dye === name ? 1 : 0]);
}
// Leaves that come down: four shapes, 24 across, in autumn's colours.
function leafV5B(n) {
  return tpShape('M0 -15 C4 -12 9 -13 8 -7 C13 -5 10 0 8 2 C11 7 6 9 3 9 L0 15 L-3 9 C-6 9 -11 7 -8 2 C-10 0 -13 -5 -8 -7 C-9 -13 -4 -12 0 -15Z', ['tawny', 'weld', 'madder', 'tawny1'][n % 4], 'c', 2.6) + ln(0, -9, 0, 12, TP.ink, 1.8);
}

/* ---------- who is on page 6 ---------- */
const KIDS_V5B = [
  { H: 150, skin: TP_SKIN[1], hair: 'walnut', tunic: 'weld', k: 'a', hose: 'walnut', trim: 'madder' },
  { H: 132, skin: TP_SKIN[0], hair: 'weld', tunic: 'madder1', k: 'b', hose: 'woad', gown: true },
  { H: 160, skin: TP_SKIN[2], hair: 'walnut', tunic: 'woad1', k: 'a', hose: 'oat1' }
];
const MOTHER_V5B = { H: 186, skin: TP_SKIN[0], hair: 'walnut', tunic: 'sage1', k: 'b', hose: 'oat1', trim: 'weld', gown: true, kerchief: 'madder' };
// A baby in a shawl, held in front, her face to the left and up.
function babyV5B() {
  return tpShape('M-22 -14 C-26 6 -12 24 8 24 C26 22 30 4 22 -12 C10 -22 -10 -24 -22 -14Z', 'snow', 'a', 3) + circ(8, -15, 13, TP_SKIN[0], 3, TP.ink) + circ(14, -17, 1.9, TP.ink, 0, 'none') + pth('M11 -9 q4 3 7 -1', 'none', 2, TP.ink) + tpShape('M-5 -12 C-8 -32 20 -36 22 -22 C12 -26 4 -22 -5 -12Z', 'madder1', 'c', 2.6);
}
const appleV5B = () => circ(0, -6, 9, TP.madder[0], 2.8, TP.ink) + tpLine('M0 -15 L2 -20', 2.4);
const CAST_V5B = {
  father: bareV5B(TP_KING1_OLD), son: bareV5B(TP_KING2_BOY), hooray: 'hooray!', leaf: leafV5B,
  crowd: [
    { sp: TP_FOLK[2], x: 716, y: 688, k: 1.44, face: -1 },
    { sp: MOTHER_V5B, x: 1010, y: 690, k: 1.44, face: -1, holds: true, rest: { n: [30, -88], f: [20, -86] }, mid: g('translate(0,-2)', babyV5B()) },
    { sp: TP_FOLK[4], x: 1108, y: 692, k: 1.46, face: -1 },
    { sp: KIDS_V5B[0], x: 808, y: 712, k: 1.16, face: -1, hold: appleV5B() },
    { sp: KIDS_V5B[1], x: 878, y: 716, k: 1.06, face: -1 },
    { sp: KIDS_V5B[2], x: 944, y: 710, k: 1.1, face: -1, hold: g('translate(0,-2)', tpLoaf(36)) }
  ],
  // the squirrel, gone grey along with his king
  beast: () => g('translate(150,704) scale(1.25)', `<g class="sqAV5B">${tpSquirrel({ old: true, hold: `<g class="heldV5B">${g('translate(0,-2)', acornV5B())}</g>` })}</g>`),
  bow: (box, b) => box.querySelectorAll('.sqAV5B .beasthead').forEach(h => h.setAttribute('transform', `rotate(${f(b * 17)} 8 -132) translate(0,${f(b * 5)})`)),
  beastThen: y => g('translate(150,704) scale(1.25)', tpSquirrel({ old: y.n > 2, hold: tpNut(), cheeks: y.season === 'autumn' ? 1 : 0 })),
  place: (season, n) => landV5B(season, quarryV5B(season === 'winter')) + oakV5B(1142, 478, [60, 120, 180, 232, 270][n], season === 'winter' ? 'snow1' : season === 'autumn' ? 'tawny1' : 'sage') + frontV5B(season) + storeV5B({ snow: season === 'winter' }),
  cast: () => CAST_V5B.beast() + kingsV5B(CAST_V5B) + crowdV5B(CAST_V5B)
};
// An acorn in its cup, pointing down, about 26 long.
function acornV5B() {
  return tpShape('M-9 -2 C-10 10 -4 15 0 19 C4 15 10 10 9 -2Z', 'weld', 'c', 2.8) + tpShape('M-12 0 C-12 -13 12 -13 12 0 Q0 5 -12 0Z', 'walnut', 'a', 2.6) + tpLine('M0 -10 L1 -16', 2.8);
}
// The years: the king in his prime and his son just walking; and so on until
// the winter before this one.
const SMALL_V5B = Object.assign({}, CAST_V5B.son, { thin: false });
CAST_V5B.years = [
  { n: 0, season: 'spring', says: 'spring', pop: [860, 330], dad: TP_KING1, son: SMALL_V5B, k: .86, x: 494, D: { bend: 24, head: 6, eyes: 'glad', mouth: 'smile', n: [72, -80, 1], f: [66, -74, 1] }, S: { eyes: 'glad', mouth: 'grin', head: -12, n: [40, -196], f: [30, -200], elbowN: -1 } },
  { n: 1, season: 'summer', says: 'summer', pop: [860, 330], dad: TP_KING1, son: SMALL_V5B, k: 1.26, x: 500, D: { bend: 8, head: 10, mouth: 'smile', n: [91, -130, 1], f: [-3, -80, 1], elbowF: .3 }, S: { mouth: 'smile', eyes: 'open', head: 0, n: [44, -120], f: [34, -112] }, sonHold: g('scale(1.25)', tpMotif('sheaf', 0)) },
  { n: 2, season: 'autumn', says: 'autumn', pop: [860, 330], dad: Object.assign({}, TP_KING1, { hair: 'slate' }), son: CAST_V5B.son, k: 1.62, x: 512, D: { head: 4, mouth: 'smile', eyes: 'glad', n: [56, -108, 1], f: [-3, -80, 1], elbowF: .3 }, S: { mouth: 'grin', eyes: 'open', lean: 5, n: [22, -144], f: [2, -80], N: [24, 0, 0], F: [-20, 3, 16] }, sonLoad: g('translate(-40,-92) rotate(-14) scale(1.5)', tpSack(50, 58, 'oat')) },
  { n: 3, season: 'winter', says: 'winter', pop: [860, 330], dad: Object.assign({}, TP_KING1, { hair: 'slate1', beard: 'long' }), son: CAST_V5B.son, k: 1.86, x: 516, D: { head: 3, mouth: 'smile', n: [80, -130, 1], f: [-3, -80, 1], elbowF: .3 }, S: { mouth: 'smile', n: [36, -112], f: [30, -106] }, sonHold: g('translate(2,-4)', tpLoaf(46)) }
].map(y => Object.assign(y, { art: q => yearV5B(CAST_V5B, q) }));

/* ---------- the squirrel plants an acorn ---------- */
function tapAcornV5B(c) {
  const box = c.svg.querySelector('.castV5B'), A = box.querySelector('.sqAV5B'), B = c.svg.querySelector('.sqBV5B'), shoot = c.svg.querySelector('.shootV5B'), held = A.querySelector('.heldV5B');
  const quiet = reduceMotion.matches, show = (el, v) => el.setAttribute('opacity', v);
  if (quiet) { show(shoot, shoot.getAttribute('opacity') === '1' ? 0 : 1); shoot.setAttribute('transform', 'translate(246,718) scale(1)'); return; }
  sceneV3(c, 4600, t => {
    const down = goV3(t, 150, 420), up = goV3(t, 2000, 2250), low = down >= .5 && up < .5;
    show(A, low ? 0 : 1); show(B, low ? 1 : 0); show(held, up > 0 && t < 4300 ? 0 : 1);
    // bobbing down, and patting the earth flat
    const pat = t > 700 && t < 1900 ? Math.abs(Math.sin((t - 700) / 200 * Math.PI / 2)) * 5 : 0, dip = Math.sin(Math.min(1, down) * Math.PI) + Math.sin(up * Math.PI);
    A.setAttribute('transform', `scale(1,${f(100 - 12 * dip) / 100})`); B.setAttribute('transform', `translate(0,${f(-pat)})`);
    const k = easeV3(goV3(t, 2300, 3300)), gone = goV3(t, 4100, 4600);
    show(shoot, k > 0 ? f((1 - gone) * 100) / 100 : 0); shoot.setAttribute('transform', `translate(246,718) scale(${f((.15 + .85 * k) * 100) / 100})`);
  }, () => { show(A, 1); show(B, 0); show(shoot, 0); A.removeAttribute('transform'); B.removeAttribute('transform'); });
  c.pop(270, 560, 'pat, pat', 40, 800); c.pop(300, 590, 'grow!', 44, 2500);
}
// A baby oak: two lobed leaves and a third coming. Foot at (0,0), 70 tall.
function shootV5B() {
  const leaf = a => g(`translate(0,-34) rotate(${a})`, tpShape('M0 0 C-8 -6 -5 -12 -10 -16 C-14 -24 -7 -26 -9 -33 C-7 -42 7 -42 9 -33 C7 -26 14 -24 10 -16 C5 -12 8 -6 0 0Z', 'sage1', 'c', 3) + ln(0, -4, 0, -30, TP.ink, 1.8));
  return tpShape('M-26 4 Q0 -14 26 4Z', 'walnut', 'a', 3) + tpLimb('M0 -4 Q-3 -20 0 -38', 3.4, 'sage') + leaf(-64) + leaf(60) + leaf(-4);
}

/* ---------- the page ---------- */
function pV5B() {
  const C = CAST_V5B, hit = (x, y, w, h) => rct(x, y, w, h, 'transparent', 0, 'none');
  let s = landV5B('autumn', quarryV5B()) + oakV5B(1142, 478, 270, 'tawny1') + frontV5B('autumn');
  s += `<g data-tap="yearsV5B" data-px="862" data-py="250">${storeV5B({ bough: true })}${hit(640, 150, 560, 300)}</g>`;
  // the harvest, brought home
  s += g('translate(1152,706)', sackV5());
  let cast = C.cast();
  // (the squirrel has a tap of his own)
  const beast = C.beast();
  cast = cast.replace(beast, `<g data-tap="acornV5B" data-px="190" data-py="500">${beast}</g>`);
  s += `<g data-tap="crownV5B" data-px="420" data-py="260"><g class="castV5B">${cast}</g>${hit(262, 262, 340, 440)}</g>`;
  // (when he bends down to plant it, he is in front of the king's feet)
  s += g('translate(150,704) scale(1.25)', `<g class="sqBV5B" opacity="0">${tpSquirrel({ old: true, pose: 'bury', hold: acornV5B() })}</g>`);
  s += `<g class="shootV5B" opacity="0" transform="translate(246,718)">${shootV5B()}</g>`;
  s += `<g class="fallV5B"></g>`;
  return s + tpRobin(1152, 628, .9, true) + `<g class="yearsV5B" pointer-events="none"></g>` + tpBorder('sheaf', tpSunAt(4));
}
const TAPS_V5B = { crownV5B: c => tapCrownV5B(c, CAST_V5B), yearsV5B: c => tapYearsV5B(c, CAST_V5B), acornV5B: tapAcornV5B, oaksV5B: tapOaksV5B };

/* ---------- beside it: As Old as the Oak ---------- */
// An acorn goes into the ground in the year a baby is born. Every tree, and
// the little person by it, is drawn to one scale: 16.5 to a metre. An oak with
// room to spread is about 3 metres tall at ten years old, 9 at thirty and 15
// at seventy (and can live for five hundred years and more).
const METRE_V5B = 16.5;
const OAKS_V5B = [
  { x: 74, says: 'new' },
  { x: 152, says: '10 years', oak: 3, tall: 1.38, at: 186, head: Object.assign({}, CAST_V5B.son, { H: 180 }) },
  { x: 256, says: '30 years', oak: 9, tall: 1.76, at: 218, head: Object.assign({}, CAST_V5B.son, { H: 196, beard: 'short' }) },
  { x: 448, says: '70 years', oak: 15, tall: 1.72, at: 398, head: Object.assign({}, CAST_V5B.son, { H: 196, beard: 'square', hair: 'snow1' }) }
];
function vV5B() {
  const gl = 366;
  let s = vigSheet('As Old as the Oak', 561, 32);
  s += note(40, 122, 'Squirrels forget', 25) + note(40, 150, 'some acorns.', 25) + note(40, 178, 'They can grow!', 25);
  s += pth(`M36 ${gl} H564`, 'none', 2.4, SEPIA) + pth('M46 372 l-4 6 M112 372 l-4 6 M206 372 l-4 6 M324 372 l-4 6 M372 372 l-4 6 M520 372 l-4 6 M552 372 l-4 6', 'none', 1.4, SEPIA);
  OAKS_V5B.forEach((o, i) => {
    let tree = '', who = '';
    if (!o.oak) {
      // the acorn is so small that it is shown through a magnifying ring
      tree = g('translate(0,-52)', circ(0, 0, 36, '#fbf4df', 2.4, SEPIA) + pth('M-31 17 Q0 8 31 17 A36 36 0 0 1 -31 17Z', '#a8794c', 1.6, SEPIA) + pth('M3 9 C12 4 10 -12 16 -20', 'none', 3, '#6f8f3c') + pth('M16 -20 C8 -24 8 -30 14 -32 C20 -30 21 -25 16 -20 C22 -22 27 -19 27 -14 C22 -11 17 -14 16 -20Z', '#9dbb5e', 1.6, SEPIA) +
        g('translate(-3,8) rotate(78)', pth('M-9 -2 C-10 10 -4 15 0 19 C4 15 10 10 9 -2Z', '#dfb04c', 1.9, SEPIA) + pth('M-12 0 C-12 -13 12 -13 12 0 Q0 5 -12 0Z', '#8c5f38', 1.9, SEPIA))) + pth('M0 -15 L0 -3', 'none', 1.8, SEPIA, { 'stroke-dasharray': '4 4' });
      who = g('translate(-2,4) scale(1.15)', babyV5B());
    } else {
      const k = oakShapeV5B(0, 0, o.oak * METRE_V5B, .375), fine = o.oak > 5;
      tree = pth(k.trunk, '#a27a4c', 1.8, SEPIA) + pth(k.top, '#a9c26a', 2, SEPIA) + (fine ? hatchFill(k.top, 'hatch', .25) + pth(k.curl, 'none', 1.8, '#6f8f3c') : '');
      // acorns, once it is old enough
      if (o.oak > 12) for (const [x, y] of [[-70, -118], [-30, -92], [26, -150], [64, -104], [8, -196], [-52, -178], [74, -160]]) tree += g(`translate(${x},${y}) scale(.62)`, pth('M-9 -2 C-10 10 -4 15 0 19 C4 15 10 10 9 -2Z', '#dfb04c', 2.4, SEPIA) + pth('M-12 0 C-12 -13 12 -13 12 0 Q0 5 -12 0Z', '#8c5f38', 2.4, SEPIA));
      const r = o.head.H * .11;
      who = tpHead(o.head, -r * .12, 0, r, { mouth: 'smile' });
    }
    s += g(`translate(${o.x},${gl})`, `<g class="tree${i}V5B">${tree}</g>`) + (o.tall ? `<g class="by${i}V5B">${p5InkPerson(o.at, gl, o.tall * METRE_V5B, { tunic: '#c0473a' })}</g>` : '');
    s += g(`translate(${o.x},410)`, `<g class="who${i}V5B">${who}</g>`) + note(o.x, 464, o.says, 25, 'middle');
  });
  return `<g data-tap="oaksV5B" data-px="446" data-py="230">${s}</g>`;
}
// They grow: each tree in its turn, and the little boy with it.
function tapOaksV5B(c) {
  const at = q => c.svg.querySelector(`.${q}V5B`), size = (el, k) => el && el.setAttribute('transform', `scale(${f(Math.max(.01, k) * 1000) / 1000})`);
  if (reduceMotion.matches) return;
  sceneV3(c, 4200, t => OAKS_V5B.forEach((o, i) => {
    const u = goV3(t, 150 + i * 850, 1000 + i * 900), k = easeV3(u) + .08 * Math.sin(u * Math.PI), v = easeV3(goV3(t, 300 + i * 850, 700 + i * 870));
    size(at('tree' + i), k); size(at('who' + i), v + .15 * Math.sin(v * Math.PI));
    if (at('by' + i)) at('by' + i).setAttribute('opacity', f(v * 100) / 100);
  }));
}
const NOTE_V5B = 'Tapestry: harvest home, an autumn field in front of the first king’s grain store, which is finished now, with a garland over its open door and sacks inside right up to the top. In front of it, large, stand the first king, grown old, with a long white beard and the gold crown on his white hair, and his son, a beardless youth in red, bare-headed. The old king’s hand is on his son’s arm. Beside him sits his giant squirrel, gone grey too, with great white eyebrows, holding an acorn. Well-fed people are watching by the store: a farmer, a mother with a baby, a father, and three children, one with an apple and one with a loaf. The quarry is on the hill behind, and a fine oak stands by the store; the robin is on a sack. Tap the kings: the old king lifts the crown from his own head with both hands and holds it high, his son kneels, and the crown is set on the son’s head, while the squirrel bows. The new king rises, everybody cheers, and the leaves come down; then it is all gently as it was. Tap the store: the years go by, one season after another, and the store is always full. The king has a brown beard, then a grey one, and his son grows from a toddler holding his hands, to a boy with a sheaf of corn, to a lad carrying a sack, to a youth with a loaf in the snow; the oak by the store grows as well. Tap the squirrel: he bends down, pats his acorn into the ground, and up comes a baby oak. Beside it, As Old as the Oak: an acorn that a squirrel forgot, and a new baby; an oak of ten years, and a boy; an oak of thirty, and a man; a great oak of seventy, with acorns of its own, and a grandfather. The trees are drawn to one scale, with a small person by each. Tap it, and they grow up one after another.';

// A crown cut out of a pie tin, for Boots: (x, y) is the middle of its foot.
const tnACrownV5B = (x, y, w, rot = 0) => { const h = w / 2; return g(`translate(${f(x)},${f(y)}) rotate(${rot})`, pth(`M${f(-h)} 0 L${f(-h * 1.16)} ${f(-w * .6)} L${f(-h * .5)} ${f(-w * .32)} L0 ${f(-w * .72)} L${f(h * .5)} ${f(-w * .32)} L${f(h * 1.16)} ${f(-w * .6)} L${f(h)} 0 Q0 ${f(w * .15)} ${f(-h)} 0Z`, TINCOL.light, 2.4) + pth(`M${f(-h * .98)} ${f(-w * .1)} Q0 ${f(w * .04)} ${f(h * .98)} ${f(-w * .1)}`, 'none', 1.8, TINCOL.dark) + circ(0, -w * .24, w * .07, TINCOL.crust, 1.5)); };
// The corner: he has made himself a crown out of a tin, and a shiny tin is his
// looking glass. Tap: this side, that side… yes
Object.assign(CORNER_LIFE, { tin5b: { h: 124, says: ['King Boots!', 'It fits!', 'Very royal.'], draw: () => {
  const face = o => cbHHead(-6, -73, 21, o), crown = tnACrownV5B(-6, -90, 30);
  return tnADome(-40, 6, 32) + tnABody() +
    tnATurns(face({ look: [1, 0], tilt: 4 }), [200, face({ look: [1, .1], tilt: -10 })], [750, face({ look: [1, .1], tilt: 12 })], [1300, face({ eyes: 'bright', talk: .4, tilt: 0 })], [1800]) +
    tnATurns(g('rotate(4 -6 -73)', crown), [200, g('rotate(-10 -6 -73)', crown)], [750, g('rotate(12 -6 -73)', crown)], [1300, crown], [1800]) +
    rdArm([-11, -54], [-34, -44], [-14, -36]) + tnAGo(150, 1650, { y: -5 }, tnADisc(36, -62, 17) + rdArm([11, -54], [32, -34], [34, -46])) +
    tnAWhen(1300, 480, tnAClang(36, -67, 32, -125, -60, 3)); } } });
