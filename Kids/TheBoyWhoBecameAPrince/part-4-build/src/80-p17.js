/* ---------- page 17, beside the words ----------
   “A Heavy Foot Sinks Deep”, for tapping. Standing still it shows all three
   prints side by side. The first tap smooths the mud flat and a duck hops down
   on to it; the second brings the man; the third, THUD, one enormous foot, which
   squelches out again and leaves its print with nobody in it, just as it was at
   the start. */
const MUD_G_Q4N17 = 300;
// The top of the mud, cut in half: how deep each dent is just now, from 0
// (smooth) to 1 (a print): the duck's, the man's and the big one.
function mudTopQ4N17(duck, man, big) {
  const G = MUD_G_Q4N17, d = n => f(G + n * duck), m = n => f(G + n * man), b = n => f(G + n * big);
  return `M34 ${G} L74 ${G} Q76 ${d(3)} 80 ${d(3)} Q85 ${d(3)} 87 ${G} L96 ${G} Q98 ${d(3)} 102 ${d(3)} Q107 ${d(3)} 109 ${G}` +
    ` L192 ${G} C193 ${m(14)} 196 ${m(13)} 206 ${m(12)} L215 ${m(12)} C219 ${m(12)} 219 ${m(6)} 219 ${G} L228 ${G} C229 ${m(14)} 232 ${m(13)} 242 ${m(12)} L251 ${m(12)} C255 ${m(12)} 255 ${m(6)} 255 ${G}` +
    ` L352 ${G} C358 ${b(-14)} 372 ${b(-14)} 378 ${G} C378 ${b(60)} 392 ${b(72)} 420 ${b(68)} C448 ${b(62)} 456 ${b(66)} 478 ${b(70)} C500 ${b(72)} 506 ${b(60)} 510 ${b(58)} C524 ${b(74)} 540 ${b(56)} 538 ${G} C542 ${b(-12)} 552 ${b(-12)} 566 ${G}`;
}
// Somebody's enormous foot and leg, from the side, its toes to the right. Its
// sole is the big print's own shape, so that it fits. The mud's top is at 300.
function footQ4N17() {
  const G = MUD_G_Q4N17, S = OGRE.skin;
  const sole = `C378 ${G + 60} 392 ${G + 72} 420 ${G + 68} C448 ${G + 62} 456 ${G + 66} 478 ${G + 70} C500 ${G + 72} 506 ${G + 60} 510 ${G + 58} C524 ${G + 74} 540 ${G + 56} 538 ${G + 22}`;
  // the three toes behind, peeping up past the big one
  let s = [[488, -14, 14], [503, -7, 15], [517, 4, 16]].map(([x, y, r]) => circ(x, G + y, r, S, 2.8) + ell(x + 6, G + y - 6, r * .46, r * .34, OGRE.nail, 1.4)).join('');
  s += pth(`M386 60 L386 ${G - 74} C388 ${G - 40} 378 ${G - 24} 378 ${G} ${sole} C536 ${G + 6} 520 ${G} 508 ${G + 6} C500 ${G - 12} 476 ${G - 30} 466 ${G - 60} L464 60Z`, S, 3);
  // the big toe's nail, the creases of his ankle and a few hairs
  s += ell(527, G + 24, 9, 6.4, OGRE.nail, 1.6) + pth(`M508 ${G + 8} q-8 8 -7 20 M396 ${G - 34} q12 10 30 8 M398 ${G - 22} q10 7 22 6`, 'none', 2.2, OGRE.shade);
  s += pth(`M440 ${G - 88} l-7 9 M426 ${G - 80} l-6 9 M446 ${G - 66} l-7 8 M466 ${G - 24} l-3 -9 M478 ${G - 14} l-2 -9`, 'none', 2.2, SELLER_INK) + circ(404, G - 60, 4, OGRE.light, 1.4, OGRE.shade);
  // the torn end of his trouser leg
  return s + pth(`M378 60 L376 ${G - 126}${tornEdge(376, G - 126, 474, G - 122, 5, 24)} L472 60Z`, OGRE.trousers, 2.8) + pth(`M404 ${G - 190} q6 30 0 56 M446 ${G - 186} q-5 24 2 50`, 'none', 2, '#4a4152');
}
function vigQ4N17() {
  let s = vigSheet('A Heavy Foot Sinks Deep', 6720, 31);
  const G = MUD_G_Q4N17, B = 398, top = mudTopQ4N17(1, 1, 1);
  s += `<defs><linearGradient id="fadeQ4N17" gradientUnits="userSpaceOnUse" x1="0" y1="78" x2="0" y2="120"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="legQ4N17" maskUnits="userSpaceOnUse" x="340" y="70" width="240" height="330"><rect x="340" y="70" width="240" height="330" fill="url(#fadeQ4N17)"/></mask></defs>`;
  const q = rng(6721);
  let bits = '';
  for (let i = 0; i < 70; i++) bits += ell(36 + q() * 528, 290 + q() * 104, 2 + q() * 4, 1.6 + q() * 2, i % 3 ? '#6b4a28' : '#b08a58', 0, 'none');
  s += `<clipPath id="cutQ4N17"><path data-mud="under" d="${top} L566 ${B} L34 ${B}Z"/></clipPath>`;
  let p = `<g clip-path="url(#cutQ4N17)">${rct(30, 270, 540, 140, '#8a6238', 0, 'none')}${bits}</g>`;
  p += `<g mask="url(#legQ4N17)"><g class="footQ4N17" opacity="0">${footQ4N17()}</g></g>`;
  // the mud again, in front of the foot's sole: only its lines
  p += pth(`${top} L566 ${B} L34 ${B}Z`, 'none', 2.8, SEPIA, { 'data-mud': 'under' }) + pth(top, 'none', 4.4, MUD_Hall4.dark, { 'data-mud': 'top' });
  p += `<g class="duckQ4N17">${g(`translate(92,${G + 3})`, duckHall4())}</g>`;
  p += `<g class="manQ4N17">${g(`translate(224,${G + 9}) scale(.74)`, person(TOWNMAN, { arms: { L: 'hip', R: 'down' }, face: { eyes: 'open', look: 1, mouth: 'puzzled' } }))}</g>`;
  p += `<g class="catQ4N17">${g(`translate(330,${G}) scale(.5)`, fineLines(bootsUp('bowHalf', { eyes: 'wide' }), 1.5))}</g>`;
  p += `<g class="whoQ4N17">${pth(`M384 ${G} H532`, 'none', 2, SEPIA, { 'stroke-dasharray': '7 6' }) + arrow(456, G + 4, 456, G + 58, 3) + note(458, 252, '?', 150, 'middle')}</g>`;
  p += `<g class="duckQ4N17n">${note(96, 430, 'a duck', 26, 'middle')}</g><g class="manQ4N17n">${note(224, 430, 'a man', 26, 'middle')}</g><g class="whoQ4N17n">${note(458, 430, 'who?', 26, 'middle')}</g>`;
  s += `<g data-tap="mudQ4N17" data-px="300" data-py="200">${rct(24, 76, 552, 368, 'transparent', 0, 'none')}${p}</g>`;
  return s + note(300, 468, 'More weight on each bit of foot: a deeper print.', 24, 'middle');
}
// Puts the sheet as it should be just now. o: how deep each dent is, how far
// each one is up in the air, and how clearly each can be seen.
function setMudQ4N17(el, o) {
  const top = mudTopQ4N17(o.duck, o.man, o.big), B = 398;
  el.ownerSVGElement.querySelectorAll('[data-mud]').forEach(p => p.setAttribute('d', p.dataset.mud === 'top' ? top : `${top} L566 ${B} L34 ${B}Z`));
  const put = (cls, y, op) => { const e = el.querySelector('.' + cls); if (y !== null) e.setAttribute('transform', `translate(0,${f(y)})`); e.setAttribute('opacity', f(op)); };
  put('duckQ4N17', o.duckY, o.duckOn); put('duckQ4N17n', null, o.duckOn);
  put('manQ4N17', o.manY, o.manOn); put('manQ4N17n', null, o.manOn);
  put('whoQ4N17', null, o.whoOn); put('whoQ4N17n', null, Math.max(o.whoOn, o.footOn));
  put('footQ4N17', o.footY, o.footOn); put('catQ4N17', o.catY, 1);
}
const STILL_Q4N17 = { duck: 1, man: 1, big: 1, duckY: 0, manY: 0, catY: 0, footY: -340, duckOn: 1, manOn: 1, whoOn: 1, footOn: 0 };
// One moment of each tap, t seconds in.
const MOMENTS_Q4N17 = [
  // the mud closes up, and down hops the duck
  t => {
    const shut = 1 - easeN20(t, 0, .4), fall = Math.min(1, Math.max(0, (t - .6) / .24)), on = t < .5 ? shut : easeN20(t, .6, .72), land = easeN20(t, .84, .9);
    return Object.assign({}, STILL_Q4N17, { duck: t < .5 ? shut : land, man: shut, big: shut, duckOn: on, duckY: t < .5 ? -30 * (1 - shut) : -44 * (1 - fall * fall) - 3 * (1 - land), manOn: shut, manY: -12 * (1 - shut), whoOn: shut });
  },
  // the man steps down, and the duck feels it
  t => {
    const fall = Math.min(1, t / .26), land = easeN20(t, .26, .33);
    return Object.assign({}, STILL_Q4N17, { man: land, big: 0, whoOn: 0, manOn: easeN20(t, 0, .1), manY: -14 * (1 - fall * fall) - 9 * (1 - land), duckY: -12 * humpN20(t, .28, .6), catY: -8 * humpN20(t, .3, .6) });
  },
  // and then the big one
  t => {
    const q = Math.min(1, t / .36), sink = easeN20(t, .36, .46), up = easeN20(t, 1.9, 2.5), y = t < .36 ? -340 + 268 * q * q : -72 * (1 - sink) - 340 * up;
    return Object.assign({}, STILL_Q4N17, { big: sink, footOn: up >= 1 ? 0 : 1, footY: y, whoOn: easeN20(t, 2.5, 2.9), duckY: -46 * humpN20(t, .4, .85) - 10 * humpN20(t, .85, 1.1), manY: -18 * humpN20(t, .4, .78) - 5 * humpN20(t, .78, 1), catY: -54 * humpN20(t, .4, .95) - 12 * humpN20(t, .95, 1.2) });
  }
];
function tapMudQ4N17(c) {
  const el = c.el, step = el.stepQ4N17 || 0;
  if (el.busyQ4N17) return;
  el.busyQ4N17 = true;
  const long = [1.05, .7, 2.9][step], moment = MOMENTS_Q4N17[step];
  const done = () => { setMudQ4N17(el, step === 2 ? STILL_Q4N17 : moment(long)); el.stepQ4N17 = (step + 1) % 3; el.busyQ4N17 = false; };
  if (step === 0) c.pop(96, 214, 'plip!', 34, 840);
  if (step === 1) c.pop(330, 150, 'stomp!', 36, 260);
  if (step === 2) { c.pop(100, 164, 'THUD!', 50, 380); c.pop(98, 196, 'shlurp…', 31, 1950); }
  if (reduceMotion.matches) {
    // no moving about: each one is simply there
    if (step < 2) { done(); return; }
    setMudQ4N17(el, moment(1.5));
    c.later(done, 2200);
    return;
  }
  if (step === 2) c.later(() => c.sparks(458, 296, 16, [MUD_Hall4.rim, MUD_Hall4.wet, '#7d5830'], 130, 1.1), 380);
  playN20(c.pg, 0, long, t => setMudQ4N17(el, moment(t)), done);
}
