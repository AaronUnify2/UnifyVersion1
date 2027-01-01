/* ---------- page 30 ---------- */
// Page 30: ROAR! In a puff of smoke, the ogre became an enormous lion, and
// Boots shot straight up the curtains.
// The page opens on the moment before: the ogre holding his breath, with the
// first wisps of smoke round his feet, and Boots looking up politely. Tap the
// ogre (or wait five seconds) and it all happens: a rumble, POOF, the lion, a
// great breath in that pulls the curtains and the papers towards him, and the
// ROAR that blows everything back and sends Boots up the curtain. He stays
// there. Tap the lion and he roars again, and Boots bumps his head on the
// ceiling; tap the empty coat and the ogre is back, to do it once more.
//
// The page is drawn as it ends. Two classes on the page show it as it begins
// (only on the screen, and only when things may move: see 80-p30.css):
//   ogreN30    the ogre is there, not the lion
//   sittingN30 Boots is on the floor, not up the curtain
// and two more while it plays: goN30 (the loose papers may move) and
// breathN30 (the lion has his mouth shut, breathing in).
const LION_N30 = { x: 806, y: 770, k: 1.5, head: [512, 275] };
const HANG_N30 = { x: 98, y: 74, k: 1.3 };

// A sheet of paper with writing on it, its middle at 0,0.
function paperN30() {
  return pth('M-24 -32 L26 -30 L24 24 Q14 34 -2 31 L-26 32Z', '#fbf6e6', 2) + pth('M24 24 Q12 20 8 32', '#e3d9ba', 1.6) + pth('M-16 -20 h32 M-17 -10 h33 M-17 0 h30 M-18 10 h32 M-18 20 h20', 'none', 1.7, '#8d7f6a');
}
// The loose papers: where each one lies before, where the lion's breath pulls
// it to, and where the roar leaves it. [x, y, turned by, how flat it lies]
const PAPERS_N30 = [
  { from: [462, 552, 84, .42], pull: [508, 300, 8, 1], to: [222, 428, -11, 1], size: 1 },
  { from: [614, 640, 74, .36], pull: [438, 560, 30, .8], to: [132, 676, 72, .4], size: 1.06 },
  { from: [566, 754, 100, .42], pull: [560, 600, -24, .9], to: [286, 640, 104, .38], size: 1.02 }
];
const paperAtN30 = ([x, y, turn, flat], size) => `translate(${f(x)},${f(y)}) scale(${size},${f(size * flat)}) rotate(${f(turn)})`;

// The ogre with his cheeks full, holding his breath.
function ogreFullN30() {
  const cheek = ell(8, 44, 40, 36, OGRE.skin, 0, 'none') + pth('M-26 22 C-44 46 -30 82 6 84 C40 84 56 58 46 30', 'none', 3, INK) + ell(10, 50, 22, 17, OGRE.nose, 0, 'none', { opacity: .55 }) + pth('M-4 24 q10 -7 22 -2', 'none', 2.2, OGRE.light);
  return ogreSide4({ tilt: 7 }).replace('<g class="ear422">', () => cheek + '<g class="ear422">');
}
// One curl of smoke going up from 0,0.
const wispN30 = (d, w) => pth(d, 'none', w + 3.4, INK, { 'stroke-linecap': 'round' }) + pth(d, 'none', w, '#efe4cb', { 'stroke-linecap': 'round' });
// The first of the smoke, round his feet. Each roll can grow where it sits.
const SMOKE_N30 = [[786, 786, .5, .27], [1108, 778, .46, .28], [1010, 792, .56, .28], [892, 794, .5, .24]];
function wispsN30() {
  let s = '';
  for (const [x, y, d, w, n] of [[760, 772, 'M0 0 C-22 -22 18 -40 -2 -64 C-16 -82 6 -96 16 -84', 8, 1], [1142, 768, 'M0 0 C24 -26 -16 -50 6 -78 C20 -98 -6 -114 -16 -98', 9, 2]]) s += g(`translate(${x},${y})`, `<g class="wispN30 w${n}N30">${wispN30(d, w)}</g>`);
  for (const [x, y, kx, ky] of SMOKE_N30) s += g(`translate(${x},${y})`, `<g class="rollN30">${g(`scale(${kx},${ky})`, fineLines(bigPuff4(), .8 / kx))}</g>`);
  return s;
}

// Boots hanging from the rail, every hair on end, his eyes as big as plums.
// The rail he has hold of is at 0,0. Like bootsCling4, but he can pull himself
// up by lift, his paws staying where they are, until his head is over the rail.
function clingArmsN30(lift) {
  let s = '';
  for (const k of [-1, 1]) {
    const sx = k * 17, sy = 64 - lift, px = k * 27, half = Math.hypot(px - sx, sy - 4) / 2;
    // the elbow goes out to the side as the arm folds
    const out = Math.sqrt(Math.max(0, 33 * 33 - half * half)), ex = (sx + px) / 2 + k * Math.max(9, out), ey = (sy + 4) / 2 + 2;
    s += limb(`M${f(sx)} ${f(sy)} L${f(ex)} ${f(ey)} L${px} 4`, 9, CAT.fur) + ell(px, 0, 8, 6.6, CAT.white, 2) + pth(`M${px - 5} 4 l-1 6 M${px} 5 l0 6 M${px + 5} 4 l1 6`, 'none', 1.6);
  }
  return s;
}
function bootsClingN30() {
  const F = CAT.fur, D = CAT.dark, W = CAT.white, n = 13, L = [], R = [], P = u => [24 + 46 * Math.sin(u * 1.9), 112 - 104 * u];
  // a tail like a bottle brush
  for (let i = 0; i <= n; i++) { const u = i / n, [x, y] = P(u), w = 5 + 13 * Math.sin(Math.min(1, u * 1.15 + .12) * Math.PI * .86), k = i % 2 ? 1.5 : .8; L.push([x - w * k, y - (i % 2 ? 5 : 0)]); R.unshift([x + w * k, y - (i % 2 ? 5 : 0)]); }
  let s = `<g class="ctail">${pth(`M${pt(P(0))} ${L.map(p => 'L' + pt(p)).join(' ')} L${pt([P(1)[0], P(1)[1] - 12])} ${R.map(p => 'L' + pt(p)).join(' ')}Z`, F, 2.3) + pth('M42 88 l16 -2 M50 66 l18 0 M54 44 l18 3 M53 22 l15 4', 'none', 2.6, D)}</g>`;
  // legs, braced against the curtain
  for (const k of [-1, 1]) s += limb(`M${k * 12} 112 L${k * 30} 122 L${k * 25} 140`, 10, F) + g(`translate(${k * 25},158) scale(${k},1) rotate(16)`, pth('M-8 -26 L9 -26 L9 -8 C16 -8 21 -5 22 1 L-8 1Z', LEATHER.boot, 2.2) + pth('M-11 -33 L12 -33 L10 -22 L-9 -22Z', LEATHER.cuff, 2));
  s += spiky4(0, 88, 21, 31, 17, 9, 4281, F, 2.3) + pth('M-9 62 C-13 78 -9 98 0 106 C9 98 13 78 9 62Z', W, 0, 'none') + pth('M-22 78 l9 2 M-23 92 l10 1 M22 78 l-9 2 M23 92 l-10 1', 'none', 2.3, D);
  // his head: hackles, a small round mouth, and enormous eyes
  let h = spiky4(0, 42, 22, 18, 17, 10, 4282, F, 2.2) + catHead(0, 42, 22, 'wide', false, .5), eyes = '';
  for (const k of [-1, 1]) eyes += ell(k * 9.4, 38, 8.2, 9.6, '#eef4cf', 1.7) + circ(k * 9.4, 38.4, 5.6, CAT.eye, 0, 'none') + circ(k * 9.4, 38.6, 2.5, INK, 0, 'none') + circ(k * 9.4 + 2, 35.6, 1.7, '#fff', 0, 'none');
  h += eyes + `<g class="shut428">${catHead(0, 42, 22, 'closed', false, .2)}</g>`;
  s += `<g class="chead">${h}</g>`;
  return `<g class="bodyN30">${s}</g><g class="armsN30">${clingArmsN30(0)}</g>`;
}

// The lion, just as he was, with a second face for while he breathes in: his
// eyes shut and his lips pursed.
function lionN30() {
  const roar = { mouth: 'roar', eyes: 'cross', tilt: 5 }, face = lionHead(roar);
  const shut = lionHead({ mouth: 'none', eyes: 'closed', tilt: 5 }).replace(/<\/g>$/, ell(0, 51, 11, 11, '#5a1f22', 3) + pth('M-20 51 q-5 5 -2 10 M20 51 q5 5 2 10', 'none', 2.4, LION.dark) + '</g>');
  return fineLines(lion(roar).replace(face, () => `<g class="roarfaceN30">${face}</g><g class="shutfaceN30">${shut}</g>`), .85);
}

function pRoarN30() {
  const [ox, oy, ok] = PLACE427.ogre, [px, py, pw] = ROOM.portrait, L = LION_N30, H = HANG_N30;
  const papers = (key, cls) => PAPERS_N30.map(p => `<g class="${cls}" transform="${paperAtN30(p[key], p.size)}">${paperN30()}</g>`).join('');
  let s = longRoom({
    light: 'clear', noTable: true, noBooks: true, noPortrait: true,
    behind: `<g class="portraitN30">${g(`translate(${px},${py}) rotate(-8)`, lordPortrait(pw, {}))}</g>`
  }).replace('<g class="rail4">', () => `<g class="bend428">${railBend428(0)}</g><g class="rail4">`);
  s += g(`translate(${ROOM.books[0]},${ROOM.books[1]})`, unopenedBooks({ noLetter: true }));
  // as it begins
  s += `<g class="wasN30">${papers('from', 'paperwasN30')}</g>`;
  s += `<g class="ogreonlyN30"><g data-tap="change_N30" data-hint="no">${rct(740, 70, 420, 690, 'transparent', 0, 'none', { 'data-tap': 'change_N30' })}<g class="ogrefullN30">${g(`translate(${ox},${oy}) scale(${ok})`, fineLines(ogreFullN30(), .95))}</g>${wispsN30()}</g></g>`;
  // as it ends: smoke along the floor, the lion, and what is left of the ogre
  s += `<g class="liononlyN30"><g data-tap="smoke428" data-hint="no" data-px="1090" data-py="600"><g class="smoke428">${floorSmoke4([[1086, 700, 1.25, .95], [700, 742, .9, .5], [960, 742, 1, .52], [350, 752, .8, .42]])}</g></g>`;
  s += `<g data-tap="again_N30" data-hint="no" data-px="520" data-py="560"><g class="lionN30">${g(`translate(${L.x},${L.y}) scale(${-L.k},${L.k})`, lionN30())}</g></g>`;
  s += floorSmoke4([[1150, 776, .72, .42], [420, 790, .6, .28]]);
  s += `<g data-tap="back_N30" data-hint="no" data-px="830" data-py="690">${rct(690, 650, 290, 148, 'transparent', 0, 'none')}${g(`translate(${PLACE427.clothes})`, ogreClothes4())}</g></g>`;
  // the papers, loose in the air while it plays
  s += `<g class="nowN30">${papers('to', 'paperN30')}</g><g class="windN30"></g>`;
  // Boots on the floor, and Boots at the top of the curtain
  s += `<g class="sitonlyN30" data-tap="polite_N30" data-px="296" data-py="540">${rct(200, 560, 190, 226, 'transparent', 0, 'none')}<g class="sitterN30">${bootsHere427()}</g></g>`;
  s += `<g class="hangonlyN30"><clipPath id="marksN30"><rect class="marksclipN30" x="30" y="60" width="140" height="530"/></clipPath><g class="marks428" style="pointer-events:none"><g clip-path="url(#marksN30)">${clawMarks4(78, 566, 290, 4283)}</g></g>`;
  s += `<g data-tap="creak_N30" data-hint="no" data-px="150" data-py="330">${rct(40, 300, 110, 280, 'transparent', 0, 'none')}<g class="hang428"><g class="flyN30">${g(`translate(${H.x},${H.y}) scale(${H.k})`, fineLines(bootsClingN30(), .9))}</g></g></g></g>`;
  s += '<g class="starsN30"></g>';
  return `<g class="roomN30">${s}</g><g class="puffs421">${g('translate(800,430) scale(5.2,4.5)', `<g class="puff421 poofN30">${fineLines(bigPuff4(), .34)}</g>`)}</g>`;
}

/* ---- how it moves, worked out t seconds after the tap ---- */
const easeN30 = (t, a, b) => { const u = Math.max(0, Math.min(1, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
const mixN30 = (a, b, u) => a + (b - a) * u;

// When each thing happens, in seconds. The first time there is the rumble and
// the smoke before it; after that he only has to breathe in and roar.
const FIRST_N30 = { poof: .95, swap: 1.2, breath: 1.75, roar: 2.7, hush: 4.3, end: 5.3 };
const AGAIN_N30 = { poof: -9, swap: -9, breath: 0, roar: .55, hush: 1.85, end: 2.9 };

// How hard the air is moving at time t: up to 1 as he breathes in (towards
// him), down to -1 as he roars (away from him), and then it swings to rest.
function airN30(t, T) {
  const hush = t - T.hush;
  if (hush > 0) return -Math.exp(-3.2 * hush) * Math.cos(hush * 7) * (1 - easeN30(t, T.end - .3, T.end));
  return easeN30(t, T.breath, T.roar - .15) * (t < T.roar ? 1 : 0) + (t >= T.roar ? mixN30(1, -1, easeN30(t, T.roar, T.roar + .16)) : 0);
}
// How far sideways the curtains have blown, y down the picture. The rail holds
// them at the top. (After pose428, which only ever moves them all in one.)
function blownN30(y, t, air, side) {
  const u = Math.max(0, (y - ROOM.rail) / 520);
  return air * u ** 1.5 * (side ? 120 : air > 0 ? 120 : 62) + Math.abs(air) * u * 17 * Math.sin(y / 52 - t * 19);
}
// Bends the curtains, and the rips in the left one: moves every fixed point of
// their outlines sideways.
function curtainsN30(pg, t, air) {
  pg.querySelectorAll('.curtains .fall4, .marks428').forEach((fall, i) => fall.querySelectorAll('path').forEach(p => {
    if (!p.wasN30) p.wasN30 = p.getAttribute('d');
    p.setAttribute('d', air ? p.wasN30.replace(/([MLCQ])([-\d. ]+)/g, (m, letter, nums) => {
      const n = nums.trim().split(/\s+/).map(Number);
      for (let j = 0; j < n.length; j += 2) n[j] += blownN30(n[j + 1], t, air, i === 1);
      return letter + n.map(f).join(' ') + ' ';
    }) : p.wasN30);
  }));
}
// The papers: picked up by his breath, and blown away by his roar.
function papersN30(pg, t, T, first) {
  pg.querySelectorAll('.paperN30').forEach((el, i) => {
    const p = PAPERS_N30[i], late = i * .09;
    let at;
    if (!first) {
      // later roars only lift their corners
      const a = Math.abs(airN30(t, T));
      at = [p.to[0] - a * 8, p.to[1] - a * 9 * Math.abs(Math.sin(t * 13 + i)), p.to[2] + a * 7 * Math.sin(t * 17 + i), p.to[3]];
    } else if (t < T.roar) {
      const u = easeN30(t, T.breath + .1 + late, T.roar - .08);
      at = p.from.map((v, j) => mixN30(v, p.pull[j], u));
      at[1] -= Math.sin(u * Math.PI) * 40;
      at[2] += Math.sin(u * 9) * 14 * (1 - u) * (u > 0 ? 1 : 0);
    } else {
      const u = easeN30(t, T.roar + late * .5, T.hush + .25 + late * 2), fling = Math.sin(u * Math.PI);
      at = p.pull.map((v, j) => mixN30(v, p.to[j], u));
      at[0] -= fling * (70 - i * 20); at[1] -= fling * (90 + i * 60);
      at[2] += Math.sin(u * Math.PI * 2) * 120 * (1 - u); at[3] *= 1 - .75 * fling * Math.abs(Math.sin(t * 9 + i));
    }
    el.setAttribute('transform', paperAtN30(at, p.size));
  });
}
// Where Boots is on his way up: [x, y of his paws, turned by, how long].
function rocketN30(t, T) {
  const r = t - T.roar - .2, H = HANG_N30;
  if (r < .2) { const u = Math.max(0, r / .2); return [292, 560 - 74 * Math.sin(u * Math.PI / 2), 6 * Math.sin(u * 40), 1]; }
  if (r < .42) { const u = (r - .2) / .22; return [mixN30(292, H.x, u), mixN30(486, 372, u) - 46 * Math.sin(u * Math.PI), -34 * Math.sin(u * Math.PI), 1.08]; }
  if (r < .92) { const u = (r - .42) / .5, v = u * u * (1.6 - .6 * u); return [H.x + 5 * Math.sin(u * 24), mixN30(372, H.y, v), 9 * Math.sin(u * 30) * (1 - u), 1 + .16 * Math.sin(u * Math.PI)]; }
  return [H.x, H.y, 0, 1];
}
function bootsGoesN30(pg, t, T, first) {
  const H = HANG_N30, fly = pg.querySelector('.flyN30'), sit = pg.querySelector('.sitterN30');
  let [x, y, turn, tall] = first ? rocketN30(t, T) : [H.x, H.y, 0, 1], lift = 0, squash = 1;
  const up = t - T.roar - (first ? 1.12 : .1);
  if (first) {
    // he lands on the rail with a jolt
    if (up > 0) { lift = 24 * Math.exp(-5 * up) * Math.sin(Math.min(up * 11, 9)); turn = 9 * Math.exp(-2.6 * up) * Math.sin(up * 13); }
    lift = Math.max(-5, lift);
    // on the floor: pulled towards the lion, then blown flat
    const air = airN30(t, T);
    sit.setAttribute('transform', t < T.roar ? `translate(296,786) skewX(${f(-7 * Math.max(0, air))}) translate(-296,-786)` : `translate(${f(296 - 26 * easeN30(t, T.roar, T.roar + .2))},786) skewX(20) scale(1.04,.94) translate(-296,-786)`);
  } else if (up > 0) {
    // straight up, and BONK
    lift = up < .13 ? 52 * (up / .13) : up < .34 ? 52 - 3 * Math.sin((up - .13) / .21 * Math.PI) : 52 * (1 - easeN30(up, .34, .62)) - 5 * Math.sin(easeN30(up, .62, .95) * Math.PI);
    squash = up > .11 && up < .36 ? .86 : 1;
    turn = 5 * Math.exp(-2.4 * up) * Math.sin(up * 16);
  }
  // on his way up he goes wherever the curtain goes
  if (first && t > T.roar + .5) x += blownN30(y + 90, t, airN30(t, T), false) * easeN30(t, T.roar + .5, T.roar + .7) * easeN30(y, H.y, H.y + 60);
  // he can't stop shaking until the room is quiet
  const shiver = easeN30(t, T.roar + .9, T.roar + 1.1) * (1 - easeN30(t, T.end - .5, T.end));
  x += shiver * 1.8 * Math.sin(t * 78);
  fly.setAttribute('transform', `translate(${f(x)},${f(y)}) rotate(${f(turn)}) scale(1,${tall.toFixed(3)}) translate(${-H.x},${-H.y})`);
  pg.querySelector('.bodyN30').setAttribute('transform', `translate(0,${f(-lift)})${squash === 1 ? '' : ` translate(0,${20}) scale(1.08,${squash}) translate(0,-20)`}`);
  pg.querySelector('.armsN30').innerHTML = fineLines(clingArmsN30(lift), .9);
  pg.querySelector('.bodyN30 .shut428').style.opacity = !first && up > .1 && up < .75 ? 1 : '';
  // the rips start where his claws first catch, and follow him up
  const clip = pg.querySelector('.marksclipN30'), top = first ? Math.min(590, t - T.roar < .6 ? 590 : y + 10) : 60;
  clip.setAttribute('y', f(top)); clip.setAttribute('height', f(590 - top));
  // stars round his head, after the bonk
  const stars = pg.querySelector('.starsN30');
  let s = '';
  if (!first && up > .14 && up < 1.5) for (let i = 0; i < 4; i++) { const a = up * 7 + i * Math.PI / 2, size = 11 * Math.min(1, (1.5 - up) * 3); s += star4(H.x + 62 * Math.cos(a), 92 - lift * .8 + 15 * Math.sin(a), size, '#ffe08a'); }
  stars.innerHTML = s;
}
// What can be seen of the air: streaks going in, rings coming out, crumbs of
// plaster from the ceiling, and a few tufts of ginger fur.
function windN30(t, T, first) {
  const [mx, my] = [LION_N30.head[0] - 8, LION_N30.head[1] + 112];
  let s = '';
  const air = airN30(t, T);
  if (t > T.breath && t < T.roar) for (let i = 0; i < 7; i++) {
    const u = (t * 1.7 + i / 7) % 1, a = Math.PI * (.72 + i * .085), far = 420 * (1 - u) + 60, near = far - 80 * (1 - u) - 14;
    s += pth(`M${f(mx + Math.cos(a) * far)} ${f(my + Math.sin(a) * far * .8)} Q${f(mx + Math.cos(a + .1) * (far + near) / 2)} ${f(my + Math.sin(a + .1) * (far + near) * .4)} ${f(mx + Math.cos(a) * near)} ${f(my + Math.sin(a) * near * .8)}`, 'none', 6, '#fffaf0', { opacity: f(.95 * air * Math.sin(u * Math.PI)), 'stroke-linecap': 'round' });
  }
  if (t > T.roar && t < T.hush + .2) for (let i = 0; i < 4; i++) {
    const u = ((t - T.roar) * 1.5 + i / 4) % 1;
    if (t - T.roar < (1 - i / 4) / 1.5 - .01 && i) continue;
    const r = 90 + 430 * u, a0 = Math.PI * .78, a1 = Math.PI * 1.14;
    const ring = `M${f(mx + Math.cos(a0) * r)} ${f(my + Math.sin(a0) * r)} A${f(r)} ${f(r)} 0 0 1 ${f(mx + Math.cos(a1) * r)} ${f(my + Math.sin(a1) * r)}`, wide = 12 - 6 * u;
    s += g('', pth(ring, 'none', wide + 4, INK, { 'stroke-linecap': 'round' }) + pth(ring, 'none', wide, '#fffaf0', { 'stroke-linecap': 'round' }), { opacity: f(.85 * Math.min(1, 1.7 * (1 - u)) * (1 - easeN30(t, T.hush - .1, T.hush + .2))) });
  }
  const q = rng(30), fall = t - T.roar - .12;
  if (fall > 0) for (let i = 0; i < 12; i++) {
    const x = 150 + q() * 960, v = 60 + q() * 90, late = q() * .6, u = fall - late, y = 40 + v * u + 420 * u * u;
    if (u > 0 && y < 780) s += circ(x, y, 2.5 + q() * 3.5, '#e6dcc4', 1);
  }
  const fur = t - T.roar - .5;
  if (first && fur > 0) for (let i = 0; i < 7; i++) {
    const late = i * .07, u = fur - late, y = 520 - i * 56 + 70 * u, x = 98 + (i % 2 ? 46 : -30) + 20 * Math.sin(u * 3 + i) + (i % 2 ? 26 : 4) * u;
    if (u > 0 && u < 2.1) s += g(`translate(${f(x)},${f(y)}) rotate(${f(60 * Math.sin(u * 2.4 + i))})`, pth('M-7 5 L-5 -6 L-1 2 L2 -8 L4 2 L9 -4 L6 6Z', CAT.fur, 1.3), { opacity: f(Math.min(1, (2.1 - u) * 2)) });
  }
  return s;
}
// The lion: how he breathes in, and how he lets it all out again.
function lionGoesN30(pg, t, T) {
  const L = LION_N30, air = airN30(t, T), inward = t < T.roar ? Math.max(0, air) : 0, roaring = easeN30(t, T.roar, T.roar + .12) * (1 - easeN30(t, T.hush - .2, T.hush + .25));
  const born = t - T.swap, pop = born > 0 && born < 1 ? 1 - .14 * Math.exp(-5 * born) * Math.cos(born * 12) : 1, buzz = roaring * Math.sin(t * 84);
  pg.querySelector('.lionN30').setAttribute('transform', `translate(${L.x},${L.y}) translate(${f(14 * inward - 12 * roaring + 2.4 * buzz)},0) scale(${(pop * (1 + .03 * inward)).toFixed(3)},${(pop * (1 + .05 * inward - .015 * roaring)).toFixed(3)}) translate(${-L.x},${-L.y})`);
  // (he faces left, so what is forwards for his head is to the right in here)
  pg.querySelector('.lionN30 .lionhead').setAttribute('transform', `translate(${f(-16 * inward + 14 * roaring)},${f(-12 * inward + 6 * roaring)}) rotate(${f(-9 * inward + 5 * roaring + 1.6 * buzz)}) scale(${(1 + .05 * inward + .07 * roaring).toFixed(3)})`);
  const P = ROOM.portrait, kick = t - T.roar, swing = kick > 0 ? 24 * Math.exp(-1.5 * Math.max(0, kick - .9)) * Math.sin(kick * 9) * Math.min(1, kick * 5) * (1 - easeN30(t, T.end - .4, T.end)) : -4 * inward;
  pg.querySelector('.portraitN30').setAttribute('transform', `rotate(${f(swing)} ${P[0]} ${P[1]})`);
}
function frameN30(pg, t, first) {
  const T = first ? FIRST_N30 : AGAIN_N30, air = t < T.end ? airN30(t, T) : 0;
  const p = pg.classList;
  if (first) {
    // the rumble: the whole room trembles, and the ogre swells and swells
    const r = easeN30(t, 0, T.poof + .2) * (t < T.swap + .3 ? 1 : 0), [ox, oy] = PLACE427.ogre;
    pg.querySelector('.ogrefullN30').setAttribute('transform', `translate(${f(ox + r * 5 * Math.sin(t * 71))},${oy}) scale(${(1 + .1 * r).toFixed(3)},${(1 + .06 * r).toFixed(3)}) translate(${-ox},${-oy})`);
    pg.querySelectorAll('.rollN30').forEach((e, i) => e.setAttribute('transform', `translate(0,${f(-r * (26 + i * 9))}) scale(${f(1 + r * 1.9)},${f(1 + r * 3.2)})`));
    p.toggle('ogreN30', t < T.swap);
    p.toggle('sittingN30', t < T.roar + .2);
  }
  p.toggle('breathN30', t < T.roar && (first || t > .04));
  const shake = first && t < T.swap + .2 ? 3.4 * easeN30(t, 0, T.poof) : 5 * easeN30(t, T.roar, T.roar + .1) * (1 - easeN30(t, T.hush - .4, T.hush + .1));
  pg.querySelector('.roomN30').setAttribute('transform', `translate(${f(shake * Math.sin(t * 67))},${f(shake * .7 * Math.sin(t * 91 + 1))})`);
  curtainsN30(pg, t, air);
  papersN30(pg, t, T, first);
  lionGoesN30(pg, t, T);
  bootsGoesN30(pg, t, T, first);
  pg.querySelector('.windN30').innerHTML = windN30(t, T, first);
}
// Everything as it was drawn: the lion, and Boots at the top of the curtain.
function restN30(pg) {
  pg.classList.remove('ogreN30', 'sittingN30', 'goN30', 'breathN30');
  frameN30(pg, 99, false);
  pg.querySelectorAll('.roomN30, .lionN30, .lionN30 .lionhead, .portraitN30, .flyN30, .bodyN30').forEach(e => e.removeAttribute('transform'));
  pg.playingN30 = false;
}
function playN30(c, first) {
  const pg = c.pg, T = first ? FIRST_N30 : AGAIN_N30, t0 = performance.now();
  pg.playingN30 = true;
  pg.waitN30 = null;
  pg.classList.add('goN30');
  if (first) {
    c.pop(600, 560, 'rrrrumble…', 52);
    c.later(() => c.once(pg.querySelector('.poofN30'), 'go', 900), T.poof * 1000);
    c.pop(930, 262, 'POOF!', 110, T.poof * 1000 + 130);
  }
  c.pop(150, 740, 'hhhhhh…', 46, T.breath * 1000 + 60);
  c.pop(868, 520, 'ROOOAR!', 124, T.roar * 1000);
  if (!first) c.pop(232, 176, 'BONK!', 62, T.roar * 1000 + 230);
  c.later(() => { const r = pg.querySelector('.robin'); if (r) c.once(r, 'hop', 1250); }, T.roar * 1000 + 60);
  const step = () => {
    if (!pg.isConnected) return;
    const t = (performance.now() - t0) / 1000;
    if (t >= T.end) return restN30(pg);
    frameN30(pg, t, first);
    requestAnimationFrame(step);
  };
  step();
}
// Nobody has tapped for five seconds: he does it anyway.
function waitN30(c) {
  const me = c.pg.waitN30 = {};
  c.later(() => { if (c.pg.waitN30 === me) playN30(c, true); }, 5000);
}
function startN30(c) {
  if (reduceMotion.matches) return restN30(c.pg);
  waitN30(c);
}
function tapChangeN30(c) {
  if (!c.pg.playingN30) playN30(c, true);
}
function tapAgainN30(c) {
  if (c.pg.playingN30 || c.pg.classList.contains('gag428')) return;
  if (reduceMotion.matches) { c.pop(868, 520, 'ROOOAR!', 124); return; }
  playN30(c, false);
}
// The empty coat: another puff, and the ogre is standing in it again.
function tapBackN30(c) {
  const pg = c.pg;
  if (pg.playingN30 || pg.classList.contains('gag428')) return;
  if (reduceMotion.matches) { c.pop(830, 640, 'empty!', 40); return; }
  pg.playingN30 = true;
  c.once(pg.querySelector('.poofN30'), 'go', 900);
  c.pop(600, 650, 'poof!', 90, 100);
  c.later(() => {
    pg.querySelectorAll('.ogrefullN30, .rollN30, .sitterN30').forEach(e => e.removeAttribute('transform'));
    pg.classList.add('ogreN30', 'sittingN30');
    pg.classList.remove('goN30');
  }, 300);
  c.later(() => { pg.playingN30 = false; waitN30(c); }, 900);
}
function tapPoliteN30(c) {
  if (c.pg.playingN30) return;
  c.once(c.el, 'flicking427', 1600);
  c.once(c.el, 'winking', 900);
  c.pop(296, 528, 'go on, then…', 40);
}
// The curtain: the rail sags, and Boots swings on the end of it (64-house.js).
function tapCreakN30(c) {
  if (!c.pg.playingN30) tapSway428(c);
}
const TAPS_N30 = { change_N30: tapChangeN30, again_N30: tapAgainN30, back_N30: tapBackN30, polite_N30: tapPoliteN30, creak_N30: tapCreakN30, smoke428: tapSmoke428 };
