/* =====================================================================
   PAGE 50 · his own tail
   The picture is pTail5, in 55-truth.js. Only the chase is new: he used to
   be one flat drawing turned on its edge. Now he runs round and round on all
   fours, and is drawn from every side: from his right, from in front, from
   his left and from behind.
   ===================================================================== */

const TAILBANDS_V50 = d => limb(d, 9, CAT.fur) + pth(d, 'none', 9, CAT.dark, { 'stroke-dasharray': '4 11', 'stroke-linecap': 'butt' });
// Running straight at us, his tail curling round from behind him, just out of reach.
function chaseFrontV50() {
  const F = CAT.fur, W = CAT.white;
  let s = TAILBANDS_V50('M16 -46 C52 -44 68 -76 58 -102 C50 -122 26 -124 30 -104');
  for (const k of [-1, 1]) s += g(k > 0 ? 'translate(33,-14) rotate(-24)' : 'translate(-31,-9) rotate(18)', limb('M0 -24 L0 0', 11, LEATHER.boot) + ell(0, 4, 10, 7, LEATHER.boot, 2.2) + pth('M-9 8 Q0 12 9 8', 'none', 2.6, LEATHER.sole) + pth('M-9 -22 L9 -22 L8 -13 L-8 -13Z', LEATHER.cuff, 1.8));
  s += pth('M-29 -30 C-34 -62 -16 -76 0 -76 C16 -76 34 -62 29 -30 C22 -16 -22 -16 -29 -30Z', F, 2.4) + pth('M-28 -44 q8 -4 13 0 M28 -44 q-8 -4 -13 0 M-27 -34 q8 -3 12 1 M27 -34 q-8 -3 -12 1', 'none', 2.2, CAT.dark);
  s += pth('M-13 -62 C-20 -40 -12 -24 0 -22 C12 -24 20 -40 13 -62Z', W, 0, 'none');
  s += limb('M-15 -34 L-19 -8', 10, F) + ell(-20, -5, 8, 6.4, W, 1.7) + limb('M15 -36 L24 -24', 10, F) + ell(26, -21, 8, 7, W, 1.7);
  return s + g('rotate(10 0 -74)', catHead(0, -78, 21, 'bright', false, 'gasp'));
}
// Running away from us: his stripy back, the soles of his boots, and his ears beyond.
function chaseBackV50() {
  const F = CAT.fur, D = CAT.dark, W = CAT.white;
  let s = limb('M-16 -44 L-30 -40', 9, F) + ell(-33, -39, 6.4, 5.4, W, 1.7) + limb('M16 -46 L27 -54', 9, F) + ell(30, -56, 6.4, 5.4, W, 1.7);
  // his head from behind
  s += g('rotate(-12 0 -76)', [-1, 1].map(k => pth(`M${k * 19} -88 L${k * 17} -112 L${k * 3} -99Z`, F, 2.2)).join('') + ell(0, -82, 20, 17.4, F, 2.2) + pth('M0 -98 L0 -89 M-6 -97 L-5 -90 M6 -97 L5 -90', 'none', 2, D));
  s += pth('M-28 -34 C-32 -62 -18 -74 0 -74 C18 -74 32 -62 28 -34 C22 -18 -22 -18 -28 -34Z', F, 2.4);
  s += pth('M0 -70 L0 -52 M-20 -60 q9 3 11 11 M20 -60 q-9 3 -11 11 M-27 -46 q10 1 13 8 M27 -46 q-10 1 -13 8', 'none', 2.2, D);
  // one boot pushing off, its sole to us; the other down
  s += bootLeg([-13, -34], [-16, -28], [-18, -8], 0);
  s += limb('M14 -34 L24 -22', 15, F) + g('translate(30,-16) rotate(-38)', limb('M0 -12 L0 0', 12, LEATHER.boot) + ell(0, 6, 9, 11, LEATHER.boot, 2.2) + ell(0, 7, 6.4, 8.6, LEATHER.sole, 0, 'none') + pth('M-10 -14 L10 -14 L9 -5 L-9 -5Z', LEATHER.cuff, 1.8));
  return s + TAILBANDS_V50('M0 -42 C-10 -60 -48 -62 -54 -88 C-58 -112 -34 -124 -22 -108');
}
// How many times round, how long it takes, and how big the circle is.
const ROUND_V50 = { turns: 5, secs: 2.28, rx: 74, ry: 24 };
function pTailV50() {
  const B = BOOTS_Tail5, at = d => g(`translate(${B.x},${B.y}) scale(${B.k})`, fineLines(d, .5)), old = `<g class="turnTail5">${at(chaseTail5())}</g>`;
  const view = (n, d) => `<g class="v${n}V50"${n ? ' style="display:none"' : ''}>${at(d)}</g>`;
  // (the robin sits on the books behind him, so that Boots runs in front of it)
  const him = '<g data-tap="chaseTail5"';
  return pTail5().replace(him, crownRobin(...ROBIN_Tail5) + him).replace(old, `<g class="roundV50">${view(0, chaseTail5())}${view(1, chaseFrontV50())}${view(2, g('scale(-1,1)', chaseTail5()))}${view(3, chaseBackV50())}</g>`);
}
// Where he is on the circle, t seconds after he starts: on the far side he
// runs to the right; then at us; then to the left; then away.
function roundAtV50(pg, t) {
  const R = ROUND_V50, a = -90 + 360 * R.turns * clampV45(t / R.secs), rad = a * Math.PI / 180, v = Math.floor(((a + 90 + 45) % 360) / 90);
  const el = pg.querySelector('.roundV50'), far = 1 + .07 * Math.sin(rad), hop = Math.abs(Math.sin(rad * 2)) * 14;
  for (let i = 0; i < 4; i++) seenV45(el.children[i], i === v);
  el.setAttribute('transform', `translate(${f(520 * (1 - far) + R.rx * Math.cos(rad))},${f(716 * (1 - far) + R.ry * Math.sin(rad) - 8 - hop)}) scale(${far.toFixed(3)})`);
}
function tapChaseV50(c) {
  if (c.el.classList.contains('dizzyTail5')) return;
  tapChaseTail5(c);
  if (reduceMotion.matches) return;
  const t0 = performance.now(), pg = c.pg;
  const step = now => {
    if (!pg.isConnected) return;
    const t = Math.max(0, (now - t0) / 1000);
    roundAtV50(pg, Math.min(t, ROUND_V50.secs));
    if (t < ROUND_V50.secs) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
const TAPS_V50 = { chaseTail5: tapChaseV50 };
const NOTE_V50 = NOTE_Tail5.replace('he chases his tail, “round and round and…”,', 'he chases his tail on all fours, “round and round and…”, now from the side, now straight at us, now from the other side, now from behind;') ;
