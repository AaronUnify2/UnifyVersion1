/* =====================================================================
   THE WINDMILL · page 11, the prince's way
   ===================================================================== */

/* ---------- two hands, reaching out to shake ----------
   Seen from very close: an open hand with its thumb up, pointing right (dir
   1) or left (dir -1). Its wrist is at 0,0 and its fingers reach to 92.
   part: 'palm' draws the whole hand; 'fingers' only the fingers, to go round
   the front of the other hand once the two have met. */
// Reaching out from the shoulder, close up: these only say where the elbow
// goes, since the rest of each arm is drawn separately.
EXTRA_POSES.offerA4 = ({ sx, sy, side, H }) => [[sx + side * H * .07, sy + H * .19], [sx + side * H * .2, sy + H * .2]];
EXTRA_POSES.offerB4 = ({ sx, sy, side, H }) => [[sx + side * H * .07, sy + H * .2], [sx + side * H * .2, sy + H * .2]];

/* ---------- page 11 ---------- */

