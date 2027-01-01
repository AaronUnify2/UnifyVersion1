/* =====================================================================
   PAGE 12 · a field of nothing but mud
   "Every time it rains, the water rushes down the mountain and washes all my
   seeds away." The farmer stands big and near in his mud with an empty sack.
   He has just sown his last two rows. The king leans from the carriage and
   the prince stands on the verge, both listening.
   Tap anywhere and it rains: the cloud bursts, water comes down the channels
   in the bare mountain, over the field and round the farmer's knees. It
   takes the seeds (they wave), the scarecrow, a bit of fence, and very
   nearly his trousers. Then it drains away, and he starts again.
   The puddle at the front has four round toes. Nobody in the picture has
   noticed. Tap it, and a frog swims a length.
   Everything is worked out from t, the seconds since the tap, so the picture
   always ends exactly as it began.
   ===================================================================== */

const easeN12 = (t, a, b) => { const u = Math.max(0, Math.min(1, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
const mixN12 = (a, b, u) => a + (b - a) * u;

/* ---------- where things are ---------- */
const MAN_N12 = { x: 738, y: 768, k: 1.72 };
const PUDDLE_N12 = [992, 724, .9, -7, 1];       // a print: x, y, size, turn, which foot
const SCARE_N12 = { x: 972, y: 597, k: 1 };
const RAIL_N12 = { x: 1120, y: 560 };
// The channels the rain has cut, from the mountain down to us: points, how
// wide at the top, how wide at the bottom.
const RUNS_N12 = [
  [[[250, 276], [272, 330], [238, 396], [300, 470], [392, 548], [500, 640], [556, 730], [566, 860]], 6, 78],
  [[[566, 246], [590, 306], [552, 372], [580, 450], [532, 536], [506, 640]], 6, 30],
  [[[858, 248], [838, 306], [880, 374], [846, 452], [868, 540], [828, 640], [838, 740], [806, 860]], 6, 52],
  [[[1092, 268], [1112, 326], [1074, 392], [1124, 470], [1096, 560], [1176, 660], [1188, 760], [1206, 860]], 6, 64]
];
// Two short rows of seeds, just sown: where each one lies.
const SEEDS_N12 = [0, 1, 2, 3, 4].map(i => [902 + i * 45, 640 - i * 1.5]).concat([0, 1, 2, 3].map(i => [912 + i * 49, 614 - i * 1.5]));

/* ---------- the farmer ----------
   His arms go wherever his hands are wanted (in his own measure, feet at
   0,0), with the elbows worked out. */
let HANDS_N12 = [[0, 0], [0, 0]];
function elbowN12(S, P, side, H) {
  const L = .168 * H, dx = P[0] - S[0], dy = P[1] - S[1], d = Math.hypot(dx, dy) || 1, mx = (S[0] + P[0]) / 2, my = (S[1] + P[1]) / 2;
  if (d >= 2 * L) return [mx, my];
  const q = Math.sqrt(L * L - d * d / 4);
  // of the two ways to bend, the one that points outwards
  const way = -dy / d * side >= 0 ? 1 : -1;
  return [mx - dy / d * q * way, my + dx / d * q * way];
}
EXTRA_POSES.handsN12 = ({ sx, sy, side, H }) => { const P = HANDS_N12[side < 0 ? 0 : 1]; return [elbowN12([sx, sy], P, side, H), P]; };
// His measurements: where his shoulders, waist and mouth are.
const FIT_N12 = (() => {
  const sp = FIELD_FARMER, H = sp.H, r = sp.headR, head = -H + r * 1.15, sh = head + r * .92 + H * .03, hip = H * .14 * .8;
  return { H, r, head, sy: sh + H * .03, waist: sh + H * sp.torso, tw: hip * 1.08, foot: hip * .62, leg: H * .09 };
})();
// His hands: holding the sack upside down; flung up; holding up his trousers.
const SACK_TOP_N12 = FIT_N12.sy + FIT_N12.H * .1;
const HOLD_N12 = [[-FIT_N12.H * .098, SACK_TOP_N12], [FIT_N12.H * .098, SACK_TOP_N12]];
const EEK_N12 = [[-FIT_N12.H * .31, FIT_N12.sy - FIT_N12.H * .17], [FIT_N12.H * .31, FIT_N12.sy - FIT_N12.H * .17]];
const gripN12 = slip => [-1, 1].map(k => [k * FIT_N12.tw * 1.02, FIT_N12.waist + slip + 5]);
// His trousers, with their top let down by slip (or pulled up, if it is less
// than nothing).
function trousersN12(slip) {
  const { H, waist, tw, foot, leg } = FIT_N12, top = waist + slip, w = tw * 1.13, l = leg * .66, cr = Math.min(-H * .12, Math.max(top + H * .1, waist + H * .1));
  let s = pth(`M${f(-w)} ${f(top)} L${f(w)} ${f(top)} L${f(foot + l)} ${f(-H * .03)} L${f(foot - l)} ${f(-H * .03)} L0 ${f(cr)} L${f(-foot + l)} ${f(-H * .03)} L${f(-foot - l)} ${f(-H * .03)}Z`, FIELD_FARMER.pants, 2.5);
  s += pth(`M${f(-w)} ${f(top)} Q0 ${f(top + 6)} ${f(w)} ${f(top)} L${f(w * .99)} ${f(top + 9)} Q0 ${f(top + 15)} ${f(-w * .99)} ${f(top + 9)}Z`, '#7d8a6e', 2);
  return s + pth(`M-5 ${f(top + 6)} l-7 12 M4 ${f(top + 6)} l5 14`, 'none', 2.4, '#c9a86a') + circ(0, top + 7, 3.4, '#c9a86a', 1.4);
}
// o.hands, o.slip (left out when his trousers are where they should be),
// o.sack: 'hands', 'hand' or 'teeth', o.face, o.tilt.
function farmerN12(o) {
  const { H, r, head, waist, foot, leg } = FIT_N12;
  HANDS_N12 = o.hands;
  let sp = FIELD_FARMER, under = '';
  const loose = o.slip !== undefined;
  if (loose) {
    // his drawers: cream, with red spots
    for (const k of [-1, 1]) {
      const a = [k * foot * .8, waist], b = [k * foot, -H * .03];
      under += limb(`M${f(a[0])} ${f(a[1])} L${f(b[0])} ${f(b[1])}`, leg * 1.14, '#f8f0de') + ell(k * (foot + H * .02), -H * .02, H * .055, H * .028, sp.shoes, 2.5);
      for (let i = 0; i < 7; i++) under += circ(mixN12(a[0], b[0], i / 7) + (i % 2 ? 6 : -6), mixN12(a[1], b[1], i / 7) + 13, 3.7, '#d2403a', 0, 'none');
    }
    sp = Object.assign({}, sp, { front: G => FIELD_FARMER.front(G) + trousersN12(o.slip) });
  }
  const held = o.sack === 'hand' ? { R: g('rotate(-16) translate(28,2)', emptySack4()) } : {};
  let s = person(sp, { arms: { L: 'handsN12', R: 'handsN12' }, held, face: o.face, tilt: o.tilt });
  // (his own legs come first in the drawing: six pieces)
  if (loose) s = under + s.replace(/^(<[^>]*\/>){6}/, '');
  if (o.sack === 'hands') s += g(`translate(${f((o.hands[0][0] + o.hands[1][0]) / 2)},${f((o.hands[0][1] + o.hands[1][1]) / 2)})`, emptySack4()) + o.hands.map(([x, y]) => circ(x, y, H * .06 * .62, sp.skin, 2.2)).join('');
  if (o.sack === 'teeth') s += g(`translate(0,${f(head + r * .46)}) scale(.9)`, emptySack4()) + pth(`M-15 ${f(head + r * .4)} Q0 ${f(head + r * .28)} 15 ${f(head + r * .4)} L13 ${f(head + r * .62)} Q0 ${f(head + r * .5)} -13 ${f(head + r * .62)}Z`, '#fffdf4', 1.8) + pth(`M-7 ${f(head + r * .36)} v5 M0 ${f(head + r * .34)} v5 M7 ${f(head + r * .36)} v5`, 'none', 1.3);
  return fineLines(s, .72);
}
const LOOK_N12 = {
  tell: { eyes: 'open', look: -1, brows: 'worried', mouth: 'say' },
  up: { eyes: 'up', brows: 'worried', mouth: 'small' },
  eek: { eyes: 'wide', brows: 'shock', mouth: 'O' },
  phew: { eyes: 'down', brows: 'worried', mouth: 'flat' }
};

/* ---------- the things the water takes ---------- */
// The scarecrow, its stick in the ground at 0,0; about 250 tall.
function scarecrowN12() {
  const W = '#8a6a44', straw = (x, y, a, n = 5) => g(`translate(${x},${y}) rotate(${a})`, Array.from({ length: n }, (_, i) => pth(`M0 0 L${f((i - (n - 1) / 2) * 6)} ${22 + (i % 2) * 5}`, 'none', 3.4, i % 2 ? '#e8c766' : '#c9a040')).join(''));
  let s = ln(0, 4, 0, -150, INK, 13) + ln(0, 4, 0, -150, W, 8);
  s += straw(-96, -152, 84) + straw(96, -152, -84) + straw(-20, -76, 8, 6) + straw(20, -76, -8, 6);
  // an old blue coat, with its arms out along the cross stick
  s += pth('M-98 -166 L-34 -176 L34 -176 L98 -166 L98 -138 L40 -138 L46 -72 L-46 -72 L-40 -138 L-98 -138Z', '#5f7f9c', 3);
  s += pth('M0 -172 L0 -74 M-46 -72 L-40 -138 M46 -72 L40 -138', 'none', 2) + rct(-34, -116, 22, 22, '#b5392f', 2) + rct(56, -160, 20, 17, '#d9a23a', 2);
  s += [-154, -130, -106].map(y => circ(6, y, 3.4, '#f4ecd6', 1.4)).join('');
  s += straw(0, -176, 0, 7) + circ(0, -204, 30, '#e6cf9a', 3);
  // button eyes, and a stitched smile
  s += circ(-11, -208, 5.4, INK, 0, 'none') + circ(11, -208, 5.4, INK, 0, 'none') + pth('M-15 -194 Q0 -182 15 -194 M-9 -195 l1 8 M0 -192 l0 8 M9 -195 l-1 8', 'none', 2.2) + pth('M-4 -200 L4 -200 L0 -194Z', '#d2703a', 1.6);
  s += ell(0, -226, 50, 9, '#7a5a34', 2.6) + pth('M-28 -228 C-26 -262 -6 -268 6 -258 C20 -262 28 -246 28 -228Z', '#8a683e', 2.6) + pth('M-28 -234 Q0 -226 28 -234 L28 -228 Q0 -220 -28 -228Z', '#b5392f', 1.4);
  return s;
}
// A bit of fence: two posts and a rail. The ground is at 0.
function fenceN12() {
  return g('rotate(-7)', timber(-52, -72, 13, 76, '#9a8a70')) + g('rotate(6)', timber(40, -66, 13, 70, '#9a8a70')) + g('rotate(5 0 -44)', timber(-72, -52, 146, 12, '#a99a7e'));
}
// One seed. Its face and arms only show when it is afloat.
function seedN12(i) {
  return `<g class="seed${i}_N12"><g class="arms${i}_N12" display="none">${pth('M-10 -2 L-17 -13', 'none', 2.4) + `<g class="wave${i}_N12">${pth('M10 -2 L17 -14', 'none', 2.4)}</g>`}</g>` +
    pth('M-13 0 Q0 -14 13 0 Q0 13 -13 0Z', '#f4d98c', 1.8, '#8a5e22') +
    `<g class="face${i}_N12" display="none">${circ(-4, -2.4, 1.8, INK, 0, 'none') + circ(4, -2.4, 1.8, INK, 0, 'none') + pth('M-3.6 2 Q0 5.4 3.6 2', 'none', 1.5)}</g></g>`;
}

/* ---------- the footprint full of water, and who swims in it ---------- */
function puddleN12() {
  const p = PUDDLE_N12, up = [p[0], p[1] + 5, p[2] * .97, p[3], p[4]];
  let s = onGroundFootprint3(p, footShapeFootprint3('#6b4a2c', 34, '#6b4a2c') + footShapeFootprint3('#a98052', 24, '#a98052') + footShapeFootprint3('#4a3220', 8, '#4a3220'));
  s += onGroundFootprint3(up, footShapeFootprint3('#8fb0bd') + pth('M-112 -6 C-104 -30 -80 -40 -52 -36 M4 -44 C30 -62 58 -66 82 -52', 'none', 9, '#dcecf0') + TOES_Footprint3.map(([x, y, r]) => pth(`M${f(x - r * .5)} ${f(y - r * .2)} q${f(r * .4)} ${f(-r * .6)} ${f(r * .95)} ${f(-r * .1)}`, 'none', 7, '#dcecf0')).join(''));
  // the frog: sitting up to look at us, and swimming, each cut off at the water
  s += `<clipPath id="dipN12"><rect x="-90" y="-140" width="180" height="140"/></clipPath>`;
  s += `<g class="frog_N12" display="none">${ell(0, 0, 40, 9, 'none', 3, '#e9f4f6')}<g clip-path="url(#dipN12)"><g class="sit_N12">${pth('M-19 -50 C-19 -76 19 -76 19 -50Z', '#d2403a', 2.2) + pth('M-16 -60 Q0 -54 16 -60', 'none', 2.2, '#fbf6ea') + frog()}</g><g class="swim_N12">${swimmerN12()}</g></g>${ell(0, 0, 30, 6, 'none', 2.4, '#ffffff', { class: 'ring_N12' })}<g class="kick_N12">${pth('M-44 -2 q-8 -14 -18 -12 M-42 -4 q-2 -16 -10 -22 M-46 0 q-14 -4 -22 2', 'none', 3.4, '#ffffff')}</g></g>`;
  return s;
}
// The frog doing the crawl, going right; the water is at 0.
function swimmerN12() {
  const G = '#6d9a3a', D = '#4a7a2a';
  let s = pth('M-44 12 C-40 -12 -14 -20 6 -18 C20 -32 46 -28 50 -8 C52 2 44 12 30 14Z', G, 2.4) + pth('M50 -6 Q40 2 26 -2', 'none', 2);
  // a red bathing cap, and goggles
  s += pth('M6 -18 C14 -38 42 -38 46 -18 Q26 -12 6 -18Z', '#d2403a', 2.2) + pth('M12 -26 Q26 -22 42 -27', 'none', 2.2, '#fbf6ea');
  s += circ(35, -15, 7.4, '#cfe9f4', 2.4) + circ(37, -15, 2.8, INK, 0, 'none');
  return s + `<g class="arm_N12">${limb('M4 -6 L22 -30', 7, D) + pth('M22 -30 l1 -9 M22 -30 l8 -5 M22 -30 l-7 -6', 'none', 3.6, D)}</g>`;
}

/* ---------- the picture ---------- */
// Where each channel's middle is, all the way down, to put foam at the front
// of the water as it comes.
const TRACKS_N12 = RUNS_N12.map(([p, a, b]) => alongCurve(p, 60).map(([x, y, , u]) => [x, y, a + (b - a) * u ** 1.2]));
function atRunN12(j, y) {
  const q = TRACKS_N12[j];
  for (let i = 1; i < q.length; i++) if (q[i][1] >= y) { const u = (y - q[i - 1][1]) / (q[i][1] - q[i - 1][1] || 1); return [0, 1, 2].map(k => mixN12(q[i - 1][k], q[i][k], Math.max(0, Math.min(1, u)))); }
  return null;
}
function rainLinesN12(seed, n, len, w, op, cls) {
  const r = rng(seed); let d = '';
  for (let i = 0; i < n; i++) { const x = r() * 1340 - 20, y = r() * 800, l = len * (.7 + r() * .6); for (const k of [-800, 0]) d += `M${f(x)} ${f(y + k)} l${f(-l * .2)} ${f(l)}`; }
  return `<g class="${cls}">${pth(d, 'none', w, '#eaf3f8', { opacity: op })}</g>`;
}
function pMudN12() {
  const r = rng(1212), top = x => 268 - 42 * Math.sin(Math.max(0, Math.min(1, (x + 40) / 1280)) * Math.PI) + 7 * Math.sin(x / 76);
  let s = greySky4('skyN12', .42, 420);
  s += northMountain(700, 372, 1420, 350);
  s += bareSlope4(top, 470, 4132);
  // the field
  s += `<defs><linearGradient id="mudN12" gradientUnits="userSpaceOnUse" x1="0" y1="470" x2="0" y2="800"><stop offset="0" stop-color="${MUD4.far}"/><stop offset="1" stop-color="${MUD4.near}"/></linearGradient><linearGradient id="floodN12" gradientUnits="userSpaceOnUse" x1="0" y1="500" x2="0" y2="800"><stop offset="0" stop-color="#a5c3ce"/><stop offset="1" stop-color="#7ca3b3"/></linearGradient></defs>`;
  s += pth('M-10 482 C200 470 420 486 640 476 C860 468 1040 480 1210 466 L1210 810 L-10 810Z', 'url(#mudN12)', 2.6, MUD4.edge);
  s += oldFurrows4([[508, 84, 4], [546, 104, 5], [594, 126, 6], [660, 150, 8], [744, 186, 9]], 1213);
  s += channels4(RUNS_N12, { shine: 2.4 });
  for (let i = 0; i < 20; i++) { const x = r() * 1200, t = r(), y = 510 + t * 270, k = .5 + t * 1.2; s += ell(x, y, 20 * k, 6 * k, MUD4.near, 1.4, MUD4.edge, { opacity: .7 }) + ell(x - 3 * k, y - 2.4 * k, 10 * k, 2 * k, '#c9b48f', 0, 'none', { opacity: .6 }); }
  // the two rows he has just sown, on their little ridges
  for (const [x0, x1, y] of [[884, 1106, 647], [892, 1078, 620]]) s += pth(`M${x0} ${y} Q${(x0 + x1) / 2} ${y - 9} ${x1} ${y - 6}`, 'none', 15, '#6b4728') + pth(`M${x0 + 2} ${y - 4} Q${(x0 + x1) / 2} ${y - 13} ${x1 - 2} ${y - 10}`, 'none', 5, '#a87a4a');
  // ---- the water in the channels, and the cloud ----
  s += `<clipPath id="bandN12"><rect class="band_N12" x="-10" y="0" width="1220" height="0"/></clipPath><g clip-path="url(#bandN12)">${RUNS_N12.map(([p, a, b]) => pth(channelShape4(p, a, b, 1.06), '#a9cbdb', 2.6, '#5d8699') + pth(channelShape4(p, a, b, .5), '#d3e6ee', 0, 'none')).join('')}</g><g class="heads_N12"></g>`;
  s += `<g class="cloud_N12">${rainCloud4(650, 62, 500, 1)}</g>`;
  s += puddleN12().replace(/^/, '<g data-tap="swimN12" data-px="992" data-py="640">') + '</g>';
  // ---- the flood, behind the farmer ----
  s += `<path class="sheet_N12" d="" fill="url(#floodN12)" stroke="#5d8699" stroke-width="3" stroke-linejoin="round"/><path class="crests_N12" d="" fill="none" stroke="#e9f4f6" stroke-width="4" stroke-linecap="round"/>`;
  s += `<g class="rail_N12" transform="translate(${RAIL_N12.x},${RAIL_N12.y})">${fenceN12()}</g>`;
  s += `<g class="scare_N12" transform="translate(${SCARE_N12.x},${SCARE_N12.y})">${scarecrowN12()}</g>`;
  // ---- the verge, the carriage, the king, the princess and the prince ----
  s += pth('M-10 566 C90 556 210 564 292 590 C372 616 420 676 470 720 C506 752 520 780 528 812 L-10 812Z', '#a9a66e', 3, '#6f6a3c') + pth('M-10 612 C80 604 180 610 250 634 C320 660 360 712 400 760 L424 812 L-10 812Z', '#dccb9c', 1.6, '#a8916a');
  s += meadow(1214, 306, 470, 640, 790, 16, '#6f7a3c');
  const cx = 104, cy = 800, ck = 2.3, wx = cx + 35 * ck, wy = cy - 116 * ck, kk = 1.3;
  s += ell(cx + 20, cy - 8, 300, 20, 'rgba(50,30,10,.3)', 0, 'none');
  s += g(`translate(${cx},${cy}) scale(${-ck},${ck})`, fineLines(royalCoach() + windowFace(PRINCESS, 14, -156, 42, 40, { eyes: 'open', brows: 'worried', mouth: 'small' }, 11), .58));
  s += `<clipPath id="leanN12"><path d="M${f(wx - 130)} 180 H${f(wx + 150)} V${f(wy - 42)} H${f(wx + 53)} V${f(wy + 4)} H${f(wx - 55)} V${f(wy - 42)} H${f(wx - 130)}Z"/></clipPath>`;
  const king = face => g(`translate(${f(wx + 6)},${f(wy + 300 * kk - 104)}) rotate(5 0 -260) scale(${kk})`, fineLines(person(KING, { arms: { L: 'down', R: 'beard' }, face }) + beardHand(KING, 1), .8));
  s += `<g clip-path="url(#leanN12)"><g class="calm_N12">${king({ eyes: 'open', look: 1, brows: 'worried', mouth: 'small' })}</g><g class="gasp_N12" display="none">${king({ eyes: 'wide', brows: 'shock', mouth: 'O' })}</g></g>` + rct(wx - 55, wy - 2, 110, 12, GOLD, 2.2, INK, { rx: 4 });
  const prince = o => g('translate(424,776) scale(1.66)', fineLines(person(PRINCE, o), .74));
  s += ell(424, 778, 96, 11, 'rgba(40,24,10,.35)', 0, 'none');
  s += `<g class="calm_N12">${prince({ arms: { L: 'hip', R: 'chin4' }, face: { eyes: 'open', look: 1, brows: 'worried', mouth: 'small' } })}</g><g class="gasp_N12" display="none">${prince({ arms: { L: 'gesture', R: 'gesture' }, face: { eyes: 'wide', brows: 'shock', mouth: 'O' } })}</g>`;
  // ---- the farmer, and the water round his knees ----
  const M = MAN_N12;
  s += `<g class="mud_N12">${ell(M.x, M.y + 2, 104, 14, MUD4.dark, 2, MUD4.edge)}</g><g class="man_N12"><g class="bob_N12"><g transform="translate(${M.x},${M.y}) scale(${M.k})"><g class="farmer_N12">${farmerN12({ hands: HOLD_N12, sack: 'hands', face: LOOK_N12.tell })}</g></g></g></g>`;
  s += pth(`M${M.x - 98} ${M.y + 4} q14 -13 36 -5 q20 7 44 0 q24 -9 46 0 q24 7 52 -3 q12 -2 18 7 L${M.x + 88} ${M.y + 14} Q${M.x} ${M.y + 24} ${M.x - 92} ${M.y + 13}Z`, MUD4.near, 0, 'none', { class: 'ooze_N12' });
  s += `<path class="knees_N12" d="" fill="url(#floodN12)"/><path class="lap_N12" d="" fill="none" stroke="#ffffff" stroke-width="4.4" stroke-linecap="round"/>`;
  s += `<g class="splash_N12" display="none">${pth('M-96 0 C-108 -40 -92 -70 -74 -84 C-76 -52 -64 -36 -52 -22 C-48 -58 -30 -88 -8 -104 C-18 -68 -8 -40 6 -24 C18 -58 42 -80 66 -86 C52 -58 54 -34 60 -20 C76 -44 94 -52 112 -54 C98 -34 96 -14 98 0Z', '#dcecf2', 3, '#5d8699') + [[-112, -66], [-60, -108], [30, -116], [96, -92], [128, -64]].map(([x, y]) => circ(x, y, 7, '#dcecf2', 2.4, '#5d8699')).join('')}</g>`;
  s += SEEDS_N12.map(([x, y], i) => `<g class="at${i}_N12" transform="translate(${x},${y})">${seedN12(i)}</g>`).join('');
  // the rain itself
  s += `<g class="rain_N12" display="none">${rct(0, 0, 1200, 800, '#3c4a58', 0, 'none', { opacity: .16 }) + rainLinesN12(12121, 110, 52, 2.6, .6, 'fallN12') + rainLinesN12(12122, 90, 84, 3.6, .75, 'fastN12')}</g>`;
  // a tap anywhere else but the puddle makes it rain
  return `<g data-tap="rainN12" data-px="738" data-py="200" data-hint="no">${s}</g>` + `<g data-tap="rainN12" data-px="690" data-py="200">${rct(440, 20, 500, 180, 'transparent', 0, 'none')}</g>`;
}
const ROBIN_N12 = [214, 352, .9, false];

/* ---------- what happens, and when ---------- */
const RAIN_SECS_N12 = 6.6;
function restN12() {
  return { rain: 0, cloud: 0, band: [0, 0], front: 0, back: 546, deep: 0, gasp: false, splash: 0, flow: 0, seeds: null, scare: null, rail: null, bob: 0,
    man: { hands: HOLD_N12, sack: 'hands', face: LOOK_N12.tell, tilt: 0 }, frog: null };
}
function rainingN12(t) {
  const s = restN12(), e = easeN12, H = FIT_N12.H;
  s.flow = t;
  s.cloud = Math.sin(Math.PI * Math.min(1, t / .45)) * (t < .45 ? 1 : 0) + .5 * e(t, .3, .6) * (1 - e(t, 3.3, 3.8));
  s.rain = e(t, .25, .5) * (1 - e(t, 3.3, 3.8));
  s.band = [t > 3.6 ? mixN12(236, 830, e(t, 3.6, 4.5)) : 236, mixN12(236, 830, ((t - .5) / .85) ** 1.3 || 0)];
  if (t < .5) s.band[1] = 236;
  s.front = t < 1.15 ? 0 : mixN12(520, 850, e(t, 1.15, 1.85));
  s.back = mixN12(548, 860, e(t, 4.0, 4.9));
  s.deep = e(t, 1.7, 2.2) * (1 - e(t, 3.6, 4.5));
  s.gasp = t > 1.1 && t < 4.4;
  s.splash = t > 1.6 && t < 2.15 ? Math.sin(Math.PI * (t - 1.6) / .55) : 0;
  if (t > 4.95) s.front = 0;
  // ---- the farmer ----
  const up = e(t, .75, 1.05), grab = e(t, 2.55, 2.75), back = e(t, 4.7, 5.0);
  const slip = H * (.2 * e(t, 2.15, 2.5) - .34 * e(t, 2.82, 3.0) + .14 * e(t, 3.35, 3.6));
  const grip = gripN12(slip), mix = (A, B, u) => A.map((p, i) => [mixN12(p[0], B[i][0], u), mixN12(p[1], B[i][1], u)]);
  const m = s.man;
  m.hands = mix(mix(mix(HOLD_N12, EEK_N12, up), grip, grab), HOLD_N12, back);
  m.sack = up < .03 ? 'hands' : t < 2.55 ? 'hand' : back < .97 ? 'teeth' : 'hands';
  if (t > 2.12 && t < 4.72) m.slip = slip;
  m.face = t < .2 ? LOOK_N12.tell : t < .75 ? LOOK_N12.up : t < 3.5 ? LOOK_N12.eek : t < 4.7 ? LOOK_N12.phew : LOOK_N12.tell;
  s.bob = t > 1.7 && t < 4.3 ? 5 * Math.sin((t - 1.7) * 7) * (1 - e(t, 3.9, 4.3)) - 16 * Math.sin(Math.PI * e(t, 2.8, 3.25)) : t > 5 && t < 5.7 ? -7 * Math.abs(Math.sin((t - 5) * Math.PI * 4.3)) : 0;
  // ---- the seeds: lifted, carried off, and shaken out of the sack again ----
  s.seeds = SEEDS_N12.map(([x, y], i) => {
    const t0 = 1.5 + (i * .37 % 1) * .5, u = (t - t0) / (1.55 + (i * .53 % 1) * .5), home = { x, y, k: 1, on: false, turn: 0 };
    if (u <= 0) return home;
    if (u < 1) {
      const to = [596, 664, 736, 806, 872, 560, 700, 840, 930][i], v = u * u * .55 + u * .45;
      return { x: mixN12(x, to, v) + 12 * Math.sin(t * 4 + i * 2), y: mixN12(y, 850, v) + 4 * Math.sin(t * 9 + i), k: 1 + 1.55 * e(u, 0, .7), on: true, turn: 12 * Math.sin(t * 5 + i), wave: 34 * Math.sin(t * 13 + i * 1.7) };
    }
    const b = (t - 5.05 - i * .055) / .55;
    if (b <= 0) return Object.assign(home, { k: 0 });
    if (b >= 1) return home;
    return { x: mixN12(MAN_N12.x + 20, x, b), y: mixN12(540, y, b) - 90 * Math.sin(Math.PI * b), k: 1, on: false, turn: 300 * b };
  });
  // ---- the scarecrow and the fence: swept off, and then pop! up again ----
  const swept = (o, t0, t1, to, lean) => {
    if (t < t0) return null;
    const u = (t - t0) / (t1 - t0), v = u * u * .5 + u * .5;
    if (u < 1) return { x: mixN12(o.x, to[0], v), y: mixN12(o.y, to[1], v) + 5 * Math.sin(t * 7), k: 1 + .5 * v, turn: lean * e(u, 0, .3) + 9 * Math.sin(t * 5) * e(u, .1, .4) };
    const b = t - 5.05;
    if (b < 0) return { x: 0, y: 0, k: 0, turn: 0 };
    return { x: o.x, y: o.y, k: 1, tall: 1 - Math.exp(-7 * b) * Math.cos(b * 15), turn: 7 * Math.exp(-4 * b) * Math.sin(b * 17) };
  };
  s.scare = swept(SCARE_N12, 1.72, 3.5, [1090, 960], 62);
  s.rail = swept(RAIL_N12, 1.55, 2.9, [1180, 920], -14);
  return s;
}
// The frog's length: blorp, up he comes at the heel; he swims to the toes,
// looks round to see who was watching, and goes down again.
const SWIM_SECS_N12 = 4.3;
function swimmingN12(t) {
  const s = restN12(), e = easeN12, u = e(t, 1.0, 2.9), swim = t > .95 && t < 2.95;
  const [x, y] = atFootprint3(PUDDLE_N12, mixN12(-96, 66, u), mixN12(2, 4, u));
  const sink = t < .95 ? 62 * (1 - e(t, 0, .28)) + 8 * Math.sin(Math.PI * e(t, .28, .6)) + 62 * e(t, .8, .95) : swim ? 0 : 62 * (1 - e(t, 2.95, 3.15)) + 64 * e(t, 3.85, 4.1);
  s.frog = { x, y: y + 6, swim, sink, arm: (t - 1) * 620, kick: t * 9, ring: .6 + (t * 1.3 % 1) };
  return s;
}

/* ---------- putting the picture into the state s ---------- */
// (spill: where the channels run into it, the edge bulges up towards them.)
const MOUTHS_N12 = [330, 548, 868, 1096];
const wavyN12 = (x0, x1, y, t, amp, back, spill) => {
  let d = ''; const n = spill ? 44 : 12;
  for (let i = 0; i <= n; i++) { const x = mixN12(x0, x1, (back ? n - i : i) / n); d += `L${f(x)} ${f(y + amp * Math.sin(x / 47 + t * 5) + amp * .5 * Math.sin(x / 19 - t * 3) - (spill ? spill * MOUTHS_N12.reduce((m, q) => m + Math.exp(-(((x - q) / 34) ** 2)), 0) : 0))} `; }
  return d;
};
const MANLIES_N12 = new Map();
function poseN12(pg, s) {
  const all = c => pg.querySelectorAll(`.${c}_N12`), q = c => pg.querySelector(`.${c}_N12`);
  if (!q('man')) return;
  const tr = (c, v) => { const el = q(c); if (v) el.setAttribute('transform', v); else el.removeAttribute('transform'); };
  const show = (c, on) => all(c).forEach(el => { if (on) el.removeAttribute('display'); else el.setAttribute('display', 'none'); });
  show('rain', s.rain > .02); q('rain').setAttribute('opacity', f(s.rain));
  tr('cloud', s.cloud && `translate(650,62) scale(${f(100 + 7 * s.cloud) / 100},${f(100 - 8 * s.cloud) / 100}) translate(-650,-62)`);
  // the water in the channels, with foam at the front of it
  const [a, b] = s.band;
  q('band').setAttribute('y', f(a)); q('band').setAttribute('height', f(Math.max(0, b - a)));
  q('heads').innerHTML = b > a + 4 && b < 800 ? RUNS_N12.map((_, j) => { const p = atRunN12(j, b); if (!p) return ''; const w = Math.max(6, p[2] * .62); return [[-.7, 0], [0, .5], [.7, 0], [-.3, -.5], [.4, -.6]].map(([u, v], i) => circ(p[0] + u * w, p[1] + v * w * .6, w * (.5 + .1 * Math.sin(s.flow * 20 + i)), '#f2f8fa', 1.6, '#7fa6b6')).join(''); }).join('') : '';
  // the flood over the field: from its back edge down to its front
  const wet = s.front > s.back + 2;
  q('sheet').setAttribute('d', wet ? ('M' + wavyN12(-20, 1220, s.back, s.flow, 6, false, s.front > 700 && s.back < 560 ? 52 : 0).slice(1) + wavyN12(-20, 1220, Math.min(830, s.front), s.flow * 1.3, 9, true) + 'Z') : '');
  let d = '';
  if (wet) for (let i = 0; i < 26; i++) { const v = (i * .381 + s.flow * .55) % 1, y = mixN12(s.back + 12, 800, v), x = (i * 197.3) % 1180 + 10, l = 12 + 34 * v; if (y < s.front - 10) d += `M${f(x)} ${f(y)} q${f(l / 2)} ${f(-l * .22)} ${f(l)} 0 `; }
  q('crests').setAttribute('d', d);
  // round his knees
  const M = MAN_N12, line = M.y + 12 - s.deep * 116, round = s.deep > .12;
  q('knees').setAttribute('d', round ? `M${M.x - 150} 812 ` + wavyN12(M.x - 112, M.x + 112, line, s.flow, 3) + `L${M.x + 150} 812Z` : '');
  q('lap').setAttribute('d', round ? [-1, 1].map(k => { const x = M.x + k * FIT_N12.foot * M.k * 1.02; return `M${f(x - 40)} ${f(line + 5)} q40 -13 80 0 M${f(x - 26)} ${f(line + 14)} q26 9 52 0`; }).join(' ') : '');
  show('ooze', !wet); show('mud', s.deep < .5);
  show('splash', s.splash > .02); tr('splash', `translate(${M.x},${M.y}) scale(1.25,${f(s.splash * 150) / 100})`);
  show('gasp', s.gasp); show('calm', !s.gasp);
  tr('bob', s.bob && `translate(0,${f(s.bob)})`);
  // the farmer is only drawn again when he has moved
  const m = s.man, o = Object.assign({}, m, { hands: m.hands.map(p => p.map(v => Math.round(v / 2) * 2)) });
  if (o.slip !== undefined) o.slip = Math.round(o.slip / 2) * 2;
  const same = m.hands === HOLD_N12; if (same) o.hands = HOLD_N12;
  const key = JSON.stringify(o), man = q('farmer');
  if (man.dataset.now !== key) { man.dataset.now = key; if (!MANLIES_N12.has(key)) MANLIES_N12.set(key, farmerN12(o)); man.innerHTML = MANLIES_N12.get(key); }
  // the seeds
  SEEDS_N12.forEach(([x, y], i) => {
    const z = s.seeds ? s.seeds[i] : { x, y, k: 1, on: false, turn: 0 };
    tr('at' + i, `translate(${f(z.x)},${f(z.y)})` + (z.k !== 1 || z.turn ? ` rotate(${f(z.turn)}) scale(${f(z.k * 100) / 100})` : ''));
    show('arms' + i, z.on); show('face' + i, z.on);
    if (z.on) tr('wave' + i, `rotate(${f(z.wave)} 10 -2)`);
  });
  for (const [c, at] of [['scare', SCARE_N12], ['rail', RAIL_N12]]) {
    const z = s[c] || { x: at.x, y: at.y, k: 1, turn: 0 };
    tr(c, `translate(${f(z.x)},${f(z.y)})` + (z.turn ? ` rotate(${f(z.turn)})` : '') + (z.k !== 1 || z.tall !== undefined ? ` scale(${f(z.k * 100) / 100},${f(z.k * (z.tall === undefined ? 1 : z.tall) * 100) / 100})` : ''));
  }
  // the frog
  const F = s.frog;
  show('frog', !!F);
  if (F) {
    tr('frog', `translate(${f(F.x)},${f(F.y)})`);
    show('swim', F.swim); show('sit', !F.swim); show('kick', F.swim && Math.sin(F.kick * 2.4) > -.2);
    tr('sit', `translate(0,${f(F.sink)})`); tr('arm', `rotate(${f(F.arm)} 4 -6)`);
    tr('ring', `scale(${f(F.ring * 100) / 100})`);
  }
}

/* ---------- the taps ---------- */
let RUNNING_N12 = 0;
function runN12(c, what, secs, at, still) {
  const pg = c.pg, mine = ++RUNNING_N12, t0 = performance.now();
  pg.nowN12 = { what, mine };
  const on = () => pg.isConnected && pg.nowN12 && pg.nowN12.mine === mine;
  const stop = () => { pg.nowN12 = null; poseN12(pg, restN12()); };
  // with movement turned down: one still picture of it, and then back
  if (reduceMotion.matches) { poseN12(pg, at(still)); setTimeout(() => { if (on()) stop(); }, 3000); return; }
  const step = () => {
    if (!on()) return;
    const t = (performance.now() - t0) / 1000;
    if (t >= secs) return stop();
    poseN12(pg, at(t));
    requestAnimationFrame(step);
  };
  step();
}
// A word that belongs to one run, and isn't said if another has taken over.
function sayN12(c, x, y, text, size, ms) {
  const mine = c.pg.nowN12 && c.pg.nowN12.mine;
  c.later(() => { if (c.pg.nowN12 && c.pg.nowN12.mine === mine) c.pop(x, y, text, size); }, reduceMotion.matches ? 0 : ms);
}
function tapRainN12(c) {
  const now = c.pg.nowN12;
  if (now && now.what === 'rain') return;
  runN12(c, 'rain', RAIN_SECS_N12, rainingN12, 2.75);
  if (reduceMotion.matches) return sayN12(c, 738, 210, 'mmmf!', 54, 0);
  sayN12(c, 690, 200, 'SPLOSH!', 74, 250);
  sayN12(c, 262, 250, 'whoooosh!', 66, 950);
  sayN12(c, 1000, 596, 'bye-bye!', 46, 2150);
  sayN12(c, 738, 196, 'mmmmf!', 58, 2450);
  sayN12(c, 560, 320, 'hup!', 52, 2950);
  sayN12(c, 900, 330, 'phew.', 48, 3650);
  sayN12(c, 972, 320, 'plop!', 46, 5080);
}
function tapSwimN12(c) {
  const now = c.pg.nowN12;
  if (now) return;
  runN12(c, 'swim', SWIM_SECS_N12, swimmingN12, .6);
  sayN12(c, 900, 640, 'blorp!', 50, 60);
  if (reduceMotion.matches) return;
  sayN12(c, 1000, 650, 'splish, splash', 34, 1300);
  sayN12(c, 1076, 640, 'blub.', 40, 3850);
}

/* ---------- beside the words: before and after the rain ----------
   The same field twice. Tap it and the little cloud comes over the field on
   the left: the rain washes it, row by row, until it looks like the one on
   the right. Every seed in the rows ends up in the heap at the bottom. */
const VIG_N12 = (() => {
  const r = rng(122), from = [], to = [], lanes = [40, 84, 132, 178];
  for (let j = 0; j < 7; j++) for (let i = 0; i < 8; i++) from.push([53 + i * 25, 225 + j * 28 - 4.4 * Math.sin((15 + i * 25) / 206 * Math.PI)]);
  for (const [x] of from) to.push([48 + r() * 186, 386 + r() * 24, 38 + lanes.reduce((a, b) => Math.abs(b - (x - 38)) < Math.abs(a - (x - 38)) ? b : a)]);
  return { from, to };
})();
function vMudN12() {
  let s = vigSheet('Before and After the Rain', 413, 30);
  s += `<g data-tap="washN12" data-px="141" data-py="240">${rct(30, 84, 540, 376, 'transparent', 0, 'none')}`;
  s += fieldPanel4(38, false) + fieldPanel4(356, true);
  // the washed field, without its seeds, laid over the first one and let
  // down from the top; then the seeds, each on its own
  const washed = fieldPanel4(38, true).replace(/fp4b/g, 'fp4N12').replace(/<path d="[^"]*" fill="#f4d98c"[^>]*\/>/, '');
  s += `<g class="washed_N12" display="none"><clipPath id="letN12"><rect class="let_N12" x="30" y="90" width="222" height="100"/></clipPath><g clip-path="url(#letN12)">${washed}</g><g class="loose_N12">${VIG_N12.from.map(() => seeds4([[0, 0]], 1.25)).join('')}</g>`;
  s += `<clipPath id="wetN12"><rect x="38" y="98" width="206" height="318" rx="6"/></clipPath><g clip-path="url(#wetN12)"><g class="drops_N12">${[52, 78, 104, 130, 156, 182, 208, 232].map((x, i) => [0, 1, 2, 3, 4].map(k => ln(x, 120 + k * 70 + (i % 3) * 22, x - 4, 140 + k * 70 + (i % 3) * 22, '#4a6f8e', 2.6)).join('')).join('')}</g></g></g>`;
  s += note(300, 232, 'downhill', 24, 'middle') + straightArrow4(300, 250, 300, 378, 9);
  s += `<g class="vcloud_N12">${rainCloud4(300, 136, 74, 1) + [276, 292, 308, 324].map((x, i) => ln(x, 164 + (i % 2) * 7, x - 3, 180 + (i % 2) * 7, '#4a6f8e', 3)).join('')}</g>`;
  s += `<g class="was_N12">${note(141, 450, 'before', 27, 'middle')}</g><g class="is_N12" display="none">${note(141, 450, 'washed away!', 27, 'middle')}</g>` + note(459, 450, 'after', 27, 'middle');
  return s + '</g>';
}
// t: seconds since the tap, or nothing for the picture as it was.
function poseVigN12(pg, t) {
  const q = c => pg.querySelector(`.${c}_N12`), e = easeN12, off = t === undefined;
  if (!q('washed')) return;
  const see = (c, on) => on ? q(c).removeAttribute('display') : q(c).setAttribute('display', 'none');
  see('washed', !off); see('was', off || t < 2.6 || t > 5.2); see('is', !off && t >= 2.6 && t <= 5.2);
  if (off) { q('vcloud').removeAttribute('transform'); return; }
  const over = e(t, 0, .6) * (1 - e(t, 4.6, 5.2));
  q('vcloud').setAttribute('transform', `translate(${f(-159 * over)},${f(6 * over)}) translate(300,136) scale(${f(100 + 75 * over) / 100}) translate(-300,-136)`);
  const y = mixN12(190, 424, e(t, .8, 2.9));
  q('let').setAttribute('height', f(y - 90));
  q('drops').setAttribute('opacity', f(e(t, .5, .8) * (1 - e(t, 2.9, 3.2)))); q('drops').setAttribute('transform', `translate(0,${f(t * 330 % 70 - 70)})`);
  q('washed').setAttribute('opacity', f(1 - e(t, 5, 5.6)));
  const kids = q('loose').children;
  VIG_N12.from.forEach(([x, y0], i) => {
    const [tx, ty, lane] = VIG_N12.to[i], u = Math.max(0, Math.min(1, (y - y0) / 60)), v = Math.max(0, Math.min(1, (y - y0) / (424 - y0 + .1)));
    // over to the nearest channel, down it, and out into the heap
    const w = e(v, .7, 1), px = mixN12(mixN12(x, lane, e(u, 0, 1)), tx, w);
    if (y < y0) kids[i].setAttribute('display', 'none'); else kids[i].removeAttribute('display');
    kids[i].setAttribute('transform', `translate(${f(px)},${f(mixN12(y0, ty, v))})`);
  });
}
function tapWashN12(c) {
  const pg = c.pg;
  if (pg.washN12) return;
  pg.washN12 = true;
  const t0 = performance.now(), still = reduceMotion.matches;
  const stop = () => { pg.washN12 = false; poseVigN12(pg); };
  if (still) { poseVigN12(pg, 4); setTimeout(stop, 3000); return; }
  const step = () => {
    if (!pg.isConnected) return;
    const t = (performance.now() - t0) / 1000;
    if (t > 5.6) return stop();
    poseVigN12(pg, t);
    requestAnimationFrame(step);
  };
  step();
}
