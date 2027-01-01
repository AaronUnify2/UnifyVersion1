/* =====================================================================
   PAGE 46 · one forgotten pie tin
   The old lord's house from the road, just as it was; but on Boots's head,
   as he bows, is one pie tin he forgot to put away. Tap him, and we go in
   close: he notices it, whips it behind his back, CLANG, and smiles as
   sweetly as he can. Then he bows again, and up it pops.
   (The helpers and the tins are in 80-p45.js.)
   ===================================================================== */

// Boots as he stands there with the tin held behind him, and a smile that
// would fool nobody.
function innocentV46() {
  const q = BOOTS_POSES.stand;
  let s = g('translate(3,-84)', tinFaceV45(42)) + catTail(q.tail) + bootLeg(...q.legs[0], 0) + bootLeg(...q.legs[1], 0);
  s += limb('M-16 -98 L-35 -82 L-20 -70', 10, CAT.fur) + limb('M16 -98 L35 -82 L20 -70', 10, CAT.fur) + catTorso(q.H, q.S, q.wh, q.ws, 0);
  const [hx, hy] = q.head;
  return s + g(`rotate(-8 ${hx} ${hy + 18})`, catHead(hx, hy, 22, 'closed') + pth(`M${hx - 9} ${hy + 8} Q${hx} ${hy + 18} ${hx + 9} ${hy + 8}`, 'none', 2, '#7a2a24') + ell(hx - 13, hy + 6, 4, 2.6, '#e9837a', 0, 'none', { opacity: .6 }) + ell(hx + 13, hy + 6, 4, 2.6, '#e9837a', 0, 'none', { opacity: .6 }));
}
function bootsV46() {
  BOOTS_POSES.caughtV46 = Object.assign({}, BOOTS_POSES.stand, { arms: [[[-16, -98], [-38, -106], [-34, -132]], [[16, -98], [38, -106], [34, -132]]] });
  const stand = (pose, dx, dy) => bootsUp(pose, { eyes: 'closed' }) + eyesV45(0, -127, dx, dy);
  const B = { bow: g('scale(-1,1)', bootsUp('bow', { eyes: 'closed' })), up: stand('stand', 0, -1), us: stand('stand', 0, 0), grab: stand('caughtV46', 0, -.8), sweet: innocentV46() };
  return Object.entries(B).map(([n, s]) => `<g class="w${n}V46"${n === 'bow' ? '' : ' style="display:none"'}>${s}</g>`).join('');
}
// Where the tin is on his head as he bows (he is turned to the left), on his
// head as he stands, and behind his back: x, y, turn, size.
const TIN_V46 = { bow: [-58, -109, -26, 1], head: [0, -146, 4, 1], behind: [3, -84, 180, .8] };
function pDoorstepV46() {
  const H = P5_HOUSE24, old = g(`translate(${H.x - 6},${H.y - 13}) scale(-.7,.7)`, bootsUp('bow', { eyes: 'closed' }));
  const t = TIN_V46.bow, mine = `<g data-tap="tinV46" data-px="${H.x}" data-py="${H.y - 130}">${rct(H.x - 46, H.y - 122, 92, 116, 'transparent', 0, 'none')}${g(`translate(${H.x - 6},${H.y - 13}) scale(.74)`, `<g class="hopV46">${bootsV46()}<g class="hatV46" transform="translate(${t[0]},${t[1]}) rotate(${t[2]})">${tinV45(64, { over: true })}</g></g>`)}</g>`;
  const pic = p5Page24();
  return `<defs>${TIN_DEFS_V45}</defs><g class="camV46">${pic.replace(old, () => mine)}${crownRobin(1060, 640, .9, true)}</g>`;
}

const DOOR_V46 = { end: 5.1, up: .6, sees: 1.05, us: 1.5, grab: 1.85, hid: 2.05, bow: 3.5, back: 3.95, out: 4.3 };
function doorstepV46(pg, t) {
  const q = s => pg.querySelector(s), K = DOOR_V46;
  // in close, and out again
  const near = partV45(t, 0, .6) - partV45(t, K.out, K.end), k = Math.pow(3.1, near);
  q('.camV46').setAttribute('transform', `translate(${f(712 * (1 - k))},${f(548 * (1 - k))}) scale(${k.toFixed(3)})`);
  const now = t < K.up ? 'bow' : t < K.sees ? 'us' : t < K.us ? 'up' : t < K.grab ? 'us' : t < K.hid ? 'grab' : t < K.bow ? 'sweet' : 'bow';
  for (const n of ['bow', 'up', 'us', 'grab', 'sweet']) seenV45(q(`.w${n}V46`), n === now);
  const A = TIN_V46, hat = q('.hatV46');
  let p = A.head;
  if (t < K.up || t >= K.back) p = A.bow;
  else if (t > K.bow) p = arcV45(A.behind, A.bow, evenV45(t, K.bow, K.back), 42, 154);
  else if (t > K.grab) p = arcV45(A.head, A.behind, evenV45(t, K.grab, K.hid), 20);
  put4V45(hat, p);
  seenV45(hat, t < K.hid || t >= K.bow);
  // he jumps when he sees it, and squashes a little as he hides it
  const jump = Math.max(0, Math.sin(evenV45(t, K.us, K.us + .3) * Math.PI)) * 16, sq = t > K.hid ? 1 - .1 * Math.exp(-8 * (t - K.hid)) * Math.cos((t - K.hid) * 24) : 1;
  putV45(q('.hopV46'), 0, -jump, 0, 2 - sq, sq);
}
function tapTinV46(c) {
  const pg = c.pg, K = DOOR_V46;
  if (pg.playingV45) return;
  if (reduceMotion.matches) { c.pop(680, 430, 'clang!', 40); return; }
  playV45(pg, K.end, t => doorstepV46(pg, t), () => doorstepV46(pg, 0));
  sayV45(c, 760, 110, '…?', 60, K.sees);
  sayV45(c, 830, 300, 'CLANG!', 96, K.hid);
  sayV45(c, 360, 250, '♪', 54, K.hid + .7);
  sayV45(c, 360, 130, 'ting!', 56, K.back);
}
const TAPS_V46 = { flip24: tapFlip24, tinV46: tapTinV46 };
