/* =====================================================================
   PART SEVEN, PAGE 1: THE QUEUE AT THE DOOR
   A bright autumn morning at the manor's front door, about two years after
   Part Six: the mountain behind at its saplings stage. The prince answers
   questions at a big table on the steps; a happy queue runs down the drive
   to him, each with their question in a bubble; and up the drive gallops
   the king's messenger with an even harder one.
   ===================================================================== */

// The robbers in their new hats (Part Six), always, from now on: the same
// shapes as their old ones, so they are known at once, but whole and
// clean, with a band round each.
function newFloppyHat7(r) {
  return pth(`M${f(-r * 1.05)} 0 C${f(-r * .9)} ${f(-r * 1.2)} ${f(-r * .5)} ${f(-r * 2.1)} ${f(r * .1)} ${f(-r * 2.3)} C${f(r * .7)} ${f(-r * 2.5)} ${f(r * 1.5)} ${f(-r * 2.1)} ${f(r * 1.8)} ${f(-r * 1.5)} C${f(r * 1.6)} ${f(-r * 1.6)} ${f(r * 1.1)} ${f(-r * 1.8)} ${f(r * .7)} ${f(-r * 1.6)} C${f(r * .9)} ${f(-r * 1.0)} ${f(r * 1.0)} ${f(-r * .5)} ${f(r * 1.05)} 0 Q0 ${f(r * .2)} ${f(-r * 1.05)} 0Z`, '#3f7a52', 2.4) +
    pth(`M${f(-r * .98)} ${f(-r * .22)} Q0 ${f(-r * .02)} ${f(r * .98)} ${f(-r * .22)} L${f(r * .9)} ${f(-r * .52)} Q0 ${f(-r * .32)} ${f(-r * .9)} ${f(-r * .52)}Z`, '#b5243a', 1.6) +
    ell(0, 0, r * 1.38, r * .26, '#2f6040', 2.2);
}
function newBigHat7(cx, cy, r) {
  const hat = pth(`M${f(-r * .96)} 0 C${f(-r * 1.0)} ${f(-r * 1.3)} ${f(r * 1.0)} ${f(-r * 1.3)} ${f(r * .96)} 0Z`, '#34507a', 2.4) +
    pth(`M${f(-r * .96)} ${f(-r * .06)} Q0 ${f(r * .1)} ${f(r * .96)} ${f(-r * .06)} L${f(r * .94)} ${f(-r * .3)} Q0 ${f(-r * .16)} ${f(-r * .94)} ${f(-r * .3)}Z`, '#d9a93a', 1.4) +
    pth(`M${f(-r * 2.0)} ${f(r * .06)} C${f(-r * 1.6)} ${f(-r * .34)} ${f(r * 1.6)} ${f(-r * .34)} ${f(r * 2.0)} ${f(r * .06)} C${f(r * 1.6)} ${f(r * .4)} ${f(-r * 1.6)} ${f(r * .4)} ${f(-r * 2.0)} ${f(r * .06)}Z`, '#2c4466', 2.4);
  return g(`translate(${f(cx)},${f(cy - r * .5)})`, hat);
}
const ROBBER_TALL7 = Object.assign({}, ROBBER_TALL, { more: (cx, cy, r) => tallRobberFace(cx, cy, r) + g(`translate(${f(cx)},${f(cy - r * .62)})`, newFloppyHat7(r)) });
const ROBBER_SHORT7 = Object.assign({}, ROBBER_SHORT, { more: newBigHat7 });

// The king's messenger: crimson and gold, the king's colours.
const KING_RIDER7 = {
  H: 250, headR: 22, torso: .31, skin: '#f0c6a0', hair: '#6a4a2a', hairStyle: 'short', hat: 'cap', hatCol: '#9e2b2f',
  shirt: '#f4ecd6', vest: '#9e2b2f', coat: true, pants: '#5a2a24', shoes: '#3a2a1e'
};
// A letter folded and sealed with the king's red wax and a gold ribbon.
// Centred on (0, 0).
function kingsLetter7() {
  return rct(-16, -10, 32, 20, '#fbf6ea', 1.4, SEPIA) + pth('M-16 -10 L0 2 L16 -10', 'none', 1, SEPIA) + ln(-16, 6, 16, 6, '#d9a93a', 2) + circ(0, 2, 4.6, '#b5243a', 1, SEPIA) + circ(-1, 1, 1.4, '#e8606a', 0, 'none');
}
// A herald's long horn, its mouth at the end. Held at (0, 0).
function horn7() {
  return pth('M0 0 L-6 -50 L-14 -58 L-2 -58 L-2 -52 L4 0Z', '#e8c050', 1.4, SEPIA) + ln(-3, -20, 3, -20, '#9e2b2f', 3);
}
// The king's messenger galloping up the drive on the king's horse,
// holding up the letter, his horn at his lips... or rather, ready: facing
// right (flip it to come the other way). Origin under the horse's middle.
function kingsRider7() {
  const sc = .6, sp = KING_RIDER7;
  const rider = g(`translate(-2,${f(-182 + 128 * sc)}) scale(${sc})`, person(sp, { arms: { L: 'down', R: 'up' }, held: { R: g('scale(1.7)', kingsLetter7()) }, face: { eyes: 'open', mouth: 'grin' } }));
  let s = rider + gallopHorse('#8a5a3a');
  s += limb('M0 -172 L34 -138 L26 -104', 16, sp.pants) + ell(34, -100, 14, 7, sp.shoes, 2) + ln(14, -186, 26, -102, '#6b5a4a', 1.6);
  return s;
}

// A thought bubble, (x, y) its middle, w by h, with its little trail of
// puffs down to (tx, ty) (the top of the thinker's head). inner: drawn in
// the middle.
function thoughtBubble7(x, y, w, h, tx, ty, inner) {
  const bumps = [];
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; bumps.push([x + Math.cos(a) * w * .42, y + Math.sin(a) * h * .38, Math.min(w, h) * .2]); }
  let s = '';
  for (const [bx, by, br] of bumps) s += circ(bx, by, br, '#fffdf6', 2.2, SEPIA);
  s += ell(x, y, w * .44, h * .4, '#fffdf6', 0, 'none');
  for (const [bx, by, br] of bumps) s += circ(bx, by, br - 1.1, '#fffdf6', 0, 'none');
  for (const t of [.45, .72]) s += circ(x + (tx - x) * t, y + h * .3 + (ty - y - h * .3) * t, 7 - t * 5, '#fffdf6', 1.8, SEPIA);
  return s + inner;
}
// What each one is wondering, drawn small for a bubble, centred on (0, 0).
function flies7(n = 3) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * 15, y = (i % 2 ? -6 : 5);
    s += ell(x - 3, y - 5, 4.6, 2.6, 'rgba(220,235,245,.9)', 1, SEPIA, { transform: `rotate(-30 ${x - 3} ${y - 5})` }) + ell(x + 3, y - 5, 4.6, 2.6, 'rgba(220,235,245,.9)', 1, SEPIA, { transform: `rotate(30 ${x + 3} ${y - 5})` }) + ell(x, y, 3.2, 4.2, '#2a2a30', 1, INK);
  }
  return s;
}
function query7(x, y) { return note(x, y, '?', 26, 'middle'); }

// The table on the steps: a green cloth to the ground with a gold fringe,
// papers, a big book, and the inkpot with the robin's spot on its lid.
// (0, 0) the middle of the front edge of its top, w wide.
const P7_TABLE71 = { x: 236, y: 474, w: 200 };
function doorTable7(w) {
  const h = 66;
  let s = pth(`M${-w / 2} 0 L${w / 2} 0 L${w / 2 + 6} ${h} L${-w / 2 - 6} ${h}Z`, '#3f6a4e', 2.4);
  for (let x = -w / 2; x < w / 2; x += 9) s += ln(x + 2, h - 2, x + 2, h + 4, '#d9a93a', 2);
  s += pth(`M${-w / 2 - 4} -10 L${w / 2 + 4} -10 L${w / 2} 2 L${-w / 2} 2Z`, '#4f7a5c', 2.2) + ln(-w / 2, 2, w / 2, 2, GOLD, 3);
  // papers, and a book lying open
  s += g('translate(-56,-12) rotate(-4)', rct(-22, -6, 44, 8, '#fbf6ea', 1.4, SEPIA)) + g('translate(-50,-17) rotate(6)', rct(-20, -5, 40, 7, '#f2ead6', 1.4, SEPIA));
  s += g('translate(40,-18) scale(.9)', openBook(22, '#8e2f2a'));
  // the inkpot, and a spare quill in it
  s += rct(70, -26, 18, 16, '#2a2a3a', 1.6, INK, { rx: 3 }) + rct(67, -30, 24, 5, '#3a3a4a', 1.4, INK, { rx: 2 });
  s += pth('M84 -28 C92 -50 104 -62 112 -70 C104 -56 96 -44 86 -28Z', '#fbf6ea', 1.2, SEPIA);
  return s;
}
// A quill, held at (0, 0), its nib down.
function quill7() {
  return pth('M0 6 L2 -6 C10 -20 22 -34 30 -44 C22 -30 12 -16 4 -4Z', '#fbf6ea', 1.2, SEPIA) + ln(0, 8, 2, -4, INK, 1.4);
}
// The gold chain of office, across the prince's shoulders with a medal at
// the front, over a person drawn at (0, 0).
function chainOfOffice7(sp) {
  const H = sp.H, r = sp.headR, shY = -H + r * 2.07 + H * .03, shW = H * .14;
  const pts = [];
  for (let i = 0; i <= 12; i++) { const t = i / 12, x = -shW * .82 + t * shW * 1.64; pts.push([x, shY + 2 + Math.sin(t * Math.PI) * H * .1]); }
  let s = '';
  for (const [x, y] of pts) s += circ(x, y, 3.2, GOLD, 1.2);
  return s + circ(0, shY + H * .125, 7.5, GOLD, 1.6) + circ(0, shY + H * .125, 3, '#b5243a', 1);
}

// Where everyone stands on page 1 (feet, and how big). The queue starts at
// the table and runs down the drive towards us.
const P7_HOUSE71 = { x: 206, y: 456, k: .9 };
const P7_PRINCE71 = { x: 236, y: 548, k: .7 };
const P7_QUEUE71 = [
  { sp: 'turnip', x: 404, y: 566, k: .7, bubble: [400, 318, 108, 84] },
  { sp: 'field', x: 530, y: 612, k: .7, bubble: [540, 308, 108, 84] },
  { sp: 'cutters', x: 800, y: 694, k: .74, bubble: [740, 392, 116, 90] },
  { sp: 'robbers', x: 1000, y: 772, k: .76, bubble: [940, 446, 112, 90] }
];
const P7_COW71 = { x: 700, y: 600, k: 1.24 };
const P7_RIDER71 = { x: 1112, y: 474, k: .42 };

// Page 1: "And whenever the people of the northern lands had a hard
// question, they knew just who to ask." Tap the queue: their bubbles
// swell one after another, each with its question. Tap the messenger:
// "toot-toot!" and his horse tosses its head. Tap the cow: "bzz", the
// flies whirl round her and she flicks her tail.
function p7Page1() {
  const H = P7_HOUSE71, P = P7_PRINCE71, T = P7_TABLE71, C = P7_COW71, Rd = P7_RIDER71;
  let s = rct(-10, -10, 1220, 820, 'url(#skyDay)', 0, 'none') + cloud(760, 92, 130) + cloud(1080, 150, 100);
  // the mountain behind, a year further on than Part Six's end: young
  // trees coming up through last year's seed
  s += mountain6('saplings', { season: 'autumn', cx: 900, by: 456, w: 720, carts: [.94, .04] });
  // the lawn, the gravel drive running off to the right (where the
  // messenger comes from) and widening down to us
  s += pth('M-10 430 C300 442 700 436 1210 426 L1210 810 L-10 810Z', '#a6b864', 0, 'none');
  s += pth('M-10 430 C300 442 700 436 1210 426', 'none', 2.4, '#6e7a3a');
  const drive = `M${H.x - 100} ${H.y + 4} C500 ${H.y + 4} 820 456 1210 444 L1210 476 C980 488 900 520 1210 620 L1210 810 L640 810 C620 700 440 560 ${H.x + 100} ${H.y + 12}Z`;
  s += pth(drive, '#dccaa0', 2.4) + pth(drive, 'url(#hatchFine)', 0, 'none', { opacity: .12 });
  // the house; in front, the young lime the two of them planted, gold for
  // autumn, and fallen leaves on the lawn
  s += g(`translate(${H.x},${H.y}) scale(${H.k})`, fineLines(manorHouse({}) + lordFlag7(), .5));
  s += sapling6('lime', 70, 640, 190, 'autumn');
  const q = rng(711);
  for (let i = 0; i < 40; i++) { const x = q() * 1200, y = 470 + q() * 330; if (x > 300 && x < 1210 && y > 470 + (x - 300) * .1) continue; s += ell(x, y, 4, 2.4, ['#e0c048', '#c8762e', '#b5502a'][i % 3], .8, SEPIA, { transform: `rotate(${f(q() * 180)} ${f(x)} ${f(y)})` }); }
  // the king's messenger, coming up the drive at a gallop
  s += `<g data-tap="toot71" data-px="${Rd.x}" data-py="${Rd.y - 120}">${rct(Rd.x - 90, Rd.y - 130, 180, 136, 'transparent', 0, 'none')}<g class="gallop71">${g(`translate(${Rd.x},${Rd.y}) scale(${-Rd.k},${Rd.k})`, kingsRider7())}</g></g>`;
  // the prince at his table, cape on, chain of office round his neck,
  // quill in hand; the table hides him from the waist down
  const prince = person(PRINCE, { arms: { L: 'gesture', R: 'book' }, held: { R: g('rotate(10)', quill7()) }, face: { eyes: 'open', look: 1, mouth: 'smile' } }) + chainOfOffice7(PRINCE);
  s += `<clipPath id="tableClip71"><rect x="0" y="0" width="1200" height="${T.y + 4}"/></clipPath><g clip-path="url(#tableClip71)">${g(`translate(${P.x},${P.y}) scale(${P.k})`, prince)}</g>`;
  s += g(`translate(${T.x},${T.y})`, doorTable7(T.w));
  // the queue: the turnip farmer with his hen, the field farmer leading
  // his cow, two woodcutters with their axes, and the two robbers
  const Q = P7_QUEUE71;
  const at = (i, svg) => g(`translate(${Q[i].x},${Q[i].y}) scale(${Q[i].k})`, svg);
  const shadow = (x, y, w) => ell(x, y + 2, w, 7, 'rgba(60,50,20,.18)', 0, 'none');
  let queue = '';
  queue += shadow(Q[0].x, Q[0].y, 50) + at(0, person(TURNIP_FARMER, { arms: { L: 'carry', R: 'carry' }, between: hen(0, -TURNIP_FARMER.H * .42, 1.5, true, '#c8763a'), face: { eyes: 'open', look: -1, mouth: 'smile' } }));
  // the cow comes behind her farmer, with flies round her head
  const cowSvg = cow(0, 0, 1, false).replace(/<path d="M60 -74 Q76 -64 72 -34"[^>]*\/>/, '').replace(/<path d="M72 -38 Q66 -26 72 -22 Q80 -26 74 -38Z"[^>]*\/>/, '');
  const tail = pth('M60 -74 Q76 -64 72 -34', 'none', 3, INK) + pth('M72 -38 Q66 -26 72 -22 Q80 -26 74 -38Z', '#6b4a2e', 1.4, INK);
  const fly = (x, y, d) => `<g class="fly71" style="--d:${d}s">${g(`translate(${x},${y}) scale(.7)`, flies7(1))}</g>`;
  queue += `<g data-tap="cow71" data-px="${C.x}" data-py="${C.y - 160}">${g(`translate(${C.x},${C.y}) scale(${C.k})`, cowSvg + `<g class="tail71">${tail}</g>` + fly(-96, -116, 0) + fly(-58, -122, .2) + fly(-80, -134, .4))}</g>`;
  queue += shadow(Q[1].x, Q[1].y, 50) + at(1, person(FIELD_FARMER, { arms: { L: 'hold', R: 'carry' }, face: { eyes: 'open', look: -1, mouth: 'smile' } }));
  // a rope from his hand to her halter
  queue += pth(`M${Q[1].x + 40} ${Q[1].y - 120} Q${(Q[1].x + C.x) / 2 + 10} ${Q[1].y - 80} ${C.x - 84} ${C.y - 92}`, 'none', 2.4, '#8a6a3c');
  queue += shadow(Q[2].x, Q[2].y, 50) + at(2, person(CUTTER_BIG, { arms: { L: 'down', R: 'hammer' }, held: { R: g('rotate(-30)', axe(0)) }, face: { eyes: 'open', look: -1, mouth: 'grin' } }));
  queue += shadow(Q[2].x + 92, Q[2].y + 14, 46) + g(`translate(${Q[2].x + 92},${Q[2].y + 14}) scale(${Q[2].k})`, person(CUTTER_THIN, { arms: { L: 'hip', R: 'down' }, face: { eyes: 'open', look: -1, mouth: 'smile' } }));
  queue += shadow(Q[3].x, Q[3].y, 52) + at(3, person(ROBBER_TALL7, { arms: { L: 'down', R: 'hold' }, face: { eyes: 'open', look: -1, mouth: 'smile' } }));
  queue += shadow(Q[3].x + 108, Q[3].y + 22, 50) + g(`translate(${Q[3].x + 108},${Q[3].y + 22}) scale(${Q[3].k})`, person(ROBBER_SHORT7, { arms: { L: 'book', R: 'book' }, held: { L: g('translate(18,-4)', closedBook(34, 44, '#4f7d3a')) }, face: { eyes: 'open', look: -1, mouth: 'smile' } }));
  // their questions: the hen that won't lay, the flies, which tree to
  // fell, and the book they want to read
  const inner = [
    g('translate(0,10)', hen(0, 14, 1.1, false, '#c8763a')) + query7(36, -8),
    flies7(3) + query7(32, 10),
    g('translate(-8,24)', littleFir6(0, 0, 54)) + query7(30, 12),
    g('translate(-6,6)', openBook(20, '#4f7d3a')) + query7(32, 10)
  ];
  const heads = [[Q[0].x, Q[0].y - 150], [Q[1].x, Q[1].y - 206], [Q[2].x + 20, Q[2].y - 200], [Q[3].x + 20, Q[3].y - 236]];
  let bubbles = '';
  Q.forEach((q2, i) => { const [bx, by, bw, bh] = q2.bubble; bubbles += `<g class="ask71" style="--n:${i}">${thoughtBubble7(bx, by, bw, bh, heads[i][0], heads[i][1], g(`translate(${bx},${by})`, inner[i]))}</g>`; });
  s += `<g data-tap="queue71" data-px="${Q[0].x}" data-py="${Q[0].y - 260}">${queue}${bubbles}</g>`;
  return s;
}
function tapQueue71(c) {
  c.once(c.pg, 'asking71', 3200);
}
function tapToot71(c) {
  c.once(c.el, 'tooting71', 1500);
  c.pop(P7_RIDER71.x - 70, P7_RIDER71.y - 140, 'toot-toot!', 32);
}
function tapCow71(c) {
  c.once(c.el, 'buzzing71', 1800);
  c.pop(P7_COW71.x - 70, P7_COW71.y - 190, 'bzz', 30);
}

/* ---------- beside page 1: hens behind the cows ---------- */
// A hen house on wheels, side on, its door and ramp on the left. Its feet
// (the wheels' bottoms) at (0, 0).
function henHouse7() {
  let s = pth('M-46 -22 L-46 -70 L0 -96 L46 -70 L46 -22Z', '#c98a4a', 2.2, SEPIA);
  for (let y = -64; y < -24; y += 9) s += ln(-44, y, 44, y, '#a06a34', 1);
  s += pth('M-54 -68 L0 -102 L54 -68', 'none', 7, SEPIA) + pth('M-54 -68 L0 -102 L54 -68', 'none', 4, '#8e2f2a');
  s += rct(-30, -50, 16, 26, '#5a3a22', 1.6, SEPIA) + pth('M-30 -24 L-62 0', 'none', 5, SEPIA) + pth('M-30 -24 L-62 0', 'none', 3, '#d9b47c');
  for (const x of [-28, 28]) s += circ(x, -12, 12, '#f0e0b8', 2.2, SEPIA) + circ(x, -12, 3, SEPIA, 0, 'none') + ln(x - 8, -12, x + 8, -12, SEPIA, 1.2) + ln(x, -20, x, -4, SEPIA, 1.2);
  return s + ln(46, -26, 70, -18, SEPIA, 3) + circ(72, -18, 3, SEPIA, 0, 'none');
}
// A cowpat on the grass, w across; grubs: the little white grubs in it.
function cowpat7(x, y, w, grubs) {
  let s = ell(x, y, w / 2, w * .16, '#6b4a2a', 1.4, SEPIA) + ell(x - w * .06, y - w * .08, w * .3, w * .1, '#7d5a34', 1.2, SEPIA);
  if (grubs) for (const [dx, dy] of [[-.2, -.06], [.05, -.1], [.22, -.02], [-.02, .04]]) s += ell(x + dx * w, y + dy * w, 2.4, 1.4, '#fbf6ea', .6, SEPIA);
  return s;
}

// Page 1, beside the words: the answer to the field farmer's question.
// The cows graze a strip of pasture and move on; three days behind them
// comes the hen house on wheels, and the hens scratch the cowpats apart
// and eat the fly grubs in them before the grubs can turn into flies,
// spreading the dung over the grass as they go. (From Aaron's own farm.)
function p7Vig1() {
  let s = vigSheet('Hens Behind the Cows', 701, 30);
  const gy = 316;
  // the strip of pasture
  s += pth(`M40 ${gy} C200 ${gy - 6} 400 ${gy + 4} 560 ${gy - 2} L560 ${gy + 30} L40 ${gy + 30}Z`, '#a6c46a', 2, SEPIA);
  const q = rng(7011);
  for (let i = 0; i < 16; i++) s += grassTuft6(52 + i * 33 + q() * 10, gy + 4 + q() * 20, 12, '#7aa650', 7012 + i);
  // the cows, moving on to fresh grass on the left, a fly or two round
  // the new pats behind them
  s += cow(98, gy + 2, .62, false) + cow(214, gy + 8, .56, false);
  s += cowpat7(270, gy + 12, 30, false) + g(`translate(272,${gy - 24}) scale(.8)`, flies7(2));
  // the old pats, three days on, full of grubs
  for (const [x, dy, w] of [[330, 16, 36], [386, 10, 32], [436, 18, 36]]) s += cowpat7(x, gy + dy, w, true);
  // the hens, scratching them apart, and their house on wheels behind them
  s += g(`translate(500,${gy + 4}) scale(1.02)`, henHouse7());
  s += hen(338, gy + 14, 1.35, true) + hen(398, gy + 8, 1.3, false, '#c8763a') + hen(452, gy + 16, 1.35, true, '#e8d9b8');
  // spread dung: dark crumbs flung over the grass behind the hens
  for (let i = 0; i < 16; i++) s += circ(306 + q() * 170, gy + 6 + q() * 20, 1.8, '#6b4a2a', 0, 'none');
  // the labels
  s += note(150, 154, 'the cows move on', 24, 'middle') + arrow7(204, 174, 96, 174, SEPIA, 2.4);
  s += note(360, 210, 'three days later', 24, 'middle');
  s += pth(`M244 222 L244 234 M244 228 L456 228`, 'none', 2, SEPIA) + arrow7(300, 228, 456, 228, SEPIA, 2);
  s += note(300, 382, 'the hens eat the grubs before', 24, 'middle') + note(300, 408, 'they turn into flies, and spread', 24, 'middle') + note(300, 434, 'the dung on the grass', 24, 'middle');
  s += note(300, 474, 'Hens three days behind the cows mean far fewer flies.', 24, 'middle');
  return s;
}
