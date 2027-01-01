/* =====================================================================
   JOINTED TAPESTRY PEOPLE, for pages 3, 5, 6 and 10
   The same people as tpPerson draws, seen from close up, and able to move:
   their knees, elbows, heads and faces can be set to anything, and changed
   again and again without drawing the whole person afresh.

   dollV3(sp, P, o) draws one. sp is the person (TP_KING1, a raider and so
   on), feet at (0,0), facing right. P is the pose, all of it optional:
     drop, dx   the body lowered, or moved forward
     lean       the whole person tipped, about the feet (degrees)
     bend       the body tipped, about the hips
     head       the head nodding down (+) or tipped back (-)
     n, f       where the near and the far hand are: [x, y], measured on an
                upright body; or [x, y, 1], measured from the ground
     N, F       the near and the far foot: [x, how high, how tipped]
     eyes       'open' 'big' 'shut' 'tight'; look: where the big eyes look
     mouth      'line' 'smile' 'sad' 'o' 'O' 'grin' 'eek' 'wobble'
     flat       how squashed the nose is, 0 to 1
     mid        where the thing held in front of the body is: [x, y, turn, 1]
     hat        0 or 1: whether the thing on the head (o.hat) shows
   o: hold (in the near hand), farHold (in the far hand), mid (held in front
   of the body, with the near arm over it), hat, hands ('flat' for an open
   near hand), load (on the back).
   poseV3(doll, P) moves one that is already on the page.
   ===================================================================== */

// Finer stitches, for things drawn large: the same dyes and the same angles,
// so that someone close up doesn't look as if he were knitted out of rope.
(function fineStitchesV3() {
  let d = '';
  for (const name of [...TP_DYES, 'tawny']) TP[name].forEach((c, i) => {
    for (const [k, a] of [['a', 32], ['b', -32], ['c', 90]]) {
      d += `<pattern id="tpf-${name}${i}${k}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(${a}) scale(.62)">` +
        `<rect width="6" height="6" fill="${c}"/><path d="M0 1.5H6M0 4.5H6" stroke="${tpDarker(c, .2)}" stroke-width="1.2" opacity=".6"/></pattern>`;
    }
  });
  document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${d}</defs></svg>`);
})();
// A tapestry drawing that is going to be shown k times its size: thinner
// lines and finer stitches, so that it matches what is round it.
function closeV3(svg, k) {
  return fineLines(svg, Math.min(1, 1.3 / k)).replace(/url\(#tp-(\w+)\)/g, k > 1.35 ? 'url(#tpf-$1)' : 'url(#tp-$1)');
}
// Places something close up: feet at (x, y), k times its size.
function nearV3(x, y, inner, face, k) { return tpAt(x, y, closeV3(inner, k), face, k); }

const DOLL_REST_V3 = { drop: 0, dx: 0, lean: 0, bend: 0, head: 0, n: null, f: null, N: [12, 0, 0], F: [-10, 0, 0], eyes: 'open', look: [0, 0], mouth: 'line', flat: 0, mid: [30, -90, 0, 0], hat: 0 };

// The middle joint of an arm or a leg from A to B, each half about L long.
// way: which side it bends to. It stretches a little rather than come off.
function jointV3(A, B, L, way) {
  const dx = B[0] - A[0], dy = B[1] - A[1], d = Math.hypot(dx, dy) || 1, h = d < 2 * L ? Math.sqrt(L * L - d * d / 4) : 0;
  return [(A[0] + B[0]) / 2 - way * dy / d * h, (A[1] + B[1]) / 2 + way * dx / d * h];
}
// Where everything goes, for a pose.
function dollPlanV3(sp, P) {
  const H = sp.H, r = H * .11, sy = -H + r * 2 + 3, hy = -H * .27, hipY = hy - 8, S = [4, sy + 9], D = Math.PI / 180;
  const rad = P.bend * D, ox = P.dx, oy = P.drop;
  // from a place measured from the ground to the same place on the bent body
  const onBody = ([x, y, w = 0]) => {
    const px = x - ox - 2, py = y - oy - hy, bx = 2 + px * Math.cos(rad) + py * Math.sin(rad), by = hy - px * Math.sin(rad) + py * Math.cos(rad);
    return [x + (bx - x) * w, y + (by - y) * w];
  };
  const L = H * .207, rest = tpArms(sp, 'down');
  const n = onBody(P.n || [rest.near[2] + 2, rest.near[3] - 2]), fa = onBody(P.f || [rest.far[2] - 2, rest.far[3] - 2]);
  const en = jointV3(S, n, L, P.elbowN || 1), ef = jointV3(S, fa, L, P.elbowF || 1);
  const leg = (hx, [x, up, turn]) => {
    const a = [hx + ox, hipY + oy], b = [x, -7 - up], k = jointV3(a, b, H * .142, -1);
    return { d: `M${f(a[0])} ${f(a[1])} L${f(k[0])} ${f(k[1])} L${f(b[0])} ${f(b[1])}`, shoe: `translate(${f(b[0])},${f(b[1])}) rotate(${f(turn)})` };
  };
  const ang = (a, b) => f(Math.atan2(b[1] - a[1], b[0] - a[0]) / D);
  const arm = (e, h) => ({ up: `M${S[0]} ${f(S[1])} L${f(e[0])} ${f(e[1])}`, low: `M${f(e[0])} ${f(e[1])} L${f(h[0])} ${f(h[1])}`, hand: `translate(${f(h[0])},${f(h[1])}) rotate(${ang(e, h)})`, held: `translate(${f(h[0])},${f(h[1])})`, elbow: `translate(${f(e[0])},${f(e[1])})` });
  const m = P.mid, mp = onBody([m[0], m[1], m[3]]), nx = r * .12 + r * 1.2, cy = -H + r, q = P.flat;
  return {
    lean: P.lean ? `rotate(${f(P.lean)})` : '', body: `translate(${f(ox)},${f(oy)}) rotate(${f(P.bend)} 2 ${f(hy)})`,
    head: `rotate(${f(P.head)} 0 ${f(sy)})` + (q ? ` translate(${f(nx)},${f(cy)}) scale(${f(1000 - 150 * q) / 1000},${f(1000 + 70 * q) / 1000}) translate(${f(-nx)},${f(-cy)})` : ''),
    far: arm(ef, fa), near: arm(en, n), legF: leg(-4, P.F), legN: leg(8, P.N),
    mid: `translate(${f(mp[0])},${f(mp[1])}) rotate(${f(m[2] - P.bend * m[3])})`, hat: P.hat > .5 ? 1 : 0
  };
}
// The face: tpHead's own, with its eye, mouth and nose taken off, and ones
// that can do more put on.
function faceV3(sp, P) {
  const r = sp.H * .11, cx = r * .12, cy = -sp.H + r, X = v => f(cx + r * v), Y = v => f(cy + r * v);
  const nose = pth(`M${f(cx + r * .88)} ${f(cy - r * .22)} L${f(cx + r * 1.24)} ${f(cy + r * .2)} L${f(cx + r * .9)} ${f(cy + r * .3)}`, sp.skin, 3, TP.ink);
  let s = tpHead(sp, cx, cy, r, {}).replace(circ(cx + r * .5, cy - r * .12, r * .13, TP.ink, 0, 'none'), '').replace(ln(cx + r * .54, cy + r * .48, cx + r * .8, cy + r * .46, TP.ink, 2.6), '');
  // (squashed, it is as flat as a button, and as red as one)
  if (P.flat > .3) s = s.replace(nose, ell(cx + r * 1.02, cy + r * .12, r * .15, r * .34, TP.madder[1], 3, TP.ink));
  const e = P.eyes, [lx, ly] = P.look || [0, 0];
  if (e === 'big') {
    s += circ(cx + r * .48, cy - r * .16, r * .29, TP.snow[0], 2.4, TP.ink) + circ(cx + r * (.56 + lx * .13), cy - r * (.15 - ly * .14), r * .13, TP.ink, 0, 'none') + circ(cx + r * (.6 + lx * .13), cy - r * (.2 - ly * .14), r * .04, TP.snow[0], 0, 'none');
    s += pth(`M${X(.2)} ${Y(-.56)} Q${X(.48)} ${Y(-.74)} ${X(.76)} ${Y(-.54)}`, 'none', 2.8, TP.ink);
  } else if (e === 'tight') s += pth(`M${X(.3)} ${Y(-.34)} L${X(.66)} ${Y(-.12)} L${X(.3)} ${Y(.06)}`, 'none', 3, TP.ink);
  else if (e === 'shut') s += pth(`M${X(.3)} ${Y(-.12)} Q${X(.5)} ${Y(.06)} ${X(.7)} ${Y(-.12)}`, 'none', 3, TP.ink);
  else if (e === 'glad') s += pth(`M${X(.3)} ${Y(-.06)} Q${X(.5)} ${Y(-.32)} ${X(.7)} ${Y(-.06)}`, 'none', 3, TP.ink);
  else s += circ(cx + r * (.5 + lx * .1), cy - r * (.12 - ly * .1), r * .14, TP.ink, 0, 'none') + pth(`M${X(.3)} ${Y(-.44)} Q${X(.5)} ${Y(-.54)} ${X(.7)} ${Y(-.42)}`, 'none', 2.4, TP.ink);
  const m = P.mouth, red = TP.madder[0];
  if (m === 'smile') s += pth(`M${X(.44)} ${Y(.42)} Q${X(.66)} ${Y(.64)} ${X(.86)} ${Y(.42)}`, 'none', 2.8, TP.ink);
  else if (m === 'sad') s += pth(`M${X(.46)} ${Y(.6)} Q${X(.66)} ${Y(.38)} ${X(.84)} ${Y(.56)}`, 'none', 2.8, TP.ink);
  else if (m === 'o') s += ell(cx + r * .68, cy + r * .5, r * .11, r * .13, red, 2.4, TP.ink);
  else if (m === 'O') s += ell(cx + r * .62, cy + r * .54, r * .2, r * .27, red, 2.6, TP.ink);
  else if (m === 'grin') s += pth(`M${X(.34)} ${Y(.36)} Q${X(.62)} ${Y(.46)} ${X(.88)} ${Y(.34)} Q${X(.84)} ${Y(.84)} ${X(.56)} ${Y(.8)} Q${X(.36)} ${Y(.72)} ${X(.34)} ${Y(.36)}Z`, red, 2.6, TP.ink);
  else if (m === 'eek') s += pth(`M${X(.36)} ${Y(.4)} L${X(.88)} ${Y(.36)} L${X(.86)} ${Y(.62)} L${X(.4)} ${Y(.66)}Z`, TP.snow[0], 2.6, TP.ink) + pth(`M${X(.54)} ${Y(.4)} V${Y(.64)} M${X(.72)} ${Y(.38)} V${Y(.63)}`, 'none', 1.8, TP.ink);
  else if (m === 'wobble') s += pth(`M${X(.36)} ${Y(.52)} q${f(r * .09)} ${f(-r * .16)} ${f(r * .17)} 0 t${f(r * .17)} 0 t${f(r * .16)} 0`, 'none', 2.8, TP.ink);
  else s += pth(`M${X(.5)} ${Y(.5)} L${X(.82)} ${Y(.47)}`, 'none', 2.8, TP.ink);
  return s;
}
const faceKeyV3 = P => [P.eyes, P.mouth, P.flat > .3, ...(P.look || [0, 0]).map(f)].join();
// The body without its arms, legs and head: tpPerson's own drawing, with
// those taken out.
function torsoV3(sp) {
  const all = tpPerson(sp, { arms: 'down', stride: 0 }), A = tpArms(sp, 'down'), from = `<path d="M${A.S[0]} ${A.S[1]} L`, r = sp.H * .11;
  const hand = circ(A.far[2], A.far[3], 6.5, sp.skin, 2.6, TP.ink), a = all.indexOf(hand) + hand.length, b = all.lastIndexOf(circ(A.near[2], A.near[3], 6.5, sp.skin, 2.6, TP.ink));
  const near = all.slice(0, b).lastIndexOf(from), near0 = all.slice(0, near).lastIndexOf(from);
  return all.slice(a, near0).replace(tpHead(sp, r * .12, -sp.H + r, r, { arms: 'down', stride: 0 }), '');
}
function handV3(sp, kind) {
  if (kind === 'flat') {
    // held up, palm out, fingers spread
    let s = '';
    for (const a of [-26, -4, 18]) s += g(`rotate(${a - 62})`, pth('M3 0 L16 0', 'none', 9.4, TP.ink) + pth('M3 0 L16 0', 'none', 5, sp.skin));
    return s + g('rotate(-130)', pth('M2 0 L11 0', 'none', 9.4, TP.ink) + pth('M2 0 L11 0', 'none', 5, sp.skin)) + circ(0, 0, 7.4, sp.skin, 2.6, TP.ink) + circ(0, 0, 5.8, sp.skin, 0, 'none');
  }
  return circ(1, 0, 7.4, sp.skin, 2.6, TP.ink) + pth('M-1 -6 Q6 -5 4 1', 'none', 2, TP.ink);
}
function dollV3(sp, pose, o = {}) {
  const P = Object.assign({}, DOLL_REST_V3, pose), Q = dollPlanV3(sp, P), S = tpArms(sp, 'down').S, k = o.k || 1, fl = Math.min(1, 1.3 / k), lw = sp.thin ? 10 : 12, aw = sp.thin ? 9 : 11;
  const two = (cls, d, w, col) => pth(d, 'none', f(w + 7 * fl), TP.ink, { class: cls }) + pth(d, 'none', w, col, { class: cls });
  const dye = n => TP[n.replace(/\d$/, '')][+(n.slice(-1) === '1')], bare = sp.sleeves === 'rolled';
  const arm = (c, A, kind) => two(c + '1', A.up, aw, dye(sp.tunic)) + two(c + '2', A.low, bare ? 9 : aw, bare ? sp.skin : dye(sp.tunic)) + (bare ? `<g class="${c}4" transform="${A.elbow}">${circ(0, 0, 7.5, TP.weld[1], 2.2, TP.ink)}</g>` : '') +
    `<g class="${c}3" transform="${A.hand}">${closeV3(handV3(sp, kind), k)}</g>`;
  // the shoulder: the top of the sleeve runs into the tunic; or, for someone in
  // furs, comes out from under a shaggy fold of them
  const sh = sp.fur ? closeV3(tpShape(`M-11 ${f(S[1] - 8)} C-4 ${f(S[1] - 20)} 14 ${f(S[1] - 18)} 18 ${f(S[1] - 4)} L20 ${f(S[1] + 11)} L13 ${f(S[1] + 7)} L8 ${f(S[1] + 18)} L2 ${f(S[1] + 9)} L-5 ${f(S[1] + 17)} L-9 ${f(S[1] + 6)}Z`, sp.fur, 'b', 2.6), k) :
    closeV3(circ(S[0] - 1, S[1] - 1, aw * .5 + 3.4, tpFill(sp.tunic, sp.k || 'a'), 0, 'none'), k);
  const leg = (c, l) => two(c + '1', l.d, lw, dye(sp.hose)) + `<g class="${c}2" transform="${l.shoe}">${closeV3(ell(7, 2, 13, 7, TP.walnut[0], 2.6, TP.ink), k)}</g>`;
  const held = (c, tr, inner) => inner ? `<g class="${c}" transform="${tr}">${inner}</g>` : '';
  return `<g class="dlean" ${Q.lean ? `transform="${Q.lean}"` : ''}>` + leg('dF', Q.legF) + leg('dN', Q.legN) + `<g class="dbody" transform="${Q.body}">` + (o.load || '') + held('dfhold', Q.far.held, o.farHold) + arm('df', Q.far) +
    closeV3(torsoV3(sp), k) + `<g class="dhead" transform="${Q.head}"><g class="dface" data-k="${faceKeyV3(P)}">${closeV3(faceV3(sp, P), k)}</g>` + (o.hat ? `<g class="dhat" opacity="${Q.hat}">${o.hat}</g>` : '') + '</g>' +
    held('dmid', Q.mid, o.mid) + held('dnhold', Q.near.held, o.holdUnder) + arm('dn', Q.near, o.hands) + sh + held('dnhold', Q.near.held, o.hold) + '</g></g>';
}
// Moves a doll that is on the page. el holds its dollV3 drawing.
function poseV3(el, sp, k, pose) {
  const P = Object.assign({}, DOLL_REST_V3, pose), Q = dollPlanV3(sp, P), c = el._parts || (el._parts = {});
  const set = (cls, name, v) => (c[cls] || (c[cls] = el.querySelectorAll('.' + cls))).forEach(n => n.setAttribute(name, v));
  set('dlean', 'transform', Q.lean || 'rotate(0)'); set('dbody', 'transform', Q.body); set('dhead', 'transform', Q.head);
  for (const [n, l] of [['dF', Q.legF], ['dN', Q.legN]]) { set(n + '1', 'd', l.d); set(n + '2', 'transform', l.shoe); }
  for (const [n, A] of [['df', Q.far], ['dn', Q.near]]) { set(n + '1', 'd', A.up); set(n + '2', 'd', A.low); set(n + '3', 'transform', A.hand); set(n + '4', 'transform', A.elbow); set(n + 'hold', 'transform', A.held); }
  set('dmid', 'transform', Q.mid); set('dhat', 'opacity', Q.hat);
  const face = (c.dface || (c.dface = el.querySelectorAll('.dface')))[0], key = faceKeyV3(P);
  if (face.dataset.k !== key) { face.dataset.k = key; face.innerHTML = closeV3(faceV3(sp, P), k); }
}

/* ---------- moving them about ---------- */
// Part of the way (0 to 1) from a to b: numbers, lists of numbers, or words
// (which change half way).
function mixV3(a, b, t) {
  if (typeof a === 'number' && typeof b === 'number') return a + (b - a) * t;
  if (Array.isArray(a) && Array.isArray(b)) return b.map((v, i) => mixV3(a[i] ?? (i === 2 && a.length === 2 ? 0 : v), v, t));
  return t < .5 ? a : b;
}
const easeV3 = t => t * t * (3 - 2 * t), goV3 = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
// A pose at a moment: keys is a list of [when, what is different from rest].
// Something a pose doesn't mention is as it is in rest. 'hit' after a pose
// means it is reached fast, and stops dead.
function keyedV3(rest, keys, t) {
  let i = 0;
  while (i < keys.length - 1 && t >= keys[i + 1][0]) i++;
  const A = Object.assign({}, DOLL_REST_V3, rest, keys[i][1]), next = keys[i + 1];
  if (!next) return A;
  const B = Object.assign({}, DOLL_REST_V3, rest, next[1]), u = goV3(t, keys[i][0], next[0]), q = next[2] === 'hit' ? u * u : easeV3(u), out = {};
  for (const n in B) out[n] = A[n] === null || B[n] === null ? (q < .5 ? A[n] : B[n]) : mixV3(A[n], B[n], q);
  return out;
}
// Runs a little scene: frame(ms) is called as often as the screen can draw,
// until it is over; the same picture can't start another until then. With
// reduced motion, only the last frame is shown.
function sceneV3(c, ms, frame, done) {
  if (c.svg.busyV3) return false;
  const end = () => { c.svg.busyV3 = false; if (done) done(); };
  if (reduceMotion.matches) { frame(ms); end(); return true; }
  c.svg.busyV3 = true;
  const t0 = performance.now();
  const step = now => {
    if (!c.svg.isConnected) return;
    const t = Math.min(ms, Math.max(0, now - t0));
    frame(t);
    if (t < ms) requestAnimationFrame(step); else end();
  };
  requestAnimationFrame(step);
  return true;
}
const moveV3 = (el, x, y, more = '') => el.setAttribute('transform', `translate(${f(x)},${f(y)})${more}`);
