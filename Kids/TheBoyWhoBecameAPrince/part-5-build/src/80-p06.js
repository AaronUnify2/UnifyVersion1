/* =====================================================================
   PAGE 6: the hungry raiders tiptoe along behind a hedge, to the store
   Each has a bushy branch in his hand. When the squirrel on guard looks
   round, up go the branches, and there is nobody there: only bushes.
   (the jointed people, dollV3 and the rest, are in 80-p03-dolls.js)
   ===================================================================== */

const K_V6 = 2.35, FEET_V6 = 754, STEP_V6 = 40, GUARD_V6 = [972, 700, 1.36];
// From the back of the line to the front: who, where he starts, and how he
// creeps. The branch is in his near hand, low down, half behind the hedge.
const LINE_V6 = [
  { sp: TP_RAIDERS[2], x: 84, rest: { drop: 10, bend: 9, head: -4, eyes: 'big', look: [1, 0], mouth: 'line', f: [46, -150] } },
  { sp: TP_RAIDERS[4], x: 220, rest: { drop: 4, bend: 5, eyes: 'big', look: [.4, -.9], mouth: 'eek', f: [44, -132] } },
  { sp: TP_RAIDERS[0], x: 346, rest: { drop: 14, bend: 13, head: -8, eyes: 'big', look: [1, .1], mouth: 'smile', f: [52, -144] } },
  { sp: TP_RAIDERS[1], x: 490, rest: { drop: 0, bend: 6, eyes: 'big', look: [1, -.2], mouth: 'o', f: [46, -138] } },
  { sp: TP_RAIDERS[3], x: 608, rest: { drop: 0, bend: 8, head: -6, eyes: 'big', look: [1, .1], mouth: 'o', f: [42, -122] } }
];
const LOW_V6 = [26, -76], LATE_V6 = 2;

// A bushy branch with snow on it, held by its middle at (0,0); and, for
// when it is a bush, two eyes looking out of it.
function branchV6(i) {
  const d = [[-40, 42, 46], [-44, 38, 42], [-38, 46, 44], [-42, 40, 48], [-38, 38, 42]][i], [l, r, t] = d;
  let s = tpShape(`M${l} 40 C${l - 12} 16 ${l - 6} -6 ${l + 10} -10 C${l + 6} -32 ${l + 26} ${-t} ${l + 42} ${-t + 6} C${l + 56} ${-t - 8} ${r - 12} ${-t + 2} ${r - 10} -14 C${r + 8} -8 ${r + 12} 18 ${r} 40 Q0 50 ${l} 40Z`, 'sage', i % 2 ? 'a' : 'b', 3);
  for (const [x, y] of [[-24, 6], [-6, -18], [14, 0], [24, 20], [-10, 26], [4, 12]]) s += pth(`M${x - 6} ${y - 5} L${x} ${y + 2} L${x + 6} ${y - 5}`, 'none', 2, tpDarker(TP.sage[0], .35));
  s += tpShape(`M${l + 8} -8 C${l + 6} -32 ${l + 26} ${-t} ${l + 42} ${-t + 6} C${l + 56} ${-t - 8} ${r - 12} ${-t + 2} ${r - 10} -14 L${r - 20} -22 L${r - 30} -12 L2 ${-t + 20} L${l + 26} -14Z`, 'snow', 'a', 2.6);
  return s + `<g class="eyesV6" opacity="0">${[-9, 11].map(x => circ(x, 4, 8.4, TP.snow[0], 2.4, TP.ink) + `<g class="lookV6">${circ(x + 3, 4, 3.8, TP.ink, 0, 'none')}</g>`).join('')}</g>`;
}
// A snowy hedge, from x0 to x1, its bumpy top about y high. Foot at gy.
function hedgeV6(x0, x1, y, gy, seed) {
  const r = rng(seed), n = Math.round((x1 - x0) / 92), w = (x1 - x0) / n;
  let top = `M${x0} ${gy} L${x0} ${y + 24}`, snow = '', leaves = '';
  for (let i = 0; i < n; i++) {
    const a = x0 + i * w, b = a + w, h = 26 + r() * 20;
    top += ` C${f(a - 2)} ${f(y - h * .6)} ${f(b + 2)} ${f(y - h * .6)} ${f(b)} ${y + (i === n - 1 ? 40 : 24)}`;
    snow += tpShape(`M${f(a + 4)} ${y + 20} C${f(a + 4)} ${f(y - h * .6 + 1)} ${f(b - 4)} ${f(y - h * .6 + 1)} ${f(b - 4)} ${y + 20} L${f(b - 16)} ${y + 13} L${f(b - 28)} ${y + 24} L${f(a + w * .5)} ${y + 12} L${f(a + 28)} ${y + 25} L${f(a + 16)} ${y + 13}Z`, 'snow', i % 2 ? 'a' : 'b', 2.8);
  }
  for (let i = 0; i < n * 9; i++) {
    const x = x0 + 14 + r() * (x1 - x0 - 30), yy = y + 46 + r() * (gy - y - 70);
    leaves += pth(`M${f(x - 9)} ${f(yy - 7)} L${f(x)} ${f(yy + 3)} L${f(x + 9)} ${f(yy - 7)}`, 'none', 2.6, tpDarker(TP.sage[0], .35));
  }
  return tpShape(`${top} C${x1 + 14} ${y + 60} ${x1 + 8} ${gy - 20} ${x1 - 8} ${gy}Z`, 'sage', 'b', 3.8) + leaves + snow;
}
function pV6() {
  let s = tpGround();
  s += tpCloud(430, 118, 190) + tpCloud(720, 100, 150) + tpSnowKnots(601, 0, 1200, 64, 330, 34);
  // the hills they came down from, and their cold, patched cottages
  const far = [[-20, 236], [120, 196], [300, 224], [470, 262], [700, 300], [920, 280], [1220, 300]];
  s += tpHills(far, 'snow1', 'a', 0, 602);
  s += tpCottage(118, 218, { snow: true, poor: true, k: .58 }) + tpCottage(300, 240, { snow: true, poor: true, flip: true, k: .5 }) + tpBareBush(212, 214, .6) + tpBareBush(560, 284, .7);
  s += tpHills([[-20, 400], [240, 372], [520, 412], [800, 452], [1220, 440]], 'snow', 'b', 0, 603) + tpBareBush(700, 444, .9);
  s += tpFootprints(150, 232, 210, 378) + tpFootprints(286, 250, 330, 386);
  // the one full store, its doorway glowing
  s += g('translate(912,664) scale(1.24)', tpStore(0, 0, 300, { snow: true, glow: true, hoist: false, beam: false }));
  s += tpHills([[-20, 640], [400, 650], [800, 656], [1220, 660]], 'snow', 'a', 0, 604);
  // the raiders, all in a line
  s += `<g data-tap="stepV6" data-px="330" data-py="290" data-n="0" class="lineV6">` + rct(0, 300, 800, 410, 'transparent', 0, 'none');
  // (the last in the line is drawn on top, so that every face can be seen)
  [4, 3, 2, 1, 0].forEach(i => { const R = LINE_V6[i]; s += `<g class="raiderV6 raider${i}V6" transform="translate(${R.x},${FEET_V6})"><g class="dollV6" transform="scale(${K_V6})">${dollV3(R.sp, Object.assign({ n: LOW_V6 }, R.rest), { k: K_V6, farHold: i % 2 ? '' : closeV3(tpEmptySack(), K_V6), hold: closeV3(branchV6(i), K_V6) })}</g></g>`; });
  s += hedgeV6(-24, 812, 622, 722, 605) + '</g>';
  // the snow in front of it
  s += pth(`M-20 712 Q300 698 620 714 T1220 704 L1220 ${TP_BOTTOM} L-20 ${TP_BOTTOM}Z`, tpFill('snow', 'b'), 0, 'none') + tpLine('M-20 712 Q300 698 620 714 T1220 704', 3.2);
  // the squirrel on guard, with a nut, looking the wrong way
  const [gx, gy, gk] = GUARD_V6, sq = (cls, o, off) => `<g class="${cls}" ${off ? 'opacity="0"' : ''}>${closeV3(tpSquirrel(Object.assign({ cheeks: .5, hold: tpNut() }, o)), gk)}</g>`;
  s += `<g data-tap="stepV6" data-px="930" data-py="350"><g class="guardV6" transform="translate(${gx},${gy})"><g class="turnV6" transform="scale(${gk},${gk})">${sq('calmV6', {}, false)}${sq('fierceV6', { eyes: 'big' }, true)}</g></g></g>`;
  s += tpRobin(1128, 714, .95, true);
  return s + tpBorder('sheaf', tpSunAt(5));
}

/* ---------- one step nearer ---------- */
// A puff of a tummy rumbling, spelled out.
const RUMBLES_V6 = ['grrr…', 'gurgle…'];
function tapStepV6(c) {
  const line = c.svg.querySelector('.lineV6'), n = +line.dataset.n, last = n === 2, long = last ? 5100 : 4700;
  const at = LINE_V6.map((R, i) => line.querySelector(`.raider${i}V6`)), dolls = at.map(e => e.querySelector('.dollV6')), eyes = at.map(e => e.querySelector('.eyesV6')), looks = [...line.querySelectorAll('.lookV6')];
  const guard = c.svg.querySelector('.guardV6'), turn = c.svg.querySelector('.turnV6'), calm = c.svg.querySelector('.calmV6'), fierce = c.svg.querySelector('.fierceV6');
  const [gx, gy, gk] = GUARD_V6, from = n * STEP_V6, still = reduceMotion.matches;
  const UP = [14, -190];   // the branch clapped on his head
  const ran = sceneV3(c, long, t => {
    const over = t >= long;
    LINE_V6.forEach((R, i) => {
      // three steps on tiptoe, one after another down the line
      const w = goV3(t, 80 + i * 60, 1280 + i * 60), P = Object.assign({ n: LOW_V6, head: 0 }, R.rest), on = w > 0 && w < 1;
      let x = R.x + from + STEP_V6 * w, y = FEET_V6, face = 1;
      if (on) { const b = Math.abs(Math.sin(w * Math.PI * 3)); y -= 24 * b; P.bend += 6 * b; P.head -= 5 * b; }
      if (!last) {
        // down he goes, and up goes the branch; the late one is late
        const t0 = i === LATE_V6 ? 2260 : 1560 + i * 24, h = easeV3(goV3(t, t0, t0 + 170)) * (1 - easeV3(goV3(t, 3560 + i * 60, 3860 + i * 60)));
        P.n = mixV3(LOW_V6, UP, h); P.bend *= 1 - h; P.head *= 1 - h;
        y += 236 * h;
        if (i === LATE_V6 && t > 1740 && t < t0) { P.eyes = 'big'; P.look = [1, 0]; P.mouth = 'eek'; P.bend = 2; P.head = 0; P.f = [30, -110]; }
        if (t > 3600 && !over) { P.mouth = 'grin'; P.eyes = 'glad'; }
        eyes[i].setAttribute('opacity', h > .95 && !over ? 1 : 0);
      } else {
        // the smallest one's tummy; everybody looks; and everybody runs
        const shake = t > 1460 && t < 2060;
        if (i === 4 && shake) { P.mouth = 'eek'; P.look = [0, 1]; P.f = [24, -84]; x += Math.sin(t / 14) * 5; P.bend = 6; }
        if (i < 4 && t > 1600 && t < 2100) { P.mouth = 'O'; P.bend = 2; P.look = [1, .3]; }
        const t0 = 2120 + (4 - i) * -40 + 120, run = goV3(t, t0, t0 + 1150);
        if (t > t0 && run < 1) { face = -1; P.bend = 22; P.head = -14; P.mouth = 'O'; P.eyes = 'big'; P.look = [.6, 0]; P.f = [-34, -128]; P.n = [40, -96 + Math.sin(t / 40) * 10]; y -= 34 * Math.abs(Math.sin((t - t0) / 58)); x = R.x + from + STEP_V6 - (from + STEP_V6) * easeV3(run); }
        if (run >= 1) {
          // down out of sight, and then up again, one head at a time
          const d = 1 - easeV3(goV3(t, 3760 + i * 170, 4060 + i * 170));
          x = R.x; y += 320 * d * easeV3(goV3(t, t0 + 1150, t0 + 1300));
        }
      }
      if (over) { x = R.x + (last ? 0 : from + STEP_V6); y = FEET_V6; }
      at[i].setAttribute('transform', `translate(${f(x)},${f(y)}) scale(${face},1)`);
      poseV3(dolls[i], R.sp, K_V6, P);
    });
    // the squirrel looks round, has a good stare, and looks away again
    let side = 1, dx = 0, dy = 0, sq = 1, cross = false;
    if (!last) {
      side = 1 - 2 * easeV3(goV3(t, 1600, 1760)) + 2 * easeV3(goV3(t, 3300, 3460));
      const lean = easeV3(goV3(t, 2480, 2700)) * (1 - easeV3(goV3(t, 3060, 3280)));
      dx = -46 * lean; cross = side < 0;
      looks.forEach(l => l.setAttribute('transform', `translate(${f(lean * 1.6)},${f(Math.sin(t / 90) * .6)})`));
    } else {
      const j = goV3(t, 1640, 2240);
      dy = -230 * Math.sin(j * Math.PI); cross = t > 1640 && t < 3600; sq = j > 0 && j < 1 ? 1.1 : 1 - .16 * Math.sin(goV3(t, 2240, 2460) * Math.PI);
      side = 1 - 2 * easeV3(goV3(t, 2480, 2640)) + 2 * easeV3(goV3(t, 3600, 3760));
    }
    if (Math.abs(side) < .08) side = .08;
    guard.setAttribute('transform', `translate(${f(gx + dx)},${f(gy + dy)})`);
    turn.setAttribute('transform', `scale(${f(side * gk * 100) / 100},${f(gk * sq * 100) / 100})`);
    fierce.setAttribute('opacity', cross ? 1 : 0); calm.setAttribute('opacity', cross ? 0 : 1);
  }, () => { line.dataset.n = last ? 0 : n + 1; });
  if (!ran || still) return;
  const x4 = LINE_V6[4].x + from + STEP_V6;
  c.pop(LINE_V6[0].x + from + 60, 200, 'tip', 34, 120); c.pop(LINE_V6[2].x + from, 210, 'toe', 34, 520); c.pop(LINE_V6[3].x + from + 60, 220, 'tip', 34, 920);
  if (!last) {
    c.pop(LINE_V6[n ? 1 : 3].x + from + 80, 560, RUMBLES_V6[n], 42, 1250);
    c.pop(830, 300, n ? 'another bush?' : 'hmm…?', 38, 2460);
    c.pop(330 + from, 220, 'phew!', 40, 3760);
  } else {
    c.pop(x4 - 190, 200, 'GRRRRUMBLE!', 76, 1440);
    c.pop(770, 320, 'eek!', 54, 1700);
    c.later(() => c.sparks(930, 440, 9, [TP.weld[0], TP.walnut[1]], 200), 1680);
    c.pop(260, 290, 'run!', 52, 2380);
  }
}

/* ---------- beside it: Where the Good Soil Goes ---------- */
// Why the people in the hills have so little food: the land cut through, from
// a hilltop down to the river. Rain washes the soil off the slopes, and it
// settles on the flat land by the river.
function vV6() {
  let s = vigSheet('Where the Good Soil Goes', 5106, 32);
  const top = [[40, 190], [96, 176], [150, 186], [206, 226], [262, 284], [318, 330], [380, 346], [500, 350]], bot = [[40, 200], [96, 185], [150, 195], [206, 237], [262, 298], [318, 356], [380, 404], [500, 410]];
  // the rock, and the soil on it
  s += pth(smooth(bot) + ' L560 410 L560 436 L40 436Z', '#c3beb2', 0, 'none') + pth('M70 232 l28 8 l-8 26 M128 260 l34 6 l-4 30 M84 320 l40 4 l6 34 M180 320 l36 10 l-10 32 M240 372 l40 8 M330 410 l44 4 M60 390 l34 6 M150 400 l40 6', 'none', 1.6, '#8a8578');
  const back = smooth(bot.slice().reverse()).replace(/^M/, 'L');
  s += pth(smooth(top) + ' ' + back + 'Z', '#8a5c34', 2, SEPIA) + pth('M498 350 H500 C506 384 514 410 560 412 V414 H498Z', '#8a5c34', 0, 'none');
  for (const [x, y] of [[350, 362], [392, 372], [428, 364], [466, 376], [408, 390], [448, 394], [484, 362], [366, 384]]) s += ell(x, y, 5, 3.4, '#b58a5c', 1.1, SEPIA);
  // the river
  s += pth('M500 350 C506 384 514 410 560 412 V362 H504Z', '#7fb0d8', 2, SEPIA) + pth('M516 376 q8 -6 16 0 t16 0', 'none', 2, '#2f5f8f');
  // the rain on the hill, and the soil it takes down with it
  s += pth('M76 122 C54 120 56 94 80 96 C86 76 118 76 124 92 C150 88 156 118 134 122Z', '#b8c2ca', 2, SEPIA);
  for (const [x, y] of [[78, 134], [98, 142], [118, 134], [138, 146], [88, 156]]) s += ln(x + 4, y, x - 1, y + 12, '#4a7fb0', 2.6);
  s += pth('M178 186 C226 208 262 256 322 300', 'none', 4, '#4a7fb0') + g('translate(326,303) rotate(36)', pth('M-14 -9 L0 0 L-14 9', 'none', 4, '#4a7fb0'));
  for (const [x, y] of [[190, 200], [212, 216], [234, 238], [256, 258], [278, 276], [300, 294]]) s += circ(x + 5, y - 12, 4.4, '#8a5c34', 1.2, SEPIA);
  // what grows: three thin little plants; and a great crop
  for (const x of [58, 104, 150]) s += pth(`M${x} ${x > 120 ? 186 : 180} q1 -8 3 -16 m-2 8 l-6 -5`, 'none', 2.2, '#8a9a3a') + ell(x + 3, (x > 120 ? 186 : 180) - 19, 2.6, 4.4, '#e0c068', 1, SEPIA);
  for (let i = 0; i < 11; i++) {
    const x = 366 + i * 12.4, y = 346, h = 62 + (i * 7) % 12; s += ln(x, y, x + 1, y - h, '#b8862f', 2.4);
    for (let k = 0; k < 4; k++) s += ell(x - 3, y - h + k * 7, 3.2, 5.6, '#e8c25a', 1, SEPIA, { transform: `rotate(24 ${f(x - 3)} ${y - h + k * 7})` }) + ell(x + 5, y - h + k * 7, 3.2, 5.6, '#e8c25a', 1, SEPIA, { transform: `rotate(-24 ${f(x + 5)} ${y - h + k * 7})` });
  }
  // names
  s += note(400, 134, 'Rain washes soil', 27, 'middle') + note(400, 162, 'down the hill.', 27, 'middle') + pth('M318 166 C292 178 268 196 250 222', 'none', 1.4, SEPIA);
  s += note(132, 462, 'thin soil: little food', 26, 'middle') + note(430, 462, 'deep soil: lots of food', 26, 'middle');
  return s + pth('M84 442 C66 380 50 280 62 206', 'none', 1.4, SEPIA) + ln(430, 440, 430, 398, SEPIA, 1.4);
}
const TAPS_V6 = { stepV6: tapStepV6 };
const NOTE_V6 = 'Tapestry, close up: a snowy day, and five thin raiders in furs creeping in a line behind a snowy hedge, their eyes enormous and their sacks empty, each with a bushy branch in his hand. They have come down from the cold, patched cottages on the hill behind. On the right, the one full store, its doorway golden and heaped with sacks, and the first king’s giant squirrel on guard in front of it with a nut, looking the wrong way. The robin stands in the snow. Tap the raiders or the squirrel: they tiptoe one step nearer, tip, toe, tip; a tummy rumbles; the squirrel looks round, and they all turn into bushes with eyes, except for one, who is a beat late; the squirrel has a long stare, hmm…?, and looks away: phew! The second tap does it again, nearer. At the third, the smallest raider’s tummy goes GRRRRUMBLE so loudly that the squirrel jumps into the air, and they all scuttle back to where they started and pop up again, one head at a time. Beside it, where the good soil goes: the land cut through from a hilltop to the river, with rain washing the soil down the slope, so that it lies thin on the hill, where hardly anything grows, and deep by the river, where the wheat is tall. That is why the people in the hills are hungry.';
