/* =====================================================================
   THE COVER AND THE AUTUMN PAGE
   ===================================================================== */

/* ---------- the cover ---------- */
// A thin man's head and shoulders, black against the light, in his tall hat:
// you can see his hat, his long nose and one end of his moustache. The sill
// at y = 0; about 50 tall.
function hatShadow4() {
  const K = '#2a1c2e';
  return pth('M-25 0 C-24 -13 -13 -17 -7 -18 L-7 -23 C-12 -26 -13 -30 -12 -34 L-19 -30 L-13 -37 L12 -37 C14 -27 11 -24 6 -22 L6 -18 C14 -17 24 -13 25 0Z', K, 0, 'none') +
    pth('M-20 -37 Q-2 -33 19 -37 Q20 -41 12 -41 L10 -55 Q-1 -59 -11 -55 L-13 -41 Q-21 -41 -20 -37Z', K, 0, 'none') +
    `<g class="curlC4">${pth('M-9 -27 C-15 -24 -21 -25 -23 -30 C-24 -34 -20 -35 -19 -32', 'none', 2.6, K, { 'stroke-linecap': 'round' })}</g>`;
}
// The cover: the gold medallion with its crown, the same as on the other
// parts. In it, the golden carriage rolls up the north road in the sun, with
// Boots racing far ahead; and at the end of the road, under a dark cloud, at
// the foot of the bare mountain, is the old house, its logs heaped up round
// it and one window lit, with the shape of somebody in a tall hat. On the
// left is a turnip, and on the right is the hat. Tap the window and the shape
// twirls its moustache; tap the carriage and it rolls; tap Boots and he
// bounds; tap the hat and it hops.
function p4Cover() {
  const cx = 600, cy = 440, R = 318;
  let s = '';
  for (const side of [-1, 1]) {
    const x0 = cx + side * (R + 20);
    s += pth(`M${x0} ${cy} C${x0 + side * 90} ${cy - 80} ${x0 + side * 120} ${cy - 200} ${x0 + side * 210} ${cy - 230} M${x0} ${cy + 40} C${x0 + side * 100} ${cy + 80} ${x0 + side * 130} ${cy + 200} ${x0 + side * 220} ${cy + 220}`, 'none', 2.5);
    const leaves = [[x0 + side * 70, cy - 70, -40], [x0 + side * 120, cy - 170, -20], [x0 + side * 200, cy - 225, 10], [x0 + side * 80, cy + 85, 200], [x0 + side * 140, cy + 180, 190], [x0 + side * 215, cy + 218, 170]];
    for (const l of leaves) s += g(`translate(${l[0]},${l[1]}) rotate(${side * l[2]}) scale(1.6)`, ivyLeaf());
  }
  s += g(`translate(${cx - R - 150},${cy + 206}) rotate(-12) scale(2.25)`, fineLines(turnip(), .8));
  s += `<g data-tap="hatC4" data-px="1062" data-py="570">${ell(1062, 650, 92, 74, 'transparent', 0, 'none')}<g class="hatC4">${g('translate(1064,690) rotate(-9) scale(2.9)', fineLines(sellerHatOnly(21), .75))}</g></g>`;
  // the picture: sun behind us, a dark cloud in front
  let v = `<linearGradient id="skyCov4" gradientUnits="userSpaceOnUse" x1="300" y1="0" x2="920" y2="0"><stop offset="0" stop-color="#9ccbe4"/><stop offset=".45" stop-color="#b9cfd8"/><stop offset="1" stop-color="#8d95a3"/></linearGradient>` + rct(260, 100, 680, 700, 'url(#skyCov4)', 0, 'none') + rct(260, 330, 680, 170, '#f6e6b8', 0, 'none', { opacity: .55 });
  v += cloud(352, 292, 80);
  v += northMountain(474, 494, 760, 290);
  const top = x => 366 - 26 * Math.sin(Math.max(0, Math.min(1, (x - 280) / 680)) * Math.PI) + 5 * Math.sin(x / 40);
  const r = rng(4001);
  for (let x = 284; x < 920; x += 18 + r() * 12) v += fir(x, top(x) + 5, 38 + r() * 18);
  v += bareSlope4(top, 500, 4002);
  v += rainCloud4(766, 214, 380, .7) + rainCloud4(640, 176, 220, .3);
  v += pth('M250 506 C420 490 700 500 950 488 L950 800 L250 800Z', '#b3b264', 2.4, '#7a7a3a');
  // the road, from the front of the carriage to his front door
  v += pth('M690 512 C700 530 640 540 604 552 C574 564 620 580 690 590 C770 604 750 634 640 648 C520 660 380 662 250 690 L250 770 C420 742 640 736 780 712 C900 690 880 610 770 582 C716 568 664 562 690 548 C716 536 732 528 722 512Z', '#e3cc98', 2.4, '#a8916a');
  for (const [x, y, w] of [[860, 560, 11], [826, 536, 8], [392, 560, 13], [452, 540, 9], [352, 600, 15], [520, 600, 14], [884, 640, 15], [482, 572, 10]]) v += stump(x, y, w);
  // the old house, with one window lit
  const H = [704, 512, .5], W = [H[0] - 40 * .5 - 8, H[1] - 252 * .5];
  v += g(`translate(${H[0]},${H[1]}) scale(${H[2]})`, fineLines(manorHouse({ ogre: true }), 1.25));
  v += circ(H[0], W[1] + 22, 92, 'url(#glowWarm)', 0, 'none');
  v += `<g data-tap="windowC4" data-px="704" data-py="330">${rct(H[0] - 80, W[1] - 66, 160, 150, 'transparent', 0, 'none')}` + rct(H[0] - 31, W[1] - 8, 62, 60, MANOR.trim, 2.6) + rct(H[0] - 26, W[1] - 3, 52, 50, '#ffd978', 2) + `<clipPath id="winC4"><rect x="${H[0] - 26}" y="${W[1] - 3}" width="52" height="50"/></clipPath><g clip-path="url(#winC4)">${g(`translate(${H[0]},${W[1] + 48}) scale(.84)`, hatShadow4())}</g>` + ln(H[0] - 26, W[1] + 18, H[0] - 10, W[1] + 18, MANOR.trim, 0) + '</g>';
  // the sunny verge, and Boots, far ahead
  v += `<g data-tap="dashC4" data-px="806" data-py="506">${rct(726, 496, 160, 136, 'transparent', 0, 'none')}<g class="boltC4">${g('translate(806,590) scale(-.56,.56)', fineLines(bootsDash(), 1.1))}${pth('M858 566 l24 4 M860 577 l30 4 M856 587 l20 2', 'none', 2.6, '#fff8dc', { 'stroke-linecap': 'round' })}</g></g>`;
  v += `<g data-tap="coachC4" data-px="520" data-py="500">${g('translate(458,720) rotate(-3) scale(.87)', `<g class="trundle">${northCoach({ king: { eyes: 'open', mouth: 'grin' } })}</g>`)}</g>`;
  v += pth('M250 752 C420 738 640 744 950 722 L950 800 L250 800Z', '#93a04c', 2.4, '#66742f') + meadow(4003, 400, 800, 750, 764, 14, '#5d6f2c', ['#e3b03a', '#d9822b']);
  v += fallingLeaves([[380, 300, 0], [470, 260, 3.2], [330, 380, 6.1]]);
  s += `<clipPath id="coverClip4"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath><g clip-path="url(#coverClip4)">${v}</g>`;
  s += circ(cx, cy, R + 12, 'none', 24, GOLD) + circ(cx, cy, R, 'none', 2.5) + circ(cx, cy, R + 24, 'none', 2.5);
  for (let i = 0; i < 24; i++) {
    const a = i / 24 * Math.PI * 2;
    s += circ(cx + Math.cos(a) * (R + 12), cy + Math.sin(a) * (R + 12), 4.5, i % 2 ? '#9e2b2f' : '#2b4a8b', 1.2);
  }
  return s + crown(cx, cy - R - 30, 1.15);
}
function tapWindowC4(c) {
  c.once(c.el, 'twirlingC4', 1900);
  c.pop(704, 330, 'heh, heh…', 32);
}
function tapCoachC4(c) {
  c.once(c.el, 'rolling', 2200);
  c.pop(500, 500, 'clip-clop!', 34);
}
function tapDashC4(c) {
  c.once(c.el, 'boltingC4', 2200);
  c.pop(800, 530, 'whoosh!', 32);
}
function tapHatC4(c) {
  c.once(c.el, 'hoppingC4', 1000);
  c.pop(1062, 580, 'hm?', 36);
}

/* ---------- the Autumn page ---------- */
// A wild goose on the wing, flying to the left, its neck stretched out.
// About 110 long, the middle of its back at 0,0. Its wings beat between up
// and down; late: how far behind the others its wings are, in seconds.
function goose4(late = 0) {
  const B = '#9a8a76', L = '#d9cfbd', D = '#5f5344';
  const wing = up => up
    ? pth('M-6 -6 C-2 -30 12 -54 34 -66 C32 -52 34 -42 30 -32 C30 -22 24 -12 18 -4Z', '#85765f', 2.2) + pth('M4 -22 C10 -32 18 -42 28 -50 M8 -14 C14 -22 20 -30 28 -36', 'none', 1.5, D)
    : pth('M-6 -4 C-4 16 6 38 24 50 C26 38 28 28 26 20 C26 10 22 2 18 -4Z', '#85765f', 2.2) + pth('M4 12 C8 22 14 30 22 38 M10 6 C14 14 18 20 24 24', 'none', 1.5, D);
  const body = pth('M50 -8 L66 -12 L60 0 L46 4Z', L, 2) + pth('M-70 -7 C-64 -14 -54 -13 -48 -8 C-36 -5 -26 -9 -10 -11 C16 -14 40 -10 52 -4 C40 8 12 13 -8 9 C-22 6 -36 3 -48 1 C-56 3 -66 1 -70 -7Z', B, 2.4) + pth('M-8 8 C10 11 32 8 46 0 C32 4 8 4 -12 2Z', L, 0, 'none') + pth('M-69 -8 L-83 -3 L-68 0Z', '#e08a34', 1.8) + circ(-61, -8, 1.8, INK, 0, 'none');
  return `<g class="wingA4" style="animation-delay:${f(-late)}s">${wing(true)}</g><g class="wingB4" style="animation-delay:${f(-late)}s">${wing(false)}</g>` + body;
}
// Autumn, in its arch, like the season pages of the other parts; but this is
// the end of autumn, a long way north. The mountain is bare. The geese are
// going south, and so is another cartload of logs, creaking down the hill;
// only our road goes north. Boots has been and gone. Tap the geese and they
// honk; tap the cart and it rolls; tap the tree and down come the leaves.
function p4Autumn() {
  let s = `<linearGradient id="skyAut4" gradientUnits="userSpaceOnUse" x1="0" y1="20" x2="0" y2="470"><stop offset="0" stop-color="#86aec8"/><stop offset=".55" stop-color="#cbd9d6"/><stop offset="1" stop-color="#fae2b0"/></linearGradient>` + rct(0, 0, 1200, 800, 'url(#skyAut4)', 0, 'none');
  for (const [x, y, w] of [[860, 128, 260], [520, 296, 300], [960, 238, 220], [400, 96, 180]]) s += pth(`M${x - w / 2} ${y} Q${x - w / 4} ${y - 16} ${x} ${y - 6} Q${x + w / 4} ${y - 19} ${x + w / 2} ${y} Q${x} ${y + 12} ${x - w / 2} ${y}Z`, '#fbf3e0', 0, 'none', { opacity: .8 });
  s += northMountain(760, 500, 940, 372);
  const top = x => 392 - 78 * Math.exp(-Math.pow((x - 770) / 300, 2)) + 7 * Math.sin(x / 66) + 4 * Math.sin(x / 27);
  const r = rng(4011);
  for (let x = 150; x < 1060; x += 21 + r() * 14) if (r() < .8) s += fir(x, top(x) + 6, 46 + r() * 26);
  s += bareSlope4(top, 510, 4012);
  // the low fields
  s += pth('M-10 516 C260 498 560 520 800 506 C960 498 1080 508 1210 500 L1210 810 L-10 810Z', '#b5a75e', 2.4, '#7f743c');
  // the road, down off the mountain and away to the left, and to the right
  s += pth('M797 350 C806 366 786 384 798 400 C814 420 780 448 800 474 C826 496 872 500 852 528 C830 560 660 580 500 618 C360 652 220 676 100 690 L100 770 C300 752 420 716 560 690 C760 654 960 640 1110 632 L1110 596 C1000 600 900 598 880 584 C876 560 912 534 902 510 C892 484 838 478 830 464 C822 446 838 420 818 400 C806 384 814 366 802 350Z', '#dcc592', 2.2, '#a8916a');
  s += pth('M150 726 C360 694 480 668 620 640 C760 614 900 606 1080 616', 'none', 4, 'rgba(150,120,70,.35)', { 'stroke-linecap': 'round' });
  for (const [x, y, w] of [[620, 548, 12], [690, 534, 10], [560, 536, 9], [960, 552, 12], [1020, 538, 9], [940, 528, 8], [760, 730, 24], [880, 706, 20], [690, 752, 27], [430, 560, 11]]) s += stump(x, y, w);
  // the geese, in their V, going south
  let geese = '';
  [[300, 210, .5], [352, 178, .47], [402, 152, .44], [454, 128, .42], [506, 106, .39], [362, 236, .47], [424, 262, .45], [488, 286, .42], [552, 308, .4]].forEach(([x, y, k], i) => { geese += g(`translate(${x},${y}) scale(${k})`, goose4((i * .13) % .9)); });
  s += `<g data-tap="geese4" data-px="430" data-py="130">${pth('M220 190 L540 60 L590 150 L470 200 L620 310 L540 350Z', 'transparent', 0, 'none')}<g class="geese4">${geese}</g></g>`;
  // the log cart, creaking down
  s += `<g data-tap="cartA4" data-px="560" data-py="470">${rct(380, 490, 330, 170, 'transparent', 0, 'none')}${g('translate(598,622) rotate(-12)', `<g class="cartA4">${ell(-30, 2, 170, 10, 'rgba(60,45,20,.25)', 0, 'none')}${g('scale(-1.02,1.02)', logCart())}</g>`)}</g>`;
  // the big beech, letting go of its leaves
  s += `<g data-tap="leavesA4" data-px="270" data-py="330">${leafyTree(206, 716, 470, 4013, 'autumn')}` + fallingLeaves([[250, 360, 0], [330, 400, 2.4], [290, 330, 4.6], [370, 440, 6.3], [210, 420, 7.6]]) +
    `<g class="flurry">${fallingLeaves([[220, 330, 0], [260, 360, .2], [300, 310, .4], [340, 380, .1], [380, 340, .5], [280, 400, .3], [320, 420, .6], [240, 290, .15], [360, 300, .35]], true)}</g></g>`;
  // the near bank: fallen leaves, and a fingerpost
  s += pth('M100 716 C260 704 420 742 620 752 C800 760 960 728 1110 716 L1110 810 L100 810Z', '#8f9148', 2.4, '#636530');
  const q = rng(4014), cols = ['#d9822b', '#c0502a', '#e3b03a', '#b5452f', '#d06a2a'];
  for (let i = 0; i < 74; i++) { const x = 150 + Math.pow(q(), 1.4) * 760, y = 730 + q() * 48 + (x > 400 && x < 800 ? 18 : 0); s += g(`translate(${f(x)},${f(y)}) rotate(${f(q() * 360)}) scale(${f(.9 + q() * .5)})`, autumnLeaf(cols[i % 5])); }
  s += g('translate(-46,0)', ell(996, 762, 40, 7, 'rgba(40,35,10,.3)', 0, 'none') + rct(985, 542, 18, 222, '#7a5636', 2.8) + pth('M989 580 V756 M997 560 V740', 'none', 1.3, '#4f3520') + pth('M984 540 L994 526 L1004 540Z', '#8f6a45', 2.6) +
    pth('M880 566 L1034 562 L1054 586 L1035 611 L880 614Z', '#c79a64', 3) + pth('M890 580 q50 -6 120 -3 M890 604 q60 -4 130 -2', 'none', 1.3, '#8a6238') + note(952, 599, 'North', 34, 'middle').replace(/fill="[^"]*"/, `fill="${INK}"`) + circ(994, 573, 2.6, '#3f3a35', 0, 'none') + circ(994, 604, 2.6, '#3f3a35', 0, 'none'));
  const leaf = g('rotate(24) scale(2.6)', autumnLeaf('#e0a03a'));
  const gooseHead = pth('M-18 40 C-16 20 -18 4 -14 -10 C-10 -26 10 -30 18 -18 C24 -8 18 2 10 6 C10 20 16 30 22 40Z', '#9a8a76', 2.6) + pth('M16 -20 C28 -18 38 -10 40 -4 C30 0 20 2 14 2Z', '#e08a34', 2.2) + circ(8, -14, 3.2, INK, 0, 'none') + circ(9, -15, 1, '#fff', 0, 'none') + pth('M-12 14 q8 4 18 0 M-13 26 q10 5 24 0', 'none', 1.6, '#5f5344');
  return hoursFrame(s, leaf, gooseHead);
}
function tapGeese4(c) {
  c.once(c.el, 'honking4', 2400);
  c.pop(330, 130, 'honk!', 38);
  c.pop(560, 230, 'honk!', 32, 450);
}
function tapCartA4(c) {
  c.once(c.el, 'rollingA4', 2800);
  c.pop(640, 480, 'creeeak…', 36);
}
function tapLeavesA4(c) {
  c.once(c.el, 'flurrying', 3600);
  c.pop(330, 300, 'rustle…', 34);
}
