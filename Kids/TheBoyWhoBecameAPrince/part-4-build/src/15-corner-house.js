/* =====================================================================
   PART FOUR · the corner, in the ogre's house
   The second half of Boots's own story in the corner. The big picture shows
   what he does; the corner shows what he thinks about it. One small scene
   for each page, each with one tap that ends where it began. He is drawn
   with the helpers in 14-corner-road.js (rdHead, rdLeg, rdArm...). How
   things move is in 15-corner-house.css; all its names begin with cbH.
   ===================================================================== */

/* ---------- a few more faces ---------- */

// His head again, as rdHead draws it, but with parts that can be changed:
//   ears: [left, right], how far each is turned, in degrees (up is 0)
//   eyes: as for catHead, or 'tight' (squeezed shut), or 'huge'
//   look: [x, y], which way his eyes are turned, each -1 to 1
//   brow: how far his eyebrows slope: above 0 cross, below 0 worried
//   mouth: drawn in place of his own; whisk: whiskers in place of his own
//   talk: his mouth open, 0 to 1; under, over: drawn behind him, on top of him
function cbHHead(x, y, r, o = {}) {
  const parts = eyes => catHead(x, y, r, eyes).match(/<[^>]+>/g);
  // ears 0-3, face 4-7, the two shut eyes 8-9, his nose and mouth, and six whiskers
  const all = parts('closed'), nose = all.slice(10, -6), ears = o.ears || [0, 0];
  const ear = (side, i) => g(`rotate(${ears[side < 0 ? 0 : 1]} ${f(x + side * r * .55)} ${f(y - r * .5)})`, all[i] + all[i + 1]);
  const both = draw => draw(-1, x - r * .4, y - r * .12) + draw(1, x + r * .4, y - r * .12);
  let eyes;
  if (o.eyes === 'tight') eyes = both((k, ex, ey) => pth(`M${f(ex + k * r * .2)} ${f(ey - r * .17)} L${f(ex - k * r * .17)} ${f(ey)} L${f(ex + k * r * .2)} ${f(ey + r * .15)}`, 'none', 2.2));
  else if (o.look || o.eyes === 'huge') {
    const [lx, ly] = o.look || [0, 0], R = o.eyes === 'huge' ? .35 : .27;
    eyes = both((k, ex, ey) => ell(ex, ey, r * R, r * (R + .02), '#a5d465', 1.6) + ell(ex + lx * r * .12, ey + ly * r * .12, r * .12, r * .16, INK, 0, 'none') + circ(ex + lx * r * .12 + 1.2, ey + ly * r * .12 - 1.8, 1.1, '#fff', 0, 'none'));
  } else eyes = parts(o.eyes || 'open').slice(8, -6 - nose.length).join('');
  if (o.brow) eyes += both((k, ex, ey) => pth(`M${f(ex - k * r * .24)} ${f(ey - r * .3 + o.brow * r * .1)} L${f(ex + k * r * .26)} ${f(ey - r * .34 - o.brow * r * .1)}`, 'none', 2.6));
  const s = (o.under || '') + ear(-1, 0) + ear(1, 2) + all.slice(4, 8).join('') + (o.talk ? catLow(x, y, r, o.talk) : '') + eyes +
    (o.mouth ? nose[0] + o.mouth : nose.join('')) + (o.whisk === undefined ? all.slice(-6).join('') : o.whisk) + (o.over || '');
  return o.tilt ? g(`rotate(${o.tilt} ${x} ${f(y + r * .8)})`, s) : s;
}
// A yawn with a cat round it: ears back, eyes squeezed, and the rest is mouth.
function cbHYawn(x, y, r) {
  const X = v => f(x + v * r), Y = v => f(y + v * r), all = catHead(x, y, r, 'closed').match(/<[^>]+>/g);
  return [[-1, 0, -42], [1, 2, 42]].map(([k, i, a]) => g(`rotate(${a} ${X(k * .55)} ${Y(-.5)})`, all[i] + all[i + 1])).join('') +
    pth(`M${X(-1)} ${Y(-.1)} C${X(-1)} ${Y(-1.12)} ${X(1)} ${Y(-1.12)} ${X(1)} ${Y(-.1)} C${X(1)} ${Y(.7)} ${X(.8)} ${Y(1.56)} ${X(0)} ${Y(1.56)} C${X(-.8)} ${Y(1.56)} ${X(-1)} ${Y(.7)} ${X(-1)} ${Y(-.1)}Z`, CAT.fur, 2.3) + all[5] +
    pth(`M${X(0)} ${Y(-.32)} C${X(.86)} ${Y(-.3)} ${X(.9)} ${Y(1.44)} ${X(0)} ${Y(1.44)} C${X(-.9)} ${Y(1.44)} ${X(-.86)} ${Y(-.3)} ${X(0)} ${Y(-.32)}Z`, CAT.white, 0, 'none') +
    ell(x, y + r * .68, r * .52, r * .62, '#7a2a24', 1.8) + pth(`M${X(-.36)} ${Y(1.05)} C${X(-.3)} ${Y(.66)} ${X(-.06)} ${Y(.66)} ${X(0)} ${Y(.78)} C${X(.06)} ${Y(.66)} ${X(.3)} ${Y(.66)} ${X(.36)} ${Y(1.05)} Q${X(0)} ${Y(1.4)} ${X(-.36)} ${Y(1.05)}Z`, '#e8858a', 0, 'none') +
    [-1, 1].map(k => pth(`M${X(k * .36)} ${Y(.24)} L${X(k * .27)} ${Y(.46)} L${X(k * .15)} ${Y(.12)}Z`, '#fff', 1) + pth(`M${X(k * .68)} ${Y(-.5)} L${X(k * .28)} ${Y(-.38)} L${X(k * .66)} ${Y(-.26)}`, 'none', 2.2) +
      pth(`M${X(k * .66)} ${Y(.1)} L${X(k * 1.34)} ${Y(-.14)} M${X(k * .7)} ${Y(.22)} L${X(k * 1.4)} ${Y(.14)}`, 'none', .9)).join('') +
    pth(`M${X(-.14)} ${Y(-.12)} L${X(.14)} ${Y(-.12)} L${X(0)} ${Y(.03)}Z`, CAT.pink, 1.3);
}
// Lines of music, or anything else that floats up beside him.
const cbHNote = (x, y, k = 1) => g(`translate(${x},${y}) scale(${k})`, ell(-3, 0, 4, 3, INK, 0, 'none', { transform: 'rotate(-20 -3 0)' }) + pth('M.6 -1 L.6 -15 C2 -10 8 -11 7 -5', 'none', 2.2));
// His tail, as thick as you like.
const cbHTail = (d, w) => limb(d, w, CAT.fur) + pth(d, 'none', w, CAT.dark, { 'stroke-dasharray': '5 11', 'stroke-dashoffset': '-8', 'stroke-linecap': 'butt' });
// Half a boot-height of leg and a boot, seen from the front; side -1 or 1.
const cbHLeg = side => limb(`M${side * 8} -34 L${side * 10} -22`, 9, CAT.fur) + rdBootFront(side * 11, -6);
// A puff of dust, and little stars going round a bumped head.
const cbHStars = (x, y, w) => star4(x - w, y, 6, '#ffe28a') + star4(x, y - 6, 7, '#ffe28a') + star4(x + w, y, 6, '#ffe28a');

/* ---------- other people's hands and hats ---------- */

// The ogre's hand, reaching in from the right to pinch something at (0,0):
// the fingers go behind it and the thumb in front.
const cbHFingers = () => [[-20, -13], [-15, -3], [-11, 7]].map(([x, y], i) => limb(`M36 ${y * .8 - 4} Q10 ${y - 9} ${x} ${y}`, 12.5, OGRE.skin) + ell(x - 2.5, y + .5, 3.6, 4.4, OGRE.nail, 1.5)).join('');
const cbHThumb = () => pth('M20 -26 C36 -34 60 -30 96 -32 L96 24 C60 26 36 24 24 17 C12 8 10 -18 20 -26Z', OGRE.skin, 2.5) + limb('M34 14 C20 22 8 18 1 9', 13, OGRE.skin) + pth('M34 14 C38 11 40 8 44 8', 'none', 11, OGRE.skin) +
  ell(0, 7.5, 4, 4.4, OGRE.nail, 1.5) + pth('M26 -18 q7 3 6 9 M24 -8 q7 2 6 8', 'none', 2, OGRE.shade) +
  pth('M52 -40 L62 -30 L54 -18 L64 -6 L54 6 L64 16 L54 28 L100 34 L100 -44Z', SELLER_PLUM, 2.5);
// A three-legged stool, standing on (0,0), its seat 38 up.
const cbHStool = () => limb('M0 -32 L0 -2', 4.5, '#7d5430') + limb('M-22 -32 L-31 1', 4.5, '#9a6b3f') + limb('M22 -32 L31 1', 4.5, '#9a6b3f') + pth('M-34 -38 C-34 -43 34 -43 34 -38 L33 -32 C28 -28 -28 -28 -33 -32Z', '#b98550', 2.4);

/* ---------- what he thinks of it all ---------- */
Object.assign(CORNER_LIFE, {
  // page 16: he has gone in already. Muddy paw prints, and the very tip of his
  // tail. Tap: his face comes back round the edge. Shh.
  h16: { h: 92, says: ['Shh.', 'Follow me.', 'Tiptoe…'], draw: () => {
    const print = (x, y) => g(`translate(${x},${y}) rotate(90)`, pth('M0 -2 C6 -2 8 4 6 8 C4 11 -4 11 -6 8 C-8 4 -6 -2 0 -2Z', '#8a5a34', 1.8, '#5a3c22') + [[-8, -4], [-3, -8.5], [3, -8.5], [8, -4]].map(([a, b]) => ell(a, b, 2.9, 3.5, '#8a5a34', 1.8, '#5a3c22')).join(''));
    return [[-58, 3], [-33, -12], [-8, 3], [17, -12]].map(a => print(...a)).join('') +
      rdEdge(rdDo('cbH16Tail', rdAt(62, -26, 'cbH16Wag', rdTail('M74 -22 C58 -20 46 -28 46 -42 C46 -56 34 -60 28 -52'))) +
        rdDo('cbH16Face', rdHead(34, -52, 22, { tilt: -12, look: [-.3, .1] }) + rdDo('cbH16Hush', limb('M68 -14 Q50 -14 38 -27', 7, CAT.fur) + limb('M37 -29 L34.5 -39.5', 4, CAT.white) + circ(38, -26, 6.4, CAT.white, 2)))); } },

  // page 17: HE wipes his boots. Very carefully, with his tongue out. Tap: it turns into a dance
  h17: { h: 112, says: ['Wipe, wipe!', 'Twist, twist!', 'Squeaky clean!'], draw: () => {
    const mud = (x, y, k) => pth(`M${x - 5 * k} ${y} C${x - 6 * k} ${y - 4 * k} ${x + 3 * k} ${y - 5 * k} ${x + 5 * k} ${y - k} C${x + 5 * k} ${y + 3 * k} ${x - 3 * k} ${y + 3 * k} ${x - 5 * k} ${y}Z`, '#7a5632', 1.8);
    const bits = [[-24, -3, -46, -34], [-34, 0, -52, -10], [26, -2, 46, -30], [34, 1, 56, -8], [-16, -2, -30, -44], [18, -3, 30, -46]];
    return pth('M-43 -13 L43 -13 L55 6 L-55 6Z', '#c99a58', 2.4) + pth('M-37 -9.5 L37 -9.5 L45 2.5 L-45 2.5Z', 'none', 2, '#9e2b2f') + pth('M-50 6 l-1 5 M-40 6 l-1 5 M-30 6 l-.6 5 M-20 6 l-.4 5 M-10 6 l-.2 5 M0 6 l0 5 M10 6 l.2 5 M20 6 l.4 5 M30 6 l.6 5 M40 6 l1 5 M50 6 l1 5', 'none', 2.2, '#8a6230') +
      mud(-33, -1, .9) + mud(33, 0, 1) +
      g('translate(0,-4)', rdAt(0, -36, 'cbH17Hips', rdTail('M14 -28 C36 -26 44 -42 38 -56')) + rdAt(-8, -36, 'cbH17Left', cbHLeg(-1)) + rdAt(8, -36, 'cbH17Right', cbHLeg(1)) +
        rdAt(0, -36, 'cbH17Hips', catTorso([0, -34], [0, -58], 15, 13, 0) + rdArm([-11, -54], [-30, -54], [-27, -38]) + rdArm([11, -54], [30, -54], [27, -38]) +
          cbHHead(0, -75, 21, { look: [0, 1], over: pth('M3 -66 C2 -60 10 -59 9 -66Z', '#e8858a', 1.4) }))) +
      bits.map(([x, y, a, b], i) => g(`translate(${x},${y})`, `<g class="cbH17Bit" style="--hx:${a - x}px;--hy:${b - y}px;animation-delay:${i % 3 * 130}ms">${mud(0, 0, .6)}</g>`)).join(''); } },

  // page 18: that is the sneaky seller! He hides, behind his own tail. Tap: it goes across, and he peeps out of the other eye
  h18: { h: 114, says: ['No cat here.', 'Just a tail.', 'Nobody!'], draw: () => {
    const shy = (look, o) => rdHead(0, -74, 22, Object.assign({ look }, o));
    // his tail comes out from behind him, round to the front, and up his face
    const d = 'M49 -22 C48 -36 30 -42 12 -42', front = pth(d, 'none', 18, INK, { 'stroke-linecap': 'butt' }) + pth(d, 'none', 13, CAT.fur, { 'stroke-linecap': 'butt' }) + pth(d, 'none', 13, CAT.dark, { 'stroke-dasharray': '5 11', 'stroke-dashoffset': '-5', 'stroke-linecap': 'butt' });
    return cbHTail('M18 -8 C38 0 50 -8 49 -22', 13) + cbBooted20on('') + shy([-1, .1]) + front +
      rdAt(6, -42, 'cbH18Tail', cbHTail('M8 -36 C9 -56 4 -74 9 -92 C12 -103 21 -103 24 -96', 15)) +
      rdArm([-14, -47], [-20, -34], [-3, -42]) + rdArm([17, -47], [22, -30], [14, -36]); } },

  // page 19: looking up, and up, and up… Tap: until he goes right over
  h19: { h: 100, says: ['Up, up, up…', 'Thump!', 'So BIG!'], draw: () => {
    const head = o => cbHHead(4, -75, 20, o);
    return g('translate(-38,0) scale(-.82,.82)', rdAt(-15, 1, 'cbH19Fall', rdAt(3, -52, 'cbH19ArmB', rdArm([4, -53], [18, -44], [16, -32])) + rdAt(-12, -32, 'cbH19Tail', rdTail('M-12 -32 C-28 -30 -34 -16 -47 -12')) +
        rdLeg([3, -32], [5, -26], [7, -6]) + catTorso([-3, -34], [0, -57], 14, 12, 1) + rdLeg([-7, -32], [-9, -26], [-10, -6]) +
        rdAt(1, -56, 'cbH19Up', rdDo('cbH19Gaze', head({ look: [.7, -1], tilt: -24 })) + rdDo('cbH19Dizzy', head({ eyes: 'tight', tilt: -24, talk: .4 }))) +
        rdAt(-3, -52, 'cbH19Arm', rdArm([-3, -53], [-14, -42], [-8, -31])))) +
      rdDo('cbH19Dust', rdPuff(-36, 0, .8) + rdPuff(44, 2, .9)) + rdDo('cbH19Stars', cbHStars(34, -46, 13)); } },

  // page 20: three clues, one claw for each. Tap: one, two, three, four… and then he needs his tail
  h20: { h: 112, says: ['One, two…', 'Four… tail!', 'Hmm…'], draw: () => {
    const toes = [[-165, 0], [-120, 1], [-75, 2], [-35, 3]], X = -38, Y = -70;
    const claw = ([a, i]) => g(`translate(${X},${Y}) rotate(${a})`, rdDo('cbH20Claw cbH20Claw' + i, pth('M13 -2.8 C17 -3 20 -1 21.5 2.6 C18 2 16 3 13 2.8Z', '#fff7e0', 1.6)));
    const face = o => rdHead(6, -76, 20, o);
    return g('translate(4,0)', rdAt(-22, -8, 'cbH20Low', rdTail('M-20 -8 C-38 -2 -56 -8 -52 -24')) + rdDo('cbH20High', cbHTail('M-20 -8 C-46 -2 -70 -30 -62 -54 C-59 -62 -58 -76 -61 -88', 7)) + cbBooted20on('') +
      rdDo('cbH20See', face({ look: [-1, .1], tilt: -5 })) + rdDo('cbH20Stuck', face({ look: [0, -1], talk: .15 })) + rdDo('cbH20Aha', face({ eyes: 'bright', talk: .5, tilt: -5 })) +
      limb('M-13 -47 Q-40 -40 -38 -60', 8, CAT.fur) + toes.map(claw).join('') + toes.map(([a]) => circ(X + Math.cos(a * Math.PI / 180) * 10, Y + Math.sin(a * Math.PI / 180) * 10, 5.2, CAT.white, 2)).join('') + circ(X, Y, 10.4, CAT.white, 2) + circ(X, Y, 9.5, CAT.white, 0, 'none') +
      ell(X, Y + 2.5, 5, 4, CAT.pink, 0, 'none') + toes.map(([a]) => circ(X + Math.cos(a * Math.PI / 180) * 10, Y + Math.sin(a * Math.PI / 180) * 10, 2.3, CAT.pink, 0, 'none')).join('') +
      rdAt(13, -47, 'cbH20Point', rdArm([14, -47], [14, -28], [-10, -50]) + pth('M-15.5 -51.5 C-20 -54 -22 -56 -23 -60 C-18 -59 -15 -57 -12 -55Z', '#fff7e0', 1.6))); } },

  // page 21: one roar! He is behind the ogre's breath. Tap: and another
  h21: { h: 104, says: ['WHOOOSH!', 'Bad breath!', 'Hold on!'], draw: () => {
    // drawn leaning to the right, with the wind from the right, and then turned round
    const X = 21, Y = -62, r = 19.5;
    const spikes = pth(`M${X - 8} ${Y - 17} L${X - 27} ${Y - 22} L${X - 20} ${Y - 11} L${X - 36} ${Y - 8} L${X - 23} ${Y} L${X - 37} ${Y + 6} L${X - 21} ${Y + 9} L${X - 29} ${Y + 18} L${X - 8} ${Y + 15}Z`, CAT.fur, 2.2);
    const whisk = pth([0, 1, 2].map(i => `M${X - 9} ${Y + 6 + i * 2} q-14 ${i * 2 - 3} -26 ${i * 4 - 3} M${X + 9} ${Y + 6 + i * 2} q11 ${i * 2} 6 ${5 + i * 2} q-9 4 -20 ${2 + i}`).join(' '), 'none', 1.3);
    const head = cbHHead(X, Y, r, { ears: [-58, -104], eyes: 'tight', talk: .4, under: spikes, whisk, tilt: 4 });
    const gust = (y, x, l, i) => `<g class="cbH21Wind" style="animation-delay:${i * 90}ms">${pth(`M${x} ${y} q${-l / 4} -5 ${-l / 2} 0 t${-l / 2} 0`, 'none', 3, '#7d99a8')}</g>`;
    return g('translate(-2,0) scale(-1,1)', gust(-92, 58, 50, 0) + gust(-27, 62, 24, 1) + gust(-97, -4, 40, 2) + rdAt(-14, 0, 'cbH21Push', rdAt(-16, -32, 'cbH21Tail', rdTail('M-16 -32 C-30 -42 -42 -32 -58 -41') + pth('M-34 -39 l-8 -7 M-44 -38 l-8 -6', 'none', 2.4, CAT.dark)) + rdArm([15, -46], [6, -38], [-6, -38]) +
        rdLeg([4, -29], [17, -26], [17, -6]) + catTorso([-9, -31], [11, -48], 14, 12, 1) + rdLeg([-12, -29], [-18, -22], [-30, -6]) + head + rdAt(4, -46, 'cbH21Arm', rdArm([5, -45], [-10, -48], [-25, -58]))) +
      [[-30, -74], [-44, -52], [-26, -40]].map(([x, y], i) => g(`translate(${-x},${y})`, `<g class="cbH21Spit" style="animation-delay:${200 + i * 260}ms">${g('rotate(-90)', cbDrop(0, 0, 1.2))}</g>`)).join('')); } },

  // page 22: too embarrassed to ask? He is not impressed. Tap: tap, tap, tap
  h22: { h: 110, says: ['Tap, tap, tap.', 'Hmph!', 'Tut, tut.'], draw: () => {
    const face = o => cbHHead(0, -75, 21, Object.assign({ ears: [-50, 50], mouth: pth('M-6 -62.5 Q0 -67 6 -62.5', 'none', 2) }, o));
    return rdAt(12, -26, 'cbH22Tail', rdTail('M14 -26 C40 -28 48 -46 38 -60')) + cbHLeg(-1) + limb('M8 -34 L12 -22', 9, CAT.fur) + rdAt(6, 0, 'cbH22Foot', rdBoot(12, -6)) +
      catTorso([0, -34], [0, -58], 15, 13, 0) + rdDo('cbH22See', face({ eyes: 'smug', brow: 1 })) + rdDo('cbH22Roll', face({ look: [.2, -1], brow: .4 })) +
      circ(-10, -46, 5.4, CAT.white, 2) + limb('M11 -54 Q30 -44 13 -39 L-6 -43', 7, CAT.fur) + limb('M-11 -54 Q-30 -42 -12 -36 L5 -41', 7, CAT.fur) + circ(9, -42, 5.6, CAT.white, 2); } },

  // page 23: reading in peace, next to those feet. Tap: he needs that paw to turn the page. Oh, the smell!
  h23: { h: 110, says: ['Pee-yew!', 'Those feet!', 'Flip!'], draw: () => {
    const waft = (x, y, i) => `<g class="cbH23Waft" style="animation-delay:${i * 150}ms">${pth(`M${x} ${y} q5 -7 10 0 t10 0 t10 0`, 'none', 3.2, '#8a9c3e')}</g>`;
    const face = o => cbHHead(0, -75, 21, o);
    const poison = ell(0, -75, 20, 17, 'rgba(120,160,50,.38)', 0, 'none');
    return waft(-66, -94, 0) + waft(-60, -78, 1) + waft(-68, -62, 2) + cbTail() + cbBooted20on('') +
      rdDo('cbH23Nip', face({ look: [0, 1], brow: -.8 })) + rdDo('cbH23Gasp', face({ eyes: 'tight', talk: .5, ears: [-34, 34], over: poison + pth('M-3 -63 C-4 -52 6 -52 5 -63Z', '#e8858a', 1.6) })) +
      pth('M0 -36 Q-16 -47 -31 -42 L-31 -14 L0 -8Z M0 -36 Q16 -47 31 -42 L31 -14 L0 -8Z', '#fbf1d6', 2) + rdAt(0, -36, 'cbH23Page', pth('M0 -36 Q12 -54 29 -49 L29 -24 L0 -12Z', '#fff8e4', 2)) +
      pth('M0 -32 L-33 -38 L-33 -5 L0 2 L33 -5 L33 -38Z', '#2f6b4c', 2.5) + pth('M0 -32 L0 2', 'none', 2.4) + [-1, 1].map(k => pth(`M${k * 5} -27 L${k * 28} -31.5 L${k * 28} -8.5 L${k * 5} -4Z`, 'none', 1.8, '#e0b650')).join('') +
      g('translate(-16.5,-11) skewY(9)', rct(-2, -4, 4, 9, '#a8703a', 1.4) + circ(0, -8, 7, '#86b455', 1.6)) +
      rdArm([-16, -48], [-42, -42], [-33, -22]) +
      rdDo('cbH23Nip', rdArm([16, -48], [40, -50], [3, -70]) + pth('M-2.5 -71 l4 -.5 M-1.5 -68 l4 0', 'none', 1.3)) + rdDo('cbH23Gasp', rdArm([16, -48], [44, -50], [27, -45])); } },

  // page 24: he has found one last little stool. Tap: and somebody wants it
  h24: { h: 110, says: ['Oi!', 'Mine, please!', 'Thump!'], draw: () => {
    const sit = head => rdTail('M-12 -36 C-36 -34 -48 -52 -38 -68') + limb('M-8 -36 L-12 -26', 9, CAT.fur) + limb('M8 -36 L12 -26', 9, CAT.fur) + rdBootFront(-13, -11) + rdBootFront(13, -11) + catTorso([0, -38], [0, -58], 16, 13, 0) + rdArm([-11, -54], [-27, -44], [-23, -36]) + rdArm([11, -54], [27, -44], [23, -36]) + head;
    const face = o => rdHead(0, -76, 20, o);
    return g('translate(-12,0)', rdDo('cbH24Chair', rdCut(67.5, rdDo('cbH24Hand', g('translate(31,-35)', cbHFingers())) + rdDo('cbH24Stool', cbHStool()) + rdDo('cbH24Hand', g('translate(31,-35)', cbHThumb())))) +
      rdDo('cbH24Sit', g('translate(0,-9) scale(.9)', sit(rdDo('cbH24Calm', face({ eyes: 'smug' })) + rdDo('cbH24Look', face({ look: [.2, 1], tilt: 5 })) + rdDo('cbH24Oh', face({ look: [0, 0], eyes: 'wide', talk: .2 }))))) +
      rdDo('cbH24Floor', g('scale(.86)', cbBooted20on() + cbLegs() + cbHHead(0, -74, 21, { eyes: 'tight', ears: [-24, 24], talk: .3 }))) + rdDo('cbH24Dust', rdPuff(-40, 1, .8) + rdPuff(40, 1, .8))); } },

  // page 25: the cuckoo likes him best. Tap: cuckoo!
  h25: { h: 130, says: ['Cuckoo!', 'Cuckoo!', 'Boi-oi-oing!'], draw: () => {
    const bird = cuckoo_Clock4(false), sing = pth('M-32 -54 L-52 -44 L-30 -40Z', '#9e2b2f', 1.5) + bird.replace('L-56 -56 L', 'L-54 -70 L').replace('L-50 -38 L', 'L-50 -27 L');
    const small = s => g('translate(3,0) scale(.46)', castThick(s, 1.5));
    const coil = d => pth(d, 'none', 5.6, INK) + pth(d, 'none', 2.8, '#c9d2d8');
    // the whole spring is there: most of it is behind his head until the bird goes up
    let d = 'M0 0'; for (let y = 0; y < 35; y += 7) d += ` C10 ${y + 1} 10 ${y + 4} 0 ${y + 3.5} C-10 ${y + 3} -10 ${y + 7} 0 ${y + 7}`;
    return g('scale(.84)', cbBody() + sitBoot(-1) + sitBoot(1) + cbLegs() +
      g('translate(0,-101)', rdDo('cbH25Bird', coil(d) + rdDo('cbH25Shut', small(bird)) + rdDo('cbH25Sing', small(sing)))) +
      rdAt(0, -58, 'cbH25Head', rdDo('cbH25Up', rdHead(0, -75, 21, { look: [0, -1] })) + rdDo('cbH25Blink', cbHHead(0, -75, 21, { eyes: 'tight', ears: [-20, 20] })))); } },

  // page 26: nobody is looking, so he plants one. Tap: pat, pat… pop!
  h26: { h: 100, says: ['Pat, pat…', 'Just one.', 'Grow, grow!'], draw: () => {
    const face = o => rdHead(-4, -62, 20, o);
    const shoot = pth('M0 0 C2 -10 -2 -18 0 -28', 'none', 6, INK) + pth('M0 0 C2 -10 -2 -18 0 -28', 'none', 3, '#7aa648') + pth('M0 -27 C-6 -40 -18 -40 -22 -34 C-18 -26 -8 -24 0 -27Z', '#8cc152', 2.2) + pth('M0 -27 C4 -42 16 -44 21 -38 C18 -28 8 -24 0 -27Z', '#6ba544', 2.2);
    return g('translate(-7,0)', rdTail('M-26 -14 C-50 -14 -58 -32 -48 -44') + catTorso([-20, -18], [-8, -42], 17, 13, 1) + rdLeg([-16, -16], [0, -26], [-3, -6]) +
      g('translate(36,-10)', rdDo('cbH26Shoot', shoot)) +
      rdCut(200, g('translate(36,-12)', rdDo('cbH26Nut', pth('M-7 -3 C-7 8 -3 11 0 14 C3 11 7 8 7 -3Z', '#c98a3c', 2.2) + pth('M-9 -3 C-9 -11 9 -11 9 -3 Q0 0 -9 -3Z', '#8a5a2c', 2.2) + pth('M0 -9 L1 -13', 'none', 3))), 0) +
      pth('M11 3 C13 -10 26 -14 36 -13 C48 -14 58 -9 61 3 Q36 7 11 3Z', '#7a5632', 2.4) + pth('M22 -4 l4 1 M36 -5 l4 1 M29 0 l4 0 M44 -2 l4 1', 'none', 2, '#5a3c22') +
      rdDo('cbH26Sly', face({ look: [-1, -.1], tilt: -6 })) + rdDo('cbH26Work', face({ look: [1, .8], tilt: 9 })) + rdDo('cbH26Joy', face({ eyes: 'bright', talk: .55, tilt: 8 })) +
      rdAt(2, -40, 'cbH26Pat', rdArm([0, -41], [14, -36], [20, -17]))); } },

  // page 26b: the very last pie. Nobody looking? Tap: he lifts the lid. Empty. One crumb, and a burp
  h26b: { h: 106, says: ['Burp.', 'One crumb.', 'All gone!'], draw: () => {
    const face = o => cbHHead(-22, -72, 20, o);
    // the lid's own rim is a row of crimps; it is hinged at its right-hand end (51,-25)
    let crimp = 'M-4 -25'; for (let i = 0; i < 7; i++) crimp += ' q4 8 7.86 0';
    const lid = ell(23.5, -25, 27, 6, '#c5822f', 2.3) + pth('M-2 -26 C0 -56 47 -56 49 -26 Q23.5 -18 -2 -26Z', '#dca04a', 2.5) + pth(crimp + ' Q23.5 -36 -4 -25Z', '#c5822f', 2.2) +
      pth('M12 -41 l4 7 M23.5 -44 l0 8 M35 -41 l-4 7', 'none', 2.6, '#7d4a1a') + pth('M4 -36 Q8 -44 15 -46', 'none', 2.4, 'rgba(255,240,200,.8)');
    return rdTail('M-38 -28 C-58 -26 -66 -44 -56 -56') + rdLeg([-16, -32], [-13, -26], [-15, -6]) + catTorso([-26, -34], [-22, -56], 14, 12, 1) + rdLeg([-31, -32], [-35, -26], [-37, -6]) +
      rdDo('cbH26bSteam', pth('M14 -56 q-6 -6 0 -12 t0 -12 M32 -57 q-6 -6 0 -12 t0 -10', 'none', 2.8, '#93a3aa')) +
      ell(23.5, -23, 25, 6.5, '#4a2f1c', 2.4) + ell(27, -20.5, 4, 2.6, '#dca04a', 1.5) +
      pth('M-2 -23 L6 1 L41 1 L49 -23 C45 -14 2 -14 -2 -23Z', '#9aa3aa', 2.5) + pth('M6 -12 L10 -3', 'none', 2.6, '#d5dbe0') +
      rdAt(51, -25, 'cbH26bLid', lid) +
      rdAt(-22, -54, 'cbH26bNod', rdDo('cbH26bHope', face({ look: [1, .8], tilt: 6 })) + rdDo('cbH26bWest', face({ look: [-1, 0], tilt: -5 })) + rdDo('cbH26bEast', face({ look: [1, -.2], tilt: 5 })) + rdDo('cbH26bPeer', face({ look: [1, .9], tilt: 12 })) + rdDo('cbH26bFlat', face({ eyes: 'smug', mouth: pth('M-27 -61 L-17 -61', 'none', 2.2) }))) +
      rdDo('cbH26bClasp', rdArm([-31, -52], [-38, -36], [-19, -41]) + rdArm([-13, -52], [-3, -38], [-13, -43])) +
      rdDo('cbH26bReach', rdAt(-14, -51, 'cbH26bArm', rdArm([-14, -51], [0, -50], [15, -62])) + rdArm([-31, -52], [-44, -42], [-34, -33])) +
      g('translate(17,-30)', rdDo('cbH26bBurp', rdPuff(0, 0, 1.1))); } },

  // page 27: the ogre only shrugs. So does he. Tap: so hard that he leaves his boots behind
  h27: { h: 126, says: ['Shruuug!', 'Who knows?', 'Oops!'], draw: () => {
    const palm = (x, y) => circ(x, y, 6.6, CAT.white, 2) + ell(x, y + 1.2, 2.8, 2.2, CAT.pink, 0, 'none') + [-3, 0, 3].map(d => circ(x + d, y - 2.6 - (d ? 0 : 1), 1.2, CAT.pink, 0, 'none')).join('');
    const face = o => cbHHead(0, -72, 21, o);
    return g('scale(.9)', ell(-11, -28, 9.5, 3.2, '#2e1c10', 1.8) + ell(11, -28, 9.5, 3.2, '#2e1c10', 1.8) +
      rdDo('cbH27Lift', rdTail('M14 -28 C36 -26 46 -40 42 -54') + [-1, 1].map(k => limb(`M${k * 8} -34 L${k * 11} -12`, 8, CAT.fur) + ell(k * 11, -8, 6.4, 5, CAT.white, 2)).join('') + catTorso([0, -36], [0, -58], 15, 13, 0) +
        [-1, 1].map(k => rdDo('cbH27Arm', limb(`M${k * 11} -53 Q${k * 30} -44 ${k * 37} -60`, 7, CAT.fur) + palm(k * 38, -64))).join('') +
        rdDo('cbH27Dunno', face({ eyes: 'smug', brow: -1, mouth: pth('M-6 -60 Q0 -64 6 -60', 'none', 2) })) + rdDo('cbH27Oops', face({ look: [0, 1], brow: -1, talk: .15 }))) +
      rdBootFront(-11, -6) + rdBootFront(11, -6)); } },

  // page 28: he has a plan, and he is telling only us. Tap: psst!
  h28: { h: 120, says: ['Psst!', 'Watch this!', 'I have a plan.'], draw: () => {
    const smile = pth('M-9 -65 Q-3 -58 2 -64 Q8 -57 15 -67', 'none', 2.2);
    const face = o => cbHHead(3, -76, 24, Object.assign({ tilt: 7 }, o));
    return cbBody() + sitBoot(-1) + sitBoot(1) + cbLeg(9) +
      rdAt(2, -50, 'cbH28Near', rdDo('cbH28Wink', face({ eyes: 'wink', mouth: smile, ears: [-6, 0] })) + rdDo('cbH28Talk', rdDo('cbH28TalkA', face({ eyes: 'bright', talk: .12 })) + rdDo('cbH28TalkB', face({ eyes: 'bright', talk: .5 }))) +
        limb('M-15 -44 Q-42 -44 -29 -60', 8, CAT.fur) + g('translate(-24,-68) rotate(14)', ell(0, 0, 6.6, 10.5, CAT.white, 2.2) + pth('M1 -6 L2 -2 M-2 -6.5 L-1.5 -2.5', 'none', 1.4))); } },

  // page 29: a teapot? Then he will have a cup of tea. Tap: a giraffe? Oh
  h29: { h: 122, says: ['Slurp!', 'Not bad.', 'Ahem!'], draw: () => {
    const Y1 = '#f0c75e', Y2 = '#a9652c';
    const patch = [[55, -14, 5, 6], [50, -33, 6, 6], [56, -47, 4, 6], [46, -56, 5, 6], [52, -73, 5, 6], [42, -80, 4, 5]].map(([x, y, a, b]) => ell(x, y, a, b, Y2, 0, 'none', { transform: `rotate(20 ${x} ${y})` })).join('');
    const horn = x => limb(`M${x} -103 L${x + 1} -115`, 3.6, Y1) + circ(x + 1, -117, 4, Y2, 2);
    const giraffe = pth('M43 20 C44 -30 38 -50 32 -88 L50 -96 C58 -60 66 -30 66 20Z', Y1, 2.5) + patch + horn(38) + horn(46) + pth('M49 -98 C55 -108 65 -106 67 -102 C64 -96 57 -92 50 -93Z', Y1, 2.3) +
      pth('M52 -88 C54 -104 40 -108 31 -103 C22 -98 12 -92 5 -85 C-1 -78 4 -70 13 -71 C26 -72 34 -72 42 -75 C48 -78 51 -82 52 -88Z', Y1, 2.5) + pth('M15 -92 C11 -90 8 -87 5 -85 C-1 -78 4 -70 13 -71 C17 -71.5 20 -71.5 24 -71.6 C21 -78 19 -86 15 -92Z', '#f8e6b8', 0, 'none') +
      pth('M15 -92 C11 -90 8 -87 5 -85 C-1 -78 4 -70 13 -71 C26 -72 34 -72 42 -75', 'none', 2.5) + circ(8.5, -82, 1.5, INK, 0, 'none') + circ(34, -93, 5.6, '#fff', 1.8) + circ(32, -91.5, 2.8, INK, 0, 'none') + pth('M27 -98 Q34 -104 41 -98', 'none', 2.8, SELLER_INK) +
      g('translate(13,-77) rotate(-14) scale(.85)', thinMoustache(0, 0, 21, 2.8));
    const face = o => cbHHead(-35, -63, 18, o);
    return rdEdge(rdCut(200, rdDo('cbH29Giraffe', g('translate(0,-4)', rdAt(9, -74, 'cbH29Tongue', limb('M9 -74 C4 -64 9 -58 6 -44', 5, '#7d6a8a')) + giraffe)), 0)) +
      g('translate(-35,0) scale(.84)', cbTail() + cbBooted20on('') + cbLeg(-9)) +
      rdDo('cbH29Sip', face({ eyes: 'closed', tilt: -4, mouth: pth('M-40.5 -53 Q-35 -49.5 -29.5 -53', 'none', 2) })) + rdDo('cbH29Look', face({ look: [1, -.6], brow: -1, talk: .2, tilt: -5 })) +
      g('translate(-12,2)', rdDo('cbH29Cup', rdDo('cbH29Steam', pth('M14 -56 q-5 -5 0 -10 t0 -10 M22 -57 q-5 -4 0 -8 t0 -8', 'none', 2.6, '#93a3aa')) + pth('M28 -46 C38 -48 38 -35 26 -36', 'none', 6, INK) + pth('M28 -46 C38 -48 38 -35 26 -36', 'none', 2.4, '#7fa6c4') +
        pth('M6 -50 L30 -50 C30 -37 25 -31 18 -31 C11 -31 6 -37 6 -50Z', '#fbf6ea', 2.4) + ell(18, -50, 12, 3.2, '#a8672f', 2.2) + pth('M10 -42 q4 4 8 0 q4 4 8 0', 'none', 2, '#3f6f95') +
        ell(18, -28, 15, 3.4, '#fbf6ea', 2.2) + rdArm([-10, -43], [-2, -24], [12, -25]))); } },

  // page 30: a long way off, the old lord hears it again, and he is still in the haystack. Tap: down he goes
  h30: { h: 108, says: ['Not again!', 'Eek!', 'Has he gone?'], draw: () => {
    const H = '#e3bd5c', D = '#b98a32';
    const straw = (x, y, a, l = 9) => g(`translate(${x},${y}) rotate(${a})`, pth(`M0 0 L${l} 0`, 'none', 4.4, INK) + pth(`M0 0 L${l} 0`, 'none', 2.2, '#f0d178'));
    const lord = o => castBust(OLD_LORD, { r: 20, x: 0, cut: 2.4, face: Object.assign({}, LORD_KIND, o) });
    return pth('M-50 2 C-54 -30 -40 -62 -22 -70 C-8 -76 10 -76 22 -70 C42 -60 54 -30 50 2Z', '#cfa546', 2.5) + pth('M-32 -52 l8 -7 M-20 -62 l10 -3 M6 -66 l10 2 M28 -56 l6 8 M-8 -52 l10 2 M14 -50 l9 5 M-34 -38 l7 -5 M34 -40 l5 7 M-16 -42 l8 -4', 'none', 2.3, '#a67c2c') +
      rdCut(200, rdDo('cbH30Lord', g('translate(0,-22)', castThick(lord({ eyes: 'wide', brows: 'shock', mouth: 'O' }), 1.15) + straw(-8, -75, -60) + straw(4, -77, -110, 11) + straw(13, -72, -30, 8))), 0) +
      rdAt(0, 2, 'cbH30Hay', pth('M-54 2 C-58 -18 -50 -32 -40 -36 C-32 -44 -22 -38 -16 -33 C-8 -40 6 -40 12 -33 C22 -42 36 -40 42 -32 C54 -24 56 -8 54 2 Q0 7 -54 2Z', H, 2.5) +
        pth('M-44 -22 l12 5 M-26 -29 l6 10 M-36 -8 l14 -3 M-10 -24 l12 3 M-14 -8 l10 -5 M8 -14 l12 4 M22 -28 l6 9 M32 -12 l12 -4 M38 -24 l7 6 M2 -2 l12 -2 M-48 -4 l9 1', 'none', 2.3, D)) +
      straw(-46, -32, -140) + straw(44, -30, -40) + straw(50, -10, -10, 8) +
      [[-20, -52], [6, -60], [24, -50]].map(([x, y], i) => g(`translate(${x},${y})`, `<g class="cbH30Straw" style="--hx:${[-26, 2, 28][i]}px;animation-delay:${560 + i * 40}ms">${straw(0, 0, i * 70, 10)}</g>`)).join(''); } },

  // page 31: a mouse? Him? He was only looking at his claws. Tap: polish, polish, ting!
  h31: { h: 114, says: ['Fweet-fwoo!', 'Who, me?', 'Tum-te-tum.'], draw: () => {
    const pucker = ell(1, -62.5, 3.2, 3.8, '#7a2a24', 2);
    const face = o => cbHHead(0, -75, 21, Object.assign({ mouth: pucker }, o));
    const claws = (x, y) => [-60, -95, -130].map((a, i) => g(`translate(${x},${y}) rotate(${a + 8})`, pth('M4 -2.4 C9 -3 11 -1 13 2 C10 2 7 3 4 2.400Z', '#fff7e0', 1.6))).join('') + circ(x, y, 6.6, CAT.white, 2) + pth(`M${x - 2} ${y - 5} l0 3 M${x + 2} ${y - 5} l0 3`, 'none', 1.2);
    return rdTail('M14 -26 C40 -26 48 -44 38 -56 C32 -64 42 -70 46 -64') + limb('M-7 -34 L-9 -22', 9, CAT.fur) + rdBootFront(-10, -6) + limb('M8 -34 Q16 -26 4 -20', 9, CAT.fur) + rdBoot(-1, -8, 16) +
      catTorso([0, -34], [0, -58], 15, 13, 0) + rdArm([11, -54], [30, -46], [16, -36]) +
      rdAt(0, -56, 'cbH31Nod', rdDo('cbH31Away', face({ look: [.8, -1], tilt: 5 })) + rdDo('cbH31Down', face({ look: [-1, .3], tilt: -4, mouth: undefined }))) +
      rdDo('cbH31Show', limb('M-11 -54 Q-36 -42 -33 -58', 7, CAT.fur) + claws(-33, -63)) + rdDo('cbH31Rub', rdDo('cbH31Rubs', limb('M-11 -54 Q-32 -40 -10 -44', 7, CAT.fur) + claws(-6, -45))) +
      g('translate(-33,-80)', rdDo('cbH31Ting', star4(0, 0, 11.5, '#fff3b0'))) +
      rdDo('cbH31Tune', cbHNote(30, -84, 1)) + rdDo('cbH31Tune cbH31Late', cbHNote(30, -84, 1.15)); } },

  // page 32: smaller… he is so bored. Tap: the yawn gets out
  h32: { h: 122, says: ['Yaaaaawn!', 'Ho-hum.', 'Smaller…'], draw: () => {
    return cbBody() + sitBoot(-1) + sitBoot(1) +
      rdDo('cbH32Small', cbLeg(9) + cbHHead(0, -75, 21, { eyes: 'smug', talk: .8, tilt: 6, ears: [-14, 14] }) + rdAt(-14, -46, 'cbH32Pat', rdArm([-14, -47], [-34, -44], [-16, -57]))) +
      rdDo('cbH32Big', rdAt(-14, -48, 'cbH32ArmL', rdArm([-15, -47], [-34, -58], [-42, -84])) + rdAt(14, -48, 'cbH32ArmR', rdArm([15, -47], [34, -58], [42, -84])) + rdAt(0, -48, 'cbH32Head', cbHYawn(0, -76, 21))); } },

  // page 33: nobody breathe. Tap: he goes redder and redder
  h33: { h: 118, says: ['Mmmmmf!', 'Don’t move!', 'Wait…'], draw: () => {
    const Y = -73, cheeks = [-1, 1].map(k => circ(k * 15, Y + 7, 12.5, CAT.fur, 2.2)).join('') + [-1, 1].map(k => circ(k * 9.5, Y + 8, 10.5, CAT.white, 0, 'none')).join('');
    const all = catHead(0, Y, 22, 'closed').match(/<[^>]+>/g);
    const red = ell(0, Y, 21, 18, '#d8352a', 0, 'none') + [-1, 1].map(k => circ(k * 15, Y + 7, 11.5, '#d8352a', 0, 'none')).join('');
    const face = all.slice(0, 6).join('') + all[7] + cheeks + rdDo('cbH33Red', red) + cbHHead(0, Y, 22, { eyes: 'huge' }).match(/<[^>]+>/g).filter(t => t.includes('#a5d465')).join('') +
      [-1, 1].map(k => ell(k * 8.8, Y - 2.6, 4.6, 5.4, INK, 0, 'none') + circ(k * 8.8 + 1.8, Y - 5, 1.7, '#fff', 0, 'none')).join('') + all[10] + pth(`M-3 ${Y + 9.5} L3 ${Y + 9.5} M-2 ${Y + 7.5} l-1.5 4 M2 ${Y + 7.5} l1.5 4`, 'none', 1.8) +
      [-1, 1].map(k => pth(`M${k * 17} ${Y + 6} L${k * 38} ${Y + 1} M${k * 18} ${Y + 9} L${k * 39} ${Y + 9} M${k * 17} ${Y + 12} L${k * 37} ${Y + 17}`, 'none', 1)).join('');
    return rdAt(18, -8, 'cbH33Whip', rdTail('M16 -6 C40 -6 50 -22 44 -40 C40 -54 50 -60 54 -66')) + cbBooted20on('') + cbLegs() +
      rdAt(0, -52, 'cbH33Head', face) + rdDo('cbH33Puff', g('translate(0,-62)', rdPuff(-40, 0, .8) + rdPuff(40, 0, .8))); } },

  // page 34: where is he? Only his boots. Tap: in he strolls, very full. Burp. And off he goes
  h34: { h: 92, says: ['Burp!', 'Pardon me!', 'Pat, pat, pat.'], draw: () => {
    const walk = rdTail('M16 -18 C36 -16 46 -34 38 -48') + rdAt(-9, -14, 'cbH34FootL', ell(-11, -4, 9, 5.5, CAT.white, 2.2) + pth('M-14 -3 l0 3 M-10 -3 l0 3', 'none', 1.3)) + rdAt(9, -14, 'cbH34FootR', ell(11, -4, 9, 5.5, CAT.white, 2.2) + pth('M10 -3 l0 3 M14 -3 l0 3', 'none', 1.3)) +
      rdAt(0, -8, 'cbH34Tum', pth('M-15 -56 C-32 -44 -34 -8 -16 -6 C-8 -4 8 -4 16 -6 C34 -8 32 -44 15 -56Z', CAT.fur, 2.5) + ell(0, -28, 18.5, 20, CAT.white, 0, 'none') + pth('M-1.5 -22 q1.5 2 3 0', 'none', 1.6) + pth('M-29 -34 q6 -2 9 2 M-30 -22 q6 -2 9 2 M29 -34 q-6 -2 -9 2 M30 -22 q-6 -2 -9 2', 'none', 2, CAT.dark)) +
      rdDo('cbH34Glad', rdHead(0, -68, 20, { eyes: 'closed', talk: .12 })) + rdDo('cbH34Burp', rdHead(0, -68, 20, { eyes: 'wide', talk: .6 })) +
      limb('M-14 -52 Q-38 -42 -24 -32', 7, CAT.fur) + circ(-22, -31, 5.6, CAT.white, 2) + rdAt(15, -52, 'cbH34Pat', rdArm([14, -52], [36, -42], [12, -33]));
    return g('translate(-54,-6) rotate(-4)', rdBootFront(0, 0)) + g('translate(-32,-6)', rdBoot(0, 0)) + rdEdge(rdDo('cbH34Walk', g('translate(17,0) scale(.92)', walk))); } },

  // the end: all quiet, on a very good cushion. Tap: hic! Whose moustache is that?
  hEnd: { h: 118, says: ['Hic!', 'Oops!', 'Pardon me!'], draw: () => {
    const tassel = (x, y) => pth(`M${x} ${y} l-4 8 l8 0Z`, '#e0b650', 1.8) + circ(x, y, 3, '#e0b650', 1.8);
    const face = o => cbHHead(0, -74, 21, o);
    return rdAt(0, 2, 'cbHEndSquash', pth('M-50 -12 C-48 -20 -24 -22 0 -21 C24 -22 48 -20 50 -12 C54 -4 50 2 46 3 C24 6 -24 6 -46 3 C-50 2 -54 -4 -50 -12Z', '#a8323a', 2.5) + pth('M-46 -8 C-20 -3 20 -3 46 -8', 'none', 2.2, '#e0b650') + pth('M-30 -17 Q-18 -13 -8 -16 M30 -17 Q18 -13 8 -16', 'none', 2, '#7a1f28')) + tassel(-51, -6) + tassel(51, -6) +
      g('translate(0,-16) scale(.88)', rdAt(0, 0, 'cbHEndHop', rdTail('M18 -6 C44 -6 52 -22 42 -34') + pth('M-15 -56 C-34 -44 -36 -4 -18 0 C-8 2 8 2 18 0 C36 -4 34 -44 15 -56Z', CAT.fur, 2.5) + ell(0, -25, 17, 20, CAT.white, 0, 'none') + pth('M-26 -37 q5 -2 7 2 M26 -37 q-5 -2 -7 2', 'none', 2, CAT.dark) + sitBoot(-1) + sitBoot(1) +
        rdArm([-14, -48], [-32, -34], [-9, -25]) + rdArm([14, -48], [32, -34], [9, -25]) +
        rdDo('cbHEndCalm', face({ eyes: 'closed', mouth: pth('M-7 -63.5 Q0 -57 7 -63.5', 'none', 2) })) +
        rdDo('cbHEndHic', face({ look: [0, 1], brow: -1, mouth: ell(0, -58.5, 2.8, 2.6, '#7a2a24', 1.6), ears: [-10, 10] }) + thinMoustache(0, -63, 31, 3.2)))); } }
});
