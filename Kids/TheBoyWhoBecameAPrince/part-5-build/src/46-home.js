/* =====================================================================
   PART FIVE: HOME WITH THE BOOKS, AND THE TOWER (pages 34 and 35)
   The third king sails home with all his ship can carry, mostly books;
   then he builds the tall tower, fills it with them and reads every one.
   ===================================================================== */

// The third king, older: the same blue and the same crown, with a long
// grey beard and little spectacles.
const TP_KING3_OLD = Object.assign({}, TP_KING3, { hair: 'snow1', beard: 'long', specs: true });
// A mason: a leather apron, a little white cap and his sleeves rolled up.
const TP_MASON = { H: 192, skin: TP_SKIN[1], hair: 'walnut', beard: 'short', tunic: 'oat1', k: 'a', hose: 'walnut1', apron: 'walnut1', cap: 'snow1', sleeves: 'rolled' };

/* ---------- books, crates and animals ---------- */

// The colours of the books' covers.
const P5_BOOK_DYES = ['madder', 'woad', 'sage', 'weld', 'walnut1', 'madder1', 'woad1', 'sage1'];
// A book lying flat, its spine towards us, w long and h thick, with its
// bottom-left corner at (x, y). Gold bands across the spine near each end.
function tpBookFlat(x, y, w, h, dye) {
  return tpShape(`M${f(x)} ${f(y)} L${f(x)} ${f(y - h)} L${f(x + w)} ${f(y - h)} L${f(x + w)} ${f(y)}Z`, dye, 'c', 2.2) +
    pth(`M${f(x + w * .14)} ${f(y - h + 2.5)} L${f(x + w * .14)} ${f(y - 2.5)} M${f(x + w * .86)} ${f(y - h + 2.5)} L${f(x + w * .86)} ${f(y - 2.5)}`, 'none', 2.2, TP.weld[1]);
}
// A book standing up, its spine towards us: w wide and h tall, its foot
// at (x, y) on the left.
function tpBookUp(x, y, w, h, dye) {
  return tpShape(`M${f(x)} ${f(y)} L${f(x)} ${f(y - h)} L${f(x + w)} ${f(y - h)} L${f(x + w)} ${f(y)}Z`, dye, 'c', 2) +
    pth(`M${f(x + 2)} ${f(y - h * .2)} L${f(x + w - 2)} ${f(y - h * .2)} M${f(x + 2)} ${f(y - h * .8)} L${f(x + w - 2)} ${f(y - h * .8)}`, 'none', 2, TP.weld[1]);
}
// A pile of n books lying flat, each a little askew, centred on x with
// its foot at gy, about w long.
function tpBookPile(x, gy, n, seed, w = 56) {
  const r = rng(seed);
  let s = '', y = gy;
  for (let i = 0; i < n; i++) {
    const bw = w * (.78 + r() * .3), h = 9 + r() * 6, dx = (r() - .5) * 10;
    s += tpBookFlat(x - bw / 2 + dx, y, bw, h, P5_BOOK_DYES[Math.floor(r() * P5_BOOK_DYES.length)]);
    y -= h;
  }
  return s;
}
// How tall tpBookPile(…, n, seed) is: the same books, added up.
function tpBookPileH(n, seed) {
  const r = rng(seed);
  let h = 0;
  for (let i = 0; i < n; i++) { r(); h += 9 + r() * 6; r(); r(); }
  return h;
}
// A row of books standing on a shelf, from x0 to x1 with their feet at y,
// up to h tall, one leaning at the end.
function tpBookRow(x0, x1, y, h, seed) {
  const r = rng(seed);
  let s = '', x = x0;
  while (x < x1 - 8) {
    const w = Math.min(7 + r() * 6, x1 - x), hh = h * (.7 + r() * .3);
    s += tpBookUp(x, y, w, hh, P5_BOOK_DYES[Math.floor(r() * P5_BOOK_DYES.length)]);
    x += w;
  }
  return s;
}
// A book held open, its pages towards us: the spine at (0,0) and the
// pages spreading up from it, w wide. dye: its cover, showing round the
// edges.
function tpBookOpen(w = 46, dye = 'madder') {
  const h = w * .64;
  let s = tpShape(`M${f(-w / 2 - 3)} ${f(-h * .1)} L${f(-w / 2 - 3)} ${f(-h - 2)} L${f(w / 2 + 3)} ${f(-h - 2)} L${f(w / 2 + 3)} ${f(-h * .1)} L0 2Z`, dye, 'c', 2.2);
  s += tpShape(`M0 0 C${f(-w * .18)} ${f(-h * .14)} ${f(-w * .36)} ${f(-h * .14)} ${f(-w / 2)} ${f(-h * .06)} L${f(-w / 2)} ${f(-h * .92)} C${f(-w * .36)} ${f(-h * 1.02)} ${f(-w * .18)} ${f(-h * 1.0)} 0 ${f(-h * .86)} C${f(w * .18)} ${f(-h * 1.0)} ${f(w * .36)} ${f(-h * 1.02)} ${f(w / 2)} ${f(-h * .92)} L${f(w / 2)} ${f(-h * .06)} C${f(w * .36)} ${f(-h * .14)} ${f(w * .18)} ${f(-h * .14)} 0 0Z`, 'snow', 'a', 2.2);
  s += pth(`M0 0 L0 ${f(-h * .86)}`, 'none', 1.6, TP.ink);
  // the lines of writing on each page
  let lines = '';
  for (let i = 0; i < 4; i++) {
    const y = -h * (.72 - i * .16);
    lines += `M${f(-w * .42)} ${f(y)} L${f(-w * .08)} ${f(y + 1)} M${f(w * .08)} ${f(y + 1)} L${f(w * .42)} ${f(y)}`;
  }
  return s + pth(lines, 'none', 1.6, TP.inkLight);
}
// A wooden crate, w wide and h tall, its foot centred at (0,0): planks
// across, and a post at each corner. o.books: open at the top, full of
// books standing up; o.slats: gaps between upright slats, for an animal
// inside (drawn first, by the page).
function tpCrate(w, h, o = {}) {
  let s = '';
  if (o.books) {
    const r = rng(o.books);
    let x = -w / 2 + 6;
    while (x < w / 2 - 12) {
      const bw = 8 + r() * 5, bh = 14 + r() * 12;
      s += tpBookUp(x, -h + 8, bw, bh, P5_BOOK_DYES[Math.floor(r() * P5_BOOK_DYES.length)]);
      x += bw;
    }
  }
  if (o.slats) {
    // a frame of rails top and bottom, with upright slats and gaps
    s += tpShape(`M${-w / 2} ${-h} L${w / 2} ${-h} L${w / 2} ${-h + 9} L${-w / 2} ${-h + 9}Z M${-w / 2} -9 L${w / 2} -9 L${w / 2} 0 L${-w / 2} 0Z`, 'walnut1', 'a', 2.4);
    for (let x = -w / 2; x < w / 2 - 2; x += w / 5) s += tpShape(`M${f(x)} ${-h} L${f(x + 7)} ${-h} L${f(x + 7)} 0 L${f(x)} 0Z`, 'walnut1', 'c', 2.2);
    s += tpShape(`M${w / 2 - 7} ${-h} L${w / 2} ${-h} L${w / 2} 0 L${w / 2 - 7} 0Z`, 'walnut1', 'c', 2.2);
    return s;
  }
  s += tpShape(`M${-w / 2} 0 L${-w / 2} ${-h} L${w / 2} ${-h} L${w / 2} 0Z`, o.dye || 'walnut1', 'a', 2.6);
  for (let k = 1; k < 3; k++) s += tpLine(`M${-w / 2} ${f(-h * k / 3)} L${w / 2} ${f(-h * k / 3)}`, 1.8);
  s += tpLine(`M${-w / 2 + 6} 0 L${-w / 2 + 6} ${-h} M${w / 2 - 6} 0 L${w / 2 - 6} ${-h}`, 1.8);
  return s;
}
// A goat's head and neck, facing right, looking out of a crate; the foot
// of its neck at (0,0). Little horns, a long ear and a beard.
function tpGoatHead() {
  let s = tpShape('M-14 4 C-14 -18 -8 -32 0 -40 L16 -34 C12 -22 12 -8 14 4Z', 'snow', 'b', 2.6);
  s += tpShape('M4 -50 C0 -64 -12 -70 -22 -64 C-12 -64 -6 -58 -4 -46Z', 'walnut1', 'c', 2.2);
  s += tpShape('M-2 -44 C2 -56 22 -60 32 -52 L44 -40 C48 -34 44 -28 38 -28 C28 -28 14 -30 6 -34 C-4 -36 -6 -40 -2 -44Z', 'snow', 'a', 2.6);
  s += tpShape('M2 -46 L-16 -42 L-2 -38Z', 'snow1', 'c', 2);
  s += tpShape('M30 -30 L33 -14 L24 -28Z', 'snow1', 'c', 2);
  s += circ(18, -47, 2.6, TP.ink, 0, 'none') + pth('M14 -50 L22 -51', 'none', 1.8, TP.ink);
  return s + pth('M40 -33 Q37 -31 34 -32', 'none', 1.8, TP.ink);
}
// A goose's neck and head, facing right, the foot of its neck at (0,0).
function tpGooseHead() {
  let s = tpShape('M-10 4 C-10 -14 -2 -26 -2 -40 C-2 -52 16 -56 20 -44 C22 -36 8 -32 8 -20 C8 -10 10 -2 12 4Z', 'snow', 'a', 2.6);
  s += pth('M19 -48 L32 -44 L20 -40Z', TP.weld[0], 2, TP.ink) + circ(10, -47, 2.2, TP.ink, 0, 'none');
  return s;
}
// A donkey's head and neck, facing right, the foot of its neck at (0,0):
// long ears, a dark mane and a pale nose.
function tpDonkeyHead() {
  let s = tpShape('M-4 -50 L-14 -86 L-2 -60Z', 'slate', 'c', 2.4) + tpShape('M4 -54 L4 -92 L12 -58Z', 'slate', 'c', 2.4);
  s += tpShape('M-20 8 C-20 -16 -12 -36 -2 -50 L16 -44 C10 -26 10 -8 14 8Z', 'slate1', 'a', 2.6);
  s += tpShape('M-4 -50 C-12 -40 -18 -24 -20 -4 L-26 -8 C-24 -28 -16 -42 -8 -54Z', 'walnut', 'c', 2);
  s += tpShape('M-6 -46 C-4 -60 14 -64 26 -56 C40 -46 50 -34 50 -26 C50 -18 42 -14 34 -16 C22 -18 10 -26 0 -34 C-6 -38 -8 -42 -6 -46Z', 'slate1', 'b', 2.6);
  s += tpShape('M34 -40 C44 -38 50 -32 50 -26 C50 -18 42 -14 34 -16 C30 -22 30 -34 34 -40Z', 'oat', 'c', 2.2);
  return s + circ(16, -50, 2.8, TP.ink, 0, 'none') + circ(44, -26, 1.8, TP.ink, 0, 'none') + pth('M36 -18 Q40 -20 44 -18', 'none', 1.8, TP.ink);
}
// The whole donkey, facing right, its feet at (0,0).
function tpDonkey() {
  let s = '';
  for (const [x0, x1] of [[-40, -46], [26, 30]]) s += tpLimb(`M${x0} -60 L${x1} -6`, 9, 'slate', 'c') + tpShape(`M${x1 - 7} -8 L${x1 + 7} -8 L${x1 + 8} 0 L${x1 - 8} 0Z`, 'walnut', 'c', 2);
  s += tpLimb('M-54 -84 C-66 -70 -68 -54 -64 -40', 4, 'slate') + tpShape('M-68 -44 L-60 -44 L-62 -28 L-70 -30Z', 'walnut', 'c', 2);
  s += tpShape('M-60 -60 C-66 -84 -54 -100 -30 -100 L30 -100 C48 -100 58 -86 56 -66 C54 -50 40 -46 20 -46 L-34 -46 C-50 -46 -58 -50 -60 -60Z', 'slate1', 'a', 3);
  for (const [x0, x1] of [[-32, -26], [36, 42]]) s += tpLimb(`M${x0} -56 L${x1} -6`, 9, 'slate1', 'c') + tpShape(`M${x1 - 7} -8 L${x1 + 7} -8 L${x1 + 8} 0 L${x1 - 8} 0Z`, 'walnut', 'c', 2);
  s += tpLine('M-20 -100 L-22 -76', 1.8);
  return s + g('translate(44,-90)', tpDonkeyHead());
}
// A little two-wheeled cart piled with crates of books, its shafts
// reaching forward to the left, to the donkey. The foot of its wheel at
// (x, gy).
function tpCart(x, gy) {
  let s = tpLimb(`M${x - 50} ${gy - 52} L${x - 150} ${gy - 58}`, 6, 'walnut');
  s += g(`translate(${x - 28},${gy - 62})`, tpCrate(50, 40, { dye: 'walnut' })) + g(`translate(${x + 26},${gy - 62})`, tpCrate(50, 40, {})) + g(`translate(${x - 2},${gy - 102})`, tpCrate(50, 36, { books: 1902 }));
  s += tpShape(`M${x - 68} ${gy - 64} L${x + 66} ${gy - 64} L${x + 62} ${gy - 48} L${x - 64} ${gy - 48}Z`, 'walnut1', 'a', 3);
  // the wheel, its spokes and its hub
  let spokes = '';
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3;
    spokes += `M${f(x)} ${gy - 30} L${f(x + Math.cos(a) * 26)} ${f(gy - 30 + Math.sin(a) * 26)}`;
  }
  s += tpLimb(spokes, 3, 'walnut1');
  s += circ(x, gy - 30, 30, 'none', 10, TP.ink) + circ(x, gy - 30, 30, 'none', 5, TP.walnut[0]) + circ(x, gy - 30, 7, TP.walnut[0], 2.4, TP.ink);
  return s;
}

/* ---------- page 34 ---------- */

// Home again. The great ship lies in the harbour by the quay, its sail
// rolled up, so low in the water with all it carries that the waves
// nearly reach the rail. Crates are piled high on deck, a donkey peers
// over the side, and the sailors hand crates of books down the
// gangplank. On the quay the king, home at last, has his arms full of
// books; beside him are sacks of new seeds and crates with a goat and a
// goose peering out, and people line the shore to see. Tap the anchor:
// down it goes, SPLOOSH, a startled fish leaps out of the way, and the
// ship stops with a bump. Tap the animals: the goat bleats and the goose
// honks.
function p5Page18() {
  let s = tpGround();
  s += tpCloud(250, 132, 150, 'snow') + tpCloud(640, 104, 120, 'snow') + tpCloud(1070, 144, 130, 'snow');
  for (const [x, y, w] of [[440, 170, 18], [476, 192, 14], [880, 210, 16], [1160, 250, 14]]) s += tpLine(`M${x - w} ${y} Q${x - w / 2} ${y - w * .7} ${x} ${y} Q${x + w / 2} ${y - w * .7} ${x + w} ${y}`, 2.6);
  // the far hills, down to the sea
  s += tpAt(170, 226, tpLion({ pose: 'head' }), 1, .68);
  s += tpHills([[-20, 300], [150, 264], [330, 294], [470, 326], [580, 352]], 'sage1', 'a', 5, 1801);
  // the sea, out to the edge of the world; the coast curls round to the
  // quay
  const coast = [[552, 350], [556, 420], [564, 490], [576, 552], [588, 600], [600, 628]];
  const sea = `M552 350 L1200 350 L1200 742 L600 742 L600 628 ${smooth(coast.slice().reverse()).replace(/^M[^C]*/, '')}Z`;
  s += pth(sea, tpFill('woad', 'c'), 0, 'none') + `<clipPath id="p5c18sea"><path d="${sea}"/></clipPath>` + g('', p5Ripples(540, 1200, 360, 640, 1802), { 'clip-path': 'url(#p5c18sea)' });
  s += tpLine('M552 350 L1200 350', 3) + tpLine(smooth(coast), 3.4);
  s += tpShape('M1090 346 L1130 346 L1124 354 L1096 354Z', 'walnut', 'c', 2) + tpShape('M1110 344 L1110 320 L1126 340Z', 'snow', 'a', 2);
  // the green bank above the quay, the cottages on it, and people waving
  // from the shore
  const bank = `M-20 742 L-20 456 C80 440 220 438 330 452 C420 464 500 492 548 528 C566 548 584 590 600 628 L600 742Z`;
  s += tpShape(bank, 'sage', 'b', 3.6);
  s += tpCottage(70, 486, { k: .44, smoke: true }) + tpCottage(470, 520, { k: .4, flip: true });
  s += tpTree(170, 480, 96, 'sage1', 'b');
  const shore = [[244, 532, TP_FOLK[3], 'wave'], [290, 530, TP_FOLK[0], 'wave2'], [332, 534, TP_CHILD, 'lift'], [372, 538, TP_FOLK[4], 'wave']];
  for (const [x, y, sp, arms] of shore) s += tpAt(x, y, tpPerson(sp, { arms, mouth: 'smile' }), 1, .36);

  // the ship, so full it sits low in the water. The lookout waves from
  // the top of the mast, the old sailor stands at the bow, and a sailor on
  // the stern castle hands a crate down to the gangplank. Crates are piled
  // high in the waist, and a donkey peers over the side.
  const SX = 880, SY = 680, SK = .78, WY = 648;
  const sailors = TP_SAILORS;
  const look = tpAt(P5S.mast - 18, P5S.nest + 26, tpPerson(sailors[2], { arms: 'wave', mouth: 'smile' }), 1, .4);
  const ship = p5Ship({ id: 'p5c18ship', sail: 'furled', noAnchor: true, lookout: look });
  let crew = '';
  // the donkey, standing in the waist, its head over the rail
  crew += tpAt(-62, -92, tpDonkeyHead(), -1, 1.05);
  // the crates piled high in the waist, four high in the middle, the top
  // ones open and full of books; and more crates and sacks on the
  // forecastle
  const crates = [[18, -60, 60, 50, {}], [80, -60, 60, 50, { dye: 'walnut' }], [142, -60, 60, 50, {}],
    [-46, -76, 50, 40, { dye: 'walnut' }], [48, -110, 60, 48, { dye: 'walnut' }], [110, -110, 60, 48, {}],
    [20, -158, 54, 44, { books: 1803 }], [78, -158, 56, 44, {}], [134, -158, 50, 40, { books: 1808 }], [70, -202, 54, 42, { books: 1809 }]];
  for (const [x, y, w, h, o] of crates) crew += g(`translate(${x},${y})`, tpCrate(w, h, o));
  // the sailor on the stern castle, handing a crate down
  const oG = { arms: 'give', lean: 10, mouth: 'smile' }, gh = tpHandAt(-196, P5S.castleFloor, P5S.pk, sailors[1], oG, -1);
  crew += p5Aboard(-196, P5S.castleFloor, sailors[1], oG, -1) + g(`translate(${f(gh[0] - 8)},${f(gh[1] + 14)})`, tpCrate(40, 30, { dye: 'walnut' }));
  // the old sailor at the bow, among more crates and a sack
  crew += g('translate(186,-140)', tpCrate(44, 40, { dye: 'walnut' })) + g('translate(196,-180)', tpCrate(40, 36, { books: 1810 }));
  crew += p5Aboard(240, P5S.castleFloor, sailors[3], { arms: 'down', mouth: 'smile' });
  // the beam at the bow that the anchor hangs from
  const cat = tpShape('M250 -140 L336 -150 L336 -138 L250 -128Z', 'walnut', 'c', 2.6);
  s += `<g class="ship18">${g(`translate(${SX},${SY}) scale(${SK})`, ship.back + crew + ship.front + cat)}</g>`;
  // the anchor, hanging from the beam at the bow, ready to drop (its rope
  // stretches as it goes down)
  const AX = SX + 330 * SK, AT = SY - 140 * SK, AY = 640, AK = .72;
  s += `<g class="arope18">${tpLimb(`M${f(AX)} ${f(AT)} L${f(AX)} ${f(AY - 62 * AK)}`, 3, 'oat1')}</g>`;
  s += `<g class="anc18">${p5TpAnchor(AX, AY, AK)}</g>`;
  // the startled fish, leaping out of the way (only while it leaps)
  const fish = tpFish(0, 0, 1.3, 'weld1', 'a') + circ(15.6, -3.9, 5.4, TP.snow[0], 2, TP.ink) + circ(17, -4, 2.4, TP.ink, 0, 'none');
  s += `<g class="fish18">${g(`translate(${AX - 110},${WY - 66}) scale(-1,1)`, fish)}</g>`;
  // the sea in front of the ship, hiding the hull below the water line
  const near = `M600 ${WY} C700 ${WY - 6} 820 ${WY + 4} 940 ${WY - 2} C1040 ${WY - 7} 1120 ${WY + 2} 1200 ${WY - 2} L1200 742 L600 742Z`;
  s += pth(near, tpFill('woad', 'c'), 0, 'none') + `<clipPath id="p5c18near"><path d="${near}"/></clipPath>` + g('', p5Ripples(600, 1200, WY + 6, 742, 1804), { 'clip-path': 'url(#p5c18near)' });
  s += tpLine(`M600 ${WY} C700 ${WY - 6} 820 ${WY + 4} 940 ${WY - 2} C1040 ${WY - 7} 1120 ${WY + 2} 1200 ${WY - 2}`, 3);
  // the splash and the rings when the anchor goes in
  let splash = '';
  for (const [dx, dy, r] of [[-26, -20, 9], [24, -24, 10], [-6, -42, 8], [12, -52, 6], [-30, -50, 6], [34, -48, 6]]) splash += circ(AX + dx, WY + dy, r, tpFill('snow', 'a'), 2.2, TP.ink);
  splash += tpShape(`M${f(AX - 30)} ${WY} C${f(AX - 26)} ${WY - 20} ${f(AX - 12)} ${WY - 30} ${f(AX)} ${WY - 34} C${f(AX + 12)} ${WY - 30} ${f(AX + 26)} ${WY - 20} ${f(AX + 30)} ${WY}Z`, 'snow', 'a', 2.4);
  s += `<g class="splash18">${splash}</g>`;
  s += `<g class="ring18">${ell(AX, WY + 6, 46, 9, 'none', 3, TP.snow[0])}</g>`;
  // tap the anchor
  s += `<g data-tap="anchor18" data-px="${f(AX)}" data-py="${f(AY - 40)}">${rct(AX - 40, AT - 8, 80, AY - AT + 22, 'transparent', 0, 'none')}</g>`;

  // the quay, in stone, and the rope that ties the ship to it
  s += tpStones(-20, 600, 646, 742, 32) + tpShape('M-20 626 L600 626 L600 646 L-20 646Z', 'oat1', 'c', 3) + tpLine('M600 646 L600 742', 3.4);
  const st = [SX - 262 * SK, SY - 98 * SK];
  s += tpLimb(`M${f(st[0])} ${f(st[1])} Q${f((st[0] + 588) / 2)} ${f(st[1] + 26)} 588 612`, 3, 'oat1');
  s += tpShape('M578 628 L578 604 C578 594 598 594 598 604 L598 628Z', 'walnut', 'c', 2.8);
  // the gangplank, from the stern castle down to the quay, and a sailor
  // coming down it with a crate on his head
  const P0 = [548, 628], P1 = [SX - 250 * SK, SY - 166 * SK];
  let plank = tpLimb(`M${P0[0]} ${P0[1] - 4} L${f(P1[0])} ${f(P1[1])}`, 10, 'walnut1');
  for (let t = .14; t < .95; t += .16) {
    const x = P0[0] + (P1[0] - P0[0]) * t, y = P0[1] - 4 + (P1[1] - P0[1] + 4) * t;
    plank += tpLine(`M${f(x)} ${f(y - 6)} L${f(x + 2)} ${f(y + 5)}`, 2.2);
  }
  s += plank;
  const pt = .48, px = P0[0] + (P1[0] - P0[0]) * pt, py = P0[1] - 10 + (P1[1] - P0[1] + 4) * pt;
  const sp0 = sailors[0], r0 = sp0.H * .11, sy0 = -sp0.H + r0 * 2 + 3;
  s += tpAt(px, py, g(`translate(13,${f(sy0 - 58)})`, tpCrate(54, 40, {})) + tpPerson(sp0, { arms: 'lift', stride: .7, mouth: 'smile' }), -1, .5);

  // on the quay: the people who came to see, a goat and a goose in their
  // crates, sacks of new seeds, crates of books, and the king with his
  // arms full of books
  const QY = 628, QK = .64;
  s += tpAt(40, QY, tpPerson(TP_WOMAN, { arms: 'wave', mouth: 'smile' }), 1, QK);
  s += tpAt(96, QY, tpPerson(TP_CHILD, { arms: 'point', mouth: 'o' }), 1, QK);
  s += tpAt(152, QY, tpPerson(TP_FOLK[2], { arms: 'wave2', mouth: 'smile' }), 1, QK);
  // the animals in their crates (tap them)
  let pets = rct(190, 546, 148, 84, 'transparent', 0, 'none');
  pets += g(`translate(236,${QY - 40})`, `<g class="goat18">${tpAt(0, 0, tpGoatHead(), -1, .92)}</g>`) + g(`translate(232,${QY})`, tpCrate(70, 58, { slats: true }));
  pets += g(`translate(306,${QY - 30})`, `<g class="goose18">${tpAt(0, 0, tpGooseHead(), -1, .86)}</g>`) + g(`translate(306,${QY})`, tpCrate(52, 44, { slats: true }));
  s += `<g data-tap="pets18" data-px="268" data-py="560">${pets}</g>`;
  // sacks of seeds for new crops: two tied, one open to show the seeds
  s += tpAt(356, QY, tpSack(46, 56, 'oat'), 1, .86) + tpAt(394, QY, tpSack(46, 52, 'sage1', false), 1, .86);
  const r = rng(1805);
  for (let i = 0; i < 9; i++) s += ell(394 + (r() - .5) * 18, QY - 38 + (r() - .5) * 6, 3.2, 2.2, TP.weld[0], 1.2, TP.ink);
  s += tpLimb(`M396 ${QY - 42} C398 ${QY - 52} 394 ${QY - 58} 398 ${QY - 66}`, 2, 'sage') + ell(392, QY - 62, 6, 3, TP.sage[0], 1.4, TP.ink, { transform: `rotate(-30 392 ${QY - 62})` }) + ell(404, QY - 58, 6, 3, TP.sage[0], 1.4, TP.ink, { transform: `rotate(30 404 ${QY - 58})` });
  // crates of books, one open
  s += g(`translate(440,${QY})`, tpCrate(44, 38, { dye: 'walnut' })) + g(`translate(486,${QY})`, tpCrate(44, 38, {})) + g(`translate(462,${QY - 38})`, tpCrate(44, 34, { books: 1806 }));
  // the king, home, his arms full of books
  const K = TP_KING3, oK = { arms: 'push', mouth: 'smile', eyes: 'big' };
  const kh = tpHandAt(528, QY, QK, K, oK, -1), kf = tpHandAt(528, QY, QK, K, oK, -1, 'far');
  s += tpAt(528, QY, tpPerson(K, oK), -1, QK);
  s += tpBookPile((kh[0] + kf[0]) / 2 - 4, Math.max(kh[1], kf[1]) + 6, 4, 1807, 40);
  // the robin, on the post the ship is tied to
  s += tpAt(930, 480, tpOwl({ eyes: 'half' }), 1, .44);
  s += tpRobin(588, 594 - 22 * .6, .6, true);
  return s + tpBorder('waves', tpSunAt(18));
}
function tapAnchor18(c) {
  c.once(c.el.closest('svg'), 'dropping18', 3600);
  c.pop(1040, 520, 'SPLOOSH!', 36, 250);
}
function tapPets18(c) {
  c.once(c.el.closest('svg'), 'bleating18', 2400);
  c.pop(220, 500, 'maa!', 28, 100);
  c.pop(330, 520, 'honk!', 26, 700);
}

// Beside page 34: the ship cut in half, from the deck down to the keel.
// Up top, under the deck, the sailors sleep in hammocks; below them are
// the barrels of water and food; and right at the bottom, in the hold, the
// crates of books are packed in tight, because heavy things go low. Two
// little ships seen from the end show why: with the crates on top it
// wobbles; with them low down it stays steady.
function p5Vig18() {
  let s = vigSheet('Inside the Ship', 518, 30);
  const WL = 290, DECK = 206, MID = 268;
  // the sea, and the ship's outline: the hull, cut open so you can see in
  s += rct(36, WL, 528, 112, '#8fb8dc', 0, 'none');
  for (const [x, y] of [[60, 320], [500, 330], [80, 372], [470, 380], [150, 392], [420, 396]]) s += pth(`M${x} ${y} q6 -4 12 0 q6 4 12 0`, 'none', 1.4, '#3f6e9a', { opacity: .7 });
  const hull = `M78 ${DECK} C80 300 132 360 196 366 L404 366 C470 360 520 300 522 ${DECK - 4}Z`;
  // the rudder, the keel, the inside of the hull, and its planks
  s += pth(`M66 ${DECK + 24} L84 ${DECK + 24} L96 330 L70 332Z`, '#8a6038', 1.4, SEPIA);
  s += pth('M188 364 L412 364 L404 380 L196 380Z', '#6a4327', 1.4, SEPIA);
  s += pth(hull, '#efe1bf', 0, 'none');
  // the floor of the middle deck, and the deck beams the hammocks hang from
  s += pth(`M96 ${MID} L504 ${MID}`, 'none', 5, '#a87d53') + pth(`M96 ${MID - 3} L504 ${MID - 3} M96 ${MID + 3} L504 ${MID + 3}`, 'none', 1, SEPIA);
  // the mast, from the keel up through both decks
  s += rct(294, 112, 10, 252, '#6a4327', 1.2, SEPIA);
  // hammocks, one with a sailor asleep in it
  for (const [x0, x1, who] of [[112, 196, true], [206, 282, false]]) {
    s += pth(`M${x0} ${DECK + 8} Q${(x0 + x1) / 2} ${DECK + 44} ${x1} ${DECK + 8} Q${(x0 + x1) / 2} ${DECK + 34} ${x0} ${DECK + 8}Z`, '#f3e9d2', 1.4, SEPIA);
    s += ln(x0, DECK + 8, x0 - 6, DECK, SEPIA, 1.2) + ln(x1, DECK + 8, x1 + 6, DECK, SEPIA, 1.2);
    if (who) {
      // a sailor asleep in it, his blanket pulled up, snoring
      s += circ(x0 + 20, DECK + 14, 8, '#e8c49a', 1.4, SEPIA) + pth(`M${x0 + 13} ${DECK + 10} Q${x0 + 18} ${DECK + 2} ${x0 + 28} ${DECK + 9}`, '#b03a2c', 1.2, SEPIA);
      s += pth(`M${x0 + 26} ${DECK + 22} Q${x0 + 46} ${DECK + 34} ${x1 - 14} ${DECK + 16}`, 'none', 9, '#7da2c5') + pth(`M${x0 + 26} ${DECK + 22} Q${x0 + 46} ${DECK + 34} ${x1 - 14} ${DECK + 16}`, 'none', 1, SEPIA, { opacity: .6 });
    }
  }
  s += note(201, DECK + 29, 'z', 24) + note(215, DECK + 19, 'z', 28);
  // barrels of water and food, standing on the middle deck
  for (const x of [330, 368, 406, 444]) {
    s += pth(`M${x - 15} ${MID - 4} C${x - 19} ${MID - 22} ${x - 19} ${MID - 34} ${x - 15} ${MID - 48} L${x + 15} ${MID - 48} C${x + 19} ${MID - 34} ${x + 19} ${MID - 22} ${x + 15} ${MID - 4}Z`, '#b58a5c', 1.4, SEPIA);
    s += ln(x - 17, MID - 14, x + 17, MID - 14, '#6d777e', 2) + ln(x - 17, MID - 38, x + 17, MID - 38, '#6d777e', 2);
  }
  // the hold, packed with crates of books (cut through, so the books show)
  const crate = (x, y, w, h, seed) => {
    const r = rng(seed);
    let c = rct(x, y, w, h, '#c8a676', 1.4, SEPIA), bx = x + 3;
    while (bx < x + w - 6) {
      const bw = 5 + r() * 3, bh = h - 8 - r() * 6;
      c += rct(bx, y + h - 3 - bh, bw, bh, ['#b03a2c', '#2d5a87', '#62804a', '#d4a22a', '#6a4327'][Math.floor(r() * 5)], .8, SEPIA);
      bx += bw + .6;
    }
    return c;
  };
  for (let i = 0; i < 6; i++) s += crate(184 + i * 39, 330, 37, 32, 1820 + i);
  for (let i = 0; i < 8; i++) s += crate(146 + i * 39, 296, 37, 32, 1830 + i);
  s += pth(hull, 'none', 2, SEPIA);
  // the hull's side, cut through: a thick band of planks
  s += pth(`M78 ${DECK} C80 300 132 360 196 366 L404 366 C470 360 520 300 522 ${DECK - 4}`, 'none', 8, '#a87d53') + pth(`M78 ${DECK} C80 300 132 360 196 366 L404 366 C470 360 520 300 522 ${DECK - 4}`, 'none', 1.2, SEPIA);
  // the deck, the two castles, and the sail rolled up on its yard
  s += pth(`M72 ${DECK} L528 ${DECK - 4}`, 'none', 6, '#a87d53') + pth(`M72 ${DECK - 3} L528 ${DECK - 7} M72 ${DECK + 3} L528 ${DECK - 1}`, 'none', 1.2, SEPIA);
  s += pth(`M72 ${DECK - 3} L72 168 L82 168 L82 174 L96 174 L96 168 L110 168 L110 174 L124 174 L124 168 L138 168 L138 174 L152 174 L152 168 L166 168 L166 ${DECK - 4}`, '#d9c49a', 1.4, SEPIA);
  s += pth(`M436 ${DECK - 6} L436 164 L448 164 L448 170 L462 170 L462 164 L476 164 L476 170 L490 170 L490 164 L504 164 L504 170 L518 170 L518 164 L530 164 L528 ${DECK - 7}`, '#d9c49a', 1.4, SEPIA);
  s += rct(238, 122, 124, 14, '#f7edd3', 1.4, SEPIA, { rx: 7 }) + ln(230, 122, 370, 122, '#6a4327', 3.4);
  for (const x of [256, 300, 344]) s += ln(x, 120, x + 2, 137, SEPIA, 1.4);
  s += pth('M303 112 C298 122 306 130 300 140 L296 136 L292 142 C294 130 290 122 296 112Z', '#b03a2c', 1.2, SEPIA);
  // the water line, either side of the ship
  for (const [x0, x1] of [[36, 90], [512, 564]]) {
    let d = `M${x0} ${WL}`;
    for (let x = x0; x < x1 - 6; x += 12) d += ' q3 -3 6 0 q3 3 6 0';
    s += pth(d, 'none', 2, '#3f6e9a');
  }
  // the labels
  s += note(44, 156, 'hammocks', 24) + ln(92, 162, 150, 224, SEPIA, 1.2);
  s += note(558, 150, 'barrels', 24, 'end') + ln(522, 156, 420, 222, SEPIA, 1.2);
  s += haloNote(318, 398, 'crates of books', 24) + ln(316, 386, 300, 352, SEPIA, 1.2);
  // why: the same ship seen from the end. Crates on top: it wobbles over.
  // Crates low down: it stays steady.
  const endOn = (cx, cy, tilt, low) => {
    let e = `M-26 -14 C-26 8 -14 20 0 20 C14 20 26 8 26 -14Z`;
    let b = pth(e, '#a87d53', 1.4, SEPIA) + ln(0, -14, 0, -56, '#6a4327', 2.4) + ln(-28, -14, 28, -14, SEPIA, 1.6);
    if (low) b += rct(-16, 0, 14, 12, '#c8a676', 1, SEPIA) + rct(2, 0, 14, 12, '#c8a676', 1, SEPIA) + rct(-7, -12, 14, 12, '#c8a676', 1, SEPIA);
    else b += rct(-16, -38, 14, 12, '#c8a676', 1, SEPIA) + rct(2, -38, 14, 12, '#c8a676', 1, SEPIA) + rct(-7, -50, 14, 12, '#c8a676', 1, SEPIA) + rct(-18, -26, 36, 12, '#c8a676', 1, SEPIA);
    let w = rct(-44, 0, 88, 28, '#8fb8dc', 0, 'none') + pth('M-44 0 q5 -3 11 0 q5 3 11 0 q5 -3 11 0 q5 3 11 0 q5 -3 11 0 q5 3 11 0 q5 -3 11 0 q5 3 11 0', 'none', 1.6, '#3f6e9a');
    return g(`translate(${cx},${cy})`, w + g(`rotate(${tilt})`, b));
  };
  s += endOn(92, 426, 24, false) + pth('M118 382 C130 388 136 400 134 410', 'none', 1.6, SEPIA) + arrowHead(134, 410, Math.PI / 2 + .2, 7, 1.6);
  s += endOn(508, 426, 0, true);
  s += note(92, 475, 'wobbly', 24, 'middle') + note(508, 475, 'steady', 24, 'middle');
  s += note(300, 438, 'heavy goes low,', 24, 'middle') + note(300, 466, 'so the ship stays steady', 24, 'middle');
  return s;
}

/* ---------- the tall tower ---------- */

// The king's tall round tower (Part Two's tallTower, in the tapestry): a
// stone shaft, a little narrower at the top, with slit windows winding up
// it and a door at the foot; a ledge on brackets; the library room on
// top, wider than the shaft, with one great arch you can see in through;
// and the roof. Sizes below the foot (gy), centred on cx. o.id: for its
// clip paths; o.inside: what is seen through the arch (drawn in the
// picture's own units); o.building: the roof still bare rafters, as it is
// being built (else the blue roof, the gold ball and the king's flag).
const P5T = { top: -380, ledge: -396, room: -548, apex: -640, w0: 70, w1: 58, lw: 92, rw: 96, eave: 112, aw: 66, a0: -402, a1: -536 };
function tpTallTower(cx, gy, o = {}) {
  const T = P5T, Y = v => gy + v;
  let s = '';
  // the shaft, in courses of stone
  const shaft = `M${cx - T.w0} ${gy} L${cx - T.w1} ${Y(T.top)} L${cx + T.w1} ${Y(T.top)} L${cx + T.w0} ${gy}Z`;
  s += `<clipPath id="${o.id}s"><path d="${shaft}"/></clipPath>` + g('', tpStones(cx - T.w0, cx + T.w0, Y(T.top), gy, 30), { 'clip-path': `url(#${o.id}s)` }) + tpLine(shaft, 3.8);
  for (let k = 0; k < 5; k++) {
    const wx = cx + [-26, 0, 24, 4, -18][k], wy = gy - 112 - k * 52;
    s += tpShape(`M${wx - 5} ${wy} L${wx - 5} ${wy - 28} L${wx + 5} ${wy - 28} L${wx + 5} ${wy}Z`, 'walnut', 'c', 2.2);
  }
  s += tpShape(`M${cx - 26} ${gy} L${cx - 26} ${gy - 54} A26 26 0 0 1 ${cx + 26} ${gy - 54} L${cx + 26} ${gy}Z`, 'walnut', 'c', 3.2) + tpLine(`M${cx - 9} ${gy - 2} L${cx - 9} ${gy - 74} M${cx + 9} ${gy - 2} L${cx + 9} ${gy - 74}`, 1.8) + circ(cx + 16, gy - 34, 2.6, TP.weld[0], 1.2, TP.ink);
  // the ledge on its brackets
  s += tpShape(`M${cx - T.w1 - 4} ${Y(T.top)} L${cx - T.lw} ${Y(T.ledge)} L${cx + T.lw} ${Y(T.ledge)} L${cx + T.w1 + 4} ${Y(T.top)}Z`, 'oat1', 'c', 3);
  for (let x = cx - T.w1 + 6; x < cx + T.w1; x += 22) s += tpShape(`M${x - 6} ${Y(T.top)} L${x - 6} ${Y(T.top) + 14} Q${x} ${Y(T.top) + 20} ${x + 6} ${Y(T.top) + 14} L${x + 6} ${Y(T.top)}Z`, 'oat', 'c', 2);
  // the library room, its walls in stone round the great arch; and what
  // is seen through the arch
  s += tpStones(cx - T.rw, cx + T.rw, Y(T.room), Y(T.ledge), 30) + tpLine(`M${cx - T.rw} ${Y(T.ledge)} L${cx - T.rw} ${Y(T.room)} L${cx + T.rw} ${Y(T.room)} L${cx + T.rw} ${Y(T.ledge)}Z`, 3.6);
  const arch = `M${cx - T.aw} ${Y(T.a0)} L${cx - T.aw} ${Y(T.a1) + T.aw} A${T.aw} ${T.aw} 0 0 1 ${cx + T.aw} ${Y(T.a1) + T.aw} L${cx + T.aw} ${Y(T.a0)}Z`;
  s += `<clipPath id="${o.id}a"><path d="${arch}"/></clipPath>` + g('', pth(arch, tpFill('walnut', 'c'), 0, 'none') + (o.inside || ''), { 'clip-path': `url(#${o.id}a)` });
  s += tpLine(arch, 4.2) + tpShape(`M${cx - T.aw - 8} ${Y(T.a0)} L${cx + T.aw + 8} ${Y(T.a0)} L${cx + T.aw + 8} ${Y(T.a0) + 8} L${cx - T.aw - 8} ${Y(T.a0) + 8}Z`, 'oat1', 'c', 2.6);
  // the roof
  const E = T.eave, ry = Y(T.room), ay = Y(T.apex);
  if (o.building) {
    // bare rafters, battens across them, and the first row of slates
    s += tpShape(`M${cx - E} ${ry + 6} L${cx + E} ${ry + 6} L${cx + E - 8} ${ry - 8} L${cx - E + 8} ${ry - 8}Z`, 'slate', 'c', 2.8);
    let raf = '';
    for (const t of [-1, -.5, 0, .5, 1]) raf += `M${f(cx + t * (E - 6))} ${ry - 6} L${cx} ${ay}`;
    s += tpLimb(raf, 5, 'walnut1');
    for (const t of [.36, .68]) {
      const y = ry - 6 + (ay - ry + 6) * t, w = (E - 6) * (1 - t);
      s += tpLimb(`M${f(cx - w)} ${f(y)} L${f(cx + w)} ${f(y)}`, 4, 'walnut1');
    }
  } else {
    const roof = `M${cx - E} ${ry + 6} L${cx} ${ay} L${cx + E} ${ry + 6}Z`;
    s += tpShape(roof, 'woad1', 'c', 3.6);
    for (let k = 1; k < 4; k++) {
      const y = ry + 6 + (ay - ry - 6) * k / 4, w = E * (1 - k / 4);
      s += tpLine(`M${f(cx - w)} ${f(y)} Q${cx} ${f(y + 8)} ${f(cx + w)} ${f(y)}`, 2);
    }
    s += circ(cx, ay - 4, 7, TP.weld[0], 2.4, TP.ink) + tpLimb(`M${cx} ${ay - 10} L${cx} ${ay - 52}`, 3, 'walnut');
    s += g(`translate(${cx},${ay - 52})`, `<g class="${o.flagClass || ''}">${tpShape('M0 0 Q20 -4 44 4 Q28 9 48 18 Q20 16 0 18Z', 'madder', 'c', 2.6)}${star4(16, 9, 5, TP.weld[0])}</g>`);
  }
  return s;
}

/* ---------- page 35 ---------- */

// Back home, the tall tower goes up inside the walls, right beside the old
// grain store. Scaffolding still stands against it and the roof is only
// bare rafters, but the library room at the top is already full of books:
// shelves of them, and piles on the floor, and the king, older now, with a
// long grey beard and little spectacles, reads among them. A mason works
// on the scaffold; at the foot, a man hauls crates of books up on the
// hoist, and the donkey from the ship has brought another cartful. Tap the
// mason: his hammer goes tap, tap. Tap the library: a book flaps open.
function p5Page19() {
  let s = tpGround();
  s += tpCloud(220, 140, 150, 'snow') + tpCloud(960, 120, 140, 'snow') + tpCloud(1110, 230, 100, 'snow');
  for (const [x, y, w] of [[380, 196, 16], [410, 216, 12], [820, 180, 14]]) s += tpLine(`M${x - w} ${y} Q${x - w / 2} ${y - w * .7} ${x} ${y} Q${x + w / 2} ${y - w * .7} ${x + w} ${y}`, 2.6);
  // the hills beyond the walls, and the town walls behind, with a tower
  s += tpHills([[-20, 420], [180, 384], [420, 410], [700, 378], [960, 402], [1220, 384]], 'sage1', 'a', 0, 1901);
  s += tpAt(896, 408, tpLion({ pose: 'head' }), 1, .6);
  s += tpWall(-20, 1220, 488, 624) + tpTower(980, 1100, 420, 624, [1040]);
  s += tpLimb('M1040 420 L1040 352', 5, 'walnut') + tpShape('M1040 352 L1100 360 L1086 372 L1100 384 L1040 380Z', 'madder', 'b', 2.6);
  // the yard inside the walls
  const GY = 720;
  s += pth(`M-20 624 L1220 624 L1220 742 L-20 742Z`, tpFill('oat', 'b'), 0, 'none') + tpLine('M-20 624 L1220 624', 3);
  // the old grain store, with ivy growing up it now, its hoist beam out
  // to the side (the robin sits on the end of it)
  s += tpStore(24, GY, 276, { hoist: false });
  s += tpAt(162, 353, tpOwl({ turn: 32 }), 1, .7) + tpAt(368, GY, tpSquirrel({ cheeks: .5 }), 1, .74);
  const r = rng(1903);
  for (let i = 0; i < 26; i++) {
    const t = i / 26, x = 30 + Math.sin(i * 1.7) * 12 + t * 18, y = GY - 10 - t * 196 + r() * 8;
    s += ell(x, y, 9, 6, TP.sage[r() < .5 ? 0 : 1], 1.8, TP.ink, { transform: `rotate(${f(r() * 80 - 40)} ${f(x)} ${f(y)})` });
  }
  // the tower. Through its arch: shelves of books on the back wall, piles
  // of books on the floor, and the king reading among them; one book on
  // top of the pile on the right is the one that flaps open
  const TX = 620, T = P5T, FL = GY + T.a0;
  let inside = '';
  for (const [k, y] of [[0, FL - 104], [1, FL - 70]]) for (const [x0, x1] of [[TX - T.aw, TX - 26], [TX + 22, TX + T.aw]]) inside += tpBookRow(x0, x1, y, 28, 1910 + k * 2 + (x0 > TX ? 1 : 0)) + tpShape(`M${x0} ${y} L${x1} ${y} L${x1} ${y + 6} L${x0} ${y + 6}Z`, 'walnut1', 'a', 2);
  inside += tpBookPile(TX - 44, FL, 5, 1914, 40);
  const K = TP_KING3_OLD, oK = { arms: 'read', mouth: 'smile' };
  inside += tpAt(TX - 4, FL, tpPerson(K, Object.assign({ hold: g('translate(-6,6)', tpBookOpen(40, 'woad')) }, oK)), 1, .58);
  inside += tpBookPile(TX + 44, FL, 4, 1915, 40);
  const BY = FL - tpBookPileH(4, 1915), BX = TX + 44;
  inside += `<g class="bc19">${tpBookFlat(BX - 20, BY, 40, 13, 'madder')}</g>`;
  // the flapping book: its covers up like wings, then open flat
  const wing = (a) => {
    let w = '';
    for (const side of [-1, 1]) {
      const x = side * 26 * Math.cos(a), y = -26 * Math.sin(a);
      w += tpShape(`M0 0 L${f(x)} ${f(y)} L${f(x + side * 2)} ${f(y - 8)} L0 -8Z`, 'madder', 'c', 2.2);
    }
    return w + tpShape('M0 -8 L-3 -26 L0 -30 L3 -26Z', 'snow', 'a', 1.6);
  };
  inside += `<g class="bo19a">${g(`translate(${BX},${BY - 8})`, wing(1.0))}</g><g class="bo19b">${g(`translate(${BX},${BY - 4})`, tpBookOpen(44, 'madder'))}</g>`;
  s += tpTallTower(TX, GY, { id: 'p5c19t', inside, building: true });
  // tap the library
  s += `<g data-tap="book19" data-px="${TX}" data-py="${GY + T.a1 + 40}">${rct(TX - T.rw, GY + T.room, T.rw * 2, T.ledge - T.room, 'transparent', 0, 'none')}</g>`;

  // the hoist: a beam out of the library room with a pulley on its end;
  // a crate of books going up on one end of the rope, and a man hauling
  // on the other
  const HB = GY - 496, HX = TX - T.rw - 96;
  s += tpShape(`M${TX - T.rw} ${HB - 6} L${HX - 8} ${HB - 6} L${HX - 8} ${HB + 6} L${TX - T.rw} ${HB + 6}Z`, 'walnut', 'c', 2.6);
  const hauler = TP_FOLK[4], oH = { arms: 'haul', lean: -6, mouth: 'line' }, HK = .64, hx = HX + 18;
  const hh = tpHandAt(hx, GY, HK, hauler, oH, -1);
  s += tpLimb(`M${HX - 10} ${HB + 14} L${HX - 10} ${GY - 300}`, 2.6, 'oat1') + tpLimb(`M${HX + 10} ${HB + 14} L${f(hh[0])} ${f(hh[1])}`, 2.6, 'oat1');
  s += circ(HX, HB + 14, 12, tpFill('walnut1', 'c'), 2.6, TP.ink) + circ(HX, HB + 14, 3, TP.ink, 0, 'none');
  s += tpLimb(`M${HX - 10} ${GY - 300} L${HX - 34} ${GY - 268} M${HX - 10} ${GY - 300} L${HX + 14} ${GY - 268}`, 2, 'oat1') + g(`translate(${HX - 10},${GY - 236})`, tpCrate(52, 34, { books: 1916 }));
  s += tpAt(hx, GY, tpPerson(hauler, oH), -1, HK);

  // the scaffolding up the right of the tower: two poles, two platforms
  // and a ladder; and the mason on the top platform, chisel to the stone
  const P1 = TX + T.rw + 8, P2 = TX + 186, TOPF = GY + T.ledge, MIDF = GY - 200;
  // The pole by the wall stops at the top floor, so the chisel is seen on the stone.
  s += tpLimb(`M${P1} ${GY} L${P1} ${TOPF + 6} M${P2} ${GY} L${P2} ${TOPF - 70}`, 7, 'walnut1');
  s += tpLadder(P1 + 26, GY, P1 + 26, MIDF) + tpLadder(P2 - 22, MIDF, P2 - 22, TOPF);
  const mason = TP_MASON, mx = TX + T.rw + 27, MK = .6;
  const oA = { arms: 'stamp', mouth: 'line', lean: -4 }, oB = { arms: 'stamped', mouth: 'smile', lean: -4 };
  let tap = rct(mx - 70, TOPF - 130, 130, 140, 'transparent', 0, 'none');
  tap += `<g class="ma19">${tpAt(mx, TOPF, tpPerson(mason, Object.assign({ farHold: g('rotate(-80)', tpLimb('M0 0 L18 0', 4, 'slate')), hold: g('rotate(-10)', tpLimb('M0 0 L0 -26', 4, 'walnut1') + tpShape('M-11 -34 L11 -34 L11 -24 L-11 -24Z', 'slate', 'c', 2.2)) }, oA)), -1, MK)}</g>`;
  tap += `<g class="mb19">${tpAt(mx, TOPF, tpPerson(mason, Object.assign({ farHold: g('rotate(-80)', tpLimb('M0 0 L18 0', 4, 'slate')), hold: g('rotate(70)', tpLimb('M0 0 L0 -26', 4, 'walnut1') + tpShape('M-11 -34 L11 -34 L11 -24 L-11 -24Z', 'slate', 'c', 2.2)) }, oB)), -1, MK)}</g>`;
  // the chips of stone that fly when the hammer hits
  const ch = tpHandAt(mx, TOPF, MK, mason, oA, -1, 'far');
  let chips = '';
  for (const [dx, dy] of [[-8, -14], [6, -20], [-2, -26], [12, -10]]) chips += tpShape(`M${f(ch[0] + dx)} ${f(ch[1] + dy)} l5 -3 l2 5 l-5 2Z`, 'oat', 'c', 1.6);
  tap += `<g class="ch19">${chips}</g>`;
  s += `<g data-tap="mason19" data-px="${mx}" data-py="${TOPF - 70}">${tap}</g>`;
  for (const [y, x0, x1] of [[TOPF, TX + T.rw - 4, P2 + 14], [MIDF, TX + T.w0 - 6, P2 + 14]]) s += tpShape(`M${x0} ${y} L${x1} ${y} L${x1} ${y + 10} L${x0} ${y + 10}Z`, 'walnut1', 'a', 2.6);

  // the donkey from the ship, with a cartful of books for the tower
  s += tpCart(1086, GY);
  s += tpAt(930, GY, tpDonkey(), -1, .82);
  // the robin, on the end of the old store's hoist beam
  s += tpRobin(24 + 276 + 56, GY - 210 + 16 - 22 * .62, .62, true);
  return s + tpBorder('books', tpSunAt(19));
}
function tapMason19(c) {
  c.once(c.el.closest('svg'), 'tapping19', 2000);
  c.pop(870, 220, 'tap,', 28, 300);
  c.pop(930, 250, 'tap!', 30, 1100);
}
function tapBook19(c) {
  c.once(c.el.closest('svg'), 'flapping19', 2200);
  c.pop(760, 150, 'flap, flap!', 28, 200);
}
