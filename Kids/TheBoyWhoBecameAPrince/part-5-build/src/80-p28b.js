/* =====================================================================
   PAGE 31 · the third king has no answers
   Three people stand before him, and behind them a line that goes right over
   the hills. Each holds a trouble: an empty bucket (his well is dry), wheat
   that hangs its head, a cart wheel with a spoke gone. Tap one and we see
   what it is they are asking; the king looks, and thinks, and asks his owl,
   and doesn't know. The same three people, with the same three troubles, are
   on the next page (80-p28c.js), where somebody does know.
   Everything here ends in V28B.
   ===================================================================== */

/* ---------- the three people, and their troubles ---------- */

const FARMER_V28B = { id: 'farmerV28B', sp: { H: 190, skin: TP_SKIN[1], hair: 'walnut', beard: 'short', tunic: 'sage', k: 'b', hose: 'walnut1', hat: 'brim', sleeves: 'rolled' } };
const WOMAN_V28B = { id: 'womanV28B', sp: { H: 184, skin: TP_SKIN[2], hair: 'walnut', tunic: 'madder', k: 'a', hose: 'walnut', gown: true, trim: 'weld1', kerchief: 'lime' } };
const CARTER_V28B = { id: 'carterV28B', sp: { H: 196, skin: TP_SKIN[0], hair: 'madder', beard: 'square', tunic: 'weld1', k: 'c', hose: 'woad', apron: 'walnut1', sleeves: 'rolled' } };
const KINGMAN_V28B = { id: 'kingV28B', sp: TP_KING3 };

// Part of the way from one colour to another, and the three that wheat goes
// through: pale and thirsty, green, and gold.
function mixV28B(a, b, q) {
  const n = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = n(a), B = n(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * q).toString(16).padStart(2, '0')).join('');
}
const WHEAT_V28B = ['#ddd3ae', '#86a552', '#dba92f'];
const wheatColV28B = ripe => ripe <= 1 ? mixV28B(WHEAT_V28B[0], WHEAT_V28B[1], ripe) : mixV28B(WHEAT_V28B[1], WHEAT_V28B[2], ripe - 1);
// One stalk of wheat, its foot at (0,0), h tall. droop: 1 hanging its head, 0
// standing straight; side: which way it hangs; ripe: 0 pale, 1 green, 2 gold.
function stalkV28B(h, droop, side, ripe) {
  const col = wheatColV28B(ripe), dark = mixV28B('#ab9252', tpDarker(col, .3), Math.min(1, ripe));
  const C = [side * h * (.02 + .02 * droop), -h * (.72 + .26 * droop)], T = [side * h * (.07 + .2 * droop), -h * (.78 - .1 * droop)];
  const a = Math.atan2(T[1] - C[1], T[0] - C[0]) * 180 / Math.PI + side * 10 * droop, L = h * .32, way = `M0 0 Q${f(C[0])} ${f(C[1])} ${f(T[0])} ${f(T[1])}`;
  let s = pth(way, 'none', 6.4, TP.ink) + pth(way, 'none', 3.2, dark);
  // a leaf, half way up
  s += pth(`M0 ${f(-h * .3)} Q${f(-side * h * .12)} ${f(-h * (.52 - .1 * droop))} ${f(-side * h * .24)} ${f(-h * (.44 - .34 * droop))} Q${f(-side * h * .1)} ${f(-h * (.4 - .06 * droop))} 0 ${f(-h * .3)}Z`, col, 2, TP.ink);
  // the ear: two rows of grains, and the whiskers
  let e = pth(`M${f(L * .5)} 0 L${f(L * 1.42)} ${f(-L * .2)} M${f(L * .5)} 0 L${f(L * 1.5)} 0 M${f(L * .5)} 0 L${f(L * 1.42)} ${f(L * .2)}`, 'none', 1.8, dark);
  for (let i = 0; i < 4; i++) for (const m of [-1, 1]) { const x = L * (.12 + i * .23), y = m * L * .105; e += ell(x, y, L * .17, L * .1, col, 2, TP.ink, { transform: `rotate(${m * 24} ${f(x)} ${f(y)})` }); }
  e += ell(L * 1.02, 0, L * .17, L * .1, col, 2, TP.ink);
  return s + g(`translate(${f(T[0])},${f(T[1])}) rotate(${f(a)})`, e);
}
// Her sheaf: seven stalks, tied where her hand is.
function sheafV28B(droop) {
  let s = '';
  for (const [x, a, h] of [[-8, -20, 84], [-4, -8, 94], [8, 30, 64], [5, 18, 78], [0, 5, 90]]) s += g(`translate(${x * .4},22) rotate(${a * .8})`, stalkV28B(h, droop, 1, 0));
  return s + tpShape('M-8 18 L8 18 L12 40 L-12 40Z', 'oat1', 'c', 2.6) + pth('M-5 20 L-7 39 M0 20 L0 39 M5 20 L7 39', 'none', 1.8, TP.ink) + tpShape('M-9 8 L9 8 L9 17 L-9 17Z', 'madder1', 'c', 2.6);
}
// A wooden bucket with two iron hoops, its middle at (0,0), w across the top.
// how: 'empty' (we see into it, and there is nothing there), 'full'
// (water right to the brim, and over), or 'side'. handle: how far its handle
// stands up, 0 to 1.
function bucketV28B(w, how, handle = 0) {
  const a = w / 2, b = w * .38, h = w * .46, q = how === 'side' ? w * .05 : w * .17;
  const edge = y => a + (b - a) * (y + h) / (2 * h);
  let s = '';
  const arc = `M${f(-a)} ${f(-h)} C${f(-a)} ${f(-h - w * (.1 + .75 * handle))} ${f(a)} ${f(-h - w * (.1 + .75 * handle))} ${f(a)} ${f(-h)}`;
  if (handle) s += pth(arc, 'none', 6.4, TP.ink) + pth(arc, 'none', 3, TP.slate[1]);
  s += tpShape(`M${f(-a)} ${f(-h)} L${f(-b)} ${f(h)} Q0 ${f(h + q * .8)} ${f(b)} ${f(h)} L${f(a)} ${f(-h)}Z`, 'walnut1', 'c', 3.4);
  s += pth([-.5, 0, .5].map(x => `M${f(a * x)} ${f(-h + q)} L${f(b * x)} ${f(h + q * .5)}`).join(' '), 'none', 2, TP.ink);
  for (const y of [-h * .42, h * .52]) { const e = edge(y); s += tpShape(`M${f(-e)} ${f(y)} Q0 ${f(y + q * 1.1)} ${f(e)} ${f(y)} L${f(e - .6)} ${f(y + w * .1)} Q0 ${f(y + w * .1 + q * 1.1)} ${f(-e + .6)} ${f(y + w * .1)}Z`, 'slate', 'c', 2.4); }
  if (how === 'full') {
    s += ell(0, -h, a, q, TP.woad[1], 3.4, TP.ink) + pth(`M${f(-a * .5)} ${f(-h)} q${f(a * .25)} ${f(-q * .5)} ${f(a * .5)} 0 t${f(a * .5)} 0`, 'none', 2.4, TP.snow[0]);
    s += tpShape(`M${f(-a * 1.02)} ${f(-h - 1)} C${f(-a * 1.1)} ${f(-h + w * .2)} ${f(-a * .9)} ${f(-h + w * .36)} ${f(-a * .84)} ${f(-h + w * .2)} C${f(-a * .8)} ${f(-h + w * .12)} ${f(-a * .72)} ${f(-h + w * .2)} ${f(-a * .62)} ${f(-h + q * .9)}Z`, 'woad1', 'c', 2.2);
    s += tpShape(`M${f(a * .5)} ${f(-h + q * .9)} C${f(a * .58)} ${f(-h + w * .5)} ${f(a * .76)} ${f(-h + w * .46)} ${f(a * .78)} ${f(-h + q * .7)}Z`, 'woad1', 'c', 2.2);
  } else if (how !== 'side') s += ell(0, -h, a, q, TP.walnut[0], 3.4, TP.ink) + pth(`M${f(-a * .74)} ${f(-h + q * .1)} Q0 ${f(-h + q * 1.1)} ${f(a * .74)} ${f(-h + q * .1)}`, 'none', 2.2, TP.walnut[1]);
  return s;
}
// A cart wheel, its middle at (0,0): a wooden rim of curved pieces, a hub and
// eight spokes. spoke: how far the eighth one is in (0 not there, 1 home);
// gap: how far the rim has sprung open beside it; roll: degrees it has turned;
// tyre: an iron ring round it ('' none, or a colour).
function wheelV28B(r, o = {}) {
  const spoke = o.spoke || 0, gap = o.gap === undefined ? 1 : o.gap, W = Math.max(5, r * .1), at = (q, a) => `${f(Math.cos(a) * q)} ${f(Math.sin(a) * q)}`, D = Math.PI / 180;
  let s = '';
  for (let i = 0; i < 8; i++) {
    const a = (i * 45 - 22.5) * D;
    if (i === 0) { if (spoke <= 0) { s += tpLimb(`M${at(r * .18, a)} L${at(r * .32, a)}`, W, 'walnut1'); continue; } }
    const q = i === 0 ? (1 - spoke) * r * .5 : 0;
    s += tpLimb(`M${at(r * .2 + q, a)} L${at(r * .86 + q, a)}`, W, 'walnut1');
  }
  // the rim: four curved pieces; the joint by the lost spoke has opened
  const R = r, q = r * .8, open = gap * 9 * D;
  for (let i = 0; i < 4; i++) {
    const a0 = (i * 90 - 22.5) * D + (i === 0 ? open * .5 : 0), a1 = (i * 90 + 67.5) * D - (i === 3 ? open * .5 : 0), out = i === 0 ? gap * r * .035 : 0;
    s += g(`translate(${f(out)},${f(-out)})`, tpShape(`M${at(R, a0)} A${f(R)} ${f(R)} 0 0 1 ${at(R, a1)} L${at(q, a1)} A${f(q)} ${f(q)} 0 0 0 ${at(q, a0)}Z`, i % 2 ? 'walnut' : 'walnut1', i % 2 ? 'a' : 'b', 3.4));
  }
  s += circ(0, 0, r * .22, tpFill('walnut', 'c'), 3.4, TP.ink) + circ(0, 0, r * .09, TP.ink, 0, 'none');
  if (o.tyre) s += tyreV28B(r * 1.05, o.tyre);
  return g(`rotate(${f(o.roll || 0)})`, s);
}
// An iron tyre: a hoop, r big.
const tyreV28B = (r, col = TP.slate[0]) => circ(0, 0, r, 'none', f(r * .115 + 5), TP.ink) + circ(0, 0, r, 'none', f(r * .115), col);
// The spoke that came out, its middle at (0,0), lying along the line.
const spokeV28B = L => tpLimb(`M${f(-L / 2)} 0 L${f(L / 2 - 8)} 0`, 9, 'walnut1') + tpShape(`M${f(L / 2 - 8)} -6.500 L${f(L / 2 + 4)} -5 L${f(L / 2 - 2)} -1 L${f(L / 2 + 6)} 2 L${f(L / 2 - 8)} 6.500Z`, 'walnut1', 'c', 2.4);

/* ---------- how they stand ---------- */

const GROUND_V28B = 734;
const WHEELAT_V28B = { x: 246, y: 638, r: 94 };
function farmerV28B(o = {}) {
  const up = o.show || 0, tip = 30 + 34 * up, near = [648 + 26 * up, 570 - 40 * up], far = [702 + 20 * up, 530 - 54 * up];
  return Object.assign({ x: 578, y: GROUND_V28B, k: 2.08, face: 1, lean: 5, head: 3, eyes: 'open', brow: 'sad', mouth: 'sad', look: [.9, -.1], near: { at: near, hand: 'fist', turn: 12, item: g(`translate(14,-16) rotate(${f(tip)})`, bucketV28B(50, 'empty')) }, far: { at: far, hand: 'fist', bend: -1 } }, o.more);
}
function womanV28B(o = {}) {
  const up = o.show || 0, droop = o.droop === undefined ? 1 : o.droop, near = [452 + 8 * up, 590 - 46 * up];
  return Object.assign({ x: 388, y: GROUND_V28B + 2, k: 2.02, face: 1, lean: 3, eyes: 'open', brow: 'sad', mouth: 'sad', look: [.9, .1], near: { at: near, hand: 'fist', turn: 0, item: g('translate(-1,-12) rotate(12)', sheafV28B(droop)) }, far: { at: [near[0] + 12, near[1] + 46], hand: 'fist', bend: -1 } }, o.more);
}
function carterV28B(o = {}) {
  const dx = o.dx || 0, w = WHEELAT_V28B;
  return Object.assign({ x: 156 + dx * .4, y: GROUND_V28B, k: 2.1, face: 1, lean: 8, eyes: 'open', brow: 'sad', mouth: 'sad', look: [.9, 0], near: { at: [w.x - 30 + dx, w.y - w.r - 4], hand: 'fist', turn: 20 }, far: { at: [304 + dx, 478], hand: 'fist', bend: 1, item: g('rotate(-62)', spokeV28B(40)) } }, o.more);
}
// The king: bent towards whoever is asking, his chin on his hand.
// (where that is: it goes with him when he leans)
const KINGAT_V28B = { x: 850, y: GROUND_V28B + 2, k: 2.22 };
function chinV28B(lean) {
  const a = lean * Math.PI / 180, hip = -TP_KING3.H * .27, x = 23, y = -151 - hip, { x: X, y: Y, k } = KINGAT_V28B;
  return [X - k * (2 + x * Math.cos(a) - y * Math.sin(a)), Y + k * (hip + x * Math.sin(a) + y * Math.cos(a))];
}
function kingV28B(more = {}) {
  const lean = more.lean === undefined ? 6 : more.lean;
  return Object.assign({}, KINGAT_V28B, { face: -1, lean: 6, head: 2, eyes: 'open', brow: 'sad', mouth: 'line', look: [.7, .3], near: { at: chinV28B(lean), hand: 'fist', turn: -80 }, far: { at: [812, 548], hand: 'fist' } }, more);
}
const OWLAT_V28B = { x: 1056, y: 738, k: 1.72 };
const owlV28B = (o = {}) => tpAt(OWLAT_V28B.x, OWLAT_V28B.y, tpOwl(Object.assign({ turn: -24 }, o)), 1, OWLAT_V28B.k);

/* ---------- the rest of the line, over the hills ---------- */

// Everybody else who is waiting: where their feet are, how tall, and which
// way they go. Nearest first: in behind the carter, then to and fro over the
// hills.
const LINE_V28B = (() => {
  const L = [[62, 640, 268, 1], [22, 520, 196, 1]];
  for (let i = 0; i < 8; i++) L.push([66 + i * 92 + (i % 3) * 7, 352 - i * 4 + (i % 2) * 3, 126 - i * 5, -1]);
  for (let i = 0; i < 10; i++) L.push([770 - i * 62 + (i % 3) * 5, 262 - i * 2.2, 70 - i * 2.6, 1]);
  for (let i = 0; i < 9; i++) L.push([214 + i * 34, 214 - i * 1.6, 38 - i * 1.7, -1]);
  for (let i = 0; i < 7; i++) L.push([494 - i * 15, 186 - i * 1.6, 20 - i, 1]);
  return L;
})();
const CROWD_V28B = [TP_FOLK[0], TP_FOLK[1], { H: 186, skin: TP_SKIN[2], hair: 'walnut', tunic: 'madder', k: 'a', hose: 'walnut', gown: true, kerchief: 'weld1' }, TP_FOLK[2], TP_FOLK[3], { H: 188, skin: TP_SKIN[0], hair: 'snow1', beard: 'long', tunic: 'woad1', k: 'c', hose: 'walnut', gown: true }, TP_FOLK[4], { H: 180, skin: TP_SKIN[1], hair: 'walnut', tunic: 'lime', k: 'a', hose: 'walnut', gown: true, kerchief: 'woad' }];
// What they have brought with them
const BROUGHT_V28B = ['', () => tpSack(38, 44), () => g('translate(0,18) scale(.7)', tpPot()), '', () => tpBookFlatV28B(), () => tpLimb('M0 -60 L0 88', 5, 'walnut')];
const tpBookFlatV28B = () => tpShape('M-20 -6 L20 -6 L20 8 L-20 8Z', 'walnut1', 'c', 2.6) + pth('M-12 8 L-12 22 M12 8 L12 20', 'none', 4, TP.ink);
function crowdV28B() {
  let s = '';
  LINE_V28B.map((p, i) => [p, i]).reverse().forEach(([[x, y, h, face], i]) => {
    const sp = CROWD_V28B[(i * 3 + (i > 9 ? 1 : 0)) % 8], b = h > 30 ? BROUGHT_V28B[i % 6] : '', k = h / sp.H;
    const body = tpPerson(sp, { arms: b ? (i % 6 === 5 ? 'give' : 'push') : 'down', stride: .3, mouth: 'line', hold: b ? b() : '' });
    s += g(`translate(${f(x)},${f(y)}) scale(${Math.round(face * k * 1000) / 1000},${Math.round(k * 1000) / 1000})`, h > 180 ? nearV17(body, .8) : fineLines(body, h < 50 ? 1.1 : 1));
  });
  return s;
}

/* ---------- what each of them is asking ---------- */

// A little well, for the bubble. Its foot at (0,0).
function littleWellV28B() {
  let s = tpLimb('M-46 -40 L-46 -116 M46 -40 L46 -116', 7, 'walnut') + tpShape('M-66 -106 L0 -142 L66 -106Z', 'weld1', 'a', 3.4) + tpLimb('M-52 -92 L52 -92', 8, 'walnut1') + pth('M0 -92 L0 -64', 'none', 4, TP.ink);
  s += g('translate(0,-50)', bucketV28B(34, 'side', .8));
  s += tpShape('M-60 -34 C-60 -46 60 -46 60 -34 L56 0 C40 8 -40 8 -56 0Z', 'slate1', 'c', 3.4) + pth('M-59 -18 Q0 -8 59 -18 M-30 -32 L-30 -14 M8 -30 L8 -12 M40 -32 L40 -15 M-46 -16 L-46 3 M-12 -12 L-12 6 M26 -13 L26 5', 'none', 2, TP.ink);
  return s;
}
// The three bubbles: whose, where the middle is, and where the tail points.
const ASK_V28B = {
  well: { at: [588, 188], tail: [590, 312], art: () => g('translate(-26,66) scale(.98)', littleWellV28B()) },
  wheat: { at: [404, 188], tail: [408, 338], art: () => [[-58, -1, 104], [-34, 1, 118], [-8, -1, 112]].map(([x, m, h]) => g(`translate(${x},64)`, stalkV28B(h, 1, m, 0))).join('') + tpLimb('M-84 66 L24 66', 5, 'walnut') },
  wheel: { at: [190, 188], tail: [178, 312], art: () => g('translate(-30,0)', wheelV28B(58)) }
};
function bubbleV28B(k) {
  const { at: [x, y], tail: [tx, ty], art } = ASK_V28B[k], dx = tx - x, dy = ty - y;
  const d = `M${f(dx * .5 - 22)} 84 C-70 92 -126 74 -126 6 C-126 -72 -76 -94 0 -94 C76 -94 126 -72 126 6 C126 70 84 92 ${f(dx * .5 + 16)} 85 L${f(dx)} ${f(dy)}Z`;
  return `<g class="ask-${k}V28B" transform="translate(${tx},${ty}) scale(${k === 'well' ? 1 : .01})" opacity="${k === 'well' ? 1 : 0}" style="pointer-events:none">${g(`translate(${-dx},${-dy})`, pth(d, TP.snow[0], 5, TP.ink) + nearV17(art(), .95) + g('translate(78,4)', askV42(TP.weld[0], 0)))}</g>`;
}

/* ---------- the picture ---------- */

function pV28B() {
  let s = tpGround() + tpCloud(120, 118, 150, 'snow') + tpCloud(700, 108, 130, 'snow') + tpCloud(836, 150, 90, 'snow1');
  // the hills, each with its piece of the road
  const road = (d, w) => pth(d, 'none', w + 5, TP.ink) + pth(d, 'none', w, TP.oat[0]);
  s += tpHills([[-20, 196], [140, 190], [300, 172], [420, 160], [560, 178], [720, 206], [920, 190], [1220, 210]], 'sage1', 'b', 0, 311);
  s += road('M402 172 C430 176 500 180 496 186 C470 200 250 200 206 214', 7);
  s += tpHills([[-20, 250], [120, 226], [300, 236], [520, 240], [700, 236], [920, 250], [1220, 240]], 'sage', 'a', 10, 312);
  s += road('M206 232 C196 246 400 236 560 250 C700 258 800 258 806 272 C812 300 700 306 620 318', 16);
  s += tpHills([[-20, 326], [200, 312], [460, 302], [700, 286], [900, 300], [1220, 310]], 'sage1', 'c', 12, 313);
  s += pth('M812 306 C620 316 200 326 60 336 C-30 344 -60 420 -40 520 C-30 620 0 680 80 742 L1200 742 L1200 690 C900 668 300 700 150 620 C40 560 40 420 120 384 C300 352 660 350 800 334 C840 326 840 306 812 306Z', tpFill('oat', 'c'), 0, 'none') +
    tpLine('M812 306 C620 316 200 326 60 336 C-30 344 -60 420 -40 520', 3.4) + tpLine('M1200 690 C900 668 300 700 150 620 C40 560 40 420 120 384 C300 352 660 350 800 334 C840 326 840 306 812 306', 3.4);
  // his walls
  const edge = [];
  let wall = wallV17(930, 1210, 236, 684);
  for (let x = 930, i = 0; x < 1200; x += 104, i++) { wall += wallV17(x, x + 64, 194, 238); edge.push(`${i ? 'L' : 'M'}${x} 236 L${x} 194 L${x + 64} 194 L${x + 64} 236`); }
  s += wall + tpLine(edge.join(' ') + ' L1200 236', 4.4) + tpLine('M930 236 L930 682', 4.4);
  s += crowdV28B();
  s += tpRobin(1066, 176, .8, true);
  // the king and his owl
  s += `<g data-tap="kingV28B" data-px="900" data-py="230">${rct(770, 250, 430, 490, 'transparent', 0, 'none')}<g class="owlV28B">${owlV28B()}</g><g class="kingAtV28B">${manV42(KINGMAN_V28B, kingV28B())}</g><g class="wingV28B" opacity="0"></g></g>`;
  // the three of them
  const w = WHEELAT_V28B;
  s += `<g data-tap="wheelV28B" data-px="196" data-py="300">${manV42(CARTER_V28B, carterV28B())}<g class="wheelAtV28B" transform="translate(${w.x},${w.y})">${nearV17(wheelV28B(w.r), .95)}</g><g class="palmV28B"></g></g>`;
  s += `<g data-tap="wellV28B" data-px="604" data-py="300">${manV42(FARMER_V28B, farmerV28B())}</g>`;
  s += `<g data-tap="wheatV28B" data-px="412" data-py="320">${manV42(WOMAN_V28B, womanV28B())}</g>`;
  // all the questions there are
  s += `<g class="allV28B" style="pointer-events:none">${LINE_V28B.map(([x, y, h]) => `<g transform="translate(${f(x)},${f(y - h - Math.max(7, h * .2))})"><g opacity="0">${g(`scale(${f(Math.max(.16, Math.min(.5, h / 210)))})`, askV42())}</g></g>`).join('')}${[[584, 290], [408, 322], [178, 302]].map(([x, y]) => `<g transform="translate(${x},${y})"><g opacity="0">${g('scale(.72)', askV42())}</g></g>`).join('')}</g>`;
  s += bubbleV28B('wheel') + bubbleV28B('wheat') + bubbleV28B('well');
  return s + tpBorder('stones', tpSunAt(13.2));
}
// The owl's wing, when she puts it round him: it starts at her shoulder, (0,0).
function wingV28B() {
  return nearV17(tpShape('M14 -26 C-30 -44 -96 -30 -124 16 C-142 50 -140 92 -126 124 C-116 118 -112 112 -108 104 C-104 122 -98 132 -90 140 C-82 130 -78 120 -76 108 C-70 126 -62 134 -52 140 C-46 126 -44 112 -44 98 C-34 112 -24 118 -12 122 C-8 96 6 60 24 30Z', 'walnut1', 'b', 4) +
    tpFeathers([[-20, 2], [-50, -2], [-80, 8], [-34, 30], [-64, 32], [-96, 36], [-22, 60], [-50, 64], [-80, 66], [-110, 70]], TP.walnut[0], 22, 3), .95);
}

/* ---------- somebody asks, and the king doesn't know ---------- */

const ASKMS_V28B = 5700;
const PEOPLE_V28B = { well: [FARMER_V28B, farmerV28B], wheat: [WOMAN_V28B, womanV28B], wheel: [CARTER_V28B, carterV28B] };
// A bubble: how big it is now, growing out of the end of its tail.
function bubbleAtV28B(svg, k, q) {
  setV17(svg.querySelector(`.ask-${k}V28B`), { at: `translate(${ASK_V28B[k].tail}) scale(${fineV42(Math.max(.01, q))})`, op: q > .02 ? 1 : 0 });
}
// The one who is asking, holding up the trouble. u: 0 as before, 1 held right up.
function showV28B(svg, k, u, t, more) {
  const [man, pose] = PEOPLE_V28B[k];
  if (k === 'wheel') {
    // he rolls it back and forward, and it goes clonk where the rim is open
    const w = WHEELAT_V28B, dx = keyV17(t, [[250, 0], [950, -58], [1150, -58], [1800, 8], [2000, 0]]), bump = Math.max(0, 1 - Math.abs(dx + 34) / 14);
    setV17(svg.querySelector('.wheelAtV28B'), { at: `translate(${f(w.x + dx)},${f(w.y + 6 * bump)}) rotate(${f(dx / w.r * 57.3)})` });
    moveV42(svg, man, pose({ dx, more }));
  } else moveV42(svg, man, pose({ show: u, droop: 1 - .22 * keyV17(t, [[200, 0], [700, 1], [1300, 0]]), more }));
}
function askFrameV28B(svg, k, t) {
  const end = t >= ASKMS_V28B, $ = q => svg.querySelector(`.${q}V28B`);
  if (end) t = 0;
  // the bubble comes, and the one that was there goes, until it is over
  const grown = keyV17(t, [[60, 0], [300, 1.1], [420, 1]]), gone = keyV17(t, [[4750, 1], [5000, 0]]);
  for (const b of ['well', 'wheat', 'wheel']) {
    if (b === 'well') bubbleAtV28B(svg, b, k === 'well' ? (end ? 1 : 1 + .1 * keyV17(t, [[0, 0], [180, 1], [420, 0]])) : end ? 1 : keyV17(t, [[0, 1], [160, 0], [5100, 0], [5400, 1.08], [5600, 1]]));
    else bubbleAtV28B(svg, b, b === k && !end ? grown * gone : 0);
  }
  // he looks at it; he thinks; he asks his owl; and he has to shake his head
  const no = t > 3350 && t < 4700, shake = no && t < 4400 ? .8 + .2 * Math.cos((t - 3350) / 1050 * Math.PI * 4) : 1, owl = t > 1950 && t < 3250;
  const lean = keyV17(t, [[200, 6], [800, 15], [1600, 15], [2000, 3], [3200, 3], [3600, 8], [4800, 8], [5300, 6]]), chin = chinV28B(lean), reach = k === 'well' ? [768, 496] : chin;
  const near = keyV17(t, [[300, chin], [800, reach], [1500, reach], [1900, chin], [3250, chin], [3600, [792, 456]], [4700, [792, 456]], [5300, chin]]);
  const open = (k === 'well' && t > 550 && t < 1650) || (t > 3400 && t < 4950);
  moveV42(svg, KINGMAN_V28B, kingV28B(t ? {
    lean,
    head: owl ? -7 : no ? 4 : keyV17(t, [[200, 2], [800, 8], [1600, 8], [1900, 2]]),
    turn: owl ? -1 : shake, look: owl ? [.8, -.5] : no ? [.7, .2] : [.9, t > 400 && t < 1700 ? .6 : .3],
    eyes: t > 1250 && t < 1400 ? 'shut' : no && t < 4300 ? 'shut' : 'open', mouth: no ? 'sad' : 'line',
    near: { at: near, hand: open ? (t > 3300 ? 'flat' : 'open') : 'fist', turn: open ? (t > 3300 ? -6 : 0) : -80 } } : {}));
  // the owl bends her look on him, blinks, and very slowly shakes her head
  const ow = t > 2000 && t < 3400 ? { turn: Math.round(-46 + 22 * Math.sin(keyV17(t, [[2400, 0], [3300, 1]]) * Math.PI * 4)), eyes: t > 2150 && t < 2330 ? 'shut' : 'open' } : t > 400 && t < 2000 ? { turn: -40 } : {};
  setV17($('owl'), { html: owlV28B(ow) });
  // and the one who asked sees that he would help if he could
  const u = keyV17(t, [[150, 0], [600, 1], [2000, 1], [3200, 0]]);
  showV28B(svg, k, u, t, t > 3900 && t < 5100 ? { mouth: 'smile', head: 3 + 9 * Math.sin(Math.min(1, (t - 3900) / 700) * Math.PI) } : t ? { brow: 'up' } : {});
}
function tapAskV28B(c, k) {
  const svg = c.svg;
  if (!playV17(c, ASKMS_V28B, 3700, t => askFrameV28B(svg, k, t)) || reduceMotion.matches) return;
  const say = (x, y, w, size, at) => c.later(() => c.pop(x, y, w, size), at);
  say(850, 226, 'hmm…', 46, 900);
  say(850, 226, 'I don’t know.', 50, 3400);
}

/* ---------- how many questions there are ---------- */

const ALLMS_V28B = 7000;
function tapKingV28B(c) {
  const svg = c.svg, $ = q => svg.querySelector(`.${q}V28B`), all = [...svg.querySelectorAll('.allV28B > g > g')], n = all.length;
  // the three in front come first, then along the line, to the very end
  const order = all.map((_, i) => i >= n - 3 ? n - 1 - i : i + 3);
  const ok = playV17(c, ALLMS_V28B, 4700, t => {
    const end = t >= ALLMS_V28B;
    if (end) t = 0;
    all.forEach((q, i) => { const on = 700 + order[i] * 46; setV17(q, { op: end ? 0 : fineV42(keyV17(t, [[on, 0], [on + 120, 1], [5700 + (n - order[i]) * 14, 1], [5900 + (n - order[i]) * 14, 0]])) }); });
    bubbleAtV28B(svg, 'well', end ? 1 : keyV17(t, [[0, 1], [200, 0], [6600, 0], [6850, 1.06], [6980, 1]]));
    // he looks along the line; he lets out a breath; she puts a wing round him
    const down = t > 2950 && t < 3900, up = t > 4050 && t < 5600, wing = keyV17(t, [[3300, 0], [3900, 1], [5600, 1], [6200, 0]]);
    setV17($('wing'), { at: `translate(930,424) scale(${fineV42(Math.max(.01, .25 + .75 * wing))},${fineV42(.55 + .45 * wing)})`, op: wing > .03 ? fineV42(Math.min(1, wing * 4)) : 0, html: $('wing')._h || wingV28B() });
    moveV42(svg, KINGMAN_V28B, kingV28B(t ? { lean: keyV17(t, [[100, 6], [700, -2], [2900, -2], [3400, 6]]), head: down ? 13 : up ? -9 : keyV17(t, [[100, 2], [700, -5], [2900, -5]]), turn: up ? -1 : 1, look: up ? [.8, -.6] : down ? [.5, 1] : [.9, -.4 * keyV17(t, [[700, 0], [2400, 1]])],
      eyes: down && t > 3050 ? 'shut' : t > 900 && t < 2900 ? 'wide' : 'open', mouth: up ? 'smile' : t > 900 && t < 2900 ? 'o' : 'line', brow: up ? 'up' : 'sad' } : {}));
    setV17($('owl'), { html: owlV28B(!t ? {} : t < 2900 ? { turn: -40, eyes: 'open' } : t < 6000 ? { turn: -48, eyes: t > 4500 && t < 5300 ? 'shut' : 'open' } : {}) });
  });
  if (!ok || reduceMotion.matches) return;
  c.later(() => c.pop(600, 130, 'so many questions…', 54), 1500);
  c.later(() => c.pop(870, 226, 'Somebody must know.', 48), 4250);
}

/* ---------- beside it: ways to find out ---------- */

// A head and shoulders from the side, for the second pictures, looking right;
// flip: looking left. r: the head's size; old: her hair is white, in a bun.
function askerV28B(x, y, r, skin, hair, coat, flip, old) {
  const X = a => f(a * r), e = [];
  e.push(pth(`M${X(-1.5)} ${X(2)} C${X(-1.5)} ${X(1.5)} ${X(-.8)} ${X(1.1)} ${X(-.1)} ${X(1.1)} C${X(.7)} ${X(1.1)} ${X(1.2)} ${X(1.5)} ${X(1.2)} ${X(2)}Z`, coat, 2.4, SEPIA));
  if (old) e.push(circ(-r * .95, -r * .75, r * .42, hair, 2.4, SEPIA));
  e.push(circ(0, 0, r, skin, 2.4, SEPIA) + pth(`M${X(.93)} ${X(-.3)} L${X(1.28)} ${X(.12)} L${X(.95)} ${X(.24)}`, skin, 2.4, SEPIA) + ln(r * .93, -r * .24, r * .95, r * .18, skin, 4));
  e.push(pth(`M${X(.66)} ${X(-.78)} C${X(0)} ${X(-1.34)} ${X(-1.24)} ${X(-.9)} ${X(-1.04)} ${X(.24)} C${X(-.94)} ${X(.56)} ${X(-.6)} ${X(.56)} ${X(-.5)} ${X(.22)} C${X(-.44)} ${X(-.3)} ${X(0)} ${X(-.56)} ${X(.66)} ${X(-.78)}Z`, hair, 2.4, SEPIA));
  e.push(circ(r * .46, -r * .12, 3.4, SEPIA, 0, 'none') + pth(`M${X(.36)} ${X(.44)} Q${X(.6)} ${X(.66)} ${X(.82)} ${X(.4)}`, 'none', 2.6, SEPIA));
  return g(`translate(${x},${y}) scale(${flip ? -1 : 1},1)`, e.join(''));
}
// The leaf, and who is sitting on it. k: how big.
function leafV28B() {
  return pth('M-84 34 C-70 -26 -10 -46 78 -34 C62 20 6 54 -66 40Z', '#8fb565', 2.4, SEPIA) + pth('M-102 46 C-70 34 0 4 66 -26 M-40 24 L-44 -4 M-8 9 L-10 -24 M24 -6 L24 -32 M-26 18 L0 32 M6 3 L32 12', 'none', 2, '#4f7436');
}
function ladybirdV28B() {
  let s = pth('M-7 7 l-5 7 M0 8 l0 8 M7 7 l5 7 M-7 -7 l-5 -7 M0 -8 l0 -8 M7 -7 l5 -7', 'none', 1.7, SEPIA) + circ(11, 0, 5, '#3a2a22', 1.4, SEPIA) + ell(0, 0, 11, 9, '#c9392f', 1.8, SEPIA) + ln(-11, 0, 9, 0, SEPIA, 1.7);
  for (const [x, y] of [[-5, -4.5], [2, -5], [-5, 4.5], [2, 5]]) s += circ(x, y, 1.9, '#3a2a22', 0, 'none');
  return s;
}
// The magnifying glass: what is under it, three times as big. (x, y): the
// middle of the glass, measured from the middle of the leaf.
const BUG_V28B = [20, -6], GLASS_V28B = [20, -6];
function glassV28B(x, y) {
  return `<clipPath id="lensV28B"><circle r="35"/></clipPath>` + ln(25, 25, 62, 62, SEPIA, 15) + ln(25, 25, 62, 62, '#a8713e', 10) + circ(0, 0, 38, '#f4ecd6', 0, 'none') +
    `<g clip-path="url(#lensV28B)">${g(`scale(2.5) translate(${f(-x)},${f(-y)})`, leafV28B() + g(`translate(${BUG_V28B}) rotate(-22)`, ladybirdV28B()))}</g>` + circ(0, 0, 38, 'none', 8, SEPIA) + circ(0, 0, 38, 'none', 4.4, '#d9a93e') + pth('M-22 -12 A26 26 0 0 1 -6 -25', 'none', 3.4, '#fff', { opacity: .85 });
}
const appleV28B = () => pth('M0 -12 C-8 -19 -22 -14 -21 2 C-20 16 -8 22 0 18 C8 22 20 16 21 2 C22 -14 8 -19 0 -12Z', '#c9392f', 2.4, SEPIA) + pth('M0 -12 C0 -18 2 -22 5 -25', 'none', 2.6, SEPIA) + pth('M4 -19 C10 -27 18 -25 20 -21 C15 -16 8 -16 4 -19Z', '#8fb565', 1.8, SEPIA);
const stoneV28B = () => pth('M-17 9 C-22 -4 -10 -14 3 -12 C17 -12 22 0 17 9 C8 13 -10 13 -17 9Z', '#9aa1a8', 2.4, SEPIA) + pth('M-8 -5 L-2 -8 M6 2 L11 0', 'none', 1.8, SEPIA);
const CELL_V28B = { look: [162, 176], try: [438, 176], ask: [162, 356], more: [438, 356] };
const APPLE_V28B = [-26, -24], STONE_V28B = [36, 24];
function vV28B() {
  let s = vigSheet('Ways to Find Out', 311, 34), t = '';
  s += pth('M300 100 V462 M46 274 H554', 'none', 1.8, '#b99a6b', { 'stroke-dasharray': '8 8' });
  // look closely: a glass, and something very small
  t += g(`translate(${CELL_V28B.look})`, leafV28B() + g(`translate(${BUG_V28B}) rotate(-22)`, ladybirdV28B()) + `<g class="lensV28B" transform="translate(${GLASS_V28B})">${glassV28B(...GLASS_V28B)}</g>`);
  // try it: does it float, or sink?
  const bowl = 'M-96 -18 C-94 34 -56 50 0 50 C56 50 94 34 96 -18Z';
  t += g(`translate(${CELL_V28B.try})`, pth('M-90 -14 C-86 32 -52 46 0 46 C52 46 86 32 90 -14Z', '#a9d3e8', 0, 'none') + `<g class="stoneV28B" transform="translate(${STONE_V28B})">${stoneV28B()}</g><g class="appleV28B" transform="translate(${APPLE_V28B})">${appleV28B()}</g>` +
    pth('M-91 -14 C-86 32 -52 47 0 47 C52 47 86 32 91 -14Z', 'rgba(150,200,228,.5)', 0, 'none') + pth('M-91 -14 q11 -6 22 0 t22 0 t22 0 t22 0 t22 0 t22 0 t22 0 t22 0 L91 -14', 'none', 2.6, '#4b87ab') + pth(bowl.replace('Z', ''), 'none', 5, SEPIA) + pth('M-28 52 L28 52', 'none', 7, SEPIA));
  // ask someone: a question one way, an answer the other
  const bub = (w, flip) => pth(`M${flip * -4} 20 L${flip * -14} 36 L${flip * 12} 22 C${w} 20 ${w + 2} -24 0 -24 C${-w - 2} -24 ${-w} 20 ${flip * -4} 20Z`, '#fffdf4', 2.4, SEPIA);
  t += g(`translate(${CELL_V28B.ask})`, askerV28B(-74, 2, 26, '#d8a274', '#6a4327', '#5f8a86', false) + askerV28B(78, -2, 28, '#a46c45', '#ece6da', '#b5564c', true, true) +
    `<g transform="translate(-42,-44)"><g class="qV28B">${bub(30, 1)}${g('translate(0,1) scale(.42)', askV42('#b03a2c', 0))}</g></g><g transform="translate(38,-44)"><g class="aV28B">${bub(32, -1)}${pth('M-12 -2 L-3 8 L14 -13', 'none', 6, '#62804a')}</g></g>`);
  // and the one the king hasn't got yet
  t += g(`translate(${CELL_V28B.more})`, rct(-84, -58, 168, 112, 'none', 3, '#9c7443', { rx: 12, 'stroke-dasharray': '12 9' }) + `<g class="moreV28B">${g('scale(1.06)', askV42('#d9b47c', 0))}</g>`);
  const label = (k, w) => note(CELL_V28B[k][0], CELL_V28B[k][1] + 84, w, 27, 'middle');
  s += t + label('look', 'look closely') + label('try', 'try it') + label('ask', 'ask someone') + label('more', 'one more way…');
  return `<g data-tap="waysV28B" data-px="300" data-py="270">${rct(30, 90, 540, 380, 'transparent', 0, 'none')}${s}</g>`;
}
// One after the other: the glass hunts over the leaf; the apple and the stone
// go in; the question and the answer; and the empty place wonders.
function waysFrameV28B(svg, t) {
  const $ = q => svg.querySelector(`.${q}V28B`), pop = (a) => keyV17(t, [[a - 300, 1], [a - 120, 0], [a, 0], [a + 180, 1.18], [a + 320, 1]]);
  const gl = keyV17(t, [[0, GLASS_V28B], [350, [-42, 2]], [900, [-16, 12]], [1400, GLASS_V28B]]);
  setV17($('lens'), { at: `translate(${f(gl[0])},${f(gl[1])})`, html: glassV28B(...gl) });
  const a = t < 1300 ? APPLE_V28B : t < 1550 ? [APPLE_V28B[0], APPLE_V28B[1] - 52 * keyV17(t, [[1300, 0], [1550, 1]])] : [APPLE_V28B[0], APPLE_V28B[1] - 52 + 52 * keyV17(t, [[1600, 0], [1850, 1.34], [2100, .84], [2350, 1.1], [2600, 1]])];
  const b = [STONE_V28B[0], STONE_V28B[1] - 102 * keyV17(t, [[1300, 0], [1600, 1], [1800, 1], [2050, .36], [2500, 0]])];
  setV17($('apple'), { at: `translate(${f(a[0])},${f(a[1])})` }); setV17($('stone'), { at: `translate(${f(b[0])},${f(b[1])})` });
  setV17($('q'), { at: `scale(${fineV42(Math.max(.01, pop(2800)))})` }); setV17($('a'), { at: `scale(${fineV42(Math.max(.01, pop(3350)))})` });
  setV17($('more'), { at: `rotate(${f(t > 3800 && t < 4700 ? 16 * Math.sin((t - 3800) / 900 * Math.PI * 3) : 0)})` });
}
const tapWaysV28B = c => playV17(c, 4700, 3500, t => waysFrameV28B(c.svg, t));

const TAPS_V28B = { wellV28B: c => tapAskV28B(c, 'well'), wheatV28B: c => tapAskV28B(c, 'wheat'), wheelV28B: c => tapAskV28B(c, 'wheel'), kingV28B: tapKingV28B, waysV28B: tapWaysV28B };
const NOTE_V28B = 'Tapestry: the young third king stands before his walls, chin on his hand, with his giant owl behind him. A line of people comes to him, winding to and fro over the hills until they are too small to see. The three in front are the biggest, and each holds a trouble: a farmer in a straw hat tips up an empty bucket, a woman holds a sheaf of pale wheat that hangs its head, and a red-bearded carter has a cart wheel with a spoke gone and the rim sprung open. Over the farmer is a speech bubble with a picture of his well and a question mark. The crowned robin is on the wall. Tap any of the three: a bubble shows what they are asking, the king leans over to look, “hmm…”, he looks at his owl, she blinks and slowly shakes her head, and he shakes his, kindly: “I don’t know.” Tap the king or the owl: a question mark comes up over everybody, one after another, all the way to the top of the last hill, “so many questions…”. He sighs, and she puts a wing round him: “Somebody must know.” Beside it, ways to find out: look closely, try it, ask someone, and a fourth place, still empty, with a question mark: one more way… Tap it: the glass hunts over the leaf and finds a ladybird, the stone sinks and the apple floats, and a question gets its answer.';

/* ---------- the corner ---------- */

// page 31: he has woken up, afloat, and doesn't know what to do about all this
// water. He bails with the smallest tin. Tap: out it goes… and in it comes again
Object.assign(CORNER_LIFE, {
  tin28b: { h: 112, says: ['Hmm…', 'It’s still wet.', 'How do you stop it?'], draw: () => {
    const face = o => tnAHead(-8, -68, 21, o), pan = (x, y, rot, wet) => g(`translate(${x},${y}) rotate(${rot})`, tnATin(0, 0, 26) + (wet ? pth('M-10 -7 q5 -3 10 0 t10 0', 'none', 2.4, TNSEA.line) : ''));
    return tnBSea(-9, -61, 54, 8) + tnASway(60, 1780, 2, { r: 4, y: -2, p: [0, 0] }, tnABigTin(-2, 4, 104, 30,
        rdTail('M-24 -32 C-42 -32 -48 -48 -42 -58') + catTorso([-8, -32], [-8, -52], 16, 13, 0) + rdArm([-20, -50], [-36, -44], [-30, -32])) +
        tnATurns(face({ look: [1, .6], tilt: 5, brow: -1 }), [300, face({ look: [1, .9], tilt: 9 })], [760, face({ look: [1, -.5], eyes: 'bright', tilt: -4 })], [1180, face({ look: [1, .9], eyes: 'huge', brow: -1, ears: [-18, 18] })], [1740]) +
        tnATurns(rdArm([3, -50], [24, -44], [38, -34]) + pan(44, -34, 8), [300, rdArm([3, -50], [24, -38], [40, -14]) + pan(46, -12, 24, true)], [760, rdArm([3, -50], [26, -58], [40, -66]) + pan(46, -68, 62)], [1180, rdArm([3, -50], [24, -44], [38, -34]) + pan(44, -34, 8)], [1740])) +
      tnAWhen(760, 460, tnAGo(760, 520, { x: 4, y: 30 }, cbDrop(56, -58, 1.5) + cbDrop(50, -48, 1.1) + cbDrop(60, -44, 1))) +
      tnABeat(0, 1900, 4, { x: 6, y: -2 }, tnBSea(-1)); } } });
