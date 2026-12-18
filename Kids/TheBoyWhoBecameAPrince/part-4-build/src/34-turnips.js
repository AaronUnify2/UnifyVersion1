/* =====================================================================
   THE TURNIP FARM, the end of it: page 7, that same night
   ===================================================================== */

// The fox, slinking off with his head low and his tail down, going right.
// Feet at 0, about 150 long.
function foxSlink4() {
  const F = FOX;
  let s = ell(0, 2, 70, 7, 'rgba(10,14,40,.3)', 0, 'none');
  s += pth('M-40 -40 C-70 -36 -96 -22 -118 -6 C-124 0 -116 6 -106 2 C-84 -2 -56 -16 -36 -26Z', F.fur, 2.4) + pth('M-118 -6 C-124 0 -116 6 -106 2 C-100 1 -95 -1 -90 -3 C-98 -12 -108 -12 -118 -6Z', F.white, 1.6);
  for (const d of ['M-30 -28 L-44 -12 L-38 -2', 'M22 -26 L34 -13 L46 -8']) s += limb(d, 8, F.dark);
  s += pth('M-44 -42 C-30 -56 10 -56 34 -50 C48 -46 50 -30 38 -24 C12 -14 -24 -14 -40 -22 C-50 -28 -50 -36 -44 -42Z', F.fur, 2.4) + pth('M-20 -19 C4 -14 24 -16 38 -24 C30 -34 0 -30 -20 -19Z', F.white, 0, 'none');
  for (const d of ['M-26 -26 L-20 -12 L-28 -2', 'M28 -26 L20 -13 L24 -2']) s += limb(d, 9, F.fur);
  for (const [x, y] of [[-25, -2], [27, -2], [-35, -2], [49, -7]]) s += ell(x, y, 8, 4.6, F.sock, 1.8);
  return s + g('translate(52,-44) rotate(16) scale(.72)', foxHead('sly', false, 'flat'));
}
// Eating supper: a bowl held up under the chin in one hand, the other on its
// way to the mouth.
EXTRA_POSES.bowl4 = ({ sx, sy, side, H }) => [[sx + side * H * .07, sy + H * .13], [side * H * .05, sy + H * .1]];
EXTRA_POSES.spoon4 = ({ sx, sy, side, H, r, headCY }) => [[sx + side * H * .12, sy + H * .09], [side * r * 1.0, headCY + r * 1.2]];
// The farmer in bed, tucked up under a patchwork quilt, his cap still on and
// his mouth wide open. The bed stands at 0,0, its head end on the left;
// about 330 long.
function farmerInBed4() {
  let s = rct(-160, -150, 18, 150, '#8a6038', 2.6, INK, { rx: 5 }) + rct(148, -96, 16, 96, '#8a6038', 2.6, INK, { rx: 5 }) + circ(-151, -154, 10, '#a87a4a', 2.4) + circ(156, -100, 9, '#a87a4a', 2.4);
  s += rct(-146, -50, 298, 20, '#a87a4a', 2.6) + pth('M-142 -50 C-146 -82 -120 -96 -84 -92 C-58 -90 -46 -78 -44 -50Z', '#fffaf0', 2.4) + pth('M-128 -74 q10 -8 20 -6', 'none', 1.6, '#cfc4ac');
  s += g('translate(-82,-104) rotate(-20) scale(1.5)', fineLines(head(TURNIP_FARMER, 0, 0, 26, { eyes: 'closed', brows: 'normal', mouth: 'flat', yawn: .62 }), .8));
  // the quilt, heaped over his middle, with his feet making a hill at the end
  const q = 'M-58 -48 C-66 -82 -44 -108 -10 -118 C30 -130 60 -112 84 -96 C98 -108 122 -110 134 -98 C148 -86 152 -66 152 -48 Q46 -34 -58 -48Z', id = 'quilt4';
  let patches = '';
  const cols = [TURNIP_P, '#7aa05a', '#e3bd55', '#c8632f', '#5f86a8'];
  for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) patches += rct(-70 + i * 29, -134 + j * 25, 29, 25, cols[(i * 2 + j * 3) % 5], 1.2, 'rgba(50,30,20,.45)');
  s += `<g class="heave47"><clipPath id="${id}"><path d="${q}"/></clipPath>${pth(q, TURNIP_P, 0, 'none')}<g clip-path="url(#${id})">${g('rotate(4)', patches)}${pth('M-60 -50 C-20 -62 60 -70 152 -60 L152 -30 L-60 -30Z', 'rgba(40,20,50,.18)', 0, 'none')}</g>${pth(q, 'none', 2.8)}${pth('M-58 -60 C-62 -86 -42 -108 -12 -116 C-20 -104 -38 -92 -42 -62Z', '#fffaf0', 2.2)}</g>`;
  return s;
}
// The cottage with its front wall taken away, so that we can see in: one snug
// room, the bed on the left and the hearth on the right, the straw roof cut
// through above it. Its floor at 0, the middle of it at 0; about 640 wide.
function cottageInside4() {
  const W = 268, eave = -232, ridge = -452;
  let s = pth(`M${-W} 0 L${-W} ${eave} L0 ${ridge} L${W} ${eave} L${W} 0Z`, '#b58f62', 0, 'none');
  // the back wall, whitewashed below, boards under the roof
  s += rct(-W, eave, W * 2, -eave, '#d9bd8e', 0, 'none');
  for (let i = -8; i < 9; i++) s += ln(i * 33, eave, i * 33, eave - (1 - Math.abs(i * 33) / W) * (eave - ridge), '#8d6a44', 1.6, { opacity: .6 });
  for (const [x, y] of [[-220, -60], [-40, -196], [60, -150], [-120, -190], [40, -40]]) s += rct(x, y, 34, 15, '#c6a878', 1.2, '#a58a5c', { rx: 5 });
  // the window, with the moon looking in
  s += rct(-52, -196, 76, 66, '#6b4a2e', 2.4) + rct(-46, -190, 64, 54, '#22376b', 2) + pth('M-4 -184 A15 15 0 1 0 10 -160 A12 12 0 1 1 -4 -184Z', '#f7e6a0', 1.2) + star4(-32, -176, 5, '#ffe9a8', { 'stroke-width': .4 }) + star4(-24, -150, 4, '#ffe9a8', { 'stroke-width': .4 }) + ln(-14, -190, -14, -136, '#6b4a2e', 4) + ln(-46, -163, 18, -163, '#6b4a2e', 4);
  for (const x of [-72, 26]) s += pth(`M${x} -204 h18 C${x + 22} -170 ${x + 14} -150 ${x + 20} -126 h-22 C${x - 2} -150 ${x + 4} -170 ${x} -204Z`, TURNIP_P, 2);
  s += ln(-80, -206, 52, -206, '#6b4a2e', 5);
  // the beams
  s += timber(-W, eave - 8, W * 2, 15, '#7d5a3a') + timber(-8, ridge + 24, 16, -(ridge + 24) + eave - 8, '#7d5a3a');
  for (const k of [-1, 1]) s += pth(`M${k * 8} ${eave - 10} L${k * 86} ${eave - 112}`, 'none', 13, INK) + pth(`M${k * 8} ${eave - 10} L${k * 86} ${eave - 112}`, 'none', 8, '#7d5a3a');
  // onions and herbs hanging from the beam
  for (const x of [74, 98]) s += ln(x, eave + 6, x, eave + 26, '#8a7a4a', 2) + [0, 1, 2].map(i => circ(x + (i % 2 ? 6 : -4), eave + 30 + i * 11, 8, '#d9a24a', 1.6)).join('');
  // the hearth: embers, and the supper pot still hanging over them
  s += pth('M126 0 L126 -128 L246 -128 L246 0Z', '#a89c88', 2.8) + pth('M146 0 L146 -74 Q186 -112 226 -74 L226 0Z', '#33231a', 2.4);
  for (const [x, y, w] of [[130, -24, 14], [130, -54, 14], [228, -30, 16], [228, -62, 16], [150, -116, 30], [192, -116, 30]]) s += rct(x, y, w, 18, 'none', 1.2, '#7c705e', { rx: 4 });
  s += rct(114, -142, 144, 15, '#7d5a3a', 2.4) + `<clipPath id="glow47"><rect x="${-W}" y="-300" width="${W * 2}" height="294"/></clipPath><g clip-path="url(#glow47)">${circ(186, -16, 92, 'url(#glowWarm)', 0, 'none', { opacity: .95 })}</g>` + `<g class="embers47">${pth('M160 -3 C158 -14 172 -20 178 -12 C184 -24 198 -22 200 -12 C210 -18 216 -8 212 -3Z', '#e8762a', 1.8)}${pth('M172 -4 C174 -12 184 -12 188 -6 C194 -12 202 -8 202 -4Z', '#ffd772', 0, 'none')}</g>`;
  s += ln(186, -92, 186, -62, INK, 2.4) + pth('M164 -62 C160 -34 212 -34 208 -62Z', '#3d3a38', 2.4) + ell(186, -62, 22, 5, '#c8832f', 2);
  s += candleOut4(142, -144) + g('translate(226,-143) scale(.5)', loaf4());
  // a little darker, away from the fire
  s += `<defs><radialGradient id="dim47" gradientUnits="userSpaceOnUse" cx="186" cy="-30" r="470"><stop offset=".2" stop-color="#261c4a" stop-opacity="0"/><stop offset="1" stop-color="#261c4a" stop-opacity=".36"/></radialGradient></defs>` + pth(`M${-W} 0 L${-W} ${eave} L0 ${ridge} L${W} ${eave} L${W} 0Z`, 'url(#dim47)', 0, 'none');
  // the floor, and the dog asleep on it in front of the fire
  s += rct(-W, -6, W * 2, 16, '#8a6038', 2.4) + [-200, -120, -30, 60, 130, 210].map(x => ln(x, -5, x, 9, '#5f3d22', 1.6)).join('');
  s += g('translate(-104,-6) scale(.94)', farmerInBed4());
  // his boots by the bed
  for (const x of [-30, -2]) s += pth(`M${x} -6 L${x} -30 h14 l1 14 q12 1 13 10Z`, '#5a3f2a', 2.2);
  s += g('translate(92,-5) scale(.74)', fineLines(sleepyDog(), 1));
  // the walls and the roof, cut through
  for (const k of [-1, 1]) s += rct(k > 0 ? W : -W - 24, eave - 6, 24, -eave + 16, '#f3ead6', 2.8) + hatchFill(`M${k > 0 ? W : -W - 24} ${eave - 6} h24 v${-eave + 16} h-24Z`, 'hatch', .55);
  // the chimney, going up through the straw
  s += pth('M160 -330 L162 -520 L214 -520 L216 -286Z', '#b9ad98', 2.8) + pth('M154 -520 L222 -518 L220 -534 L156 -536Z', '#9d917d', 2.4) + pth('M163 -488 h50 M163 -452 h50 M162 -416 h52 M162 -380 h52 M188 -520 v32 M178 -488 v36 M198 -452 v36 M180 -416 v36', 'none', 1.4, '#857a68');
  const roof = `M${-W - 58} ${eave + 34} L-14 ${ridge - 62} Q0 ${ridge - 72} 14 ${ridge - 62} L${W + 58} ${eave + 34} L${W + 22} ${eave + 40} L0 ${ridge + 4} L${-W - 22} ${eave + 40}Z`;
  s += pth(roof, '#cfa957', 3);
  let straw = '';
  for (let i = 1; i < 26; i++) { const t = i / 26; for (const k of [-1, 1]) { const x = k * (14 + t * (W + 44)), y = ridge - 62 + t * (eave + 34 - ridge + 62); straw += `M${f(x)} ${f(y + 2)} L${f(x - k * 4)} ${f(y + 58 - t * 24)} `; } }
  s += `<clipPath id="roof47"><path d="${roof}"/></clipPath><g clip-path="url(#roof47)">${pth(straw, 'none', 1.5, '#a17f38')}</g>` + pth(roof, 'none', 3);
  s += pth(`M-44 ${ridge - 40} L-14 ${ridge - 66} Q0 ${ridge - 78} 14 ${ridge - 66} L44 ${ridge - 40} L30 ${ridge - 22} L0 ${ridge - 48} L-30 ${ridge - 22}Z`, '#b48f43', 2.4);
  return s;
}
// A candle that has been blown out.
function candleOut4(x, y) {
  return ell(x, y, 13, 4, '#b08048', 1.6) + rct(x - 4, y - 18, 8, 17, '#fbf3dc', 1.4) + ln(x, y - 18, x + 1, y - 23, INK, 1.6);
}
// Page 7: “And from that night on, the farmer slept like a log, and not a
// single turnip went missing.” That same night, with the front of the cottage
// taken away: the farmer fast asleep and snoring under his quilt, the last of
// the supper over the embers. Outside, the two robbers are on watch, one
// looking each way, with a lantern and a bowl of hot supper each; the fox has
// thought better of the henhouse; and along the front there is not one gap in
// the row of turnips. Tap the farmer and he snores; tap the robbers and they
// munch; tap the fox and he tiptoes off.
function p4Page7() {
  const r = rng(4707), gy = 664;
  let s = rct(0, 0, 1200, 800, 'url(#skyDusk)', 0, 'none');
  // a handful of the stars twinkle, all together in one group, which is
  // lighter on the tablet than each keeping its own time
  const sky = ['', ''];
  for (let i = 0; i < 40; i++) {
    const x = 10 + r() * 1180, y = 14 + r() * 330, k = 3 + r() * 4;
    if (Math.hypot(x - 1096, y - 88) > 74) sky[i % 5 ? 0 : 1] += star4(x, y, k, '#ffe9a8', { 'stroke-width': .4 }); // no star shines through the moon
  }
  s += sky[0] + `<g class="twink4">${sky[1]}</g>`;
  s += bareMountain(900, 470, 900, 300, { night: true, track: false });
  s += pth('M-10 462 C300 448 800 470 1210 454 L1210 810 L-10 810Z', '#4b6a52', 2, '#2f4a3a');
  s += farmHedge(700, 1230, 560, 66, 471);
  s += pth('M-10 556 C300 548 800 560 1210 550 L1210 810 L-10 810Z', '#56784a', 2, '#34502f') + meadow(472, 660, 1200, 566, 660, 34, '#3c5a30');
  s += g('translate(1030,640) scale(1.24)', fineLines(henHouse({ hen: false }), .85));
  // night, over everything out of doors
  s += rct(0, 0, 1200, 800, 'rgba(24,32,84,.36)', 0, 'none');
  s += circ(1088, 96, 120, 'url(#glowWarm)', 0, 'none', { opacity: .35 }) + pth('M1080 52 A46 46 0 1 0 1128 124 A37 37 0 1 1 1080 52Z', '#f7e6a0', 2, '#b8963c');
  // the smoke from the last of the fire
  s += `<g class="smoke4">${pth('M532 134 C518 112 552 96 536 70 C524 48 556 34 544 10', 'none', 11, 'rgba(214,214,232,.5)', { 'stroke-linecap': 'round' })}</g>`;
  // the cottage, with its front off
  s += pth(`M-10 ${gy - 2} C300 ${gy - 8} 800 ${gy} 1210 ${gy - 10} L1210 810 L-10 810Z`, '#3f5c3c', 2.2, '#2a4028');
  s += g(`translate(346,${gy})`, cottageInside4());
  s += `<g data-tap="snore47" data-px="190" data-py="440">${rct(100, 492, 330, 166, 'transparent', 0, 'none')}</g>`;
  s += `<g class="zzz47" pointer-events="none">${[[236, 496, 34], [262, 458, 44], [246, 408, 56]].map(([x, y, z]) => note(x, y, 'z', z, 'middle').replace('<text ', '<text paint-order="stroke" stroke="#5a3d24" stroke-width="5" stroke-linejoin="round" ').replace(`fill="${SEPIA}"`, 'fill="#fff3c8"')).join('')}</g>`;
  // the lantern on its pole, and the light it throws
  s += circ(856, 500, 250, 'url(#glowWarm)', 0, 'none', { opacity: .62 }) + ell(838, gy + 12, 200, 24, 'rgba(255,206,110,.28)', 0, 'none');
  s += timber(834, 366, 14, gy - 358, '#8a6038') + pth('M841 376 h48', 'none', 9, INK) + pth('M841 376 h48', 'none', 5, '#8a6038') + g('translate(886,378) scale(2)', fineLines(lantern(), .7));
  // the robbers on watch, with their supper
  const K = 1.12, bowl = g('translate(0,10) scale(.62)', soupBowl4({ steamCol: 'rgba(255,250,236,.85)' })).replace('class="steam46"', '');
  // (person() draws the head over the hands, so the hand with the spoon goes back on top)
  const spoonHand = (sp, side) => { const [, h] = armAt(sp, 'spoon4', side), r = sp.headR; return g(`translate(${f(h[0])},${f(h[1])})`, `<g class="spoon47">${limb(`M${side * 6} 4 L${f(-side * r * .62)} ${f(-r * .42)}`, 3, '#b98a55')}${ell(-side * r * .74, -r * .5, 6, 4.4, '#b98a55', 2)}${circ(0, 0, sp.H * .037, sp.skin, 2.2)}</g>`); };
  const eat = (sp, dir) => sulker4(sp, dir, 56, { face: { eyes: 'open', look: dir, brows: 'normal', mouth: 'smile' }, altFace: { eyes: 'closed', brows: 'normal', mouth: 'O' }, arms: dir < 0 ? { L: 'bowl4', R: 'spoon4' } : { L: 'spoon4', R: 'bowl4' }, held: dir < 0 ? { L: bowl } : { R: bowl }, over: spoonHand(sp, -dir) });
  s += g(`translate(838,${gy + 14}) scale(${K})`, bushel4());
  s += `<g data-tap="munch47" data-px="820" data-py="390">${g(`translate(800,${gy + 14}) rotate(-3) scale(${K})`, eat(ROBBER_TALL_BARE, -1))}${g(`translate(884,${gy + 14}) rotate(3) scale(${K})`, eat(ROBBER_SHORT_BARE, 1))}</g>`;
  // the fox, going home hungry
  s += `<g data-tap="fox47" data-px="1104" data-py="620">${rct(1010, 592, 190, 150, 'transparent', 0, 'none')}<g class="fox47">${g('translate(1098,722) scale(.98)', foxSlink4())}</g></g>`;
  // every single turnip, still there
  s += turnipRow(792, 1.12, 473, [], -36, 1230);
  s += '<defs><linearGradient id="low47" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#182054" stop-opacity="0"/><stop offset=".45" stop-color="#182054" stop-opacity=".36"/></linearGradient></defs>' + rct(0, 690, 1200, 114, 'url(#low47)', 0, 'none', { 'pointer-events': 'none' });
  return s;
}
function tapSnore47(c) {
  c.once(c.pg, 'snoring47', 2800);
  c.pop(410, 424, 'snnnnork…', 38);
  c.pop(410, 452, 'wheeeee…', 30, 1300);
}
function tapMunch47(c) {
  c.once(c.el, 'cheer', 1900);
  c.pop(770, 400, 'munch, munch', 30);
}
function tapFox47(c) {
  c.once(c.el, 'sneaking47', 3000);
  c.pop(1090, 600, 'tiptoe, tiptoe…', 26);
}
// Page 7, beside the words, polished: page 3's clock again, and all nine
// hours of the night asleep.
function dv4Night7() {
  return dv4NightClock('The Farmer’s Night', 407, [true, true, true, true, true, true, true, true, true], 'Nine hours of night, and all nine asleep.');
}
