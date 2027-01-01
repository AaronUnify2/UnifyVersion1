/* =====================================================================
   PAGE 15, beside the words: One Stick, Ten Sticks
   One raider breaks one stick, easily. The other one has ten of them tied
   together: he strains, he goes red, and he has to sit down.
   (the player is in 80-line-puppets.js)
   ===================================================================== */

// One or ten sticks, held by both ends, with their middle at 0,0. bend: how far
// it bows upward; snapped: in two pieces.
function sticksV15(q, many) {
  const one = (w, y, b) => { const d = `M${-w} ${f(y + b * .35)} Q0 ${f(y - b)} ${w} ${f(y + b * .35)}`; return pth(d, 'none', 13, SEPIA) + pth(d, 'none', 9, '#b98a52') + pth(d, 'none', 2, '#dcb67e'); };
  if (many) {
    let s = '';
    for (const [y, n] of [[-22, 0], [-11, 6], [0, 2], [11, 7], [22, 1]]) s += one(104 - n, y, q.bend);
    for (const x of [-30, 30]) for (const d of [-6, 1, 8]) { const p = `M${x + d} ${f(-30 - q.bend * .4)} Q${x + d + 5} 0 ${x + d} ${f(30 - q.bend * .4)}`; s += pth(p, 'none', 6, SEPIA) + pth(p, 'none', 3.4, '#e6d3a8'); }
    return s;
  }
  if (!q.snapped) return one(92, 0, q.bend);
  let s = '';
  for (const m of [-1, 1]) s += g(`scale(${m},1) translate(64,6) rotate(24)`, ln(-54, 0, 30, 0, SEPIA, 13) + ln(-54, 0, 30, 0, '#b98a52', 9) + ln(-50, -2, 28, -2, '#dcb67e', 2) + pth('M-50 -7 L-66 -5 L-56 -1 L-70 2 L-55 3 L-62 8 L-50 7Z', '#f0d6a0', 1.6, SEPIA));
  return s;
}
// A raider from the front, about 240 tall. sit: 0 standing, 1 on his bottom;
// red: how red his face is; try: how hard he is at it; hx, hy: his hands, out
// from the middle and down from the shoulders.
function raiderV15(q, sp) {
  const hip = -92 + q.sit * 64, sh = hip - 84 + q.try * 6, leg = '#8a6038';
  let s = '';
  for (const m of [-1, 1]) {
    const foot = [m * (26 + q.sit * 56), -7], [kx, ky] = jointV16([m * 15, hip], foot, 44, 44, -m);
    const d = `M${m * 15} ${f(hip)} L${f(kx)} ${f(ky)} L${f(foot[0])} ${foot[1]}`;
    s += pth(d, 'none', 25, SEPIA) + pth(d, 'none', 20, leg) + g(`translate(${f(foot[0] + m * 5)},0) rotate(${f(-m * q.sit * 50)})`, ell(0, -7, 19, 10, '#6b4a2c', 2.2, SEPIA));
  }
  s += pth(`M-32 ${f(sh + 4)} Q0 ${f(sh - 12)} 32 ${f(sh + 4)} L40 ${f(hip + 22)} l-12 -6 l-9 12 l-11 -11 l-8 12 l-11 -12 l-10 11 l-8 -11 l-11 5Z`, sp.tunic, 2.4, SEPIA) + pth(`M-36 ${f(hip - 16)} H36 V${f(hip - 4)} H-36Z`, '#6b4a2c', 2, SEPIA);
  s += pth(`M-44 ${f(sh + 12)} Q-34 ${f(sh - 10)} 0 ${f(sh - 10)} Q34 ${f(sh - 10)} 44 ${f(sh + 12)} L36 ${f(sh + 34)} L24 ${f(sh + 26)} L12 ${f(sh + 42)} L0 ${f(sh + 30)} L-12 ${f(sh + 42)} L-24 ${f(sh + 26)} L-36 ${f(sh + 34)}Z`, sp.fur, 2.2, SEPIA);
  // his head, going down between his shoulders as he tries
  const mix = (a, b, k) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`, skin = mix(sp.skin, [214, 84, 66], q.red), hy = sh - 36 + q.try * 9;
  let h = '';
  for (const m of [-1, 1]) h += ell(m * 32, 2, 7, 10, skin, 2, SEPIA);
  h += pth('M-36 6 L-46 -8 L-37 -14 L-45 -30 L-30 -28 L-26 -44 L-10 -36 L2 -48 L14 -36 L28 -43 L31 -28 L45 -28 L37 -13 L46 -6 L36 6Z', sp.hair, 2.2, SEPIA) + ell(0, 0, 31 + q.try * 3, 31, skin, 2.4, SEPIA);
  h += pth('M-32 2 C-32 46 32 46 32 2 Q20 14 0 11 Q-20 14 -32 2Z', sp.hair, 2.2, SEPIA) + pth('M-30 -12 Q-16 -28 0 -18 Q16 -28 30 -12 Q24 -33 0 -33 Q-24 -33 -30 -12Z', sp.hair, 1.8, SEPIA);
  for (const m of [-1, 1]) {
    if (q.eyes === 'shut') h += pth(`M${m * 7} -6 L${m * 18} -3 L${m * 7} 1`, 'none', 2.8, SEPIA);
    else h += circ(m * 12, -4, 7, '#fffaf0', 1.8, SEPIA) + circ(m * 12 + q.look * 3, -3 + (q.eyes === 'down' ? 2.4 : 0), 3, SEPIA, 0, 'none');
  }
  h += pth('M-5 4 Q0 13 5 4', skin, 2, SEPIA);
  if (q.mouth === 'grit') h += rct(-12, 18, 24, 9, '#fffaf0', 2, SEPIA) + pth('M-4 18 v9 M4 18 v9', 'none', 1.4, SEPIA);
  else if (q.mouth === 'puff') h += ell(0, 23, 6, 5, SEPIA, 0, 'none');
  else if (q.mouth === 'grin') h += pth('M-13 17 H13 Q9 30 0 30 Q-9 30 -13 17Z', '#fffaf0', 2, SEPIA);
  else h += pth('M-10 22 H10', 'none', 2.6, SEPIA);
  s += g(`translate(0,${f(hy)})`, h);
  // what he is holding, and his arms
  const gy = sh + q.hy, hand = m => [m * q.hx, gy + (sp.many ? 0 : q.snapped ? 16 : q.bend * .25)];
  s += g(`translate(0,${f(gy)})`, sticksV15(q, sp.many));
  for (const m of [-1, 1]) {
    const S = [m * 36, sh + 14], [ex, ey, x, y] = jointV16(S, hand(m), 48, 48, -m), d = `M${f(S[0])} ${f(S[1])} L${f(ex)} ${f(ey)} L${f(x)} ${f(y)}`, t = sp.many ? 15 : 9;
    s += pth(d, 'none', 23, SEPIA) + pth(d, 'none', 18, sp.sleeve);
    s += g(`translate(${f(x)},${f(y)}) rotate(${q.snapped ? m * 24 : 0})`, pth(`M-11 ${-t - 4} Q0 ${-t - 11} 11 ${-t - 4} V${t + 3} Q0 ${t + 10} -11 ${t + 3}Z`, skinHandV15(sp), 2.2, SEPIA) + (sp.many ? pth(`M-10 -9 H10 M-10 0 H10 M-10 9 H10`, 'none', 1.5, SEPIA) : pth('M-10 -3 H10 M-10 4 H10', 'none', 1.5, SEPIA)));
  }
  if (q.drops > .05) for (const [x, y] of [[-48, -32], [50, -30], [-56, -6], [58, -2]]) s += g(`translate(${f(x * (.9 + q.drops * .25))},${f(hy + y)}) rotate(${x > 0 ? 40 : -40})`, pth('M0 -8 Q7 2 0 6 Q-7 2 0 -8Z', '#9cc4de', 1.6, SEPIA));
  return s;
}
const skinHandV15 = sp => `rgb(${sp.skin.join(',')})`;
const FOLK_V15 = {
  oneV15: { tunic: '#a6b97c', sleeve: '#c9b48a', fur: '#a87d53', hair: '#8a4a26', skin: [232, 201, 160], many: false },
  tenV15: { tunic: '#c9635a', sleeve: '#e0c068', fur: '#8a6038', hair: '#4a3524', skin: [216, 172, 126], many: true }
};
// As first drawn: one has just snapped his, and the other is trying.
function castV15() {
  const both = { y: 396, sit: 0, look: 0, bend: 0, snapped: false, drops: 0 };
  return {
    oneV15: { draw: q => raiderV15(q, FOLK_V15.oneV15), pose: Object.assign({}, both, { x: 158, red: 0, try: 0, eyes: 'open', mouth: 'grin', hx: 66, hy: 62, snapped: true, look: 1 }) },
    tenV15: { draw: q => raiderV15(q, FOLK_V15.tenV15), pose: Object.assign({}, both, { x: 426, red: .55, try: 1, eyes: 'shut', mouth: 'grit', hx: 74, hy: 64, bend: 3, drops: 1 }) }
  };
}
function vigV15() {
  const cast = castV15();
  let s = vigSheet('One Stick, Ten Sticks', 114, 32) + `<g data-tap="snapV15" data-px="290" data-py="330">${rct(30, 86, 540, 384, 'transparent', 0, 'none')}`;
  s += ln(46, 396, 554, 396, SEPIA, 2) + actorV16('oneV15', cast.oneV15) + actorV16('tenV15', cast.tenV15);
  s += note(158, 430, 'One: snap!', 28, 'middle') + note(426, 430, 'Ten: no snap!', 28, 'middle');
  return s + note(300, 464, 'Each one helps to hold the others.', 25, 'middle') + '</g>';
}
function tapSnapV15(c) {
  const pg = c.pg;
  if (pg._busyV15) return;
  pg._busyV15 = true;
  const shake = [];
  for (let t = 1750; t < 3000; t += 90) shake.push([t, t + 90, { x: 426 + (t / 90 % 2 < 1 ? 3 : -3) }, 'line']);
  playV16(c, pg, castV15(), {
    // a new stick: it bends, and it snaps
    oneV15: [[0, 0, { snapped: false, mouth: 'line', hx: 74, look: 0 }], [350, 850, { bend: 26, hx: 68, try: .4 }], [860, 860, { snapped: true, mouth: 'grin', bend: 0 }], [860, 960, { hx: 78, try: 0 }, 'out'], [960, 1200, { hx: 66 }], [1300, 1450, { look: 1 }], [3050, 3050, { mouth: 'puff' }], [3900, 3900, { mouth: 'grin' }]],
    // ten: he tries, he goes red, his knees give way, and he sits down
    tenV15: [[0, 300, { try: 0, red: 0, bend: 0, drops: 0 }], [0, 0, { eyes: 'open', mouth: 'line', look: -1 }], [1100, 1200, { look: 0 }], [1300, 1300, { eyes: 'shut', mouth: 'grit' }], [1300, 1750, { try: 1, bend: 3 }], [1400, 2900, { red: 1 }, 'line'], [2100, 2400, { drops: 1 }], ...shake,
      [3000, 3000, { x: 426, eyes: 'down', mouth: 'puff' }], [3000, 3260, { sit: 1, try: 0, bend: 0 }, 'in'], [3260, 3380, { y: 388 }, 'out'], [3380, 3480, { y: 396 }, 'in'], [3300, 4300, { red: .1, drops: 0 }], [4000, 4000, { eyes: 'open', look: -1 }],
      [4700, 5100, { sit: 0 }], [5100, 5100, { eyes: 'shut', mouth: 'grit', look: 0 }], [5050, 5350, { try: 1, red: .55, bend: 3, drops: 1 }]]
  }, [
    [870, () => { c.pop(284, 200, 'SNAP!', 44); c.sparks(158, 250, 9, ['#b98a52', '#f0d6a0'], 90); }],
    [2150, () => c.pop(284, 218, 'nnngh…', 32)], [3260, () => { c.pop(436, 196, 'plop!', 46); c.sparks(426, 392, 10, ['#d9c39a', '#b98a52'], 80); }]
  ], 5360, () => { pg._busyV15 = false; });
}
const TAPS_V15 = Object.assign({}, TAPS_Fell5, { snapV15: tapSnapV15 });
