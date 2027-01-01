/* =====================================================================
   THE END PAGE · the dream that grows
   The end page stays as it is in 29-end.js: the old lord's house by night,
   one window lit, and the bare mountain under the stars. What is new is the
   dream. Tap the window, and the little green mountain in the thought cloud
   swells until it is as big as the real one and lies over it; trees march
   up it, row after row; an owl comes and settles in one of them. Then it
   all fades, slowly, back to the bare mountain.
   ===================================================================== */

// The real mountain on the end page: its middle, its foot, how wide and high.
const MOUNT_V53 = { x: 620, y: 600, w: 1560, h: 500 };
// The little one in the thought cloud: where it is, and the round picture it is in.
const SMALL_V53 = { x: 350, y: 340, w: 190, h: 110, cy: 300, r: 66 };
const OWLTREE_V53 = { x: 1034, y: 604, h: 128 };
// How high the mountain stands at x.
function ridgeV53(x) {
  const u = (x - MOUNT_V53.x) / MOUNT_V53.w, P = [[-.5, 0], [-.41, .2], [-.33, .45], [-.27, .55], [-.21, .5], [-.11, .78], [0, 1], [.1, .8], [.17, .67], [.25, .7], [.33, .5], [.42, .22], [.5, 0]];
  for (let i = 1; i < P.length; i++) if (u <= P[i][0]) return mixV45(P[i - 1][1], P[i][1], clampV45((u - P[i - 1][0]) / (P[i][0] - P[i - 1][0])));
  return 0;
}
// The trees that come marching, from the foot of the mountain to just under
// its snow: [x, y, height, when it comes (0 to 1)], the highest first.
const MARCH_V53 = (() => {
  const r = rng(531), out = [];
  for (let row = 0; row < 11; row++) {
    const v = .02 + row * .073, n = Math.round(1160 / (64 - row * 3.4));
    for (let i = 0; i < n; i++) {
      const x = 20 + (i + .5 + (r() - .5) * .7) * 1160 / n, y = MOUNT_V53.y - (v + (r() - .5) * .04) * MOUNT_V53.h;
      if (v > ridgeV53(x) * .8) continue;
      out.push([x, y, 68 - row * 3.8 + r() * 12, clampV45(row / 11 + r() * .1)]);
    }
  }
  return out.sort((a, b) => a[1] - b[1]);
})();
// One tree by moonlight, its foot at 0,0: a fir, or a round one.
function nightTreeV53(h, round, shade) {
  const c = ['#3f6b4c', '#4a7a52', '#37604a'][shade], d = '#1f3a34', t = '#4a3a3a';
  if (round) return pth(`M${f(-h * .05)} 2 L${f(-h * .03)} ${f(-h * .5)} L${f(h * .03)} ${f(-h * .5)} L${f(h * .05)} 2Z`, t, 1.8, d) + pth(`M${f(-h * .3)} ${f(-h * .42)} C${f(-h * .46)} ${f(-h * .62)} ${f(-h * .3)} ${f(-h * .82)} ${f(-h * .16)} ${f(-h * .84)} C${f(-h * .06)} ${f(-h * 1.04)} ${f(h * .2)} ${f(-h)} ${f(h * .2)} ${f(-h * .82)} C${f(h * .42)} ${f(-h * .78)} ${f(h * .44)} ${f(-h * .5)} ${f(h * .28)} ${f(-h * .42)} C${f(h * .14)} ${f(-h * .3)} ${f(-h * .14)} ${f(-h * .3)} ${f(-h * .3)} ${f(-h * .42)}Z`, c, 2, d) + pth(`M${f(-h * .22)} ${f(-h * .66)} q${f(h * .06)} ${f(-h * .12)} ${f(h * .18)} ${f(-h * .1)}`, 'none', 2, '#7fa77c');
  return pth(`M${f(-h * .04)} 2 V${f(-h * .2)} H${f(h * .04)} V2Z`, t, 1.8, d) + pth(`M0 ${f(-h)} L${f(h * .2)} ${f(-h * .6)} L${f(h * .11)} ${f(-h * .6)} L${f(h * .29)} ${f(-h * .14)} L${f(-h * .29)} ${f(-h * .14)} L${f(-h * .11)} ${f(-h * .6)} L${f(-h * .2)} ${f(-h * .6)}Z`, c, 2, d) + pth(`M${f(-h * .03)} ${f(-h * .84)} L${f(-h * .11)} ${f(-h * .66)}`, 'none', 2, '#7fa77c');
}
// The mountain as he dreams it, as big as the real one, and hidden until
// the window is tapped.
function greenV53() {
  const M = MOUNT_V53, T = OWLTREE_V53, r = rng(77);
  let s = `<clipPath id="ringV53"><circle class="ringV53" cx="350" cy="300" r="66"/></clipPath><g clip-path="url(#ringV53)"><rect class="skyV53" x="-10" y="-10" width="1220" height="820" fill="#a9d3ea"/><g class="mountV53">${p5Night(northMountain(M.x, M.y, M.w, M.h), .62)}</g></g>`;
  s += MARCH_V53.map(([x, y, h]) => `<g class="treeV53">${nightTreeV53(h, r() < .42, Math.floor(r() * 3))}</g>`).join('');
  s += `<g class="owltreeV53">${nightTreeV53(T.h, true, 1)}</g><g class="owlV53">${p5Night(p5EndOwl(), .2)}</g>`;
  return `<g class="greenV53" style="pointer-events:none;display:none">${s}</g>`;
}
function p5EndSceneV53() {
  // the picture of the end page, with the dreamed mountain laid over the
  // real one, behind the lawn and the house
  const s = p5EndScene(), at = s.lastIndexOf('<path', s.indexOf('M-10 588'));
  return s.slice(0, at) + greenV53() + s.slice(at);
}

/* ---------- what happens ---------- */

// The dream, t seconds in; gone: how far it has faded again.
function dreamAtV53(pg, t) {
  const q = s => pg.querySelector(s), M = MOUNT_V53, S = SMALL_V53, gone = partV45(t, 8.4, 12);
  // the little puffs, and the cloud
  const swell = partV45(t, 2.3, 4.9), off = partV45(t, 2.3, 3);
  ['a', 'b', 'c', 'd'].forEach((k, i) => {
    const el = q('.pE5' + k), u = partV45(t, i * .22, i * .22 + .5);
    el.style.opacity = f(100 * u * (1 - off)) / 100;
    el.style.transform = `scale(${f(100 * (.4 + .6 * u + .3 * off * (k === 'd'))) / 100})`;
  });
  // the mountain in it, growing till it lies over the real one
  const all = q('.greenV53');
  seenV45(all, t > 2.25);
  if (t <= 2.25) return;
  all.style.opacity = f(100 * partV45(t, 2.25, 2.75) * (1 - gone)) / 100;
  const k = mixV45(S.w / M.w, 1, swell), ky = mixV45(S.h / M.h, 1, swell), x = mixV45(S.x, M.x, swell), y = mixV45(S.y, M.y, swell);
  q('.mountV53').setAttribute('transform', `translate(${f(x)},${f(y)}) scale(${k.toFixed(4)},${ky.toFixed(4)}) translate(${-M.x},${-M.y})`);
  const ring = q('.ringV53');
  ring.setAttribute('cx', f(x)); ring.setAttribute('cy', f(mixV45(S.cy, 400, swell))); ring.setAttribute('r', f(mixV45(S.r, 860, swell * swell * .6 + swell * .4)));
  q('.skyV53').style.opacity = f(100 * (1 - partV45(t, 2.3, 3.7))) / 100;
  // the trees, marching up it row after row
  pg.querySelectorAll('.treeV53').forEach((el, i) => {
    const [tx, ty, h, when] = MARCH_V53[i], a = 3.7 + when * 2.3, u = partV45(t, a, a + .55);
    seenV45(el, u > 0);
    if (u > 0) putV45(el, tx, ty + 10 * (1 - u), Math.sin(u * Math.PI * 2) * 5 * (1 - u), u * (1 + .14 * Math.sin(u * Math.PI)));
  });
  const T = OWLTREE_V53, v = partV45(t, 3.6, 4.4), owl = q('.owlV53'), fly = partV45(t, 5.5, 7.1);
  putV45(q('.owltreeV53'), T.x, T.y, 0, Math.max(.01, v));
  // the owl, gliding in to the top of its tree
  seenV45(owl, t > 5.5);
  putV45(owl, mixV45(1240, T.x + 4, fly), mixV45(300, T.y - T.h * .9, fly) + Math.sin(fly * Math.PI) * 26, -14 * Math.sin(fly * Math.PI), .86, .86);
  const w = q('.owlV53 .wingsE5');
  w.style.opacity = t < 7.3 ? 1 : 0;
  w.setAttribute('transform', `translate(0,-34) scale(1,${f(100 * (fly < .96 ? .8 + .5 * Math.sin(t * 11) : .8)) / 100}) translate(0,34)`);
}
// Tap the window: he dreams, and the dream grows.
function tapDreamV53(c) {
  const pg = c.pg;
  if (pg.playingV45) return;
  if (reduceMotion.matches) {
    const on = pg.querySelector('.greenV53').style.display === 'none';
    dreamAtV53(pg, on ? 8.3 : 0);
    return;
  }
  playV45(pg, 12, t => dreamAtV53(pg, t), () => dreamAtV53(pg, 0));
  c.pop(350, 190, 'one day…', 34, 1100);
}
