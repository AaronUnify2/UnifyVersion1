/* =====================================================================
   PAGE 6 · the farmer hires the robbers, and the king gives his blessing
   - playN6: runs one small scene (pages 6 and 7 both use it)
   - heads turned to one side, arms that bend to reach a place
   - the robbers hiding in the hills (page 7 uses them too)
   - the picture, its taps, and the balance beside it
   ===================================================================== */

/* ---------- running a scene ---------- */
// Plays one scene on a page. frame(t) draws the picture as it is t
// milliseconds in, and frame(0) is the picture at rest. cues is a list of
// [when, what to do] for words and sparks. Tapping again, or tapping something
// else on the page, puts everything back first and then starts afresh. With
// reduced motion only the picture at `still` is shown, for a little while,
// with the last words said before it.
function playN6(c, ms, frame, cues = [], still = ms / 2) {
  const pg = c.pg;
  if (pg.sceneN6) pg.sceneN6();
  pg.querySelectorAll('.pic .pop').forEach(el => el.remove());
  let over = false;
  const stop = () => { if (over) return; over = true; frame(0); if (pg.sceneN6 === stop) pg.sceneN6 = null; };
  pg.sceneN6 = stop;
  if (reduceMotion.matches) {
    const said = cues.filter(q => q[0] <= still).pop();
    frame(still); if (said) said[1]();
    setTimeout(stop, 2200);
    return;
  }
  const t0 = performance.now(); let next = 0;
  const step = now => {
    if (over) return;
    const t = Math.max(0, now - t0);
    if (t >= ms || !pg.classList.contains('current')) { stop(); return; }
    frame(t);
    while (next < cues.length && cues[next][0] <= t) cues[next++][1]();
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
// How far between a and b we are at t (0 to 1), starting and stopping gently.
const easeN6 = (t, a, b) => { const u = Math.max(0, Math.min(1, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
// The same, but going a little too far and coming back.
const springN6 = (t, a, b) => { const u = Math.max(0, Math.min(1, (t - a) / (b - a))) - 1; return 1 + 2.7 * u * u * u + 1.7 * u * u; };
// A value that moves through a list of [time, value].
function trackN6(t, keys) {
  let v = keys[0][1];
  for (let i = 1; i < keys.length; i++) v += (keys[i][1] - keys[i - 1][1]) * easeN6(t, keys[i - 1][0], keys[i][0]);
  return v;
}

/* ---------- turned to one side ---------- */
// A head turned part of the way to the left (dir -1) or the right (1): one
// ear, and the face moved round.
function turnedHeadN6(sp, cx, cy, r, e, dir) {
  const fx = cx + dir * r * .2;
  let s = circ(cx - dir * r * .92, cy + r * .12, r * .21, sp.skin, 2) + circ(cx, cy, r, sp.skin, 2.5);
  if (sp.hairStyle === 'bald') {
    const at = (x, y) => `${f(cx - dir * r * x)} ${f(cy + r * y)}`;
    s += pth(`M${at(.74, -.72)} Q${at(1.14, -.4)} ${at(1.08, .02)} L${at(.78, .02)} Q${at(.84, -.36)} ${at(.74, -.72)}Z`, sp.hair, 2);
  } else {
    // the hair (and the beard) come from the ordinary head, with the face left out
    const plain = head(Object.assign({}, sp, { more: null }), cx, cy, r, e), bare = face(cx, cy, r, e);
    const ears = circ(cx - r * .98, cy + r * .1, r * .2, sp.skin, 2) + circ(cx + r * .98, cy + r * .1, r * .2, sp.skin, 2) + circ(cx, cy, r, sp.skin, 2.5);
    // (a beard comes right down round his chin)
    if (sp.beard) s += pth(`M${f(cx - r * .97)} ${f(cy + r * .2)} A${f(r)} ${f(r)} 0 0 0 ${f(cx + r * .97)} ${f(cy + r * .2)} C${f(cx + r * .8)} ${f(cy + r * .84)} ${f(cx - r * .8)} ${f(cy + r * .84)} ${f(cx - r * .97)} ${f(cy + r * .2)}Z`, sp.hair, 2.5);
    s += plain.replace(ears, '').split(bare)[0];
  }
  // his face, without the nose that is drawn for someone facing us, and
  // without a pink cheek on top of a beard
  const q = r * .96;
  let front = face(fx, cy, q, e).replace(pth(`M${f(fx - q * .05)} ${f(cy + q * .16)} q${f(q * .07)} ${f(q * .07)} ${f(q * .12)} 0`, 'none', Math.max(1.2, q * .05)), '');
  if (sp.beard) front = front.replace(circ(fx + dir * q * .56, cy + q * .32, q * .18, '#e88f7e', 0, 'none', { opacity: .45 }), '');
  s += front;
  // a nose, seen a little from the side
  s += pth(`M${f(fx + dir * r * .04)} ${f(cy + r * .05)} q${f(dir * r * .18)} ${f(r * .17)} ${f(-dir * r * .01)} ${f(r * .2)}`, 'none', Math.max(1.3, r * .055));
  if (sp.beard) s += pth(`M${f(fx - r * .28)} ${f(cy + r * .38)} Q${f(fx)} ${f(cy + r * .26)} ${f(fx + r * .28)} ${f(cy + r * .38)}`, 'none', r * .12, sp.hair);
  return s + (sp.more ? sp.more(sp.capN6 ? cx : fx, cy, r, e) : '');
}
// A person whose head can be turned, and who can have several faces. faces: a
// list of expressions; the first is shown until data-f is changed to another
// number. dir: which way the head is turned (0: to the front).
function actorN6(sp, dir, faces, o = {}) {
  const r = sp.headR, cy = -sp.H + r * 1.15, body = person(sp, Object.assign({}, o, { face: faces[0] }));
  const heads = faces.map((e, i) => `<g class="f${i}N6">${dir ? turnedHeadN6(sp, 0, cy, r, e, dir) : head(sp, 0, cy, r, e)}</g>`).join('');
  return body.replace(head(sp, 0, cy, r, faces[0]), heads);
}
// An arm that isn't drawn by person(): just the round end of the shoulder.
EXTRA_POSES.stubN6 = ({ sx, sy }) => [[sx, sy], [sx, sy]];
// One finger up: he has had an idea.
EXTRA_POSES.ideaN6 = ({ sx, sy, side, H }) => [[sx + side * H * .06, sy + H * .15], [sx + side * H * .1, sy + H * .01]];
// Where the shoulder is, in the person's own measure.
const shoulderN6 = (sp, side) => armAt(sp, 'stubN6', side)[0];
// A whole arm from the shoulder S to the hand P, the elbow bent to fit.
// bend: which side the elbow goes (1 or -1). o.cuff: the king's ermine cuff.
function armToN6(sp, S, P, bend, o = {}) {
  const H = sp.H, a = H * (o.a || .17), b = H * (o.b || .152), w = H * .06;
  let dx = P[0] - S[0], dy = P[1] - S[1], d = Math.hypot(dx, dy) || 1;
  const k = Math.min(1, (a + b - .5) / d);
  dx *= k; dy *= k; d *= k;
  const along = (a * a - b * b + d * d) / (2 * d), out = Math.sqrt(Math.max(0, a * a - along * along));
  const E = [S[0] + dx / d * along - dy / d * out * bend, S[1] + dy / d * along + dx / d * out * bend], Q = [S[0] + dx, S[1] + dy];
  let s = limb(`M${f(S[0])} ${f(S[1])} L${f(E[0])} ${f(E[1])}`, w * 1.12, sp.shirt) + limb(`M${f(E[0])} ${f(E[1])} L${f(Q[0])} ${f(Q[1])}`, w, sp.shirt);
  if (o.cuff) s += circ(E[0] + (Q[0] - E[0]) * .76, E[1] + (Q[1] - E[1]) * .76, w * .78, '#fbf6ea', 1.6);
  return s + (o.hold || '') + (o.bare ? '' : circ(Q[0], Q[1], w * .66, sp.skin, 2.2));
}

/* ---------- the two robbers, after a morning in the mud ---------- */
// A splash of mud: a wet blot with a few drops flung out round it.
function splashN6(x, y, q, seed, col = MUD.mid) {
  const r = rng(seed); let s = mudBlob(x, y, q, seed, col, 0);
  for (let i = 0; i < 5; i++) { const a = r() * 6.3, d = q * (1.25 + r() * .5); s += circ(x + Math.cos(a) * d, y + Math.sin(a) * d, q * (.12 + r() * .14), col, 0, 'none'); }
  return s + ell(x - q * .25, y - q * .3, q * .28, q * .13, 'rgba(255,240,210,.4)', 0, 'none', { transform: `rotate(-20 ${f(x)} ${f(y)})` });
}
function muddyN6(sp, seed, col) {
  return Object.assign({}, sp, {
    shoes: MUD.dark,
    more: (cx, cy, r, e) => (sp.more ? sp.more(cx, cy, r, e) : '') + splashN6(cx + r * .56, cy + r * .26, r * .15, seed) + splashN6(cx - r * .5, cy - r * .3, r * .1, seed + 1),
    front: G => {
      let s = '';
      // mud up to the knees, drying at the top
      for (const k of [-1, 1]) {
        const x = k * G.hipW * .61, w = G.legW * .58, t = -G.H * (k < 0 ? .2 : .17);
        s += pth(`M${f(x - w)} ${f(t)} q${f(w * .3)} ${f(-G.H * .03)} ${f(w * .6)} 0 q${f(w * .35)} ${f(G.H * .03)} ${f(w * .7)} 0 q${f(w * .3)} ${f(-G.H * .02)} ${f(w * .7)} 0 L${f(x + w)} ${f(-G.H * .03)} L${f(x - w)} ${f(-G.H * .03)}Z`, MUD.mid, 1.8) + ell(x + k * G.H * .02, -G.H * .016, G.H * .066, G.H * .036, MUD.dark, 2.5);
      }
      s += sp.front(G);
      for (const [x, y, q, i] of [[-.3, .5, .03, 3], [.62, .66, .036, 4], [.2, .24, .022, 5], [-.66, .84, .03, 6]]) s += splashN6(G.shW * x, G.shY + (G.waistY - G.shY) * y, G.H * q, seed + i, col);
      return s;
    }
  });
}
const TALL_N6 = muddyN6(ROBBER_TALL_BARE, 660, '#a98a5c'), SHORT_N6 = muddyN6(ROBBER_SHORT_BARE, 680);
const FARMER_N6 = Object.assign({}, TURNIP_FARMER, { capN6: true });

/* ---------- more robbers ---------- */
// Six more of them, each with his own hat. Nobody we know.
const GANG_N6 = {
  plum: { hat: 'floppy', col: '#7a4a6e', dark: '#63395a', line: '#4a2844', coat: '#5d6b74', skin: '#efc4a0', scarf: '#c0502a' },
  wide: { hat: 'wide', col: '#8a5a34', dark: '#9a683e', line: '#5a3a20', band: '#d8b25a', coat: '#7a6a8a', skin: '#e6bc98', tache: '#3a2a1e' },
  blue: { hat: 'floppy', col: '#3f6280', dark: '#335069', line: '#223a50', coat: '#8a5a3a', skin: '#dba57a', beard: '#b0622c', flip: true },
  pot: { hat: 'pot', coat: '#6f7f4a', skin: '#f0c8a8', scarf: '#3f6280' },
  ochre: { hat: 'floppy', col: '#b5862f', dark: '#9c7226', line: '#6e4f16', coat: '#9a4a4a', skin: '#efc4a0', tache: '#7a4a22' },
  black: { hat: 'wide', col: '#4b4650', dark: '#3c3842', line: '#26232c', band: '#a8433a', coat: '#4f6f66', skin: '#e9bf95', beard: '#2a2220' }
};
function gangHatN6(w, r) {
  if (w.hat === 'pot') {
    // an iron cooking pot, upside down, with its handle under his chin
    return pth(`M${f(-r * 1.16)} ${f(r * .06)} C${f(-r * 1.3)} ${f(-r * 1.2)} ${f(r * 1.3)} ${f(-r * 1.2)} ${f(r * 1.16)} ${f(r * .06)}Z`, '#5d6468', 2.4) + rct(-r * 1.28, -r * .08, r * 2.56, r * .24, '#757d82', 2.2, INK, { rx: 4 }) + pth(`M${f(-r * .7)} ${f(-r * .5)} Q${f(-r * .5)} ${f(-r * .8)} ${f(-r * .1)} ${f(-r * .82)}`, 'none', 3, 'rgba(255,255,255,.4)', { 'stroke-linecap': 'round' }) +
      [-.4, 0, .4].map(k => rct(r * k - 3, -r * (1.02 - Math.abs(k) * .2), 6, r * .2, '#4a5054', 1.6)).join('');
  }
  if (w.hat === 'wide') return bigHatHead(0, r * .5, r).replace(/#3e3832/g, w.col).replace(/#8a6a3a/g, w.band).replace(/#4a443c/g, w.dark).replace(/#2a2622/g, w.line);
  const h = floppyHat(r).replace(/#5a6a3e/g, w.col).replace(/#4e5c34/g, w.dark).replace(/#3e4a2a/g, w.line);
  return w.flip ? g('scale(-1,1)', h) : h;
}
// The head of one of them, its middle at 0,0. look: [x, y] where the eyes are
// turned; e: eyes wide (1), shut (0), or anything between; mouth: as face().
function gangHeadN6(w, r, o = {}) {
  const [lx, ly] = o.look || [0, .4], open = o.open === undefined ? 1 : o.open, dx = lx * r * .1;
  let s = circ(-r * .98, r * .1, r * .2, w.skin, 2) + circ(r * .98, r * .1, r * .2, w.skin, 2) + circ(0, 0, r, w.skin, 2.4);
  if (w.beard) s += pth(`M${f(-r * .98)} 0 C${f(-r * .98)} ${f(r * 1.14)} ${f(-r * .3)} ${f(r * 1.3)} 0 ${f(r * 1.2)} C${f(r * .3)} ${f(r * 1.3)} ${f(r * .98)} ${f(r * 1.14)} ${f(r * .98)} 0 Q${f(r * .6)} ${f(r * .5)} 0 ${f(r * .42)} Q${f(-r * .6)} ${f(r * .5)} ${f(-r * .98)} 0Z`, w.beard, 2);
  for (const k of [-1, 1]) {
    const x = k * r * .36 + dx, y = r * .02;
    if (open) s += ell(x, y, r * .25, r * .29 * open, '#fffdf6', 1.8) + circ(x + lx * r * .1, y + ly * r * .1, r * .11, INK, 0, 'none');
    else s += pth(`M${f(x - r * .2)} ${f(y - r * .02)} Q${f(x)} ${f(y + r * .16)} ${f(x + r * .2)} ${f(y - r * .02)}`, 'none', 2.4);
  }
  s += pth(`M${f(dx - r * .06)} ${f(r * .3)} q${f(r * .09)} ${f(r * .12)} ${f(r * .18)} 0`, 'none', 2);
  if (w.scarf && !o.noScarf) s += pth(`M${f(-r * .97)} ${f(r * .3)} Q0 ${f(r * .52)} ${f(r * .97)} ${f(r * .3)} C${f(r * .9)} ${f(r * .9)} ${f(r * .4)} ${f(r * 1.4)} 0 ${f(r * 1.56)} C${f(-r * .4)} ${f(r * 1.4)} ${f(-r * .9)} ${f(r * .9)} ${f(-r * .97)} ${f(r * .3)}Z`, w.scarf, 2) + [[-.5, .66], [0, .8], [.5, .66], [-.22, 1.12], [.24, 1.12]].map(([x, y]) => circ(x * r, y * r, r * .07, '#fbf3dc', 0, 'none')).join('');
  else if (o.mouth === 'O') s += ell(dx, r * .66, r * .13, r * .17, '#7a2a24', 1.8);
  else s += pth(`M${f(dx - r * .2)} ${f(r * .64)} q${f(r * .2)} ${f(r * .07)} ${f(r * .4)} 0`, 'none', 2);
  if (w.tache) for (const k of [-1, 1]) s += pth(`M${f(dx)} ${f(r * .44)} C${f(dx + k * r * .3)} ${f(r * .34)} ${f(dx + k * r * .5)} ${f(r * .46)} ${f(dx + k * r * .62)} ${f(r * .34)}`, 'none', r * .13, w.tache, { 'stroke-linecap': 'round' });
  return s + g(`translate(0,${f(-r * .36)})`, gangHatN6(w, r));
}

/* ---------- the places they hide ---------- */
// A round bush w wide and h high, its foot at 0,0.
function bushN6(w, h, seed) {
  const q = rng(seed), bl = [];
  for (let i = 0; i < 9; i++) { const a = Math.PI * (i + .5) / 9; bl.push([-Math.cos(a) * w * .37, -h * .3 - Math.sin(a) * h * .42, h * (.24 + q() * .06)]); }
  for (let i = 0; i < 5; i++) bl.push([(i - 2) * w * .17, -h * (.24 + q() * .14), h * .32]);
  let s = ell(0, 0, w * .52, h * .1, 'rgba(44,50,40,.28)', 0, 'none');
  for (const [x, y, r] of bl) s += circ(x, y, r + 2.4, INK, 0, 'none');
  for (const [x, y, r] of bl) s += circ(x, y, r, '#4f7436', 0, 'none');
  for (const [x, y, r] of bl) s += circ(x - r * .22, y - r * .26, r * .5, '#71974a', 0, 'none');
  for (const [x, y, r] of bl) s += pth(`M${f(x - r * .3)} ${f(y + r * .4)} q${f(r * .3)} ${f(r * .3)} ${f(r * .6)} 0`, 'none', 1.5, '#345024') + (q() < .5 ? circ(x + r * .3, y + r * .05, 2.6, '#c9782c', .8, '#6e3a1c') : '');
  return s;
}
function rockN6(w, h) {
  return ell(0, 0, w * .54, h * .1, 'rgba(44,50,40,.28)', 0, 'none') + pth(`M${f(-w * .5)} 0 C${f(-w * .54)} ${f(-h * .5)} ${f(-w * .4)} ${f(-h * .86)} ${f(-w * .16)} ${f(-h * .96)} L${f(w * .14)} ${f(-h)} C${f(w * .36)} ${f(-h * .9)} ${f(w * .54)} ${f(-h * .46)} ${f(w * .5)} 0 Q0 ${f(h * .07)} ${f(-w * .5)} 0Z`, '#a5a196', 2.4) +
    pth(`M${f(w * .14)} ${f(-h)} C${f(w * .36)} ${f(-h * .9)} ${f(w * .54)} ${f(-h * .46)} ${f(w * .5)} 0 L${f(w * .2)} ${f(h * .02)} L${f(w * .26)} ${f(-h * .5)}Z`, '#837f78', 0, 'none') + pth(`M${f(-w * .3)} ${f(-h * .6)} l${f(w * .14)} ${f(h * .12)} M${f(-w * .06)} ${f(-h * .3)} l${f(w * .12)} ${f(-h * .1)}`, 'none', 1.8, '#6d6a62') + pth(`M${f(-w * .5)} 0 q6 -10 12 0 q5 -12 11 0 M${f(w * .3)} 0 q6 -11 12 0`, 'none', 2, '#5f7a2c');
}
// Who hides where, furthest away first: [x, y, size, what he is behind, who,
// whether he is already peeping before anyone taps, the order he pops up in].
const HIDE_N6 = [
  [66, 200, .6, 'rock', 'blue', true, 3], [176, 184, .6, 'bush', 'pot', true, 7], [288, 196, .62, 'bush', 'plum', false, 0], [396, 232, .66, 'rock', 'wide', true, 5],
  [952, 262, .64, 'bush', 'ochre', true, 2], [1152, 238, .64, 'rock', 'plum', false, 8],
  [474, 292, .7, 'bush', 'ochre', false, 1], [226, 290, .8, 'rock', 'black', true, 6], [44, 322, .84, 'bush', 'wide', false, 4], [1164, 374, .8, 'bush', 'pot', true, 9]
];
// His place: him (behind), and the thing he hides behind (in front). Up is how
// far he has come out: 0 hidden, .5 hat and eyes, 1 head and shoulders.
const hideAtN6 = up => `translate(0,${f(42 - up * 184)})`;
function hiderN6([x, y, k, behind, who, peeps], i) {
  const w = GANG_N6[who], look = [x < 540 ? .9 : -.9, .7];
  const him = pth('M-46 150 C-48 66 -36 38 0 34 C36 38 48 66 46 150Z', w.coat, 2.4) + gangHeadN6(w, 30, { look });
  return g(`translate(${x},${y}) scale(${k})`, `<clipPath id="hideN6${i}"><rect x="-110" y="-260" width="220" height="258"/></clipPath><g clip-path="url(#hideN6${i})"><g class="hidN6" transform="${hideAtN6(peeps ? .71 : 0)}">${him}</g></g>` +
    (behind === 'bush' ? bushN6(130, 78, 600 + i) : rockN6(122, 78)));
}
// The one behind a bush far too small for him, quite sure that he can't be
// seen. His feet at 0,0. He squats; when he stands up, his top half rises.
function tooBigN6() {
  const w = { hat: 'floppy', col: '#a8433a', dark: '#8a342c', line: '#5e201a', coat: '#8f8560', skin: '#efc4a0', tache: '#4a3020' };
  let legs = '', s = ell(0, 2, 84, 10, 'rgba(44,50,40,.28)', 0, 'none');
  for (const k of [-1, 1]) legs += limb(`M${k * 24} -84 L${k * 30} -8`, 21, '#5a6278') + ell(k * 36, -5, 19, 9, '#3a2a1e', 2.4);
  let top = pth('M-66 -16 C-78 -70 -54 -112 0 -114 C54 -112 78 -70 66 -16 Q0 4 -66 -16Z', w.coat, 2.6) + pth('M0 -112 L0 -10', 'none', 1.8) + [-88, -66, -44].map(y => circ(7, y, 3.2, GOLD, 1)).join('') + g('translate(-38,-44) rotate(-8)', rct(-9, -8, 18, 16, '#b0a47a', 1.4, INK, { 'stroke-dasharray': '3 3' }));
  // both hands on top of the bush, as if that helped
  for (const k of [-1, 1]) top += limb(`M${k * 54} -84 L${k * 66} -46 L${k * 26} -40`, 16, w.coat) + circ(k * 22, -40, 10, w.skin, 2.2);
  const heads = `<g class="tb0N6">${gangHeadN6(w, 31, { look: [.9, .5] })}</g><g class="tb1N6">${gangHeadN6(w, 31, { open: 0 })}</g>`;
  s += legs + `<g class="bigtopN6">${top}<g class="bigheadN6" transform="translate(0,-132)">${heads}</g></g>`;
  return s + bushN6(66, 44, 642);
}

/* ---------- the picture ---------- */
// The king's sceptre, held at 0,0, standing straight up.
function sceptreN6() {
  return rct(-3.4, -66, 6.8, 92, GOLD, 1.8, INK, { rx: 3 }) + circ(0, 28, 6, GOLD, 1.8) + rct(-6, -56, 12, 5, '#f3d34a', 1.4) + circ(0, -74, 10, '#a3243a', 2) + pth('M-10 -74 q10 5 20 0', 'none', 2.6, GOLD) + circ(-3, -78, 2.4, 'rgba(255,255,255,.7)', 0, 'none') + pth('M-7 -82 L-9 -94 L-3 -88 L0 -97 L3 -88 L9 -94 L7 -82Z', GOLD, 1.6);
}
// Where everybody stands, and how big they are.
const AT_N6 = { farmer: [350, 754, 2.05], short: [704, 756, 2.05], king: [806, 716, 2.0], tall: [1034, 722, 1.55] };
// Where a point of someone's own is in the picture, when he leans by rot
// degrees, is stretched by up, and is lifted off the ground by lift.
function pointN6([x, y], [px, py, k], { rot = 0, up = 1, lift = 0 }) {
  const a = rot * Math.PI / 180, X = x * k * (1 + (up - 1) * .5), Y = y * k * up;
  return [px + X * Math.cos(a) - Y * Math.sin(a), py - lift + X * Math.sin(a) + Y * Math.cos(a)];
}
const poseN6 = ([x, y, k], { rot = 0, up = 1, lift = 0 }) => `translate(${x},${f(y - lift)}) rotate(${f(rot)}) scale(${(k * (1 + (up - 1) * .5)).toFixed(3)},${(k * up).toFixed(3)})`;
// The picture at rest: the robbers a little bent, after a morning's digging.
const REST_N6 = { hand: [532, 480], short: { rot: -2, up: .975, lift: 0 }, tall: { rot: 3, up: .965, lift: 0 }, rod: [668, 226, -8], pat: 0 };
// The handshake: both their arms, and the two hands in the middle.
function handshakeN6(st) {
  const K = 2.05, u = p => [p[0] / K, p[1] / K], A = pointN6(shoulderN6(FARMER_N6, 1), AT_N6.farmer, { rot: 2 }), B = pointN6(shoulderN6(SHORT_N6, -1), AT_N6.short, st.short), h = st.hand;
  const grip = ell(0, 0, 13, 10, FARMER_N6.skin, 2.2, INK, { transform: 'rotate(-6)' }) + limb('M-4 -5 L7 -2 M-5 0 L8 3 M-4 5 L6 7', 4.2, SHORT_N6.skin) + pth('M-9 -7 q8 -6 15 -2', 'none', 2.2);
  return g(`scale(${K})`, fineLines(armToN6(FARMER_N6, u(A), u([h[0] - 6, h[1]]), 1) + armToN6(SHORT_N6, u(B), u([h[0] + 8, h[1]]), -1) + g(`translate(${f(h[0] / K)},${f(h[1] / K)})`, grip), .8));
}
// The king's arm with the sceptre, and the one on the tall robber's shoulder.
function rodArmN6([x, y, turn]) {
  const K = 2.0, S = pointN6(shoulderN6(KING, -1), AT_N6.king, {});
  // his elbow hangs down: on the outside while his hand is out to the side,
  // and swinging under as his hand comes across in front of him
  const bend = Math.max(-1, Math.min(1, (x - S[0] + 20) / 50));
  return g(`scale(${K})`, fineLines(armToN6(KING, [S[0] / K, S[1] / K], [x / K, y / K], bend, { cuff: true, a: .15, b: .15, hold: g(`translate(${f(x / K)},${f(y / K)}) rotate(${f(turn)})`, sceptreN6()) }), .8));
}
function patArmN6(st) {
  const K = 2.0, S = pointN6(shoulderN6(KING, 1), AT_N6.king, {}), T = pointN6([shoulderN6(TALL_N6, -1)[0] - 2, shoulderN6(TALL_N6, -1)[1] - 12], AT_N6.tall, st.tall);
  const P = [T[0] / K, (T[1] - st.pat) / K];
  const fingers = limb('M-2 -2 L9 1 M-2 1 L8 5 M-3 3 L5 8', 4.6, KING.skin) + ell(-3, 0, 8, 7.4, KING.skin, 2.2) + ell(-1, 1, 6, 5, KING.skin, 0, 'none');
  return g(`scale(${K})`, fineLines(armToN6(KING, [S[0] / K, S[1] / K], P, 1, { cuff: true, bare: true, a: .13, b: .12 }) + g(`translate(${f(P[0] + 1)},${f(P[1])})`, fingers), .8));
}
// A bushel basket, heaped with the morning's turnips. Its foot at 0,0.
function harvestN6() {
  let s = ell(0, 2, 106, 13, 'rgba(44,30,20,.3)', 0, 'none');
  for (const [x, y, a, k] of [[-50, -94, -30, 1.1], [46, -96, 34, 1.1], [0, -112, 4, 1.16], [-26, -84, -12, 1.1], [26, -84, 16, 1.1]]) s += g(`translate(${x},${y}) rotate(${a}) scale(${k})`, turnip());
  s += pth('M-92 -66 C-88 -34 -80 -14 -74 0 L74 0 C80 -14 88 -34 92 -66Z', '#c49a5a', 2.4) + pth('M-92 -66 C-88 -34 -80 -14 -74 0 L74 0 C80 -14 88 -34 92 -66Z', 'url(#crossHatch)', 0, 'none', { opacity: .5 });
  return s + rct(-98, -74, 196, 14, '#b08048', 2.2, INK, { rx: 6 }) + pth('M-85 -34 Q0 -26 85 -34', 'none', 3, '#8d6432');
}
// Page 6: “So the farmer hired them, and the king gave his blessing.” The
// farmer, in front, shakes hands with the short robber himself: it is his farm,
// and he has made up his mind. Behind them stands the king, very large, his
// sceptre up and a hand on the tall robber's shoulder; the prince, whose idea
// it was, keeps to one side behind the turnips they have dug. And from behind
// every bush and rock in the hills, somebody in a floppy hat is listening.
function p4Page6N6() {
  let s = morningSky('skyN6', 400) + circ(620, 90, 300, 'url(#sunGlow)', 0, 'none', { opacity: .6 });
  s += cloud(110, 66, 84) + cloud(1096, 84, 92);
  s += bareMountain(640, 330, 620, 262);
  // the hills, and everybody in them
  let hills = pth('M-10 156 C90 104 210 104 320 146 C430 190 520 258 640 300 C760 330 840 280 930 226 C1020 180 1120 162 1210 176 L1210 470 L-10 470Z', '#b9bf7c', 2.4, '#6f7a44');
  hills += pth('M-10 262 C120 214 260 224 380 268 C480 306 580 352 700 356 C860 352 1000 300 1210 292 L1210 480 L-10 480Z', '#a3ae62', 2, '#6f7a44') + meadow(606, 0, 600, 190, 400, 34, '#6f8038') + meadow(607, 900, 1200, 220, 400, 18, '#6f8038');
  HIDE_N6.forEach((h, i) => { hills += hiderN6(h, i); });
  hills += g('translate(534,410) scale(.98)', `<g class="toobigN6">${tooBigN6()}</g>`);
  s += `<g class="hillsN6" data-tap="hillsN6" data-px="300" data-py="240">${hills}</g>`;
  // the field, weeded clean
  s += pth('M-10 418 C300 408 800 414 1210 406 L1210 810 L-10 810Z', '#7a5030', 2.4, '#4f331c');
  s += turnipRow(478, .6, 661, [], -20, 1220) + turnipRow(540, .8, 662, [], -20, 1220) + turnipRow(614, 1.02, 663, [], -20, 1220);
  s += pth('M-10 650 C300 642 800 642 1210 646 L1210 810 L-10 810Z', '#84572f', 1.6, '#5a3a20') + pth('M210 776 q36 -6 72 0 M540 772 q40 -7 80 0 M860 776 q36 -6 72 0 M1120 760 q30 -6 60 0', 'none', 2.6, '#a87a4a');
  for (const [x, y, w] of [[140, 724, 100], [350, 756, 118], [704, 758, 112], [806, 720, 176], [1034, 724, 110]]) s += ell(x - 10, y, w, 12, 'rgba(44,30,40,.28)', 0, 'none');
  const fl = (t, k = .8) => fineLines(t, k);
  // the prince, to one side
  const glad = { eyes: 'closed', brows: 'normal', mouth: 'grin' };
  s += `<g data-tap="princeN6" data-px="150" data-py="300" data-f="0">${g('translate(132,724) scale(1.88)', fl(actorN6(PRINCE, 1, [{ eyes: 'open', look: 1, brows: 'normal', mouth: 'smile' }, glad], { arms: { L: 'hip', R: 'ideaN6' }, held: { R: limb('M0 0 L2 -17', 5, PRINCE.skin) } }), .9))}</g>`;
  // the tall robber, his spade stuck in the ground, and the king
  const proud = { eyes: 'closed', brows: 'shock', mouth: 'smile' }, st = REST_N6;
  let law = g('translate(1160,556) scale(1.5)', fl(spade(200), .9)) + pth('M1122 726 C1120 706 1136 700 1148 702 C1164 702 1176 712 1184 726Z', '#8a5c34', 1.8, '#5a3a20');
  law += `<g class="tallN6" data-f="0" transform="${poseN6(AT_N6.tall, st.tall)}">${fl(actorN6(TALL_N6, 0, [{ eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' }, proud], { arms: { L: 'down', R: 'carry' } }), .9)}</g>`;
  law += `<g class="kingN6" data-f="0" transform="${poseN6(AT_N6.king, {})}">${fl(actorN6(KING, 0, [{ eyes: 'open', look: -1, lookDown: true, brows: 'normal', mouth: 'smile' }, { eyes: 'open', look: 1, brows: 'normal', mouth: 'smile' }], { arms: { L: 'stubN6', R: 'stubN6' }, noFore: 'L' }))}</g>`;
  s += `<g data-tap="kingN6" data-px="806" data-py="200">${law}<g class="patN6">${patArmN6(st)}</g></g>`;
  // his sceptre comes down over the short robber's shoulder from behind
  s += `<g class="rodN6" data-tap="kingN6" data-hint="no">${rodArmN6(st.rod)}</g>`;
  // the two who are shaking hands
  let deal = `<g class="shortN6" data-f="0" transform="${poseN6(AT_N6.short, st.short)}">${fl(actorN6(SHORT_N6, -1, [{ eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' }, proud, { eyes: 'wide', brows: 'shock', mouth: 'O' }], { arms: { L: 'stubN6', R: 'hip' }, noFore: 'L' }))}</g>`;
  deal += `<g class="farmerN6" data-f="0" transform="${poseN6(AT_N6.farmer, { rot: 2 })}">${fl(actorN6(FARMER_N6, 1, [{ eyes: 'open', look: 1, brows: 'normal', mouth: 'grin' }, glad], { arms: { L: 'hip', R: 'stubN6' }, noFore: 'R' }))}</g>`;
  s += `<g data-tap="shakeN6" data-px="532" data-py="470">${rct(440, 420, 180, 130, 'transparent', 0, 'none')}${deal}</g>`;
  s += `<g class="gripN6" data-tap="shakeN6" data-hint="no">${handshakeN6(st)}</g>`;
  // nearest to us, what they have dug this morning
  s += g('translate(112,792) scale(1.06)', fl(harvestN6(), .9));
  return s;
}

/* ---------- its taps ---------- */
// Puts everybody where st says.
function drawN6(pg, st) {
  const $ = q => pg.querySelector('.pic ' + q) || pg.querySelector(q), s = Object.assign({}, REST_N6, st);
  $('.shortN6').setAttribute('transform', poseN6(AT_N6.short, s.short)); $('.tallN6').setAttribute('transform', poseN6(AT_N6.tall, s.tall));
  $('.gripN6').innerHTML = handshakeN6(s); $('.patN6').innerHTML = patArmN6(s); $('.rodN6').innerHTML = rodArmN6(s.rod);
  $('.shortN6').setAttribute('data-f', s.shortFace || 0); $('.tallN6').setAttribute('data-f', s.tallFace || 0);
  $('.farmerN6').setAttribute('data-f', s.farmerFace || 0); $('.kingN6').setAttribute('data-f', s.kingFace || 0);
}
// Shake, shake, SHAKE: faster and faster, until the short robber's feet leave
// the ground, and then he is put down again, rather wobbly.
function tapShakeN6(c) {
  const frame = t => {
    if (!t) return drawN6(c.pg, {});
    const size = trackN6(t, [[0, 0], [300, 15], [1300, 20], [2000, 34], [2900, 42], [3150, 0]]);
    // how many times up and down so far: two a second, then four, then five
    const turns = t < 1000 ? t * .002 : t < 2000 ? 2 + (t - 1000) * .0035 : 5.5 + (t - 2000) * .005;
    const off = trackN6(t, [[1900, 0], [2250, 62], [2850, 70], [3120, 0]]), a = turns * Math.PI * 2;
    const lift = Math.max(0, off + Math.sin(a - .5) * size * .5 * (off > 20 ? 1 : 0)), wob = t > 3120 ? Math.sin((t - 3120) / 75) * 5 * (1 - easeN6(t, 3120, 3800)) : 0;
    drawN6(c.pg, {
      hand: [532, 480 - Math.sin(a) * size - off * .9], farmerFace: t > 200 && t < 3500 ? 1 : 0, shortFace: off > 15 || Math.abs(wob) > 1 ? 2 : 0,
      short: { rot: -2 + off * .1 * Math.sin(a - 1.1) + wob, up: .975 + (off > 15 ? .04 : 0) - (t > 3090 && t < 3240 ? .07 : 0), lift }
    });
  };
  playN6(c, 3850, frame, [[60, () => c.pop(470, 590, 'shake, shake,', 32)], [1250, () => c.pop(566, 628, 'shake, SHAKE!', 40)], [2250, () => c.pop(560, 226, 'wheee!', 44)], [3100, () => c.pop(800, 780, 'bump!', 34)]], 2500);
}
// The king gives his blessing: the sceptre on one shoulder, ting!, and a pat
// on the other. Each robber stands up as straight as he can.
function tapKingN6(c) {
  const frame = t => {
    if (!t) return drawN6(c.pg, {});
    const keys = [[0, REST_N6.rod], [300, [672, 212, 2]], [620, [716, 318, -66]], [950, [866, 311, -140]], [1250, [866, 311, -140]], [1520, [716, 318, -66]], [1850, REST_N6.rod]];
    const rod = [0, 1, 2].map(i => trackN6(t, keys.map(([w, v]) => [w, v[i]])));
    const one = easeN6(t, 900, 1040) - easeN6(t, 3500, 4000), two = easeN6(t, 2040, 2180) - easeN6(t, 3500, 4000);
    const over = (at) => t > at && t < at + 420 ? Math.sin((t - at) / 420 * Math.PI) * .025 : 0;
    drawN6(c.pg, {
      rod, pat: trackN6(t, [[1650, 0], [1900, 46], [2080, 0], [2260, 30], [2420, 0]]),
      short: { rot: -2 + 2 * one, up: .975 + .065 * one + over(950), lift: 0 }, tall: { rot: 3 - 3.5 * two, up: .965 + .06 * two + over(2080), lift: 0 },
      shortFace: one > .5 ? 1 : 0, tallFace: two > .5 ? 1 : 0, kingFace: t > 1500 && t < 2700 ? 1 : 0
    });
  };
  playN6(c, 4050, frame, [[980, () => { c.pop(560, 372, 'ting!', 36); c.sparks(770, 424, 12, ['#f3d34a', '#fff4c0', GOLD], 90); }], [2090, () => c.pop(1120, 196, 'pat, pat', 30)], [2650, () => c.pop(806, 66, 'So be it!', 44)]], 2900);
}
function tapPrinceN6(c) {
  c.el.setAttribute('data-f', 1);
  clearTimeout(c.el.backN6);
  c.el.backN6 = setTimeout(() => c.el.setAttribute('data-f', 0), 1500);
  c.pop(140, 240, 'good idea!', 36);
}
// Up pops a hat, and another, and another… and then they all duck at once.
// All but the one behind the little bush, who shuts his eyes instead.
function tapHillsN6(c) {
  const all = [...c.pg.querySelectorAll('.hidN6')], big = c.pg.querySelector('.toobigN6'), top = big.querySelector('.bigtopN6'), hd = big.querySelector('.bigheadN6'), GONE = 3300;
  const frame = t => {
    all.forEach((el, i) => {
      const rest = HIDE_N6[i][5] ? .71 : 0, at = 120 + HIDE_N6[i][6] * 190;
      let up = rest + (1 - rest) * (t > at ? springN6(t, at, at + 260) : 0);
      if (t > GONE) up = 1 - easeN6(t, GONE, GONE + 130) + rest * easeN6(t, 4400 + i * 40, 5000);
      el.setAttribute('transform', hideAtN6(t ? up : rest));
    });
    const stand = t ? springN6(t, 2150, 2450) - easeN6(t, GONE, GONE + 160) : 0, hide = t > GONE && t < 4700;
    top.setAttribute('transform', `translate(0,${f(-stand * 56 + (hide ? 8 : 0))})`);
    hd.setAttribute('transform', `translate(0,${hide ? -116 : -132})`);
    big.classList.toggle('shutN6', hide);
  };
  playN6(c, 5050, frame, [[2200, () => c.pop(560, 168, 'hello!', 36)], [3300, () => c.pop(236, 124, 'DUCK!', 54)]], 2900);
}

/* ---------- beside it: a fair swap ---------- */
// The guard's hand bell, its foot at 0,0.
function bellN6() {
  return pth('M-4 -50 h8 v-22 q-4 -8 -8 0Z', '#8a6038', 2) + pth('M-26 -6 C-16 -14 -18 -46 0 -50 C18 -46 16 -14 26 -6Z', GOLD, 2.2) + rct(-29, -8, 58, 8, '#e0b548', 2, INK, { rx: 4 }) + circ(0, 2, 5, '#8a6a2a', 1.6) + pth('M-9 -18 C-7 -30 -6 -38 -2 -42', 'none', 2.6, 'rgba(255,255,255,.6)', { 'stroke-linecap': 'round' });
}
const SWAP_N6 = { px: 300, py: 132, L: 142, hang: 132 };
// Where the two pans are when the beam tips by a degrees.
function swapPanN6(side, a) {
  const q = a * Math.PI / 180;
  return [SWAP_N6.px + side * SWAP_N6.L * Math.cos(q), SWAP_N6.py + side * SWAP_N6.L * Math.sin(q)];
}
const swapBeamN6 = a => `rotate(${f(a)} ${SWAP_N6.px} ${SWAP_N6.py})`;
const swapAtN6 = (side, a) => `translate(${swapPanN6(side, a).map(f).join(',')})`;
// The farmer on one side and the robbers on the other; between them a balance,
// with supper in the farmer's pan and guarding in the robbers'. It is level:
// each is giving something the other one needs. Tap it, and both pans are
// emptied and the guarding goes back alone (down it goes: not fair!); tap it
// again, and the supper goes back too, and it is level.
function swapVigN6() {
  const { px, py, L, hang } = SWAP_N6, W = 84;
  let s = vigSheet('A Fair Swap', 406, 30);
  s += pth(`M${px - 70} 436 L${px + 70} 436 L${px + 50} 416 L${px - 50} 416Z`, WOOD, 2, SEPIA) + rct(px - 8, py, 16, 284, '#b0844f', 2, SEPIA) + hatchFill(`M${px} ${py} h8 v284 h-8Z`, 'hatch', .5);
  const pan = (side, cls, inner, label) => `<g class="${cls}" transform="${swapAtN6(side, 0)}">${pth(`M0 6 L${-W + 8} ${hang} M0 6 L${W - 8} ${hang}`, 'none', 2, SEPIA)}<g class="load${side < 0 ? 'L' : 'R'}N6">${g(`translate(0,${hang + 2})`, inner)}${note(0, hang + 73, label, 27, 'middle')}</g>${pth(`M${-W} ${hang} Q0 ${hang + 50} ${W} ${hang}Z`, '#c9b48a', 2.2, SEPIA)}${hatchFill(`M0 ${hang} L${W} ${hang} Q42 ${hang + 25} 0 ${hang + 24}Z`, 'hatch', .5)}</g>`;
  s += pan(-1, 'panLN6', g('translate(-18,0) scale(1.3)', soupBowl4({ steamCol: '#a8987a' })) + g('translate(44,0) scale(.86)', loaf4()), 'supper');
  s += pan(1, 'panRN6', g('translate(-22,-80) scale(2.1)', fineLines(lantern(), .8)) + g('translate(36,0) scale(.98)', bellN6()), 'guarding');
  s += `<g class="beamN6">${rct(px - L - 12, py - 7, L * 2 + 24, 14, '#8a6038', 2, SEPIA, { rx: 5 })}${circ(px - L, py, 6, '#6d777e', 1.4, SEPIA)}${circ(px + L, py, 6, '#6d777e', 1.4, SEPIA)}${pth(`M${px - 9} ${py - 6} L${px} ${py - 34} L${px + 9} ${py - 6}Z`, '#9e2b2f', 1.8, SEPIA)}${circ(px, py, 8, GOLD, 1.8, SEPIA)}</g>`;
  // who is giving what: the farmer on the left, the robbers on the right, each
  // with a happy face and a cross one
  const H = (sp, x, y, k, e) => g(`translate(${x},${y}) scale(${k})`, head(sp, 0, 0, 26, e)), ok = { eyes: 'open', brows: 'normal', mouth: 'smile' }, no = { eyes: 'open', brows: 'cross', mouth: 'frown' }, sorry = { eyes: 'open', brows: 'worried', mouth: 'flat' };
  s += `<g class="fairN6">${H(TURNIP_FARMER, 84, 400, 1.12, ok)}${H(ROBBER_TALL_BARE, 538, 392, .9, ok)}${H(ROBBER_SHORT_BARE, 488, 414, 1.0, ok)}${note(300, 472, 'Each gives what the other one needs.', 25, 'middle')}</g>`;
  s += `<g class="unfairN6">${H(TURNIP_FARMER, 84, 400, 1.12, sorry)}${H(ROBBER_TALL_BARE, 538, 392, .9, no)}${H(ROBBER_SHORT_BARE, 488, 414, 1.0, no)}${note(300, 472, 'Guarding for nothing? That’s not fair!', 25, 'middle')}</g>`;
  return `<g class="swapN6" data-tap="swapN6" data-px="300" data-py="250">${rct(20, 20, 560, 464, 'transparent', 0, 'none')}${s}</g>`;
}
function tapSwapN6(c) {
  const el = c.el, $ = q => el.querySelector(q), TIP = 8;
  if (el.busyN6) return;
  // where everything is: how far it tips, and how high above its pan each
  // load is being held (0: in the pan; null: not there at all)
  const put = (tip, left, right) => {
    $('.beamN6').setAttribute('transform', swapBeamN6(tip));
    $('.panLN6').setAttribute('transform', swapAtN6(-1, tip)); $('.panRN6').setAttribute('transform', swapAtN6(1, tip));
    for (const [q, v] of [['.loadLN6', left], ['.loadRN6', right]]) { $(q).style.opacity = v === null ? 0 : Math.max(0, 1 - v / 90); $(q).setAttribute('transform', `translate(0,${f(-(v || 0))})`); }
  };
  const alone = el.classList.contains('aloneN6'), end = () => { el.busyN6 = false; if (alone) put(0, 0, 0); else put(TIP, null, 0); };
  el.busyN6 = true;
  if (!alone) setTimeout(() => el.classList.add('aloneN6'), reduceMotion.matches ? 0 : 950);
  else setTimeout(() => el.classList.remove('aloneN6'), reduceMotion.matches ? 0 : 500);
  if (reduceMotion.matches) { end(); return; }
  const t0 = performance.now(), ms = 1900;
  // the beam swings past its place and back, less each time
  const settle = (t, at, from, to) => t < at ? from : to + (from - to) * Math.cos((t - at) / 130) * Math.exp(-(t - at) / 330);
  const step = now => {
    const t = now - t0;
    if (t >= ms) { end(); return; }
    if (!alone) put(settle(t, 900, 0, TIP), t < 400 ? easeN6(t, 0, 400) * 90 : null, t < 400 ? easeN6(t, 0, 400) * 90 : t < 620 ? null : 90 * (1 - Math.min(1, (t - 620) / 280) ** 2));
    else put(settle(t, 340, TIP, 0), 90 * (1 - Math.min(1, t / 340) ** 2), 0);
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
