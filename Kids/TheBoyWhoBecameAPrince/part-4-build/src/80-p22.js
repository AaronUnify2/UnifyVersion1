/* ---------- page 22: he couldn't quite ask ----------
   Page 22: “And he was far too embarrassed to ask the king for help,” chuckled
   the ogre. The picture is p4Page23's. Two things happen in the round picture,
   turn and turn about, and each ends where it began:
   he tiptoes off towards the palace with his letter, goes redder and redder,
   squeaks, and dives back into the hay with his legs in the air;
   and a cow eats the hay he is hiding behind, looks at him, is very sorry, and
   pushes another haystack in front of him.
   Tap the ogre for a proper belly laugh: everything in the room jumps at each
   HO, and then he has the hiccups. */

/* ---- the old lord, moving ---- */
const REDS_Q4N22 = ['#f2b9a2', '#f09c86', '#ec7a66', '#e35646'];
const SHY_Q4N22 = { eyes: 'open', look: -1, brows: 'worried', mouth: 'small', specs: true, old: true, red: true };
// As he stands behind the hay in the picture, but with any face, and as red as you like.
function stillLordQ4N22(face, red = 0) {
  const lord = person(Object.assign({}, OLD_LORD, { skin: REDS_Q4N22[red] }), { face: Object.assign({}, SHY_Q4N22, face), arms: { L: 'book', R: 'book' }, between: g('translate(-9,-150) rotate(-7)', unsentLetter4(58)) });
  return g('translate(-62,384) rotate(-4) scale(1.9)', fineLines(lord, .85));
}
// On the move: q.x, q.y is the ground under him (or, for a dive, his hips), k his
// size; feet and hands are measured from his hips, at size 1.
function movingLordQ4N22(q) {
  const H = OLD_LORD.H, r = OLD_LORD.headR * (q.swell || 1), sp = Object.assign({}, OLD_LORD, { skin: REDS_Q4N22[q.red || 0], headR: r }), k = q.k, at = p => [q.x + p[0] * k, q.y + p[1] * k];
  const sh = -H * sp.torso, shW = H * .126, low = H * .2, bw = shW * 1.06;
  // the long coat over his hips, its lapels, his cravat and his owl
  const coat = () => g(`rotate(${f(q.lean || 0)})`, (q.upsideDown ? '' : pth(`M${f(-shW * .9)} ${f(-H * .06)} L${f(-bw)} ${f(low)} Q0 ${f(low + 8)} ${f(bw)} ${f(low)} L${f(shW * .9)} ${f(-H * .06)}`, LORD_GREEN, 2.5) + rct(-shW * .88, sh + H * .1, shW * 1.76, -sh - H * .03, LORD_GREEN, 0, 'none')) +
    ln(0, sh + H * .1, 0, q.upsideDown ? 0 : low + 3, INK, 1.6) + OLD_LORD.front({ H, r: OLD_LORD.headR, shW, shY: sh }));
  const t = figN20(sp, { x: q.x, y: q.y, k, lean: q.lean || 0, tilt: q.tilt || 0, dir: -1, feet: q.feet.map(p => [...at(p), p[2] || 0]), hands: q.hands.map(at), elbow: q.elbow, face: Object.assign({}, SHY_Q4N22, q.face), overLegs: coat });
  const [lx, ly] = at(q.letter);
  const s = t.body + g(`translate(${f(lx)},${f(ly)}) rotate(${f(q.letter[2])}) scale(${f3N20(k)})`, unsentLetter4(58)) + t.hands;
  return { s: fineLines(s, .85), head: t.head };
}
// Bits of hay thrown up from x, y, t seconds ago.
function hayBitsQ4N22(x, y, t, n, seed) {
  if (t < 0 || t > 1.1) return '';
  const q = rng(seed);
  let d = '';
  for (let i = 0; i < n; i++) {
    const vx = (q() - .5) * 420, vy = -180 - q() * 260, a = q() * 6.3 + t * (q() - .5) * 14, l = 9 + q() * 10, px = x + vx * t, py = y + vy * t + 430 * t * t;
    d += `M${f(px - Math.cos(a) * l)} ${f(py - Math.sin(a) * l)} L${f(px + Math.cos(a) * l)} ${f(py + Math.sin(a) * l)} `;
  }
  return g('', pth(d, 'none', 5.5, '#8a6a2a') + pth(d, 'none', 3, '#efd27c'), { opacity: f3N20(Math.min(1, (1.1 - t) * 3)) });
}
// The haystack, as in the picture: sx, sy squash it on its foot, about x = 40.
function hayQ4N22(sx = 1, sy = 1, dx = 0, turn = 0) {
  if (sx < .02) return '';
  return g(`translate(${f(40 + dx)},346) rotate(${f(turn)}) scale(${f3N20(sx)},${f3N20(sy)}) translate(56,0) scale(1.34)`, HAY_Q4N22.s || (HAY_Q4N22.s = fineLines(hayHeap4(), .85)));
}
const HAY_Q4N22 = {};
// The cow, with her head on a neck: down and up, and chewing. straw: a wisp in her mouth.
function cowQ4N22(x, gy, k, o = {}) {
  const whole = cow(0, 0, 1), i = whole.lastIndexOf('<g', whole.indexOf('translate(-95')), body = whole.slice(whole.indexOf('>') + 1, i), hd = whole.slice(i, whole.lastIndexOf('</g>'));
  const wisp = o.straw ? pth('M-92 -60 l-16 7 M-90 -58 l-13 13 M-58 -59 l17 5 M-60 -57 l12 12', 'none', 4.4, '#8a6a2a') + pth('M-92 -60 l-16 7 M-90 -58 l-13 13 M-58 -59 l17 5 M-60 -57 l12 12', 'none', 2.4, '#efd27c') : '';
  const c = o.chew || 0;
  return g(`translate(${f(x)},${f(gy)}) scale(${k})`, body + g(`translate(${f(c * 3)},${f((o.nod || 0))}) rotate(${f(o.tilt || 0)} -74 -70)`, wisp + hd + (o.sorry ? pth('M-86 -91 l9 -3 M-62 -91 l-9 -3', 'none', 2.2, '#6b4a2e') : '')));
}

/* ---- one: “I'll just… um…” ---- */
const ASK_Q4N22 = 5.9;
function askQ4N22(t) {
  let lord = '', bits = '', hay = [1, 1, 0, 0];
  if (t < .45) {
    // looks out, one way and the other
    lord = stillLordQ4N22({ look: t < .2 ? 1 : -1, brows: 'shock' });
  } else if (t < 3.42) {
    // on the tips of his toes, up the road towards the palace
    const w = easeN20(t, .45, 1.95), walking = t < 1.95, ph = Math.min(1, (t - .45) / 1.5) * Math.PI * 5, k = 1.9 - .74 * w, x = -62 - 42 * w, gy = 384 - 244 * w;
    const red = t < 2.05 ? 0 : t < 2.5 ? 1 : t < 2.95 ? 2 : 3, hips = 106;
    const step = i => { const a = ph + i * Math.PI, up = walking ? Math.max(0, Math.sin(a)) : 0; return [(i ? 17 : -17) + (walking ? -Math.cos(a) * 12 : 0), hips - 8 - up * 34, 24 - up * 20]; };
    const shake = red > 1 ? Math.sin(t * 58) * (red - 1) * 1.5 : 0, puff = red ? humpN20(t, 2.05 + (red - 1) * .45, 2.35 + (red - 1) * .45) * .12 : 0, out = easeN20(t, 1.95, 2.2);
    const m = movingLordQ4N22({ x: x + shake, y: gy - hips * k - (walking ? Math.abs(Math.sin(ph)) * 7 * k : 0), k, lean: walking ? -5 : 3 * out, tilt: walking ? -5 : 5 * out, feet: [step(0), step(1)], red, swell: 1 + [0, .1, .26, .46][red] * out + puff,
      hands: [[-22 - 30 * out, -44 - 8 * out], [18 - 42 * out, -40 + 2 * out]], letter: [-6 - 36 * out, -40 - 6 * out, -7 - 6 * out],
      face: walking ? { look: -1 } : { eyes: red === 3 ? 'wide' : red === 2 ? 'down' : 'open', look: -1, mouth: red === 3 ? 'O' : red === 2 ? 'flat' : 'say', brows: red === 3 ? 'shock' : 'worried' } });
    lord = m.s;
    // as hot as a kettle
    if (red === 3) for (const s of [-1, 1]) for (const d of [0, .17]) {
      const u = ((t - 2.95 + d) % .34) / .34, px = m.head[0] + s * (34 * k * 1.3 + u * 40), py = m.head[1] - 20 - u * 34;
      lord += circ(px, py, 8 + u * 11, '#fff', 2.6, '#6f7d88', { opacity: f3N20(1 - u * u * u) });
    }
  } else if (t < 5.12) {
    // up, over, and head first into the top of the hay
    const u = Math.min(1, (t - 3.42) / .5), e = u * u * (3 - 2 * u), inn = easeN20(t, 4.92, 5.12), k = 1.16 + .36 * e;
    const x = -104 + 200 * e, y = 17 - Math.sin(u * Math.PI) * 170 * (1 - u * .35) - 20 * e + inn * 300, turn = e * 176;
    const kick = t > 3.92 ? 1 : 0, a = t * 17, bend = (1 - e), th = turn * Math.PI / 180, rot = p => [p[0] * Math.cos(th) - p[1] * Math.sin(th), p[0] * Math.sin(th) + p[1] * Math.cos(th)];
    const legs = [0, 1].map(i => { const s = i ? 1 : -1, p = rot([s * (17 + 10 * e) + (kick ? Math.sin(a + i * 2.4) * 22 : 0), 98 - (kick ? 12 + Math.cos(a + i * 2.8) * 16 : bend * 20)]); return [p[0], p[1], turn + (kick ? Math.sin(a + i) * 22 : 0)]; });
    const m = movingLordQ4N22({ x, y, k, lean: turn, tilt: turn, upsideDown: u > .45, feet: legs, red: 3, swell: 1.3, hands: [rot([-26, -112]), rot([14, -116])], elbow: [rot([-1, 0]), rot([1, 0])], letter: [...rot([-6, -116]), turn - 8], face: { eyes: 'closed', mouth: 'O', brows: 'shock' } });
    lord = m.s;
    bits = hayBitsQ4N22(96, 6, t - 3.86, 26, 5) + hayBitsQ4N22(96, 2, t - 4.96, 12, 9);
    const q = t - 3.86, w = q > 0 ? Math.exp(-q * 4.5) * Math.cos(q * 24) : 0;
    hay = [1 + .07 * w, 1 - .11 * w, 0, kick ? Math.sin(a) * .7 : 0];
  } else {
    // and up he comes behind it, as if nothing had happened
    const u = easeN20(t, 5.12, 5.62);
    lord = g(`translate(${f(96 * (1 - u))},${f(250 * (1 - u))})`, stillLordQ4N22({ look: t < 5.66 ? 1 : -1, brows: 'worried' }, t < 5.4 ? 2 : t < 5.7 ? 1 : 0));
    bits = hayBitsQ4N22(96, 2, t - 4.96, 12, 9);
  }
  return { lord, hay: hayQ4N22(...hay), front: bits };
}

/* ---- two: the cow ---- */
const COW_Q4N22 = 6.3;
function cowSceneQ4N22(t) {
  // four mouthfuls, and it's gone
  const bites = [.85, 1.25, 1.65, 2.05], left = [1, .8, .58, .34, 0];
  let n = 0; while (n < 4 && t > bites[n] + .16) n++;
  const last = n ? bites[n - 1] + .16 : 0, w = n ? Math.exp(-(t - last) * 9) * Math.cos((t - last) * 30) : 0;
  let size = left[n], hay = size ? hayQ4N22(size + .05 * w, size - .07 * w) : '', front = '';
  // where her nose is
  const edge = i => [248, 205, 150, 92, 168][i];
  let nose = t < .7 ? 620 - 372 * easeN20(t, 0, .7) : keyN20([[.7, 248], [.95, 248], [1.15, 205], [1.35, 205], [1.55, 150], [1.75, 150], [1.95, 96], [2.15, 96], [2.55, 178]], t);
  const munching = bites.some(b => Math.abs(t - b - .1) < .17), nod = Math.max(0, ...bites.map(b => humpN20(t, b - .12, b + .3))) * 20;
  let o = { nod, tilt: nod * .5, straw: n > 0 && t < 3.05, chew: t > 2.2 && t < 3.05 ? Math.sin(t * 26) : 0 }, stop = Math.abs(Math.sin(t * 11)) * 5;
  let face = {}, red = 0;
  if (t > .25) face = { look: 1, brows: 'shock' };
  if (t > 2.3) { face = { eyes: 'wide', brows: 'shock', mouth: 'O' }; red = t < 2.7 ? 1 : t < 3.1 ? 2 : 3; }
  // a look at each other; and off she trots
  if (t > 3.05) o = { tilt: t < 3.75 ? 13 * easeN20(t, 3.05, 3.2) : 0, sorry: true };
  if (t > 3.65) nose = 178 + 480 * easeN20(t, 3.65, 4.2);
  // back she comes, pushing another one
  if (t > 4.2) {
    const u = easeN20(t, 4.3, 5.1), dx = 520 * (1 - u);
    nose = 246 + dx; size = 1;
    const b = t > 5.1 ? Math.exp(-(t - 5.1) * 6) * Math.cos((t - 5.1) * 26) : 0;
    hay = hayQ4N22(1 - .05 * b, 1 + .05 * b, dx, u < 1 ? Math.sin(t * 20) * 1.2 : 0);
    o = { nod: 6, tilt: u < 1 ? -8 : 8 * humpN20(t, 5.15, 5.6) };
    front = hayBitsQ4N22(120, 200, t - 5.06, 14, 21);
    if (t > 4.95) { face = { look: 1, eyes: 'open', mouth: 'smile', brows: 'worried' }; red = t < 5.25 ? 2 : t < 5.7 ? 1 : 0; }
    if (t > 5.6) nose = 246 + 420 * easeN20(t, 5.6, 6.2);
  }
  if (t > 6.1) face = {};
  const moving = t < .7 || t > 3.65;
  const beast = nose < 560 ? cowQ4N22(nose + 141, 326 - (moving ? stop : 0), 1.9, o) : '';
  front = beast + bites.map((b, i) => hayBitsQ4N22(edge(i) - 10, 190 + i * 24, t - b - .14, 8, 40 + i)).join('') + front;
  const lx = red === 3 && t < 4.2 ? Math.sin(t * 50) * 1.6 : 0;
  return { lord: g(`translate(${f(lx)},0)`, stillLordQ4N22(face, red)), hay, front };
}
function setSceneQ4N22(el, parts) {
  for (const k in parts) { const e = el.querySelector(`.${k}Q4N22`); if (e.kept !== parts[k]) { e.kept = parts[k]; e.innerHTML = parts[k]; } }
}
const SCENE0_Q4N22 = () => ({ lord: stillLordQ4N22({}), hay: hayQ4N22(), front: '' });
function tapRoundQ4N22(c) {
  const el = c.el;
  if (el.busyQ4N22) return;
  el.busyQ4N22 = true;
  const second = el.turnQ4N22 = !el.turnQ4N22, draw = second ? askQ4N22 : cowSceneQ4N22, end = () => { setSceneQ4N22(el, SCENE0_Q4N22()); el.busyQ4N22 = false; };
  if (reduceMotion.matches) {
    // two still moments instead
    setSceneQ4N22(el, draw(second ? 2.7 : 2.95));
    if (second) c.pop(900, 250, 'I’ll just… um…', 42); else c.pop(930, 170, 'oh dear…', 42);
    c.later(end, 2200);
    return;
  }
  if (second) {
    c.pop(900, 200, 'I’ll just…', 46, 1850);
    c.pop(1000, 290, 'um…', 44, 2450);
    // (the words get out of his way)
    c.later(() => c.svg.querySelectorAll('.pop').forEach(e => { if (/just|um/.test(e.textContent)) e.remove(); }), 3420);
    c.pop(960, 130, 'eep!', 62, 3350);
    c.pop(1010, 330, 'rustle, rustle', 34, 4300);
  } else {
    c.pop(1020, 310, 'munch', 38, 850); c.pop(960, 235, 'munch', 42, 1300); c.pop(890, 155, 'munch!', 48, 1750);
    c.pop(690, 160, 'oh dear…', 46, 2750);
    c.pop(960, 460, 'moo?', 46, 3150);
    c.pop(880, 170, 'there!', 44, 5050);
  }
  playN20(c.pg, 0, second ? ASK_Q4N22 : COW_Q4N22, t => setSceneQ4N22(el, draw(t)), end);
}

/* ---- the picture ---- */
// The ogre in three moods, for the laugh, with his tummy and his hat loose.
function laughingOgreQ4N22() {
  const base = { arms: { L: 'hip', R: 'at423' }, eyes: 'side', look: 1, down: 2, mouth: 'boast', tilt: 5, noLegs: true };
  let s = ogre(base);
  const loose = h => { const a = h.lastIndexOf('<g transform="translate(6,-90) rotate(-9)">'); return h.slice(0, a) + '<g class="hatQ4N22">' + h.slice(a) + '</g>'; };
  const plain = ogreHead(base), moods = `<g class="calmQ4N22">${loose(plain)}</g><g class="hahaQ4N22">${loose(ogreHead({ eyes: 'closed', mouth: 'roar', tilt: 5 }))}</g><g class="hicQ4N22">${loose(ogreHead({ eyes: 'wide', mouth: 'small', tilt: 0 }))}</g>`;
  s = s.replace(plain, () => moods);
  // his tummy: from his shirt up to where the coat begins
  const a = s.indexOf('<path d="M-128 -428'), b = s.indexOf('<path d="M-66 -436');
  return s.slice(0, a) + `<g class="tumQ4N22">${s.slice(a, b)}</g>` + s.slice(b);
}
function pageQ4N22() {
  let s = g('translate(-60,-60) scale(1.5)', fineLines(longRoom({ light: 'rain', noTable: true, noBooks: true, noPortrait: true }), .8));
  const O = 'translate(226,905) scale(1.48)';
  s += `<g data-tap="heh423" data-px="230" data-py="140">${g(O, `<g class="hoQ4N22">${fineLines(laughingOgreQ4N22(), .85)}</g>`)}</g>`;
  // what he is telling Boots about
  let round = shyLord423(786, 376, 334);
  const a = round.indexOf('<g class="duck423">'), b = round.indexOf('</g><circle', a);
  const now = SCENE0_Q4N22();
  round = round.slice(0, a) + `<g class="lordQ4N22">${now.lord}</g><g class="hayQ4N22">${now.hay}</g><g class="frontQ4N22"></g>` + round.slice(b);
  s += `<g data-tap="duck423" data-px="760" data-py="330"><g class="frameQ4N22">${round}</g></g>`;
  // his finger, pointing the poor old man out
  s += `<g pointer-events="none">${g(O, `<g class="hoQ4N22">${fineLines(ogreArm(1, 'at423'), .85)}</g>`)}</g>`;
  // Boots, who does not think it is funny
  return s + `<g data-tap="flat423" data-px="150" data-py="560"><g class="bootsQ4N22">${g('translate(150,956) scale(3.1)', fineLines(bootsEarsBack4('upRight'), .62))}</g></g>`;
}
function tapHoQ4N22(c) {
  if (c.pg.classList.contains('hohoQ4N22')) return;
  c.once(c.pg, 'hohoQ4N22', 4300);
  if (reduceMotion.matches) { c.pop(480, 130, 'HO HO HO!', 60); return; }
  c.pop(430, 170, 'HO', 58, 60); c.pop(530, 130, 'HO', 72, 660); c.pop(650, 190, 'HO!', 96, 1260);
  c.pop(450, 200, 'hic!', 66, 2880);
}
const TAPS_Q4N22 = { duck423: tapRoundQ4N22, flat423: tapFlat423, heh423: tapHoQ4N22, rideQ4N22: tapRideQ4N22 };

/* ---- beside the words: the letter goes all the way ----
   At every inn the tired horse stays behind, and a fresh one takes the letter on. */
const HORSES_Q4N22 = ['#b07c4c', '#f4efe6', '#6a5a52', '#d9b27a'];
function vigQ4N22() {
  const s = dv4Letter(), head = vigSheet('A Letter Never Gets Tired', 423, 30);
  return head + `<g data-tap="rideQ4N22" data-px="300" data-py="120">${rct(30, 66, 540, 400, 'transparent', 0, 'none')}${s.slice(head.length)}<g class="rideQ4N22"></g></g>`;
}
function rideDrawQ4N22(t) {
  const X = [84, 190, 300, 410, 506], LEG = .82, STOP = .3, K = .27;
  const small = (x, i, tired, y = 0) => g(`translate(${f(x)},${f(151 - y)}) scale(${K})`, fineLines(dv4PostHorse(HORSES_Q4N22[i], tired), 1.7));
  let s = '', i = Math.min(3, Math.floor(t / (LEG + STOP))), u = t - i * (LEG + STOP), e = easeN20(u, 0, LEG), fade = 1 - easeN20(t, 5, 5.4);
  // the ones who have done their bit
  for (let j = 0; j < i; j++) s += small(X[j + 1] - 34, j, true);
  const there = i === 3 && u >= LEG, changing = i < 3 && u >= LEG, hop = changing || there ? 0 : Math.abs(Math.sin(u * 15)) * 5;
  let x = X[i] + (X[i + 1] - X[i]) * e, lx = x + 2, ly = 108 - hop;
  if (changing) {
    // over goes the letter, from the tired horse to the fresh one
    const v = (u - LEG) / STOP;
    s += small(x - 34 * v, i, v > .4) + small(x, i + 1, false);
    ly -= Math.sin(v * Math.PI) * 14;
  } else s += small(x, i, there);
  if (there) ly -= humpN20(u, LEG, LEG + .5) * 14;
  s += g(`translate(${f(lx)},${f(ly)}) rotate(${f(-4 + Math.sin(t * 9) * 4)})`, unsentLetter4(36));
  return g('', s, { opacity: f3N20(fade) });
}
function tapRideQ4N22(c) {
  const el = c.el.querySelector('.rideQ4N22');
  if (el.busyQ4N22) return;
  el.busyQ4N22 = true;
  const end = () => { el.innerHTML = ''; el.busyQ4N22 = false; };
  if (reduceMotion.matches) { el.innerHTML = rideDrawQ4N22(4.6); c.later(end, 2600); return; }
  playN20(c.pg, 0, 5.4, t => { el.innerHTML = rideDrawQ4N22(t); }, end);
}
