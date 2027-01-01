/* ---------- page 34 ---------- */
// …and GULP! That was the end of the ogre. The page opens just before it
// happens: the mouse taking a bow on top of the ogre's great big coat, and
// Boots behind it, wiggling. One tap (or five seconds of nobody tapping) and
// off it goes. All of it happens behind the coat, where nobody can see. When it
// is over, the picture is the one that is printed: the room gone golden, and
// Boots on the coat, with a round tummy, licking a paw.

// Where things are. The coat's foot is at coat; seat is where Boots sits on it
// at the end, and hat is where the hat comes down.
const AT_N34 = { coat: [786, 764], seat: [772, 680, 2.45], hat: [1128, 764], ready: [802, 494, .37], k: 2.7 };
// When things happen, in milliseconds.
const WHEN_N34 = { crouch: 1500, leap: 1760, top: 2330, down: 2760, jump: 4520, gulp: 4880, up: 6900, walk: 7750, out: 8900, lick: 9150, pat: 10150, hop: 11250, sit: 11700, hat: 12050, land: 12600, end: 13100 };

// The coat: w and h stretch it. Heaped up it is as big as a haystack; with a
// cat on it, it is a cushion.
const coatN34 = fineN34 => fineLines(ogreClothes4({ noHat: true }), fineN34);
const coatAtN34 = (w, h, dy = 0, turn = 0) => `translate(${AT_N34.coat[0]},${f(AT_N34.coat[1] + dy)}) rotate(${f(turn)}) scale(${f2N33(w)},${f2N33(h)})`;
const HEAP_N34 = [2.35, 3.15], SAT_N34 = [2.15, 1.58];

// Boots on two legs, on the way from one of his poses (a) to another (b), with
// his tummy as round as round is (0 to 1).
BOOTS_POSES.springN34 = {
  facing: 0, H: [0, -60], S: [0, -108], wh: 25, ws: 19, head: [0, -130, 0],
  legs: [[[-10, -60], [-34, -50], [-40, -26]], [[10, -60], [34, -50], [40, -26]]],
  arms: [[[-16, -102], [-44, -116], [-54, -148], true], [[16, -102], [44, -116], [54, -148], true]],
  tail: 'M16 -50 C42 -50 56 -74 50 -100 C46 -116 32 -114 36 -104'
};
BOOTS_POSES.lickN34 = Object.assign({}, BOOTS_POSES.stand, {
  head: [-3, -126, -8],
  arms: [[[-16, -98], [-36, -82], [-27, -66]], [[16, -98], [36, -108], [9, -119]]]
});
BOOTS_POSES.patAN34 = Object.assign({}, BOOTS_POSES.stand, { arms: [[[-16, -98], [-40, -84], [-15, -70]], [[16, -98], [42, -88], [30, -82]]] });
BOOTS_POSES.patBN34 = Object.assign({}, BOOTS_POSES.stand, { arms: [[[-16, -98], [-42, -88], [-30, -82]], [[16, -98], [40, -84], [15, -70]]] });
function bootsN34(a, b, k, o = {}) {
  const A = BOOTS_POSES[a], B = BOOTS_POSES[b], mix = (u, v) => typeof u === 'number' ? u + (v - u) * k : Array.isArray(u) ? u.map((w, i) => mix(w, v[i])) : u;
  const P = {};
  for (const n in A) P[n] = n === 'tail' ? A.tail : mix(A[n], B[n]);
  P.facing = A.facing;
  BOOTS_POSES.nowN34 = P;
  const F = CAT.fur, full = o.full || 0, [hx, hy] = P.H, x = hx + P.facing * 8;
  const tummy = full ? ell(x, hy - 13, 27 + 4 * full, 25 + 3 * full, F, 2.4) + ell(x + P.facing * 7, hy - 12, 20, 20, CAT.white, 0, 'none') : '';
  return bootsUp('nowN34', { eyes: o.eyes || 'open', between: tummy });
}
// Boots at the end: page 34's cat with the hiccups, and a round tummy.
function bootsFullN34() {
  return bootsHic431().replace(/(<path d="M-12 -58 C-16 -40[^>]*>)/, `$1${ell(0, -26, 31, 25, CAT.fur, 2.4) + ell(0, -26, 21, 20, CAT.white, 0, 'none')}`);
}
// One of his boots, sole up, sticking out from behind the coat.
const bootUpN34 = turn => g(`rotate(${turn}) scale(2.6)`, limb('M0 30 L0 0', 15, CAT.fur) + g('translate(0,-34) scale(1,-1)', pth('M-9 -26 L9 -26 L10 -11 C18 -11 25 -7 26 0 L-9 0Z', LEATHER.boot, 2.2) + pth('M-12 -34 L12 -34 L10 -22 L-10 -22Z', LEATHER.cuff, 2) + ln(-9, 0, 26, 0, LEATHER.sole, 3.4) + rct(-3, -15, 6, 6, GOLD, 1.3)));

// Everything that moves, t milliseconds in: what is behind the coat, the coat,
// the mouse, what is in front of it, the hat, and how golden the light is.
function momentN34(t) {
  const W = WHEN_N34, [cx, cy] = AT_N34.coat, out = { back: '', front: '', hat: '', gold: easeN32(t, W.gulp + 900, W.pat), sway: 0, big: .8, cat: 0, catY: 0 };
  // Boots, getting ready: behind the coat, his bottom in the air
  if (t < W.leap) {
    out.cat = 1;
    out.sway = Math.sin(t / 95) * (.55 + .45 * easeN32(t, 0, 900)) * (1 - easeN32(t, W.crouch - 120, W.crouch));
    out.big = .8 + .25 * easeN32(t, 200, 1200);
    out.catY = 26 * easeN32(t, W.crouch, W.crouch + 200) - 40 * easeN32(t, W.leap - 60, W.leap);
  } else if (t < W.down) {
    // and the LEAP: up, and up, and down behind the coat
    const k = t < W.top ? 1 - (1 - (t - W.leap) / (W.top - W.leap)) ** 2 : 1 - ((t - W.top) / (W.down - W.top)) ** 2;
    out.back += g(`translate(${f(cx - 8)},${f(t < W.top ? 830 - 210 * k : 1040 - 420 * k)}) scale(${AT_N34.k})`, fineLines(bootsN34('springN34', 'springN34', 0, { eyes: 'wide' }), .8));
  } else if (t < W.jump) {
    // a tail here, and a pair of boots there
    const u = t - W.down, tail = alongN32(u, [[60, 0], [260, 1], [900, 1], [1060, 0]]), kick = alongN32(u, [[720, 0], [920, 1], [1560, 1], [1720, 0]]);
    if (tail > 0) out.back += g(`translate(${f(cx - 120)},${f(590 - 20 * tail + 130 * (1 - tail))}) rotate(${f(Math.sin(u / 55) * 22)}) scale(${AT_N34.k})`, pth('M0 30 C0 -6 -16 -18 -6 -44 C0 -58 14 -54 10 -42', 'none', 14, INK) + pth('M0 30 C0 -6 -16 -18 -6 -44 C0 -58 14 -54 10 -42', 'none', 9, CAT.fur) + pth('M0 30 C0 -6 -16 -18 -6 -44 C0 -58 14 -54 10 -42', 'none', 9, CAT.dark, { 'stroke-dasharray': '3.5 9', 'stroke-linecap': 'butt' }));
    if (kick > 0) for (const k of [0, 1]) out.back += g(`translate(${cx + 90 + k * 62},${f(536 + 170 * (1 - kick) + Math.sin(u / 50 + k * 3) * 12)})`, bootUpN34(-12 + k * 26 + Math.sin(u / 60 + k * 2) * 14));
  } else if (t >= W.up && t < W.sit) {
    // out he comes, as if nothing had happened
    const B = (x, y, a, b, k, o = {}) => g(`translate(${f(x)},${f(y)}) scale(${o.left ? -AT_N34.k : AT_N34.k},${AT_N34.k})`, ell(0, 2, 34, 5, 'rgba(40,25,15,.25)', 0, 'none') + fineLines(bootsN34(a, b, k, Object.assign({ full: 1 }, o)), .8));
    if (t < W.walk) {
      const u = t - W.up, eyes = u > 620 && u < 760 ? 'closed' : 'open';
      out.back += B(cx, 740 + 260 * (1 - easeN32(t, W.up, W.up + 480)), 'stand', 'stand', 0, { eyes });
    } else if (t < W.out) {
      const u = (t - W.walk) / (W.out - W.walk), step = Math.abs((t - W.walk) / 190 % 2 - 1);
      out.back += B(cx + 268 * u, 740 - Math.abs(Math.sin((t - W.walk) / 190 * Math.PI)) * 7, 'march', 'marchB', step, { eyes: 'smug' });
    } else if (t < W.hop) {
      const y = 740 + 30 * easeN32(t, W.out, W.out + 220);
      if (t < W.pat) {
        const up = easeN32(t, W.out, W.lick + 60) - easeN32(t, W.pat - 180, W.pat), lick = Math.sin((t - W.lick) / 70) * .16 * up;
        out.front += B(cx + 268, y, 'stand', 'lickN34', up - Math.abs(lick), { eyes: 'closed', left: true });
      } else {
        const k = .5 + .5 * Math.sin((t - W.pat) / 110), on = easeN32(t, W.pat, W.pat + 160) * (1 - easeN32(t, W.hop - 160, W.hop));
        out.front += B(cx + 268, y, on < 1 ? 'stand' : 'patAN34', on < 1 ? 'patAN34' : 'patBN34', on < 1 ? on : k, { eyes: 'smug', left: true });
      }
    } else {
      // a hop, on to the coat
      const u = (t - W.hop) / (W.sit - W.hop), [sx, sy] = AT_N34.seat;
      out.front += B(cx + 268 + (sx - cx - 268) * u, 770 + (sy - 770) * u - Math.sin(u * Math.PI) * 120, 'stand', 'springN34', Math.sin(u * Math.PI), { eyes: 'bright', left: true }).replace(/<ellipse[^>]*>/, '');
    }
  } else if (t >= W.sit) out.front += seatedN34();
  // the coat
  let [w, h] = HEAP_N34, dy = 0, turn = 0;
  if (t > W.down - 40 && t < W.jump) {
    const u = t - W.down, go = Math.min(1, u / 120) * (1 - .5 * easeN32(t, W.jump - 260, W.jump)), b = Math.abs(Math.sin(u / 92));
    w *= 1 + .09 * go * (1 - b); h *= 1 + go * (.3 * b - .14); dy = -26 * go * b; turn = 4.5 * go * Math.sin(u / 71);
  } else if (t >= W.jump && t < W.up) {
    // one last jump, right off the floor; then down, and quite, quite still
    const u = (t - W.jump) / (W.gulp - W.jump);
    if (u < 1) { dy = -84 * Math.sin(u * Math.PI); h *= 1 + .2 * Math.sin(u * Math.PI); w *= 1 - .08 * Math.sin(u * Math.PI); } else { const k = alongN32(t, [[W.gulp, 0], [W.gulp + 90, 1], [W.gulp + 330, .2], [W.gulp + 1500, .34]]); h *= 1 - .34 * k; w *= 1 + .07 * k; }
  } else if (t >= W.up) {
    h *= 1 - .34 * .34; w *= 1 + .07 * .34;
    const k = alongN32(t, [[W.sit - 30, 0], [W.sit + 90, 1.25], [W.sit + 330, 1]]);
    w += (SAT_N34[0] - w) * k; h += (SAT_N34[1] - h) * k;
  }
  out.coat = coatAtN34(w, h, dy, turn);
  // the shadow of something large, coming down over the mouse
  const dark = easeN32(t, W.leap, W.top) * (1 - easeN32(t, W.down - 60, W.down + 40));
  out.shade = dark ? ell(786, 672, 120 + 80 * dark, 50 + 34 * dark, `rgba(14,6,20,${f(.4 * dark)})`, 0, 'none') : '';
  // the mouse: a bow, another bow… and then he looks round
  out.mouse = '';
  if (t < W.down) {
    const x = cx - 4, y = 648, hop = Math.max(0, (t - (W.top - 190)) / 420), bow = alongN32(t, [[150, 0], [480, 1], [820, 1], [1040, 0], [1160, 0], [1400, 1], [1560, 1], [1720, 0]]);
    const eek = t > W.leap + 100;
    const m = g(`translate(${f(x + 50 * hop)},${f(y - Math.sin(Math.min(1, hop) * Math.PI * .72) * 130 + (hop > .7 ? (hop - .7) * 420 : 0))}) scale(.8)`, mouseN33(mouseBetweenN33('proud', eek ? 'breath' : 'bow', eek ? easeN32(t, W.leap + 100, W.leap + 260) : bow), { eyes: eek ? 'open' : bow > .8 ? 'closed' : 'smug', look: eek ? 1.6 : 0 }));
    if (hop < .62) out.mouse = m; else out.back += m;
  }
  // the hat
  let hx = cx + 140, hy = 618, a = 16, flat = 1;
  const fly = (t - W.down - 260) / 900, fall = (t - W.hat) / (W.land - W.hat);
  if (fly > 0) { hx += 60 * fly; hy -= 1500 * fly - 620 * fly * fly; a += 900 * fly; }
  if (fall > 0) {
    [hx, hy] = AT_N34.hat; const k = Math.min(1, fall);
    hy -= 880 * (1 - k * k) + (fall > 1 && fall < 1.5 ? Math.sin((fall - 1) * 2 * Math.PI) * 26 : 0);
    hx += 20 * (1 - k); a = 12 - 540 * (1 - k);
  }
  out.hat = fly > 1 && fall <= 0 ? '' : hatN34(hx, hy, a);
  return out;
}
const hatN34 = (x, y, a) => g(`translate(${f(x)},${f(y)}) rotate(${f(a)}) scale(1.5,1.3)`, sellerHatOnly(21));
function seatedN34() {
  const [x, y, k] = AT_N34.seat;
  return g(`translate(${x},${y}) scale(${k})`, fineLines(bootsFullN34(), .8));
}
// The cat behind the coat, before he leaps: page 33's, from further away.
const readyN34 = () => `<g class="readyN34">${g(`translate(${AT_N34.ready[0]},${AT_N34.ready[1]}) scale(${AT_N34.ready[2]})`, pounceN33({ eyeId: 'eyeN34' }).replace(/stroke-width="([\d.]+)"/g, (m, w) => `stroke-width="${f(w < 12 ? w * 1.25 : w)}"`))}</g>`;

function p4PageN34() {
  const first = Object.assign(momentN34(0), { mouse: momentN34(700).mouse }), [x, y, k] = AT_N34.seat;
  let s = longRoom({ light: 'clear', noTable: true });
  // the golden evening, over the top of the plain afternoon
  const q = rng(431);
  let dust = '';
  for (let i = 0; i < 34; i++) {
    const t = q(), dx = 250 + t * 520 + (q() - .5) * 190, dy = 190 + t * 400 + (q() - .5) * 210;
    dust += `<g class="mote431" style="animation-delay:${f(-q() * 6)}s">${i % 4 ? circ(dx, dy, 1.8 + q() * 2, '#fff6cf', 0, 'none') : star4(dx, dy, 5 + q() * 4, '#fff6cf')}</g>`;
  }
  s += `<g class="goldN34">${longRoom({ light: 'gold', noTable: true })}<g data-tap="dust431" data-hint="no" data-px="440" data-py="300">${pth('M140 110 L410 110 L900 600 L470 600Z', 'transparent', 0, 'none')}${dust}</g></g>` + clawMarks4(78, 566, 120, 4283, '#3c6a72');
  // what is there when it is all over
  s += `<g class="endN34"><g data-tap="coatN34" data-hint="no" data-px="${AT_N34.coat[0]}" data-py="690"><g transform="${coatAtN34(...SAT_N34)}">${coatN34(.55)}</g></g>`;
  s += `<g data-tap="lick431" data-px="${x}" data-hint="no" data-py="500">${rct(x - 100, 430, 204, 252, 'transparent', 0, 'none')}${g(`translate(${x},${y}) scale(${k})`, fineLines(`<g class="hic431"><g class="lick431">${bootsFullN34()}</g></g>`, .8))}</g>`;
  s += `<g data-tap="hat431" data-hint="no" data-px="${AT_N34.hat[0]}" data-py="720">${rct(AT_N34.hat[0] - 62, 690, 124, 100, 'transparent', 0, 'none')}${g(`translate(${AT_N34.hat[0]},${AT_N34.hat[1]})`, `<g class="hat431">${hatN34(0, 0, 12)}</g>`)}</g>`;
  s += g(`translate(${x},${y}) scale(1.34)`, `<g class="bubble431" style="pointer-events:none">${circ(0, 0, 54, 'rgba(255,252,240,.82)', 2.6, '#7fa3ae') + pth('M-40 -18 C-34 -34 -22 -42 -8 -44', 'none', 4, '#ffffff', { 'stroke-linecap': 'round' }) + pth('M36 24 C30 32 24 36 16 39', 'none', 2.6, '#ffffff', { 'stroke-linecap': 'round' })}<text y="9" text-anchor="middle" font-family="${HAND}" font-style="italic" font-size="29" fill="${SEPIA}">squeak!</text></g>`) + '</g>';
  // and what happens first
  s += `<g class="actN34" data-tap="gulpN34" data-px="786" data-py="430">${rct(0, 0, 1200, 800, 'transparent', 0, 'none')}<clipPath id="floorN34"><rect x="-10" y="-200" width="1220" height="948"/></clipPath><g clip-path="url(#floorN34)">${readyN34()}<g class="backN34">${first.back}</g></g>`;
  s += `<g class="coatN34" transform="${first.coat}">${coatN34(.55)}</g><g class="shadeN34"></g><g class="mouseN34">${first.mouse}</g><g class="frontN34">${first.front}</g><g class="hatN34">${first.hat}</g></g>`;
  return s;
}
// Put everything where it is t milliseconds in.
function setN34(pg, t, again) {
  const m = momentN34(t), q = n => pg.querySelector('.actN34 .' + n), put = (n, html) => { const e = q(n); if (e._wasN34 !== html) { e.innerHTML = html; e._wasN34 = html; } };
  const ready = q('readyN34');
  ready.setAttribute('opacity', m.cat);
  if (m.cat) { ready.setAttribute('transform', `translate(0,${f(m.catY)})`); bootsSetN33(ready, m.big, m.sway); }
  put('backN34', m.back); put('shadeN34', m.shade); put('mouseN34', m.mouse); put('frontN34', m.front); put('hatN34', m.hat);
  q('coatN34').setAttribute('transform', m.coat);
  pg.querySelector('.goldN34').setAttribute('opacity', f2N33(Math.max(m.gold, again ? 1 - easeN32(t, 0, 500) : 0)));
}
// The page opens with the mouse taking his bow. If nobody taps for about five
// seconds, it happens by itself.
function startN34(c) {
  const pg = c.pg;
  if (reduceMotion.matches) { pg.classList.remove('preN34'); return; }
  setN34(pg, 0);
  // he wiggles, a little, while he waits
  const t0 = performance.now(), ready = pg.querySelector('.actN34 .readyN34');
  const wait = now => {
    if (pg.busyN32 || !pg.isConnected || !pg.classList.contains('preN34')) return;
    const t = now - t0;
    bootsSetN33(ready, .8, Math.sin(t / 130) * .6 * Math.max(0, Math.sin(t / 620)));
    // and the mouse goes on bowing
    const html = momentN34(150 + t % 1750 * .6).mouse, e = pg.querySelector('.actN34 .mouseN34');
    if (html !== e._wasN34) { e.innerHTML = html; e._wasN34 = html; }
    requestAnimationFrame(wait);
  };
  requestAnimationFrame(wait);
  c.later(() => { if (!pg._playedN34) gulpN34(c); }, 5200);
}
function gulpN34(c, again) {
  const pg = c.pg, W = WHEN_N34, svg = pg.querySelector('.pic svg');
  if (pg.busyN32 || pg.classList.contains('gag431')) return;
  pg._playedN34 = true;
  pg.classList.add('preN34');
  const say = (t, x, y, w, size) => [t, () => c.pop(x, y, w, size, 0, svg)];
  playN32(pg, c, W.end, t => setN34(pg, t, again), [
    say(200, 520, 420, 'wiggle, wiggle…', 50),
    say(W.leap + 150, 960, 560, 'eep!', 38),
    say(W.down + 60, 560, 520, 'FLUMP!', 70),
    say(W.down + 620, 1030, 410, 'rustle! bump!', 48),
    say(W.gulp, 786, 478, 'GULP!', 180),
    say(W.walk + 300, 860, 330, 'tum-ti-tum…', 42),
    say(W.lick + 150, 850, 430, 'lick.', 44),
    say(W.pat + 100, 735, 470, 'pat, pat.', 50),
    say(W.sit, 540, 620, 'flump.', 46),
    say(W.land, 1110, 670, 'plop.', 40)
  ], [500, W.top - 60, W.down + 1000, W.gulp + 20, W.out - 300, W.pat + 500], () => {
    pg.classList.remove('preN34');
    // and then…
    if (!reduceMotion.matches) c.later(() => hicN34(c), 900);
  });
}
// Tap the picture before it has happened, and it does; tap the coat afterwards
// and it all happens again.
function tapGulpN34(c) { gulpN34(c); }
function tapCoatN34(c) { gulpN34(c, true); }
// Lick, lick… HIC! Out comes one tiny squeak, and the hat jumps; and there on
// Boots's lip is the ogre's moustache. He rather likes it; then he wipes it
// off. "Pardon me." The times are in gags.py.
function hicN34(c) {
  const pg = c.pg, svg = pg.querySelector('.pic svg');
  if (pg.classList.contains('gag431') || pg.classList.contains('preN34')) return;
  c.pop(970, 560, 'lick, lick…', 40, 0, svg);
  if (reduceMotion.matches) return;
  c.once(pg, 'gag431', 6350);
  c.pop(560, 500, 'HIC!', 88, 1500, svg);
  c.pop(990, 580, 'pardon me.', 44, 4800, svg);
}
