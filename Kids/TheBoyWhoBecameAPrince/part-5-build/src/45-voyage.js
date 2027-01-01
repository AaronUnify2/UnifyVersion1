/* =====================================================================
   PART FIVE: THE THIRD KING'S VOYAGE (pages 28 and 30)
   He sails for many months, steering by the stars, to lands far away;
   and in every land he watches and listens, and learns how they do
   things there.
   ===================================================================== */

/* ---------- the night sky and the big sea ---------- */

// A star, woven: four long points and four short ones between them,
// centred at (x, y).
function tpStar(x, y, r, dye = 'weld1') {
  let d = '';
  for (let i = 0; i < 16; i++) {
    const a = i * Math.PI / 8 - Math.PI / 2, rr = i % 4 === 0 ? r : i % 2 === 0 ? r * .56 : r * .3;
    d += `${i ? 'L' : 'M'}${f(x + Math.cos(a) * rr)} ${f(y + Math.sin(a) * rr)} `;
  }
  return pth(d + 'Z', TP[dye.replace(/\d$/, '')][+(dye.slice(-1) === '1')], f(Math.min(2.2, r * .13)), TP.ink);
}
// A row of big waves right across the sea: a band of woad from the wave
// line down, each wave with a curl of white foam on its crest. y: the
// troughs; amp: how high the crests rise; len: from one crest to the
// next; x0: where the first one starts. Gives { band, line }: the band, and
// the line along its top (for a pale line echoing it lower down).
function p5WaveRow(y, amp, len, x0, k) {
  let d = '', foam = '';
  for (let x = x0 - len; x < 1260; x += len) {
    const cx = x + len * .6;
    if (!d) d = `M${f(x)} ${y}`;
    d += ` C${f(x + len * .3)} ${y} ${f(x + len * .45)} ${f(y - amp)} ${f(cx)} ${f(y - amp)} C${f(cx + len * .12)} ${f(y - amp)} ${f(cx + len * .22)} ${f(y - amp * .5)} ${f(x + len)} ${y}`;
    const c = `M${f(cx - len * .16)} ${f(y - amp * .78)} C${f(cx - len * .08)} ${f(y - amp * 1.1)} ${f(cx + len * .06)} ${f(y - amp * 1.14)} ${f(cx + len * .1)} ${f(y - amp * .82)} C${f(cx + len * .12)} ${f(y - amp * .6)} ${f(cx + len * .03)} ${f(y - amp * .5)} ${f(cx - len * .01)} ${f(y - amp * .66)}`;
    foam += pth(c, 'none', f(amp * .28 + 5), TP.ink, { 'stroke-linecap': 'round' }) + pth(c, 'none', f(amp * .28), TP.snow[0], { 'stroke-linecap': 'round' });
  }
  const echo = g(`translate(0,${f(amp * .9)})`, pth(d, 'none', 2.6, TP.woad[1], { opacity: .8 }));
  return pth(`${d} L1260 742 L-60 742Z`, tpFill('woad', k), 0, 'none') + echo + tpLine(d, 3) + foam;
}

/* ---------- page 28 ---------- */

/* ---------- page 30 ---------- */

// The people of three far-off lands, each with their own clothes: the
// miller of the windmill land, dusty in his apron; the farmer of the land
// of ditches, in her long gown and red headscarf; and the forester of the
// land of trees, red-bearded, his sleeves rolled up.
const TP_MILLER = { H: 196, skin: TP_SKIN[2], hair: 'walnut', beard: 'square', tunic: 'madder1', k: 'a', hose: 'sage', cap: 'weld', apron: 'oat', sleeves: 'rolled' };

// The great windmill, woven: a tall tower of weathered boards on a stone
// foot, its cap like an upturned boat, a gallery round its middle, and
// four big sails of cloth on a lattice. The same mill as Part Four's
// windmill sawmill (Part Four's windmillMill), in its sizes: the foot of
// the tower at (x, gy), k times. o.cls: a class for the sails, so they
// can turn.
function p5TpWindmill(x, gy, k, o = {}) {
  const w0 = 118, w1 = 70, top = -404, R = 262, side = (sg, y) => sg * (w0 + (w1 - w0) * (y + 44) / (top + 44));
  let s = '';
  // the tower, in boards, with its two windows and the open door
  s += tpShape(`M${-w0} -44 L${-w1} ${top} L${w1} ${top} L${w0} -44Z`, 'walnut1', 'c', 4);
  for (let y = -80; y > top + 10; y -= 34) s += pth(`M${f(side(-1, y) + 4)} ${y} L${f(side(1, y) - 4)} ${y}`, 'none', 2.6, TP.inkLight);
  for (const [y, w] of [[-272, 16], [-342, 13]]) s += tpShape(`M${-w} ${y} L${w} ${y} L${w} ${f(y + w * 2.6)} L${-w} ${f(y + w * 2.6)}Z`, 'woad', 'c', 3) + tpLine(`M0 ${y} L0 ${f(y + w * 2.6)} M${-w} ${f(y + w * 1.3)} L${w} ${f(y + w * 1.3)}`, 2.4);
  s += tpShape('M-54 -40 L-54 -110 Q-54 -138 0 -140 Q54 -138 54 -110 L54 -40Z', 'walnut', 'b', 4);
  // its stone foot
  s += tpShape(`M${-w0 - 12} 0 L${-w0 - 4} -48 L${w0 + 4} -48 L${w0 + 12} 0Z`, 'oat', 'a', 4);
  s += tpLine(`M${-w0 - 6} -24 L${w0 + 6} -24 M-80 -48 L-80 -24 M-20 -48 L-20 -24 M40 -48 L40 -24 M100 -48 L100 -24 M-50 -24 L-50 0 M10 -24 L10 0 M70 -24 L70 0`, 2.4);
  s += tpShape('M-54 0 L-54 -40 L54 -40 L54 0Z', 'walnut', 'b', 4);
  // the gallery round its middle
  const gy0 = -168, gx = side(1, gy0) + 34;
  for (let i = 0; i <= 8; i++) { const bx = -gx + 6 + (gx * 2 - 12) * i / 8; s += tpLimb(`M${f(bx)} ${gy0 - 4} L${f(bx)} ${gy0 - 40}`, 4, 'walnut'); }
  s += tpLimb(`M${f(-gx)} ${gy0 - 40} L${f(gx)} ${gy0 - 40}`, 6, 'walnut') + tpShape(`M${f(-gx)} ${gy0 - 8} L${f(gx)} ${gy0 - 8} L${f(gx)} ${gy0 + 4} L${f(-gx)} ${gy0 + 4}Z`, 'walnut', 'c', 3);
  for (const sg of [-1, 1]) s += tpLimb(`M${f(sg * (gx - 14))} ${gy0 + 4} L${f(sg * (gx - 14) * .72)} ${gy0 + 40}`, 6, 'walnut');
  // the cap, and a gold knob on top
  s += tpShape(`M${-w1 - 16} ${top + 8} C${-w1 - 12} ${top - 64} -34 ${top - 104} 0 ${top - 106} C34 ${top - 104} ${w1 + 12} ${top - 64} ${w1 + 16} ${top + 8} Q0 ${top + 24} ${-w1 - 16} ${top + 8}Z`, 'walnut', 'a', 4);
  for (const t of [.3, .55, .8]) s += pth(`M${f(-w1 - 14 + t * 20)} ${f(top + 4 - t * 80)} Q0 ${f(top + 14 - t * 96)} ${f(w1 + 14 - t * 20)} ${f(top + 4 - t * 80)}`, 'none', 2.4, TP.inkLight);
  s += tpLimb(`M0 ${top - 106} L0 ${top - 124}`, 4, 'walnut') + circ(0, top - 130, 9, TP.weld[0], 3, TP.ink);
  // the sails: four, on long spars, each a lattice with its cloth laced on
  const sail = () => {
    const x0 = R * .2, w = R * .2;
    let t = tpShape(`M${f(x0)} 4 L${R - 22} 4 L${R - 22} ${f(w)} L${f(x0)} ${f(w)}Z`, 'snow', 'a', 3);
    for (let i = 1; i < 7; i++) t += pth(`M${f(x0 + (R - 22 - x0) * i / 7)} 6 L${f(x0 + (R - 22 - x0) * i / 7)} ${f(w - 2)}`, 'none', 2, TP.inkLight);
    t += pth(`M${f(x0)} ${f(w * .55)} L${R - 22} ${f(w * .55)}`, 'none', 2, TP.inkLight);
    return t + tpLimb(`M0 0 L${R} 0`, 10, 'walnut');
  };
  let sails = circ(0, 0, R + 8, 'transparent', 0, 'none');
  for (let i = 0; i < 4; i++) sails += g(`rotate(${i * 90 + 22})`, sail());
  sails += circ(0, 0, 22, tpFill('walnut', 'c'), 3.4, TP.ink) + circ(0, 0, 10, TP.weld[0], 2.6, TP.ink);
  s += g('translate(0,-452)', `<g class="${o.cls || ''}">${sails}</g>`);
  return g(`translate(${x},${gy}) scale(${k})`, s);
}

