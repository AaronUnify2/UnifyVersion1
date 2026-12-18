/* =====================================================================
   BORROWED FROM PART TWO: a copy, made by tools/borrow.mjs from
   part-2.html at commit 7660a3d, on 2026-12-18.
   Do not edit it here: Part Two is where these are drawn. To change what
   is taken, edit borrow.json and run: node tools/borrow.mjs part-2.html
   Asked for:
     skep, beeStill
   want: {"skep":"skep","beeStill":"beeStill"}
   ===================================================================== */
// A honey bee, still (for pictures in books and diagrams), facing right,
// its middle at (0,0) and about 2 × sz long.
function beeStill(sz) {
  let s = ell(-sz * .2, -sz * .62, sz * .42, sz * .3, 'rgba(255,255,255,.9)', 1, '#6b7a8a', { transform: 'rotate(-20)' });
  s += ell(sz * .22, -sz * .66, sz * .36, sz * .26, 'rgba(255,255,255,.9)', 1, '#6b7a8a', { transform: 'rotate(16)' });
  s += ell(0, 0, sz, sz * .62, '#f0b81e', 1.6, INK);
  for (const x of [-.4, .05]) s += pth(`M${f(sz * x)} ${f(-sz * .58)} Q${f(sz * (x + .12))} 0 ${f(sz * x)} ${f(sz * .58)}`, 'none', sz * .2, '#3a2a1e');
  s += circ(sz * .92, -sz * .1, sz * .34, '#3a2a1e', 1.2, INK) + circ(sz * 1.02, -sz * .18, sz * .08, '#fff', 0, 'none');
  return s + pth(`M${f(-sz)} 0 l${f(-sz * .3)} ${f(sz * .08)}`, 'none', 1.6, INK);
}

// A straw beehive (a skep): a dome of coiled straw on a little board, with
// a door at the bottom. Origin on the ground under its middle; 62 tall.
function skep() {
  let s = rct(-38, -5, 76, 8, '#8a6438', 1.6, SEPIA);
  s += pth('M-31 -4 C-33 -40 -19 -62 0 -62 C19 -62 33 -40 31 -4Z', '#d9b25a', 2, SEPIA);
  [[-14, 31], [-26, 29], [-38, 24], [-50, 15]].forEach(([y, hw]) => { s += pth(`M${-hw} ${y} Q0 ${y + 5} ${hw} ${y}`, 'none', 1.4, '#a07a32'); });
  return s + pth('M-8 -4 Q0 -18 8 -4Z', '#3a2a1e', 1.2);
}
