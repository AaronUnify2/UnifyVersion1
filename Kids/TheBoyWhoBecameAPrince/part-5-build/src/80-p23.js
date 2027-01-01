/* =====================================================================
   PAGE 23: ONE COIN GOES ALL THE WAY ROUND
   The raider mends the smith's fence, and the smith gives him a coin; the
   coin buys a loaf from the baker; the baker spends it at the smith's on a
   new bread shovel; and the goat breaks the fence, so off it goes again.
   Each tap is the next good step. The coin is always the brightest thing.
   The first part of this file is a way of moving people's arms and faces
   that pages 24, 30 and 31 use too (it is built on page 20's closeV20).
   ===================================================================== */

/* ---------- people that move ---------- */

// W describes somebody in a picture: { sp, x, y, k, face, l: [upper arm,
// forearm], w: how thick the arms are }. His hands are told where to go in
// his own space: feet at (0,0), facing right. This turns a place in the
// picture into that. face: which way he is facing at the time.
function ownV23(W, x, y, face = W.face) { return [(x - W.x) * face, y - W.y]; }
// An open hand, palm up, at the end of a forearm that runs down to (0,0).
function palmV23(r, skin) {
  return pth(bigV20('M-.72 -.7 C-.95 .2 -.85 1.35 -.5 1.9 C-.2 2.2 .2 2.1 .18 1.7 L.1 .8 C.45 1.15 .95 1.25 1.1 .9 C1.15 .5 .8 .1 .6 -.6 C.3 -.95 -.4 -.95 -.72 -.7Z', r), skin, 3.6, TP.ink) +
    pth(bigV20('M-.42 1.95 L-.3 1.2', r), 'none', 2.2, TP.ink);
}
// One arm of W. hands: { name: drawing }, of which the first shows. at:
// where the hand is to begin with (in his own space). tool: something held,
// drawn with the hand at (0,0), which is turned on its own; toolAt: how far.
function armV23(W, name, at, hands, o = {}) {
  const S = closeV20(W.sp, W.k).S, pose = reachV20(at[0] - S[0], at[1] - S[1], W.l[0], W.l[1], o.way || 1), r = W.w * .62;
  const list = hands || { fist: fistV20(r, W.sp.skin) };
  let hand = '';
  if (o.tool) hand += `<g class="${name}ToolV23" style="transform:rotate(${f((o.toolAt || 0) - pose[0] - pose[1])}deg)">${o.tool}</g>`;
  hand += Object.keys(list).map((q, i) => `<g class="${name}H_${q}V23"${i ? ' style="opacity:0"' : ''}>${list[q]}</g>`).join('');
  return g(`translate(${f(S[0])},${f(S[1])})`, armV20(W.sp, name, { l1: W.l[0], l2: W.l[1], w: W.w, pose, hand }));
}
// Moves that hand through keys: [milliseconds, [x, y, turn of the tool], how].
function moveV23(pg, W, name, keys, way = 1) {
  const S = closeV20(W.sp, W.k).S, A = [], B = [], T = [];
  let last = null;
  for (const [t, p] of betweenV20(keys)) {
    const a = reachV20(p[0] - S[0], p[1] - S[1], W.l[0], W.l[1], way);
    // never the long way round
    if (last !== null) { while (a[0] - last > 180) a[0] -= 360; while (a[0] - last < -180) a[0] += 360; }
    last = a[0];
    A.push([t, `rotate(${f(a[0])}deg)`]); B.push([t, `rotate(${f(a[1])}deg)`]); T.push([t, `rotate(${f((p[2] || 0) - a[0] - a[1])}deg)`]);
  }
  playV20(pg, pg.querySelector(`.${name}A`), 'transform', A);
  playV20(pg, pg.querySelector(`.${name}B`), 'transform', B);
  playV20(pg, pg.querySelector(`.${name}ToolV23`), 'transform', T);
}
// Which of a set of drawings shows when. names: their classes, in order;
// list: [milliseconds, which one].
function pickV23(pg, names, list) {
  const L = list.length > 1 ? list : [[0, list[0][1]], [1, list[0][1]]];
  names.forEach((n, i) => pg.querySelectorAll('.' + n).forEach(e => playV20(pg, e, 'opacity', L.map(([t, w]) => [t, w === i ? 1 : 0, 'step-end']))));
}
// A head with as many faces as you like, the first one showing. It nods
// about the neck (class name + 'HeadV23'). faces: what tpHead wants, and
// extra: more drawn over it.
function headV23(G, name, faces) {
  return g(`translate(${f(G.neck[0])},${f(G.neck[1])})`, `<g class="${name}HeadV23">${g(`translate(${f(-G.neck[0])},${f(-G.neck[1])})`, faces.map((q, i) => `<g class="${name}F${i}V23"${i ? ' style="opacity:0"' : ''}>${q.back ? g(`translate(${f(G.c[0])},${f(G.c[1])})`, q.back(G.r)) : ''}${G.head(q)}${q.extra ? g(`translate(${f(G.c[0])},${f(G.c[1])})`, q.extra(G.r)) : ''}</g>`).join(''))}</g>`);
}
function faceV23(pg, name, list) {
  const n = []; while (pg.querySelector(`.${name}F${n.length}V23`)) n.push(`${name}F${n.length}V23`);
  pickV23(pg, n, list);
}
// The way a thrown thing goes: from a to b by way of a point `high` above the
// line between them. more(u): anything to put after its place.
function throwV23(t0, t1, a, b, high, more = () => '') {
  const out = [];
  for (let i = 0; i <= 14; i++) { const u = i / 14; out.push([t0 + (t1 - t0) * u, `translate(${f(a[0] + (b[0] - a[0]) * u)}px,${f(a[1] + (b[1] - a[1]) * u - high * 4 * u * (1 - u))}px)${more(u)}`]); }
  return out;
}

/* ---------- who is here, and where ---------- */

const WHO_V23 = {
  raider: { sp: TP_DIGGERS[0], x: 556, y: 738, k: 2.5, face: 1, l: [104, 100], w: 27 },
  baker: { sp: TP_BAKER, x: 128, y: 764, k: 2.55, face: 1, l: [106, 104], w: 30 },
  smith: { sp: TP_SMITHS[1], x: 1086, y: 770, k: 2.5, face: -1, l: [112, 108], w: 30 }
};
// The top rail is nailed to the post on the left: how far it is tipped up,
// and how much of the nail is showing, before the first knock and after each.
const RAIL_V23 = { hinge: [1034, 548], post: 704, steps: [[7, 30], [4.6, 20], [2.3, 10], [0, 0]] };
function nailTopV23(i) { const [a, out] = RAIL_V23.steps[i]; return RAIL_V23.hinge[1] - 11 - Math.tan(a * Math.PI / 180) * (RAIL_V23.hinge[0] - RAIL_V23.post) - out; }
function nailV23(out) { return `translate(0px,${f(-out)}px)`; }
// The hammer's handle runs 84 from the hand to the middle of its head, and
// the head is 24 deep below that.
const HAFT_V23 = 84, UP_V23 = [56, -500, -112], READY_V23 = [72, -330, -58];
function hitV23(i) { return ownV23(WHO_V23.raider, RAIL_V23.post - HAFT_V23, nailTopV23(i) - 27).concat([0]); }
// Where the coin stops on its way: in the smith's hand, the raider's, the
// baker's.
const STOP_V23 = { smith: [912, 292], raider: [702, 392], sold: [412, 430], baker: [300, 408] };
const LOAF_V23 = [232, 592], BITE_V23 = [432, 434];
const PEELREST_V23 = 'translate(820px,408px) rotate(-90deg)';

/* ---------- things ---------- */

// The coin of page 21, with a glow round it.
function coinV23() {
  let rays = '';
  for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, q = (t, r) => `${f(Math.cos(t) * r)} ${f(Math.sin(t) * r)}`; rays += `M${q(a - .1, 42)} L${q(a, i % 2 ? 60 : 72)} L${q(a + .1, 42)}Z `; }
  return circ(0, 0, 50, TP.weld[1], 0, 'none', { opacity: .55 }) + `<g class="raysV23">${pth(rays, TP.weld[0], 2.4, TP.ink)}</g>` + coinV21(33);
}
// A loaf bigger than his head, 200 wide, its foot at (0,0). bites: 0, 1 or 2
// have been taken out of the right of it.
function loafV23(bites) {
  const crust = [
    'M-100 0 C-104 -74 -58 -116 0 -116 C58 -116 104 -74 100 0Z',
    'M-100 0 C-104 -74 -58 -116 0 -116 C22 -116 42 -110 58 -100 C40 -96 34 -80 46 -68 C26 -62 24 -40 44 -32 C36 -16 46 -4 62 0Z',
    'M-100 0 C-104 -74 -70 -108 -34 -113 C-48 -104 -48 -88 -34 -80 C-54 -72 -54 -48 -36 -42 C-50 -28 -44 -8 -26 0Z'
  ][bites];
  let s = tpShape(crust, 'weld', 'a', 4.6);
  const cuts = [[-58, -62], [-16, -76], [28, -74]].slice(0, 3 - bites);
  s += cuts.map(([x, y]) => pth(`M${x - 8} ${y + 20} C${x - 2} ${y} ${x + 8} ${y - 10} ${x + 20} ${y - 16}`, 'none', 9, TP.ink) + pth(`M${x - 8} ${y + 20} C${x - 2} ${y} ${x + 8} ${y - 10} ${x + 20} ${y - 16}`, 'none', 4, TP.weld[1])).join('');
  // the soft inside, where he has bitten it
  const soft = ['', 'M58 -100 C40 -96 34 -80 46 -68 C26 -62 24 -40 44 -32 C36 -16 46 -4 62 0', 'M-34 -113 C-48 -104 -48 -88 -34 -80 C-54 -72 -54 -48 -36 -42 C-50 -28 -44 -8 -26 0'][bites];
  if (bites) s += pth(soft, 'none', 17, TP.ink) + pth(soft, 'none', 10, TP.lime[0]);
  return s;
}
// A bread shovel: a long handle and a flat wooden blade, to the right. The
// hand holds it at (0,0).
function peelV23() {
  return tpLimb('M-196 0 L196 0', 11, 'walnut1') + tpShape('M176 -12 C196 -14 204 -40 226 -42 L322 -42 Q334 -42 334 -30 L334 30 Q334 42 322 42 L226 42 C204 40 196 14 176 12Z', 'oat', 'a', 4.6) + pth('M232 -22 L316 -22 M240 0 L322 0 M232 22 L316 22', 'none', 2.4, TP.oat[1]);
}
// The smith's hammer that he has lent: the hand at (0,0), the head out to
// the right, flat side down.
function hammerV23() {
  return tpLimb(`M-26 0 L${HAFT_V23} 0`, 10, 'walnut1') + tpShape(`M${HAFT_V23 - 21} -34 L${HAFT_V23 + 21} -34 L${HAFT_V23 + 24} 24 L${HAFT_V23 - 24} 24Z`, 'slate', 'a', 4.6) + pth(`M${HAFT_V23 - 10} -26 V16`, 'none', 4, TP.slate[1]);
}
// The smith's goat, standing side on, facing right; its feet at (0,0), its
// back 190 high. The head is a group of its own.
function goatV23() {
  let s = '';
  for (const [x, y] of [[-104, -2], [-74, 0], [52, -2], [84, 0]]) s += tpLimb(`M${x} -80 L${x + 2} -12`, 15, 'snow1') + tpShape(`M${x - 11} 0 L${x - 9} -16 L${x + 12} -16 L${x + 16} 0Z`, 'walnut', 'c', 3.6);
  s += tpShape('M-138 -150 C-160 -176 -166 -200 -152 -214 C-144 -196 -132 -186 -118 -180Z', 'snow', 'b', 4);
  s += tpShape('M-140 -84 C-162 -130 -140 -182 -90 -186 C-30 -192 30 -184 80 -194 C118 -170 118 -110 94 -80 L82 -62 L66 -76 L50 -56 L30 -72 L10 -54 L-12 -70 L-32 -54 L-54 -70 L-74 -54 L-94 -70 L-112 -56Z', 'snow', 'a', 4.4);
  s += tpShape('M-60 -190 C-20 -176 0 -140 -18 -112 C-44 -96 -84 -108 -92 -138 C-94 -164 -84 -182 -60 -190Z', 'walnut1', 'b', .01);
  let h = tpShape('M46 -182 C62 -226 86 -262 110 -278 L150 -222 C134 -190 122 -150 96 -126 C70 -128 48 -150 46 -182Z', 'snow', 'b', 4.4);
  h += tpLimb('M138 -290 C132 -334 104 -356 74 -348', 13, 'oat1') + tpLimb('M122 -286 C114 -330 84 -350 52 -338', 13, 'oat') + pth('M118 -302 l11 -5 M111 -318 l10 -8 M99 -331 l7 -10 M84 -338 l2 -12', 'none', 2.6, TP.inkLight);
  h += tpShape('M164 -208 C172 -186 168 -166 156 -150 C146 -164 140 -190 144 -212Z', 'snow1', 'c', 3.6);
  h += tpShape('M100 -268 C110 -298 148 -302 164 -284 C186 -268 210 -244 216 -226 C219 -210 204 -202 188 -208 C170 -212 150 -210 134 -220 C112 -230 96 -250 100 -268Z', 'snow', 'a', 4.4);
  h += tpShape('M112 -266 C90 -268 66 -258 56 -242 C78 -232 104 -236 120 -252Z', 'walnut1', 'b', 3.8);
  h += circ(156, -264, 11, TP.weld[1], 3.2, TP.ink) + pth('M150 -264 L162 -264', 'none', 5, TP.ink) + pth('M143 -277 Q156 -284 168 -274', 'none', 3, TP.ink) + pth('M204 -230 q5 2 7 7 M192 -210 C186 -218 176 -220 168 -218', 'none', 3.2, TP.ink);
  // a daisy it is eating
  h += pth('M198 -210 C214 -200 222 -198 232 -204', 'none', 4, TP.sage[0]);
  for (let a = 0; a < 360; a += 60) h += g(`translate(238,-208) rotate(${a})`, ell(0, -10, 4.6, 7, TP.snow[0], 2, TP.ink));
  h += circ(238, -208, 5.4, TP.weld[0], 2, TP.ink);
  return s + `<g class="goatHeadV23">${h}</g>`;
}
// A cheek stuffed with bread, and crumbs, for a head of size r at (0,0).
const fullV23 = r => tpShape(bigV20('M-.05 .3 C-.1 -.12 .62 -.14 .8 .2 C.94 .62 .6 .9 .3 .84 C.06 .8 -.05 .6 -.05 .3Z', r), 'oat', 'c', 3.4).replace(/fill="url[^"]*"/, `fill="${TP_SKIN[1]}"`) + pth(bigV20('M.66 .5 Q.8 .44 .92 .52', r), 'none', 3.4, TP.ink) + circ(r * .8, r * .78, 3.4, TP.weld[1], 1.6, TP.ink) + circ(r * .6, r * .96, 2.8, TP.weld[1], 1.6, TP.ink);

/* ---------- the picture ---------- */

function pageV23() {
  const W = WHO_V23, R = closeV20(W.raider.sp, W.raider.k, { stride: .7 }), B = closeV20(W.baker.sp, W.baker.k), M = closeV20(W.smith.sp, W.smith.k);
  let s = tpGround();
  // fields behind, and the village where everybody else is using coins too
  s += tpCloud(560, 116, 170, 'snow');
  s += tpHills([[-20, 420], [220, 380], [460, 404], [700, 372], [960, 400], [1220, 376]], 'sage1', 'a', 8, 2301);
  s += tpCottage(560, 424, { k: .62, smoke: true }) + tpCottage(690, 416, { k: .5, flip: true });
  s += tpHills([[-20, 560], [300, 540], [620, 556], [900, 540], [1220, 556]], 'sage', 'b', 10, 2302);
  s += rct(0, 690, 1200, 52, tpFill('oat1', 'c'), 0, 'none') + tpLine('M0 690 C200 684 420 696 640 690 C860 684 1040 694 1200 688', 3.6);

  // the bakehouse: its wall, its roof, and the oven with a fire in it
  let bake = tpShape('M-20 196 L330 196 L330 700 L-20 700Z', 'lime', 'b', 4.4) + tpLimb('M322 200 L322 640', 15, 'walnut') + tpLimb('M0 330 L322 330', 11, 'walnut');
  bake += tpShape('M-20 92 L286 92 C330 120 352 168 366 214 C350 226 334 214 320 224 C300 212 284 226 264 216 C244 226 226 212 206 222 C186 212 166 226 146 216 C126 226 106 212 86 222 C66 212 46 226 26 216 L-20 222Z', 'weld1', 'c', 4.6);
  for (let x = 10; x < 320; x += 34) bake += pth(`M${x} 104 L${x + 12} 204`, 'none', 2.6, tpDarker(TP.weld[1], .35));
  const mouth = 'M326 560 L326 512 A52 52 0 0 1 430 512 L430 560Z';
  bake += tpStones(286, 470, 560, 704, 36) + tpLine('M286 704 L286 560 L470 560 L470 704Z', 4.6);
  bake += tpShape('M288 560 C284 420 330 366 378 366 C426 366 472 420 468 560Z', 'oat1', 'c', 4.8) + pth('M312 440 q16 -34 42 -46 M440 470 q-4 -24 -16 -40', 'none', 3, TP.inkLight);
  bake += pth(mouth, tpFill('walnut', 'c'), 0, 'none') + g('translate(378,560) scale(.5,.44)', `<g class="lickV23">${flamesV21(.9, ['madder', 'tawny', 'weld'])}</g>`) + tpLine(mouth, 6);
  s += bake;
  // the smith's stall: an awning, and his tools for sale under it
  let stall = tpLimb('M746 100 L746 700 M1188 100 L1188 700', 15, 'walnut') + tpLimb('M746 190 L1188 190', 10, 'walnut');
  stall += g('translate(776,236)', pth('M-19 -36 C-26 6 26 6 19 -36', 'none', 17, TP.ink) + pth('M-19 -36 C-26 6 26 6 19 -36', 'none', 10, TP.slate[1]) + pth('M-17 -24 l4 0 M-14 -10 l4 -2 M0 -4 l0 -4 M14 -10 l-4 -2 M17 -24 l-4 0', 'none', 3, TP.ink));
  for (let i = 0; i < 8; i++) { const x = 720 + i * 62; stall += tpShape(`M${x} 84 L${x + 62} 84 L${x + 62} 142 Q${x + 31} 168 ${x} 142Z`, i % 2 ? 'snow' : 'madder', 'c', 4); }
  s += stall + tpLimb('M708 84 L1210 84', 11, 'walnut');
  // (the new bread shovel, waiting to be bought)
  s += `<g class="peel0V23" style="transform:${PEELREST_V23}">${peelV23()}</g>`;

  // the smith, behind his fence, holding up the coin
  const smiles = [{ eyes: 'open', mouth: 'smile' }, { eyes: 'shut', mouth: 'smile' }, { eyes: 'big', mouth: 'o' }];
  s += g(`translate(${W.smith.x},${W.smith.y}) scale(-1,1)`, `<g class="sBobV23">${armV23(W.smith, 'sf', [112, -250])}${M.legs}${M.body}${headV23(M, 's', smiles)}${armV23(W.smith, 'sn', ownV23(W.smith, 936, 330), { palm: palmV23(18, W.smith.sp.skin), fist: fistV20(18, W.smith.sp.skin) })}</g>`);
  // the goat, and the fence it is so fond of
  s += g('translate(1034,742) scale(-1,1)', `<g class="goatV23">${goatV23()}</g>`);
  const [hx, hy] = RAIL_V23.hinge, px = RAIL_V23.post;
  let fence = tpLimb(`M${px - 40} 654 L1220 650`, 17, 'walnut1');
  const post = x => tpShape(`M${x - 17} 742 L${x - 17} ${hy + 12} L${x + 17} ${hy + 12} L${x + 17} 742Z`, 'walnut', 'c', 4.6) + pth(`M${x - 4} ${hy + 30} V720`, 'none', 2.6, TP.inkLight) + circ(x, 653, 4.6, TP.ink, 0, 'none');
  fence += post(px) + post(hx) + post(1190);
  fence += tpLimb(`M${hx + 30} ${hy + 2} L1220 ${hy}`, 20, 'walnut1');
  // (the nail goes down behind the rail)
  const nail = pth('M0 2 V-14', 'none', 12, TP.ink) + pth('M0 2 V-14', 'none', 6, TP.slate[1]) + tpShape('M-14 -2 L14 -2 L13 7 L-13 7Z', 'slate1', 'c', 3.4) + pth('M0 6 V44', 'none', 12, TP.ink) + pth('M0 6 V44', 'none', 6, TP.slate[1]);
  fence += g(`translate(${hx},${hy})`, `<g class="railV23" style="transform:rotate(${RAIL_V23.steps[0][0]}deg)">${g(`translate(${-hx},${-hy})`, g(`translate(${px},${hy - 16})`, `<g class="nailV23" style="transform:${nailV23(RAIL_V23.steps[0][1])}">${nail}</g>`) + tpShape(`M${px - 52} ${hy - 12} L${hx + 26} ${hy - 12} L${hx + 26} ${hy + 12} L${px - 52} ${hy + 12}Z`, 'oat', 'a', 4.6) + pth(`M${px - 30} ${hy} H${px + 90} M${px + 140} ${hy - 3} H${hx - 30}`, 'none', 2.4, TP.oat[1]))}</g>`) + circ(hx, hy, 5, TP.ink, 0, 'none');
  s += fence;

  // the baker, behind his counter
  const wide = (q) => g('scale(1.14,1)', q);
  s += g(`translate(${W.baker.x},${W.baker.y})`, `<g class="bBobV23">${armV23(W.baker, 'bf', [126, -232])}${wide(B.legs + B.body)}${headV23(B, 'b', smiles)}</g>`);
  // the raider, who turns round from the fence to the baker and back
  const rest = [READY_V23[0], READY_V23[1]];
  const chew = { eyes: 'shut', extra: fullV23 }, faces = [{ eyes: 'open', mouth: 'line' }, { eyes: 'shut', mouth: 'line' }, { eyes: 'big', mouth: 'smile' }, { eyes: 'shut', mouth: 'o' }, chew, { eyes: 'big', extra: fullV23 }];
  const hands = { fist: fistV20(17, W.raider.sp.skin) };
  const body = g(`translate(${W.raider.x},${W.raider.y})`, `<g class="turnV23" style="transform:scale(1,1)">${R.legs}<g class="duckV23">${g(`translate(${f(R.hip[0])},${f(R.hip[1])})`, `<g class="leanV23">${g(`translate(${f(-R.hip[0])},${f(-R.hip[1])})`, armV23(W.raider, 'rf', ownV23(W.raider, 672, 512), { fist: fistV20(17, W.raider.sp.skin), palm: palmV23(17, W.raider.sp.skin) }) + R.body + headV23(R, 'r', faces) + armV23(W.raider, 'rn', rest, hands, { tool: `<g class="hamV23">${hammerV23()}</g>`, toolAt: READY_V23[2] }))}</g>`)}</g></g>`);
  // (the hammer, put down, leaning on the post)
  s += `<g class="ham2V23" style="opacity:0">${g('translate(654,640) rotate(-98)', g(`translate(0,0)`, hammerV23()))}</g>`;
  s += body;
  // the counter and the enormous loaf on it; the ones that fly are drawn
  // over everything
  let counter = tpShape('M-20 592 L300 592 L300 614 L-20 614Z', 'walnut1', 'a', 4.6) + tpShape('M-20 614 L288 614 L288 746 L-20 746Z', 'walnut', 'c', 4.4) + pth('M60 620 V740 M138 620 V740 M216 620 V740', 'none', 3, TP.ink);
  counter += g('translate(54,592)', loafSmallV23()) + g('translate(74,566) rotate(-8)', loafSmallV23());
  s += counter;
  s += `<g class="bakedV23" style="opacity:0">${g('scale(1)', loafV23(0))}</g>`;
  s += `<g class="loafV23" style="transform:translate(${LOAF_V23[0]}px,${LOAF_V23[1]}px)">${[0, 1, 2].map(i => `<g class="bite${i}V23"${i ? ' style="opacity:0"' : ''}>${loafV23(i)}</g>`).join('')}</g>`;
  s += `<g class="peel1V23" style="transform:${PEELREST_V23};opacity:0">${peelV23()}</g>`;
  // the baker's near arm, over the counter; and his smoking shovel
  s += g(`translate(${W.baker.x},${W.baker.y})`, `<g class="bBob2V23">${armV23(W.baker, 'bn', ownV23(W.baker, 250, 438), { palm: palmV23(18, W.baker.sp.skin), fist: fistV20(18, W.baker.sp.skin) })}</g>`);
  for (const i of [0, 1, 2]) s += g(`translate(${[378, 400, 360][i]},${[500, 480, 470][i]})`, `<g class="puff${i}V23" style="opacity:0;pointer-events:none">${puffV20([90, 70, 76][i], 'snow1')}</g>`);
  for (let i = 0; i < 9; i++) s += `<g class="star${i}V23" style="opacity:0;pointer-events:none">${tpSpark(0, 0, 17 - i % 3 * 3, i % 2 ? 'snow' : 'weld1')}</g>`;
  s += `<g class="coinV23" style="transform:translate(${STOP_V23.smith[0]}px,${STOP_V23.smith[1]}px)"><g class="flipV23">${coinV23()}</g></g>`;
  s = `<g data-tap="goV23">${s}</g>`;
  // the robin, on the beam of the bakehouse
  s += tpRobin(284, 300, 1, false);
  return s + tpBorder('coins', tpSunAt(11));
}
// A small round loaf for the counter.
function loafSmallV23() { return g('translate(0,0) scale(.52)', loafV23(0)); }

/* ---------- the six steps ---------- */

// The coin flies from a to b, turning over and over, and leaves a trail.
function flyV23(pg, t0, t1, a, b, high) {
  const q = k => pg.querySelector(k);
  playV20(pg, q('.coinV23'), 'transform', throwV23(t0, t1, a, b, high));
  const turns = [], n = Math.max(1, Math.round((t1 - t0) / 260));
  for (let i = 0; i <= n * 8; i++) turns.push([t0 + (t1 - t0) * i / (n * 8), `scale(${f(Math.cos(i * Math.PI / 4)) || .05},1)`]);
  playV20(pg, q('.flipV23'), 'transform', turns);
  for (let i = 0; i < 9; i++) {
    const u = (i + .6) / 9.6, x = a[0] + (b[0] - a[0]) * u, y = a[1] + (b[1] - a[1]) * u - high * 4 * u * (1 - u), at = t0 + (t1 - t0) * u;
    playV20(pg, q(`.star${i}V23`), 'transform', [[at, `translate(${f(x)}px,${f(y)}px) scale(.4)`, 'ease-out'], [at + 220, `translate(${f(x)}px,${f(y + 4)}px) scale(1.3)`, 'ease-in'], [at + 900, `translate(${f(x)}px,${f(y + 26)}px) scale(.3)`]]);
    playV20(pg, q(`.star${i}V23`), 'opacity', [[at, 0, 'step-end'], [at + 1, 1], [at + 500, 1], [at + 900, 0]]);
  }
}
function railV23(pg, t, from, to, bounce) {
  const A = RAIL_V23.steps, r = pg.querySelector('.railV23'), n = pg.querySelector('.nailV23'), rot = a => `rotate(${f(a)}deg)`;
  if (bounce) {
    playV20(pg, r, 'transform', [[t, rot(0), 'ease-out'], [t + 130, rot(16), 'ease-in-out'], [t + 300, rot(4), 'ease-in-out'], [t + 440, rot(10), 'ease-in-out'], [t + 580, rot(A[0][0])]]);
    playV20(pg, n, 'transform', [[t, nailV23(0), 'ease-out'], [t + 170, nailV23(120), 'ease-in'], [t + 420, nailV23(A[0][1])]]);
    return;
  }
  playV20(pg, r, 'transform', [[t, rot(A[from][0])], [t + 30, rot(A[to][0] - .8)], [t + 110, rot(A[to][0] + .6)], [t + 190, rot(A[to][0])]]);
  playV20(pg, n, 'transform', [[t, nailV23(A[from][1])], [t + 30, nailV23(A[to][1])]]);
}
// 1, 2 and 3: knock, knock, and the last one. i: which.
function knockV23(c, i) {
  const pg = c.pg, W = WHO_V23.raider, last = i === 3, hold = ownV23(W, 672, 512), q = k => pg.querySelector(k);
  const end = last ? [72, -250, 20] : READY_V23;
  moveV23(pg, W, 'rn', [[0, READY_V23], [180, UP_V23, 'out'], [290, hitV23(i), 'in'], [400, hitV23(i)], [680, end]]);
  playV20(pg, q('.leanV23'), 'transform', [[0, 'rotate(0deg)', 'ease-out'], [180, 'rotate(-6deg)', 'ease-in'], [290, 'rotate(5deg)'], [400, 'rotate(5deg)', 'ease-in-out'], [680, 'rotate(0deg)']]);
  faceV23(pg, 'r', last ? [[0, 0], [180, 1], [420, 2], [430, 2]] : [[0, 0], [180, 1], [440, 0], [450, 0]]);
  railV23(pg, 290, i - 1, i);
  // the goat feels every one of them
  playV20(pg, q('.goatHeadV23'), 'transform', [[290, 'translate(0px,0px)', 'ease-out'], [360, 'translate(0px,-16px)', 'ease-in'], [460, 'translate(0px,0px)']]);
  const nail = nailTopV23(i);
  c.soon(() => { c.pop(last ? 720 : 700, last ? 250 : 300, last ? 'BANG!' : 'tap!', last ? 104 : 66); c.sparks(RAIL_V23.post, nail, last ? 16 : 8, ['#fff4c0', '#ffffff', '#eed27e'], last ? 130 : 80, 3); }, 280);
  if (!last) return;
  // a good strong fence: thank you! and here is your coin
  const from = STOP_V23.smith, to = STOP_V23.raider, S = WHO_V23.smith, h = ownV23(S, 936, 330);
  faceV23(pg, 's', [[280, 0], [320, 1], [1500, 0], [1510, 0]]);
  moveV23(pg, S, 'sn', [[560, h], [680, [h[0] - 10, h[1] + 40], 'out'], [800, [h[0] + 6, h[1] - 34], 'in'], [1100, [h[0] - 16, h[1] + 60]]]);
  flyV23(pg, 790, 1300, from, to, 130);
  moveV23(pg, W, 'rf', [[420, hold], [900, ownV23(W, 690, 424)], [1300, ownV23(W, 690, 424)], [1360, ownV23(W, 690, 436)], [1460, ownV23(W, 690, 424)]]);
  pickV23(pg, ['rfH_fistV23', 'rfH_palmV23'], [[440, 0], [600, 1], [601, 1]]);
  c.soon(() => c.pop(1000, 236, 'thank you!', 58), 640);
  c.soon(() => c.sparks(to[0], to[1], 12, ['#fff4c0', '#ffffff', '#eed27e'], 100, 6), 1300);
}
// 4: round he turns, and spends it on a loaf
function breadV23(c) {
  const pg = c.pg, q = k => pg.querySelector(k), R = WHO_V23.raider, B = WHO_V23.baker, S = STOP_V23;
  playV20(pg, q('.turnV23'), 'transform', [[0, 'scale(1,1)', 'ease-in'], [110, 'scale(.05,1)', 'step-end'], [111, 'scale(-.05,1)', 'ease-out'], [230, 'scale(-1,1)']]);
  playV20(pg, q('.hamV23'), 'opacity', [[0, 1, 'step-end'], [110, 0], [111, 0]]);
  playV20(pg, q('.ham2V23'), 'opacity', [[0, 0, 'step-end'], [110, 1], [111, 1]]);
  // the coin goes round with him, and is handed over
  const give = ownV23(R, 426, 462, -1), got = ownV23(R, 690, 424);
  moveV23(pg, R, 'rf', [[0, got], [110, [60, -330]], [420, give, 'out'], [620, give], [800, ownV23(R, 380, 410, -1)], [960, ownV23(R, BITE_V23[0] - 62, BITE_V23[1] + 2, -1)], [1900, ownV23(R, BITE_V23[0] - 62, BITE_V23[1] + 2, -1)]]);
  moveV23(pg, R, 'rn', [[0, [72, -250, 20]], [300, [50, -230, 0]], [700, [60, -240, 0]], [960, ownV23(R, BITE_V23[0] + 26, BITE_V23[1] + 8, -1)], [1900, ownV23(R, BITE_V23[0] + 26, BITE_V23[1] + 8, -1)]]);
  pickV23(pg, ['rfH_fistV23', 'rfH_palmV23'], [[0, 1], [2000, 1]]);
  const turn = [];
  for (let i = 0; i <= 10; i++) { const u = i / 10, a = Math.cos(u * Math.PI); turn.push([40 + u * 360, `translate(${f((S.raider[0] + S.sold[0]) / 2 + a * (S.raider[0] - S.sold[0]) / 2)}px,${f(S.raider[1] + (S.sold[1] - S.raider[1]) * u - Math.sin(u * Math.PI) * 26)}px)`]); }
  playV20(pg, q('.coinV23'), 'transform', turn.concat(throwV23(480, 660, S.sold, S.baker, 46)));
  const open = ownV23(B, 282, 440), was = ownV23(B, 250, 438);
  moveV23(pg, B, 'bn', [[0, was], [360, open], [660, open], [720, [open[0], open[1] + 10]], [800, open]]);
  faceV23(pg, 'b', [[0, 0], [640, 1], [1700, 0], [1710, 0]]);
  playV20(pg, q('.bBobV23'), 'transform', [[640, 'translate(0px,0px)', 'ease-out'], [740, 'translate(0px,-16px)', 'ease-in'], [860, 'translate(0px,0px)']]);
  // the loaf jumps off the counter, into his arms, and CHOMP
  const L = throwV23(700, 980, LOAF_V23, BITE_V23, 90);
  const [bx, by] = BITE_V23;
  playV20(pg, q('.loafV23'), 'transform', L.concat([[1160, `translate(${bx}px,${by}px)`, 'ease-out'], [1260, `translate(${bx + 12}px,${by - 10}px)`, 'ease-in-out'], [1420, `translate(${bx}px,${by}px)`]]));
  pickV23(pg, ['bite0V23', 'bite1V23', 'bite2V23'], [[0, 0], [1270, 1], [1271, 1]]);
  faceV23(pg, 'r', [[0, 2], [980, 2], [1060, 3], [1270, 4], [1900, 5], [1910, 5]]);
  playV20(pg, q('.rHeadV23'), 'transform', [[980, 'rotate(0deg)', 'ease-out'], [1120, 'rotate(-12deg)', 'ease-in'], [1260, 'rotate(12deg)', 'ease-in-out'], [1420, 'rotate(0deg)'], [1520, 'rotate(4deg)'], [1620, 'rotate(0deg)'], [1720, 'rotate(4deg)'], [1820, 'rotate(0deg)']]);
  c.soon(() => c.sparks(S.baker[0], S.baker[1], 10, ['#fff4c0', '#ffffff', '#eed27e'], 90, 6), 660);
  c.soon(() => { c.pop(600, 210, 'CHOMP!', 104); c.sparks(bx + 60, by - 60, 14, ['#eed27e', '#f2e8d0', '#d4a22a'], 120, 5); }, 1260);
}
// 5: the baker spends it at the smith's, over everybody's heads
function shovelV23(c) {
  const pg = c.pg, q = k => pg.querySelector(k), B = WHO_V23.baker, M = WHO_V23.smith, S = STOP_V23, h = ownV23(M, 936, 330), open = ownV23(B, 282, 440);
  moveV23(pg, B, 'bn', [[0, open], [140, [open[0] - 20, open[1] + 50], 'out'], [240, [open[0] - 6, open[1] - 60], 'in'], [700, open], [1500, ownV23(B, 236, 470)], [1700, ownV23(B, 236, 506)], [2100, ownV23(B, 236, 506)], [2400, ownV23(B, 196, 520)], [2700, ownV23(B, 196, 520)]]);
  moveV23(pg, B, 'bf', [[0, [126, -232]], [1300, [126, -232]], [1500, ownV23(B, 160, 470)], [1700, ownV23(B, 160, 506)], [2100, ownV23(B, 160, 506)], [2400, ownV23(B, 120, 520)], [2700, ownV23(B, 120, 520)]]);
  pickV23(pg, ['bnH_palmV23', 'bnH_fistV23'], [[0, 0], [1480, 1], [1481, 1]]);
  flyV23(pg, 230, 1000, S.baker, S.smith, 90);
  moveV23(pg, M, 'sn', [[0, [h[0] - 16, h[1] + 60]], [700, h], [1000, h], [1060, [h[0], h[1] + 14]], [1180, h]]);
  faceV23(pg, 's', [[300, 2], [1000, 1], [1900, 0], [1910, 0]]);
  faceV23(pg, 'b', [[0, 0], [1500, 1], [2300, 0], [2310, 0]]);
  // the raider watches it go over, and then something much longer come back
  faceV23(pg, 'r', [[0, 5], [1300, 4], [1700, 5], [2300, 4], [2310, 4]]);
  playV20(pg, q('.rHeadV23'), 'transform', [[230, 'rotate(0deg)', 'ease-out'], [700, 'rotate(-20deg)'], [1100, 'rotate(-20deg)', 'ease-in-out'], [1260, 'rotate(8deg)'], [1640, 'rotate(8deg)', 'ease-in-out'], [1900, 'rotate(0deg)']]);
  playV20(pg, q('.duckV23'), 'transform', [[1080, 'translate(0px,0px)', 'ease-out'], [1260, 'translate(0px,88px)'], [1560, 'translate(0px,88px)', 'ease-in-out'], [1800, 'translate(0px,0px)']]);
  playV20(pg, q('.loafV23'), 'transform', [[1080, `translate(${BITE_V23[0]}px,${BITE_V23[1]}px)`, 'ease-out'], [1260, `translate(${BITE_V23[0]}px,${BITE_V23[1] + 88}px)`], [1560, `translate(${BITE_V23[0]}px,${BITE_V23[1] + 88}px)`, 'ease-in-out'], [1800, `translate(${BITE_V23[0]}px,${BITE_V23[1]}px)`]]);
  playV20(pg, q('.peel0V23'), 'opacity', [[1080, 1, 'step-end'], [1090, 0], [1091, 0]]);
  playV20(pg, q('.peel1V23'), 'opacity', [[1080, 0, 'step-end'], [1090, 1], [1091, 1]]);
  const P = [[1080, [820, 408, -90]], [1330, [570, 236, -34], 'out'], [1500, [170, 470, 0], 'in'], [1700, [170, 506, 0]], [2080, [170, 506, 0]], [2400, [126, 520, 0]], [2700, [126, 520, 0]]];
  playV20(pg, q('.peel1V23'), 'transform', betweenV20(P).map(([t, [x, y, a]]) => [t, `translate(${f(x)}px,${f(y)}px) rotate(${f(a)}deg)`]));
  // into the oven with it, and out comes another
  playV20(pg, q('.bakedV23'), 'opacity', [[1900, 0], [2060, 1], [2061, 1]]);
  playV20(pg, q('.bakedV23'), 'transform', [[1900, 'translate(386px,528px) scale(.5)', 'ease-out'], [2120, 'translate(440px,490px) scale(.8)', 'ease-in-out'], [2420, `translate(${LOAF_V23[0]}px,${LOAF_V23[1] - 130}px) scale(1)`, 'ease-in'], [2560, `translate(${LOAF_V23[0]}px,${LOAF_V23[1]}px) scale(1)`]]);
  c.soon(() => c.pop(600, 150, 'wheeee!', 66), 320);
  c.soon(() => { c.pop(930, 226, 'ting!', 62); c.sparks(S.smith[0], S.smith[1], 14, ['#fff4c0', '#ffffff', '#eed27e'], 110, 6); }, 1000);
  c.soon(() => c.pop(600, 240, 'whoops!', 58), 1280);
  c.soon(() => c.pop(300, 430, 'mmmm!', 62), 2450);
}
// 6: the goat: oh dear. And round it goes again
function goatTapV23(c) {
  const pg = c.pg, q = k => pg.querySelector(k), R = WHO_V23.raider, B = WHO_V23.baker;
  playV20(pg, q('.goatV23'), 'transform', [[0, 'translate(0px,0px)', 'ease-in-out'], [260, 'translate(0px,92px)', 'ease-in'], [400, 'translate(0px,-44px)', 'ease-out'], [560, 'translate(0px,10px)', 'ease-in-out'], [760, 'translate(0px,0px)']]);
  playV20(pg, q('.goatHeadV23'), 'transform', [[0, 'translate(0px,0px)'], [1, 'translate(0px,0px)']]);
  railV23(pg, 360, 3, 0, true);
  faceV23(pg, 's', [[0, 0], [360, 2], [1300, 1], [1900, 0], [1910, 0]]);
  // one swallow, and back he turns to his hammer
  faceV23(pg, 'r', [[0, 4], [240, 1], [500, 2], [1300, 0], [1310, 0]]);
  pickV23(pg, ['bite0V23', 'bite1V23', 'bite2V23'], [[0, 2], [300, 0], [301, 0]]);
  playV20(pg, q('.loafV23'), 'opacity', [[0, 1, 'step-end'], [180, 0], [300, 0, 'step-end'], [310, 1]]);
  q('.loafV23').style.transform = `translate(${LOAF_V23[0]}px,${LOAF_V23[1]}px)`;
  playV20(pg, q('.loafV23'), 'transform', [[0, `translate(${BITE_V23[0]}px,${BITE_V23[1]}px)`, 'step-end'], [299, `translate(${LOAF_V23[0]}px,${LOAF_V23[1]}px)`], [300, `translate(${LOAF_V23[0]}px,${LOAF_V23[1]}px)`]]);
  playV20(pg, q('.bakedV23'), 'opacity', [[0, 1, 'step-end'], [320, 0], [321, 0]]);
  playV20(pg, q('.rHeadV23'), 'transform', [[0, 'rotate(0deg)', 'ease-out'], [200, 'rotate(-16deg)', 'ease-in-out'], [460, 'rotate(0deg)']]);
  playV20(pg, q('.turnV23'), 'transform', [[640, 'scale(-1,1)', 'ease-in'], [750, 'scale(-.05,1)', 'step-end'], [751, 'scale(.05,1)', 'ease-out'], [870, 'scale(1,1)']]);
  playV20(pg, q('.hamV23'), 'opacity', [[0, 0, 'step-end'], [750, 1], [751, 1]]);
  playV20(pg, q('.ham2V23'), 'opacity', [[0, 1, 'step-end'], [750, 0], [751, 0]]);
  pickV23(pg, ['rfH_fistV23', 'rfH_palmV23'], [[0, 1], [740, 0], [741, 0]]);
  moveV23(pg, R, 'rf', [[0, ownV23(R, BITE_V23[0] - 62, BITE_V23[1] + 2, -1)], [300, [60, -260]], [750, [60, -240]], [1100, ownV23(R, 672, 512)]]);
  moveV23(pg, R, 'rn', [[0, ownV23(R, BITE_V23[0] + 26, BITE_V23[1] + 8, -1).concat([0])], [300, [40, -236, 0]], [750, [60, -240, 20]], [1150, READY_V23]]);
  // the new shovel goes up in smoke, so he will be needing another
  for (const i of [0, 1, 2]) {
    playV20(pg, q(`.puff${i}V23`), 'transform', [[420, 'translate(0px,0px) scale(.3)', 'ease-out'], [1500, `translate(${[10, 50, -40][i]}px,${[-150, -100, -90][i]}px) scale(1.5)`]]);
    playV20(pg, q(`.puff${i}V23`), 'opacity', [[410, 0, 'step-end'], [420, 1], [900, .9], [1500, 0]]);
  }
  playV20(pg, q('.peel1V23'), 'transform', [[0, 'translate(126px,520px) rotate(0deg)', 'ease-in-out'], [320, 'translate(160px,512px) rotate(0deg)'], [700, 'translate(160px,512px) rotate(0deg)']]);
  playV20(pg, q('.peel1V23'), 'opacity', [[0, 1], [420, 1], [620, 0]]);
  playV20(pg, q('.peel0V23'), 'opacity', [[1000, 0], [1200, 1]]);
  moveV23(pg, B, 'bn', [[0, ownV23(B, 196, 520)], [320, ownV23(B, 246, 512)], [640, ownV23(B, 246, 512)], [1000, ownV23(B, 250, 438)]]);
  moveV23(pg, B, 'bf', [[0, ownV23(B, 120, 520)], [320, ownV23(B, 170, 512)], [640, ownV23(B, 170, 512)], [1000, [126, -232]]]);
  pickV23(pg, ['bnH_palmV23', 'bnH_fistV23'], [[0, 1], [700, 0], [701, 0]]);
  faceV23(pg, 'b', [[0, 0], [420, 2], [1300, 0], [1310, 0]]);
  c.soon(() => { c.pop(830, 330, 'BONK!', 104); c.sparks(850, 520, 14, ['#c4ab78', '#e2cfa4', '#fff4c0'], 150, 4); }, 370);
  c.soon(() => c.pop(1000, 236, 'again!', 58), 1250);
}
const STEPS_V23 = [
  { ms: 420, go: c => knockV23(c, 1) },
  { ms: 420, go: c => knockV23(c, 2) },
  { ms: 1500, go: c => knockV23(c, 3) },
  { ms: 1950, go: breadV23 },
  { ms: 2750, go: shovelV23 },
  { ms: 1500, go: goatTapV23 }
];

/* ---------- beside it: why a coin is a favour saved for later ---------- */

// The same loaf and the same coin, today, next week and next year. Bread
// goes stale; a coin doesn't.
function sheetV23() {
  let s = vigSheet('A Favour Saved for Later', 511, 30);
  const X = [214, 352, 490], names = ['today', 'next week', 'next year'];
  X.forEach((x, i) => { s += note(x, 124, names[i], 26, 'middle'); });
  s += ln(48, 142, 552, 142, SEPIA, 1.4, { opacity: .6 }) + ln(48, 288, 552, 288, SEPIA, 1.4, { opacity: .6 });
  s += note(54, 232, 'bread', 30) + note(54, 372, 'a coin', 30);
  const loaf = (x, fill) => pth(`M${x - 50} 258 C${x - 54} 176 ${x + 54} 176 ${x + 50} 258Z`, fill, 2, SEPIA) + pth(`M${x - 28} 232 q4 -16 14 -20 M${x - 4} 228 q4 -18 14 -22 M${x + 20} 232 q4 -14 12 -18`, 'none', 2, SEPIA);
  // fresh, with steam coming off it
  s += loaf(X[0], '#e0a84e') + pth(`M${X[0] - 18} 184 q-7 -10 0 -18 M${X[0] + 2} 178 q-7 -10 0 -18 M${X[0] + 22} 184 q-7 -10 0 -18`, 'none', 2, SEPIA, { opacity: .6 });
  // hard and green; then only a few crumbs, and a mouse
  s += loaf(X[1], '#c9bf94');
  for (const [dx, y, r] of [[-26, 246, 11], [6, 250, 9], [28, 222, 9], [-12, 212, 8]]) s += circ(X[1] + dx, y, r, '#8fa873', 1.2, '#5d7350') + circ(X[1] + dx - 2, y - 2, r * .4, '#c3d2ac', 0, 'none');
  for (const [dx, y, r] of [[-46, 255, 4], [-34, 257, 3], [-38, 250, 3], [-24, 256, 3.4]]) s += circ(X[2] + dx, y, r, '#c9bf94', 1.2, SEPIA);
  s += pth(`M${X[2] + 44} 254 C${X[2] + 62} 246 ${X[2] + 52} 222 ${X[2] + 60} 214`, 'none', 2.4, SEPIA) + pth(`M${X[2] - 12} 250 C${X[2] - 4} 236 ${X[2] + 4} 232 ${X[2] + 12} 232 C${X[2] + 36} 220 ${X[2] + 54} 240 ${X[2] + 46} 258 L${X[2] - 4} 258 Q${X[2] - 12} 256 ${X[2] - 12} 250Z`, '#b9ada0', 2, SEPIA);
  s += circ(X[2] + 14, 230, 9, '#d8b8ac', 2, SEPIA) + circ(X[2] + 1, 244, 2.4, SEPIA, 0, 'none') + circ(X[2] - 12, 250, 2.6, SEPIA, 0, 'none');
  // and the coin, which stays just as good
  X.forEach((x, i) => { s += g(`translate(${x},362)`, coinFace(48, 'crown')) + p5Glint(x + 38, 322, 9); });
  return s + note(300, 462, 'Bread goes stale. A coin keeps.', 28, 'middle');
}
