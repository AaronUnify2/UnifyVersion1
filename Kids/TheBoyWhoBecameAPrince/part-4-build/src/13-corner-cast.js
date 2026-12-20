/* =====================================================================
   PART FOUR · the corner guests
   Who sits in Boots's corner while he races ahead. The corner cast itself
   (castBust, castCorner, CORNER_GUESTS) is Part Three's.
   ===================================================================== */
// A white hen from the farm, facing into the page.
CORNER_GUESTS.gHen = () => ({ svg: hen(2, 0, 1.9, true), box: [-50, -76, 52] });
// The king: crown, spectacles and long white beard.
function castKing(face) {
  return { svg: castBust(KING, { r: 21, x: -6, cut: 2.3, face: Object.assign({ eyes: 'open', brows: 'normal', mouth: 'smile', specs: true }, face) }), box: [-42, -104, 30] };
}
CORNER_GUESTS.gKing = () => castKing();
CORNER_GUESTS.gKingWorried = () => castKing({ brows: 'worried', mouth: 'small' });
// The princess, peeping over the line.
function castPrincess(face) {
  return { svg: castBust(PRINCESS, { r: 23, x: -6, cut: 1.95, hands: true, face: Object.assign({ eyes: 'open', brows: 'normal', mouth: 'smile' }, face) }), box: [-40, -98, 28] };
}
CORNER_GUESTS.gPrincess = () => castPrincess();
// looking at the prince, not at us
CORNER_GUESTS.gPrincessLook = () => castPrincess({ look: -1 });
// The fox, peeping over the line, ears first; or in a fright, ears flat.
function castFox(fright) {
  let s = g('translate(0,-34)', foxHead(fright ? 'wide' : 'open', !fright, fright ? 'flat' : 'up'));
  for (const x of [4, 30]) s += ell(x, -2, 11, 8, FOX.sock, 2);
  return { svg: g(`translate(${fright ? -7 : 10},${f(CAST_LINE + 2)}) scale(-1.02,1.02)`, s), box: fright ? [-66, -76, 42] : [-50, -94, 40] };
}
CORNER_GUESTS.gFox = () => castFox(false);
CORNER_GUESTS.gFoxFright = () => castFox(true);
// The sneaky seller: his hat with the red feather, his thin moustache and
// his crafty grin.
CORNER_GUESTS.gSeller = () => ({ svg: castBust(SELLER, { r: 24, x: -8, cut: 2.3, face: SELLER_FACE }), box: [-46, -112, 36] });
// The turnip farmer's dog, fast asleep, whatever happens.
CORNER_GUESTS.gDog = () => ({ svg: g('translate(-20,-1) scale(.52)', sleepyDog()), box: [-92, -36, 50] });
// The two robbers, bare-headed and sheepish, the short one in front.
CORNER_GUESTS.gRobbersBare = () => {
  const face = { eyes: 'open', look: -1, brows: 'worried', mouth: 'small' };
  return { svg: castBust(ROBBER_TALL_BARE, { r: 17, x: 21, cut: 3.1, face }) + castBust(ROBBER_SHORT_BARE, { r: 20, x: -27, cut: 1.9, face, hands: true }), box: [-58, -92, 46] };
};
// The old lord, eyes wide at the roar.
CORNER_GUESTS.gLord = () => ({ svg: castBust(OLD_LORD, { r: 23, x: -6, cut: 2.2, hands: true, face: Object.assign({}, LORD_KIND, { eyes: 'wide', brows: 'shock', mouth: 'O' }) }), box: [-44, -96, 32] });
