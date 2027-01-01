/* =====================================================================
   PAGE 28: the king has fallen asleep, and the princess tells the rest
   - helpers that pages 43 and 44 use too: turning a head, showing one
     drawing of several, moving things frame by frame, hands with fingers
   - the king in pieces, so his crown can slip and his beard can rise
   - the princess, the prince, and the little ship and owl she weaves
   - the page, and what the taps do
   - beside the words: A Head Weighs as Much as a Cat
   ===================================================================== */

/* ---------- helpers for pages 28, 43 and 44 ---------- */

// A head turned to one side: k -1 is all the way to the left of the picture, 1
// to the right. The face slides round; hair and hat stay where they are.
function headTurnV28(sp, cx, cy, r, e, k) {
  const plain = face(cx, cy, r, e), far = k < 0 ? -1 : 1;
  const ear = circ(cx + far * r * .98, cy + r * .1, r * .2, sp.skin, 2);
  return head(sp, cx, cy, r, e).replace(plain, () => g(`translate(${f(k * r * .2)},0)`, plain))
    .replace(ear, circ(cx + far * r * (.98 - .16 * Math.abs(k)), cy + r * .1, r * .2, sp.skin, 2));
}
// Show one of several drawings in the same place, and hide the others.
function showV28(pg, all, one) {
  for (const cls of all) pg.querySelectorAll('.' + cls).forEach(el => el.classList.toggle('offV28', cls !== one));
}
// Do something every frame for ms milliseconds: fn is given 0 at the start
// and 1 at the end. With reduced motion it goes straight to the end. It stops
// by itself when the page has gone.
function runV28(c, ms, fn, done) {
  const end = () => { fn(1); if (done) done(); }, t0 = performance.now();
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
const easeV28 = t => t * t * (3 - 2 * t);
// How far along we are between a and b, from 0 to 1.
const partV28 = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
// An open hand, palm up, its wrist at (0,0), reaching to the right.
function palmV28(skin) {
  let s = limb('M4 1 L9 -8', 3.6, skin);
  for (const [x, y] of [[20, -5], [22, -1], [20, 3]]) s += limb(`M8 1 L${x} ${y}`, 3.6, skin);
  return s + pth('M-5 -4 C1 -6 9 -5 12 -2 C14 3 9 8 2 8 C-4 8 -7 4 -5 -4Z', skin, 2) + pth('M-5 -3 C1 -4 9 -3 12 0 C12 4 8 6 2 6.4 C-3 6.4 -6 4 -6 1Z', skin, 0, 'none');
}
// A fist with its first finger up, the finger's tip at about (0,-21).
function hushHandV28(skin) {
  return limb('M0 0 L0 -18', 4.4, skin) + circ(0, 1, 8, skin, 2.2) + pth('M-5 -2 q3 2 2 5 M0 -1 q3 2 1 5 M4.6 -1 q2 2 0 4', 'none', 1.5);
}
// The king without his hat and beard: those go on top, so that they can move.
const KING_BARE_V28 = Object.assign({}, KING, { beard: null, hat: null });
// His long beard, and his moustache, for a head of radius r at (0,0). wild:
// how much it sticks out to our left, where he has slept on it (0 to 1).
function beardV28(r, wild = 0) {
  const P = (x, y) => `${f(x * r)} ${f(y * r)}`, w = wild;
  const left = w ? `C${P(-1.1, .5)} ${P(-1.2, .7)} ${P(-1.62, .62)} L${P(-1.2, .9)} L${P(-1.78, 1.12)} L${P(-1.14, 1.26)} L${P(-1.56, 1.66)} L${P(-.82, 1.6)} L${P(-.86, 2.02)} L${P(-.36, 1.84)}` :
    `C${P(-1.1, 1.1)} ${P(-.7, 1.7)} ${P(-.3, 1.95)}`;
  return pth(`M${P(-.98, -.05)} ${left} Q${P(-.15, 1.8)} ${P(0, 2.05)} Q${P(.15, 1.8)} ${P(.3, 1.95)} C${P(.7, 1.7)} ${P(1.1, 1.1)} ${P(.98, -.05)} L${P(.76, .12)} Q${P(.5, .66)} ${P(0, .64)} Q${P(-.5, .66)} ${P(-.76, .12)}Z`, KING.hair, 2.5) +
    pth(`M${P(-.45, .9)} q${P(.05, .5)} ${P(-.05, .8)} M${P(.45, .9)} q${P(-.05, .5)} ${P(.05, .8)} M${P(0, .8)} l${P(0, .9)}${w ? ` M${P(-.84, .7)} q${P(-.2, .2)} ${P(-.46, .16)} M${P(-.8, 1.06)} q${P(-.2, .2)} ${P(-.42, .24)}` : ''}`, 'none', 1.2, 'rgba(120,110,95,.6)');
}
function moustacheV28(r) {
  const P = (x, y) => `${f(x * r)} ${f(y * r)}`;
  return pth(`M${P(-.28, .36)} Q${P(0, .24)} ${P(.28, .36)}`, 'none', r * .12, KING.hair) +
    pth(`M${P(-.06, .3)} C${P(-.3, .22)} ${P(-.5, .3)} ${P(-.62, .5)} M${P(.06, .3)} C${P(.3, .22)} ${P(.5, .3)} ${P(.62, .5)}`, 'none', r * .14, KING.hair);
}
// The king sitting, in two pieces, so that other heads can be put between
// them: his body, and his arms with whatever lies under them (under).
function kingPartsV28(arms, under = '') {
  const cut = '<!--arms-->', whole = kingSeated({ arms, under: cut });
  const at = whole.indexOf(cut);
  return { body: whole.slice(0, at).replace(head(KING, 0, -206, KING.headR, { specs: true }), ''), arms: under + whole.slice(at + cut.length) };
}

/* ---------- the coach, with night coming on ---------- */

// The coach as it always is, seen from a little nearer. Everything in it is
// drawn where page 2 has it, and then moved up and made bigger all at once.
const COACH_V28 = 'translate(-80,-46) scale(1.15)';
function coachV28() {
  const sky = (id) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="196" x2="0" y2="420"><stop offset="0" stop-color="#39406e"/><stop offset=".4" stop-color="#6d5f93"/><stop offset=".68" stop-color="#c07f92"/><stop offset=".86" stop-color="#f3a468"/><stop offset="1" stop-color="#ffce88"/></linearGradient>`;
  let s = coachInside4();
  const fields = sky('skyaV28') + rct(360, 190, 170, 230, 'url(#skyaV28)', 0, 'none') +
    pth('M360 360 C400 350 460 358 530 346 L530 430 L360 430Z', '#6d5d7e', 1.6, '#4a3e5c') + pth('M360 378 C420 370 470 376 530 368 L530 430 L360 430Z', '#6b4f38', 2, '#46331f') +
    [[388, 402, 8], [430, 396, 6], [470, 406, 9], [504, 394, 6]].map(([x, y, w]) => stump(x, y, w)).join('') + rct(360, 340, 170, 90, 'rgba(46,36,80,.28)', 0, 'none');
  const shine = pth('M388 412 L470 204 L492 204 L410 412Z M424 412 L504 210 L512 212 L434 412Z', 'rgba(255,250,235,.13)', 0, 'none');
  // the glass is what rattles when he snores
  s += `<g class="glassV28">${coachWindow4(372, 206, 142, 204, fields + shine, .7)}</g>`;
  const mount = sky('skybV28') + rct(930, 190, 190, 230, 'url(#skybV28)', 0, 'none') + bareMountain(1024, 426, 300, 196) + rct(930, 190, 190, 240, 'rgba(46,36,80,.34)', 0, 'none');
  s += `<g class="glassV28">${coachWindow4(946, 206, 156, 204, mount, .5)}</g>`;
  s += velvetSeat4(84, 372, 560, 424, 724) + velvetSeat4(486, 1130, 560, 424, 724);
  s += '<radialGradient id="duskV28" gradientUnits="userSpaceOnUse" cx="700" cy="330" r="740"><stop offset="0" stop-color="#1c1638" stop-opacity="0"/><stop offset=".35" stop-color="#1c1638" stop-opacity=".04"/><stop offset="1" stop-color="#1c1638" stop-opacity=".36"/></radialGradient>';
  return g(COACH_V28, s + rct(-10, -10, 1220, 820, 'url(#duskV28)', 0, 'none') + p5Lamp());
}

/* ---------- the three of them ---------- */

// The rug over the king's knees: green wool, checked in cream and red, with a
// fringe. Drawn in the king's own measure, his feet at (0,0).
function rugV28() {
  const d = 'M-58 -106 C-40 -116 40 -116 58 -106 C68 -84 74 -62 76 -40 Q0 -30 -76 -40 C-74 -62 -68 -84 -58 -106Z';
  let s = '', k = '';
  for (let x = -72; x <= 76; x += 9) s += ln(x, -40, x + (x < 0 ? -1 : 1), -29, '#e9dcb4', 2.2);
  for (const x of [-48, -16, 16, 48]) k += pth(`M${f(x * .76)} -116 Q${f(x * 1.02)} -74 ${f(x * 1.14)} -30`, 'none', 5, '#2f5f48') + pth(`M${f(x * .76 + 5)} -116 Q${f(x * 1.02 + 6)} -74 ${f(x * 1.14 + 6)} -30`, 'none', 1.6, '#f0dfae');
  for (const y of [-96, -74, -52]) k += pth(`M-80 ${y} Q0 ${y + 9} 80 ${y}`, 'none', 5, '#2f5f48') + pth(`M-80 ${y + 6} Q0 ${y + 15} 80 ${y + 6}`, 'none', 1.6, '#c8453c');
  return s + `<clipPath id="rugV28"><path d="${d}"/></clipPath>` + pth(d, '#4d8a68', 0, 'none') + `<g clip-path="url(#rugV28)">${k}</g>` + pth(d, 'none', 2.5);
}
// The king, fast asleep in the corner. His head has sunk on to his shoulder;
// the beard, the crown and the two faces (asleep, and snoring) are all
// separate, and so is a second drawing of him sitting bolt upright.
function kingV28() {
  const r = KING.headR, sleepy = kingPartsV28('fold', rugV28()), bolt = kingPartsV28('rest', rugV28());
  const nap = (cls, e, off) => `<g class="${cls}${off ? ' offV28' : ''}">${head(KING_BARE_V28, 0, 0, r, e)}</g>`;
  const hd = nap('hushV28', { eyes: 'closed', brows: 'normal', mouth: 'small' }) + nap('honkV28', { eyes: 'closed', brows: 'shock', mouth: 'O' }, true) +
    `<g class="beardV28">${beardV28(r)}</g><g class="tacheV28">${moustacheV28(r)}</g><g class="crownV28">${g(CROWN_V28.on, courtHat(KING, 0, 0, r))}</g>`;
  const up = headTurnV28(Object.assign({}, KING), 0, -210, r, { eyes: 'wide', brows: 'shock', mouth: 'talk' }, .1);
  const asleep = `<g class="asleepV28">${g('rotate(-5)', sleepy.body + `<g class="nodV28">${g('translate(-15,-196) rotate(-22)', hd)}</g>` + `<g class="tumV28">${sleepy.arms}</g>`)}</g>`;
  const awake = `<g class="awakeV28 offV28"><g class="jumpV28">${bolt.body + up + bolt.arms}</g></g>`;
  // the cushion behind his head, wedged into the corner
  const pillow = g('translate(-54,-206) rotate(-14)', pth('M-42 -34 C-20 -42 20 -42 42 -34 C48 -14 48 14 42 34 C20 42 -20 42 -42 34 C-48 14 -48 -14 -42 -34Z', '#e2b551', 2.5) + pth('M-32 -24 C-14 -30 14 -30 32 -24 M-32 24 C-14 30 14 30 32 24', 'none', 1.8, '#a87b22') + [[-44, -36], [-44, 36], [44, -36]].map(([x, y]) => circ(x, y, 5, '#9e2b2f', 1.8)).join(''));
  return pillow + asleep + awake;
}
// Where his crown sits while he dozes, and where it ends up after a snore.
const CROWN_V28 = { on: 'rotate(-5)' };
// The crown on its way down: t 0 is on his head, 1 is over his nose.
function crownAtV28(pg, t) { pg.querySelector('.crownV28').setAttribute('transform', `translate(${f(t * 3)},${f(t * 23)}) rotate(${f(t * 11)})`); }

// The princess, leaning in to tell it, a finger to her lips and her other
// hand held out with the gold threads rising from it.
function princessV28() {
  const sp = PRINCESS, cut = '<!--arms-->', whole = royalSeated(sp, { arms: 'lap', under: cut, face: { eyes: 'open', mouth: 'smile' } });
  const body = whole.slice(0, whole.indexOf(cut)).replace(head(sp, 0, -202, sp.headR, { eyes: 'open', mouth: 'smile' }), '');
  const G = sp.shirt, r = sp.headR;
  // her eyes shine: two lights in each
  const shine = k => [-1, 1].map(d => circ(d * r * .36 + k * r * .27 - r * .05, -202 - r * .05, r * .045, '#fff', 0, 'none') + circ(d * r * .36 + k * r * .27 + r * .03, -202 + r * .07, r * .026, '#fff', 0, 'none')).join('');
  const faceOf = (cls, e, k, off) => `<g class="${cls}${off ? ' offV28' : ''}">${headTurnV28(sp, 0, -202, r, e, k) + (e.look ? shine(k) : '')}</g>`;
  const heads = faceOf('tellV28', { eyes: 'open', look: 1, brows: 'shock', mouth: 'smile' }, .35) + faceOf('lookV28', { eyes: 'open', look: -1, brows: 'shock', mouth: 'grin' }, -.5, true) + faceOf('gladV28', { eyes: 'closed', brows: 'normal', mouth: 'grin' }, .5, true);
  const arm = (d, c) => limb(d, 15, G) + circ(c[0], c[1], 8.5, GOLD, 1.6);
  const give = `<g class="giveV28">${arm('M-36 -162 L-60 -132 L-84 -141', [-78, -139])}${g('translate(-88,-143) scale(-1.15,1.15) rotate(-16)', palmV28(sp.skin))}</g>`;
  const hush = `<g class="hushArmV28">${arm('M36 -162 L60 -140 L18 -166', [23, -162.8])}${g('translate(10,-172.5) rotate(-13)', hushHandV28(sp.skin))}</g>`;
  return longHair4(sp, -202) + body + `<g class="headV28">${heads}</g>` + give + hush;
}

// The prince, all ears: bent forward with his elbows on his knees and his
// chin on his hands. And the prince with both hands out to catch a ship.
EXTRA_POSES.chinV28 = ({ sx, side, H, r, headCY, waistY }) => [[sx + side * H * .07, waistY + H * .01], [side * r * .5, headCY + r * 1.02]];
EXTRA_POSES.catchV28 = ({ sx, sy, side, H }) => [[sx + side * H * .13, sy + H * .07], [sx + side * H * .13, sy - H * .1]];
function princeV28() {
  const sp = Object.assign({}, PRINCE, { torso: .235 }), r = sp.headR, low = Object.assign({}, sp);
  const cape = pth('M-34 -172 C-58 -150 -66 -118 -68 -92 L68 -92 C66 -118 58 -150 34 -172Z', '#a3243a', 2.5) + pth('M-66 -96 Q0 -86 66 -96', 'none', 4, GOLD);
  const turned = (e, k, o) => { const plain = head(sp, 0, -sp.H + r * 1.15, r, e); return seated(sp, Object.assign({ face: e }, o), 98).replace(plain, () => headTurnV28(sp, 0, -sp.H + r * 1.15, r, e, k)); };
  // his fists, in front of his cheeks; how high his head is when he sits
  const headY = -98 - (r * .92 + sp.H * .03 + sp.H * sp.torso), fists = [-1, 1].map(d => g(`translate(${f(d * r * .56)},${f(headY + r * .98)}) scale(${d},1)`, circ(0, 0, 9.4, sp.skin, 2.2) + pth('M-7 -3 q3 -4 6 -1 M-3 -6 q4 -2 6 1 M3 -6 q4 0 4 4', 'none', 1.5))).join('');
  const listen = cape + turned({ eyes: 'open', look: -1, brows: 'shock', mouth: 'smile' }, -.55, { arms: { L: 'chinV28', R: 'chinV28' } }) + fists;
  const wow = cape + turned({ eyes: 'up', brows: 'shock', mouth: 'grin' }, -.1, { arms: { L: 'catchV28', R: 'catchV28' } });
  const laugh = cape + turned({ eyes: 'closed', brows: 'normal', mouth: 'grin' }, -.3, { arms: { L: 'chinV28', R: 'chinV28' } }) + fists;
  return `<g class="listenV28">${listen}</g><g class="laughV28 offV28">${laugh}</g><g class="catchV28 offV28">${wow}</g>`;
}

/* ---------- what she weaves ---------- */

// Turn a woven drawing to gold: every dye becomes one of the yellows.
function goldV28(svg) {
  const to = [['woad', 'weld'], ['madder', 'tawny'], ['walnut', 'tawny'], ['oat', 'weld'], ['sage', 'weld']];
  for (const [a, b] of to) {
    svg = svg.replace(new RegExp(`#tp-${a}(\\d)`, 'g'), `#tp-${b}$1`);
    TP[a].forEach((col, i) => { svg = svg.split(col).join(TP[b][i]); });
  }
  return svg;
}
// The little ship, woven all in gold, its foot at (0,0): with its sail hanging
// slack, and with its sail full.
function shipV28() {
  const one = (cls, sail, off) => { const p = p5Ship({ id: cls, sail, noAnchor: true }); return `<g class="${cls}${off ? ' offV28' : ''}">${g('scale(.4)', goldV28(p.back + p.front))}</g>`; };
  const wave = pth('M-118 8 q15 -14 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0', 'none', 7, TP.ink, { transform: 'translate(-2,0)' }) + pth('M-118 8 q15 -14 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0', 'none', 3.6, TP.weld[1], { transform: 'translate(-2,0)' });
  return one('slackV28', 'slack') + one('fullV28', 'full', true) + wave;
}
// Gold threads, each a list of points: laid in ink first, then in gold.
const threadV28 = (d, w = 3.2) => pth(d, 'none', w + 2.6, 'rgba(70,40,10,.75)') + pth(d, 'none', w, '#f0c95a');

// Where things are in the picture: the palm the threads rise from, the ship,
// the owl, and the people.
const AT_V28 = { palm: [352, 482], ship: [420, 300], owl: [872, 306], king: [192, 872, 2.2], girl: [600, 890, 2.74], boy: [1012, 838, 2.51] };
// The threads from her palm up into the ship, and on, round behind her head,
// into the owl, who is only half made.
function threadsV28() {
  const [px, py] = AT_V28.palm, [sx, sy] = AT_V28.ship;
  let s = '';
  [[-66, -30], [-36, -10], [-4, 4], [30, 20], [62, 40]].forEach(([dx, bend]) => { s += threadV28(`M${px} ${py} C${px + bend} ${py - 60} ${sx + dx - bend * .4} ${sy + 90} ${sx + dx} ${sy + 4}`, 2.6); });
  return s;
}
function owlThreadsV28() {
  const [ox, oy] = AT_V28.owl;
  return threadV28(`M${AT_V28.ship[0] + 80} ${AT_V28.ship[1] - 40} C560 170 640 170 720 210 C770 236 800 300 ${ox - 30} ${oy - 20}`, 3) +
    [-26, -10, 8, 24].map((dx, i) => threadV28(`M${ox + dx} ${oy - 44} q${[-8, 6, -6, 8][i]} 26 ${[2, -2, 4, -4][i]} ${[52, 66, 58, 46][i]}`, 2.4)).join('');
}
function owlV28() {
  const [ox, oy] = AT_V28.owl;
  return g(`translate(${ox},${oy}) scale(.5)`, `<clipPath id="owlV28"><path d="M-170 -340 H170 V-76 L96 -62 L72 -90 L48 -58 L24 -88 L0 -56 L-24 -88 L-48 -58 L-72 -90 L-96 -62 L-170 -76Z"/></clipPath><g clip-path="url(#owlV28)"><g class="owlOpenV28">${goldV28(tpOwl({ turn: -24 }))}</g><g class="owlBigV28 offV28">${goldV28(tpOwl({ turn: 20, eyes: 'big' }))}</g></g>`);
}

/* ---------- the page ---------- */

// Page 28: The king stopped. He had fallen asleep. “The third king is my
// favourite,” whispered the princess, and she told the rest herself. The king
// is in the corner with a rug on his knees, fast asleep. The princess has
// moved up to the middle: a finger to her lips, her eyes shining. She knows
// this one by heart. From her other hand gold threads go up, and they are
// already weaving a little ship, and the start of an owl.
function pageV28() {
  const put = ([x, y, k], inner, thin = .72) => g(`translate(${x},${y}) scale(${k})`, fineLines(inner, thin));
  let s = coachV28();
  s += `<g data-tap="snoreV28" data-px="176" data-py="330">${rct(10, 250, 300, 550, 'transparent', 0, 'none')}${put(AT_V28.king, kingV28())}</g>`;
  s += `<g data-tap="tellV28" data-hint="no">${rct(880, 330, 300, 470, 'transparent', 0, 'none')}${put(AT_V28.boy, princeV28())}</g>`;
  s += `<g data-tap="tellV28" data-px="600" data-py="240">`;
  s += `<g class="glowV28">${circ(AT_V28.ship[0], AT_V28.ship[1] - 90, 150, 'url(#glowWarm)', 0, 'none', { opacity: .55 })}${circ(AT_V28.owl[0], AT_V28.owl[1] - 90, 120, 'url(#glowWarm)', 0, 'none', { opacity: .5 })}</g>`;
  s += `<g class="owlThreadsV28">${owlThreadsV28()}</g><g class="owlV28">${owlV28()}</g>`;
  s += put(AT_V28.girl, princessV28(), .66);
  s += `<g class="threadsV28">${threadsV28()}</g></g>`;
  // the ship goes in front of everybody, and lets taps through to them
  s += `<g class="shipV28" style="pointer-events:none" transform="translate(${AT_V28.ship.join(',')})"><g class="bobV28">${shipV28()}</g></g>`;
  s += `<g class="windV28 offV28" style="pointer-events:none"></g>`;
  return s;
}

/* ---------- what the taps do ---------- */

const KING_FACES_V28 = ['hushV28', 'honkV28'], GIRL_V28 = ['tellV28', 'lookV28', 'gladV28'], BOY_V28 = ['listenV28', 'laughV28', 'catchV28'], OWL_V28 = ['owlOpenV28', 'owlBigV28'];
// One enormous snore, ms long: his mouth opens, his beard and moustache blow
// out, the glass rattles in both windows, and the breath goes curling off
// across the coach.
function snoreV28(c, ms) {
  const q = sel => c.pg.querySelector(sel), wind = q('.windV28'), beard = q('.beardV28'), tache = q('.tacheV28');
  showV28(c.pg, KING_FACES_V28, 'honkV28');
  c.once(c.pg, 'rattlingV28', 1260);
  beard.style.animation = tache.style.animation = 'none';
  const curl = (x, y, w, k) => pth(`M${x} ${y} C${x + w * .4} ${y - 34 * k} ${x + w * .7} ${y + 26 * k} ${x + w} ${y - 10 * k} c26 -14 30 -44 8 -50 c-18 -4 -28 16 -12 26`, 'none', 7, '#fff6df', { 'stroke-linecap': 'round' });
  wind.innerHTML = curl(0, 0, 210, 1) + curl(26, 44, 150, .8) + curl(40, -46, 130, .7);
  wind.classList.remove('offV28');
  runV28(c, ms, t => {
    const puff = Math.sin(Math.min(1, t * 1.15) * Math.PI), shake = puff * Math.sin(t * 95);
    beard.setAttribute('transform', `rotate(${f(-puff * 13 + shake * 2)}) scale(${f((1 + puff * .1) * 100) / 100},${f((1 + puff * .16) * 100) / 100})`);
    tache.setAttribute('transform', `translate(0,${f(-puff * 2.4 + shake)}) scale(${f((1 + puff * .3) * 100) / 100},1)`);
    wind.setAttribute('transform', `translate(${f(190 + 260 * t)},${f(440 - 130 * t)}) scale(${f((.45 + .8 * t) * 100) / 100})`);
    wind.setAttribute('opacity', f(Math.min(1, t * 6) * (1 - partV28(t, .6, 1)) * .9 * 100) / 100);
  }, () => {
    beard.removeAttribute('transform'); tache.removeAttribute('transform');
    beard.style.animation = tache.style.animation = '';
    wind.classList.add('offV28'); wind.innerHTML = '';
    showV28(c.pg, KING_FACES_V28, 'hushV28');
  });
}
// Tap the king. The first time, a snore so big that his crown slides down over
// his nose. The next time he sits bolt upright, says he is awake, and is asleep
// again before he has got to the end of the word.
function tapSnoreV28(c) {
  const pg = c.pg;
  if (pg._busyV28) return;
  pg._busyV28 = true;
  const q = sel => pg.querySelector(sel), still = reduceMotion.matches;
  if (!pg._noseV28) {
    pg._noseV28 = true;
    c.pop(196, 316, 'zzzz…', 40);
    c.later(() => {
      snoreV28(c, 1500);
      c.pop(206, 236, 'HONNNNK!', 76);
      c.pop(430, 470, 'rattle!', 40, 250); c.pop(1096, 210, 'rattle!', 40, 420);
      showV28(pg, GIRL_V28, 'lookV28'); showV28(pg, OWL_V28, 'owlBigV28');
      c.later(() => showV28(pg, BOY_V28, 'laughV28'), still ? 0 : 500);
    }, still ? 0 : 550);
    c.later(() => runV28(c, 620, t => crownAtV28(pg, t < .7 ? t * t / .49 * 1.06 : 1 + .06 * Math.cos((t - .7) * 5.2)), () => { crownAtV28(pg, 1); c.pop(190, 350, 'plop!', 44); }), still ? 0 : 1300);
    c.later(() => { showV28(pg, GIRL_V28, 'tellV28'); showV28(pg, BOY_V28, 'listenV28'); showV28(pg, OWL_V28, 'owlOpenV28'); pg._busyV28 = false; }, 3000);
    return;
  }
  pg._noseV28 = false;
  showV28(pg, ['asleepV28', 'awakeV28'], 'awakeV28');
  showV28(pg, GIRL_V28, 'lookV28'); showV28(pg, BOY_V28, 'laughV28'); showV28(pg, OWL_V28, 'owlBigV28');
  c.pop(172, 232, 'I’m awa…', 72, 150);
  c.later(() => {
    crownAtV28(pg, 0);
    showV28(pg, ['asleepV28', 'awakeV28'], 'asleepV28');
    c.once(pg, 'slumpingV28', 620);
    c.pop(196, 262, 'zzzz…', 54, 200);
  }, 1350);
  c.later(() => { showV28(pg, GIRL_V28, 'gladV28'); }, 1700);
  c.later(() => { showV28(pg, GIRL_V28, 'tellV28'); showV28(pg, BOY_V28, 'listenV28'); showV28(pg, OWL_V28, 'owlOpenV28'); pg._busyV28 = false; }, 2900);
}
// Tap the princess. The little ship lifts off her hand, a gold thread running
// out behind it, and drifts over the sleeping king with its sail hanging. He
// snores: the sail fills, and off it flies, right across the coach to the
// prince. Then she winds the thread in, and it comes home to her hand.
function tapTellV28(c) {
  const pg = c.pg;
  if (pg._busyV28) return;
  pg._busyV28 = true;
  const q = sel => pg.querySelector(sel), ship = q('.shipV28'), threads = q('.threadsV28'), home = AT_V28.ship, [px, py] = AT_V28.palm;
  const sails = ['slackV28', 'fullV28'];
  const over = [176, 268], boy = [AT_V28.boy[0], 316];
  const rest = () => {
    ship.setAttribute('transform', `translate(${home.join(',')})`);
    threads.innerHTML = threadsV28();
    showV28(pg, sails, 'slackV28'); showV28(pg, GIRL_V28, 'tellV28'); showV28(pg, BOY_V28, 'listenV28'); showV28(pg, OWL_V28, 'owlOpenV28');
    pg._busyV28 = false;
  };
  const put = (x, y, turn = 0, k = 1) => {
    ship.setAttribute('transform', `translate(${f(x)},${f(y)}) rotate(${f(turn)}) scale(${f(k * 100) / 100})`);
    // near her hand the thread hangs loose; out over the coach it goes up and
    // over her head, not across her face
    const far = partV28(x, 400, 700), mix = (a, b) => f(a + (b - a) * far);
    threads.innerHTML = threadV28(`M${px} ${py} C${mix(px + (x - px) * .2, 330)} ${mix(py - 110, 50)} ${mix(px + (x - px) * .7, x - 250)} ${mix(y + 100, 60)} ${f(x)} ${f(y + 6)}`, 3.4);
  };
  if (reduceMotion.matches) {
    put(boy[0], boy[1]); showV28(pg, sails, 'fullV28'); showV28(pg, BOY_V28, 'catchV28'); showV28(pg, GIRL_V28, 'gladV28');
    return c.later(rest, 2400);
  }
  showV28(pg, GIRL_V28, 'lookV28');
  c.pop(640, 116, 'and off he sailed…', 46);
  // drifting over to the king
  runV28(c, 1300, t => {
    const u = easeV28(t);
    put(home[0] + (over[0] - home[0]) * u, home[1] + (over[1] - home[1]) * u - Math.sin(t * Math.PI) * 26, -5 * Math.sin(t * Math.PI));
  });
  // the snore, and the sail fills
  c.later(() => {
    snoreV28(c, 1400); showV28(pg, sails, 'fullV28'); showV28(pg, OWL_V28, 'owlBigV28');
    c.pop(560, 122, 'HOOOOONK!', 76);
  }, 1500);
  c.later(() => {
    runV28(c, 1500, t => {
      const u = t * t * (2.2 - 1.2 * t), x = over[0] + (boy[0] - over[0]) * u;
      put(x, over[1] - Math.sin(u * Math.PI) * 24 + (boy[1] - over[1]) * u, -9 * Math.sin(u * Math.PI) + Math.sin(t * 40) * 1.5 * (1 - t), 1);
      if (u > .32) showV28(pg, GIRL_V28, 'gladV28');
      if (u > .55) showV28(pg, BOY_V28, 'catchV28');
    }, () => {
      c.sparks(boy[0], boy[1] - 60, 14, ['#f0c95a', '#ffe7a6', '#d99650'], 170);
      c.pop(boy[0] - 20, 130, 'ohhh!', 56);
      showV28(pg, GIRL_V28, 'tellV28');
    });
  }, 1750);
  // home again, on the end of its thread
  c.later(() => {
    showV28(pg, sails, 'slackV28'); showV28(pg, BOY_V28, 'listenV28');
    runV28(c, 1000, t => {
      const u = easeV28(t);
      put(boy[0] + (home[0] - boy[0]) * u, boy[1] + (home[1] - boy[1]) * u - Math.sin(t * Math.PI) * 70, 6 * Math.sin(t * Math.PI));
    }, rest);
  }, 4350);
}

/* ---------- beside the words ---------- */

// A head from the side, looking right, for the two little pictures of a neck at
// work. The neck is drawn apart from it, so that the head can tip. asleep: eyes
// shut.
function sideHeadV28(asleep) {
  let s = pth('M-22 28 C-36 18 -40 -22 -16 -36 C4 -46 30 -36 32 -12 L42 4 Q42 9 34 9 L34 18 Q34 31 20 31 L0 31 Q-14 34 -22 28Z', '#f3cfa8', 2.6, SEPIA);
  s += pth('M-20 30 C-40 20 -44 -24 -18 -40 C6 -52 34 -40 33 -16 C22 -14 12 -22 4 -24 C4 -10 -4 -6 -8 2 L-10 22Z', '#7a4a26', 2.4, SEPIA);
  s += pth('M-6 -2 C-16 -4 -16 14 -6 12', '#f3cfa8', 2, SEPIA) + pth('M34 20 L26 20', 'none', 2.2, SEPIA);
  return s + (asleep ? pth('M17 -3 q5 5 11 0', 'none', 2.6, SEPIA) : ell(24, -4, 3, 4.4, INK, 0, 'none') + pth('M17 -14 q6 -5 12 -1', 'none', 2.2, SEPIA));
}
// Page 28, beside the words: a grown-up's head weighs about five kilograms,
// and so does a good big cat. On the left a pair of scales, balanced: the
// king's head, asleep on a cushion, and a fat striped cat. On the right, why a
// sleepy head nods: awake, the muscles at the back of the neck hold it up;
// asleep, they let go. (A grown-up's head is 4 to 5 kilograms; cats run from 3
// to about 6, so a good big one is the same.)
function vigHeadV28() {
  let s = vigSheet('A Head Weighs as Much as a Cat', 528, 31);
  // the scales: a post, a beam dead level, and two pans on chains
  const beam = 148, pan = 312, xs = [104, 296], mid = 200, brass = '#d9a844';
  s += ell(mid, 414, 66, 8, 'rgba(92,58,30,.2)', 0, 'none') + pth(`M${mid - 52} 412 Q${mid - 46} 394 ${mid - 12} 390 L${mid + 12} 390 Q${mid + 46} 394 ${mid + 52} 412Z`, brass, 2.6, SEPIA) + rct(mid - 6, beam, 12, 244, brass, 2.6, SEPIA);
  s += pth(`M${xs[0] - 6} ${beam + 4} Q${mid} ${beam - 18} ${xs[1] + 6} ${beam + 4} L${xs[1] + 6} ${beam + 12} Q${mid} ${beam + 8} ${xs[0] - 6} ${beam + 12}Z`, brass, 2.6, SEPIA) + circ(mid, beam - 2, 11, brass, 2.6, SEPIA) + pth(`M${mid} ${beam + 10} L${mid} ${beam + 44}`, 'none', 3.4, '#9e2b2f');
  for (const x of xs) {
    s += pth(`M${x} ${beam + 10} L${x - 76} ${pan} M${x} ${beam + 10} L${x + 76} ${pan}`, 'none', 2, SEPIA) + circ(x, beam + 9, 5, brass, 2, SEPIA);
  }
  // the cat, sitting, and looking back at him
  s += g(`translate(${xs[1]},${pan - 1}) scale(1.24,1.12)`, catV28());
  for (const x of xs) s += pth(`M${x - 80} ${pan} L${x + 80} ${pan} Q${x + 60} ${pan + 26} ${x} ${pan + 26} Q${x - 60} ${pan + 26} ${x - 80} ${pan}Z`, brass, 2.6, SEPIA) + pth(`M${x - 62} ${pan + 9} Q${x - 30} ${pan + 18} ${x} ${pan + 18}`, 'none', 2, '#fff0bd');
  // the king's head, his beard hanging over the edge of the pan
  s += g(`translate(${xs[0]},${pan - 40})`, head(KING_BARE_V28, 0, 0, 36, { eyes: 'open', look: 1, brows: 'normal', mouth: 'smile' }) + g('scale(1,.9)', beardV28(36)) + moustacheV28(36) + courtHat(KING, 0, 0, 36));
  s += note(104, 372, 'a grown-up’s', 25, 'middle') + note(104, 398, 'head', 25, 'middle') + note(296, 372, 'a good', 25, 'middle') + note(296, 398, 'big cat', 25, 'middle');
  s += note(200, 454, 'about 5 kilograms each', 27, 'middle');
  // why it nods
  s += ln(398, 96, 398, 462, SEPIA, 1.4, { 'stroke-dasharray': '2 7' });
  const body = pth('M-58 92 C-56 62 -40 50 -20 46 L8 46 C28 52 40 66 42 92Z', '#5f8fcf', 2.6, SEPIA);
  const strap = (d, col, w) => pth(d, 'none', w + 4.4, SEPIA) + pth(d, 'none', w, col);
  // awake: head up, the muscle down the back of the neck short and tight
  s += g('translate(490,136)', pth('M-22 20 L-20 52 Q-4 62 12 52 L8 24Z', '#f3cfa8', 2.6, SEPIA) + body + sideHeadV28(false) + strap('M-21 16 C-24 30 -27 42 -38 58', '#c8453c', 11) + pth('M-22.5 22 l-2 9 M-27 38 l-4 9', 'none', 2.4, '#f6c0b4'));
  s += note(486, 254, 'awake: the neck', 24, 'middle') + note(486, 280, 'muscles pull', 24, 'middle');
  // asleep: the same muscle gone long and loose, and the head tipped forward
  s += g('translate(480,328)', pth('M-24 10 L-22 52 Q-4 62 12 52 L20 24Z', '#f3cfa8', 2.6, SEPIA) + body + g('rotate(40 -10 34) translate(4,0)', sideHeadV28(true)) + strap('M-8 1 C-22 4 -24 14 -23 24 C-22 34 -32 38 -40 58', '#ec9f92', 7) + arcV28());
  return s + note(486, 443, 'asleep: they', 24, 'middle') + note(486, 467, 'let go', 24, 'middle');
}
// The little arrow that shows the head going down.
function arcV28() { return pth('M50 -34 Q72 -20 76 4', 'none', 3.2, SEPIA) + arrowHead(77, 9, Math.PI / 2 - .1, 13, 3.2); }
// A good big cat, sitting, looking to our left: about 130 tall.
function catV28() {
  const F = '#a9a39a', D = '#6f6a62', W = '#f4efe4';
  let s = limb('M40 -8 C70 -6 74 -34 56 -44', 11, F);
  s += pth('M-46 0 C-58 -34 -38 -74 -18 -80 L18 -80 C38 -74 58 -34 46 0 Q0 6 -46 0Z', F, 2.6) + pth('M-20 -74 C-30 -40 -20 -10 0 -6 C20 -10 30 -40 20 -74Z', W, 0, 'none');
  s += pth('M-47 -34 q9 -3 16 2 M-50 -20 q9 -3 16 2 M47 -34 q-9 -3 -16 2 M50 -20 q-9 -3 -16 2', 'none', 3, D);
  s += ell(-17, -2, 15, 7, W, 2.2) + ell(17, -2, 15, 7, W, 2.2) + pth('M-22 -1 v4 M-15 -1 v4 M12 -1 v4 M19 -1 v4', 'none', 1.3);
  s += pth('M-30 -98 L-32 -126 L-12 -114 Q0 -118 12 -114 L32 -126 L30 -98 C34 -74 16 -66 0 -66 C-16 -66 -34 -74 -30 -98Z', F, 2.6) + pth('M-27 -104 L-28 -118 L-18 -111Z M27 -104 L28 -118 L18 -111Z', '#e9a0b0', 1.2);
  s += pth('M0 -114 v11 M-8 -113 l2 9 M8 -113 l-2 9', 'none', 2.6, D) + ell(0, -78, 15, 10, W, 0, 'none');
  for (const d of [-1, 1]) s += ell(d * 13, -94, 7, 6.4, '#e7c64a', 1.8) + ell(d * 13 - 2.6, -94, 2.4, 5, INK, 0, 'none') + pth(`M${d * 10} -79 l${d * 24} -3 M${d * 10} -76 l${d * 24} 3`, 'none', 1.2);
  return s + pth('M-4 -84 L4 -84 L0 -80Z', '#e98a9a', 1.3) + pth('M0 -80 q-4 6 -9 2 M0 -80 q4 6 9 2', 'none', 1.8);
}
