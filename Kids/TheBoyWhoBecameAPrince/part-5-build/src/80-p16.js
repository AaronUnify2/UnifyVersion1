/* =====================================================================
   PAGE 16: the raiders put it right
   “‘First, you must put it right,’ said the king. So the raiders worked all
   spring, until every sack was paid back. They said sorry at every door, and
   the farmers forgave them.”
   - the things they hold, and the people
   - the lane: four doors, one after another, and the field behind them
     getting greener from door to door
   - the page, and what each tap does
   - beside the words: Paying It Back
   (the people are moved by the player in 80-line-puppets.js)
   ===================================================================== */

/* ---------- things to hold ---------- */

// A fur hat held upside down, like a basket; with a loaf in it, or not.
function hatV16(dye, loaf) {
  return (loaf ? g('translate(1,-13) rotate(-8)', loafV16(.92)) : ell(0, -7, 21, 6, TP.walnut[0], 2, TP.ink)) +
    shapeV16('M-22 -8 C-24 16 -10 24 0 23 C12 24 24 14 22 -8 Q0 2 -22 -8Z', dye, 'b', 2.1) +
    shapeV16('M-26 -3 L-25 -13 L-15 -7 L-8 -5 L0 -2 L9 -5 L16 -8 L25 -13 L26 -3 L18 1 L10 -1 L2 5 L-7 0 L-15 3Z', 'oat', 'a', 1.9);
}
// A round loaf with a crust. Its middle at 0,0.
function loafV16(k = 1) {
  return g(`scale(${k})`, shapeV16('M-24 9 C-31 -6 -16 -18 0 -18 C16 -18 31 -6 24 9 Q0 15 -24 9Z', 'tawny1', 'a', 2.2) + inkV16('M-12 -11 L-7 2 M0 -14 L3 2 M12 -11 L14 1', 2.2, TP.oat[0]));
}
// A sack of grain over a shoulder: the neck of it at 0,0.
function backSackV16() { return g('translate(-20,80) rotate(9)', fineV16(tpSack(66, 92, 'oat', false))); }
// A wooden spoon: held at 0,0, its bowl up.
function spoonV16(a = 0) {
  return g(`rotate(${a})`, limbV16('M0 16 L0 -22', 4, 'walnut1') + shapeV16('M-9 -32 C-9 -48 9 -48 9 -32 C9 -20 -9 -20 -9 -32Z', 'walnut1', 'a', 2));
}
// The small girl's shield, which is a pot lid.
function lidV16() {
  return circ(0, 0, 30, fillV16('slate1', 'c'), 2.4, TP.ink) + circ(0, 0, 22, 'none', 1.6, TP.ink) + circ(0, 0, 6, fillV16('walnut', 'a'), 2, TP.ink);
}
// A spade, held by the shaft at 0,0, its blade at the bottom.
function spadeV16(a) {
  return g(`rotate(${a})`, limbV16('M0 -44 L0 50', 4, 'walnut1') + limbV16('M-8 -44 L8 -44', 4, 'walnut1') + shapeV16('M-11 48 L11 48 L10 76 Q0 90 -10 76Z', 'snow1', 'c', 2));
}
// A hoe, the same way.
function hoeV16(a) { return g(`rotate(${a})`, limbV16('M0 -50 L0 70', 4, 'walnut1') + shapeV16('M-4 66 L4 66 L20 84 L16 92 L-4 76Z', 'snow1', 'c', 2)); }
// A handful of seed, flying.
function seedV16() { let s = ''; for (const [x, y] of [[12, 4], [20, 12], [26, 2], [32, 16], [18, 24], [38, 8], [30, 28]]) s += ell(x, y, 2.6, 2, TP.weld[0], 1, TP.ink); return s; }

/* ---------- who is who ---------- */

// The same raiders as on every other page, scrubbed for the occasion (but they
// have missed a bit), and as thin as ever.
const RAIDER_V16 = i => Object.assign({}, i < 5 ? TP_RAIDERS[i] : TP_MORE_Whoop5[i - 5], { mud: true });
const MOTHER_V16 = Object.assign({}, TP_FOLK[3], { kerchief: 'madder', gown: true, hose: 'walnut1', wide: 1.12 });
const GIRL_V16 = { H: 150, headK: 1.34, armK: .8, skin: TP_SKIN[1], hair: 'weld', plait: true, tunic: 'madder1', k: 'b', hose: 'walnut1', gown: true };
const POTMAN_V16 = Object.assign({}, TP_FOLK[1], { cap: null, pot: true });
const GRANNY_V16 = { H: 156, headK: 1.3, armK: .92, skin: TP_SKIN[0], hair: 'snow1', bun: true, nose: 1.5, specs: true, tunic: 'woad', k: 'b', hose: 'walnut', gown: true, trim: 'oat', shawl: 'madder1', wide: 1.1 };
const BOWLCHILD_V16 = { H: 150, headK: 1.34, armK: .8, skin: TP_SKIN[1], hair: 'walnut', tunic: 'madder1', k: 'b', hose: 'walnut' };

const K_V16 = 2.05;             // how big the grown-ups are
const SLOT_V16 = [572, 388, 208]; // where the three stand: first, second and last
const SORRY_V16 = { brow: -1, up: .5, mouth: 'sad', head: 9, look: .5, lookY: .4, bend: 5 };

// Everybody in the picture, and how they stand before the first tap.
function makeCastV16() {
  const hands = { fh: [20, 48], nh: [30, 53] };
  const man = (i, slot, y, o) => ({ sp: RAIDER_V16(i), pose: Object.assign({ x: SLOT_V16[slot], y, k: K_V16 }, SORRY_V16, o) });
  const inside = { face: -1, k: 1.86, y: 652 };
  return {
    lane: { move: moveLaneV16, pose: { p: 0 } },
    tall: man(2, 1, 694, Object.assign({ mid: hatV16('walnut'), head: 4, look: .7 }, hands)),
    sackman: man(0, 2, 699, { load: backSackV16(), fh: [20, 30], farFist: 'open', nh: [15, 15], belt: g('rotate(14)', hatV16('walnut')), head: 3, look: .8 }),
    young: man(3, 0, 707, Object.assign({ mid: hatV16('walnut1'), head: 12, look: .8, lookY: -.7 }, hands)),
    // door one: a mother with her hands on her hips, her small girl with a pot
    // lid and a spoon, and their father with the cooking pot still on his head
    leaf0: { draw: leafDrawV16('woad', 272), pose: { open: 1 } },
    father0: { sp: POTMAN_V16, pose: Object.assign({}, inside, { x: 903, y: 656, k: 1.82, look: .8, up: .6, head: -4 }) },
    mother0: { sp: MOTHER_V16, pose: { x: 816, y: 684, k: K_V16, face: -1, nh: [13, 47], fh: [8, 46], nb: 1, fb: 1, look: .6, lookY: .2, brow: .5, mouth: 'press', head: 3 } },
    girl0: { sp: GIRL_V16, pose: { x: 750, y: 706, k: 1.44, face: -1, nh: [24, 28], hold: g('translate(8,2)', lidV16()), fh: [44, -14], far: spoonV16(14), brow: .7, mouth: 'press', look: .8, lookY: -.5, head: -10 } },
    // door two: a very small grandmother
    leaf1: { draw: leafDrawV16('madder', 272), pose: { open: 0 } },
    granny1: { sp: GRANNY_V16, pose: { show: false, x: 836, y: 682, k: 1.72, face: -1, nh: [12, 42], fh: [8, 44], look: .7, lookY: -.8, head: -24, brow: .5, mouth: 'press' } },
    // door three: the cow's
    leaf2: { draw: leafDrawV16('walnut', 272, 474), pose: { open: 0 } },
    cow2: { draw: cowDrawV16, pose: { show: false, hx: 800, hy: 410, tilt: 0, jaw: 0, look: 0, lookY: 0, eye: 1, ear: 0, grass: true, loaf: 0 } },
    // door four: the small child with the empty bowl, and his mother
    leaf3: { draw: leafDrawV16('sage', 272), pose: { open: 0 } },
    mother3: { sp: Object.assign({}, FAMILY_Sacks5.mother, { shawl: null }), pose: Object.assign({}, inside, { show: false, x: 872, fh: [14, 36], nh: [12, 34], mouth: 'line', look: .5, lookY: .4, head: 6, brow: -.3 }) },
    child3: { sp: BOWLCHILD_V16, pose: { show: false, x: 776, y: 704, k: 1.5, face: -1, fh: [38, 24], nh: [14, 46], mid: '', hold: '', look: .8, lookY: -.5, head: -8, mouth: 'line', brow: -.5, up: .3, fill: 0, spoon: true } },
    bowl3: { draw: bowlDrawV16, pose: { show: false, x: 700, y: 588, k: 2.1, fill: 0, spill: 0 } },
    sack3: { draw: sackDrawV16, pose: { show: false, x: 0, y: 0, k: 2.05, tip: 0, full: 1, pour: 0, t: 0 } },
    // the others, hard at work in the field behind: digging, then sowing, then
    // hoeing, then looking at what has come up
    dig0: { sp: RAIDER_V16(1), pose: digPoseV16(64, 342, .84) },
    sow0: { sp: RAIDER_V16(4), pose: Object.assign(digPoseV16(330, 268, .72, -1)) },
    dig1: { sp: RAIDER_V16(1), pose: sowPoseV16(74, 342, .84) },
    sow1: { sp: RAIDER_V16(4), pose: sowPoseV16(300, 268, .72) },
    dig2: { sp: RAIDER_V16(1), pose: hoePoseV16(64, 342, .84) },
    sow2: { sp: RAIDER_V16(4), pose: hoePoseV16(326, 268, .72, -1) },
    dig3: { sp: RAIDER_V16(1), pose: hoePoseV16(72, 342, .84) },
    sow3: { sp: RAIDER_V16(4), pose: { x: 306, y: 268, k: .72, nh: [22, -52], fh: [8, 46], hold: fineV16(tpFurHatTrain5()), fist: 'open', mouth: 'smile', pink: 1 } }
  };
}
function digPoseV16(x, y, k, face = 1) { return { x, y, k, face, bend: 22, ff: [-16, 0], nf: [22, 0], fh: [24, 32], nh: [36, 62], hold: spadeV16(-22), mouth: 'press', lookY: .8, head: 6 }; }
function hoePoseV16(x, y, k, face = 1) { return { x, y, k, face, bend: 20, ff: [-16, 0], nf: [20, 0], fh: [20, 30], nh: [38, 54], hold: hoeV16(-32), mouth: 'line', lookY: .8, head: 6 }; }
function sowPoseV16(x, y, k, face = 1) { return { x, y, k, face, ff: [-16, 0], nf: [20, 0], fh: [14, 52], mid: '', far: g('translate(10,6)', fineV16(tpSack(40, 40, 'oat', false))), nh: [16, 50], hold: '', mouth: 'line', lookY: .4 }; }

/* ---------- the doors, the cow, the bowl and the sack ---------- */

const DOOR_V16 = { x0: 736, x1: 926, foot: 654 };
// The shape of a door's opening, w wide, from its hinge on the right.
function archV16(top, foot, w) {
  const x1 = DOOR_V16.x1, x0 = x1 - w;
  return `M${f(x1)} ${foot} L${f(x1)} ${top + 26} Q${f((x0 + x1) / 2)} ${top - 20} ${f(x0)} ${top + 26} L${f(x0)} ${foot}Z`;
}
// A plank door that swings in on its hinges: open goes from 0, shut, to 1.
function leafDrawV16(dye, top, foot = DOOR_V16.foot) {
  return q => {
    const w = (DOOR_V16.x1 - DOOR_V16.x0) * (1 - .84 * q.open), x1 = DOOR_V16.x1, at = u => f(x1 - w * u);
    let s = shapeV16(archV16(top, foot, w), dye, 'c', 3.4);
    for (const u of [.2, .4, .6, .8]) s += inkV16(`M${at(u)} ${foot - 2} L${at(u)} ${f(top + 6 + Math.abs(u - .5) * 26)}`, 2);
    for (const y of [top + 62, foot - 46]) s += limbV16(`M${x1 - 2} ${y} L${at(.86)} ${y}`, 7, 'slate');
    return s + circ(x1 - w * .88, (top + foot) / 2 + 20, 7, TP.weld[0], 2.4, TP.ink);
  };
}
// The cow, leaning out over her half door: her head is at hx, hy, and her neck
// goes back into the dark.
function cowDrawV16(q) {
  const { hx, hy } = q, hide = 'tawny', sw = 3.2;
  let s = shapeV16(`M${f(hx + 30)} ${f(hy - 66)} C${f(hx + 90)} ${f(hy - 96)} 900 318 980 300 L980 560 C900 540 ${f(hx + 120)} ${f(hy + 110)} ${f(hx + 50)} ${f(hy + 66)}Z`, hide, 'b', sw);
  s += inkV16(`M${f(hx + 92)} ${f(hy + 66)} q-6 -20 2 -38 M${f(hx + 122)} ${f(hy + 76)} q-8 -20 0 -40`, 2.2, TP.walnut[0]);
  let h = '';
  // the far horn and ear, then the head
  h += shapeV16('M8 -60 C-10 -76 -14 -98 2 -112 C4 -94 14 -80 28 -70Z', 'oat', 'c', 2.8);
  // the lower jaw, which goes round and round when she chews
  h += g(`translate(${f(q.jaw * -3)},${f(q.jaw * 3)}) rotate(${f(-q.jaw * 15)} 20 40)`, shapeV16('M34 40 L-60 36 C-86 38 -92 58 -70 62 C-40 68 6 72 38 58Z', hide, 'a', 2.8) + pth('M-58 40 C-82 42 -84 56 -66 58 L-40 60 L-36 44Z', fillV16('madder1', 'a'), 0, 'none'));
  if (q.loaf > 0) h += g(`translate(-78,${f(34 + q.jaw * 6)}) scale(${f(1.75 * q.loaf)})`, loafV16());
  h += shapeV16('M46 -58 C30 -82 -14 -80 -28 -56 L-88 2 C-114 12 -116 44 -92 50 C-64 58 -30 52 -2 46 L40 56 C64 40 66 -24 46 -58Z', hide, 'a', sw);
  // a white blaze down her face, and a soft pink nose
  h += pth('M4 -70 C-20 -70 -28 -56 -38 -44 L-80 -4 L-64 10 C-40 -10 -14 -36 4 -70Z', fillV16('lime', 'a'), 0, 'none');
  h += shapeV16('M-76 -10 C-104 -2 -124 14 -112 38 C-104 54 -78 54 -62 48 C-50 30 -56 0 -76 -10Z', 'madder1', 'c', 2.8) + ell(-96, 14, 5, 7, TP.ink, 0, 'none', { transform: 'rotate(24 -96 14)' });
  h += inkV16(`M-104 42 Q-82 ${f(50 + q.jaw * 2)} -60 42`, 2.6);
  // a stalk of hay that she has forgotten about
  if (q.grass) h += pth('M-88 46 C-106 58 -122 56 -134 70 M-92 46 C-104 66 -112 70 -114 84', 'none', 6, TP.ink) + pth('M-88 46 C-106 58 -122 56 -134 70 M-92 46 C-104 66 -112 70 -114 84', 'none', 3, TP.weld[0]);
  // the eye, with its lashes
  const open = Math.max(.08, q.eye);
  h += ell(-18, -24, 15, 17 * open, TP.snow[0], 2.6, TP.ink) + circ(-18 + q.look * 7, -24 + q.lookY * 8 * open, 8 * Math.min(1, open + .1), TP.ink, 0, 'none') + circ(-21 + q.look * 7, -28 + q.lookY * 8 * open, 2.4 * Math.min(1, open), TP.snow[0], 0, 'none');
  h += inkV16(`M-34 ${f(-24 - 12 * open)} l-8 -6 M-26 ${f(-26 - 15 * open)} l-4 -9 M-14 ${f(-26 - 16 * open)} l1 -9`, 2.4);
  // the near ear, the near horn, and a fringe
  h += g(`rotate(${f(q.ear)} 34 -44)`, shapeV16('M30 -52 C52 -74 88 -70 100 -52 C86 -34 52 -28 34 -38Z', hide, 'c', 2.8) + pth('M46 -50 C60 -60 78 -58 88 -50 C76 -42 58 -40 46 -44Z', fillV16('madder1', 'a'), 0, 'none'));
  h += shapeV16('M22 -62 C20 -86 32 -104 50 -106 C42 -92 44 -78 46 -62Z', 'oat', 'c', 2.8);
  h += shapeV16('M-16 -58 L-8 -84 L4 -72 L14 -92 L24 -74 L36 -84 L40 -56 L24 -46 L12 -56 L0 -42 L-6 -56Z', 'tawny1', 'b', 2.6);
  return s + g(`translate(${f(hx)},${f(hy)}) rotate(${f(q.tilt)})`, h);
}
// The bowl. fill: 0 empty, 1 full to the brim, more than 1 heaped; spill: how
// much has run over, down to the ground.
function bowlDrawV16(q) {
  let s = '';
  if (q.spill > 0) {
    // running over the side, and the little hill it makes on the ground
    if (q.run) for (const [x, d, l] of [[-19, 2, 36], [-13, 8, 40], [15, 5, 38], [20, 0, 32], [4, 14, 34]]) for (let i = 0; i < 4; i++) { const y = d + i * 11; if (y < l * Math.min(1, q.spill * 1.5)) s += ell(x + (i % 2) * 2, y + 2, 2.3, 3.2, TP.weld[0], 1, TP.ink); }
    const w = 30 * q.spill, h = 13 * q.spill, gy = 57;
    s += shapeV16(`M${f(-w)} ${gy} Q${f(-w * .4)} ${f(gy - h * 1.2)} 0 ${f(gy - h * 1.3)} Q${f(w * .5)} ${f(gy - h)} ${f(w)} ${gy} Q0 ${gy + 4} ${f(-w)} ${gy}Z`, 'weld', 'b', 1.8);
  }
  s += shapeV16('M-24 -4 C-22 22 22 22 24 -4Z', 'walnut1', 'c', 2) + inkV16('M-19 6 Q0 15 19 6', 1.4, TP.walnut[0]);
  s += ell(0, -4, 24, 7, TP.walnut[0], 2, TP.ink);
  if (q.fill > 0) {
    const t = Math.min(1, q.fill), w = 10 + 13 * t, y = -1 - 3 * t, h = 5 * t + Math.max(0, q.fill - 1) * 26;
    s += shapeV16(`M${f(-w)} ${f(y)} Q${f(-w * .45)} ${f(y - h * 1.3)} 0 ${f(y - h * 1.4)} Q${f(w * .5)} ${f(y - h * 1.2)} ${f(w)} ${f(y)} Q0 ${f(y + 6 * t)} ${f(-w)} ${f(y)}Z`, 'weld', 'b', 1.8);
    s += ell(-5, y - h * .5, 1.8, 2.6, TP.weld[1], .8, TP.ink) + ell(5, y - h * .4, 1.8, 2.6, TP.weld[1], .8, TP.ink);
  }
  return s;
}
// The sack once it is off his shoulder: held, tipped over and pouring, and
// stood down. The mouth of it at 0,0; tip 0 is upright, 1 mouth down.
function sackDrawV16(q) {
  let s = '';
  if (q.pour > 0) {
    // the grain coming out: it falls a fixed way down, into the bowl
    for (let i = 0; i < 26; i++) { const u = (i / 26 + q.t) % 1, x = 2 + Math.sin(i * 7.3) * (3 + u * 5) + u * 5, y = u * u * 46 + 2; if (i / 26 < q.pour) s += ell(x, y, 2, 3, TP.weld[i % 3 ? 0 : 1], 1, TP.ink); }
  }
  const a = -8 - q.tip * 90, w = .78 + .22 * q.full;
  return s + g(`rotate(${f(-a)})`, g(`translate(0,88) scale(${f(w)},1)`, fineV16(tpSack(66, 92, 'oat', false))) + ell(0, 8, 12, 4, TP.walnut[0], 2, TP.ink) + shapeV16('M-13 12 C-20 4 -18 -3 -12 -1 C-4 5 4 5 12 -1 C18 -3 20 4 13 12 Q0 17 -13 12Z', 'oat', 'a', 1.9));
}

/* ---------- the lane ---------- */

// One of the four places along the lane, 1200 wide: the field on the left and
// a cottage on the right. back: what is behind the raiders.
function stopV16(i, cast) {
  const dye = ['oat', 'weld1', 'walnut1', 'oat'][i];
  let s = tpHills([[-3, 214], [160, 190], [400, 206], [700, 196], [960, 208], [1203, 214]], 'sage1', 'a', 0, 1610 + i);
  s += fieldV16(i, cast);
  // the blossom tree by the cottage wall
  s += blossomV16(478, 470, 250, i);
  // the wattle fence along the lane
  for (const [a, b] of [[-3, 560], [1150, 1203]]) {
    for (let k = 0; k < 3; k++) s += limbV16(`M${a} ${584 + k * 20} ` + Array.from({ length: Math.ceil((b - a) / 60) }, (_, j) => `Q${a + j * 60 + 30} ${584 + k * 20 + ((j + k) % 2 ? 9 : -9)} ${Math.min(b, a + j * 60 + 60)} ${584 + k * 20}`).join(' '), 7, k % 2 ? 'walnut' : 'walnut1');
    for (let x = a + 30; x < b; x += 60) s += limbV16(`M${x} 648 L${x} 566`, 8, 'walnut1');
  }
  // grass along the edge of the lane, and the beaten earth
  s += pth('M-3 642 H1203 V742 H-3Z', fillV16('oat', 'a'), 0, 'none') + pth(`M-3 642 H1203 V654 ${Array.from({ length: 41 }, (_, k) => `L${1203 - k * 30.15} ${k % 2 ? 664 : 655}`).join(' ')}Z`, tpFill('sage', 'b'), 0, 'none') + tpLine('M-3 642 H1203', 3);
  const r = rng(1620 + i);
  for (let k = 0; k < 14; k++) s += ell(20 + r() * 1160, 684 + r() * 48, 5 + r() * 7, 3 + r() * 2, TP.oat[1], 1.4, TP.inkLight);
  // the cottage
  s += wallV16(i) + `<clipPath id="doorV16${i}"><path d="${archV16(272, DOOR_V16.foot, DOOR_V16.x1 - DOOR_V16.x0)}"/></clipPath>`;
  const door = archV16(272, DOOR_V16.foot, DOOR_V16.x1 - DOOR_V16.x0);
  // through the open door: a dark room with the fire lit
  s += pth(door, fillV16('walnut', 'c'), 0, 'none') + `<g clip-path="url(#doorV16${i})">${i === 2 ? '' : pth('M736 560 H926 V660 H736Z', fillV16('walnut1', 'a'), 0, 'none')}` +
    actorV16('leaf' + i, cast['leaf' + i]) + (i === 0 ? actorV16('father0', cast.father0) : '') + (i === 3 ? actorV16('mother3', cast.mother3) : '') + '</g>';
  s += tpLine(door, 4);
  if (i === 2) {
    // the bottom half of the cow's door stays shut
    const half = `M736 654 V474 H926 V654Z`;
    s += shapeV16(half, 'walnut', 'c', 3.4) + inkV16('M774 652 V478 M812 652 V478 M850 652 V478 M888 652 V478', 2) + limbV16('M748 512 L916 616', 8, 'walnut1') + limbV16('M742 496 H920 M742 632 H920', 9, 'walnut1');
  }
  // the doorstep, and the thatch hanging over it all
  s += shapeV16('M712 652 H950 L958 676 H704Z', 'snow1', 'a', 3) + inkV16('M780 654 L776 674 M874 654 L880 674', 1.8);
  return s + besideV16(i) + thatchV16(i);
}
// What is in front of the raiders at each door: the people who come out of it.
function stopFrontV16(i, cast) {
  const who = [['mother0', 'girl0'], ['granny1'], ['cow2'], ['bowl3', 'child3', 'sack3']][i];
  const s = who.map(n => actorV16(n, cast[n])).join('');
  return i === 2 ? `<clipPath id="stallV16"><path d="M300 180 H922 V640 H300Z"/></clipPath><g clip-path="url(#stallV16)">${s}</g>` : s;
}
// The field on the hillside, and the two who are working in it. It starts as
// bare earth, and from door to door the corn comes up.
function fieldV16(i, cast) {
  let s = pth('M-3 742 L-3 330 Q40 262 120 246 Q340 214 640 232 V742Z', fillV16('walnut1', 'b'), 0, 'none') + tpLine('M-3 330 Q40 262 120 246 Q340 214 640 232', 3);
  const row = (k, x) => 262 + k * 44 + (x - 320) * (x - 320) * .00022 * (1 + k * .1);
  for (let k = 0; k < 8; k++) {
    let d = '';
    for (let x = k < 1 ? 70 : -3; x <= 640; x += 40) d += `${d ? 'L' : 'M'}${x} ${f(row(k, x))} `;
    s += pth(d, 'none', 2.4, TP.walnut[0]);
    if (i === 0) continue;
    // sprouts, then leaves, then tall green corn
    const h = [0, 8, 20, 36][i];
    let up = '';
    for (let x = (k % 2) * 11 + (k < 1 ? 78 : 4); x < 640; x += 22) { const y = row(k, x); up += i === 1 ? `M${x} ${f(y)} v-6 m-4 -3 l4 4 l4 -4 ` : `M${x} ${f(y)} q-2 ${-h * .6} -8 ${-h} M${x} ${f(y)} q0 ${-h * .7} 1 ${-h * 1.15} M${x} ${f(y)} q3 ${-h * .6} 9 ${-h * .9} `; }
    s += pth(up, 'none', i === 1 ? 2.6 : 3.4, TP.sage[0]);
  }
  return s + actorV16('sow' + i, cast['sow' + i]) + actorV16('dig' + i, cast['dig' + i]);
}
// An apple tree in blossom. Foot at x, gy.
function blossomV16(x, gy, h, seed) {
  let s = tpTree(x, gy, h, 'sage', 'b');
  const r = rng(1640 + seed), R = h * .34, cy = gy - h + R;
  for (let k = 0; k < 26; k++) {
    const a = r() * 6.28, d = Math.sqrt(r()) * R * .84, bx = x + Math.cos(a) * d, by = cy + Math.sin(a) * d * .9 - 6;
    s += circ(bx, by, 6.4, k % 3 ? TP.snow[0] : TP.madder[1], 1.5, TP.ink) + circ(bx, by, 1.8, TP.weld[0], 0, 'none');
  }
  return s;
}
function wallV16(i) {
  if (i === 2) {
    // the cow's house: planks
    let s = shapeV16('M548 654 V190 H1166 V654Z', 'walnut1', 'c', 3.6);
    for (let x = 592; x < 1160; x += 46) if (x < 730 || x > 930) s += inkV16(`M${x} 652 V200`, 2);
    return s + limbV16('M556 632 H728 M934 632 H1158 M556 300 H728 M934 300 H1158', 11, 'walnut') + inkV16('M724 654 V290 Q831 232 938 290 V654', 11, TP.ink) + inkV16('M724 654 V290 Q831 232 938 290 V654', 6, TP.walnut[0]);
  }
  const lime = ['lime', 'weld1', '', 'lime'][i];
  let s = shapeV16('M548 654 V190 H1166 V654Z', lime, 'b', 3.6);
  // a footing of stones, and the corner posts
  s += `<clipPath id="footV16${i}"><path d="M549 622 H734 V653 H549Z M928 622 H1165 V653 H928Z"/></clipPath><g clip-path="url(#footV16${i})">${tpStones(549, 1165, 622, 653, 16)}</g>` + tpLine('M548 622 H732 M930 622 H1166', 2.6);
  s += limbV16('M560 620 V200 M1154 620 V200', 13, 'walnut1');
  return s + limbV16(`M727 654 V292 Q831 238 935 292 V654`, 11, 'walnut1');
}
// The thatch: its thick rolled edge and as much of the roof as there is room
// for.
function thatchV16(i) {
  let s = shapeV16('M494 236 Q480 228 492 206 C536 152 566 100 584 30 L1132 30 C1150 100 1180 152 1196 196 L1196 236 Q1010 252 845 240 Q660 252 494 236Z', i === 2 ? 'oat1' : 'weld1', 'c', 4);
  const straw = tpDarker(i === 2 ? TP.oat[1] : TP.weld[1], .35);
  let d = '';
  for (let k = 0; k <= 24; k++) { const a = 604 + k * 21.8, b = 512 + k * 28.4; d += `M${f(a)} 58 Q${f((a * 1.2 + b * .8) / 2)} 140 ${f(b)} ${k % 2 ? 196 : 210} `; }
  s += pth(d, 'none', 2.6, straw) + pth('M492 212 Q660 226 845 214 Q1010 226 1196 206', 'none', 3, straw);
  let ends = '';
  for (let x = 502; x < 1194; x += 12) ends += `M${x} ${x % 24 ? 226 : 222} l-2 14 `;
  return s + pth(ends, 'none', 2.2, straw);
}
// The window, and the things that stand about by each door.
function windowV16(x, y, w, h, frame = 'walnut', glass = 'woad') {
  return shapeV16(`M${x} ${y} H${x + w} V${y + h} H${x}Z`, glass, 'a', 3) + inkV16(`M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}`, 9) + pth(`M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}`, 'none', 4.6, TP[frame.replace('1', '')][frame.endsWith('1') ? 1 : 0]) +
    pth(`M${x} ${y} H${x + w} V${y + h} H${x}Z`, 'none', 11, TP.ink) + pth(`M${x} ${y} H${x + w} V${y + h} H${x}Z`, 'none', 6, TP[frame.replace('1', '')][frame.endsWith('1') ? 1 : 0]) +
    shapeV16(`M${x - 16} ${y + h + 4} H${x + w + 16} L${x + w + 20} ${y + h + 20} H${x - 20}Z`, 'walnut1', 'a', 2.8);
}
function flowerV16(x, y, h, dye) {
  return limbV16(`M${x} ${y} Q${x + 4} ${y - h * .5} ${x} ${y - h}`, 2.4, 'sage') + [0, 72, 144, 216, 288].map(a => ell(x, y - h - 7, 4.6, 7, fillV16(dye, 'a'), 1.6, TP.ink, { transform: `rotate(${a} ${x} ${y - h})` })).join('') + circ(x, y - h, 4, TP.weld[0], 1.4, TP.ink);
}
const sackV16 = (x, y, k) => g(`translate(${x},${y}) scale(${k})`, fineV16(tpSack(50, 60, 'oat')));
function besideV16(i) {
  let s = '';
  if (i === 0) {
    // the loaf, cooling on the sill; the sack that has been paid back
    s += windowV16(1000, 330, 120, 104) + g('translate(1118,434)', fineV16(g('scale(.8)', tpPot()))) + flowerV16(1112, 392, 34, 'madder') + flowerV16(1124, 392, 22, 'weld');
    s += `<g class="sillLoafV16">${g('translate(1016,420) scale(1.5)', loafV16())}</g>`;
    s += sackV16(1066, 700, 2.1) + tpRobin(1066, 533, 1.05, true);
  }
  if (i === 1) {
    // her bees, in a straw hive on a bench, and a great many flowers
    s += windowV16(1000, 322, 120, 100, 'madder');
    for (const [x, h, d] of [[968, 70, 'madder'], [990, 46, 'weld'], [1146, 78, 'madder1'], [1128, 50, 'weld'], [586, 60, 'madder'], [612, 84, 'weld'], [640, 54, 'madder1'], [668, 72, 'madder']]) s += flowerV16(x, 688, h, d);
    s += limbV16('M1012 690 V654 M1108 690 V654', 9, 'walnut') + shapeV16('M992 642 H1128 V656 H992Z', 'walnut1', 'a', 2.8);
    let hive = '';
    for (let k = 1; k < 5; k++) hive += `M${f(1014 + k * k * 1.6)} ${640 - k * 22} Q1060 ${650 - k * 22} ${f(1106 - k * k * 1.6)} ${640 - k * 22} `;
    s += shapeV16('M1012 642 C1004 560 1030 528 1060 526 C1090 528 1116 560 1108 642Z', 'weld', 'a', 3) + pth(hive, 'none', 2.4, tpDarker(TP.weld[0], .4)) + pth('M1048 642 V624 Q1060 612 1072 624 V642Z', TP.walnut[0], 2.4, TP.ink);
    s += tpRobin(1060, 504, 1.05, true);
  }
  if (i === 2) {
    // a pile of hay with a fork in it, and the milking pail and stool
    s += g('translate(1130,690) rotate(6)', limbV16('M0 0 V-262', 6, 'walnut') + pth('M-20 -316 V-286 Q-20 -264 0 -264 Q20 -264 20 -286 V-316 M0 -264 V-316', 'none', 9, TP.ink) + pth('M-20 -316 V-286 Q-20 -264 0 -264 Q20 -264 20 -286 V-316 M0 -264 V-316', 'none', 4.4, TP.slate[1]));
    s += shapeV16('M966 690 C966 590 1020 560 1066 556 C1120 556 1168 610 1164 690Z', 'weld', 'b', 3.2) + inkV16('M990 660 l30 -26 M1016 680 l38 -40 M1050 610 l24 -20 M1076 660 l36 -34 M1100 600 l20 18 M1120 676 l24 -28 M1030 600 l-14 24', 2.6, tpDarker(TP.weld[0], .4));
    s += g('translate(640,690)', fineV16(g('scale(1.5)', tpBucket()))) + tpRobin(1050, 533, 1.05, true);
  }
  if (i === 3) {
    // the two pots that stood empty all winter, with flowers in them now
    s += windowV16(1000, 330, 120, 104, 'sage');
    for (const [x, d, h] of [[1010, 'weld', 70], [1034, 'madder', 92], [1052, 'weld', 62]]) s += flowerV16(x, 600, h, d);
    s += g('translate(1032,696) scale(1.9)', fineV16(tpPot()));
    s += flowerV16(1122, 640, 46, 'madder1') + flowerV16(1138, 640, 30, 'weld') + g('translate(1130,706) scale(1.3)', fineV16(tpPot()));
    s += tpRobin(958, 707, 1.05, true);
  }
  return s;
}
// Slides the whole lane along. p: which door we are at; a door and the next
// one are the only two that are ever in sight.
function moveLaneV16(q, root) {
  for (const el of root.querySelectorAll('.laneV16')) el.setAttribute('transform', `translate(${f(-1200 * q.p)},0)`);
}
function sceneV16(cast) {
  const stops = (fn, kind) => `<g class="laneV16">` + [0, 1, 2, 3].map(i => `<g class="stop${i}V16${i ? ' offV16' : ''}" transform="translate(${i * 1200},0)">${fn(i, cast)}</g>`).join('') + '</g>';
  return stops(stopV16) + ['tall', 'sackman', 'young'].map(n => actorV16(n, cast[n])).join('') + stops(stopFrontV16);
}
function pageV16() {
  let s = tpGround() + tpCloud(210, 112, 150, 'snow') + tpCloud(430, 132, 110, 'snow');
  s += `<g data-tap="doorV16" data-px="560" data-py="250">${rct(0, 58, 1200, 684, 'transparent', 0, 'none')}<clipPath id="sceneV16"><rect x="0" y="58" width="1200" height="684"/></clipPath><g clip-path="url(#sceneV16)"><g class="sceneV16">${sceneV16(castV16(makeCastV16))}</g></g></g>`;
  return s + tpBorder('sheaf', tpSunAt(7));
}

/* ---------- what the taps do ---------- */

const RAIDERS_V16 = ['tall', 'sackman', 'young'];
const addV16 = (m, more) => { for (const n in more) (m[n] = m[n] || []).push(...more[n]); return m; };
// The three of them trot along to the next door. to: where each is to stand.
function trotV16(cast, to, t0, t1) {
  const m = {};
  for (const n in to) m[n] = [[t0, t0 + 160, { walk: 1, bend: 7, head: 2, lookY: 0, eyes: 'open', mouth: 'line', brow: -.3, pink: 0, face: 1, fist: 'fist' }], [t0, t1, { step: Math.round(cast[n].pose.step) + 5, x: to[n] }, 'both'], [t1 - 200, t1, { walk: 0, bend: 3 }]];
  // (whatever his hands were doing at the last door, they go back to his hat)
  m.tall.push([t0, t0, { far: '', mid: hatV16('walnut') }], [t0, t0 + 260, { nh: [30, 53], fh: [20, 48] }]);
  m.young.push([t0, t0 + 260, { nh: [30, 53], fh: [20, 48] }]);
  m.lane = [[t0, t1, { p: Math.round(cast.lane.pose.p) + 1 }]];
  return m;
}
// Two raps on the door with the near hand, the hat in the other one; and then
// both hands back on the hat.
function knockV16(who, t, hat) {
  const near = [74, 4], off = [58, -2];
  return { [who]: [[t - 260, t - 260, { mid: '', fore: g('translate(6,3)', hat) }], [t - 260, t, { nh: near, fh: [22, 50] }], [t + 30, t + 110, { nh: off }], [t + 110, t + 190, { nh: near }],
    [t + 300, t + 520, { nh: [30, 53], fh: [20, 48] }], [t + 520, t + 520, { mid: hat, fore: '' }]] };
}
// Those in the field: two strokes of work, then they stop and look down at
// the lane, and wait, and then they cheer and go back to work.
function fieldWorkV16(cast, i, stop, cheer, end) {
  const m = {};
  for (const [n, late] of [['dig' + i, 0], ['sow' + i, 180]]) {
    const was = Object.assign({}, cast[n].pose), a = [];
    const keep = { bend: was.bend, nh: was.nh, fh: was.fh, head: was.head, face: was.face, lookY: was.lookY, mouth: was.mouth, eyes: was.eyes, brow: was.brow, up: was.up, pink: was.pink };
    for (let t = 150 + late; t < stop - 700; t += 760) {
      if (n === 'dig0' || n === 'sow0') a.push([t, t + 300, { bend: 38, nh: [40, 72], fh: [28, 42] }, 'in'], [t + 380, t + 700, { bend: 10, nh: [38, 44], fh: [26, 14] }, 'out']);
      else if (n === 'sow1' || n === 'dig1') a.push([t, t + 260, { nh: [22, 46], hold: '' }], [t + 260, t + 480, { nh: [62, 10], hold: seedV16() }, 'out'], [t + 560, t + 740, { nh: [16, 50], hold: '' }]);
      else if (n === 'sow3') a.push([t, t + 340, { nh: [40, -44] }], [t + 360, t + 700, { nh: [14, -56] }]);
      else a.push([t, t + 340, { bend: 30, nh: [46, 60], fh: [26, 40] }], [t + 380, t + 700, { bend: 16, nh: [32, 52], fh: [16, 28] }]);
    }
    if (i !== 3 || n !== 'sow3') a.push([stop - 60 + late, stop + 200 + late, Object.assign({}, keep, { bend: 4, head: 8, lookY: .7, face: 1, eyes: 'big', up: .7, mouth: 'o' })]);
    a.push([cheer + late, cheer + 220 + late, { nh: [24, -56], bend: -4, head: -6, mouth: 'grin', eyes: 'glad', pink: 1, hold: '' }, 'out'], [cheer + 260 + late, cheer + 460 + late, { nh: [40, -40] }], [cheer + 480 + late, cheer + 680 + late, { nh: [24, -56] }]);
    a.push([end - 380, end - 60, Object.assign(keep, { hold: was.hold })]);
    m[n] = a;
  }
  return m;
}
const stopV16s = (c, i) => c.pg.querySelectorAll(`.stop${i}V16`);
// Before the lane moves: the next door is put in its place. After: the one
// that has gone by is taken away.
function bringStopV16(c, i, at) { stopV16s(c, i).forEach(el => { el.classList.remove('offV16'); el.setAttribute('transform', `translate(${at * 1200},0)`); }); }
function dropStopV16(c, i) { stopV16s(c, i).forEach(el => el.classList.add('offV16')); }

const DOORS_V16 = [loafDoorV16, hugDoorV16, cowDoorV16, bowlDoorV16, againV16];
function tapDoorV16(c) {
  const pg = c.pg;
  if (pg._busyV16) return;
  pg._busyV16 = true;
  pg._castV16 = pg._castV16 || castV16(makeCastV16);
  c.quickV16 = 1.1;
  const n = pg._doorV16 || 0;
  pg._doorV16 = (n + 1) % DOORS_V16.length;
  DOORS_V16[n](c, pg._castV16, () => { pg._busyV16 = false; });
}
const SORRYUP_V16 = { bend: 16, head: 20, eyes: 'shut', mouth: 'say', brow: -1, up: .6 };
const GLAD_V16 = { eyes: 'glad', mouth: 'grin', brow: -.2, up: .6, pink: 1, head: -4, bend: 0 };

// Door one. The youngest says it, in a very small voice. The mother looks at
// his boots, and then all the way up to his hair. Then she takes the loaf off
// the sill and presses it into his hat.
function loafDoorV16(c, cast, done) {
  const sill = c.pg.querySelector('.sillLoafV16'), m = fieldWorkV16(cast, 0, 1500, 3900, 5600);
  const loaf = g('translate(4,-10)', loafV16(.92));
  addV16(m, {
    young: [[100, 420, SORRYUP_V16], [900, 1250, { eyes: 'open', mouth: 'sad', bend: 7, head: 6, look: .9, lookY: -.8 }],
      [1700, 1800, { x: cast.young.pose.x - 5 }], [1800, 1900, { x: cast.young.pose.x }],
      [3180, 3480, { nh: [42, 42], fh: [32, 40], bend: 2, head: -4, eyes: 'big', up: 1 }], [3680, 3760, { mid: hatV16('walnut1', true), mouth: 'o', lookY: .6, nh: [36, 60], fh: [26, 56], head: 12 }, 'out'], [3760, 3960, { nh: [33, 53], fh: [23, 48] }, 'back'],
      [4250, 4500, Object.assign({}, GLAD_V16, { lookY: 0 })]],
    sackman: [[500, 780, Object.assign({}, SORRYUP_V16, { bend: 11, head: 14 })], [1150, 1400, { eyes: 'open', mouth: 'sad', bend: 5, head: 2, look: .9, lookY: 0 }], [4350, 4600, GLAD_V16]],
    tall: [[700, 980, Object.assign({}, SORRYUP_V16, { bend: 11, head: 14 })], [1300, 1500, { eyes: 'open', mouth: 'sad', bend: 5, head: 2, look: .9, lookY: .2 }], [2100, 2250, { eyes: 'shut' }], [2260, 2300, { eyes: 'open' }], [4450, 4700, GLAD_V16]],
    mother0: [[1250, 1550, { head: 22, lookY: 1, look: .8 }], [1950, 2450, { head: -4, lookY: -.3, up: .4 }],
      // her face changes first
      [2500, 2650, { brow: 0, mouth: 'smile', pink: .8 }],
      [2640, 2760, { face: 1, head: 0, lookY: .3, look: .6 }, 'line'], [2640, 2860, { nh: [82, 20], nb: 1 }], [2880, 2880, { hold: loaf }],
      [2900, 3040, { face: -1 }, 'line'], [2900, 3240, { nh: [24, 30], x: 822, bend: 2 }], [3240, 3640, { x: 790, nh: [74, 50], bend: 13, head: 6, lookY: .3 }, 'in'], [3680, 3680, { hold: '' }],
      [3900, 4300, { x: 816, bend: 0, nh: [13, 47], head: 2, lookY: .1, eyes: 'glad' }]],
    girl0: [[250, 420, { fh: [44, -24] }], [1400, 1700, { head: -16, lookY: -.9 }], [3150, 3400, { head: 6, fh: [30, -2], bend: 8, drop: 4 }],
      [3950, 4250, { head: -8, bend: 0, drop: 0, nh: [14, 58], brow: 0, up: .6, mouth: 'grin', pink: 1, fh: [44, -20] }], [4300, 4450, { fh: [40, -34] }], [4450, 4600, { fh: [46, -14] }], [4600, 4750, { fh: [40, -34] }], [4750, 4950, { fh: [44, -18] }]],
    father0: [[1500, 1800, { head: 4, lookY: .4 }], [2000, 2400, { head: -8, lookY: -.2 }], [3950, 4200, { mouth: 'smile', eyes: 'glad', pink: 1 }]]
  });
  playV16(c, c.pg, cast, m, [
    [250, () => c.pop(520, 268, 'Sorry…', 50)], [620, () => c.pop(190, 250, 'sorry…', 36)], [820, () => c.pop(360, 226, 'sorry…', 36)],
    [1750, () => c.pop(770, 225, 'Hmmm…', 48)],
    [2880, () => sill.classList.add('offV16')],
    [3680, () => c.pop(640, 738, 'flump!', 44)], [4150, () => c.pop(700, 232, 'I forgive you!', 52)]
  ], 5650, done);
}
// Door two. Knock, knock: and there is nobody there. Or is there? She is very
// small, and she has to look a long way up. Then she hugs him.
function hugDoorV16(c, cast, done) {
  bringStopV16(c, 1, 1);
  const m = addV16(trotV16(cast, { tall: SLOT_V16[0] + 14, young: SLOT_V16[1], sackman: SLOT_V16[2] }, 0, 1350), fieldWorkV16(cast, 1, 3000, 4700, 6900));
  const X = SLOT_V16[0] + 14;
  addV16(m, knockV16('tall', 1500, hatV16('walnut')));
  addV16(m, {
    leaf1: [[1850, 2130, { open: 1 }, 'out']],
    granny1: [[1960, 1960, { show: true }], [1960, 2250, { x: 800, y: 692 }],
      [3000, 3250, { head: 14, lookY: .9 }], [3550, 4000, { head: -34, lookY: -1, up: .5 }], [4150, 4300, { brow: -.2, mouth: 'smile', pink: 1 }],
      [4350, 4650, { x: 700, bend: 4, fh: [52, -6], nh: [52, 2], head: -12, eyes: 'shut' }, 'in'], [4700, 4880, { bend: 12, drop: 8 }], [4880, 5160, { bend: -7, drop: 0, fh: [50, -50], nh: [52, -44], mouth: 'grin', eyes: 'glad' }, 'back'],
      [5900, 6200, { bend: 4, fh: [52, -6], nh: [52, 2] }, 'in'], [6350, 6600, { bend: 0, head: -26, eyes: 'open', mouth: 'smile', lookY: -1, x: 712 }]],
    tall: [[2150, 2300, { look: .9, head: 0, lookY: -.3, up: .6, mouth: 'o' }], [2380, 2560, { head: 20, lookY: 1, eyes: 'big', up: 1 }], [2620, 2900, SORRYUP_V16], [3200, 3400, { eyes: 'open', mouth: 'sad', lookY: .9, head: 16, bend: 5 }],
      [4600, 4700, { eyes: 'big', mouth: 'o', up: 1, brow: -.4, bend: 0, head: 0 }, 'out'],
      [4880, 5160, { y: 694 - 86, fh: [44, 30], nh: [66, 22], mid: '', hold: hatV16('walnut'), ff: [-20, 8], nf: [16, 10], fa: 34, na: 30, turn: -5, head: -8 }, 'back'],
      [5160, 5300, { ff: [-2, 8], nf: [28, 2] }], [5300, 5440, { ff: [-26, 4], nf: [4, 10] }], [5440, 5580, { ff: [-2, 8], nf: [28, 2] }], [5580, 5720, { ff: [-20, 6], nf: [12, 8] }],
      [5900, 6200, { y: 694, turn: 0, ff: [-8, 0], nf: [12, 0], fa: 0, na: 0, fh: [-30, 66], nh: [54, 66], head: 12, hold: '', far: hatV16('walnut'), mid: '', fist: 'open' }, 'in'],
      [6250, 6550, Object.assign({}, GLAD_V16, { head: 12 })], [6560, 6660, { nh: [52, 54] }], [6660, 6760, { nh: [54, 68] }]],
    young: [[2350, 2550, { lookY: .9, head: 12, up: .8 }], [2900, 3150, SORRYUP_V16], [3400, 3550, { eyes: 'open', mouth: 'sad', bend: 4, head: 4 }], [4880, 5050, { eyes: 'big', mouth: 'o', lookY: -.9, head: -12, up: 1 }], [5400, 5600, Object.assign({}, GLAD_V16, { head: -8 })]],
    sackman: [[2350, 2550, { lookY: .9, head: 10, up: .8 }], [3000, 3250, Object.assign({}, SORRYUP_V16, { bend: 11, head: 14 })], [3450, 3600, { eyes: 'open', mouth: 'sad', bend: 4, head: 2 }], [4880, 5050, { eyes: 'big', mouth: 'o', lookY: -.9, head: -12, up: 1 }], [5450, 5650, Object.assign({}, GLAD_V16, { head: -8 })]]
  });
  playV16(c, c.pg, cast, m, [
    [1350, () => dropStopV16(c, 0)], [1500, () => c.pop(860, 212, 'knock!', 42)], [1690, () => c.pop(1000, 168, 'knock!', 48)], [2260, () => c.pop(660, 214, '?', 66)],
    [2700, () => c.pop(560, 232, 'Sorry…', 50)], [3000, () => c.pop(300, 250, 'sorry…', 36)],
    [3700, () => c.pop(800, 380, 'Hmm!', 48)], [4980, () => c.pop(640, 148, 'OOF!', 68)], [5150, () => c.pop(820, 400, 'There, there!', 44)], [6150, () => c.pop(560, 250, 'hee hee!', 38)]
  ], 6950, done);
}
// Door three. They all say sorry, beautifully, with their eyes shut. Then they
// open them.
function cowDoorV16(c, cast, done) {
  bringStopV16(c, 2, 2);
  const m = addV16(trotV16(cast, { young: SLOT_V16[0] - 10, tall: SLOT_V16[1] - 16, sackman: SLOT_V16[2] - 10 }, 0, 1350), fieldWorkV16(cast, 2, 3100, 5300, 6950));
  addV16(m, knockV16('young', 1480, hatV16('walnut1', true)));
  const bow = t => [t, t + 260, Object.assign({}, SORRYUP_V16, { bend: 20 })], look = t => [t, t + 160, { eyes: 'big', mouth: 'o', up: 1, bend: 2, head: 0, look: .9, lookY: -.2 }, 'out'];
  addV16(m, {
    young: [bow(2000), look(3080), [4050, 4200, { look: 1, lookY: .4, head: 6 }], [4620, 4760, { bend: -8, head: -6, eyes: 'shut', x: SLOT_V16[0] - 26, nh: [40, 50] }, 'out'], [4700, 4700, { mid: hatV16('walnut1') }], [5050, 5250, { eyes: 'big', bend: 3, head: 18, lookY: 1, x: SLOT_V16[0] - 10, nh: [30, 53] }], [5750, 5950, { head: 0, lookY: -.2 }], [6000, 6200, Object.assign({}, GLAD_V16, { nh: [66, 14], fist: 'open' })]],
    tall: [bow(2180), look(3180), [5500, 5700, GLAD_V16]],
    sackman: [bow(2320), look(3280), [5600, 5800, GLAD_V16]],
    leaf2: [[1950, 2250, { open: 1 }, 'out']],
    cow2: [[2120, 2120, { show: true }], [2120, 2560, { hx: 758, hy: 388, jaw: .2 }, 'out'], [2600, 2800, { jaw: 1 }], [2800, 2960, { jaw: 0, look: -.3 }],
      [3060, 3100, { eye: 1.25, ear: -26 }], [3550, 3900, { lookY: 1, tilt: 6, look: -.8 }], [4000, 4250, { lookY: -.2, tilt: 0 }], [4280, 4340, { eye: .05 }], [4360, 4420, { eye: 1 }],
      [4440, 4640, { hx: 744, hy: 490, tilt: 4, jaw: 1.3, lookY: .8, look: -.8 }], [4640, 4720, { hx: 722, hy: 514, grass: false }, 'in'], [4720, 4720, { loaf: 1 }], [4720, 4780, { jaw: .5 }], [4860, 5150, { hx: 758, hy: 388, tilt: 0, look: 0, lookY: 0, ear: 0 }],
      [5150, 5290, { jaw: 1.1, loaf: .7 }], [5290, 5430, { jaw: .2, loaf: .4 }], [5430, 5570, { jaw: 1.1, loaf: 0 }], [5570, 5700, { jaw: .2 }], [5750, 5900, { jaw: 1.5, tilt: 9, hy: 378, eye: .5 }, 'out'], [6300, 6500, { jaw: 0, tilt: -3, hy: 396, eye: .55 }]]
  });
  playV16(c, c.pg, cast, m, [
    [1350, () => dropStopV16(c, 1)], [1480, () => c.pop(860, 212, 'knock!', 42)], [1670, () => c.pop(1000, 168, 'knock!', 48)],
    [2100, () => c.pop(540, 280, 'Sorry!', 46)], [2280, () => c.pop(370, 216, 'Sorry!', 46)], [2420, () => c.pop(170, 250, 'Sorry!', 46)],
    [3200, () => c.pop(560, 200, '…oh.', 50)], [4700, () => c.pop(700, 738, 'CHOMP!', 66)], [5780, () => c.pop(620, 250, 'Mooooo!', 72)]
  ], 7000, done);
}
// Door four: the smallest child, who had nothing in his bowl all winter.
function bowlDoorV16(c, cast, done) {
  bringStopV16(c, 3, 3);
  const X = 556, K = { nh: [64, 44], fh: [50, 30] };
  const m = addV16(trotV16(cast, { sackman: X, young: 372, tall: 196 }, 0, 1350), fieldWorkV16(cast, 3, 2500, 5200, 7000));
  addV16(m, {
    sackman: [[1240, 1480, { fh: [78, 2], farFist: 'fist' }], [1510, 1590, { fh: [62, -4] }], [1590, 1670, { fh: [78, 2] }], [1780, 2000, { fh: [20, 30], farFist: 'open' }],
      [2350, 2550, { lookY: 1, head: 16, up: 1, mouth: 'line' }], [2600, 2900, Object.assign({}, SORRYUP_V16, { bend: 10 })],
      // down on one knee, so that he is no taller than the child
      [3150, 3550, { drop: 28, ff: [-40, -2], fa: 62, nf: [34, 0], bend: 6, head: 2, eyes: 'open', lookY: .2, look: .9, mouth: 'sad' }],
      [3600, 3600, { load: '', fist: 'fist', farFist: 'fist' }], [3600, 3900, { nh: [62, 16], fh: [44, 34], bend: 12, mouth: 'line', lookY: .6 }], [3950, 4250, { nh: [66, 6], fh: [52, 14] }],
      [5000, 5200, { mouth: 'o', up: 1, eyes: 'big' }], [5300, 5600, { nh: [44, 60], fh: [34, 62], bend: 8, mouth: 'line' }],
      [5700, 5900, { eyes: 'open', lookY: .1, nh: [50, 36], fist: 'open', mouth: 'o' }], [6220, 6220, { hold: spoonV16(-16), fist: 'fist' }], [6240, 6550, Object.assign({}, GLAD_V16, { nh: [42, 14], bend: 2, head: 0 })]],
    young: [[2400, 2600, { lookY: .8, head: 8 }], [2800, 3050, SORRYUP_V16], [3500, 3700, { eyes: 'open', mouth: 'line', bend: 4, head: 6 }], [5000, 5200, { eyes: 'big', mouth: 'o' }], [6300, 6500, GLAD_V16]],
    tall: [[2400, 2600, { lookY: .8, head: 8 }], [2900, 3150, SORRYUP_V16], [3600, 3800, { eyes: 'open', mouth: 'line', bend: 4, head: 6 }], [6400, 6600, GLAD_V16]],
    leaf3: [[1900, 2180, { open: 1 }, 'out']],
    mother3: [[2040, 2040, { show: true }], [5200, 5500, { mouth: 'smile', eyes: 'glad', pink: 1, nh: [6, 20], fh: [4, 24] }]],
    child3: [[2040, 2040, { show: true, far: '', hold: spoonV16(14) }], [4150, 4400, { lookY: .6, eyes: 'big', head: 4, up: 1 }], [4700, 4800, { mouth: 'o' }], [5250, 5500, { mouth: 'grin', pink: 1, head: -6, lookY: -.3 }],
      [5600, 6150, { nh: [56, -14], head: -10, eyes: 'glad' }], [6220, 6220, { hold: '', fist: 'open' }], [6300, 6600, { nh: [30, 34] }]],
    bowl3: [[2040, 2040, { show: true }], [4300, 4800, { fill: 1 }, 'line'], [4800, 5250, { fill: 1.55, spill: .55, run: true }, 'line'], [5250, 5450, { spill: 1 }], [5400, 5400, { run: false }]],
    // (its place is worked out from his two hands: see sackAtV16)
    sack3: [[3600, 3600, { show: true, x: 507, y: 452, tip: -.02 }], [3600, 3900, { x: 660, y: 486, tip: .1 }, 'both'], [3950, 4250, { x: 690, y: 512, tip: 1 }], [4250, 4300, { pour: 1 }], [4250, 5300, { t: 5, full: .2 }, 'line'], [5250, 5300, { pour: 0 }], [5350, 5650, { tip: 0, x: 640, y: 560 }], [5650, 5800, { x: 628, y: 534 }, 'in']]
  });
  playV16(c, c.pg, cast, m, [
    [1350, () => dropStopV16(c, 2)], [1480, () => c.pop(860, 212, 'knock!', 42)], [1670, () => c.pop(1000, 168, 'knock!', 48)],
    [2700, () => c.pop(600, 236, 'Sorry…', 50)], [4350, () => c.pop(610, 318, 'trrrrrrr…', 46)], [5050, () => c.pop(1046, 300, 'Oh!', 68)], [6250, () => c.pop(620, 268, 'For you!', 54)]
  ], 7000, done);
}
// And round to the first door again: everything just as it was.
function againV16(c, cast, done) {
  bringStopV16(c, 0, 4);
  const fresh = castV16(makeCastV16), m = trotV16(cast, { young: SLOT_V16[0], tall: SLOT_V16[1], sackman: SLOT_V16[2] }, 250, 1650);
  // (the first door is shut, and nobody is there yet; the loaf is on the sill)
  for (const n of ['mother0', 'girl0', 'father0', 'leaf0']) cast[n].pose = Object.assign({}, fresh[n].pose, n === 'leaf0' ? { open: 0 } : { show: false });
  c.pg.querySelector('.sillLoafV16').classList.remove('offV16');
  for (const n of ['mother0', 'girl0', 'father0', 'leaf0']) c.pg.querySelector('.cast-' + n).innerHTML = drawnV16(cast[n]);
  const man = n => { const p = fresh[n].pose; return { bend: p.bend, head: p.head, look: p.look, lookY: p.lookY, brow: p.brow, up: p.up, mouth: p.mouth }; };
  addV16(m, {
    sackman: [[0, 240, { drop: 0, ff: [-8, 0], nf: [12, 0], fa: 0, fist: 'fist', eyes: 'open' }], [0, 0, { hold: '', load: backSackV16(), farFist: 'open' }], [0, 240, { nh: [15, 15], fh: [20, 30] }], [2000, 2250, man('sackman')]],
    sack3: [[0, 0, { show: false }]],
    young: [[2060, 2300, man('young')]],
    tall: [[2000, 2250, man('tall')]],
    child3: [[0, 250, { fist: 'open', nh: [34, -36] }], [260, 460, { nh: [48, -26] }], [460, 660, { nh: [34, -36] }], [660, 860, { nh: [48, -26] }]],
    leaf0: [[2100, 2380, { open: 1 }, 'out']],
    father0: [[2240, 2240, { show: true }]],
    mother0: [[2240, 2240, { show: true, y: 674, k: 1.95 }], [2240, 2450, { y: 684, k: K_V16 }]],
    girl0: [[2260, 2260, { show: true, x: 790, k: 1.38 }], [2260, 2560, { x: 750, k: 1.44 }]]
  });
  addV16(m, knockV16('young', 1780, hatV16('walnut1')));
  playV16(c, c.pg, cast, m, [[1780, () => c.pop(860, 212, 'knock!', 42)], [1970, () => c.pop(1000, 168, 'knock!', 48)]], 2650, () => {
    // drawn again from the beginning, so that nothing can be left over
    c.pg._castV16 = null;
    c.pg.querySelector('.sceneV16').innerHTML = sceneV16(castV16(makeCastV16));
    done();
  });
}
const TAPS_V16 = { doorV16: tapDoorV16 };

/* ---------- beside the words: Paying It Back ---------- */

// A pair of scales. On one side are the sacks that were taken; on the other,
// one sun for each day of work. It takes six days to make it level. As first
// drawn it is half way: three days done. Each tap adds one more.
const DAYS_V16 = 6;
function sunV16(x, y, n) {
  let s = '';
  for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; s += ln(x + Math.cos(a) * 18, y + Math.sin(a) * 18, x + Math.cos(a) * 23, y + Math.sin(a) * 23, '#a8741c', 3); }
  return s + circ(x, y, 18, '#f0c246', 2, SEPIA) + `<text x="${x}" y="${y + 8.5}" font-family="Georgia,'Palatino Linotype',serif" font-size="25" font-weight="bold" fill="${SEPIA}" text-anchor="middle">${n}</text>`;
}
// n: how many days are in the pan; down: how far the left side hangs down, in
// degrees; fall: how high above its place the newest day still is.
function scalesV16(q) {
  const px = 300, py = 142, L = 158, hang = 138, a = q.down * Math.PI / 180;
  const at = m => [px + m * L * Math.cos(a), py - m * L * Math.sin(a)];
  const pan = ([x, y], inner) => pth(`M${f(x)} ${f(y + 6)} L${f(x - 76)} ${f(y + hang)} M${f(x)} ${f(y + 6)} L${f(x + 76)} ${f(y + hang)} M${f(x)} ${f(y + 6)} V${f(y + hang)}`, 'none', 1.8, SEPIA) + g(`translate(${f(x)},${f(y + hang)})`, inner +
    pth('M-84 -2 Q0 50 84 -2Z', '#c9b48a', 2.2, SEPIA) + hatchFill('M0 0 L84 -2 Q44 32 0 24Z', 'hatch', .5) + ln(-88, -2, 88, -2, SEPIA, 4));
  let sacks = '', suns = '';
  for (const x of [-46, 46, 0]) sacks += g(`translate(${x},-3)`, grainSack(50, 66));
  // (the days still to come are only there in dots)
  for (let i = q.n; i < DAYS_V16; i++) suns += circ([-44, 0, 44][i % 3], -24 - Math.floor(i / 3) * 43, 18, 'none', 1.8, SEPIA, { 'stroke-dasharray': '4 5', opacity: .55 });
  for (let i = 0; i < q.n; i++) suns += sunV16([-44, 0, 44][i % 3], -24 - Math.floor(i / 3) * 43 - (i === q.n - 1 ? q.fall : 0), i + 1);
  let s = pth(`M${px - 62} 448 L${px + 62} 448 L${px + 44} 428 L${px - 44} 428Z`, '#d9b47c', 2.2, SEPIA) + rct(px - 8, py, 16, 286, '#b0844f', 2.2, SEPIA) + hatchFill(`M${px} ${py} h8 v286 h-8Z`, 'hatch', .5);
  s += pan(at(-1), sacks) + pan(at(1), suns);
  const [lx, ly] = at(-1), [rx, ry] = at(1);
  s += ln(lx, ly, rx, ry, SEPIA, 15) + ln(lx, ly, rx, ry, '#8a6038', 10.6) + circ(lx, ly, 6, '#6d777e', 1.6, SEPIA) + circ(rx, ry, 6, '#6d777e', 1.6, SEPIA) + circ(px, py, 9, GOLD, 1.8, SEPIA);
  return s;
}
const payPoseV16 = n => ({ n, fall: 0, down: (DAYS_V16 - n) * 3.3 });
function vigV16() {
  const level = 142 + 138;
  let s = vigSheet('Paying It Back', 5116, 32);
  s += `<g data-tap="payV16" data-px="450" data-py="200">${rct(30, 90, 540, 370, 'transparent', 0, 'none')}`;
  // the line that says where both the pans have to get to
  s += ln(44, level, 556, level, '#9e2b2f', 3, { 'stroke-dasharray': '10 8' });
  s += actorV16('payV16', { draw: scalesV16, pose: payPoseV16(DAYS_V16 / 2) });
  s += note(262, level - 10, 'level', 25, 'middle').replace(`fill="${SEPIA}"`, 'fill="#9e2b2f"');
  return s + note(138, 412, 'sacks taken', 27, 'middle') + note(462, 412, 'days of work', 27, 'middle') + '</g>';
}
// One tap, one more day. At six days the scales are level, and it is paid. The
// next tap takes the days away, to start again from none.
function tapPayV16(c) {
  const pg = c.pg;
  if (pg._payBusyV16) return;
  pg._payBusyV16 = true;
  const n = pg._daysV16 === undefined ? DAYS_V16 / 2 : pg._daysV16, next = n === DAYS_V16 ? 0 : n + 1, now = payPoseV16(next);
  pg._daysV16 = next;
  const cast = { payV16: { draw: scalesV16, pose: payPoseV16(n) } }, done = () => { pg._payBusyV16 = false; };
  if (!next) return playV16(c, pg, cast, { payV16: [[0, 380, { down: now.down }, 'in'], [0, 0, { n: 0 }]] }, [], 420, done);
  const cues = [];
  if (next === DAYS_V16) cues.push([700, () => { c.pop(300, 376, 'All paid back!', 52); c.sparks(300, 140, 18, ['#f0c246', '#9e2b2f', '#fff3cf'], 190); }]);
  playV16(c, pg, cast, { payV16: [[0, 0, { n: next, fall: 190 }], [0, 340, { fall: 0 }, 'in'], [340, 900, { down: now.down }, 'back']] }, cues, 920, done);
}
TAPS_V16.payV16 = tapPayV16;
