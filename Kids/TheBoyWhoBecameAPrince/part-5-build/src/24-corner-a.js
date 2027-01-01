/* =====================================================================
   PART FIVE · the corner, and the pie tins: first half
   Boots has beaten the ogre, and is meant to be tidying the old lord's
   house before the king arrives. But the house is full of empty pie tins.
   Whatever the king tells in the big picture, Boots acts out in the corner,
   with tins. A robin keeps him company, and has a small story of its own:
   it takes a tin (6), it is fed all the same (7), it nearly gets away with
   it (8), it brings the tin back (16), and it is given a job (17).
   One small scene for each page, each with one tap that ends where it
   began. He is drawn with Part Four's corner helpers (rdHead, rdArm, rdLeg,
   cbHHead...). The space: his feet are on (0,0), he is about 100 tall, the
   gold line on the right is at x = 55, and there is room from -62 to 54.
   ===================================================================== */

/* ---------- pie tins, drawn with thick lines ---------- */
const TINCOL = { side: '#a8b3bb', dark: '#68747d', light: '#e0e6ea', crust: '#dca04a' };
// A pie tin the right way up. (x, y) is the middle of its base; w is how wide
// it is at the top. o.d: how deep; o.rot: how far it is tipped;
// o.crumbs: false for a clean one.
function tnATin(x, y, w, o = {}) {
  const h = w / 2, b = w * .37, d = o.d || w * .27, e = o.e || w * .09;
  const flutes = [-.72, -.38, 0, .38, .72].map(t => `M${f(h * t)} ${f(-d + e)} L${f(b * t)} ${f(e * .5)}`).join(' ');
  return g(`translate(${f(x)},${f(y)}) rotate(${o.rot || 0})`,
    pth(`M${f(-h)} ${f(-d)} L${f(-b)} 0 Q0 ${f(e * 1.2)} ${f(b)} 0 L${f(h)} ${f(-d)}Z`, TINCOL.side, 2.4) + pth(flutes, 'none', 1.7, TINCOL.dark) +
    ell(0, -d, h, e, TINCOL.light, 2.3) + ell(0, -d + .5, h - 4, Math.max(1.4, e - 2.2), TINCOL.dark, 0, 'none') +
    (o.crumbs === false ? '' : pth(`M${f(-h * .66)} ${f(-d + .5)} q${f(h * .1)} ${f(-e * .9)} ${f(h * .24)} ${f(-e * .5)} q${f(h * .14)} ${f(-e * .2)} ${f(h * .2)} ${f(e * .7)}Z M${f(h * .2)} ${f(-d + e * .5)} q${f(h * .1)} ${f(-e)} ${f(h * .3)} ${f(-e * .3)}Z`, TINCOL.crust, 1.3)));
}
// The same tin upside down, its rim on (x, y): a hat, a lid, something to
// stand on or hide under.
function tnADome(x, y, w, o = {}) {
  const h = w / 2, b = w * .37, d = o.d || w * .27, e = o.e || w * .08;
  const flutes = [-.74, -.4, 0, .4, .74].map(t => `M${f(b * t)} ${f(-d + e)} L${f(h * t)} ${f(e * .4)}`).join(' ');
  return g(`translate(${f(x)},${f(y)}) rotate(${o.rot || 0})`,
    pth(`M${f(-h)} 0 L${f(-b)} ${f(-d)} L${f(b)} ${f(-d)} L${f(h)} 0 Q0 ${f(e * 1.8)} ${f(-h)} 0Z`, TINCOL.side, 2.4) + pth(flutes, 'none', 1.7, TINCOL.dark) +
    ell(0, -d, b, e * .8, TINCOL.light, 2.3) +
    pth(`M${f(-h)} -2 Q0 ${f(e * 1.3)} ${f(h)} -2 L${f(h)} 2.5 Q0 ${f(e * 1.3 + 5)} ${f(-h)} 2.5Z`, TINCOL.light, 2.2));
}
// A tin seen round, its wavy edge all the way about: (x, y) is the middle,
// r how big. o.crumbs: we are looking into it; otherwise it is its shiny back.
function tnADisc(x, y, r, o = {}) {
  let t = '';
  for (let i = 0; i < 14; i++) { const a = i * Math.PI / 7; t += `M${f(Math.cos(a) * r * .78)} ${f(Math.sin(a) * r * .78)} L${f(Math.cos(a) * r * .96)} ${f(Math.sin(a) * r * .96)} `; }
  return g(`translate(${f(x)},${f(y)}) rotate(${o.rot || 0})`, circ(0, 0, r, TINCOL.light, 2.4) + pth(t, 'none', 1.6, TINCOL.dark) + circ(0, 0, r * .74, o.crumbs ? '#8b969e' : TINCOL.side, 1.9) +
    (o.crumbs ? pth(`M${f(-r * .5)} ${f(r * .1)} q${f(r * .1)} ${f(-r * .3)} ${f(r * .34)} ${f(-r * .1)} q${f(r * .1)} ${f(r * .26)} ${f(-r * .1)} ${f(r * .32)}Z M${f(r * .14)} ${f(-r * .3)} q${f(r * .2)} ${f(-r * .16)} ${f(r * .3)} ${f(r * .1)}Z`, TINCOL.crust, 1.4) :
      pth(`M${f(-r * .46)} ${f(-r * .1)} Q${f(-r * .38)} ${f(-r * .42)} ${f(-r * .04)} ${f(-r * .48)}`, 'none', 2.8, '#f6f9fb')));
}
// A crumb of pie.
const tnACrumb = (x, y, k = 1) => g(`translate(${f(x)},${f(y)}) scale(${k})`, pth('M-4 2 C-5 -3 0 -5 3 -3 C6 -1 4 4 1 3.5 C-1 5 -3 4 -4 2Z', TINCOL.crust, 1.7 / k));
// A little burst of lines where something hits something else.
const tnAClang = (x, y, r = 12, from = 0, to = 360, n = 7) => pth(Array.from({ length: n }, (_, i) => { const a = (from + (to - from) * i / (n - (to - from === 360 ? 0 : 1))) * Math.PI / 180; return `M${f(x + Math.cos(a) * r * .6)} ${f(y + Math.sin(a) * r * .6)} L${f(x + Math.cos(a) * r * 1.15)} ${f(y + Math.sin(a) * r * 1.15)}`; }).join(' '), 'none', 3, '#e0a21e');

/* ---------- the robin ---------- */
// The robin in the corner (it has no crown: the crowned one hides in the big
// pictures). It looks to the right, its feet on (x, y), and is 44 tall when
// k = 1. flip: it looks to the left. o.wing: 'up' (flying), 'out' (waving),
// 'down' (how it usually is); o.eye: 'open', 'shut', 'glad', 'sad';
// o.legs: false to leave them out; o.beak: 'open'; o.low: its head hangs.
function tnARobin(x, y, k = 1, flip = false, o = {}) {
  const B = '#8f6440', R = '#e2602c', wing = o.wing || 'down', low = o.low ? g : (t, s) => s;
  const eye = { open: () => circ(11, -35, 2.7, INK, 0, 'none') + circ(12, -36, .9, '#fff', 0, 'none'), shut: () => pth('M8 -35 q3 2.600 6 0', 'none', 2), glad: () => pth('M8 -33.500 q3 -4.500 6 0', 'none', 2.2), sad: () => circ(11, -33.5, 2.5, INK, 0, 'none') + pth('M5.500 -35.500 L13 -41', 'none', 2.2) }[o.eye || 'open']();
  return g(`translate(${f(x)},${f(y)}) scale(${f(flip ? -k : k)},${f(k)})`,
    (o.legs === false ? '' : tnALegs(0)) + pth('M-10 -20 L-31 -27 L-31 -16 L-10 -9Z', '#6e4a30', 2.2) +
    low('rotate(16 0 -12)', pth('M-15 -13 C-19 -29 -8 -45 7 -45 C19 -45 23 -35 19 -25 C21 -12 12 -4 2 -4 C-7 -4 -13 -7 -15 -13Z', B, 2.5) +
      pth('M20.500 -33 C14 -40 5 -36 6 -26 C6 -17 9 -9 13 -7.500 C19 -11 20.500 -19 19 -25 C20.500 -28 21 -31 20.500 -33Z', R, 0, 'none') + pth('M-9 -8 C-5 -12 6 -12 11 -6.500 C6 -3.600 -4 -3.400 -9 -8Z', '#f3e6cf', 0, 'none') +
      pth('M-15 -13 C-19 -29 -8 -45 7 -45 C19 -45 23 -35 19 -25 C21 -12 12 -4 2 -4 C-7 -4 -13 -7 -15 -13Z', 'none', 2.5) + eye +
      (o.beak === 'open' ? pth('M19 -37 L30 -40 L21 -33Z', '#e0a21e', 2) + pth('M20 -33 L28 -29 L19 -30Z', '#e0a21e', 2) : pth('M19.500 -37.500 L30 -33 L19.500 -30Z', '#e0a21e', 2))) +
    (wing === 'up' ? pth('M5 -22 C0 -40 -12 -52 -26 -56 C-28 -42 -22 -26 -7 -17Z', '#6e4a30', 2.4) + pth('M-20 -48 L-9 -28 M-24 -40 L-13 -25', 'none', 1.6) :
      wing === 'out' ? pth('M4 -24 C-4 -36 -18 -40 -30 -36 C-27 -26 -16 -16 -3 -15Z', '#6e4a30', 2.4) :
        pth('M3 -25 C-6 -30 -13 -24 -20 -14 C-10 -8 2 -10 3 -25Z', '#6e4a30', 2.3)));
}
// Its two thin legs, in the same space: step moves one forward and one back.
const tnALegs = step => pth(`M-1 -6 L${-3 - step} -1 M${-7 - step} 0 L${2 - step} 0 M6 -6 L${6 + step} -1 M${2 + step} 0 L${11 + step} 0`, 'none', 2.8, '#7a4f22');
// It flies: its wings beat by themselves while he is tapped.
const tnAFlying = (x, y, k, flip, o = {}) => tnAFlap(tnARobin(x, y, k, flip, Object.assign({ wing: 'up', legs: false }, o)), tnARobin(x, y, k, flip, Object.assign({ wing: 'down', legs: false }, o)));

/* ---------- things for Boots ---------- */
// His body when he stands on two legs, facing us, with no arms or head yet.
const tnABody = (tail = 'M14 -26 C38 -26 44 -46 38 -58') => (tail ? rdTail(tail) : '') + cbHLeg(-1) + cbHLeg(1) + catTorso([0, -34], [0, -58], 15, 13, 0);
// A stub of chalk tucked behind his ear (from page 20 on), for a head at
// (x, y) of size r. tnAHead is his head (cbHHead) with the chalk already there.
const tnAChalk = (x, y, r) => g(`translate(${f(x + r * .98)},${f(y - r * .66)}) rotate(-58) scale(${f(r / 20)})`, pth('M-3 -10 L3 -10 L3 6.500 Q0 9.500 -3 6.500Z', '#fffdf4', 2.2));
const tnAHead = (x, y, r, o = {}) => cbHHead(x, y, r, Object.assign({}, o, { under: (o.under || '') + tnAChalk(x, y, r) }));
// His tongue, hanging from a mouth on a head at (x, y) of size r.
const tnATongue = (x, y, r, l = 9) => pth(`M${f(x - r * .17)} ${f(y + r * .42)} C${f(x - r * .2)} ${f(y + r * .42 + l)} ${f(x + r * .24)} ${f(y + r * .42 + l)} ${f(x + r * .2)} ${f(y + r * .42)}Z`, '#e8858a', 1.7);

// A tin for a helmet, on a head at (x, y) of size r, and a wooden spoon, held
// at (x, y), its bowl up: up is how far it reaches above there, down below.
const tnAHelmet = (x, y, r, rot = 0) => tnADome(x, y - r * .5, r * 1.95, { d: r * .72, e: r * .16, rot });
const tnASpoon = (x, y, up, down, rot = 0) => g(`translate(${x},${y}) rotate(${rot})`, limb(`M0 ${-up + 12} L0 ${down}`, 4, '#c08a4c') + ell(0, -up + 4, 7.5, 11, '#d9a766', 2.3) + ell(0, -up + 4, 3.8, 7, '#b98046', 0, 'none'));
// Two eyes for a head at (x, y) of size r, drawn on top of it (o.over), each
// looking its own way: a and b are [x, y], -1 to 1. lid: how far they are
// closed, from 0 to 1 (.5 is very suspicious).
const tnAEyes = (x, y, r, a, b, lid = 0) => [[-1, a], [1, b]].map(([k, l]) => {
  const ex = x + k * r * .4, ey = y - r * .12, R = r * .28, t = ey - R + lid * R * 1.35, v = ey + R - lid * R * .7;
  return (lid ? ell(ex, y - r * .05, r * .23, r * .1, CAT.fur, 0, 'none') : '') + (lid ? pth(`M${f(ex - R)} ${f(t)} L${f(ex + R)} ${f(t - 1)} C${f(ex + R * .9)} ${f(v)} ${f(ex - R * .9)} ${f(v)} ${f(ex - R)} ${f(t)}Z`, '#a5d465', 1.7) : circ(ex, ey, R, '#a5d465', 1.7)) +
    ell(ex + l[0] * r * .14, lid ? (t + v) / 2 - .6 : ey + l[1] * r * .12, r * .1, lid ? (v - t) * .36 : r * .16, INK, 0, 'none') + (lid ? pth(`M${f(ex - R - 1.5)} ${f(t + (k < 0 ? -2.5 : 2))} L${f(ex + R + 1.5)} ${f(t + (k < 0 ? 2 : -2.5))}`, 'none', 2.8) : '');
}).join('');
// A tin big enough to get into: w wide at the top, d deep, standing on (x, y).
// Its back is drawn, then inside, then its front, so whoever is inside is in it.
function tnABigTin(x, y, w, d, inside = '', o = {}) {
  const h = w / 2, b = w * .4, e = w * .085, n = 9;
  const flutes = Array.from({ length: n }, (_, i) => -1 + (2 * i + 1) / n).map(t => `M${f(h * t)} ${f(-d + e * 2 * Math.sqrt(1 - t * t) * .5 + 6)} L${f(b * t)} ${f(e * .5 * Math.sqrt(1 - t * t) + 1)}`).join(' ');
  return g(`translate(${f(x)},${f(y)}) rotate(${o.rot || 0})`, ell(0, -d, h, e, TINCOL.light, 2.4) + ell(0, -d, h - 4, e - 2, '#525d66', 0, 'none') + inside +
    pth(`M${f(-h)} ${f(-d)} L${f(-b)} 0 Q0 ${f(e * 1.3)} ${f(b)} 0 L${f(h)} ${f(-d)} C${f(h * .9)} ${f(-d + e * 1.35)} ${f(-h * .9)} ${f(-d + e * 1.35)} ${f(-h)} ${f(-d)}Z`, TINCOL.side, 2.5) + pth(flutes, 'none', 1.8, TINCOL.dark) +
    pth(`M${f(-h)} ${f(-d - 2)} C${f(-h * .9)} ${f(-d + e * 1.25)} ${f(h * .9)} ${f(-d + e * 1.25)} ${f(h)} ${f(-d - 2)} L${f(h + 1)} ${f(-d + 3)} C${f(h * .9)} ${f(-d + e * 1.35 + 5)} ${f(-h * .9)} ${f(-d + e * 1.35 + 5)} ${f(-h - 1)} ${f(-d + 3)}Z`, TINCOL.light, 2.3));
}

/* ---------- moving things when he is tapped ----------
   A tap lasts 1900 thousandths of a second. In all of these, at is when it
   starts and long how long it takes, both in thousandths. */
// Only there from at, for long (it is hidden in the still picture).
const tnAWhen = (at, long, s) => `<g class="tnAWhen" style="--at:${at}ms;--for:${long}ms">${s}</g>`;
// The other way about: there in the still picture, and gone for a while.
const tnAGone = (at, long, s) => `<g class="tnAGone" style="--at:${at}ms;--for:${long}ms">${s}</g>`;
// Two or more drawings taking turns: first is the still one, and each of the
// others, [at, drawing], takes its place at that moment, until the next. An
// empty one ([at]) brings the first one back.
function tnATurns(first, ...others) {
  const ends = others.map((o, i) => i + 1 < others.length ? others[i + 1][0] : 1900);
  const start = others[0][0], last = others[others.length - 1];
  const until = last.length === 1 ? last[0] : 1900;
  return tnAGone(start, until - start, first) + others.map(([at, s], i) => s ? tnAWhen(at, ends[i] - at, s) : '').join('');
}
// to: how far something goes: x, y, r (turned), kx, ky (stretched), about the
// point [px, py].
const tnATo = t => `translate(${t.x || 0}px,${t.y || 0}px) rotate(${t.r || 0}deg) scale(${t.kx || 1},${t.ky || 1})`;
function tnAMove(how, at, long, to, s, times = 1) {
  const [px, py] = to.p || [0, 0];
  return g(`translate(${px},${py})`, `<g class="${how}" style="--at:${at}ms;--for:${long}ms;--times:${times};--to:${tnATo(to)}">${g(`translate(${-px},${-py})`, s)}</g>`);
}
// There, a little wait, and back again.
const tnAGo = (at, long, to, s) => tnAMove('tnAGo', at, long, to, s);
// There and back, quickly, so many times: a wag, a hop, a shiver.
const tnABeat = (at, long, times, to, s) => tnAMove('tnABeat', at, Math.round(long / times), to, s, times);
// On its way, and staying there until the tap is over.
const tnAPass = (at, long, to, s) => tnAMove('tnAPass', at, long, to, s);
// Two drawings changing places again and again (wings, running legs), 12
// times a second, for the whole of the tap.
const tnAFlap = (a, b) => `<g class="tnAFlapA">${a}</g><g class="tnAFlapB">${b}</g>`;
// A gust of wind going by, again and again.
const tnAPassing = (at, s) => `<g class="tnAPassing" style="--at:${at}ms">${s}</g>`;
// To one side, across to the other, and straight again, so many times.
function tnASway(at, long, times, to, s) {
  const [px, py] = to.p || [0, 0], fro = { x: -(to.x || 0), y: to.y || 0, r: -(to.r || 0), kx: to.kx, ky: to.ky };
  return g(`translate(${px},${py})`, `<g class="tnASway" style="--at:${at}ms;--for:${Math.round(long / times)}ms;--times:${times};--to:${tnATo(to)};--fro:${tnATo(fro)}">${g(`translate(${-px},${-py})`, s)}</g>`);
}

/* ---------- the old lord's cupboard, and his front door ---------- */
const TNWOOD = { frame: '#a8713e', light: '#c48d54', dark: '#3a2618' };
// The cupboard from the front, its doors off to the sides or not drawn: dark
// inside, with a shelf at each height in shelves. Standing on y = 0.
const tnACupboard = (x0, x1, h, shelves = []) => rct(x0, -h, x1 - x0, h + 3, TNWOOD.frame, 2.5) + rct(x0 + 5, -h + 8, x1 - x0 - 10, h - 13, TNWOOD.dark, 1.8) +
  shelves.map(y => rct(x0 + 4, y, x1 - x0 - 8, 4, TNWOOD.light, 1.8)).join('') + rct(x0 - 3, -h - 4, x1 - x0 + 6, 7, TNWOOD.light, 2.3);
const tnADoor = (x0, x1, h) => pth(`M${x0} 3 L${x0} ${-h * .72} C${x0} ${-h * 1.09} ${x1} ${-h * 1.09} ${x1} ${-h * .72} L${x1} 3Z`, '#4f7a78', 2.6) +
  [1, 2, 3].map(i => pth(`M${f(x0 + (x1 - x0) * i / 4)} 2 L${f(x0 + (x1 - x0) * i / 4)} ${f(-h * (i === 2 ? .98 : .94))}`, 'none', 1.8, '#345755')).join('') + pth(`M${x0 + 2} -20 L${x0 + 22} -20 M${x0 + 2} ${f(-h * .7)} L${x0 + 22} ${f(-h * .7)}`, 'none', 4, '#2c2622') + circ(x1 - 10, -h * .42, 4.6, GOLD, 2);

// Boots from the side, standing and looking to the right, his feet on (0,0),
// with no arms yet. o.tail: another tail; o.legs: other legs.
const tnASide = (head, o = {}) => rdTail(o.tail || 'M-12 -32 C-26 -30 -32 -44 -25 -56') + (o.far || rdLeg([4, -32], [7, -26], [7, -6])) + catTorso([-4, -34], [0, -57], 14, 12, 1) + (o.near || rdLeg([-8, -32], [-10, -26], [-11, -6])) + head;

// A mouse from the side, setting off to the left with a tin on its back. Its
// feet are on (0,0); it is about 34 long.
const tnAMouse = () => { const feet = s => pth(`M${-9 - s} -4 L${-11 - s} 0 M${9 + s} -4 L${8 + s} 0`, 'none', 3.4, '#8a827b');
  return pth('M16 -8 C28 -6 30 -18 40 -16', 'none', 5.2, INK) + pth('M16 -8 C28 -6 30 -18 40 -16', 'none', 2.4, '#e6a9a6') + tnAFlap(feet(0), feet(-5)) +
    pth('M-27 -9 C-20 -20 -6 -24 6 -22 C18 -20 20 -6 14 -3 L-14 -3 C-20 -3 -26 -5 -27 -9Z', '#aaa39c', 2.4) + circ(-27, -9, 2.3, '#e6a9a6', 1.4) + circ(-18, -13, 1.9, INK, 0, 'none') +
    tnADome(5, -14, 36, { d: 15, rot: 5 }) + circ(-10, -20, 6, '#aaa39c', 2.2) + circ(-10, -20, 2.8, '#e6a9a6', 0, 'none'); };
// A flower on a stalk, its foot at (x, y).
const tnAFlower = (x, y, rot = 0) => g(`translate(${x},${y}) rotate(${rot})`, pth('M0 0 L0 -20', 'none', 5.4, INK) + pth('M0 0 L0 -20', 'none', 2.6, '#6ba544') + pth('M0 -6 C6 -14 12 -12 13 -9 C10 -5 5 -4 0 -6Z', '#7dbb4e', 1.8) + [0, 1, 2, 3, 4].map(i => g(`translate(0,-25) rotate(${i * 72})`, ell(0, -6, 4.4, 5.6, '#fff', 2))).join('') + circ(0, -25, 4, GOLD, 1.8));
// A mallet, its handle held at (0,0), its head up at the other end.
const tnAMallet = () => limb('M0 6 L0 -28', 4.2, '#c08a4c') + rct(-13, -42, 26, 16, '#8a6038', 2.4) + pth('M-7 -42 L-7 -26 M7 -42 L7 -26', 'none', 1.8, '#5f3f22');

/* ---------- the story ---------- */
Object.assign(CORNER_LIFE, {
  // the cover: at the old lord's door. What is this, under the mat? Tap: sniff, sniff… lick
  tin0: { h: 122, says: ['Sniff, sniff…', 'Slurp!', 'Mmm. Pie!'], draw: () => {
    const face = o => cbHHead(0, -75, 21, o);
    return tnADoor(-40, 46, 120) + pth('M-54 -3 L44 -3 L50 4 L31 9 L-58 9Z', '#c99a58', 2.4) + pth('M28 6 L-48 6 L-46 0 L34 0', 'none', 2, '#9e2b2f') + pth('M31 9 L50 4 C44 -1 38 -9 27 -11 C32 -4 32 2 31 9Z', '#8f6a38', 2.2) +
      g('translate(-6,0)', rdTail('M14 -26 C38 -24 46 -42 38 -56') + cbHLeg(-1) + cbHLeg(1) + catTorso([0, -34], [0, -58], 15, 13, 0) +
        tnABeat(250, 480, 3, { y: 3 }, tnATurns(face({ look: [0, 1], tilt: 4 }), [120, face({ eyes: 'closed', tilt: -3 })], [1120, face({ eyes: 'bright', tilt: 3 })], [1700])) +
        tnATurns(tnATin(0, -32, 50) + rdArm([-11, -54], [-37, -50], [-24, -40]) + rdArm([11, -54], [37, -50], [24, -40]),
          [120, tnABeat(850, 700, 2, { y: -3, r: 4, p: [0, -50] }, tnATin(0, -43, 50) + rdArm([-12, -51], [-40, -36], [-24, -50]) + rdArm([12, -51], [40, -36], [24, -50]) + tnAWhen(780, 900, tnATongue(0, -76, 21, 20)))], [1700])); } },

  // page 1: he opens a cupboard, and a tin is going to fall out. Tap: clang! And back up it goes
  tin1: { h: 122, says: ['Clang!', 'Boi-oing!', 'Oops!'], draw: () => {
    const face = o => cbHHead(3, -75, 20, o);
    return tnACupboard(6, 53, 112, [-74, -38]) + tnATin(22, -38, 30) + tnAWhen(420, 260, tnAClang(2, -4, 26, 180, 360, 6)) +
      pth('M54 -113 L27 -119 L27 9 L54 2Z', TNWOOD.light, 2.5) + pth('M49 -102 L32 -106 L32 -64 L49 -64Z M49 -54 L32 -54 L32 -3 L49 -8Z', 'none', 2, TNWOOD.frame) + circ(32, -59, 3.6, GOLD, 2) +
      g('translate(-34,0)', tnABeat(430, 320, 1, { y: -12 }, tnASide(tnATurns(face({ look: [.9, -.9], tilt: -6, talk: .12 }), [180, face({ look: [1, .6], eyes: 'huge' })], [430, face({ eyes: 'tight', ears: [-50, 50], talk: .3 })], [820, face({ look: [1, .1], eyes: 'huge' })], [1200])) +
        rdArm([-4, -54], [-16, -42], [-8, -32]))) + rdArm([-26, -54], [2, -40], [29, -57]) +
      g('translate(8,-75)', rdDo('tnAFall1', tnATin(0, 0, 38, { rot: -17 }))); } },

  // page 2: he opens it a bit more, and holds up all the rest. Tap: he can't
  tin2: { h: 130, says: ['CRASH!', 'Clatter-bang!', 'Clang-a-lang!'], draw: () => {
    const face = o => cbHHead(0, -70, 20, o);
    // where each tin is, [x, y, how wide, how tipped], and where it lands
    const all = [[-20, -98, 44, -16, -32, -2, 8], [22, -99, 44, 15, 33, -2, -6], [0, -95, 48, 2, 1, -6, 3], [-15, -109, 40, -8, -17, -20, -14], [17, -110, 40, 10, 18, -22, 12], [1, -117, 34, -3, 0, -38, -5]];
    return pth('M-44 -120 L-60 -112 L-60 9 L-44 3Z', TNWOOD.light, 2.4) + tnACupboard(-44, 53, 117, [-60]) + tnATin(-26, -60, 26, { rot: 6 }) + tnATin(36, -60, 24) +
      tnABeat(40, 380, 5, { y: 2.5 }, tnAGo(400, 1420, { ky: .3 }, tnAGone(760, 700, tnABody('M14 -26 C34 -24 48 -36 44 -52') + tnATurns(face({ look: [0, -1], brow: -1, talk: .1 }), [400, face({ eyes: 'tight', talk: .4, ears: [-40, 40] })], [1750]) + rdArm([-11, -54], [-36, -58], [-26, -92]) + rdArm([11, -54], [36, -58], [26, -92])))) +
      tnAWhen(760, 700, tnABeat(760, 700, 3, { r: 9, p: [30, -20] }, rdLeg([28, -14], [34, -26], [30, -40, 184])) + tnABeat(760, 700, 2, { r: -14, p: [-28, -14] }, rdArm([-24, -10], [-34, -26], [-28, -44]))) +
      all.map(([x, y, w, rot, tx, ty, tr], i) => tnABeat(40, 380, 5, { y: i % 2 ? 3 : -2 }, tnAGo(390 + (i * 37) % 110, 1400, { x: tx - x, y: ty - y, r: tr * 2 - rot, p: [x, y] }, tnATin(x, y, w, { rot })))).join(''); } },

  // page 3: nobody here but a tail and two ears. Tap: there he is, with a new hat
  tin3: { h: 92, says: ['Ta-da!', 'Found me!', 'Peekaboo!'], draw: () => {
    const face = o => cbHHead(-4, -47, 21, o);
    return tnABeat(150, 1600, 4, { r: -12, p: [30, -10] }, cbHTail('M26 -6 C48 -14 49 -40 39 -56 C33 -66 43 -76 49 -68', 9)) +
      tnAGo(100, 1700, { y: -28 }, pth('M-15 3 C-20 -14 -18 -32 -14 -38 L6 -38 C10 -32 12 -14 7 3Z', CAT.fur, 2.4) + pth('M-12 -36 C-14 -18 -8 -8 -4 -4 C0 -8 6 -18 4 -36Z', CAT.white, 0, 'none') + tnATurns(face({ eyes: 'closed' }), [420, face({ eyes: 'bright', talk: .4 })], [1500]) + tnADome(-4, -59, 40, { rot: -4 })) +
      tnAGo(120, 1600, { x: -6, r: -9, p: [-20, 0] }, tnATin(-20, -32, 44, { rot: -13 })) + tnAGo(120, 1600, { x: 6, r: 10, p: [16, 0] }, tnATin(15, -33, 42, { rot: 12 })) +
      tnATin(-31, -14, 46, { rot: 9 }) + tnADome(30, -15, 44, { rot: 6 }) + tnATin(0, -16, 46, { rot: -5 }) + tnADome(-40, 2, 40) + tnATin(37, 2, 42, { rot: -4 }) + tnADisc(-3, -4, 15, { rot: 20, crumbs: true }); } },

  // page 4: the squirrel has its cheeks full of nuts. His are full of crumbs. Tap: chew, chew… and one gets out
  tin4: { h: 110, says: ['Mmf, mmf!', 'Mwomf!', 'Pop!'], draw: () => {
    const X = 0, Y = -74, r = 21, mouth = pth('M-3.500 -62 Q0 -65 3.500 -62', 'none', 2.2);
    const face = look => cbHHead(X, Y, r, { look, mouth, whisk: '' });
    const cheek = k => tnABeat(k < 0 ? 60 : 260, k < 0 ? 1000 : 800, k < 0 ? 3 : 2, { kx: .72, ky: .78, p: [k * 10, -62] }, pth(`M${k * 9} -69 C${k * 16} -75 ${k * 37} -76 ${k * 36} -60 C${k * 35} -46 ${k * 12} -46 ${k * 7} -57`, CAT.fur, 2.3) + pth(`M${k * 9.5} -68 C${k * 15} -72 ${k * 21} -69 ${k * 20} -62 C${k * 19} -54 ${k * 12} -52 ${k * 7.5} -57Z`, CAT.white, 0, 'none') +
      pth(`M${k * 23} -65 L${k * 47} -71 M${k * 24} -61 L${k * 49} -61 M${k * 23} -57 L${k * 46} -50`, 'none', 1.3));
    return cbTail() + cbBooted20on('') + tnATurns(face([0, .5]), [1120, face([0, -1])], [1780]) + cheek(-1) + cheek(1) +
      tnAGo(1100, 680, { y: -34 }, tnACrumb(0, -57, 1.1)) + tnACrumb(-7, -49, .8) + tnACrumb(8, -46, .8) +
      tnATin(0, -18, 50) + rdArm([-14, -47], [-38, -38], [-24, -25]) + rdArm([14, -47], [38, -38], [24, -25]) + tnACrumb(-36, 2, .8) + tnACrumb(39, 1, .9); } },

  // page 5: the king builds a grain store, and so does he. Tap: it sways. Hold on!
  tin5: { h: 112, says: ['Whoa-oa-oa!', 'Steady…', 'Phew!'], draw: () => {
    const face = o => cbHHead(3, -75, 20, o), X = 24, sway = (k, s) => tnASway(120, 1500, 2, { x: k * 11 }, s);
    return [0, 1, 2, 3].map(i => sway(i * .2, tnADome(X, -i * 14, 50, { d: 17 }))).join('') +
      pth(`M${X - 9} 4 L${X - 9} -13 C${X - 9} -25 ${X + 9} -25 ${X + 9} -13 L${X + 9} 4Z`, TNWOOD.dark, 2.2) + pth(`M${X - 15} 7 C${X - 12} -2 ${X - 4} -7 ${X + 2} -5 C${X + 10} -3 ${X + 14} 2 ${X + 17} 7Z`, '#e8bb55', 2) +
      sway(1, tnADome(X, -58, 58, { d: 13 }) + tnADome(X, -72, 30, { d: 10 })) +
      tnASway(120, 1500, 2, { r: 8 }, g('translate(-34,0)', tnASide(tnATurns(face({ look: [1, -.2], tilt: 4, over: tnATongue(6, -75, 20, 7) }), [150, face({ look: [1, -.4], eyes: 'huge', talk: .25, brow: -1 })], [1500, face({ eyes: 'closed', tilt: 4 })], [1800])) +
        rdArm([4, -55], [22, -60], [35, -76])) + rdArm([-38, -53], [-20, -40], [-5, -56])); } },

  // page 6: the raiders took a sack. One, two… where is number three? Tap: there it goes, behind him
  tin6: { h: 118, says: ['One, two…', 'Where is it?', 'Somebody took it!'], draw: () => {
    const face = o => cbHHead(0, -75, 21, o);
    return g('translate(56,-44)', rdDo('tnAOff6', tnAFlying(0, 0, .82, true) + tnATin(2, 12, 32) + pth('M-5 -4 L-5 2 M3 -4 L3 2', 'none', 2.6, '#7a4f22'))) +
      g('translate(0,-12) scale(.94)', tnABody() + rdArm([-11, -54], [-34, -44], [-13, -57]) +
        tnATurns(face({ look: [.5, 1], tilt: 6, brow: -1 }), [600, face({ look: [-1, .9], tilt: -7, brow: -1 })], [1250, face({ look: [1, -.3], tilt: 5, eyes: 'huge' })]) + tnABeat(150, 1000, 4, { r: 9, p: [11, -54] }, rdArm([11, -54], [33, -42], [12, -20]))) +
      tnATin(-41, 7, 36) + tnATin(35, 7, 36) + g('translate(-3,7)', pth('M-16 -9 L-12 0 Q0 3 12 0 L16 -9', 'none', 2.2, '#7a5632', { 'stroke-dasharray': '4 3.4' }) + ell(0, -9.5, 17, 3.4, 'none', 2.2, '#7a5632', { 'stroke-dasharray': '4 3.4' })); } },

  // page 7: a child had nothing to eat. He has one crumb left, and the robin has none. Tap: half each
  tin7: { h: 84, says: ['Half each?', 'Cheep!', 'Peck!'], draw: () => {
    const face = o => cbHHead(13, -37, 20, o);
    // flat on his tummy, his chin on a tin and his boots in the air behind him
    return tnABeat(1180, 700, 3, { r: 12, p: [6, -30] }, rdTail('M6 -28 C2 -46 -16 -52 -10 -70')) + tnABeat(1180, 700, 3, { r: -9, p: [30, -26] }, rdLeg([24, -22], [26, -48], [25, -77, 176])) + tnABeat(1260, 600, 3, { r: 6, p: [40, -20] }, rdLeg([38, -16], [48, -38], [46, -64, 187])) +
      pth('M-10 0 C-14 -26 2 -36 17 -36 C32 -36 50 -26 45 0Z', CAT.fur, 2.4) + rdArm([36, -14], [50, -2], [38, 2]) +
      tnADome(16, 3, 42, { d: 16 }) + tnATurns(face({ look: [-1, .6], tilt: -5 }), [380, face({ look: [-1, 0], eyes: 'huge', tilt: -5 })], [1150, face({ eyes: 'bright', tilt: -9 })]) +
      rdArm([-3, -16], [-16, -14], [-15, -3]) + tnAGone(330, 840, tnACrumb(-16, -10, 1.15)) +
      g('translate(-41,2)', rdDo('tnAPeck7', tnARobin(0, 0, .74) + tnAWhen(330, 840, tnACrumb(24, -25, 1.15)))); } },

  // page 8: robbers! He is looking for the one who did it. Tap: not there… not there…
  tin8: { h: 118, says: ['Who took my tin?', 'Hmmm…', 'I see nobody.'], draw: () => {
    const look = (a, tilt = 0) => cbHHead(0, -75, 22, { tilt, eyes: 'closed', mouth: pth('M-5 -62 Q1 -65 6 -62.500', 'none', 2.2), over: tnAEyes(0, -75, 22, a, a, .5) });
    return rdEdge(g('translate(0,6)', rdDo('tnATip8', tnABeat(0, 1900, 9, { y: -3 }, tnAFlap(tnALegs(0), g('translate(1,0)', tnALegs(5))) + tnADome(0, -11, 42, { d: 19 }))))) +
      g('scale(1.1)', cbBooted20on('') + tnATurns(look([0, 0]), [120, look([-1, 0], -7)], [700, look([1, 0], 8)], [1560]) +
        rdArm([14, -47], [34, -36], [20, -24]) + rdArm([-15, -47], [-36, -36], [-20, -24])); } },

  // page 9: the second king speaks, and Boots makes a speech. Tap: he gets carried away
  tin9: { h: 122, says: ['Ahem!', 'My dear tins…', 'And ANOTHER thing!'], draw: () => {
    const face = o => cbHHead(0, -75, 21, o), say = (a, b) => tnAFlap(a, b);
    const up = (x, y) => rdArm([11, -54], [34, -60], [x, y]) + limb(`M${x} ${y - 4} L${x + 1} ${y - 12}`, 3.600, CAT.white);
    return tnASway(950, 800, 2, { r: 6, p: [0, 6] }, tnADome(0, 5, 66, { d: 22 }) + g('translate(0,-16) scale(.88)', tnABody('M-14 -26 C-38 -26 -46 -42 -38 -56') +
      tnATurns(face({ eyes: 'closed', talk: .45, tilt: -7 }), [60, tnAFlap(face({ eyes: 'closed', talk: .15, tilt: -7 }), face({ eyes: 'closed', talk: .65, tilt: -4 }))], [950, face({ look: [0, 1], eyes: 'huge', talk: .2, brow: -1 })], [1740]) +
      tnATurns(rdArm([-11, -54], [-34, -46], [-16, -37]) + tnABeat(60, 880, 3, { r: -16, p: [11, -54] }, up(35, -84)),
        [950, tnABeat(950, 800, 4, { y: 7 }, rdArm([-11, -54], [-26, -60], [-42, -66])) + tnABeat(950, 800, 4, { y: -7 }, rdArm([11, -54], [26, -60], [42, -60]))], [1740]))); } },

  // page 10: he has built a great wall too, and is not looking where he is going. Tap: bonk!
  tin10: { h: 108, says: ['Bonk!', 'My nose!', 'Strong wall!'], draw: () => {
    const face = o => cbHHead(4, -75, 20, o);
    // laid like bricks: two small tins, then one wide one on top of both
    const wall = [0, 1, 2, 3, 4].map(i => i % 2 ? tnADome(32, 4 - i * 14, 46, { d: 13, e: 2.5 }) : tnADome(20.500, 4 - i * 14, 23, { d: 13, e: 2.5 }) + tnADome(43.500, 4 - i * 14, 23, { d: 13, e: 2.5 })).join('') + tnADome(46, -66, 17, { d: 11 });
    return tnABeat(470, 260, 2, { x: 3 }, wall) + tnAGo(470, 620, { y: -19, r: 30, p: [18, -72] }, tnADome(18, -66, 17, { d: 11 })) +
      tnAWhen(470, 260, tnAClang(8, -76, 19, 200, 300, 4)) +
      g('translate(-36,0)', rdDo('tnABonk10', tnASide(tnATurns(face({ eyes: 'closed', tilt: -9 }), [470, tnABeat(470, 200, 1, { kx: .8, p: [22, -75] }, face({ eyes: 'tight', ears: [-30, 30], talk: .35 }))], [700, face({ eyes: 'tight', ears: [-30, 30], over: circ(4, -73, 5, '#e2574c', 1.7) })], [1180, face({ look: [0, .6], over: circ(4, -73, 4.4, '#e2574c', 1.7) })], [1720]),
        { tail: 'M-12 -30 C-22 -32 -28 -22 -24 -8', near: tnABeat(40, 440, 2, { r: -22, p: [-8, -32] }, rdLeg([-8, -32], [-12, -26], [-17, -6])), far: tnABeat(40, 440, 2, { r: 20, p: [4, -32] }, rdLeg([4, -32], [12, -30], [14, -9, -16])) }) +
        rdArm([-4, -54], [-20, -44], [-12, -34]))) + tnAWhen(700, 900, tnABeat(700, 900, 3, { x: 6 }, cbHStars(-36, -107, 12))); } },

  // page 11: the farmers trained, and so does he. Tap: HUH!
  tin11: { h: 120, says: ['HUH!', 'HA!', 'One, two, HUH!'], draw: () => {
    const face = o => cbHHead(0, -75, 20, Object.assign({ brow: .7 }, o)), jabs = (to, s) => tnABeat(180, 1240, 2, to, s);
    return jabs({ y: -8 }, rdTail('M14 -26 C38 -24 46 -36 42 -14') + limb('M-8 -34 L-14 -22', 9, CAT.fur) + limb('M8 -34 L14 -22', 9, CAT.fur) + rdBootFront(-16, -6) + rdBootFront(16, -6) + catTorso([0, -34], [0, -58], 15, 13, 0) +
      jabs({ r: -4, p: [0, -56] }, tnATurns(face({ look: [-.3, 0] }), [240, face({ eyes: 'bright', talk: .6 })], [620, face({ look: [-.3, 0] })], [860, face({ eyes: 'bright', talk: .6 })], [1240]) + tnAHelmet(0, -75, 21)) +
      tnATurns(tnASpoon(-33, -42, 74, 44) + rdArm([-11, -54], [-24, -38], [-33, -44]), ...[280, 900].flatMap(at => [[at, tnABeat(at, 300, 1, { x: -7 }, tnASpoon(-35, -52, 40, 58, -64) + rdArm([-11, -54], [-22, -62], [-35, -52]))], [at + 340, tnASpoon(-33, -42, 74, 44) + rdArm([-11, -54], [-24, -38], [-33, -44])]]), [1700]) +
      rdArm([11, -54], [30, -52], [24, -38]) + jabs({ kx: 1.25, ky: 1.25, p: [24, -38] }, tnADisc(24, -37, 21))) + tnAWhen(420, 260, rdPuff(-34, 2, .7) + rdPuff(34, 2, .7)) + tnAWhen(1040, 260, rdPuff(-34, 2, .7) + rdPuff(34, 2, .7)); } },

  // page 12: the lion ROARS. Tap: there go the tins
  tin12: { h: 112, says: ['ROOOAR!', 'Hold on!', 'My fur!'], draw: () => {
    const X = 3, Y = -73, r = 21;
    const blown = pth(`M${X + 8} ${Y - 18} L${X + 29} ${Y - 22} L${X + 22} ${Y - 11} L${X + 38} ${Y - 7} L${X + 25} ${Y} L${X + 38} ${Y + 8} L${X + 21} ${Y + 9} L${X + 28} ${Y + 19} L${X + 6} ${Y + 16}Z`, CAT.fur, 2.2);
    const whisk = pth([0, 1, 2].map(i => `M${X + 9} ${Y + 5 + i * 3} q14 ${i * 2 - 2} 27 ${i * 4 - 4} M${X - 9} ${Y + 5 + i * 3} q-9 ${i} -5 ${5 + i} q7 3 16 ${1 + i}`).join(' '), 'none', 1.4);
    const face = o => cbHHead(X, Y, r, Object.assign({ ears: [66, 42], under: blown, whisk, eyes: 'tight', talk: .3 }, o));
    const gust = (y, x, l, at) => tnAPassing(at, pth(`M${x} ${y} q${l / 4} -6 ${l / 2} 0 t${l / 2} 0`, 'none', 3.2, '#7d99a8'));
    const off = (i, x, y, rot, far) => tnAGo(160 + i * 110, 1560 - i * 130, { x: far, y: -30 + i * 9, r: 200, p: [x, y - 6] }, tnATin(x, y, 34, { rot }));
    return gust(-100, -62, 46, 0) + gust(-52, -64, 30, 150) + gust(-22, -62, 26, 80) + rdEdge(off(2, 32, 4, 0, 60) + off(1, 33, -9, 6, 64) + off(0, 36, -23, 14, 60)) +
      g('translate(-19,0)', tnAGo(120, 1600, { x: 6 }, cbHLeg(-1) + cbHLeg(1) + tnAGo(120, 1600, { r: 9, p: [0, -30] }, g('translate(0,-30) rotate(8) translate(0,30)', tnABeat(60, 1780, 11, { r: 9, p: [13, -30] }, rdTail('M13 -28 C26 -32 36 -24 50 -32')) + catTorso([0, -34], [0, -58], 15, 13, 0) + tnABeat(60, 1780, 14, { x: 2 }, face({})) + rdArm([11, -52], [26, -40], [4, -36]) + rdArm([-11, -52], [-26, -38], [-3, -43]))))); } },

  // page 13: here they come! Quick, under here. Tap: it walks
  tin13: { h: 82, says: ['Nobody in here.', 'Tip, tap, tip.', 'Just a tin.'], draw: () => {
    const legs = step => rdBoot(-16 - step, 0) + rdBoot(8 + step, 0);
    const eyes = l => [-12, 10].map(x => ell(x, 4, 7.5, 6, '#a5d465', 1.8) + ell(x + l * 3.5, 4, 2.4, 4, INK, 0, 'none') + circ(x + l * 3.5 + 1.2, 2, 1.1, '#fff', 0, 'none')).join('');
    return rdDo('tnAWalk13', tnABeat(200, 1500, 4, { r: -12, p: [36, -2] }, rdTail('M34 -3 C48 4 56 -8 50 -20')) + tnAWhen(230, 1420, g('scale(-1,1)', tnAFlap(legs(-3), legs(5)))) +
      tnAGo(150, 1580, { y: -8 }, g('translate(0,-9)', tnABeat(300, 1260, 5, { r: 3 }, pth('M-40 -12 L-40 8 Q0 17 40 8 L40 -12Z', '#2b1d13', 2) + tnATurns(eyes(0), [230, eyes(-1)], [900, eyes(1)], [1640]) +
        pth('M-48 -10 L-36 -58 L36 -58 L48 -10 Q0 2 -48 -10Z', TINCOL.side, 2.5) + pth([-.8, -.58, -.34, -.11, .11, .34, .58, .8].map(t => `M${f(36 * t)} -51 L${f(48 * t)} -7`).join(' '), 'none', 1.9, TINCOL.dark) + ell(0, -58, 36, 5.600, TINCOL.light, 2.4) +
        pth('M-48 -13 Q0 -1 48 -13 L49 -7 Q0 6 -49 -7Z', TINCOL.light, 2.3))))); } },

  // page 14: nobody moved. Nor will he, not a whisker. Tap: not even with an itch on his nose
  tin14: { h: 114, says: ['…itchy nose!', 'Must… not… move!', 'Ahh.'], draw: () => {
    const Y = -76, face = o => cbHHead(0, Y, 21, Object.assign({ mouth: pth(`M-5 ${Y + 12.5} L5 ${Y + 12.5}`, 'none', 2.2) }, o));
    const cross = face({ over: tnAEyes(0, Y, 21, [1, .8], [-1, .8]) });
    return limb('M-8 -34 L-7 -22', 9, CAT.fur) + limb('M8 -34 L7 -22', 9, CAT.fur) + rdBootFront(-9.5, -6) + rdBootFront(9.5, -6) + catTorso([0, -34], [0, -58], 15, 13, 0) +
      tnAGone(700, 900, rdTail('M14 -26 C36 -22 44 -8 52 -3')) + tnASpoon(-35, -40, 72, 46) + rdArm([-11, -54], [-26, -48], [-35, -42]) +
      tnATurns(face({ look: [0, 0] }), [140, tnABeat(140, 560, 5, { x: 1.6 }, cross)], [900, face({ eyes: 'closed', mouth: pth(`M-6 ${Y + 11} Q0 ${Y + 15} 6 ${Y + 11}`, 'none', 2.2) })], [1640]) + tnABeat(140, 560, 5, { x: 1.3 }, tnAHelmet(0, Y + 2, 21.5)) +
      tnAWhen(700, 900, tnABeat(700, 900, 5, { x: -7, r: 3, p: [46, -40] }, cbHTail('M12 -24 C54 -20 58 -58 42 -70 C34 -76 22 -68 9 -71', 8))) +
      tnADisc(2, -33, 24); } },

  // page 15: they put down their clubs. Is it over? Tap: a good look round
  tin15: { h: 96, says: ['Is it over?', 'All clear?', 'Phew!'], draw: () => {
    const face = o => cbHHead(0, -58, 22, o);
    const paws = [-27, 27].map(x => circ(x, -36, 6.4, CAT.white, 2.1) + pth(`M${x - 2} -40 l0 3 M${x + 2} -40 l0 3`, 'none', 1.3)).join('');
    return tnABigTin(-3, 5, 100, 40, rdCut(200, rdDo('tnAPeep15', pth('M-15 14 C-20 -20 -14 -40 -12 -46 L12 -46 C14 -40 20 -20 15 14Z', CAT.fur, 2.4) + pth('M-9 -44 C-9 -24 -4 -16 0 -12 C4 -16 9 -24 9 -44Z', CAT.white, 0, 'none') +
      tnATurns(face({ look: [0, -.2], brow: -1 }), [420, face({ look: [-1, 0], eyes: 'huge', tilt: -6 })], [900, face({ look: [1, 0], eyes: 'huge', tilt: 6 })], [1320, face({ eyes: 'closed', talk: .3 })], [1700])), 0)) +
      g('translate(-3,5)', tnAGone(60, 260, paws)); } },

  // page 16: the raiders paid every sack back. The robin has brought his tin back too, with a flower. Tap: pat, pat
  tin16: { h: 108, says: ['There, there.', 'Pat, pat.', 'Friends!'], draw: () => {
    const face = o => cbHHead(3, -73, 20, o), rob = o => tnARobin(-44, 3, .78, false, o);
    return tnATurns(rob({ low: true, eye: 'sad' }), [420, tnABeat(420, 400, 2, { ky: .9, p: [-42, 3] }, rob({ low: true, eye: 'shut' }))], [820, tnABeat(820, 860, 3, { y: -5 }, rob({ eye: 'glad', beak: 'open', wing: 'out' }))], [1700]) +
      tnAFlower(-2, -3, 2) + tnATin(-3, 6, 34) +
      g('translate(33,0) scale(-1,1)', tnASide('', { tail: 'M-12 -32 C-20 -30 -22 -44 -16 -54' }) + rdAt(0, -34, 'tnABow16', catTorso([-4, -34], [3, -56], 14, 12, 1) + tnATurns(face({ look: [.8, .9], tilt: 9, mouth: pth('M-2 -60.500 Q3 -57.500 8 -60.500', 'none', 2) }), [300, face({ eyes: 'closed', tilt: 12, mouth: pth('M-3 -61 Q3 -55.500 9 -61', 'none', 2.2) })], [1700]) +
        tnATurns(rdArm([-3, -52], [-20, -44], [-9, -34]) + rdArm([9, -52], [22, -44], [8, -37]), [240, rdArm([-3, -52], [-20, -44], [-9, -34]) + tnABeat(300, 1260, 4, { y: -8 }, rdArm([8, -53], [36, -66], [60, -43]))], [1620]))); } },

  // page 17: the raiders got work, and so has the robin. So proud! Tap: careful…
  tin17: { h: 110, says: ['Careful…', 'Hup, two!', 'Well done!'], draw: () => {
    const face = o => cbHHead(0, -75, 20, o), body = (o) => tnARobin(0, 0, .95, false, Object.assign({ legs: false, eye: 'shut' }, o));
    return g('translate(25,-3) scale(.95)', tnABody('M14 -26 C30 -26 34 -44 29 -58') + tnATurns(face({ look: [-.9, .7], tilt: -6, brow: -.6 }), [150, face({ look: [-1, .4], eyes: 'huge', brow: -1, tilt: -8 })], [620, face({ look: [-.5, .4], eyes: 'huge', brow: -1, tilt: 2 })], [1050, face({ look: [-1, .4], eyes: 'huge', brow: -1, tilt: -8 })], [1500, face({ eyes: 'bright', talk: .35, tilt: -5 })], [1800]) +
        tnASway(150, 1350, 2, { x: -3, y: -3 }, rdArm([-11, -54], [-28, -60], [-34, -43]) + rdArm([11, -54], [12, -38], [-9, -34]))) +
      g('translate(-32,4)', rdDo('tnAMarch17', g('scale(.95)', tnAFlap(tnALegs(0), tnALegs(6))) + tnABeat(150, 1440, 9, { y: -3 }, body() + tnASway(150, 1400, 2, { r: -15, p: [4, -42] }, tnATin(5, -41, 48, { rot: 3 }))))); } },

  // page 18: even a king waits his turn. Boots is the whole of this queue. Tap: one step forward
  tin18: { h: 110, says: ['One step!', 'After me, please.', 'Nearly there!'], draw: () => {
    const face = o => cbHHead(3, -75, 20, o), post = x => rct(x - 2.6, -36, 5.2, 41, '#e0b650', 2.2) + ell(x, 5, 9, 3.6, GOLD, 2.2) + circ(x, -40, 5, GOLD, 2.2);
    const watch = () => pth('M8 -40 C14 -28 24 -30 27 -40', 'none', 2.2, '#9c7420') + circ(27, -49, 10.5, GOLD, 2.3) + circ(27, -49, 7.2, '#fffdf4', 1.6) + pth('M27 -54 L27 -49 L31 -47', 'none', 2.2);
    return g('translate(18,0) scale(-1,1)', rdDo('tnAQueue18', tnASide(tnATurns(face({ look: [1, .8], tilt: 7, brow: .5 }), [500, face({ look: [1, -.3], tilt: -3 })], [800, face({ eyes: 'closed', tilt: -7 })], [1500, face({ look: [1, 0] })], [1800]),
        { tail: 'M-12 -32 C-26 -30 -32 -44 -25 -58', near: tnABeat(60, 420, 3, { r: -7, p: [-16, 0] }, rdLeg([-8, -32], [-10, -26], [-11, -6])), far: tnABeat(800, 440, 2, { r: -16, p: [4, -32] }, rdLeg([4, -32], [7, -26], [7, -6])) }) +
        tnADisc(-7, -37, 15, { crumbs: true }) + rdArm([-4, -54], [-26, -46], [-16, -30]) + tnATurns(watch() + rdArm([6, -54], [18, -40], [25, -39]), [500, rdArm([6, -54], [20, -44], [10, -32])], [1560]))) +
      post(-56) + post(50) + pth('M-56 -37 Q-3 -5 50 -37', 'none', 7.5, INK) + pth('M-56 -37 Q-3 -5 50 -37', 'none', 4, '#b3262c'); } },

  // page 19: the mice got it. Tap: and here comes another one
  tin19: { h: 110, says: ['Excuse me!', 'Squeak!', 'Another one?'], draw: () => {
    const face = o => cbHHead(0, -75, 21, o), mid = at => tnABeat(at, 260, 1, { y: -11 }, cbHLeg(-1)) + tnABeat(at - 170, 260, 1, { y: -11 }, cbHLeg(1));
    return g('translate(17,-5)', rdTail('M14 -26 C34 -26 38 -44 32 -58') + mid(1180) + catTorso([0, -34], [0, -58], 15, 13, 0) + rdArm([11, -54], [31, -46], [15, -36]) +
        tnATurns(face({ look: [-1, .9], tilt: -7, brow: .7 }), [250, face({ look: [-1, .2], tilt: -9, brow: .7, talk: .3 })], [650, face({ look: [1, .9], tilt: 7, eyes: 'huge' })], [1050, face({ look: [0, 1], eyes: 'huge' })], [1350, face({ look: [-.7, 1], tilt: -5, eyes: 'huge' })], [1700]) +
        tnABeat(100, 540, 2, { r: -14, p: [-11, -54] }, rdArm([-11, -54], [-34, -48], [-37, -66]) + limb('M-37 -70 L-38 -78', 3.600, CAT.white))) +
      g('translate(-34,5)', rdDo('tnAMouse19a', tnAMouse())) + rdEdge(g('translate(-34,5)', rdDo('tnAMouse19b', tnAMouse()))); } },

  // page 20: silver! Something in there glitters. Tap: he has got it! It is… a pie tin
  tin20: { h: 106, says: ['It glitters!', 'Silver! …Oh.', 'Treasure!'], draw: () => {
    const face = o => tnAHead(0, -62, 20, o);
    const shine = (x, y, r) => star4(x, y, r, '#fff3b0');
    return tnACupboard(-42, 53, 96, []) + tnATin(-27, -2, 26, { rot: -6 }) + tnATin(41, -2, 20) + tnAGone(460, 1320, shine(20, -62, 9) + shine(31, -50, 6)) +
      tnATurns(tnABeat(40, 420, 3, { r: 5, p: [0, 4] }, limb('M-9 -26 L-12 -18', 11, CAT.fur) + limb('M9 -26 L12 -18', 11, CAT.fur) + rdBootFront(-14, 0) + rdBootFront(14, 0) +
          ell(0, -36, 26, 23, CAT.fur, 2.5) + pth('M-25 -40 Q-17 -40 -13 -34 M-23 -28 Q-16 -29 -12 -25 M25 -40 Q17 -40 13 -34 M23 -28 Q16 -29 12 -25', 'none', 2.3, CAT.dark) +
          tnABeat(0, 480, 3, { r: 14, p: [0, -48] }, cbHTail('M0 -46 C-4 -62 12 -72 4 -88 C-2 -98 -14 -96 -14 -88', 9))),
        [460, g('translate(0,2) scale(.96)', tnABody() + tnATurns(face({ eyes: 'bright', talk: .6, tilt: -4 }), [1150, face({ eyes: 'smug', tilt: 3, mouth: pth('M-5 -51 L5 -51', 'none', 2.2) })]) +
          tnAGone(1150, 750, rdArm([-11, -54], [-36, -62], [-22, -92]) + rdArm([11, -54], [36, -62], [22, -92]) + tnADisc(0, -100, 22) + tnAFlap(shine(-26, -112, 9) + shine(25, -90, 7), shine(26, -113, 9) + shine(-25, -88, 7))) +
          tnAWhen(1150, 750, tnATin(0, -22, 42) + rdArm([-11, -52], [-34, -42], [-20, -29]) + rdArm([11, -52], [34, -42], [20, -29])))], [1780]) + tnADome(-46, 6, 26, { rot: -4 }) + tnATin(40, 8, 30, { rot: 8 }); } },

  // page 21: coins are stamped, clang, clang. Tap: and every clang lifts him off the floor
  tin21: { h: 122, says: ['CLANG!', 'Clang! Clang!', 'Boing!'], draw: () => {
    const face = o => tnAHead(3, -75, 20, o), three = [0, 1, 2].map(i => 60 + i * 560);
    return pth('M12 5 L16 -12 L8 -20 L4 -30 L54 -30 L50 -20 L42 -12 L46 5Z', '#5d6469', 2.5) + pth('M7 -26.500 L50 -26.500', 'none', 2.6, '#8d979e') + three.map(at => tnAWhen(at + 150, 190, tnAClang(30, -44, 27, 200, 340, 6))).join('') +
      g('translate(29,-31)', rdDo('tnAFlat21', tnATin(0, 0, 38))) +
      g('translate(-32,0)', rdDo('tnAJolt21', tnASide(tnATurns(face({ look: [1, .4], over: tnATongue(6, -75, 20, 6) }), ...three.flatMap(at => [[at + 150, face({ eyes: 'tight', ears: [-34, 34] })], [at + 440, face({ look: [1, .4], over: tnATongue(6, -75, 20, 6) })]])), { tail: 'M-12 -32 C-24 -30 -30 -42 -24 -54' }) +
        rdArm([-4, -54], [-22, -46], [-12, -34]) + rdAt(6, -54, 'tnAHammer21', g('translate(27,-70) rotate(14)', tnAMallet()) + rdArm([6, -54], [20, -54], [27, -70])))); } },

  // page 22: is it a good coin? You can tell by biting it. Tap: ow
  tin22: { h: 110, says: ['Ow!', 'Crunch… ow!', 'Too hard!'], draw: () => {
    const X = 0, Y = -74, r = 22, face = o => tnAHead(X, Y, r, o);
    const coin = (x, y) => tnADisc(x, y, 15) + star4(x, y, 8.5, GOLD);
    const grin = pth('M-8 -65 Q0 -69 8 -65 L7 -57 Q0 -54 -7 -57Z', '#7a2a24', 2) + pth('M-7 -65.500 L-4 -59.500 L-1 -66.500 L1 -66.500 L4 -59.500 L7 -65.500', '#fff', 1.4);
    return cbTail() + cbBooted20on('') + tnABeat(520, 420, 5, { x: 2.5 },
      tnATurns(face({ look: [0, .9], mouth: grin }), [200, face({ eyes: 'closed', mouth: grin })], [520, face({ eyes: 'tight', ears: [-44, 44], talk: .6 })], [1000, face({ eyes: 'tight', ears: [-20, 20], tilt: 9, mouth: pth('M-6 -60 q3 -4 6 0 t6 0', 'none', 2.2), over: pth('M9 -71 C16 -76 28 -70 25 -60 C22 -52 10 -54 8 -60Z', '#ec8f86', 2) })], [1640])) +
      tnATurns(coin(0, -41) + rdArm([-14, -46], [-38, -28], [-15, -38]) + rdArm([14, -46], [38, -28], [15, -38]), [200, coin(0, -56) + rdArm([-14, -46], [-38, -38], [-15, -53]) + rdArm([14, -46], [38, -38], [15, -53])], [520, tnABeat(520, 420, 5, { y: -2.5 }, coin(0, -42) + rdArm([-14, -46], [-38, -30], [-15, -40]) + rdArm([14, -46], [38, -30], [15, -40]))],
        [1000, coin(-18, -28) + rdArm([-14, -46], [-44, -42], [-33, -26]) + rdArm([14, -46], [40, -40], [24, -56])], [1640]) + tnAWhen(500, 360, tnAClang(0, -58, 36, 0, 360, 9)); } },

  // page 23: a favour, paid for with one crumb. Tap: thank you, and a bow
  tin23: { h: 120, says: ['One crumb!', 'Thank you!', 'After you!'], draw: () => {
    const face = o => tnAHead(3, -75, 20, o), rob = o => tnARobin(31, 6, .74, true, o);
    return rct(-12, -98, 46, 102, '#a8713e', 2.5) + rct(-7, -93, 36, 95, '#f5d894', 1.9) + tnABeat(820, 420, 1, { kx: 1.16, p: [33, 0] }, pth('M33 -96 L53 -106 L53 10 L33 2Z', '#4f7a78', 2.5) + pth('M39.500 -98 L39.500 4 M46.500 -102 L46.500 7', 'none', 1.8, '#345755') + circ(48, -48, 3.6, GOLD, 1.9)) +
      tnATurns(rob({ wing: 'out' }), [330, rob({ eye: 'glad', wing: 'out' })], [760, tnABeat(760, 620, 2, { r: -16, p: [36, 5] }, rob({ eye: 'shut', wing: 'out' }))], [1400]) +
      // he carries the tins on his head, so he bows very, very carefully
      g('translate(-34,0)', tnASide('', { tail: 'M-12 -32 C-22 -30 -28 -42 -22 -52' }) + rdArm([-4, -53], [-22, -44], [-11, -34]) + tnAGo(700, 800, { r: 9, p: [0, -50] }, tnABeat(240, 1300, 3, { r: -3, p: [3, -92] }, tnATin(3, -90, 32) + tnATin(4, -97, 31) + tnATin(2, -104, 30)) +
        tnATurns(face({ look: [1, .7] }), [340, face({ eyes: 'bright' })], [760, face({ eyes: 'closed' })], [1400]))) +
      tnATurns(rdArm([-29, -53], [-14, -44], [1, -34]) + tnAPass(150, 180, { x: 7, y: 15 }, tnACrumb(3, -41, 1.15)), [335, rdArm([-29, -53], [-14, -44], [1, -34])], [1000, rdArm([-29, -53], [-22, -34], [-35, -40])], [1500, rdArm([-29, -53], [-14, -44], [1, -34]) + tnACrumb(3, -41, 1.15)]); } },

  // page 24: he puts one by for later, and tucks it in. Tap: pat, pat. Night night
  tin24: { h: 108, says: ['Night night.', 'Shhh…', 'For later.'], draw: () => {
    const face = o => tnAHead(-20, -66, 20, o);
    const quilt = pth('M-4 -24 C10 -32 20 -29 30 -24 L34 4 L-12 4Z', '#b9473f', 2.4) + pth('M-8 -10 C8 -16 20 -15 32 -11', 'none', 3, '#f3d9a0') + pth('M9 -28 L8 3 M22 -27 L24 3', 'none', 3, '#f3d9a0');
    return g('translate(-20,0)', rdTail('M-14 -12 C-36 -10 -42 -28 -34 -42') + pth('M-19 2 C-24 -22 -18 -44 -12 -50 L12 -50 C18 -44 24 -22 19 2Z', CAT.fur, 2.4) + pth('M-10 -50 C-12 -34 -6 -22 0 -17 C6 -22 12 -34 10 -50Z', CAT.white, 0, 'none')) + rdBoot(-32, 0) +
      tnATurns(face({ look: [1, .9], tilt: 9, mouth: pth('M-25 -54 Q-20 -50.500 -15 -54', 'none', 2) }), [620, face({ eyes: 'closed', tilt: 11, mouth: pth('M-25 -54 Q-20 -50.500 -15 -54', 'none', 2) })], [1060, face({ look: [0, 0], tilt: 3, mouth: circ(-20, -54, 2.4, '#7a2a24', 1.6) })], [1740]) +
      pth('M48 8 L48 -44 C48 -50 56 -50 56 -44 L56 8Z', TNWOOD.frame, 2.4) + g('translate(40,-26) rotate(8)', pth('M-16 -12 C-10 -17 10 -17 13 -12 C16 -4 16 6 12 12 C4 15 -10 15 -16 12 C-19 4 -19 -5 -16 -12Z', '#fffdf4', 2.3)) + tnADisc(32, -28, 15) + pth('M26 -29 q3 2.600 6 0 M34.500 -28 q3 2.600 6 0', 'none', 2) +
      tnAWhen(1000, 740, rdDo('rdZeds', rdZed(34, -58, 4) + rdZed(44, -72, 5.5))) + tnAGo(60, 1700, { x: 4, y: -6 }, quilt) + pth('M-16 9 L-16 -7 L55 -3 L55 9Z', TNWOOD.light, 2.4) +
      tnATurns(rdArm([-8, -44], [10, -44], [8, -26]) + rdArm([-32, -44], [-42, -24], [-12, -21]), [420, tnABeat(420, 560, 2, { y: -8 }, rdArm([-8, -44], [14, -52], [16, -32])) + rdArm([-32, -44], [-42, -24], [-12, -21])], [1060, rdArm([-32, -44], [-42, -24], [-12, -21]) + limb('M-8 -44 Q12 -42 -6 -48', 7, CAT.fur) + circ(-14, -47, 5.600, CAT.white, 2) + limb('M-17 -49 L-19.500 -56', 3.400, CAT.white)], [1740]); } },

  // page 25: what you saved stayed yours. He is asleep. Nearly. Tap: nobody gets past him
  tin25: { h: 88, says: ['Zzz… I see you.', 'Mine.', 'Zzz…'], draw: () => {
    const X = -25, Y = -52, r = 18;
    const one = (k, l) => tnAHead(X, Y, r, { eyes: 'closed', tilt: -5, over: k ? circ(X + k * 7.2, Y - 1.5, 5.400, '#a5d465', 1.7) + ell(X + k * 7.2 + l * 2.6, Y - 1.5, 1.9, 3, INK, 0, 'none') + pth(`M${X + k * 7.2 - 6} ${Y - 4.5} L${X + k * 7.2 + 6} ${Y - 4.5}`, 'none', 2.4) : '' });
    return tnADome(-34, 5, 40) + tnADome(34, 5, 40) + tnATin(0, 5, 42) + tnATin(-20, -8, 42, { rot: 3 }) + tnATin(21, -8, 42, { rot: -3 }) +
      tnABeat(0, 1900, 2, { ky: 1.05, p: [0, -18] }, pth('M-36 -22 C-40 -44 -14 -60 10 -58 C36 -56 50 -40 46 -26 C44 -14 -30 -12 -36 -22Z', CAT.fur, 2.5) + pth('M-2 -57 Q4 -47 0 -38 M12 -57 Q18 -47 14 -38 M26 -53 Q31 -45 28 -37', 'none', 2.5, CAT.dark)) +
      rdBoot(40, -25, 14) + rdTail('M46 -36 C56 -54 40 -66 34 -74') + ell(-34, -24, 9, 5.6, CAT.white, 2) + ell(-15, -22, 9, 5.6, CAT.white, 2) +
      tnATurns(one(1, 0), [150, one(1, -1)], [560, one(1, 1)], [960, one(0, 0)], [1180, one(-1, 0)], [1620, one(0, 0)], [1740]) + tnAWhen(960, 760, rdDo('rdZeds', rdZed(-6, -82, 4) + rdZed(8, -96, 5.5))); } },

  // page 26: the first lords planted their flags. So does he. Tap: somebody moves in
  tin26: { h: 116, says: ['Cheep! Home!', 'That was quick.', 'Hey! Oh, all right.'], draw: () => {
    const face = o => tnAHead(3, -73, 20, o), rob = o => tnARobin(0, 0, .5, true, o);
    return tnADome(30, 5, 50, { d: 40, e: 4 }) + tnADome(30, -32, 54, { d: 17, e: 4 }) + pth('M17 7 L17 -12 C17 -27 43 -27 43 -12 L43 7Z', TNWOOD.dark, 2.2) +
      tnAWhen(740, 960, g('translate(31,6)', tnABeat(860, 760, 3, { y: -4 }, rob({ eye: 'glad', beak: 'open' })))) +
      limb('M30 -48 L30 -100', 3.600, '#c08a4c') + circ(30, -102, 3.4, GOLD, 1.8) + tnABeat(0, 1900, 4, { ky: .93, kx: .94, p: [30, -88] }, pth('M31 -99 C38 -103 44 -94 54 -98 L52 -75 C44 -72 38 -81 31 -77Z', '#3f6f95', 2.3) + ell(41.5, -84.5, 4.2, 3.400, '#fff', 0, 'none') + [[-5, -4.5], [-1.600, -7.5], [2.400, -7.300], [5.400, -4]].map(([a, b]) => circ(41.5 + a, -84.5 + b, 1.6, '#fff', 0, 'none')).join('')) +
      g('translate(-29,0)', tnASide(tnATurns(face({ look: [1, -.5], tilt: -6, mouth: pth('M-2 -61 Q4 -57 9 -62', 'none', 2.2) }), [130, face({ look: [-.4, -1], eyes: 'huge' })], [420, face({ look: [1, .3], eyes: 'huge' })], [740, face({ look: [1, .9], eyes: 'huge', talk: .25, tilt: 8 })], [1250, face({ eyes: 'bright', tilt: 8 })], [1720]), { tail: 'M-12 -32 C-24 -30 -30 -42 -24 -54' }) + rdArm([-4, -54], [-20, -44], [-10, -34])) + rdArm([-23, -55], [2, -50], [27, -62]) +
      g('translate(31,6)', rdDo('tnAMoveIn26', g('translate(0,0)', tnAFlap(tnARobin(0, 0, .5, false, { wing: 'up', legs: false }), tnARobin(0, 0, .5, false, { wing: 'down', legs: false }))))); } },

  // page 27: the hole filled up with water. So has the bucket. He has not noticed. Tap: now he has
  tin27: { h: 110, says: ['Drip, drip… oh.', 'Wet boots!', 'Tum-te-tum.'], draw: () => {
    const face = o => tnAHead(3, -75, 20, o), W = '#9fd0ea', E = '#4b87ab', pucker = ell(4, -62.5, 3, 3.6, '#7a2a24', 2);
    const fall = (d) => pth(d, 'none', 8, E) + pth(d, 'none', 4.6, W);
    return g('translate(-16,0) scale(-1,1)', tnASide(tnATurns(face({ eyes: 'closed', tilt: -7, mouth: pucker }), [820, face({ look: [.2, 1], eyes: 'huge', tilt: 4 })], [1180, face({ look: [.2, 1], eyes: 'huge', tilt: 4, brow: -1, talk: .4, ears: [-30, 30] })], [1660]), { tail: 'M-12 -32 C-20 -32 -22 -44 -16 -56', near: tnABeat(1180, 480, 2, { y: -11 }, rdLeg([-8, -32], [-10, -26], [-11, -6])), far: tnABeat(1300, 360, 1, { y: -11 }, rdLeg([4, -32], [7, -26], [7, -6])) }) +
        tnABeat(60, 740, 2, { r: -6, p: [20, -50] }, limb('M14 -62 L35 0', 4, '#c08a4c') + pth('M29 -2 C22 4 20 8 18 10 L27 8 L31 11 L36 8 L42 11 L45 7 C44 2 42 -1 39 -3Z', '#f3ead6', 2.3) + rdArm([6, -54], [10, -40], [18, -49]) + rdArm([-4, -54], [6, -28], [24, -33]))) +
      tnAGone(740, 1000, cbHNote(-50, -88, 1.1)) +
      tnAGo(60, 1800, { kx: 2.3, ky: 1.25, p: [52, 5] }, pth('M6 5 C4 -1 18 -4 32 -4 C48 -4 54 0 54 5 C54 10 44 12 30 12 C14 12 7 10 6 5Z', W, 2, E)) +
      pth('M17 -36 L22 2 Q36 7 48 2 L53 -36Z', '#a8713e', 2.5) + pth('M18.500 -25 Q35 -19 51.500 -25 M21 -7 Q35 -1 49.500 -7', 'none', 3.2, '#5d6469') + ell(35, -37, 19, 5.600, W, 2.4, E) + ell(35, -37, 18, 4.600, W, 0, 'none') + fall('M20 -35 C14 -32 16 -14 15 2') + fall('M44 -33 C45 -20 43 -8 44 3') +
      tnABeat(0, 1900, 5, { y: 2.5 }, pth('M26 -34 q5 -3 10 0', 'none', 2, '#fff')) + [0, 1, 2].map(i => g(`translate(${[15, 44, 15][i]},-30)`, `<g class="tnADrip27" style="--at:${i * 190}ms">${cbDrop(0, 0, 1.3)}</g>`)).join(''); } },
});
