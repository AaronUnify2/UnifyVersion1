/* =====================================================================
   PART SEVEN · THE FAMILY, YEARS LATER
   Everyone is drawn with Part Three's person() and head(), like the prince
   (PRINCE) and the farmer's children in Part Four (FIELD_GIRL, FIELD_BOY),
   so they stand beside the rest of the cast at one scale.
   - the three children, in day clothes and in their night things:
     the eldest prince, about seven (168 tall), in his father's colours, a
     blue waistcoat and crimson breeches, with his father's brown hair;
     the middle princess, about five (148), in her mother's blue, with her
     mother's auburn hair in two plaits tied with crimson ribbons;
     the littlest princess, about three (118), in white with a blue sash,
     her hair a cap of golden curls with a topknot in a blue ribbon
   - the grown-ups years on: the king and queen greyer, the old father in
     his best coat with a walking stick
   - the wedding: the princess's finer gown with a train and a wreath of
     the mountain's wildflowers; the prince's slim gold circlet; a posy of
     wildflowers for any hat or buttonhole
   ===================================================================== */

/* ---------- the children ---------- */

// The eldest prince: his father's tousled brown hair and his father's
// colours.
// A tuft of hair that will not lie down, so he is never mistaken for his
// father.
function cowlick7(cx, cy, r) {
  const d = `M${f(cx + r * .02)} ${f(cy - r * 1.16)} C${f(cx - r * .1)} ${f(cy - r * 1.6)} ${f(cx + r * .3)} ${f(cy - r * 1.76)} ${f(cx + r * .44)} ${f(cy - r * 1.56)} C${f(cx + r * .3)} ${f(cy - r * 1.54)} ${f(cx + r * .16)} ${f(cy - r * 1.44)} ${f(cx + r * .2)} ${f(cy - r * 1.2)}Z`;
  return pth(d, '#7a4a26', Math.max(1.4, r * .1)) + pth(`M${f(cx + r * .08)} ${f(cy - r * 1.3)} q${f(r * .04)} ${f(-r * .2)} ${f(r * .24)} ${f(-r * .3)}`, 'none', Math.max(1, r * .05), '#5a3418');
}
const ELDEST7 = {
  H: 168, headR: 22, torso: .31, skin: '#f3cfa8', hair: '#7a4a26', hairStyle: 'tousled',
  shirt: '#f4ecd6', vest: '#2f4f9e', pants: '#a3243a', breeches: true, socks: '#f6f1e4', shoes: '#2a1e14',
  more: cowlick7
};

// Two plaits, falling in front of the shoulders, each tied at the end with a
// ribbon bow. Drawn with the head (as sp.more), so over the ears.
function plaits7(col, ribbon) {
  return (cx, cy, r) => {
    // a parting down the middle
    let s = pth(`M${f(cx)} ${f(cy - r * 1.1)} L${f(cx)} ${f(cy - r * .72)}`, 'none', Math.max(1, r * .06), 'rgba(90,40,10,.6)');
    for (const k of [-1, 1]) {
      const a = [cx + k * r * .84, cy + r * .2], b = [cx + k * r * 1.16, cy + r * .9], c = [cx + k * r * 1.02, cy + r * 1.72];
      s += limb(`M${pt(a)} Q${pt(b)} ${pt(c)}`, r * .36, col);
      // the plaiting: little crossings all the way down
      for (let t = .16; t < .92; t += .15) {
        const u = 1 - t, x = u * u * a[0] + 2 * u * t * b[0] + t * t * c[0], y = u * u * a[1] + 2 * u * t * b[1] + t * t * c[1];
        s += pth(`M${f(x - r * .17)} ${f(y - r * .05)} Q${f(x)} ${f(y + r * .1)} ${f(x + r * .17)} ${f(y - r * .05)}`, 'none', Math.max(1, r * .05), 'rgba(90,40,10,.55)');
      }
      // the bow, and a little tuft of hair below it
      s += pth(`M${f(c[0])} ${f(c[1])} l${f(-r * .1)} ${f(r * .34)} l${f(r * .1)} ${f(-r * .1)} l${f(r * .1)} ${f(r * .1)}Z`, col, Math.max(1, r * .06));
      s += pth(`M${f(c[0])} ${f(c[1])} L${f(c[0] - r * .32)} ${f(c[1] - r * .18)} L${f(c[0] - r * .3)} ${f(c[1] + r * .16)}Z M${f(c[0])} ${f(c[1])} L${f(c[0] + r * .32)} ${f(c[1] - r * .18)} L${f(c[0] + r * .3)} ${f(c[1] + r * .16)}Z`, ribbon, Math.max(1, r * .06));
      s += circ(c[0], c[1], r * .09, ribbon, Math.max(1, r * .06));
    }
    return s;
  };
}
// A round white collar, for the middle princess's dress.
function roundCollar7(G) {
  const y = G.shY - G.H * .012, w = G.shW * .62;
  return pth(`M${f(-w)} ${f(y)} Q${f(-w * 1.02)} ${f(y + G.H * .055)} ${f(-w * .2)} ${f(y + G.H * .05)} L0 ${f(y + G.H * .02)} L${f(w * .2)} ${f(y + G.H * .05)} Q${f(w * 1.02)} ${f(y + G.H * .055)} ${f(w)} ${f(y)} Q0 ${f(y + G.H * .03)} ${f(-w)} ${f(y)}Z`, '#fbf7ec', 1.8);
}
const MIDDLE7 = {
  H: 148, headR: 21, torso: .3, skin: '#f4d3b2', hair: '#b8742e', hairStyle: 'short',
  shirt: '#5f8fcf', dress: true, sash: '#f4ecd6', pants: '#5f8fcf', shoes: '#3a2a1e',
  front: roundCollar7, more: plaits7('#b8742e', '#a3243a')
};

// Golden curls all round the edge of her hair, a few on her brow, and a
// topknot tied up in a ribbon (none at night).
function curls7(col, ribbon) {
  return (cx, cy, r) => {
    const sw = Math.max(1.2, r * .07);
    let s = '';
    for (let i = 0; i <= 9; i++) {
      const a = Math.PI * (1.08 + i * .84 / 9), x = cx + Math.cos(a) * r * 1.04, y = cy - r * .12 + Math.sin(a) * r * 1.02;
      s += circ(x, y, r * .24, col, sw);
    }
    // a curl or two on her brow
    for (const [dx, k] of [[-.34, 1], [.1, -1], [.44, 1]]) s += pth(`M${f(cx + dx * r)} ${f(cy - r * .74)} q${f(k * r * .2)} ${f(r * .02)} ${f(k * r * .14)} ${f(r * .2)} q${f(-k * r * .06)} ${f(r * .06)} ${f(-k * r * .12)} ${f(-r * .02)}`, 'none', sw, 'rgba(120,64,20,.7)');
    // the topknot
    s += pth(`M${f(cx - r * .1)} ${f(cy - r * 1.12)} C${f(cx - r * .3)} ${f(cy - r * 1.56)} ${f(cx + r * .3)} ${f(cy - r * 1.76)} ${f(cx + r * .22)} ${f(cy - r * 1.4)} C${f(cx + r * .14)} ${f(cy - r * 1.22)} ${f(cx - r * .04)} ${f(cy - r * 1.36)} ${f(cx + r * .06)} ${f(cy - r * 1.46)}`, 'none', r * .2, INK) +
      pth(`M${f(cx - r * .1)} ${f(cy - r * 1.12)} C${f(cx - r * .3)} ${f(cy - r * 1.56)} ${f(cx + r * .3)} ${f(cy - r * 1.76)} ${f(cx + r * .22)} ${f(cy - r * 1.4)} C${f(cx + r * .14)} ${f(cy - r * 1.22)} ${f(cx - r * .04)} ${f(cy - r * 1.36)} ${f(cx + r * .06)} ${f(cy - r * 1.46)}`, 'none', r * .12, col);
    if (ribbon) {
      const bx = cx - r * .08, by = cy - r * 1.14;
      s += pth(`M${f(bx)} ${f(by)} L${f(bx - r * .42)} ${f(by - r * .24)} L${f(bx - r * .4)} ${f(by + r * .2)}Z M${f(bx)} ${f(by)} L${f(bx + r * .42)} ${f(by - r * .24)} L${f(bx + r * .4)} ${f(by + r * .2)}Z`, ribbon, sw);
      s += pth(`M${f(bx - r * .04)} ${f(by + r * .06)} l${f(-r * .14)} ${f(r * .3)} M${f(bx + r * .04)} ${f(by + r * .06)} l${f(r * .16)} ${f(r * .28)}`, 'none', r * .12, ribbon) + circ(bx, by, r * .1, ribbon, sw);
    }
    return s;
  };
}
// Her dress: a short full skirt to the middle of her shins, gathered at a
// wide blue sash with a bow at the side.
function littleDress7(skirt, sash) {
  return G => {
    const top = G.waistY - G.H * .01, hem = -G.H * .17, w0 = G.tw * 1.08, w1 = G.hipW * 2.05;
    let s = pth(`M${f(-w0)} ${f(top)} C${f(-w0 * 1.2)} ${f(top + G.H * .1)} ${f(-w1)} ${f(hem - G.H * .1)} ${f(-w1)} ${f(hem)} Q${f(-w1 * .5)} ${f(hem + G.H * .025)} 0 ${f(hem)} Q${f(w1 * .5)} ${f(hem + G.H * .025)} ${f(w1)} ${f(hem)} C${f(w1)} ${f(hem - G.H * .1)} ${f(w0 * 1.2)} ${f(top + G.H * .1)} ${f(w0)} ${f(top)}Z`, skirt, 2.4);
    s += pth(`M${f(-w0 * .5)} ${f(top + G.H * .04)} Q${f(-w1 * .5)} ${f(hem - G.H * .12)} ${f(-w1 * .55)} ${f(hem - G.H * .01)} M${f(w0 * .5)} ${f(top + G.H * .04)} Q${f(w1 * .5)} ${f(hem - G.H * .12)} ${f(w1 * .55)} ${f(hem - G.H * .01)}`, 'none', 1.4, 'rgba(60,60,90,.3)');
    if (!sash) return s;
    // the sash, and its bow at her side with two long tails
    s += pth(`M${f(-w0 * 1.04)} ${f(top - G.H * .045)} L${f(w0 * 1.04)} ${f(top - G.H * .045)} L${f(w0 * 1.08)} ${f(top + G.H * .02)} L${f(-w0 * 1.08)} ${f(top + G.H * .02)}Z`, sash, 1.8);
    const bx = w0 * .9, by = top - G.H * .012, k = G.H * .06;
    s += pth(`M${f(bx)} ${f(by)} l${f(k * .3)} ${f(k * 1.9)} l${f(k * .3)} ${f(-k * .2)}Z M${f(bx)} ${f(by)} l${f(k * .9)} ${f(k * 1.5)} l${f(k * .3)} ${f(-k * .3)}Z`, sash, 1.6);
    s += pth(`M${f(bx)} ${f(by)} L${f(bx - k * .9)} ${f(by - k * .6)} L${f(bx - k * .8)} ${f(by + k * .5)}Z M${f(bx)} ${f(by)} L${f(bx + k * .9)} ${f(by - k * .6)} L${f(bx + k * .8)} ${f(by + k * .5)}Z`, sash, 1.6);
    return s + circ(bx, by, k * .26, sash, 1.6);
  };
}
const LITTLEST7 = {
  H: 118, headR: 20, torso: .3, skin: '#f6d6b8', hair: '#d6964a', hairStyle: 'short',
  shirt: '#fbf7ec', pants: '#f6f1e4', shoes: '#a3243a',
  front: littleDress7('#fbf7ec', '#5f8fcf'), more: curls7('#d6964a', '#5f8fcf')
};

// Night things: long nightgowns with a frill at the neck, bare feet, hair
// down (the plaits stay in, the ribbons come out). The eldest has a smocked
// nightshirt to his knees and a nightcap like his grandfather's.
function frillCollar7(G) {
  const y = G.shY - G.H * .008, w = G.shW * .66;
  let d = `M${f(-w)} ${f(y)}`;
  for (let i = 1; i <= 8; i++) d += ` Q${f(-w + (i - .5) * w / 4)} ${f(y + G.H * .05)} ${f(-w + i * w / 4)} ${f(y + G.H * (i === 4 ? .03 : .02))}`;
  return pth(d + ` Q0 ${f(y + G.H * .02)} ${f(-w)} ${f(y)}Z`, '#ffffff', 1.6);
}
const LITTLEST_NIGHT7 = Object.assign({}, LITTLEST7, {
  shirt: '#e9eef9', dress: true, sash: '#e9eef9', pants: '#e9eef9', shoes: '#f6d6b8',
  front: frillCollar7, more: curls7('#d6964a', null)
});
const MIDDLE_NIGHT7 = Object.assign({}, MIDDLE7, {
  shirt: '#f3e6ec', sash: '#f3e6ec', pants: '#f3e6ec', shoes: '#f4d3b2',
  front: frillCollar7, more: plaits7('#b8742e', '#f3e6ec')
});
const ELDEST_NIGHT7 = Object.assign({}, ELDEST7, {
  shirt: '#f2ebd8', vest: null, smock: true, breeches: false, pants: '#f3cfa8', shoes: '#f3cfa8', hat: 'nightcap'
});

/* ---------- the grown-ups, years on ---------- */

// The king and queen a little greyer, and the old lines round their eyes
// (draw their faces with old7(face)). The prince and princess stay as they
// were.
const KING_OLD7 = Object.assign({}, KING, { hair: '#f8f6f1' });
const QUEEN_OLD7 = Object.assign({}, QUEEN, { hair: '#c2ae9c' });
function old7(face) { return Object.assign({ old: true }, face || {}); }

// The old father, up and about in his best brown coat, with a walking stick
// in his right hand. His blue cap and long white beard are as ever.
// (his beard is asked for by place and size only: head() also hands on the
// face, which fatherBeard would take for its lift)
const FATHER_OLD7 = Object.assign({}, FATHER3, { shirt: '#f1e9d6', vest: '#7a5236', coat: true, pants: '#6b5a44', shoes: '#7a3b2e', more: (cx, cy, r) => fatherBeard(cx, cy, r) });
// A walking stick with a crook, held at the hand (0, 0), reaching the
// ground len below.
function walkingStick7(len) {
  return limb(`M-14 -8 Q-12 -22 0 -20 Q8 -18 6 -6 L6 ${f(len)}`, 5, '#7a4e2a') + ell(6, len, 5, 2.4, '#3a2618', 1.4);
}
// The old father with his stick, feet at (0, 0).
// (A hand hanging 'down' is 0.35 of his height plus two head radii below
// the top of him, as person() draws it.)
function fatherWithStick7(face) {
  const sp = FATHER_OLD7, handY = -sp.H + sp.headR * 2.07 + sp.H * .35;
  return person(sp, { arms: { L: 'down', R: 'down' }, held: { R: walkingStick7(-handY) }, face: old7(face || { eyes: 'open', mouth: 'smile' }) });
}

/* ---------- the wedding ---------- */

// One small wildflower, face on, sz across, centred at (0, 0): kind 0 a
// poppy, 1 a cornflower, 2 a buttercup, 3 an oxeye daisy (the same shapes
// as Part Six's wildflowers, wildflower6).
function wildflower7(kind, sz) {
  const sw = Math.max(.6, sz * .06);
  let s = '';
  if (kind === 0) {
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; s += circ(Math.cos(a) * sz * .3, Math.sin(a) * sz * .3, sz * .36, '#d2352b', sw); }
    return s + circ(0, 0, sz * .18, '#2a1f1a', 0, 'none');
  }
  if (kind === 1) {
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * 360;
      s += g(`rotate(${f(a)})`, pth(`M0 0 L${f(sz * .2)} ${f(-sz * .6)} L${f(sz * .06)} ${f(-sz * .5)} L0 ${f(-sz * .68)} L${f(-sz * .06)} ${f(-sz * .5)} L${f(-sz * .2)} ${f(-sz * .6)}Z`, '#3f6fc6', sw));
    }
    return s + circ(0, 0, sz * .16, '#2a3f7a', 0, 'none');
  }
  if (kind === 2) {
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 - Math.PI / 2; s += circ(Math.cos(a) * sz * .28, Math.sin(a) * sz * .28, sz * .28, '#f3d23a', sw); }
    return s + circ(0, 0, sz * .15, '#d99a1e', 0, 'none');
  }
  for (let i = 0; i < 10; i++) { const a = i / 10 * 360; s += g(`rotate(${f(a)})`, ell(0, -sz * .34, sz * .1, sz * .24, '#fdfcf6', sw * .8)); }
  return s + circ(0, 0, sz * .17, '#efc53a', sw * .8);
}
// A leaf, pointing along +x from (0, 0), len long.
function leaf7(len, col = '#5f9a3e') {
  return pth(`M0 0 Q${f(len * .5)} ${f(-len * .34)} ${f(len)} 0 Q${f(len * .5)} ${f(len * .34)} 0 0Z`, col, Math.max(.6, len * .06));
}
// A wreath of the mountain's wildflowers, on the crown of a head (sp.more):
// the flowers along the front of the ring, and the back of it peeping over
// the top of the hair.
function wildWreath7(cx, cy, r) {
  let back = '', front = '';
  const n = 9;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), a = Math.PI * (1 - t);
    const bx = cx + Math.cos(a) * r * .96, by = cy - r * 1.02 - Math.sin(a) * r * .22;
    const fx = cx + Math.cos(a) * r * 1.08, fy = cy - r * .56 - Math.sin(a) * r * .22 + (i === 0 || i === n - 1 ? r * .12 : 0);
    back += g(`translate(${f(bx)},${f(by)}) rotate(${f(-30 + i * 40)})`, leaf7(r * .34)) + g(`translate(${f(bx)},${f(by)})`, wildflower7((i + 2) % 4, r * .3));
    front += g(`translate(${f(fx)},${f(fy)}) rotate(${f(150 + i * 50)})`, leaf7(r * .38)) + g(`translate(${f(fx)},${f(fy)})`, wildflower7(i % 4, r * (i % 2 ? .38 : .44)));
  }
  return back + front;
}
// The bride's gown: the princess's blue, finer: puffed sleeves, gold laced
// down the bodice, little gold flowers round the hem, and a train spread
// out on the grass behind her.
function brideTrain7(G) {
  const bw = G.hipW * 1.9, y = -G.H * .06;
  // her hair down for the wedding, falling behind her shoulders
  return longHair4(PRINCESS, -G.H + PRINCESS.headR * 1.15) + pth(`M${f(-bw * .8)} ${f(y - G.H * .2)} C${f(-bw * 1.5)} ${f(y - G.H * .06)} ${f(-bw * 1.9)} ${f(y + G.H * .02)} ${f(-bw * 1.7)} ${f(y + G.H * .06)} Q0 ${f(y + G.H * .1)} ${f(bw * 1.7)} ${f(y + G.H * .06)} C${f(bw * 1.9)} ${f(y + G.H * .02)} ${f(bw * 1.5)} ${f(y - G.H * .06)} ${f(bw * .8)} ${f(y - G.H * .2)}Z`, '#3f70bd', 2.4) +
    pth(`M${f(-bw * 1.66)} ${f(y + G.H * .05)} Q0 ${f(y + G.H * .085)} ${f(bw * 1.66)} ${f(y + G.H * .05)}`, 'none', 3, GOLD);
}
function brideBodice7(G) {
  let s = '';
  // the puffed sleeves, at the shoulders
  for (const k of [-1, 1]) s += circ(k * G.shW * .92, G.shY + G.H * .035, G.H * .052, '#6f9de0', 2.2) + pth(`M${f(k * G.shW * .92 - G.H * .03)} ${f(G.shY + G.H * .01)} q${f(G.H * .03)} ${f(G.H * .03)} ${f(G.H * .06)} 0`, 'none', 1.3, 'rgba(30,50,100,.4)');
  // gold lacing down the bodice
  const y0 = G.shY + G.H * .05, y1 = G.waistY - G.H * .03;
  let lace = '';
  for (let i = 0; i < 4; i++) { const a = y0 + (y1 - y0) * i / 4, b = y0 + (y1 - y0) * (i + 1) / 4; lace += `M${f(-G.H * .025)} ${f(a)} L${f(G.H * .025)} ${f(b)} M${f(G.H * .025)} ${f(a)} L${f(-G.H * .025)} ${f(b)} `; }
  s += pth(lace, 'none', 2.4, GOLD);
  // little gold flowers round the hem
  const bw = G.hipW * 1.9, hem = -G.H * .07 - G.H * .055;
  for (let i = -3; i <= 3; i++) s += g(`translate(${f(i * bw * .27)},${f(hem + Math.abs(i) * G.H * .002)})`, star4(0, 0, G.H * .016, GOLD));
  return s;
}
const BRIDE7 = Object.assign({}, PRINCESS, { hat: null, shirt: '#4f84d4', pants: '#4f84d4', back: brideTrain7, front: brideBodice7, more: wildWreath7 });

// The prince at home (pages 11 to 16 and the end): shirtsleeves and his
// waistcoat, a plain belt, no cape.
function homeBelt7(G) {
  return rct(-G.tw * 1.12, G.waistY - G.H * .022, G.tw * 2.24, G.H * .036, '#5a3a22', 1.6) + rct(-G.H * .022, G.waistY - G.H * .03, G.H * .044, G.H * .052, GOLD, 1.4, INK, { rx: 2 });
}
const PRINCE_HOME7 = Object.assign({}, PRINCE, { coat: false, back: null, front: homeBelt7 });

// The slim gold circlet the king sets on the prince's head at the wedding:
// a thin band round his brow with a small crimson stone at the front (the
// princess's has a raised point and a teal stone).
function circlet7(cx, cy, r) {
  const d = `M${f(cx - r * 1.02)} ${f(cy - r * .5)} Q${f(cx)} ${f(cy - r * .88)} ${f(cx + r * 1.02)} ${f(cy - r * .5)}`;
  let s = pth(d, 'none', r * .17, INK) + pth(d, 'none', r * .09, GOLD);
  for (const k of [-.62, -.32, .32, .62]) s += circ(cx + k * r, cy - r * (.66 + (.62 - Math.abs(k)) * .16), r * .045, '#fff3c0', 0, 'none');
  return s + ell(cx, cy - r * .69, r * .1, r * .12, '#b5243a', Math.max(1, r * .05)) + circ(cx - r * .03, cy - r * .73, r * .03, '#fff', 0, 'none');
}
const PRINCE_CROWNED7 = Object.assign({}, PRINCE, { more: circlet7 });

// The circlet on its own, big: a ring seen from a little above, gold, with
// leaves engraved round it and the crimson stone at the front. Centred at
// (0, 0), w across.
function circletRing7(w) {
  const rx = w / 2, ry = w * .17, t = w * .07;
  let s = ell(0, 0, rx, ry, 'none', t + 5, INK) + ell(0, 0, rx, ry, 'none', t, GOLD);
  // the front half again, over the back, with the engraving
  const front = `M${f(-rx)} 0 A${f(rx)} ${f(ry)} 0 0 0 ${f(rx)} 0`;
  s += pth(front, 'none', t + 5, INK) + pth(front, 'none', t, GOLD);
  for (let i = 1; i < 12; i++) {
    const a = Math.PI * i / 12, x = -Math.cos(a) * rx, y = Math.sin(a) * ry;
    if (Math.abs(x) < rx * .14) continue;
    s += g(`translate(${f(x)},${f(y)}) rotate(${f(Math.cos(a) * 30)})`, pth(`M${f(-t * .5)} 0 Q0 ${f(-t * .36)} ${f(t * .5)} 0 Q0 ${f(t * .36)} ${f(-t * .5)} 0Z`, 'none', 1.2, '#8a6a1a'));
  }
  s += pth(`M${f(-rx * .7)} ${f(ry * .5)} A${f(rx)} ${f(ry)} 0 0 0 ${f(-rx * .2)} ${f(ry * .96)}`, 'none', t * .22, 'rgba(255,250,220,.8)');
  return s + ell(0, ry, t * .7, t * .82, '#b5243a', 2) + circ(-t * .2, ry - t * .26, t * .2, '#fff', 0, 'none');
}

// A posy of three wildflowers and two leaves, stems together at (0, 0),
// the flowers fanning up, about k * 40 tall: for a hat band or a buttonhole.
function posy7(k = 1) {
  let s = '';
  for (const [a, len] of [[-28, 30], [0, 36], [26, 28]]) s += g(`rotate(${a})`, ln(0, 0, 0, -len * k, '#4f7a2e', Math.max(1, 2.4 * k)));
  s += g(`rotate(-70)`, leaf7(18 * k)) + g(`rotate(-115)`, leaf7(16 * k));
  s += g(`rotate(-28) translate(0,${f(-30 * k)})`, wildflower7(0, 16 * k)) + g(`rotate(26) translate(0,${f(-28 * k)})`, wildflower7(3, 16 * k)) + g(`translate(0,${f(-36 * k)})`, wildflower7(1, 17 * k));
  return s;
}
// Where to tuck a posy into someone's hat band: (dx, dy) in head radii from
// the middle of the head, drawn over the person stood at (0, 0).
function hatPosy7(sp, dx, dy, k = 1, rot = 20) {
  const r = sp.headR, cy = -sp.H + r * 1.15;
  return g(`translate(${f(dx * r)},${f(cy + dy * r)}) rotate(${rot})`, posy7(k));
}
