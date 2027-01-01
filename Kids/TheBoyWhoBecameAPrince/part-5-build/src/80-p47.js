/* =====================================================================
   PAGE 47 · the shadow play
   “An ogre chased the old lord away. I have dealt with him.” It is the best
   story Boots has, and he tells it with one candle and a big pale wall. Each
   tap is the next shadow: the ogre; the ogre in a tiny crown, sealing a false
   order with a jam tart, SPLAT; the ROARING lion; the mouse, smaller and
   smaller; the cat, and GULP; and a bow. The king, the princess and the
   prince watch from the near side, and lean back from the big ones.
   (The helpers are in 80-p45.js.)
   ===================================================================== */

const DARK_V47 = '#22142c';
// Any drawing, turned into its own shadow: one flat dark colour all over.
function shadowV47(svg) {
  return svg.replace(/<ellipse[^>]*fill="rgba[^>]*\/>/g, '').replace(/ (fill|stroke)="(?!none|transparent)[^"]*"/g, ` $1="${DARK_V47}"`).replace(/ opacity="[^"]*"/g, '');
}
const inkV47 = (d, w = 0) => pth(d, w ? 'none' : DARK_V47, w || 3, DARK_V47);
const blobV47 = (x, y, rx, ry = rx, rot = 0) => ell(x, y, rx, ry, DARK_V47, 0, 'none', rot ? { transform: `rotate(${rot} ${x} ${y})` } : {});

/* ---------- the shadows, each with its feet at 0,0 ---------- */

// The ogre: Part Four's own ogre with both arms up, and his head turned to
// the side, so that his nose, his tusk, his silly moustache and his tiny hat
// all show. His arms and his head are groups, so they can move.
function ogreShadowV47() {
  const all = ogre({ arms: { L: 'up', R: 'up' } }), cut = all.lastIndexOf('<g transform="translate(0,-470)"');
  // the back of his head, his small brow, his great nose, his mouth wide open
  // with a tusk top and bottom, his jaw, his little pointed beard, his neck
  const head = inkV47('M-60 120 C-84 60 -84 -4 -66 -40 C-54 -76 -30 -92 2 -92 C34 -92 52 -76 58 -52 C76 -54 82 -40 68 -32 C96 -44 136 -28 134 4 C132 24 106 28 86 20 L102 28 L96 32 L91 48 L80 33 L20 46 L84 102 L84 74 L99 100 C110 116 102 134 86 134 L72 170 L46 138 C30 140 34 170 40 220 L-60 220Z') +
    inkV47('M98 32 C124 38 150 32 156 12 C158 -2 144 -8 140 4', 7) + inkV47('M-50 -24 C-80 -64 -128 -62 -144 -30 L-120 -26 L-128 -4 C-106 12 -78 12 -56 4Z') + g('translate(-8,-90) rotate(-12)', shadowV47(sellerHatOnly(27)));
  // what he holds in the act with the orders goes inside his right arm
  const held = `<g class="sealV47" style="display:none">${sealHeldV47()}</g>`, parts = shadowV47(all.slice(0, cut)).replace('<g class="ogrearm">', '<g class="armLV47">').split('<g class="ogrearm">');
  return parts[0] + '<g class="armRV47">' + held + parts[1] + `<g class="oheadV47">${g('translate(4,-556) rotate(-13) scale(1.12)', head)}<g class="crownV47" style="display:none">${g('translate(-32,-672) rotate(-16)', inkV47('M-38 4 L-46 -46 L-24 -24 L-14 -56 L0 -26 L14 -56 L24 -24 L46 -46 L38 4Z') + [[-46, -48], [-14, -59], [14, -59], [46, -48]].map(q => blobV47(...q, 6)).join(''))}</g></g>`;
}
// The ogre's raised paw is at 244,-588. In it, a jam tart; or, afterwards, the
// order, with the candle shining through the paper, and the jam through that.
const PAW_V47 = [244, -588];
function sealHeldV47() {
  const [x, y] = PAW_V47;
  return `<g class="tartV47">${g(`translate(${x + 4},${y - 52})`, tartShadowV47())}</g><g class="paperV47">${g(`translate(${x + 114},${y + 6})`, paperShadowV47())}</g>`;
}
const tartShadowV47 = () => inkV47('M-54 -12 C-44 -34 44 -34 54 -12 L62 -12 L42 24 L-42 24 L-62 -12Z') + [-44, -22, 0, 22, 44].map(x => blobV47(x, -13, 13, 9)).join('');
// A round splash with its drops, r across the middle.
function splashV47(r, col) {
  let d = '', s = '';
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, b = a + Math.PI / 12, k = [1.5, 1.2, 1.7, 1.15][i % 4]; d += `${i ? 'Q' : 'M'}${i ? `${f(Math.cos(a - Math.PI / 12) * r * .8)} ${f(Math.sin(a - Math.PI / 12) * r * .8)} ` : ''}${f(Math.cos(a) * r * k)} ${f(Math.sin(a) * r * k)} `; if (k > 1.4) s += circ(f(Math.cos(b - .2) * r * 2), f(Math.sin(b - .2) * r * 1.9), r * .13, col, 0, 'none'); }
  return pth(d + `Q${f(Math.cos(-Math.PI / 12) * r * .8)} ${f(Math.sin(-Math.PI / 12) * r * .8)} ${f(r * 1.5)} 0Z`, col, 0, 'none') + s;
}
// It hangs from 0,0, about 200 wide and 250 tall.
function paperShadowV47() {
  return pth('M-98 -8 C-40 -14 40 -2 102 -10 C98 70 106 160 100 246 C40 240 -40 252 -100 244 C-96 160 -104 70 -98 -8Z', '#b9834f', 5, DARK_V47) +
    `<text x="0" y="42" font-family="${HAND}" font-size="31" font-weight="bold" fill="${DARK_V47}" text-anchor="middle">The king said:</text>` +
    pth('M-76 72 q10 -12 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 M-76 100 q10 -12 20 0 t20 0 t20 0 t20 0 t20 0', 'none', 6, DARK_V47) + g('translate(2,176)', splashV47(32, '#7c1733'));
}
// The table he bangs it on, and the jam that flies up. The table top is at 0,0.
const tableShadowV47 = () => inkV47('M-92 0 H92 V16 H78 L84 176 H66 L58 16 H-58 L-66 176 H-84 L-78 16 H-92Z');
const dropsShadowV47 = () => [[-70, -26, 9], [-52, -66, 6], [-26, -92, 9], [10, -108, 6], [40, -84, 10], [66, -50, 6], [84, -20, 8], [-92, -6, 5], [98, -4, 5]].map(q => blobV47(...q)).join('');
// The lion, in the middle of a roar, facing left: his mane like a sunburst,
// and that moustache again.
function lionShadowV47() {
  const all = lion({}), cut = all.lastIndexOf('<g transform="translate(196,-330)"');
  let mane = '';
  for (let i = 0; i < 19; i++) { const a = i / 19 * Math.PI * 2, near = Math.max(0, Math.cos(a)), r = (162 + (i % 3) * 22) * (1 - near * .28), w = .24, P = (q, b) => `${f(-26 + Math.cos(b) * q)} ${f(14 + Math.sin(b) * q)}`; mane += `M${P(90, a - w)} Q${P(r * .8, a - w * .2)} ${P(r, a + .1)} Q${P(r * .74, a + w * .7)} ${P(90, a + w)}Z `; }
  const head = inkV47(mane) + blobV47(-26, 14, 104) + inkV47('M0 -96 C50 -104 84 -84 108 -66 C140 -72 178 -62 182 -42 C184 -26 172 -18 168 -8 L160 26 L146 -2 L122 4 L62 22 L104 74 L118 44 L132 82 C148 84 152 102 138 116 C106 138 30 124 -10 96Z') + blobV47(20, -102, 27) + inkV47('M164 -8 C188 4 212 -6 214 -24 C214 -38 198 -40 196 -28', 6);
  return g('scale(-1,1)', shadowV47(all.slice(0, cut)).replace('class="liontail"', 'class="ltailV47"') + `<g class="lheadV47">${g('translate(196,-330) rotate(-14)', head)}</g>`);
}
// The mouse, side on, hands on his hips, as proud as ever. 220 tall.
function mouseShadowV47() {
  return inkV47('M-34 0 C-64 -20 -60 -90 -24 -122 L22 -122 C46 -90 54 -28 32 0Z') + inkV47('M-38 -152 C-44 -194 0 -210 28 -188 L80 -152 C88 -146 84 -136 74 -134 L32 -116 C0 -102 -34 -118 -38 -152Z') + blobV47(-34, -198, 27) + blobV47(4, -210, 25) + blobV47(82, -145, 7) +
    blobV47(-14, -3, 28, 9) + blobV47(28, -3, 30, 9) + inkV47('M-44 -14 C-98 -2 -130 -32 -112 -62 C-100 -80 -78 -68 -86 -54', 9) + inkV47('M6 -106 L50 -86 L26 -60', 13) + inkV47('M-18 -106 L-62 -86 L-36 -60', 13) +
    inkV47('M66 -140 L112 -164 M68 -138 L118 -142 M66 -134 L108 -120', 2.6) + inkV47('M72 -132 C84 -120 100 -124 100 -138', 4);
}
// The cat: creeping, springing, and sitting up with the last of the mouse
// (his tail) still to go. He has his boots on.
const catHeadShadowV47 = (x, y, r) => blobV47(x, y, r, r * .9) + inkV47(`M${x - r * .86} ${y - r * .3} L${x - r * .6} ${y - r * 1.6} L${x - r * .02} ${y - r * .84}Z M${x + r * .1} ${y - r * .84} L${x + r * .7} ${y - r * 1.5} L${x + r * .88} ${y - r * .24}Z`) + blobV47(x + r * .92, y + r * .3, r * .36, r * .28) + inkV47(`M${x + r} ${y + r * .24} l${r * .8} ${-r * .28} M${x + r} ${y + r * .34} l${r * .86} ${r * .02} M${x + r} ${y + r * .42} l${r * .76} ${r * .3}`, 2.4);
function creepShadowV47() {
  return `<g class="ctailV47">${inkV47('M-112 -74 C-168 -92 -176 -150 -138 -168 C-122 -174 -112 -162 -120 -152', 14)}</g><g class="crumpV47">${inkV47('M-92 -64 Q-20 -82 52 -40', 54) + blobV47(-86, -62, 42, 40) + inkV47('M-98 -40 L-112 -12 M-66 -36 L-52 -12', 22) + blobV47(-100, -8, 25, 10) + blobV47(-42, -8, 25, 10)}</g>` + inkV47('M44 -34 L92 -10 M30 -34 L60 -10', 16) + blobV47(104, -8, 16, 8) + blobV47(72, -8, 16, 8) + catHeadShadowV47(86, -58, 32);
}
function springShadowV47() {
  return inkV47('M-112 -84 C-160 -120 -200 -112 -208 -76', 14) + inkV47('M-88 -66 Q0 -116 74 -96', 52) + inkV47('M-88 -58 L-138 -28 M-70 -50 L-112 -8', 22) + blobV47(-154, -24, 27, 12, -30) + blobV47(-124, -2, 27, 12, -30) + inkV47('M72 -92 L140 -52 M58 -84 L124 -30', 17) + blobV47(146, -48, 14) + blobV47(130, -24, 14) + inkV47('M152 -44 l12 9 M146 -38 l10 13 M138 -16 l11 9 M132 -14 l7 13', 4) + catHeadShadowV47(106, -124, 33);
}
function fullShadowV47() {
  return inkV47('M-52 -16 C-120 -4 -150 -60 -116 -98 C-100 -114 -82 -102 -92 -88', 15) + inkV47('M-58 0 C-84 -60 -54 -132 -6 -152 L26 -152 C48 -124 52 -50 46 0Z') + `<g class="tumV47">${blobV47(14, -52, 56, 54)}</g>` + blobV47(-30, -6, 34, 12) + blobV47(44, -6, 34, 12) + inkV47('M24 -128 L50 -96 L40 -62', 16) + blobV47(38, -58, 12) + catHeadShadowV47(14, -184, 42) + `<g class="mtailV47">${inkV47('M58 -172 C74 -150 52 -136 68 -112 C80 -94 62 -82 74 -66', 7)}</g>`;
}
// Boots's own small shadow, when the lion roars: every hair on end.
function scaredShadowV47() {
  let fur = '';
  for (let i = 0; i < 15; i++) { const a = Math.PI + i / 14 * Math.PI, x = -4 + Math.cos(a) * 52, y = -74 + Math.sin(a) * 36; fur += `M${f(x - 7)} ${f(y + 6)} L${f(x + Math.cos(a) * 20)} ${f(y + Math.sin(a) * 24)} L${f(x + 7)} ${f(y + 6)}Z `; }
  return inkV47('M-46 -60 Q0 -124 42 -66', 40) + inkV47(fur) + inkV47('M-46 -60 L-50 -10 M-32 -62 L-28 -10 M38 -60 L36 -10 M50 -60 L56 -10', 13) + blobV47(-52, -6, 16, 8) + blobV47(-26, -6, 16, 8) + blobV47(36, -6, 16, 8) + blobV47(60, -6, 16, 8) +
    inkV47('M-50 -80 L-74 -160 L-62 -152 L-60 -176 L-50 -158 L-40 -172 L-44 -150 L-34 -152 L-36 -80Z') + catHeadShadowV47(68, -84, 26) + inkV47('M52 -104 l-4 -14 l9 8 l2 -15 l7 12 l7 -13 l3 14', 4);
}

/* ---------- Boots, acting it all out ---------- */

BOOTS_POSES.ogreV47 = Object.assign({}, BOOTS_POSES.stand, { head: [0, -126, 5], legs: [[[-10, -56], [-20, -33], [-25, -10]], [[10, -56], [20, -33], [25, -10]]], arms: [[[-16, -98], [-46, -108], [-50, -142], true], [[16, -98], [46, -108], [50, -142], true]] });
BOOTS_POSES.lionV47 = Object.assign({}, BOOTS_POSES.stand, { head: [2, -126, 9], arms: [[[-16, -98], [-43, -90], [-38, -118], true], [[16, -98], [45, -92], [42, -120], true]] });
BOOTS_POSES.mouseV47 = { facing: 0, H: [0, -38], S: [0, -74], wh: 24, ws: 18, head: [0, -95, -5], legs: [[[-10, -38], [-30, -32], [-22, -10]], [[10, -38], [30, -32], [22, -10]]], arms: [[[-15, -68], [-29, -54], [-8, -62]], [[15, -68], [29, -54], [8, -62]]], tail: 'M14 -30 C44 -28 58 -48 50 -72 C46 -86 32 -84 36 -74' };
// A tummy with somebody in it, patted with both paws.
const FULL_V47 = { H: [0, -58], S: [0, -106], head: [0, -129, 4], legs: [[[-11, -58], [-12, -33], [-13, -10]], [[11, -58], [12, -33], [13, -10]]] };
function fullBootsV47(eyes, wide) {
  const q = FULL_V47, [hx, hy, t] = q.head;
  let s = catTail('M18 -46 C46 -46 60 -70 54 -96 C50 -112 36 -110 40 -100') + bootLeg(...q.legs[0], 0) + bootLeg(...q.legs[1], 0) + catTorso(q.H, q.S, 36, 19, 0);
  s += g(`rotate(${t} ${hx} ${hy + 18})`, catHead(hx, hy, 22, eyes, false, wide ? .35 : 0) + (wide ? '' : pth(`M${hx - 9} ${hy + 8} Q${hx} ${hy + 18} ${hx + 9} ${hy + 8}`, 'none', 2, '#7a2a24')));
  return s + catArm([-16, -100], [-38, -84], [-16, -62]) + `<g class="patV47">${catArm([16, -100], [39, -86], [15, -74])}</g>`;
}
// Boots being the ogre being the king: a cake tin for a crown, a stool for a
// table, a real piece of paper and a real jam tart.
Object.assign(BOOTS_POSES, {
  liftV47: Object.assign({}, BOOTS_POSES.stand, { head: [0, -126, -5], arms: [[[-16, -98], [-36, -80], [-18, -62]], [[16, -98], [44, -106], [50, -138]]] }),
  bangV47: Object.assign({}, BOOTS_POSES.stand, { head: [6, -122, 9], arms: [[[-16, -98], [-36, -80], [-18, -62]], [[16, -98], [42, -88], [54, -58]]] })
});
const tinCrownV47 = () => pth('M-15 0 L-21 -21 L-14 -16 L-9 -25 L-3 -17 L3 -26 L8 -17 L14 -24 L16 -15 L22 -20 L15 0 Q0 5 -15 0Z', '#c3ccd4', 2.2) + pth('M-10 0 L-13 -15 M-4 2 L-4 -16 M4 2 L5 -16 M10 0 L13 -14', 'none', 1.3, '#56626f');
const realTartV47 = () => pth('M-15 -3 C-12 -11 12 -11 15 -3Z', JAM_O4, 1.6) + pth('M-17 -3 L17 -3 L11 7 L-11 7Z', '#e0b066', 1.8) + pth('M-9 -2 L-7 6 M-3 -2 L-2 6 M3 -2 L2 6 M9 -2 L7 6', 'none', 1.1, '#9a6a2c');
const stoolV47 = paper => pth('M38 -34 L34 2 M66 -34 L70 2', 'none', 7.5) + pth('M38 -34 L34 2 M66 -34 L70 2', 'none', 4.2, '#8a5a30') + rct(30, -42, 44, 9, '#a8703c', 2, INK, { rx: 2 }) + (paper ? pth('M33 -43 L38 -48 L72 -48 L70 -43Z', '#f6ead0', 1.5) : '');
function sealBootsV47(how) {
  const pose = BOOTS_POSES[how === 'bang' ? 'bangV47' : 'liftV47'], [hx, hy, t] = pose.head;
  let s = bootsUp(how === 'bang' ? 'bangV47' : 'liftV47', { eyes: how === 'bang' ? 'closed' : 'bright', talk: how === 'bang' ? .9 : 0 }) + g(`rotate(${t} ${hx} ${hy + 18}) translate(${hx},${hy - 16})`, tinCrownV47());
  if (how === 'lift') s += stoolV47(true) + g('translate(51,-150) rotate(6)', realTartV47());
  if (how === 'bang') s += stoolV47(true) + g('translate(54,-54)', realTartV47()) + [[34, -62, 2.6], [28, -74, 1.8], [75, -66, 2.8], [82, -78, 1.9], [66, -84, 2.2], [44, -84, 1.7]].map(q => circ(...q, JAM_O4, 1, JAM_DARK_O4)).join('');
  // held up by its top corner for everybody to see
  if (how === 'show') s += stoolV47(false) + g('translate(53,-142) rotate(3)', pth('M-18 -5 L20 -6 L21 43 L-19 42Z', '#f6ead0', 1.7) + pth('M-12 3 h25 M-12 9 h19', 'none', 1.8, SEPIA) + g('translate(1,26)', splashV47(7, JAM_O4))) + circ(50, -142, 7.2, CAT.white, 1.7) + pth('M47.6 -140 v4 M52.4 -140 v4', 'none', 1.2);
  return s;
}
const ACTS_V47 = ['ogre', 'lift', 'bang', 'show', 'lion', 'mouse', 'creep', 'full', 'hic', 'bow'];
function actorV47() {
  const B = {
    ogre: bootsUp('ogreV47', { eyes: 'closed', talk: .62 }) + g('rotate(5 0 -108)', eyesV45(0, -126, .9, 0)),
    lift: sealBootsV47('lift'), bang: sealBootsV47('bang'), show: sealBootsV47('show'),
    lion: bootsUp('lionV47', { eyes: 'closed', talk: 1 }),
    mouse: bootsUp('mouseV47', { eyes: 'bright' }),
    creep: bootsUp('crouch', { eyes: 'bright' }),
    full: fullBootsV47('closed'), hic: fullBootsV47('wide', true),
    bow: bootsUp('bow', { eyes: 'closed' })
  };
  return ACTS_V47.map(n => `<g class="a${n}V47"${n === 'ogre' ? '' : ' style="display:none"'}>${B[n]}</g>`).join('');
}

/* ---------- the three who are watching ---------- */

// Each of them in three moods: wide-eyed, leaning back with a gasp, and laughing.
const MOODS_V47 = ['ooh', 'gasp', 'laugh'];
function watchersV47() {
  const ooh = { eyes: 'open', look: -1, brows: 'shock', mouth: 'small' }, gasp = { eyes: 'open', look: -1, brows: 'shock', mouth: 'O' }, laugh = { eyes: 'closed', brows: 'normal', mouth: 'grin' };
  const who = (cls, x, y, k, draw) => `<g transform="translate(${x},${y})"><g class="leanV47 ${cls}">${MOODS_V47.map((m, i) => `<g class="${m}V47"${i ? ' style="display:none"' : ''}>${g(`scale(${k})`, draw(m))}</g>`).join('')}</g></g>`;
  const F = { ooh, gasp, laugh };
  const beard = m => m === 'ooh' ? beardHand(KING, -1) : '';
  let s = who('kingV47', 1016, 972, 1.72, m => person(KING, { tilt: m === 'laugh' ? 7 : -7, arms: { ooh: { L: 'beard', R: 'down' }, gasp: { L: 'clapOpen', R: 'down' }, laugh: { L: 'heart', R: 'hip' } }[m], face: F[m] }) + beard(m));
  s += who('girlV47', 1128, 1012, 1.89, m => longHair4(PRINCESS, -207) + person(PRINCESS, { tilt: m === 'laugh' ? -8 : -6, arms: { ooh: { L: 'heart', R: 'down' }, gasp: { L: 'whisper', R: 'heart' }, laugh: { L: 'clap', R: 'clap' } }[m], face: F[m] }));
  s += who('princeV47', 872, 1016, 1.96, m => person(PRINCE, { tilt: m === 'laugh' ? 9 : -7, arms: { ooh: { L: 'down', R: 'down' }, gasp: { L: 'clutch', R: 'clutch' }, laugh: { L: 'clap', R: 'clap' } }[m], face: F[m] }));
  return s;
}

/* ---------- the picture ---------- */

// Where things are: Boots and his candle on the left; the foot of the wall.
const BOOTS_V47 = [150, 772, 0, 1.95], WALL_V47 = 640, CANDLE_V47 = [300, 772];
function pShadowsV47() {
  const F = WALL_V47;
  let s = `<defs><radialGradient id="glowV47" gradientUnits="userSpaceOnUse" cx="520" cy="350" r="600"><stop offset="0" stop-color="#ffe9b4"/><stop offset=".38" stop-color="#fbd48d" stop-opacity=".95"/><stop offset=".72" stop-color="#d89b5c" stop-opacity=".5"/><stop offset="1" stop-color="#a86a4a" stop-opacity="0"/></radialGradient></defs>`;
  // the big pale wall of the long room, at night, with its owls, and the panelling
  s += rct(-10, -10, 1220, F + 20, '#5f5570', 0, 'none');
  for (let y = 70; y < 500; y += 74) for (let x = 30 + (y % 148 ? 54 : 0); x < 1200; x += 108) s += g(`translate(${x},${y}) scale(1.1)`, pth('M-9 -10 L-6 -5 L0 -7 L6 -5 L9 -10 C12 0 10 12 0 14 C-10 12 -12 0 -9 -10Z', 'none', 1.8, '#7d6f80', { opacity: .7 }));
  s += rct(-10, 528, 1220, F - 528, '#493a4a', 2.6) + rct(-10, 518, 1220, 14, '#382b3c', 2.4) + rct(-10, F - 22, 1220, 24, '#382b3c', 2.6);
  for (let x = 14; x < 1200; x += 104) s += rct(x, 544, 80, 62, 'none', 2.2, '#33273a');
  s += rct(-10, -20, 1220, 44, '#33273a', 3);
  // the floor
  s += rct(-10, F, 1220, 180, '#4d3f4c', 2.8);
  for (let i = -6; i <= 7; i++) s += ln(600 + i * 110, F, 600 + i * 196, 810, '#352a3a', 2);
  // the old lord is watching too
  s += g('translate(1072,34)', `<g class="lordV47">${p5Night(g('rotate(-8)', lordPortrait(170)), .55)}</g>`);
  // the candle's light on the wall and over the floor
  s += `<g class="glowgV47"><g class="flickV47" style="pointer-events:none">${rct(-10, -10, 1220, 820, 'url(#glowV47)', 0, 'none')}${ell(310, 764, 420, 90, 'url(#glowWarm)', 0, 'none')}${circ(300, 662, 150, 'url(#glowWarm)', 0, 'none')}</g></g>`;
  // the shadows, one at a time
  s += `<g data-tap="playV47" data-px="470" data-py="120">${rct(-10, -10, 860, 820, 'transparent', 0, 'none')}<g class="swayV47">`;
  const one = (n, d) => `<g class="s${n}V47"${n === 'ogre' ? ` transform="translate(520,${F + 4}) scale(.89)"` : ' style="display:none"'}>${d}</g>`;
  s += one('table', tableShadowV47()) + one('ogre', ogreShadowV47()) + one('drops', dropsShadowV47()) + one('lion', lionShadowV47()) + one('cat', scaredShadowV47()) + one('mouse', mouseShadowV47()) + one('creep', creepShadowV47()) + one('spring', springShadowV47()) + one('full', fullShadowV47()) + one('bow', shadowV47(bootsUp('bow', {}))) + one('pat', shadowV47(fullBootsV47('closed')));
  s += '</g></g>';
  // Boots, and the candle in front of him
  s += `<g data-tap="playV47" data-px="150" data-py="470">${rct(50, 470, 340, 320, 'transparent', 0, 'none')}${ell(152, 776, 84, 10, 'rgba(20,10,30,.45)', 0, 'none')}<g class="bootsV47" transform="translate(${BOOTS_V47[0]},${BOOTS_V47[1]}) scale(${BOOTS_V47[3]})">${actorV47()}</g></g>`;
  s += g(`translate(${CANDLE_V47[0]},${CANDLE_V47[1]})`, ell(0, 4, 42, 8, 'rgba(20,10,30,.5)', 0, 'none') + `<g class="flameV47">${g('scale(1.75)', p5Candle(0, 0, 44).replace(/^<circle[^>]*>/, ''))}</g>`, { style: 'pointer-events:none' });
  // the three of them
  s += `<g data-tap="playV47" data-hint="no">${watchersV47()}</g>`;
  return s;
}

/* ---------- how it is played ---------- */

const SHADOWS_V47 = ['ogre', 'table', 'drops', 'lion', 'cat', 'mouse', 'creep', 'spring', 'full', 'bow', 'pat'];
function partsV47(pg) {
  return pg.partsV47 || (pg.partsV47 = (() => {
    const one = s => pg.querySelector(s), P = { s: {}, a: {}, m: {} };
    for (const n of SHADOWS_V47) P.s[n] = one(`.s${n}V47`);
    for (const n of ACTS_V47) P.a[n] = one(`.a${n}V47`);
    for (const n of MOODS_V47) P.m[n] = [...pg.querySelectorAll(`.${n}V47`)];
    Object.assign(P, { boots: one('.bootsV47'), glow: one('.glowgV47'), lean: [...pg.querySelectorAll('.leanV47')], armL: one('.armLV47'), armR: one('.armRV47'), ohead: one('.oheadV47'), lhead: one('.lheadV47'), crown: one('.crownV47'), seal: one('.sealV47'), tart: one('.tartV47'), paper: one('.paperV47'), rump: one('.crumpV47'), ctail: one('.ctailV47'), mtail: one('.mtailV47'), tum: one('.tumV47') });
    return P;
  })());
}
// One moment of the play. o.act: what Boots is doing; o.at: where the shadows
// on the wall are, by name: [x, y, turn, size, size up]; o.mood, and o.lean
// (degrees: back from the wall, or, below nothing, in towards it); o.light: 0
// to 1, for when the candle gutters between one picture and the next. o.order,
// for the act with the orders: crown (how far on, 0 to 1), arm (degrees, from
// straight up), hold ('tart' or 'paper').
function setV47(pg, o) {
  const P = partsV47(pg);
  for (const n of SHADOWS_V47) { const a = o.at[n]; seenV45(P.s[n], !!a); if (a) putV45(P.s[n], a[0], a[1], a[2] || 0, a[3], a[4] === undefined ? a[3] : a[4]); }
  for (const n of ACTS_V47) seenV45(P.a[n], n === o.act);
  for (const n of MOODS_V47) P.m[n].forEach(el => seenV45(el, n === o.mood));
  const q = o.order;
  seenV45(P.crown, !!q); seenV45(P.seal, !!q);
  if (q) {
    P.crown.setAttribute('transform', `translate(0,${f(-170 * (1 - q.crown))})`); P.crown.style.opacity = Math.min(1, q.crown * 3).toFixed(2);
    P.armL.setAttribute('transform', 'rotate(0)'); P.ohead.setAttribute('transform', `rotate(${f(q.nod || 0)} 0 -420)`);
    P.armR.setAttribute('transform', `rotate(${f(q.arm)} 142 -398)`);
    seenV45(P.tart, q.hold === 'tart'); seenV45(P.paper, q.hold === 'paper');
    // whichever way his arm goes, the tart stays flat and the paper hangs down
    P.tart.setAttribute('transform', `rotate(${f(-q.arm)} ${PAW_V47[0]} ${PAW_V47[1]}) translate(0,${f(q.under || 0)})`); P.paper.setAttribute('transform', `rotate(${f(-q.arm + (q.swing || 0))} ${PAW_V47[0]} ${PAW_V47[1]})`);
  }
  const b = o.boots || [0, 0];
  putV45(P.boots, BOOTS_V47[0] + b[0], BOOTS_V47[1] + b[1], b[2] || 0, BOOTS_V47[3] * (2 - (b[3] || 1)), BOOTS_V47[3] * (b[3] || 1));
  seenV45(P.mtail, false); P.tum.setAttribute('transform', `translate(14,-52) scale(${o.act === 'full' ? 1.34 : 1}) translate(-14,52)`);
  P.glow.style.opacity = o.light === undefined ? 1 : o.light.toFixed(2);
  P.lean.forEach((el, i) => el.setAttribute('transform', `rotate(${f((o.lean || 0) * [.7, .6, 1][i] + (o.shake || 0) * (i % 2 ? 1 : -1))}) translate(0,${f((o.bounce || 0) * [1, .7, 1.2][i])})`));
}
// What is on the wall at the end of each act, and so at the start of the next.
const G_V47 = WALL_V47 + 4;
const REST_V47 = [
  { act: 'ogre', at: { ogre: [520, G_V47, 0, .89] }, mood: 'ooh' },
  { act: 'show', at: { ogre: [400, G_V47, 0, .8] }, order: { crown: 1, arm: 12, hold: 'paper' }, boots: [-44, 0], mood: 'ooh' },
  { act: 'lion', at: { lion: [650, G_V47, 0, .92], cat: [366, G_V47, 0, .76] }, mood: 'gasp', lean: 5 },
  { act: 'mouse', at: { mouse: [560, G_V47, 0, .36] }, mood: 'ooh', lean: -3 },
  { act: 'full', at: { full: [520, G_V47, 0, 2.3] }, mood: 'laugh' },
  { act: 'full', at: { pat: [520, G_V47, 0, 3.3] }, mood: 'laugh' }
];
// A shadow jumping up out of the dark: bigger than it should be, then settling.
const jumpV47 = (t, a) => t < a ? 0 : 1 - Math.exp(-7 * (t - a)) * Math.cos((t - a) * 13);
const dimV47 = (t, a) => 1 - .72 * Math.max(0, 1 - Math.abs(t - a) / .16);

const PLAYS_V47 = [
  // 0 · the ogre: stamp, stamp, arms in the air
  { secs: 3.1, at(pg, t) {
    const P = partsV47(pg), u = jumpV47(t, .25), st = t > .9 && t < 2.6 ? Math.sin((t - .9) * 7.4) : 0, hop = Math.abs(st) * 20;
    setV47(pg, t < .25 ? Object.assign({}, REST_V47[5], { light: dimV47(t, .25) }) : { act: 'ogre', at: { ogre: [520 + st * 16, G_V47 - hop, st * 4, .89 * u + .03 * Math.abs(st)] }, mood: t < .5 ? 'laugh' : t < 2.6 ? 'gasp' : 'ooh', lean: 6 * partV45(t, .4, .7) * (1 - partV45(t, 2.5, 3)), boots: [st * 8, -hop * .5, st * 5], light: dimV47(t, .25) });
    wavesV47(P, t > .9 && t < 2.7 ? Math.sin(t * 11) * 9 : 0);
  } },
  // 1 · the ogre puts on a tiny crown, and bangs a jam tart down on a paper
  { secs: 4.5, at(pg, t) {
    const go = partV45(t, .05, .5), at = { ogre: [mixV45(520, 400, go), G_V47 - (t < .5 ? Math.abs(Math.sin(t * 12.6)) * 12 : 0), 0, mixV45(.89, .8, go)] };
    const SPLAT = 1.9, down = partV45(t, 1.6, SPLAT) ** 2 * (1 - partV45(t, 2.95, 3.45)), after = t - SPLAT, held = t > 2.97;
    const order = { crown: partV45(t, .6, 1.05), arm: (held ? 12 : -8 * partV45(t, 1.25, 1.6)) * (1 - down) + 100 * down, hold: held ? 'paper' : 'tart', under: 116 * down, nod: 7 * down - 4 * partV45(t, 1.25, 1.6) * (1 - down), swing: held ? Math.sin((t - 2.97) * 9) * 9 * Math.exp(-2.4 * (t - 2.97)) : 0 };
    const tall = partV45(t, .3, .6) * (1 - partV45(t, 3.4, 3.65));
    if (tall > .01) at.table = [660, G_V47 - 176 * tall, 0, 1, tall];
    if (after > 0 && after < .55) at.drops = [660, 462 + after * after * 240, 0, .5 + after * 2.1];
    const jolt = after > 0 && after < .5 ? Math.sin(after * 40) * Math.exp(-7 * after) : 0;
    if (at.table) at.table[1] += Math.abs(jolt) * 8;
    setV47(pg, { act: t < .3 ? 'ogre' : t < SPLAT - .06 ? 'lift' : held ? 'show' : 'bang', at, order, mood: after < 0 ? 'ooh' : after < 1.5 ? 'gasp' : 'ooh', lean: after > 0 ? 5 * (1 - partV45(after, .9, 1.6)) : -2 * partV45(t, .6, 1.4) * (1 - partV45(t, 1.7, 1.9)), shake: jolt * 1.5, boots: [-44 * partV45(t, .1, .4), 0, 0, 1 + (t > 1.25 && t < SPLAT ? .05 : 0) - Math.abs(jolt) * .08], light: dimV47(t, .3) });
  } },
  // 2 · the ogre once more, and then the lion: ROAR!
  { secs: 3.9, at(pg, t) {
    const P = partsV47(pg), st = t < .8 ? Math.sin(t * 7.8) : 0;
    if (t < .85) { setV47(pg, { act: 'ogre', at: { ogre: [520 + st * 16, G_V47 - Math.abs(st) * 20, st * 4, .89 + .04 * Math.abs(st)] }, mood: 'ooh', lean: 3 * partV45(t, 0, .4), boots: [st * 8, -Math.abs(st) * 10, st * 5], light: Math.min(dimV47(t, 0), dimV47(t, .95)) }); wavesV47(P, Math.sin(t * 11) * 9); return; }
    const u = jumpV47(t, .95), roar = partV45(t, 1.3, 1.5) * (1 - partV45(t, 2.9, 3.3)), q = Math.sin(t * 46) * roar;
    wavesV47(P, 0);
    setV47(pg, t < .95 ? { act: 'lion', at: {}, mood: 'ooh', lean: 3, light: dimV47(t, .95) } : { act: 'lion', at: { lion: [650 - roar * 22 + q * 4, G_V47, 0, .92 * u * (1 + roar * .07)], cat: [366 - roar * 20 + q * 5, G_V47, -roar * 9, .76 * Math.min(1, u), .76 * Math.min(1, u) * (1 + roar * .14)] }, mood: 'gasp', lean: 5 + 5 * roar, shake: q * .5, boots: [roar * 4, 0, -4 * roar, 1 + .05 * roar], light: dimV47(t, .95) * (1 - .1 * Math.abs(q)) });
    P.lhead.setAttribute('transform', `rotate(${f(-9 * roar + q * 1.6)} 120 -230)`);
  } },
  // 3 · smaller… smaller… smaller
  { secs: 3.3, at(pg, t) {
    const sizes = [[.3, 2.5], [1.05, 1.5], [1.75, .8], [2.45, .36]];
    let i = -1; for (let j = 0; j < 4; j++) if (t >= sizes[j][0]) i = j;
    if (i < 0) { setV47(pg, Object.assign({}, REST_V47[2], { light: dimV47(t, .3) })); return; }
    const [a, k] = sizes[i], was = i ? sizes[i - 1][1] : 3, u = jumpV47(t, a), size = was + (k - was) * u;
    const light = Math.min(...sizes.map(z => dimV47(t, z[0])));
    setV47(pg, { act: 'mouse', at: { mouse: [560, G_V47, Math.sin((t - a) * 20) * 5 * Math.exp(-4 * (t - a)), Math.max(.1, size)] }, mood: i < 1 ? 'gasp' : 'ooh', lean: mixV45(5, -3, partV45(t, .6, 2.6)), boots: [0, -Math.max(0, Math.sin((t - a) * 9)) * 12 * (t - a < .35 ? 1 : 0), 0, 1 - i * .03], light });
  } },
  // 4 · along comes a cat
  { secs: 4.3, at(pg, t) {
    const P = partsV47(pg), at = {}, mouse = [560, G_V47, 0, .36];
    const wig = t > 1.1 && t < 1.75 ? Math.sin(t * 34) : 0;
    if (t < 1.9) { at.creep = [mixV45(120, 322, partV45(t, .1, 1.1)), G_V47 + (t < 1.1 ? Math.sin(t * 16) * 3 : 0), 0, 1.3]; at.mouse = mouse; }
    else if (t < 2.2) { const u = (t - 1.9) / .3, p = arcV45([335, G_V47, -12, 1.35], [470, G_V47, 14, 2], u, 90); at.spring = p; if (u < .85) at.mouse = mouse; }
    else { const u = jumpV47(t, 2.2), g2 = Math.max(0, t - 3.15), sq = Math.exp(-5 * g2) * Math.sin(g2 * 18) * (g2 > 0 ? .09 : 0); at.full = [520, G_V47 - (g2 > 0 && g2 < .3 ? Math.sin(g2 / .3 * Math.PI) * 24 : 0), 0, 2.3 * mixV45(.6, 1, Math.min(1.08, u)) * (1 + sq), 2.3 * mixV45(.6, 1, Math.min(1.08, u)) * (1 - sq)]; }
    setV47(pg, { act: t < 1.9 ? 'creep' : t < 3.1 ? 'mouse' : t < 3.5 ? 'hic' : 'full', at, mood: t < 1.1 ? 'ooh' : t < 3.1 ? 'gasp' : 'laugh', lean: t < 1.9 ? -3 : mixV45(-3, t > 3.1 ? 0 : 4, partV45(t, 1.9, 2.2)), bounce: t > 3.2 ? -Math.abs(Math.sin((t - 3.2) * 11)) * 7 : 0, boots: [t < 1.9 ? wig * 4 - 12 : 0, 0] });
    P.rump.setAttribute('transform', `translate(${f(wig * 7)},${f(-Math.abs(wig) * 5)})`);
    P.ctail.setAttribute('transform', `rotate(${f(Math.sin(t * 9) * 12)} -112 -74)`);
    // the tail goes in like the last of the spaghetti
    const s = 1 - partV45(t, 2.65, 3.1);
    P.mtail.setAttribute('transform', `translate(58,-172) scale(${f(1 - .1 * (1 - s))},${s.toFixed(2)}) translate(-58,172)`); seenV45(P.mtail, s > .02);
    P.tum.setAttribute('transform', `translate(14,-52) scale(${f(1 + .34 * partV45(t, 3.1, 3.35))}) translate(-14,52)`);
  } },
  // 5 · a bow; and then he pats his tummy. Hic.
  { secs: 4, at(pg, t) {
    const down = partV45(t, .25, .6), up = t > 1.9, pat = t > 2.1 && t < 2.8 ? Math.abs(Math.sin((t - 2.1) * 13)) : 0, hic = t > 2.95 && t < 3.25 ? Math.sin((t - 2.95) / .3 * Math.PI) : 0;
    if (t < .25) { setV47(pg, Object.assign({}, REST_V47[4], { light: dimV47(t, .25) })); return; }
    const k = jumpV47(t, up ? 1.9 : .25);
    setV47(pg, up ? { act: t > 2.95 && t < 3.5 ? 'hic' : 'full', at: { pat: [520, G_V47 - hic * 46, 0, 3.3 * k * (1 + pat * .02), 3.3 * k * (1 - pat * .03)] }, mood: 'laugh', boots: [0, -hic * 30, 0, 1 - pat * .03], light: dimV47(t, 1.9), bounce: -Math.abs(Math.sin(t * 9)) * 6 }
      : { act: 'bow', at: { bow: [450, G_V47, (1 - down) * -14 + Math.sin(t * 5) * 2, 3.5 * k] }, mood: 'laugh', light: dimV47(t, .25), bounce: -Math.abs(Math.sin(t * 9)) * 7 });
    partsV47(pg).a.full.querySelector('.patV47').setAttribute('transform', `translate(0,${f(pat * 7)})`);
  } }
];
// The ogre's arms and head, waving about by a degrees.
function wavesV47(P, a) {
  P.armL.setAttribute('transform', `rotate(${f(a)} -142 -398)`);
  P.armR.setAttribute('transform', `rotate(${f(a * .8)} 142 -398)`);
  P.ohead.setAttribute('transform', `rotate(${f(-a * .7)} 0 -420)`);
}
function tapPlayV47(c) {
  const pg = c.pg;
  if (pg.playingV45) return;
  const n = ((pg.actV47 || 0) + 1) % 6, A = PLAYS_V47[n];
  pg.actV47 = n;
  playV45(pg, A.secs, t => A.at(pg, t), () => { wavesV47(partsV47(pg), 0); setV47(pg, REST_V47[n]); partsV47(pg).lhead.removeAttribute('transform'); });
  const say = (...a) => sayV45(c, ...a);
  if (reduceMotion.matches) { c.pop(...[[520, 420, 'GRRRAAAH!', 80], [750, 480, 'SPLAT!', 96], [500, 110, 'ROOOOAAR!', 104], [560, 480, 'squeak.', 40], [236, 260, 'GULP!', 110], [300, 400, 'hic!', 54]][n]); return; }
  if (n === 0) { say(520, 420, 'GRRRAAAH!', 80, .8); say(330, 610, 'STOMP!', 54, 1.1); say(720, 610, 'STOMP!', 54, 1.6); }
  if (n === 1) { say(212, 330, '“The king said…”', 40, 1.1); say(850, 330, 'SPLAT!', 104, 1.9); }
  if (n === 2) { say(520, 420, 'GRRR…', 60, .1); say(500, 124, 'ROOOOAAAAR!', 104, 1.35); say(1010, 380, 'eek!', 44, 1.7); }
  if (n === 3) { say(250, 110, 'Smaller…', 74, .35); say(260, 220, 'smaller…', 54, 1.1); say(270, 310, 'smaller…', 38, 1.8); say(620, 530, 'squeak.', 32, 2.7); }
  if (n === 4) { say(330, 330, 'wiggle, wiggle…', 42, 1.1); say(760, 330, 'sluuurp…', 46, 2.55); say(236, 260, 'GULP!', 116, 3.12); say(1010, 370, 'ha ha ha!', 52, 3.4); }
  if (n === 5) { say(960, 360, 'clap, clap, clap!', 46, .5); say(290, 430, 'pat, pat…', 38, 2.1); say(330, 320, 'HIC!', 76, 2.95); }
}

/* ---------- beside it: why a shadow grows ---------- */

// Two candles, two walls, and the same little wooden cat, in the two places
// where it makes the most difference. The light goes out from the flame in
// straight lines, just past the top and the bottom of the cat, and on to the
// wall: so its shadow is as many times taller than the cat as the wall is
// further from the flame than the cat is.
const LIGHT_V47 = { flame: 104, wall: 486, tall: 39 };
function toyV47(shadow) {
  const d = 'M-15 23 C-20 2 -14 -6 -7 -9 C-15 -14 -15 -22 -13 -29 L-6 -24 L3 -24 L10 -29 C12 -22 12 -14 5 -9 C12 -4 16 4 14 14 C20 16 24 8 21 0 C30 8 26 23 13 23Z';
  return g('translate(0,2.2) scale(.75)', shadow ? pth(d, DARK_V47, 1.5, DARK_V47) : pth(d, CAT.fur, 2.6) + pth('M-5 -17 h.1 M3 -17 h.1', 'none', 3.4) + pth('M-10 4 l9 2 M-12 11 l9 1', 'none', 2, CAT.dark));
}
// The moving part of a row: the toy at x, its light and its shadow. y: how
// high the flame, the middle of the toy and the middle of the shadow are.
function raysV47(x, y) {
  const L = LIGHT_V47, k = (L.wall - L.flame) / (x - L.flame), h = L.tall * k / 2, a = L.tall / 2;
  return pth(`M${L.flame} ${y} L${L.wall} ${f(y - h)} L${L.wall} ${f(y + h)}Z`, 'rgba(255,214,120,.34)', 0, 'none') + pth(`M${f(x)} ${y - a} L${L.wall} ${f(y - h)} L${L.wall} ${f(y + h)} L${f(x)} ${y + a}Z`, 'rgba(60,40,70,.2)', 0, 'none') +
    pth(`M${L.flame} ${y} L${L.wall} ${f(y - h)} M${L.flame} ${y} L${L.wall} ${f(y + h)}`, 'none', 2.4, '#c98a2c', { 'stroke-dasharray': '9 6' }) +
    g(`translate(${L.wall + 27},${y}) scale(${f(k * .42)},${f(k)})`, toyV47(true)) + ln(x, y + a, x, y + HALF_V47 - 3, SEPIA, 4) + rct(x - 13, y + HALF_V47 - 7, 26, 7, '#b98550', 2) + g(`translate(${f(x)},${y})`, toyV47());
}
// Two rows, each as high as its wall: HALF_V47 up and HALF_V47 down.
const HALF_V47 = 70;
const ROWS_V47 = [{ y: 166, x: 216, far: 396 }, { y: 346, x: 396, far: 216 }];
function vShadowV47() {
  let s = vigSheet('Why a Shadow Grows', 547, 32), d = rct(34, 88, 532, 352, 'transparent', 0, 'none');
  ROWS_V47.forEach((R, i) => {
    const L = LIGHT_V47, foot = R.y + HALF_V47, top = R.y - HALF_V47 - 4;
    // the wall, seen from the side and a little round the corner; the floor; the candle
    d += pth(`M${L.wall} ${top} L${L.wall + 58} ${top - 6} L${L.wall + 58} ${foot + 6} L${L.wall} ${foot}Z`, '#f7e6bd', 2.6, SEPIA) + ln(46, foot, L.wall, foot, SEPIA, 3);
    d += circ(L.flame, R.y, 52, 'url(#glowWarm)', 0, 'none') + rct(L.flame - 9, R.y + 16, 18, foot - R.y - 18, '#f4ecd6', 2.4) + ln(L.flame, R.y + 16, L.flame, R.y + 8, INK, 2.4) + pth(`M${L.flame} ${R.y + 12} C${L.flame - 13} ${R.y + 2} ${L.flame - 5} ${R.y - 8} ${L.flame} ${R.y - 22} C${L.flame + 5} ${R.y - 8} ${L.flame + 13} ${R.y + 2} ${L.flame} ${R.y + 12}Z`, '#ffb52e', 2.2) + rct(L.flame - 22, foot - 7, 44, 7, GOLD, 2.2);
    d += `<g class="raysV47">${raysV47(R.x, R.y)}</g>`;
  });
  s += `<g data-tap="growV47" data-px="300" data-py="180">${d}</g>`;
  s += `<g class="saysV47">${note(286, 263, 'near the candle: BIG', 26, 'middle') + note(286, 443, 'near the wall: small', 26, 'middle')}</g>`;
  s += note(300, 474, 'Light goes straight, and the cat gets in its way.', 24, 'middle');
  return s;
}
// Each little cat walks over to where the other one was, and back again.
function growAtV47(c, t) {
  const u = partV45(t, .1, 1.5) - partV45(t, 2.2, 3.6);
  c.svg.querySelectorAll('.raysV47').forEach((el, i) => { const R = ROWS_V47[i]; el.innerHTML = raysV47(mixV45(R.x, R.far, u), R.y); });
  c.svg.querySelector('.saysV47').style.opacity = u > .02 ? 0 : 1;
}
function tapGrowV47(c) {
  const el = c.el;
  if (el.busyV47 || reduceMotion.matches) return;
  el.busyV47 = true;
  const t0 = performance.now(), step = now => {
    const t = (now - t0) / 1000;
    if (!el.isConnected) return;
    growAtV47(c, Math.min(t, 3.6));
    if (t < 3.6) requestAnimationFrame(step); else el.busyV47 = false;
  };
  requestAnimationFrame(step);
}
const TAPS_V47 = { playV47: tapPlayV47, growV47: tapGrowV47 };
const NOTE_V47 = 'Night in the long room, and one candle on the floor. Boots tells the king how he dealt with the ogre, and it is the best story he has, so he acts it out, and the candle throws it on to the big pale wall behind him. In the still picture he stands with both paws in the air, and the shadow on the wall is the ogre: enormous, arms up, with his big nose, his tusk, his moustache and his tiny hat. The king, the princess and the prince watch from the near side with wide eyes, and so does the old lord in his portrait. Each tap is the next part of the story: the ogre’s shadow puts on a tiny crown, lifts a jam tart, and bangs it down on a paper, “SPLAT!”, and there is a false order, “The king said:”, with the candle shining through it; and Boots, in a cake tin for a crown, does just the same on a stool with a real tart; then the ogre stamps, and there is the lion, “ROOOOAAAAR!”, with Boots’s own small shadow in front of him, every hair on end, and everybody leans back; then the mouse, smaller, smaller, smaller, and everybody leans in; then a cat’s shadow comes creeping, wiggles, springs, the tail goes in like spaghetti, and GULP; then he takes a bow, pats his tummy, and hic. The next tap is the ogre again. Beside it, why a shadow grows: the same little wooden cat between a candle and a wall, once near the candle, where its shadow is big, and once near the wall, where it is small, with the light drawn going straight past it; and with a tap each little cat walks over to the other’s place and back, and its shadow shrinks or grows all the way.';
