/* =====================================================================
   PAGE 30: THE RIVER IN THE SEA
   No wind at all. The king fans the sail with his hat, the owl flaps at it
   and two sailors blow at it, and it hangs there like washing. But below the
   water a great soft current is going along, with all sorts of creatures
   riding in it. Tap: everybody gives up and falls asleep, and the current
   carries them past an island, a whale and a lighthouse, while they snore.
   ===================================================================== */

const KING_V30 = { sp: TP_KING3, x: 884, y: 338, k: 1.16, face: -1, l: [62, 58], w: 15 };
const TRIP_V30 = 3600, BED_V30 = 1200;

/* ---------- who rides in the current ---------- */

function turtleV30() {
  let s = tpShape('M-40 8 C-66 14 -74 34 -58 38 C-44 34 -30 24 -22 12Z', 'sage', 'b', 3.6) + tpShape('M30 10 C40 34 62 48 72 40 C74 26 60 10 44 4Z', 'sage', 'b', 3.6);
  s += tpShape('M50 -8 C56 -30 88 -34 98 -18 C104 -4 90 10 70 8 C60 8 54 2 50 -8Z', 'sage1', 'a', 3.8) + circ(84, -16, 4, TP.ink, 0, 'none') + pth('M98 -10 Q90 -4 80 -6', 'none', 2.8, TP.ink);
  s += tpShape('M-62 6 C-56 -44 40 -52 62 2 C40 20 -36 22 -62 6Z', 'walnut1', 'a', 4.2) + pth('M-30 -30 L-18 6 M8 -40 L10 10 M36 -28 L32 8 M-50 -8 Q0 -20 54 -10', 'none', 3, TP.walnut[0]);
  return s + tpShape('M-4 10 C4 40 -14 60 -28 54 C-34 40 -28 20 -22 10Z', 'sage1', 'a', 3.6);
}
function jellyV30() {
  let s = '';
  for (const x of [-24, -8, 8, 24]) s += pth(`M${x} 4 q-9 14 0 27 q9 14 0 27`, 'none', 8, TP.ink) + pth(`M${x} 4 q-9 14 0 27 q9 14 0 27`, 'none', 4, TP.madder[1]);
  return s + tpShape('M-38 8 C-42 -46 42 -46 38 8 C30 14 24 0 16 8 C8 14 2 0 -8 8 C-16 14 -24 0 -38 8Z', 'madder1', 'c', 3.8) + circ(-9, -10, 3.4, TP.ink, 0, 'none') + circ(9, -10, 3.4, TP.ink, 0, 'none') + pth('M-5 -3 Q0 2 5 -3', 'none', 2.6, TP.ink);
}
function octopusV30() {
  let s = '';
  for (const [x, a] of [[-34, -1], [-20, -1], [-6, -1], [10, 1], [24, 1], [36, 1]]) s += pth(`M${x * .7} 0 C${x} 22 ${x - 10 * a} 38 ${x + 6 * a} 50 C${x + 16 * a} 56 ${x + 22 * a} 46 ${x + 14 * a} 40`, 'none', 15, TP.ink) + pth(`M${x * .7} 0 C${x} 22 ${x - 10 * a} 38 ${x + 6 * a} 50 C${x + 16 * a} 56 ${x + 22 * a} 46 ${x + 14 * a} 40`, 'none', 8.6, TP.tawny[1]);
  s += tpShape('M-36 6 C-52 -36 -40 -72 0 -74 C40 -72 52 -36 36 6 C20 18 -20 18 -36 6Z', 'tawny1', 'a', 4);
  for (const x of [-12, 14]) s += circ(x, -22, 9, TP.snow[0], 3, TP.ink) + circ(x + 2, -21, 4, TP.ink, 0, 'none');
  return s + pth('M-8 -4 Q2 4 14 -4', 'none', 3, TP.ink) + circ(-22, -52, 4, TP.tawny[0], 0, 'none') + circ(-10, -60, 3, TP.tawny[0], 0, 'none');
}
function seahorseV30() {
  let s = pth('M-4 20 C10 44 4 62 -12 60 C-22 56 -18 44 -10 48', 'none', 14, TP.ink) + pth('M-4 20 C10 44 4 62 -12 60 C-22 56 -18 44 -10 48', 'none', 8, TP.weld[0]);
  s += tpShape('M-22 -2 L-34 -12 L-32 4 L-22 10Z', 'weld1', 'b', 3);
  s += tpShape('M-4 -48 C14 -54 24 -44 26 -36 L48 -34 L48 -26 L26 -24 C14 -18 20 0 16 14 C10 30 -10 32 -18 16 C-26 -4 -12 -14 -12 -28 C-12 -40 -10 -44 -4 -48Z', 'weld', 'a', 3.8);
  s += pth('M-4 -48 l-4 -12 l8 6 l4 -10 l5 10 l7 -6 l0 10', TP.weld[1], 3, TP.ink) + circ(14, -36, 3.6, TP.ink, 0, 'none') + pth('M-14 0 L14 -2 M-16 11 L14 10', 'none', 2.6, TP.ink);
  return s;
}
function pufferV30() {
  let spikes = '';
  for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, q = (t, r) => `${f(Math.cos(t) * r)} ${f(Math.sin(t) * r * .9)}`; spikes += `M${q(a - .12, 33)} L${q(a, 46)} L${q(a + .12, 33)} `; }
  let s = tpShape('M-32 0 L-56 -16 L-50 0 L-56 16Z', 'weld1', 'b', 3.4) + pth(spikes, TP.weld[1], 2.8, TP.ink) + tpShape('M-36 0 C-36 -44 36 -44 36 0 C36 44 -36 44 -36 0Z', 'weld1', 'a', 3.8);
  return s + circ(14, -10, 8, TP.snow[0], 3, TP.ink) + circ(16, -10, 3.6, TP.ink, 0, 'none') + circ(31, 6, 5, TP.madder[1], 2.8, TP.ink) + pth('M-10 4 q-12 6 -4 14', 'none', 3, TP.ink);
}

/* ---------- what they drift past ---------- */

function seaRockV30() {
  let s = tpShape('M-96 24 C-84 -8 -50 -30 -14 -24 C20 -40 66 -16 92 24Z', 'slate', 'b', 4.2);
  // a seal on it, watching
  s += tpShape('M-52 -18 C-70 -34 -84 -34 -88 -24 C-82 -12 -66 -8 -50 -8Z', 'slate1', 'c', 3.6) + tpShape('M-56 -12 C-30 -42 0 -50 10 -80 C18 -100 50 -98 54 -78 C56 -66 46 -60 40 -54 C44 -32 36 -14 12 -12Z', 'slate1', 'a', 4);
  return s + circ(38, -80, 4, TP.ink, 0, 'none') + pth('M52 -76 l8 2 M50 -68 l9 5 M44 -66 Q50 -62 54 -68', 'none', 2.6, TP.ink) + tpShape('M14 -22 C24 -14 38 -12 42 -4 C28 -2 10 -6 4 -16Z', 'slate', 'c', 3.4);
}
function palmV30(x, y, h, lean) {
  const tx = x + lean, ty = y - h;
  let s = tpLimb(`M${x} ${y} Q${x + lean * .2} ${y - h * .6} ${tx} ${ty}`, 15, 'walnut1');
  for (let i = 1; i < 6; i++) { const t = i / 6.4; s += pth(`M${f(x + lean * t * t - 8)} ${f(y - h * t)} q8 6 16 0`, 'none', 3, TP.walnut[0]); }
  for (const [dx, dy] of [[-78, 26], [-62, -24], [0, -52], [62, -26], [80, 22]]) s += tpShape(`M${tx} ${ty} Q${f(tx + dx * .5)} ${f(ty + dy - 34)} ${tx + dx} ${ty + dy} Q${f(tx + dx * .5)} ${f(ty + dy - 6)} ${tx} ${ty}Z`, 'sage', 'b', 3.8);
  return s + circ(tx - 7, ty + 6, 9, TP.walnut[0], 3, TP.ink) + circ(tx + 9, ty + 8, 9, TP.walnut[0], 3, TP.ink);
}
function islandV30() {
  let s = palmV30(-50, 0, 190, -46) + palmV30(34, 4, 150, 54);
  s += tpShape('M-190 26 C-150 -16 -60 -34 10 -28 C90 -30 160 -8 196 26Z', 'weld1', 'a', 4.4);
  // a goat on it, looking up
  return s + g('translate(110,-14) scale(.5)', goatV23());
}
function whaleV30() {
  const tail = tpShape('M-216 12 C-236 -24 -238 -50 -228 -74 C-250 -86 -280 -84 -292 -100 C-264 -116 -232 -112 -216 -92 C-202 -114 -172 -122 -146 -108 C-156 -90 -184 -84 -204 -72 C-206 -46 -186 -16 -158 12Z', 'woad', 'b', 4.4);
  let s = tail + tpShape('M-176 26 C-160 -60 -60 -112 50 -108 C140 -104 190 -50 196 26Z', 'woad', 'a', 4.8);
  s += pth('M196 22 C150 6 100 2 40 26Z', tpFill('snow1', 'c'), 3.4, TP.ink) + pth('M70 24 l10 -12 M100 26 l12 -16 M130 26 l12 -15', 'none', 2.6, TP.ink);
  s += tpLine('M122 -34 Q138 -20 154 -34', 4.4);
  return s + `<g class="spoutV30">${pth('M44 -108 C40 -170 40 -190 44 -214 M44 -190 C20 -236 -10 -232 -24 -204 M44 -190 C66 -236 96 -232 110 -204 M44 -206 C34 -240 14 -254 -4 -250 M44 -206 C54 -240 74 -254 92 -250', 'none', 15, TP.ink, { 'stroke-linecap': 'round' }) + pth('M44 -108 C40 -170 40 -190 44 -214 M44 -190 C20 -236 -10 -232 -24 -204 M44 -190 C66 -236 96 -232 110 -204 M44 -206 C34 -240 14 -254 -4 -250 M44 -206 C54 -240 74 -254 92 -250', 'none', 8, TP.snow[0], { 'stroke-linecap': 'round' })}</g>`;
}
function lighthouseV30() {
  let s = tpShape('M-130 26 C-110 -14 -70 -38 0 -36 C70 -38 110 -10 134 26Z', 'slate', 'a', 4.4);
  s += tpShape('M-46 -32 L-32 -206 L32 -206 L46 -32Z', 'snow', 'b', 4.6);
  for (const y of [-176, -116, -66]) { const w = y => 32 + (y + 206) * 14 / 174, h = 30; s += tpShape(`M${f(-w(y))} ${y} L${f(w(y))} ${y} L${f(w(y + h))} ${y + h} L${f(-w(y + h))} ${y + h}Z`, 'madder', 'c', 3.6); }
  s += tpShape('M-26 -212 L-26 -248 L26 -248 L26 -212Z', 'weld1', 'a', 4) + pth('M-8 -212 V-248 M10 -212 V-248', 'none', 3, TP.ink) + tpShape('M-42 -212 H42 V-202 H-42Z', 'walnut', 'c', 3.6) + tpShape('M-34 -248 L0 -276 L34 -248Z', 'madder', 'a', 4) + tpShape('M-14 -34 V-58 A14 14 0 0 1 14 -58 V-34Z', 'walnut', 'c', 3.6);
  return s;
}
function bedV30() {
  let s = '';
  const weed = (x, h, n) => { let q = ''; for (let i = 0; i < n; i++) { const X = x + i * 15, H = h - (i % 2) * 22; q += pth(`M${X} 742 q-15 ${-H * .25} 0 ${-H * .5} t0 ${-H * .5}`, 'none', 14, TP.ink, { 'stroke-linecap': 'round' }) + pth(`M${X} 742 q-15 ${-H * .25} 0 ${-H * .5} t0 ${-H * .5}`, 'none', 7.6, TP.sage[i % 2], { 'stroke-linecap': 'round' }); } return q; };
  for (let c = 0; c < 4; c++) {
    const X = c * BED_V30;
    s += g(`translate(${X},0)`, pth('M0 718 C120 702 220 724 340 712 C480 700 600 726 740 712 C880 698 1040 724 1200 718 V742 H0Z', tpFill('oat', 'a'), 0, 'none') + tpLine('M0 718 C120 702 220 724 340 712 C480 700 600 726 740 712 C880 698 1040 724 1200 718', 3.6) +
      weed(56, 70, 3) + weed(1010, 92, 4) + tpShape('M260 736 C264 704 292 692 322 698 C350 690 374 712 378 736Z', 'slate', 'a', 4) + tpShape('M610 722 l9 -21 l9 21 l22 1 l-17 14 l6 5 h-40 l6 -5 l-17 -14Z', 'madder1', 'a', 3.4) +
      g('translate(820,738) rotate(-9)', tpShape('M-40 0 V-34 C-40 -58 40 -58 40 -34 V0Z', 'walnut', 'a', 4) + pth('M-40 -30 H40', 'none', 4, TP.ink) + tpShape('M-8 -38 H8 V-20 H-8Z', 'weld', 'c', 3)));
  }
  return s;
}

/* ---------- the picture ---------- */

const WATER_V30 = 470;
// The sail, hanging straight down with the pegs still in it.
const SAIL_V30 = 'M424 118 L780 118 C772 172 786 232 768 300 C736 314 706 288 668 304 C630 320 592 292 552 306 C514 318 476 292 438 304 C422 236 434 176 424 118Z';
function sailV30() {
  let st = '';
  for (let i = 0; i < 9; i++) st += rct(410 + i * 42, 100, 42, 230, tpFill(i % 2 ? 'woad' : 'snow', i % 2 ? 'c' : 'a'), 0, 'none') + ln(410 + i * 42, 100, 410 + i * 42, 330, TP.inkLight, 2);
  let s = `<clipPath id="sailV30c"><path d="${SAIL_V30}"/></clipPath>` + g('', st + pth('M470 124 C476 190 462 240 474 304 M536 124 C530 200 544 240 534 300 M668 124 C676 190 660 240 672 300 M728 124 C722 190 736 240 726 300', 'none', 3, TP.ink, { opacity: .5 }), { 'clip-path': 'url(#sailV30c)' }) + tpLine(SAIL_V30, 4.4);
  s += circ(602, 212, 42, tpFill('snow', 'b'), 3.8, TP.ink) + tpShape('M574 230 L572 194 L588 210 L602 186 L616 210 L632 194 L630 230Z', 'weld', 'c', 3.6);
  return s;
}
// The king's best hat, held by its brim at (0,0), the crown of it up the way.
function bestHatV30() {
  let s = tpShape('M10 -20 C24 -66 92 -66 100 -18Z', 'madder', 'a', 4) + pth('M12 -24 Q56 -12 99 -22', 'none', 11, TP.ink) + pth('M12 -24 Q56 -12 99 -22', 'none', 6, TP.weld[0]);
  s += tpShape('M-12 -8 C24 -26 92 -26 126 -8 C96 8 20 8 -12 -8Z', 'madder', 'c', 4);
  return s + tpShape('M84 -34 C112 -62 136 -92 120 -112 C100 -104 82 -74 74 -40Z', 'snow', 'a', 3.6) + pth('M82 -38 Q104 -66 116 -102', 'none', 2.6, TP.inkLight);
}
function pageV30() {
  let s = tpGround();
  // clouds that hardly move, and the flat far sea
  const clouds = g('', [0, 1, 2].map(c => g(`translate(${c * 1200},0)`, tpCloud(120, 120, 190, 'snow') + tpCloud(1030, 104, 230, 'snow1'))).join(''));
  s += `<g class="skyV30">${clouds}</g>`;
  s += rct(0, 336, 1200, WATER_V30 - 336, tpFill('woad1', 'c'), 0, 'none') + tpLine('M0 336 H1200', 3.6);
  for (const [x, y, w] of [[30, 372, 120], [170, 430, 90], [1010, 366, 130], [1060, 440, 110], [960, 410, 60], [60, 452, 60]]) s += pth(`M${x} ${y} h${w}`, 'none', 4, TP.snow[0], { opacity: .8, 'stroke-linecap': 'round' });
  // everything they will drift past, in a long row; it ends as it begins
  let trip = '';
  for (const X of [0, TRIP_V30]) trip += g(`translate(${X + 1096},392)`, seaRockV30());
  trip += g('translate(1620,400) scale(1.04)', islandV30()) + g('translate(2420,420)', whaleV30()) + g('translate(3280,402) scale(1.1)', lighthouseV30());
  s += `<g class="tripV30">${trip}</g>`;

  // the ship, near enough to touch: the mast goes up out of the picture
  const SX = 600, SK = 1.38, sailors = TP_SAILORS, hull = p5Ship({ id: 'shipV30', sail: 'slack', noAnchor: true }).front;
  let ship = tpLimb('M602 420 L602 40', 17, 'walnut') + tpLine('M602 60 L262 262 M602 60 L960 258', 3);
  ship += `<g class="sailV30">${sailV30()}</g>` + tpLimb('M392 112 L812 112', 12, 'walnut');
  for (const x of [436, 490, 544, 660, 714, 766]) ship += tpShape(`M${x - 6} 100 H${x + 6} V134 L${x + 2} 126 H${x - 2} L${x - 6} 134Z`, 'oat', 'c', 3);
  // three sailors: two of them blowing at the sail, and one who knows better
  const crew = (n, x, y, face, awake, cls) => `<g class="${cls}AV30">${tpAt(x, y, tpPerson(sailors[n], awake), face, 1.22)}</g><g class="${cls}ZV30" style="opacity:0">${tpAt(x, y + 12, tpPerson(sailors[n], { arms: 'chin', eyes: 'shut', mouth: 'o', lean: 9 }), face, 1.22)}</g>`;
  ship += tpAt(600, 498, tpPerson(sailors[3], { arms: 'chin', eyes: 'shut', lean: 7 }), 1, 1.18);
  ship += crew(0, 478, 486, 1, { arms: 'chin', eyes: 'big', mouth: 'o', lean: -4 }, 'sa') + crew(1, 738, 486, -1, { arms: 'chin', eyes: 'big', mouth: 'o', lean: -4 }, 'sb');
  // (their breath: two little puffs going nowhere)
  ship += `<g class="puffAV30">${g('translate(538,262)', puffV20(30, 'snow1'))}</g><g class="puffBV30">${g('translate(674,264)', puffV20(26, 'snow1'))}</g>`;
  // the king, at the front, fanning with his best hat
  const W = KING_V30, G = closeV20(W.sp, W.k), up = [92, -150];
  ship += g(`translate(${W.x},${W.y}) scale(-1,1)`, `<g class="kLeanV30">${G.legs}${G.body}${headV23(G, 'k', [{ eyes: 'big', mouth: 'o' }, { eyes: 'shut', mouth: 'o' }, { eyes: 'big', mouth: 'smile' }])}${armV23(W, 'kf', [84, -152])}${armV23(W, 'kn', up, null, { tool: bestHatV30(), toolAt: -52 })}</g>`);
  ship += g(`translate(${SX},${WATER_V30}) scale(${SK})`, hull);
  // the owl, flapping at the other side of it; and where she nods off
  ship += `<g class="owlAV30">${g('translate(262,300) scale(.6)', tpOwl({ pose: 'wings', eyes: 'big' }))}</g><g class="owlZV30" style="opacity:0">${g('translate(300,250) scale(.56)', tpOwl({ pose: 'sleep', eyes: 'shut' }))}</g>`;
  ship += tpRobin(944, 222, .94, true);
  for (const [n, x, y] of [[0, 640, 250], [1, 524, 240], [2, 700, 246], [3, 372, 120], [4, 842, 80]]) ship += g(`translate(${x},${y})`, `<g class="zV30${n ? ' zLateV30' : ''}" style="animation-delay:${-n * .45}s${n ? ';opacity:0' : ''}"><g class="zInV30">${pth('M-11 -11 H11 L-11 13 H11', 'none', 11, '#f7edd3') + pth('M-11 -11 H11 L-11 13 H11', 'none', 5, TP.ink)}</g></g>`);
  s += `<g class="shipV30">${ship}</g>`;

  // below the water, cut away so you can see in: the current, like a great
  // soft ribbon
  s += rct(0, WATER_V30, 1200, 280, tpFill('woad', 'b'), 0, 'none');
  s += `<g class="bedV30">${bedV30()}</g>`;
  const top = 'M-20 536 C140 500 300 566 480 532 C660 498 800 566 960 532 C1060 512 1140 524 1220 536', rib = `${top} L1220 670 C1140 658 1060 646 960 666 C800 700 660 632 480 666 C300 700 140 634 -20 670Z`;
  s += pth(rib, TP.woad[1], 0, 'none', { opacity: .92 }) + pth(top, 'none', 5, TP.snow[0], { opacity: .75 }) + pth('M-20 670 C140 634 300 700 480 666 C660 632 800 700 960 666 C1060 646 1140 658 1220 670', 'none', 5, TP.snow[0], { opacity: .75 });
  let curl = '';
  for (let c = -1; c < 4; c++) for (const [x, y, w] of [[40, 556, 120], [210, 640, 130], [300, 584, 100]]) { const X = c * 400 + x; curl += `M${X} ${y} c${w * .3} -12 ${w * .6} 12 ${w} 0 c14 -6 10 -22 -5 -17 `; }
  s += `<clipPath id="ribV30"><path d="${rib}"/></clipPath>` + g('', `<g class="flowV30">${pth(curl, 'none', 6, TP.snow[0], { opacity: .72, 'stroke-linecap': 'round' })}</g>`, { 'clip-path': 'url(#ribV30)' });
  const ride = [[88, 600, fishV30('madder1', 2.1)], [196, 570, seahorseV30()], [330, 622, turtleV30()], [470, 586, fishV30('weld', 2)], [566, 610, jellyV30()], [672, 592, pufferV30()], [806, 618, octopusV30()], [930, 590, fishV30('sage1', 2.4)], [1026, 626, fishV30('snow1', 1.5)], [1122, 582, fishV30('madder', 1.9)]];
  ride.forEach(([x, y, d], i) => { s += g(`translate(${x},${y})`, `<g class="rideV30" style="animation-delay:${f(-i * .37)}s">${d}</g>`); });
  s += pth(`M0 ${WATER_V30} C200 ${WATER_V30 - 3} 400 ${WATER_V30 + 3} 600 ${WATER_V30} C800 ${WATER_V30 - 3} 1000 ${WATER_V30 + 3} 1200 ${WATER_V30}`, 'none', 9, TP.ink) + pth(`M0 ${WATER_V30} C200 ${WATER_V30 - 3} 400 ${WATER_V30 + 3} 600 ${WATER_V30} C800 ${WATER_V30 - 3} 1000 ${WATER_V30 + 3} 1200 ${WATER_V30}`, 'none', 4, TP.snow[0]);
  return `<g data-tap="driftV30">${s}</g>` + tpBorder('waves', tpSunAt(15));
}
function fishV30(dye, k) { return tpFish(0, 0, k, dye); }

/* ---------- the tap ---------- */

function driftTapV30(c) {
  const pg = c.pg, q = k => pg.querySelector(k), W = KING_V30, A = [92, -150, -52], B = [104, -104, 20], nap = [66, -96, 74], go = 1500, end = 6000;
  const sleepT = 1150, wakeT = 6150;
  // one last try, as hard as he can; phew; and he is asleep on his feet
  moveV23(pg, W, 'kn', [[0, A], [130, B, 'in'], [260, A], [390, B, 'in'], [520, A], [650, B, 'in'], [1100, nap], [wakeT, nap], [wakeT + 250, A, 'out']]);
  moveV23(pg, W, 'kf', [[700, [84, -152]], [1100, [66, -126]], [wakeT, [66, -126]], [wakeT + 250, [84, -152]]]);
  faceV23(pg, 'k', [[0, 0], [700, 2], [780, 1], [wakeT, 2], [wakeT + 900, 0], [wakeT + 901, 0]]);
  playV20(pg, q('.kHeadV23'), 'transform', [[700, 'rotate(0deg)', 'ease-out'], [860, 'rotate(-14deg)', 'ease-in-out'], [1250, 'rotate(16deg)'], [wakeT, 'rotate(16deg)', 'ease-out'], [wakeT + 130, 'rotate(-8deg)', 'ease-in-out'], [wakeT + 320, 'rotate(0deg)']]);
  playV20(pg, q('.kLeanV30'), 'transform', [[800, 'rotate(0deg)', 'ease-in-out'], [1250, 'rotate(7deg)'], [wakeT, 'rotate(7deg)', 'ease-out'], [wakeT + 200, 'rotate(0deg)']]);
  for (const n of ['sa', 'sb']) { const t = n === 'sa' ? 900 : 1150; pickV23(pg, [`${n}AV30`, `${n}ZV30`], [[0, 0], [t, 1], [wakeT + 60, 0], [wakeT + 61, 0]]); }
  for (const k of ['.puffAV30', '.puffBV30']) playV20(pg, q(k), 'opacity', [[0, 1], [800, 1], [1000, 0], [wakeT + 300, 0], [wakeT + 600, 1]]);
  // the owl flaps like mad, and then she drops on to the castle
  const flaps = [];
  for (let i = 0; i <= 10; i++) flaps.push([i * 80, `translate(${i % 2 ? 8 : 0}px,${i % 2 ? -16 : 0}px)`]);
  playV20(pg, q('.owlAV30'), 'transform', flaps.concat([[sleepT - 60, 'translate(36px,-20px)'], [wakeT + 60, 'translate(36px,-20px)', 'ease-out'], [wakeT + 300, 'translate(0px,0px)']]));
  pickV23(pg, ['owlAV30', 'owlZV30'], [[0, 0], [sleepT - 60, 1], [wakeT + 60, 0], [wakeT + 61, 0]]);
  // the sail only twitches
  playV20(pg, q('.sailV30'), 'transform', [[0, 'skewX(0deg)'], [200, 'skewX(-1.6deg)'], [330, 'skewX(.6deg)'], [460, 'skewX(-1.6deg)'], [600, 'skewX(.6deg)'], [720, 'skewX(-1.6deg)'], [1000, 'skewX(0deg)']]);
  pg.querySelectorAll('.zLateV30').forEach((z, i) => playV20(pg, z, 'opacity', [[sleepT + i * 90, 0, 'step-end'], [sleepT + i * 90 + 10, 1], [wakeT - 60, 1, 'step-end'], [wakeT - 50, 0], [wakeT, 0]]));
  c.svg.classList.add('asleepV30');
  c.soon(() => c.svg.classList.remove('asleepV30'), wakeT);
  // and away they go, sea creatures and all
  playV20(pg, q('.tripV30'), 'transform', [[go, 'translate(0px,0px)', 'cubic-bezier(.35,0,.65,1)'], [end, `translate(${-TRIP_V30}px,0px)`, 'step-end'], [end + 10, 'translate(0px,0px)']]);
  playV20(pg, q('.bedV30'), 'transform', [[go, 'translate(0px,0px)', 'cubic-bezier(.35,0,.65,1)'], [end, `translate(${-BED_V30 * 3}px,0px)`, 'step-end'], [end + 10, 'translate(0px,0px)']]);
  playV20(pg, q('.skyV30'), 'transform', [[go, 'translate(0px,0px)', 'cubic-bezier(.35,0,.65,1)'], [end, 'translate(-1200px,0px)', 'step-end'], [end + 10, 'translate(0px,0px)']]);
  const rock = [];
  for (let i = 0; i <= 9; i++) rock.push([go + i * 500, `translate(0px,${i % 2 ? 7 : 0}px) rotate(${i === 0 || i === 9 ? 0 : i % 2 ? .8 : -.8}deg)`, 'ease-in-out']);
  playV20(pg, q('.shipV30'), 'transform', rock);
  c.soon(() => c.pop(600, 160, 'fff… fff… fff!', 56), 60);
  c.soon(() => c.pop(830, 150, 'yaaawn…', 60), 800);
  c.soon(() => c.pop(330, 140, 'snore…', 62), 2000);
  c.soon(() => c.pop(600, 200, 'snooore…', 74), 3100);
  c.soon(() => c.pop(330, 140, 'snore…', 62), 4300);
  c.soon(() => c.pop(600, 190, 'Where are we?', 76), wakeT + 60);
}
const STEPS_V30 = [{ ms: 7100, go: driftTapV30 }];

/* ---------- beside it: a bottle goes round an ocean ---------- */

// An ocean between two lands. The currents go round it in two great rings,
// one in each half of the world, the opposite way round from each other:
// warm water away from the middle of the Earth up one side, and cold water
// back to it down the other.
function sheetV30() {
  let s = vigSheet('Rivers in the Sea', 515, 34);
  s += rct(48, 92, 504, 330, '#8fb8dc', 2.2, SEPIA);
  const west = 'M48 92 L150 92 C168 120 128 144 112 170 C100 196 124 214 118 240 C110 262 150 272 156 300 C160 340 122 372 116 422 L48 422Z', east = 'M552 92 L466 92 C452 116 488 134 484 158 C478 184 446 192 448 218 C452 246 500 246 504 276 C508 320 486 350 496 422 L552 422Z';
  for (const d of [west, east]) s += pth(d, '#d9c49a', 2.2, SEPIA) + hatchFill(d, 'hatch', .4);
  s += pth('M122 257 H500', 'none', 2, SEPIA, { 'stroke-dasharray': '9 8', opacity: .6 });
  const red = '#c9543f', blue = '#2d5a87';
  const stream = (d, col) => pth(d, 'none', 20, '#f7edd3', { 'stroke-linecap': 'round' }) + pth(d, 'none', 13, col, { 'stroke-linecap': 'round' });
  const head = (x, y, a, col) => g(`translate(${x},${y}) rotate(${a})`, pth('M-12 -19 L20 0 L-12 19Z', col, 3, '#f7edd3'));
  // the top ring, then the same again upside down
  const ring = (my, sy) => {
    const Y = y => f(my + sy * y);
    return stream(`M206 ${Y(-128)} C260 ${Y(-142)} 350 ${Y(-142)} 392 ${Y(-120)} C424 ${Y(-102)} 424 ${Y(-62)} 404 ${Y(-42)}`, blue) + stream(`M384 ${Y(-26)} C330 ${Y(-16)} 240 ${Y(-16)} 200 ${Y(-34)} C164 ${Y(-52)} 158 ${Y(-94)} 184 ${Y(-116)}`, red) +
      head(188, my + sy * -119, sy > 0 ? -44 : 44, red) + head(400, my + sy * -38, sy > 0 ? 128 : -128, blue);
  };
  s += ring(257, 1) + ring(257, -1);
  s += note(290, 184, 'warm', 30, 'end') + note(312, 184, 'cold', 30, 'start') + note(290, 350, 'warm', 30, 'end') + note(312, 350, 'cold', 30, 'start');
  // the bottle, with a letter in it
  s += g('translate(300,122) rotate(74) scale(1.05)', pth('M-15 34 V-4 C-15 -16 -7 -18 -7 -28 V-42 H7 V-28 C7 -18 15 -16 15 -4 V34 Q0 42 -15 34Z', '#cfe3d4', 2.4, SEPIA) + rct(-8, -52, 16, 13, '#b58d5c', 2, SEPIA, { rx: 2 }) + rct(-8, -2, 16, 30, '#f7edd3', 1.6, SEPIA) + ln(-4, 6, 4, 6, SEPIA, 1.4) + ln(-4, 13, 4, 13, SEPIA, 1.4) + ln(-4, 20, 4, 20, SEPIA, 1.4));
  return s + note(300, 466, 'A bottle can ride right round an ocean.', 28, 'middle');
}
