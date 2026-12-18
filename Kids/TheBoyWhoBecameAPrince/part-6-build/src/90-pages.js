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
    note: 'From the top meadow, looking down the track to the valley far below: two woodcutters turn the winding wheel, the foreman chalks a tally of loads, and a cart piled with grain sacks, Boots riding on top, climbs as the empty cart comes down to pass it halfway. Beside it, two carts on a see-saw: the empty carts balance each other, so only the grain has to be lifted.' },
  // page 4
  { text: 'They scattered the seeds all over the bare ground and tucked them in under a thick blanket of hay.', theme: 'autumn', margin: 'sit', vig: () => vigSketch6('A Blanket for the Seeds', 604),
    note: 'The prince, the woodcutters and Boots spreading seeds and hay across the mountaintop, like making a giant bed. Beside it, the ground cut in half: bare earth, then seeds, then the hay blanket on top, just like the mulch round the apple tree in Part One.' },

  { kind: 'chapter', title: 'Spring', theme: 'spring', margin: 'sit',
    note: 'Spring on the mountain: soft rain falling on the hay-covered slopes, the first green showing through, and the swales below brimming with clear water.' },

  /* ---- spring: the rain, the green fuzz, roots and birds ---- */
  // page 5
  { text: 'Then the rain came, and this time, it soaked in.', theme: 'thaw', margin: 'sit', vig: () => vigSketch6('Now It Soaks In', 605),
    note: 'Gentle rain over the hay-covered mountain, with no mud running down, and the farmer’s swales far below brimming with clear water. Beside it, the two mountains in the rain from Part Four, page 14, with the hay-covered one now soaking up the rain too.' },
  // page 6
  { text: 'For a while, nothing seemed to happen. Then one morning, the whole brown mountain had turned a soft, fuzzy green.', theme: 'spring', margin: 'sit', vig: () => vigSketch6('The Mountain’s Colours', 606),
    note: 'The prince throwing open his bedroom shutters at dawn, Boots on the sill with his fur standing up in surprise, and the mountain glowing pale green in the early light. Tap the window to see it brown again, then green. Beside it, the mountain’s colours through the seasons: brown, a green fuzz, a patchwork of flowers, and one day a forest.' },
  // page 7
  { text: 'The seeds sprouted, their roots took hold, and the hay slowly turned into rich, dark soil.', theme: 'farm', margin: 'sit', vig: () => vigSketch6('Hay into Soil', 607),
    note: 'Green shoots pushing up through the hay, with a cutaway beneath showing roots and earthworms. Beside it, under the ground: roots gripping the soil, and worms helping the hay break down into new soil.' },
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
