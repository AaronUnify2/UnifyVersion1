/* =====================================================================
   PART SEVEN, PAGES 5 AND 6: THE PRINCE GOES HOME
   The father's room, as in Part One (page 3) and Part Three (page 12,
   fatherRoom), now in autumn, and the old father in the same armchair.
   Page 5: the prince comes in at the door with his news. Page 6, a moment
   later and close to: "You gave me the best one of all."
   ===================================================================== */

// The room on an autumn day: Part Three's fatherRoom, with another view
// put behind the leaded window (between its curtains).
function autumnRoomNews7() {
  const room = fatherRoom(), W = [522, 156, 236, 244];
  const from = room.indexOf('<clipPath id="p12win">'), frame = rct(...W, 'none', 2.5, SEPIA);
  let view = `<clipPath id="winNews7"><rect x="522" y="156" width="236" height="244"/></clipPath><g clip-path="url(#winNews7)">`;
  view += rct(...W, 'url(#skyDay)', 0, 'none') + circ(700, 200, 18, GOLD, 1.5);
  view += g('translate(600,150) scale(.4)', farmView({ season: 'autumn', noHouse: true, noTaps: true })) + leafyTree(560, 400, 170, 3, 'autumn');
  for (let k = -6; k < 12; k++) view += ln(522 + k * 30, 156, 766 + k * 30, 400, '#6b5a40', 1.4) + ln(522 + k * 30, 400, 766 + k * 30, 156, '#6b5a40', 1.4);
  return room.slice(0, from) + view + '</g>' + room.slice(room.indexOf(frame, from));
}

// The front door, standing open on an autumn afternoon, in the wall
// between the clock and the window. In the picture's own coordinates.
const DOOR_News7 = { x0: 338, x1: 466, top: 318, foot: 652 };
function openDoorNews7() {
  const { x0, x1, top, foot } = DOOR_News7, w = x1 - x0;
  // outside: sky, a gold hill, the lane he came by, and a red tree
  let out = rct(x0, top, w, foot - top, 'url(#skyDay)', 0, 'none') + cloud(x0 + 96, top + 60, 70);
  out += pth(`M${x0} 512 Q${x0 + 60} 486 ${x1} 506 L${x1} ${foot} L${x0} ${foot}Z`, '#c8c88e', 1.8, '#8a8a5a');
  out += pth(`M${x0} 556 Q${x0 + 60} 542 ${x1} 552 L${x1} ${foot} L${x0} ${foot}Z`, '#adb862', 1.8, '#7a8a4a');
  out += leafyTree(x0 + 14, 566, 190, 11, 'autumn');
  out += pth(`M${x0 + 84} 546 C${x0 + 60} 580 ${x0 + 90} 600 ${x0 + 34} ${foot} L${x1} ${foot} C${x1 - 4} 610 ${x1 - 20} 580 ${x0 + 96} 546Z`, '#d9c79c', 1.6, SEPIA);
  let s = `<clipPath id="doorNews7"><rect x="${x0}" y="${top}" width="${w}" height="${foot - top}"/></clipPath><g clip-path="url(#doorNews7)">${out}</g>` + rct(x0, top, w, foot - top, 'none', 2.4, SEPIA);
  // the stone step, the posts and the lintel
  s += pth(`M${x0 - 6} ${foot - 10} L${x1 + 6} ${foot - 10} L${x1 + 14} ${foot + 8} L${x0 - 14} ${foot + 8}Z`, '#cfc1a2', 2.2, SEPIA);
  s += timber(x1, top - 4, 15, foot - top - 2, '#7a5432') + timber(x0 - 15, top - 4, 15, foot - top - 2, '#7a5432') + timber(x0 - 22, top - 20, w + 44, 18, '#7a5432');
  // the door itself, swung in towards us on its left-hand hinges
  const d = [[x0 - 6, top], [x0 - 48, top - 16], [x0 - 48, foot + 38], [x0 - 6, foot]];
  s += pth(`M${pt(d[0])} L${pt(d[1])} L${pt(d[2])} L${pt(d[3])}Z`, '#8a5f36', 2.6, SEPIA);
  for (const k of [.34, .67]) s += ln(x0 - 6 - 42 * k, top - 16 * k, x0 - 6 - 42 * k, foot + 38 * k, SEPIA, 1.4);
  for (const k of [.16, .82]) s += pth(`M${x0 - 6} ${f(top + (foot - top) * k)} L${x0 - 44} ${f(top - 14 + (foot - top + 50) * k)}`, 'none', 6, SEPIA) + pth(`M${x0 - 6} ${f(top + (foot - top) * k)} L${x0 - 44} ${f(top - 14 + (foot - top + 50) * k)}`, 'none', 3.4, '#5a5f66');
  return s + circ(x0 - 39, 500, 4.4, '#3a3330', 1.4, SEPIA);
}
// Autumn leaves that blew in with him.
function leavesNews7() {
  let s = '';
  [[300, 716, 20], [352, 704, -30], [446, 700, 60], [476, 722, -10], [420, 742, 30], [264, 752, 80], [492, 690, 10], [398, 716, 140]].forEach(([x, y, a], i) => {
    s += g(`translate(${x},${y}) rotate(${a})`, pth('M-10 0 Q0 -8 11 0 Q0 7 -10 0Z M-14 2 L-10 0', ['#e0c048', '#c8762e', '#b5502a'][i % 3], 1.3, SEPIA));
  });
  return s;
}

// The old father in his armchair under the patchwork, chair and all, its
// feet at (0, 0). open: his arms held out wide.
function fatherChairNews7(open) {
  const sp = Object.assign({}, FATHER3, { more: (cx, cy, r) => fatherBeard(cx, cy, r, 5.5) });
  const face = old7(open ? { eyes: 'closed', mouth: 'talk' } : { eyes: 'open', look: -1, brows: 'shock', mouth: 'talk' });
  const arms = open ? { L: 'gesture', R: 'gesture' } : { L: 'book', R: 'book' };
  return seated(sp, { arms, face }, 118) + kneeBlanket().replace(/p12rug/g, open ? 'rugoNews7' : 'rugNews7');
}

const P_News7 = { prince: [404, 688, .96], dad: [742, 748, .9], saw: [588, 704, .9], farm: [902, 704, .9], boots: [292, 764, .9] };

// Page 5: "The prince went home to tell his family the news. There sat his
// old father by the fire, just where he had always been."
function pNews7() {
  const P = P_News7, at = ([x, y, k], svg) => g(`translate(${x},${y}) scale(${k})`, svg);
  const shade = ([x, y], w) => ell(x, y + 2, w, 7, 'rgba(50,25,10,.25)', 0, 'none');
  let s = autumnRoomNews7() + openDoorNews7() + leavesNews7();
  // his brothers, one each side of the chair, grinning from ear to ear
  s += `<g data-tap="brosNews7" data-px="600" data-py="420"><g class="hopNews7">${shade(P.saw, 46) + at(P.saw, person(SAWYER, { arms: { L: 'hip', R: 'reach' }, face: { eyes: 'open', look: -1, mouth: 'grin' } }))}</g>` +
    `<g class="hopNews7" style="animation-delay:.15s">${shade(P.farm, 46) + at(P.farm, person(FARMER, { arms: { L: 'reach', R: 'wave' }, face: { eyes: 'open', look: -1, mouth: 'grin' } }))}</g></g>`;
  // the father: as he sits, and with his arms open wide
  s += `<g data-tap="dadNews7" data-px="${P.dad[0]}" data-py="430">` + at(P.dad, armchair('back') + `<g class="sitNews7">${fatherChairNews7(false)}</g><g class="wideNews7">${fatherChairNews7(true)}</g>` + armchair('front')) + '</g>';
  // the prince, just stepped in, in his cape
  s += `<g data-tap="princeNews7" data-px="${P.prince[0]}" data-py="430">${shade(P.prince, 60)}<g class="bobNews7">${at(P.prince, person(PRINCE, { arms: { L: 'down', R: 'wave' }, face: { eyes: 'open', look: 1, mouth: 'talk' } }))}</g></g>`;
  // Boots at his heel, on the doormat, wiping his boots like a gentleman
  const [bx, by] = P.boots;
  s += pth(`M${bx - 74} ${by - 6} L${bx + 70} ${by - 6} L${bx + 82} ${by + 16} L${bx - 86} ${by + 16}Z`, '#b08a4e', 2.2, SEPIA);
  for (let i = -8; i <= 8; i++) s += ln(bx + i * 9, by - 5, bx + i * 10, by + 15, '#8a6a34', 1.2);
  s += `<g data-tap="wipeNews7" data-px="${bx}" data-py="${by - 160}">${rct(bx - 72, by - 146, 118, 160, 'transparent', 0, 'none')}<g class="wipesNews7">${at(P.boots, bootsUp('stand', { eyes: 'upRight' }))}</g></g>`;
  return s;
}
function tapDadNews7(c) {
  c.once(c.el, 'openNews7', 2600);
  c.pop(P_News7.dad[0], 420, 'my boy!', 44, 250);
  c.sparks(P_News7.dad[0], 470, 12, ['#f3d34a', '#fff3c0', '#e88f7e'], 150);
}
function tapPrinceNews7(c) {
  c.once(c.el, 'tellNews7', 1300);
  c.pop(P_News7.prince[0] + 20, 418, 'I have news!', 40, 150);
}
function tapBrosNews7(c) {
  c.once(c.el, 'cheerNews7', 1500);
  c.pop(588, 414, 'hooray!', 36, 100);
  c.pop(930, 414, 'hooray!', 36, 450);
}
function tapWipeNews7(c) {
  c.once(c.el, 'wipingNews7', 1900);
  c.pop(P_News7.boots[0] - 40, 612, 'wipe', 32, 100);
  c.pop(P_News7.boots[0] + 40, 596, 'wipe', 32, 700);
}

/* ---------- beside page 5: banking a fire ---------- */
// One lump of glowing ember, a knobbly bit of burnt wood, r across.
function emberNews7(x, y, r, dim) {
  const a = Math.round(x * 7 + y * 13) % 360, c = dim ? ['#b03a22', '#d8602e'] : ['#e0502a', '#ffb03a'];
  return g(`translate(${f(x)},${f(y)}) rotate(${a}) scale(${f(r / 10)})`,
    pth('M-11 -4 L-4 -11 L6 -9 L12 -1 L7 9 L-5 10 L-11 4Z', c[0], 1.8, '#4a1a10') + pth('M-6 -3 L-1 -7 L5 -4 L4 3 L-4 4Z', c[1], 0, 'none') + pth('M-11 -4 L-6 -3 M6 -9 L5 -4 M7 9 L4 3', 'none', 1.2, '#4a1a10'));
}
// Beside page 5: how a fire keeps all night. Evening: the glowing embers
// are raked together and covered over with ash. Night: the mound cut in
// half, the ash keeping most of the air out and the heat in, so the embers
// burn very slowly. Morning: the ash raked off, dry twigs, and a blow.
function vNews7() {
  let s = vigSheet('How a Fire Keeps All Night', 705, 30);
  const xs = [116, 300, 484], gy = 330;
  // the glow stops at the hearthstone
  s += `<clipPath id="glowNews7"><rect x="30" y="150" width="540" height="${gy - 150}"/></clipPath>`;
  const glow = (x, y, r) => `<g clip-path="url(#glowNews7)">${circ(x, y, r, 'url(#glowWarm)', 0, 'none')}</g>`;
  xs.forEach((x, i) => {
    // three little hearths: dusk, dark, and dawn through the chimney arch
    s += pth(`M${x - 80} ${gy} L${x - 80} 186 Q${x} 126 ${x + 80} 186 L${x + 80} ${gy}Z`, ['#4a2e22', '#1e1626', '#5a4030'][i], 2.4, SEPIA);
    s += rct(x - 86, gy, 172, 14, '#cfc1a2', 2, SEPIA);
  });
  // evening: embers, half covered, and the shovel tipping the ash on
  let x = xs[0];
  s += glow(x, gy - 16, 62);
  for (const [dx, dy, r] of [[-38, 10, 10], [-18, 11, 11], [4, 10, 10], [24, 11, 11], [42, 9, 9], [-28, 26, 10], [-6, 27, 11], [16, 26, 10], [6, 41, 9]]) s += emberNews7(x + dx, gy - dy, r);
  s += pth(`M${x + 2} ${gy - 1} C${x + 4} ${gy - 40} ${x + 22} ${gy - 58} ${x + 34} ${gy - 48} C${x + 52} ${gy - 34} ${x + 58} ${gy - 16} ${x + 62} ${gy - 1}Z`, '#b9b2a8', 2, SEPIA);
  for (const [dx, dy] of [[24, 62], [34, 72], [28, 80], [40, 64], [38, 84]]) s += circ(x + dx, gy - dy, 2.6, '#cfc8bc', .8, SEPIA);
  s += pth(`M${x + 76} ${gy - 118} L${x + 50} ${gy - 98}`, 'none', 8, INK) + pth(`M${x + 76} ${gy - 118} L${x + 50} ${gy - 98}`, 'none', 4.6, '#8a6038');
  s += pth(`M${x + 58} ${gy - 106} L${x + 46} ${gy - 88} L${x + 22} ${gy - 82} L${x + 38} ${gy - 108}Z`, '#6d777e', 2, INK) + pth(`M${x + 52} ${gy - 101} Q${x + 36} ${gy - 112} ${x + 26} ${gy - 84}Z`, '#b9b2a8', 1.4, SEPIA);
  // night: the mound, cut in half, the embers glowing inside it
  x = xs[1];
  s += pth(`M${x - 66} ${gy - 1} C${x - 54} ${gy - 60} ${x - 24} ${gy - 80} ${x} ${gy - 80} C${x + 24} ${gy - 80} ${x + 54} ${gy - 60} ${x + 66} ${gy - 1}Z`, '#b9b2a8', 2.4, SEPIA);
  s += pth(`M${x - 40} ${gy - 1} C${x - 34} ${gy - 36} ${x - 14} ${gy - 48} ${x} ${gy - 48} C${x + 14} ${gy - 48} ${x + 34} ${gy - 36} ${x + 40} ${gy - 1}Z`, '#7a2a1a', 1.6, SEPIA) + glow(x, gy - 18, 40);
  for (const [dx, dy, r] of [[-26, 10, 9], [-8, 10, 9], [10, 10, 9], [27, 9, 8], [-14, 25, 9], [4, 26, 9], [19, 23, 7], [-3, 39, 7]]) s += emberNews7(x + dx, gy - dy, r, true);
  // the air, turned away by the ash; the moon up the chimney
  for (const k of [-1, 1]) s += pth(`M${x + k * 74} ${gy - 82} Q${x + k * 50} ${gy - 80} ${x + k * 48} ${gy - 66} Q${x + k * 52} ${gy - 92} ${x + k * 66} ${gy - 104}`, 'none', 3, '#a8d0ea') + pth(`M${x + k * 58} ${gy - 102} L${x + k * 67} ${gy - 105} L${x + k * 66} ${gy - 95}`, 'none', 3, '#a8d0ea');
  s += circ(x, 182, 12, '#fbf4d8', 1.4, '#c9b46a');
  // morning: the ash raked aside, the embers still red, dry twigs, a flame
  x = xs[2];
  s += glow(x, gy - 40, 74);
  for (const k of [-1, 1]) s += pth(`M${x + k * 30} ${gy - 1} Q${x + k * 48} ${gy - 34} ${x + k * 72} ${gy - 1}Z`, '#b9b2a8', 2, SEPIA);
  for (const [dx, dy, r] of [[-22, 9, 9], [-4, 10, 10], [15, 9, 9], [-10, 24, 8], [7, 24, 8]]) s += emberNews7(x + dx, gy - dy, r);
  s += pth(`M${x - 4} ${gy - 34} C${x - 34} ${gy - 66} ${x - 6} ${gy - 90} ${x + 2} ${gy - 122} C${x + 8} ${gy - 92} ${x + 34} ${gy - 66} ${x + 8} ${gy - 34}Z`, '#f08a2a', 1.8, '#b5441a') + pth(`M${x - 2} ${gy - 34} C${x - 16} ${gy - 54} ${x - 2} ${gy - 66} ${x + 2} ${gy - 86} C${x + 6} ${gy - 66} ${x + 18} ${gy - 54} ${x + 6} ${gy - 34}Z`, '#ffd24a', 0, 'none');
  for (const [a, b, c, d] of [[-42, 22, 34, 44], [-34, 46, 42, 24], [-22, 58, 26, 20]]) s += ln(x + a, gy - b, x + c, gy - d, INK, 6) + ln(x + a, gy - b, x + c, gy - d, '#8a6038', 3.4);
  // the names of the three, and what happens in each
  [['evening', 'cover them', 'with ash'], ['all night', 'hardly any', 'air gets in'], ['morning', 'uncover, add', 'dry twigs']].forEach((t, i) => {
    s += note(xs[i], 114, t[0], 28, 'middle') + note(xs[i], 372, t[1], 24, 'middle') + note(xs[i], 398, t[2], 24, 'middle');
  });
  s += note(300, 442, 'Under ash, embers burn so slowly', 25, 'middle') + note(300, 469, 'that they last until morning.', 25, 'middle');
  return s;
}
const ROBIN_News7 = [640, 98, 1, true];
const TAPS_News7 = { clock12: tapClock12, fire12: tapFire12, dadNews7: tapDadNews7, princeNews7: tapPrinceNews7, brosNews7: tapBrosNews7, wipeNews7: tapWipeNews7 };
const NOTE_News7 = 'The father’s room from Part One, page 3, and Part Three, page 12, on an autumn afternoon, with the cuckoo clock, the farm through the leaded window and the kettle on the fire. The front door stands open on a red tree and the lane, and leaves have blown in. The prince has just stepped in, in his crimson cape, waving. His old father, in his nightcap and long white beard, looks up from his armchair under the patchwork, and behind him stand both brothers, grinning. Boots is on the doormat, being very good about his boots. The robin sits on the curtain rail. Tap the clock: “cuckoo!”. Tap the father: he opens his arms, “my boy!”. Tap the prince: “I have news!”. Tap the brothers: “hooray!”. Tap Boots: he wipes his boots, “wipe”, “wipe”. Tap the fire: it roars. Beside it, how a fire keeps all night, in three hearths: “evening: cover them with ash”, “all night: hardly any air gets in” and “morning: uncover, add dry twigs”. Under it: “Under ash, embers burn so slowly that they last until morning.”';

/* ---------- page 6 ---------- */

// The father's hand reaching out to a cat sitting on the arm of his chair,
// and his other hand forward on his knee.
EXTRA_POSES.scratchBestOne7 = () => [[86, -224], [102, -300]];
EXTRA_POSES.kneeBestOne7 = () => [[-74, -172], [-62, -142]];

// The prince down on one knee, side on, facing right (Part Seven's
// princeKneel7, with his arms put where they are asked for). o.far, o.near:
// [elbow, hand] of each arm; o.cape: his crimson cape and gold trim, or, at
// home, plain shirtsleeves; o.held: something in his near hand, drawn with
// the hand at (0, 0). In PRINCE's own units, his knees on y = 0.
function kneelBestOne7(o) {
  const sp = PRINCE, arm = ([e, h], sh) => limb(`M${pt(sh)} L${pt(e)} L${pt(h)}`, 11, sp.shirt) + circ(h[0], h[1], 7.4, sp.skin, 2.2);
  let s = '';
  if (o.cape) s += pth('M-14 -128 C-40 -110 -60 -60 -74 -4 Q-40 4 -10 -6 Q-8 -60 6 -124Z', '#a3243a', 2.4) + pth('M-60 -10 Q-38 -2 -14 -8', 'none', 3, GOLD) + pth('M-22 -104 Q-42 -60 -46 -10', 'none', 1.4, '#7a1a2a');
  s += arm(o.far, [12, -120]);
  s += limb('M-8 -10 L-56 -8', 15, sp.socks) + ell(-64, -8, 12, 7, sp.shoes, 2.5);
  s += limb('M-4 -62 L-8 -12', 19, sp.pants) + circ(-8, -11, 9.5, sp.pants, 2.5);
  s += pth('M-18 -58 L-20 -124 Q2 -134 22 -124 L20 -58 Q0 -52 -18 -58Z', sp.vest, 2.5);
  s += pth('M-6 -128 L2 -110 L10 -128Z', sp.shirt, 1.8);
  for (let i = 0; i < 3; i++) s += circ(2, -104 + i * 14, 2.4, GOLD, 1);
  s += rct(-20, -66, 41, 8, o.cape ? GOLD : '#5a3a22', 1.4) + rct(-2, -68, 8, 11, GOLD, 1, INK, { rx: 2 });
  if (o.cape) s += pth('M-24 -114 Q-26 -130 -8 -130 L12 -130 Q28 -130 26 -114 L16 -118 Q2 -112 -14 -118Z', '#a3243a', 2) + circ(-9, -121, 4, GOLD, 1.3) + circ(13, -121, 4, GOLD, 1.3) + pth('M-9 -121 Q2 -108 13 -121', 'none', 1.8, GOLD);
  s += limb('M6 -62 L52 -64', 19, sp.pants) + circ(52, -64, 9.5, sp.pants, 2.5);
  s += limb('M52 -64 L56 -8', 15, sp.socks) + ell(64, -5, 12, 7, sp.shoes, 2.5);
  if (o.held) s += g(`translate(${pt(o.near[1]).replace(' ', ',')})`, o.held);
  s += arm(o.near, [-8, -116]);
  return s + g(`rotate(${o.tilt || 0} 4 -138)`, head(sp, 4, -156, sp.headR, o.face));
}

// Boots sitting up on the arm of the chair, the seat of him at (0, 0), his
// boots dangling. Two of him: overcome, a paw in his eye ("something in my
// eye"), and with a corner of the patchwork at his nose. His body comes
// first; the heads and paws are separate, for the tap.
function bootsBodyBestOne7() {
  const b = bootsCat('sit', { boots: false });
  return b.slice(0, b.indexOf('<g class="chead">'));
}
function bootsSadBestOne7() {
  // leaning into the hand, one eye shut, and a tear he pretends not to have
  let s = g('rotate(-7 0 -56)', g('scale(-1,1)', catHead(0, -74, 22, 'wink')) + pth('M-10 -67 q5 8 0 11 q-5 -3 0 -11Z', '#bfe0f2', 1.1, '#4a7a9a'));
  // the paw rubbing the other eye
  return s + `<g class="rubBestOne7">${catArm([14, -48], [33, -50], [10, -74])}</g>`;
}
function patchCornerBestOne7() {
  // a corner of the patchwork, pulled up from the father's lap to his nose
  const d = 'M-120 70 C-86 46 -52 12 -20 -46 Q-12 -76 2 -72 Q18 -68 18 -50 C6 -18 -28 40 -60 84Z';
  let p = '';
  const cols = ['#4f7d3a', '#c9962e', '#2b4a8b', '#e8d6b0', '#b5612a', '#9e2b2f'];
  for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++) p += rct(-20 + j * 26, -30 + i * 30, 26, 30, cols[(i * 2 + j) % 6], 1, SEPIA);
  return `<clipPath id="cornerBestOne7"><path d="${d}"/></clipPath><g clip-path="url(#cornerBestOne7)">${g('rotate(38 -30 -40) translate(-10,-20)', p)}</g>` + pth(d, 'none', 2.4, SEPIA);
}
function bootsHonkBestOne7() {
  return g('rotate(-4 0 -56)', catHead(0, -74, 22, 'closed')) + patchCornerBestOne7() + catArm([-14, -48], [-28, -44], [-13, -56]) + catArm([14, -48], [28, -44], [13, -54]);
}

const CHAIR_BestOne7 = { x: 556, y: 778, k: 1.42 };

// Page 6: "I gave your brothers a mill and a farm," said the old farmer, "but
// I gave you only a cat." "You gave me the best one of all," said the
// prince. The same room, closer, in the last of the light.
function pBestOne7() {
  const C = CHAIR_BestOne7, Z = 1.56;
  // the room, from nearer: the window, the mantel and the fire, with the
  // things that can be tapped on page 5 made plain
  let room = autumnRoomNews7().replace(/winNews7/g, 'winBestOne7').replace(/ data-tap="[^"]*"/g, '').replace(/url\(#skyDay\)/g, 'url(#skyGold)');
  room = g(`translate(${-404 * Z},${-252 * Z}) scale(${Z})`, room);
  // the fire is its own tap
  let s = room;
  // the light: warm by the fire, dusk in the corners
  s += `<radialGradient id="duskBestOne7" gradientUnits="userSpaceOnUse" cx="690" cy="500" r="760"><stop offset="0" stop-color="#4a1c10" stop-opacity="0"/><stop offset=".5" stop-color="#4a1c10" stop-opacity=".16"/><stop offset="1" stop-color="#2a1020" stop-opacity=".62"/></radialGradient>` + rct(-10, -10, 1220, 820, 'url(#duskBestOne7)', 0, 'none');
  s += circ(985, 580, 330, 'url(#glowWarm)', 0, 'none', { opacity: .42 });
  s += `<g data-tap="fireBestOne7" data-px="985" data-py="400">${rct(850, 300, 300, 330, 'transparent', 0, 'none')}<g class="glowBestOne7">${circ(985, 540, 230, 'url(#glowWarm)', 0, 'none')}</g></g>`;
  // the father in his chair, one hand forward to his son; Boots on the arm
  // of the chair, and the father's other hand on his head
  const dad = Object.assign({}, FATHER3, { more: (cx, cy, r) => fatherBeard(cx, cy, r, 5.5) });
  let chair = armchair('back');
  chair += seated(dad, { arms: { L: 'kneeBestOne7', R: 'scratchBestOne7' }, noFore: 'R', tilt: -5, face: old7({ eyes: 'open', look: -1, lookDown: true, mouth: 'talk' }) }, 118);
  chair += kneeBlanket().replace(/p12rug/g, 'rugBestOne7') + armchair('front');
  const [, hand] = EXTRA_POSES.scratchBestOne7();
  const w = FATHER3.H * .06;
  // his forearm goes up behind Boots, and only the hand comes over his head
  const fore = limb(`M86 -224 L${hand[0]} ${hand[1]}`, w, FATHER3.shirt), palm = g(`translate(${hand[0]},${hand[1]}) rotate(14)`, pth('M-10 4 C-12 -8 0 -13 12 -11 Q24 -9 24 -3 Q22 3 12 3 Q2 10 -10 4Z', FATHER3.skin, 2.2) + pth('M10 -4 L22 -4 M8 0 L18 1', 'none', 1.3, 'rgba(90,50,30,.6)'));
  const boots = g('translate(118,-192) scale(1.2)', bootsBodyBestOne7() + sitBootsBestOne7() + `<g class="sadBestOne7">${bootsSadBestOne7()}</g><g class="honkBestOne7">${bootsHonkBestOne7()}</g>`);
  s += `<g data-tap="handBestOne7" data-hint="no" data-px="640" data-py="320">${g(`translate(${C.x},${C.y}) scale(${C.k})`, chair + fore)}</g>`;
  s += `<g data-tap="bootsBestOne7" data-px="${f(C.x + 118 * C.k)}" data-py="330"><g class="shakeBestOne7">${g(`translate(${C.x},${C.y}) scale(${C.k})`, ell(126, -250, 60, 72, 'transparent', 0, 'none') + boots)}</g></g>`;
  s += `<g data-tap="handBestOne7" data-px="640" data-py="320">${g(`translate(${C.x},${C.y}) scale(${C.k})`, circ(96, -280, 32, 'transparent', 0, 'none') + `<g class="petBestOne7">${palm}</g>`)}</g>`;
  // the prince on one knee, his hand on his father's knee
  const P = [342, 792, 1.42];
  s += ell(350, 792, 120, 9, 'rgba(40,15,10,.3)', 0, 'none');
  s += g(`translate(${P[0]},${P[1]}) scale(${P[2]})`, kneelBestOne7({ cape: true, tilt: -9, far: [[44, -112], [82, -140]], near: [[4, -86], [38, -80]], face: { eyes: 'open', look: 1, mouth: 'talk' } }));
  // the father's hand, over his
  s += g(`translate(${C.x},${C.y}) scale(${C.k})`, limb('M-74 -172 L-66 -142', w, FATHER3.shirt) + ell(-66, -140, 13, 10, FATHER3.skin, 2.2) + pth('M-74 -137 l-1 5 M-67 -135 l0 5 M-60 -136 l1 5', 'none', 1.3, 'rgba(90,50,30,.6)'));
  return s;
}
function sitBootsBestOne7() { return g('translate(0,2)', sitBoot(-1) + sitBoot(1)); }
function tapBootsBestOne7(c) {
  c.once(c.el, 'honkingBestOne7', 2100);
  c.pop(790, 330, 'HONK!', 62, 450);
}
function tapHandBestOne7(c) {
  // (the father himself can be tapped too: it is his hand that moves)
  c.once(c.pg.querySelector('.petBestOne7').parentNode, 'pettingBestOne7', 1900);
  c.pop(780, 372, 'purrrr…', 44, 300);
}
function tapFireBestOne7(c) {
  c.once(c.el, 'warmBestOne7', 1500);
  c.sparks(985, 560, 18, ['#ffd24a', '#f08a2a', '#fff2b0'], 240, .8);
}

/* ---------- beside page 6: a purr ---------- */
// Beside page 6: how a cat purrs. A cat from the front, and inside him the
// windpipe with the voice box at the top and the lungs at the bottom. The
// voice box flutters about 25 times a second, on the breath in and on the
// breath out alike, so the purr hardly stops.
function vBestOne7() {
  let s = vigSheet('How a Cat Purrs', 706, 30);
  const cx = 170, gy = 392, k = 2.55;
  let cat = bootsCat('sit', { eyes: 'closed' });
  s += ell(cx, gy + 2, 104, 12, 'rgba(60,35,15,.2)', 0, 'none') + g(`translate(${cx},${gy}) scale(${k})`, cat);
  // his chest, as if we could see in
  s += pth(`M${cx - 46} 262 Q${cx} 240 ${cx + 46} 262 Q${cx + 58} 320 ${cx + 40} 362 Q${cx} 378 ${cx - 40} 362 Q${cx - 58} 320 ${cx - 46} 262Z`, '#fbf0dc', 2, SEPIA, { 'stroke-dasharray': '6 5' });
  for (const q of [-1, 1]) s += pth(`M${cx + q * 6} 306 C${cx + q * 10} 290 ${cx + q * 30} 288 ${cx + q * 36} 312 C${cx + q * 42} 336 ${cx + q * 36} 354 ${cx + q * 22} 354 C${cx + q * 8} 352 ${cx + q * 4} 330 ${cx + q * 6} 306Z`, '#e9a0a0', 2, SEPIA);
  s += pth(`M${cx} 262 L${cx} 300 M${cx} 298 L${cx - 14} 316 M${cx} 298 L${cx + 14} 316`, 'none', 11, SEPIA) + pth(`M${cx} 262 L${cx} 300 M${cx} 298 L${cx - 14} 316 M${cx} 298 L${cx + 14} 316`, 'none', 7, '#cfe2ee');
  // the voice box, with the flutter round it
  s += rct(cx - 14, 246, 28, 22, '#c9484a', 2.2, SEPIA, { rx: 6 }) + ln(cx, 249, cx, 265, '#fbf0dc', 3);
  for (const q of [-1, 1]) for (const d of [22, 31]) s += pth(`M${cx + q * d} ${257 - d * .4} Q${cx + q * (d + 7)} 257 ${cx + q * d} ${257 + d * .4}`, 'none', 2.6, '#9e2b2f');
  // the names
  const lab = (x1, y1, x2, y2) => ln(x1, y1, x2, y2, SEPIA, 1.4) + circ(x1, y1, 3, SEPIA, 0, 'none');
  s += lab(cx + 10, 256, 306, 146) + note(312, 134, 'the voice box flutters', 24) + note(312, 162, 'about 25 times a second', 24);
  s += lab(cx + 28, 344, 322, 372) + note(328, 380, 'the lungs', 24);
  // the breath in, and the breath out: the flutter goes on through both
  const wave = (x0, n) => { let d = `M${x0} 262`; for (let i = 0; i < n; i++) d += ` q5 ${i % 2 ? 30 : -30} 10 0`; return pth(d, 'none', 3, '#9e2b2f'); };
  s += wave(316, 10) + wave(436, 10);
  s += note(364, 220, 'breath in', 24, 'middle') + note(486, 220, 'breath out', 24, 'middle');
  s += arrow7(406, 306, 322, 306, '#2d5a87', 3) + arrow7(446, 306, 530, 306, '#2d5a87', 3);
  s += note(300, 440, 'He purrs breathing in and breathing out,', 24, 'middle') + note(300, 467, 'so the purr goes on and on.', 24, 'middle');
  return s;
}
const ROBIN_BestOne7 = [1062, 245, 1.2, true];
const TAPS_BestOne7 = { bootsBestOne7: tapBootsBestOne7, handBestOne7: tapHandBestOne7, fireBestOne7: tapFireBestOne7 };
const NOTE_BestOne7 = 'The same room a moment later, closer to, in the last of the light. The prince is down on one knee by the armchair, his hand in his father’s on the patchwork. On the arm of the chair, against the glow of the fire, sits Boots, with the father’s other hand on his head. Boots is overcome: he rubs one eye with his paw as if there were something in it, and there is a tear under the other. The robin is on the mantel. Tap Boots: he blows his nose on the father’s blanket, “HONK!”. Tap the father, or his hand: a scratch on the head, “purrrr…”. Tap the fire: it flares up, with sparks. Beside it, how a cat purrs: a cat with his windpipe and lungs showing, “the voice box flutters about 25 times a second”, with the same flutter on the “breath in” and the “breath out”. Under it: “He purrs breathing in and breathing out, so the purr goes on and on.”';
