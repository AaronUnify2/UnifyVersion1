/* =====================================================================
   PAGE 41: HE COULD DO ANYTHING
   One king, four jobs, and not much standing still. Each tap he runs to the
   next one, and every time he is older, and quicker: a boy mends a dripping
   bucket; a man puts a bridge straight; going grey, he finds the piece that
   was missing from the clock; and at last, white-bearded, he does four jobs
   at once, with his feet as well, while the owl holds his book for him.
   The four places stand side by side, each one picture wide, and we rush
   along past them with him.
   (The people who can move are from 80-p17.js, his spectacles from
   80-p32.js and the wheat, the pot, the mallet and the tree from 47-wisest.js.)
   ===================================================================== */

// The same king at four ages, always in his blue and his gold crown.
const AGES_V41 = [
  Object.assign({}, TP_KING3, { H: 150 }),
  Object.assign({}, TP_KING3, { beard: 'short', thin: false }),
  Object.assign({}, TP_KING3, { beard: 'square', hair: 'slate1', thin: false }),
  OLDKING_V32
];
// Where he stands at each place.
const STAND_V41 = [516, 500, 596, 520], SEAT_V41 = 60;
const ageV41 = (i, P) => Object.assign({ x: STAND_V41[i], y: 742, k: 2.3, face: 1, mouth: 'grin', eyes: 'open', brow: 'up', child: i ? 1 : 1.32, specs: i === 3 }, P);

/* ---------- the first place: a bucket, and a duck underneath ---------- */
const HOLE_V41 = [650, 540], DUCK_V41 = [636, 742];
function duckV41(how) {
  let s = tpShape('M26 -40 C44 -44 60 -38 70 -52 C76 -24 56 2 20 2 C-14 2 -32 -12 -28 -32 C-14 -46 8 -38 26 -40Z', 'snow', 'a', 4) + tpShape('M14 -30 C32 -34 48 -28 54 -32 C48 -10 24 -8 14 -18Z', 'snow1', 'b', 3);
  s += pth('M6 2 v9 h-10 M24 2 v9 h-10', 'none', 4.4, TP.ink);
  const up = how === 'up';
  s += `<g transform="rotate(${up ? 34 : 0} -14 -40)">${tpShape('M-30 -26 C-34 -46 -38 -54 -34 -68 C-26 -88 4 -84 4 -62 C4 -48 -4 -40 2 -26Z', 'snow', 'a', 4)}`;
  s += tpShape('M-34 -66 C-46 -66 -58 -62 -62 -57 C-54 -52 -42 -52 -33 -56Z', 'weld', 'c', 3.4) + (up ? tpShape('M-34 -56 C-44 -50 -50 -46 -52 -40 C-44 -40 -36 -46 -31 -50Z', 'weld', 'c', 3.2) : '');
  s += how === 'wet' ? pth('M-26 -68 l9 4 l-9 4', 'none', 3.4, TP.ink) : circ(-19, -66, 4.6, TP.ink, 0, 'none');
  return s + '</g>';
}
function bucketV41() {
  // it hangs from an arm of wood; the handle is at the top
  let s = tpLimb('M880 738 L880 330 M880 348 L672 348 M880 424 L806 352', 15, 'walnut') + tpLimb('M720 352 L720 404', 5, 'oat1');
  s += pth('M658 448 C664 392 776 392 782 448', 'none', 9, TP.ink) + pth('M658 448 C664 392 776 392 782 448', 'none', 4.4, TP.slate[1]);
  s += tpShape('M650 444 L790 444 L772 576 L668 576Z', 'walnut1', 'a', 4.6) + tpLine('M684 448 L696 574 M720 448 L720 574 M756 448 L744 574', 2.6);
  for (const [y, w] of [[462, 68], [552, 55]]) s += tpShape(`M${720 - w - 2} ${y} L${720 + w + 2} ${y} L${720 + w} ${y + 15} L${720 - w} ${y + 15}Z`, 'slate', 'c', 3.4);
  return s;
}
function placeAV41() {
  let s = tpHills([[-10, 470], [150, 430], [400, 452], [640, 416], [900, 446], [1210, 470]], 'sage1', 'a', 4, 411) + tpCottage(210, 642, { k: 1.25, smoke: true }) + tpTree(1060, 650, 220, 'sage', 'a');
  s += bucketV41() + tpShape('M560 736 C580 722 720 722 744 736 C730 748 580 748 560 736Z', 'woad1', 'c', 3.4);
  s += `<g class="plugV41" opacity="0">${nearV17(tpShape(`M${HOLE_V41[0] + 12} ${HOLE_V41[1] - 9} L${HOLE_V41[0] - 20} ${HOLE_V41[1] - 13} L${HOLE_V41[0] - 20} ${HOLE_V41[1] + 11} L${HOLE_V41[0] + 12} ${HOLE_V41[1] + 7}Z`, 'weld', 'c', 3.6), 1)}</g>`;
  s += `<g class="gapV41">${ell(HOLE_V41[0] + 13, HOLE_V41[1] - 2, 7, 9, TP.ink, 0, 'none')}</g><g class="dripV41"></g>`;
  return s + `<g class="duckV41" transform="translate(${DUCK_V41[0]},730)">${duckV41('')}</g>`;
}
const dropV41 = (x, y, k = 1) => tpShape(`M${f(x)} ${f(y - 15 * k)} C${f(x + 12 * k)} ${f(y)} ${f(x + 9 * k)} ${f(y + 11 * k)} ${f(x)} ${f(y + 11 * k)} C${f(x - 9 * k)} ${f(y + 11 * k)} ${f(x - 12 * k)} ${f(y)} ${f(x)} ${f(y - 15 * k)}Z`, 'woad1', 'a', 3.2);

/* ---------- the second: a bridge with a sag in it, and a sheep ---------- */
const DECK_V41 = 556;
function halfV41() {
  let s = tpShape('M-8 -2 L306 -2 L306 20 L-8 20Z', 'walnut1', 'a', 4.6);
  for (let x = 22; x < 300; x += 38) s += pth(`M${x} -2 V20`, 'none', 2.8, TP.ink);
  for (const x of [20, 150, 284]) s += tpLimb(`M${x} 0 L${x} -66`, 8, 'walnut');
  return s + tpLimb('M0 -60 L300 -60', 7, 'walnut');
}
function placeBV41() {
  let s = tpHills([[-10, 470], [180, 436], [420, 460], [660, 440], [940, 424], [1210, 470]], 'sage1', 'b', 4, 412) + tpTree(70, 650, 250, 'sage', 'b') + tpTree(1120, 650, 210, 'sage', 'a');
  s += tpShape('M340 640 L860 640 L900 748 L300 748Z', 'woad1', 'c', 4);
  // the two stone ends, each with a slope up to it
  s += tpShape(`M40 700 L190 ${DECK_V41} L306 ${DECK_V41} L322 708Z`, 'oat', 'a', 4.6) + tpShape(`M1160 700 L1010 ${DECK_V41} L894 ${DECK_V41} L878 708Z`, 'oat', 'b', 4.6);
  s += tpLine(`M196 604 L312 604 M140 654 L316 654 M250 ${DECK_V41} V604 M216 604 V654 M276 654 V706 M1004 604 L888 604 M1060 654 L884 654 M950 ${DECK_V41} V604 M984 604 V654 M924 654 V706`, 2.4);
  s += `<g class="sheepV41" transform="translate(236,${DECK_V41})">${nearV17(tpSheep(0, 0, 1.25), 1)}</g>`;
  s += `<g class="propV41" transform="translate(618,742) rotate(58)">${nearV17(tpLimb('M0 0 L0 -160', 15, 'walnut') + tpLimb('M-26 -160 L26 -160', 13, 'walnut'), 1)}</g>`;
  return s + `<g class="deckLV41" transform="translate(300,${DECK_V41}) rotate(16)">${halfV41()}</g><g class="deckRV41" transform="translate(900,${DECK_V41}) scale(-1,1) rotate(16)">${halfV41()}</g>`;
}
const waterV41 = () => pth('M316 700 C360 690 400 706 450 698 S560 692 610 700 S730 706 780 698 S850 694 884 700 L900 748 L300 748Z', tpFill('woad', 'c'), 0, 'none', { opacity: .82 }) + tpLine('M316 700 C360 690 400 706 450 698 S560 692 610 700 S730 706 780 698 S850 694 884 700', 4) + pth('M380 720 q20 -8 40 0 M690 722 q20 -8 40 0', 'none', 4, TP.snow[0]);

/* ---------- the third: the town clock, with a piece missing ---------- */
const CLOCK_V41 = [820, 320], GEARS_V41 = [[724, 556], [820, 556], [916, 556]];
function handsV41(h, m) {
  const [x, y] = CLOCK_V41;
  return `<g transform="rotate(${f(h)} ${x} ${y})">${pth(`M${x} ${y + 12} L${x - 10} ${y - 40} L${x} ${y - 62} L${x + 10} ${y - 40}Z`, TP.ink, 2, TP.ink)}</g><g transform="rotate(${f(m)} ${x} ${y})">${pth(`M${x} ${y + 16} L${x - 6} ${y - 60} L${x} ${y - 92} L${x + 6} ${y - 60}Z`, TP.madder[0], 3, TP.ink)}</g>` + circ(x, y, 9, TP.weld[0], 3, TP.ink);
}
function placeCV41() {
  const [x, y] = CLOCK_V41;
  let s = tpHills([[-10, 470], [200, 424], [420, 450], [640, 430], [940, 444], [1210, 470]], 'sage1', 'a', 4, 413) + nearV17(tpWall(-10, 1210, 560, 668), 1) + tpCottage(190, 690, { k: 1.3 });
  // the clock tower: its bell up in the arch, the face, and the works below
  s += tpShape(`M${x - 176} 712 L${x - 164} 182 L${x + 164} 182 L${x + 176} 712Z`, 'oat', 'a', 4.8) + tpShape(`M${x - 186} 200 L${x - 186} 178 L${x + 186} 178 L${x + 186} 200Z`, 'oat1', 'c', 4);
  s += tpLine(`M${x - 168} 250 h44 M${x - 168} 300 h30 M${x - 170} 352 h32 M${x - 170} 406 h46 M${x + 168} 250 h-44 M${x + 168} 300 h-30 M${x + 170} 352 h-32 M${x + 170} 406 h-46 M${x - 60} 450 v24 M${x + 50} 450 v24 M${x - 174} 450 h348 M${x - 175} 668 h350`, 2.4);
  s += tpLimb(`M${x - 92} 178 V96 M${x + 92} 178 V96`, 13, 'walnut') + tpLimb(`M${x - 84} 102 H${x + 84}`, 9, 'walnut');
  s += tpShape(`M${x - 128} 94 L${x + 128} 94 L${x + 100} 64 L${x - 100} 64Z`, 'madder', 'c', 4.4);
  s += `<g class="bellV41" transform="translate(${x},104)">${tpShape('M-12 0 H12 C34 6 34 40 50 62 H-50 C-34 40 -34 6 -12 0Z', 'weld', 'c', 4.4) + circ(0, 68, 9, TP.slate[0], 3.2, TP.ink)}</g>`;
  s += circ(x, y, 116, tpFill('weld', 'c'), 4.8, TP.ink) + circ(x, y, 101, TP.snow[0], 3.4, TP.ink);
  for (let i = 0; i < 12; i++) s += `<g transform="rotate(${i * 30} ${x} ${y})">${pth(`M${x} ${y - 94} v${i % 3 ? 10 : 20}`, 'none', i % 3 ? 4.4 : 8, TP.ink)}</g>`;
  s += `<g class="handsV41">${handsV41(140, 235)}</g>`;
  s += tpShape(`M${x - 160} 490 H${x + 160} V624 H${x - 160}Z`, 'walnut', 'c', 4.8);
  GEARS_V41.forEach(([gx, gy], i) => { s += i === 1 ? circ(gx, gy, 9, TP.slate[1], 3, TP.ink) : `<g class="gear${i}V41" transform="translate(${gx},${gy})">${tpGearStopped5(8, i ? 'weld' : 'oat')}</g>`; });
  return s;
}

/* ---------- the last: four jobs at once ---------- */
const BIGGEAR_V41 = [184, 336], SMALLGEAR_V41 = [328, 336], SHAKE_V41 = [730, 424], OWLPOST_V41 = [736, 366];
const BUSYTREE_V41 = [344, 732], POT_V41 = [724, 600];
const FARMER_V41 = Object.assign({}, TP_FOLK[2], { cap: 'weld' });
function wheatV41(q) {
  let s = '';
  for (let i = 0; i < 11; i++) s += tpWheat(0, 0, 60, 4 * Math.sin(i * 1.9), '').replace(/^/, `<g transform="translate(${812 + i * 31},${742}) scale(${f((.9 + .9 * q) * 100) / 100},${f((.5 + 1.25 * q + .12 * Math.sin(i * 2.3)) * 100) / 100})">`) + '</g>';
  return s;
}
function owlReaderV41(page) {
  // she holds the book open for him with the tips of her wings
  let b = g('translate(0,-52) scale(2.9)', nearV17(tpBookOpen(50, 'madder'), .5));
  if (page) { const c = Math.cos(page * Math.PI), h = Math.sin(page * Math.PI) * 16; b += tpShape(`M0 -52 L${f(70 * c)} ${f(-58 - h)} L${f(70 * c)} ${f(-138 - h)} L0 -132Z`, 'snow', 'a', 3.4); }
  return g('scale(.68)', nearV17(tpOwl({ turn: page ? -30 : -42 }) + b + tpShape('M-104 -112 C-96 -76 -84 -66 -62 -72 C-56 -90 -76 -112 -104 -112Z', 'walnut1', 'b', 4) + tpShape('M104 -112 C96 -76 84 -66 62 -72 C56 -90 76 -112 104 -112Z', 'walnut1', 'b', 4), .9));
}
const farmerV41 = more => Object.assign({ x: 924, y: 742, k: 2.3, face: -1, mouth: 'grin', eyes: 'happy', brow: 'up', lean: 4, near: { at: [SHAKE_V41[0] + 14, SHAKE_V41[1]], hand: 'fist', turn: 184 }, far: { rest: [-6, -78], hand: 'fist' } }, more);
function placeDV41() {
  let s = tpHills([[-10, 470], [180, 430], [420, 452], [640, 430], [900, 440], [1210, 470]], 'sage1', 'b', 4, 414) + g('translate(1096,660) scale(.86)', tpTallTower(0, 0, { id: 'tower41V41', inside: tpBookRow(-66, 66, -474, 40, 4101) + tpBookRow(-66, 66, -424, 40, 4102) }));
  s += nearV17(tpWall(-10, 1210, 580, 672), 1);
  // the machine: two wheels with wooden teeth, in a frame
  s += tpLimb(`M84 738 V214 M262 738 V214 M58 250 H${SMALLGEAR_V41[0] + 28} M84 640 H262 M${SMALLGEAR_V41[0]} 250 V${SMALLGEAR_V41[1]}`, 16, 'walnut');
  s += `<g class="bigGearV41" transform="translate(${BIGGEAR_V41})">${tpGearStopped5(16, 'oat')}</g><g class="smallGearV41" transform="translate(${SMALLGEAR_V41}) rotate(22.5)">${tpGearStopped5(8, 'weld')}</g>`;
  // the post for the owl, the pot on its stump, and the king's stool
  s += tpLimb(`M${OWLPOST_V41[0]} 738 V${OWLPOST_V41[1] + 8}`, 15, 'walnut') + tpLimb(`M${OWLPOST_V41[0] - 52} ${OWLPOST_V41[1]} H${OWLPOST_V41[0] + 52}`, 13, 'walnut');
  s += `<g class="readerV41" transform="translate(${OWLPOST_V41[0]},${OWLPOST_V41[1] - 4})">${owlReaderV41(0)}</g>`;
  s += manV17('farmerV41', FARMER_V41, farmerV41());
  s += tpShape(`M${POT_V41[0] - 44} 742 L${POT_V41[0] - 36} 684 H${POT_V41[0] + 36} L${POT_V41[0] + 44} 742Z`, 'walnut1', 'c', 4.4);
  s += `<g class="potV41" transform="translate(${POT_V41})">${g('scale(1.75)', nearV17(tpWaterPot(), .9))}</g><g class="pourV41"></g>`;
  s += tpLimb('M488 742 L504 566 M556 742 L540 566 M494 680 L550 680', 12, 'walnut') + tpShape('M466 552 H578 V570 H466Z', 'walnut1', 'c', 4.4);
  s += `<g class="treeV41" transform="translate(${BUSYTREE_V41}) scale(1.7)">${nearV17(tpYoungTree(), .8)}</g>`;
  return s + tpShape(`M${BUSYTREE_V41[0] - 52} 744 C${BUSYTREE_V41[0] - 34} 722 ${BUSYTREE_V41[0] + 32} 722 ${BUSYTREE_V41[0] + 50} 744Z`, 'walnut', 'c', 4);
}
// The old king on his stool: one hand mending, one hand shaking a hand, one
// foot treading the earth down round a tree, and the other tipping the pot.
// hit: the mallet, 0 up to 1 down; shake, tread and tip, 0 to 1.
function busyV41(hit, shake, tread, tip, more) {
  const turn = -14 - 46 * hit;
  return ageV41(3, Object.assign({ up: SEAT_V41, lean: 5, look: [.9, -.5], feet: [[-54, 25 - 13 * tread, 0], [45, -13 - 6 * tip, -14 - 14 * tip]],
    near: { at: [SHAKE_V41[0] - 12, SHAKE_V41[1] + 26 * shake], hand: 'fist', turn: 0 }, far: { at: [412 - 4 * hit, 400 - 14 * (1 - hit)], hand: 'grip', turn: 180, item: g(`rotate(${f(turn)})`, tpMallet()) } }, more));
}

/* ---------- the picture ---------- */
// The robin has to hurry too: she is at every place before him.
const ROBINS_V41 = [[880, 296, 1, true], [1120, 416, 1, true], [986, 152, 1, true], [84, 180, 1, false]];
function pMendV41() {
  let s = tpGround() + tpCloud(170, 122, 150, 'snow') + tpCloud(470, 104, 110, 'snow') + tpCloud(1040, 112, 120, 'snow');
  s += `<g data-tap="runV41" data-px="520" data-py="240"><g class="worldV41" transform="translate(-3600,0)">`;
  s += tpShape('M-400 640 L5200 640 L5200 748 L-400 748Z', 'sage', 'b', 4.4);
  [placeAV41, placeBV41, placeCV41, placeDV41].forEach((p, i) => { s += `<g class="place${i}V41" opacity="${i === 3 ? 1 : 0}" transform="translate(${i * 1200},0)">${p()}${tpRobin(...ROBINS_V41[i])}</g>`; });
  s += `</g><g class="whooshV41" pointer-events="none"></g>${manV32('kingV41', AGES_V41[3], busyV41(0, 0, 0, 0))}<g class="heldV41"></g>`;
  // what is in front of him: the water he stands in, and the wheat
  s += `<g class="frontV41" transform="translate(-3600,0)"><g class="front1V41" opacity="0" transform="translate(1200,0)">${waterV41()}</g><g class="front3V41" transform="translate(3600,0)">${wheatV41(1)}</g></g></g>`;
  return s + tpBorder('books', tpSunAt(20));
}

/* ---------- running ---------- */

// Things that fly past while he runs; way: 1 to the left, -1 to the right.
function flyingV41(q, way) {
  let s = '', d = '';
  for (let i = 0; i < 9; i++) { const x = 600 + way * (1500 - ((q * 3200 + i * 733) % 3000)), y = 170 + (i * 197) % 480, l = 130 + (i % 3) * 80; d += `M${f(x - l)} ${y} H${f(x + l)} `; }
  s += pth(d, 'none', 12, TP.ink) + pth(d, 'none', 6.4, TP.snow[0]);
  const spanner = tpShape('M-8 30 L-8 -18 C-26 -24 -28 -46 -12 -54 L-12 -36 L12 -36 L12 -54 C28 -46 26 -24 8 -18 L8 30Z', 'slate', 'c', 2.6);
  [g('scale(1.2)', tpMallet()), spanner, g('scale(.62)', tpGearStopped5(8, 'weld')), g('scale(1.1)', tpMallet())].forEach((t, i) => {
    const x = 600 + way * (900 - (q * 2300 + i * 420) % 1900), y = 190 + (i * 137) % 330 - 60 * Math.sin(q * 6 + i);
    s += g(`translate(${f(x)},${f(y)}) rotate(${f(-way * q * 900 + i * 70)}) scale(1.5)`, t);
  });
  return s;
}
// The camera at place p (0 to 3, and in between while it moves).
function lookV41(svg, p) {
  const $ = q => svg.querySelector('.' + q), at = `translate(${f(-p * 1200)},0)`;
  setV17($('worldV41'), { at }); setV17($('frontV41'), { at });
  for (let i = 0; i < 4; i++) setV17($(`place${i}V41`), { op: Math.abs(i - p) < 1 ? 1 : 0 });
  setV17($('front1V41'), { op: Math.abs(1 - p) < 1 ? 1 : 0 }); setV17($('front3V41'), { op: Math.abs(3 - p) < 1 ? 1 : 0 });
}
// Every place as it is before he comes to mend it.
function brokenV41(svg, i) {
  const $ = q => svg.querySelector('.' + q);
  if (i === 0) { setV17($('plugV41'), { op: 0 }); setV17($('gapV41'), { op: 1 }); setV17($('duckV41'), { html: duckV41('') }); }
  if (i === 1) { deckV41(svg, 1); setV17($('propV41'), { at: 'translate(618,742) rotate(58)' }); setV17($('sheepV41'), { at: `translate(236,${DECK_V41})` }); }
  if (i === 2) { setV17($('handsV41'), { html: handsV41(140, 235) }); setV17($('gear0V41'), { at: `translate(${GEARS_V41[0]})` }); setV17($('gear2V41'), { at: `translate(${GEARS_V41[2]})` }); setV17($('heldV41'), { html: '' }); }
  if (i === 3) { setV17($('front3V41'), { html: wheatV41(0) }); setV17($('treeV41'), { at: `translate(${BUSYTREE_V41}) scale(.8)` }); }
}
function deckV41(svg, sag) {
  const a = (16 * sag).toFixed(2);
  setV17(svg.querySelector('.deckLV41'), { at: `translate(300,${DECK_V41}) rotate(${a})` }); setV17(svg.querySelector('.deckRV41'), { at: `translate(900,${DECK_V41}) scale(-1,1) rotate(${a})` });
}

function tapRunV41(c) {
  const svg = c.svg, now = svg.placeV41 === undefined ? 3 : svg.placeV41, next = (now + 1) % 4, $ = q => svg.querySelector('.' + q);
  const run = [1500, 1300, 1050, 800][next], ms = run + [4000, 4300, 4000, 4700][next], way = next ? 1 : -1;
  const king = (i, P) => moveV32(svg, 'kingV41', AGES_V41[i], P);
  // the run: t from the start. He goes right, and the years go by; or, to
  // begin again, he goes left, all the way back to being a boy.
  const running = t => {
    const q = t / run, p = now + (next - now) * partV32(t, 60, run - 40), i = way > 0 ? (q < .5 ? now : next) : 3 - Math.min(3, Math.floor(q * 4));
    lookV41(svg, p);
    const mid = 600, x = q < .2 ? STAND_V41[now] + (mid - STAND_V41[now]) * q * 5 : q > .8 ? mid + (STAND_V41[next] - mid) * (q - .8) * 5 : mid;
    king(i, ageV41(i, { x, face: way, walk: t / [300, 250, 210, 170][i], lean: 20, up: 12 * Math.abs(Math.sin(t / 75)), mouth: 'grin', near: { rest: [34 + 12 * Math.sin(t / 60), -AGES_V41[i].H * .5], hand: 'fist' }, far: { rest: [-26 - 12 * Math.sin(t / 60), -AGES_V41[i].H * .5], hand: 'fist' }, look: [.9, 0] }));
    setV17($('whooshV41'), { html: q > .06 && q < .94 ? flyingV41(q * (run / 1100), way) : '', op: q > .85 ? f((.94 - q) / .09) : 1 });
    if (next === 2 && q > .5) gearAt(x + 150, 500 - 12 * Math.abs(Math.sin(t / 75)), t / 4); else setV17($('heldV41'), { html: '' });
  };
  const gearAt = (x, y, a) => setV17($('heldV41'), { html: g(`translate(${f(x)},${f(y)}) rotate(${f(a)})`, tpGearStopped5(8, 'sage1', 22.5)) });

  const jobs = [
    // a boy, and a bucket
    t => {
      const hits = [1750, 2150], drip = (t0) => { const q = (t - t0) / 330; return q > 0 && q < 1 ? dropV41(HOLE_V41[0] - 6, HOLE_V41[1] + 14 + 92 * q * q, 1.1) : ''; }, grow = [0, 620, 1160].map(a => t > a && t < a + 130 ? dropV41(HOLE_V41[0] - 4, HOLE_V41[1] + 8, (t - a) / 130) : '').join('');
      const wet = [480, 1100, 1640].some(a => t > a && t < a + 240), plug = t > 1380, hit = Math.max(hopV32(t, hits[0] - 110, hits[0] + 110), hopV32(t, hits[1] - 110, hits[1] + 110));
      setV17($('dripV41'), { html: t < 1700 ? grow + drip(150) + drip(770) + drip(1310) + (wet ? pth('M618 634 l-16 -12 M634 626 v-18 M652 634 l14 -12', 'none', 5, TP.woad[0]) : '') : '' });
      setV17($('plugV41'), { op: plug ? 1 : 0, at: `translate(${t < hits[0] ? -14 : t < hits[1] ? -6 : 0},0)` }); setV17($('gapV41'), { op: plug ? 0 : 1 });
      setV17($('duckV41'), { html: duckV41(wet ? 'wet' : t > 2700 ? 'up' : ''), at: `translate(${DUCK_V41[0]},${f(730 - 6 * hopV32(t, 3000, 3300))})` });
      const proud = t > 2500;
      king(0, ageV41(0, { lean: proud ? 0 : 7, near: proud ? { rest: [30, -62], hand: 'fist' , item: g('rotate(18)', tpMallet()) } : { at: [574 + 6 * hit, 604], hand: 'grip', turn: -20, item: g(`rotate(${f(-34 + 84 * hit)})`, tpMallet()) },
        far: t > 900 && t < 1700 ? { at: [HOLE_V41[0] - 34, HOLE_V41[1] + 2], hand: 'fist', turn: 0 } : { rest: [-14, -66], hand: 'fist' }, look: proud ? [.6, .9] : [.9, .5], mouth: proud ? 'grin' : hit > .3 ? 'line' : 'o', brow: hit > .1 ? 'down' : 'up', eyes: t > 2500 && t < 3100 ? 'happy' : 'open', up: 14 * hopV32(t, 2450, 2850, 2) }));
    },
    // a man, and a bridge
    t => {
      const down = 420, lift = 1250, kick = 1650, sag = t < down ? 1 : 1 - partV32(t, down, lift) * 1.06 + .06 * partV32(t, kick, kick + 120) + .1 * wobbleV32(t, kick + 100, 500, 2);
      deckV41(svg, sag); const Y = DECK_V41 + 8 + 82 * sag;
      setV17($('propV41'), { at: `translate(618,742) rotate(${f(58 * (1 - partV32(t, kick - 60, kick + 110)))})` });
      // (the sheep goes over as soon as she dares)
      const q = partV32(t, 2250, 3900), sx = 236 + 740 * q;
      setV17($('sheepV41'), { at: `translate(${f(sx)},${f(DECK_V41 - (q > 0 && q < 1 ? 12 * Math.abs(Math.sin(t / 85)) : 0) - 24 * hopV32(t, kick + 100, kick + 400))})` });
      const held = t < 1950, kf = hopV32(t, kick - 220, kick + 240);
      king(1, ageV41(1, { lean: keyV17(t, [[0, 10], [down, 38], [lift, 12], [1950, 12], [2250, 0]]), drop: keyV17(t, [[0, 0], [down, 16], [lift, 0]]), feet: [[-18, 0, 0], [13 + 20 * kf, -20 * kf, -18 * kf]],
        near: held ? { at: [646, t < down ? Y + 10 : Y + 14], hand: 'flat', turn: 0 } : { rest: [-4, -76], hand: 'fist' }, far: held ? { at: [618, Y + 14], hand: 'flat', turn: 0 } : t > 2250 && t < 3900 ? { at: [610, 330 + 10 * Math.sin(t / 90)], hand: 'open', turn: -40 } : { rest: [-10, -76], hand: 'fist' },
        mouth: t > down && t < lift ? 'line' : 'grin', brow: t > down && t < kick ? 'down' : 'up', eyes: t > 2300 && t < 3600 ? 'happy' : 'open', look: held ? [.8, .7] : [.9, .3] }));
    },
    // going grey, and a clock
    t => {
      const on = 450, strike = [1750, 2600], p = [596 + 150, 500], at = keyV17(t, [[0, p], [on, GEARS_V41[1]]]), a = t < on + 60 ? 0 : (t < strike[0] ? t - on : strike[0] - on + (t - strike[0]) * .25) * .22;
      gearAt(at[0], at[1], a);
      setV17($('gear0V41'), { at: `translate(${GEARS_V41[0]}) rotate(${f(-a)})` }); setV17($('gear2V41'), { at: `translate(${GEARS_V41[2]}) rotate(${f(-a)})` });
      const w = partV32(t, on + 100, strike[0]); setV17($('handsV41'), { html: handsV41(140 + 220 * w, 235 + 125 * w + 1440 * w) });
      const ring = Math.max(0, ...strike.map(s => t > s ? 1 - (t - s) / 850 : 0));
      setV17($('bellV41'), { at: `translate(${CLOCK_V41[0]},104) rotate(${f(t > strike[0] - 150 ? 22 * Math.sin((t - strike[0]) / 136) * Math.min(1, ring + .15) * (t > 3700 ? 0 : 1) : 0)})` });
      const loud = strike.some(s => t > s && t < s + 560), pushing = t < 700;
      king(2, ageV41(2, { x: STAND_V41[2] - 44 * partV32(t, 800, 1200), lean: pushing ? 8 + 12 * partV32(t, 0, on) : loud ? 10 : 0, drop: loud ? 6 : 0, near: pushing ? { at: [at[0] - 42, at[1] + 6], hand: 'flat', turn: 0 } : loud ? { at: [STAND_V41[2] - 20, 322], hand: 'flat', turn: -80, bend: -1 } : { rest: [10, -78], hand: 'fist' }, far: pushing ? { at: [at[0] - 40, at[1] - 16], hand: 'flat', turn: 0 } : loud ? { at: [STAND_V41[2] - 62, 322], hand: 'flat', turn: -80, bend: -1 } : { rest: [-12, -78], hand: 'fist' },
        head: pushing ? 0 : -12, look: pushing ? [.9, .4] : [.7, -.9], eyes: loud ? 'shut' : t > 3200 && t < 3800 ? 'happy' : 'open', mouth: loud ? 'ow' : 'grin' }));
    },
    // and old, and all four at once
    t => {
      const sit = 300, on = t > sit && t < 3900, e = on ? Math.min(1, (t - sit) / 200, (3900 - t) / 200) : 0, hit = on ? Math.max(0, Math.sin((t - sit) / 62)) * e : 0, tread = on ? Math.max(0, Math.sin((t - sit) / 46)) * e : 0;
      const tip = keyV17(t, [[sit, 0], [sit + 250, 1], [3500, 1], [3800, 0]]), grow = partV32(t, 700, 3300), turn = keyV17(t, [[sit + 100, 0], [3900, 360]]);
      setV17($('bigGearV41'), { at: `translate(${BIGGEAR_V41}) rotate(${f(turn)})` }); setV17($('smallGearV41'), { at: `translate(${SMALLGEAR_V41}) rotate(${f(22.5 - turn * 2)})` });
      setV17($('front3V41'), { html: wheatV41(grow) });
      const tk = .8 + .9 * partV32(t, 500, 3200); setV17($('treeV41'), { at: `translate(${BUSYTREE_V41}) scale(${f((tk + .05 * tread) * 100) / 100},${f((tk - .04 * tread) * 100) / 100})` });
      setV17($('potV41'), { at: `translate(${POT_V41}) rotate(${f(34 * tip)} 36 84)` });
      let pour = ''; if (tip > .8) for (let i = 0; i < 6; i++) { const q = ((t / 420 + i / 6) % 1); pour += dropV41(842 + 62 * q, 652 - 20 * q + 92 * q * q, .9); }
      setV17($('pourV41'), { html: pour });
      const page = on ? ((t - sit) % 900) / 340 : 0; setV17($('readerV41'), { html: owlReaderV41(page > 0 && page < 1 ? page : 0) });
      const shake = on ? Math.sin(t / 58) * e : 0;
      moveV17(svg, 'farmerV41', FARMER_V41, farmerV41({ near: { at: [SHAKE_V41[0] + 14, SHAKE_V41[1] + 26 * shake], hand: 'fist', turn: 184 }, up: on ? 7 * Math.abs(shake) : 0, eyes: t < 3900 && on && (t % 900) < 300 ? 'wide' : 'happy' }));
      king(3, busyV41(hit, shake, tread, tip, t < sit ? { up: SEAT_V41 * partV32(t, 0, sit) + 46 * hopV32(t, 0, sit), feet: [[-20, 8, 0], [30, 4, 0]] } : { look: [.9, -.5], head: on ? 3 * Math.sin(t / 90) : 0, eyes: t > 3900 && t < 4500 ? 'happy' : 'open', crown: on ? [0, -5 * hit, 4 * Math.sin(t / 62)] : [0, 0, 0] }));
    }
  ];
  const ok = playV17(c, ms, run + [2900, 3000, 2000, 2400][next], t => {
    if (!svg.readyV41) { svg.readyV41 = true; brokenV41(svg, next); if (next !== 3) setV17($('heldV41'), { html: '' }); }
    if (t < run) return running(t);
    lookV41(svg, next); setV17($('whooshV41'), { html: '' });
    jobs[next](t - run);
    if (t >= ms) { svg.placeV41 = next; svg.readyV41 = false; }
  });
  if (!ok) return;
  c.pop(next ? 360 : 600, next ? 190 : 150, ['whoosh! back to when he was a boy…', 'whoosh!', 'whoosh!', 'WHOOSH!'][next], [54, 76, 86, 100][next], 60);
  if (next === 0) { c.pop(500, 668, 'plip', 46, run + 480); c.pop(500, 668, 'plip', 46, run + 1100); c.pop(640, 400, 'tonk!', 62, run + 1750); c.pop(880, 650, '…all dry!', 56, run + 2700); }
  if (next === 1) { c.pop(720, 480, 'clunk!', 70, run + 1680); c.pop(700, 420, 'baa!', 60, run + 2900); }
  if (next === 2) { c.pop(1060, 560, 'click!', 56, run + 430); c.pop(1080, 250, 'DONG!', 96, run + 1750); c.pop(1080, 250, 'DONG!', 96, run + 2600); }
  if (next === 3) { c.pop(296, 176, 'tonk tonk tonk!', 50, run + 500); c.pop(350, 660, 'pat pat!', 46, run + 1100); c.pop(980, 620, 'splish!', 50, run + 1500); c.pop(960, 190, 'hello, hello!', 54, run + 2000); }
}
