/* =====================================================================
   PAGE 4: the prince forgives the mud, but only the farmer can forgive the
   turnips
   - helpers that page 5 uses too: turning a head, one body with several
     heads, moving a thing along an arc
   - the people of page 4, and the round picture of the splat
   - the page, and what the taps do
   - beside the words: Who Can Forgive It?
   ===================================================================== */

/* ---------- helpers for pages 4 and 5 ---------- */

// A head turned to one side: k -1 is all the way to the left of the picture, 1
// to the right. The face slides round, hair and hat stay where they are, and
// the far ear goes out of sight.
function turnedHeadN4(sp, cy, e, k) {
  const r = sp.headR, dx = f(k * r * (sp.beard ? .13 : .19));
  let s = head(sp, 0, cy, r, e);
  const slide = part => { if (part) s = s.replace(part, () => g(`translate(${dx},0)`, part)); };
  slide(face(0, cy, r, e));
  if (sp.beard) slide(pth(`M${f(-r * .28)} ${f(cy + r * .36)} Q0 ${f(cy + r * .24)} ${f(r * .28)} ${f(cy + r * .36)}`, 'none', r * .12, sp.hair));
  // the tall robber's moustache and stubble, and the bags under the farmer's
  // eyes, belong to the face too
  if (sp.more) {
    let extra = sp.more(0, cy, r, e || {});
    for (const stay of [stripyCap(0, cy, r), combOver(0, cy, r)]) extra = extra.replace(stay, '');
    slide(extra);
  }
  const far = k < 0 ? -1 : 1, ear = circ(far * r * .98, cy + r * .1, r * .2, sp.skin, 2);
  return s.replace(ear, circ(far * r * (.98 - .16 * Math.abs(k)), cy + r * .1, r * .2, sp.skin, 2));
}
const headYN4 = sp => -sp.H + sp.headR * 1.15;
// Someone with several heads, one showing at a time. heads is a list of
// [class, face, how far turned, tilt]; the first one shows before any tap.
// over: anything to draw on top of that head (a hand, a dollop of mud).
function headsN4(sp, o, heads) {
  const cy = headYN4(sp), plain = head(sp, 0, cy, sp.headR, undefined);
  const all = heads.map(([cls, e, k, tilt, over], i) => `<g class="${cls}${i ? ' offN4' : ''}">${g(tilt ? `rotate(${tilt} 0 ${f(cy + sp.headR)})` : '', turnedHeadN4(sp, cy, e, k || 0) + (over || ''))}</g>`).join('');
  return person(sp, Object.assign({}, o, { face: undefined })).replace(plain, () => `<g class="headN4">${all}</g>`);
}
// Show one of several drawings in the same place, and hide the others.
function showN4(where, all, one) {
  for (const cls of all) where.querySelectorAll('.' + cls).forEach(el => el.classList.toggle('offN4', cls !== one));
}
// Do something every frame for ms milliseconds: fn is given 0 at the start
// and 1 at the end. With reduced motion it goes straight to the end.
function runN4(c, ms, fn, done) {
  const t0 = performance.now(), end = () => { fn(1); if (done) done(); };
  if (reduceMotion.matches) return end();
  const step = now => {
    if (!c.pg.isConnected) return;
    const t = (now - t0) / ms;
    if (t >= 1) return end();
    fn(Math.max(0, t));
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
// Throw a thing from one place to another, up and over, spinning as it goes.
// a and b: [x, y, size, turn]; high: how far above the straight line it goes.
function throwN4(c, el, a, b, high, ms, done) {
  el.classList.remove('offN4');
  runN4(c, ms, t => {
    const at = i => a[i] + (b[i] - a[i]) * t;
    el.setAttribute('transform', `translate(${f(at(0))},${f(at(1) - high * 4 * t * (1 - t))}) rotate(${f(at(3))}) scale(${Math.round(at(2) * 1000) / 1000})`);
  }, done);
}

/* ---------- the people ---------- */
EXTRA_POSES.heartN4 = ({ sx, sy, side, H, shW }) => [[sx + side * H * .09, sy + H * .15], [side * shW * .2, sy + H * .09]];
EXTRA_POSES.pointN4 = ({ sx, sy, side, H }) => [[sx + side * H * .13, sy + H * .06], [sx + side * H * .265, sy + H * .015]];
EXTRA_POSES.meN4 = ({ sx, sy, side, H }) => [[sx + side * H * .13, sy + H * .12], [side * H * .06, sy + H * .05]];
EXTRA_POSES.noseN4 = ({ sx, sy, side, H, r, headCY }) => [[sx + side * H * .15, sy + H * .05], [side * r * .3, headCY + r * .34]];
// An open hand, palm up, reaching out to the right from the wrist at 0,0.
function openPalmN4(skin) {
  let s = limb('M2 -3 L9 -12', 5, skin);
  for (const [x, y] of [[21, -5], [23, -1], [22, 3.4], [18, 7]]) s += limb(`M5 ${f(y * .6)} L${x} ${y}`, 4.4, skin);
  return s + ell(3, 0, 8.6, 7.6, skin, 2.2) + ell(7, 0, 6, 5, skin, 0, 'none');
}
// One arm drawn again in front of the head: the forearm and a fist.
function frontArmN4(sp, pose, side) {
  const [e, h] = armAt(sp, pose, side);
  return limb(`M${f(e[0])} ${f(e[1])} L${f(h[0])} ${f(h[1])}`, sp.H * .06, sp.shirt) + circ(h[0], h[1], sp.H * .046, sp.skin, 2.2) + pth(`M${f(h[0] - 5)} ${f(h[1] - 3)} q3 4 0 7 M${f(h[0])} ${f(h[1] - 4)} q3 4 0 8`, 'none', 1.5);
}
// The prince: his own wind-blown cape, which can ripple.
const PRINCE_N4 = Object.assign({}, PRINCE, { back: G => `<g class="capeN4">${windyCape4(G)}</g>` });
// The dollop of mud on his nose, the drip running down from it, and his
// eyes, both trying to look at it.
function muddyNoseN4(stage) {
  const r = PRINCE.headR, cy = headYN4(PRINCE), dx = -r * .1;
  let s = '';
  if (stage === 'eyes') {
    for (const k of [-1, 1]) s += ell(dx + k * r * .36, cy + r * .02, r * .19, r * .22, '#fff', 1.4) + circ(dx + k * r * .27, cy + r * .09, r * .09, INK, 0, 'none');
  }
  s += `<g class="dripN4">${pth(`M${f(dx - 4)} ${f(cy + 7)} C${f(dx - 4)} ${f(cy + 20)} ${f(dx - 5)} ${f(cy + 25)} ${f(dx)} ${f(cy + 27)} C${f(dx + 5)} ${f(cy + 25)} ${f(dx + 4)} ${f(cy + 20)} ${f(dx + 4)} ${f(cy + 7)}Z`, MUD.mid, 1.6)}</g>`;
  return s + mudBlob(dx, cy + r * .24, r * .38, 412, MUD.mid, 2) + ell(dx - 3, cy + r * .14, 3, 1.8, 'rgba(255,245,220,.8)', 0, 'none');
}
function princeN4() {
  const calm = { L: 'heartN4', R: 'pointN4' }, kind = { eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' };
  const palm = (() => { const [, h] = armAt(PRINCE, 'pointN4', 1); return g(`translate(${f(h[0])},${f(h[1])}) rotate(-4)`, openPalmN4(PRINCE.skin)); })();
  let s = `<g class="calmN4">${headsN4(PRINCE_N4, { arms: calm }, [
    ['pKindN4', kind, -.8, -4],
    ['pAskN4', { eyes: 'open', look: 1, brows: 'normal', mouth: 'smile' }, .9, 4],
    ['pMudN4', { eyes: 'wide', brows: 'shock', mouth: 'small' }, -.5, 0, muddyNoseN4('eyes')],
    ['pHaN4', { eyes: 'closed', brows: 'normal', mouth: 'talk' }, -.5, -8]
  ])}${palm}</g>`;
  // wiping it off on his sleeve
  s += `<g class="wipeN4 offN4">${headsN4(PRINCE_N4, { arms: { L: 'noseN4', R: 'hip' } }, [['pWipeN4', { eyes: 'closed', brows: 'shock', mouth: 'flat' }, -.3, 0]])}<g class="rubN4">${frontArmN4(PRINCE, 'noseN4', -1)}</g></g>`;
  return s;
}
// The farmer, with his arms full of his own turnips. Nobody has ever asked him
// anything before.
const ARMFUL_N4 = [[-34, -138, -76, .74], [36, -140, 74, .74], [-17, -146, -44, .8], [19, -148, 42, .8], [1, -143, 2, .78]];
function farmerN4() {
  const load = armful(ARMFUL_N4.slice(0, 4)) + `<g class="slipN4">${armful(ARMFUL_N4.slice(4))}</g>`;
  const heads = (a) => [
    [a + 'StillN4', { eyes: 'wide', brows: 'shock', mouth: 'small' }, -.55, 0],
    [a + 'LookN4', { eyes: 'open', look: 1, brows: 'shock', mouth: 'small' }, .8, 3],
    [a + 'AskN4', { eyes: 'wide', brows: 'shock', mouth: 'say' }, -.3, -5],
    [a + 'SmileN4', { eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' }, -.5, 0]
  ];
  const [, h] = armAt(TURNIP_FARMER, 'meN4', 1);
  return `<g class="holdN4">${headsN4(TURNIP_FARMER, { arms: { L: 'armful4', R: 'armful4' }, between: load }, heads('f'))}</g>` +
    `<g class="pointN4 offN4">${headsN4(TURNIP_FARMER, { arms: { L: 'armful4', R: 'meN4' }, between: armful(ARMFUL_N4.slice(0, 4)) }, heads('m'))}<g class="tapChestN4">${g(`translate(${f(h[0])},${f(h[1])})`, g('scale(-1,1) rotate(14)', openPalmN4(TURNIP_FARMER.skin)))}</g></g>`;
}
function kingN4() {
  return headsN4(KING, { arms: { L: 'down', R: 'down' } }, [
    ['kStillN4', { eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' }, -.8, 0],
    ['kTurnN4', { eyes: 'open', look: 1, brows: 'shock', mouth: 'smile' }, .9, 3],
    ['kHaN4', { eyes: 'closed', brows: 'normal', mouth: 'smile' }, -.5, 0]
  ]);
}
// A robber, clutching his bare head and looking up at the prince in his cape.
function robberN4(sp, a) {
  return headsN4(sp, { arms: { L: 'clap4', R: 'clap4' } }, [
    [a + 'UpN4', { eyes: 'up', brows: 'shock', mouth: 'flat', jaw: 1 }, .5, 0],
    [a + 'GaspN4', { eyes: 'wide', brows: 'shock', mouth: 'flat', jaw: 1.35 }, .5, 0],
    [a + 'TurnN4', { eyes: 'open', look: 1, brows: 'shock', mouth: 'small' }, 1.1, 5],
    [a + 'GrinN4', { eyes: 'closed', brows: 'worried', mouth: 'grin' }, .5, 0]
  ]) + headHands4(sp);
}

/* ---------- the round picture: the splat at the bridge ---------- */
const MEM_N4 = [184, 186, 148];
function splatMemoryN4() {
  const [x, y, R] = MEM_N4;
  let s = rct(-R, -R, R * 2, R * 2, 'url(#skyDay)', 0, 'none') + pth(`M${-R} 30 C-60 20 60 34 ${R} 22 L${R} ${R} L${-R} ${R}Z`, '#adb862', 1.6, '#7a8a4a');
  s += pth(`M${-R} 62 C-60 54 60 70 ${R} 58 L${R} ${R} L${-R} ${R}Z`, '#8a6438', 2.2, '#5a3c22') + pth('M-110 92 q16 -7 32 0 M96 92 q12 -6 24 0 M-70 118 q14 -6 28 0', 'none', 2.2, '#b58a5a');
  for (const px of [-96, 92]) s += pth(`M${px - 22} 66 L${px} -30 L${px + 22} 66`, 'none', 8, INK) + pth(`M${px - 22} 66 L${px} -30 L${px + 22} 66`, 'none', 5, '#7a5630');
  const up = sp => fineLines(person(sp, { face: { eyes: 'open', look: 1, brows: 'cross', mouth: 'grin' }, arms: { L: 'hip', R: 'point' } }), 1.2);
  s += `<g class="bridgeN4">${g('translate(-74,-30) scale(.27)', up(ROBBER_TALL)) + g('translate(-26,-31) scale(.27)', up(ROBBER_SHORT))}</g>`;
  s += pth(`M${-R} -32 L${R} -38 L${R} -22 L${-R} -16Z`, '#a87a4a', 2.2);
  for (let i = -5; i < 6; i++) s += ln(i * 28, -34, i * 28, -20, SEPIA, 1.1, { opacity: .6 });
  for (const px of [-130, 74, 128]) s += timber(px - 4, -78, 8, 46, '#8a6038');
  for (const yy of [-72, -54]) s += ln(74, yy, R, yy - 2, INK, 7) + ln(74, yy, R, yy - 2, '#b0844f', 4);
  // the young man on his way down (only seen while it all happens again),
  // and the splash he made
  s += `<g class="fallN4 offN4">${g('translate(0,34) scale(.27)', fineLines(person(BOY_OLDER, { face: { eyes: 'wide', brows: 'shock', mouth: 'O' }, arms: { L: 'wave', R: 'wave' }, legs: 'hop' }), 1.2))}</g>`;
  s += `<g class="splashN4">${g('translate(44,92)', `<g class="splatN4">${g('translate(-44,-92)', mudSplash(44, 92, 88) + g('translate(38,92) scale(.38)', `<g class="kickN4">${legsUp()}</g>`) + ell(44, 98, 58, 10, '#8a6438', 1.8, '#5a3c22'))}</g>`)}</g>`;
  const ring = `<g clip-path="url(#memN4)">${s}</g>` + circ(0, 0, R + 6, 'none', 12, GOLD) + circ(0, 0, R, 'none', 2, SEPIA) + circ(0, 0, R + 12, 'none', 2, SEPIA);
  return circ(x + 22, y + R + 32, 13, '#fbf6ea', 2) + circ(x + 32, y + R + 56, 8, '#fbf6ea', 2) +
    `<clipPath id="memN4"><circle cx="0" cy="0" r="${R}"/></clipPath>` + g(`translate(${x},${y})`, `<g class="ringN4">${ring}</g>`);
}
// A flying lump of mud, its middle at 0,0.
function mudLumpN4(seed, r = 16) {
  return mudBlob(0, 0, r, seed, MUD.mid, 2) + ell(-r * .3, -r * .35, r * .26, r * .15, 'rgba(255,245,220,.8)', 0, 'none');
}

/* ---------- the page ---------- */
const AT_N4 = { prince: [556, 770, 2.12], farmer: [962, 772, 2.56], king: [742, 748, 2.12], tall: [190, 1060, 1.9], short: [386, 934, 1.9] };
// Page 4: “The robbers had once tipped the prince into the mud. ‘I forgive you
// for the mud,’ he told them. ‘But only the farmer can forgive you for the
// turnips.’” Low down among the turnips the two robbers look up at the prince in
// his cape and clutch their bare heads: in the round picture they have
// remembered where they saw him before. He has one hand on his own heart, and
// with the other he shows them who they have to ask: the farmer, with the sun
// behind him and his arms full of turnips, very surprised.
function pageN4() {
  const [fx, fy, fk] = AT_N4.farmer;
  let s = morningSky('skyN4', 760);
  // the sun is behind the farmer: he is the one who matters
  const cx = fx, cy = 420; let rays = '';
  for (let i = 0; i < 20; i++) { const a = i * Math.PI / 10 + .08, w = .066; rays += `M${cx} ${cy} L${f(cx + Math.cos(a - w) * 1300)} ${f(cy + Math.sin(a - w) * 1300)} L${f(cx + Math.cos(a + w) * 1300)} ${f(cy + Math.sin(a + w) * 1300)}Z`; }
  s += `<g class="raysN4">${pth(rays, 'rgba(255,246,208,.36)', 0, 'none')}${circ(cx, cy, 430, 'url(#sunGlow)', 0, 'none', { opacity: .95 })}</g>`;
  s += cloud(520, 84, 108) + cloud(1126, 120, 84);
  s += bareMountain(300, 694, 900, 250);
  s += pth('M-10 690 C300 678 800 694 1210 682 L1210 810 L-10 810Z', FARM_LOOK.autumn.ground, 2.4, FARM_LOOK.autumn.edge);
  s += pth('M-10 734 C300 722 800 740 1210 726 L1210 810 L-10 810Z', '#7a5030', 2.4, '#4f331c') + pth('M660 766 q30 -6 60 0 M1050 776 q30 -6 60 0', 'none', 2.6, '#a87a4a');
  const put = ([x, y, k], thin, inner) => g(`translate(${x},${y}) scale(${k})`, fineLines(inner, thin));
  s += ell(742, 750, 166, 13, 'rgba(44,30,70,.2)', 0, 'none') + `<g data-tap="askN4" data-hint="no">${put(AT_N4.king, .82, kingN4())}</g>`;
  // his turnips: a basket of them beside him
  s += ell(1128, 764, 84, 10, 'rgba(44,30,70,.24)', 0, 'none');
  for (const [x, y, a, k] of [[1100, 678, -38, 1.3], [1158, 680, 34, 1.3], [1128, 662, -4, 1.36]]) s += g(`translate(${x},${y}) rotate(${a}) scale(${k})`, fineLines(turnip(), .8));
  s += g('translate(1128,694) scale(.78,-1.24)', bushel4().replace('fill="url(#crossHatch)"', 'fill="none"'));
  s += ell(fx, fy + 2, 150, 15, 'rgba(44,30,70,.26)', 0, 'none');
  s += `<g data-tap="askN4" data-px="930" data-py="130"><g class="farmN4">${put(AT_N4.farmer, .6, farmerN4())}</g></g>`;
  s += ell(556, 774, 140, 13, 'rgba(44,30,70,.24)', 0, 'none');
  s += `<g data-tap="askN4" data-hint="no"><g class="princeN4">${put(AT_N4.prince, .64, princeN4())}</g></g>`;
  s += `<g data-tap="splatN4" data-px="186" data-py="60">${splatMemoryN4()}</g>`;
  s += `<g data-tap="jawN4" data-px="280" data-py="470"><g class="duckN4">${put(AT_N4.tall, .68, robberN4(TALL_JAW, 't'))}${put(AT_N4.short, .68, robberN4(SHORT_JAW, 's'))}</g></g>`;
  for (const [x, y, k] of [[46, 838, 1.9], [164, 850, 2.0], [292, 842, 1.9], [420, 850, 1.9]]) s += g(`translate(${x},${y}) scale(${k})`, fineLines(turnipPlant(4500 + x), .7));
  // things that only show while they fly: the splat bursting right out of its
  // frame, lumps of mud, and a dropped turnip
  s += '<g style="pointer-events:none">' + g(`translate(${MEM_N4[0] + 44},${MEM_N4[1] + 96})`, `<g class="boomN4">${mudSplash(0, 0, 230)}</g>`) + [1, 2, 3, 4, 5, 6].map(i => `<g class="lumpN4 lump${i}N4 offN4">${mudLumpN4(430 + i, i === 1 ? 19 : 12 + i * 2)}</g>`).join('') + `<g class="dropN4 offN4">${fineLines(turnip(), .62)}</g></g>`;
  return s;
}

/* ---------- what the taps do ---------- */
const HEADS_N4 = {
  p: ['pKindN4', 'pAskN4', 'pMudN4', 'pHaN4'], k: ['kStillN4', 'kTurnN4', 'kHaN4'],
  t: ['tUpN4', 'tGaspN4', 'tTurnN4', 'tGrinN4'], s: ['sUpN4', 'sGaspN4', 'sTurnN4', 'sGrinN4'],
  f: ['fStillN4', 'fLookN4', 'fAskN4', 'fSmileN4'], m: ['mStillN4', 'mLookN4', 'mAskN4', 'mSmileN4']
};
// Turn one person's head (who: a letter above, n: which head), with a little
// bounce as it goes.
function lookN4(c, who, n) {
  showN4(c.pg, HEADS_N4[who], HEADS_N4[who][n]);
  const el = c.pg.querySelector('.' + HEADS_N4[who][n]);
  if (el) c.once(el, 'snapN4', 300);
}
// Put everything back exactly as it was first drawn.
function restN4(c) {
  for (const who in HEADS_N4) showN4(c.pg, HEADS_N4[who], HEADS_N4[who][0]);
  showN4(c.pg, ['calmN4', 'wipeN4'], 'calmN4');
  showN4(c.pg, ['holdN4', 'pointN4'], 'holdN4');
  c.pg.querySelectorAll('.lumpN4, .dropN4, .fallN4').forEach(el => el.classList.add('offN4'));
  c.pg.querySelectorAll('.splashN4, .slipN4').forEach(el => el.classList.remove('offN4'));
  c.pg._busyN4 = false;
}
// One scene at a time on this page.
function beginN4(c) {
  if (c.pg._busyN4) return false;
  return c.pg._busyN4 = true;
}
// Who can forgive the turnips? One after another, every head turns to the
// farmer. He looks behind him, to see who they mean. “Me?” A turnip slides
// out of his arms, and they all nod.
function tapAskN4(c) {
  if (!beginN4(c)) return;
  const q = sel => c.pg.querySelector(sel);
  lookN4(c, 'p', 1); c.pop(520, 232, 'Ask him!', 46);
  c.later(() => lookN4(c, 's', 2), 420);
  c.later(() => lookN4(c, 't', 2), 620);
  c.later(() => lookN4(c, 'k', 1), 820);
  c.later(() => lookN4(c, 'f', 1), 1250);
  c.later(() => {
    showN4(c.pg, ['holdN4', 'pointN4'], 'pointN4'); lookN4(c, 'm', 2);
    c.once(q('.pointN4'), 'meN4', 1500);
    c.pop(1096, 156, 'Me?', 80);
    const [x, y, k] = AT_N4.farmer, [tx, ty, a, tk] = ARMFUL_N4[4];
    throwN4(c, q('.dropN4'), [x + tx * k, y + ty * k, tk * k, a], [812, 706, tk * k, -112], 90, 620, () => c.pop(790, 640, 'plop!', 38));
  }, 2150);
  c.later(() => { c.once(q('.princeN4'), 'nodN4', 900); c.once(q('.duckN4'), 'nodN4', 900); c.pop(330, 430, 'mm-hm!', 40); }, 3250);
  c.later(() => lookN4(c, 'm', 3), 3500);
  c.later(() => restN4(c), 4700);
}
// The splat, all over again. One lump of mud flies right out of the picture
// and lands on the prince's nose. He looks at it, wipes it off, and laughs:
// that is how you can tell he has forgiven them.
function tapSplatN4(c) {
  if (!beginN4(c)) return;
  const q = sel => c.pg.querySelector(sel), [mx, my] = MEM_N4, px = mx + 44, py = my + 84;
  const nose = [AT_N4.prince[0] - 4 * AT_N4.prince[2], AT_N4.prince[1] + (headYN4(PRINCE) + 5) * AT_N4.prince[2]];
  q('.splashN4').classList.add('offN4');
  c.once(q('.bridgeN4'), 'shoveN4', 500);
  throwN4(c, q('.fallN4'), [14, -60, 1, 0], [44, 70, 1, 540], 50, 620, () => {
    q('.fallN4').classList.add('offN4');
    q('.splashN4').classList.remove('offN4');
    c.once(q('.splatN4'), 'bigN4', 1300);
    c.once(q('.ringN4'), 'shakeN4', 500);
    c.once(q('.boomN4'), 'burstN4', 750);
    c.pop(490, 130, 'SPLAT!', 92);
    [[700, 90, 300], [470, 640, 180], [40, 560, 120], [330, 60, 90], [640, 690, 260]].forEach(([x, y, h], i) => {
      const el = q(`.lump${i + 2}N4`);
      throwN4(c, el, [px, py, .6, 0], [x, y, 1.1, 400], h, 700, () => el.classList.add('offN4'));
    });
    lookN4(c, 't', 1); lookN4(c, 's', 1);
    throwN4(c, q('.lump1N4'), [px, py, .5, 0], [nose[0], nose[1], 1, 360], 170, 850, () => {
      q('.lump1N4').classList.add('offN4');
      lookN4(c, 'p', 2);
      c.once(q('.calmN4'), 'dripsN4', 1300);
      c.pop(570, 216, 'plip!', 46);
    });
  });
  c.later(() => { showN4(c.pg, ['calmN4', 'wipeN4'], 'wipeN4'); c.once(q('.wipeN4'), 'rubbingN4', 800); c.pop(402, 318, 'wipe, wipe', 34); }, 2850);
  c.later(() => {
    showN4(c.pg, ['calmN4', 'wipeN4'], 'calmN4'); lookN4(c, 'p', 3);
    c.once(q('.princeN4'), 'laughN4', 1500);
    c.pop(520, 190, 'ha ha ha!', 52);
    lookN4(c, 'k', 2);
  }, 3650);
  c.later(() => { lookN4(c, 't', 3); lookN4(c, 's', 3); c.pop(290, 440, 'hee hee?', 38); }, 4250);
  c.later(() => restN4(c), 5300);
}
// The robbers: it's him!
function tapJawN4(c) {
  if (!beginN4(c)) return;
  lookN4(c, 't', 1); c.later(() => lookN4(c, 's', 1), 160);
  c.once(c.pg.querySelector('.duckN4'), 'nodN4', 900);
  c.pop(330, 440, 'it’s HIM!', 50);
  c.later(() => restN4(c), 1900);
}

/* ---------- beside the words: Who Can Forgive It? ---------- */
// The one it was done to is the one who can forgive it. The mud landed on the
// prince; the turnip came out of the farmer's patch. Each goes back to him,
// and to nobody else. Tap the mud: it goes to the prince, and he nods. Tap the
// turnip: it tries the prince, who shakes his head, and then it goes to the
// farmer, and he nods.
const VIG_N4 = { from: 110, to: 432, y: [172, 344] };
function bustN4(sp, cy, k, dy, cls, heads, extra) {
  const id = 'bust' + cls, x = VIG_N4.to;
  return `<clipPath id="${id}"><rect x="${x - 120}" y="${cy - 84}" width="240" height="152"/></clipPath><g clip-path="url(#${id})">${g(`translate(${x},${cy + dy}) scale(${k})`, fineLines(headsN4(sp, { arms: { L: 'down', R: 'down' } }, heads) + (extra || ''), .95))}</g>`;
}
function tickN4(x, y) {
  return circ(x, y, 23, '#5f9a3e', 2.4, SEPIA) + pth(`M${x - 11} ${y + 1} l8 9 l14 -19`, 'none', 6, '#fffdf4');
}
function crossN4(x, y) {
  return circ(x, y, 23, '#b3392f', 2.4, SEPIA) + pth(`M${x - 9} ${y - 9} l18 18 M${x + 9} ${y - 9} l-18 18`, 'none', 6, '#fffdf4');
}
function whoVigN4() {
  const { from, to, y } = VIG_N4;
  let s = vigSheet('Who Can Forgive It?', 4104, 30);
  const calm = { eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' };
  const row = (key, cy, inner) => `<g data-tap="${key}" data-px="${from}" data-py="${cy - 70}">${rct(34, cy - 84, 532, 156, '#fbf3df', 2.2, '#b79a6a', { rx: 14 })}${inner}</g>`;
  const way = cy => pth(`M176 ${cy} L292 ${cy}`, 'none', 7, '#c98a2f', { 'stroke-dasharray': '1 16' }) + pth(`M296 ${cy - 15} L322 ${cy} L296 ${cy + 15}Z`, '#c98a2f', 2.2, SEPIA);
  // the prince, with the mud still on him
  const mud = g('translate(9,-146)', mudBlob(0, 0, 16, 441, MUD.mid, 2) + pth('M-5 10 q3 20 6 22 q5 -4 5 -23Z', MUD.mid, 1.6)) + g('translate(-20,-166)', mudBlob(0, 0, 9, 443, MUD.mid, 1.8)) + g(`translate(14,${f(headYN4(PRINCE) + 5)})`, mudBlob(0, 0, 5, 442, MUD.mid, 1.6));
  s += row('mudVigN4', y[0], way(y[0]) + bustN4(PRINCE, y[0], 1.3, 234, 'pvN4', [['pvN4', calm, -.5, 0], ['pvNodN4', { eyes: 'closed', brows: 'normal', mouth: 'smile' }, -.3, 0], ['pvNoN4', { eyes: 'closed', brows: 'worried', mouth: 'flat' }, 0, 0]], mud) +
    `<g class="tick1N4">${tickN4(to + 92, y[0] - 48)}</g><g class="cross1N4 offN4">${crossN4(to + 92, y[0] - 48)}</g>`);
  // the farmer, behind the hole where the turnip was
  const gap = pth(`M${to - 122} ${y[1] + 71} C${to - 118} ${y[1] + 42} ${to - 60} ${y[1] + 36} ${to} ${y[1] + 37} C${to + 60} ${y[1] + 36} ${to + 118} ${y[1] + 42} ${to + 122} ${y[1] + 71}Z`, '#8a5c34', 2.2, SEPIA) + g(`translate(${to - 72},${y[1] + 48}) scale(.66)`, turnipPlant(61)) + g(`translate(${to},${y[1] + 50}) scale(1.05)`, turnipHole()) + g(`translate(${to + 72},${y[1] + 48}) scale(.66)`, turnipPlant(64));
  s += row('turnipVigN4', y[1], way(y[1]) + bustN4(TURNIP_FARMER, y[1], 1.27, 230, 'fvN4', [['fvN4', calm, -.5, 0], ['fvNodN4', { eyes: 'closed', brows: 'normal', mouth: 'grin' }, -.3, 0]]) + gap +
    `<g class="tick2N4">${tickN4(to + 92, y[1] - 48)}</g>`);
  // what was done
  s += `<g style="pointer-events:none"><g class="mudGoN4" transform="translate(${from},${y[0] + 26}) rotate(0) scale(1)">${mudSplash(0, 0, 84)}</g><g class="turnipGoN4" transform="translate(${from},${y[1] - 6}) rotate(0) scale(1.15)">${turnip()}</g></g>`;
  return s + note(300, 462, 'Ask the one you did it to.', 27, 'middle');
}
const VHEADS_N4 = [['pvN4', 'pvNodN4', 'pvNoN4'], ['fvN4', 'fvNodN4']];
// (the clip's id and its first head share a name, so look only for groups)
function vigRestN4(c) {
  const q = sel => c.pg.querySelector(sel), { from, y } = VIG_N4;
  VHEADS_N4.forEach(l => showN4(c.pg, l, l[0]));
  for (const cls of ['.tick1N4', '.tick2N4']) q(cls).classList.remove('offN4');
  q('.cross1N4').classList.add('offN4');
  q('.mudGoN4').setAttribute('transform', `translate(${from},${y[0] + 26}) rotate(0) scale(1)`);
  q('.turnipGoN4').setAttribute('transform', `translate(${from},${y[1] - 6}) rotate(0) scale(1.15)`);
  c.pg._vigBusyN4 = false;
}
function vigBeginN4(c) {
  if (c.pg._vigBusyN4) return false;
  for (const cls of ['.tick1N4', '.tick2N4']) c.pg.querySelector(cls).classList.add('offN4');
  return c.pg._vigBusyN4 = true;
}
function yesN4(c, list, tick) {
  showN4(c.pg, list, list[1]);
  c.once(c.pg.querySelector('.' + list[1]), 'yesN4', 1100);
  const el = c.pg.querySelector(tick);
  el.classList.remove('offN4');
  c.once(el, 'stampN4', 500);
}
function tapMudVigN4(c) {
  if (!vigBeginN4(c)) return;
  const q = sel => c.pg.querySelector(sel), { from, to, y } = VIG_N4;
  throwN4(c, q('.mudGoN4'), [from, y[0] + 26, 1, 0], [to, y[0] + 46, .55, 0], 50, 900, () => yesN4(c, VHEADS_N4[0], '.tick1N4'));
  c.later(() => throwN4(c, q('.mudGoN4'), [to, y[0] + 46, .55, 0], [from, y[0] + 26, 1, 0], 30, 700, () => vigRestN4(c)), 2500);
}
function tapTurnipVigN4(c) {
  if (!vigBeginN4(c)) return;
  const q = sel => c.pg.querySelector(sel), { from, to, y } = VIG_N4, el = q('.turnipGoN4');
  throwN4(c, el, [from, y[1] - 6, 1.15, 0], [to - 88, y[0] + 6, .9, 0], 40, 900, () => {
    showN4(c.pg, VHEADS_N4[0], 'pvNoN4');
    c.once(q('.pvNoN4'), 'noN4', 1000);
    q('.cross1N4').classList.remove('offN4'); c.once(q('.cross1N4'), 'stampN4', 500);
  });
  c.later(() => { q('.cross1N4').classList.add('offN4'); showN4(c.pg, VHEADS_N4[0], 'pvN4'); throwN4(c, el, [to - 88, y[0] + 6, .9, 0], [to - 88, y[1] - 8, .9, 0], 24, 800, () => yesN4(c, VHEADS_N4[1], '.tick2N4')); }, 2150);
  c.later(() => throwN4(c, el, [to - 88, y[1] - 8, .9, 0], [from, y[1] - 6, 1.15, 0], 30, 700, () => vigRestN4(c)), 4500);
}
