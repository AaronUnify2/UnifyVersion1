/* =====================================================================
   PAGE 17 · the king makes a deal: work, and you'll never go hungry
   First, for pages 17, 18, 22 and 26: the tapestry's people seen from NEAR.
   They are the same people, in the same clothes, as tpPerson draws, but with
   proper hands, faces that can change, and arms and legs that reach for a
   place in the picture, so that two hands can really meet.
   Everything here ends in V17.
   ===================================================================== */

// The same dyes with finer stitches: seen from near, the ordinary stitches
// would come out as thick as rope.
(function fineStitchesV17() {
  let d = '';
  for (const name of TP_DYES.concat('tawny')) for (const i of [0, 1]) for (const k of ['a', 'b', 'c'])
    d += `<pattern id="tf-${name}${i}${k}" href="#tp-${name}${i}${k}" patternTransform="rotate(${{ a: 32, b: -32, c: 90 }[k]}) scale(.5)"/>`;
  document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${d}</defs></svg>`);
})();
// A drawing that will be shown about twice its usual size: finer stitches
// and finer lines.
function nearV17(s, k = .6) { return fineLines(s.replace(/url\(#tp-/g, 'url(#tf-'), k); }

/* ---------- moving ---------- */

// The value at time t of something that changes: list is [time, value] pairs
// in order; a value is a number or a list of numbers. It eases from each to
// the next, and waits at the first and the last.
function keyV17(t, list) {
  if (t <= list[0][0]) return list[0][1];
  for (let i = 1; i < list.length; i++) if (t <= list[i][0]) {
    const [t0, a] = list[i - 1], [t1, b] = list[i], q = (t - t0) / (t1 - t0 || 1), e = q * q * (3 - 2 * q);
    return Array.isArray(a) ? a.map((v, j) => v + (b[j] - v) * e) : a + (b - a) * e;
  }
  return list[list.length - 1][1];
}
// The same, but it changes at once at each time: for faces, and for what a
// hand is holding.
function stepV17(t, list) { let v = list[0][1]; for (const [at, x] of list) if (t >= at) v = x; return v; }
// Something thrown from a to b between t0 and t1, h high.
function throwV17(t, t0, t1, a, b, h) {
  const q = Math.max(0, Math.min(1, (t - t0) / (t1 - t0)));
  return [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q - 4 * h * q * (1 - q)];
}
// Plays a little scene: frame(t) puts everything in its place for t
// milliseconds in, and the last frame is the picture it ends in. While one is
// playing, more taps do nothing. With reduced motion only the frame at
// "still" is shown for a moment, and then the end.
function playV17(c, ms, still, frame) {
  const svg = c.svg;
  if (svg.busyV17) return false;
  svg.busyV17 = true;
  const end = () => { frame(ms); svg.busyV17 = false; };
  if (reduceMotion.matches) { frame(still); setTimeout(() => { if (svg.isConnected) end(); }, 1500); return true; }
  const t0 = performance.now();
  const step = now => {
    if (!svg.isConnected) return;
    if (now - t0 >= ms) return end();
    frame(Math.max(0, now - t0));
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
  return true;
}
// Changes an element's drawing, its place, or how well it can be seen, but
// only if it is different from before.
function setV17(el, o) {
  if (o.html !== undefined && el._h !== o.html) { el.innerHTML = o.html; el._h = o.html; }
  if (o.at !== undefined && el._a !== o.at) { el.setAttribute('transform', o.at); el._a = o.at; }
  if (o.op !== undefined && el._o !== o.op) { el.setAttribute('opacity', o.op); el._o = o.op; }
}

/* ---------- hands ---------- */

// A hand, its palm at (0,0), pointing right, thumb at the top. About 24 long.
// open: held out; flat: palm up, to put something in; fist; point; grip: round a handle that
// runs up and down.
function handV17(shape, skin) {
  const L = (d, w = 2.2) => pth(d, 'none', w, TP.ink), S = (d) => pth(d, skin, 3.4, TP.ink);
  if (shape === 'flat') return S('M-11 -5 C-4 -7 2 -4 8 -2 C13 -2 17 -4 20 -6 C24 -7 25 -3 22 0 C17 5 8 8 0 7 C-6 7 -9 6 -11 5Z') + S('M-3 -3 C-1 -9 4 -13 8 -12 C11 -11 9 -7 6 -4Z') + L('M9 3 C13 2 17 0 20 -3');
  if (shape === 'fist' || shape === 'grip') return S('M-10 -6 C-5 -10 6 -11 9 -8 C13 -5 13 6 9 9 C4 11 -6 9 -10 6Z') + L('M2 -3 L10 -3 M2 2 L11 2 M2 6 L9 6.5') + S('M-5 -8 C0 -11 6 -9 5 -5 C3 -2 -2 -3 -5 -4Z');
  if (shape === 'point') return S('M6 -8 L24 -7 C28 -6 28 -2 24 -1.6 L8 -1Z') + S('M-10 -6 C-5 -10 5 -10 8 -7 C12 -3 11 7 7 9 C2 11 -6 9 -10 6Z') + L('M1 2 L10 2 M1 6 L8 6.5') + S('M-5 -6 C0 -9 7 -6 6 -3 C4 0 -2 -1 -5 -2Z');
  // open: fingers together, a little curved
  return S('M-10 -6 C-4 -9 3 -9 8 -8 C14 -9 20 -7 23 -4 C25 -1 23 2 21 3 C21 6 17 8 13 8 C6 10 -4 9 -10 6Z') + L('M9 -3.4 L21 -2 M9 1 L20 3 M8 5 L15 6') + S('M-4 -6 C-2 -12 3 -17 7 -15 C10 -13 7 -8 3 -3Z');
}

/* ---------- heads ---------- */

// An eye seen from the side or the front, its middle at (x, y). how: 'open', 'wide', 'shut' or
// 'happy'; look: [x, y], which way the pupil goes, -1 to 1.
function eyeV17(x, y, r, how, look = [0, 0], w = 1) {
  if (how === 'shut') return pth(`M${f(x - r * .24)} ${f(y)} Q${f(x)} ${f(y + r * .16)} ${f(x + r * .24)} ${f(y)}`, 'none', 3.4, TP.ink);
  if (how === 'happy') return pth(`M${f(x - r * .24)} ${f(y + r * .06)} Q${f(x)} ${f(y - r * .24)} ${f(x + r * .24)} ${f(y + r * .06)}`, 'none', 3.6, TP.ink);
  const R = r * (how === 'wide' ? .29 : .225);
  return ell(x, y, R * w, R * 1.08, TP.snow[0], 2.4, TP.ink) + circ(x + look[0] * R * .42, y + look[1] * R * .42, r * .125, TP.ink, 0, 'none') + circ(x + look[0] * R * .42 + r * .04, y + look[1] * R * .42 - r * .045, r * .035, '#fff', 0, 'none');
}
// A head from the side, facing right, drawn by tpHead, with an eye and a
// mouth of its own. o: eyes, look, mouth, brow ('up' | 'down' | 'sad'),
// blush (pink ears and cheeks, 0 to 1), bare (leave off the crown).
function sideHeadV17(sp, cx, cy, r, o) {
  const plain = Object.assign({}, sp, { crown: null });
  let s = tpHead(plain, cx, cy, r, {});
  s = s.replace(circ(cx + r * .5, cy - r * .12, r * .13, TP.ink, 0, 'none'), '').replace(ln(cx + r * .54, cy + r * .48, cx + r * .8, cy + r * .46, TP.ink, 2.6), '');
  if (o.blush) s += pth(`M${f(cx - r * .2)} ${f(cy - r * .1)} C${f(cx - r * .48)} ${f(cy - r * .14)} ${f(cx - r * .48)} ${f(cy + r * .32)} ${f(cx - r * .2)} ${f(cy + r * .3)}Z`, '#ee7f6c', 2.4, TP.ink, { opacity: f(o.blush) }) + circ(cx + r * .3, cy + r * .24, r * .17, '#ee7f6c', 0, 'none', { opacity: f(o.blush * .75) });
  s += eyeV17(cx + r * .5, cy - r * .14, r, o.eyes || 'open', o.look || [.5, 0], .85);
  const b = o.brow || 'flat', bh = { up: -.16, sad: -.08, down: .04, flat: 0 }[b], tilt = { up: 0, sad: -.1, down: .12, flat: 0 }[b];
  s += pth(`M${f(cx + r * .2)} ${f(cy - r * (.46 - bh - -tilt * -1))} Q${f(cx + r * .46)} ${f(cy - r * (.6 - bh))} ${f(cx + r * .76)} ${f(cy - r * (.46 - bh + tilt * -1))}`, 'none', 3.4, sp.hair === 'madder1' ? TP.madder[0] : TP.ink);
  if (sp.beard && o.mouth !== 'grin' && o.mouth !== 'o') s += ell(cx + r * .7, cy + r * .48, r * .25, r * .15, sp.skin, 0, 'none');
  return s + sideMouthV17(cx, cy, r, o.mouth || 'line', sp.skin);
}
function sideMouthV17(cx, cy, r, m, skin) {
  const X = a => f(cx + r * a), Y = a => f(cy + r * a);
  if (m === 'grin') return pth(`M${X(.38)} ${Y(.36)} Q${X(.66)} ${Y(.48)} ${X(.94)} ${Y(.34)} Q${X(.84)} ${Y(.78)} ${X(.6)} ${Y(.72)} Q${X(.42)} ${Y(.64)} ${X(.38)} ${Y(.36)}Z`, '#8c2f2a', 2.8, TP.ink) + pth(`M${X(.44)} ${Y(.4)} Q${X(.66)} ${Y(.5)} ${X(.9)} ${Y(.38)} L${X(.87)} ${Y(.5)} Q${X(.66)} ${Y(.58)} ${X(.47)} ${Y(.5)}Z`, TP.snow[0], 0, 'none');
  if (m === 'o') return ell(cx + r * .74, cy + r * .5, r * .13, r * .18, '#8c2f2a', 2.8, TP.ink);
  if (m === 'ow') return pth(`M${X(.46)} ${Y(.62)} Q${X(.7)} ${Y(.2)} ${X(.94)} ${Y(.52)} Q${X(.72)} ${Y(.66)} ${X(.46)} ${Y(.62)}Z`, '#8c2f2a', 2.8, TP.ink);
  if (m === 'sad') return pth(`M${X(.48)} ${Y(.58)} Q${X(.68)} ${Y(.38)} ${X(.88)} ${Y(.54)}`, 'none', 3.4, TP.ink);
  if (m === 'smile') return pth(`M${X(.42)} ${Y(.38)} Q${X(.66)} ${Y(.66)} ${X(.92)} ${Y(.4)}`, 'none', 3.4, TP.ink);
  return pth(`M${X(.54)} ${Y(.48)} L${X(.86)} ${Y(.45)}`, 'none', 3.4, TP.ink);
}
// The king's crown, or nobody's: what tpHead adds for it, on its own.
function crownV17(sp, cx, cy, r) {
  if (!sp.crown) return '';
  const bare = tpHead(Object.assign({}, sp, { crown: null }), cx, cy, r, {});
  return tpHead(sp, cx, cy, r, {}).slice(bare.length);
}
// The same head from the front.
function frontHeadV17(sp, cx, cy, r, o) {
  const X = a => f(cx + r * a), Y = a => f(cy + r * a), P = (list) => 'M' + list.map(([a, b]) => `${X(a)} ${Y(b)}`).join(' L') + 'Z';
  let s = '';
  if (sp.hairStyle === 'shaggy') s += tpShape(P([[-.9, -.7], [-1.42, -.4], [-1.1, -.14], [-1.5, .26], [-1.08, .36], [-1.3, .9], [-.7, .7], [.7, .7], [1.3, .9], [1.08, .36], [1.5, .26], [1.1, -.14], [1.42, -.4], [.9, -.7]]), sp.hair, 'b', 3);
  for (const m of [-1, 1]) s += ell(cx + m * r * .98, cy + r * .12, r * .17, r * .25, sp.skin, 2.6, TP.ink) + (o.blush ? ell(cx + m * r * .98, cy + r * .12, r * .17, r * .25, '#ee7f6c', 2.6, TP.ink, { opacity: f(o.blush) }) : '');
  s += circ(cx, cy, r, sp.skin, 3.4, TP.ink);
  if (o.blush) for (const m of [-1, 1]) s += circ(cx + m * r * .6, cy + r * .3, r * .17, '#ee7f6c', 0, 'none', { opacity: f(o.blush * .75) });
  const hair = `M${X(-1.03)} ${Y(.04)} C${X(-1.2)} ${Y(-1.36)} ${X(1.2)} ${Y(-1.36)} ${X(1.03)} ${Y(.04)} C${X(.86)} ${Y(-.5)} `;
  s += tpShape(hair + (sp.hairStyle === 'shaggy' ? `${X(.7)} ${Y(-.5)} ${X(.62)} ${Y(-.36)} L${X(.46)} ${Y(-.66)} L${X(.22)} ${Y(-.36)} L${X(.02)} ${Y(-.68)} L${X(-.24)} ${Y(-.38)} L${X(-.44)} ${Y(-.66)} L${X(-.64)} ${Y(-.34)} C${X(-.7)} ${Y(-.5)} ${X(-.86)} ${Y(-.5)} ` : `${X(.3)} ${Y(-.66)} ${X(0)} ${Y(-.62)} C${X(-.3)} ${Y(-.66)} ${X(-.86)} ${Y(-.5)} `) + `${X(-1.03)} ${Y(.04)}Z`, sp.hair, 'b', 3);
  if (sp.beard === 'square') s += tpShape(`M${X(-1)} ${Y(.06)} L${X(-.82)} ${Y(1.34)} L${X(.82)} ${Y(1.34)} L${X(1)} ${Y(.06)} Q${X(.72)} ${Y(.44)} ${X(0)} ${Y(.36)} Q${X(-.72)} ${Y(.44)} ${X(-1)} ${Y(.06)}Z`, sp.hair, 'c', 3);
  else if (sp.beard) s += tpShape(`M${X(-1)} ${Y(.06)} C${X(-.96)} ${Y(1.5)} ${X(.96)} ${Y(1.5)} ${X(1)} ${Y(.06)} Q${X(.66)} ${Y(.46)} ${X(0)} ${Y(.38)} Q${X(-.66)} ${Y(.46)} ${X(-1)} ${Y(.06)}Z`, sp.hair, 'c', 3);
  const b = o.brow || 'flat', up = b === 'up' ? .16 : b === 'sad' ? .08 : 0, t = b === 'sad' ? .12 : b === 'down' ? -.1 : 0;
  for (const m of [-1, 1]) s += eyeV17(cx + m * r * .38, cy - r * .1, r, o.eyes || 'open', o.look || [0, 0]) + pth(`M${X(m * .16)} ${Y(-.42 - up - t)} Q${X(m * .4)} ${Y(-.54 - up)} ${X(m * .66)} ${Y(-.42 - up + t)}`, 'none', 3.4, sp.hair === 'madder1' ? TP.madder[0] : TP.ink);
  s += pth(`M${X(-.14)} ${Y(.16)} Q${X(0)} ${Y(.4)} ${X(.14)} ${Y(.16)}`, sp.skin, 2.8, TP.ink);
  const m = o.mouth || 'line', lip = sp.beard ? ell(cx, cy + r * .66, r * .36, r * .15, sp.skin, 0, 'none') : '';
  if (m === 'grin') s += pth(`M${X(-.42)} ${Y(.5)} Q${X(0)} ${Y(.62)} ${X(.42)} ${Y(.5)} Q${X(.3)} ${Y(.98)} ${X(0)} ${Y(.98)} Q${X(-.3)} ${Y(.98)} ${X(-.42)} ${Y(.5)}Z`, '#8c2f2a', 2.8, TP.ink) + pth(`M${X(-.34)} ${Y(.54)} Q${X(0)} ${Y(.64)} ${X(.34)} ${Y(.54)} L${X(.3)} ${Y(.68)} Q${X(0)} ${Y(.76)} ${X(-.3)} ${Y(.68)}Z`, TP.snow[0], 0, 'none');
  else if (m === 'o') s += ell(cx, cy + r * .68, r * .15, r * .19, '#8c2f2a', 2.8, TP.ink);
  else if (m === 'sad' || m === 'ow') s += lip + pth(`M${X(-.26)} ${Y(.74)} Q${X(0)} ${Y(.5)} ${X(.26)} ${Y(.74)}`, 'none', 3.4, TP.ink);
  else if (m === 'smile') s += lip + pth(`M${X(-.3)} ${Y(.58)} Q${X(0)} ${Y(.86)} ${X(.3)} ${Y(.58)}`, 'none', 3.4, TP.ink);
  else s += lip + pth(`M${X(-.22)} ${Y(.66)} L${X(.22)} ${Y(.66)}`, 'none', 3.4, TP.ink);
  if (sp.cap) s += tpShape(`M${X(-1.02)} ${Y(-.42)} C${X(-.9)} ${Y(-1.5)} ${X(.9)} ${Y(-1.5)} ${X(1.02)} ${Y(-.42)} Q${X(0)} ${Y(-.68)} ${X(-1.02)} ${Y(-.42)}Z`, sp.cap, 'c', 3);
  if (sp.kerchief) s += tpShape(`M${X(-1.1)} ${Y(.5)} C${X(-1.36)} ${Y(-1.56)} ${X(1.36)} ${Y(-1.56)} ${X(1.1)} ${Y(.5)} C${X(.96)} ${Y(-.5)} ${X(.5)} ${Y(-.62)} ${X(0)} ${Y(-.62)} C${X(-.5)} ${Y(-.62)} ${X(-.96)} ${Y(-.5)} ${X(-1.1)} ${Y(.5)}Z`, sp.kerchief, 'c', 3);
  return s;
}
function frontCrownV17(sp, cx, cy, r) {
  if (sp.crown !== 'towers') return '';
  let s = tpShape(`M${f(cx - r * .94)} ${f(cy - r * .54)} L${f(cx - r * .92)} ${f(cy - r * .96)} L${f(cx + r * .92)} ${f(cy - r * .96)} L${f(cx + r * .94)} ${f(cy - r * .54)}Z`, 'snow1', 'c', 3);
  for (const px of [-.66, 0, .66]) {
    const x = cx + r * px, y = cy - r * .94, w = r * .21, h = r * .5, n = r * .07;
    s += tpShape(`M${f(x - w)} ${f(y)} L${f(x - w)} ${f(y - h)} L${f(x - n)} ${f(y - h)} L${f(x - n)} ${f(y - h + 3)} L${f(x + n)} ${f(y - h + 3)} L${f(x + n)} ${f(y - h)} L${f(x + w)} ${f(y - h)} L${f(x + w)} ${f(y)}Z`, 'snow1', 'c', 2.4);
  }
  return s;
}

/* ---------- a whole person ---------- */

// Two bones from a to b, each len long: where the elbow or the knee goes.
// bend: 1 or -1, which side it sticks out. If b is too far it just straightens.
function jointV17(a, b, len, bend) {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, h = Math.sqrt(Math.max(0, len * len - d * d / 4));
  return [a[0] + dx / 2 - dy / d * h * bend, a[1] + dy / 2 + dx / d * h * bend];
}
// The parts of a person. P, how they are at this moment:
//   x, y, k, face (1 right, -1 left): where the feet are, how big, which way
//   lean: degrees forward from the hips; drop: how far the hips come down;
//   up: how far off the ground; tilt: the whole of him turned, about his nose
//   feet: [[x, y, turn], [x, y, turn]] in their own measure, from (x, y); or
//   walk: how far through a stride, 1 for a whole one
//   near, far: { at: [x, y] in the PICTURE, hand, turn, item, over, bend }
//     or left out, for an arm hanging down; item is drawn under the hand, over on top
//   head: degrees it tips; turn: 1 looks the way he faces, 0 at us, -1 behind
//   eyes, look, mouth, brow, blush; crown: [x, y, turn] to knock it off its
//   place; extra: drawn on the body, over the clothes
function partsV17(sp, P) {
  const H = sp.H, u = H / 190, r = H * .11, cx = r * .12, cy = -H + r, sy = -H + r * 2 + 3, wy = -H * .5, hy = -H * .27;
  const k = P.k || 2, face = P.face || 1, lean = P.lean || 0, drop = P.drop || 0, tk = sp.thin ? .84 : 1, out = {};
  out.place = `translate(${f(P.x)},${f(P.y - (P.up || 0))}) scale(${Math.round(face * k * 1000) / 1000},${Math.round(k * 1000) / 1000})${P.tilt ? ` rotate(${f(P.tilt)} ${f(r * 1.36)} ${f(cy + r * .2)})` : ''}`;
  out.upper = `translate(0,${f(drop)}) rotate(${f(lean)} 2 ${f(hy)})`;
  // from a place in the picture to a place on this body
  const a = -lean * Math.PI / 180, loc = ([X, Y]) => {
    const lx = (X - P.x) / (face * k) - 2, ly = (Y - P.y + (P.up || 0)) / k - drop - hy;
    return [2 + lx * Math.cos(a) - ly * Math.sin(a), hy + lx * Math.sin(a) + ly * Math.cos(a)];
  };
  // an arm, and the hand at the end of it
  const sleeve = sp.thin ? 11 : 12.5, skinArm = sp.sleeves === 'rolled';
  const arm = (A, far) => {
    const S = far ? [-1, sy + 11] : [3, sy + 12];
    A = A || { rest: far ? [-4, sy + 84 * u] : [12, sy + 84 * u], hand: 'fist' };
    const T = A.rest || loc(A.at), E = jointV17(S, T, 41 * u, A.bend || 1);
    const turn = A.turn !== undefined ? A.turn - lean : Math.atan2(T[1] - E[1], T[0] - E[0]) * 180 / Math.PI, q = turn * Math.PI / 180;
    const W = [T[0] - Math.cos(q) * 9 * u, T[1] - Math.sin(q) * 9 * u];
    let s = A.item ? g(`translate(${f(T[0])},${f(T[1])})`, A.item) : '';
    s += tpLimb(`M${f(S[0])} ${f(S[1])} L${f(E[0])} ${f(E[1])}`, sleeve, sp.tunic);
    if (skinArm) s += tpLimb(`M${f(E[0])} ${f(E[1])} L${f(W[0])} ${f(W[1])}`, 9, 'oat').replace(`stroke="${TP.oat[0]}"`, `stroke="${sp.skin}"`) + tpLimb(`M${f(E[0] - 1)} ${f(E[1])} L${f(E[0] + 1)} ${f(E[1])}`, sleeve, sp.tunic);
    else s += tpLimb(`M${f(E[0])} ${f(E[1])} L${f(W[0])} ${f(W[1])}`, sleeve - 1, sp.tunic);
    return s + g(`translate(${f(T[0])},${f(T[1])}) rotate(${f(turn)}) scale(${f(u)})`, handV17(A.hand || 'open', sp.skin)) + (A.over ? g(`translate(${f(T[0])},${f(T[1])})`, A.over) : '');
  };
  // legs: two feet, and the knees wherever they must be
  let F = P.feet || [[-15, 0, 0], [13, 0, 0]];
  if (P.walk !== undefined) F = [.5, 0].map(o => { const w = (P.walk + o) * Math.PI * 2; return [2 - Math.cos(w) * 27, -Math.max(0, Math.sin(w)) * 15, Math.max(0, Math.sin(w)) * 16 * (Math.cos(w) > 0 ? 1 : -1)]; });
  let legs = '';
  F.forEach(([fx, fy, ft = 0], i) => {
    const hip = [i ? 8 : -5, hy - 6 + drop], an = [fx, fy - 9], kn = jointV17(hip, an, 26 * u, -1);
    legs += tpLimb(`M${f(hip[0])} ${f(hip[1])} L${f(kn[0])} ${f(kn[1])} L${f(an[0])} ${f(an[1])}`, sp.thin ? 11 : 13, sp.hose) +
      g(`translate(${f(fx)},${f(fy)}) rotate(${f(ft)} 0 -6)`, tpShape('M-9 -14 C-4 -17 4 -17 8 -13 C14 -11 22 -9 22 -3 C22 0 20 1 17 1 L-9 1 C-12 -3 -12 -10 -9 -14Z', 'walnut', 'c', 3.2));
  });
  // the clothes
  const X = v => f(v * tk), hemY = sp.gown ? -H * .05 : hy, G = v => f(v * tk * (sp.gown ? 1.24 : 1));
  let s = '', hem = `L${G(33)} ${f(hemY)}`, back = '';
  if (sp.ragged) for (let i = 1, n = 8; i < n; i++) back = ` L${X(-29 + i * 62 / n)} ${f(hy + (i % 2 ? 7 : -2))}` + back;
  s += tpShape(`M${X(-13)} ${f(sy)} Q${X(-22)} ${f(wy)} ${G(-29)} ${f(hemY)} ${sp.ragged ? back.split(' L').filter(Boolean).reverse().map(p => 'L' + p).join(' ') + ' ' : ''}${hem} Q${X(23)} ${f(wy)} ${X(17)} ${f(sy)} Q2 ${f(sy - 7)} ${X(-13)} ${f(sy)}Z`, sp.tunic, sp.k || 'a', 3.6);
  if (sp.trim) s += tpShape(`M${G(-28)} ${f(hemY - 10)} L${G(32)} ${f(hemY - 10)} L${G(33)} ${f(hemY)} L${G(-29)} ${f(hemY)}Z`, sp.trim, 'c', 2.6);
  s += tpShape(`M${X(-20.5)} ${f(wy - 5)} L${X(21.5)} ${f(wy - 5)} L${X(22.5)} ${f(wy + 5)} L${X(-21.5)} ${f(wy + 5)}Z`, sp.ragged ? 'oat1' : 'walnut', 'c', 2.6);
  if (!sp.ragged) s += pth(`M${X(9)} ${f(wy - 6)} h9 v12 h-9Z`, tpFill('weld', 'c'), 2.4, TP.ink);
  if (sp.apron) s += tpShape(`M${X(4)} ${f(sy + 12)} L${X(19)} ${f(sy + 12)} Q${X(26)} ${f(wy)} ${X(35)} ${f(hy + 8)} L${X(0)} ${f(hy + 8)} Q${X(2)} ${f(wy)} ${X(4)} ${f(sy + 12)}Z`, sp.apron, 'c', 2.6);
  s += pth(`M${f(cx - r * .34)} ${f(cy + r * .6)} L${f(cx - r * .36)} ${f(sy + 5)} L${f(cx + r * .36)} ${f(sy + 5)} L${f(cx + r * .3)} ${f(cy + r * .6)}Z`, sp.skin, 2.6, TP.ink);
  if (sp.fur) {
    // the shaggy cape: two rows of ragged locks
    const row = (y0, x0, x1, n, drp) => { let d = ''; for (let i = 0; i <= n; i++) { const t = i / n; d += ` L${f(x0 + (x1 - x0) * t + (i % 2 ? 2 : 0))} ${f(y0 + t * drp + (i % 2 ? 11 : 0))}`; } return d; };
    s += tpShape(`M12 ${f(sy - 4)} C24 ${f(sy - 1)} 29 ${f(sy + 8)} 28 ${f(sy + 24)}${row(sy + 34, 27, -36, 11, 20)} C-42 ${f(sy + 34)} -34 ${f(sy + 6)} -13 ${f(sy - 5)} Q0 ${f(sy + 3)} 12 ${f(sy - 4)}Z`, sp.fur, 'b', 3.2);
    s += tpLine(('M' + row(sy + 17, 27, -30, 9, 8).slice(2)), 2.2);
    for (const [x, y] of [[-20, 8], [-4, 4], [14, 6], [-27, 34], [-12, 30], [6, 27], [20, 24]]) s += pth(`M${x} ${f(sy + y)} l3 7`, 'none', 2.2, TP.inkLight);
  }
  out.body = nearV17(s + (P.extra || ''));
  out.legs = nearV17(legs);
  out.far = nearV17(arm(P.far, true));
  out.near = nearV17(arm(P.near, false));
  // the head
  const turn = P.turn === undefined ? 1 : P.turn, front = Math.abs(turn) < .5, o = { eyes: P.eyes, look: P.look, mouth: P.mouth, brow: P.brow, blush: P.blush };
  const [crx, cry, crt] = P.crown || [0, 0, 0];
  out.head = nearV17((front ? frontHeadV17 : sideHeadV17)(sp, cx, cy, r, o) + (sp.crown ? g(`translate(${f(crx)},${f(cry)}) rotate(${f(crt)} ${f(cx)} ${f(cy - r)})`, (front ? frontCrownV17 : crownV17)(sp, cx, cy, r)) : ''));
  const sx = front ? 1 - Math.abs(turn) * .3 : Math.sign(turn) * (.62 + .38 * (Math.abs(turn) - .5) * 2);
  out.headAt = `rotate(${f(P.head || 0)} ${f(cx)} ${f(sy)}) translate(${f(cx)},0) scale(${Math.round(sx * 1000) / 1000},1) translate(${f(-cx)},0)`;
  return out;
}
// A person, ready to be moved: posed first as P.
function manV17(id, sp, P) {
  const p = partsV17(sp, P);
  return `<g class="man-${id}" transform="${p.place}"><g>${p.legs}</g><g transform="${p.upper}"><g>${p.far}</g><g>${p.body}</g><g transform="${p.headAt}">${p.head}</g><g>${p.near}</g></g></g>`;
}
// Moves that person to a new pose.
function moveV17(svg, id, sp, P) {
  const el = svg.querySelector('.man-' + id), p = partsV17(sp, P), [legs, up] = el.children, [far, body, head, near] = up.children;
  setV17(el, { at: p.place }); setV17(legs, { html: p.legs }); setV17(up, { at: p.upper });
  setV17(far, { html: p.far }); setV17(body, { html: p.body }); setV17(head, { html: p.head, at: p.headAt }); setV17(near, { html: p.near });
}

/* ---------- things on this page ---------- */

// Big dressed stones, filling a box, for a wall that is close by.
function wallV17(x0, x1, top, gy, z = 1.9) {
  return g(`scale(${z})`, nearV17(tpStones(x0 / z, x1 / z, top / z, gy / z, 30), .8));
}
// A mouse from inside a fur, sitting up. Foot at (0,0), facing right.
function mouseV17() {
  return pth('M-16 -4 C-34 2 -40 -14 -50 -8', 'none', 6, TP.ink) + pth('M-16 -4 C-34 2 -40 -14 -50 -8', 'none', 2.6, '#d98f86') +
    tpShape('M-20 0 C-26 -24 -8 -34 4 -32 C20 -30 20 -8 14 0Z', 'slate1', 'b', 3) + tpShape('M0 -24 C0 -40 20 -44 34 -30 C36 -26 30 -20 20 -18 C10 -16 0 -16 0 -24Z', 'slate1', 'c', 3) +
    circ(4, -40, 9, TP.slate[1], 3, TP.ink) + circ(4, -40, 4.4, '#e7a9a0', 0, 'none') + circ(34, -28, 3, '#b5564c', 1.6, TP.ink) + circ(20, -31, 2.8, TP.ink, 0, 'none') +
    circ(20, -14, 4.4, '#e7a9a0', 2, TP.ink) + pth('M30 -24 l12 2 M30 -26 l12 -4', 'none', 1.5, TP.ink);
}
// A black cauldron of soup over a little fire. Foot at (0,0), 170 high.
function soupV17() {
  let s = tpShape('M-52 0 C-46 -22 -34 -16 -28 -40 C-18 -18 -8 -26 2 -46 C10 -22 24 -24 30 -40 C34 -16 48 -22 52 0Z', 'madder', 'c', 3.4) + tpShape('M-30 0 C-26 -14 -14 -12 -8 -26 C0 -10 12 -14 18 -22 C22 -8 28 -10 30 0Z', 'weld', 'a', 2.6);
  s += tpLimb('M-62 2 L62 -6 M-60 -6 L60 2', 9, 'walnut');
  for (const x of [-54, 54]) s += tpLimb(`M${x} -34 L${x * 1.16} 0`, 6, 'slate');
  s += tpShape('M-76 -132 C-96 -70 -72 -28 0 -26 C72 -28 96 -70 76 -132Z', 'slate', 'b', 4) + ell(0, -132, 80, 17, TP.slate[1], 4, TP.ink) + ell(0, -131, 68, 11.5, TP.weld[0], 3, TP.ink);
  for (const [x, y, c] of [[-38, -131, 'madder'], [-10, -126, 'sage'], [18, -134, 'madder'], [42, -129, 'sage']]) s += ell(x, y, 8, 4, TP[c][1], 2, TP.ink);
  return nearV17(s, .9);
}
// The lion looking out through a window in the gate tower: all there is room
// for is one eye. open: 0 shut to 1 wide; look: [x, y].
function lionEyeV17(open, look) {
  const h = 30 * open;
  let s = rct(-60, -76, 120, 152, tpFill('weld1', 'c'), 0, 'none');
  s += tpShape('M-62 -80 L62 -80 L62 -50 L44 -34 L30 -56 L12 -36 L-6 -58 L-24 -38 L-42 -58 L-62 -40Z', 'tawny', 'b', 3.4) + tpShape('M-62 80 L-62 46 L-44 62 L-34 40 L-20 70 L-30 82Z', 'tawny', 'a', 3.4);
  s += pth('M-46 -10 Q-4 -40 46 -14', 'none', 10, TP.walnut[0]);
  if (open < .12) s += tpLine('M-42 16 Q0 38 42 14', 5.4) + pth('M-22 27 l-5 10 M0 30 l0 11 M22 26 l5 10', 'none', 3, TP.ink);
  else s += `<clipPath id="lidV17"><path d="M-44 16 Q0 ${f(16 - h * 1.5)} 44 14 Q0 ${f(16 + h * 1.1)} -44 16Z"/></clipPath><g clip-path="url(#lidV17)">${rct(-50, -40, 100, 100, TP.snow[0], 0, 'none')}${circ(look[0] * 14, 10 + look[1] * 7, 25, TP.weld[0], 3.4, TP.ink)}${ell(look[0] * 14, 10 + look[1] * 7, 9, 15, TP.ink, 0, 'none')}${circ(look[0] * 14 + 7, 2 + look[1] * 7, 5, '#fff', 0, 'none')}</g>` + tpLine(`M-44 16 Q0 ${f(16 - h * 1.5)} 44 14 Q0 ${f(16 + h * 1.1)} -44 16`, 4.6);
  return s;
}

/* ---------- the picture ---------- */

// The place where the two hands meet, and where the smell of bread goes: from
// the loaves, out through the gate, over the king, to every nose.
const HANDS_V17 = [592, 452];
const SMELL_V17 = [[936, 392], [940, 340], [916, 250], [838, 176], [704, 176], [596, 236], [503, 331], [418, 240], [334, 345], [292, 430], [226, 440], [196, 360], [152, 377]];
// The four who get lifted: who, where they stand, how far along the smell
// their noses are (0 at the bread), and where they sit down at the table.
const CREW_V17 = {
  tall: { sp: TP_RAIDERS[2], x: 262, y: 733, k: 2.2, q: .735, seat: 848, go: 3050 },
  grey: { sp: TP_RAIDERS[4], x: 88, y: 731, k: 2.15, q: 1, seat: 1086, go: 3550 },
  small: { sp: TP_RAIDERS[3], x: 176, y: 739, k: 2, q: .895, seat: 778, go: 3300 },
  big: { sp: TP_RAIDERS[0], x: 430, y: 737, k: 2.35, q: .545, seat: 984, go: 2800 }
};
// How each of them stands, waiting.
const WAIT_V17 = {
  tall: { eyes: 'wide', mouth: 'o', brow: 'up', look: [.7, .5], lean: 5, near: { rest: [22, -92], hand: 'fist' } },
  grey: { eyes: 'open', mouth: 'smile', look: [.7, .3], lean: 7 },
  small: { eyes: 'wide', mouth: 'grin', brow: 'up', look: [.7, -.3], lean: 4, near: { rest: [26, -84], hand: 'fist' }, far: { rest: [30, -80], hand: 'fist' } },
  big: { eyes: 'wide', mouth: 'smile', brow: 'up', look: [.7, .6], lean: 7 }
};
const poseV17 = (who, more) => Object.assign({ x: CREW_V17[who].x, y: CREW_V17[who].y, k: CREW_V17[who].k }, WAIT_V17[who], more);
const KING_V17 = { x: 770, y: 735, k: 2.02, face: -1, lean: 7, mouth: 'smile', look: [.7, .1], brow: 'up' };
const COOK_V17 = { x: 1122, y: 737, k: 2.08, face: -1, lean: 33, eyes: 'happy', mouth: 'smile', head: -6, feet: [[-22, 0, 0], [16, 0, 0]], far: { at: [1040, 560], hand: 'fist' } };
const spoonV17 = () => nearV17(tpLimb('M0 34 L0 -22', 5, 'walnut1') + tpShape('M-9 42 C-11 28 11 28 9 42 C8 56 -8 56 -9 42Z', 'walnut1', 'c', 3), .7);
const loafV17 = (w = 40) => nearV17(tpLoaf(w), .8);

function pDealV17() {
  const gy = 612, ax = 916, ar = 214, spring = 366;
  let s = tpGround() + tpCloud(150, 118, 170, 'snow') + tpCloud(440, 104, 130, 'snow');
  // the tip of the lion's tail, over the top of the wall
  s += `<g class="tailV17">${nearV17(tpLimb('M236 300 C232 240 246 190 272 158', 15, 'weld1') + tpLionTuft(270, 162, 30, .9), .9)}</g>`;
  // the wall, close by, and one enormous paw hung over the top of it
  s += wallV17(0, 560, 236, gy);
  let edge = '';
  for (let x = 0; x < 560; x += 112) { s += g('', wallV17(x, x + 70, 196, 238)); edge += `${x ? 'L' : 'M'}${x} 236 L${x} 196 L${x + 70} 196 L${x + 70} 236 `; }
  s += tpLine(edge + 'L560 236', 4.4);
  s += nearV17(tpShape('M342 240 C336 176 366 150 420 150 C474 150 504 176 498 240 C500 284 456 292 448 270 C444 292 396 292 392 270 C384 292 340 284 342 240Z', 'weld1', 'b', 5) + tpLine('M392 270 C388 254 388 238 393 222 M448 270 C452 254 452 238 447 222', 4.4) + pth('M360 276 l-3 15 l14 -7Z M414 284 l6 15 l8 -14Z M470 278 l14 8 l-2 -16Z', TP.snow[0], 3, TP.ink) + pth('M366 190 q12 -12 26 -12 M404 176 h30', 'none', 3, TP.walnut[1]), .9);
  // through the gate: the village, the oven, and the table laid for dinner
  const arch = `M${ax - ar} ${gy + 20} L${ax - ar} ${spring} A${ar} ${ar} 0 0 1 ${ax + ar} ${spring} L${ax + ar} ${gy + 20}Z`;
  s += `<clipPath id="archV17"><path d="${arch}"/></clipPath><g clip-path="url(#archV17)">${tpGround()}`;
  s += tpHills([[640, 342], [780, 306], [920, 332], [1060, 300], [1200, 326]], 'sage', 'b', 0, 171) + tpCottage(1068, 352, { k: .72, smoke: true }) + tpCottage(806, 354, { k: .7, smoke: true, flip: true });
  s += pth('M640 372 H1200 V760 H640Z', tpFill('sage1', 'a'), 0, 'none') + tpLine('M640 372 H1200', 3.4);
  s += g('translate(936,446) scale(1.6)', tpOven(0, 0));
  // (the four of them, when they are sitting at the table)
  s += `<g class="satV17" opacity="0">${Object.keys(CREW_V17).map(w => manV17('sat' + w, CREW_V17[w].sp, seatV17(w, 0))).join('')}</g>`;
  let cloth = 'M736 430 L1106 430 L1106 452';
  for (let x = 1106 - 23.1, n = 0; x > 740; x -= 23.1, n++) cloth += ` L${f(x)} ${n % 2 ? 452 : 466}`;
  s += nearV17(tpShape('M736 430 L1106 430 L1106 548 L736 548Z', 'lime', 'c', 4) + tpShape(cloth + ' L736 452Z', 'woad', 'a', 3.4), .9);
  s += `<g class="breadV17">${[[820, 1], [912, 1.1], [1012, 1]].map(([x, k]) => tpAt(x, 433, loafV17(52), 1, k)).join('')}</g></g>`;
  // the doors, not open very far yet
  for (const m of [-1, 1]) {
    const q = `M0 ${gy + 18} L0 ${spring} A${ar} ${ar} 0 0 1 ${ar} ${spring - ar} L${ar} ${gy + 18}Z`;
    s += `<g transform="translate(${ax + m * ar},0) scale(${-m},1)"><g class="doorV17" transform="scale(.5,1)">${nearV17(tpShape(q, 'walnut', 'c', 5) + tpLine(`M54 ${gy + 16} L54 ${spring - 138} M108 ${gy + 16} L108 ${spring - 184} M162 ${gy + 16} L162 ${spring - 206}`, 3) + tpLimb(`M2 ${gy - 60} L186 ${gy - 60} M2 400 L186 400`, 13, 'slate'), .9)}</g></g>`;
  }
  // the gate tower round them: the arch of cut stones, and the lion's window
  s += `<clipPath id="towerV17"><path d="M560 40 H1200 V${gy} H560Z ${arch}" clip-rule="evenodd"/></clipPath><g clip-path="url(#towerV17)">${wallV17(560, 1200, 40, gy)}</g>` + tpLine(`M560 40 L560 ${gy}`, 4.4);
  let ring = '';
  for (let i = 0; i < 13; i++) {
    const a0 = Math.PI * (1 + i / 13), a1 = Math.PI * (1 + (i + 1) / 13), p = (q, a) => `${f(ax + q * Math.cos(a))} ${f(spring + q * Math.sin(a))}`;
    ring += tpShape(`M${p(ar, a0)} L${p(ar + 46, a0)} L${p(ar + 46, a1)} L${p(ar, a1)}Z`, i === 6 ? 'weld1' : i % 2 ? 'oat' : 'oat1', 'c', 3.4);
  }
  s += nearV17(ring, .95) + tpLine(`M${ax - ar} ${gy} L${ax - ar} ${spring} A${ar} ${ar} 0 0 1 ${ax + ar} ${spring} L${ax + ar} ${gy}`, 4.6);
  s += `<clipPath id="windowV17"><path d="M-46 62 V-16 A46 46 0 0 1 46 -16 V62Z"/></clipPath><g transform="translate(624,196) scale(1.22)"><g clip-path="url(#windowV17)"><g class="lionV17">${lionEyeV17(0, [0, 0])}</g></g>${tpLine('M-46 62 V-16 A46 46 0 0 1 46 -16 V62', 5)}${nearV17(tpShape('M-60 62 H60 V80 H-60Z', 'oat', 'a', 4))}</g>`;
  // the grass and the path outside
  s += pth(`M0 ${gy} H${ax - ar} V${gy + 20} H${ax + ar} V${gy} H1200 V742 H0Z`, tpFill('sage1', 'a'), 0, 'none') + tpLine(`M0 ${gy} H${ax - ar} M${ax + ar} ${gy} H1200`, 3.8);
  s += pth(`M${ax - ar} ${gy} L${ax + ar} ${gy} L1160 742 L560 742Z`, tpFill('oat1', 'c'), 0, 'none') + tpLine(`M${ax - ar} ${gy} L560 742 M${ax + ar} ${gy} L1160 742`, 3);
  for (const [x, y] of [[40, 668], [150, 640], [330, 650], [520, 690], [1176, 690], [390, 640]]) s += pth(`M${x - 8} ${y - 13} L${x} ${y} L${x + 8} ${y - 13}`, 'none', 2.6, tpDarker(TP.sage[1], .35));
  // the smell of new bread, when it comes
  s += `<g class="smellV17" opacity="0">${[[19, TP.ink], [13, TP.weld[1]], [3, TP.weld[0]]].map(([w, c]) => pth(smooth(SMELL_V17), 'none', w, c, { pathLength: 1000, 'stroke-dasharray': '1000 1000', 'stroke-dashoffset': 1000 })).join('')}</g>`;
  // everybody, the big one last, so that his arm is in front
  const [hx, hy] = HANDS_V17;
  s += `<g data-tap="dealV17" data-px="600" data-py="400">${rct(330, 236, 760, 500, 'transparent', 0, 'none')}<g class="crewV17">`;
  for (const w of ['grey', 'tall', 'small']) s += manV17(w, CREW_V17[w].sp, poseV17(w));
  s += manV17('big', CREW_V17.big.sp, poseV17('big', { near: { at: [hx - 34, hy + 10], hand: 'open', turn: 4 } })) + '</g>';
  s += manV17('king', TP_KING2, Object.assign({}, KING_V17, { near: { at: [hx + 34, hy], hand: 'open', turn: 0 } }));
  // what falls out of the big one's furs
  s += `<g class="snowV17" opacity="0">${nearV17(tpShape('M-17 0 C-18 -24 18 -24 17 0 C18 20 -18 20 -17 0Z', 'snow', 'a', 3.4))}</g><g class="heapV17" opacity="0">${nearV17(tpShape('M-36 2 C-26 -14 -12 -10 -6 -18 C8 -22 12 -8 20 -10 C32 -8 34 0 38 2Z', 'snow', 'a', 3.4))}</g><g class="nutV17" opacity="0">${nearV17(tpNut(), .9)}</g><g class="mouseV17" opacity="0">${nearV17(mouseV17(), .9)}</g>`;
  // and the one who has found the soup already
  s += tpAt(962, 740, soupV17()) + `<g class="steamV17">${tpSteam(944, 598, 1.5) + tpSteam(984, 594, 1.3)}</g>`;
  s += manV17('cook', TP_RAIDERS[1], Object.assign({}, COOK_V17, { near: { at: [1000, 540], hand: 'grip', turn: -10, item: spoonV17() } })) + '</g>';
  s += tpRobin(150, 172, 1, false);
  return s + tpBorder('stones', tpSunAt(7));
}
// Sitting at the table: one of the four, t milliseconds into his dinner.
function seatV17(w, t) {
  const C = CREW_V17[w], n = Object.keys(CREW_V17).indexOf(w), q = Math.max(0, Math.sin(t / 170 + n * 1.7)), k = w === 'big' ? 1.44 : 1.3, y = w === 'small' ? 548 : 562;
  return { x: C.seat, y, k, face: n % 2 ? -1 : 1, lean: 6, head: q * 5, eyes: 'happy', mouth: q > .5 ? 'o' : 'smile', far: null,
    near: { rest: [34, -C.sp.H + 62 - q * 20], hand: 'fist', item: g('translate(4,6)', loafV17(30)) } };
}
function tapDealV17(c) {
  const svg = c.svg, $ = q => svg.querySelector('.' + q), inside = !!svg.inV17, [hx, hy] = HANDS_V17;
  const smell = $('smellV17'), line = smell.querySelector('path'), long = () => line.getTotalLength();
  const doors = svg.querySelectorAll('.doorV17'), all = Object.keys(CREW_V17);
  // where the big one's furs let go of things
  const fur = [372, 470];
  const nose = (sp, k) => [k * sp.H * .11 * 1.36, k * (sp.H - sp.H * .11 * 1.2)];
  const things = (t) => {
    const put = (cls, t0, t1, to, h, turn, gone) => { const p = throwV17(t, t0, t1, fur, to, h); setV17($(cls), { op: t > t0 && !(gone && t > gone) ? 1 : 0, at: `translate(${f(p[0])},${f(p[1])}) rotate(${f(turn * Math.min(1, Math.max(0, (t - t0) / (t1 - t0))))})` }); };
    put('mouseV17', 620, 1180, [470, 728], 130, 360);
    put('nutV17', 900, 1500, [536, 718], 170, 560);
    put('snowV17', 1180, 1760, [300, 726], 150, 200, 1760);
    setV17($('heapV17'), { op: t > 1760 ? 1 : 0, at: 'translate(300,733)' });
  };
  if (!inside) {
    // they shake on it; then the smell of bread comes for them
    const played = playV17(c, 5900, 1300, t => {
      const shaking = t > 320 && t < 2000, w = (t - 320) / 280 * Math.PI * 2, amp = shaking ? 52 * Math.min(1, (t - 320) / 300) : 0;
      const dy = -Math.sin(w) * amp, met = keyV17(t, [[0, 0], [300, 1], [2050, 1], [2450, 0]]), jolt = shaking ? Math.abs(Math.sin(w / 2)) : 0;
      const at = [hx, hy + dy];
      const mix = (a, b) => [a[0] + (b[0] - a[0]) * met, a[1] + (b[1] - a[1]) * met];
      const fly = (t0) => keyV17(t, [[t0, 0], [t0 + 1700, 1]]);
      // the king, and his crown hopping
      const hop = shaking ? [Math.sin(w * .5) * 5, -Math.abs(Math.sin(w / 2)) * 26 - 3, Math.sin(w * .5 + 1) * 16] : t >= 2000 ? [4, -1, 13] : [0, 0, 0];
      moveV17(svg, 'king', TP_KING2, Object.assign({}, KING_V17, { up: jolt * 15, crown: hop, eyes: shaking ? 'wide' : t > 2900 ? 'happy' : 'open', mouth: shaking ? 'o' : t > 2300 ? 'grin' : 'smile', turn: t > 4300 ? -1 : 1, lean: t > 4300 ? 0 : 7, x: 770 - 138 * keyV17(t, [[4300, 0], [5300, 1]]), walk: t > 4300 && t < 5300 ? 1 - (t - 4300) / 1000 : undefined, near: t > 4300 ? { rest: [keyV17(t, [[4300, 60], [4800, 30]]), keyV17(t, [[4300, -130], [4800, -96]])], hand: 'open' } : undefined }, t > 4300 ? {} : { near: { at: met > .02 ? mix([hx + 34, hy], [at[0] + 15, at[1] - 3]) : [hx + 34, hy], hand: 'open', turn: met * -10 } }));
      // the ribbon of smell, and the doors
      setV17(smell, { op: t > 2100 && t < 5250 ? 1 : 0 });
      const off = f(t < 3400 ? 1000 - 1000 * keyV17(t, [[2100, 0], [2800, 1]]) : 0), cut = f(keyV17(t, [[3700, 1000], [5200, 1]]));
      for (const p of smell.children) { p.setAttribute('stroke-dashoffset', off); p.setAttribute('stroke-dasharray', `${cut} 1000`); }
      const open = keyV17(t, [[0, .5], [1950, .5], [2150, .44], [2650, .13]]);
      doors.forEach(d => setV17(d, { at: `scale(${Math.round(open * 1000) / 1000},1)` }));
      // the four of them
      const len = long();
      for (const w4 of all) {
        const C = CREW_V17[w4], q = fly(C.go), man = $('man-' + w4);
        setV17(man, { op: q >= 1 ? 0 : 1 });
        setV17($('man-sat' + w4), { op: q >= 1 ? 1 : 0 });
        if (q >= 1) { moveV17(svg, 'sat' + w4, C.sp, seatV17(w4, t)); continue; }
        if (t < C.go) {
          const sniff = t > 2100 + (C.q - .5) * 1100, more = { up: w4 === 'big' ? jolt * 22 : jolt * 8 };
          if (sniff) Object.assign(more, { eyes: 'happy', mouth: 'smile', head: -9, near: undefined, far: undefined });
          if (w4 === 'big' && !sniff) Object.assign(more, { near: { at: mix([hx - 34, hy + 10], [at[0] - 13, at[1] + 3]), hand: 'open', turn: met * -6 + 4 }, eyes: shaking ? 'happy' : 'wide', mouth: t > 300 ? 'grin' : 'smile' });
          moveV17(svg, w4, C.sp, poseV17(w4, more));
          continue;
        }
        // lifted by the nose, and away, getting smaller as he goes in
        const p = line.getPointAtLength(len * (C.q * (1 - q) + .02 * q)), k = C.k + ((w4 === 'big' ? 1.44 : 1.3) - C.k) * keyV17(q, [[.35, 0], [1, 1]]), n = nose(C.sp, k), sw = Math.sin(t / 110 + C.q * 9) * 9;
        moveV17(svg, w4, C.sp, { x: p.x - n[0], y: p.y + n[1], k, tilt: 34 * keyV17(q, [[0, 0], [.2, 1], [.8, 1], [1, .2]]), eyes: 'happy', mouth: 'smile', head: -14, near: { rest: [-34, -C.sp.H * .46], hand: 'open', bend: 1 }, far: { rest: [-48, -C.sp.H * .52], hand: 'open', bend: 1 }, feet: [[-15 + sw, 4, 32], [4 - sw, 6, 36]] });
      }
      $('crewV17').parentNode.insertBefore($('crewV17'), $('man-king'));
      // the one with the soup has his first spoonful
      const sp = keyV17(t, [[0, [1000, 540]], [2600, [1000, 540]], [2900, [1000, 586]], [3500, [930, 476]], [4300, [930, 476]], [4800, [1000, 540]]]), jig = shaking ? jolt * 5 : 0;
      moveV17(svg, 'cook', TP_RAIDERS[1], Object.assign({}, COOK_V17, { up: jig, mouth: t > 3350 && t < 4300 ? 'o' : 'smile', near: { at: sp, hand: 'grip', turn: -10, item: spoonV17() } }));
      // one eye opens, and follows it all
      const eye = keyV17(t, [[300, 0], [700, 1], [2300, 1], [2400, .0], [2500, 1], [5200, .8], [5700, 0]]);
      setV17($('lionV17'), { html: lionEyeV17(eye, t < 2300 ? [-.3, .9 + dy / 90] : keyV17(t, [[2300, [-.3, .9]], [2900, [-1, .6]], [4600, [1, .7]]])) });
      things(t);
      if (t >= 5900) svg.inV17 = true;
      $('satV17').setAttribute('opacity', t > 4000 ? 1 : 0);
    });
    if (played) { c.pop(590, 372, 'Deal!', 58, 420); c.pop(560, 180, 'sniff…', 40, 2250); c.pop(300, 250, 'sniff…', 34, 2500); c.pop(920, 250, 'munch munch', 40, 4900); }
    return;
  }
  // out they come again, full of bread, each back to his place
  const played = playV17(c, 3600, 1500, t => {
    const mouse = keyV17(t, [[2100, [470, 728]], [2700, [400, 728]], [3000, [374, 480]]]);
    for (const w4 of all) {
      const C = CREW_V17[w4], n = all.length - 1 - all.indexOf(w4), t0 = 120 + n * 260, q = keyV17(t, [[t0, 0], [t0 + 1900, 1]]), on = t >= t0;
      setV17($('man-sat' + w4), { op: on ? 0 : 1 });
      setV17($('man-' + w4), { op: on ? 1 : 0 });
      if (!on) { moveV17(svg, 'sat' + w4, C.sp, seatV17(w4, t)); continue; }
      if (q >= 1) { moveV17(svg, w4, C.sp, poseV17(w4, w4 === 'big' ? { near: { at: [hx - 34, hy + 10], hand: 'open', turn: 4 } } : {})); continue; }
      const k0 = w4 === 'big' ? 1.44 : 1.3, k = k0 + (C.k - k0) * q;
      moveV17(svg, w4, C.sp, { x: C.seat + (C.x - C.seat) * q, y: 600 + (C.y - 600) * q, k, face: q > .94 ? 1 : -1, walk: t / 420, up: Math.abs(Math.sin(t / 420 * Math.PI * 2)) * 6, eyes: 'happy', mouth: 'grin', near: { rest: [26, -C.sp.H * .52], hand: 'open', turn: 30 } });
    }
    doors.forEach(d => setV17(d, { at: `scale(${f(keyV17(t, [[2000, .13], [3000, .5]]))},1)` }));
    const c0 = keyV17(t, [[2200, [4, -1, 13]], [2500, [0, -16, 0]], [2700, [0, 0, 0]]]);
    moveV17(svg, 'king', TP_KING2, Object.assign({}, KING_V17, { crown: c0, turn: t < 1300 ? -1 : 1, lean: keyV17(t, [[1300, 0], [1700, 7]]), x: keyV17(t, [[900, 632], [1900, 770]]), walk: t > 900 && t < 1900 ? (t - 900) / 1000 : undefined, mouth: t < 2400 ? 'grin' : 'smile', eyes: t < 2400 ? 'happy' : 'open', near: t < 2000 ? { rest: [keyV17(t, [[1500, 30], [2000, 52]]), keyV17(t, [[1500, -96], [2000, -126]])], hand: 'open' } : { at: [hx + 34, hy], hand: 'open', turn: 0 } }));
    setV17($('mouseV17'), { at: `translate(${f(mouse[0])},${f(mouse[1])}) scale(${t > 2100 ? -1 : 1},1)`, op: t < 3000 ? 1 : 0 });
    for (const q of ['nutV17', 'heapV17']) setV17($(q), { op: f(keyV17(t, [[2000, 1], [2500, 0]])) });
    if (t >= 3600) svg.inV17 = false;
  });
  if (played) c.pop(480, 250, 'Burp!', 44, 1700);
}

/* ---------- beside it: a sack or a job? ---------- */
// Two rows of pictures. Top: one sack, half a sack, a few grains, and an
// empty cloth. Bottom: a spade and a sack, again and again.
function vJobV17() {
  let s = vigSheet('A Sack or a Job?', 117, 32);
  const grain = (x, y, a) => ell(x, y, 5.4, 3.4, '#d4a22a', 1.3, SEPIA, { transform: `rotate(${a} ${x} ${y})` });
  const spade = (x, y) => g(`translate(${x},${y}) rotate(9)`, ln(0, -42, 0, -100, SEPIA, 8) + ln(0, -42, 0, -100, '#b0844f', 4.6) + ln(-11, -101, 11, -101, SEPIA, 8) + ln(-11, -101, 11, -101, '#b0844f', 4.6) + pth('M-14 -46 L14 -46 L12 -12 Q0 4 -12 -12Z', '#b8bec4', 2, SEPIA));
  // one sack, taken once
  const y = 208;
  s += ln(46, y, 554, y, SEPIA, 2) + g(`translate(104,${y})`, grainSack(84, 96));
  s += g(`translate(244,${y})`, pth('M-34 0 C-44 -14 -42 -34 -30 -44 C-12 -36 12 -38 30 -46 C42 -34 44 -14 34 0Z', '#d9c49a', 2, SEPIA) + pth('M-30 -44 C-40 -50 -34 -58 -22 -54 C-8 -60 14 -62 24 -56 C36 -58 38 -50 30 -46 C12 -38 -12 -36 -30 -44Z', '#c7ad7c', 2, SEPIA) + hatchFill('M10 -38 L30 -46 C42 -34 44 -14 34 0 L16 0Z', 'hatch', .3) + grain(50, -4, 20) + grain(58, -3, -30));
  s += [[344, 20], [360, -30], [380, 10], [396, 60], [370, 80]].map(([x, a], i) => grain(x, y - 5 - (i === 4 ? 6 : 0), a)).join('');
  s += g(`translate(498,${y})`, pth('M-44 0 C-40 -12 -26 -8 -20 -16 C-8 -20 4 -8 16 -14 C28 -18 40 -10 46 0Z', '#d9c49a', 2, SEPIA) + pth('M-24 -4 q10 -7 20 -3 M10 -5 q10 -6 18 0', 'none', 1.5, SEPIA));
  for (const [a, b] of [[160, 190], [306, 332], [410, 440]]) s += arrow(a, y - 34, b, y - 34, 3);
  s += note(300, 246, 'one sack: soon gone', 27, 'middle');
  s += pth('M60 268 H540', 'none', 1.6, SEPIA, { 'stroke-dasharray': '7 8', opacity: .6 });
  // a job: work, a sack, work, a sack...
  const y2 = 404;
  s += ln(46, y2, 554, y2, SEPIA, 2);
  for (let i = 0; i < 4; i++) s += spade(74 + i * 122, y2) + g(`translate(${124 + i * 122},${y2})`, grainSack(62, 74));
  s += arrow(532, y2 - 34, 562, y2 - 34, 3);
  return s + note(300, 446, 'a job: again and again', 27, 'middle');
}
