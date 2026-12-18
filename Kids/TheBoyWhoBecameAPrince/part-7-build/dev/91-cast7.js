/* =====================================================================
   REVIEW SHEET (dev only, never in the book): Part Seven's new cast.
     node build.mjs --dev
     node tools/draw.mjs c.png 1800x1600 "devCast7()"
     node tools/draw.mjs f.png 1800x700 "devFaces7()"
   ===================================================================== */

function devCast7() {
  let s = rct(0, 0, 1800, 1600, '#f7edd3', 0, 'none') + note(900, 56, 'Part Seven: the new cast, at one scale', 44, 'middle');
  const floor = y => rct(20, y, 1760, 26, '#c9a978', 2, SEPIA);
  const put = (x, y, k, svg, t) => g(`translate(${x},${y}) scale(${k})`, fineLines(svg, .8)) + note(x, y + 56, t, 26, 'middle');
  // ---- the children, with their mother and father for size ----
  s += note(40, 110, 'The children (with their father and mother, for size)', 30);
  s += floor(560);
  const K = 1.45;
  s += put(110, 560, K, person(PRINCE, { arms: { L: 'down', R: 'down' } }), 'the prince');
  s += put(300, 560, K, person(ELDEST7, { arms: { L: 'down', R: 'wave' }, face: { eyes: 'open', mouth: 'grin' } }), 'eldest, 7');
  s += put(470, 560, K, person(MIDDLE7, { arms: { L: 'hip', R: 'down' }, face: { eyes: 'open', mouth: 'smile' } }), 'middle, 5');
  s += put(620, 560, K, person(LITTLEST7, { arms: { L: 'down', R: 'hold' }, face: { eyes: 'open', mouth: 'smile' }, held: { R: g('rotate(38)', dandelion7(40)) } }), 'littlest, 3');
  s += put(790, 560, K, longHair4(PRINCESS, -PRINCESS.H + PRINCESS.headR * 1.15) + person(PRINCESS, { arms: { L: 'down', R: 'down' } }), 'the princess');
  s += ln(920, 150, 920, 600, SEPIA, 1.4, { 'stroke-dasharray': '8 6' }) + note(1180, 150, 'at night (page 7)', 28, 'middle');
  s += put(1030, 560, K, person(ELDEST_NIGHT7, { arms: { L: 'down', R: 'down' }, face: { eyes: 'down', mouth: 'smile' } }), 'nightshirt');
  s += put(1180, 560, K, person(MIDDLE_NIGHT7, { arms: { L: 'down', R: 'down' }, face: { eyes: 'down', mouth: 'smile' } }), 'nightgown');
  s += put(1320, 560, K, person(LITTLEST_NIGHT7, { arms: { L: 'down', R: 'down' }, face: { eyes: 'open', mouth: 'small' } }), 'nightgown');
  s += ln(1420, 150, 1420, 600, SEPIA, 1.4, { 'stroke-dasharray': '8 6' });
  s += put(1600, 560, K * 1.2, bootsCat('sit', { eyes: 'bright', boots: true }), 'Boots, for size');
  // ---- the grown-ups years on, and the wedding ----
  s += note(40, 690, 'Years on, and the wedding (flowers in their hats)', 30);
  s += floor(1110);
  const K2 = 1.2;
  s += put(110, 1110, K2, person(KING_OLD7, { arms: { L: 'down', R: 'gesture' }, face: old7({ eyes: 'open', mouth: 'smile' }) }), 'the king');
  s += put(290, 1110, K2, person(QUEEN_OLD7, { arms: { L: 'clap', R: 'clap' }, face: old7({ eyes: 'open', mouth: 'smile' }) }), 'the queen');
  s += put(460, 1110, K2, fatherWithStick7({ eyes: 'open', mouth: 'smile' }), 'the old father');
  s += put(680, 1110, K2, person(BRIDE7, { arms: { L: 'down', R: 'down' }, face: { eyes: 'open', mouth: 'smile' } }), 'the bride');
  s += put(870, 1110, K2, person(PRINCE_CROWNED7, { arms: { L: 'down', R: 'down' }, face: { eyes: 'open', mouth: 'smile' } }) + g(`translate(${f(-PRINCE.H * .07)},${f(-PRINCE.H * .63)}) rotate(-12)`, posy7(.6)), 'the groom');
  s += put(1060, 1110, K2, person(FIELD_FARMER, { arms: { L: 'down', R: 'down' }, face: { eyes: 'open', mouth: 'grin' } }) + hatPosy7(FIELD_FARMER, .8, -.78, .7, 40), 'field farmer');
  s += put(1230, 1110, K2, person(CUTTER_YOUNG, { arms: { L: 'down', R: 'down' }, face: { eyes: 'open', mouth: 'grin' } }) + hatPosy7(CUTTER_YOUNG, .86, -.7, .8, 34), 'a woodcutter');
  s += put(1400, 1110, K2, person(FARMER, { arms: { L: 'down', R: 'down' }, face: { eyes: 'open', mouth: 'smile' } }) + hatPosy7(FARMER, .86, -.84, .7, 40), 'farm brother');
  s += put(1590, 1110, K2, person(SAWYER, { arms: { L: 'down', R: 'down' }, face: { eyes: 'open', mouth: 'smile' } }) + g(`translate(${f(-SAWYER.H * .05)},${f(-SAWYER.H * .7)}) rotate(-12)`, posy7(.7)), 'sawmill brother');
  // ---- the wooden turkey, the circlet, the dandelion ----
  s += note(40, 1240, 'The wooden turkey on wheels, and the circlet', 30);
  s += floor(1500);
  s += put(160, 1500, 1.5, woodTurkey7(), 'the wooden turkey');
  s += put(520, 1500, 1.5, rideTurkey7(), 'ridden towards us');
  s += put(760, 1500, .9, turkeyFull({ head: 'up' }), 'a real turkey, beside');
  s += note(1060, 1300, 'the slim gold circlet', 26, 'middle') + g('translate(1060,1380)', circletRing7(170));
  s += g('translate(1300,1380) scale(2.2)', head(PRINCE, 0, 0, 23, { eyes: 'open', mouth: 'smile' }) + circlet7(0, 0, 23));
  s += g('translate(1560,1450) scale(2.2)', dandelion7(60)) + note(1560, 1556, 'a dandelion', 26, 'middle');
  return s;
}

// The faces close up, at three times their size, to check them.
function devFaces7() {
  let s = rct(0, 0, 1800, 700, '#f7edd3', 0, 'none') + note(900, 50, 'Faces, close up', 40, 'middle');
  const heads = [
    [PRINCE, { eyes: 'open', mouth: 'smile' }, 'the prince'], [ELDEST7, { eyes: 'open', mouth: 'grin' }, 'eldest'], [MIDDLE7, { eyes: 'open', mouth: 'smile' }, 'middle'],
    [LITTLEST7, { eyes: 'open', mouth: 'smile' }, 'littlest'], [PRINCESS, { eyes: 'open', mouth: 'smile' }, 'the princess'], [BRIDE7, { eyes: 'open', mouth: 'smile' }, 'the bride'],
    [KING_OLD7, old7({ eyes: 'open', mouth: 'smile' }), 'the king'], [QUEEN_OLD7, old7({ eyes: 'open', mouth: 'smile' }), 'the queen'], [FATHER_OLD7, old7({ eyes: 'open', mouth: 'smile' }), 'the father']
  ];
  heads.forEach(([sp, e, t], i) => {
    const x = 110 + i * 196, y = 330, k = 64 / sp.headR;
    s += g(`translate(${x},${y}) scale(${f(k)})`, (sp.hairStyle === 'long' ? pth(`M${f(-sp.headR * 1.12)} ${f(-sp.headR * .2)} C${f(-sp.headR * 1.45)} ${f(sp.headR * 1.2)} ${f(-sp.headR * 1.3)} ${f(sp.headR * 1.9)} 0 ${f(sp.headR * 1.9)} C${f(sp.headR * 1.3)} ${f(sp.headR * 1.9)} ${f(sp.headR * 1.45)} ${f(sp.headR * 1.2)} ${f(sp.headR * 1.12)} ${f(-sp.headR * .2)}Z`, sp.hair, 2.5) : '') + head(sp, 0, 0, sp.headR, e) + (sp.more ? sp.more(0, 0, sp.headR) : ''));
    s += note(x, 560, t, 26, 'middle');
  });
  // the littlest and the middle at night, and the eldest in his nightcap
  s += note(900, 640, 'At night the littlest’s ribbon comes out; the eldest wears a nightcap like his grandfather’s.', 26, 'middle');
  return s;
}
