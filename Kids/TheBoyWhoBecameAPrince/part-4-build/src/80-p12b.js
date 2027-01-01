/* =====================================================================
   PAGE 12b · "I NEVER said that!"
   The third order, and the biggest. Close up, in front of the bare mountain:
   the farmer holds up the notice, the king leans in to read it, and the
   prince and the princess are looking at the king, because they know just
   what is coming.
   Tap the people (or the mud): the farmer shows the notice; the king breathes
   in, and in, and in; the other two look at each other and breathe in too;
   and all three shout together. The farmer's hat is blown right off, and it
   rolls away round the hills with the echo, smaller and smaller, and out of
   sight. It is quiet. A calf licks the seal. The hat comes down again.
   Tap the mountain, and it is as the farmer remembers it: the forest comes up
   golden green from the foot to the top, a soft rain falls on it, and all the
   brown water is one clear little brook. Then it fades back to stumps.
   Nobody says anything about the seal: that is for the child to notice.
   Everything is worked out from t, the seconds since the tap, so the picture
   always ends exactly as it began.
   (easeN12, mixN12, elbowN12 and rainLinesN12 are page 12's.)
   ===================================================================== */

/* ---------- where things are ---------- */
// The mountain's top edge, and its foot, where the field begins.
const ridgeN12b = x => 292 - 190 * Math.exp(-(((x - 790) / 330) ** 2)) - 34 * Math.exp(-(((x - 250) / 150) ** 2)) + 5 * Math.sin(x / 41);
const FOOT_N12b = 486;
// Where the trees stood: one place for each stump, row behind row, and in the
// memory one tree on each. [x, y, near (0 far to 1 close), which bunch]
const PLACES_N12b = (() => {
  const r = rng(1226), out = [], rows = 11;
  for (let j = 0; j < rows; j++) {
    const u = (j + .25) / (rows - .6), gap = 20 + 74 * u ** 1.3;
    let i = 0;
    for (let x = -16 + (j % 2) * gap * .5; x < 1226; x += gap, i++) {
      const X = x + (r() - .5) * gap * .4, top = ridgeN12b(X);
      out.push([X, top + 5 + (FOOT_N12b - 2 - top) * u ** 1.35 + (r() - .5) * 7, u, j * 10 + Math.floor(i / (j < 4 ? 8 : 4)), r()]);
    }
  }
  return out;
})();
// The channels the rain has cut, and the one that is a brook in the memory.
const RUNS_N12b = [
  [[[236, 262], [214, 320], [262, 392], [330, 480], [338, 600], [322, 700], [350, 860]], 5, 56],
  [[[520, 214], [548, 282], [506, 360], [556, 450], [538, 560], [552, 690], [530, 860]], 5, 54],
  [[[772, 112], [742, 196], [790, 286], [738, 372], [776, 470], [756, 600], [768, 860]], 5, 54],
  [[[968, 168], [1012, 246], [972, 330], [1018, 424], [1000, 540], [1034, 660], [1016, 860]], 5, 66]
];
const PEOPLE_N12b = {
  king: { sp: KING, x: 660, y: 934, k: 1.86, line: .62, swell: .25, lean: -2 },
  prince: { sp: PRINCE, x: 420, y: 934, k: 2.12, line: .58, swell: .12, lean: 3.5 },
  princess: { sp: PRINCESS, x: 892, y: 934, k: 2.05, line: .6, swell: .12, lean: -4 },
  farmer: { sp: FIELD_FARMER, x: 178, y: 934, k: 1.86, line: .62, swell: 0, lean: 0 }
};
const NOTICE_N12b = { x: 190, y: 646, k: .95, turn: -2 };

/* ---------- the people ----------
   Each is drawn in two pieces, the body and the head, so that the head can
   grow and the crown can fly. Their hands go wherever they are wanted. */
let HANDS_N12b = [[0, 0], [0, 0]];
EXTRA_POSES.handsN12b = ({ sx, sy, side, H }) => { const P = HANDS_N12b[side < 0 ? 0 : 1]; return [elbowN12([sx, sy], P, side, H), P]; };
// Anybody's measurements (feet at 0,0).
function fitN12b(sp) {
  const H = sp.H, r = sp.headR, head = -H + r * 1.15, sh = head + r * .92 + H * .03;
  return { H, r, head, sx: H * .1204, sy: sh + H * .03, waist: sh + H * sp.torso, neck: head + r * .9 };
}
// Where hands go, outwards and down from the shoulder, as parts of a height:
// standing and listening, breathing in, and shouting. Left hand, then right.
const REACH_N12b = {
  king: { rest: [[.006, .262], [.006, .262]], puff: [[.085, .29], [.085, .29]], roar: [[.15, -.25], [.15, -.25]] },
  prince: { rest: [[.006, .25], [.03, .285]], puff: [[.06, .3], [.03, .3]], roar: [[.1, -.29], [.075, -.14]] },
  princess: { rest: [[-.095, .225], [-.095, .225]], puff: [[.03, .3], [.06, .3]], roar: [[.075, -.14], [.15, -.27]] }
};
const MOUTH_N12b = '#7a2a24';
// A great big open mouth, singing rather than cross: a round one, with the
// top teeth and a pink tongue. big: 0 to 1.
function shoutN12b(cy, r, big) {
  const w = r * (.2 + .26 * big), y = cy + r * .36, h = r * (.12 + .66 * big);
  const d = `M${f(-w)} ${f(y + r * .02)} Q0 ${f(y - r * .1)} ${f(w)} ${f(y + r * .02)} C${f(w * 1.14)} ${f(y + h * .7)} ${f(w * .6)} ${f(y + h)} 0 ${f(y + h)} C${f(-w * .6)} ${f(y + h)} ${f(-w * 1.14)} ${f(y + h * .7)} ${f(-w)} ${f(y + r * .02)}Z`;
  let s = pth(d, MOUTH_N12b, 2.4);
  if (big < .3) return s;
  s += pth(`M${f(-w * .9)} ${f(y + r * .03)} Q0 ${f(y - r * .07)} ${f(w * .9)} ${f(y + r * .03)} L${f(w * .84)} ${f(y + h * .17)} Q0 ${f(y + h * .1)} ${f(-w * .84)} ${f(y + h * .17)}Z`, '#fffdf4', 0, 'none');
  return s + pth(`M${f(-w * .62)} ${f(y + h * .8)} C${f(-w * .56)} ${f(y + h * .5)} ${f(-w * .1)} ${f(y + h * .5)} 0 ${f(y + h * .6)} C${f(w * .1)} ${f(y + h * .5)} ${f(w * .56)} ${f(y + h * .5)} ${f(w * .62)} ${f(y + h * .8)} Q0 ${f(y + h * 1.06)} ${f(-w * .62)} ${f(y + h * .8)}Z`, '#e8858a', 0, 'none');
}
// Cheeks full of air, and lips pressed tight to keep it in. p: 0 to 1.
function cheeksN12b(sp, cy, r, p) {
  const q = r * (.14 + .2 * p); let s = '';
  for (const k of [-1, 1]) s += ell(k * r * (.56 + .1 * p), cy + r * .46, q * 1.08, q, sp.skin, 0, 'none') + ell(k * r * (.58 + .1 * p), cy + r * .48, q * .7, q * .6, '#e8836f', 0, 'none', { opacity: f(.3 + .35 * p) }) +
    pth(`M${f(k * r * (.56 + .1 * p) + k * q * .5)} ${f(cy + r * .46 - q * .88)} A${f(q * 1.08)} ${f(q)} 0 0 ${k > 0 ? 1 : 0} ${f(k * r * (.56 + .1 * p) - k * q * .5)} ${f(cy + r * .46 + q * .88)}`, 'none', 2.2);
  return s + ell(0, cy + r * .47, r * (.13 - .02 * p), r * (.1 - .03 * p), p > .75 ? '#c9705c' : MOUTH_N12b, 2.2);
}
// The hair the crown, the circlet or the hat leaves behind.
const BARE_N12b = {
  king: Object.assign({}, KING, { hat: null }), prince: PRINCE, princess: Object.assign({}, PRINCESS, { hat: null }),
  farmer: Object.assign({}, FIELD_FARMER, { more: (cx, cy, r) => FIELD_FARMER.more(cx, cy, r).replace(feltHat(cx, cy, r), '') })
};
// o.face, o.puff (cheeks, 0 to 1), o.shout (mouth, 0 to 1), o.rumpled: all the
// hair there is under the farmer's hat, or under the crown (as on page 13b)
function headN12b(who, o) {
  const sp = o.rumpled ? Object.assign({}, BARE_N12b[who], who === 'king' ? { more: KING_N13b.more } : { hairStyle: 'tousled' }) : BARE_N12b[who], F = fitN12b(sp), r = F.r, cy = F.head;
  let s = head(sp, 0, cy, r, o.face);
  if (o.puff > .05) s += cheeksN12b(sp, cy, r, o.puff);
  if (o.shout > .05) {
    s += shoutN12b(cy, r, o.shout);
    // his moustache, lifted out of the way
    if (sp.beard) s += pth(`M${f(-r * .04)} ${f(cy + r * .27)} C${f(-r * .28)} ${f(cy + r * .16)} ${f(-r * .5)} ${f(cy + r * .2)} ${f(-r * .7)} ${f(cy + r * .36)} M${f(r * .04)} ${f(cy + r * .27)} C${f(r * .28)} ${f(cy + r * .16)} ${f(r * .5)} ${f(cy + r * .2)} ${f(r * .7)} ${f(cy + r * .36)}`, 'none', r * .17, sp.hair);
  }
  return fineLines(s, PEOPLE_N12b[who].line);
}
// An open hand, its fingers spread, its wrist at 0,0, pointing up; r is half a
// palm wide, and the thumb is on the side k.
function spreadN12b(r, k, skin) {
  const fingers = [[-.62, -.5, -34], [-.24, -.82, -12], [.2, -.84, 10], [.6, -.56, 32]].map(([x, y, a]) => `M${f(x * r)} ${f(y * r)} l${f(Math.sin(a * Math.PI / 180) * r * 1.15)} ${f(-Math.cos(a * Math.PI / 180) * r * 1.15)}`).join(' ') + ` M${f(k * r * .5)} ${f(r * .1)} l${f(k * r * .95)} ${f(-r * .4)}`;
  return pth(fingers, 'none', r * .58 + 4.6, INK) + circ(0, -r * .1, r, skin, 2.3) + pth(fingers, 'none', r * .58, skin) + circ(0, -r * .1, r - 1.1, skin, 0, 'none');
}
// The king's, the prince's and the princess's hands, on top of the plain ones:
// fingers curled on a hip, or spread wide while they shout.
function mittsN12b(who, hands, roar) {
  const sp = PEOPLE_N12b[who].sp, r = sp.H * .0385;
  return hands.map(([x, y], i) => {
    const k = i ? 1 : -1, S = [k * fitN12b(sp).sx, fitN12b(sp).sy], e = elbowN12(S, [x, y], k, sp.H), a = Math.atan2(y - e[1], x - e[0]) * 180 / Math.PI + 90;
    if (roar > .5) return g(`translate(${f(x)},${f(y)}) rotate(${f(a)})`, spreadN12b(r, -k, sp.skin));
    return who === 'princess' ? '' : pth(`M${f(x - k * r * .9)} ${f(y - r * .2)} q${f(k * r * .5)} ${f(-r * .12)} ${f(k * r * .8)} ${f(r * .08)} M${f(x - k * r * .86)} ${f(y + r * .24)} q${f(k * r * .46)} ${f(-r * .08)} ${f(k * r * .74)} ${f(r * .1)} M${f(x - k * r * .6)} ${f(y + r * .62)} q${f(k * r * .3)} ${f(-r * .08)} ${f(k * r * .52)} ${f(r * .06)}`, 'none', 1.6);
  }).join('');
}
function bodyN12b(who, hands, roar) {
  HANDS_N12b = hands;
  const s = person(PEOPLE_N12b[who].sp, { arms: { L: 'handsN12b', R: 'handsN12b' }, tilt: .001 });
  // (the head comes last, in a group of its own: leave it off)
  return fineLines(s.slice(0, s.lastIndexOf('<g transform="rotate(0.001')) + (who === 'farmer' ? '' : mittsN12b(who, hands, roar || 0)), PEOPLE_N12b[who].line);
}
// Hands part of the way from listening (0) to breathing in (1) to shouting.
function reachN12b(who, puff, roar) {
  const R = REACH_N12b[who], F = fitN12b(PEOPLE_N12b[who].sp);
  return [0, 1].map(i => { const k = i ? 1 : -1, d = [0, 1].map(j => mixN12(mixN12(R.rest[i][j], R.puff[i][j], puff), R.roar[i][j], roar)); return [k * (F.sx + d[0] * F.H), F.sy + d[1] * F.H]; });
}
const hatOfN12b = who => { const sp = PEOPLE_N12b[who].sp, F = fitN12b(sp); return fineLines(who === 'farmer' ? feltHat(0, F.head, F.r) : sp.hat ? courtHat(sp, 0, F.head, F.r) : '', PEOPLE_N12b[who].line); };
// The farmer's hands, one on each side of the notice, in his own measure.
function holdN12b(n) {
  const M = PEOPLE_N12b.farmer, a = n.turn * Math.PI / 180;
  return [-1, 1].map(k => { const u = k * 117 * n.k, v = -16 * n.k; return [(n.x + u * Math.cos(a) - v * Math.sin(a) - M.x) / M.k, (n.y + u * Math.sin(a) + v * Math.cos(a) - M.y) / M.k]; });
}
// His fingers, in front of the paper's edge (on the notice's own measure).
function fingersN12b() {
  return [-1, 1].map(k => g(`translate(${k * 115},-16) scale(${k},1)`, pth('M14 -17 C4 -21 -8 -18 -13 -13 C-17 -9 -14 -4 -9 -5 C-15 -3 -16 4 -10 5 C-15 7 -14 14 -8 14 C-2 19 10 18 15 14Z', FIELD_FARMER.skin, 2.8) + pth('M-9 -5 h9 M-10 5 h10', 'none', 1.9))).join('');
}
// Everybody at home: how each of them looks while nothing is happening.
const CALM_N12b = {
  king: { face: { eyes: 'open', look: -1, lookDown: true, brows: 'puzzled', mouth: 'small' } },
  prince: { face: { eyes: 'open', look: 1, brows: 'normal', mouth: 'smile' } },
  princess: { face: { eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' } },
  farmer: { face: { eyes: 'open', look: 1, brows: 'worried', mouth: 'say' } }
};
function figureN12b(who) {
  const P = PEOPLE_N12b[who], F = fitN12b(P.sp), hands = who === 'farmer' ? holdN12b(NOTICE_N12b) : reachN12b(who, 0, 0);
  return g(`translate(${P.x},${P.y}) scale(${P.k})`, `<g class="${who}_N12b" transform="rotate(${P.lean})"><g class="${who}Body_N12b">${bodyN12b(who, hands)}</g><g class="${who}Head_N12b"><g class="${who}Face_N12b">${headN12b(who, CALM_N12b[who])}</g>` +
    `<g class="${who}Hat_N12b">${hatOfN12b(who)}</g></g></g>`);
}

/* ---------- the farmer's family, a little way off ---------- */
const FAMILY_N12b = [
  { sp: FIELD_WIFE, x: 1114, y: 648, k: .98, arms: { L: 'hip', R: 'down' } },
  { sp: FIELD_GIRL, x: 1146, y: 668, k: 1.04, arms: { L: 'clasp4', R: 'clasp4' } },
  { sp: FIELD_BOY, x: 1076, y: 670, k: 1.1, arms: { L: 'down', R: 'hip' } }
];
const MOODS_N12b = {
  calm: [null, { eyes: 'open', look: -1, brows: 'worried', mouth: 'small' }], wait: [null, { eyes: 'wide', brows: 'shock', mouth: 'small' }],
  ears: ['ear', { eyes: 'down', brows: 'shock', mouth: 'grin' }], up: ['up', { eyes: 'up', brows: 'normal', mouth: 'grin' }]
};
function familyN12b(mood) {
  const [pose, face] = MOODS_N12b[mood];
  return FAMILY_N12b.map((w, i) => g(`translate(${w.x},${w.y})${mood === 'ears' ? ' rotate(5)' : ''} scale(${w.k})`, ell(0, 2, w.sp.H * .2, 6, 'rgba(40,24,10,.35)', 0, 'none') + fineLines(person(w.sp, { arms: pose && !(mood === 'up' && !i) ? { L: pose, R: pose } : w.arms, face }), .84))).join('');
}

/* ---------- the calf ----------
   Her head and neck, side on, looking right. Her nose is about (52, 14). Her
   tongue comes out as far as it is wanted to. */
function calfN12b(lick, happy) {
  const W = '#fbf8f0', P = '#f0b4a8', B = '#6b4a2e';
  let s = pth('M-96 120 C-98 60 -76 16 -40 -14 L6 24 C-4 60 -2 90 2 120Z', W, 2.8) + pth('M-92 84 C-70 72 -44 84 -38 120 L-96 120Z', B, 0, 'none') + pth('M-96 120 C-98 60 -76 16 -40 -14', 'none', 2.8);
  // the tongue, long and pink, with its end turned up
  if (lick > .02) { const L = 26 + 66 * lick, d = `M36 30 C${f(48 + L * .3)} 40 ${f(40 + L * .7)} ${f(34 - 8 * lick)} ${f(44 + L)} ${f(20 - 30 * lick)}`; s += limb(d, 15, '#e8858a') + pth(d, 'none', 2, '#c05a66'); }
  // her far ear, her head, her patch, her pink nose
  s += g('translate(-12,-46) rotate(-58)', ell(12, 0, 19, 9, '#e6dfd0', 2.4));
  s += pth('M-46 -10 C-50 -40 -26 -56 -2 -48 C16 -42 30 -20 46 -12 C64 -6 66 22 50 32 C36 40 16 34 2 34 C-22 36 -42 18 -46 -10Z', W, 2.8);
  s += pth('M-44 -20 C-42 -44 -22 -54 -2 -48 C10 -44 18 -34 24 -26 C14 -8 -4 -4 -14 -12 C-26 -2 -40 -6 -44 -20Z', B, 0, 'none');
  s += pth('M34 -18 C60 -14 70 16 52 31 C42 37 30 34 27 26 C22 8 24 -8 34 -18Z', P, 2.6) + ell(50, 0, 3.6, 5, '#8a4a40', 0, 'none', { transform: 'rotate(-24 50 0)' }) + pth('M58 20 Q44 24 32 20', 'none', 2.2, '#8a4a40');
  s += pth('M-20 -50 C-18 -62 -6 -64 -2 -58 C6 -64 12 -54 6 -48 C-2 -42 -14 -42 -20 -50Z', W, 2.2);
  // one big eye, with long lashes
  s += happy ? pth('M-4 -18 Q6 -8 16 -18 M-4 -17 l-5 4 M5 -12 l-1 6', 'none', 3) : ell(6, -18, 9.6, 11.4, '#fff', 2.4) + ell(9.4, -16, 5.6, 7.4, INK, 0, 'none') + circ(11.4, -20, 2.2, '#fff', 0, 'none') + pth('M-2 -25 l-7 -4 M3 -29 l-4 -6', 'none', 2.4);
  // and her near ear, with a daisy behind it
  s += g('translate(-34,-28) rotate(-152)', `<g class="calfEar_N12b">${pth('M0 -8 C14 -20 40 -14 46 0 C36 12 12 14 0 8Z', W, 2.6) + pth('M8 -4 C18 -11 32 -8 38 0 C30 6 16 7 8 4Z', P, 0, 'none')}</g>`);
  return fineLines(s, 1);
}
const CALF_N12b = { x: 62, y: 742 };

/* ---------- the forest he remembers ---------- */
const GREENS_N12b = [['#4f7f45', '#7fa858'], ['#3f7350', '#6c9c62'], ['#6a9444', '#a3bd5c'], ['#8fa03e', '#c8c763'], ['#c99a3a', '#edcf74']];
// One tree, h tall, standing at x, y: a fir, or a round leafy one.
function treeN12b(x, y, h, pick) {
  const fir = pick < .56, [col, lit] = GREENS_N12b[fir ? (pick < .28 ? 0 : 1) : Math.min(4, 2 + Math.floor((pick - .56) / .44 * 3))], w = h * (fir ? .27 : .31), sw = Math.max(.9, h * .022), P = (u, v) => `${f(x + u * w)} ${f(y - v * h)}`;
  let s = rct(x - h * .035, y - h * .2, h * .07, h * .2, '#6b4a2e', sw * .8, '#3a2a16');
  if (fir) {
    s += pth(`M${P(0, 1)} C${P(-.12, .86)} ${P(-.34, .74)} ${P(-.5, .68)} L${P(-.26, .69)} C${P(-.4, .54)} ${P(-.62, .46)} ${P(-.78, .41)} L${P(-.46, .42)} C${P(-.6, .28)} ${P(-.84, .18)} ${P(-1, .12)} Q${P(0, .05)} ${P(1, .12)} C${P(.84, .18)} ${P(.6, .28)} ${P(.46, .42)} L${P(.78, .41)} C${P(.62, .46)} ${P(.4, .54)} ${P(.26, .69)} L${P(.5, .68)} C${P(.34, .74)} ${P(.12, .86)} ${P(0, 1)}Z`, col, sw, '#24402c');
    if (h > 34) s += pth(`M${P(-.02, .92)} C${P(-.1, .82)} ${P(-.22, .75)} ${P(-.32, .72)} L${P(-.08, .73)} C${P(-.2, .58)} ${P(-.38, .5)} ${P(-.54, .46)} L${P(-.2, .47)} C${P(-.34, .32)} ${P(-.56, .22)} ${P(-.74, .17)} L${P(-.1, .15)}Z`, lit, 0, 'none', { opacity: .85 });
    return s;
  }
  s += pth(`M${P(-.5, .24)} C${P(-1.1, .22)} ${P(-1.2, .5)} ${P(-.86, .58)} C${P(-1, .8)} ${P(-.56, .9)} ${P(-.34, .84)} C${P(-.2, 1.04)} ${P(.3, 1.02)} ${P(.4, .84)} C${P(.72, .9)} ${P(1.02, .76)} ${P(.86, .56)} C${P(1.2, .46)} ${P(1.06, .2)} ${P(.5, .24)} Q${P(0, .16)} ${P(-.5, .24)}Z`, col, sw, '#3a4a20');
  if (h > 34) s += pth(`M${P(-.72, .5)} C${P(-.86, .72)} ${P(-.5, .8)} ${P(-.28, .76)} C${P(-.14, .94)} ${P(.14, .92)} ${P(.22, .82)} C${P(.06, .66)} ${P(-.2, .66)} ${P(-.34, .52)} Q${P(-.56, .6)} ${P(-.72, .5)}Z`, lit, 0, 'none', { opacity: .85 });
  return s;
}
// The trees in bunches, far ones first. Each bunch grows up from its own foot.
const BUNCHES_N12b = (() => {
  const all = new Map();
  for (const p of PLACES_N12b) { if (!all.has(p[3])) all.set(p[3], []); all.get(p[3]).push(p); }
  return [...all.values()].map(list => {
    const near = list[0][2], x = list.reduce((m, p) => m + p[0], 0) / list.length, y = Math.max(...list.map(p => p[1]));
    return { list, near, x, y, at: .25 + 1.5 * (1 - near) + .22 * Math.sin(x * .7) ** 2 };
  });
})();
// Is there water here? (Nothing grows in the brook.)
const BROOK_N12b = alongCurve(RUNS_N12b[3][0], 40);
const byBrookN12b = (x, y, d) => BROOK_N12b.some(p => Math.abs(p[1] - y) < 12 && Math.abs(p[0] - x) < d);
// A deer come down to drink, her nose at the water, about 62 long.
function deerN12b() {
  const D = '#b9793f', L = '#e9d2ac';
  return pth('M10 -30 L8 0 M16 -30 L17 0 M44 -31 L42 0 M50 -31 L52 0', 'none', 5.6, '#4a2e18') + pth('M10 -30 L8 0 M16 -30 L17 0 M44 -31 L42 0 M50 -31 L52 0', 'none', 3.2, D) +
    pth('M8 -40 C18 -48 42 -47 54 -42 C60 -38 58 -26 50 -24 C38 -20 20 -20 10 -25 C4 -18 -4 -10 -9 -6 C-16 -3 -22 -4 -21 -8 C-14 -16 -4 -34 8 -40Z', D, 1.8, '#4a2e18') + pth('M54 -42 q8 2 6 9 q-5 0 -7 -3Z', '#fffdf4', 1.3, '#4a2e18') + pth('M14 -24 C26 -20 38 -20 48 -24', 'none', 3, L) +
    pth('M-7 -16 C-4 -24 4 -26 6 -24 C4 -18 -2 -14 -7 -16Z', D, 1.4, '#4a2e18') + circ(-11.5, -11.5, 1.3, INK, 0, 'none') + [[22, -37], [31, -39], [40, -37], [27, -32], [37, -31]].map(([x, y]) => circ(x, y, 1.5, L, 0, 'none')).join('');
}
function memoryN12b() {
  const r = rng(1229), ridge = []; for (let x = -10; x <= 1220; x += 24) ridge.push(`${x} ${f(ridgeN12b(x))}`);
  let s = `<defs><linearGradient id="oldSkyN12b" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="330"><stop offset="0" stop-color="#9cc8dc"/><stop offset=".6" stop-color="#f6e2b0"/><stop offset="1" stop-color="#ffe9a8"/></linearGradient><linearGradient id="oldHillN12b" gradientUnits="userSpaceOnUse" x1="0" y1="100" x2="0" y2="486"><stop offset="0" stop-color="#7d9a56"/><stop offset="1" stop-color="#5c8444"/></linearGradient><linearGradient id="oldFieldN12b" gradientUnits="userSpaceOnUse" x1="0" y1="480" x2="0" y2="800"><stop offset="0" stop-color="#d9bd58"/><stop offset="1" stop-color="#b98f34"/></linearGradient><radialGradient id="oldSunN12b" gradientUnits="userSpaceOnUse" cx="430" cy="120" r="620"><stop offset="0" stop-color="#fff3c0" stop-opacity=".9"/><stop offset=".3" stop-color="#ffdf8a" stop-opacity=".42"/><stop offset="1" stop-color="#ffcf6a" stop-opacity=".08"/></radialGradient></defs>`;
  s += rct(0, 0, 1200, 500, 'url(#oldSkyN12b)', 0, 'none') + northMountain(250, 330, 760, 236) + circ(430, 120, 44, '#fff6cf', 0, 'none');
  s += pth(`M${ridge.join(' L')} L1220 ${FOOT_N12b + 30} L-10 ${FOOT_N12b + 30}Z`, 'url(#oldHillN12b)', 2, '#3f6231');
  // the field, standing full of wheat
  s += pth(`M-10 ${FOOT_N12b} C200 476 420 494 640 484 C860 476 1040 490 1210 476 L1210 810 L-10 810Z`, 'url(#oldFieldN12b)', 2.6, '#7a5a20');
  let ears = '', stalks = '';
  for (let j = 0; j < 12; j++) { const u = j / 11, y = 500 + 300 * u ** 1.25, h = 15 + 34 * u; for (let x = -10 + r() * 14; x < 1210; x += h * (.5 + .2 * r())) { if (Math.abs(x - 1012) < 20 + 34 * u) continue; const q = (r() - .3) * h * .2; stalks += `M${f(x)} ${f(y + h * .5)} q0 ${f(-h * .6)} ${f(q)} ${f(-h)}`; ears += `M${f(x + q)} ${f(y - h * .45)} q${f(-h * .13)} ${f(-h * .22)} ${f(h * .04)} ${f(-h * .46)} q${f(h * .15)} ${f(h * .2)} ${f(-h * .04)} ${f(h * .46)}Z`; } }
  s += pth(stalks, 'none', 2, '#94772a') + pth(ears, '#f3d873', 1.2, '#94772a');
  // the one clear brook: a grassy bank, bright water, and a few stones
  const [p, a] = RUNS_N12b[3];
  const brook = pth(channelShape4(p, a, 40, 1.5), '#6f9a48', 2, '#3f6231') + pth(channelShape4(p, a, 40, .92), '#8fd0e8', 2.4, '#3f86a8') + `<path class="ripple_N12b" d="${smooth(p)}" fill="none" stroke="#f2fbff" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="16 26"/>` +
    BROOK_N12b.filter((_, i) => i % 7 === 4).map(([x, y, , u], i) => ell(x + (i % 2 ? 1 : -1) * (4 + 15 * u), y, 3 + 6 * u, 2 + 3.6 * u, '#b9b5a8', 1.4, '#5f5b50')).join('');
  s += BUNCHES_N12b.map(b => `<g class="bunch_N12b">${b.list.filter(p => !byBrookN12b(p[0], p[1], 15 + 22 * p[2]) && !(p[2] > .3 && p[0] > 905 && p[0] < 1000 && p[1] > 425 && p[1] < 475)).map(p => treeN12b(p[0], p[1], 32 + 84 * p[2], p[4])).join('')}</g>`).join('') + brook;
  s += g('translate(966,446) scale(-1.2,1.2)', deerN12b());
  // the sun through it, a soft rain, and birds
  s += rct(0, 0, 1200, 800, 'url(#oldSunN12b)', 0, 'none');
  s += `<g class="soft_N12b">${rainLinesN12(12261, 90, 26, 2.4, .8, 'fallN12b')}</g>`;
  s += `<g class="birds_N12b">${[[0, 0, 1], [-46, 22, .8], [-58, -20, .76], [-104, 8, .66], [-96, 46, .6]].map(([x, y, k], i) => g(`translate(${x},${y}) scale(${k})`, pth(i % 2 ? 'M-22 -4 Q-10 -14 0 0 Q10 -14 22 -4' : 'M-20 6 Q-10 -10 0 0 Q10 -10 20 6', 'none', 4.4, '#4a5a4a'))).join('')}</g>`;
  return s;
}

/* ---------- the picture ---------- */
function pNeverN12b() {
  const r = rng(1227), ridge = []; for (let x = -10; x <= 1220; x += 24) ridge.push(`${x} ${f(ridgeN12b(x))}`);
  let s = greySky4('skyN12b', .68, 330) + northMountain(250, 330, 760, 236);
  s += `<g class="cloud_N12b">${rainCloud4(330, 30, 560, 1) + rainCloud4(1060, 22, 420, 1)}</g>`;
  // the mountain, and a stump where every tree stood
  s += `<g class="hill_N12b">${pth(`M${ridge.join(' L')} L1220 ${FOOT_N12b + 30} L-10 ${FOOT_N12b + 30}Z`, '#c9ab78', 2, '#8a6a3c')}`;
  let far = '', tops = '', near = '';
  for (const [x, y, u] of PLACES_N12b) {
    const w = 4.4 + 12.5 * u;
    if (u > .34) { near += fineLines(stump(x, y, w), .45 + w / 34); continue; }
    far += `M${f(x - w)} ${f(y)} l${f(w * .14)} ${f(-w)} h${f(w * 1.72)} l${f(w * .14)} ${f(w)}Z`; tops += `M${f(x - w * .86)} ${f(y - w)} a${f(w * .86)} ${f(w * .32)} 0 1 0 ${f(w * 1.72)} 0 a${f(w * .86)} ${f(w * .32)} 0 1 0 ${f(-w * 1.72)} 0Z`;
  }
  s += pth(far, '#7a5636', 1.1, '#4a2e18') + pth(tops, '#e8c893', .9, '#4a2e18') + near + '</g>';
  // the field of mud, and the brown water coming down
  s += `<defs><linearGradient id="mudN12b" gradientUnits="userSpaceOnUse" x1="0" y1="480" x2="0" y2="800"><stop offset="0" stop-color="${MUD4.far}"/><stop offset="1" stop-color="${MUD4.near}"/></linearGradient></defs>`;
  s += pth(`M-10 ${FOOT_N12b} C200 476 420 494 640 484 C860 476 1040 490 1210 476 L1210 810 L-10 810Z`, 'url(#mudN12b)', 2.6, MUD4.edge) + oldFurrows4([[520, 90, 4], [566, 110, 6], [626, 140, 8], [706, 176, 10], [780, 200, 12]], 1228);
  s += channels4(RUNS_N12b, { shine: 2.6, col: '#b39c74' });
  for (let i = 0; i < 12; i++) { const x = r() * 1200, t = r(), y = 520 + t * 260, k = .6 + t * 1.3; if (x > 1040 && y > 680) continue; s += ell(x, y, 20 * k, 6 * k, MUD4.near, 1.4, MUD4.edge, { opacity: .7 }) + ell(x - 3 * k, y - 2.4 * k, 10 * k, 2 * k, '#c9b48f', 0, 'none', { opacity: .6 }); }
  // the same mountain as he remembers it, over the top
  s += `<g class="memory_N12b" display="none">${memoryN12b()}</g>`;
  s += `<g class="family_N12b">${familyN12b('calm')}</g>`;
  s += g('translate(1118,806) scale(2.5)', stump(0, 0, 26));
  // the shout, going out in rings behind them
  s += `<g class="rings_N12b"></g>`;
  // the prince and the princess, the king in front, and the farmer
  s += figureN12b('prince') + figureN12b('princess') + figureN12b('king') + figureN12b('farmer');
  const N = NOTICE_N12b;
  s += `<g class="notice_N12b" transform="translate(${N.x},${N.y}) rotate(${N.turn}) scale(${N.k})"><g class="flap_N12b">${orderO4('trees', { seal: false })}<g class="seal_N12b">${g('translate(4,102) rotate(-8)', jamSealO4(.92))}</g><g class="licked_N12b" display="none">${g('translate(4,102) rotate(-8)', lickedSealO4())}</g>${fingersN12b()}</g></g>`;
  s += `<g class="calf_N12b" transform="translate(${CALF_N12b.x},${CALF_N12b.y})">${calfN12b(.06)}</g>`;
  // the farmer's hat, when it is off and away
  s += `<g class="away_N12b" display="none">${g(`translate(0,${f(FIELD_FARMER.headR * .95 * 1.86)}) scale(1.86)`, fineLines(feltHat(0, 0, FIELD_FARMER.headR), .62))}</g>`;
  s += `<g class="glow_N12b" display="none">${rct(0, 0, 1200, 800, '#ffc95a', 0, 'none', { opacity: .13 })}</g>`;
  // tap the mountain for the forest, and anywhere else for the shout
  return `<g data-tap="neverN12b" data-px="655" data-py="470" data-hint="no">${s}</g>` +
    `<g data-tap="forestN12b" data-px="840" data-py="226">${pth(`M${ridge.join(' L')} L1220 400 L1010 400 L960 430 L800 430 L760 330 L560 330 L500 410 L360 410 L300 340 L-10 340Z`, 'transparent', 0, 'none')}</g>` +
    `<g data-tap="neverN12b" data-px="655" data-py="560">${rct(520, 340, 270, 450, 'transparent', 0, 'none')}</g>`;
}
const ROBIN_N12b = [1118, 724, .95, true];

/* ---------- what happens, and when ---------- */
const SECS_N12b = 8;
const SHOUT_N12b = 3.25;        // when they let it all out
function restN12b() {
  return { lean: 0, puff: { king: 0, prince: 0, princess: 0 }, roar: 0, shake: 0, hats: 0, notice: NOTICE_N12b, flap: 0, face: {}, family: 'calm', ring: 0, hill: 0, cloud: 0, farmer: 0, hat: null, calf: { x: 0, y: 0, lick: .06, happy: false }, licked: 0, memory: 0, grow: 0, soft: 0, bird: 0 };
}
// The hat's way round the hills: where it is, how big, and when.
const HATWAY_N12b = [[SHOUT_N12b + .08, 178, 402, 1], [3.7, 70, 232, .8], [4.05, 236, 236, .62], [4.5, 470, 232, .46], [4.95, 640, 148, .34], [5.3, 770, 92, .25], [5.5, 826, 114, .12]];
function hatN12b(t) {
  const W = HATWAY_N12b;
  if (t < W[0][0] || t > 7.35) return null;
  if (t < 5.5) {
    let i = 1; while (i < W.length - 1 && t > W[i][0]) i++;
    const [a, x0, y0, k0] = W[i - 1], [b, x1, y1, k1] = W[i], u = (t - a) / (b - a), hop = i > 1 ? 26 * k0 * Math.sin(Math.PI * u) : 0;
    return [mixN12(x0, x1, u), mixN12(y0, y1, i === 1 ? easeN12(u, -1, 1) * 2 - 1 : u) - hop, mixN12(k0, k1, u), (t - a) * -240 * (i === 1 ? 1 : 0) + (i > 1 ? -95 + (t - 3.7) * 430 : 0)];
  }
  if (t < 6.75) return [0, -200, .1, 0];
  const u = (t - 6.75) / .6;
  return [mixN12(250, 178, u), mixN12(-70, 402, u * u), 1, 24 * (1 - u) * Math.sin(u * 14)];
}
function shoutingN12b(t) {
  const s = restN12b(), e = easeN12, T = SHOUT_N12b, F = s.face;
  const calm = e(t, 4.75, 5.15), out = t >= T ? 1 - calm : 0;
  // ---- here, look ----
  const show = e(t, .05, .4) * (1 - e(t, 3.0, 3.2)), N = NOTICE_N12b;
  s.notice = { x: N.x + 10 * show, y: N.y - 26 * show + 5 * Math.sin(t * 16) * show * (t < .9 ? 1 : 0), k: N.k * (1 + .07 * show), turn: N.turn + 3 * show };
  s.lean = e(t, .15, .5) * (1 - e(t, .95, 1.3));
  if (t < .95) { F.king = { eyes: 'wide', brows: 'shock', mouth: 'O' }; if (t < .3) delete F.king; }
  // ---- in, and in, and in ----
  const gulp = (a, n) => { let p = 0; for (let i = 0; i < n; i++) p += e(t, a + i * .58, a + i * .58 + .34) / n; return p; };
  const hold = t < T ? 1 : 0;
  s.puff.king = gulp(1, 3) * hold; s.puff.prince = gulp(1.95, 2) * hold; s.puff.princess = gulp(2.02, 2) * hold;
  if (t > .95 && t < T) {
    F.king = { eyes: t > 2.1 ? 'wide' : 'up', brows: 'shock', mouth: 'flat' };
    F.prince = t < 1.45 ? { eyes: 'open', look: 1, brows: 'shock', mouth: 'smile' } : t < 2.5 ? { eyes: 'open', look: 1, brows: 'normal', mouth: 'grin' } : { eyes: 'wide', brows: 'shock', mouth: 'flat' };
    F.princess = t < 1.45 ? { eyes: 'open', look: -1, brows: 'shock', mouth: 'smile' } : t < 2.5 ? { eyes: 'open', look: -1, brows: 'normal', mouth: 'grin' } : { eyes: 'wide', brows: 'shock', mouth: 'flat' };
    F.farmer = { eyes: 'open', look: 1, brows: 'shock', mouth: 'small' };
    if (t > 1.6) s.family = 'wait';
  }
  s.shake = t > 2.7 && t < T ? 2.4 * Math.sin(t * 60) : t >= T && t < 4.5 ? 3.4 * Math.sin(t * 74) * (1 - e(t, 3.9, 4.5)) : 0;
  // ---- "I NEVER SAID THAT!" ----
  s.roar = t < T ? 0 : Math.min(1, (t - T) / .09) * (1 - calm);
  if (out > 0) {
    F.king = { eyes: 'wide', brows: 'shock' }; F.prince = F.princess = { eyes: 'down', brows: 'shock' };
    F.farmer = { eyes: 'wide', brows: 'shock', mouth: 'O' }; s.family = 'ears';
  }
  const h = t - T; s.hats = h > 0 && h < 1.5 ? Math.max(0, 4 * (h / 1.15) * (1 - h / 1.15)) + (h > 1.15 ? .09 * Math.sin((h - 1.15) / .35 * Math.PI) : 0) : 0;
  s.ring = h > 0 && h < 1.5 ? h : 0;
  s.flap = h > 0 && h < 1.6 ? (1 - h / 1.6) * Math.sin(t * 40) : 0;
  s.farmer = e(t, T, T + .12) * (1 - e(t, 4.4, 4.9));
  s.hill = h > 0 && h < 1.3 ? 6 * Math.abs(Math.sin(h * 15)) * (1 - h / 1.3) : 0;
  s.cloud = e(t, T, T + .5) * (1 - e(t, 5.6, 7.4));
  s.hat = hatN12b(t);
  // ---- round the hills it goes; they listen to it ----
  if (t > 4.95 && t < 7.3) {
    F.king = t < 5.5 ? { eyes: 'up', brows: 'normal', mouth: 'small' } : { eyes: 'open', look: -1, lookDown: true, brows: 'normal', mouth: 'small' };
    F.prince = t < 5.5 ? { eyes: 'up', brows: 'normal', mouth: 'smile' } : { eyes: 'open', look: -1, lookDown: true, brows: 'shock', mouth: 'smile' };
    F.princess = t < 5.5 ? { eyes: 'up', brows: 'normal', mouth: 'smile' } : { eyes: 'down', brows: 'normal', mouth: 'grin' };
    F.farmer = t < 6.7 ? { eyes: 'up', brows: 'worried', mouth: 'small' } : { eyes: 'up', brows: 'shock', mouth: 'O' }; s.family = 'calm';
  }
  // ---- and the calf has a lick ----
  const duck = e(t, T, T + .15) * (1 - e(t, 4.9, 5.4)), at = e(t, 5.4, 5.65) * (1 - e(t, 6.75, 7.1)), L = t - 5.65;
  s.calf = { x: 46 * at, y: 130 * duck + 4 * at, lick: L > 0 && L < 1.08 ? Math.max(.06, Math.sin((L % .36) / .36 * Math.PI)) : .06, happy: t > 6.73 && t < 7.5, up: L > 0 && L < 1.08 ? -14 * Math.sin((L % .36) / .36 * Math.PI) : 0 };
  s.licked = e(t, 5.85, 6.55) * (1 - e(t, 7.3, 7.85));
  return s;
}
const FOREST_SECS_N12b = 7.2;
function rememberingN12b(t) {
  const s = restN12b(), e = easeN12;
  s.memory = e(t, 0, .7) * (1 - e(t, 5.7, 7)); s.grow = t; s.soft = e(t, 2.7, 3.1) * (1 - e(t, 5, 5.5)); s.bird = t;
  if (t > .4 && t < 6.2) {
    s.face = { king: { eyes: 'up', brows: 'shock', mouth: 'O' }, prince: { eyes: 'up', brows: 'normal', mouth: 'grin' }, princess: { eyes: 'up', brows: 'normal', mouth: 'grin' }, farmer: { eyes: 'down', brows: 'normal', mouth: 'smile' } };
    s.family = 'up';
  }
  return s;
}

/* ---------- putting the picture into the state s ---------- */
const DRAWN_N12b = new Map();
function againN12b(el, key, draw) {
  if (!el || el.dataset.now === key) return;
  el.dataset.now = key;
  if (!DRAWN_N12b.has(key)) DRAWN_N12b.set(key, draw());
  el.innerHTML = DRAWN_N12b.get(key);
}
function poseN12b(pg, s) {
  const q = c => pg.querySelector(`.${c}_N12b`), step = v => Math.round(v * 12) / 12, hundredth = v => Math.round(v * 1000) / 1000;
  if (!q('king')) return;
  const tr = (c, v) => { if (v) q(c).setAttribute('transform', v); else q(c).removeAttribute('transform'); };
  const show = (c, on) => { if (on) q(c).removeAttribute('display'); else q(c).setAttribute('display', 'none'); };
  const roar = step(s.roar);
  for (const who of ['king', 'prince', 'princess']) {
    const P = PEOPLE_N12b[who], F = fitN12b(P.sp), p = step(s.puff[who]), side = who === 'king' ? 0 : who === 'prince' ? 1 : -1, face = s.face[who] || CALM_N12b[who].face;
    againN12b(q(who + 'Body'), who + 'B' + p + '/' + roar, () => bodyN12b(who, reachN12b(who, p, roar), roar));
    againN12b(q(who + 'Face'), who + 'H' + p + '/' + roar + (s.hats > .12) + JSON.stringify(face), () => headN12b(who, { face, puff: p, shout: roar, rumpled: who === 'king' && s.hats > .12 }));
    // they swell up like balloons, and lean back; then they lean out into it
    const g0 = s.puff[who], w = 1 + P.swell * g0 - .03 * s.roar, hh = 1 + (who === 'king' ? .085 : .05) * g0 + .015 * s.roar, a = P.lean * (1 - s.roar) + (who === 'king' ? -4 * s.lean + 3 * g0 * (1 - s.roar) : side * (1.5 * s.lean - 1.5 * g0 - 3.4 * s.puff.king - 3.4 * s.roar));
    tr(who, `translate(${f(s.shake * (s.puff[who] > .5 || s.roar ? .5 : 0))},0) rotate(${f(a)}) scale(${hundredth(w)},${hundredth(hh)})`);
    const hk = 1 + .07 * g0 + .13 * s.roar;
    tr(who + 'Head', hk === 1 ? '' : `translate(0,${f(F.neck)}) rotate(${f(side * -5 * s.roar)}) scale(${hundredth(hk)}) translate(0,${f(-F.neck)})`);
    tr(who + 'Hat', s.hats > .005 ? `translate(${f(side * -9 * s.hats)},${f(-44 * s.hats)}) rotate(${f((side || .6) * 16 * s.hats)} 0 ${f(F.head)})` : '');
  }
  // the farmer, his notice, and his hat
  const face = s.face.farmer || CALM_N12b.farmer.face, hands = holdN12b(s.notice).map(p => p.map(v => Math.round(v)));
  againN12b(q('farmerBody'), s.notice === NOTICE_N12b ? 'farmerB' : 'farmerB' + hands, () => bodyN12b('farmer', s.notice === NOTICE_N12b ? holdN12b(NOTICE_N12b) : hands));
  againN12b(q('farmerFace'), 'farmerH' + !!s.hat + JSON.stringify(face), () => headN12b('farmer', { face, rumpled: !!s.hat }));
  tr('farmer', s.farmer ? `rotate(${f(-3.4 * s.farmer)})` : '');
  tr('farmerHead', s.farmer ? `rotate(${f(-9 * s.farmer)} 0 -258)` : '');
  show('farmerHat', !s.hat); show('away', !!s.hat);
  if (s.hat) tr('away', `translate(${f(s.hat[0])},${f(s.hat[1])}) rotate(${f(s.hat[3])}) scale(${hundredth(s.hat[2])})`);
  const N = s.notice;
  tr('notice', `translate(${f(N.x - 16 * s.farmer)},${f(N.y)}) rotate(${f(N.turn - 3 * s.farmer)}) scale(${hundredth(N.k)})`);
  tr('flap', s.flap ? `skewY(${f(4 * s.flap)}) scale(${hundredth(1 - .03 * Math.abs(s.flap))},1)` : '');
  show('seal', s.licked < .99); q('seal').setAttribute('opacity', f(1 - s.licked)); show('licked', s.licked > .01); q('licked').setAttribute('opacity', f(s.licked));
  // the calf
  const C = s.calf, lick = Math.round(C.lick * 8) / 8 || .06;
  againN12b(q('calf'), 'calf' + lick + C.happy, () => calfN12b(lick, C.happy));
  tr('calf', `translate(${f(CALF_N12b.x + C.x)},${f(CALF_N12b.y + C.y + (C.up || 0))})`);
  // the shout itself, and what it does to the cloud, the stumps and the family
  q('rings').innerHTML = s.ring ? [0, .16, .32, .48].map(d => { const u = (s.ring - d) / .95; return u > 0 && u < 1 ? ell(655, 480, 120 + 760 * u, 90 + 560 * u, 'none', 17 * (1 - u) + 3, '#fff6d8', { opacity: f(.85 * (1 - u)) }) : ''; }).join('') : '';
  tr('hill', s.hill ? `translate(0,${f(-s.hill)})` : ''); tr('cloud', s.cloud ? `translate(0,${f(-64 * s.cloud)})` : '');
  againN12b(q('family'), 'family' + s.family, () => familyN12b(s.family));
  // the memory
  show('memory', s.memory > .01); show('glow', s.memory > .01);
  if (s.memory > .01) {
    q('memory').setAttribute('opacity', hundredth(s.memory)); q('glow').setAttribute('opacity', hundredth(s.memory));
    pg.querySelectorAll('.bunch_N12b').forEach((el, i) => {
      const b = BUNCHES_N12b[i], u = (s.grow - b.at) / .7, v = u <= 0 ? 0 : u >= 1 ? 1 : 1 - Math.exp(-5 * u) * Math.cos(u * 9) * (1 - u);
      if (v === 0) el.setAttribute('display', 'none'); else el.removeAttribute('display');
      if (v === 1) el.removeAttribute('transform'); else el.setAttribute('transform', `translate(0,${f(b.y)}) scale(1,${hundredth(v)}) translate(0,${f(-b.y)})`);
    });
    q('ripple').setAttribute('stroke-dashoffset', f(-s.grow * 46));
    q('soft').setAttribute('opacity', f(s.soft)); show('soft', s.soft > .01);
    tr('birds', `translate(${f(-60 + s.bird * 190)},${f(214 - 26 * s.bird + 8 * Math.sin(s.bird * 5))})`);
  }
}

/* ---------- the taps ---------- */
function runN12b(c, what, secs, at, still) {
  const pg = c.pg, t0 = performance.now();
  pg.nowN12b = what;
  const stop = () => { pg.nowN12b = null; poseN12b(pg, restN12b()); };
  // with movement turned down: one still picture of it, and then back
  if (reduceMotion.matches) { poseN12b(pg, at(still)); setTimeout(() => { if (pg.isConnected) stop(); }, 3600); return; }
  const step = () => {
    if (!pg.isConnected) return;
    const t = (performance.now() - t0) / 1000;
    if (t >= secs) return stop();
    poseN12b(pg, at(t));
    requestAnimationFrame(step);
  };
  step();
}
function tapNeverN12b(c) {
  if (c.pg.nowN12b) return;
  runN12b(c, 'never', SECS_N12b, shoutingN12b, SHOUT_N12b + .35);
  // (secs: how long a word stays, so that the echoes don't run into each other)
  const say = (x, y, text, size, at, secs) => c.later(() => { c.pop(x, y, text, size); if (secs) c.svg.lastElementChild.style.animationDuration = secs + 's'; }, at * 1000);
  if (reduceMotion.matches) return c.pop(625, 206, 'I NEVER SAID THAT!', 98);
  say(655, 318, 'hhhh…', 44, 1.05, .8); say(655, 304, 'hhhhh…', 56, 1.62, .8); say(655, 288, 'hhhhhhhh…', 70, 2.2, 1.1);
  say(625, 206, 'I NEVER SAID THAT!', 98, SHOUT_N12b, 1.25);
  say(262, 176, '…never said that…', 52, 4.3, 1.15); say(560, 140, '…said that…', 40, 4.85, 1.1); say(800, 76, '…that…', 29, 5.35, 1.1);
  say(356, 612, 'sluuuurp!', 50, 5.75, 1.3); say(186, 322, 'plop!', 52, 7.32, 1.2);
}
function tapForestN12b(c) {
  if (c.pg.nowN12b) return;
  runN12b(c, 'forest', FOREST_SECS_N12b, rememberingN12b, 4);
  if (reduceMotion.matches) return;
  c.later(() => c.pop(560, 150, 'pitter, patter…', 44), 2900);
  c.later(() => c.pop(1060, 380, 'trickle…', 40), 3900);
}

/* ---------- beside the words: a forest floor is a sponge ----------
   Something to try at home. The same jug of water is poured on a sloping
   board, and on a sloping board with a sponge on it. Off the bare board it all
   runs at once and fills the jar; the sponge drinks it, and lets it go a drop
   at a time. Moss, old leaves and soft earth full of roots do just the same.
   Tap it, and both are poured again. */
const SLOPE_N12b = { x: 48, y: 244, len: 176, deg: 23 };      // the board's top end, in each half
const JAR_N12b = { x: 214, y: 322, w: 58, h: 92 };
const LEFT_N12b = { bare: .86, sponge: .2 };                     // how full each jar is in the end
function jarN12b(id) {
  const { x, y, w, h } = JAR_N12b;
  return `<clipPath id="jar${id}N12b"><path d="M${x + 2} ${y} V${y + h - 12} Q${x + 2} ${y + h - 2} ${x + 12} ${y + h - 2} H${x + w - 12} Q${x + w - 2} ${y + h - 2} ${x + w - 2} ${y + h - 12} V${y}Z"/></clipPath>` +
    pth(`M${x} ${y} V${y + h - 12} Q${x} ${y + h} ${x + 12} ${y + h} H${x + w - 12} Q${x + w} ${y + h} ${x + w} ${y + h - 12} V${y}Z`, '#f3f7f2', 0, 'none') +
    `<g clip-path="url(#jar${id}N12b)"><g class="level${id}_N12b" transform="translate(0,${f(-h * LEFT_N12b[id])})">${rct(x, y + h, w, h, '#7fb6d6', 0, 'none') + ell(x + w / 2, y + h, w / 2, 4.5, '#b5dbec', 1.6, '#4a6f8e')}</g></g>` +
    pth(`M${x} ${y} V${y + h - 12} Q${x} ${y + h} ${x + 12} ${y + h} H${x + w - 12} Q${x + w} ${y + h} ${x + w} ${y + h - 12} V${y}`, 'none', 3, SEPIA) + ell(x + w / 2, y, w / 2 + 2, 5.5, 'none', 3, SEPIA) + pth(`M${x + 10} ${y + 18} V${y + 62}`, 'none', 4, '#ffffff', { opacity: .8 });
}
// The sponge, lying on the board: 104 long, 46 thick, its low end at x = 104.
const SPONGE_N12b = 'M4 0 C-5 -10 -4 -30 3 -40 C18 -49 34 -42 50 -46 C70 -50 88 -47 100 -40 C108 -30 108 -12 101 0Z';
function spongeN12b() {
  const r = rng(1230); let holes = '';
  for (let i = 0; i < 24; i++) { const x = 7 + (i * 4.15) % 94, y = -7 - ((i * 13.7) % 32), q = 2 + r() * 3.4; holes += ell(x, y, q, q * .8, 'rgba(120,76,20,.62)', 0, 'none'); }
  return `<clipPath id="soakN12b"><path d="${SPONGE_N12b}"/></clipPath>` + pth(SPONGE_N12b, '#f0c85e', 2.8, SEPIA) + `<g clip-path="url(#soakN12b)"><path class="soak_N12b" d="${soakN12b(1)}" fill="#7ab4d8" opacity=".88"/></g>` + holes + pth(SPONGE_N12b, 'none', 2.8, SEPIA);
}
// How far the water has got into it: in at the top, down, and along.
function soakN12b(u) { const x = 24 + 96 * u, y = -52 + 58 * u; return `M-10 -56 H${f(x)} C${f(x + 6)} ${f(y * .6 - 20)} ${f(x - 10)} ${f(y)} ${f(x * .62)} ${f(y + 4)} L-10 ${f(y)}Z`; }
// A small round picture of a hill: with trees, or with stumps.
function hillLensN12b(x, y, R, trees) {
  const id = 'lens' + (trees ? 'B' : 'A') + 'N12b', hill = `M${x - R} ${y + 22} Q${x - 10} ${y - 30} ${x + R} ${y + 20} V${y + R} H${x - R}Z`, at = [[-27, 10], [26, 10], [-10, 0], [11, 2], [-20, 24], [22, 26], [1, 21]];
  return `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${R}"/></clipPath><g clip-path="url(#${id})">${circ(x, y, R, trees ? '#dbe9ea' : '#ccd3d4', 0, 'none') + pth(hill, trees ? '#86ad5c' : '#c9ab78', 1.8, SEPIA) + at.map(([u, v], i) => trees ? treeN12b(x + u, y + v + 4, 36, [.1, .7, .3, .2, .9, .1, .75][i]) : stump(x + u, y + v + 4, 7)).join('')}</g>` + circ(x, y, R, 'none', 3.2, SEPIA);
}
function vSpongeN12b() {
  const B = SLOPE_N12b, half = (dx, sponge) => {
    const id = sponge ? 'sponge' : 'bare';
    let s = pth('M44 414 H284', 'none', 3, SEPIA);
    // the stack of blocks that holds the high end up
    s += [0, 1, 2, 3, 4].map(i => rct(62 + (i % 2) * 5, 384 - i * 29.4, 40, 29.4, ['#d8b27a', '#c99f66'][i % 2], 2.2, SEPIA)).join('') + jarN12b(id);
    let on = rct(-10, 0, B.len + 10, 13, '#b98a52', 2.8, SEPIA, { rx: 3 }) + pth(`M4 7 H70 M90 6 H${B.len - 14}`, 'none', 1.4, '#8a6230');
    if (sponge) on += g('translate(34,-1)', spongeN12b()) + `<path class="bead_N12b" d="M0 1 C-5 -1 -5 -9 2 -9 C10 -9 14 -3 13 1Z" fill="#7fb6d6" stroke="#4a6f8e" stroke-width="2" transform="translate(154,-1)"/>`;
    else on += `<path class="sheet_N12b" d="" fill="#8fc3de" stroke="#4a6f8e" stroke-width="2.2" stroke-linejoin="round"/>`;
    s += g(`translate(${B.x + 12},${B.y}) rotate(${B.deg})`, on);
    // what falls into the jar, and the jug
    s += `<path class="fall${id}_N12b" d="" fill="none" stroke="#7fb6d6" stroke-width="8" stroke-linecap="round"/><path class="pour${id}_N12b" d="" fill="none" stroke="#7fb6d6" stroke-width="10" stroke-linecap="round"/>`;
    s += `<g class="drop_N12b"${sponge ? ' transform="translate(238,352)"' : ' display="none"'}>${pth('M0 -10 C4 -3 6 1 6 4 A6 6 0 0 1 -6 4 C-6 1 -4 -3 0 -10Z', '#7fb6d6', 1.8, '#4a6f8e')}</g>`.replace('drop_N12b', sponge ? 'drop_N12b' : 'nodrop_N12b');
    s += g('translate(74,182)', `<g class="jug${id}_N12b" transform="rotate(38)">${g('scale(-1.02,1.02) translate(0,26)', jugN13())}</g>`);
    return g(`translate(${dx},0)`, s + hillLensN12b(228, 160, 45, sponge));
  };
  let s = vigSheet('A Forest Floor Is a Sponge', 1230, 32) + `<g data-tap="spongeN12b" data-px="300" data-py="200">${rct(30, 88, 540, 384, 'transparent', 0, 'none')}`;
  s += ln(300, 100, 300, 440, SEPIA, 1.6, { 'stroke-dasharray': '7 7', opacity: .6 }) + half(0, false) + half(270, true);
  s += note(160, 442, 'it all runs off', 25, 'middle') + note(432, 442, 'drip… drip… drip…', 25, 'middle');
  return s + note(300, 474, 'Moss, leaves and roots drink the rain.', 25, 'middle') + '</g>';
}
// t: seconds since the tap, or nothing for how it looks in the end.
function poseSpongeN12b(pg, t) {
  const q = c => pg.querySelector(`.${c}_N12b`), e = easeN12, T = t === undefined ? 99 : t, J = JAR_N12b, L = SLOPE_N12b.len;
  if (!q('soak')) return;
  const gone = 1 - e(T, 0, .5), now = T < .6;
  const level = (id, u) => q('level' + id).setAttribute('transform', `translate(0,${f(-J.h * LEFT_N12b[id] * u)})`);
  const pour = e(T, .9, 1.1) * (1 - e(T, 1.9, 2.05));
  for (const id of ['bare', 'sponge']) {
    q('jug' + id).setAttribute('transform', `rotate(${f(38 - 38 * e(T, .1, .4) * (1 - e(T, .55, .85)) + 24 * e(T, .75, .95) * (1 - e(T, 2, 2.4)))})`);
    q('pour' + id).setAttribute('d', pour > .05 ? `M101 ${f(T > 1.9 ? mixN12(182, 236, e(T, 1.9, 2.05)) : 182)} Q108 200 109 ${f(mixN12(186, id === 'bare' ? 258 : 224, e(T, .9, 1.02)))}` : '');
  }
  // the bare board: down it goes, all of it
  const front = mixN12(44, L + 4, e(T, 1, 1.35)), back = mixN12(36, L + 2, e(T, 1.95, 2.45)), run = T > 1 && T < 2.45;
  let d = '';
  if (run) { d = `M${f(back)} 0`; for (let x = back; x <= front; x += 9) d += ` L${f(x)} ${f(-9 - 2.6 * Math.sin(x / 9 - T * 24))}`; d += ` L${f(front)} 0Z`; }
  q('sheet').setAttribute('d', d);
  q('fallbare').setAttribute('d', T > 1.3 && T < 2.5 ? `M222 ${f(316)} Q236 320 238 ${f(J.y + J.h - 8 - J.h * .86 * e(T, 1.35, 2.5))}` : '');
  level('bare', now ? gone : e(T, 1.35, 2.5));
  // the sponge: in, and in, and only then a drop, and another
  q('soak').setAttribute('d', soakN12b(now ? 1 : e(T, 1, 2.9))); q('soak').setAttribute('opacity', f(.88 * (now ? gone : 1)));
  const at = [3, 3.75, 4.5, 5.2], n = at.filter(a => T > a + .5).length, a = at.find(a => T > a - .55 && T < a + .5);
  level('sponge', now ? gone : n / at.length);
  const bead = T > 6 ? 1 : a && T < a ? e(T, a - .55, a) : 0, u = a && T >= a ? (T - a) / .5 : -1;
  q('bead').setAttribute('transform', `translate(${f(138 + 24 * bead)},-1) scale(${f(Math.max(.01, bead) * 100) / 100})`);
  const drop = q('drop');
  if (T > 6 || u >= 0) { drop.removeAttribute('display'); drop.setAttribute('transform', `translate(238,${f(T > 6 ? 352 : mixN12(326, J.y + J.h - 14, u * u))})`); } else drop.setAttribute('display', 'none');
}
function tapSpongeN12b(c) {
  const pg = c.pg;
  if (pg.spongeN12b || reduceMotion.matches) return;
  pg.spongeN12b = true;
  const t0 = performance.now(), step = () => {
    if (!pg.isConnected) return;
    const t = (performance.now() - t0) / 1000;
    if (t > 6) { pg.spongeN12b = false; return poseSpongeN12b(pg); }
    poseSpongeN12b(pg, t);
    requestAnimationFrame(step);
  };
  step();
}

/* ---------- the corner: Boots hears it too ----------
   He is a long way ahead by now, standing in the giant's footprint he found on
   page 12. He has stopped and is listening, one paw behind his ear. Tap: the
   last of the echo comes along the road and nearly blows him over. */
Object.assign(CORNER_LIFE, {
  r12b: { h: 106, says: ['Who said that?', 'Not me!', 'Pardon?'], draw: () => {
    // he is drawn facing right, and turned round to look back along the road
    const ear = rdArm([-10, -55], [-30, -62], [-20, -84]), head = o => rdHead(5, -74, 20, o);
    const him = rdTail('M-12 -34 C-32 -34 -40 -50 -32 -64') + rdLeg([5, -32], [9, -26], [11, -6]) + rdArm([10, -54], [24, -46], [20, -33]) + catTorso([-3, -34], [2, -57], 14, 12, 1) + rdLeg([-7, -32], [-10, -26], [-11, -6]) +
      rdAt(2, -56, 'rdNod12b', rdDo('rdHush12b', head({ look: [.9, -.3], tilt: 8 })) + rdDo('rdBlast12b', head({ eyes: 'wide', talk: .55, tilt: -6 }))) + ear;
    const wave = (x, k) => `<g transform="translate(${x},-58)"><g class="rdWave12b" style="animation-delay:${k * 130}ms">${pth(`M0 ${-11 - k * 4} Q${12 + k * 3} 0 0 ${11 + k * 4}`, 'none', 3.4, '#8a5a2c')}</g></g>`;
    return rdPrint() + rdAt(8, -2, 'rdBlow12b', g('translate(8,-6) scale(-.86,.86)', him)) + wave(-52, 2) + wave(-44, 1) + wave(-37, 0); } }
});
