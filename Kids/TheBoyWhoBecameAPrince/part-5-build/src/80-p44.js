/* =====================================================================
   PAGE 44: what the king is thinking of
   - four round pictures of the journey north, each with a small scene in it
   - the quiet coach at night: the king looking sideways, the prince looking out
   - what the taps do
   - beside the words: Just Like the Kings, a matching game
   (headTurnV28, showV28, runV28 and the like are in 80-p28.js)
   ===================================================================== */

/* ---------- the four thoughts ----------
   Each is drawn round (0,0), 100 from the middle to the edge. */

// A weed: a clump of jagged leaves with a yellow flower; pulled, with its long
// root and the soil still on it. Where it meets the ground is at (0,0).
function weedV44(pulled) {
  let s = pulled ? pth('M-4 -2 C-3 12 2 18 -2 32 C5 20 7 12 5 -2Z M-3 7 q-8 4 -11 10 M3 10 q7 3 9 9', '#c9a878', 1.8) : '';
  for (const a of [-76, 74, -44, 42, -14, 14]) s += g(`rotate(${a})`, pth('M-2 0 L-9 -13 L-3 -15 L-11 -26 L0 -44 L11 -26 L3 -15 L9 -13 L2 0Z', a % 4 ? '#7f9a3a' : '#9ab54e', 1.8));
  return s + ln(0, -8, 4, -50, '#6f8a34', 3) + circ(4, -52, 8, '#f2c93c', 1.8) + circ(4, -52, 3.4, '#d99a24', 0, 'none');
}
EXTRA_POSES.tugV44 = ({ sx, sy, side, H, waistY }) => [[sx + side * H * .07, sy + H * .14], [side * H * .028, waistY + H * .1]];
EXTRA_POSES.hoistV44 = ({ sx, sy, side, H, r, headCY }) => [[sx + side * H * .13, sy - H * .03], [side * H * .035, headCY - r * 1.5]];
// The two robbers in the turnip patch, putting things right: down at a weed,
// or up with it over their heads. They stand behind a ridge, which hides their
// feet.
const DIG_V44 = [['tall', ROBBER_TALL_BARE, -40, 118, .56], ['short', ROBBER_SHORT_BARE, 44, 112, .62]];
function weedingV44() {
  let s = rct(-110, -110, 220, 220, '#bfe0ee', 0, 'none') + circ(70, -70, 17, '#ffe08a', 1.6, '#d9a23a') + pth('M-110 4 C-60 -14 0 -6 40 -12 C70 -16 100 -8 110 -6 L110 60 L-110 60Z', '#a5c56e', 2) + pth('M-110 26 Q0 14 110 26 L110 110 L-110 110Z', '#a06f40', 2);
  for (const [who, sp, x, y, k] of DIG_V44) {
    const waist = -sp.H + sp.headR * 1.15 + sp.headR * .92 + sp.H * .03 + sp.H * sp.torso, top = -sp.H + sp.headR * 1.15 - sp.headR * 1.5;
    const down = person(sp, { arms: { L: 'tugV44', R: 'tugV44' }, face: { eyes: 'down', brows: 'worried', mouth: 'flat', sweat: true } });
    const up = `<g class="${who}HeldV44">${g(`translate(0,${f(top + 4)}) scale(1.5)`, weedV44(true))}</g>` + person(sp, { arms: { L: 'hoistV44', R: 'hoistV44' }, face: { eyes: 'open', brows: 'shock', mouth: 'grin' } });
    s += `<g class="${who}DownV44">${g(`translate(${x},${y})`, `<g class="tugV44">${g(`scale(${k})`, fineLines(down, 1.1))}</g>`)}</g><g class="${who}UpV44 offV28">${g(`translate(${x},${y}) scale(${k})`, fineLines(up, 1.1))}</g>`;
  }
  // the ridge in front, with turnips in it, and the two weeds
  s += pth('M-110 68 q14 -9 28 -4 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 L110 110 L-110 110Z', '#86552e', 2.2) + pth('M-96 82 h22 M-50 92 h24 M10 84 h22 M60 92 h22', 'none', 3, '#a87a4a');
  for (const x of [-84, 4, 88]) s += g(`translate(${x},68)`, limb('M0 -8 C-4 -20 -12 -26 -16 -24 M0 -8 C0 -22 2 -30 4 -32 M0 -8 C6 -20 12 -24 17 -20', 4, '#5f9440') + pth('M-13 4 C-14 -8 -6 -13 0 -13 C6 -13 14 -8 13 4Z', '#a86a9c', 2));
  s += `<g class="tallWeedV44">${g('translate(-40,70) scale(.8)', weedV44())}</g><g class="shortWeedV44">${g('translate(44,70) scale(.8)', weedV44())}</g>`;
  return s + `<g class="flyAV44 offV28">${g('scale(.84)', weedV44(true))}</g>`;
}
// The windmill, and in front of it the cog the prince carved, pale and new,
// with its teeth in the teeth of an old one.
const COGS_V44 = { big: [26, 56, 33], small: [-37, 80, 22] };
function millV44() {
  const o = { still: true, angle: 0, nocog: true }, k = .235, at = [-30, 68];
  const mill = windmillMill(o).replace(millSails(o), '');
  let s = rct(-110, -110, 220, 220, '#a9d3ea', 0, 'none') + pth('M-110 -58 q20 -14 36 -4 q18 -10 30 4Z M50 -86 q18 -12 30 -3 q14 -6 24 3Z', '#fffaf0', 0, 'none') + rct(-110, 50, 220, 70, '#a9bf74', 2);
  s += g(`translate(${at[0]},${at[1]}) scale(${k})`, fineLines(mill, 1.5));
  s += `<g transform="translate(${f(at[0] + MILL4.hub[0] * k)},${f(at[1] + MILL4.hub[1] * k)})"><g class="sailsV44">${g(`scale(${k * 1.12})`, fineLines(millSails({ still: true, angle: 24 }), 1.5))}</g></g>`;
  // the cogs, near to us, on two stout posts
  const [bx, by, br] = COGS_V44.big, [sx, sy, sr] = COGS_V44.small;
  s += timber(bx - 7, by, 14, 70, '#8a6038') + timber(sx - 6, sy, 12, 50, '#8a6038');
  s += `<g transform="translate(${sx},${sy})"><g class="cogBV44">${cog(sr, 8, '#9a7146')}</g></g><g transform="translate(${bx},${by})"><g class="cogAV44">${cog(br, 12, '#f0cf94')}</g></g>`;
  return s + `<g class="logV44"></g>`;
}
// The field on the hillside with three long level ditches across it, brimming
// with rain, and bushes along their banks.
const SWALE_V44 = [[-18, 11], [22, 14], [68, 17]];
function swalesV44() {
  const line = (y, dy = 0) => `M-112 ${y + 10 + dy} Q0 ${y - 9 + dy} 112 ${y + 10 + dy}`;
  let s = rct(-110, -110, 220, 220, '#cbe2ee', 0, 'none') + `<g class="sunV44">${circ(-62, -72, 17, '#ffe08a', 1.6, '#d9a23a')}</g>` + pth('M-110 -40 Q0 -64 110 -40 L110 110 L-110 110Z', '#94683c', 2.4);
  SWALE_V44.forEach(([y, w], j) => {
    s += pth(line(y, w * .8), 'none', w * .8 + 4, '#5a3a20') + pth(line(y, w * .8), 'none', w * .8, '#c49a66');
    s += pth(line(y), 'none', w + 5, '#4a3019') + pth(line(y), 'none', w, '#6b4728');
    s += `<g class="water${j}V44">${pth(line(y), 'none', w, '#8fc1de') + pth(line(y, -w * .2), 'none', w * .24, '#e8f6fc', { 'stroke-dasharray': '26 14 12 20' })}</g>`;
    s += `<g class="bush${j}V44">`;
    for (let x = -92 + j * 7; x < 100; x += 25) s += `<g transform="translate(${x},${f(y + w * 1.3 + 12 - 19 * (1 - x * x / 12544))}) scale(.86)"><g class="sproutV44">${circ(-5, -6, 6.4, '#5f9440', 1.7) + circ(5, -6, 6, '#77ab4e', 1.7) + circ(0, -12, 6.6, '#6ba048', 1.7)}</g></g>`;
    s += '</g>';
  });
  let rain = '';
  const r = rng(4402);
  for (let i = 0; i < 46; i++) { const x = -100 + r() * 210, y = -60 + r() * 160; rain += `M${f(x)} ${f(y)} l-5 17 `; }
  s += `<g class="rainV44 offV28">${pth(rain, 'none', 3.2, '#4f8fbd', { 'stroke-linecap': 'round' })}</g>`;
  return s + `<g class="cloudV44" transform="translate(190,0)">${pth('M-74 -46 C-96 -48 -94 -76 -70 -74 C-66 -98 -26 -102 -18 -82 C0 -98 34 -92 34 -72 C60 -76 66 -48 44 -46Z', '#8b93a0', 2.6)}</g>`;
}
// The king's barn: a row of fat sacks, Boots in front, bowing, and a rat.
function barnV44() {
  let s = rct(-110, -110, 220, 220, '#c99a62', 0, 'none');
  for (let x = -96; x < 110; x += 24) s += ln(x, -110, x, 40, '#9b6f3e', 1.8);
  s += rct(-110, 38, 220, 80, '#8a6a44', 2.2) + pth('M-110 62 H110 M-110 86 H110', 'none', 1.6, '#6b5032');
  for (const [x, y, w] of [[-68, 14, 40], [-26, 10, 40], [18, 12, 40], [62, 14, 42]]) s += g(`translate(${x},${y - 24})`, grainSack(w, w * 1.05));
  for (const [x, y, w] of [[-90, 44, 46], [-44, 44, 46], [2, 44, 46], [48, 44, 46], [94, 44, 46]]) s += g(`translate(${x},${y})`, grainSack(w, w * 1.1));
  // the rat, looking out from behind the end of the row
  s += `<g class="ratPeepV44">${g('translate(76,46) scale(.62)', ratHead(1))}</g>`;
  s += `<g class="ratRunV44 offV28"><g class="scurryV44">${g('scale(.42)', [-44, -22, 22, 44].map(x => ell(x, 3, 11, 6, '#e9a3a8', 2.6)).join('') + fineLines(ratSide(), 1.3))}</g></g>`;
  const cat = (cls, pose, eyes, off, x = -24) => `<g class="${cls}${off ? ' offV28' : ''}">${ell(x + 6, 84, 44, 6, 'rgba(40,24,12,.3)', 0, 'none') + g(`translate(${x},86) scale(.96)`, bootsUp(pose, { eyes }))}</g>`;
  return s + cat('bootsBowV44', 'bow', 'closed') + cat('bootsHalfV44', 'bowHalf', 'open', true) + cat('bootsLookV44', 'stand', 'wide', true, -10) + cat('bootsGoV44', 'march', 'open', true) + cat('bootsGobV44', 'marchB', 'open', true);
}
// Where each thought is, and how it moves when it grows to play its scene.
const THINK_V44 = { y: 124, xs: [124, 350, 576, 802], R: 97, grow: 1.42, to: [[170, 166], [366, 166], [576, 166], [790, 166]] };
const DRAW_V44 = [weedingV44, millV44, swalesV44, barnV44];
function puffV44(i) {
  // the edge of the thought: a ring of cloud bumps
  const n = 16, R = THINK_V44.R + 4;
  let d = '';
  for (let j = 0; j <= n; j++) { const a = j / n * Math.PI * 2; d += `${j ? `A${f(R * .245)} ${f(R * .245)} 0 0 1 ` : 'M'}${f(Math.cos(a) * R)} ${f(Math.sin(a) * R)} `; }
  return pth(d + 'Z', '#fffaee', 3) + `<clipPath id="thV44${i}"><circle cx="0" cy="0" r="${THINK_V44.R}"/></clipPath><g clip-path="url(#thV44${i})">${DRAW_V44[i]()}</g>` + circ(0, 0, THINK_V44.R, 'none', 3, SEPIA);
}

/* ---------- the coach at night ---------- */

// The same coach, close to, with its lamp somewhere behind us, and a big
// window on the right with the first stars in it.
function nightCoachV44() {
  let s = g('translate(-190,-138) scale(1.6)', coachInside4() + velvetSeat4(84, 372, 560, 424, 724) + velvetSeat4(486, 1130, 560, 424, 724));
  const [x, y, w, h] = [912, 196, 250, 306], r = rng(4401);
  let sky = '<linearGradient id="nightV44" gradientUnits="userSpaceOnUse" x1="0" y1="196" x2="0" y2="502"><stop offset="0" stop-color="#141b42"/><stop offset=".55" stop-color="#2b3468"/><stop offset=".8" stop-color="#5a4f84"/><stop offset="1" stop-color="#a86f84"/></linearGradient>' + rct(x - 10, y - 10, w + 20, h + 20, 'url(#nightV44)', 0, 'none');
  for (const [a, b, c] of [[1000, 250, 9], [1092, 236, 6], [1052, 306, 7], [1122, 322, 10], [960, 318, 5]]) sky += `<g class="twinkleV44" style="animation-delay:${f(-r() * 4)}s">${p5Star(a, b, c)}</g>`;
  for (let i = 0; i < 12; i++) sky += circ(f(920 + r() * 236), f(210 + r() * 150), 1.8, '#fff6cf', 0, 'none');
  sky += `<g class="shootV44 offV28">${pth('M0 0 L-90 -34 L-88 -27Z', '#fff0b8', 0, 'none', { opacity: .8 }) + star4(0, 0, 11, '#fff6cf')}</g>`;
  sky += g('translate(0,0)', bareMountain(1060, 500, 300, 130)) + '<linearGradient id="duskV44" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#181842" stop-opacity="0"/><stop offset=".3" stop-color="#181842" stop-opacity=".5"/><stop offset="1" stop-color="#181842" stop-opacity=".5"/></linearGradient>' + rct(x - 10, 340, w + 20, 170, 'url(#duskV44)', 0, 'none') + pth('M900 478 C960 466 1060 480 1180 468 L1180 520 L900 520Z', '#2c2740', 2, '#1c182c');
  s += coachWindow4(x, y, w, h, sky, .7);
  s += '<radialGradient id="shadeV44" gradientUnits="userSpaceOnUse" cx="520" cy="420" r="760"><stop offset="0" stop-color="#150f30" stop-opacity=".02"/><stop offset=".45" stop-color="#150f30" stop-opacity=".16"/><stop offset="1" stop-color="#150f30" stop-opacity=".5"/></radialGradient>';
  return s + circ(520, 400, 430, 'url(#glowWarm)', 0, 'none', { opacity: .24 }) + rct(-10, -10, 1220, 820, 'url(#shadeV44)', 0, 'none');
}
// Page 44: The king thought of the robbers, the windmill and the muddy field,
// and of a certain cat who saved his grain from the rats. Very quiet. The
// prince has his back to us, looking out at the first stars. He has no idea that
// the king, stroking his beard, is giving him a long look sideways. Over the
// king's head are the four things he is thinking of; the princess, between
// them, can guess.
function pageV44() {
  let s = nightCoachV44();
  // the princess, a little further back, looking up at the thoughts
  const q = PRINCESS, e0 = { eyes: 'up', brows: 'normal', mouth: 'smile' };
  const girl = royalSeated(q, { arms: 'lap', face: e0 }).replace(head(q, 0, -202, q.headR, e0), () => g('rotate(-5 0 -180)', headTurnV28(q, 0, -202, q.headR, e0, -.25)));
  s += g('translate(622,1034) scale(2.72)', fineLines(longHair4(q, -202) + girl, .66));
  // the king
  const parts = kingPartsV28('eat'), K = [318, 1046, 2.94];
  const faceOf = (cls, e, k, off) => `<g class="${cls}${off ? ' offV28' : ''}">${headTurnV28(KING, 0, -206, KING.headR, e, k)}</g>`;
  s += g(`translate(${K[0]},${K[1]}) scale(${K[2]})`, fineLines(parts.body + faceOf('kSideV44', { eyes: 'open', look: 1, brows: 'puzzled', mouth: 'smile' }, .55) + faceOf('kUpV44', { eyes: 'up', brows: 'normal', mouth: 'flat' }, -.2, true) + faceOf('kHaV44', { eyes: 'closed', brows: 'normal', mouth: 'grin' }, .35, true) + `<g class="strokeV44">${parts.arms}</g>`, .64));
  // the prince, his back to us and his hand on the window ledge
  const back = { L: [[-58, -126], [-44, -96]], R: [[56, -142], [62, -180]] };
  // princeBack4 draws his mouth turned down a little: here he is smiling
  const r = PRINCE.headR, my = v => f(-PRINCE.H + r * 1.15 + v * r), mx = u => f(u * r);
  const dreamy = princeBack4(back).replace(`M${mx(.66)} ${my(.6)} Q${mx(.78)} ${my(.52)} ${mx(.9)} ${my(.55)}`, `M${mx(.6)} ${my(.54)} Q${mx(.76)} ${my(.7)} ${mx(.9)} ${my(.5)}`);
  s += `<g data-tap="starV44" data-px="1040" data-py="250">${rct(900, 190, 270, 320, 'transparent', 0, 'none')}` + g('translate(846,1096) scale(3.36)', `<g class="bQuietV44">${fineLines(dreamy, .62)}</g><g class="bOohV44 offV28">${fineLines(princeBack4(back, true), .62)}</g>`) + '</g>';
  // little puffs going up from the crown, and then the thoughts themselves
  for (const [x, y, r] of [[329, 286, 6], [342, 264, 10]]) s += circ(x, y, r, '#fffaee', 2.6);
  s += `<g class="thoughtsV44">${THINK_V44.xs.map((x, i) => `<g data-tap="think${i}V44" data-px="${x}" data-py="60" class="think${i}V44" transform="translate(${x},${THINK_V44.y})">${puffV44(i)}</g>`).join('')}</g>`;
  return s;
}

/* ---------- what the taps do ---------- */

// Let thought i swell up in front of the others and play its scene for ms, and
// then settle back to where it was. play(q) starts the scene; end puts
// everything in the picture back as it was drawn.
function thinkV44(c, i, ms, play, end) {
  const pg = c.pg, el = pg.querySelector(`.think${i}V44`), q = sel => el.querySelector(sel), x0 = THINK_V44.xs[i], y0 = THINK_V44.y, [x1, y1] = THINK_V44.to[i];
  if (pg._busyV44) return;
  pg._busyV44 = true;
  el.parentNode.appendChild(el);
  const at = u => el.setAttribute('transform', `translate(${f(x0 + (x1 - x0) * u)},${f(y0 + (y1 - y0) * u)}) scale(${f((1 + (THINK_V44.grow - 1) * u) * 100) / 100})`);
  runV28(c, 340, t => at(easeV28(t)), () => play(q));
  c.later(() => runV28(c, 340, t => at(1 - easeV28(t)), () => { end(q); el.setAttribute('transform', `translate(${x0},${y0})`); pg._busyV44 = false; }), 340 + ms);
}
const KING_V44 = ['kSideV44', 'kUpV44', 'kHaV44'];
// The robbers: up comes the tall one's weed, up comes the short one's, and that
// one flies off and lands on the tall one's bald head.
function tapThink0V44(c) {
  const show = (who, up) => { showV28(c.pg, [who + 'DownV44', who + 'UpV44'], who + (up ? 'UpV44' : 'DownV44')); };
  thinkV44(c, 0, 3700, q => {
    const tug = who => { const el = q(`.${who}DownV44 .tugV44`); runV28(c, 620, t => el.setAttribute('transform', `translate(${f(Math.sin(t * 34) * 2.4)},${f(7 * Math.sin(t * Math.PI))})`), () => el.removeAttribute('transform')); };
    const sparks = x => c.sparks(THINK_V44.to[0][0] + x, 262, 10, ['#86552e', '#a87a4a', '#5f9440'], 90);
    tug('tall'); c.pop(440, 300, 'nnngh…', 44);
    c.later(() => { show('tall', true); q('.tallWeedV44').classList.add('offV28'); sparks(-56); c.pop(560, 330, 'pop!', 60); }, 640);
    c.later(() => tug('short'), 1100);
    c.later(() => {
      show('short', true); q('.shortWeedV44').classList.add('offV28'); sparks(62); c.pop(650, 390, 'POP!', 78);
    }, 1740);
    c.later(() => {
      // his flies out of his hands, over, and on to the other one's head
      const weed = q('.flyAV44'); show('tall', false); q('.shortHeldV44').classList.add('offV28');
      weed.classList.remove('offV28');
      runV28(c, 620, t => weed.setAttribute('transform', `translate(${f(44 - 84 * t)},${f(-34 - 42 * t - 70 * t * (1 - t))}) rotate(${f(-350 * t)})`), () => { c.pop(470, 320, 'plop!', 54); showV28(c.pg, KING_V44, 'kHaV44'); });
    }, 2350);
  }, q => {
    show('tall', false); show('short', false);
    q('.shortHeldV44').classList.remove('offV28');
    ['.tallWeedV44', '.shortWeedV44'].forEach(s => q(s).classList.remove('offV28'));
    q('.flyAV44').classList.add('offV28'); showV28(c.pg, KING_V44, 'kSideV44');
  });
}
// The windmill: the new cog gives a click, and then it turns, the old one turns
// with it, and round go the sails.
function tapThink1V44(c) {
  const spin = (q, a) => {
    q('.cogAV44').setAttribute('transform', `rotate(${f(a)})`); q('.cogBV44').setAttribute('transform', `rotate(${f(-a * 1.5)})`); q('.sailsV44').setAttribute('transform', `rotate(${f(a)})`);
  };
  thinkV44(c, 1, 4300, q => {
    c.pop(560, 290, 'clunk…', 42); c.pop(640, 340, 'click…', 46, 560); c.pop(590, 400, 'WHIRRR!', 72, 1150);
    runV28(c, 520, t => spin(q, 7 * Math.sin(t * Math.PI * 2)), () => c.later(() => runV28(c, 3500, t => spin(q, 360 * (t < .25 ? t * t * 2.2 : t > .75 ? 1 - (1 - t) * (1 - t) * 2.2 : .1375 + (t - .25) * 1.45)), () => spin(q, 0)), 320));
  }, q => spin(q, 0));
}
// The field: first as it was, all mud. A cloud slides over, and it rains; the
// top ditch fills, and the next, and the next; and up come the bushes.
function tapThink2V44(c) {
  const grow = (q, j, u) => q(`.bush${j}V44`).querySelectorAll('.sproutV44').forEach(el => el.setAttribute('transform', `scale(${f(u * 100) / 100})`));
  const fill = (q, j, u) => { const w = q(`.water${j}V44`); w.setAttribute('opacity', f(Math.min(1, u * 2) * 100) / 100); w.style.clipPath = u >= 1 ? '' : `inset(0 ${f(50 - 50 * u)}% 0 ${f(50 - 50 * u)}%)`; };
  thinkV44(c, 2, 4900, q => {
    runV28(c, 380, t => { for (let j = 0; j < 3; j++) { grow(q, j, 1 - t); fill(q, j, 1 - t); } });
    const cl = q('.cloudV44'), rain = q('.rainV44');
    c.later(() => runV28(c, 600, t => cl.setAttribute('transform', `translate(${f(190 - 168 * easeV28(t))},0)`)), 420);
    c.later(() => {
      rain.classList.remove('offV28'); c.pop(480, 362, 'pitter…', 42); c.pop(664, 396, 'PATTER!', 54, 380);
      runV28(c, 2150, t => rain.setAttribute('transform', `translate(${f(-(t * 1100 % 40) * .3)},${f(t * 1100 % 40 - 20)})`), () => rain.classList.add('offV28'));
      [0, 1, 2].forEach(j => c.later(() => runV28(c, 620, t => fill(q, j, t)), 250 + j * 560));
    }, 1000);
    c.later(() => {
      runV28(c, 500, t => cl.setAttribute('transform', `translate(${f(22 + 168 * easeV28(t))},0)`));
      [0, 1, 2].forEach(j => c.later(() => runV28(c, 420, t => grow(q, j, t < .7 ? t / .7 * 1.25 : 1.25 - .25 * (t - .7) / .3)), j * 260));
      c.pop(590, 384, 'pop, pop, pop!', 44, 120);
    }, 3200);
  }, q => {
    for (let j = 0; j < 3; j++) { grow(q, j, 1); fill(q, j, 1); q(`.water${j}V44`).removeAttribute('opacity'); }
    q('.cloudV44').setAttribute('transform', 'translate(190,0)'); q('.rainV44').classList.add('offV28');
  });
}
// Boots: up from his bow he comes, and sees the rat. It runs for it, with Boots
// stamping after it in his boots; and when it has gone he takes another bow.
const BOOTS_V44 = ['bootsBowV44', 'bootsHalfV44', 'bootsLookV44', 'bootsGoV44', 'bootsGobV44'];
function tapThink3V44(c) {
  const show = one => showV28(c.pg, BOOTS_V44, one);
  thinkV44(c, 3, 4700, q => {
    const rat = q('.ratRunV44'), legs = q('.scurryV44');
    show('bootsHalfV44');
    c.later(() => { show('bootsLookV44'); c.pop(600, 330, '!', 90); }, 350);
    c.later(() => {
      q('.ratPeepV44').classList.add('offV28'); rat.classList.remove('offV28'); c.pop(476, 346, 'EEEK!', 54);
      // out to the left across the front, round, and away to the right
      runV28(c, 2000, t => {
        const back = t > .42, x = back ? -84 + 290 * (t - .42) / .58 : 96 - 180 * t / .42;
        rat.setAttribute('transform', `translate(${f(x)},80) scale(${back ? 1 : -1},1)`);
        legs.setAttribute('transform', `translate(0,${f(-Math.abs(Math.sin(t * 60)) * 6)}) rotate(${f(Math.sin(t * 60) * 5)})`);
        if (back) {
          const go = Math.floor(t * 24) % 2, el = q(go ? '.bootsGoV44' : '.bootsGobV44');
          show(go ? 'bootsGoV44' : 'bootsGobV44');
          el.setAttribute('transform', `translate(${f(28 * (t - .42) / .58)},0)`);
        }
      }, () => rat.classList.add('offV28'));
      c.pop(570, 390, 'stamp! stamp!', 38, 900);
    }, 850);
    c.later(() => show('bootsHalfV44'), 2980);
    c.later(() => { show('bootsBowV44'); c.pop(560, 340, 'ta-daaa!', 68); showV28(c.pg, KING_V44, 'kHaV44'); c.sparks(THINK_V44.to[3][0], 130, 14, ['#f0c95a', '#ffe7a6'], 170); }, 3250);
  }, q => {
    show('bootsBowV44'); q('.ratPeepV44').classList.remove('offV28'); q('.ratRunV44').classList.add('offV28');
    ['.bootsGoV44', '.bootsGobV44'].forEach(s => q(s).removeAttribute('transform'));
    showV28(c.pg, KING_V44, 'kSideV44');
  });
}
// Tap the prince or the window: a star shoots over, and he says so out loud; and
// the king looks up at the ceiling, as if he had never been looking at him.
function tapStarV44(c) {
  const pg = c.pg, star = pg.querySelector('.shootV44');
  if (pg._starV44) return;
  pg._starV44 = true;
  star.classList.remove('offV28');
  runV28(c, 1000, t => { star.setAttribute('transform', `translate(${f(900 + 290 * t)},${f(218 + 96 * t)}) scale(${f((.6 + .6 * Math.sin(t * Math.PI)) * 100) / 100})`); }, () => star.classList.add('offV28'));
  c.later(() => { showV28(pg, ['bQuietV44', 'bOohV44'], 'bOohV44'); c.pop(1020, 300, 'ooh! a star!', 52); }, 420);
  c.later(() => { if (!pg._busyV44) showV28(pg, KING_V44, 'kUpV44'); c.pop(530, 350, 'hm-hm-hmm…', 46); }, 950);
  c.later(() => { showV28(pg, ['bQuietV44', 'bOohV44'], 'bQuietV44'); if (!pg._busyV44) showV28(pg, KING_V44, 'kSideV44'); pg._starV44 = false; }, 2900);
}

/* ---------- beside the words ---------- */

// Page 44, beside the words: just like the kings. On the left the three kings of
// long ago, each in his gold medallion, with what he gave: food, coins, wisdom.
// On the right three things the prince did in Part Four, in another order: the
// windmill mended, so that the woodcutters have coins again; the field saved,
// with what he had read in his books; the turnip patch, where the robbers now
// work for their food. Dotted lines show which belongs with which. Tap a deed:
// it flies over to its king, and its line is drawn in gold.
const MATCH_V44 = { kx: 92, dx: 498, ys: [130, 258, 386], r: 44, dock: 204,
  // for each deed from the top down: whose it is (0, 1, 2), and its name
  deeds: [[1, 'the mill'], [2, 'the field'], [0, 'the farm']] };
function deedV44(i) {
  // a small copy of the thought the king had, with one thing added to it
  const k = MATCH_V44.r / 97, pic = [
    () => millV44() + [[-64, 44], [-44, 60], [-76, 66]].map(([x, y]) => p5GoldCoin(x, y, 21)).join(''),
    () => swalesV44() + g('translate(0,44) rotate(-6)', openBook(54, '#2b4a8b')),
    () => weedingV44()][i]().replace(/V44/g, 'dV44');
  return `<clipPath id="deV44${i}"><circle cx="0" cy="0" r="97"/></clipPath>` + g(`scale(${f(k * 1000) / 1000})`, `<g clip-path="url(#deV44${i})">${pic}</g>`) + circ(0, 0, MATCH_V44.r, 'none', 3, SEPIA);
}
function matchLineV44(i, gold) {
  const M = MATCH_V44, y0 = M.ys[i], y1 = M.ys[M.deeds[i][0]], d = `M${M.dx - M.r - 5} ${y0} C${M.dx - 150} ${y0} ${M.kx + 190} ${y1} ${M.kx + M.r + 11} ${y1}`;
  return gold ? pth(d, 'none', 9, SEPIA) + pth(d, 'none', 5, '#f0c95a') : pth(d, 'none', 3, SEPIA, { 'stroke-dasharray': '1 9', 'stroke-linecap': 'round', opacity: .8 });
}
function vigMatchV44() {
  const M = MATCH_V44;
  let s = vigSheet('Just Like the Kings', 544, 32);
  const kings = [[TP_KING1, 'food'], [TP_KING2, 'coins'], [TP_KING3_OLD, 'wisdom']];
  s += `<g class="linesV44">${M.deeds.map((d, i) => matchLineV44(i)).join('')}</g>` + M.deeds.map((d, i) => `<g class="gold${i}V44 offV28">${matchLineV44(i, true)}</g>`).join('');
  kings.forEach(([sp, word], i) => {
    s += `<g class="kingMV44">${p5Medal('mkV44' + i, M.kx, M.ys[i], M.r - 2, tpFill('oat1', 'a'), g(`translate(${M.kx},${M.ys[i]}) scale(.76)`, p5WovenKing(sp, 0, 0)))}</g>` + note(M.kx, M.ys[i] + M.r + 26, word, 27, 'middle');
  });
  M.deeds.forEach(([who, word], i) => {
    s += circ(M.dx, M.ys[i], M.r - 2, 'none', 2.2, SEPIA, { 'stroke-dasharray': '5 6', opacity: .6 }) + note(M.dx, M.ys[i] + M.r + 26, word, 27, 'middle');
  });
  M.deeds.forEach((d, i) => {
    s += `<g data-tap="matchV44" data-deed="${i}" data-px="${M.dx}" data-py="${M.ys[i]}">${rct(M.dx - 62, M.ys[i] - 58, 124, 124, 'transparent', 0, 'none')}<g class="deed${i}V44" transform="translate(${M.dx},${M.ys[i]})">${deedV44(i)}</g></g>`;
  });
  return s;
}
function tapMatchV44(c) {
  const pg = c.pg, M = MATCH_V44, q = sel => pg.querySelector(sel), done = pg._matchV44 || (pg._matchV44 = [false, false, false]);
  if (pg._flyV44) return;
  // all three are home: this tap sends them back to the start
  if (done.every(Boolean)) {
    pg._flyV44 = true;
    M.deeds.forEach((d, i) => q(`.gold${i}V44`).classList.add('offV28'));
    return runV28(c, 600, t => M.deeds.forEach(([who], i) => {
      const u = easeV28(t);
      q(`.deed${i}V44`).setAttribute('transform', `translate(${f(M.dock + (M.dx - M.dock) * u)},${f(M.ys[who] + (M.ys[i] - M.ys[who]) * u)})`);
    }), () => { pg._matchV44 = null; pg._flyV44 = false; });
  }
  const i = +c.el.dataset.deed;
  if (done[i]) return;
  pg._flyV44 = true;
  const who = M.deeds[i][0], deed = q(`.deed${i}V44`);
  c.el.parentNode.appendChild(c.el);
  runV28(c, 850, t => {
    const u = easeV28(t), k = 1 + .22 * Math.sin(t * Math.PI);
    deed.setAttribute('transform', `translate(${f(M.dx + (M.dock - M.dx) * u)},${f(M.ys[i] + (M.ys[who] - M.ys[i]) * u - 34 * Math.sin(t * Math.PI))}) rotate(${f(-360 * u)}) scale(${f(k * 100) / 100})`);
  }, () => {
    deed.setAttribute('transform', `translate(${M.dock},${M.ys[who]})`);
    q(`.gold${i}V44`).classList.remove('offV28');
    done[i] = true; pg._flyV44 = false;
    c.sparks(M.dock - 52, M.ys[who], 9, ['#f0c95a', '#ffe7a6', '#d99650'], 80);
    if (done.every(Boolean)) c.later(() => M.ys.forEach((y, j) => c.later(() => c.sparks(150, y, 12, ['#f0c95a', '#ffe7a6', '#fff6cf'], 130, 2), j * 160)), 250);
  });
}
