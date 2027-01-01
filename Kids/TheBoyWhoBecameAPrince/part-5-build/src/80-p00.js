/* =====================================================================
   THE COVER: each king's animal comes up behind him
   - small helpers for playing a scene, used by this page, 1, 2 and 8
   - the banner, with the animals waiting behind it
   - what each tap does
   ===================================================================== */

/* ---------- playing a scene ---------- */

// Plays a small scene once: frame(t) is called over and over with the time
// in milliseconds, up to ms; cues are [when, what to do]; end puts everything
// back. Only one scene at a time on a page: a tap during it does nothing.
// With reduced motion there is no movement: the picture simply changes to
// the one at the time `still`, with that moment's words, and changes back.
function sceneV0(c, ms, frame, cues, end, still) {
  const pg = c.pg;
  if (pg.sceneV0) return;
  let over = false;
  const stop = () => { if (over) return; over = true; pg.sceneV0 = null; end(); };
  pg.sceneV0 = stop;
  if (reduceMotion.matches) {
    frame(still);
    cues.filter(q => q[2]).forEach(q => q[1]());
    setTimeout(stop, 2400);
    return;
  }
  const t0 = performance.now();
  let next = 0;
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
// How far between a and b we are at time t (0 to 1), starting and stopping
// gently.
function easeV0(t, a, b) {
  const u = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return u * u * (3 - 2 * u);
}
// A value that moves through a list of [time, value].
function trackV0(t, keys) {
  let v = keys[0][1];
  for (let i = 1; i < keys.length; i++) v += (keys[i][1] - keys[i - 1][1]) * easeV0(t, keys[i - 1][0], keys[i][0]);
  return v;
}
// The same drawing in several versions (a face smiling, a face surprised),
// only the first of them showing. list: { name: drawing }.
function versionsV0(what, list) {
  return Object.keys(list).map((name, i) => `<g data-what="${what}" data-is="${name}"${i ? ' style="display:none"' : ''}>${list[name]}</g>`).join('');
}
// Shows one of those versions and hides the others.
function pickV0(root, what, name) {
  root.querySelectorAll(`[data-what="${what}"]`).forEach(e => { e.style.display = e.dataset.is === name ? '' : 'none'; });
}

/* ---------- the cover ---------- */

// Each king's animal, waiting below the woven grass until he is tapped: where
// it comes up (x, and its feet, y, when it is right up), how far down it
// waits, and how big it is. The kings are where they always were.
const BEASTS_V0 = {
  foodC5: { x: 526, y: 330, down: 210, k: .82 },
  coinsC5: { x: 602, y: 240, down: 236, k: .72 },
  wisdomC5: { x: 700, y: 336, down: 230, k: .7 }
};
// The three animals, woven: the squirrel with his cheeks stuffed full, the
// lion's enormous head, and the owl, whose head is drawn by owlHeadV0 so that
// it can turn. They come up behind the kings, in front of the bare linen.
function beastsV0() {
  const draw = {
    foodC5: tpSquirrel({ pose: 'stand', cheeks: 1, eyes: 'big' }),
    coinsC5: `<g class="maneV0">${tpLionMane()}</g>` + versionsV0('lionV0', { shut: tpLionFace({ eyes: 'shut' }), open: tpLionFace({}), wink: tpLionFace({ eyes: 'one' }) }),
    wisdomC5: tpOwl({}).replace(/<g transform="translate\(0,-214\)">[\s\S]*$/, '') + `<g class="owlHeadV0" transform="translate(0,-214)">${owlHeadV0(0)}</g>`
  };
  return Object.keys(BEASTS_V0).map(key => {
    const B = BEASTS_V0[key];
    return `<g class="beastV0" data-beast="${key}" transform="translate(${B.x},${B.y + B.down})" style="display:none"><g transform="scale(${B.k})">${draw[key]}</g></g>`;
  }).join('');
}
// Her head, turned a degrees.
const owlHeadV0 = a => tpOwlHead({ turn: a }, 'walnut1', 'lime');
// The tapestry banner, as p5CoverBanner draws it, with the animals between
// the linen and the grass.
function bannerV0() {
  const B = P5_COVER_BANNER, whole = p5CoverBanner(), grass = whole.indexOf('<path');
  const x0 = P5_COVER.cx - P5_COVER.R, w = P5_COVER.R * 2;
  // (they stop at the grass: what is below it is the woven band)
  return whole.slice(0, grass) + `<clipPath id="linenV0"><rect x="${x0}" y="90" width="${w}" height="${B.ground - 90}"/></clipPath><g clip-path="url(#linenV0)" pointer-events="none">${beastsV0()}</g>` + whole.slice(grass);
}
// The cover: everything as it was, with the animals hiding in the banner.
function p5CoverV0() {
  const was = p5CoverBanner(), cover = p5Cover();
  if (!cover.includes(was)) throw new Error('the cover’s banner has changed: the animals need a look');
  return cover.replace(was, () => bannerV0());
}
// Tap a king: he holds up his gift and says what it is, and up behind him
// comes his animal. The squirrel pops up and munches with his cheeks full; the
// lion rises, slowly, opens his eyes and winks; the owl's head turns right
// round to the back, and comes round again. Then down they go.
function tapGiftV0(c) {
  const key = c.el.dataset.tap, K = P5_COVER_KINGS.find(k => k.tap === key), B = BEASTS_V0[key], svg = c.svg, ms = 3900;
  const beast = svg.querySelector(`[data-beast="${key}"]`), cheek = beast.querySelector('.beastcheek'), owl = beast.querySelector('.owlHeadV0');
  const lion = key === 'coinsC5', up = lion ? 1000 : 520;
  let turned = 0;
  sceneV0(c, ms, t => {
    beast.style.display = '';
    c.el.classList.add('heldV0');
    // up, a little too far, and settling; and down again at the end
    const u = Math.max(0, Math.min(1, (t - 150) / up)) - 1, over = lion ? easeV0(t, 150, 150 + up) : 1 + 2.7 * u * u * u + 1.7 * u * u;
    const y = B.down * (1 - over + easeV0(t, ms - 600, ms - 60));
    beast.setAttribute('transform', `translate(${B.x},${f(B.y + y)})`);
    if (cheek) cheek.setAttribute('transform', t > 800 && t < 3100 ? `translate(${f(3.4 * Math.sin(t / 62))},${f(3 * Math.cos(t / 62))})` : '');
    if (owl) {
      const a = Math.round(trackV0(t, [[900, 0], [1700, 180], [2200, 180], [3000, 0]]) / 4) * 4;
      if (a !== turned) { turned = a; owl.innerHTML = owlHeadV0(a); }
    }
  }, [
    [200, () => c.pop(K.x, 408, K.word, 44), true],
    ...(lion ? [[1250, () => pickV0(beast, 'lionV0', 'open'), true], [2200, () => pickV0(beast, 'lionV0', 'wink')], [2600, () => pickV0(beast, 'lionV0', 'open')], [3200, () => pickV0(beast, 'lionV0', 'shut')]] : []),
    ...(key === 'foodC5' ? [[2000, () => c.pop(K.x + 20, 408, 'munch munch…', 36)]] : []),
    ...(owl ? [[2300, () => c.pop(K.x - 10, 408, 'hoo-hoo!', 36)]] : [])
  ], () => {
    beast.style.display = 'none';
    beast.setAttribute('transform', `translate(${B.x},${B.y + B.down})`);
    c.el.classList.remove('heldV0');
    if (cheek) cheek.setAttribute('transform', '');
    if (owl) owl.innerHTML = owlHeadV0(0);
    if (lion) pickV0(beast, 'lionV0', 'shut');
  }, 1750);
}
