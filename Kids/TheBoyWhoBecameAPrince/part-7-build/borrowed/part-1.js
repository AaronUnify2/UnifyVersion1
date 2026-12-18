/* =====================================================================
   BORROWED FROM PART ONE: a copy, made by tools/borrow.mjs from
   part-1.html at commit f872d59, on 2026-12-18.
   Do not edit it here: Part One is where these are drawn. To change what
   is taken, edit borrow.json and run: node tools/borrow.mjs part-1.html
   Asked for:
     sceneP1 (as p1Scene1), vigP1 (as p1Vig1), sceneP29 (as p1Scene35),
     boySit (as boySit1), bootsCat (as bootsCat1), head (as head1),
     face (as face1), catHead (as catHead1)
   Taken with them:
     snowArm, snowfall
   Note: styled as Part Three styles them, not as in part-1.html:
     .chead, .alteyes, .spin, .fall, .twinkle, .count
   want: {"sceneP1":"p1Scene1","vigP1":"p1Vig1","sceneP29":"p1Scene35","boySit":"boySit1","bootsCat":"bootsCat1","head":"head1","face":"face1","catHead":"catHead1"}
   ===================================================================== */
// A face. eyes: open | down | wide | closed. brows: normal | puzzled | shock.
// mouth: smile | small | O | puzzled | grin.
function face1(cx, cy, r, e = {}) {
  const eyes = e.eyes || 'open', brows = e.brows || 'normal', mouth = e.mouth || 'smile';
  let s = '';
  s += circ(cx - r * .56, cy + r * .32, r * .18, '#e88f7e', 0, 'none', { opacity: .45 });
  s += circ(cx + r * .56, cy + r * .32, r * .18, '#e88f7e', 0, 'none', { opacity: .45 });
  for (const side of [-1, 1]) {
    const ex = cx + side * r * .36, ey = cy + r * .02;
    if (eyes === 'open') s += ell(ex, ey, r * .09, r * .12, INK, 0, 'none') + circ(ex + r * .03, ey - r * .04, r * .03, '#fff', 0, 'none');
    else if (eyes === 'up') s += ell(ex, ey, r * .15, r * .17, '#fff', 1.2) + ell(ex + r * .03, ey - r * .07, r * .08, r * .1, INK, 0, 'none');
    else if (eyes === 'wide') s += ell(ex, ey, r * .16, r * .19, '#fff', 1.4) + circ(ex, ey + r * .02, r * .08, INK, 0, 'none');
    else if (eyes === 'down') s += pth(`M${f(ex - r * .13)} ${f(ey + r * .02)} Q${f(ex)} ${f(ey + r * .12)} ${f(ex + r * .13)} ${f(ey + r * .02)}`, 'none', Math.max(1.4, r * .07));
    else s += pth(`M${f(ex - r * .13)} ${f(ey)} Q${f(ex)} ${f(ey + r * .1)} ${f(ex + r * .13)} ${f(ey)}`, 'none', Math.max(1.4, r * .07));
    // eyebrows
    let by = ey - r * .3, tilt = 0;
    if (brows === 'shock') by = ey - r * .42;
    if (brows === 'puzzled') { if (side < 0) by = ey - r * .44; else tilt = r * .07; }
    s += pth(`M${f(ex - r * .15)} ${f(by + (side > 0 ? -tilt : tilt))} Q${f(ex)} ${f(by - r * .08)} ${f(ex + r * .15)} ${f(by + (side > 0 ? tilt : -tilt))}`, 'none', Math.max(1.3, r * .06));
  }
  if (e.old) {
    s += pth(`M${f(cx - r * .3)} ${f(cy - r * .6)} q${f(r * .3)} ${f(-r * .08)} ${f(r * .6)} 0 M${f(cx - r * .22)} ${f(cy - r * .72)} q${f(r * .22)} ${f(-r * .06)} ${f(r * .44)} 0`, 'none', 1.1, SEPIA, { opacity: .6 });
    for (const side of [-1, 1]) s += pth(`M${f(cx + side * r * .56)} ${f(cy - r * .06)} l${f(side * r * .14)} ${f(-r * .06)} M${f(cx + side * r * .56)} ${f(cy + r * .06)} l${f(side * r * .14)} ${f(r * .04)}`, 'none', 1, SEPIA, { opacity: .6 });
  }
  s += pth(`M${f(cx - r * .05)} ${f(cy + r * .16)} q${f(r * .07)} ${f(r * .07)} ${f(r * .12)} 0`, 'none', Math.max(1.2, r * .05));
  const my = cy + r * .44;
  if (mouth === 'smile') s += pth(`M${f(cx - r * .2)} ${f(my - r * .04)} Q${f(cx)} ${f(my + r * .14)} ${f(cx + r * .2)} ${f(my - r * .04)}`, 'none', Math.max(1.4, r * .07));
  else if (mouth === 'grin') s += pth(`M${f(cx - r * .24)} ${f(my - r * .06)} Q${f(cx)} ${f(my + r * .26)} ${f(cx + r * .24)} ${f(my - r * .06)}Z`, '#fff', Math.max(1.3, r * .06));
  else if (mouth === 'O') s += ell(cx, my + r * .04, r * .1, r * .15, '#7a2a24', Math.max(1.3, r * .06));
  else if (mouth === 'frown') s += pth(`M${f(cx - r * .2)} ${f(my + r * .08)} Q${f(cx)} ${f(my - r * .1)} ${f(cx + r * .2)} ${f(my + r * .08)}`, 'none', Math.max(1.4, r * .07));
  else if (mouth === 'puzzled') s += pth(`M${f(cx - r * .14)} ${f(my)} q${f(r * .08)} ${f(-r * .06)} ${f(r * .14)} 0 t${f(r * .14)} ${f(-r * .02)}`, 'none', Math.max(1.4, r * .07));
  else s += ln(cx - r * .1, my, cx + r * .1, my, INK, Math.max(1.4, r * .07));
  if (e.specs) {
    s += circ(cx - r * .36, cy + r * .02, r * .24, 'rgba(255,255,255,.2)', Math.max(1.2, r * .06)) + circ(cx + r * .36, cy + r * .02, r * .24, 'rgba(255,255,255,.2)', Math.max(1.2, r * .06));
    s += pth(`M${f(cx - r * .12)} ${f(cy)} Q${f(cx)} ${f(cy - r * .08)} ${f(cx + r * .12)} ${f(cy)}`, 'none', Math.max(1.2, r * .06));
  }
  if (e.sweat) for (const [dx, dy, k] of [[1.02, -.62, 1], [1.2, -.2, .8], [-1.1, -.5, .7]]) {
    const x = cx + dx * r, y = cy + dy * r, q = r * .16 * k;
    s += pth(`M${f(x)} ${f(y - q * 1.6)} Q${f(x + q)} ${f(y - q * .2)} ${f(x)} ${f(y + q * .6)} Q${f(x - q)} ${f(y - q * .2)} ${f(x)} ${f(y - q * 1.6)}Z`, '#bfe0f2', 1.2, '#4a7a9a');
  }
  return s;
}

// Head, hair, beard and hat for anyone.
function head1(sp, cx, cy, r, expr) {
  let s = circ(cx - r * .98, cy + r * .1, r * .2, sp.skin, 2) + circ(cx + r * .98, cy + r * .1, r * .2, sp.skin, 2);
  s += circ(cx, cy, r, sp.skin, 2.5);
  if (sp.hairStyle === 'tousled') {
    s += pth(`M${f(cx - r * 1.06)} ${f(cy + r * .18)} C${f(cx - r * 1.24)} ${f(cy - r * .9)} ${f(cx - r * .42)} ${f(cy - r * 1.38)} ${f(cx + r * .2)} ${f(cy - r * 1.22)} C${f(cx + r * .92)} ${f(cy - r * 1.16)} ${f(cx + r * 1.28)} ${f(cy - r * .5)} ${f(cx + r * 1.06)} ${f(cy + r * .18)} L${f(cx + r * .86)} ${f(cy - r * .24)} L${f(cx + r * .62)} ${f(cy - r * .46)} L${f(cx + r * .44)} ${f(cy - r * .3)} L${f(cx + r * .2)} ${f(cy - r * .56)} L${f(cx)} ${f(cy - r * .34)} L${f(cx - r * .26)} ${f(cy - r * .56)} L${f(cx - r * .46)} ${f(cy - r * .3)} L${f(cx - r * .7)} ${f(cy - r * .5)} L${f(cx - r * .86)} ${f(cy - r * .2)}Z`, sp.hair, 2.5);
    s += pth(`M${f(cx - r * .5)} ${f(cy - r * .95)} q${f(r * .25)} ${f(-r * .12)} ${f(r * .5)} ${f(r * .05)} M${f(cx + r * .2)} ${f(cy - r * 1.02)} q${f(r * .25)} ${f(r * .02)} ${f(r * .42)} ${f(r * .2)}`, 'none', 1.5, '#5a3418');
  } else {
    s += pth(`M${f(cx - r * 1.03)} ${f(cy - r * .02)} C${f(cx - r * 1.08)} ${f(cy - r * 1.18)} ${f(cx + r * 1.08)} ${f(cy - r * 1.18)} ${f(cx + r * 1.03)} ${f(cy - r * .02)} L${f(cx + r * .9)} ${f(cy - r * .38)} Q${f(cx)} ${f(cy - r * .72)} ${f(cx - r * .9)} ${f(cy - r * .38)}Z`, sp.hair, 2.5);
  }
  if (sp.beard) {
    s += pth(`M${f(cx - r * .98)} ${f(cy - r * .05)} C${f(cx - r * .98)} ${f(cy + r * 1.08)} ${f(cx + r * .98)} ${f(cy + r * 1.08)} ${f(cx + r * .98)} ${f(cy - r * .05)} L${f(cx + r * .76)} ${f(cy + r * .12)} Q${f(cx + r * .5)} ${f(cy + r * .66)} ${f(cx)} ${f(cy + r * .64)} Q${f(cx - r * .5)} ${f(cy + r * .66)} ${f(cx - r * .76)} ${f(cy + r * .12)}Z`, sp.hair, 2.5);
  }
  s += face1(cx, cy, r, expr);
  if (sp.beard) s += pth(`M${f(cx - r * .28)} ${f(cy + r * .36)} Q${f(cx)} ${f(cy + r * .24)} ${f(cx + r * .28)} ${f(cy + r * .36)}`, 'none', r * .12, sp.hair);
  if (sp.hat === 'nightcap') {
    s += pth(`M${f(cx - r * 1.06)} ${f(cy - r * .3)} C${f(cx - r * .9)} ${f(cy - r * 1.5)} ${f(cx + r * .6)} ${f(cy - r * 1.75)} ${f(cx + r * 1.5)} ${f(cy - r * .95)} C${f(cx + r * 1.9)} ${f(cy - r * .55)} ${f(cx + r * 1.95)} ${f(cy + r * .1)} ${f(cx + r * 1.75)} ${f(cy + r * .45)} C${f(cx + r * 1.45)} ${f(cy - r * .25)} ${f(cx + r * 1.2)} ${f(cy - r * .45)} ${f(cx + r * 1.04)} ${f(cy - r * .32)} Q${f(cx)} ${f(cy - r * .62)} ${f(cx - r * 1.06)} ${f(cy - r * .3)}Z`, '#4a6f8e', 2.2, SEPIA);
    s += hatchFill(`M${f(cx + r * .4)} ${f(cy - r * 1.3)} C${f(cx + r * 1.2)} ${f(cy - r * 1.2)} ${f(cx + r * 1.9)} ${f(cy - r * .4)} ${f(cx + r * 1.75)} ${f(cy + r * .45)} C${f(cx + r * 1.45)} ${f(cy - r * .25)} ${f(cx + r * 1.2)} ${f(cy - r * .45)} ${f(cx + r * 1.04)} ${f(cy - r * .32)}Z`, 'hatch', .5);
    s += pth(`M${f(cx - r * 1.08)} ${f(cy - r * .26)} Q${f(cx)} ${f(cy - r * .58)} ${f(cx + r * 1.06)} ${f(cy - r * .28)} L${f(cx + r * 1.04)} ${f(cy - r * .48)} Q${f(cx)} ${f(cy - r * .8)} ${f(cx - r * 1.04)} ${f(cy - r * .46)}Z`, '#34536c', 1.6, SEPIA);
    s += ln(cx + r * 1.76, cy + r * .45, cx + r * 1.8, cy + r * .8, SEPIA, 2) + ell(cx + r * 1.8, cy + r * .9, r * .1, r * .16, '#34536c', 1.4, SEPIA);
  }
  if (sp.hat === 'tall') s += tallHat(cx, cy, r, sp.hatCol);
  if (sp.hat === 'bonnet') {
    s += pth(`M${f(cx - r * 1.22)} ${f(cy + r * .42)} A${f(r * 1.32)} ${f(r * 1.32)} 0 1 1 ${f(cx + r * 1.22)} ${f(cy + r * .42)} L${f(cx + r * .96)} ${f(cy + r * .3)} A${f(r * 1.02)} ${f(r * 1.02)} 0 1 0 ${f(cx - r * .96)} ${f(cy + r * .3)}Z`, sp.hatCol || '#f4ecd6', 2.2);
    s += pth(`M${f(cx - r * .9)} ${f(cy + r * .5)} Q${f(cx - r * .3)} ${f(cy + r * 1.2)} ${f(cx)} ${f(cy + r * 1.12)} Q${f(cx + r * .3)} ${f(cy + r * 1.2)} ${f(cx + r * .9)} ${f(cy + r * .5)}`, 'none', 1.6, '#9e2b2f');
  }
  if (sp.hat === 'cap') {
    s += pth(`M${f(cx - r * 1.06)} ${f(cy - r * .3)} Q${f(cx - r * 1.04)} ${f(cy - r * 1.24)} ${f(cx + r * .1)} ${f(cy - r * 1.2)} Q${f(cx + r * 1.08)} ${f(cy - r * 1.1)} ${f(cx + r * 1.06)} ${f(cy - r * .42)} Q${f(cx + r * 1.62)} ${f(cy - r * .34)} ${f(cx + r * 1.56)} ${f(cy - r * .16)} L${f(cx + r * .9)} ${f(cy - r * .22)} Q${f(cx)} ${f(cy - r * .56)} ${f(cx - r * 1.06)} ${f(cy - r * .3)}Z`, sp.hatCol || '#6b5a44', 2.2);
  }
  if (sp.hat === 'straw') {
    s += ell(cx, cy - r * .55, r * 1.75, r * .36, '#e6c873', 2.5);
    s += pth(`M${f(cx - r * .86)} ${f(cy - r * .58)} L${f(cx - r * .76)} ${f(cy - r * 1.4)} Q${f(cx)} ${f(cy - r * 1.62)} ${f(cx + r * .76)} ${f(cy - r * 1.4)} L${f(cx + r * .86)} ${f(cy - r * .58)}Z`, '#e6c873', 2.5);
    s += pth(`M${f(cx - r * .84)} ${f(cy - r * .78)} Q${f(cx)} ${f(cy - r * .66)} ${f(cx + r * .84)} ${f(cy - r * .78)} L${f(cx + r * .82)} ${f(cy - r * .98)} Q${f(cx)} ${f(cy - r * .86)} ${f(cx - r * .82)} ${f(cy - r * .98)}Z`, '#b5342a', 1.8);
    s += pth(`M${f(cx - r * 1.4)} ${f(cy - r * .5)} q${f(r * .3)} ${f(r * .1)} ${f(r * .6)} ${f(r * .1)} M${f(cx + r * .8)} ${f(cy - r * .4)} q${f(r * .3)} 0 ${f(r * .55)} ${f(-r * .12)}`, 'none', 1.2, '#b8963c');
  }
  return s;
}

// The boy sitting on the ground, facing right, with his back to the left.
// mode: read | blink | ask | shock. older: a few years on (taller, smaller head).
function boySit1(mode, older) {
  const sp = BOY, hs = older ? .86 : 1;
  let s = '';
  const legs = mode === 'read'
    ? [[[-6, -16], [38, -56], [72, -6]], [[10, -16], [54, -50], [88, -4]]]
    : [[[-6, -16], [46, -44], [86, -8]], [[10, -16], [50, -62], [80, -12]]];
  for (const [hip, knee, foot] of legs) {
    s += limb(`M${hip[0]} ${hip[1]} L${knee[0]} ${knee[1]}`, 19, sp.pants);
    s += limb(`M${knee[0]} ${knee[1]} L${foot[0]} ${foot[1]}`, 15, sp.socks);
    s += ell(foot[0] + 7, foot[1] + 1, 12, 7, sp.shoes, 2.5);
  }
  const sx = mode !== 'read' ? -14 : -4, sy = mode !== 'read' ? -84 : -88;
  // neck and body
  s += rct(sx - 8, sy - 10, 16, 16, sp.skin, 2.5);
  s += pth(`M${sx - 26} ${sy + 6} Q${sx - 26} ${sy - 3} ${sx - 18} ${sy - 3} L${sx + 18} ${sy - 3} Q${sx + 26} ${sy - 3} ${sx + 26} ${sy + 6} L24 -8 Q2 0 -22 -8Z`, sp.vest, 2.5);
  s += pth(`M${sx - 10} ${sy - 3} L${sx} ${sy + 20} L${sx + 10} ${sy - 3}Z`, sp.shirt, 2);
  for (let i = 0; i < 3; i++) s += circ(sx + 1 + i * 2, sy + 26 + i * 10, 2.2, GOLD, 1);
  let arms, book = '';
  if (mode === 'read') {
    arms = [[[sx - 22, sy + 8], [sx - 12, -42], [26, -62]], [[sx + 22, sy + 8], [40, -44], [64, -70]]];
    book = g('translate(45,-68) rotate(-8)', openBook(24));
  } else if (mode === 'blink') {
    arms = [[[sx - 22, sy + 6], [sx - 18, sy + 40], [10, -30]], [[sx + 22, sy + 6], [sx + 36, sy + 34], [24, -36]]];
  } else if (mode === 'ask') {
    // leaning on one hand, the other held out to Boots, palm up
    arms = [[[sx - 22, sy + 6], [sx - 34, sy + 40], [sx - 40, -8]], [[sx + 22, sy + 6], [sx + 52, sy + 26], [sx + 86, sy + 12]]];
  } else {
    arms = [[[sx - 22, sy + 6], [sx - 46, sy - 14], [sx - 54, sy - 44]], [[sx + 22, sy + 6], [sx + 48, sy - 12], [sx + 58, sy - 42]]];
  }
  for (const [sh, el, ha] of arms) s += limb(`M${f(sh[0])} ${f(sh[1])} L${f(el[0])} ${f(el[1])} L${f(ha[0])} ${f(ha[1])}`, 12, sp.shirt);
  s += book;
  for (const [, , ha] of arms) {
    s += circ(ha[0], ha[1], 7.5, sp.skin, 2.2);
    if (mode === 'shock') s += pth(`M${ha[0] - 6} ${ha[1] - 4} l-4 -8 M${ha[0]} ${ha[1] - 7} l0 -9 M${ha[0] + 6} ${ha[1] - 4} l4 -8`, 'none', 4, sp.skin) + pth(`M${ha[0] - 6} ${ha[1] - 4} l-4 -8 M${ha[0]} ${ha[1] - 7} l0 -9 M${ha[0] + 6} ${ha[1] - 4} l4 -8`, 'none', 1.2, INK, { opacity: .6 });
  }
  const r = sp.headR * hs;
  const hx = sx + (mode === 'read' ? 6 : -2), hy = sy - r * 1.02;
  const expr = mode === 'read' ? { eyes: 'down', mouth: 'smile' } : mode === 'blink' ? { eyes: 'wide', brows: 'puzzled', mouth: 'small' } :
    mode === 'ask' ? { eyes: 'open', brows: 'puzzled', mouth: 'small' } : { eyes: 'wide', brows: 'shock', mouth: 'O' };
  let hd = head1(sp, hx, hy, r, expr);
  if (mode === 'blink') hd += `<g class="blinklid">${head1(sp, hx, hy, r, { eyes: 'closed', brows: 'puzzled', mouth: 'small' })}</g>`;
  s += mode === 'read' ? g(`rotate(10 ${hx} ${hy + r})`, hd) : mode === 'ask' ? g(`rotate(6 ${hx} ${hy + r})`, hd) : g(`rotate(-8 ${hx} ${hy + r})`, hd);
  return older ? g('scale(1.26)', s) : s;
}

function catHead1(hx, hy, hr, eyes, glasses) {
  const F = CAT.fur, D = CAT.dark, W = CAT.white, sw = Math.max(1.4, hr * .1);
  let s = '';
  for (const side of [-1, 1]) {
    s += pth(`M${f(hx + side * hr * .95)} ${f(hy - hr * .3)} L${f(hx + side * hr * .82)} ${f(hy - hr * 1.38)} L${f(hx + side * hr * .12)} ${f(hy - hr * .86)}Z`, F, sw);
    s += pth(`M${f(hx + side * hr * .8)} ${f(hy - hr * .5)} L${f(hx + side * hr * .74)} ${f(hy - hr * 1.1)} L${f(hx + side * hr * .36)} ${f(hy - hr * .8)}Z`, CAT.pink, 0, 'none');
  }
  s += ell(hx, hy, hr, hr * .86, F, sw);
  s += pth(`M${f(hx)} ${f(hy - hr * .84)} L${f(hx)} ${f(hy - hr * .5)} M${f(hx - hr * .3)} ${f(hy - hr * .78)} L${f(hx - hr * .22)} ${f(hy - hr * .5)} M${f(hx + hr * .3)} ${f(hy - hr * .78)} L${f(hx + hr * .22)} ${f(hy - hr * .5)}`, 'none', sw * .8, D);
  s += pth(`M${f(hx - hr * .52)} ${f(hy + hr * .14)} C${f(hx - hr * .56)} ${f(hy + hr * .66)} ${f(hx + hr * .56)} ${f(hy + hr * .66)} ${f(hx + hr * .52)} ${f(hy + hr * .14)} C${f(hx + hr * .3)} ${f(hy - hr * .06)} ${f(hx - hr * .3)} ${f(hy - hr * .06)} ${f(hx - hr * .52)} ${f(hy + hr * .14)}Z`, W, 0, 'none');
  s += pth(`M${f(hx - hr * .13)} ${f(hy + hr * .06)} L${f(hx)} ${f(hy - hr * .46)} L${f(hx + hr * .13)} ${f(hy + hr * .06)}Z`, W, 0, 'none');
  for (const side of [-1, 1]) {
    const ex = hx + side * hr * .4, ey = hy - hr * .08;
    if (eyes === 'closed' || eyes === 'down' || (eyes === 'wink' && side < 0)) {
      s += pth(`M${f(ex - hr * .2)} ${f(ey)} Q${f(ex)} ${f(ey + hr * .16)} ${f(ex + hr * .2)} ${f(ey)}`, 'none', sw * .8);
    } else {
      const big = eyes === 'bright' || eyes === 'up' ? 1.2 : 1;
      const px = eyes === 'up' ? -hr * .06 : 0, py = eyes === 'up' ? -hr * .06 : 0;
      s += ell(ex, ey, hr * .2 * big, hr * .17 * big, CAT.eye, sw * .5);
      s += ell(ex + px, ey + py, hr * (eyes === 'bright' || eyes === 'up' ? .08 : .05), hr * .14 * big, INK, 0, 'none');
      s += circ(ex + hr * .07 + px, ey - hr * .06 + py, hr * .04, '#fff', 0, 'none');
      if (eyes === 'smug') s += pth(`M${f(ex - hr * .23)} ${f(ey + hr * .02)} Q${f(ex)} ${f(ey - hr * .26)} ${f(ex + hr * .23)} ${f(ey + hr * .02)}Z`, F, sw * .5);
    }
  }
  if (glasses) {
    s += circ(hx - hr * .4, hy - hr * .06, hr * .26, 'rgba(255,255,255,.25)', sw * .6) + circ(hx + hr * .4, hy - hr * .06, hr * .26, 'rgba(255,255,255,.25)', sw * .6);
    s += pth(`M${f(hx - hr * .14)} ${f(hy - hr * .1)} Q${f(hx)} ${f(hy - hr * .18)} ${f(hx + hr * .14)} ${f(hy - hr * .1)}`, 'none', sw * .6);
  }
  s += pth(`M${f(hx - hr * .12)} ${f(hy + hr * .18)} L${f(hx + hr * .12)} ${f(hy + hr * .18)} L${f(hx)} ${f(hy + hr * .3)}Z`, CAT.pink, sw * .4);
  s += pth(`M${f(hx)} ${f(hy + hr * .3)} Q${f(hx - hr * .05)} ${f(hy + hr * .45)} ${f(hx - hr * .2)} ${f(hy + hr * .42)} M${f(hx)} ${f(hy + hr * .3)} Q${f(hx + hr * .05)} ${f(hy + hr * .45)} ${f(hx + hr * .2)} ${f(hy + hr * .42)}`, 'none', sw * .5);
  for (const side of [-1, 1]) for (let k = 0; k < 3; k++) {
    s += ln(hx + side * hr * .42, hy + hr * (.3 + k * .07), hx + side * hr * 1.3, hy + hr * (.1 + k * .2), INK, Math.max(.6, hr * .035), { opacity: .7 });
  }
  return s;
}

// Boots in different poses. Feet at (0,0) unless noted.
// sit (about 100 tall) | curl | held (centred) | peek (head over an edge at y=0)
// | read | lick | walk | tail | stretch (front paws reaching out, a big yawn)
// His head and tail are wrapped so they can tilt and swish when he is tapped.
function bootsCat1(pose, o = {}) {
  const F = CAT.fur, D = CAT.dark, W = CAT.white, sw = 2.4;
  const tailG = (d, origin) => `<g class="ctail"${origin ? ` style="transform-origin:${origin}"` : ''}>${d}</g>`;
  const headG = d => `<g class="chead">${d}</g>`;
  let s = '';
  const sitBody = () => {
    let b = tailG(limb('M18 -6 C46 -4 58 -20 46 -36', 9, F) + pth('M34 -9 L35 -2 M45 -13 L51 -10 M50 -25 L56 -27', 'none', 2.2, D));
    b += pth('M-26 0 C-34 -22 -26 -48 -14 -58 L14 -58 C26 -48 34 -22 26 0 Q0 4 -26 0Z', F, sw);
    b += pth('M-25 -30 Q-19 -33 -14 -28 M-27 -18 Q-20 -21 -16 -15 M25 -30 Q19 -33 14 -28 M27 -18 Q20 -21 16 -15', 'none', 2, D);
    b += pth('M-12 -58 C-16 -40 -10 -20 0 -14 C10 -20 16 -40 12 -58Z', W, 0, 'none');
    return b;
  };
  if (pose === 'sit' || pose === 'read') {
    s += sitBody();
    if (pose === 'sit') {
      for (const lx of [-9, 9]) {
        s += ln(lx, -34, lx, -3, INK, 11) + ln(lx, -34, lx, -3, F, 7.5) + ln(lx, -14, lx, -3, W, 7.5);
        s += ln(lx - 2, -1, lx - 2, -5, INK, 1) + ln(lx + 2, -1, lx + 2, -5, INK, 1);
      }
      let hd = catHead1(0, -74, 22, o.eyes || 'open');
      if (o.altEyes) hd += `<g class="alteyes">${catHead1(0, -74, 22, o.altEyes)}</g>`;
      s += headG(o.tilt ? g(`rotate(${o.tilt} 0 -56)`, hd) : hd);
    } else {
      s += headG(catHead1(0, -74, 22, 'down', true));
      s += g('translate(0,-36)', openBook(15, '#2b4a8b'));
      s += circ(-17, -38, 6, W, 1.8) + circ(17, -38, 6, W, 1.8);
    }
  } else if (pose === 'curl') {
    s += ell(4, -20, 42, 20, F, sw);
    for (let i = 0; i < 4; i++) s += pth(`M${-6 + i * 12} -38 Q${-2 + i * 12} -30 ${-6 + i * 12} -24`, 'none', 2.2, D);
    s += ell(-22, -4, 8, 4.5, W, 1.6);
    s += headG(catHead1(-30, -24, 15, 'closed'));
    s += limb('M42 -14 C54 0 30 6 2 2 C-8 2 -14 0 -18 -2', 7, F) + pth('M34 1 L36 6 M20 3 L20 8', 'none', 2, D);
  } else if (pose === 'held') {
    s += limb('M24 6 L28 26', 8, F) + ln(28, 18, 28, 26, W, 8);
    s += limb('M14 8 L16 28', 8, F) + ln(16, 20, 16, 28, W, 8);
    s += limb('M38 0 C54 14 44 34 52 46', 7, F);
    s += limb('M-22 6 L-24 26', 8, F) + ln(-24, 18, -24, 26, W, 8);
    s += ell(2, 0, 40, 17, F, sw);
    for (let i = 0; i < 3; i++) s += pth(`M${4 + i * 11} -16 Q${8 + i * 11} -9 ${4 + i * 11} -3`, 'none', 2, D);
    s += ell(-26, 4, 10, 9, W, 0, 'none');
    s += catHead1(-40, -14, 18, o.eyes || 'open');
  } else if (pose === 'peek') {
    s += headG(catHead1(0, -20, 19, 'bright'));
    s += ell(-13, -2, 7.5, 5, W, 1.6) + ell(13, -2, 7.5, 5, W, 1.6);
    s += pth('M-16 -4 l0 4 M-11 -5 l0 4 M10 -5 l0 4 M15 -4 l0 4', 'none', 1, INK);
  } else if (pose === 'lick') {
    s += sitBody();
    s += ln(-9, -34, -9, -3, INK, 11) + ln(-9, -34, -9, -3, F, 7.5) + ln(-9, -14, -9, -3, W, 7.5) + ln(-11, -1, -11, -5, INK, 1) + ln(-7, -1, -7, -5, INK, 1);
    s += headG(g('rotate(-8 0 -56)', catHead1(0, -74, 22, o.eyes || 'smug')) + pth('M1 -64 Q5 -58 9 -62', CAT.pink, 1.2));
    const paw = limb('M12 -40 C22 -48 20 -58 12 -62', 8, F) + ell(11, -62, 7.5, 6.5, W, 1.6) + pth('M7 -66 l0 -3 M11 -67 l0 -3 M15 -66 l0 -3', 'none', 1, INK);
    s += g('translate(12,-40)', `<g class="lickpaw">${g('translate(-12,40)', paw)}</g>`);
  } else if (pose === 'walk') {
    // trotting, side on, facing right
    s += tailG(limb('M-38 -50 C-58 -62 -62 -90 -50 -104 C-42 -112 -32 -106 -36 -98', 9, F) + pth('M-50 -66 L-58 -70 M-58 -86 L-50 -92', 'none', 2.4, D), '100% 100%');
    for (const [x1, x2] of [[-20, -10], [30, 40]]) s += limb(`M${x1} -38 L${x2} -3`, 9, D) + ln(x2 - (x2 - x1) * .3, -12, x2, -3, W, 8);
    s += ell(0, -46, 44, 21, F, sw);
    for (let i = 0; i < 4; i++) s += pth(`M${-26 + i * 13} -66 Q${-22 + i * 13} -58 ${-26 + i * 13} -50`, 'none', 2.2, D);
    s += pth('M22 -54 C36 -56 44 -44 40 -30 C30 -28 22 -36 22 -54Z', W, 0, 'none');
    for (const [x1, x2] of [[-30, -40], [20, 14]]) s += limb(`M${x1} -36 L${x2} -3`, 9.5, F) + ln(x2 - (x2 - x1) * .3, -12, x2, -3, W, 8);
    s += headG(catHead1(44, -72, 20, o.eyes || 'open'));
  } else if (pose === 'tail') {
    s += tailG(limb('M0 0 C0 -22 -16 -32 -8 -48 C-2 -58 12 -54 10 -42', 9, F) +
      pth('M-4 -16 L5 -18 M-10 -32 L-2 -38 M2 -52 L8 -46', 'none', 2.4, D), '60% 100%');
  } else if (pose === 'stretch') {
    // facing left: front paws reaching far out, rump up, tail high, mouth wide in a yawn
    s += tailG(limb('M40 -54 C58 -66 50 -94 64 -106 C72 -112 80 -104 74 -97', 8, F) + pth('M52 -70 L60 -72 M54 -90 L62 -88', 'none', 2.2, D), '0% 100%');
    s += limb('M30 -46 L38 -3', 9, D) + ln(37.4, -11, 38, -3, W, 8);
    s += limb('M-26 -12 L-80 -6', 9, D) + ln(-72, -6.6, -80, -6, W, 8);
    s += pth('M46 -58 C52 -38 32 -26 4 -18 C-18 -12 -34 -6 -40 -16 C-42 -28 -24 -32 0 -40 C20 -46 30 -66 46 -58Z', F, sw);
    s += pth('M34 -60 Q38 -52 32 -46 M22 -54 Q26 -46 20 -40 M10 -48 Q14 -40 8 -34', 'none', 2.2, D);
    s += limb('M24 -42 L24 -3', 9.5, F) + ln(24, -11, 24, -3, W, 8) + ln(22, -1, 22, -5, INK, 1) + ln(26, -1, 26, -5, INK, 1);
    s += limb('M-20 -10 L-72 -3', 9.5, F) + ln(-64, -3.8, -72, -3, W, 8) + pth('M-74 -6 l3 0 M-74 -1 l3 0', 'none', 1, INK);
    s += ell(-32, -12, 10, 6, W, 0, 'none');
    s += headG(catHead1(-46, -26, 15, 'closed') + ell(-46, -18.6, 4.6, 5.2, '#6e2222', 1.2, INK) + ell(-46, -15.8, 3, 1.8, CAT.pink, 0, 'none'));
  }
  return s;
}

function snowfall(seed) {
  const r = rng(seed); let a = '', b = '';
  for (let i = 0; i < 40; i++) a += circ(r() * 1200, r() * 800, 1.6 + r() * 2, '#fff', 0, 'none', { opacity: .85 });
  for (let i = 0; i < 26; i++) b += circ(r() * 1200, r() * 800, 3 + r() * 2.5, '#fff', 0, 'none', { opacity: .9 });
  return `<g class="fall">${a}${g('translate(0,-800)', a)}</g><g class="fall quick">${b}${g('translate(0,-800)', b)}</g>`;
}

/* =====================================================================
   SCENES · each draws a 1200 × 800 picture
   ===================================================================== */

// Page 1: a cosy farmhouse in deep winter, beneath tall trees.
// Tap a lit window and someone carries a candle past inside; tap the chimney
// for a great puff of smoke.
function p1Scene1() {
  const r = rng(11);
  let s = rct(0, 0, 1200, 800, 'url(#skyDusk)', 0, 'none');
  for (let i = 0; i < 36; i++) s += star4(r() * 1200, r() * 320, 3 + r() * 5);
  s += pth('M1018 96 A52 52 0 1 0 1078 176 A42 42 0 1 1 1018 96Z', GOLD, 2);
  s += hill(468, 30, 3, '#b3c0dc', '#7f8fb3', 2) + hill(520, 26, 8, '#d0d9ea', '#8f9fc0', 2);
  s += fir(300, 585, 240, true) + fir(372, 572, 190, true) + fir(840, 575, 220, true) + fir(910, 590, 265, true);
  s += bareTree(150, 610, 600, 5) + bareTree(1050, 615, 640, 9);
  // smoke from the chimney: a still wisp, plus drifting puffs
  s += pth('M712 268 C700 240 730 226 722 200 C714 176 744 160 738 132 C734 112 756 98 770 92', 'none', 14, 'rgba(225,230,240,.45)');
  for (let i = 0; i < 4; i++) s += circ(712, 270, 16, 'rgba(235,238,245,.8)', 0, 'none', { class: 'puff', style: `animation-delay:${i * 1.75}s` });
  // snowy ground
  s += pth('M-10 588 C200 568 380 600 600 596 C820 592 1000 572 1210 590 L1210 810 L-10 810Z', 'url(#snowGround)', 2, '#9fb0cc');
  s += ell(482, 626, 120, 28, 'url(#glowWarm)', 0, 'none') + ell(722, 626, 120, 28, 'url(#glowWarm)', 0, 'none') + ell(650, 612, 60, 18, 'url(#glowWarm)', 0, 'none');
  s += g('translate(600,604)', farmhouse({ snow: true, night: true, bootsWindow: true }));
  // the two lit windows glow softly, and a candle can pass along inside each
  for (const [i, wx] of [[0, 448], [1, 692]]) {
    let inside = rct(wx, 504, 60, 50, '#ffe8a6', 0, 'none', { class: 'glowpulse', style: `animation-delay:${-i * 1.3}s` });
    inside += `<g class="candle cw${i}">${candle(wx - 34, 552)}</g>`;
    if (i) inside += g('translate(728,554) scale(.3)', catSilhouette());
    s += `<clipPath id="p1w${i}"><rect x="${wx + 1.5}" y="505.5" width="57" height="47"/></clipPath><g clip-path="url(#p1w${i})">${inside}</g>`;
    s += ln(wx + 30, 504, wx + 30, 554, INK, 3) + ln(wx, 529, wx + 60, 529, INK, 3);
    s += `<g data-tap="window" data-w="${i}" data-px="${wx + 30}" data-py="486"${i ? ' data-hint="no"' : ''}>${rct(wx - 8, 494, 76, 66, 'transparent', 0, 'none')}</g>`;
  }
  // the chimney: tap it for a puff
  s += `<g data-tap="chimney">${rct(670, 180, 100, 140, 'transparent', 0, 'none')}</g>`;
  s += woodpile(840, 616, true);
  // path to the door, with footprints
  s += pth('M572 606 C548 660 480 724 438 810 L548 810 C580 730 618 662 628 606Z', '#e3eaf5', 0, 'none');
  for (let i = 0; i < 8; i++) {
    const t = i / 7, x = 600 - t * 108 + (i % 2 ? 9 : -9), y = 620 + t * 170;
    s += ell(x, y, 4 + t * 4, 2.2 + t * 2.4, '#b8c6dc', 0, 'none');
  }
  // the well beside the house, and the fences either side, as on every page
  s += g('translate(250,648) scale(.5)', well({ plain: true, snow: true }));
  s += fence(30, 700, 310, true) + fence(890, 700, 1170, true);
  s += pth('M-10 720 C150 700 260 740 380 760 L380 810 L-10 810Z', '#f8fafd', 2, '#b3c2da');
  s += pth('M860 760 C960 730 1080 735 1210 720 L1210 810 L840 810Z', '#f8fafd', 2, '#b3c2da');
  s += snowfall(21);
  return s;
}

// Page 30 (sceneP29): Boots licks his paw, terribly pleased with himself; the boy blinks.
// Tap the boy and he blinks again; tap Boots and he licks his paw again.
function p1Scene35() {
  let s = underTree();
  s += g('translate(640,716) rotate(8)', openBook(40));
  s += `<g data-tap="blinkboy">${g('translate(436,680) scale(1.25)', boySit1('blink', true))}</g>`;
  s += pth('M362 494 l-14 -8 M360 510 l-16 0 M458 494 l14 -8 M460 510 l16 0', 'none', 2.4, SEPIA);
  s += haloNote(268, 440, 'blink', 26, -8) + haloNote(470, 420, 'blink', 26, 6);
  s += `<g data-tap="lick" data-px="900" data-py="400">${g('translate(822,668) scale(2.45)', bootsCat1('lick', { eyes: 'bright' }))}</g>`;
  s += star4(866, 470, 10, GOLD, { class: 'twinkle' });
  return s;
}

/* ---------- second pictures for pages 1 to 14 ---------- */

// One arm of a snowflake, pointing straight up from the centre.
function snowArm(L) {
  const col = '#3d6a8e';
  let s = ln(0, -10, 0, -L, col, 5);
  for (const [t, k] of [[.36, .3], [.6, .24], [.8, .15]]) {
    const y = -L * t, b = L * k;
    s += ln(0, y, -b * .78, y - b * .72, col, 3.4) + ln(0, y, b * .78, y - b * .72, col, 3.4);
  }
  return s + pth(`M0 ${f(-L - 11)} L7 ${f(-L)} L0 ${f(-L + 11)} L-7 ${f(-L)}Z`, '#eaf4fb', 1.6, col);
}

// Page 1, beside the words: a snowflake studied like a piece of geometry.
// Six arms, sixty degrees apart, turning very slowly. Tap it to count them.
function p1Vig1() {
  let s = vigSheet('Every snowflake hath six arms', 1, 30);
  const cx = 300, cy = 282, L = 124;
  s += dashCircle(cx, cy, L + 14) + centreMark(cx, cy, L + 34);
  let hex = '';
  for (let i = 0; i < 6; i++) {
    const a = (i * 60 - 90) * Math.PI / 180;
    hex += (i ? ' L' : 'M') + f(cx + Math.cos(a) * L) + ' ' + f(cy + Math.sin(a) * L);
  }
  s += pth(hex + 'Z', 'none', 1.2, SEPIA, { opacity: .55, 'stroke-dasharray': '4 5' });
  s += arcArrow(cx, cy, 70, -90, -32, 1.8) + note(cx + 52, cy - 84, '60°', 26, 'start');
  let flake = circ(0, 0, L + 14, 'transparent', 0, 'none');
  for (let i = 0; i < 6; i++) flake += g(`rotate(${i * 60})`, snowArm(L));
  let hx = '';
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3;
    hx += (i ? ' L' : 'M') + f(Math.cos(a) * 20) + ' ' + f(Math.sin(a) * 20);
  }
  flake += pth(hx + 'Z', '#eaf4fb', 2.4, '#3d6a8e') + circ(0, 0, 6, '#3d6a8e', 0, 'none');
  s += `<g data-tap="flake">${g(`translate(${cx},${cy})`, `<g class="spin slow">${flake}</g>`)}</g>`;
  s += note(cx, 476, 'six arms, all alike', 24, 'middle');
  return s;
}
