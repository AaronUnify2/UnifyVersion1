/* ---------- page 18: counting his coins ----------
   Page 18: “Boots marched straight in, and there sat the foreman, counting his
   coins: the very same sneaky seller from the market!” The long room over
   Boots's shoulder, just as it was; but now we count with him. Each tap on the
   table, and he puts one more coin on a pile in front of him: clink, and the
   number comes up big. At seven two enormous ears spring out from under his
   hat. He pushes one in, and the other grows; he pushes that in too, has a good
   look round, and goes on as if nothing had happened. After ten the pile slides
   away behind the others and he starts again. Tap his head and he twirls his
   moustache; the candle and Boots are as before. */
const X_Q4N18 = 834, K_Q4N18 = 1.46, Y_Q4N18 = 776, PILE_Q4N18 = 834, STEP_Q4N18 = 8;
// Where things are in his own size (his feet at 0,0): the picture's x and y.
const ownQ4N18 = (x, y) => [(x - X_Q4N18) / K_Q4N18, (y - Y_Q4N18) / K_Q4N18];
// His hands at rest: one up by his shoulder with a coin, the other at his moustache.
const REST_Q4N18 = { L: armAt(SELLER, 'coin420', -1)[1], R: [21 * .72, -304 + 21 * 1.51] };
// Just now: where his hands are, and how long his right forearm looks.
let HANDS_Q4N18 = { L: REST_Q4N18.L, R: REST_Q4N18.R, fore: 79 };
EXTRA_POSES.countQ4N18 = ({ sx, sy, side }) => {
  const h = side < 0 ? HANDS_Q4N18.L : HANDS_Q4N18.R;
  return [jointN20([sx, sy], h, side < 0 ? 43 : 45, side < 0 ? 48.6 : HANDS_Q4N18.fore, [side, .3]), h];
};
// Him without his hat, which goes on last, over his ears.
const BARE_Q4N18 = Object.assign({}, SELLER, { more: (x, y, r, e) => { const s = sellerHead(x, y, r, e); return s.slice(0, s.indexOf('<g ')); } });
// One enormous ear, at the side of his head (k: -1 or 1). u: how far out it is.
function earQ4N18(k, u, turn) {
  const S = OGRE.skin;
  let s = pth(`M${k * -2} -13 C${k * 20} -38 ${k * 50} -36 ${k * 60} -10 L${k * 45} -7 L${k * 50} 6 C${k * 34} 18 ${k * 12} 16 ${k * -2} 10Z`, S, 2);
  s += pth(`M${k * 8} -7 C${k * 22} -22 ${k * 37} -21 ${k * 44} -11 C${k * 32} -1 ${k * 20} 6 ${k * 8} 4Z`, OGRE.nose, 0, 'none', { opacity: .75 }) + pth(`M${k * 11} 0 l${k * 11} -10 M${k * 13} 2 l${k * 14} -5`, 'none', 1.5, SELLER_INK);
  return g(`translate(${k * 18},-283) rotate(${f(k * turn)}) scale(${f3N20(u)},${f3N20(.35 + .65 * u)})`, s);
}
// The coin in his fingers.
const fingerCoinQ4N18 = h => g(`translate(${f(h[0] - 2)},${f(h[1] - 13)})`, circ(0, 0, 9.5, '#f0c94e', 1.8) + circ(0, 0, 6.2, 'none', 1.2, '#b8902e') + star4(8, -8, 7, '#fff8d8'));
// All of him. o.L and o.R: his hands; o.coin: is there one in his fingers;
// o.ears: how far out each ear is; o.front: his hands are in front of his ears;
// o.hat: how far his hat has jumped.
function sellerQ4N18(o) {
  HANDS_Q4N18 = { L: o.L, R: o.R, fore: o.fore || 79 };
  let s = person(BARE_Q4N18, { arms: { L: 'countQ4N18', R: 'countQ4N18' }, face: o.face });
  const ears = o.ears || [0, 0];
  [-1, 1].forEach((k, i) => { if (ears[i] > .02) s += earQ4N18(k, ears[i], (o.flap || 0) - 8); });
  const cy = -304 + 21 * 1.15;
  s += g(`translate(${f(21 * .06)},${f(cy - 21 * .72 - (o.hat || 0))}) rotate(${f(-9 + (o.hat || 0) * .4)})`, sellerHatOnly(21));
  if (o.front) for (const k of [-1, 1]) {
    const shY = cy + 21 * .92 + 304 * .03, [e, h] = EXTRA_POSES.countQ4N18({ sx: k * 304 * .14 * .86, sy: shY + 304 * .03, side: k });
    s += limb(`M${f(e[0])} ${f(e[1])} L${f(h[0])} ${f(h[1])}`, 304 * .06, SELLER.shirt) + circ(h[0], h[1], 304 * .06 * .62, SELLER.skin, 2.2);
  }
  if (o.coin) s += fingerCoinQ4N18(o.L);
  return fineLines(s, .8);
}
// The pile he is counting: n coins, slid along by dx, the newest still bouncing.
function pileQ4N18(n, dx = 0, hop = 0) {
  const T = ROOM.table[2] + 6, r = 24;
  let s = '';
  for (let i = 0; i < n; i++) {
    const lag = dx ? -Math.min(10, dx * .2) * (i / 10) * (dx < 150 ? 1 : 0) : 0;
    s += coinTilt(PILE_Q4N18 + dx + lag + [0, 2, -2, 1, -1][i % 5], T - r * .32 - i * STEP_Q4N18 - (i === n - 1 ? hop : 0), r);
  }
  return s;
}
function pageQ4N18() {
  const X = X_Q4N18, seller = person(SELLER, { arms: { L: 'coin420', R: 'twirl' }, face: Object.assign({ look: -1 }, SELLER_FACE), altFace: { eyes: 'down', brows: 'cross', mouth: 'grin' } });
  let s = p4Page20();
  // him, by himself, so that he can be drawn again as he moves
  const was = `<g class="nod">${seller}</g>` + fingerCoinQ4N18(REST_Q4N18.L);
  s = s.replace(fineLines(was, .8), `<g class="manQ4N18">${fineLines(was, .8)}</g>`);
  // the pile goes behind the walls of coins; and the whole table counts
  const at = s.indexOf('<g data-tap="clink420"');
  s = s.slice(0, at) + '<g class="pileQ4N18" style="pointer-events:none"></g>' + s.slice(at);
  s = s.replace('<g data-tap="clink420" data-px="690" data-py="400">', `<g data-tap="clink420" data-px="690" data-py="400">${rct(540, 436, 500, 344, 'transparent', 0, 'none')}`);
  return s + `<g class="numQ4N18" style="pointer-events:none"></g>`;
}
// The number, big, by the fire. It stays until the next one, or fades.
function numberQ4N18(c, n) {
  const el = c.pg.querySelector('.numQ4N18');
  el.innerHTML = `<g transform="translate(1062,378)"><g class="bignumQ4N18"><text x="0" y="0" text-anchor="middle" font-family="${HAND}" font-weight="bold" font-size="${180}" fill="#b5342a" paint-order="stroke" stroke="#fff6dc" stroke-width="26" stroke-linejoin="round">${n}</text></g></g>`;
  clearTimeout(el.goQ4N18);
  el.goQ4N18 = setTimeout(() => { el.innerHTML = ''; }, 3000);
}
const FACE_Q4N18 = {
  rest: Object.assign({ look: -1 }, SELLER_FACE),
  down: { eyes: 'open', look: .5, lookDown: true, brows: 'puzzled', mouth: 'grin' },
  say: { eyes: 'open', look: .5, lookDown: true, brows: 'normal', mouth: 'talk' },
  eek: { eyes: 'wide', brows: 'shock', mouth: 'O' },
  hard: { eyes: 'closed', brows: 'cross', mouth: 'flat' },
  left: { eyes: 'open', look: -1, brows: 'worried', mouth: 'small' },
  right: { eyes: 'open', look: 1, brows: 'worried', mouth: 'small' }
};
// One coin on to the pile, t seconds in, from wherever his hand was.
function countPoseQ4N18(t, from, n) {
  const top = ownQ4N18(PILE_Q4N18 - 6, ROOM.table[2] - 6 - n * STEP_Q4N18), on = [top[0], top[1] + 2], over = [top[0] - 10, top[1] - 14], L = keyN20([[0, from], [.16, over], [.25, on], [.33, over], [.6, REST_Q4N18.L]], t);
  return { L, R: REST_Q4N18.R, coin: t < .25 || t > .5, face: FACE_Q4N18[t < .22 ? 'down' : t < .6 ? 'say' : 'rest'] };
}
// The ears, t seconds after they spring out.
function earsPoseQ4N18(t) {
  const spring = d => t < d ? 0 : 1 + Math.exp(-(t - d) * 7) * Math.cos((t - d) * 26) * -1;
  const inL = easeN20(t, 1.5, 1.68), grow = easeN20(t, 1.55, 1.7) * .45, inR = easeN20(t, 2.25, 2.45);
  const ears = [spring(0) * (1 - inL), spring(.05) * (1 + grow + Math.sin(t * 30) * .05 * (grow > .3 ? 1 : 0)) * (1 - inR)];
  const R0 = REST_Q4N18, L = keyN20([[.85, R0.L], [1.2, [-72, -300]], [1.45, [-66, -292]], [1.7, [-27, -286]], [3.75, [-27, -288]], [4.2, R0.L]], t);
  const R = keyN20([[.85, R0.R], [.98, [50, -244]], [1.25, [74, -300]], [1.5, [66, -292]], [1.66, [92, -296]], [2.15, [96, -298]], [2.45, [27, -286]], [3.75, [27, -288]], [4, [52, -250]], [4.2, R0.R]], t);
  const face = t < .75 ? FACE_Q4N18.rest : t < 1.45 ? FACE_Q4N18.eek : t < 1.72 ? FACE_Q4N18.hard : t < 2.2 ? FACE_Q4N18.eek : t < 2.55 ? FACE_Q4N18.hard : t < 3.1 ? FACE_Q4N18.left : t < 3.7 ? FACE_Q4N18.right : FACE_Q4N18.rest;
  return { L, R, fore: 79 - 26 * (easeN20(t, .9, 1.2) - easeN20(t, 3.9, 4.2)), coin: t < .85 || t > 4.15, face, ears, flap: Math.sin(t * 22) * 7 * Math.exp(-t * 1.6) + (t > .75 && t < 1.4 ? Math.sin(t * 40) * 3 : 0), hat: Math.max(0, 15 * humpN20(t, 0, .3) + 7 * easeN20(t, .1, .3) * (1 - easeN20(t, 2.3, 2.45))), front: t > .98 && t < 4 };
}
// Plays draw(t) for a while. A new play takes over from the old one.
function playQ4N18(pg, secs, draw, done) {
  const me = pg.playQ4N18 = {}, t0 = performance.now();
  const step = now => {
    if (pg.playQ4N18 !== me || !pg.isConnected || !pg.classList.contains('current')) return;
    const t = Math.max(0, now - t0) / 1000;
    draw(Math.min(t, secs));
    if (t < secs) requestAnimationFrame(step); else if (done) done();
  };
  requestAnimationFrame(step);
}
function tapCountQ4N18(c) {
  const pg = c.pg, man = pg.querySelector('.manQ4N18'), pile = pg.querySelector('.pileQ4N18');
  if (pg.busyQ4N18) return;
  if (!pg.restQ4N18) pg.restQ4N18 = man.innerHTML;
  const him = pg.querySelector('[data-tap="twirl420"]');
  him.classList.remove('cheer');
  // the one before, if it is still on its way, is there now
  const n = pg.countQ4N18 = (pg.countQ4N18 || 0) + 1, from = pg.handQ4N18 || REST_Q4N18.L, still = () => { man.innerHTML = pg.restQ4N18; pg.handQ4N18 = null; };
  const rest = () => { still(); pg.busyQ4N18 = false; };
  const clear = () => { pile.innerHTML = ''; pg.countQ4N18 = 0; };
  if (n === 7 || n === 10) pg.busyQ4N18 = true;
  if (reduceMotion.matches) {
    pile.innerHTML = pileQ4N18(n); numberQ4N18(c, n);
    if (n === 7) {
      man.innerHTML = sellerQ4N18(earsPoseQ4N18(1.3)); c.pop(834, 262, 'boing!', 56);
      c.later(rest, 1900);
    } else if (n === 10) c.later(() => { clear(); pg.busyQ4N18 = false; }, 1800);
    return;
  }
  pile.innerHTML = pileQ4N18(n - 1);
  let placed = false;
  const place = t => {
    const p = countPoseQ4N18(t, from, n);
    pg.handQ4N18 = p.L;
    man.innerHTML = sellerQ4N18(p);
    if (t >= .25) pile.innerHTML = pileQ4N18(n, 0, 12 * humpN20(t, .27, .4));
    if (t >= .25 && !placed) {
      placed = true;
      numberQ4N18(c, n);
      // one “clink!” at a time, however fast the taps come
      if (!(performance.now() - pg.clinkQ4N18 < 900)) { pg.clinkQ4N18 = performance.now(); c.pop(690, 412, 'clink!', 36); }
      c.sparks(PILE_Q4N18, ROOM.table[2] - n * STEP_Q4N18, 5, ['#f0c94e', '#fff3c0', '#e6bd55'], 60, 1);
    }
  };
  if (n === 7) {
    c.pop(834, 262, 'BOING!', 74, 720);
    c.pop(640, 360, 'pop!', 44, 2280);
    c.pop(940, 286, 'boing!', 46, 2340);
    c.pop(950, 340, 'pop!', 44, 3080);
    c.pop(834, 262, 'la la la…', 40, 3400);
    playQ4N18(pg, 4.9, t => { if (t < .68) place(t); else man.innerHTML = sellerQ4N18(earsPoseQ4N18(t - .7)); }, rest);
  } else if (n === 10) {
    c.later(() => c.sparks(PILE_Q4N18, 430, 18, ['#f0c94e', '#fff3c0', '#e6bd55'], 170, 1.4), 300);
    c.pop(834, 262, 'all mine!', 46, 900);
    playQ4N18(pg, 2.5, t => {
      if (t < .62) { place(t); return; }
      // he gives it a push, and away it slides behind the others
      const go = easeN20(t, 1.35, 1.95), side = ownQ4N18(PILE_Q4N18 - 36, 480), L = keyN20([[.62, REST_Q4N18.L], [1.0, REST_Q4N18.L], [1.3, side], [1.5, [side[0] + 34, side[1]]], [1.6, [side[0] + 30, side[1] - 4]], [2, REST_Q4N18.L]], t);
      man.innerHTML = sellerQ4N18({ L, R: REST_Q4N18.R, coin: t < 1 || t > 1.9, face: FACE_Q4N18[t > 1 && t < 2.1 ? 'down' : 'rest'] });
      pile.innerHTML = t < 2.1 ? pileQ4N18(10, 162 * go) : '';
    }, () => { clear(); rest(); });
    c.pop(690, 400, 'ssshhh…', 38, 1400);
  } else playQ4N18(pg, .66, place, still);
}
function tapTwirlQ4N18(c) {
  const pg = c.pg;
  if (pg.busyQ4N18 || pg.handQ4N18) return;
  tapTwirl420(c);
}
