/* =====================================================================
   PAGE 8: “Just like our turnip robbers!”
   - the king from behind, and the prince from behind
   - the thought picture: the two turnip robbers
   - the page; the bump that puts everybody in the wrong seat; leaning in
   - beside the words: why a coach sways
   ===================================================================== */

/* ---------- the three of them, from in front and from behind ---------- */

// The king from behind, sitting, without his crown: his cape of ermine, his
// white hair, and his face just turned far enough to the right to see how
// pleased he is. Measured as kingSeated is: his head at (0,-206).
function kingBackV8() {
  const sp = KING, R = '#9e2b2f', E = '#fbf6ea', r = sp.headR, X = u => f(u * r), Y = v => f(-206 + v * r);
  // the skirts of his robe and his shoes, which the seat hides until he flies
  let s = ell(-22, -3, 16, 8, sp.shoes, 2) + ell(22, -3, 16, 8, sp.shoes, 2);
  s += pth('M-46 -60 C-56 -40 -62 -24 -66 -8 Q0 2 66 -8 C62 -24 56 -40 46 -60Z', R, 2.5) + pth('M-66 -8 Q0 2 66 -8 L64 -22 Q0 -12 -64 -22Z', E, 1.8) + ermineSpots(-60, -20, 120, 12, 10, 1);
  // his arms, resting, and his robe
  for (const k of [-1, 1]) s += limb(`M${k * 42} -160 L${k * 58} -118 L${k * 50} -78`, 19, R);
  s += pth('M-46 -60 C-54 -100 -52 -150 -42 -170 L42 -170 C52 -150 54 -100 46 -60', R, 2.5) + pth('M0 -128 L0 -40 M-24 -126 Q-30 -90 -28 -40 M24 -126 Q30 -90 28 -40', 'none', 1.6, 'rgba(60,10,10,.45)');
  s += pth('M-56 -142 Q-59 -182 -28 -188 L28 -188 Q59 -182 56 -142 Q28 -124 0 -128 Q-28 -124 -56 -142Z', E, 2.2) + ermineSpots(-46, -178, 92, 42, 6, 3);
  // his face, turned away from us: a cheek, an eye, and the tip of his nose
  s += pth(`M${X(.3)} ${Y(-.9)} C${X(.84)} ${Y(-.72)} ${X(1)} ${Y(-.36)} ${X(1)} ${Y(-.04)} Q${X(1.26)} ${Y(.12)} ${X(1.19)} ${Y(.25)} Q${X(1.12)} ${Y(.34)} ${X(1)} ${Y(.3)} C${X(1)} ${Y(.6)} ${X(.9)} ${Y(.8)} ${X(.6)} ${Y(.9)} L0 ${Y(.8)} L0 ${Y(-.8)}Z`, sp.skin, 2.5);
  s += circ(f(.6 * r), Y(.3), r * .17, '#e88f7e', 0, 'none', { opacity: .5 });
  s += versionsV0('kbackV8', {
    glad: ell(X(.76), Y(.0), r * .13, r * .16, '#fff', 1.4) + ell(X(.82), Y(.0), r * .075, r * .11, INK, 0, 'none') + pth(`M${X(.58)} ${Y(-.34)} Q${X(.76)} ${Y(-.48)} ${X(.92)} ${Y(-.32)}`, 'none', 1.9),
    laugh: pth(`M${X(.62)} ${Y(.04)} Q${X(.76)} ${Y(-.14)} ${X(.9)} ${Y(.04)}`, 'none', 2.2) + pth(`M${X(.58)} ${Y(-.34)} Q${X(.76)} ${Y(-.48)} ${X(.92)} ${Y(-.32)}`, 'none', 1.9)
  });
  // his beard, hanging down in front of him on the far side, his moustache
  // over it, and the corner of a wide smile
  s += pth(`M${X(1)} ${Y(.42)} C${X(1.16)} ${Y(1)} ${X(1.06)} ${Y(1.5)} ${X(.74)} ${Y(1.9)} Q${X(.66)} ${Y(1.66)} ${X(.5)} ${Y(1.84)} C${X(.3)} ${Y(1.5)} ${X(.2)} ${Y(1)} ${X(.26)} ${Y(.4)} L${X(.44)} ${Y(.3)} Q${X(.66)} ${Y(.72)} ${X(1)} ${Y(.42)}Z`, sp.hair, 2.5) + pth(`M${X(.84)} ${Y(.8)} q${f(r * .06)} ${f(r * .4)} ${f(-r * .08)} ${f(r * .74)} M${X(.56)} ${Y(.86)} q${f(r * .04)} ${f(r * .4)} ${f(-r * .02)} ${f(r * .6)}`, 'none', 1.2, 'rgba(120,110,95,.6)');
  s += pth(`M${X(.7)} ${Y(.56)} Q${X(.84)} ${Y(.62)} ${X(.94)} ${Y(.48)}`, 'none', 2.2, '#7a2a24') + pth(`M${X(1.06)} ${Y(.36)} C${X(.86)} ${Y(.3)} ${X(.7)} ${Y(.38)} ${X(.6)} ${Y(.58)}`, 'none', r * .13, sp.hair);
  // the back of his white hair, and his ear
  s += pth(`M${X(.42)} ${Y(-1)} C${X(.68)} ${Y(-.7)} ${X(.52)} ${Y(-.3)} ${X(.46)} ${Y(.02)} C${X(.34)} ${Y(.16)} ${X(.34)} ${Y(.5)} ${X(.4)} ${Y(.72)} L${X(.2)} ${Y(1.02)} L${X(.02)} ${Y(.84)} L${X(-.2)} ${Y(1.1)} L${X(-.42)} ${Y(.86)} L${X(-.64)} ${Y(1)} L${X(-.8)} ${Y(.7)} C${X(-1.2)} ${Y(.3)} ${X(-1.18)} ${Y(-.96)} ${X(-.5)} ${Y(-1.06)} Q0 ${Y(-1.16)} ${X(.42)} ${Y(-1)}Z`, sp.hair, 2.5);
  s += pth(`M${X(-.72)} ${Y(-.3)} q${f(-r * .02)} ${f(r * .5)} ${f(r * .2)} ${f(r * .9)} M${X(-.32)} ${Y(-.4)} q${f(-r * .04)} ${f(r * .6)} ${f(r * .1)} ${f(r * 1.1)} M${X(.1)} ${Y(-.4)} q${f(-r * .06)} ${f(r * .5)} ${f(-r * .02)} ${f(r * .9)}`, 'none', 1.3, 'rgba(120,110,95,.6)');
  return s + ell(X(.36), Y(.16), r * .15, r * .21, sp.skin, 2) + pth(`M${X(.33)} ${Y(.08)} q${f(r * .1)} ${f(r * .06)} ${f(r * .03)} ${f(r * .18)}`, 'none', 1.3, 'rgba(120,60,30,.7)');
}
// His crown by itself, worn by a head of radius r at (0,0).
const crownV8 = r => courtHat({ hat: 'crown' }, 0, 0, r);
// The king from in front, his crown gone: he lands with his arms out.
const KING_BARE_V8 = Object.assign({}, KING, { hat: '' });
function kingFrontV8() {
  const face = f1 => head(KING_BARE_V8, 0, -206, KING.headR, f1);
  let s = kingLapV2() + kingBodyV2() + versionsV0('kfrontV8', {
    wow: face({ eyes: 'wide', brows: 'shock', mouth: 'O' }), up: face({ eyes: 'up', brows: 'puzzled', mouth: 'puzzled' })
  });
  // one hand up, feeling for his crown
  return s + kingArmV2([-40, -164], [-66, -132], [-56, -104]) + kingArmV2([40, -164], [68, -190], [26, -232]);
}
// A finger up in the air, high, on the left: he has just thought of something.
EXTRA_POSES.eurekaV8 = ({ sx, sy, side, H }) => [[sx + side * H * .13, sy + H * .09], [sx + side * H * .15, sy - H * .09]];
EXTRA_POSES.whisperV8 = ({ sx, sy, side, H, r, headCY }) => [[sx + side * H * .13, sy + H * .07], [side * r * .98, headCY + r * .78]];
// The prince from in front: his legs, and the rest of him, which can lean.
// whisper: instead, his other hand is up beside his mouth.
function princeUpV8(face, whisper) {
  const [e, h] = armAt(PRINCE, 'eurekaV8', -1), lift = -92 - (-PRINCE.H + PRINCE.headR * 2.07 + PRINCE.H * (.03 + PRINCE.torso));
  const s = seated(PRINCE, { arms: whisper ? { L: 'hold', R: 'whisperV8' } : { L: 'eurekaV8', R: 'hold' }, face }, 92), cut = s.indexOf('<clipPath');
  const hand = whisper ? '' : g(`translate(${f(h[0])},${f(h[1] + lift + 2)}) rotate(6) scale(-1.16,1.16)`, p5CountHand(1, PRINCE.skin));
  return [s.slice(0, cut), pth('M-34 -186 C-50 -162 -56 -124 -55 -89 L55 -89 C56 -124 50 -162 34 -186Z', '#a3243a', 2.5) + s.slice(cut) + hand];
}
// The princess from in front. Her face has several versions.
function princessFrontV8() {
  const H = PRINCESS, body = royalSeated(H, { arms: 'lap', face: { eyes: 'open', mouth: 'smile' } }), usual = head(H, 0, -202, H.headR, { eyes: 'open', mouth: 'smile' });
  const face = e => head(H, 0, -202, H.headR, e);
  return longHair4(H, -202) + body.replace(usual, () => versionsV0('pfrontV8', {
    glad: face({ eyes: 'open', look: -1, brows: 'normal', mouth: 'grin' }), whee: face({ eyes: 'closed', brows: 'shock', mouth: 'talk' }), up: face({ eyes: 'up', brows: 'puzzled', mouth: 'small' })
  }));
}

/* ---------- the thought picture ---------- */

// A turnip, as Part Four draws them: purple shoulders, white below.
const TURNIP_V8 = ['#9c4f92', '#f8f2e4'], LEAF_V8 = ['#4f8a3c', '#62a046', '#78b254', '#57923f', '#6ca84c'];
// A turnip pulled out of the ground. Its crown at 0,0, its root hanging down
// about 50; o.limp: the leaves flop over to the sides, as when it is carried.
function turnipV8(o = {}) {
  let s = '';
  for (const [a, k, c] of o.limp ? [[-96, .8, 3], [88, .86, 0], [-58, .9, 1], [52, .92, 2], [-14, .8, 4]] : [[-44, .84, 3], [42, .86, 0], [-20, 1, 1], [20, .98, 2], [0, 1.06, 4]]) s += g(`rotate(${a}) scale(${f(k * (o.leaf || 1))})`, turnipLeafV8(LEAF_V8[c]));
  s += pth('M0 -1 C16 -3 26 8 23 22 C20 34 8 38 3 46 C1 51 -2 56 -4 60 C-3 52 -3 49 -5 45 C-10 37 -21 34 -23 21 C-25 8 -16 -3 0 -1Z', TURNIP_V8[1], 2.4);
  s += pth('M0 -1 C16 -3 26 8 23.6 20 C18 23 14 18 9 22 C4 25 0 19 -5 22 C-11 25 -16 19 -23.4 19 C-25 8 -16 -3 0 -1Z', TURNIP_V8[0], 0, 'none') + pth('M-15 6 C-12 2 -8 1 -4 1', 'none', 2.4, 'rgba(255,255,255,.6)', { 'stroke-linecap': 'round' });
  s += pth('M0 -1 C16 -3 26 8 23 22 C20 34 8 38 3 46 C1 51 -2 56 -4 60 C-3 52 -3 49 -5 45 C-10 37 -21 34 -23 21 C-25 8 -16 -3 0 -1Z', 'none', 2.4) + pth('M-8 34 q7 3 13 -1 M2 44 q-4 2 -6 0', 'none', 1.2, '#b9a98e');
  return s;
}
// One turnip leaf, its foot at 0,0, growing straight up, about 56 long.
function turnipLeafV8(col, rib = '#dfe8b8') {
  return pth('M-1.6 0 C-3 -8 -3 -14 -3 -18 C-8 -17 -11 -21 -9 -25 C-15 -27 -16 -35 -11 -38 C-13 -46 -6 -55 0 -58 C6 -55 13 -46 11 -38 C16 -35 15 -27 9 -25 C11 -21 8 -17 3 -18 C3 -14 3 -8 1.6 0Z', col, 1.8) + pth('M0 -2 C1 -20 0 -36 0 -50 M0 -28 l-6 -5 M0 -28 l6 -5 M0 -38 l-6 -5 M0 -38 l6 -5', 'none', 1.3, rib);
}

// The turnips in a robber's arms: [x, y, turn, size], from the middle of his
// chest.
const LOAD_V8 = [[-20, -20, -24, .84], [20, -20, 22, .84], [-38, 4, -52, .84], [38, 4, 50, .84], [0, -2, 4, .96]];
const loadV8 = list => list.map(([x, y, a, k]) => g(`translate(${x},${y}) rotate(${a}) scale(${k})`, turnipV8({ leaf: .55 }))).join('');
EXTRA_POSES.loadV8 = ({ sx, sy, side, H }) => [[sx + side * H * .09, sy + H * .15], [side * H * .09, sy + H * .2]];
// The two turnip robbers as the prince remembers them: at night in the turnip
// field, on tiptoe, their arms full. A round picture, radius 100, at (0,0).
function robbersV8() {
  const r = 100;
  let s = rct(-r, -r, 2 * r, 2 * r, '#3d5078', 0, 'none') + circ(58, -58, 15, '#f6e7a8', 1.8, SEPIA);
  for (const [x, y, w] of [[-70, -40, 2.4], [-8, -78, 2.2], [84, -14, 2], [22, -66, 1.8]]) s += circ(x, y, w, '#fff6cf', 0, 'none');
  s += pth(`M${-r} 58 Q0 44 ${r} 60 L${r} ${r} L${-r} ${r}Z`, '#4a5a38', 2, SEPIA);
  for (const x of [-84, 88]) s += g(`translate(${x},66) scale(.5)`, turnipV8());
  const one = (sp, x, y, k, cls, face, drop) => {
    const H = sp.H, chest = -H + sp.headR * 2.07 + H * .21;
    return `<g class="${cls}">${g(`translate(${x},${y}) scale(${k})`, person(sp, { face, arms: { L: 'loadV8', R: 'loadV8' }, between: g(`translate(0,${f(chest)}) scale(1)`, loadV8(LOAD_V8)) }))}</g>`;
  };
  s += one(ROBBER_TALL_BARE, -38, 192, .78, 'tallV8', { eyes: 'open', look: 1, brows: 'worried', mouth: 'flat' });
  s += one(ROBBER_SHORT_BARE, 42, 166, .9, 'shortV8', { eyes: 'open', look: -1, brows: 'worried', mouth: 'small' });
  return `<clipPath id="roundV8"><circle cx="0" cy="0" r="${r}"/></clipPath><g clip-path="url(#roundV8)">${s}<g class="rollV8" style="display:none">${g('scale(.5)', turnipV8())}</g></g>` + circ(0, 0, r, 'none', 7, '#fffaee') + circ(0, 0, r + 3.5, 'none', 3);
}

/* ---------- the page ---------- */

// The seats: the near one, where the king sits with his back to us, and the
// two on the far bench. x; the floor under each, y; and how big a king, a
// prince and a princess are there.
const SEATS_V8 = { near: { x: 232, y: 1150, k: 3.66 }, left: { x: 622, y: 892, k: 2.55 }, right: { x: 968, y: 892, k: 2.55 } };
const BUBBLE_V8 = { x: 452, y: 124 };

// The rear of the coach from inside: the padded wall, the back window with
// the road they have come along, and the bench the two of them share.
function rearV8() {
  const x = 662, y = 322, w = 120, h = 152;
  let v = `<linearGradient id="skyV8" gradientUnits="userSpaceOnUse" x1="0" y1="${y}" x2="0" y2="${y + 104}"><stop offset="0" stop-color="#3f447e"/><stop offset=".5" stop-color="#a06c92"/><stop offset=".82" stop-color="#ef9f68"/><stop offset="1" stop-color="#ffd08a"/></linearGradient>` + rct(x, y, w, h, 'url(#skyV8)', 0, 'none');
  v += p5Star(x + 24, y + 22, 5) + circ(x + 60, y + 100, 60, 'url(#glowWarm)', 0, 'none');
  v += pth(`M${x - 4} ${y + 98} Q${x + 30} ${y + 88} ${x + 64} ${y + 97} Q${x + 96} ${y + 90} ${x + w + 4} ${y + 96} L${x + w + 4} ${y + h + 4} L${x - 4} ${y + h + 4}Z`, '#5d4a52', 1.8, '#3c3040');
  v += `<g class="roadV8">${pth(`M${x + 57} ${y + 98} L${x + 63} ${y + 98} L${x + 104} ${y + h + 4} L${x + 14} ${y + h + 4}Z`, '#b08a64', 1.6, '#6e5236')}</g>` + [[20, 116, 5], [32, 106, 3.4], [88, 108, 3.6], [106, 120, 5.6]].map(([a, b, c]) => stump(x + a, y + b, c)).join('');
  let s = coachInside4() + coachWindow4(x, y, w, h, v, .42);
  s += velvetSeat4(430, 1060, 590, 458, 760);
  return g('translate(-290,-282) scale(1.5)', fineLines(s, .7)) + '<radialGradient id="darkV8" gradientUnits="userSpaceOnUse" cx="790" cy="190" r="860"><stop offset="0" stop-color="#1c1638" stop-opacity="0"/><stop offset=".35" stop-color="#1c1638" stop-opacity=".04"/><stop offset="1" stop-color="#1c1638" stop-opacity=".46"/></radialGradient>' + rct(-60, -60, 1320, 920, 'url(#darkV8)', 0, 'none');
}
// The back of the near seat, in front of the king: seen from behind.
function nearSeatV8() {
  const V = VELVET4;
  let s = pth('M-60 900 L-60 742 Q-60 712 -30 712 L462 712 Q496 712 496 746 L496 900Z', V.back, 3) + pth('M-60 728 L460 728 Q480 728 480 748 L480 900', 'none', 5, GOLD);
  for (let i = 0; i < 8; i++) s += circ(-10 + i * 62, 774, 6, GOLD, 1.6) + pth(`M${-34 + i * 62} 748 Q${-20 + i * 62} 768 ${-10 + i * 62} 774 Q${i * 62} 768 ${14 + i * 62} 748`, 'none', 2.4, V.dark);
  return s;
}
// Page 8: “Just like our turnip robbers!” said the prince. We are on the front
// seat now, just behind the king: his back, his ermine and his crown are big
// in front of us, and he looks across at the prince, who has just understood
// something: his eyes wide, his finger up. The princess is delighted. Over
// them, in a round thought, are the two turnip robbers with their arms full.
// Through the window behind is the road they have come along, in the last of
// the light. Tap the coach: a bump! Tap the prince: they all lean in to hear.
function p5Page8V8() {
  const S = SEATS_V8, B = BUBBLE_V8;
  let s = `<g class="coachV8">`;
  s += `<g data-tap="bumpV8" data-px="760" data-py="740">${rearV8()}</g>`;
  // the lamp
  s += circ(792, 96, 330, 'url(#glowWarm)', 0, 'none', { opacity: .55, 'pointer-events': 'none' }) + `<g transform="translate(792,-40)"><g class="lampV8">${g('translate(0,150) scale(1.1)', lampV2())}</g></g>`;
  // the far bench: first the three who land there after the bump...
  s += `<g class="kfrontV8" style="display:none">${g(`scale(${S.right.k})`, fineLines(kingFrontV8(), .72))}</g>`;
  s += `<g class="princessV8" transform="translate(${S.right.x},${S.right.y})"><g class="leanPV8">${g(`scale(${f(S.right.k * 1.1)})`, fineLines(princessFrontV8(), .68))}</g></g>`;
  const wide = princeUpV8({ eyes: 'wide', brows: 'shock', mouth: 'talk' }), low = princeUpV8({ eyes: 'open', look: -1, brows: 'shock', mouth: 'say' }, true), whee = princeUpV8({ eyes: 'closed', brows: 'shock', mouth: 'O' });
  s += `<g data-tap="listenV8" data-px="${S.left.x}" data-py="330"><g class="pfrontV8" transform="translate(${S.left.x},${S.left.y})">${g(`scale(${f(S.left.k * 1.14)})`, fineLines(wide[0], .66) + `<g class="leanV8">${versionsV0('princeV8', { wide: fineLines(wide[1], .66), low: fineLines(low[1], .66), whee: fineLines(whee[1], .66) })}</g>`)}</g></g>`;
  // ...and the near seat: the king, and, after the bump, the prince
  s += `<g data-tap="bumpV8" data-px="200" data-py="600">`;
  s += `<g class="kbackV8" transform="translate(${S.near.x},${S.near.y})"><g class="leanKV8">${g(`scale(${S.near.k})`, fineLines(kingBackV8(), .6))}</g></g>`;
  s += `<g class="pbackV8" style="display:none">${g(`scale(${f(S.near.k * 1.14)})`, fineLines(princeBack4({ L: [[-46, -140], [-42, -110]], R: [[46, -140], [42, -110]] }, true), .56))}</g>`;
  s += nearSeatV8();
  s += `<g class="crownV8" transform="${crownAtV8(S.near.x, S.near.y - 206 * S.near.k, 27 * S.near.k, -3)}">${fineLines(crownV8(50), 1.1)}</g></g>`;
  s += '</g>';
  // the thought
  s += `<g data-tap="listenV8" data-px="${B.x}" data-py="${B.y}"><g class="puffsV8">${circ(566, 224, 8, '#fffaee', 2.6) + circ(548, 198, 12, '#fffaee', 2.8)}</g><g class="bubbleV8" transform="translate(${B.x},${B.y})">${robbersV8()}</g></g>`;
  return s;
}
// Where the crown sits: on a head of radius r at (x, y), turned a degrees.
function crownAtV8(x, y, r, a) { return `translate(${f(x)},${f(y)}) rotate(${f(a)}) scale(${(r / 50).toFixed(3)})`; }

/* ---------- what each tap does ---------- */

// Puts somebody at (x, y), lifted by up and turned a degrees about a point
// high above their feet.
function setV8(e, x, y, up, a, high) { e.setAttribute('transform', `translate(${f(x)},${f(y - up)}) rotate(${f(a)} 0 ${f(-high)})`); }
// The page as it was before any tap.
function restV8(svg) {
  const S = SEATS_V8, q = a => svg.querySelector(a);
  for (const a of ['.kfrontV8', '.pbackV8', '.rollV8']) q(a).style.display = 'none';
  for (const a of ['.kbackV8', '.pfrontV8']) q(a).style.display = '';
  setV8(q('.kbackV8'), S.near.x, S.near.y, 0, 0, 0); setV8(q('.pfrontV8'), S.left.x, S.left.y, 0, 0, 0); setV8(q('.princessV8'), S.right.x, S.right.y, 0, 0, 0);
  q('.crownV8').setAttribute('transform', crownAtV8(S.near.x, S.near.y - 206 * S.near.k, 27 * S.near.k, -3));
  for (const a of ['.leanKV8', '.leanV8', '.leanPV8', '.lampV8', '.coachV8', '.tallV8', '.shortV8']) q(a).setAttribute('transform', '');
  q('.bubbleV8').setAttribute('transform', `translate(${BUBBLE_V8.x},${BUBBLE_V8.y})`);
  q('.puffsV8').setAttribute('opacity', 1); q('.bubbleV8').setAttribute('opacity', 1);
  pickV0(svg, 'princeV8', 'wide'); pickV0(svg, 'pfrontV8', 'glad'); pickV0(svg, 'kbackV8', 'glad'); pickV0(svg, 'kfrontV8', 'wow');
}
// Everybody part of the way through changing seats. u: 0 in their own seats,
// 1 in the wrong ones, and in between up in the air. The king and the prince
// go right up out of the picture, and come down the other way round; the
// princess sails over from one end of the bench to the other; and the crown
// goes its own way, turning over, on to her head.
function swapV8(svg, u) {
  const S = SEATS_V8, q = a => svg.querySelector(a), mix = (a, b, k = u) => a + (b - a) * k, arc = k => 4 * k * (1 - k), on = (a, yes) => { q(a).style.display = yes ? '' : 'none'; };
  on('.kbackV8', u < .5); on('.pfrontV8', u < .5); on('.kfrontV8', u >= .5); on('.pbackV8', u >= .5);
  setV8(q('.kbackV8'), mix(S.near.x, S.near.x + 120), S.near.y, 900 * arc(u), -20 * u, 700);
  setV8(q('.kfrontV8'), mix(S.right.x - 300, S.right.x), S.right.y, 900 * arc(u), 30 * (1 - u), 400);
  setV8(q('.pfrontV8'), mix(S.left.x, S.left.x - 160), S.left.y, 900 * arc(u), 24 * u, 400);
  setV8(q('.pbackV8'), mix(S.near.x + 160, S.near.x), S.near.y + 170, 1100 * arc(u), -26 * (1 - u), 800);
  setV8(q('.princessV8'), mix(S.right.x, S.left.x + 6), S.right.y, 250 * arc(u), -16 * arc(u) * (1 - 2 * u) - 8 * arc(u), 400);
}
// Where the crown is on its way from the king's head (0) to the princess's
// (1): too big for her, it comes down crooked, nearly over her eyes.
function crownPathV8(u) {
  const S = SEATS_V8, a = [S.near.x, S.near.y - 206 * S.near.k, 27 * S.near.k], b = [S.left.x + 12, S.left.y - 205 * S.left.k * 1.1 + 24, 27 * S.left.k * 1.06];
  return crownAtV8(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - 4 * u * (1 - u) * 250, a[2] + (b[2] - a[2]) * u, -3 + 373 * u);
}
// Tap the coach: a bump! Up they all go off their seats, and down they come in
// the wrong ones: the king, bareheaded, where the princess was; the princess
// where the prince was, with the crown down over her eyebrows; and the prince
// in the king's seat. They look about. Then another bump puts it all back.
function tapBumpV8(c) {
  const svg = c.svg, q = a => svg.querySelector(a), ONE = 300, TWO = 3300, AIR = 1100;
  const fly = (t, at, more = 0) => Math.max(0, Math.min(1, (t - at) / (AIR + more)));
  // the whole coach drops into the hole and bounces, less and less
  const jolt = (t, at) => t < at - 120 ? 0 : t < at ? 20 * (t - at + 120) / 120 : 20 * Math.exp(-(t - at) / 170) * Math.cos((t - at) / 60);
  pickV0(svg, 'kbackV8', 'laugh');
  sceneV0(c, 5400, t => {
    const u = t < TWO ? fly(t, ONE) : 1 - fly(t, TWO), cu = t < TWO ? fly(t, ONE, 240) : 1 - fly(t, TWO, 240), land = jolt(t, ONE + AIR) * .5 + jolt(t, TWO + AIR) * .5;
    swapV8(svg, u);
    q('.crownV8').setAttribute('transform', crownPathV8(cu));
    const d = jolt(t, ONE) + jolt(t, TWO) + land;
    q('.coachV8').setAttribute('transform', `translate(0,${f(d)}) rotate(${f(d * .05)} 600 800)`);
    q('.lampV8').setAttribute('transform', `rotate(${f(16 * Math.sin(t / 150) * (Math.exp(-Math.max(0, t - ONE) / 900) + (t > TWO ? Math.exp(-(t - TWO) / 900) : 0)) * easeV0(t, 200, 500))})`);
    // the bump knocks the thought right out of his head; it comes back at the end
    const gone = easeV0(t, 200, 420) - easeV0(t, 4650, 5100);
    q('.bubbleV8').setAttribute('transform', `translate(${BUBBLE_V8.x},${BUBBLE_V8.y}) scale(${f(1 + .3 * gone)})`);
    q('.bubbleV8').setAttribute('opacity', f(1 - gone)); q('.puffsV8').setAttribute('opacity', f(1 - gone));
  }, [
    [200, () => { c.pop(830, 752, 'BUMP!', 76); pickV0(svg, 'princeV8', 'whee'); pickV0(svg, 'pfrontV8', 'whee'); }],
    [ONE + AIR, () => pickV0(svg, 'pfrontV8', 'glad')],
    [1900, () => { pickV0(svg, 'pfrontV8', 'up'); pickV0(svg, 'kfrontV8', 'up'); c.pop(812, 250, 'oh!', 46); }, true],
    [TWO - 100, () => { c.pop(830, 752, 'BUMP!', 76); pickV0(svg, 'kfrontV8', 'wow'); pickV0(svg, 'pfrontV8', 'whee'); }],
    [TWO + AIR + 60, () => { pickV0(svg, 'pfrontV8', 'glad'); pickV0(svg, 'princeV8', 'wide'); c.pop(800, 745, 'phew!', 46); }]
  ], () => restV8(svg), 2400);
}
// Tap the prince, or his thought: he leans forward to tell them about it, low
// and quiet, and the king and the princess put their heads together with him.
// The thought grows, and the two robbers in it tiptoe along with their arms
// full, and a turnip gets away from them.
function tapListenV8(c) {
  const svg = c.svg, q = a => svg.querySelector(a), B = BUBBLE_V8, S = SEATS_V8;
  pickV0(svg, 'princeV8', 'low');
  sceneV0(c, 4800, t => {
    const u = trackV0(t, [[0, 0], [600, 1], [4000, 1], [4700, 0]]), sway = Math.sin(t / 190) * u;
    q('.leanV8').setAttribute('transform', `translate(0,${f(5 * u)}) rotate(${f(-5 * u + sway * .7)} 0 -92) scale(${(1 + .05 * u).toFixed(3)})`);
    setV8(q('.leanKV8'), 52 * u, 0, -10 * u, 9 * u, 300);
    q('.crownV8').setAttribute('transform', `translate(${f(52 * u)},${f(10 * u)}) rotate(${f(9 * u)} ${S.near.x} ${S.near.y - 300}) ` + crownAtV8(S.near.x, S.near.y - 206 * S.near.k, 27 * S.near.k, -3));
    q('.leanPV8').setAttribute('transform', `translate(${f(-46 * u)},0) rotate(${f(-9 * u)} 0 -250)`);
    q('.bubbleV8').setAttribute('transform', `translate(${f(B.x + 4 * u)},${f(B.y + 16 * u)}) scale(${(1 + .32 * u).toFixed(3)})`);
    q('.puffsV8').setAttribute('opacity', f(1 - easeV0(t, 0, 300) + easeV0(t, 4400, 4700)));
    // tiptoe: up, along a little, down; first one, then the other
    for (const [a, k] of [['.tallV8', 0], ['.shortV8', 1.6]]) q(a).setAttribute('transform', `translate(${f(7 * Math.sin(t / 420 + k) * u)},${f(-7 * Math.abs(Math.sin(t / 210 + k)) * u)}) rotate(${f(3 * Math.sin(t / 420 + k) * u)})`);
    // the turnip that gets away: off the top of the heap, a bounce, and gone
    const r = q('.rollV8'), v = (t - 1700) / 1400;
    r.style.display = v > 0 && v < 1 ? '' : 'none';
    r.setAttribute('transform', `translate(${f(20 - 130 * v)},${f(-10 + 84 * Math.min(1, v * 2.2) ** 2 - (v > .45 ? 46 * Math.sin((v - .45) / .55 * Math.PI) : 0))}) rotate(${f(-420 * v)})`);
  }, [
    [500, () => c.pop(760, 226, 'psst…', 46), true],
    [2100, () => { c.pop(330, 200, 'oops!', 36); pickV0(svg, 'kbackV8', 'laugh'); }],
    [3900, () => pickV0(svg, 'princeV8', 'wide')]
  ], () => restV8(svg), 2200);
}

/* ---------- beside the words ---------- */

// The little coach of the diagram: where its middle stands (x, and the road,
// y), how far its wheels are from the middle, and how big they are; and the
// stone, which is under the front wheel in the still picture.
const SWAY_V8 = { x: 276, road: 330, half: 96, r: [42, 36], stone: 24 };
// How high a wheel of radius r is lifted when its middle is d from the middle
// of the stone: hard up one side and hard down the other.
function liftV8(d, r) { const R = r + SWAY_V8.stone; return Math.max(0, Math.sqrt(Math.max(0, R * R - d * d)) - r); }
// What the cabin does while the coach rolls: it hangs in its straps like
// somebody in a hammock, so it follows the wheels late, and softly. Worked out
// once, a little step at a time, for every place from -480 to 480 along.
// both: with the front wheel's bump as well as the back wheel's.
const rockV8 = both => {
  const W = SWAY_V8, at = [];
  let y = 0, v = 0, a = 0, w = 0;
  for (let x = -480; x <= 480; x += 2) {
    const front = both ? liftV8(x, W.r[1]) : 0, rear = liftV8(x - 2 * W.half, W.r[0]);
    v += ((front + rear) / 2 - y) * .0026 - v * .05; y += v;
    w += ((rear - front) / (2 * W.half) * 57.3 - a) * .0016 - w * .05; a += w;
    at.push([y, a]);
  }
  return x => at[Math.max(0, Math.min(at.length - 1, Math.round((x + 480) / 2)))];
};
const ROCK_V8 = rockV8(true), ROCK_ONE_V8 = rockV8(false);
// The coach x along from where it stands in the still picture: each part's
// place. Used both to draw it and to move it.
function swayAtV8(x) {
  const W = SWAY_V8, front = liftV8(x, W.r[1]), rear = liftV8(x - 2 * W.half, W.r[0]), [y, a] = ROCK_V8(x);
  const X = W.x + x, tilt = (rear - front) / (2 * W.half), mid = W.road - (front + rear) / 2, cy = W.road - y;
  // where the tops of the two posts are, and the two bottom corners of the cabin
  const post = k => [X + k * 132 + tilt * 124, mid - 124 + tilt * k * 132], turn = a * Math.PI / 180, under = k => [X + k * 62, cy - 66 + k * 62 * Math.sin(turn)];
  const [p0, p1, c0, c1] = [post(-1), post(1), under(-1), under(1)];
  return {
    wheels: [`translate(${f(X - W.half)},${f(W.road - W.r[0] - rear)})`, `translate(${f(X + W.half)},${f(W.road - W.r[1] - front)})`],
    frame: `translate(${f(X)},${f(mid)}) rotate(${f(tilt * 57.3)})`,
    cabin: `translate(${f(X)},${f(cy)}) rotate(${f(a)} 0 -66)`,
    strap: `M${pt(p0)} C${f(p0[0] + 14)} ${f(p0[1] + 46)} ${f(c0[0] - 24)} ${f(c0[1] - 2)} ${pt(c0)} L${pt(c1)} C${f(c1[0] + 24)} ${f(c1[1] - 2)} ${f(p1[0] - 14)} ${f(p1[1] + 46)} ${pt(p1)}`
  };
}
// The two lines under the road: what the back wheel does, and what the cabin
// does, for that one bump alone. At the same scale.
const TRACE_V8 = { x0: 130, x1: 396, from: 2 * 96 - 104, to: 2 * 96 + 270, rows: [408, 452] };
function traceV8(which) {
  const T = TRACE_V8;
  let d = '';
  for (let i = 0; i <= 187; i++) {
    const x = T.from + (T.to - T.from) * i / 187, up = which ? ROCK_ONE_V8(x)[0] : liftV8(x - 2 * SWAY_V8.half, SWAY_V8.r[0]);
    d += `${i ? 'L' : 'M'}${f(T.x0 + (T.x1 - T.x0) * i / 187)} ${f(T.rows[which] - up * 1.45)}`;
  }
  return d;
}
const RED_V8 = '#b5342a', BLUE_V8 = '#2b5f9a';
// Page 8, beside the words: why a coach sways. The cabin does not sit on the
// wheels: it lies in long leather straps, slung like a hammock between two
// posts. In the picture the front wheel is up on a stone, and the whole frame
// tips with it, but the cabin is hanging almost level. Under the road are the
// two lines they make: the wheel's, a sharp hump; the cabin's, a soft wave.
// Tap it: the coach rolls on over the stone and round to where it was. True:
// this is how coaches were hung before there were steel springs, and why they
// swayed.
function dv5VigV8() {
  const W = SWAY_V8, at = swayAtV8(0), T = TRACE_V8;
  let s = vigSheet('Why a Coach Sways', 5108, 30);
  s += `<clipPath id="sheetV8"><rect x="24" y="80" width="552" height="272"/></clipPath>`;
  let p = rct(24, W.road, 552, 24, '#d8b47e', 0, 'none') + ln(24, W.road, 576, W.road, SEPIA, 2.4);
  // the stone
  const sx = W.x + W.half;
  p += pth(`M${sx - 27} ${W.road + 2} C${sx - 28} ${W.road - 14} ${sx - 14} ${W.road - W.stone} ${sx} ${W.road - W.stone} C${sx + 14} ${W.road - W.stone} ${sx + 28} ${W.road - 14} ${sx + 27} ${W.road + 2}Z`, '#a8a294', 2.4, SEPIA) + pth(`M${sx - 12} ${W.road - 15} q8 -5 16 -3`, 'none', 2, '#e6e2d6');
  // the frame: a beam from axle to axle, and a bent iron post at each end
  const iron = '#4a4038', post = k => `M${k * W.half} ${k < 0 ? -W.r[0] : -W.r[1]} C${k * 150} -44 ${k * 152} -96 ${k * 132} -124`;
  p += `<g class="frameV8" transform="${at.frame}">${pth(`M${-W.half} ${-W.r[0]} L${W.half} ${-W.r[1]}`, 'none', 12, INK) + pth(`M${-W.half} ${-W.r[0]} L${W.half} ${-W.r[1]}`, 'none', 7, '#9a6c3c') + [-1, 1].map(k => pth(post(k), 'none', 9, iron)).join('')}</g>`;
  // the strap, slung from post to post
  p += `<path class="strapV8" d="${at.strap}" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path class="strapV8" d="${at.strap}" fill="none" stroke="#c47a3a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  // the cabin, with the three of them in it
  const pane = (x, id, who) => `<clipPath id="${id}"><rect x="${x}" y="-150" width="58" height="46" rx="5"/></clipPath>` + rct(x, -150, 58, 46, '#ffe9b8', 0, 'none') + `<g clip-path="url(#${id})">${who}</g>` + rct(x, -150, 58, 46, 'none', 2.4, INK, { rx: 5 });
  p += `<g class="cabinV8" transform="${at.cabin}">${pth('M-84 -72 C-94 -110 -84 -162 -56 -166 L56 -166 C84 -162 94 -110 84 -72 Q0 -62 -84 -72Z', '#e6b43c', 2.8) + rct(-64, -178, 128, 12, GOLD, 2.2, INK, { rx: 3 }) + crown(0, -178, .34) +
    pane(-66, 'paneV8a', head(PRINCESS, -49, -124, 12, { eyes: 'open', mouth: 'smile' }) + head(PRINCE, -23, -125, 12.5, { eyes: 'open', mouth: 'grin' })) + pane(8, 'paneV8b', head(KING, 37, -122, 13.5, { eyes: 'closed', mouth: 'smile' })) + circ(0, -84, 8, BLUE_V8, 2.4)}</g>`;
  // the wheels
  p += at.wheels.map((t, i) => `<g class="rimV8" transform="${t}"><g>${spokedWheel(W.r[i], i ? 8 : 10)}</g>${i ? '' : circ(0, 0, 8, RED_V8, 2.4)}</g>`).join('');
  s += `<g data-tap="swayV8" data-px="276" data-py="240">${rct(24, 84, 552, 390, 'transparent', 0, 'none')}<g clip-path="url(#sheetV8)">${p}</g>`;
  // the words
  s += `<g class="wordsV8">${note(492, 128, 'leather strap', 26, 'middle') + pth('M412 120 C390 122 377 144 379 180', 'none', 2.6, SEPIA) + arrowHead(379, 184, 1.5, 12, 2.6)}${note(504, 316, 'stone', 26, 'middle') + arrow(470, 312, 412, 318, 2.6)}</g>`;
  // and the two lines
  [['wheel', RED_V8, 'a hard jolt'], ['cabin', BLUE_V8, 'a gentle rock']].forEach(([who, col, what], i) => {
    const y = T.rows[i];
    s += circ(46, y - 7, 8, col, 2.2) + note(62, y, who, 24) + pth(traceV8(i), 'none', 4.6, col, { class: 'traceV8', pathLength: 1 }) + note(408, y, what, 24);
  });
  return s + '</g>';
}
// Tap the diagram: the coach rolls on, and its back wheel goes over the stone,
// bonk! while the cabin only rocks; the two lines are drawn as it happens.
// Then off it goes, and comes in again on the left, up to the stone.
function tapSwayV8(c) {
  const svg = c.svg, W = SWAY_V8, T = TRACE_V8, all = a => svg.querySelectorAll(a), END = 470, START = -450;
  const put = x => {
    const at = swayAtV8(x), turn = r => x / r * 57.3;
    svg.querySelector('.frameV8').setAttribute('transform', at.frame); svg.querySelector('.cabinV8').setAttribute('transform', at.cabin);
    all('.strapV8').forEach(e => e.setAttribute('d', at.strap));
    all('.rimV8').forEach((e, i) => { e.setAttribute('transform', at.wheels[i]); e.firstElementChild.setAttribute('transform', `rotate(${f(turn(W.r[i]))})`); });
  };
  const draw = u => all('.traceV8').forEach(e => { e.setAttribute('stroke-dasharray', u >= 1 ? 'none' : `${u.toFixed(3)} 2`); });
  sceneV0(c, 5600, t => {
    // (without motion: the back wheel up on the stone, and both lines whole)
    if (t < 0) { put(2 * W.half); draw(1); svg.querySelector('.wordsV8').setAttribute('opacity', 0); return; }
    const x = t < 3000 ? END * (t / 3000) * (.55 + .45 * t / 3000) : START * (1 - Math.sin((t - 3000) / 2600 * Math.PI / 2));
    put(x);
    svg.querySelector('.wordsV8').setAttribute('opacity', f(1 - easeV0(t, 0, 250) + easeV0(t, 5200, 5600)));
    draw(t < 3000 ? Math.max(0, Math.min(1, (x - T.from) / (T.to - T.from))) : 1);
  }, [
    [1250, () => c.pop(230, 280, 'bonk!', 38)],
    [1900, () => c.pop(300, 190, 'aaah…', 34)]
  ], () => { put(0); draw(1); svg.querySelector('.wordsV8').setAttribute('opacity', 1); }, -1);
}
