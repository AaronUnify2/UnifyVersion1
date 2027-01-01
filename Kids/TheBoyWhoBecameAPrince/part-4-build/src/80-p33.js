/* ---------- page 33 ---------- */
// The mouse who cannot stop showing off, and the cat who is trying very hard.
// The mouse is the one from 11-lion-mouse.js, in pieces that can move, so that
// he can do his tricks. Boots is crouched behind him, chin on the floor and
// bottom in the air, as a cat does just before it pounces.

// How the mouse can stand. elbow and paw are for the arm on the right, and the
// other one is its mirror, unless there is an elbow2 and a paw2.
// lean: degrees, from his feet; drop: how far his head comes down; nod: how
// far it tips; puff: how fat his chest is; mouth: how wide open it is.
const MOUSE_POSES_N33 = {
  proud: { elbow: [36, -34], paw: [24, -22], elbow2: [-36, -34], paw2: [-24, -22], lean: 0, drop: 0, nod: 0, puff: 0, mouth: 0 },
  bow: { elbow: [26, -28], paw: [2, -24], elbow2: [-38, -44], paw2: [-60, -58], lean: 9, drop: 30, nod: 16, puff: 0, mouth: 0 },
  flexA: { elbow: [42, -50], paw: [40, -74], elbow2: [-42, -50], paw2: [-40, -74], lean: -4, drop: -3, nod: -6, puff: .5, mouth: .2 },
  flexB: { elbow: [42, -54], paw: [36, -82], elbow2: [-40, -36], paw2: [-20, -24], lean: 7, drop: 0, nod: 10, puff: .5, mouth: .2 },
  breath: { elbow: [38, -58], paw: [52, -44], elbow2: [-38, -58], paw2: [-52, -44], lean: -5, drop: -8, nod: -10, puff: 1, mouth: 0 },
  roar: { elbow: [38, -56], paw: [50, -80], elbow2: [-38, -56], paw2: [-50, -80], lean: 5, drop: 5, nod: 0, puff: .2, mouth: 1 },
  hands: { elbow: [30, -88], paw: [26, -134], elbow2: [-30, -88], paw2: [-26, -134], lean: 0, drop: 10, nod: 0, puff: 0, mouth: .2 }
};
// The way from one pose to another: k is 0 for the first, 1 for the second.
function mouseBetweenN33(a, b, k) {
  const A = MOUSE_POSES_N33[a], B = MOUSE_POSES_N33[b], out = {};
  for (const n in A) out[n] = Array.isArray(A[n]) ? A[n].map((v, i) => v + (B[n][i] - v) * k) : A[n] + (B[n] - A[n]) * k;
  return out;
}
// The mouse, standing on 0,0, about 125 tall. o.kick: his feet, waving, when
// he is upside down; o.eyes: smug | open | closed.
function mouseN33(p, o = {}) {
  const F = MOUSE.fur, D = MOUSE.dark, P = MOUSE.pink, eyes = o.eyes || 'smug', fat = 1 + p.puff * .2, kick = o.kick || 0;
  // his tail, curling round
  const tail = 'M22 -8 C56 2 84 -8 80 -28 C78 -42 60 -42 60 -30';
  let s = pth(tail, 'none', 7.4, INK) + pth(tail, 'none', 4.2, P);
  for (const k of [-1, 1]) s += g(`rotate(${f(kick * k * 26)} ${k * 14} -12)`, ell(k * 16, -3, 15, 6, P, 2) + pth(`M${k * 16 - 8} -3 l-3 3 M${k * 16} -2 l0 4 M${k * 16 + 8} -3 l3 3`, 'none', 1.2));
  let b = g(`scale(${f(fat)},1)`, pth('M0 -66 C-18 -64 -32 -34 -30 -16 C-28 0 28 0 30 -16 C32 -34 18 -64 0 -66Z', F, 2.6) + pth('M0 -50 C-11 -46 -19 -28 -18 -16 C-16 -4 16 -4 18 -16 C19 -28 11 -46 0 -50Z', MOUSE.light, 0, 'none'));
  const arm = (k, e, w, bulge) => limb(`M${k * 17} -48 L${f(e[0])} ${f(e[1])} L${f(w[0])} ${f(w[1])}`, 5.4, F) + (bulge > .3 ? ell((k * 17 + e[0]) / 2 + k * 2, (e[1] - 48) / 2 - 4, 8 * bulge + 2, 6.4, F, 2) + ell((k * 17 + e[0]) / 2 + k * 2, (e[1] - 48) / 2 - .6, 8 * bulge, 4.4, F, 0, 'none') : '') + circ(w[0], w[1], 5, P, 1.7);
  const flex = (e, w) => Math.max(0, Math.min(1, (-50 - w[1]) / 20)) * (o.muscles ? 1 : 0);
  b += arm(1, p.elbow, p.paw, flex(p.elbow, p.paw)) + arm(-1, p.elbow2, p.paw2, flex(p.elbow2, p.paw2));
  // his head
  let h = '';
  for (const k of [-1, 1]) h += circ(k * 26, -27, 20, F, 2.6) + circ(k * 26, -26, 13, P, 0, 'none');
  h += pth('M0 -26 C-22 -26 -30 -8 -26 6 C-20 18 -8 24 0 24 C8 24 20 18 26 6 C30 -8 22 -26 0 -26Z', F, 2.6) + ell(0, 12, 13, 10, MOUSE.light, 0, 'none');
  for (const k of [-1, 1]) {
    const x = k * 11, y = -5;
    if (eyes === 'closed') h += pth(`M${x - 6} ${y} Q${x} ${y + 5} ${x + 6} ${y}`, 'none', 2);
    else {
      h += ell(x, y, 5.4, 6, '#fff', 1.6) + circ(x + (o.look || 0), y + .6, 2.8, INK, 0, 'none') + circ(x + 1 + (o.look || 0), y - .6, .9, '#fff', 0, 'none');
      if (eyes === 'smug') h += pth(`M${x - 6.6} ${y - .5} Q${x} ${y - 9} ${x + 6.6} ${y - .5} Q${x} ${y - 3.4} ${x - 6.6} ${y - .5}Z`, D, 1.2);
    }
  }
  h += pth('M-18 -15 Q-11 -19 -5 -14 M5 -17 Q13 -24 19 -17', 'none', 2.6, SELLER_INK);
  // his mouth: a small smile, or as wide open as it will go
  if (p.mouth > .08) {
    const w = 6 + 6 * p.mouth, d = 3 + 15 * p.mouth;
    h += pth(`M${f(-w)} 15 Q0 12 ${f(w)} 15 C${f(w)} ${f(15 + d)} ${f(-w)} ${f(15 + d)} ${f(-w)} 15Z`, '#5a1f22', 1.6);
    if (p.mouth > .5) h += pth('M-3.6 14 L-3 19 L0 19 L0 14Z M0 14 L0 19 L3 19 L3.6 14Z', '#fbf6e6', .9) + ell(0, 12 + d * .78, w * .5, d * .16, '#d0727a', 0, 'none');
  } else h += pth('M-5 16 Q2 22 10 14', 'none', 1.8);
  h += g('translate(0,12) scale(1,.6)', thinMoustache(0, 0, 66, 3)) + ell(0, 5, 5, 4, P, 1.6);
  b += g(`translate(0,${f(-80 + p.drop)}) rotate(${f(p.nod)})`, h);
  return s + g(`rotate(${f(p.lean)} 0 -4)`, b);
}

// How wide his eyes are before the tricks begin, and how big everything in them
// is when they are as big as that: the eye (rx, ry), the pupil (px, py), and the
// mouse in it.
const REST_N33 = .12;
const eyeSizeN33 = big => ({ rx: 57 + 14 * big, ry: 54 + 22 * big, px: 21 + 39 * big, py: 44 + 20 * big });
const mirrorAtN33 = E => `translate(0,${f(E.py * .62)}) scale(${f2N33(E.px / 92)})`;
// Boots, face to face with us, just about to pounce: his chin on the floor
// between his paws, his bottom in the air behind his ears. The middle of his
// head is at 0,0 and it is R = 190 across, half way. Everything that moves has
// a class of its own; see bootsSetN33. o.eyeId: a name of its own for the
// clipping of his eyes; o.mirror: what is seen in them.
function pounceN33(o = {}) {
  const F = CAT.fur, D = CAT.dark, W = CAT.white, R = 190, id = o.eyeId || 'eyeN33', E = eyeSizeN33(REST_N33);
  const thick = s => s.replace(new RegExp(`stroke="${INK}" stroke-width="([\\d.]+)"`, 'g'), (m, w) => `stroke="${INK}" stroke-width="${f(Math.max(4.5, w * .25))}"`);
  // his bottom, with his tail standing up out of it: this is the part that wiggles
  const tail = 'M150 -96 C226 -150 322 -112 346 -180 C360 -232 300 -252 284 -214';
  let s = `<g class="rumpN33"><g class="tailN33">${pth(tail, 'none', 48, INK) + pth(tail, 'none', 39, F) + pth(tail, 'none', 39, D, { 'stroke-dasharray': '15 34', 'stroke-linecap': 'butt', 'stroke-dashoffset': '-26' })}</g>`;
  s += pth('M-238 168 C-276 0 -206 -222 0 -226 C206 -222 276 0 238 168Z', F, 5);
  s += pth('M-226 -40 q34 2 52 26 M-202 -122 q32 6 48 32 M226 -40 q-34 2 -52 26 M202 -122 q-32 6 -48 32 M-24 -217 l4 40 M24 -217 l-4 40 M-104 -196 l18 34 M104 -196 l-18 34', 'none', 11, D) + '</g>';
  // his boots, either side
  for (const k of [-1, 1]) s += g(`translate(${k * 242},156) scale(${k * .92},.92)`, pth('M-34 -62 L34 -62 L34 -20 C64 -16 76 -2 72 12 L-34 12Z', LEATHER.boot, 5) + pth('M-42 -78 L42 -78 L36 -50 L-36 -50Z', LEATHER.cuff, 4.4) + pth('M-34 13 L72 13', 'none', 7, LEATHER.sole) + rct(-8, -42, 20, 20, GOLD, 3));
  // his head
  s += `<g class="headN33">${thick(catHead(0, 0, R, 'closed').replace(/<line[^>]*>/g, ''))}`;
  for (const k of [-1, 1]) {
    const ex = k * R * .4, ey = -R * .08;
    // (a patch of fur over the closed eye that catHead drew)
    s += g(`translate(${f(ex)},${f(ey)})`, ell(0, 8, 46, 26, F, 0, 'none'));
    s += `<clipPath id="${id}${k > 0 ? 'b' : 'a'}"><ellipse class="pupilN33" cx="0" cy="0" rx="${f(E.px)}" ry="${f(E.py)}"/></clipPath>`;
    s += g(`translate(${f(ex)},${f(ey)})`, `<g class="eyeN33">${ell(0, 0, E.rx, E.ry, CAT.eye, 5.4) + ell(0, -7, E.rx - 7, E.ry - 13, 'rgba(255,255,220,.22)', 0, 'none')}<ellipse class="pupilN33" cx="0" cy="0" rx="${f(E.px)}" ry="${f(E.py)}" fill="#1b1310"/>${o.mirror ? `<g clip-path="url(#${id}${k > 0 ? 'b' : 'a'})"><g class="mirrorN33" transform="${mirrorAtN33(E)}">${o.mirror}</g></g>` : ''}<g class="shineN33">${circ(19, -26, 12, '#fff', 0, 'none') + circ(-20, 24, 5.6, 'rgba(255,255,255,.8)', 0, 'none')}</g></g>`);
  }
  // his nose and his lip, drawn again on top of the fur
  s += `<g class="whiskN33">`;
  for (const k of [-1, 1]) for (let i = 0; i < 3; i++) s += pth(`M${k * 78} ${58 + i * 13} Q${k * 168} ${32 + i * 29} ${k * 270} ${34 + i * 41}`, 'none', 3.2, '#2a1c14');
  s += '</g></g>';
  // his front paws, flat on the floor
  for (const k of [-1, 1]) s += `<g class="paw${k < 0 ? 'L' : 'R'}N33">${ell(k * 168, 168, 70, 38, W, 5.4) + pth(`M${k * 168 - 26} 203 q-6 -19 0 -31 M${k * 168 + 2} 205 q-4 -19 1 -33 M${k * 168 + 29} 202 q0 -17 4 -29`, 'none', 3.8)}</g>`;
  return s;
}
// Set Boots: big, how big his eyes are (0 to 1, and a little over); sway: how
// far his bottom has wiggled to one side (-1 to 1); shut: how far his eyes are
// shut, for a blink.
function bootsSetN33(el, big, sway, shut = 0) {
  const E = eyeSizeN33(big), { rx, ry, px, py } = E;
  const q = (cls, fn) => el.querySelectorAll('.' + cls).forEach(fn);
  q('eyeN33', e => {
    e.setAttribute('transform', `scale(1,${f(1 - .94 * shut)})`);
    const [white, glow] = e.querySelectorAll('ellipse');
    white.setAttribute('rx', f(rx)); white.setAttribute('ry', f(ry));
    glow.setAttribute('rx', f(rx - 7)); glow.setAttribute('ry', f(ry - 13));
  });
  q('pupilN33', e => { e.setAttribute('rx', f(px)); e.setAttribute('ry', f(py)); });
  q('mirrorN33', e => e.setAttribute('transform', mirrorAtN33(E)));
  q('rumpN33', e => e.setAttribute('transform', `translate(${f(sway * 26)},${f(-Math.abs(sway) * 7)}) rotate(${f(sway * 5.5)} 0 60)`));
  q('tailN33', e => e.setAttribute('transform', `rotate(${f(-sway * 14)} 170 -100)`));
}

// Where the mouse stands, and how big he is.
const AT_N33 = { x: 606, y: 712, k: 1.28, bx: 600, by: 284 };
// Page 33: “Easy!” squeaked the ogre, and there on the floor sat a tiny
// mouse… The middle of the great empty floor; and in a patch of sun the mouse,
// paws on hips, with the same thin moustache. He hasn't looked behind him.
// Behind him, filling the whole top of the page, is Boots, all ready to
// pounce, with the mouse in both his eyes. Every tap, the mouse does another
// trick, and Boots finds it harder to keep still.
function p4PageN33() {
  const hy = 300, { x, y, k, bx, by } = AT_N33;
  let s = rct(-10, -10, 1220, hy + 20, '#7a5a3d', 0, 'none');
  for (let i = -40; i < 1220; i += 176) s += rct(i, -10, 132, hy - 62, 'none', 3, '#5a412c') + rct(i + 12, -10, 108, hy - 76, 'none', 1.8, 'rgba(0,0,0,.25)');
  s += rct(-10, hy - 46, 1220, 50, '#5a412c', 3);
  s += rct(1010, -10, 220, hy + 4, '#b9ab93', 3) + rct(1062, -10, 180, hy + 4, '#2a211c', 3);
  s += rct(-10, hy, 1220, 520, '#a57d50', 3);
  for (let i = -16; i <= 16; i++) s += ln(600 + i * 70, hy, 600 + i * 232, 810, '#5b4632', 2.4);
  const q = rng(430);
  for (let i = 0; i < 22; i++) { const n = Math.floor(q() * 18) - 9, t = .08 + q() * .9, yy = hy + t * 510, X = m => 600 + m * (70 + 162 * t); s += ln(X(n), yy, X(n + 1), yy, '#5b4632', 2.2); }
  // a patch of sun, and he has found the middle of it
  for (const [a, b, c, d] of [[.02, .31, .03, .42], [.35, .64, .03, .42], [.68, .97, .03, .42], [.02, .31, .5, .97], [.35, .64, .5, .97], [.68, .97, .5, .97]]) {
    const P = (u, v) => `${f(250 + u * 600 + v * 150 - (1 - v) * 20 + (u - .5) * v * 190)} ${f(560 + v * 214)}`;
    s += pth(`M${P(a, c)} L${P(b, c)} L${P(b, d)} L${P(a, d)}Z`, 'rgba(255,240,180,.5)', 0, 'none');
  }
  // what is left of the ogre and the lion
  s += g('translate(1030,470) scale(1.1)', ogreClothes4()) + g('translate(110,430) scale(1.35)', fineLines(unopenedBooks(), .85));
  const still = mouseN33(MOUSE_POSES_N33.proud);
  // Boots; the mouse in his eyes is the real one, and does everything he does
  s += ell(bx, by + 178, 352, 26, 'rgba(40,25,15,.28)', 0, 'none');
  s += `<g data-tap="trickN33" data-px="600" data-py="200"><g class="catN33">${g(`translate(${bx},${by})`, pounceN33({ mirror: '<g class="hereN33"><use href="#mouseN33"/></g>' }) + `<g class="dropN33"></g><g class="politeN33"></g>`)}</g></g>`;
  // and the mouse
  s += `<g class="hereN33"><g data-tap="trickN33" data-hint="no" data-px="606" data-py="560">${rct(360, 540, 500, 230, 'transparent', 0, 'none')}<ellipse class="shadowN33" cx="${x + 5}" cy="${y + 3}" rx="58" ry="8" fill="rgba(40,25,15,.25)"/><g class="walkN33">${g(`translate(${x},${y}) scale(${k})`, `<g id="mouseN33">${still}</g>`)}</g></g></g>`;
  // the smoke he came in
  return s + `<g class="puffs421">${g(`translate(${x},600) scale(3.4,2.5)`, `<g class="puff421 p430">${fineLines(bigPuff4(), .4)}</g>`)}</g>`;
}
// The page opens with a last little POOF!, and there he is.
function startN33(c) {
  const pg = c.pg, cat = pg.querySelector('.catN33'), puff = pg.querySelector('.p430');
  bootsSetN33(cat, REST_N33, 0);
  if (reduceMotion.matches) { pg.classList.remove('preN33'); return; }
  c.later(() => c.once(puff, 'go', 900), 250);
  c.later(() => pg.classList.remove('preN33'), 560);
}

// The tricks. Each has a length, a way to draw the mouse t milliseconds in,
// and some words.
const TRICKS_N33 = [
  // a very grand bow
  { ms: 2100, draw: t => ({ p: mouseBetweenN33('proud', 'bow', alongN32(t, [[100, 0], [560, 1], [1400, 1], [1850, 0]])), eyes: t > 450 && t < 1500 ? 'closed' : 'smug' }), say: [[500, 'ta-da!', 740, 600, 46]] },
  // muscles: both arms, then one, then the other
  { ms: 2500, draw: t => {
    const p = t < 1000 ? mouseBetweenN33('proud', 'flexA', easeN32(t, 100, 450)) : t < 2000 ? mouseBetweenN33('flexA', 'flexB', easeN32(t, 1000, 1250)) : mouseBetweenN33('flexB', 'proud', easeN32(t, 2000, 2350));
    const beat = Math.max(0, Math.sin(t / 95)) * (t > 450 && t < 2000 ? 1 : 0);
    p.paw = [p.paw[0] - beat * 2, p.paw[1] - beat * 3];
    return { p, muscles: true };
  }, say: [[420, 'so strong!', 760, 590, 46], [1350, 'grrr!', 480, 610, 34]] },
  // walking on his front paws
  { ms: 3300, draw: t => {
    const up = easeN32(t, 120, 620) - easeN32(t, 2700, 3150), walk = alongN32(t, [[650, 0], [1400, -84], [2400, 84], [2750, 0]]), step = t > 620 && t < 2750 ? Math.sin(t / 75) : 0;
    const p = mouseBetweenN33('proud', 'hands', up);
    p.paw = [p.paw[0], p.paw[1] + Math.max(0, step) * 11]; p.paw2 = [p.paw2[0], p.paw2[1] + Math.max(0, -step) * 11];
    return { p, x: walk, turn: 180 * up, lift: 137 * up + Math.sin(Math.min(1, up) * Math.PI) * 40, kick: step * up, eyes: up > .5 ? 'open' : 'smug' };
  }, say: [[900, 'no feet!', 800, 590, 46]] },
  // a roar: a very deep breath, and…
  { ms: 2700, draw: t => {
    const p = t < 1150 ? mouseBetweenN33('proud', 'breath', easeN32(t, 100, 900)) : t < 2150 ? mouseBetweenN33('breath', 'roar', easeN32(t, 1150, 1300)) : mouseBetweenN33('roar', 'proud', easeN32(t, 2150, 2500));
    return { p, eyes: t > 1150 && t < 2150 ? 'closed' : 'smug', shake: t > 1200 && t < 2050 ? Math.sin(t / 17) * 2.2 : 0 };
  }, say: [[1250, 'squeak!', 756, 640, 34]] }
];
// Draw the mouse as he is t milliseconds into trick n (or standing still, if
// there is no n).
function mouseSetN33(pg, n, t = 0) {
  const o = TRICKS_N33[n] ? TRICKS_N33[n].draw(t) : { p: MOUSE_POSES_N33.proud }, m = pg.querySelector('#mouseN33'), lift = o.lift || 0;
  if (!m) return;
  m.innerHTML = g(`translate(0,${f(-lift)}) rotate(${f(o.turn || 0)})`, mouseN33(o.p, o));
  pg.querySelector('.walkN33').setAttribute('transform', `translate(${f((o.x || 0) + (o.shake || 0))},0)`);
  pg.querySelector('.shadowN33').setAttribute('transform', `translate(${f(o.x || 0)},0)`);
}
// The paw he puts over his mouth, politely, and the one drop of drool. paw: 0
// down on the floor, 1 over his mouth; drop: how big the drop is; fall: how far
// it has fallen.
function politeN33(pg, paw, drop, fall) {
  const P = pg.querySelector('.politeN33'), D = pg.querySelector('.dropN33'), x = -168 + 158 * paw, y = 168 - 64 * paw - Math.sin(paw * Math.PI) * 10;
  pg.querySelector('.pawLN33').setAttribute('opacity', paw > .01 ? 0 : 1);
  P.innerHTML = paw > .01 ? pth(`M-214 190 Q${f(-190 + 40 * paw)} ${f(200 - 30 * paw)} ${f(x - 20)} ${f(y + 12)}`, 'none', 70, INK) + pth(`M-214 190 Q${f(-190 + 40 * paw)} ${f(200 - 30 * paw)} ${f(x - 20)} ${f(y + 12)}`, 'none', 60, CAT.fur) +
    g(`translate(${f(x)},${f(y)}) rotate(${f(-14 * paw)})`, ell(0, 0, 70, 40 + 6 * paw, CAT.white, 5.4) + pth('M-26 36 q-6 -19 0 -31 M2 39 q-4 -19 1 -33 M29 35 q0 -17 4 -29', 'none', 3.8)) : '';
  D.innerHTML = drop > .02 ? g(`translate(34,${f(92 + fall)}) scale(${f(drop)},${f(drop * (1 + .5 * Math.min(1, fall / 40)))})`, pth('M0 -18 C5 -6 11 0 11 8 C11 15 6 19 0 19 C-6 19 -11 15 -11 8 C-11 0 -5 -6 0 -18Z', '#bfe3f2', 3, '#4c86a3') + pth('M-5 8 q0 6 5 7', 'none', 2.4, '#fff')) : '';
}

// One tap, one trick; and after the last of them, Boots has to be very polite
// indeed.
function tapTrickN33(c) {
  const pg = c.pg, cat = pg.querySelector('.catN33'), n = pg._nextN33 || 0;
  if (!cat || cat.busyN32 || pg.classList.contains('preN33')) return;
  clearTimeout(pg._restN33);
  const T = TRICKS_N33[n], last = n === TRICKS_N33.length - 1, from = pg._bigN33 || REST_N33, to = [.36, .58, .8, 1][n], after = last ? 5000 : 0, END = T.ms + after;
  const draw = t => {
    if (t >= END) {
      mouseSetN33(pg);
      politeN33(pg, 0, 0, 0);
      bootsSetN33(cat, last ? REST_N33 : to, 0);
      return;
    }
    mouseSetN33(pg, t < T.ms ? n : -1, t);
    // Boots: bigger eyes, and a wiggle that is quicker and wider every time
    const wild = .35 + .24 * n, go = easeN32(t, 250, 800) * (1 - easeN32(t, T.ms - (last ? 60 : 500), T.ms)), u = t - T.ms;
    let big = from + (to - from) * easeN32(t, 250, 1100), shut = 0;
    if (u > 0) {
      // he freezes. One drop. Then up comes the paw, and his eyes go small again
      const paw = easeN32(u, 1900, 2350) - easeN32(u, 4150, 4600);
      big += .1 * easeN32(u, 0, 150) - (1.1 - REST_N33) * easeN32(u, 2500, 3600);
      shut = alongN32(u, [[2700, 0], [2790, 1], [2880, 0], [3060, 0], [3150, 1], [3240, 0]]);
      politeN33(pg, paw, easeN32(u, 500, 1250) * (u < 1960 ? 1 : 0), Math.max(0, u - 1400) ** 2 / 1700);
    }
    bootsSetN33(cat, big, Math.sin(t / (150 - 17 * n)) * wild * go, shut);
  };
  const cues = T.say.map(([t, w, x, y, size]) => [t, () => c.pop(x, y, w, size, 0, pg.querySelector('.pic svg'))]);
  const svg = pg.querySelector('.pic svg');
  if (last) cues.push([T.ms + 1900, () => c.pop(700, 520, 'plip', 34, 0, svg)], [T.ms + 2500, () => c.pop(300, 440, 'ahem.', 52, 0, svg)]);
  else if (n) cues.push([T.ms - 1300, () => c.pop(232, 96, 'wiggle…', 38 + n * 5, 0, svg)]);
  const stills = [[600], [800], [1400], [1500, T.ms + 1300, T.ms + 2450]][n];
  playN32(cat, c, END, draw, cues, stills, () => {
    pg._nextN33 = last ? 0 : n + 1;
    pg._bigN33 = last ? 0 : to;
    // left alone, he calms down again
    if (!last) pg._restN33 = setTimeout(() => calmN33(c), 9000);
  });
}
function calmN33(c) {
  const pg = c.pg, cat = pg.querySelector('.catN33'), from = pg._bigN33 || REST_N33;
  if (!cat || cat.busyN32) return;
  pg._nextN33 = pg._bigN33 = 0;
  playN32(cat, c, 900, t => bootsSetN33(cat, from + (REST_N33 - from) * easeN32(t, 0, 900), 0), [], []);
}

// Page 33, beside the words: big roar, little squeak. Big animals make low
// sounds and small ones high, because a big voice box shakes slowly and a
// small one fast; and bells are the same. Each column: the animal, the shape of
// its sound (the same stretch of time: a few slow waves, or many fast ones),
// and a bell that rings at about that pitch. Tap an animal and it sounds: its
// wave goes by, and the little red ball riding on it bobs slowly for the lion
// and very fast for the mouse. (All three waves go by at the same speed, as
// sounds really do.) Tap anywhere else to hear all three, one after another.
const SOUND_N33 = [
  { n: 1.5, x: 132, h: 21, word: 'ROAR!', size: 46, at: [106, 126], key: 'lionN33' },
  { n: 3.5, x: 328, h: 15, word: 'miaow', size: 36, at: [330, 150], key: 'catN33' },
  { n: 8, x: 490, h: 9, word: 'squeak', size: 24, at: [492, 170], key: 'mouseN33' }
];
// The wave of sound i, t milliseconds after it began (0: standing still), k
// times as high.
function waveN33(i, t, k) {
  const { n, x, h } = SOUND_N33[i], w = 124, go = t / 1000 * .62;
  let d = '';
  for (let j = 0; j <= 120; j++) { const u = j / 120; d += `${j ? 'L' : 'M'}${f(x - w / 2 + u * w)} ${f(258 - Math.sin((u - go) * n * Math.PI * 2) * h * k)}`; }
  const ball = 258 - Math.sin((1 - go) * n * Math.PI * 2) * h * k;
  return pth(d, 'none', 3.6, '#4f7fb0', { 'stroke-linejoin': 'round' }) + circ(x + w / 2, ball, 6, '#c23a2e', 1.8, SEPIA);
}
function vRoarN33() {
  let s = vigSheet('Big Roar, Little Squeak', 430, 32) + rct(30, 90, 540, 386, 'transparent', 0, 'none');
  const gy = 222, xs = SOUND_N33.map(q => q.x);
  s += ln(40, gy, 560, gy, SEPIA, 2.2) + rct(40, 290, 520, 12, '#8a6038', 2.2, SEPIA);
  const beast = [
    g(`translate(${xs[0] + 14},${gy}) scale(.215)`, fineLines(lion({ mouth: 'roar', eyes: 'cross' }), 1.9)),
    g(`translate(${xs[1] - 4},${gy}) scale(.56)`, fineLines(bootsCat('walk'), 1.2)),
    g(`translate(${xs[2]},${gy}) scale(.34)`, fineLines(mouse({ eyes: 'open' }), 1.5))
  ];
  const words = [note(xs[0] + 58, 118, 'ROAR!', 28, 'middle'), note(xs[1] + 4, 146, 'miaow', 26, 'middle'), note(xs[2] + 2, 166, 'squeak', 24, 'middle')];
  SOUND_N33.forEach((q, i) => {
    const w = [150, 130, 130][i];
    s += `<g class="soundN33" data-tap="${q.key}" data-px="${q.x}" data-py="150"${i === 1 ? ' data-hint="no"' : ''}>${rct(q.x - w / 2, 96, w, 308, 'transparent', 0, 'none')}<g class="beastN33">${beast[i]}</g><g class="wordN33">${words[i]}</g><g class="waveN33">${waveN33(i, 0, 1)}</g>${g(`translate(${q.x},302)`, `<g class="bellN33">${dv4Bell([104, 68, 42][i])}</g>`)}</g>`;
  });
  s += note(xs[0], 438, 'big: low', 24, 'middle') + note(xs[2] - 6, 438, 'small: high', 24, 'middle') + arrow(214, 430, 404, 430, 2.4);
  return `<g data-tap="allN33" data-hint="no" data-px="300" data-py="300">${s}${note(300, 470, 'Big things sound low; small things, high.', 24, 'middle')}</g>`;
}
// Sound the ones in the list, one after another.
function soundN33(c, list) {
  const sheet = c.svg, els = sheet.querySelectorAll('.soundN33'), ONE = 2000;
  playN32(sheet, c, ONE * list.length, t => {
    const at = Math.min(list.length - 1, Math.floor(t / ONE)), u = t - at * ONE;
    els.forEach((el, i) => {
      const on = i === list[at] && t < ONE * list.length, k = on ? easeN32(u, 0, 200) - easeN32(u, ONE - 260, ONE - 20) : 0;
      if (!on && !el._onN33) return;
      el._onN33 = on;
      el.querySelector('.waveN33').innerHTML = waveN33(i, on ? u * k : 0, 1 + .18 * k);
      // the animal shakes, and its bell swings, as fast as its sound
      const beat = [.9, 2, 4.4][i], q = SOUND_N33[i];
      el.querySelector('.bellN33').setAttribute('transform', `rotate(${f(k * Math.sin(u / 1000 * beat * Math.PI * 2) * [13, 15, 18][i])})`);
      const swell = k * (.05 + .03 * Math.sin(u / 1000 * beat * Math.PI * 4));
      el.querySelector('.beastN33').setAttribute('transform', k ? `translate(${q.x},222) scale(${f2N33(1 + swell)}) translate(${-q.x},-222)` : '');
      el.querySelector('.wordN33').setAttribute('opacity', on ? 0 : 1);
    });
  }, list.map((i, n) => [n * ONE + 60, () => c.pop(...SOUND_N33[i].at, SOUND_N33[i].word, SOUND_N33[i].size)]), list.map((i, n) => n * ONE + 900));
}
// Three figures after the point: for sizes that change only a little.
const f2N33 = v => Math.round(v * 1000) / 1000;
function tapLionN33(c) { soundN33(c, [0]); }
function tapCatN33(c) { soundN33(c, [1]); }
function tapMouseN33(c) { soundN33(c, [2]); }
function tapAllN33(c) { soundN33(c, [0, 1, 2]); }
