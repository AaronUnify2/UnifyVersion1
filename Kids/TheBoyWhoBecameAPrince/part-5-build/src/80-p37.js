/* =====================================================================
   PAGE 37: THE TALL TOWER
   Down at the foot of the tower, close beside the king, looking up. He
   winds the handle, and far above him the crane lifts whatever is on its
   hook. Each tap is one more load: a great stone, a crate of books, the
   blue roof. Each one makes the tower a floor taller, and every floor
   arrives with its shelves already full. Then the owl moves in, and up goes
   the flag. One tap more, and the tower sinks down ready to start again.
   (The people who can move are from 80-p17.js.)
   ===================================================================== */

// The middle of the tower; where each floor starts and ends; the roof's top,
// and the top of the flagpole.
const TX_V37 = 800, FLOORS_V37 = [712, 586, 474, 372, 264], APEX_V37 = 152, POLE_V37 = 76;
// How wide the tower is at height y (half of it): narrower the higher up.
const wideV37 = y => 104 + (y - 264) * .168;
// A place on the round wall: u is how far round, -1 (left edge) to 1, and y
// how high. We are looking up, so a ring of stones bends up in the middle.
const wallV37 = (u, y) => [TX_V37 + u * wideV37(y), y - Math.max(0, 660 - y) * .062 * (1 - u * u)];
// A line round the wall at height y, from u0 to u1.
function ringV37(y, u0, u1) {
  let d = '';
  for (let i = 0; i <= 10; i++) { const [x, v] = wallV37(u0 + (u1 - u0) * i / 10, y); d += `${i ? 'L' : 'M'}${f(x)} ${f(v)} `; }
  return d;
}
// The crane: how far its arm reaches to the side, and the winch's middle and
// the length of its handle.
const REACH_V37 = 274, WINCH_V37 = [318, 528], ARM_V37 = 50;
const WINDER_V37 = { x: 176, y: 742, k: 2.3, face: 1 };
// The loads: how high each is, and how much rope it hangs on.
const LOADS_V37 = { stone: [70, 46], crate: [66, 50], roof: [112, 14] };
const ORDER_V37 = ['stone', 'crate', 'roof'];
const GROUND_V37 = 716;

// One window in the wall: round at the top, with full bookshelves inside.
function windowV37(id, u, y0, y1, w, seed, o = {}) {
  const [xa, a] = wallV37(u - w, y1), [xb, b] = wallV37(u + w, y1), [xc, c] = wallV37(u + w, y0), [xd, d] = wallV37(u - w, y0), h = y1 - y0, r = (xb - xa) / 2;
  const top = (c + d) / 2 + r * .9, path = `M${f(xa)} ${f(a)} L${f(xd)} ${f(top)} C${f(xd)} ${f(top - r * 1.2)} ${f(xc)} ${f(top - r * 1.2)} ${f(xc)} ${f(top)} L${f(xb)} ${f(b)}Z`;
  let s = `<clipPath id="${id}"><path d="${path}"/></clipPath><g clip-path="url(#${id})">${pth(path, tpFill('walnut', 'c'), 0, 'none')}`;
  const rows = o.rows || 2, rh = (Math.max(a, b) - top + r * .5) / rows;
  for (let i = 0; i < rows; i++) { const y = Math.max(a, b) - i * rh - 1; s += tpBookRow(xa - 2, xb + 4, y - 5, rh * .76, seed + i) + pth(`M${f(xa - 4)} ${f(y - 2)} H${f(xb + 4)}`, 'none', 6, TP.walnut[1]) + pth(`M${f(xa - 4)} ${f(y - 5)} H${f(xb + 4)}`, 'none', 2, TP.ink); }
  return s + `</g>` + pth(path, 'none', 7, TP.oat[1]) + tpLine(path, 3) + pth(path, 'none', 2, TP.ink);
}
// One floor of the tower: 0 has the door in it, 3 is the library at the top.
function floorV37(i) {
  const y1 = FLOORS_V37[i], y0 = FLOORS_V37[i + 1], n = 5, side = ringV37(y1, -1, 1) + ringV37(y0, 1, -1).replace('M', 'L') + 'Z';
  let s = pth(side, tpFill('oat', i % 2 ? 'a' : 'b'), 0, 'none');
  const r = rng(370 + i);
  let d = '';
  for (let k = 0; k < n; k++) {
    const a = y1 + (y0 - y1) * k / n, b = y1 + (y0 - y1) * (k + 1) / n;
    if (k) d += ringV37(a, -1, 1);
    for (let j = -3; j <= 3; j++) {
      // (stones look narrower towards the sides, where the wall goes round)
      const q = (j + (k % 2 ? .5 : 0)) / 3.6, u = Math.sin(q * Math.PI / 2), u2 = Math.min(1, Math.sin(Math.min(1, q + 1 / 3.6) * Math.PI / 2));
      if (q > 1 || q < -1) continue;
      const [xa, ya] = wallV37(u, a), [xb, yb] = wallV37(u, b);
      if (r() < .26) s += pth(ringV37(a, u, u2) + ringV37(b, u2, u).replace('M', 'L') + 'Z', TP.oat[1], 0, 'none');
      d += `M${f(xa)} ${f(ya)} L${f(xb)} ${f(yb)} `;
    }
  }
  s += pth(d, 'none', 2, TP.inkLight) + tpLine(side, 4.4);
  if (i === 0) {
    const [x, y] = wallV37(0, y1);
    s += tpShape(`M${x - 36} ${y} L${x - 34} ${y - 62} C${x - 34} ${y - 106} ${x + 34} ${y - 106} ${x + 34} ${y - 62} L${x + 36} ${y}Z`, 'walnut', 'c', 4) + pth(`M${x - 12} ${y - 3} V${y - 90} M${x + 12} ${y - 3} V${y - 90}`, 'none', 2.6, TP.ink) + circ(x + 23, y - 42, 4, TP.weld[0], 2, TP.ink);
    for (const u of [-.66, .66]) s += windowV37(`w0${u < 0 ? 'a' : 'b'}V37`, u, y1 - 92, y1 - 34, .15, 3700 + Math.round(u * 10), { rows: 2 });
  } else if (i < 3) {
    const m = (y0 + y1) / 2, h = (y1 - y0) * .33;
    for (const [q, w, c] of [[-.68, .14, 'a'], [0, .27, 'b'], [.68, .14, 'c']]) s += windowV37(`w${i}${c}V37`, q, m - h, m + h, w, 3710 + i * 10 + Math.round(q * 5), { rows: 2 });
  } else {
    // the library: a wide window the whole room looks out of, with a ledge
    s += windowV37('w3V37', 0, y0 + 10, y1 - 15, .76, 3740, { rows: 3 });
    const a = y1 - 14, ledge = ringV37(a, -.9, .9) + ringV37(a + 11, .9, -.9).replace('M', 'L') + 'Z';
    s += pth(ledge, tpFill('oat1', 'c'), 3.4, TP.ink);
  }
  return s;
}
// The roof, its point at (0,0): a blue cone, with rings of slates.
function roofV37() {
  const w = 117, h = 112, bow = 24, at = (q, u) => [u * w * q, h * q - bow * q * (1 - u * u)];
  const ring = q => { let d = ''; for (let i = 0; i <= 10; i++) { const [x, y] = at(q, -1 + i / 5); d += `${i ? 'L' : 'M'}${f(x)} ${f(y)} `; } return d; };
  let s = tpShape(`M0 0 L${w} ${h} ${ring(1).replace('M', 'L').split('L').slice(1).reverse().map(p => 'L' + p).join('')}Z`, 'woad1', 'a', 4.4), d = '';
  for (const q of [.3, .48, .66, .84]) d += ring(q);
  for (const [q0, q1, n, o] of [[.3, .48, 3, 0], [.48, .66, 4, .5], [.66, .84, 5, 0], [.84, 1, 6, .5]]) for (let i = -n; i <= n; i++) { const u = (i + o) / n; if (Math.abs(u) < 1) { const a = at(q0, u), b = at(q1, u); d += `M${f(a[0])} ${f(a[1])} L${f(b[0])} ${f(b[1])} `; } }
  return s + pth(d, 'none', 2.4, TP.ink) + circ(0, -2, 9, TP.weld[0], 3, TP.ink);
}
// What hangs on the hook, its top (where the ropes meet) at (0,0).
function loadV37(kind) {
  const [h, r] = LOADS_V37[kind];
  if (kind === 'roof') return tpLimb(`M0 0 L0 ${r}`, 4, 'oat1') + g(`translate(0,${r})`, roofV37());
  const w = kind === 'stone' ? 112 : 118, y = r + h;
  let s = kind === 'stone' ? tpShape(`M${-w / 2} ${y} L${-w / 2 + 2} ${r} L${w / 2 - 3} ${r + 1} L${w / 2} ${y}Z`, 'slate1', 'b', 4.4) + pth(`M-34 ${r + 18} l12 7 M18 ${r + 42} l14 -6 M-12 ${r + 52} l9 4 M26 ${r + 16} l9 3`, 'none', 2.8, TP.ink) : g(`translate(0,${y}) scale(1.5)`, tpCrate(w / 1.5, h / 1.5, { books: 377 }));
  // the ropes go right round it
  s += tpLimb(`M0 0 L${-w / 2 + 14} ${r} L${-w / 2 + 14} ${y} M0 0 L${w / 2 - 14} ${r} L${w / 2 - 14} ${y}`, 4, 'oat1');
  return s + circ(0, 2, 7, TP.weld[0], 2.6, TP.ink);
}
// The crane: its mast, its arm swung round a degrees (0: out to the right,
// 90: straight towards us, over the tower), and the rope down to the hook.
// y: how high the arm is; foot: where the mast goes down behind the wall.
function craneV37(y, foot, a, hook) {
  const c = Math.cos(a * Math.PI / 180), tip = TX_V37 + REACH_V37 * c, back = TX_V37 - 84 * c;
  let s = tpLimb(`M${TX_V37} ${foot} L${TX_V37} ${y - 20}`, 15, 'walnut1') + tpLimb(`M${TX_V37} ${y + 66} L${f(TX_V37 + 104 * c)} ${y + 4}`, 9, 'walnut1');
  s += tpLimb(`M${f(tip)} ${y + 6} L${f(tip)} ${f(hook)}`, 4.4, 'oat1');
  s += tpLimb(`M${f(back)} ${y} L${f(tip)} ${y}`, 14, 'walnut1') + tpShape(`M${f(back - 15)} ${y - 13} h30 v30 h-30Z`, 'slate', 'c', 3.6);
  for (const x of [TX_V37, tip]) s += circ(x, y, 13, tpFill('weld', 'c'), 3.6, TP.ink) + circ(x, y, 4, TP.ink, 0, 'none');
  return s;
}
// The winch's frame; and its drum and handle, turned a degrees.
function winchV37() {
  const [x, y] = WINCH_V37;
  let s = tpLimb(`M${x + 6} ${y} L${x - 44} 738 M${x + 6} ${y} L${x + 66} 738`, 15, 'walnut') + tpLimb(`M${x - 28} 664 L${x + 46} 664`, 11, 'walnut') + tpLimb(`M${x - 58} 738 L${x + 82} 738`, 13, 'walnut1');
  return s;
}
function drumV37(a) {
  const [x, y] = WINCH_V37;
  let s = circ(x, y, 43, tpFill('walnut1', 'c'), 4.4, TP.ink) + circ(x, y, 34, 'none', 6, TP.oat[1]) + circ(x, y, 30, 'none', 2, TP.inkLight) + circ(x, y, 38, 'none', 2, TP.inkLight);
  for (let i = 0; i < 4; i++) s += `<g transform="rotate(${f(a + 45 + i * 90)} ${x} ${y})">${pth(`M${x + 10} ${y} H${x + 27}`, 'none', 5, TP.ink)}</g>`;
  const h = gripV37(a);
  return s + tpLimb(`M${x} ${y} L${f(h[0])} ${f(h[1])}`, 12, 'slate') + circ(x, y, 10, TP.weld[0], 3.4, TP.ink) + circ(h[0], h[1], 11, tpFill('walnut', 'c'), 3.4, TP.ink);
}
const gripV37 = a => [WINCH_V37[0] + ARM_V37 * Math.cos(a * Math.PI / 180), WINCH_V37[1] + ARM_V37 * Math.sin(a * Math.PI / 180)];
// The king at his handle, which is turned a degrees: he bends down to the
// bottom of each turn, and comes up again at the top.
function winderV37(a, more) {
  const h = gripV37(a), c = Math.cos(a * Math.PI / 180), d = Math.sin(a * Math.PI / 180);
  return Object.assign({}, WINDER_V37, { lean: 15 + 9 * d + 7 * c, drop: 5 + 5 * d, feet: [[-24, 0, 0], [20, 0, 0]], near: { at: h, hand: 'grip', turn: 8 }, far: { at: [h[0] - 2, h[1] + 9], hand: 'grip', turn: 8 }, head: -24, look: [.7, -.9], mouth: 'grin', brow: 'up', eyes: 'open' }, more);
}
// A little mason at the foot of the tower, pushing the next load in.
const masonV37 = (x, more) => Object.assign({ x, y: 722, k: .74, face: -1, mouth: 'grin', look: [.5, -.6], near: { rest: [30, -128], hand: 'open', turn: -70 }, far: { rest: [-14, -70], hand: 'fist' } }, more);

/* ---------- everything, as it is at one moment ---------- */

// Where things are when nothing is moving, after n loads. up: how much of
// floors 2 and 3, the roof and the flag is there. a, hook and load: the
// crane's arm, its hook, and what is on it. turn: the handle.
function restV37(n) {
  const load = ORDER_V37[n], h = load ? LOADS_V37[load] : 0;
  return { up: [n > 0 ? 1 : 0, n > 1 ? 1 : 0, n > 2 ? 1 : 0], jib: jibV37(n), a: 0, load, x: 0, hook: load ? GROUND_V37 - h[0] - h[1] : 300, turn: -50, sway: 0, flag: n > 4 ? 1 : 0, owl: n > 3 ? 'home' : '' };
}
// How high the crane's arm is after n loads: it rides up with the tower,
// and when the roof is on it has gone down out of sight behind it.
const jibV37 = n => [318, 216, 94, 560][Math.min(n, 3)];
const topV37 = up => { const [t2, t3, t4] = [474, 372, 264]; return t2 + (t3 - t2) * up[0] + (t4 - t3) * up[1]; };
function drawV37(svg, S) {
  const $ = q => svg.querySelector('.' + q), hidden = 24, h2 = 102 + hidden, h3 = 108 + hidden;
  const d2 = h2 * (1 - S.up[0]), d3 = (S.up[1] > 0 ? 102 * (1 - S.up[0]) : 0) + h3 * (1 - S.up[1]), dr = S.roof || 0;
  setV17($('fl2V37'), { at: `translate(0,${f(d2)})`, op: S.up[0] > 0 ? 1 : 0 });
  setV17($('fl3V37'), { at: `translate(0,${f(d3)})`, op: S.up[1] > 0 ? 1 : 0 });
  setV17($('roofV37'), { at: `translate(${TX_V37},${f(APEX_V37 + dr)})`, op: S.up[2] > 0 ? 1 : 0 });
  // the crane, and its load swinging a little on the hook
  const c = Math.cos(S.a * Math.PI / 180), tip = TX_V37 + REACH_V37 * c, gone = S.jib > topV37(S.up) + 30;
  setV17($('craneV37'), { html: gone ? '' : nearV17(craneV37(S.jib, topV37(S.up) + 60, S.a, S.hook), 1) });
  setV17($('loadV37'), { at: `translate(${f(tip + S.x)},${f(S.hook)}) rotate(${f(S.sway)})`, html: S.load ? nearV17(loadV37(S.load), 1) : '' });
  // the rope from the winch up to the crane; and later, to the flagpole
  const end = S.rope || (S.up[2] >= 1 ? [TX_V37, POLE_V37 + 6 + dr] : [TX_V37, S.jib]);
  setV17($('longV37'), { html: nearV17(tpLimb(`M${WINCH_V37[0] - 16} ${WINCH_V37[1] - 36} L${f(end[0])} ${f(end[1])}`, 4.4, 'oat1'), 1), op: S.noRope ? 0 : 1 });
  const fy = APEX_V37 - 16 + (POLE_V37 + 4 - APEX_V37 + 16) * S.flag;
  setV17($('flagV37'), { at: `translate(4,${f(fy - APEX_V37)}) scale(${f(Math.min(1, S.flag * 1.6))},1)`, html: flagV37(S.wave || 0), op: S.flag > .02 ? 1 : 0 });
  setV17($('drumV37'), { html: drumV37(S.turn) });
  setV17($('owlHomeV37'), { op: S.owl === 'home' ? 1 : 0, at: `translate(${TX_V37},${f(339 + (S.up[1] < 1 ? d3 : 0))})` });
}
function flagV37(w) {
  const a = Math.sin(w) * 6, b = Math.sin(w + 1.6) * 7;
  return tpShape(`M0 0 C18 ${f(-7 + a)} 34 ${f(7 + a)} 62 ${f(b)} L52 ${f(18 + b)} L62 ${f(36 + b)} C34 ${f(43 + a)} 18 ${f(29 + a)} 0 36Z`, 'madder', 'a', 3.6) + star4(24, f(17 + a / 2), 9, TP.weld[0]);
}
const owlFaceV37 = o => g('scale(.36)', nearV17(tpOwl(o), 1));

function pTowerV37() {
  const S = restV37(0);
  let s = tpGround();
  s += tpCloud(150, 128, 150, 'snow') + tpCloud(560, 112, 120, 'snow') + tpCloud(1096, 150, 120, 'snow');
  // the town wall and the hills, low down behind: we are close to the ground
  s += tpHills([[-20, 560], [200, 520], [420, 548], [640, 530], [900, 552], [1060, 524], [1220, 546]], 'sage1', 'a', 5, 371);
  s += nearV17(tpWall(-20, 1220, 606, 676), 1);
  s += tpShape('M-10 676 L1210 676 L1210 748 L-10 748Z', 'sage', 'b', 4);
  s += `<g data-tap="windV37" data-px="800" data-py="300">`;
  s += `<g class="craneV37">${nearV17(craneV37(S.jib, 534, 0, S.hook), 1)}</g><g class="loadV37" transform="translate(${TX_V37 + REACH_V37},${S.hook})">${nearV17(loadV37(S.load), 1)}</g>`;
  // the roof, then the floors from the top down, each in front of the next
  s += `<g class="roofV37" opacity="0">${tpLimb(`M0 0 L0 ${POLE_V37 - APEX_V37}`, 5, 'walnut')}<g class="flagV37" opacity="0"></g>${circ(0, POLE_V37 - APEX_V37, 6, TP.weld[0], 2.6, TP.ink)}${nearV17(roofV37(), 1)}</g>`;
  s += `<g class="fl3V37" opacity="0">${floorV37(3)}</g><g class="owlHomeV37" opacity="0"></g><g class="fl2V37" opacity="0">${floorV37(2)}</g>${floorV37(1)}${floorV37(0)}`;
  s += '</g>';
  // the people far off at the foot of it
  s += `<g data-tap="windV37" data-hint="no">${manV17('masonV37', TP_MASON, masonV37(1154))}`;
  s += manV17('carryV37', TP_FOLK[1], { x: 584, y: 722, k: .72, face: 1, mouth: 'grin', look: [.5, -.8], head: -14, near: { rest: [38, -92], hand: 'flat', turn: 0 }, far: { rest: [30, -92], hand: 'flat', turn: 0 }, extra: g('translate(40,-92)', tpBookPile(0, 0, 4, 372, 40)) });
  s += `<g class="longV37">${nearV17(tpLimb(`M${WINCH_V37[0] - 16} ${WINCH_V37[1] - 36} L${TX_V37} ${S.jib}`, 4.4, 'oat1'), 1)}</g>${winchV37()}<g class="drumV37">${drumV37(S.turn)}</g>`;
  s += manV17('kingV37', KING_V32, winderV37(-50)) + '</g>';
  s += g('translate(490,742) scale(1.7)', tpBookPile(0, 0, 4, 374, 62)) + tpRobin(486, 742 - 1.7 * tpBookPileH(4, 374) - 26, .94, true);
  s += `<g class="flyV37" opacity="0" pointer-events="none"></g>`;
  return s + tpBorder('books', tpSunAt(19));
}
/* ---------- winding ---------- */
function tapWindV37(c) {
  const svg = c.svg, n = svg.stepV37 || 0, $ = q => svg.querySelector('.' + q);
  const king = (a, more) => moveV17(svg, 'kingV37', KING_V32, winderV37(a, more)), mason = (x, more) => moveV17(svg, 'masonV37', TP_MASON, masonV37(x, more));
  const keep = k => { svg.stepV37 = k; };
  const cheer = t => ({ near: { rest: [26, -176 + 8 * Math.sin(t / 90)], hand: 'open', turn: -84 }, far: { rest: [-16, -174 + 8 * Math.sin(t / 90 + 1)], hand: 'open', turn: -100 }, up: 12 * Math.abs(Math.sin(t / 130)), eyes: 'happy' });

  if (n < 3) {
    // up it goes, round it swings, in it drops, and there is another floor
    const from = restV37(n), to = restV37(n + 1), kind = ORDER_V37[n], [h, r] = LOADS_V37[kind], roof = kind === 'roof';
    const top = topV37(from.up), high = top - 16 - h - r, set = roof ? APEX_V37 - r : top - h * .2 - r;
    const ms = roof ? 5400 : 6000, lift = 2300, swung = 2950, down = 3350, grow = 3500, grown = 4050, home = 4850;
    const ok = playV17(c, ms, 2600, t => {
      const S = restV37(n), turnTo = -50 - 360 * 5;
      // (the same turn of the handle that lifts it also lets it down)
      S.turn = t < lift ? keyV17(t, [[0, -50], [lift, turnTo]]) : t < swung ? turnTo : keyV17(t, [[swung, turnTo], [down, turnTo + 180], [home, turnTo + 180], [ms, turnTo + 360]]);
      S.hook = keyV17(t, [[120, from.hook], [lift, high], [swung, high], [down, set]]);
      S.a = keyV17(t, [[lift - 100, 0], [swung, 90]]);
      S.sway = t < down ? 3.4 * Math.sin(t / 210) * Math.min(1, t / 500) : 0;
      if (t >= down) {
        // it has gone in behind the top of the wall. Up comes the next floor
        const q = partV32(t, grow, grown), k = q + .06 * wobbleV32(t, grown, 420, 1.5);
        if (!roof) { S.up = S.up.slice(); S.up[n] = Math.max(.01, t >= ms ? 1 : k); if (q > .35) S.load = ''; S.hook = q > .35 ? S.jib + 40 : set; }
        else { S.load = ''; S.up = [1, 1, 1]; }
        S.jib = keyV17(t, [[grow, from.jib], [roof ? 4500 : grown, to.jib]]);
        if (q > .35) { S.a = keyV17(t, [[grown, 90], [home, 0]]); S.hook = S.jib + 34; }
        if (roof) { S.a = 90; S.rope = [TX_V37, keyV17(t, [[down, from.jib], [down + 500, POLE_V37 + 6]])]; }
      }
      // and the mason pushes the next one in, and it is hooked on
      if (!roof && t >= home) {
        S.load = to.load; S.hook = to.hook; S.x = 190 * (1 - partV32(t, home, ms - 250)); S.a = 0;
        if (to.load === 'roof') S.x *= 1.3;
      }
      if (t >= ms) Object.assign(S, to);
      drawV37(svg, S);
      const pleased = t > grown && t < home + 300;
      king(S.turn, Object.assign({ mouth: t < lift ? (Math.sin(t / 74) > 0 ? 'line' : 'grin') : 'grin', brow: t < lift ? 'down' : 'up' }, t > lift && t < swung ? { eyes: 'wide' } : {}, pleased ? { eyes: 'happy' } : {}));
      // (he stands back from the load, so that it never goes up in his face)
      const nextX = TX_V37 + REACH_V37 + (S.x || 0) + (to.load === 'roof' ? 168 : 104), push = !roof && t > home && t < ms - 200;
      mason(push ? Math.min(1300, nextX) : t >= home && !roof ? (to.load === 'roof' ? 1300 : 1154) : roof ? keyV17(t, [[1500, 1300], [2600, 1154]]) : 1154 + keyV17(t, [[2700, 0], [home - 250, 170]]),
        push ? { near: { rest: [40, -104], hand: 'flat', turn: -80 }, far: { rest: [34, -96], hand: 'flat', turn: -80 }, walk: t / 420, lean: 12, look: [.6, 0] } : t > 2900 && t < home && !roof ? { walk: t / 420, face: 1 } : roof && t > 1500 && t < 2600 ? { walk: t / 420 } : t > grow ? cheer(t) : { head: -18, look: [.5, -1], near: { rest: [30, -128], hand: 'open', turn: -70 + 12 * Math.sin(t / 120) } });
      moveV17(svg, 'carryV37', TP_FOLK[1], { x: 584, y: 722, k: .72, face: 1, mouth: t > swung && t < grown + 500 ? 'o' : 'grin', eyes: pleased ? 'happy' : 'open', look: [.5, -.8], head: -14 - 8 * partV32(t, 300, lift), up: pleased ? 10 * Math.abs(Math.sin(t / 130)) : 0, near: { rest: [38, -92], hand: 'flat', turn: 0 }, far: { rest: [30, -92], hand: 'flat', turn: 0 }, extra: g('translate(40,-92)', tpBookPile(0, 0, 4, 372, 40)) });
      if (t >= ms) { king(-50); mason(to.load === 'roof' ? 1300 : 1154); keep(n + 1); }
    });
    if (ok) { c.pop(534, 508, 'creak, creak…', 44, 200); c.pop(TX_V37 + 20, top - 34, roof ? 'clonk!' : ['one more floor!', 'full of books!'][n], roof ? 70 : 58, roof ? down : grown - 120); }
    return;
  }
  if (n === 3) {
    // the owl comes to see. She tries it. It is just right
    const ms = 5200, land = 1900;
    const ok = playV17(c, ms, 4200, t => {
      const S = restV37(3); drawV37(svg, S);
      const p = keyV17(t, [[0, [1330, 250]], [900, [1010, 440]], [1400, [860, 400]], [land, [TX_V37, 339]]]), k = keyV17(t, [[0, .78], [900, .62], [land, .36]]);
      setV17($('flyV37'), { op: t < land ? 1 : 0, at: `translate(${f(p[0])},${f(p[1] + Math.sin(t / 70) * 10 * (1 - partV32(t, 1400, land)))}) scale(${k.toFixed(3)})`, html: tpOwl({ pose: 'wings' }) });
      const o = t < 2300 ? { eyes: 'big' } : t < 2850 ? { turn: -44 } : t < 3500 ? { turn: 44 } : t < 4300 ? { eyes: 'shut' } : { turn: -20 };
      setV17($('owlHomeV37'), { op: t >= land ? 1 : 0, at: `translate(${TX_V37},${f(339 - 8 * hopV32(t, 3500, 3900, 2))})`, html: owlFaceV37(o) });
      king(-50, t > 700 && t < ms - 400 ? { near: { at: [320, 330], hand: 'point', turn: -38 }, lean: 4, drop: 0, far: { at: gripV37(-50), hand: 'grip', turn: 8 }, mouth: t < land ? 'o' : 'grin', eyes: t > 3500 ? 'happy' : 'open', head: -16 } : {});
      mason(1154, t > land ? { head: -18, eyes: t > 3500 ? 'happy' : 'open' } : { mouth: 'o', head: -18 });
      if (t >= ms) { setV17($('owlHomeV37'), { html: owlFaceV37({ turn: -20 }) }); king(-50); keep(4); }
    });
    if (ok) { c.pop(TX_V37 + 176, 300, 'hm…', 50, 2350); c.pop(TX_V37, 232, 'just right!', 62, 3500); }
    return;
  }
  if (n === 4) {
    // the last thing of all: wind up the flag
    const ms = 4200, up = 1700;
    const ok = playV17(c, ms, 2600, t => {
      const S = restV37(4); S.turn = -50 - 1080 * partV32(t, 0, up); S.flag = partV32(t, 250, up); S.wave = t / 170; drawV37(svg, S);
      const hooray = t > up && t < ms - 300;
      king(S.turn, hooray ? { near: { at: [300, 190 + 14 * Math.sin(t / 90)], hand: 'open', turn: -74 }, far: { at: [236, 196 + 14 * Math.sin(t / 90 + 1)], hand: 'open', turn: -96 }, lean: 0, drop: 0, up: 16 * Math.abs(Math.sin(t / 150)), eyes: 'happy', head: -10 } : { brow: 'down' });
      mason(1154, hooray ? cheer(t) : { head: -18 });
      moveV17(svg, 'carryV37', TP_FOLK[1], { x: 584, y: 722, k: .72, face: 1, mouth: 'grin', eyes: hooray ? 'happy' : 'open', look: [.5, -.8], head: -20, up: hooray ? 12 * Math.abs(Math.sin(t / 130)) : 0, near: { rest: [38, -92], hand: 'flat', turn: 0 }, far: { rest: [30, -92], hand: 'flat', turn: 0 }, extra: g('translate(40,-92)', tpBookPile(0, 0, 4, 372, 40)) });
      if (t >= ms) { king(-50); mason(1154); keep(5); }
    });
    if (ok) { c.pop(TX_V37 - 190, 190, 'hooray!', 80, up); c.sparks(TX_V37 + 40, 110, 12, [TP.weld[0], TP.madder[0], TP.snow[0]], up); }
    return;
  }
  // and down it all goes again, one floor inside another, like a telescope
  const ms = 4600, sunk = 2500;
  playV17(c, ms, 900, t => {
    const S = restV37(5), q3 = partV32(t, 500, 1500), q2 = partV32(t, 1300, 2200);
    S.noRope = t > 300; S.turn = -50 + 720 * partV32(t, 300, sunk);
    S.up = [Math.max(0, 1 - q2), Math.max(0, 1 - q3), t < sunk ? 1 : 0];
    S.roof = 132 * q3 + 102 * q2 + 172 * partV32(t, 1700, sunk);
    S.flag = 1; S.wave = t / 170; S.jib = 560; S.owl = '';
    if (t >= sunk) { S.up = [0, 0, 0]; S.jib = keyV17(t, [[sunk, 540], [3300, 318]]); S.hook = S.jib + 30; S.load = ''; S.noRope = t < 3300; S.a = 0; S.flag = 0; }
    if (t >= 3300) { S.load = 'stone'; S.hook = restV37(0).hook; S.x = 190 * (1 - partV32(t, 3300, ms - 250)); S.turn = -50; }
    if (t >= ms) Object.assign(S, restV37(0), { noRope: false });
    drawV37(svg, S);
    const p = keyV17(t, [[0, [TX_V37, 339]], [700, [930, 210]], [1700, [1340, 120]]]), k = keyV17(t, [[0, .36], [1500, .7]]);
    setV17($('flyV37'), { op: t < 1700 ? 1 : 0, at: `translate(${f(p[0])},${f(p[1] + Math.sin(t / 70) * 10)}) scale(${k.toFixed(3)})`, html: tpOwl({ pose: 'wings' }) });
    king(S.turn, { mouth: t < sunk ? 'o' : 'grin', eyes: t < sunk ? 'wide' : 'open' });
    const push = t > 3300 && t < ms - 200;
    mason(push ? Math.min(1300, TX_V37 + REACH_V37 + (S.x || 0) + 104) : t > 3300 ? 1154 : 1154 + keyV17(t, [[2300, 0], [3200, 170]]), push ? { near: { rest: [40, -104], hand: 'flat', turn: -80 }, far: { rest: [34, -96], hand: 'flat', turn: -80 }, walk: t / 420, lean: 12 } : t > 2300 && t < 3300 ? { walk: t / 420, face: 1 } : {});
    if (t >= ms) { king(-50); mason(1154); keep(0); }
  });
  c.pop(TX_V37 + 20, 420, 'and again!', 66, 2300);
}

/* ---------- the picture beside it: how the wheel makes the stone light ----------
   The wheel's rim is eight times as far from the middle as the axle the rope
   winds on. So the man walks eight steps while the stone goes up one. */
const WHEEL_V37 = { x: 196, y: 272, R: 128, r: 16 };
// A man in the wheel, walking; q: how many steps he has taken.
function walkerV37(q) {
  const leg = o => { const w = (q / 2 + o) * Math.PI * 2, foot = [2 + Math.cos(w) * 17, -Math.max(0, -Math.sin(w)) * 9], k = jointV17([0, -40], [foot[0], foot[1] - 4], 20, -1); return pth(`M0 -40 L${f(k[0])} ${f(k[1])} L${f(foot[0])} ${f(foot[1] - 4)} l9 0`, 'none', 11, SEPIA) + pth(`M0 -40 L${f(k[0])} ${f(k[1])} L${f(foot[0])} ${f(foot[1] - 4)} l9 0`, 'none', 7, o ? '#6a4327' : '#8a5a34'); };
  const arm = o => { const w = (q / 2 + o) * Math.PI * 2, d = `M1 -70 L${f(1 + Math.cos(w) * 12)} -54 L${f(8 + Math.cos(w) * 20)} ${f(-48 - Math.cos(w) * 4)}`; return pth(d, 'none', 10, SEPIA) + pth(d, 'none', 6.4, '#a9c6de'); };
  return leg(.5) + arm(0) + pth('M-12 -36 L-10 -74 Q0 -82 10 -74 L13 -36Z', '#a9c6de', 2.4, SEPIA) + leg(0) + arm(.5) + circ(4, -90, 13, '#e8c49a', 2.2, SEPIA) + circ(9, -92, 1.8, SEPIA, 0, 'none') + pth('M7 -84 q4 3 7 0', 'none', 1.8, SEPIA) + pth('M-14 -97 L20 -97 M-7 -98 Q-6 -110 4 -110 Q14 -110 14 -98Z', '#d4a22a', 2.4, SEPIA);
}
function wheelV37(a) {
  const { x, y, R, r } = WHEEL_V37;
  let s = circ(x, y, R + 8, '#b58a5c', 2.6, SEPIA) + circ(x, y, R, '#fbf3dc', 2.4, SEPIA), d = '';
  for (let i = 0; i < 24; i++) { const q = (a + i * 15) * Math.PI / 180; d += `M${f(x + Math.cos(q) * R)} ${f(y + Math.sin(q) * R)} L${f(x + Math.cos(q) * (R + 8))} ${f(y + Math.sin(q) * (R + 8))} `; }
  s += pth(d, 'none', 2, SEPIA);
  for (let i = 0; i < 4; i++) { const q = (a + i * 45) * Math.PI / 180, C = Math.cos(q) * R, D = Math.sin(q) * R; s += ln(x - C, y - D, x + C, y + D, '#a87d53', 5) + ln(x - C, y - D, x + C, y + D, SEPIA, 1.2); }
  return s;
}
// u: how far he has walked, in turns of the wheel.
function machineV37(u) {
  const { x, y, R, r } = WHEEL_V37, P = [470, 130], turn = u * 360, rise = u * 2 * Math.PI * r, steps = u * 2 * Math.PI * R / 44, sy = 372 - rise;
  const L = Math.hypot(P[0] - x, P[1] - y), nx = (y - P[1]) / L, ny = (P[0] - x) / L;
  let s = wheelV37(turn);
  // he stands a little way up the far side, and the wheel turns under him
  const q = 20 * Math.PI / 180;
  s += g(`translate(${f(x + Math.sin(q) * R)},${f(y + Math.cos(q) * R - 1)}) rotate(-6)`, walkerV37(steps));
  // the axle, with the rope winding on to it, over the pulley to the stone
  const mark = turn * Math.PI / 180;
  s += pth(`M${f(x + nx * r)} ${f(y + ny * r)} L${f(P[0] + nx * 13)} ${f(P[1] + ny * 13)}`, 'none', 7, SEPIA) + pth(`M${f(x + nx * r)} ${f(y + ny * r)} L${f(P[0] + nx * 13)} ${f(P[1] + ny * 13)}`, 'none', 3.6, '#e9dcbc');
  return [s + circ(x, y, r, '#e0b23c', 2.6, SEPIA) + ln(x, y, x + Math.cos(mark) * r, y + Math.sin(mark) * r, SEPIA, 2.6),
    ln(P[0] + 13, P[1], P[0] + 13, sy - 62, SEPIA, 7) + ln(P[0] + 13, P[1], P[0] + 13, sy - 62, '#e9dcbc', 3.6) + pth(`M${P[0] + 13} ${f(sy - 62)} L${P[0] - 28} ${f(sy - 30)} V${f(sy + 42)} M${P[0] + 13} ${f(sy - 62)} L${P[0] + 54} ${f(sy - 30)} V${f(sy + 42)}`, 'none', 3.4, SEPIA) + pth(`M${P[0] - 47} ${f(sy + 42)} L${P[0] - 44} ${f(sy - 30)} L${P[0] + 70} ${f(sy - 29)} L${P[0] + 73} ${f(sy + 42)}Z`, '#b9b3a6', 2.8, SEPIA) + pth(`M${P[0] - 28} ${f(sy - 30)} V${f(sy + 42)} M${P[0] + 54} ${f(sy - 30)} V${f(sy + 42)}`, 'none', 3.4, SEPIA) + circ(P[0], P[1], 13, '#e0b23c', 2.6, SEPIA) + ln(P[0], P[1], P[0] + 13 * Math.cos(mark * 1.23), P[1] + 13 * Math.sin(mark * 1.23), SEPIA, 2.4)];
}
function vWheelV37() {
  const { x, y, R } = WHEEL_V37, T = TIMBER4, m = machineV37(0);
  let s = vigSheet('A Big Wheel Lifts a Big Stone', 539, 31);
  s += pth('M40 418 H560', 'none', 2.6, SEPIA);
  s += `<g data-tap="wheelV37" data-px="${x}" data-py="${y - 60}">${rct(40, 96, 520, 322, 'transparent', 0, 'none')}`;
  // what holds it all up
  for (const d of [`M${x - 46} 418 L${x} ${y} L${x + 46} 418`, 'M378 418 V112 H470 V130 M378 176 L430 112']) s += pth(d, 'none', 14, SEPIA, { 'stroke-linejoin': 'round' }) + pth(d, 'none', 9.4, T.beam, { 'stroke-linejoin': 'round' });
  s += `<g class="wheelAV37">${m[0]}</g><g class="wheelBV37">${m[1]}</g></g>`;
  s += note(300, 446, 'He walks 8 steps, and the stone goes up 1.', 26, 'middle') + note(300, 472, 'So to him it feels 8 times lighter.', 26, 'middle');
  return s;
}
function tapWheelV37(c) {
  const svg = c.svg, from = svg.liftedV37 ? 1.2 : 0, to = 1.2 - from, ms = 5200;
  playV17(c, ms, ms, t => {
    const q = t / ms, u = from + (to - from) * (q * q * (3 - 2 * q) * .5 + q * .5), m = machineV37(t >= ms ? to : u);
    setV17(svg.querySelector('.wheelAV37'), { html: m[0] }); setV17(svg.querySelector('.wheelBV37'), { html: m[1] });
    if (t >= ms) svg.liftedV37 = !from;
  });
}
