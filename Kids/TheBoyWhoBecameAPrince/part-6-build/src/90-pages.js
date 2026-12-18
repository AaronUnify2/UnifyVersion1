/* =====================================================================
   THE PAGES OF PART SIX
   kind:   cover | chapter | end (story pages have none)
   theme:  the border and paper (see THEMES, and 'mountain' in 05-border.js)
   margin: what Boots is doing in the margin
   art:    the scene function for the big picture
   vig:    the second picture beside the words (600 × 500), never tapped
   robin:  where the little crowned robin is standing [x, y, size, facing left]
   taps:   what happens when something in the picture is tapped
   Pages without a scene yet show the picture note as a sketch.
   The pages follow the script in the Google Doc one for one, and the
   words are exactly the Doc's. Seasons: late autumn (pages 1 to 4), then
   Spring before page 5, and Summer before page 9.
   ===================================================================== */

// A second picture still to be drawn: its title on its sheet, so the page
// can be laid out around it.
function vigSketch6(title, seed) {
  return vigSheet(title, seed, 30) + note(300, 290, 'picture to come', 30, 'middle');
}

const PAGES = [
  { kind: 'cover', theme: 'royal', margin: 'sit',
    note: 'The gold medallion with its crown: the mountain coming back to life, its lower slopes green and flowering and the top still bare, with the wooden cart track and the great pulley at the very top, and the prince and the woodcutters carrying saplings up it.' },

  /* ---- late autumn: the grain, the track and the hay ---- */
  // page 1: a long sentence, set a little smaller (big) so the second picture still fits sideways
  { text: 'The prince looked up at the bare mountain and knew just what to do. He sent for cartloads of grain, cheap and plentiful now that the cats were on guard, and great bales of hay.', big: 0.94, theme: 'harvest', margin: 'sit', vig: () => vigSketch6('A Cat on Every Store', 601),
    note: 'The prince rolling up his sleeves on the doorstep, and a long line of carts arriving at the foot of the mountain, piled with grain sacks and hay bales, with the brothers driving one of them. Beside it, where the grain came from: a cat on every grain store, and plenty to spare.' },
  // page 2
  { text: 'To carry it all up the steep slope, the prince built a wooden track with two carts on one long rope, running round a great pulley at the very top.', theme: 'engineer', margin: 'peek', art: p6Page2, vig: p6Vig2, robin: ROBIN62,
    taps: { drum62: tapDrum62, heave62: tapHeave62, mallet62: tapMallet62 },
    note: 'Looking up the bare mountainside: the prince points with his drawing on a board while the woodcutters lay the wooden track through the stumps, and at the top the great drum is hauled up onto its trestles with a rope and a pulley block on two tall poles. The two empty carts wait at the foot. Beside it, the track from the side: one rope round the drum runs to a cart at the bottom and a cart at the top; turn the winding wheel, and one climbs as the other comes down.' },
  // page 3: a long sentence, set a little smaller (big) so the second picture still fits sideways
  { text: 'Load by load, the woodcutters turned the winding wheel. As each full cart rolled up, an empty one rolled down on the other end of the rope, and the two balanced like a see-saw.', big: 0.88, theme: 'engineer', margin: 'sitBoots', art: p6Page3, vig: p6Vig3, robin: ROBIN63,
    taps: { wheel63: tapWheel63, board63: tapBoard63, ride63: tapRide63 },
    note: 'On the top meadow beside the head of the track: two woodcutters turn the great winding wheel and the foreman chalks a tally of loads, while the track tips over the edge and falls away steeply to the valley far below. A cart piled with grain sacks, Boots riding on top, is just coming up over the edge, and the empty cart rolls down towards the foot. Beside it, two carts on a see-saw: the empty carts balance each other, so only the grain has to be lifted.' },
  // page 4
  { text: 'They scattered the seeds all over the bare ground and tucked them in under a thick blanket of hay.', theme: 'autumn', margin: 'stretch', art: p6Page4, vig: p6Vig4, robin: ROBIN64,
    taps: { sow64: tapSow64, fork64: tapFork64, boots64: tapBoots64 },
    note: 'Halfway up the mountain in the low gold evening light, looking across the slope: the hay lies over the upper half like a quilt with its edge turned down, and the lower slope is still bare. The prince sows grain from a basket on a strap, the woodcutters fork hay over it and carry up more bales, a plump bale lies like a pillow at the top of the bed, and Boots sits on the bare ground, watching. Beside it, the ground cut through: grain on the bare earth and hay on top, keeping off the frost, stopping the rain washing the seeds away, and keeping them damp.' },

  { kind: 'chapter', title: 'Spring', theme: 'spring', margin: 'sit',
    note: 'Spring on the mountain: soft rain falling on the hay-covered slopes, the first green showing through, and the swales below brimming with clear water.' },

  /* ---- spring: the rain, the green fuzz, roots and birds ---- */
  // page 5
  { text: 'Then the rain came, and this time, it soaked in.', theme: 'thaw', margin: 'tail', art: p6Page5, vig: p6Vig5, robin: ROBIN65,
    taps: { sky65: tapSky65, swale65: tapSwale65, hay65: tapHay65 },
    note: 'The whole mountain under its hay in a soft spring rain, with no mud running off it and the creek at its foot running clear. In front, the farmer’s field, its swales brimming with clear water and their bushes in blossom, and the farmer and his wife holding a sack up between them like a roof over the children, all of them smiling up at the rain. Beside it, Part Four’s two mountains in the rain again: bare, the rain runs off and the creek goes brown; under hay, it soaks in and the creek runs clear.' },
  // page 6
  { text: 'For a while, nothing seemed to happen. Then one morning, the whole brown mountain had turned a soft, fuzzy green.', theme: 'spring', margin: 'peek', art: p6Page6, vig: p6Vig6, robin: ROBIN66,
    taps: { window66: tapWindow66, sun66: tapSun66 },
    note: 'The prince’s bedroom at the manor, early in the morning: he has flung open the wooden shutters in his nightshirt, his hair still sticking up from the pillow, one hand on a shutter and the other arm thrown up in delight. Boots stands on the deep stone sill with his back arched and his fur on end, and through the window, under a pink and gold sky, the mountain has turned a soft, pale green. His bed is behind him with the quilt thrown back and his red cape on the bedpost, and his drawing of the track is pinned on the wall. Beside it, who comes first: grass in a few weeks, then flowers in a summer, bushes in a few years and a forest in many years, the dark soil under each one getting deeper.' },
  // page 7
  { text: 'The seeds sprouted, their roots took hold, and the hay slowly turned into rich, dark soil.', theme: 'farm', margin: 'lick', art: p6Page7, vig: p6Vig7, robin: ROBIN67,
    taps: { worm67: tapWorm67, shoot67: tapShoot67 },
    note: 'Close to the ground, with the soil cut away in front: shoots of grass, grain and clover wet with dew push up through the last thin layer of hay, and below them their white roots reach down into the soil, darkest at the top where the hay has turned into soil. Earthworms tunnel through it, one pulling a hay stalk down into its burrow, with little dark worm casts on top. The robin stands on an old stump, eyeing a worm poking out of the ground. Beside it, one big worm in its burrow pulls the hay down, eats it, and leaves dark soil on top, where the grass grows that will be hay one day.' },
  // page 8
  { text: 'The birds came to feast on the grain, and wherever they flew, they dropped wild seeds of every kind.', theme: 'spring', margin: 'sit', vig: () => vigSketch6('How Birds Plant Seeds', 608),
    note: 'Flocks of little birds swooping over the slopes, with tiny seeds falling behind them. Beside it, how birds plant seeds: a bird eats a berry in one place and drops the seed somewhere far away.' },

  { kind: 'chapter', title: 'Summer', theme: 'summer', margin: 'sit',
    note: 'Summer on the mountain: wildflowers of every colour from top to bottom, bees busy among them, and the princess’s carriage coming up the road.' },

  /* ---- summer: wildflowers, saplings, turkeys and the robbers ---- */
  // page 9
  { text: 'Soon the whole mountain was covered in grass and wildflowers, in every colour you can think of.', theme: 'mountain', margin: 'sit', vig: () => vigSketch6('Mountain Wildflowers', 609),
    note: 'The mountain turned into a patchwork of colour: poppies, cornflowers, buttercups and clover, with bees buzzing everywhere. Tap the flowers to make them bloom. Beside it, the wildflowers on the mountain, each one drawn and labelled.' },
  // page 10
  { text: 'The princess came to visit often, to check on the mountain, she said.', theme: 'royal', margin: 'sit', vig: () => vigSketch6('The Princess’s Visits', 610),
    note: 'The princess stepping out of her carriage, looking straight at the prince and not at the mountain at all, while Boots rolls his eyes. Beside it, the princess’s visits marked on a calendar, more and more often.' },
  // page 11
  { text: 'When there was enough soil, the prince and the princess planted the first saplings near the top of the mountain.', theme: 'mountain', margin: 'sit', vig: () => vigSketch6('How to Plant a Sapling', 611),
    note: 'The prince and princess kneeling together among the wildflowers, patting the soil round a little sapling, with Boots supervising. Beside it, how to plant a sapling: dig a hole, set the roots in, fill in the soil, and give it a long drink.' },
  // page 12
  { text: 'Then the woodcutters, who had once cut the mountain bare, picked up spades instead of axes and planted it, one sapling at a time.', theme: 'forest', margin: 'sit', vig: () => vigSketch6('Row by Row', 612),
    note: 'Rows of woodcutters working their way up the slopes with spades and baskets of saplings, a new tree going in beside every old stump. Beside it, the mountain filling up with saplings row by row, beside a tally of trees cut and trees planted.' },
  // page 13
  { text: 'And the prince’s turkeys came up from the farm, to scratch and peck among the young trees, just as they had on the sawmill land.', theme: 'forest', margin: 'sit', vig: () => vigSketch6('How Turkeys Help Trees', 613),
    note: 'The brothers unloading the turkeys from a cart, and the flock spreading out happily among the saplings, with the littlest turkey chasing a beetle. Drawn to echo Part Three, page 6. Beside it, how turkeys help young trees, the same diagram as in Part Three: scratching loosens the soil, their droppings feed the roots, and they gobble up the bugs that nibble the leaves.' },
  // page 14
  { text: 'Down below, the farmer’s fields were full of crops, and the windmill sawed only what it should.', theme: 'harvest', margin: 'sit', vig: () => vigSketch6('Cut One, Plant One', 614),
    note: 'A wide view from the mountain: the swales brimming, the field golden with wheat, the windmill turning, and a new sapling beside every stump. Far off, the sawmill brother is selling his boards at a fair price again. Beside it, Part One’s “cut one, plant one”, now working on the mountain.' },
  // page 15
  { text: 'And the robbers worked hard on the farm every day, and in the evenings, they sat under a tree and read.', theme: 'twilight', margin: 'sit', vig: () => vigSketch6('The Robbers’ Books', 615),
    note: 'The two robbers digging, planting and mending fences while the farmer brings them lunch, with a little cutaway of them under a big tree at sunset, the tall one reading aloud and the short one following along, both in new hats. Beside it, the robbers’ growing pile of books.' },

  { kind: 'end', theme: 'twilight', margin: 'sit',
    note: 'The mountain at evening, green and flowering, with young saplings all over its slopes and the cart track still running up to the great pulley at the top; at its foot, the old lord’s house with its windows lit.' }
];
PAGES.forEach((p, i) => p.n = i);
