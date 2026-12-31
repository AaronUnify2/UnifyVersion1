/* =====================================================================
   PART FIVE, new pages (30 December 2026): THE MILL THAT STOPPED
   (pages 36, 37 and 38)
   The great mill stops and nobody can mend it; the king and his owl look
   for the one person who solved that very problem best; and her book is a
   door into her workshop, a thousand years ago. Clunk, click, WHIRR!
   ===================================================================== */

/* ---------- the great mill, on pages 36 and 38 ---------- */

// The miller, floury from his cap to his knees.
const TP_MILLER_Stopped5 = { H: 190, skin: TP_SKIN[0], hair: 'walnut1', beard: 'short', tunic: 'lime1', k: 'a', hose: 'walnut1', apron: 'snow', cap: 'snow', sleeves: 'rolled' };

// A wooden gear with n teeth, centred at (0,0). Gears with the same size
// of tooth (pitch) fit each other: the middle of the teeth is at
// n × 6 from the centre. a0: the angle of the first tooth. broken: which
// teeth have snapped off. You can see through between the spokes.
function tpGearStopped5(n, dye, a0 = 0, broken = []) {
  const R = n * 6, step = 360 / n, P = (r, a) => `${f(Math.cos(a * Math.PI / 180) * r)} ${f(Math.sin(a * Math.PI / 180) * r)}`;
  const half = r => 7.6 / r * 180 / Math.PI;
  let rim = '';
  for (let i = 0; i < n; i++) {
    const a = a0 + i * step, root = R - 9, top = R + 8;
    if (broken.includes(i)) rim += `L${P(root, a - half(root) * 1.1)} L${P(root + 6, a - 3)} L${P(root + 1, a)} L${P(root + 4, a + 4)} L${P(root, a + half(root) * 1.1)} `;
    else rim += `L${P(root, a - half(root) * 1.2)} L${P(top, a - half(top) * .8)} L${P(top, a + half(top) * .8)} L${P(root, a + half(root) * 1.2)} `;
  }
  rim = 'M' + rim.slice(1) + 'Z';
  // the gaps between the four spokes
  let holes = '';
  const r0 = 21, r1 = R - 24;
  for (let q = 0; q < 4; q++) {
    const a = q * 90 + a0, d0 = 24, d1 = Math.min(30, 9 / r1 * 57 + 4);
    holes += `M${P(r0, a + d0)} L${P(r1, a + d1)} A${f(r1)} ${f(r1)} 0 0 1 ${P(r1, a + 90 - d1)} L${P(r0, a + 90 - d0)} A${r0} ${r0} 0 0 0 ${P(r0, a + d0)}Z `;
  }
  let s = circ(0, 0, R + 12, 'transparent', 0, 'none');
  s += pth(rim + holes, tpFill(dye, 'c'), 0, 'none', { 'fill-rule': 'evenodd' }) + tpLine(rim, 3.4) + tpLine(holes, 2.8);
  s += circ(0, 0, R - 17, 'none', 1.6, TP.inkLight);
  return s + circ(0, 0, 11, tpFill('walnut', 'c'), 3, TP.ink) + circ(0, 0, 3.6, TP.ink, 0, 'none');
}
// Where everything in the mill is, measured from the middle of the
// waterwheel. The big gear (16 teeth) turns with the wheel; the little
// gear (10 teeth) fits it; and a cage of bars on an upright post fits over
// the little gear's top, and turns the millstone on the floor above.
const MILL_Stopped5 = { ang: -14, big: 16, small: 10, bx: 151.4, by: -37.7, ground: 170, floor: -196, wall: -346, right: 410 };
// The mill. Its middle (the waterwheel's) at (x, y); its front wall is cut
// away, to show the works. o.gear: the little gear as drawn in its place;
// o.behind: drawn in the works, behind the gears; o.c: the classes for the
// parts that move: { wheel, big, cage, stone, flour }.
function tpMillStopped5(x, y, o = {}) {
  const M = MILL_Stopped5, c = o.c || {}, cx = M.bx;
  const wrap = (cls, inner) => cls ? `<g class="${cls}">${inner}</g>` : inner;
  // the roof of stone slates, and the lime-washed wall, cut away
  let s = tpShape(`M-112 ${M.wall + 6} L-60 ${M.wall - 84} L${M.right - 34} ${M.wall - 84} L${M.right + 40} ${M.wall + 6}Z`, 'slate1', 'a', 3.8);
  for (const t of [30, 60]) s += tpLine(`M${f(-112 + t * .58 + 6)} ${M.wall + 6 - t} L${f(M.right + 40 - t * .82 - 6)} ${M.wall + 6 - t}`, 2);
  s += tpShape(`M-84 ${M.ground - 40} L-84 ${M.wall + 6} L${M.right} ${M.wall + 6} L${M.right} ${M.ground} L40 ${M.ground}Z`, 'lime', 'b', 3.8);
  // the cut: a ragged edge of stones round the dark inside
  const L = 34, R = M.right - 24, T = M.wall + 34, G = M.ground;
  let edge = `M${L} ${G}`;
  for (let yy = G - 40, i = 0; yy > T + 20; yy -= 40, i++) edge += ` L${L + (i % 2 ? 0 : -12)} ${yy + 34} L${L + (i % 2 ? 0 : -12)} ${yy}`;
  edge += ` L${L} ${T} L${R} ${T}`;
  for (let yy = T + 40, i = 0; yy < G - 10; yy += 40, i++) edge += ` L${R + (i % 2 ? 0 : 10)} ${yy - 34} L${R + (i % 2 ? 0 : 10)} ${yy}`;
  edge += ` L${R} ${G}Z`;
  s += tpShape(edge, 'oat1', 'b', 3);
  // posts, and the floor the millstones stand on
  s += tpShape(`M${R - 26} ${G} L${R - 26} ${T} L${R - 8} ${T} L${R - 8} ${G}Z`, 'walnut1', 'c', 2.8);
  s += tpShape(`M${L - 6} ${M.floor} L${R} ${M.floor} L${R} ${M.floor + 16} L${L - 6} ${M.floor + 16}Z`, 'walnut', 'a', 3);
  // the hopper on its legs, heaped with grain, over the stones
  s += tpLimb(`M${cx - 66} ${M.floor} L${cx - 50} ${M.floor - 74} M${cx + 66} ${M.floor} L${cx + 50} ${M.floor - 74}`, 5, 'walnut');
  s += tpShape(`M${cx - 44} ${M.floor - 104} C${cx - 30} ${M.floor - 118} ${cx + 30} ${M.floor - 118} ${cx + 44} ${M.floor - 104}Z`, 'weld', 'b', 2.4);
  s += tpShape(`M${cx - 58} ${M.floor - 104} L${cx + 58} ${M.floor - 104} L${cx + 12} ${M.floor - 56} L${cx - 12} ${M.floor - 56}Z`, 'walnut1', 'a', 3);
  // the stones: the bottom one lies still, the top one turns (its marks
  // slide along, inside a clip)
  s += tpShape(`M${cx - 70} ${M.floor} L${cx - 70} ${M.floor - 22} L${cx + 70} ${M.floor - 22} L${cx + 70} ${M.floor}Z`, 'slate', 'a', 3);
  const top = `M${cx - 66} ${M.floor - 25} L${cx - 66} ${M.floor - 48} L${cx + 66} ${M.floor - 48} L${cx + 66} ${M.floor - 25}Z`, id = o.id || 'mill';
  let marks = '';
  for (let k = -4; k < 5; k++) marks += `M${cx + k * 33} ${M.floor - 48} l-8 23 `;
  s += pth(top, tpFill('slate1', 'c'), 0, 'none') + `<clipPath id="${id}st"><path d="${top}"/></clipPath>` + g('', wrap(c.stone, pth(marks, 'none', 4, TP.slate[0])), { 'clip-path': `url(#${id}st)` }) + tpLine(top, 3);
  // the upright post, from the stone down to the cage
  s += tpShape(`M${cx - 8} ${M.floor + 16} L${cx + 8} ${M.floor + 16} L${cx + 8} -148 L${cx - 8} -148Z`, 'walnut1', 'c', 2.8);
  // the chute, and the flour falling from it into its bin
  const fx = cx + 104;
  s += tpShape(`M${cx + 66} ${M.floor - 12} L${cx + 82} ${M.floor - 16} L${fx + 16} ${M.floor + 40} L${fx - 8} ${M.floor + 48}Z`, 'walnut1', 'b', 2.8);
  if (o.flour) s += o.flour(fx + 3, M.floor + 48, G);
  if (o.behind) s += o.behind;
  // the waterwheel, in front of its wall, and the big gear on its axle
  s += wrap(c.wheel, tpWaterWheel(140, 11));
  s += wrap(c.big, tpGearStopped5(M.big, 'weld', M.ang));
  if (o.gear) s += g(`translate(${M.bx},${M.by})`, o.gear);
  // the cage of bars that fits over the little gear's top
  s += `<clipPath id="${id}cg"><rect x="${cx - 32}" y="-140" width="64" height="44"/></clipPath>`;
  let bars = '';
  for (let k = -4; k < 5; k++) bars += tpLimb(`M${cx + k * 17} -138 L${cx + k * 17} -98`, 5, 'walnut1');
  s += g('', wrap(c.cage, bars), { 'clip-path': `url(#${id}cg)` });
  for (const yy of [-152, -100]) s += tpShape(`M${cx - 36} ${yy} L${cx + 36} ${yy} L${cx + 36} ${yy + 13} L${cx - 36} ${yy + 13}Z`, 'walnut', 'c', 2.8);
  return g(`translate(${x},${y})`, s);
}
// The angle to draw the little gear at, so its teeth fit the big one's.
const FIT_Stopped5 = -14 + 180 + 18;
// The mill stream, from x = -20 to x1, its top at y.
function tpStreamStopped5(x1, y) {
  let s = pth(`M-20 ${y} L${x1} ${y} Q${x1 - 16} ${y + 40} ${x1 + 6} 742 L-20 742Z`, tpFill('woad', 'c'), 0, 'none') + tpLine(`M-20 ${y} L${x1} ${y} Q${x1 - 16} ${y + 40} ${x1 + 6} 742`, 3.2);
  for (const [x, dy] of [[16, 24], [104, 40], [172, 18], [30, 66], [140, 74]]) s += pth(`M${x} ${y + dy} c8 -6 16 -6 24 0 c8 6 16 6 24 0`, 'none', 2.8, TP.woad[1]);
  return s;
}

/* ---------- page 36: Stopped5 ---------- */

// Someone scratching his head; and, when tapped, a big shrug, both hands
// out. The second arm is drawn behind him, from the shoulder.
function tpScratchStopped5(sp, x, gy, face, k, cls, o = {}) {
  const S = tpArms(sp).S, sy = S[1] - 9;
  const back = tpLimb(`M${S[0]} ${S[1]} L-24 ${sy + 40} L-46 ${sy + 24}`, 11, sp.tunic) + circ(-48, sy + 22, 6.5, sp.skin, 2.6, TP.ink);
  const a = tpAt(x, gy, tpPerson(sp, Object.assign({ arms: 'windup', mouth: 'line' }, o)), face, k);
  const b = tpAt(x, gy - 5, back + tpPerson(sp, Object.assign({}, o, { arms: 'give', mouth: 'sad', eyes: 'shut' })), face, k);
  return `<g class="${cls}"><g class="stopped5-a">${a}</g><g class="stopped5-b">${b}</g></g>`;
}
function pStopped5() {
  const WX = 176, WY = 536, GY = 706, M = MILL_Stopped5;
  let s = tpGround();
  s += tpCloud(700, 116, 130, 'snow') + tpCloud(1080, 150, 130, 'snow');
  s += tpHills([[-20, 440], [300, 400], [640, 424], [900, 380], [1220, 410]], 'sage1', 'a', 8, 3601);
  // the king's tall tower and the walls, far off on the hill
  s += g('translate(990,428) scale(.42)', tpTallTower(0, 0, { id: 'stopped5t' })) + tpWall(880, 1110, 404, 440, { mw: 20, gw: 13, mh: 14 }) + tpHills([[800, 440], [900, 432], [1000, 428], [1220, 440]], 'sage1', 'a', 5, 3604);
  s += tpHills([[-20, 560], [300, 548], [640, 562], [900, 528], [1220, 540]], 'sage', 'b', 8, 3602);
  s += tpHills([[-20, 640], [600, 640], [900, 630], [1220, 636]], 'sage1', 'a', 14, 3603);
  s += tpStreamStopped5(300, 654);

  // the works, with the owl's head in them. She leans in from behind the
  // little gear, whose teeth have snapped
  const owl = tpAt(M.bx + 100, M.ground, g('rotate(-13)', `<g class="stopped5-owl">${tpOwl({ eyes: 'big' })}</g>`), 1, .8);
  const gear = `<g class="stopped5-small">${tpGearStopped5(M.small, 'walnut', FIT_Stopped5, [4, 5, 6])}</g>`;
  s += tpMillStopped5(WX, WY, { id: 'stopped5m', behind: owl, gear, c: { wheel: 'stopped5-wheel', big: 'stopped5-wheel', cage: 'stopped5-cage' } });
  // the broken teeth, fallen on the floor
  for (const [x, y, r] of [[318, 700, 12], [346, 708, -24], [296, 712, 40]]) s += g(`translate(${x},${y}) rotate(${r})`, tpShape('M-9 -6 L8 -7 L10 0 L6 6 L-9 6 L-5 0Z', 'walnut', 'c', 2.4));
  // tap the wheel
  s += `<g data-tap="stopped5wheel" data-px="${WX}" data-py="${WY - 170}">${circ(WX, WY, 156, 'transparent', 0, 'none')}</g>`;

  // the third king peers in through his spectacles, bent close
  s += tpAt(512, GY, tpPerson(TP_KING3_OLD, { arms: 'chin', bend: 20, mouth: 'line', stride: .7 }), -1, .82);
  // three people who don't know: the miller, a smith and a lord
  let who = rct(610, 470, 280, 240, 'transparent', 0, 'none');
  who += tpScratchStopped5(TP_MILLER_Stopped5, 660, GY, -1, .82, 'stopped5-s1');
  who += tpScratchStopped5(TP_SMITHS[0], 750, GY, -1, .82, 'stopped5-s2');
  who += tpScratchStopped5(TP_LORD, 842, GY, -1, .82, 'stopped5-s3');
  s += `<g data-tap="stopped5who" data-px="750" data-py="480">${who}</g>`;
  // the queue, waiting with their grain
  s += tpAt(932, 700, tpPerson(TP_WOMAN, { arms: 'carry', lean: 5, mouth: 'sad', load: tpSack(56, 80, 'oat', false) }), -1, .76);
  s += tpAt(1006, 706, tpPerson(TP_CHILD, { arms: 'clutch', mouth: 'sad', eyes: 'big' }), -1, .8);
  s += tpAt(1068, 706, tpSack(60, 70, 'oat'), 1, 1) + tpAt(1112, 700, tpPerson(TP_FOLK[2], { arms: 'chin', eyes: 'shut', mouth: 'line' }), -1, .78);
  s += tpAt(1176, 704, tpPerson(TP_FOLK[3], { arms: 'carry', lean: 5, mouth: 'sad', load: tpSack(54, 78, 'oat1', false) }), -1, .76);
  // the robin, waiting too, on the ridge of the mill
  s += tpRobin(486, WY + M.wall - 84 - 22 * .7, .7, true);
  return s + tpBorder('books', tpSunAt(19));
}
const ROBIN_Stopped5 = null;
const TAPS_Stopped5 = {
  // the water pushes: the wheel jerks round a little, clunk, and slips back
  stopped5wheel(c) {
    c.once(c.svg, 'stopped5-shudder', 1900);
    c.pop(180, 370, 'creeeak…', 32, 100);
    c.pop(330, 440, 'CLUNK!', 44, 700);
  },
  stopped5who(c) {
    c.once(c.svg, 'stopped5-shrug', 2900);
    c.pop(650, 486, 'no idea!', 28, 150);
    c.pop(752, 460, 'nor me!', 28, 850);
    c.pop(850, 486, 'hmm…', 28, 1550);
  }
};
const NOTE_Stopped5 = 'Tapestry: the great watermill with its front wall cut away, so you can see the works. The big waterwheel turns a big gear, the big gear turns a little gear, the little gear fits a cage of bars on an upright post, and the post turns the millstone upstairs, under a hopper of grain. But the little gear’s teeth have snapped, and lie on the floor. The third king bends close to look through his spectacles, and his owl has put her whole head in the works. The miller, a smith and a lord scratch their heads, and people wait in a queue with their sacks of grain, one of them asleep. The king’s tall tower is far off on the hill, and the crowned robin waits on the mill’s roof. Tap the waterwheel: “creeeak… CLUNK!”, it jerks round a little and slips back. Tap the three head-scratchers: one after another, they shrug: “no idea!”, “nor me!”, “hmm…”. Beside it, how to find what’s broken: follow the turning from the water to the stone and check each step in turn. Water, wheel and big gear each get a tick; the little gear has a broken tooth, ringed in red; so the millstone stays still.';

// Beside page 36: how to find a fault. Follow the push from the water to
// the stone and check each step. The first one that fails is the one to
// mend.
function vStopped5() {
  let s = vigSheet('Where Is It Stuck?', 536, 32);
  const tick = (x, y) => pth(`M${x - 13} ${y} l9 11 l18 -25`, 'none', 7, '#4f7d3a');
  const at = [[100, 168], [300, 168], [500, 168], [430, 340], [190, 340]];
  // the way the push goes, from one to the next
  s += arrow(152, 168, 218, 168, 3) + arrow(376, 168, 424, 168, 3) + arrow(554, 228, 502, 292, 3);
  s += pth('M362 340 L262 340', 'none', 3, SEPIA, { 'stroke-dasharray': '7 8' }) + arrowHead(262, 340, Math.PI, 12, 3);
  // 1: the water, running off a wooden trough
  let [x, y] = at[0];
  s += pth(`M${x - 48} ${y - 40} L${x - 6} ${y - 34} C${x + 30} ${y - 30} ${x + 36} ${y - 4} ${x + 38} ${y + 44} L${x + 8} ${y + 44} C${x + 8} ${y + 6} ${x + 4} ${y - 14} ${x - 10} ${y - 16} L${x - 48} ${y - 20}Z`, '#8fb8dc', 2, SEPIA);
  s += pth(`M${x - 40} ${y - 30} L${x - 8} ${y - 26} C${x + 18} ${y - 22} ${x + 24} ${y + 2} ${x + 24} ${y + 36}`, 'none', 2, '#3f6e9a') + rct(x - 50, y - 19, 44, 9, '#b58d5c', 1.8, SEPIA);
  s += tick(x - 26, y + 28);
  // 2: the waterwheel
  [x, y] = at[1];
  let w = '';
  for (let i = 0; i < 8; i++) w += g(`rotate(${i * 45})`, rct(38, -7, 16, 14, '#c9a46e', 1.6, SEPIA) + ln(0, 0, 40, 0, '#8a6038', 5));
  s += g(`translate(${x},${y - 2})`, w + circ(0, 0, 41, 'none', 9, SEPIA) + circ(0, 0, 41, 'none', 5.6, '#a87d53') + circ(0, 0, 9, '#8a6038', 1.8, SEPIA)) + tick(x + 62, y + 34);
  // 3: the big gear
  [x, y] = at[2];
  s += g(`translate(${x},${y - 2}) scale(1.05)`, cog(42, 16, '#e0b868')) + tick(x + 46, y + 48);
  // 4: the little gear, one tooth snapped off
  [x, y] = at[3];
  s += g(`translate(${x},${y})`, circ(0, 0, 62, 'none', 5, '#b03a2c', { 'stroke-dasharray': '13 8' }) + g('rotate(-30) scale(1.35)', cog(26, 10, '#d9b27a', 9)));
  s += pth(`M${x + 62} ${y - 62} l22 22 M${x + 84} ${y - 62} l-22 22`, 'none', 7, '#b03a2c');
  // 5: the millstone, standing still
  [x, y] = at[4];
  s += ell(x, y + 26, 62, 18, '#9aa3a9', 2, SEPIA) + pth(`M${x - 62} ${y + 8} L${x - 62} ${y + 26} M${x + 62} ${y + 8} L${x + 62} ${y + 26}`, 'none', 2, SEPIA) + pth(`M${x - 62} ${y - 8} L${x - 62} ${y + 14} C${x - 60} ${y + 38} ${x + 60} ${y + 38} ${x + 62} ${y + 14} L${x + 62} ${y - 8}Z`, '#b8bec4', 2, SEPIA) + ell(x, y - 8, 62, 18, '#ced4d8', 2, SEPIA) + ell(x, y - 8, 11, 4, '#5e4230', 1.6, SEPIA);
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + .3; s += ln(x + Math.cos(a) * 18, y - 8 + Math.sin(a) * 5.4, x + Math.cos(a) * 54, y - 8 + Math.sin(a) * 15.6, SEPIA, 1.4); }
  // the names
  s += note(98, 254, '1 water', 26, 'middle') + note(300, 254, '2 wheel', 26, 'middle') + note(462, 254, '3 big gear', 26, 'middle');
  s += note(430, 430, '4 little gear', 26, 'middle') + note(190, 424, '5 millstone', 26, 'middle');
  s += note(300, 468, 'Check each step in turn.', 28, 'middle');
  return s;
}

/* ---------- page 37: Search5 ---------- */

// A book taken from the shelf, its front cover towards us, about 74 × 96,
// centred at (0,0), with a picture of what it's about.
function tpCoverSearch5(dye, pic) {
  return tpShape('M-34 -46 L40 -46 L40 50 L-34 50Z', 'snow1', 'c', 2.6) + tpShape('M-40 -50 L34 -50 L34 46 L-40 46Z', dye, 'c', 3.4) +
    tpShape('M-40 -50 L-29 -50 L-29 46 L-40 46Z', 'weld', 'a', 2.4) + tpShape('M-21 -40 L26 -40 L26 36 L-21 36Z', 'oat', 'a', 2.2) + g('translate(2,-2)', pic);
}
// The owl's body from behind: her back and her folded wings. With her face
// towards us above it, her head has turned right round.
function tpOwlBackSearch5() {
  let s = tpShape('M-34 -40 L-36 22 L-12 28 L12 28 L36 22 L34 -40Z', 'walnut', 'c', 3.2) + tpLine('M-12 -20 L-12 24 M12 -20 L12 24', 2.2);
  s += tpShape('M-92 -190 C-112 -110 -98 -34 -54 -14 C-24 -2 24 -2 54 -14 C98 -34 112 -110 92 -190Z', 'walnut1', 'b', 4);
  s += tpFeathers([[-24, -132], [0, -132], [24, -132], [-12, -112], [12, -112], [0, -92]], TP.walnut[0], 20, 2.8);
  for (const d of [-1, 1]) {
    s += tpShape(`M${d * 90} -186 C${d * 118} -130 ${d * 104} -50 ${d * 20} -6 C${d * 4} -40 ${d * 34} -110 ${d * 46} -150 C${d * 54} -174 ${d * 70} -186 ${d * 90} -186Z`, 'walnut1', d > 0 ? 'a' : 'b', 3.6);
    s += tpFeathers([[84, -146], [64, -126], [86, -116], [54, -98], [76, -88], [46, -70], [66, -60], [40, -42]].map(([x, y]) => [d * x, y]), TP.walnut[0], 20, 2.8);
  }
  return s;
}
function pSearch5() {
  const GY = 706;
  let s = tpGround();
  // the round room at the top of the tower, stone behind the shelves
  s += tpStones(0, 1200, 58, 660, 40) + rct(0, 58, 1200, 602, tpFill('walnut', 'c'), 0, 'none', { opacity: .5 });
  // the shelves, right to the top: rows of books at twice the usual size
  const rows = [150, 246, 342, 438, 534, 630];
  rows.forEach((y, i) => {
    for (const [x0, x1] of [[34, 344], [372, 828], [856, 1166]]) {
      s += rct(x0, y - 84, x1 - x0, 84, tpFill('walnut', 'c'), 0, 'none');
      if (x0 === 372 && y < 440 && y > 160) continue;
      s += g(`translate(${x0},${y}) scale(2.1)`, tpBookRow(2, (x1 - x0) / 2.1 - 2, 0, 35, 3700 + i * 7 + x0));
    }
    s += tpShape(`M20 ${y} L1180 ${y} L1180 ${y + 11} L20 ${y + 11}Z`, 'walnut1', 'a', 2.6);
  });
  for (const x of [20, 344, 828, 1166]) s += tpShape(`M${x} 58 L${x + 28} 58 L${x + 28} 660 L${x} 660Z`, 'walnut1', 'c', 3);
  // the floor, and piles of books on it already looked at
  s += rct(0, 660, 1200, 82, tpFill('oat1', 'b'), 0, 'none') + tpLine('M0 660 L1200 660', 3.4);
  for (const y of [686, 716]) s += tpLine(`M0 ${y} L1200 ${y}`, 1.8);
  for (const [x, n, w, sd] of [[70, 6, 88, 3711], [170, 3, 80, 3712], [800, 5, 90, 3713], [1130, 7, 84, 3715]]) s += g(`translate(${x},${GY}) scale(1.4)`, tpBookPile(0, 0, n, sd, w * .7));

  // the window behind the owl, with the evening sky in it
  const arch = 'M470 438 L470 190 A130 120 0 0 1 730 190 L730 438Z';
  s += tpShape(arch, 'woad1', 'a', 4) + tpLine('M600 72 L600 438 M470 250 L730 250', 2.4);
  // the light from the book: gold threads spreading down to the king
  let rays = '';
  for (const [x, y] of [[300, 330], [330, 440], [400, 520], [500, 590], [640, 610], [780, 580], [880, 480], [900, 350]]) { const q = 84 / Math.hypot(x - 600, y - 282); rays += pth(`M${f(600 + (x - 600) * q)} ${f(282 + (y - 282) * q)} L${x} ${y}`, 'none', 3.4, TP.weld[1], { 'stroke-dasharray': '16 9' }); }
  // the owl, on the big shelf, filling the top of the room; the book is in
  // her beak
  const book = `<g class="search5-book">${g('translate(0,48) scale(.86)', circ(0, 0, 70, TP.weld[1], 0, 'none', { opacity: .55 }) + tpCoverSearch5('madder', g('scale(.34)', tpGearStopped5(10, 'weld'))))}</g>`;
  const OX = 600, OY = 438, OK = 1.12;
  let owl = rct(OX - 130, 90, 260, 350, 'transparent', 0, 'none');
  owl += tpAt(OX, OY, tpOwlBackSearch5(), 1, OK);
  [0, 60, 120, 180].forEach((turn, i) => {
    const cls = ['search5-o0', 'search5-o1', 'search5-o2', 'search5-o3'][i], held = turn > 60 ? '' : turn ? g('scale(.5,.9)', book) : book;
    owl += `<g class="${cls}">${g(`translate(${OX},${f(OY - 214 * OK)}) scale(${OK})`, tpOwlHead({ turn, eyes: 'big', beak: held }, 'walnut1', 'lime'))}</g>`;
  });
  s += `<g data-tap="search5owl" data-px="600" data-py="110">${owl}</g>`;
  s += `<g class="search5-rays">${rays}</g>`;
  for (const [x, y, r] of [[520, 300, 12], [688, 290, 14], [540, 200, 9], [664, 372, 10]]) s += `<g class="search5-tw">${tpSpark(x, y, r, 'weld1')}</g>`;

  // the king, halfway up his ladder, reaching for it
  s += tpLadderSearch5(236, GY, 398, 236);
  const KX = 312, KY = 566;
  s += tpAt(KX, KY, tpPerson(TP_KING3_OLD, { arms: 'show', stride: .7, lean: 8, eyes: 'big', mouth: 'o' }), 1, .95);
  // the lantern he left on a pile of books
  const ly = GY - 1.4 * tpBookPileH(5, 3713);
  s += g(`translate(800,${f(ly)})`, circ(0, -30, 44, TP.weld[1], 0, 'none', { opacity: .4 }) + tpShape('M-15 0 L-15 -44 L15 -44 L15 0Z', 'weld1', 'a', 3) + tpShape('M-19 -44 L0 -62 L19 -44Z', 'walnut', 'c', 2.8) + tpShape('M-6 -6 C-8 -18 0 -20 0 -32 C6 -20 8 -16 6 -6Z', 'madder', 'c', 1.8) + tpLine('M-5 -62 A6 6 0 0 1 5 -62', 2.6));

  // the shelf on the right: three wrong books, which pop out one by one
  const turnip = tpShape('M-16 0 C-18 16 -4 22 0 32 C4 22 18 16 16 0 C12 -10 -12 -10 -16 0Z', 'madder1', 'a', 2.4) + tpLimb('M0 -6 L-8 -24 M0 -6 L0 -28 M0 -6 L9 -23', 3, 'sage');
  const fish = tpShape('M-18 4 C-8 -10 8 -10 14 4 L22 -6 L22 14 L14 4 C8 18 -8 18 -18 4Z', 'woad1', 'a', 2.4) + circ(-8, 2, 2.4, TP.ink, 0, 'none');
  const wrong = [['search5-w1', 940, 330, 'sage', turnip], ['search5-w2', 1040, 400, 'woad', g('scale(.62) translate(-4,34)', tpSheep(0, 0, 1))], ['search5-w3', 1100, 270, 'walnut1', fish]];
  let shelf = rct(858, 70, 310, 560, 'transparent', 0, 'none');
  // one of each is always peeping out, so you know to tap
  wrong.forEach(([cls, x, y, dye, pic], i) => {
    const row = rows[[2, 3, 1][i]];
    shelf += g(`translate(${x},${row}) rotate(9)`, tpBookUp(-13, 0, 26, 88, dye));
    shelf += `<g class="search5-pop ${cls}">${g(`translate(${x - 30},${y}) rotate(${[-8, 6, -4][i]}) scale(1.5)`, tpCoverSearch5(dye, pic))}</g>`;
  });
  s += `<g data-tap="search5books" data-px="1000" data-py="200">${shelf}</g>`;
  // the robin, on the top of the ladder
  s += tpRobin(400, 236 - 16, .72, true);
  return s + tpBorder('books', tpSunAt(20));
}
// A sturdy leaning ladder, twice as heavy as tpLadder.
function tpLadderSearch5(x0, y0, x1, y1) {
  let s = tpLimb(`M${x0 - 22} ${y0} L${x1 - 22} ${y1}`, 7, 'weld') + tpLimb(`M${x0 + 22} ${y0} L${x1 + 22} ${y1}`, 7, 'weld');
  for (let y = y0 - 28; y > y1; y -= 40) {
    const x = x0 + (x1 - x0) * (y0 - y) / (y0 - y1);
    s += tpLimb(`M${f(x - 22)} ${y} L${f(x + 22)} ${y}`, 5, 'weld1');
  }
  return s;
}
const ROBIN_Search5 = null;
const TAPS_Search5 = {
  search5owl(c) {
    c.once(c.svg, 'search5-turning', 2400);
    c.pop(760, 130, 'hoo…', 34, 200);
    c.pop(440, 130, 'hoo!', 38, 1400);
  },
  search5books(c) {
    c.once(c.svg, 'search5-popping', 4600);
    c.pop(910, 210, 'Turnips?', 38, 250);
    c.pop(1010, 280, 'Sheep?', 38, 1250);
    c.pop(1050, 150, 'Fish?', 38, 2250);
    c.pop(600, 480, 'This one!', 46, 3250);
    c.later(() => c.sparks(600, 260, 16, ['#fff4c0', '#eed27e', '#ffffff'], 130, 3), 3250);
  }
};
const NOTE_Search5 = 'Tapestry: inside the round room at the top of the tall tower, with books on every shelf from the floor to the roof, and piles on the floor of the ones they have already looked in. The third king is halfway up his ladder, reaching out. The enormous owl fills the window at the top of the room. She sits with her back to us, but her head has turned right round to look at him, and in her beak is one old red book with a gear on its cover, glowing with gold thread. The crowned robin sits on top of the ladder. Tap the owl: her head goes round, “hoo…”, until you can only see the back of it, and round again, “hoo!”. Tap the shelf on the right: three wrong books pop out, “Turnips?”, “Sheep?”, “Fish?”, and then the right one shines in the owl’s beak, “This one!”. Beside it, how long ago a thousand years is: a row of forty people, hand in hand, each born about 25 years after the last, winding all the way from the woman who wrote the book to the king.';

// Beside page 37: how long ago is a thousand years? Count it in people. A
// daughter comes about 25 years after her mother, so forty of them, one
// after another, reach all the way back.
function vSearch5() {
  let s = vigSheet('A Thousand Years Ago', 537, 32);
  const cols = ['#c96a5a', '#7da2c5', '#a6b97c', '#e0b868', '#c9b48a', '#8f7aa8'], skins = ['#f0d6b4', '#d8a274', '#a46c45'];
  const ys = [184, 256, 328, 400], X = i => 66 + i * 52;
  // the string of them, hand in hand, winding down the page
  const spot = i => { const r = Math.floor(i / 10), q = i % 10; return [X(r % 2 ? 9 - q : q), ys[r]]; };
  for (let i = 0; i < 40; i++) {
    const [x, y] = spot(i), last = i === 39, dir = Math.floor(i / 10) % 2 ? -1 : 1;
    // the hand held out to the next one
    if (!last) {
      const [nx, ny] = spot(i + 1);
      if (ny === y) s += pth(`M${x + dir * 6} ${y - 32} Q${(x + nx) / 2} ${y - 16} ${nx - dir * 6} ${y - 32}`, 'none', 3, SEPIA);
      else s += pth(`M${x + dir * 8} ${y - 30} C${x + dir * 26} ${y - 16} ${x + dir * 26} ${ny - 40} ${nx + dir * 8} ${ny - 30}`, 'none', 3, SEPIA);
    }
  }
  for (let i = 0; i < 40; i++) {
    const [x, y] = spot(i), first = i === 0, last = i === 39, skin = skins[(i * 7 + 1) % 3];
    if (first || last) s += ell(x, y - 26, 25, 36, '#f3d77a', 0, 'none', { opacity: .8 });
    if (last) {
      // the king, at this end
      s += pth(`M${x - 7} ${y} L${x - 7} ${y - 12} M${x + 7} ${y} L${x + 7} ${y - 12}`, 'none', 4, SEPIA) + pth(`M${x - 9} ${y - 38} L${x + 9} ${y - 38} L${x + 13} ${y - 10} L${x - 13} ${y - 10}Z`, '#2d5a87', 1.6, SEPIA);
      s += circ(x, y - 46, 9, skins[1], 1.6, SEPIA) + pth(`M${x - 8} ${y - 45} Q${x} ${y - 22} ${x + 8} ${y - 45} Q${x} ${y - 38} ${x - 8} ${y - 45}Z`, '#f8f5ec', 1.3, SEPIA) + pth(`M${x - 9} ${y - 52} L${x - 10} ${y - 63} L${x - 4} ${y - 57} L${x} ${y - 65} L${x + 4} ${y - 57} L${x + 10} ${y - 63} L${x + 9} ${y - 52}Z`, '#d4a22a', 1.4, SEPIA);
      continue;
    }
    // a woman in a long gown, her hair in a different style each time
    s += pth(`M${x - 6} ${y - 38} L${x + 6} ${y - 38} L${x + 14} ${y} L${x - 14} ${y}Z`, first ? '#d4a22a' : cols[(i * 5) % 6], 1.6, SEPIA);
    s += circ(x, y - 46, 8.6, skin, 1.6, SEPIA);
    const hair = ['#5e4230', '#2f2520', '#a8794e', '#8a8f96'][i % 4];
    s += pth(`M${x - 9} ${y - 44} C${x - 11} ${y - 60} ${x + 11} ${y - 60} ${x + 9} ${y - 44} C${x + 5} ${y - 53} ${x - 5} ${y - 53} ${x - 9} ${y - 44}Z`, hair, 1.3, SEPIA);
    if (i % 3 === 0) s += circ(x, y - 58, 4, hair, 1.2, SEPIA);
    if (first) s += g(`translate(${x},${y - 24}) scale(.13)`, openBook(100));
  }
  s += note(38, 116, 'she wrote her book', 26) + note(38, 438, 'our king', 26);
  s += note(562, 116, '1,000 years ago', 26, 'end');
  s += note(562, 438, '40 people in a row,', 25, 'end') + note(562, 466, 'each about 25 years on', 25, 'end');
  return s;
}

/* ---------- page 38: Door5 ---------- */

// The woman who wrote the book, a mill-builder of long ago in a warm land:
// a red gown with a gold hem, a gold headcloth, her sleeves rolled up and
// a leather apron.
const TP_AUTHOR_Door5 = { H: 186, skin: TP_SKIN[2], hair: 'walnut', tunic: 'madder', k: 'a', hose: 'walnut', gown: true, trim: 'weld', kerchief: 'weld', apron: 'walnut1', sleeves: 'rolled' };

// The book, standing open like a pair of doors: the pages swung wide on
// either side, and in between them her workshop, a thousand years ago.
// X: its middle; GY: the ground.
function tpBookDoorDoor5(X, GY) {
  const hw = 124, top = 214, out = 74, x0 = X - hw, x1 = X + hw;
  let s = '';
  // the light it throws: long gold rays all round, and a pool on the ground
  let rays = '';
  for (let a = -168; a <= -12; a += 13) {
    const r = a * Math.PI / 180;
    rays += `M${f(X + Math.cos(r) * 200)} ${f(440 + Math.sin(r) * 270)} L${f(X + Math.cos(r) * 262)} ${f(440 + Math.sin(r) * 348)} `;
  }
  s += pth(rays, 'none', 5, TP.weld[0], { 'stroke-dasharray': '18 9' });
  s += pth(`M${x0} ${GY} L${x1} ${GY} L${x1 + 70} 742 L${x0 - 70} 742Z`, tpFill('weld1', 'c'), 0, 'none');
  // the cover, behind the pages
  s += tpShape(`M${x0 - out - 14} ${top - 36} L${x0} ${top - 10} L${x1} ${top - 10} L${x1 + out + 14} ${top - 36} L${x1 + out + 14} ${GY + 20} L${x1} ${GY + 8} L${x0} ${GY + 8} L${x0 - out - 14} ${GY + 20}Z`, 'madder', 'c', 4);
  // the workshop, through the doorway
  const door = `M${x0} ${GY} L${x0} ${top} L${x1} ${top} L${x1} ${GY}Z`;
  let r = rct(x0, top, hw * 2, GY - top, tpFill('weld1', 'c'), 0, 'none');
  // outside her arch: a hot sun, a blue sea with a little boat, a white
  // town with a dome, and a palm tree
  r += tpSun(X + 58, 292, 22);
  r += rct(x0, 392, hw * 2, 70, tpFill('woad1', 'c'), 0, 'none') + tpLine(`M${x0} 392 L${x1} 392`, 2.4);
  r += tpShape(`M${X - 10} 408 L${X + 24} 408 L${X + 18} 416 L${X - 4} 416Z M${X + 6} 406 L${X + 6} 378 L${X + 26} 404Z`, 'snow', 'a', 2);
  r += tpShape(`M${x0 - 4} 462 L${x0 - 4} 366 L${x0 + 26} 366 L${x0 + 26} 380 C${x0 + 26} 344 ${x0 + 74} 344 ${x0 + 74} 380 L${x0 + 74} 398 L${x0 + 98} 398 L${x0 + 98} 462Z`, 'lime', 'b', 2.8);
  for (const [x, y] of [[x0 + 8, 384], [x0 + 46, 392], [x0 + 82, 414]]) r += tpShape(`M${x} ${y + 20} L${x} ${y + 6} A6 6 0 0 1 ${x + 12} ${y + 6} L${x + 12} ${y + 20}Z`, 'walnut', 'c', 1.8);
  r += tpLimb(`M${X + 92} 500 C${X + 88} 440 ${X + 100} 400 ${X + 92} 350`, 9, 'walnut1');
  for (const [dx, dy] of [[-54, 14], [-44, -20], [-12, -40], [26, -34], [44, -6], [40, 26], [-30, 34]]) r += tpShape(`M${X + 92} 350 Q${f(X + 92 + dx * .5)} ${f(350 + dy * .5 - 16)} ${X + 92 + dx} ${350 + dy} Q${f(X + 92 + dx * .5)} ${f(350 + dy * .5 + 4)} ${X + 92} 350Z`, 'sage', 'a', 2.2);
  // her wall, tiled, and her floor
  r += tpShape(`M${x0 - 6} 462 L${x1 + 6} 462 L${x1 + 6} 480 L${x0 - 6} 480Z`, 'madder1', 'c', 3) + rct(x0, 480, hw * 2, 180, tpFill('lime', 'a'), 0, 'none');
  for (let x = x0 + 16, i = 0; x < x1; x += 31, i++) r += tpShape(`M${x} 486 L${x + 11} 498 L${x} 510 L${x - 11} 498Z`, i % 2 ? 'woad' : 'weld', 'c', 1.8);
  r += rct(x0, 650, hw * 2, 60, tpFill('madder1', 'c'), 0, 'none') + tpLine(`M${x0} 650 L${x1} 650`, 3);
  // tools hanging in the arch: a pair of compasses and a set-square
  r += tpLimb(`M${X - 62} 214 L${X - 62} 236 M${X - 62} 236 L${X - 74} 282 M${X - 62} 236 L${X - 50} 282`, 3, 'walnut') + circ(X - 62, 236, 5, TP.weld[0], 2, TP.ink);
  r += tpLine(`M${X - 14} 214 L${X - 14} 234`, 2) + pth(`M${X - 24} 236 L${X + 12} 272 L${X - 24} 272Z M${X - 16} 254 L${X - 16} 264 L${X - 6} 264Z`, tpFill('walnut1', 'c'), 2.6, TP.ink, { 'fill-rule': 'evenodd' });
  // her drawing of the gear, on a board
  const bx = X - 74, by = 548;
  r += tpLimb(`M${bx - 26} 694 L${bx - 12} 500 M${bx + 30} 694 L${bx + 18} 500`, 5, 'walnut');
  r += tpShape(`M${bx - 44} ${by - 58} L${bx + 46} ${by - 58} L${bx + 46} ${by + 44} L${bx - 44} ${by + 44}Z`, 'snow', 'a', 3.2);
  r += g(`translate(${bx + 1},${by - 7}) scale(.56)`, `<g class="door5-draw">${tpGearStopped5(10, 'weld1', 18)}</g>`);
  // a model mill on her bench, which turns when the real one does
  r += tpShape(`M${X + 70} 612 L${x1 + 8} 612 L${x1 + 8} 624 L${X + 70} 624Z`, 'walnut', 'a', 2.8) + tpLimb(`M${X + 82} 624 L${X + 82} 694`, 6, 'walnut');
  r += g(`translate(${X + 90},582) scale(.21)`, `<g class="door5-model">${tpWaterWheel(120, 11)}</g>`);
  // and herself, pointing at it and telling him what to do
  r += `<g class="door5-author">${tpAt(X + 36, 694, tpPerson(TP_AUTHOR_Door5, { arms: 'point', mouth: 'o', stride: .3 }), -1, 1.02)}</g>`;
  s += `<clipPath id="door5dw"><path d="${door}"/></clipPath>` + g('', r, { 'clip-path': 'url(#door5dw)' }) + tpLine(door, 4);
  // the two pages, swung open: writing on them, and her pictures
  for (const sd of [-1, 1]) {
    const e = X + sd * hw, o = e + sd * out, Q = (u, v) => `${f(e + sd * out * u)} ${f((top + (GY - top) * v) + u * (v - .45) * 50)}`;
    s += tpShape(`M${Q(0, 0)} L${Q(1, 0)} L${Q(1, 1)} L${Q(0, 1)}Z`, 'snow', 'a', 3.6) + pth(`M${Q(.93, .01)} L${Q(.93, .99)}`, 'none', 1.8, TP.inkLight);
    let lines = '';
    for (const v of [.06, .1, .14, .18, .22, .5, .54, .58, .62, .88, .92]) lines += `M${Q(.16, v)} L${Q(v === .22 || v === .62 ? .5 : .82, v)} `;
    s += pth(lines, 'none', 2.4, TP.inkLight);
    s += pth(`M${Q(.16, .27)} L${Q(.82, .27)} L${Q(.82, .45)} L${Q(.16, .45)}Z M${Q(.16, .67)} L${Q(.82, .67)} L${Q(.82, .84)} L${Q(.16, .84)}Z`, tpFill('oat', 'c'), 2, TP.ink);
    const cx = e + sd * out * .49;
    s += g(`translate(${f(cx)},${f(top + (GY - top) * .36 - 2)}) scale(.24,.4)`, sd < 0 ? tpGearStopped5(16, 'weld') : tpWaterWheel(84)) + g(`translate(${f(cx)},${f(top + (GY - top) * .755 + 8)}) scale(.28,.44)`, sd < 0 ? tpGearStopped5(10, 'weld1') : tpShape('M-60 40 L-60 10 L60 10 L60 40Z M-60 0 L-60 -34 L60 -34 L60 0Z', 'slate1', 'a', 5));
  }
  return s;
}

function pDoor5() {
  const WX = 134, WY = 536, GY = 706, M = MILL_Stopped5;
  let s = tpGround();
  s += tpCloud(1100, 130, 130, 'snow');
  s += tpHills([[-20, 440], [300, 400], [640, 424], [900, 380], [1220, 410]], 'sage1', 'a', 8, 3601);
  s += tpHills([[-20, 560], [300, 548], [640, 562], [900, 528], [1220, 540]], 'sage', 'b', 8, 3602);
  s += tpHills([[-20, 640], [600, 640], [900, 630], [1220, 636]], 'sage1', 'a', 14, 3603);
  s += tpStreamStopped5(258, 654);
  // the splash under the wheel, once it's turning
  let mill = tpMillStopped5(WX, WY, {
    id: 'door5m', c: { wheel: 'door5-wheel', big: 'door5-wheel', cage: 'door5-cage', stone: 'door5-stone' },
    flour: (x, y, gy) => {
      let fl = `<g class="door5-run">${tpShape(`M${x - 9} ${y} L${x + 9} ${y} L${x + 13} ${gy - 46} L${x - 13} ${gy - 46}Z`, 'snow', 'c', 2.2)}`;
      for (const [dx, d] of [[-5, 0], [4, .2], [0, .4]]) fl += `<g class="door5-puff" style="animation-delay:-${d}s">${circ(x + dx, y + 30, 5, TP.snow[1], 1.6, TP.inkLight)}</g>`;
      return fl + `</g>${g(`translate(${x},${gy})`, tpSack(64, 62, 'oat', false) + `<g class="door5-run">${tpShape('M-16 -50 C-12 -66 12 -66 16 -50Z', 'snow', 'a', 2.4)}</g>`)}`;
    }
  });
  mill += `<g class="door5-run">${tpShape('M66 654 C58 632 70 622 76 638 C80 618 94 620 92 640 C102 626 112 636 104 654Z', 'snow', 'c', 2.2)}${tpShape('M156 654 C150 636 160 628 166 642 C172 626 184 634 178 654Z', 'snow', 'c', 2.2)}</g>`;
  s += mill;

  // the place where the new gear goes, and the broken one on the ground
  const hx = WX + M.bx, hy = WY + M.by, KX = 478, gx = 489, gy = 453;
  s += g('translate(330,690) rotate(8) scale(.94,.3)', tpGearStopped5(M.small, 'walnut', 0, [6, 7, 8]));
  s += `<g class="door5-unfit">${circ(hx, hy, 70, TP.snow[0], 0, 'none', { opacity: .5 })}${circ(hx, hy, 70, 'none', 4, TP.madder[0], { 'stroke-dasharray': '12 9' })}</g>` + circ(hx, hy, 9, TP.walnut[0], 3, TP.ink);

  // her book
  s += tpBookDoorDoor5(778, 694);
  // tap the works or the king: one big place to tap
  let fit = rct(20, 330, 560, 380, 'transparent', 0, 'none');
  fit += `<g class="door5-unfit">${circ(gx, gy, 84, TP.weld[1], 0, 'none', { opacity: .5 })}</g>`;
  // the king, holding the new gear over his head
  fit += `<g class="door5-king">${tpAt(KX, GY, tpPerson(TP_KING3_OLD, { arms: 'windup', mouth: 'smile', eyes: 'big', stride: .5 }), -1, .86)}</g>`;
  fit += `<g class="door5-new" style="--from: translate(${f(gx - hx)}px, ${f(gy - hy)}px)">${g(`translate(${f(hx)},${f(hy)})`, `<g class="door5-small">${tpGearStopped5(M.small, 'weld1', FIT_Stopped5)}</g>`)}</g>`;
  for (const [x, y, r] of [[-84, -52, 13], [76, -62, 15], [88, 26, 11], [-88, 34, 10]]) fit += `<g class="door5-unfit"><g class="door5-tw">${tpSpark(gx + x, gy + y, r, 'snow')}</g></g>`;
  // the cage again, in front of the new gear's top
  fit += g(`translate(${WX},${WY})`, tpCageDoor5());
  s += `<g data-tap="door5fit" data-px="${f(hx)}" data-py="${f(hy)}">${fit}</g>`;

  // the owl, the miller and a child, on the far side of the book
  s += `<g data-tap="door5owl" data-px="1090" data-py="430"><g class="door5-owl">${tpAt(1092, 690, tpOwl({ eyes: 'big' }), -1, .84)}</g></g>`;
  s += `<g class="door5-wait">${tpAt(1012, 720, tpPerson(TP_CHILD, { arms: 'point', mouth: 'o', eyes: 'big' }), -1, .8)}${tpAt(1160, 716, tpPerson(TP_MILLER_Stopped5, { arms: 'chin', mouth: 'line' }), -1, .8)}</g>`;
  s += `<g class="door5-joy"><g class="door5-hop">${tpAt(1012, 720, tpPerson(TP_CHILD, { arms: 'lift', mouth: 'smile', eyes: 'big' }), -1, .8)}</g><g class="door5-hop">${tpAt(1160, 716, tpPerson(TP_MILLER_Stopped5, { arms: 'lift', mouth: 'smile' }), -1, .8)}</g></g>`;
  // the robin, on the corner of the book's cover
  s += tpRobin(970, 184 - 16, .72, true);
  return s + tpBorder('books', tpSunAt(20));
}
// The cage of bars once more, for page 38, where the new gear has to slide
// in behind it.
function tpCageDoor5() {
  const cx = MILL_Stopped5.bx;
  let bars = '', s = '<clipPath id="door5cg"><rect x="' + (cx - 32) + '" y="-140" width="64" height="44"/></clipPath>';
  for (let k = -4; k < 5; k++) bars += tpLimb(`M${cx + k * 17} -138 L${cx + k * 17} -98`, 5, 'walnut1');
  s += g('', `<g class="door5-cage">${bars}</g>`, { 'clip-path': 'url(#door5cg)' });
  for (const yy of [-152, -100]) s += tpShape(`M${cx - 36} ${yy} L${cx + 36} ${yy} L${cx + 36} ${yy + 13} L${cx - 36} ${yy + 13}Z`, 'walnut', 'c', 2.8);
  return s;
}
const ROBIN_Door5 = null;
// The new gear flies from the king's hands to its place: clunk, click, and
// WHIRR, the whole mill turns. Tapped again, it stops and comes off, ready
// to be mended again.
function tapFitDoor5(c) {
  const pg = c.pg, x = +c.el.dataset.px, y = +c.el.dataset.py;
  if (pg._fittingDoor5) return;
  pg._fittingDoor5 = true;
  if (pg.classList.contains('door5-fitted')) {
    pg.classList.remove('door5-whirr');
    c.later(() => pg.classList.remove('door5-fitted'), 250);
    c.later(() => { pg._fittingDoor5 = false; }, 1300);
    return;
  }
  pg.classList.add('door5-fitted');
  c.pop(x + 10, y - 130, 'clunk,', 44, 850);
  c.pop(x + 90, y - 190, 'click,', 50, 1400);
  c.later(() => c.sparks(x, y, 8, ['#fff4c0', '#eed27e'], 80, 2), 900);
  c.later(() => {
    pg.classList.add('door5-whirr');
    c.sparks(x, y, 22, ['#fff4c0', '#eed27e', '#ffffff', '#d4a22a'], 190, 3);
    c.sparks(x + 100, y + 120, 14, ['#ffffff', '#f8f5ec', '#d9dfe2'], 110, 2);
    c.pop(x + 40, y - 260, 'WHIRR!', 78);
    c.pop(1080, 560, 'hooray!', 38, 900);
    pg._fittingDoor5 = false;
  }, 1950);
}
const TAPS_Door5 = {
  door5fit: tapFitDoor5,
  door5owl(c) { c.once(c.svg, 'door5-hooting', 1500); c.pop(1092, 420, 'hoo-hoo!', 36, 100); }
};
const NOTE_Door5 = 'Tapestry: in the middle of the picture her book stands open, taller than the king, like a pair of doors with light pouring out. Its pages have writing and little drawings of gears and wheels on them. Through the doorway is her own workshop, a thousand years ago in a warm far land, with the sun, a palm tree, a white town with a dome, and a boat on the sea outside. The author, a mill-builder in a gold headcloth, points at her drawing of a gear and tells the king just what to do. On this side is the great mill from page 36, with a gap where the little gear goes and the broken one lying on the floor. The king holds up a new one, freshly made from pale wood. The owl, the miller and a child watch from the other side, and the crowned robin sits on the corner of the book. Tap the mill, or the king’s new gear: it flies to its place, “clunk, click, WHIRR!”, and everything turns: the waterwheel splashes, the gears go round, the millstone spins, and flour pours into the sack. The author’s model mill and the gear in her drawing turn too, and everyone jumps for joy, “hooray!”. Tap again and it all stops, and the gear goes back to the king, ready to mend again. Tap the owl: “hoo-hoo!”. Beside it, how to ask a book: ask one question, look in the list at the front, and read just that part.';

// Beside page 38: how to use a book to find one answer. Ask one question;
// find it in the list at the front; and read just that part.
function vDoor5() {
  let s = vigSheet('How to Ask a Book', 538, 32);
  // 1: the question, on a slip of paper
  s += g('rotate(-4 108 210)', rct(42, 132, 134, 158, '#fffaf0', 2, SEPIA, { rx: 3 }) + note(109, 170, 'How do', 26, 'middle') + note(109, 200, 'I mend', 26, 'middle') + note(109, 230, 'a gear?', 26, 'middle') + g('translate(109,262) scale(.62)', cog(22, 10, '#e0b868', 2)));
  s += arrow(184, 214, 206, 214, 3);
  // 2: the list at the front of the book, one line picked out
  s += pth('M214 122 L388 122 L388 302 L214 302Z', '#8e2f2a', 2, SEPIA) + rct(222, 128, 158, 168, '#fbf3dc', 1.8, SEPIA);
  s += rct(226, 210, 150, 32, '#f3d77a', 0, 'none');
  [['Water', '4'], ['Wheels', '9'], ['Gears', '21'], ['Stones', '30']].forEach(([w, n], i) => {
    const y = 162 + i * 36 + (i > 1 ? 0 : 0);
    s += note(234, y, w, 26) + note(370, y, n, 26, 'end');
  });
  s += rct(226, 209, 150, 34, 'none', 3, '#b03a2c', { rx: 6 });
  s += arrow(396, 214, 418, 214, 3);
  // 3: the book open at page 21, the rest left alone
  const x = 494, y = 214;
  s += pth(`M${x - 72} ${y - 56} L${x + 72} ${y - 56} L${x + 72} ${y + 62} L${x - 72} ${y + 62}Z`, '#8e2f2a', 2, SEPIA);
  s += pth(`M${x} ${y - 50} C${x - 20} ${y - 62} ${x - 46} ${y - 62} ${x - 66} ${y - 54} L${x - 66} ${y + 54} C${x - 46} ${y + 46} ${x - 20} ${y + 46} ${x} ${y + 58}Z`, '#fbf3dc', 1.8, SEPIA) + pth(`M${x} ${y - 50} C${x + 20} ${y - 62} ${x + 46} ${y - 62} ${x + 66} ${y - 54} L${x + 66} ${y + 54} C${x + 46} ${y + 46} ${x + 20} ${y + 46} ${x} ${y + 58}Z`, '#fff3c0', 1.8, SEPIA);
  for (let i = 0; i < 6; i++) s += ln(x - 56, y - 36 + i * 14, x - 12, y - 34 + i * 14, '#9a7a55', 1.8);
  s += g(`translate(${x + 33},${y - 20}) scale(.8)`, cog(20, 10, '#e0b868')) + ln(x + 12, y + 14, x + 56, y + 12, '#9a7a55', 2) + note(x + 34, y + 44, '21', 26, 'middle');
  // what to do, under each
  const tags = [[109, 'Ask one', 'question.'], [301, 'Look in', 'the list.'], [494, 'Read just', 'that part.']];
  tags.forEach(([tx, a, b], i) => {
    s += circ(tx, 330, 18, '#f3d77a', 2, SEPIA) + `<text x="${tx}" y="339" font-family="${HAND}" font-size="26" fill="${SEPIA}" text-anchor="middle">${i + 1}</text>`;
    s += note(tx, 378, a, 28, 'middle') + note(tx, 408, b, 28, 'middle');
  });
  s += note(300, 460, 'Your answer may be on just one page.', 26, 'middle');
  return s;
}
