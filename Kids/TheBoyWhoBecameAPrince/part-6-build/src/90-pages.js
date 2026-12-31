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
  { kind: 'cover', theme: 'royal', margin: 'smug', art: p6Cover, robin: [884, 252, 1.4, false],
    taps: { trackC6: tapTrackC6 },
    note: 'The gold medallion with its crown, wildflower vines either side. Inside, a summer afternoon: the mountain in flower, red, blue, yellow and white, with the wooden track straight up its middle, a cart at each end, and the great wheel on the top meadow; the manor small at its foot, flying the new lord’s green flag, smoke curling from its chimney. In front, among the wildflowers, the prince in his cape holds a little fir in its ball of soil and holds out his other hand towards the mountain. The robin perches on the medallion’s gold rim. On the left, a hay bale and a grain sack with the town’s wheat sheaf on it; on the right, a spade and a little fir ready to plant. Tap the track: the full cart rolls up as the empty one rolls down, “click, click”; they meet halfway, and roll back.' },

  /* ---- late autumn: the grain, the track and the hay ---- */
  // page 1: a long sentence, set a little smaller (big) so the second picture still fits sideways
  { text: 'The prince looked up at the bare mountain and knew just what to do. He sent for cartloads of grain, cheap and plentiful now that the cats were on guard, and great bales of hay.', big: 0.94, theme: 'harvest', margin: 'stand', art: p6Page1, vig: p6Vig1, robin: ROBIN61,
    taps: { hay61: tapHay61, horse61: tapHorse61, sack61: tapSack61 },
    note: 'A late autumn morning, the sun low on the left and mist lying in the valley. On the manor’s porch the prince, in his shirtsleeves, rolls up a sleeve and looks up at the bare mountain; his cape hangs on a hook on the door, Boots sits on the step beside him with his tail up, and the robin stands on the boot scraper. The road curls away to the mountain’s foot, where the woodcutters’ tents are, with a line of carts on it getting smaller and smaller: grain carts piled with sacks marked with the wheat sheaf, and hay carts piled with bales. The nearest, piled high with sacks, is driven by the farm brother, and the sawmill brother waves from beside him. Tap the hay cart: a wisp of hay blows off and drifts down. Tap the horse: it tosses its mane, “brrr!”. Tap the big sack at the back: its wheat-sheaf mark glints. Beside it, a wheat grain drawn big and cut in half, with an ear of wheat for size: “the coat”, “the food store (we grind it into flour)” and “the baby plant”; an arrow to a loaf, “eat it”, and one to a grain sprouting in the soil, “sow it”. Under it: “The food store feeds the baby plant until its leaves can feed it.”' },
  // page 2
  { text: 'To carry it all up the steep slope, the prince built a wooden track with two carts on one long rope, running round a great pulley at the very top.', theme: 'engineer', margin: 'peek', art: p6Page2, vig: p6Vig2, robin: ROBIN62,
    taps: { drum62: tapDrum62, heave62: tapHeave62, mallet62: tapMallet62, peg62: tapPeg62 },
    note: 'Looking up the bare mountainside: the prince points with his drawing on a board while the woodcutters lay the wooden track through the stumps, and at the top the great drum is hauled up onto its trestles with a rope and a pulley block on two tall poles. The two empty carts wait at the foot. One length of the nearest rail has lost its wooden peg and swung loose, and the peg lies glowing in the dust near by. Tap the peg: it hops into its hole, a mallet knocks it down, “tonk, tonk, CLUNK!”, the rail settles straight and the prince throws up his arms, “hooray!”; then it all springs loose again. Beside it, the track from the side: one rope round the drum runs to a cart at the bottom and a cart at the top; turn the winding wheel, and one climbs as the other comes down.' },
  // page 3: a long sentence, set a little smaller (big) so the second picture still fits sideways
  { text: 'Load by load, the woodcutters turned the winding wheel. As each full cart rolled up, an empty one rolled down on the other end of the rope, and the two balanced like a see-saw.', big: 0.88, theme: 'engineer', margin: 'sitBoots', art: p6Page3, vig: p6Vig3, robin: ROBIN63,
    taps: { wheel63: tapWheel63, board63: tapBoard63, ride63: tapRide63, squeak63: tapSqueak63, grease63: tapGrease63 },
    note: 'On the top meadow beside the head of the track: two woodcutters turn the great winding wheel and the foreman chalks a tally of loads, while the track tips over the edge and falls away steeply to the valley far below. A cart piled with grain sacks, Boots riding on top, is just coming up over the edge, and the empty cart rolls down towards the foot. The full cart has a squeaky wheel, and a pot of grease stands on the grass with a brush in it. Tap the wheel: “squeeeak!”, Boots claps his paws over his ears, and a round glass shows the dry wheel close up, catching and slipping on its axle. Tap the grease pot: the brush flies up, “dab, dab”, “ahh…”, the wheel slides round without a sound, the carts roll and Boots sits at his ease; then the wheel is dry again. Beside it, two carts on a see-saw: the empty carts balance each other, so only the grain has to be lifted.' },
  // page 4
  { text: 'They scattered the seeds all over the bare ground and tucked them in under a thick blanket of hay.', theme: 'autumn', margin: 'stretch', art: p6Page4, vig: p6Vig4, robin: ROBIN64,
    taps: { sow64: tapSow64, fork64: tapFork64, boots64: tapBoots64 },
    note: 'Halfway up the mountain in the low gold evening light, looking across the slope: the hay lies over the upper half like a quilt with its edge turned down, and the lower slope is still bare. The prince sows grain from a basket on a strap, the woodcutters fork hay over it and carry up more bales, a plump bale lies like a pillow at the top of the bed, and Boots sits on the bare ground, watching. Beside it, the ground cut through: grain on the bare earth and hay on top, keeping off the frost, stopping the rain washing the seeds away, and keeping them damp.' },
  // page 5 (new, 30 December 2026)
  { text: 'The princess kept back one sack of grain. She had it ground into flour, rolled up her sleeves, and began to bake.', theme: 'hearth', margin: 'sit', art: pBake6, vig: vBake6, robin: ROBIN_Bake6,
    taps: TAPS_Bake6, note: NOTE_Bake6 },
  // page 6 (new, 30 December 2026)
  { text: 'Good bread can’t be hurried. The dough rested and rose, and rested and rose again, while the prince ran past the window four times.', theme: 'hearth', margin: 'peek', art: pRise6, vig: vRise6, robin: ROBIN_Rise6,
    taps: TAPS_Rise6, note: NOTE_Rise6 },
  // page 7 (new, 30 December 2026)
  { text: 'That evening, everyone broke warm bread together, and nobody said a word until every crumb was gone.', theme: 'twilight', margin: 'curl', art: pBread6, vig: vBread6, robin: ROBIN_Bread6,
    taps: TAPS_Bread6, note: NOTE_Bread6 },

  { kind: 'chapter', title: 'Spring', theme: 'spring', margin: 'curl', art: p6Spring, robin: ROBIN_SP6,
    taps: { lambsSp6: tapLambsSp6, swallowsSp6: tapSwallowsSp6 },
    note: 'Early spring on a soft grey morning, in the arch, with a sprig of blossom and a swallow in its roundels. Below the mountain, still brown under its hay, with grey rain clouds gathering on its top, the farmer’s field is turning green, its swales full of water and the bushes along their banks white and pink with blossom; the farmer and his wife walk along a bank to look. The swallows are back, swooping low. In front, lambs in the next field, and the two children leaning on the fence to watch them; the robin sits on a fence post. Tap the lambs: they skip, “baa!”. Tap the swallows: they swoop down and round, and back.' },

  /* ---- spring: the rain, the green fuzz, roots and birds ---- */
  // page 8
  { text: 'Then the rain came, and this time, it soaked in.', theme: 'thaw', margin: 'sit', art: p6Page5, vig: p6Vig5, robin: ROBIN65,
    taps: { sky65: tapSky65, swale65: tapSwale65, hay65: tapHay65 },
    note: 'The whole mountain under its hay in a soft spring rain, with no mud running off it and the creek at its foot running clear. In front, the farmer’s field, its swales brimming with clear water and their bushes in blossom, and the farmer and his wife holding a sack up between them like a roof over the children, all of them smiling up at the rain. Beside it, Part Four’s two mountains in the rain again: bare, the rain runs off and the creek goes brown; under hay, it soaks in and the creek runs clear.' },
  // page 9
  { text: 'For a while, nothing seemed to happen. Then one morning, the whole brown mountain had turned a soft, fuzzy green.', theme: 'spring', margin: 'peek', art: p6Page6, vig: p6Vig6, robin: ROBIN66,
    taps: { window66: tapWindow66, sun66: tapSun66 },
    note: 'The prince’s bedroom at the manor, early in the morning: he has flung open the wooden shutters in his nightshirt, his hair still sticking up from the pillow, one hand on a shutter and the other arm thrown up in delight. Boots stands on the deep stone sill with his back arched and his fur on end, and through the window, under a pink and gold sky, the mountain has turned a soft, pale green. His bed is behind him with the quilt thrown back and his red cape on the bedpost, and his drawing of the track is pinned on the wall. Beside it, who comes first: grass in a few weeks, then flowers in a summer, bushes in a few years and a forest in many years, the dark soil under each one getting deeper.' },
  // page 10
  { text: 'The seeds sprouted, their roots took hold, and the hay slowly turned into rich, dark soil.', theme: 'farm', margin: 'lick', art: p6Page7, vig: p6Vig7, robin: ROBIN67,
    taps: { worm67: tapWorm67, shoot67: tapShoot67 },
    note: 'Close to the ground, with the soil cut away in front: shoots of grass, grain and clover wet with dew push up through the last thin layer of hay, and below them their white roots reach down into the soil, darkest at the top where the hay has turned into soil. Earthworms tunnel through it, one pulling a hay stalk down into its burrow, with little dark worm casts on top. The robin stands on an old stump, eyeing a worm poking out of the ground. Beside it, one big worm in its burrow pulls the hay down, eats it, and leaves dark soil on top, where the grass grows that will be hay one day.' },
  // page 11
  { text: 'The birds came to feast on the grain, and wherever they flew, they dropped wild seeds of every kind.', theme: 'spring', margin: 'walk', art: p6Page8, vig: p6Vig8, robin: ROBIN68,
    taps: { flock68: tapFlock68, thrush68: tapThrush68 },
    note: 'The slope where the track was built, seen from low down, now soft and green, the track finished with posts along it and its carts parked at the top and the foot. A flock of sparrows and finches swirls down out of the sky onto the grain, and more peck about the slope; woodpigeons fly over, and thrushes and blackbirds fly out of the holly bushes along the edge of the old wood, only a few berries left on them. Birds sit on stumps and posts with tiny seeds falling under them, and near us a thrush on a stump holds a red holly berry in its beak. The robin sits on the first post. Beside it, how birds plant seeds: a thrush eats a rowan berry at the edge of the wood, flies far away, sits on a stump on the mountain and drops the seed, and a rowan seedling comes up beside the stump.' },

  { kind: 'chapter', title: 'Summer', theme: 'summer', margin: 'stretch', art: p6Summer, robin: ROBIN_SU6,
    taps: { larkSu6: tapLarkSu6, beeSu6: tapBeeSu6, poppySu6: tapPoppySu6 },
    note: 'High summer at noon, in the arch, with a poppy and the sun in its roundels, seen from low down in the long grass at the mountain’s foot: a skylark rising high in the blue, singing; a bumblebee on a clover head; a poppy just bursting out of its bud; buttercups, daisies and cornflowers all round, and the slope behind soft and out of focus, the mountain itself out of sight. The robin sits on an old stump. Tap the lark: it sings, “tirra-lirra!”. Tap the bee: it buzzes, “bzzz…”. Tap the poppy: it opens wide, then folds back into its bud.' },

  /* ---- summer: wildflowers, saplings, turkeys and the robbers ---- */
  // page 12
  { text: 'Soon the whole mountain was covered in grass and wildflowers, in every colour you can think of.', theme: 'mountain', margin: 'smug', art: p6Page9, vig: p6Vig9, robin: ROBIN69,
    taps: { blooms69: tapBlooms69, bee69: tapBee69 },
    note: 'The whole mountain from the valley, covered from its foot to the top meadow in drifts of wildflowers, with the track running up the middle. Close in front, the meadow is full of the same flowers, red poppies, blue cornflowers, yellow buttercups, white daisies and pink clover, and bees are busy everywhere. By a bench with three straw beehives on it stands the farmer’s wife in a straw hat and a bee veil, and the robin sits on the end of the bench. Beside it, a straw beehive cut in half: the young bees low down in the comb, the bees’ own honey for the winter above and round them, and a little cap hive on top with a comb of spare honey, which is ours. A bee flies home from a clover flower with nectar.' },
  // page 13
  { text: 'The princess came to visit often, to check on the mountain, she said.', theme: 'royal', margin: 'lick', art: p6Page10, vig: p6Vig10, robin: ROBIN610,
    taps: { horse610: tapHorse610, ribbon610: tapRibbon610, boots610: tapBoots610 },
    note: 'Summer at the old lord’s house, its gate mended and the WELCOME sign on it. The princess steps down from her carriage looking only at the prince, who comes to meet her in his cape with hay still in his hair, holding out his hand. Behind them the mountain is in flower, and the coachman on his box points up at it, but nobody looks. Boots stands on the gatepost rolling his eyes, and the robin sits on the carriage lamp. Beside it, the road on a map: from the palace over the bridge, a night’s camp, and on to the old lord’s house, with a scale bar of one day’s drive: two days each way, just to see a mountain.' },
  // page 14 (new, 30 December 2026)
  { text: 'One day the prince came hurrying by, with a spade in one hand and a plan in the other. Then he smelled honey cakes, and he stopped.', theme: 'summer', margin: 'stand', art: pSmell6, vig: vSmell6, robin: ROBIN_Smell6,
    taps: TAPS_Smell6, note: NOTE_Smell6 },
  // page 15 (new, 30 December 2026)
  { text: 'Each little cake was shaped like a different flower. “What are the petals for?” asked the prince. “They’re not for anything,” said the princess. “They’re just lovely.”', theme: 'summer', margin: 'lick', art: pPetals6, vig: vPetals6, robin: ROBIN_Petals6,
    taps: TAPS_Petals6, note: NOTE_Petals6 },
  // page 16 (new, 30 December 2026)
  { text: 'So they sat in the long grass and watched the sun go down. And for once, the prince didn’t fix anything at all.', theme: 'twilight', margin: 'curl', art: pSunset6, vig: vSunset6, robin: ROBIN_Sunset6,
    taps: TAPS_Sunset6, note: NOTE_Sunset6 },
  { kind: 'chapter', title: 'Autumn', theme: 'autumn', margin: 'walk', art: pAutumn6, robin: ROBIN_Autumn6,
    taps: TAPS_Autumn6, note: NOTE_Autumn6 },
  // page 17
  { text: 'When there was enough soil, the prince and the princess planted the first saplings near the top of the mountain.', theme: 'mountain', margin: 'sitBoots', art: p6Page11, vig: p6Vig11, robin: ROBIN611,
    taps: { can611: tapCan611, boots611: tapBoots611 },
    note: 'The top meadow on a golden autumn afternoon, the last flowers gone to seed. The prince and the princess kneel either side of a little fir, patting the fresh soil round it, a watering can beside them and a basket of little firs still to plant. Boots sits on a stump with his arms folded, supervising; the prince’s cape is folded on another stump, and the robin sits on top of the spade. Behind them stands the great wheel at the head of the track, and far below the valley is gold. Beside it, how to plant a sapling, in four steps: dig a hole wider than the roots, set it in as deep as it grew, fill it and firm it with your heel, and give it a long drink.' },
  // page 18
  { text: 'Then the woodcutters, who had once cut the mountain bare, picked up spades instead of axes and planted it, one sapling at a time.', theme: 'forest', margin: 'stand', art: p6Page12, vig: p6Vig12, robin: ROBIN612,
    taps: { mist612: tapMist612, spade612: tapSpade612 },
    note: 'The same slope as the woodcutting pages, seen from the same place, on a misty autumn morning. The woodcutters work their way up in a long row with spades and baskets of little firs, a new tree going in beside every old stump; below them the slope is already dotted with fresh green firs, and above them it is still tawny grass gone to seed. The axe is stuck in its old stump, and the robin sits on its head. Beside it, where the little trees come from: under the old firs on the far side, winged seeds spin down and come up in the shade, where it is too dark for them to grow big, so they are lifted, roots and all, and planted out on the open slope, where there is plenty of light.' },
  // page 19 (new, 30 December 2026)
  { text: 'When the last sapling was in, the princess baked pies with apples from the farm where the prince grew up, and everyone sat down at one long table.', theme: 'harvest', margin: 'smug', art: pPies6, vig: vPies6, robin: ROBIN_Pies6,
    taps: TAPS_Pies6, note: NOTE_Pies6 },
  // page 20
  { text: 'And the prince’s turkeys came up from the farm, to scratch and peck among the young trees, just as they had on the sawmill land.', theme: 'forest', margin: 'peek', art: p6Page13, vig: p6Vig13, robin: ROBIN613,
    taps: { flock613: tapFlock613, little613: tapLittle613 },
    note: 'The next spring, on the low slopes, bright and new: the mountain behind is speckled with knee-high firs and flowers. The brothers have brought the turkeys up in slatted crates on the farm cart. The farm brother lifts a hen out in his arms, the sawmill brother lifts a lid, and two heads poke out between the slats; the flock is already spreading out among the little firs. The littlest turkey is chasing a beetle towards Boots, who is dozing in the sun. Drawn to echo Part Three, page 6, where the turkeys among young trees were only a thought-cloud. The robin sits on the cart wheel. Beside it, the same diagram as in Part Three: they eat the bugs, they scratch out weeds, and turkey poo is tree food, with the one rule for a whole mountain: a few days in each patch, then move them on.' },
  // page 21
  { text: 'Down below, the farmer’s fields were full of crops, and the windmill sawed only what it should.', theme: 'harvest', margin: 'sit', art: p6Page14, vig: p6Vig14, robin: ROBIN614,
    taps: { mill614: tapMill614, wheat614: tapWheat614, inset614: tapInset614 },
    note: 'Harvest, the year after, looking down from the mountain’s lower slopes: young firs by their stumps in front of us, a robin on the nearest, and below, the farmer’s field gold with wheat between its swales, grassed over now with a thread of water in each and the bushes on their banks grown big and full of berries. The family is reaping: the farmer with his sickle at the edge of the standing wheat, his wife tying a sheaf, the boy carrying one, the girl standing them in stooks. Beyond the field the windmill turns, sawing slowly beside a modest stack of boards and its FAIR PRICE sign, and far off is the old lord’s house. In a round inset, the sawmill brother at the market, selling his boards at a fair price again. Beside it, where the rain goes now: it soaks into the planted slope, creeps down through the ground for weeks, and comes out at the foot as a spring, so the creek runs all summer.' },
  // page 22
  { text: 'And the robbers worked hard on the farm every day, and in the evenings, they sat under a tree and read.', theme: 'twilight', margin: 'read', art: p6Page15, vig: p6Vig15, robin: ROBIN615,
    taps: { hat615: tapHat615, lunch615: tapLunch615, read615: tapRead615 },
    note: 'The turnip farm at midday, with the mountain green behind it. The two robbers are putting up a new post-and-rail fence along the turnip patch: the tall one holds the new top rail against the end post while the short one hammers in the nail, and behind them are rows of young turnips. The turnip farmer comes across with their lunch in a basket, wide awake and grinning, his dog flat out asleep in the grass. Both robbers wear new hats, the same shapes as the ones they lost at the bridge but clean and new. The robin sits on the finished top rail. In a round inset, the evening: the two of them on a log under a big tree at sunset, the tall one reading aloud and the short one following the line with his finger. Beside it, how they learn to read: H, A and T chalked on a slate, each letter’s sound under it, run together into “hat!”.' },

  { kind: 'end', theme: 'twilight', margin: 'curl', art: p6End, vig: p6VigE, robin: ROBIN_E6,
    taps: { limeE6: tapLimeE6, windowE6: tapWindowE6, starE6: tapStarE6 },
    note: 'Autumn dusk in the manor garden. The prince and the princess plant a young lime on the lawn, its leaves gone gold: she kneels and holds it straight, patting the soil round it, and he firms the soil with his boot; Boots sits by them. The spade stands in the heap of soil left over, with the robin on its handle. Behind, the mountain at evening, dotted with saplings, with the track and the great wheel; the manor’s windows are lit, smoke curls from its chimney, and the first star is out. This is the lime the family reads under at the end of Part Seven. Tap the lime: the princess pats the soil, “pat, pat”. Tap the window over the door: its candle flickers. Tap the star: it twinkles. Beside it, the lime as it was planted, with a girl beside it, its low branch at her shoulder, and the same tree many years later, “taller from the top” and “fatter all round”, a dashed line joining the two low branches: “the same branch”, “it never climbs”. Under it: “A tree grows up from its tips, so its low branches stay low.”' }
];
PAGES.forEach((p, i) => p.n = i);
