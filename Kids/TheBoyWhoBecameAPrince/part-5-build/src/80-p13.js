/* =====================================================================
   PAGE 13, beside the words: Pull Together
   Four people, one rope, and a stone that is too big for any one of them.
   Above, each pulls when he likes, and it stays where it is. Below, they all
   pull at the same moment, and it slides.
   (the player is in 80-line-puppets.js)
   ===================================================================== */

const PULL_COLS_V13 = ['#c9635a', '#7da2c5', '#e0c068', '#a6b97c'];
// The stone with the rope round it. Its bottom right corner is at 0,0.
function stoneV13(q) {
  const d = 'M-112 0 C-124 -24 -116 -62 -92 -78 C-66 -94 -30 -92 -12 -70 C6 -48 8 -18 0 0Z';
  return g(`rotate(${f(q.rock)})`, pth(d, '#c3bfb4', 2.4, SEPIA) + hatchFill('M-112 0 C-118 -20 -114 -40 -104 -58 C-84 -30 -60 -16 2 -14 L0 0Z', 'hatch', .6) + pth('M-84 -58 l14 10 l-4 12 M-34 -74 l6 12 M-52 -22 l16 -6', 'none', 1.8, SEPIA, { opacity: .7 }) +
    pth('M-118 -38 Q-56 -28 5 -40', 'none', 7, SEPIA) + pth('M-118 -38 Q-56 -28 5 -40', 'none', 4, '#d9b47c'));
}
// Somebody facing the stone with both hands on the rope. lean: 0 standing, 1
// pulling with all his weight; red: how hard; wipe: a hand to his forehead.
function pullerV13(q, sp) {
  const L = q.lean, a = L * 34 * Math.PI / 180, hip = [3 + L * 15, -36 + L * 7], up = v => [hip[0] + Math.sin(a) * v, hip[1] - Math.cos(a) * v], sh = up(30), hd = up(47);
  const leg = (fx, s1) => { const l = 17.6 + L * 3.4, [kx, ky] = jointV16(hip, [fx, -3], l, l, s1); return `M${f(hip[0])} ${f(hip[1])} L${f(kx)} ${f(ky)} L${f(fx)} -3 l-7 1`; };
  const arm = (to, s1) => { const [ex, ey, hx, hy] = jointV16(sh, to, 21, 21, s1); return pth(`M${f(sh[0])} ${f(sh[1] + 2)} L${f(ex)} ${f(ey)} L${f(hx)} ${f(hy)}`, 'none', 8, SEPIA) + pth(`M${f(sh[0])} ${f(sh[1] + 2)} L${f(ex)} ${f(ey)} L${f(hx)} ${f(hy)}`, 'none', 4.8, sp.col) + circ(hx, hy, 4.4, '#e8c9a0', 1.5, SEPIA); };
  let s = pth(leg(-10 - L * 4, -1), 'none', 7, SEPIA) + pth(leg(8, -1), 'none', 7, SEPIA);
  const b = (x, y) => { const p = up(y), c = Math.cos(a), n = Math.sin(a); return `${f(p[0] + x * c)} ${f(p[1] + x * n)}`; };
  s += pth(`M${b(-7, 33)} L${b(7, 33)} L${b(12, -7)} L${b(-12, -7)}Z`, sp.col, 2, SEPIA);
  const skin = `rgb(${[232, 201, 160].map((v, i) => Math.round(v + ([224, 122, 96][i] - v) * q.red)).join(',')})`;
  s += g(`translate(${f(hd[0])},${f(hd[1])}) rotate(${f(L * 22)})`, circ(0, 0, 11.5, skin, 2, SEPIA) + pth('M-9 -7 C-8 -16 12 -16 12 1 Q7 -7 -9 -7Z', sp.hair, 1.6, SEPIA) + (q.red > .4 ? pth('M-8 -3 L-3 -1 L-8 1 M-9 6 h6', 'none', 1.8, SEPIA) : circ(-5, -1, 1.7, SEPIA, 0, 'none') + pth('M-8 6 h4', 'none', 1.6, SEPIA)));
  return s + arm([-24, -40], -1) + arm(q.wipe ? [hd[0] - 11, hd[1] - 7] : [-15, -40], q.wipe ? 1 : -1);
}
const HAIR_V13 = ['#6b4a2c', '#c98a2e', '#3c2a1c', '#9e4a2a'];
// Where everything is in the finished picture: in the top row the second one
// is pulling all alone; in the bottom row all of them are.
const TOP_V13 = { stone: 172, gy: 214, xs: [262, 340, 418, 496] }, LOW_V13 = { stone: 244, gy: 404, from: 166, xs: [308, 372, 436, 500] };
function castV13() {
  const cast = {
    stoneA: { draw: stoneV13, pose: { x: TOP_V13.stone, y: TOP_V13.gy, rock: 0 } },
    lowV13: { draw: lowRopeV13, pose: { slid: 1 } },
    stoneB: { draw: stoneV13, pose: { x: LOW_V13.stone, y: LOW_V13.gy, rock: 0 } }
  };
  PULL_COLS_V13.forEach((col, i) => {
    const sp = { col, hair: HAIR_V13[i] };
    cast['a' + i] = { draw: q => pullerV13(q, sp), pose: { x: TOP_V13.xs[i], y: TOP_V13.gy, lean: i === 1 ? 1 : 0, red: i === 1 ? 1 : 0, wipe: i === 2 } };
    cast['b' + i] = { draw: q => pullerV13(q, sp), pose: { x: LOW_V13.xs[i], y: LOW_V13.gy, lean: 1, red: .5, wipe: false } };
  });
  return cast;
}
// The rope in the bottom row, and the track the stone has left behind it.
function lowRopeV13(q) {
  const x = LOW_V13.from + (LOW_V13.stone - LOW_V13.from) * q.slid, y = LOW_V13.gy, back = LOW_V13.from - 112;
  let s = '';
  if (q.slid > .03) s += pth(`M${back} ${y} Q${f((back + x - 100) / 2)} ${y + 11} ${f(x - 100)} ${y}Z`, '#b99a6c', 1.6, SEPIA) + pth(`M${back + 2} ${y - 52} h${f(50 * q.slid)} M${back - 2} ${y - 28} h${f(44 * q.slid)}`, 'none', 2.2, SEPIA, { opacity: .7 });
  return s + ropeV13(x + 2, x + 294, y);
}
const ropeV13 = (x0, x1, y) => ln(x0, y - 40, x1, y - 40, SEPIA, 6) + ln(x0, y - 40, x1, y - 40, '#d9b47c', 3.2);
function vigV13() {
  const cast = castV13(), put = n => actorV16(n, cast[n]), T = TOP_V13, L = LOW_V13;
  let s = vigSheet('Pull Together', 112, 32) + `<g data-tap="pullV13" data-px="300" data-py="330">${rct(30, 86, 540, 380, 'transparent', 0, 'none')}`;
  s += ln(44, T.gy, 556, T.gy, SEPIA, 2) + ropeV13(T.stone + 2, 526, T.gy) + put('stoneA') + [0, 1, 2, 3].map(i => put('a' + i)).join('');
  s += note(300, T.gy + 36, 'one at a time: stuck', 28, 'middle') + ln(110, 272, 490, 272, SEPIA, 1.3, { 'stroke-dasharray': '6 7', opacity: .6 });
  s += ln(44, L.gy, 556, L.gy, SEPIA, 2) + put('lowV13') + put('stoneB') + [0, 1, 2, 3].map(i => put('b' + i)).join('');
  return s + note(300, L.gy + 42, 'all together: it slides!', 28, 'middle') + '</g>';
}
// First the top row, one after another, and nothing happens. Then the bottom
// row goes back to the start, and: heave, heave, HEAVE.
function tapPullV13(c) {
  const pg = c.pg;
  if (pg._busyV13) return;
  pg._busyV13 = true;
  const m = { stoneA: [], stoneB: [], lowV13: [] }, cues = [];
  // the bottom row starts again with the rope loose
  const back = LOW_V13.from - LOW_V13.stone;
  m.stoneB.push([0, 500, { x: LOW_V13.from }]); m.lowV13.push([0, 500, { slid: 0 }]);
  for (let i = 0; i < 4; i++) m['b' + i] = [[0, 500, { x: LOW_V13.xs[i] + back, lean: 0, red: 0 }]];
  m.a1 = [[0, 300, { lean: 0, red: 0 }]]; m.a2 = [[0, 0, { wipe: false }]];
  [0, 2, 3, 1].forEach((i, k) => {
    const t = 450 + k * 430;
    (m['a' + i] = m['a' + i] || []).push([t, t + 200, { lean: 1, red: 1 }, 'out']);
    if (i !== 1) m['a' + i].push([t + 420, t + 700, { lean: 0, red: 0 }]);
    m.stoneA.push([t + 120, t + 200, { rock: 1.6 }], [t + 200, t + 330, { rock: 0 }]);
    cues.push([t + 60, () => c.pop(TOP_V13.xs[i] + 2, 130, 'hup!', 27)]);
  });
  m.a2.push([2150, 2150, { wipe: true }]);
  [0, 1, 2].forEach(k => {
    const t = 2650 + k * 720, to = (k + 1) / 3, x = back * (1 - to);
    for (let i = 0; i < 4; i++) m['b' + i].push([t - 220, t, { lean: .15, red: 0 }], [t, t + 240, { lean: 1, red: .5 }, 'out'], [t + 120, t + 460, { x: LOW_V13.xs[i] + x }, 'out']);
    m.stoneB.push([t + 120, t + 460, { x: LOW_V13.stone + x }, 'out']); m.lowV13.push([t + 120, t + 460, { slid: to }, 'out']);
    if (k !== 1) cues.push([t, () => c.pop(k ? 276 : 130, k ? 308 : 322, k ? 'HEAVE!' : 'heave!', k ? 38 : 30)]);
    cues.push([t + 200, () => c.sparks(LOW_V13.stone + x - 60, LOW_V13.gy - 2, 6, ['#b99a6c', '#d9c39a'], 50)]);
  });
  playV16(c, pg, castV13(), m, cues, 4650, () => { pg._busyV13 = false; });
}
const TAPS_V13 = Object.assign({}, TAPS_Whoop5, { pullV13: tapPullV13 });
