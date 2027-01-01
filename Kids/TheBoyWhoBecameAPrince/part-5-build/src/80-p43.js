/* =====================================================================
   PAGE 43: “Food, coins and wisdom!” said the king, waking up with a jump
   - the king just woken, and his big counting hand
   - three round woven pictures, one for each finger
   - the page, and what the taps do
   - beside the words: Three Ways to Save
   (headTurnV28, showV28, runV28 and the like are in 80-p28.js)
   ===================================================================== */

/* ---------- the king, just woken ---------- */

// His head, at (0,0), e.yawn: with his mouth as wide as it goes: white hair and beard sticking out on the side he slept
// on, the marks of the cushion on that cheek, and his crown half off.
function wokenHeadV43(e, k) {
  const r = KING.headR, plain = face(0, 0, r, e), P = (x, y) => `${f(x * r)} ${f(y * r)}`;
  const tufts = pth(`M${P(-.7, -.7)} L${P(-1.34, -.92)} L${P(-1.16, -.58)} L${P(-1.72, -.5)} L${P(-1.3, -.2)} L${P(-1.78, .1)} L${P(-1.24, .2)} L${P(-1.5, .56)} L${P(-.8, .5)}Z`, KING.hair, 2.5) +
    pth(`M${P(-1.0, -.56)} L${P(-1.4, -.46)} M${P(-1.06, -.1)} L${P(-1.46, .06)}`, 'none', 1.2, 'rgba(120,110,95,.6)');
  const creases = pth(`M${P(-.8, .02)} l${P(.12, .16)} M${P(-.86, .16)} l${P(.12, .16)}`, 'none', 1.3, 'rgba(190,80,60,.75)');
  const wide = e.yawn ? ell(k * r * .17, r * .62, r * .24, r * .3, '#7a2a24', 2.2) + ell(k * r * .17, r * .78, r * .14, r * .1, '#e0808a', 0, 'none') : '';
  return tufts + head(KING_BARE_V28, 0, 0, r, e).replace(plain, () => beardV28(r, 1) + g(`translate(${f(k * r * .17)},0)`, plain)) + wide + creases + g(`translate(${f(k * r * .1)},0)`, moustacheV28(r)) +
    g(`translate(${f(r * .16)},${f(-r * .02)}) rotate(17)`, courtHat(KING, 0, 0, r));
}
// His hand, held right out towards us, palm to us, so it is much the nearest
// and biggest thing in the picture. Its wrist at (0,0), about 290 tall. Each
// finger is a tap of its own. His little finger is tucked under his thumb.
const FINGERS_V43 = [[-42, -122, -15, 118], [0, -134, -1, 130], [41, -124, 13, 116]];
function fingerV43(i) {
  const [x, y, a, len] = FINGERS_V43[i], skin = KING.skin;
  return `<g transform="translate(${x},${y}) rotate(${a})"><g class="finger${i}V43">` +
    pth(`M-19 22 L-18 ${-len + 20} C-18 ${-len - 7} 18 ${-len - 7} 18 ${-len + 20} L19 22Z`, skin, 3.4) + rct(-16, 12, 32, 20, skin, 0, 'none') +
    pth(`M-9 ${f(-len * .6)} q9 5 18 0 M-9 ${f(-len * .24)} q9 5 18 0`, 'none', 2.4, 'rgba(120,60,30,.5)') + pth(`M-9 ${-len + 14} q2 -9 10 -10`, 'none', 3, 'rgba(255,255,255,.55)') + '</g></g>';
}
function handV43() {
  const skin = KING.skin;
  let s = pth('M-46 6 C-50 -30 -70 -70 -64 -116 C-44 -146 50 -148 66 -118 C72 -70 50 -30 46 6Z', skin, 3.4);
  // the little finger, folded down, and the thumb laid over it
  s += pth('M46 -126 C60 -138 80 -124 76 -100 C74 -76 56 -66 44 -74 C34 -84 34 -114 46 -126Z', skin, 3.2) + pth('M52 -112 q10 2 16 8', 'none', 2.2, 'rgba(120,60,30,.5)');
  s += pth('M-62 -60 C-50 -84 -20 -94 16 -94 C40 -96 52 -84 46 -70 C40 -60 14 -62 -4 -56 C-20 -50 -30 -30 -40 -18', skin, 3.2) + pth('M30 -90 q12 2 13 12', 'none', 2.2, 'rgba(120,60,30,.5)');
  return s + pth('M-26 -14 C-16 -30 0 -40 22 -42', 'none', 2.4, 'rgba(120,60,30,.45)');
}
// His sleeve, coming towards us from the elbow to the wrist, and its cuff.
function sleeveV43() {
  return pth('M428 566 C430 520 498 508 518 552 C536 612 556 678 592 716 C614 712 630 702 640 688 L772 704 C764 782 724 856 660 910 L490 910 C444 800 420 660 428 566Z', '#9e2b2f', 3.2) +
    pth('M560 850 C606 816 640 770 664 730 M640 872 C686 826 716 780 736 734 M524 640 C530 690 548 740 566 768', 'none', 2.4, 'rgba(60,10,10,.45)');
}
function cuffV43() { return pth('M642 672 C674 654 760 656 790 678 C798 694 794 716 782 726 C754 742 678 740 648 720 C636 708 634 686 642 672Z', '#fbf6ea', 3) + ermineSpots(654, 678, 124, 40, 6, 2); }

/* ---------- three round pictures, woven ---------- */

// What floats over each finger before it is tapped: a sack, a coin, a book.
function giftV43(i) {
  return [() => g('translate(0,26)', tpSack(44, 52, 'oat')), () => tpCoin(25), () => g('translate(0,18)', tpBookOpen(64, 'madder'))][i]();
}
// A woven yawn for the squirrel, laid over his mouth.
const SQUIRREL_YAWN_V43 = () => tpShape('M34 -142 C40 -152 62 -152 66 -142 C72 -118 64 -100 50 -100 C36 -100 28 -120 34 -142Z', 'walnut', 'c', 3) + ell(50, -111, 10, 8, TP.madder[1], 0, 'none') + pth('M45 -147 l0 11 l10 0 l0 -11Z', TP.snow[0], 1.8, TP.ink);
// The first king's gift: the grain store, heaped up, and the squirrel in it.
function storeV43(R) {
  let s = rct(-R, -R, 2 * R, 2 * R, tpFill('walnut', 'a'), 0, 'none');
  // the stone arch we look in through
  const n = 11;
  for (let i = 0; i < n; i++) { const a = Math.PI + Math.PI * (i + .5) / n; s += g(`translate(${f(Math.cos(a) * (R - 14))},${f(Math.sin(a) * (R - 14))}) rotate(${f(a * 180 / Math.PI + 90)})`, tpShape('M-17 -13 L17 -13 L14 15 L-14 15Z', i % 2 ? 'oat' : 'oat1', i % 3 ? 'a' : 'c', 2.6)); }
  for (const [x, y, w] of [[-88, 30, 52], [84, 34, 54], [-98, 74, 56], [98, 76, 58], [-52, 46, 48]]) s += g(`translate(${x},${y})`, tpSack(w, w * 1.1, 'oat'));
  // the heap of grain he stands in
  const heap = tpShape(`M${-R} ${R} L${-R} 74 C-70 60 -40 56 0 56 C44 54 80 64 ${R} 76 L${R} ${R}Z`, 'weld', 'c', 3.2) + pth('M-80 82 l8 4 M-52 74 l8 4 M-22 84 l8 4 M14 72 l8 4 M44 84 l8 4 M70 78 l8 4 M-62 98 l8 4 M-6 102 l8 4 M34 104 l8 4 M-36 62 l7 3 M60 96 l8 4', 'none', 3, TP.walnut[1]);
  const him = (cls, o, off, over = '') => `<g class="${cls}${off ? ' offV28' : ''}">${g('translate(8,66) scale(.66)', tpSquirrel(o) + over)}</g>`;
  const nut = g('scale(.95)', tpNut());
  return s + `<g class="act0V43">${him('sq0V43', { hold: nut }) + him('sq1V43', { cheeks: .45, eyes: 'big' }, true) + him('sq2V43', { cheeks: 1, eyes: 'big' }, true) + him('sqYawnV43', { eyes: 'shut' }, true, SQUIRREL_YAWN_V43())}</g>` + heap;
}
// The second king's gift: he holds a coin up beside his chest, and behind him,
// filling all the rest, is the lion, who was only pretending to be asleep.
function coinsV43(R) {
  let s = rct(-R, -R, 2 * R, 2 * R, tpFill('woad', 'a'), 0, 'none');
  const faceOf = (cls, o, off) => `<g class="${cls}${off ? ' offV28' : ''}">${tpLionFace(o)}</g>`;
  s += `<g class="act1V43">${g('translate(4,-26) scale(.64)', tpLionMane() + faceOf('liShutV43', { eyes: 'shut' }) + faceOf('liOneV43', { eyes: 'one' }, true) + faceOf('liOpenV43', { eyes: 'open' }, true) + faceOf('liYawnV43', { mouth: 'yawn' }, true))}</g>`;
  s += tpShape(`M${-R} ${R} L${-R} 96 Q0 86 ${R} 96 L${R} ${R}Z`, 'sage', 'a', 3);
  s += g('translate(-60,66) scale(.7)', p5WovenKing(TP_KING2, 0, 0)) + g('translate(-8,84)', tpCoin(13)) + circ(-15, 95, 6, TP_KING2.skin, 2.4, TP.ink);
  return s + tpAt(54, 103, tpChest(0, 0), 1, .94);
}
// The third king's gift: the top of his tower, full of books, and on it the owl.
function towerV43(R) {
  let s = rct(-R, -R, 2 * R, 2 * R, tpFill('woad', 'b'), 0, 'none');
  for (const [x, y] of [[-78, -52], [-58, -86], [72, -74], [92, -28], [-96, -8]]) s += circ(x, y, 3, TP.weld[1], 0, 'none');
  // the shaft, and the wider room on top of it, with a row of battlements
  s += tpShape('M-44 88 L44 88 L46 130 L-46 130Z', 'oat', 'a', 3.2) + tpShape('M-30 98 h20 v13 h-20Z M8 106 h22 v13 h-22Z', 'oat1', 'c', 2);
  s += tpShape('M-66 2 L-66 -14 L-46 -14 L-46 2 L-28 2 L-28 -14 L-10 -14 L-10 2 L10 2 L10 -14 L28 -14 L28 2 L46 2 L46 -14 L66 -14 L66 78 L50 92 L-50 92 L-66 78Z', 'oat', 'a', 3.4);
  for (const [x, y, w] of [[-64, 22, 20], [44, 16, 20], [-64, 52, 16], [48, 46, 16]]) s += tpShape(`M${x} ${y} h${w} v14 h${-w}Z`, 'oat1', 'c', 2);
  // the great arch, and the shelves of books inside
  const arch = 'M-42 78 L-42 46 C-42 6 42 6 42 46 L42 78Z';
  s += `<clipPath id="towV43"><path d="${arch}"/></clipPath>` + pth(arch, TP.walnut[0], 0, 'none') + `<g clip-path="url(#towV43)">${tpBookRow(-40, 40, 46, 22, 431)}${tpBookRow(-40, 40, 75, 24, 437)}${rct(-44, 46, 88, 5, TP.walnut[1], 2, TP.ink)}${rct(-44, 75, 88, 5, TP.walnut[1], 2, TP.ink)}</g>` + tpLine(arch, 3.6);
  const beak = tpShape('M-15 2 C-16 26 -8 36 0 36 C8 36 16 26 15 2 C8 -4 -8 -4 -15 2Z', 'walnut', 'c', 3) + ell(0, 24, 7, 8, TP.madder[1], 0, 'none') + tpShape('M-11 -14 C-6 -20 6 -20 11 -14 C9 2 4 8 0 12 C-4 8 -9 2 -11 -14Z', 'weld', 'c', 2.6);
  const her = (cls, o, off) => `<g class="${cls}${off ? ' offV28' : ''}">${g('translate(0,2) scale(.37)', tpOwl(o))}</g>`;
  return s + `<g class="act2V43">${her('ow0V43', { turn: -8 }) + her('ow1V43', { turn: -70, eyes: 'big' }, true) + her('ow2V43', { turn: 70, eyes: 'big' }, true) + her('ow3V43', { turn: 180 }, true) + her('owYawnV43', { eyes: 'shut', beak }, true)}</g>`;
}
// Where each picture opens out to, where its little gift waits over the
// fingertip, and the word the king says.
const BLOOM_V43 = { R: 122, y: 140, xs: [548, 804, 1060], from: [[612, 352], [715, 322], [822, 350]], tips: [[641, 452], [713, 423], [784, 452]], words: ['food!', 'coins!', 'wisdom!'] };
function bloomV43(i) {
  const R = BLOOM_V43.R, inner = [storeV43, coinsV43, towerV43][i](R);
  let rope = '';
  for (let j = 0; j < 44; j++) rope += g(`rotate(${f(j * 360 / 44)}) translate(0,${-R})`, pth('M-5 6 L5 -6', 'none', 2.4, '#8a5f17'));
  return `<clipPath id="blV43${i}"><circle cx="0" cy="0" r="${R}"/></clipPath>` + circ(0, 5, R + 6, 'rgba(20,8,24,.35)', 0, 'none') + `<g clip-path="url(#blV43${i})">${inner}</g>` +
    circ(0, 0, R, 'none', 15, TP.ink) + circ(0, 0, R, 'none', 11, '#e0b04a') + rope;
}

/* ---------- the page ---------- */

// The prince and the princess, one on each side, who have both jumped.
EXTRA_POSES.heartV43 = ({ sx, sy, side, H, shW }) => [[sx + side * H * .09, sy + H * .15], [side * shW * .25, sy + H * .07]];
function pairV43() {
  const sp = PRINCE, cy = -sp.H + sp.headR * 1.15, e = { eyes: 'closed', brows: 'normal', mouth: 'grin' };
  const boy = princeCapeSeated4() + seated(sp, { arms: { L: 'heartV43', R: 'catchV28' }, face: e }, 98).replace(head(sp, 0, cy, sp.headR, e), () => headTurnV28(sp, 0, cy, sp.headR, e, -.45));
  const q = PRINCESS, up = { eyes: 'closed', brows: 'shock', mouth: 'grin' }, girl = royalSeated(q, { arms: 'giggle', face: { eyes: 'closed', brows: 'shock', mouth: 'grin' } }).replace(head(q, 0, -202, q.headR, up), () => headTurnV28(q, 0, -202, q.headR, up, .4));
  return [`<g class="hopV43">${g('translate(1070,1086) rotate(4) scale(3.2)', fineLines(boy, .62))}</g>`, `<g class="hopV43">${g('translate(126,1030) rotate(-5) scale(2.95)', fineLines(longHair4(q, -202) + girl, .62))}</g>`];
}
// Little marks that fly off someone who has just had a shock.
const startleV43 = (x, y, k = 1) => g(`translate(${x},${y}) scale(${k},1)`, pth('M0 0 L-24 -14 M4 -22 L-12 -46 M-4 22 L-32 22', 'none', 5, '#ffe7a6'));
// Page 43: “Food, coins and wisdom!” said the king, waking up with a jump. We
// are right in front of him, and he has shot up straight with his eyes wide:
// hair and beard sticking out where he slept on them, the crown half off. He
// holds three fingers up, right under our noses, and over them float a sack, a
// coin and a book. The princess and the prince have both jumped, and laugh.
function pageV43() {
  const [boy, girl] = pairV43(), K = [350, 1056, 3.12];
  let s = g('translate(0,-166) scale(1.6)', p5DuskCoach());
  // the light from the lamp, which hangs just out of sight on the right
  s += circ(1200, 250, 400, 'url(#glowWarm)', 0, 'none', { opacity: .4 });
  s += girl + boy;
  const body = kingPartsV28('eatAway'), kings = (cls, e, k, off) => `<g class="${cls}${off ? ' offV28' : ''}">${wokenHeadV43(e, k)}</g>`;
  // the arm on our right is drawn apart, much bigger: take it off this body
  const arms = body.arms.slice(0, body.arms.indexOf(limb('M40 -164 L74 -138 L72 -170', 17, '#9e2b2f')));
  s += `<g data-tap="nextV43" data-hint="no"><g class="kingV43">` + g(`translate(${K[0]},${K[1]}) scale(${K[2]})`, fineLines(body.body + arms + `<g transform="translate(0,-210)">` +
    kings('kWokeV43', { eyes: 'wide', brows: 'shock', mouth: 'talk' }, .3) + kings('kUpV43', { eyes: 'up', brows: 'normal', mouth: 'talk' }, .5, true) + kings('kYawnV43', { eyes: 'closed', brows: 'shock', mouth: 'O', yawn: true }, .1, true) + '</g>', .6)) + startleV43(206, 300) + startleV43(486, 322, -1) + '</g>';
  s += sleeveV43() + g('translate(714,690)', handV43()) + cuffV43() + '</g>';
  BLOOM_V43.from.forEach(([x, y], i) => {
    const [fx, fy, a, len] = FINGERS_V43[i];
    s += `<g data-tap="tap${i}V43" data-px="${x}" data-py="${y - 50}">` + g(`translate(714,690) translate(${fx},${fy}) rotate(${a})`, rct(-24, -len - 90, 48, len + 120, 'transparent', 0, 'none')) + g('translate(714,690)', fingerV43(i)) +
      `<g class="gift${i}V43" transform="translate(${x},${y})">${circ(0, 0, 50, 'url(#glowWarm)', 0, 'none', { opacity: .8 })}<g class="floatV43" style="animation-delay:${i * -.7}s">${giftV43(i)}</g></g></g>`;
  });
  // the knuckles again, so that the fingers grow out of the hand
  s += `<g style="pointer-events:none">${BLOOM_V43.xs.map((x, i) => `<g class="thread${i}V43 offV28">${threadV28(`M${BLOOM_V43.tips[i][0]} ${BLOOM_V43.tips[i][1]} C${BLOOM_V43.from[i][0]} ${BLOOM_V43.tips[i][1] - 70} ${x} ${BLOOM_V43.y + 200} ${x} ${BLOOM_V43.y + BLOOM_V43.R}`, 3.4)}</g>`).join('')}</g>`;
  for (let i = 0; i < 3; i++) s += `<g data-tap="tap${i}V43" data-hint="no" class="bloom${i}V43 offV28" transform="translate(${BLOOM_V43.xs[i]},${BLOOM_V43.y})">${bloomV43(i)}</g>`;
  return s;
}

/* ---------- what the taps do ---------- */

const KING_V43 = ['kWokeV43', 'kUpV43', 'kYawnV43'];
const SHOW_V43 = [['sq0V43', 'sq1V43', 'sq2V43', 'sqYawnV43'], ['liShutV43', 'liOneV43', 'liOpenV43', 'liYawnV43'], ['ow0V43', 'ow1V43', 'ow2V43', 'ow3V43', 'owYawnV43']];
// What each animal does when its picture has opened: the squirrel stuffs his
// cheeks; the lion opens one eye, and then the other; the owl looks all round.
function actV43(c, i) {
  const say = (cls, ms) => c.later(() => { if (!c.pg._yawnV43) showV28(c.pg, SHOW_V43[i], cls); }, ms);
  const order = [['sq1V43', 'sq2V43'], ['liOneV43', 'liOpenV43'], ['ow1V43', 'ow3V43', 'ow2V43', 'ow0V43']][i];
  showV28(c.pg, SHOW_V43[i], SHOW_V43[i][0]);
  order.forEach((cls, j) => say(cls, 250 + j * [420, 620, 260][i]));
  if (i === 0) { c.pop(392, 90, 'nom!', 36, 250); c.pop(384, 166, 'nom!', 46, 670); }
}
// Open the picture over finger i: the finger bobs, and the little gift flies up
// and unrolls into a big round picture on the end of a gold thread.
function openV43(c, i) {
  const pg = c.pg, q = sel => pg.querySelector(sel);
  if (pg._yawnV43) return;
  const open = pg._openV43 || (pg._openV43 = [false, false, false]);
  c.once(q(`.finger${i}V43`), 'bobbingV43', 520);
  if (open[i]) { actV43(c, i); return; }
  open[i] = true;
  showV28(pg, KING_V43, 'kUpV43');
  const bloom = q(`.bloom${i}V43`), [x0, y0] = BLOOM_V43.from[i], x1 = BLOOM_V43.xs[i], y1 = BLOOM_V43.y;
  q(`.gift${i}V43`).classList.add('offV28'); bloom.classList.remove('offV28'); q(`.thread${i}V43`).classList.remove('offV28');
  c.pop(x1 + [-30, 0, 20][i], 318, BLOOM_V43.words[i], 52, 250);
  c.sparks(x0, y0, 10, ['#f0c95a', '#ffe7a6', '#d99650'], 130);
  runV28(c, 720, t => {
    const u = easeV28(t), k = .2 + .8 * (t < .7 ? 1.1 * easeV28(t / .7) : 1.1 - .1 * easeV28((t - .7) / .3));
    bloom.setAttribute('transform', `translate(${f(x0 + (x1 - x0) * u)},${f(y0 + (y1 - y0) * u)}) rotate(${f(-50 * (1 - u))}) scale(${f(k * 100) / 100})`);
  }, () => actV43(c, i));
  if (open.every(Boolean)) { pg._lastV43 = true; c.later(() => yawnV43(c), 2300); }
  else c.later(() => { if (!pg._yawnV43) showV28(pg, KING_V43, 'kWokeV43'); }, 1500);
}
// All three are open. The squirrel yawns; so the owl yawns; so the lion yawns,
// enormously; and then, of course, so does the king. And the pictures fade.
function yawnV43(c) {
  const pg = c.pg, q = sel => pg.querySelector(sel);
  if (pg._yawnV43) return;
  pg._yawnV43 = true;
  const big = (i, k, ms) => runV28(c, ms, t => { const u = Math.sin(t * Math.PI); q(`.act${i}V43`).setAttribute('transform', `translate(0,${f(u * [-8, 8, 16][i])}) scale(${f((1 + u * .1 * k) * 100) / 100})`); }, () => q(`.act${i}V43`).removeAttribute('transform'));
  const go = (i, cls, ms, at, text, size, k) => c.later(() => { showV28(pg, SHOW_V43[i], cls); big(i, k, ms); c.pop(...[[540, 318], [764, 384], [1066, 318]][i], text, size); }, at);
  go(0, 'sqYawnV43', 2300, 0, 'aaah…', 44, 2);
  go(2, 'owYawnV43', 1900, 420, 'hoooo…', 50, 1.6);
  go(1, 'liYawnV43', 1600, 840, 'AAAAAAAH!', 72, 1.6);
  c.later(() => { showV28(pg, KING_V43, 'kYawnV43'); c.pop(330, 250, 'aaaah…', 64); }, 1900);
  c.later(() => {
    const blooms = [0, 1, 2].map(i => q(`.bloom${i}V43`)), threads = [0, 1, 2].map(i => q(`.thread${i}V43`));
    threads.forEach(el => el.classList.add('offV28'));
    runV28(c, 700, t => blooms.forEach((el, i) => {
      const u = easeV28(t), [x0, y0] = BLOOM_V43.from[i];
      el.setAttribute('transform', `translate(${f(BLOOM_V43.xs[i] + (x0 - BLOOM_V43.xs[i]) * u)},${f(BLOOM_V43.y + (y0 - BLOOM_V43.y) * u)}) scale(${f((1 - .8 * u) * 100) / 100})`);
      el.setAttribute('opacity', f((1 - t * t) * 100) / 100);
    }), () => {
      blooms.forEach((el, i) => { el.classList.add('offV28'); el.removeAttribute('opacity'); q(`.gift${i}V43`).classList.remove('offV28'); showV28(pg, SHOW_V43[i], SHOW_V43[i][0]); });
      showV28(pg, KING_V43, 'kWokeV43'); c.once(q('.kingV43'), 'joltV43', 420);
      pg._openV43 = null; pg._yawnV43 = false;
    });
  }, 3300);
}
function tap0V43(c) { openV43(c, 0); }
function tap1V43(c) { openV43(c, 1); }
function tap2V43(c) { openV43(c, 2); }
// Tap the king himself and the next finger goes.
function tapNextV43(c) {
  const i = (c.pg._openV43 || [false, false, false]).indexOf(false);
  if (i >= 0) openV43(c, i);
}

/* ---------- beside the words ---------- */

// Page 43, beside the words: three ways to put something by, and how long each
// one keeps, as three bars. At the start of each bar the thing new, at the end
// the same thing at the end of its time. Dry grain is good for a few years (the
// bar is hardly there at all); a silver coin lasts for hundreds of years, rubbed
// smooth in the end; the words in a book last for thousands, but only because
// people keep copying them into new books. (The bars are to scale, at about
// 3000 years across, except that the grain's would be too thin to see.)
function vigSaveV43() {
  let s = vigSheet('Three Ways to Save', 543, 32);
  const x0 = 124, bar = (y, w, col) => rct(x0, y - 9, w, 18, col, 2.4, SEPIA, { rx: Math.min(4, w / 2) });
  const shade = (x, y, w) => ell(x, y, w, 5, 'rgba(92,58,30,.2)', 0, 'none');
  // grain: plump and new, then flat, grey and nibbled
  s += shade(76, 168, 36) + g('translate(76,168)', grainSack(58, 64)) + bar(138, 6, '#c9962f');
  s += shade(174, 168, 30) + g('translate(174,168) rotate(-3) scale(1,.68)', grainSack(60, 66, '#b5ab95', 'sheaf')) + g('translate(174,168)', pth('M6 -5 L9 -16 L16 -20 L22 -14 L24 -5Z', '#4f4636', 2, SEPIA) + [[-18, -26, 5], [-21, -14, 4], [-8, -7, 4.4], [4, -29, 4]].map(([x, y, r]) => circ(x, y, r, '#7f9465', 0, 'none')).join('') + pth('M14 -2 l5 2 M22 -3 l5 2 M31 1 l5 -2 M38 2 l4 0', 'none', 3.4, '#8a6a30'));
  s += note(222, 134, 'dry grain keeps', 26) + note(222, 163, 'for a few years', 26);
  // silver: new and sharp, then worn smooth
  const silver = (x, y, worn) => circ(x, y, 27, worn ? '#c9ccd0' : '#e8ebee', 2.6, SEPIA) + (worn ? circ(x, y, 20, 'none', 1.4, '#a5a9ae') + pth(`M${x - 7} ${y + 10} q0 -8 7 -9 q8 1 8 9 M${x - 5} ${y - 6} q6 -8 11 0`, 'none', 1.8, '#9aa0a6') :
    circ(x, y, 22, 'none', 1.8, '#7d8790', { 'stroke-dasharray': '2 3.4' }) + pth(`M${x - 12} ${y + 15} C${x - 12} ${y + 4} ${x + 12} ${y + 4} ${x + 12} ${y + 15}Z`, '#9aa6b2', 1.8, SEPIA) + circ(x, y - 3, 8.4, '#c2cbd4', 1.8, SEPIA) + pth(`M${x - 9} ${y - 8} L${x - 10} ${y - 18} L${x - 4} ${y - 13} L${x} ${y - 20} L${x + 4} ${y - 13} L${x + 10} ${y - 18} L${x + 9} ${y - 8}Z`, '#9aa6b2', 1.8, SEPIA));
  s += shade(76, 281, 26) + silver(76, 253) + bar(253, 72, '#aeb8c2') + shade(236, 281, 26) + silver(236, 253, true);
  s += note(282, 248, 'a silver coin lasts', 26) + note(282, 277, 'for hundreds of years', 26);
  // the book, and the new copies of it all along the way
  const y = 356, book = (x, k, col) => g(`translate(${x},${y + 6}) scale(${k})`, openBook(34, col));
  s += bar(y, 380, '#4d8a68') + shade(76, y + 30, 36) + book(76, 1, '#9e2b2f');
  [['#2b4a8b', 180], ['#7a4f9a', 264], ['#b5762a', 348], ['#2b7a78', 432]].forEach(([col, x]) => { s += book(x, .9, col); });
  s += shade(524, y + 30, 36) + book(524, 1, '#9e2b2f');
  s += note(300, 424, 'a book lasts for thousands of years,', 27, 'middle') + note(300, 455, 'if people keep copying it', 27, 'middle');
  return s;
}
