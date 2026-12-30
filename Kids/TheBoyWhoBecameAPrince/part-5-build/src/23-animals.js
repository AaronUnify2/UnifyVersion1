/* =====================================================================
   THE KINGS' ANIMALS, woven: the first king's squirrel, the second king's
   lion and the third king's owl. Each faces right, feet at (0,0), as
   tpPerson's people do; place them with tpAt.
   ===================================================================== */
// STUBS: shapes at the right size, to lay pages out with. The real drawings
// keep these names, options and sizes.

// The squirrel, as tall as the first king (214), his tail taller (260).
// o.pose: 'stand' | 'bury' | 'offer' | 'point'; o.cheeks: 0 to 1, how full;
// o.eyes: 'open' | 'shut' | 'big' | 'side'; o.hold: drawn at his front paws.
function tpSquirrel(o = {}) { return tpShape('M-40 0 L-40 -190 Q0 -230 40 -190 L40 0Z', 'madder1', 'a') + tpShape('M-40 -10 L-130 -40 L-130 -260 L-60 -240Z', 'madder', 'b'); }
// The lion, MASSIVE: sitting, he is 620 tall, about three times a king.
// o.pose: 'sit' (front on, behind the king) | 'lie' (lying, side on, about
// 760 long and 330 high) | 'head' (just his head and mane, 400 across,
// centred at (0,0), to rise over a wall); o.eyes: 'open' | 'shut' | 'one';
// o.mouth: 'calm' | 'roar' | 'yawn'.
function tpLion(o = {}) {
  if (o.pose === 'head') return circ(0, 0, 200, tpFill('weld', 'a'), 4, TP.ink) + circ(0, 20, 110, tpFill('weld1', 'b'), 4, TP.ink);
  if (o.pose === 'lie') return tpShape('M-380 0 L-380 -200 L200 -240 L380 -330 L380 0Z', 'weld1', 'a');
  return tpShape('M-230 0 L-150 -330 L150 -330 L230 0Z', 'weld1', 'a') + circ(0, -420, 200, tpFill('weld', 'a'), 4, TP.ink) + circ(0, -400, 110, tpFill('weld1', 'b'), 4, TP.ink);
}
// The owl, bigger than the third king: 300 tall, 210 wide.
// o.pose: 'sit' | 'wings' (spread, 620 across) | 'sleep'; o.turn: how far her
// head has turned, -180 to 180; o.eyes: 'open' | 'shut' | 'half' | 'big';
// o.sick: true for green; o.beak: drawn at her beak.
function tpOwl(o = {}) { return tpShape('M-100 0 Q-120 -290 0 -300 Q120 -290 100 0Z', o.sick ? 'lime' : 'walnut1', 'a') + circ(-36, -220, 26, TP.snow[0], 3, TP.ink) + circ(36, -220, 26, TP.snow[0], 3, TP.ink); }

// Boots in the margin while the lion is about (hideLion: gone but for the
// tip of a puffed-up tail; peekLion: eyes just over the edge).
P5_MARGIN.hideLion = P5_MARGIN.find;
P5_MARGIN.peekLion = P5_MARGIN.find;
