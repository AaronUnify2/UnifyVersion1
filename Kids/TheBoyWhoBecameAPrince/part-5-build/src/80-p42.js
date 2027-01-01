/* =====================================================================
   PAGE 42 · the golden chain
   People bring their hard questions to the king. The ones too hard even for
   him go on past him, out of his book and back through time, from hand to
   hand: a scholar, a shipbuilder, a mathematician with her zero, the
   mill-builder of page 40, a farmer, a potter, a scribe, and far back an old
   woman with a stone to write on, and the first wheel. Today's question is a
   small one with a wheel off: how do you keep a wheel on? (A peg through the
   axle. It really is thousands of years old.)
   Everything here ends in V42. The people are page 17's, seen from near.
   ===================================================================== */

// To three places, for sizes and fading (f keeps only one, and they would jump)
const fineV42 = n => Math.round(n * 1000) / 1000;

// The ports' dyes with fine stitches, which page 17 doesn't make.
(function fineStitchesV42() {
  let d = '';
  for (const name of Object.keys(TP_DYES_Ports5)) for (const i of [0, 1]) for (const k of ['a', 'b', 'c'])
    if (!document.getElementById(`tf-${name}${i}${k}`)) d += `<pattern id="tf-${name}${i}${k}" href="#tp-${name}${i}${k}" patternTransform="rotate(${{ a: 32, b: -32, c: 90 }[k]}) scale(.5)"/>`;
  document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${d}</defs></svg>`);
})();

/* ---------- the people ---------- */

// The king's own end of the chain
const KING_V42 = { x: 292, y: 792, k: 2.5, face: 1, lean: 4 };
const KID_V42 = { sp: { H: 146, skin: TP_SKIN[1], hair: 'walnut', tunic: 'sage1', k: 'a', hose: 'walnut' }, x: 84, y: 742, k: 1.9 };
const KIDHAND_V42 = [140, 506], KIDTOY_V42 = [176, 588], KINGKID_V42 = [192, 490], KINGHAND_V42 = [488, 424];

// What some of them wear besides: each is drawn in the person's own measure.
const ZERO_V42 = ell(0, 0, 7, 10, 'none', 4, TP.snow[0]);
function wearV42(who, H) {
  const wy = -H * .5, sy = -H * .78;
  if (who === 'maths') return tpShape(`M-12 ${f(sy + 2)} L2 ${f(sy - 5)} C10 ${f(sy + 18)} 16 ${f(wy - 18)} 19 ${f(wy - 4)} L2 ${f(wy - 2)} C-2 ${f(wy - 22)} -10 ${f(sy + 22)} -12 ${f(sy + 2)}Z`, 'weld', 'c', 2.6) +
    pth(`M-6 ${f(wy)} L-4 ${f(wy + 14)} M16 ${f(wy)} L18 ${f(wy + 14)}`, 'none', 2.6, TP.ink) + tpShape(`M-12 ${f(wy + 12)} L28 ${f(wy + 12)} L28 ${f(wy + 52)} L-12 ${f(wy + 52)}Z`, 'weld1', 'a', 2.8) + rct(-7, wy + 17, 30, 30, '#4a4440', 1.4, TP.ink);
  if (who === 'mill') return g(`translate(-12,${f(wy + 24)}) scale(.3)`, tpGearStopped5(10, 'weld')) + pth(`M-12 ${f(wy + 3)} L-12 ${f(wy + 10)}`, 'none', 3, TP.ink);
  if (who === 'ship') return g(`translate(-9,${f(wy + 2)}) rotate(14)`, tpLimb('M0 -18 L0 24', 3.4, 'walnut1') + tpShape('M-4 -26 L16 -24 L13 -14 L-4 -16Z', 'slate1', 'a', 2.4));
  if (who === 'scribe') return tpShape(`M-14 ${f(sy - 1)} Q2 ${f(sy + 22)} 19 ${f(sy - 1)} Q2 ${f(sy - 9)} -14 ${f(sy - 1)}Z`, 'tileports', 'c', 2.4) + tpShape(`M-20 ${f(wy - 2)} L21 ${f(wy - 2)} L31 ${f(-H * .24)} L-27 ${f(-H * .24)}Z`, 'snow', 'c', 2.8);
  return '';
}
// Hats that the ports of pages 33 to 35 don't have: a farmer's wide one
// plaited from straw, and a scribe's straight black hair.
const HATS_V42 = {
  brim: r => tpShape(`M${f(-r * 1.8)} ${f(-r * .36)} Q${f(-r * .1)} ${f(-r * .9)} ${f(r * 1.75)} ${f(-r * .5)} Q${f(r * .2)} ${f(-r * .2)} ${f(-r * 1.8)} ${f(-r * .36)}Z`, 'weld1', 'a', 2.8) + tpShape(`M${f(-r * .84)} ${f(-r * .6)} C${f(-r * .8)} ${f(-r * 1.55)} ${f(r * .7)} ${f(-r * 1.6)} ${f(r * .76)} ${f(-r * .66)}Z`, 'weld1', 'c', 2.8) + pth(`M${f(-r * .84)} ${f(-r * .66)} Q0 ${f(-r * .9)} ${f(r * .76)} ${f(-r * .72)}`, 'none', 4, TP.madder[0]),
  bob: r => tpShape(`M${f(r * .82)} ${f(-r * .5)} C${f(r * .6)} ${f(-r * 1.3)} ${f(-r * 1.3)} ${f(-r * 1.3)} ${f(-r * 1.24)} ${f(-r * .1)} L${f(-r * 1.34)} ${f(r * .96)} L${f(-r * .3)} ${f(r * .96)} L${f(-r * .26)} ${f(-r * .3)} Q${f(r * .2)} ${f(-r * .52)} ${f(r * .82)} ${f(-r * .5)}Z`, 'sootports', 'c', 2.8) + pth(`M${f(-r * 1.06)} ${f(-r * .62)} Q${f(-r * .1)} ${f(-r * .98)} ${f(r * .78)} ${f(-r * .66)}`, 'none', 4, TP.weld[0])
};
const hatV42 = (sp, r) => sp.hat ? (HATS_V42[sp.hat] || HATS_Ports5[sp.hat])(r, sp.hatDye) : '';
// A pot to carry on your head, its foot at (0,0).
function potV42(k) { return g(`scale(${k})`, tpPot() + pth('M-27 -32 l8 8 l9 -8 l9 8 l9 -8 l9 8 l9 -8', 'none', 2.6, TP.snow[0])); }

// The chain of people, nearest first. x, y: where the feet are; h: how
// tall; face: which way, which is always toward the king's end; F and B:
// the front hand, toward the king, and the back hand, toward long ago; see:
// how much of them is there and how much is golden light; say: nothing, or
// what they do is in reactV42.
const CHAIN_V42 = [
  { id: 'scholar', x: 668, y: 736, h: 424, face: -1, F: [580, 434], B: [752, 462], see: 1, sp: { H: 200, skin: TP_SKIN[1], hair: 'sootports', beard: 'long', tunic: 'tileports', k: 'a', hose: 'walnut', gown: true, trim: 'weld', hat: 'turban', hatDye: 'snow' } },
  { id: 'ship', x: 838, y: 728, h: 372, face: -1, F: [798, 486], B: [886, 498], see: 1, sp: { H: 190, skin: TP_SKIN[0], hair: 'sootports', tunic: 'woad1', k: 'b', hose: 'woad', hat: 'straw', sleeves: 'rolled' } },
  { id: 'maths', x: 978, y: 708, h: 326, face: -1, F: [928, 506], B: [1026, 512], see: 1, sp: { H: 180, skin: TP.skinports[0], hair: 'sootports', tunic: 'madder', k: 'a', hose: 'walnut', gown: true, trim: 'weld', hat: 'flowers' } },
  { id: 'mill', x: 1094, y: 664, h: 280, face: -1, F: [1060, 520], B: [1132, 478], see: .97, sp: TP_AUTHOR_Door5 },
  { id: 'farmer', x: 1142, y: 520, h: 232, face: -1, F: [1142, 432], B: [1106, 366], see: .94, back: g('translate(-26,-112) rotate(-20) scale(1.9)', tpMotif('sheaf', 0)), sp: { H: 190, skin: TP_SKIN[0], hair: 'weld', tunic: 'sage', k: 'b', hose: 'walnut1', hat: 'brim' } },
  { id: 'potter', x: 1042, y: 402, h: 190, face: 1, F: [1078, 326], B: [1000, 318], see: .9, sp: { H: 184, skin: TP_SKIN[2], hair: 'sootports', tunic: 'madder1', k: 'c', hose: 'walnut', gown: true, trim: 'snow' } },
  { id: 'scribe', x: 940, y: 358, h: 168, face: 1, F: [972, 292], B: [906, 286], see: .86, sp: { H: 190, skin: TP_SKIN[2], hair: 'sootports', tunic: 'lime', k: 'c', hose: 'skinports1', hat: 'bob' } },
  { id: 'old', x: 822, y: 336, h: 182, face: 1, F: [884, 268], B: [856, 282], see: .86, sp: { H: 190, skin: TP_SKIN[1], hair: 'snow1', hairStyle: 'shaggy', tunic: 'walnut1', k: 'a', hose: 'walnut1', gown: true, fur: 'oat1' } }
];
const FAR_V42 = [[752, 290, 96, 'bun'], [702, 274, 76, 'staff'], [662, 262, 61, 'hat'], [630, 251, 49, 'small'], [607, 244, 39, 'bun'], [584, 238, 31, 'hat'], [565, 233, 25, 'bun'], [550, 229, 20, 'bun'], [538, 226, 15, 'bun']];
const SUN_V42 = [516, 214];

function partsV42(w, P) {
  const sp = w.sp, r = sp.H * .11, cx = r * .12, cy = -sp.H + r, p = partsV17(sp, P), [hx, hy, ht] = P.hat || [0, 0, 0];
  if (sp.hat) p.head += g(`translate(${f(cx + hx)},${f(cy + hy)}) rotate(${f(ht)})`, nearV17(hatV42(sp, r)));
  if (w.id === 'potter') p.head += g(`translate(${f(cx + hx)},${f(cy - r * .96 + hy)}) rotate(${f(ht)})`, nearV17(potV42(.92)));
  if (w.back) p.far = nearV17(w.back) + p.far;
  return p;
}
function manV42(w, P) {
  const p = partsV42(w, P);
  return `<g class="man-${w.id}V42" transform="${p.place}"><g>${p.legs}</g><g transform="${p.upper}"><g>${p.far}</g><g>${p.body}</g><g transform="${p.headAt}">${p.head}</g><g>${p.near}</g></g></g>`;
}
// Moves somebody, unless he is already like that.
function moveV42(svg, w, P) {
  const el = svg.querySelector(`.man-${w.id}V42`), key = JSON.stringify(P);
  if (el._p === key) return;
  el._p = key;
  const p = partsV42(w, P), [legs, up] = el.children, [far, body, head, near] = up.children;
  setV17(el, { at: p.place }); setV17(legs, { html: p.legs }); setV17(up, { at: p.upper });
  setV17(far, { html: p.far }); setV17(body, { html: p.body }); setV17(head, { html: p.head, at: p.headAt }); setV17(near, { html: p.near });
}
// How one of the chain stands, waiting: a hand to each side.
function standV42(w, more = {}) {
  const sit = w.id === 'old' ? { drop: 27, feet: [[24, 0, 0], [40, 0, 0]] } : {};
  const nap = w.id === 'farmer' ? { eyes: 'shut', mouth: 'o', head: 15, lean: 0, hat: [2, 3, 10] } : {};
  const o = Object.assign({ x: w.x, y: w.y, k: w.h / w.sp.H, face: w.face, eyes: 'open', mouth: 'smile', look: [.5, 0], F: w.F, B: w.B, slate: '0' }, sit, nap, more);
  const P = Object.assign({}, o, { near: { at: o.F, hand: 'fist' }, far: { at: o.B, hand: 'fist', bend: -1 }, extra: wearV42(w.id, w.sp.H) });
  if (w.id === 'old') P.far.item = g('rotate(38)', tpLimb('M0 -14 L0 20', 3.4, 'oat'));
  if (w.id === 'maths') P.extra += g(`translate(8,${f(-w.sp.H * .5 + 32)})`, o.slate === '0' ? ZERO_V42 : g('scale(-.42,.42)', askV42(TP.snow[0], 0)));
  delete P.F; delete P.B; delete P.slate;
  return P;
}
function kingV42(more = {}) {
  return Object.assign({}, KING_V42, { eyes: 'open', mouth: 'line', brow: 'sad', look: [.3, .7], head: 6, near: { at: KINGHAND_V42, hand: 'fist' }, far: { at: KINGKID_V42, hand: 'fist', bend: -1 } }, more);
}
function kidV42(more = {}) {
  return Object.assign({ x: KID_V42.x, y: KID_V42.y, k: KID_V42.k, face: 1, eyes: 'wide', brow: 'sad', mouth: 'sad', look: [.6, -.5], near: { at: KIDTOY_V42, hand: 'open', turn: 20 }, far: { at: KIDHAND_V42, hand: 'fist' } }, more);
}
const KINGMAN_V42 = { id: 'king', sp: TP_KING3_OLD }, KIDMAN_V42 = { id: 'kid', sp: KID_V42.sp };

/* ---------- things ---------- */

// One small golden flower, its middle at (0,0), about 20 across.
const flowerV42 = k => {
  let s = '';
  for (let i = 0; i < 5; i++) { const a = (i * 72 - 90) * Math.PI / 180; s += circ(f(Math.cos(a) * 6.4), f(Math.sin(a) * 6.4), 5.4, TP.weld[0], 2.6, TP.ink); }
  for (let i = 0; i < 5; i++) { const a = (i * 72 - 90) * Math.PI / 180; s += circ(f(Math.cos(a) * 5.6), f(Math.sin(a) * 5.6), 4.4, TP.weld[0], 0, 'none'); }
  return g(`scale(${fineV42(k)})`, s + circ(0, 0, 3.6, TP.madder[0], 1.6, TP.ink));
};
// The golden chain is a daisy chain: a fine golden thread with small golden
// flowers on it, hanging loosely from one hand to the next. (Never metal
// links: nobody here is tied to anybody.) k: how thick.
function linksV42(a, b, k) {
  const A = [a[0], a[1] + 4 * k], B = [b[0], b[1] + 4 * k], d = Math.hypot(B[0] - A[0], B[1] - A[1]), sag = Math.max(20, 46 - d * .16) * k;
  const at = t => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t + sag * 4 * t * (1 - t)];
  const way = `M${f(A[0])} ${f(A[1])} Q${f((A[0] + B[0]) / 2)} ${f((A[1] + B[1]) / 2 + sag * 2)} ${f(B[0])} ${f(B[1])}`;
  let s = pth(way, 'none', 6.4 * k, TP.ink) + pth(way, 'none', 3.2 * k, TP.weld[0]);
  const n = Math.max(1, Math.min(5, Math.round((d + sag) / (34 * k))));
  for (let i = 0; i < n; i++) { const [x, y] = at((i + 1) / (n + 1)); s += g(`translate(${f(x)},${f(y)}) rotate(${(i * 31) % 72})`, flowerV42(k)); }
  return s;
}
const linkV42 = w => Math.max(.5, Math.min(1.1, w.h / 400 + .06));
// A big golden question mark, its middle at (0,0), about 70 tall.
function askV42(col = TP.weld[0], edge = 9) {
  const d = 'M-16 -14 C-18 -38 20 -42 19 -16 C18 2 0 -2 0 15', dot = 'M0 31 L0 31.4';
  return (edge ? pth(d, 'none', 12 + edge * 2, TP.snow[0]) + pth(dot, 'none', 14 + edge * 2, TP.snow[0]) + pth(d, 'none', 19, TP.ink) + pth(dot, 'none', 21, TP.ink) : '') +
    pth(d, 'none', 12, col) + pth(dot, 'none', 14, col) + (edge ? pth('M-13 -19 C-10 -31 2 -33 8 -29', 'none', 3, TP.weld[1]) : '');
}
// The answer: a wheel of three boards, as the first ones were, on the end of
// its axle, with a peg pushed through so that it can't come off. r: how
// big; peg: left out if it has not got one.
function wheelV42(r, peg = true, dye = 'walnut1') {
  let s = circ(0, 0, r, tpFill(dye, 'c'), 3.4, TP.ink) + pth(`M${f(-r * .36)} ${f(-r * .93)} V${f(r * .93)} M${f(r * .36)} ${f(-r * .93)} V${f(r * .93)}`, 'none', 2.4, TP.ink);
  s += circ(0, 0, r * .3, peg ? TP.walnut[0] : TP.ink, 2.8, TP.ink);
  if (peg) s += g('rotate(24)', rct(-r * .11, -r * .62, r * .22, r * 1.16, TP.weld[0], 2.6, TP.ink, { rx: r * .08 }) + rct(-r * .2, -r * .74, r * .4, r * .2, TP.weld[1], 2.6, TP.ink, { rx: r * .08 }));
  return s;
}
// His wooden lion on wheels. Its wheels stand on (0,0). on: the front wheel
// is on; roll: how far round the wheels have turned.
function toyV42(on, roll = 0) {
  const W = 17, back = -34, front = 34;
  let b = tpShape('M-54 -36 L54 -36 L54 -25 L-54 -25Z', 'madder', 'a', 3.4);
  b += tpLimb('M-38 -66 C-62 -70 -58 -96 -48 -94', 6, 'weld1') + circ(-48, -96, 7, tpFill('madder1', 'a'), 2.6, TP.ink);
  b += tpShape('M-40 -36 L-40 -66 C-40 -82 22 -84 26 -62 L26 -36 L12 -36 L12 -48 L-24 -48 L-24 -36Z', 'weld', 'c', 3.4);
  let mane = '';
  for (let i = 0; i < 18; i++) { const a = i * Math.PI / 9, q = i % 2 ? 22 : 29; mane += `${i ? 'L' : 'M'}${f(30 + Math.cos(a) * q)} ${f(-78 + Math.sin(a) * q)} `; }
  b += tpShape(mane + 'Z', 'madder1', 'a', 3) + circ(32, -77, 17, tpFill('weld1', 'c'), 3, TP.ink) + circ(37, -81, 2.8, TP.ink, 0, 'none') + circ(25, -81, 2.8, TP.ink, 0, 'none') + pth('M31 -75 L37 -75 L34 -71Z', TP.ink, 1.4, TP.ink) + pth('M28 -68 Q34 -62 40 -68', 'none', 2.6, TP.ink);
  const wh = (x, peg) => g(`translate(${x},${-W}) rotate(${f(roll)})`, wheelV42(W, peg, 'sage'));
  return g(on ? 'translate(0,0)' : `rotate(13 ${back} ${-W})`, nearV17(b + (on ? '' : pth('M28 -27 L40 -27 L40 -16 L28 -16Z', tpFill('walnut', 'c'), 2.8, TP.ink)), .95)) + nearV17(wh(back, true), .95) + (on ? nearV17(wh(front, true), .95) : '');
}
const TOY_V42 = [258, 628], LOOSE_V42 = [350, 612];
// The king's big book, open on the table and shining. Its foot at (0,0).
function bookV42() {
  const page = m => `M0 -8 C${m * 30} -22 ${m * 62} -20 ${m * 92} -12 L${m * 84} -112 C${m * 58} -122 ${m * 28} -122 0 -106Z`;
  let s = tpShape('M-102 2 L-93 -112 L93 -112 L102 2Z', 'madder', 'c', 4);
  s += pth(page(-1), TP.snow[0], 3.6, TP.ink) + pth(page(1), TP.snow[0], 3.6, TP.ink);
  let l = '';
  for (let i = 0; i < 7; i++) l += `M${f(-77 - i * -1.2 - 3 + 0)} ${-100 + i * 12} q32 -8 ${f(i === 6 ? 34 : 62)} 3 `;
  return nearV17(s + pth(l, 'none', 3, TP.inkLight) + tpLine('M0 -8 L0 -106', 3), .95);
}
// A lantern on a hook, as on page 20.
function lampV42(x, y) {
  return nearV17(tpLimb(`M${x} ${y - 46} L${x} ${y}`, 3, 'walnut') + tpShape(`M${x - 24} ${y + 14} L${x} ${y - 6} L${x + 24} ${y + 14}Z`, 'walnut', 'a', 3.4) + tpShape(`M${x - 18} ${y + 14} L${x + 18} ${y + 14} L${x + 20} ${y + 66} L${x - 20} ${y + 66}Z`, 'weld1', 'c', 3.4) +
    tpShape(`M${x} ${y + 24} C${x + 14} ${y + 42} ${x + 9} ${y + 60} ${x} ${y + 60} C${x - 9} ${y + 60} ${x - 14} ${y + 42} ${x} ${y + 24}Z`, 'madder', 'a', 2.8) + tpShape(`M${x - 25} ${y + 66} L${x + 25} ${y + 66} L${x + 25} ${y + 75} L${x - 25} ${y + 75}Z`, 'walnut', 'c', 3), .95);
}
// Somebody too far back to see clearly: a golden shape.
function shapeV42([x, y, h, kind]) {
  const u = h / 60, sw = Math.max(1.4, 2.6 * u);
  let b = pth('M-7 -40 C-15 -30 -16 -10 -18 0 L18 0 C16 -10 15 -30 7 -40Z', '#f9e6a6', sw / u, '#a9761c') + circ(0, -49, 10, '#fbeebc', sw / u, '#a9761c');
  if (h > 45) b += circ(3, -51, 1.7, '#8a5a14', 0, 'none') + circ(8, -51, 1.7, '#8a5a14', 0, 'none') + pth('M2 -45 Q5.5 -42 8.5 -45.4', 'none', 1.8, '#8a5a14');
  if (kind === 'bun') b += circ(-5, -60, 5.4, '#f4d67c', sw / u, '#a9761c');
  if (kind === 'hat') b += pth('M-17 -54 L0 -70 L17 -54Z', '#f4d67c', sw / u, '#a9761c');
  if (kind === 'staff') b += pth('M-25 2 L-25 -70', 'none', 4, '#a9761c');
  return g(`translate(${x},${y}) scale(${fineV42(u)})`, b);
}
// The owl has written it all down. Her own roll of paper, standing by her
// feet; and the wing that holds the pen.
function owlV42(o = {}) {
  let s = tpOwl({ turn: o.turn === undefined ? 34 : o.turn, eyes: o.eyes || 'open' });
  // the paper she is writing on
  s += tpShape('M-52 -6 C-46 -40 -58 -70 -50 -104 L44 -104 C36 -70 48 -40 40 -6Z', 'lime', 'c', 3.2) + tpShape('M-60 -6 C-62 -20 46 -20 48 -6 C48 8 -60 8 -60 -6Z', 'snow', 'a', 3.2) + pth('M-44 -3 C-40 -9 34 -9 36 -3', 'none', 2, TP.inkLight);
  let l = '';
  for (let i = 0; i < 5; i++) l += `M${-40 + (i % 2) * 2} ${-90 + i * 15} q8 -6 16 0 t16 0 t16 0${i < 4 ? ' t16 0' : ''} `;
  s += pth(l, 'none', 2.6, TP.ink);
  // her wing, round in front, and a pen made from one of her own feathers
  s += g(`translate(${o.pen ? f(o.pen[0]) : 0},${o.pen ? f(o.pen[1]) : 0})`, g('translate(20,-46) rotate(-26)', tpShape('M0 0 L-3 -16 C-20 -46 -14 -94 6 -116 C24 -84 18 -44 4 -16Z', 'madder1', 'b', 2.8) + pth('M0 0 L5 -100', 'none', 2.4, TP.ink)) +
    tpShape('M84 -186 C114 -150 112 -96 62 -44 C48 -34 30 -38 28 -50 C40 -60 36 -66 24 -64 C26 -82 44 -92 52 -112 C58 -140 62 -168 84 -186Z', 'walnut1', 'a', 3.6) + tpFeathers([[84, -148], [70, -122], [88, -118], [62, -94], [80, -90], [52, -70]], TP.walnut[0], 18, 2.6));
  return s;
}

/* ---------- the picture ---------- */

function pChainV42() {
  const [SX, SY] = SUN_V42;
  let s = tpGround();
  // long ago: the night, and a light a very long way off
  s += rct(360, 58, 840, 684, tpFill('woad', 'a'), 0, 'none');
  for (const [rx, ry, dye, k] of [[640, 250, 'woad1', 'b'], [500, 196, 'madder1', 'a'], [380, 150, 'weld', 'c'], [262, 108, 'weld1', 'a'], [150, 66, 'lime', 'b'], [70, 38, 'snow', 'a']]) s += ell(SX, SY, rx, ry, tpFill(dye, k), 0, 'none');
  const r = rng(4207);
  for (let i = 0; i < 46; i++) { const x = 560 + r() * 630, y = 68 + r() * 150; if (((x - SX) / 560) ** 2 + ((y - SY) / 215) ** 2 > 1) s += g(`translate(${f(x)},${f(y)})`, `<g class="${i % 3 ? '' : 'twV42'}" style="animation-delay:-${f(r() * 3)}s">${pth(bigV20('M0 -3 L.9 -.9 L3 0 L.9 .9 L0 3 L-.9 .9 L-3 0 L-.9 -.9Z', 1.2 + r() * 1.6), TP.snow[0], 0, 'none')}</g>`); }
  // the ground they stand on, and the golden road back through it
  s += pth(`M380 236 C480 226 560 222 ${SX + 60} 222 C760 240 900 268 1040 276 C1110 280 1160 284 1200 286 L1200 742 L380 742Z`, tpFill('weld1', 'a'), 0, 'none') + tpLine(`M380 236 C480 226 560 222 ${SX + 60} 222 C760 240 900 268 1040 276 C1110 280 1160 284 1200 286`, 3.2);
  s += pth('M560 232 C700 262 810 318 900 356 C980 388 1066 410 1070 480 C1070 560 960 640 760 664 C660 676 560 660 470 640 L380 640 L380 250Z', tpFill('weld', 'b'), 0, 'none') + tpLine('M560 232 C700 262 810 318 900 356 C980 388 1066 410 1070 480 C1070 560 960 640 760 664 C660 676 560 660 470 640', 3.2);
  // the light on the road
  s += `<g style="pointer-events:none">${ell(SX + 20, SY + 20, 330, 190, 'url(#glowWarm)', 0, 'none', { opacity: .8 })}</g>`;

  // the king's room at the top of the tower: shelves, a post and a beam
  s += rct(0, 58, 404, 684, tpFill('walnut', 'c'), 0, 'none');
  for (const [i, y] of [[0, 186], [1, 312], [2, 438], [3, 566]]) {
    s += g(`translate(0,${y}) scale(2.3)`, nearV17(tpBookRow(2, 174, 0, 46, 4210 + i * 5), .8));
    s += tpShape(`M-10 ${y} L404 ${y} L404 ${y + 13} L-10 ${y + 13}Z`, 'walnut1', 'a', 3);
  }
  s += rct(0, 58, 404, 684, '#2a1a2c', 0, 'none', { opacity: .42 });
  s += tpShape('M384 58 L412 58 L412 742 L384 742Z', 'walnut1', 'c', 4) + tpShape('M-10 112 L486 112 L486 132 L-10 132Z', 'walnut1', 'a', 4);
  s += `<g style="pointer-events:none">${circ(450, 218, 190, 'url(#glowWarm)', 0, 'none', { opacity: .9 })}${ell(300, 420, 330, 330, 'url(#glowWarm)', 0, 'none', { opacity: .5 })}</g>` + lampV42(450, 172);

  // the people of long ago, the furthest first
  let farL = '', farP = '';
  FAR_V42.forEach((p, i) => {
    const q = i ? FAR_V42[i - 1] : [826 + 0, 258 + 34, 92], u = p[2] / 60, v = q[2] / 60;
    const a = [p[0] + 13 * u, p[1] - 27 * u], b = i ? [q[0] - 13 * v, q[1] - 27 * v] : [800, 254];
    farL += pth(`M${f(a[0])} ${f(a[1])} Q${f((a[0] + b[0]) / 2)} ${f((a[1] + b[1]) / 2 + 9 * u)} ${f(b[0])} ${f(b[1])}`, 'none', Math.max(2.4, 5 * u), '#a9761c');
    if (!i) farL += circ(b[0], b[1], 6, '#fbeebc', 2.2, '#a9761c');
    farP = shapeV42(p) + farP;
  });
  s += `<g class="farV42">${farL}${farP}</g>`;
  let chains = '', all = pth('M228 200 H1200 V742 H0 V444 H228Z', 'transparent', 0, 'none');
  // the old woman's stone, with a wheel scratched on it, the rock she sits
  // on, and the first wheel, leaning where she can see it
  const old = CHAIN_V42[7];
  all += nearV17(tpShape('M790 334 C786 312 800 300 822 300 C842 300 852 314 848 334Z', 'slate1', 'a', 3.4) + g('translate(776,312)', wheelV42(25)), .9);
  const people = CHAIN_V42.slice().reverse();
  for (const w of people) all += `<g class="glow${CHAIN_V42.indexOf(w)}V42" opacity=".4" style="pointer-events:none">${ell(w.x, w.y - w.h * .56, w.h * .5, w.h * .66, 'url(#glowWarm)', 0, 'none')}</g>`;
  all += `<g transform="translate(822,262)"><g class="raysV42" opacity="0" style="pointer-events:none">${Array.from({ length: 16 }, (_, i) => { const a = i * Math.PI / 8 + .1, l = i % 2 ? 150 : 205, q = .07; return pth(`M${f(Math.cos(a - q) * 84)} ${f(Math.sin(a - q) * 84)} L${f(Math.cos(a) * l)} ${f(Math.sin(a) * l)} L${f(Math.cos(a + q) * 84)} ${f(Math.sin(a + q) * 84)}Z`, TP.snow[0], 2.6, '#a9761c'); }).join('')}</g></g>`;
  // the light from his book
  all += `<g style="pointer-events:none">${ell(470, 540, 230, 190, 'url(#glowWarm)', 0, 'none', { opacity: .6 })}</g>`;
  all += `<g class="beamV42" opacity=".55" style="pointer-events:none">${ell(486, 520, 300, 260, 'url(#glowWarm)', 0, 'none')}</g>`;
  for (const w of people) {
    all += `<g opacity="${w.see}">${manV42(w, standV42(w))}</g>`;
    if (w.id === 'old') all += nearV17(tpShape('M858 342 L853 296 C855 276 884 272 889 292 L896 342Z', 'slate1', 'c', 3.4) + g('translate(874,306)', circ(0, 0, 11, 'none', 2.4, TP.ink) + pth('M0 -7 L0 7', 'none', 2.4, TP.ink)) + pth('M863 326 h9 M876 325 h10 M864 334 h22', 'none', 2, TP.ink), .9);
  }
  // the chain itself, over their hands
  for (const w of people) { const i = CHAIN_V42.indexOf(w); chains += `<g class="links${i}V42">${linksV42(i ? CHAIN_V42[i - 1].B : KINGHAND_V42, w.F, linkV42(w))}</g>`; }
  // what the shipbuilder is working on, by his feet
  all += tpAt(914, 742, nearV17(tpShape('M-40 -18 C-30 2 30 2 46 -24 L32 -20 L-30 -16Z', 'walnut1', 'a', 3) + tpLimb('M0 -18 L0 -66', 3, 'walnut') + tpShape('M-20 -24 L-16 -62 L20 -66 L24 -28Z', 'madder', 'c', 2.8) + pth('M-19 -36 L23 -40 M-17 -49 L22 -53', 'none', 2.2, TP.ink), .95), 1, 1.2);

  // his owl, on the shelf behind him, writing
  s += `<g data-tap="owlV42" data-px="120" data-py="120">${rct(0, 90, 226, 346, 'transparent', 0, 'none')}<g class="owlV42">${tpAt(116, 438, owlV42(), 1, 1.02)}</g></g>`;

  // the king, and the child who has brought him the question
  all += manV42(KIDMAN_V42, kidV42()) + manV42(KINGMAN_V42, kingV42()) + chains + `<g class="links8V42">${linksV42(KIDHAND_V42, KINGKID_V42, .95)}</g>`;
  // the table
  const top = 622;
  all += nearV17(tpShape(`M-10 ${top} L596 ${top} L586 ${top + 30} L-10 ${top + 30}Z`, 'walnut1', 'a', 4.4) + tpShape(`M-10 ${top + 30} L570 ${top + 30} L570 742 L-10 742Z`, 'walnut', 'c', 4.4), .95) + pth(`M120 ${top + 32} V742 M262 ${top + 32} V742 M404 ${top + 32} V742 M520 ${top + 32} V742`, 'none', 3, TP.ink);
  // a woven cloth under the book, hanging down in front
  all += nearV17(tpShape(`M392 ${top + 4} L580 ${top + 4} L576 ${top + 30} L564 ${top + 92} L400 ${top + 92} L388 ${top + 30}Z`, 'woad', 'b', 4) + tpShape(`M397 ${top + 66} L568 ${top + 66} L564 ${top + 92} ${Array.from({ length: 14 }, (_, i) => `L${f(564 - i * 11.7 - 5.8)} ${i % 2 ? top + 92 : top + 104}`).join(' ')} L400 ${top + 92}Z`, 'weld', 'c', 3.4), .95);
  all += g('translate(486,634)', bookV42());
  all += `<g class="picV42" opacity="0" transform="translate(531,572)">${nearV17(wheelV42(31), .95)}</g>`;
  all += `<g class="toyV42" transform="translate(${TOY_V42})">${toyV42(false)}</g><g class="looseV42" transform="translate(${LOOSE_V42})">${nearV17(wheelV42(17, false, 'sage'), .95)}</g>`;
  // the answer's golden track, the child's question, and the answer
  all += `<g class="trackV42" opacity="0" style="pointer-events:none">${[[26, TP.weld[0]], [15, TP.weld[1]], [5, TP.snow[0]]].map(([w, c]) => pth(smooth(TRACK_V42), 'none', w, c, { pathLength: 1000, 'stroke-dasharray': '0 1000' })).join('')}</g>`;
  all += `<g class="askV42" transform="translate(${ASKREST_V42})"><g class="bobV42">${askV42()}</g></g>`;
  all += `<g class="ansV42" opacity="0">${circ(0, 0, 62, 'url(#glowWarm)', 0, 'none')}${nearV17(wheelV42(34, true, 'weld1'), .95)}</g>`;
  s += `<g data-tap="askV42" data-px="300" data-py="300">${all}</g>`;
  // the owl's paper, when it is let go
  s += `<g class="scrollV42" opacity="0" style="pointer-events:none"></g>`;
  s += tpRobin(330, 112 - 22 * .84, .84, false);
  return s + tpBorder('chain', tpSunAt(21));
}
const ASKREST_V42 = [352, 498];
// The way the answer comes back: along all the hands, and into the book.
const TRACK_V42 = [[830, 246], [896, 262], [980, 288], [1066, 316], [1130, 366], [1146, 440], [1090, 510], [980, 524], [860, 506], [760, 478], [640, 440], [560, 440], [530, 500], [531, 572]];

/* ---------- the question goes up, and the answer comes down ---------- */

// When the question reaches each of them, how long it stays, in milliseconds
const WHEN_V42 = [1180, 1640, 2190, 2620, 2980, 3480, 3930, 4240], FLY_V42 = 110;
const LAUGH_V42 = 4420, BACK_V42 = [5060, 6000], MEND_V42 = 6560, DONE_V42 = 7300;
const headV42 = w => [w.x + w.face * w.h * .02, w.y - w.h * (w.id === 'old' ? .76 : 1)];

// Where the question is at each moment: over each person's head, from
// the front hand to the back one.
function askAtV42(t) {
  const size = w => .42 + w.h / 424 * .58, keys = [];
  if (t < 380) { const q = throwV17(t, 60, 380, ASKREST_V42, [404, 250], 40); return [q[0], q[1], 1]; }
  if (t < 860) return [404 + Math.sin(t / 60) * 3, 250 + Math.sin(t / 90) * 4, 1];
  if (t < WHEN_V42[0]) { const a = throwV17(t, 860, 1060, [404, 250], [500, 396], 26), b = throwV17(t, 1060, WHEN_V42[0], [500, 396], [CHAIN_V42[0].F[0], CHAIN_V42[0].F[1] - 32], 14); return t < 1060 ? [a[0], a[1], 1] : [b[0], b[1], 1]; }
  for (let i = 0; i < 8; i++) {
    const w = CHAIN_V42[i], t0 = WHEN_V42[i], t1 = i < 7 ? WHEN_V42[i + 1] - FLY_V42 : 1e9, k = size(w), off = 34 * k, n = CHAIN_V42[i + 1];
    if (t >= t0 && t < t1) {
      const A = [w.F[0], w.F[1] - off], B = [w.B[0], w.B[1] - off], h = headV42(w), u = (t - t0) / (t1 - t0);
      if (i === 7) return [A[0] - 2, A[1] - 10 - Math.abs(Math.sin((t - t0) / 90)) * 5, k];
      // the shipbuilder nearly drops it: up, and up, and up again
      if (i === 1) { const b = Math.min(2.999, u * 3), j = Math.floor(b), P = [A, [A[0] + 40, A[1] - 8], [B[0] - 26, B[1]], B]; const q = throwV17(b - j, 0, 1, P[j], P[j + 1], [150, 96, 44][j]); return [q[0], q[1], k]; }
      // the farmer gets it on the head
      if (i === 4) { const top = [h[0], h[1] - off - 22]; if (u < .3) return [A[0] + (top[0] - A[0]) * u / .3, A[1] + (top[1] - A[1]) * u / .3 - Math.sin(u / .3 * Math.PI) * 30, k]; const q = throwV17(u, .3, 1, top, B, 34); return [q[0], q[1], k]; }
      // it goes down into the pot, and comes out again
      if (i === 5) { const pot = [h[0], h[1] - 40]; if (u < .3) { const q = throwV17(u, 0, .3, A, pot, 40); return [q[0], q[1], k * (1 - u * 2)]; } if (u < .66) return [pot[0], pot[1] + 20, 0]; const q = throwV17(u, .66, 1, pot, B, 22); return [q[0], q[1], k]; }
      const q = throwV17(u, .12, .96, A, B, Math.max(30, Math.min(A[1], B[1]) - h[1] + off * .7)); return [q[0], q[1], k];
    }
    if (n && t >= t1 && t < WHEN_V42[i + 1]) { const k2 = size(n), q = throwV17(t, t1, WHEN_V42[i + 1], [w.B[0], w.B[1] - off], [n.F[0], n.F[1] - 34 * k2], 8); return [q[0], q[1], k + (k2 - k) * (t - t1) / FLY_V42]; }
  }
  return [0, 0, 0];
}
// What each of them does about it. u: 0 to 1, how far through; then, after
// it has gone, they watch where it went; near: the answer rushing by (0 to 1)
function reactV42(i, u, after, rush, t) {
  const w = CHAIN_V42[i], o = {}, mid = Math.sin(Math.max(0, Math.min(1, u)) * Math.PI);
  if (rush > 0) return { up: rush * 9, eyes: 'happy', mouth: 'grin', hat: [0, -rush * 26, rush * 14], head: -rush * 6, F: [w.F[0], w.F[1] - rush * 12], B: [w.B[0], w.B[1] - rush * 12], turn: i < 4 ? 1 : 1 };
  if (u > 0 && u < 1) {
    o.eyes = 'wide'; o.look = [u < .5 ? .7 : -.4, -.9]; o.mouth = 'o';
    o.F = [w.F[0], w.F[1] + 10 * Math.max(0, 1 - u * 6)];
    // a very big shrug
    if (i === 0) Object.assign(o, { mouth: 'sad', brow: 'sad', eyes: 'shut', up: mid * 8, head: 9 * mid, hat: [0, -mid * 8, 0], F: [w.F[0] + 8 * mid, w.F[1] - 46 * mid], B: [w.B[0] - 8 * mid, w.B[1] - 50 * mid] });
    if (i === 1) { const b = Math.sin(u * Math.PI * 3); Object.assign(o, { mouth: 'o', brow: 'up', lean: 9 * Math.cos(u * 9.4), up: Math.abs(b) * 6, hat: [0, -Math.abs(b) * 9, b * 9], F: [w.F[0] + Math.abs(b) * 6, w.F[1] - Math.abs(b) * 34], B: [w.B[0], w.B[1] - Math.abs(Math.cos(u * 9.4)) * 30] }); }
    if (i === 2) Object.assign(o, { slate: '?', mouth: u > .5 ? 'line' : 'o', head: 12 * mid, look: [.5, .9], eyes: 'open', brow: 'up' });
    if (i === 3) Object.assign(o, { head: Math.sin(u * Math.PI * 4) * 8, mouth: 'line', brow: 'up' });
    if (i === 4) { const awake = u > .3, q = Math.max(0, (u - .3) / .7), j = Math.sin(q * Math.PI); Object.assign(o, awake ? { up: j * 20, eyes: 'wide', brow: 'up', mouth: 'grin', head: -8 * j, lean: 0, hat: [0, -j * 58, j * 40] } : { eyes: 'shut', mouth: 'o', head: 15, lean: 0, hat: [2, 3, 10] }); }
    if (i === 5) { const wob = Math.sin(t / 38) * 17 * (u > .25 ? 1 : 0); Object.assign(o, { hat: [0, 0, wob], head: -wob * .3, lean: wob * .25, eyes: 'wide', look: [0, -1], mouth: u > .25 ? 'grin' : 'o', brow: 'up' }); }
    if (i === 6) Object.assign(o, { turn: u > .4 ? -1 : 1, mouth: 'smile', eyes: 'open', B: [w.B[0] - 2, w.B[1] - mid * 20] });
  } else if (after) Object.assign(o, { turn: -1, mouth: 'smile', eyes: i === 4 ? 'wide' : 'open' });
  return o;
}
function glowsV42(svg, i, v) { setV17(svg.querySelector(`.glow${i}V42`), { op: fineV42(.4 + .6 * v) }); }
// Everything, t milliseconds into the first tap.
function askFrameV42(svg, t) {
  const $ = q => svg.querySelector(`.${q}V42`), line = svg._trackV42 || (svg._trackV42 = $('track').querySelector('path')), len = svg._lenV42 || (svg._lenV42 = line.getTotalLength());
  const back = Math.max(0, Math.min(1, (t - BACK_V42[0]) / (BACK_V42[1] - BACK_V42[0]))), run = back * back * (1.6 - .6 * back), at = line.getPointAtLength(len * run), going = t >= BACK_V42[0] && t < BACK_V42[1];
  const laughing = t >= LAUGH_V42 && t < BACK_V42[0], got = t >= BACK_V42[1];
  // the question
  const [x, y, k] = askAtV42(t);
  setV17($('ask'), { at: `translate(${f(x)},${f(y)}) scale(${fineV42(k)}) rotate(${f(t < 60 ? 0 : Math.sin(t / 130) * 12)})`, op: t < LAUGH_V42 + 120 && k > .05 ? 1 : 0 });
  // the answer: it jumps up off her stone, turning over, and away it goes
  const a0 = LAUGH_V42 + 120, hop = throwV17(t, a0, BACK_V42[0], [890, 300], TRACK_V42[0], 60), flip = Math.cos(Math.min(1, Math.max(0, (t - a0) / 500)) * Math.PI * 4);
  const pos = going ? [at.x, at.y - 10] : hop, big = going ? .7 + .5 * run : .3 + .45 * Math.min(1, Math.max(0, (t - a0) / 300));
  setV17($('ans'), { op: t > a0 && !got ? 1 : 0, at: `translate(${f(pos[0])},${f(pos[1])}) scale(${fineV42(big * (going ? 1 : Math.max(.12, Math.abs(flip))))},${f(big)}) rotate(${f(going ? -run * 900 : 0)})` });
  const fade = keyV17(t, [[BACK_V42[1], 1], [BACK_V42[1] + 500, 0]]);
  setV17($('track'), { op: t > BACK_V42[0] ? f(fade) : 0 });
  for (const p of $('track').children) { const v = `${f(run * 1000)} 1000`; if (p._d !== v) p.setAttribute('stroke-dasharray', p._d = v); }
  const lit = keyV17(t, [[LAUGH_V42, 0], [LAUGH_V42 + 160, 1], [BACK_V42[0], 1], [BACK_V42[0] + 300, 0]]);
  setV17($('rays'), { op: fineV42(lit), at: `scale(${fineV42(.5 + .5 * lit + (lit ? .06 * Math.sin(t / 60) : 0))}) rotate(${f(t / 40)})` });
  setV17($('far'), { at: laughing ? `translate(0,${f(-Math.abs(Math.sin(t / 80)) * 8)})` : 'translate(0,0)' });
  // all of them
  CHAIN_V42.forEach((w, i) => {
    const t0 = WHEN_V42[i], t1 = i < 7 ? WHEN_V42[i + 1] - FLY_V42 : LAUGH_V42, u = (t - t0) / (t1 - t0);
    const mid = [(w.F[0] + w.B[0]) / 2, (w.F[1] + w.B[1]) / 2], rush = going ? Math.max(0, 1 - Math.hypot(at.x - mid[0], at.y - mid[1]) / (w.h * .42)) : 0;
    let o = reactV42(i, u, u >= 1 && t < BACK_V42[0], rush, t), lit = u > 0 ? 1 : 0;
    if (i === 7 && u >= 0) {
      const ha = laughing ? Math.abs(Math.sin((t - LAUGH_V42) / 75)) : 0;
      o = laughing ? { k: w.h / w.sp.H * (1 + .22 * lit), up: ha * 9, eyes: 'happy', mouth: 'grin', head: -16 - ha * 6, F: [w.F[0] - 4, w.F[1] - 24 * ha], lean: -7 } : t < LAUGH_V42 ? { eyes: 'wide', look: [.5, -.8], mouth: 'o', brow: 'up' } : { eyes: 'happy', mouth: 'grin' };
    }
    if (got) o = { eyes: 'happy', mouth: 'grin', up: Math.abs(Math.sin((t - BACK_V42[1]) / 130 + i)) * 9 * keyV17(t, [[BACK_V42[1], 1], [DONE_V42 - 500, 1], [DONE_V42 - 200, 0]]) };
    if (t >= DONE_V42) { o = {}; lit = 0; }
    o.F = o.F || w.F; o.B = o.B || w.B;
    w._now = { F: [o.F[0], o.F[1] - (o.up || 0)], B: [o.B[0], o.B[1] - (o.up || 0)] };
    o.F = w._now.F; o.B = w._now.B;
    moveV42(svg, w, standV42(w, o));
    glowsV42(svg, i, lit * keyV17(t, [[DONE_V42 - 500, 1], [DONE_V42, 0]]));
  });
  // the king: he tries his own head first; then his face lights up, and he
  // puts the peg in
  const wonder = t > 300 && t < 1000, hk = keyV17(t, [[BACK_V42[1] + 120, KINGHAND_V42], [BACK_V42[1] + 300, [524, 560]], [BACK_V42[1] + 380, [524, 560]], [MEND_V42, [296, 590]], [MEND_V42 + 160, [296, 590]], [DONE_V42 - 100, KINGHAND_V42]]);
  const kup = t >= 1060 && t < 1180 ? [500, 418] : hk;
  moveV42(svg, KINGMAN_V42, kingV42(t < 200 ? {} : wonder ? { look: [.9, -.1], head: -3, mouth: 'o', eyes: 'wide', brow: 'up' } : t < BACK_V42[0] ? { look: [.9, -.1], head: -4, mouth: 'smile', eyes: 'open', brow: 'up', near: { at: kup, hand: 'fist' } } :
    t < BACK_V42[1] ? { look: [1, .1], head: -4, mouth: 'o', eyes: 'wide', brow: 'up' } : { eyes: t < BACK_V42[1] + 380 ? 'wide' : 'happy', look: [.5, 1], mouth: 'grin', brow: 'up', head: t < BACK_V42[1] + 120 ? -10 : 5, crown: [0, -14 * Math.sin(Math.PI * Math.min(1, (t - BACK_V42[1]) / 320)), 0], near: { at: hk, hand: 'fist', item: t > BACK_V42[1] + 320 && t < MEND_V42 ? g('scale(.8)', pegV42()) : '' } }));
  // the two ends of the chain he is holding, and everybody's
  setV17($('links0'), { html: linksV42(t > BACK_V42[1] + 120 && t < DONE_V42 - 120 ? [528, 486] : kup, CHAIN_V42[0]._now.F, linkV42(CHAIN_V42[0])) });
  for (let i = 1; i < 8; i++) setV17($('links' + i), { html: linksV42(CHAIN_V42[i - 1]._now.B, CHAIN_V42[i]._now.F, linkV42(CHAIN_V42[i])) });
  // the page with the answer on it
  setV17($('pic'), { op: fineV42(keyV17(t, [[BACK_V42[1] - 30, 0], [BACK_V42[1] + 80, 1]])) });
  setV17($('beam'), { op: fineV42(keyV17(t, [[BACK_V42[0], .55], [BACK_V42[1], 1]])) });
  // the toy
  const on = t >= MEND_V42;
  setV17($('toy'), { html: toyV42(on), at: `translate(${TOY_V42[0]},${f(TOY_V42[1] - (on ? 16 * Math.abs(Math.sin(Math.min(1, (t - MEND_V42) / 260) * Math.PI)) : 0))})` });
  const wh = keyV17(t, [[BACK_V42[1] + 380, LOOSE_V42], [MEND_V42, [TOY_V42[0] + 34, TOY_V42[1] - 17]]]);
  setV17($('loose'), { op: on ? 0 : 1, at: `translate(${f(wh[0])},${f(wh[1])})` });
  moveV42(svg, KIDMAN_V42, kidV42(t < BACK_V42[1] ? { look: t > 1100 ? [1, -.3] : [.6, -.6], mouth: t > 1100 ? 'o' : 'sad' } : { eyes: 'happy', mouth: 'grin', brow: 'up', up: on ? Math.abs(Math.sin((t - MEND_V42) / 110)) * 12 * keyV17(t, [[DONE_V42 - 300, 1], [DONE_V42 - 60, 0]]) : 0 }));
}
const pegV42 = () => g('translate(2,4)', rct(-4, -9, 8, 24, TP.weld[0], 2.6, TP.ink, { rx: 2 }) + rct(-7, -14, 14, 8, TP.weld[1], 2.6, TP.ink, { rx: 2 }));

// The next tap: he runs it up and down the table, and plonk.
function playFrameV42(svg, t) {
  const $ = q => svg.querySelector(`.${q}V42`), ms = 2300;
  const dx = keyV17(t, [[80, 0], [620, -70], [1180, 128], [1620, 0]]), off = t > 1700, d = Math.min(1, Math.max(0, (t - 1700) / 420));
  const hop = t > 1180 && t < 1620 ? 10 * Math.abs(Math.sin(t / 60)) : 0;
  setV17($('toy'), { html: toyV42(!off, dx / 17 * 57.3), at: `translate(${f(TOY_V42[0] + dx)},${f(TOY_V42[1] - hop)})` });
  const p = throwV17(d, 0, 1, [TOY_V42[0] + 34, TOY_V42[1] - 17], LOOSE_V42, 74);
  setV17($('loose'), { op: off ? 1 : 0, at: `translate(${f(p[0])},${f(p[1])}) rotate(${f(d * 360)})` });
  setV17($('pic'), { op: fineV42(keyV17(t, [[1600, 1], [2000, 0]])) });
  setV17($('ask'), { op: t > 1950 ? 1 : 0, at: `translate(${ASKREST_V42}) scale(${fineV42(keyV17(t, [[1950, .2], [2120, 1.25], [ms, 1]]))})` });
  moveV42(svg, KIDMAN_V42, kidV42(t < 1700 ? { eyes: 'happy', mouth: 'grin', brow: 'up', look: [.6, .3], lean: dx * .05, near: { at: [KIDTOY_V42[0] + Math.max(-60, Math.min(44, dx)), KIDTOY_V42[1] - 20], hand: 'open', turn: 20 } } : t < 2150 ? { mouth: 'o', brow: 'up', look: [.8, .3] } : {}));
  moveV42(svg, KINGMAN_V42, kingV42(t < 1750 ? { eyes: 'happy', mouth: 'grin', brow: 'up', look: [-.3, 1], head: 8 } : t < 2150 ? { eyes: 'wide', mouth: 'o', brow: 'up', look: [.2, 1], head: 8 } : {}));
}
// Every one of them as they were before anything happened.
function restV42(svg) {
  const $ = q => svg.querySelector(`.${q}V42`);
  CHAIN_V42.forEach((w, i) => { moveV42(svg, w, standV42(w)); glowsV42(svg, i, 0); setV17($('links' + i), { html: linksV42(i ? CHAIN_V42[i - 1].B : KINGHAND_V42, w.F, linkV42(w)) }); });
}
function tapAskV42(c) {
  const svg = c.svg;
  if (!svg._mendedV42) {
    const ok = playV17(c, DONE_V42 + 30, BACK_V42[1] + 250, t => {
      askFrameV42(svg, t);
      if (t >= DONE_V42) {
        // the wheel is on, and the lion waits to be driven
        svg._mendedV42 = true;
        restV42(svg);
        moveV42(svg, KIDMAN_V42, kidV42({ eyes: 'happy', mouth: 'grin', brow: 'up', look: [.6, .4] }));
        moveV42(svg, KINGMAN_V42, kingV42({ eyes: 'happy', mouth: 'smile', brow: 'up', head: 2 }));
      }
    });
    if (!ok || reduceMotion.matches) return;
    const say = (x, y, w, size, at) => c.later(() => c.pop(x, y, w, size), at);
    say(590, 200, 'hmmm…', 56, 380);
    say(512, 336, 'not me!', 44, WHEN_V42[0] + 60);
    say(850, 300, 'whoops!', 40, WHEN_V42[1] + 60);
    say(1080, 226, 'BONK!', 44, WHEN_V42[4] + 130);
    say(1030, 140, 'plop!', 40, WHEN_V42[5] + 130);
    say(606, 160, 'Of course!', 66, LAUGH_V42 + 30);
    say(850, 630, 'WHOOOSH!', 92, BACK_V42[0] + 60);
    say(330, 180, 'Aha!', 74, BACK_V42[1] + 40);
    say(250, 470, 'click!', 52, MEND_V42);
    c.later(() => c.sparks(531, 572, 18, ['#fff4c0', '#eed27e', '#ffffff'], 150, 4), BACK_V42[1]);
    c.later(() => c.sparks(290, 606, 12, ['#fff4c0', '#ffffff'], 90, 3), MEND_V42);
    return;
  }
  const ok = playV17(c, 2300, 900, t => { playFrameV42(svg, t); if (t >= 2300) svg._mendedV42 = false; });
  if (!ok || reduceMotion.matches) return;
  c.later(() => c.pop(330, 470, 'brrrum!', 44), 500);
  c.later(() => c.pop(330, 560, 'plonk!', 44), 1720);
}

/* ---------- what the owl has written down ---------- */

// The paper, let go: it runs out over everybody's heads, with a picture on
// it from each of them. x: how far it has got.
function paperV42(x) {
  const X0 = 196, q = u => Math.min(1, (u - 196) / 420), yAt = u => 176 - 102 * q(u) * q(u) * (3 - 2 * q(u)) + Math.sin((u - 196) / 110) * 9, H = 62;
  let top = '', bot = '', l = '';
  for (let u = X0; u <= x; u += 12) { const y = yAt(u); top += `${top ? 'L' : 'M'}${f(u)} ${f(y)} `; bot = `L${f(u)} ${f(y + H)} ` + bot; }
  let s = tpShape(top + bot + 'Z', 'lime', 'c', 4);
  const things = [u => wheelV42(17), () => potV42(.72).replace('scale(0.72)', 'translate(0,20) scale(0.72)'), () => ell(0, 0, 12, 18, 'none', 6, TP.ink), () => g('scale(.3)', tpGearStopped5(10, 'weld')), () => g('translate(0,20) scale(.56)', tpShape('M-40 -18 C-30 2 30 2 46 -24 L32 -20 L-30 -16Z', 'walnut1', 'a', 3) + tpShape('M-20 -24 L-16 -62 L20 -66 L24 -28Z', 'madder', 'c', 3.4)), () => g('translate(0,2) scale(.95)', tpMotif('sheaf', 0))];
  for (let i = 0; i < 13; i++) {
    const u = 236 + i * 74;
    if (u + 34 > x) break;
    const y = yAt(u), tilt = Math.atan2(yAt(u + 6) - yAt(u - 6), 12) * 57.3;
    if (i % 2) s += g(`translate(${u},${f(y + H / 2)}) rotate(${f(tilt)})`, nearV17(things[(i - 1) / 2 % 6](), .95));
    else for (let j = 0; j < 4; j++) l += `M${f(u - 30)} ${f(yAt(u - 30) + 12 + j * 13)} q8 ${f(-6 + tilt * .14)} 16 ${f(tilt * .28)} t16 ${f(tilt * .28)} t16 ${f(tilt * .28)}${j < 3 ? ` t12 ${f(tilt * .21)}` : ''} `;
  }
  s += pth(l, 'none', 2.8, TP.ink);
  // the roll it is still coming off
  const r = 40 - (x - X0) / 984 * 20, y = yAt(x) + H / 2;
  return s + nearV17(tpShape(`M${f(x - r * .5)} ${f(y - 42)} L${f(x + r * .5)} ${f(y - 42)} L${f(x + r * .5)} ${f(y + 42)} L${f(x - r * .5)} ${f(y + 42)}Z`, 'snow', 'c', 4) + ell(x, y - 42, r * .5, 7, tpFill('oat', 'a'), 3, TP.ink) + pth(`M${f(x - r * .25)} ${f(y - 42)} q${f(r * .25)} 4 ${f(r * .5)} 0`, 'none', 2, TP.ink), .95);
}
function tapOwlV42(c) {
  const svg = c.svg, $ = q => svg.querySelector(`.${q}V42`), paper = $('scroll'), ms = 3500, mended = svg._mendedV42;
  const ok = playV17(c, ms, 1700, t => {
    if (t >= ms) { setV17(paper, { op: 0, html: '' }); setV17($('owl'), { html: tpAt(116, 438, owlV42(), 1, 1.02) }); restV42(svg); moveV42(svg, KINGMAN_V42, mended ? kingV42({ eyes: 'happy', mouth: 'smile', brow: 'up', head: 2 }) : kingV42()); return; }
    // she scribbles, she lets go, she is pleased, and it all comes back
    const x = keyV17(t, [[620, 200], [1500, 1180], [2700, 1180], [3050, 200]]), out = t > 620 && t < 3050;
    setV17(paper, { op: out ? 1 : 0, html: out ? paperV42(Math.round(x / 12) * 12) : paper._h || '' });
    const pen = t < 620 ? [Math.sin(t / 28) * 9, Math.cos(t / 40) * 5] : null, back = t > 3050 && t < 3300;
    setV17($('owl'), { html: tpAt(116 + (back ? Math.sin(t / 25) * 6 : 0), 438, owlV42(t < 620 ? { pen, turn: 10 } : back ? { eyes: 'big', turn: 34 } : t < 2700 ? { eyes: t > 1900 && t < 2060 ? 'shut' : 'big', turn: 50 } : { turn: 34 }), 1, 1.02) });
    // everybody looks up as it goes over
    const pass = (a) => t > 620 && x > a && t < 3000;
    CHAIN_V42.forEach(w => moveV42(svg, w, standV42(w, pass(w.x) ? { eyes: 'wide', look: [.1, -1], mouth: 'o', brow: 'up', head: -9, hat: [0, 0, -4] } : {})));
    moveV42(svg, KINGMAN_V42, kingV42(pass(300) ? { eyes: 'wide', look: [.2, -1], mouth: 'o', brow: 'up', head: -10 } : mended ? { eyes: 'happy', mouth: 'smile', brow: 'up', head: 2 } : {}));
  });
  if (!ok || reduceMotion.matches) return;
  c.later(() => c.pop(196, 474, 'scribble, scribble…', 38), 40);
  c.later(() => c.pop(800, 640, 'everything!', 84), 1350);
  c.later(() => c.pop(150, 110, 'FWIP!', 52), 3040);
}
/* ---------- beside it: a voice fades, writing stays ---------- */

// A clay tablet like the first ones, its middle at (0,0): an ear of barley
// and three round dents, pressed in with the end of a reed. old: dried hard
// and chipped at one corner.
function tabletV42(old) {
  const body = old ? 'M-66 -34 C-64 -50 -50 -52 0 -52 C34 -52 44 -51 50 -46 L58 -32 L68 -26 C72 0 70 30 62 42 C48 52 -44 52 -58 44 C-70 34 -70 -10 -66 -34Z' : 'M-66 -34 C-64 -50 -50 -52 0 -52 C50 -52 64 -50 66 -34 C70 0 70 30 62 42 C48 52 -44 52 -58 44 C-70 34 -70 -10 -66 -34Z';
  let s = pth(body, old ? '#d3a77c' : '#b98a63', 2.6, SEPIA) + pth('M-58 30 C-44 42 44 44 62 28', 'none', 2, '#8a6240');
  if (old) s += pth('M-64 14 L-50 8 L-44 16 M20 50 L24 38', 'none', 1.8, '#8a6240');
  const dent = '#7a5134';
  let ear = 'M-30 34 L-30 -34 ';
  for (let i = 0; i < 4; i++) ear += `M-30 ${-20 + i * 13} l-14 -11 M-30 ${-20 + i * 13} l14 -11 `;
  s += pth(ear, 'none', 4.6, dent);
  for (const [x, y] of [[14, -20], [42, -6], [16, 16]]) s += circ(x, y, 9.5, dent, 0, 'none') + pth(`M${x - 7} ${y + 7} a10 10 0 0 0 14 0`, 'none', 2, '#e9c9a2');
  return s;
}
function vVoiceV42() {
  let s = vigSheet('A Voice Fades, Writing Stays', 542, 32);
  // somebody calling out, and the sound getting fainter and fainter
  const hx = 96, hy = 148;
  s += pth(`M${hx - 52} 226 C${hx - 48} 190 ${hx - 26} 184 ${hx - 4} 184 C${hx + 22} 184 ${hx + 38} 194 ${hx + 42} 226Z`, '#5f8a86', 2.4, SEPIA);
  s += circ(hx, hy, 36, '#c98f63', 2.4, SEPIA) + pth(`M${hx + 33} ${hy - 12} L${hx + 46} ${hy + 4} L${hx + 34} ${hy + 8}`, '#c98f63', 2.4, SEPIA) + ln(hx + 33, hy - 9, hx + 34, hy + 6, '#c98f63', 4);
  s += pth(`M${hx + 22} ${hy - 30} C${hx - 2} ${hy - 50} ${hx - 44} ${hy - 32} ${hx - 38} ${hy + 8} C${hx - 34} ${hy + 20} ${hx - 22} ${hy + 20} ${hx - 18} ${hy + 8} C${hx - 16} ${hy - 12} ${hx - 2} ${hy - 20} ${hx + 22} ${hy - 30}Z`, '#4b2f20', 2.4, SEPIA);
  s += circ(hx + 15, hy - 5, 3.8, SEPIA, 0, 'none') + pth(`M${hx + 8} ${hy - 15} q8 -5 15 0`, 'none', 2.4, SEPIA) + ell(hx + 24, hy + 18, 7, 9, '#8c2f2a', 2.2, SEPIA);
  s += pth(`M${hx + 34} 222 C${hx + 46} 206 ${hx + 46} 194 ${hx + 34} ${hy + 30} C${hx + 30} ${hy + 20} ${hx + 42} ${hy + 14} ${hx + 48} ${hy + 20} C${hx + 62} ${hy + 30} ${hx + 64} 212 ${hx + 52} 226Z`, '#c98f63', 2.4, SEPIA);
  for (let i = 0; i < 7; i++) { const r = 34 + i * 38, a = .5 - i * .03, x0 = hx + 36, y0 = hy + 14; s += pth(`M${f(x0 + r * Math.cos(a))} ${f(y0 - r * Math.sin(a))} A${r} ${r} 0 0 1 ${f(x0 + r * Math.cos(a))} ${f(y0 + r * Math.sin(a) * .9)}`, 'none', f(7 - i * .8), '#b03a2c', { opacity: f(1 - i * .15) }); }
  s += note(486, 150, 'gone in', 28, 'middle') + note(486, 182, 'a moment', 28, 'middle');
  s += ln(50, 246, 550, 246, '#b99a6b', 1.8, { 'stroke-dasharray': '8 8' }).replace('/>', ' stroke-dasharray="8 8"/>');
  // the same news pressed into clay, and read long afterwards
  s += g('translate(126,334)', tabletV42(false));
  // the hand and its reed
  s += ln(158, 334, 208, 268, SEPIA, 11) + ln(158, 334, 208, 268, '#dcb75e', 7) + pth('M186 262 C196 258 212 268 214 282 C214 296 196 306 186 296 C178 290 176 270 186 262Z', '#c98f63', 2.4, SEPIA) + pth('M206 268 C226 256 244 258 258 268 L246 296 C232 292 222 296 212 292Z', '#5f8a86', 2.4, SEPIA) + pth('M184 274 L200 280 M182 284 L197 289', 'none', 2, SEPIA);
  s += arrow(272, 338, 376, 338, 4);
  s += note(324, 318, '5,000', 30, 'middle') + note(324, 372, 'years', 30, 'middle');
  s += g('translate(470,334)', tabletV42(true));
  // two hands of today, holding it up
  for (const m of [-1, 1]) s += g(`translate(${470 + m * 66},356) scale(${m},1)`, pth('M30 56 L8 58 C-2 44 -18 34 -22 22 C-22 14 -12 12 -6 20 L2 26 C-4 10 -2 -4 6 -6 C16 -4 22 16 26 30Z', '#f0cfa6', 2.4, SEPIA) + pth('M-6 20 L0 28', 'none', 2, SEPIA));
  s += note(126, 434, 'pressed in clay', 26, 'middle') + note(470, 434, 'still there to read', 26, 'middle');
  s += note(300, 470, 'It says: barley, three.', 24, 'middle');
  return s;
}
const TAPS_V42 = { askV42: tapAskV42, owlV42: tapOwlV42 };

const NOTE_V42 = 'Tapestry: people hand to hand, going back through time, joined by a golden daisy chain. Near us, in his tower by lantern light, stands the old third king with his white beard and spectacles, a great book open on the table before him. At his left hand is a small boy whose wooden lion has lost a front wheel, with a big golden question mark over it. The chain runs from the king’s other hand to people who wrote things down, each further off and longer ago: a scholar from Baghdad, a shipbuilder from China, a woman from India with a zero on her slate, the woman who wrote the book about mills, a farmer fast asleep on his feet, a potter with a pot on her head, a scribe from Egypt, and an old woman who scratches on a stone beside a wooden wheel. Behind her the people are only golden shapes, smaller and smaller, back into the light. The owl sits on the king’s shelf writing everything down, and the crowned robin is on the beam. Tap the king or the chain: the question climbs from hand to hand. The scholar shrugs, “not me!”, the shipbuilder nearly drops it, “whoops!”, it lands on the sleeping farmer, “BONK!”, and plops into the pot, until the old woman far back laughs, “Of course!”. Her answer comes sliding all the way down the chain, “WHOOOSH!”, into the king’s book: a wheel with a peg through the middle. “Aha!”, and he mends the toy. Tap again: the boy drives his lion off, “brrrum!”, and the wheel comes off again. Tap the owl: out of her beak rolls a paper ribbon that goes right across the sky, with everything on it, and springs back, “FWIP!”. Beside it, a voice fades and writing stays: a shout is gone in a moment, but marks pressed in clay five thousand years ago are still there to read.';
