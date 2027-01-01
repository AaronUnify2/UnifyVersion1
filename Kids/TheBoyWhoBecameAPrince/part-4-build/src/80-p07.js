/* =====================================================================
   PAGE 7 · that same night: more robbers come creeping, and go home again
   - the robbers on tiptoe, in the dark and in the light
   - our two robbers on guard
   - the picture, its taps, and the farmer's two nights beside it
   (playN6, turnedHeadN6, gangHeadN6 and bushN6 are in 80-p06.js)
   ===================================================================== */

/* ---------- on tiptoe ---------- */
// One arm out in front, the hand drooping, as people creep; the other up at
// the shoulder, holding a sack.
EXTRA_POSES.creepN7 = ({ sx, sy, side, H }) => [[sx + side * H * .11, sy + H * .05], [sx + side * H * .2, sy - H * .01]];
EXTRA_POSES.slingN7 = ({ sx, sy, side, H }) => [[sx + side * H * .09, sy + H * .1], [sx + side * H * .05, sy - H * .02]];
// An empty sack, hanging down from the hand at 0,0.
function sackN7(w, h) {
  return pth(`M-5 0 C${f(-w * .3)} ${f(h * .2)} ${f(-w * .4)} ${f(h * .5)} ${f(-w * .5)} ${f(h * .94)} Q0 ${f(h * 1.08)} ${f(w * .5)} ${f(h * .9)} C${f(w * .44)} ${f(h * .5)} ${f(w * .24)} ${f(h * .2)} 5 0Z`, '#b59a68', 2.4) + pth(`M-2 ${f(h * .14)} C${f(-w * .1)} ${f(h * .4)} ${f(-w * .16)} ${f(h * .6)} ${f(-w * .16)} ${f(h * .84)} M4 ${f(h * .14)} C${f(w * .1)} ${f(h * .4)} ${f(w * .14)} ${f(h * .5)} ${f(w * .2)} ${f(h * .78)}`, 'none', 1.6, '#8a7246') + patch(w * .12, h * .62, w * .22, w * .2, '#8f7a9a', 10);
}
let CREEP_USES = 0;
// Somebody creeping to the left, toes at 0,0. w: who (from GANG_N6); sp: how he
// is built. He is drawn with two pairs of legs, one knee up (stepA) and both
// feet down (stepB); only one pair shows. face: what his head is doing.
function creeperN7(w, sp, face) {
  const H = sp.H, r = sp.headR, shY = -H + r * 1.15 + r * .92 + H * .03, waistY = shY + H * sp.torso, hipW = H * .112, legW = H * .09, id = 'creepN7' + (++CREEP_USES);
  const P = (x, y) => `${f(-x)} ${f(y)}`, foot = (x, y, a) => g(`translate(${f(-x)},${f(y)}) rotate(${-a})`, ell(-H * .02, 0, H * .064, H * .032, '#3a2a1e', 2.5));
  const back = foot(-H * .06, -H * .035, 38) + limb(`M${P(-hipW * .4, waistY)} L${P(-H * .03, waistY * .48)} L${P(-H * .095, -H * .07)}`, legW, sp.pants);
  const up = foot(H * .18, waistY * .36 + H * .03, 48) + limb(`M${P(hipW * .4, waistY)} L${P(H * .22, waistY * .78)} L${P(H * .145, waistY * .4)}`, legW, sp.pants);
  const down = foot(H * .13, -H * .03, -4) + limb(`M${P(hipW * .4, waistY)} L${P(H * .16, waistY * .5)} L${P(H * .1, -H * .06)}`, legW, sp.pants);
  const o = { arms: { L: 'creepN7', R: 'slingN7' }, face: {} }, [, hand] = armAt(sp, 'slingN7', 1);
  const body = person(sp, o).replace(head(sp, 0, -H + r * 1.15, r, {}), g(`translate(${f(-r * .42)},${f(-H + r * 1.34)}) rotate(5)`, gangHeadN6(w, r, face)));
  // the sack hangs down his back, behind him
  // (and all of him leans forward a little)
  return '<g transform="rotate(-6)">' + g(`translate(${f(hand[0])},${f(hand[1])}) rotate(-8)`, sackN7(H * .3, H * .42)) + back + `<g class="stepA">${up}</g><g class="stepB">${down}</g>` +
    `<clipPath id="${id}"><rect x="${-H}" y="${f(-H * 1.8)}" width="${2 * H}" height="${f(H * 1.8 + (sp.coat ? waistY + H * .2 : waistY + H * .03) + 3)}"/></clipPath><g clip-path="url(#${id})">${body}</g></g>`;
}
// The same drawing as a dark shape, edged with moonlight, with only his eyes
// showing: every ink line turns pale blue, and every colour turns dark.
function inTheDarkN7(svg, w, sp) {
  const r = sp.headR, y = -sp.H + r * 1.34; let eyes = '';
  for (const k of [-1, 1]) eyes += ell(-r * .5 + k * r * .36, y + r * .02, r * .27, r * .3, '#f6f1d8', 0, 'none') + circ(-r * .62 + k * r * .36, y + r * .05, r * .12, '#151c40', 0, 'none');
  return svg.replace(/fill="(?!none|url\(#crossHatch)[^"]*"/g, 'fill="#182048"').replace(/stroke="(?!none)([^"]*)"/g, (m, col) => col === INK ? 'stroke="#56669f"' : 'stroke="#182048"').replace(/stroke-width="([\d.]+)"/g, (m, v) => `stroke-width="${f(v > 5 ? v : v * .7)}"`) + `<g transform="rotate(-6)">${eyes}</g>`;
}
// The four who come: [who, how he is built, x, y, size, how far he creeps].
const builtN7 = (H, headR, w, o) => Object.assign({ H, headR, torso: .33, skin: w.skin, hair: '#3a2a1e', hairStyle: 'bald', shirt: w.coat, pants: '#565c70', shoes: '#3a2a1e' }, o);
const CREEP_N7 = [
  ['plum', builtN7(272, 20, GANG_N6.plum, { coat: true, vest: '#4f5c66' }), 1046, 574, .66, 46],
  ['pot', builtN7(176, 25, GANG_N6.pot, { tum: true }), 930, 580, .7, 44],
  ['blue', builtN7(286, 21, GANG_N6.blue, { vest: '#6f4730' }), 1136, 690, .98, 62],
  ['wide', builtN7(198, 28, GANG_N6.wide, { tum: true, vest: '#5f5072' }), 1012, 716, 1.1, 52]
];
function creepersN7() {
  let s = '';
  CREEP_N7.forEach(([who, sp, x, y, k], i) => {
    const w = GANG_N6[who];
    let lit = creeperN7(w, sp, { look: [-1, .1], mouth: 'O', noScarf: false });
    // the one in front pretends to be a bush: a branch in each hand, held up
    // before him, and his hat on top
    if (who === 'wide') lit += `<g class="bushN7">${g('translate(-8,-28)', bushN6(132, 104, 771))}${circ(-60, -70, 9, w.skin, 2.2)}${circ(44, -74, 9, w.skin, 2.2)}</g>`;
    s += `<g class="creepN7" transform="translate(${x},${y})"><g transform="scale(${k})">${ell(-6, 0, sp.H * .2, sp.H * .03, 'rgba(8,12,36,.4)', 0, 'none')}<g class="darkN7">${inTheDarkN7(creeperN7(w, sp, {}), w, sp)}</g><g class="litN7">${lit}</g></g></g>`;
  });
  return s;
}

/* ---------- on guard ---------- */
// An arm held right up, to shine a lantern.
EXTRA_POSES.liftN7 = ({ sx, sy, side, H }) => [[sx + side * H * .13, sy - H * .03], [sx + side * H * .17, sy - H * .22]];
// The two of them on the upturned basket, in one of three states: having
// their supper; turned round to see who is there; looking at each other.
const GUARD_K = 1.2;
function guardsN7(state) {
  const bowl = g('translate(0,10) scale(.62)', soupBowl4({ steamCol: 'rgba(255,250,236,.85)' })).replace('class="steam46"', '');
  const spoonHand = (sp, side) => { const [, h] = armAt(sp, 'spoon4', side), r = sp.headR; return g(`translate(${f(h[0])},${f(h[1])})`, `<g class="spoon47">${limb(`M${side * 6} 4 L${f(-side * r * .62)} ${f(-r * .42)}`, 3, '#b98a55')}${ell(-side * r * .74, -r * .5, 6, 4.4, '#b98a55', 2)}${circ(0, 0, sp.H * .037, sp.skin, 2.2)}</g>`); };
  const one = (sp, dir, turn, face, o) => sulker4(sp, dir, 56, Object.assign({ face }, o)).replace(head(sp, 0, -sp.H + sp.headR * 1.15, sp.headR, face), turn ? turnedHeadN6(sp, 0, -sp.H + sp.headR * 1.15, sp.headR, face, turn) : head(sp, 0, -sp.H + sp.headR * 1.15, sp.headR, face));
  const T = ROBBER_TALL_BARE, S = ROBBER_SHORT_BARE, eatT = { arms: { L: 'bowl4', R: 'spoon4' }, held: { L: bowl }, over: spoonHand(T, 1) }, eatS = { arms: { L: 'spoon4', R: 'bowl4' }, held: { R: bowl }, over: spoonHand(S, -1) };
  const rest = { arms: { L: 'bowl4', R: 'carry' }, held: { L: bowl } };
  const tall = state === 1 ? one(T, -1, 1, { eyes: 'open', look: 1, brows: 'puzzled', mouth: 'smile' }, rest) : state === 2 ? one(T, -1, 1, { eyes: 'open', look: 1, lookDown: true, brows: 'shock', mouth: 'flat' }, eatT) : one(T, -1, -1, { eyes: 'down', brows: 'normal', mouth: 'smile' }, eatT);
  const short = state === 1 ? one(S, 1, 1, { eyes: 'open', look: 1, brows: 'normal', mouth: 'smile' }, { arms: { L: 'hold', R: 'liftN7' }, held: { R: g('scale(1.5)', lantern()) } }) : state === 2 ? one(S, 1, -1, { eyes: 'wide', brows: 'shock', mouth: 'small' }, eatS) : one(S, 1, 0, { eyes: 'closed', brows: 'normal', mouth: 'smile' }, eatS);
  return g(`translate(-36,0) rotate(-3) scale(${GUARD_K})`, tall) + g(`translate(50,0) rotate(3) scale(${GUARD_K})`, short);
}

/* ---------- the picture ---------- */
// Page 7: “That night, more robbers came creeping. But when they saw who was
// on guard, they tiptoed home again, and the farmer slept like a log.” The
// farmer is in bed, seen through the wall, and our two robbers have their
// supper on the basket outside. Behind their backs, out of the dark, comes a
// line of shapes in silly hats, all on tiptoe, with a fox bringing up the rear.
function p4Page7N7() {
  const r = rng(4707), gy = 664;
  let s = rct(0, 0, 1200, 800, 'url(#skyDusk)', 0, 'none');
  const sky = ['', ''];
  for (let i = 0; i < 40; i++) {
    const x = 10 + r() * 1180, y = 14 + r() * 330, k = 3 + r() * 4;
    if (Math.hypot(x - 1096, y - 88) > 74) sky[i % 5 ? 0 : 1] += star4(x, y, k, '#ffe9a8', { 'stroke-width': .4 });
  }
  s += sky[0] + `<g class="twink4">${sky[1]}</g>`;
  // everything from here on trembles when the big snore comes
  s += '<g class="trembleN7">';
  const id = 'nightN7';
  s += `<g class="mountainN7" data-tap="snoreN7" data-px="800" data-py="200">${bareMountain(850, 470, 900, 320, { night: true, track: false })}</g>`;
  s += pth('M-20 462 C300 448 800 470 1220 454 L1220 830 L-20 830Z', '#4b6a52', 2, '#2f4a3a');
  s += farmHedge(560, 1240, 548, 60, 471);
  s += pth('M-20 544 C300 536 800 548 1220 538 L1220 830 L-20 830Z', '#5f8550', 2, '#34502f') + meadow(472, 600, 1200, 560, 660, 34, '#3c5a30');
  s += `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#182054" stop-opacity="0"/><stop offset=".3" stop-color="#182054" stop-opacity=".36"/><stop offset="1" stop-color="#182054" stop-opacity=".3"/></linearGradient></defs>` + rct(0, 130, 1200, 700, `url(#${id})`, 0, 'none', { 'pointer-events': 'none' });
  s += circ(1088, 96, 120, 'url(#glowWarm)', 0, 'none', { opacity: .35 }) + pth('M1080 52 A46 46 0 1 0 1128 124 A37 37 0 1 1 1080 52Z', '#f7e6a0', 2, '#b8963c');
  s += `<g class="smoke4">${pth('M464 176 C450 154 484 138 468 112 C456 90 488 76 476 52', 'none', 11, 'rgba(214,214,232,.5)', { 'stroke-linecap': 'round' })}</g>`;
  s += pth(`M-20 ${gy - 2} C300 ${gy - 8} 800 ${gy} 1220 ${gy - 22} L1220 830 L-20 830Z`, '#446240', 2.2, '#2a4028');
  s += `<g class="insideN7">${g(`translate(292,${gy}) scale(.92)`, cottageInside4())}</g>`;
  s += `<g data-tap="snoreN7" data-px="190" data-py="440">${rct(46, 450, 500, 210, 'transparent', 0, 'none')}</g>`;
  s += `<g class="zzz47" pointer-events="none">${[[190, 508, 32], [214, 474, 42], [200, 428, 54]].map(([x, y, z]) => note(x, y, 'z', z, 'middle').replace('<text ', '<text paint-order="stroke" stroke="#5a3d24" stroke-width="5" stroke-linejoin="round" ').replace(`fill="${SEPIA}"`, 'fill="#fff3c8"')).join('')}</g>`;
  // the lantern's light: low, while it stands on the ground; wide, when it is lifted
  s += `<g class="lowN7" pointer-events="none">${circ(806, 640, 190, 'url(#glowWarm)', 0, 'none', { opacity: .8 })}</g><g class="highN7" pointer-events="none">${circ(900, 560, 400, 'url(#glowWarm)', 0, 'none', { opacity: .85 }) + ell(900, 690, 320, 50, 'rgba(255,214,120,.25)', 0, 'none')}</g>`;
  // who is out there, and who is on guard
  s += `<g data-tap="eveningN7" data-px="1040" data-py="440">${rct(930, 420, 270, 330, 'transparent', 0, 'none')}${creepersN7()}</g>`;
  s += `<g class="guardsN7" data-tap="eveningN7" data-hint="no" data-s="0">${g('translate(706,686)', g(`scale(${GUARD_K})`, bushel4()) + [0, 1, 2].map(i => `<g class="s${i}N7">${guardsN7(i)}</g>`).join(''))}<g class="lampN7">${g('translate(834,624) scale(1.8)', fineLines(lantern(), .8))}</g></g>`;
  s += `<g data-tap="eveningN7" data-hint="no"><g class="foxN7" transform="translate(1118,732)"><g transform="scale(-.94,.94)">${foxSlink4()}</g></g></g>`;
  // every single turnip, still there
  s += turnipRow(796, 1.12, 473, [], -56, 1240);
  s += '<defs><linearGradient id="lowN7" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#182054" stop-opacity="0"/><stop offset=".45" stop-color="#182054" stop-opacity=".36"/></linearGradient></defs>' + rct(0, 700, 1200, 120, 'url(#lowN7)', 0, 'none', { 'pointer-events': 'none' });
  return s + '</g>';
}

/* ---------- its taps ---------- */
// Creep… creep… “Evening.” Everybody stops dead, one of them turns into a
// bush, and they all go home backwards on the tips of their toes.
function tapEveningN7(c) {
  const pg = c.pg, men = [...pg.querySelectorAll('.creepN7')], fox = pg.querySelector('.foxN7'), guards = pg.querySelector('.guardsN7'), bush = pg.querySelector('.bushN7');
  const SEEN = 1700, GO = 3350, HOME = 5150;
  const frame = t => {
    const seen = t >= SEEN && t < HOME, place = (el, x, y, far, i) => {
      let dx = 0, dy = 0, step = 0;
      if (t && t < SEEN) {
        // two slow steps, each one knee up, across, and down
        const u = Math.max(0, t - 60 * i) / 760, n = Math.min(2, Math.floor(u)), q = n > 1 ? 1 : u - n;
        dx = -far * (Math.min(1, n * .5 + (n > 1 ? 0 : easeN6(q, .15, .75) * .5)));
        dy = n > 1 ? 0 : -Math.sin(Math.min(1, q / .8) * Math.PI) * 7; step = n > 1 || q > .78 ? 1 : 0;
      } else if (t < GO) {
        dx = -far; dy = t ? -Math.max(0, Math.sin(Math.min(1, (t - SEEN) / 220) * Math.PI)) * 22 : 0; step = 0;
        if (!t) dx = 0;
      } else if (t < HOME) {
        // backwards, very fast and very small
        const u = Math.max(0, t - GO - 70 * i);
        dx = -far + easeN6(u, 0, 1500) * 470; dy = u ? -Math.abs(Math.sin(u / 62)) * 7 : 0; step = Math.floor(u / 124) % 2;
      } else { dx = (1 - easeN6(t, HOME, HOME + 800)) * 300; step = Math.floor(t / 200) % 2; }
      el.setAttribute('transform', `translate(${f(x + dx)},${f(y + dy)})`);
      el.classList.toggle('feetN7', step === 1);
    };
    CREEP_N7.forEach(([, , x, y, , far], i) => place(men[i], x, y, far, i));
    place(fox, 1118, 732, 56, 4);
    pg.classList.toggle('seenN7', seen);
    guards.setAttribute('data-s', t >= SEEN && t < GO + 900 ? 1 : 0);
    const b = t > SEEN + 620 && t < HOME ? springN6(t, SEEN + 620, SEEN + 860) : 0;
    bush.setAttribute('transform', `translate(0,${f((1 - b) * 20)}) scale(${b.toFixed(3)})`);
    bush.style.display = b ? 'inline' : 'none';
  };
  playN6(c, 6000, frame, [[80, () => c.pop(930, 400, 'creep…', 34)], [860, () => c.pop(864, 446, 'creep…', 34)], [1760, () => c.pop(690, 360, '“Evening.”', 44)], [2640, () => c.pop(1000, 778, 'I’m a bush.', 38)], [3500, () => c.pop(1016, 404, 'tiptoe, tiptoe, tiptoe…', 30)]], 2800);
}
// Who can snore the loudest? The farmer, and then his dog, and then…
function tapSnoreN7(c) {
  const pg = c.pg, all = pg.querySelector('.trembleN7'), mount = pg.querySelector('.mountainN7'), guards = pg.querySelector('.guardsN7'), BIG = 2900;
  const frame = t => {
    pg.classList.toggle('snoring47', t > 0 && t < 1500);
    pg.classList.toggle('dogsnoreN7', t >= 1400 && t < 2700);
    const k = t > BIG && t < 4700 ? Math.sin(Math.min(1, (t - BIG) / 300) * Math.PI / 2) * (1 - easeN6(t, 4000, 4700)) : 0;
    all.setAttribute('transform', `translate(${f(Math.sin(t / 17) * 7 * k)},${f(Math.cos(t / 23) * 5 * k)})`);
    const swell = k * .05 * (1 + Math.sin(t / 130) * .25);
    mount.setAttribute('transform', `translate(0,${f(470 * -swell)}) scale(1,${(1 + swell).toFixed(4)})`);
    guards.setAttribute('data-s', t > 3500 && t < 5500 ? 2 : 0);
  };
  playN6(c, 5600, frame, [[60, () => c.pop(300, 424, 'snnnork…', 34)], [1450, () => c.pop(400, 540, 'HRRRFFF!', 44)], [BIG, () => c.pop(800, 236, 'HRRRONNNNNK!', 80)]], 3700);
}

/* ---------- beside it: two nights ---------- */
// Sleep drawn as deep water. Each night runs from bedtime on the left to
// morning on the right; the line is the farmer, sinking down into sleep.
// Last night somebody woke him again and again, so he had to start again from
// the top every time, and never got down to the deep part. Tonight nobody
// does, and he goes right down, several times over. And his face next morning.
// (True: deep sleep comes some way into each spell of sleep, a whole night
// goes down and up about every hour and a half, deepest in the first half, and
// broken sleep leaves people tired however long they were in bed.)
function nightsVigN7() {
  let s = vigSheet('The Farmer’s Two Nights', 407, 30);
  const X = 42, W = 392, Hh = 128, DEEP = '#16234e';
  s += `<defs><linearGradient id="sleepN7" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9c6de"/><stop offset=".3" stop-color="#6388b4"/><stop offset=".68" stop-color="#3a5690"/></linearGradient></defs>`;
  const panel = (y, line, inner) => {
    const D = y + Hh * .7;
    let p = rct(X, y, W, Hh, 'url(#sleepN7)', 0, 'none', { rx: 8 }) + pth(`M${X} ${f(D)} q24.5 -9 49 0 t49 0 t49 0 t49 0 t49 0 t49 0 t49 0 t49 0 V${y + Hh - 8} q0 8 -8 8 H${X + 8} q-8 0 -8 -8Z`, DEEP, 0, 'none');
    p += pth(line, 'none', 9, 'rgba(20,24,60,.5)', { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }) + pth(line, 'none', 5.5, '#ffe9a8', { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
    return p + inner + rct(X, y, W, Hh, 'none', 2.8, SEPIA, { rx: 8 });
  };
  // his face in the morning: worn out, or as fresh as a daisy
  const fresh = Object.assign({}, TURNIP_FARMER, { more: (cx, cy, r) => stripyCap(cx, cy, r) });
  const woke = y => g(`translate(0,${y})`, circ(0, 0, 15, '#f2c568', 2.2, SEPIA) + note(0, 9, '!', 27, 'middle').replace('font-style="italic"', 'font-weight="bold"'));
  const hi = (x, y, t, size = 25) => note(x, y, t, size, 'middle').replace(`fill="${SEPIA}"`, 'fill="#fff6dc"');
  // last night: down a little way, and up again, over and over
  const y1 = 120, y2 = 300, step = W / 6;
  let a = `M${X + 6} ${y1 + 16}`, up = '';
  for (let i = 0; i < 6; i++) {
    const x0 = X + 6 + i * (W - 12) / 6, x1 = x0 + (W - 12) / 6, d = y1 + [66, 58, 72, 56, 68, 60][i];
    a += ` C${f(x0 + step * .3)} ${y1 + 18} ${f(x0 + step * .3)} ${d} ${f(x0 + step * .56)} ${d} C${f(x0 + step * .8)} ${d} ${f(x1 - 8)} ${d - 6} ${f(x1)} ${y1 + 16}`;
    if (i < 5) up += g(`translate(${f(x1)},0)`, woke(y1 + 15));
  }
  s += note(X + 2, y1 - 10, 'last night', 26) + note(X + W, y1 - 10, 'woken, woken, woken', 24, 'end');
  s += panel(y1, a, up + hi(X + W / 2, y1 + Hh - 13, 'never deep asleep', 24));
  // tonight: right down, and gently up, five times
  let b = `M${X + 6} ${y2 + 16} C${X + 20} ${y2 + 18} ${X + 22} ${y2 + 116} ${X + 50} ${y2 + 116}`;
  const wave = [[88, 46], [126, 114], [168, 45], [210, 105], [250, 43], [288, 74], [318, 40], [348, 62]];
  let px = 50, py = 116;
  for (const [x, y] of wave) { const m = (x - px) * .48; b += ` C${f(X + px + m)} ${y2 + py} ${f(X + x - m)} ${y2 + y} ${X + x} ${y2 + y}`; px = x; py = y; }
  b += ` C${X + 366} ${y2 + 62} ${X + 374} ${y2 + 20} ${X + W - 6} ${y2 + 16}`;
  s += note(X + 2, y2 - 10, 'tonight', 26) + note(X + W, y2 - 10, 'nobody wakes him', 24, 'end');
  s += panel(y2, b, hi(X + 308, y2 + Hh - 13, 'deep asleep', 24));
  s += g(`translate(500,${y1 + 76}) scale(1.5)`, head(TURNIP_FARMER, 0, 0, 26, { eyes: 'down', brows: 'worried', mouth: 'frown' })) + g(`translate(500,${y2 + 76}) scale(1.5)`, head(fresh, 0, 0, 26, { eyes: 'open', brows: 'shock', mouth: 'grin' }));
  return s + note(300, 474, 'Deep sleep mends you best. Don’t wake him!', 25, 'middle');
}
