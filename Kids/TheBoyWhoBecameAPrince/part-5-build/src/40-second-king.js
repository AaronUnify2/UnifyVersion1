/* =====================================================================
   PART FIVE: THE SECOND KING (pages 9 to 25, drawn two at a time)
   He builds the walls, then makes the deal. Tall, with a square red beard
   and a crown of little towers, like the walls; madder red.
   ===================================================================== */

const TP_KING2 = { H: 226, skin: TP_SKIN[1], hair: 'madder1', beard: 'square', crown: 'towers', crownDye: 'snow1', tunic: 'madder', k: 'a', trim: 'weld', hose: 'walnut' };
// The guard on the walls: an iron cap, a blue tunic, a spear.
const TP_GUARD = { H: 188, skin: TP_SKIN[0], hair: 'walnut', beard: 'short', tunic: 'woad', k: 'b', trim: 'oat', hose: 'walnut1', cap: 'snow1' };

/* ---------- walls, towers and the gate ---------- */

// A stretch of wall from x0 to x1, its walkway at top and its foot at gy,
// with merlons (the teeth along the top) unless o.merlons is false.
function tpWall(x0, x1, top, gy, o = {}) {
  const mw = o.mw || 40, gw = o.gw || 26, mh = o.mh || 32;
  let s = tpStones(x0, x1, top, gy);
  let edge = `M${x0} ${gy} L${x0} ${top}`;
  if (o.merlons !== false) {
    for (let x = x0; x < x1 - 4; x += mw + gw) {
      const b = Math.min(x + mw, x1);
      s += tpShape(`M${x} ${top} L${x} ${top - mh} L${b} ${top - mh} L${b} ${top}Z`, (x / (mw + gw)) % 2 ? 'oat' : 'oat1', 'b', 0.01);
      edge += ` L${x} ${top - mh} L${b} ${top - mh} L${b} ${top}`;
      if (b + gw < x1) edge += ` L${b + gw} ${top}`;
    }
  }
  edge += ` L${x1} ${top} L${x1} ${gy}`;
  return s + tpLine(edge, 3.8);
}
// A tower: taller than the wall, with bigger merlons and arrow slits
// (slits: their x positions; the middle, if not given).
function tpTower(x0, x1, top, gy, slits) {
  const w = x1 - x0, n = Math.max(3, Math.round(w / 70)), mw = (w - (n - 1) * 18) / n;
  let s = tpWall(x0, x1, top, gy, { mw, gw: 18, mh: 34 });
  for (const cx of slits || [(x0 + x1) / 2]) s += tpShape(`M${cx - 6} ${top + 46} L${cx - 6} ${top + 96} L${cx + 6} ${top + 96} L${cx + 6} ${top + 46}Z`, 'walnut', 'c', 2.4);
  return s;
}
// A ladder from (x0, y0) at the foot to (x1, y1) at the top.
function tpLadder(x0, y0, x1, y1) {
  let s = tpLimb(`M${x0 - 12} ${y0} L${x1 - 12} ${y1}`, 4, 'walnut1') + tpLimb(`M${x0 + 12} ${y0} L${x1 + 12} ${y1}`, 4, 'walnut1');
  for (let t = .12; t < 1; t += .16) {
    const x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
    s += tpLimb(`M${f(x - 12)} ${f(y)} L${f(x + 12)} ${f(y)}`, 3, 'walnut1');
  }
  return s;
}
// Tools for the deal, each standing with its foot at (0,0): a spade, a
// hammer and a bucket.
function tpSpade() {
  return tpLimb('M0 -60 L0 -150', 4, 'walnut1') + tpLimb('M-12 -150 L12 -150', 4, 'walnut1') +
    tpShape('M-15 -60 L15 -60 L13 -12 Q0 4 -13 -12Z', 'snow1', 'c', 3);
}
function tpHammer() {
  return tpLimb('M0 0 L0 -96', 4, 'walnut1') + tpShape('M-22 -112 L22 -112 L22 -90 L-22 -90Z', 'snow1', 'a', 3);
}
function tpBucket() {
  return tpShape('M-24 -48 L24 -48 L18 0 L-18 0Z', 'walnut1', 'c', 3) + tpLine('M-22 -34 L22 -34', 2) + tpLine('M-20 -14 L20 -14', 2) +
    pth('M-22 -48 Q0 -80 22 -48', 'none', 3, TP.ink);
}
// A round green bush. Foot at (x, gy).
function tpBush(x, gy, w = 120, dye = 'sage') {
  const h = w * .62;
  return tpShape(`M${f(x - w / 2)} ${gy} C${f(x - w * .56)} ${f(gy - h * .9)} ${f(x - w * .1)} ${f(gy - h * 1.1)} ${f(x + w * .06)} ${f(gy - h * .86)} C${f(x + w * .3)} ${f(gy - h * 1.08)} ${f(x + w * .6)} ${f(gy - h * .7)} ${f(x + w / 2)} ${gy}Z`, dye, 'b', 3);
}
// The big new quarry, cut into a far hill: a bite out of the hillside,
// with grass left above it, a back wall of bare rock in benches (in the
// shade, so a little darker), and cut blocks on its floor.
function tpQuarry(x0, x1, top, gy) {
  const w = x1 - x0;
  let s = tpShape(`M${x0} ${gy} L${f(x0 + w * .12)} ${top} L${f(x1 - w * .12)} ${top} L${x1} ${gy}Z`, 'walnut1', 'a', 3);
  // the benches, stepping down
  for (let k = 1; k <= 2; k++) {
    const y = top + (gy - top) * k / 3, inset = w * .12 * (1 - k / 3);
    s += pth(`M${f(x0 + inset)} ${f(y)} L${f(x1 - inset)} ${f(y)} L${f(x1 - inset)} ${f(y + 8)} L${f(x0 + inset)} ${f(y + 8)}Z`, tpFill('oat1', 'c'), 0, 'none') + tpLine(`M${f(x0 + inset)} ${f(y)} L${f(x1 - inset)} ${f(y)}`, 2);
  }
  // the floor, and blocks cut and waiting
  s += pth(`M${x0} ${gy} L${x1} ${gy} L${x1 - 6} ${gy - 10} L${x0 + 6} ${gy - 10}Z`, tpFill('oat1', 'c'), 0, 'none');
  for (const [dx, bw] of [[.22, 30], [.36, 26], [.62, 30], [.76, 24]]) s += tpBlock(Math.round(x0 + w * dx), gy - 20, bw, 20, 'oat');
  return s;
}
// Little stars of a bump on the nose.
function tpBonk(x, y) {
  let s = '';
  for (const [dx, dy, r] of [[0, 0, 9], [16, 16, 7], [-4, -18, 6]]) {
    let d = '';
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4 - Math.PI / 2, rr = i % 2 ? r * .45 : r;
      d += `${i ? 'L' : 'M'}${f(x + dx + Math.cos(a) * rr)} ${f(y + dy + Math.sin(a) * rr)} `;
    }
    s += tpShape(d + 'Z', 'weld', 'c', 1.8);
  }
  return s;
}

/* ---------- page 9 ---------- */

// The walls: a great stone wall with towers across the picture, the store
// and the cottage roofs peeking over it, the second king up on his wall
// pointing at the end still being built, where the masons lay stone from
// the big new quarry. Outside, the raiders have bumped their noses.
function p5Page6() {
  let s = tpGround();
  s += tpCloud(240, 118, 170, 'snow') + tpCloud(620, 92, 130, 'snow');
  // far hills, and the big new quarry cut into them, over to the right
  const far = [[-20, 290], [180, 250], [400, 276], [620, 244], [840, 262], [1000, 226], [1220, 250]];
  s += tpHills(far, 'sage1', 'a', 12, 61) + tpQuarry(880, 1120, 258, 340);
  // inside the walls: a hillside with cottages, and the store
  const inside = [[-20, 430], [260, 400], [560, 424], [860, 404], [1220, 424]];
  s += tpHills(inside, 'sage', 'b', 0, 62);
  s += tpAt(560, 560, tpLion(), 1, .8);
  for (const [x, flip] of [[110, false], [236, true], [860, true]]) s += tpCottage(x, yOn(inside, x) + 16, { smoke: true, k: .56, flip });
  // (the store, further back, so drawn smaller)
  s += g('translate(560,520) scale(.72)', tpStore(-140, 0, 280, { hoist: false, beam: false }));
  // the king up on the walkway (the wall hides his legs), pointing at the
  // end still being built
  s += tpAt(596, 446, tpPerson(TP_KING2, { arms: 'point', mouth: 'smile' }), 1, .7);
  // the guard up in the tower, peering over at the raiders below
  const spear = tpLimb('M0 30 L0 -150', 3, 'walnut1') + tpShape('M-6 -148 L0 -172 L6 -148Z', 'snow1', 'c', 2);
  s += `<g data-tap="peer6" data-px="356" data-py="250"><g class="guard6">${tpAt(366, 352, tpPerson(TP_GUARD, { arms: 'down', hold: spear, eyes: 'big' }), -1, .58)}</g></g>`;
  // the wall, finished as far as 900, with two towers; then the end still
  // being built, lower and lower in steps
  s += tpWall(0, 900, 420, 610) + tpTower(300, 420, 330, 610) + tpTower(720, 830, 330, 610);
  s += tpWall(900, 1010, 484, 610, { merlons: false }) + tpWall(1010, 1110, 544, 610, { merlons: false }) + tpWall(1110, 1200, 584, 610, { merlons: false });
  // the ground outside the wall
  s += pth('M0 610 L1200 610 L1200 742 L0 742Z', tpFill('sage1', 'a'), 0, 'none') + tpLine('M0 610 L1200 610', 3.6);
  // the masons: one up on the wall laying a stone, one passing up the next;
  // a ladder, a pile of cut stones, and a sledge of stone from the quarry
  const block = tpBlock(-26, -30, 52, 30, 'oat');
  s += tpAt(962, 486, tpPerson(TP_FOLK[2], { arms: 'lift', hold: g('translate(-4,6)', block), stride: .4 }), -1, .6);
  s += tpLadder(1060, 690, 1022, 552);
  s += tpAt(1110, 690, tpPerson(TP_FOLK[4], { arms: 'lift', hold: g('translate(-4,6)', block), stride: .5 }), -1, .62);
  s += tpBlock(1140, 668, 50, 30, 'oat') + tpBlock(1150, 640, 40, 28, 'oat1');
  // the raiders: one has just walked smack into the tower; one sits rubbing
  // his nose; the youngest stares up at the great wall
  s += tpAt(60, 700, tpPerson(TP_RAIDERS[3], { arms: 'down', farHold: tpEmptySack(), eyes: 'big', mouth: 'o', lean: -8 }), 1, .62);
  s += tpAt(176, 704, tpPerson(TP_RAIDERS[1], { arms: 'rub', crouch: .5, eyes: 'shut', mouth: 'sad' }), 1, .64);
  const R = TP_RAIDERS[0], rk = .66, nose = (.12 + 1.24) * R.H * .11 * rk, ny = 692 - (R.H - R.H * .11) * rk;
  s += `<g data-tap="bonk6" data-px="${f(300 - nose)}" data-py="${f(ny - 40)}"><g class="wob6">${tpAt(300 - nose - 1, 692, tpPerson(R, { arms: 'rub', eyes: 'shut', mouth: 'o' }), 1, rk)}${tpBonk(310, ny - 14)}</g></g>`;
  // the robin, on top of the wall
  s += tpRobin(482, 388, .8, false);
  return s + tpBorder('stones', tpSunAt(6));
}
function tapBonk6(c) {
  c.once(c.el.querySelector('.wob6'), 'wobbling6', 1500);
  c.pop(330, 520, 'bonk!', 34);
  c.pop(250, 480, 'ow…', 28, 700);
}
function tapPeer6(c) {
  c.once(c.el.querySelector('.guard6'), 'peering6', 2200);
  c.pop(300, 210, 'hmm?', 28, 400);
}

// Beside page 9: the wall cut in half, to show why it keeps the raiders
// out. A deep footing below the ground, so nobody can dig under it; a
// thick wall, too heavy to push over; a walkway along the top for the
// guard.
function p5Vig6() {
  let s = vigSheet('A Wall, Cut in Half', 506, 30);
  const gl = 300;
  // the ground, cut through, with the soil below
  s += rct(50, gl, 500, 136, '#e9d9b6', 0, 'none') + hatchFill(`M50 ${gl} H550 V436 H50Z`, 'hatch', .35);
  s += ln(50, gl, 550, gl, SEPIA, 2.2) + ln(50, 436, 550, 436, SEPIA, 1, { 'stroke-dasharray': '4 6', opacity: .5 });
  for (let x = 62; x < 548; x += 22) if (x < 246 || x > 394) s += pth(`M${x} ${gl} l-3 -8 M${x + 4} ${gl} l2 -9`, 'none', 1.2, '#6f8a3a');
  // the stones: the footing, wide and deep, then the wall on top of it
  const course = (x0, x1, y0, y1, h, col) => {
    let c = '';
    for (let row = 0, y = y1; y > y0 + 1; row++) {
      const hh = Math.min(h, y - y0);
      let x = x0 - (row % 2 ? 14 : 0);
      while (x < x1) {
        const a = Math.max(x, x0), b = Math.min(x + 30, x1);
        if (b - a > 3) c += rct(a, y - hh, b - a, hh, col, 1.2, SEPIA);
        x += 30;
      }
      y -= hh;
    }
    return c;
  };
  s += course(246, 394, gl, 420, 20, '#cdb68e') + course(282, 360, 150, gl, 21, '#ddcca6');
  // the walkway on top, and a low parapet on the outside edge
  s += course(282, 298, 118, 150, 16, '#ddcca6');
  s += rct(282, 148, 78, 5, '#a98b5e', 1.2, SEPIA);
  // the guard on the walkway, looking out over the parapet
  s += p5InkPerson(332, 148, 64, { tunic: '#7da2c5', helmet: true, flip: true, spear: true });
  // outside: a raider with a spade, and the way he'd dig, stopped by the footing
  s += p5InkPerson(132, gl, 66, { tunic: '#a6b97c', fur: '#a87d53', spade: true });
  s += pth(`M186 ${gl + 14} C198 ${gl + 60} 214 ${gl + 86} 238 ${gl + 88}`, 'none', 2.4, '#9e2b2f', { 'stroke-dasharray': '7 6' });
  s += ln(242, gl + 76, 242, gl + 100, '#9e2b2f', 3);
  s += note(150, gl + 126, 'can’t dig under!', 24, 'middle');
  // inside: a cottage, safe
  s += g(`translate(486,${gl}) scale(.42)`, pth('M-66 0 L-66 -58 L66 -58 L66 0Z', '#f2e8d0', 3, SEPIA) +
    pth('M-84 -50 C-80 -100 -52 -128 -30 -130 Q0 -136 30 -130 C52 -128 80 -100 84 -50Z', '#e0c068', 3, SEPIA) +
    pth('M20 0 L20 -36 L44 -36 L44 0Z', '#8a6040', 2, SEPIA));
  s += note(492, 180, 'inside', 24, 'middle') + note(120, 190, 'outside', 24, 'middle');
  // labels
  const label = (x, y, tx, ty, text) => ln(x, y, tx - 4, ty - 7, SEPIA, 1.2) + note(tx, ty, text, 24);
  s += label(352, 136, 392, 112, 'walkway');
  s += label(362, 220, 396, 222, 'thick wall');
  s += label(394, 380, 420, 392, 'deep footing');
  return s;
}
// A little person in ink, for the second pictures. Feet at (x, gy), h
// tall, facing right (o.flip: left). o.tunic, o.fur (a cape), o.helmet,
// o.spear, o.spade, o.pick, o.give (the near hand held out in front).
function p5InkPerson(x, gy, h, o = {}) {
  const r = h * .13, hy = -h + r, sh = -h + r * 2.2, hip = -h * .42;
  let s = '';
  s += pth(`M-${f(h * .05)} ${f(hip)} L-${f(h * .08)} 0 M${f(h * .05)} ${f(hip)} L${f(h * .08)} 0`, 'none', 2.6, SEPIA);
  s += pth(`M-${f(h * .13)} ${f(sh)} L${f(h * .13)} ${f(sh)} L${f(h * .16)} ${f(hip + 4)} L-${f(h * .16)} ${f(hip + 4)}Z`, o.tunic || '#c9b48a', 1.6, SEPIA);
  if (o.fur) s += pth(`M-${f(h * .17)} ${f(sh - 2)} L${f(h * .15)} ${f(sh - 2)} L${f(h * .1)} ${f(sh + h * .14)} L${f(h * .02)} ${f(sh + h * .1)} L-${f(h * .06)} ${f(sh + h * .15)} L-${f(h * .14)} ${f(sh + h * .1)}Z`, o.fur, 1.4, SEPIA);
  s += circ(0, hy, r, '#e8c9a0', 1.6, SEPIA) + circ(r * .45, hy - r * .1, 1.6, SEPIA, 0, 'none');
  if (o.helmet) s += pth(`M-${f(r * 1.05)} ${f(hy - r * .1)} Q0 ${f(hy - r * 1.7)} ${f(r * 1.05)} ${f(hy - r * .1)}Z`, '#b8bec4', 1.4, SEPIA);
  if (o.pick) {
    // both hands on a pick, swung back over the shoulder
    s += ln(h * .02, sh + 6, -h * .02, sh - h * .06, SEPIA, 2.4);
    s += ln(-h * .02, sh - h * .06, -h * .3, sh - h * .44, '#8a6038', 2.6) + pth(`M${f(-h * .48)} ${f(sh - h * .3)} Q${f(-h * .3)} ${f(sh - h * .52)} ${f(-h * .1)} ${f(sh - h * .56)}`, 'none', 3, '#9aa3a9');
  } else if (o.spear) s += ln(h * .2, sh - h * .3, h * .2, 0, '#8a6038', 2.2) + pth(`M${f(h * .2 - 4)} ${f(sh - h * .3)} L${f(h * .2)} ${f(sh - h * .3 - 12)} L${f(h * .2 + 4)} ${f(sh - h * .3)}Z`, '#b8bec4', 1.2, SEPIA) + ln(h * .02, sh + 6, h * .2, sh + h * .14, SEPIA, 2.4);
  else if (o.spade) {
    // both hands on the spade, its blade in the ground ahead
    s += ln(h * .02, sh + 6, h * .5, sh + h * .2, SEPIA, 2.4);
    s += ln(h * .3, sh - 2, h * .78, h * .16, '#8a6038', 2.6) + pth(`M${f(h * .7)} ${f(h * .06)} L${f(h * .9)} ${f(h * .02)} L${f(h * .88)} ${f(h * .28)} Z`, '#b8bec4', 1.4, SEPIA);
  } else if (o.give) s += ln(h * .02, sh + 6, h * .3, sh + h * .1, SEPIA, 2.4);
  else s += ln(0, sh + 6, h * .06, hip + 2, SEPIA, 2.4);
  return g(`translate(${f(x)},${f(gy)}) scale(${o.flip ? -1 : 1},1)`, s);
}

/* ---------- page 15 ---------- */

// The deal: the second king in the open gateway, calling the raiders in.
// Sacks of grain on one side of the gate, spades, hammers and buckets on
// the other, and the raiders peering in from both sides, astonished.
function p5Page7() {
  let s = tpGround();
  s += tpCloud(220, 116, 160, 'snow') + tpCloud(960, 104, 150, 'snow');
  const far = [[-20, 280], [220, 246], [460, 270], [700, 240], [940, 266], [1220, 244]];
  s += tpHills(far, 'sage1', 'a', 12, 71);
  const inside = [[-20, 424], [300, 398], [600, 420], [900, 400], [1220, 426]];
  const insideScene = () => tpHills(inside, 'sage', 'b', 0, 72);
  s += insideScene();
  s += tpAt(600, 214, tpLion({ pose: 'head' }), 1, .78);
  for (const [x, flip] of [[140, false], [300, true], [960, true], [1090, false]]) s += tpCottage(x, yOn(inside, x) + 16, { smoke: true, k: .56, flip });
  // the wall, and the gatehouse in the middle with its arch
  const ax = 600, ar = 78, aTop = 438, gy = 620;
  s += tpWall(0, 440, 420, gy) + tpWall(760, 1200, 420, gy) + tpTower(440, 760, 330, gy, [488, 712]);
  // through the open gate you can see inside: the green hillside
  const arch = `M${ax - ar} ${gy} L${ax - ar} ${aTop + ar} A${ar} ${ar} 0 0 1 ${ax + ar} ${aTop + ar} L${ax + ar} ${gy}Z`;
  s += `<clipPath id="p5c7arch"><path d="${arch}"/></clipPath><g clip-path="url(#p5c7arch)">${tpGround()}${insideScene()}${pth(`M0 ${gy - 60} L1200 ${gy - 60} L1200 ${gy} L0 ${gy}Z`, tpFill('sage1', 'a'), 0, 'none')}</g>`;
  // the two doors, swung open against the sides of the arch
  for (const side of [-1, 1]) {
    const x0 = ax + side * ar, x1 = ax + side * (ar - 30);
    s += tpShape(`M${x0} ${gy} L${x0} ${aTop + ar - 6} Q${x0} ${aTop + 24} ${x1} ${aTop + 12} L${x1} ${gy}Z`, 'walnut', 'c', 3);
    for (const y of [aTop + 70, gy - 40]) s += tpLimb(`M${x0} ${y} L${x1} ${y}`, 3, 'snow1');
  }
  s += tpLine(arch, 3.8);
  // the ground outside
  s += pth(`M0 ${gy} L1200 ${gy} L1200 742 L0 742Z`, tpFill('sage1', 'a'), 0, 'none') + tpLine(`M0 ${gy} L1200 ${gy}`, 3.6);
  // grain on one side of the gate...
  for (const [x, y, k] of [[352, 664, 1], [404, 664, 1], [456, 664, 1], [378, 628, .96], [430, 628, .96], [404, 592, .92]]) s += tpAt(x, y, tpSack(46, 56, 'oat'), 1, k);
  // ...and spades, hammers and buckets on the other
  s += tpAt(770, 640, tpSpade(), 1, .9) + tpAt(800, 642, tpSpade(), -1, .86) + tpAt(842, 660, tpHammer(), 1, .9);
  s += tpAt(796, 676, tpBucket(), 1, .9) + tpAt(870, 680, tpBucket(), 1, .84) + tpAt(902, 666, tpHammer(), -1, .8);
  // the king in the gateway, calling them in
  s += `<g data-tap="beckon7" data-px="600" data-py="440"><g class="king7">${tpAt(ax, 648, tpPerson(TP_KING2, { arms: 'beckon', mouth: 'o' }), -1, .8)}</g></g>`;
  // the raiders, peering in from both sides, hardly able to believe it
  const raider = (sp, x, face, o) => tpAt(x, 708, tpPerson(sp, Object.assign({ eyes: 'big', mouth: 'o', lean: 10, crouch: .2 }, o)), face, .72);
  // (each pair has a clear patch behind it, so a tap between them counts)
  s += `<g data-tap="wow7" data-px="170" data-py="520">${rct(30, 540, 250, 180, 'transparent', 0, 'none')}<g class="wow7a">${raider(TP_RAIDERS[3], 92, 1, { farHold: tpEmptySack() })}${raider(TP_RAIDERS[2], 210, 1, { arms: 'give' })}</g></g>`;
  s += tpBush(62, 714, 110);
  s += `<g data-tap="wow7" data-px="1040" data-py="520">${rct(940, 540, 240, 180, 'transparent', 0, 'none')}<g class="wow7b">${raider(TP_RAIDERS[0], 1000, -1, { arms: 'give' })}${raider(TP_RAIDERS[4], 1112, -1, { farHold: tpEmptySack() })}</g></g>`;
  s += tpBush(1150, 716, 104);
  // the robin, on top of the sacks
  s += tpRobin(404, 538, .8, false);
  return s + tpBorder('stones', tpSunAt(7));
}
function tapBeckon7(c) {
  c.once(c.el.querySelector('.king7'), 'beckoning7', 1600);
  c.pop(520, 420, 'Come in!', 32);
}
function tapWow7(c) {
  const k = c.el.querySelector('.wow7a, .wow7b');
  c.once(k, 'wowing7', 1000);
  c.pop(+c.el.dataset.px, +c.el.dataset.py - 20, '!', 44);
}

// Beside page 15: the deal, on Part One's balance, perfectly level: a sack
// of the king's grain in one pan, a spade and a hammer in the other.
function p5Vig7() {
  let s = vigSheet('A Fair Deal', 507, 30);
  const px = 300, py = 166, L = 160, hang = 150;
  const pan = (x, inner) => pth(`M${x} ${py + 6} L${x - 64} ${py + hang} M${x} ${py + 6} L${x + 64} ${py + hang}`, 'none', 1.4, SEPIA) +
    inner + pth(`M${x - 74} ${py + hang} Q${x} ${py + hang + 40} ${x + 74} ${py + hang}Z`, '#c9b48a', 1.8, SEPIA) + hatchFill(`M${x} ${py + hang} L${x + 74} ${py + hang} Q${x + 40} ${py + hang + 30} ${x} ${py + hang + 20}Z`, 'hatch', .5);
  // the grain: a sack of it
  const left = pan(px - L, g(`translate(${px - L},${py + hang - 2})`, grainSack(66, 78)));
  // the work: a spade and a hammer
  const sx = px + L - 22, hx = px + L + 26, by = py + hang - 2;
  const tools = ln(sx, by - 8, sx, by - 92, '#8a6038', 4) + ln(sx - 10, by - 92, sx + 10, by - 92, '#8a6038', 4) +
    pth(`M${sx - 13} ${by - 40} L${sx + 13} ${by - 40} L${sx + 11} ${by - 8} Q${sx} ${by + 2} ${sx - 11} ${by - 8}Z`, '#b8bec4', 1.6, SEPIA) +
    ln(hx, by - 4, hx + 10, by - 70, '#8a6038', 4) + pth(`M${hx - 8} ${by - 80} L${hx + 26} ${by - 74} L${hx + 24} ${by - 60} L${hx - 10} ${by - 66}Z`, '#9aa3a9', 1.6, SEPIA);
  const right = pan(px + L, tools);
  // the stand, the beam, level, and the pans hanging level from it
  s += pth(`M${px - 70} 454 L${px + 70} 454 L${px + 50} 432 L${px - 50} 432Z`, '#d9b47c', 1.8, SEPIA) + rct(px - 8, py, 16, 268, '#b0844f', 1.8, SEPIA) + hatchFill(`M${px} ${py} h8 v268 h-8Z`, 'hatch', .5);
  s += rct(px - L - 10, py - 6, L * 2 + 20, 12, '#8a6038', 1.8, SEPIA, { rx: 4 }) + circ(px - L, py, 5, '#6d777e', 1.2, SEPIA) + circ(px + L, py, 5, '#6d777e', 1.2, SEPIA);
  s += left + right + pth(`M${px - 12} ${py - 22} L${px} ${py - 2} L${px + 12} ${py - 22}Z`, '#6d777e', 1.4, SEPIA) + circ(px, py, 6, GOLD, 1.4, SEPIA);
  s += note(px - L, 420, 'food', 26, 'middle') + note(px + L, 420, 'work', 26, 'middle');
  return s;
}
