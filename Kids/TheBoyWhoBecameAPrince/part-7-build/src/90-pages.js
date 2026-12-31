/* =====================================================================
   THE PAGES OF PART SEVEN
   kind:   cover | chapter | end (story pages have none)
   theme:  the border and paper (see THEMES, and 'ever' in 05-border.js)
   margin: what Boots is doing in the margin
   art:    the scene function for the big picture
   vig:    the second picture beside the words (600 × 500), never tapped
   robin:  where the little crowned robin is standing [x, y, size, facing left]
   taps:   what happens when something in the picture is tapped
   The pages follow the script in the Google Doc one for one, and the
   words are exactly the Doc's. The season page "Years Later" comes before
   page 2. The end page is the book's last picture, the family reading
   under the tree, with the Doc's closing line as its words.
   ===================================================================== */

const PAGES = [
  { kind: 'cover', theme: 'royal', margin: 'smug', art: p7Cover, robin: [884, 252, 1.4, false],
    taps: { bootsC7: tapBootsC7 },
    note: 'The gold medallion with its crown, lime-leaf vines either side. Inside, the top meadow at a summer sunset: tall firs round it, the snowy peak lit pink, and the prince and the princess hand in hand among the wildflowers, looking at each other. Boots sits with his back to them, nose in the air, very obviously not looking. The robin perches on the medallion’s gold rim. On the left, a basket of little firs; on the right, a pile of books with the gold circlet on top. Tap Boots: his ears flick round to listen and back again, “hmph!”.' },

  // page 1
  { text: 'And whenever the people of the northern lands had a hard question, they knew just who to ask.', theme: 'tower', margin: 'sitBoots', art: p7Page1, vig: p7Vig1, robin: [315, 446, .7, true],
    taps: { queue71: tapQueue71, toot71: tapToot71, cow71: tapCow71 },
    note: 'A bright autumn morning at the manor’s front door, the young lime gold. The prince sits at a big table on the steps in his cape and gold chain, and the robin sits on his inkpot. Down the drive queue the turnip farmer with his hen, the field farmer with his cow, two woodcutters and the two robbers in their new hats, each with a question in a thought bubble, and the king’s messenger gallops up with a sealed letter. Tap the queue: the bubbles swell one after another. Tap the messenger: “toot-toot!”, and his horse tosses its head. Tap the cow: the flies whirl, “bzz”. Beside it, hens behind the cows: “the cows move on”, and “three days later” the hens come behind in their house on wheels, because “the hens eat the grubs before they turn into flies, and spread the dung on the grass”. Under it: “Hens three days behind the cows mean far fewer flies.”' },

  { kind: 'chapter', title: 'Years Later', theme: 'forest', margin: 'walk', art: p7YearsLater, robin: [880, 754, .9, false],
    taps: { rumbleYL: tapRumbleYL },
    note: 'Years later, on an autumn afternoon: the mountain is thick with young trees as tall as a house, red rowans and gold birches among the firs, and the top meadow is still open. Below it the manor flies the new lord’s green flag, with smoke curling from its chimney. On the track up the mountain, a cart of timber waits near the top and an empty cart at the foot. In front, fallen leaves lie along the garden wall, and the robin sits on it. Tap the track: “rumble…”, the full cart rolls down as the empty one comes up; they meet halfway, and roll back.' },

  // page 2
  { text: 'Year after year, the trees grew taller, and the woodcutters cut only what they needed, planting a new tree for every one.', theme: 'forest', margin: 'sit', art: p7Page2, vig: p7Vig2, robin: [820, 668, .8, false],
    taps: { rings72: tapRings72, stamp72: tapStamp72, chop72: tapChop72 },
    note: 'A crisp autumn morning in the young forest, sunlight slanting through, a red rowan and a gold birch among the firs. A woodcutter chops at a tall fir, notched on the side it is to fall; beside a fresh stump a young woodcutter firms a sapling in with his boot; the robin sits on the basket of saplings; and by the stacked logs the foreman chalks a cross on the next tree to come down. Tap the stump: its rings count up, “1” to “8”, “one ring for every year!”. Tap the young woodcutter: “stamp, stamp”. Tap the axeman: “thock!”. Beside it, a notch makes it fall: “1: a notch on the side it should fall”, “2: cut from the back, a little higher: the wood left between is a hinge”, “3: down it comes, into the gap, not on the young trees”. Under it: “A notch and a hinge make a tree fall where you want it.”' },
  // page 3 (new, 30 December 2026)
  { text: 'And still the princess came with her basket, and still the prince stopped, every single time.', theme: 'summer', margin: 'sit', art: pBasket7, vig: vBasket7, robin: ROBIN_Basket7,
    taps: TAPS_Basket7, note: NOTE_Basket7 },
  // page 4: a long sentence, set a little smaller (big) so the second picture still fits sideways
  { text: 'One summer evening, among the wildflowers at the top of the mountain, the prince asked the princess to marry him, and she said yes before he had even finished asking.', big: 0.92, theme: 'ever', margin: 'peek', art: p7Page3, vig: p7Vig3, robin: [150, 590, .9, false],
    taps: { ask73: tapAsk73, yes73: tapYes73, sneeze73: tapSneeze73 },
    note: 'The top meadow at a summer sunset, looking out over the whole valley far below, the peak behind us, out of sight. Among the wildflowers the prince kneels and holds out his hand, and the princess is already nodding. Near us, Boots sits on the old great wheel with his back to them, nose up but both ears turned round to listen; the robin sits on the wheel’s rim. Tap the prince: “Will you…”, and before he has finished, “Yes!”. Tap the princess: she nods, “Yes!”. Tap Boots: a butterfly lands on his nose, his eyes cross, “ah… ah…”, “ACHOO!”, and off it flutters. Beside it, colder as you climb: the mountain from the side in bands, “summer: the wheat is ripe”, “the forest”, “spring flowers still out” and “snow all summer”, with an arrow up the side, “colder and colder”. Under it: “Spring comes later the higher you go, so flowers bloom late at the top.”' },
  // page 5 (new, 30 December 2026)
  { text: 'The prince went home to tell his family the news. There sat his old father by the fire, just where he had always been.', theme: 'hearth', margin: 'gFather', art: pNews7, vig: vNews7, robin: ROBIN_News7,
    taps: TAPS_News7, note: NOTE_News7 },
  // page 6 (new, 30 December 2026)
  { text: '“I gave your brothers a mill and a farm,” said the old farmer, “but I gave you only a cat.” “You gave me the best one of all,” said the prince.', theme: 'hearth', margin: 'smug', art: pBestOne7, vig: vBestOne7, robin: ROBIN_BestOne7,
    taps: TAPS_BestOne7, note: NOTE_BestOne7 },
  // page 7 (new, 30 December 2026)
  { text: 'The princess made the wedding cake herself, with flour from the king’s grain store, eggs from the farm and honey from the mountain. The turnip farmer brought a turnip.', theme: 'hearth', margin: 'lick', art: pCake7, vig: vCake7, robin: ROBIN_Cake7,
    taps: TAPS_Cake7, note: NOTE_Cake7 },
  // page 8
  { text: 'By the time the mountain was covered in tall trees again, the prince and the princess were married.', theme: 'ever', margin: 'stand', art: p7Page4, vig: p7Vig4, robin: [628, 366, .9, true],
    taps: { cheer74: tapCheer74, stick74: tapStick74, rings74: tapRings74 },
    note: 'The top meadow the next early summer, the snowy peak above. Under a flower arch, with the robin on top, the prince, wearing the king’s slim gold circlet, holds hands with the princess in her blue gown and a wreath of wildflowers. On the left are the king and queen, the old father with his stick and the two brothers; on the right the field farmer and his family, the turnip farmer, the woodcutters and the robbers in their hats. In front, Boots walks on his hind legs carrying the rings on a cushion. Tap the guests: “hooray!”, the mountain answers, “…ray…”, “…ray”, and petals drift down. Tap the old father: “tap, tap”. Tap Boots: a ring rolls off, “plink”, “pounce!”, he puts it back, “ahem”, and walks on. Beside it, how an echo works: “the cheer goes out”, “bounces off the rock” and “comes back a moment later”, with “rock about 170 m away: the echo takes about a second”. Under it: “Sound bounces off rock, so mountains shout back.”' },
  // page 9 (new, 30 December 2026)
  { text: 'The brothers danced, the robbers danced, and the king danced with a turkey.', theme: 'royal', margin: 'stand', art: pDance7, vig: vDance7, robin: ROBIN_Dance7,
    taps: TAPS_Dance7, note: NOTE_Dance7 },
  // page 10 (new, 30 December 2026)
  { text: '“I could always dance,” said Boots. “You just never asked me.” So the princess asked him.', theme: 'royal', margin: 'prints', art: pBootsDance7, vig: vBootsDance7, robin: ROBIN_BootsDance7,
    taps: TAPS_BootsDance7, note: NOTE_BootsDance7 },
  // page 11
  { text: 'And before long, there were little princes and princesses running all over the house.', theme: 'spring', margin: 'prints', art: p7Page5, vig: p7Vig5, robin: [640, 612, .8, true],
    taps: { ride75: tapRide75, gobble75: tapGobble75, chase75: tapChase75 },
    note: 'A spring afternoon in front of the manor, the front door open and two turkeys wandering in. The eldest chases Boots round the young lime; the middle princess rides a wooden turkey on wheels down the path, with a real turkey beside her, puzzled, and the robin riding on the wooden one’s tail; the littlest toddles after them with a dandelion. Tap the wooden turkey: it clatters along and back, “clatter, clatter!”. Tap the real turkey: “gobble?”. Tap Boots: he turns and chases the eldest the other way, “eek!”. Beside it, marks on the door frame: “the eldest, 7”, “the middle, 5” and “the littlest, 3”, with “a year’s growth” marked, and a row of paw prints all at one height, “Boots: the same every year”. Under it: “Children grow a little every year; cats stop growing at about one.”' },
  // page 12 (new, 30 December 2026)
  { text: 'In the mornings they went out with the prince, to plant things and mend things and ask him why. And when he didn’t know, they looked it up together.', theme: 'spring', margin: 'walk', art: pMorning7, vig: vMorning7, robin: ROBIN_Morning7,
    taps: TAPS_Morning7, note: NOTE_Morning7 },
  // page 13 (new, 31 December 2026)
  { text: 'Then they picked the garden with their mother: beans and berries, carrots and peas, and one enormous pumpkin that wouldn’t budge.', theme: 'summer', margin: 'smug', art: pHarvest7, vig: vHarvest7, robin: ROBIN_Harvest7,
    taps: TAPS_Harvest7,
    note: NOTE_Harvest7 },
  // page 14 (new, 30 December 2026)
  { text: 'In the afternoons they baked with the princess, up to their elbows in dough. And while it rose, there was nothing to do but wait, and talk, and lick the honey spoon.', theme: 'hearth', margin: 'peek', art: pAfternoon7, vig: vAfternoon7, robin: ROBIN_Afternoon7,
    taps: TAPS_Afternoon7, note: NOTE_Afternoon7 },
  // page 15
  { text: 'Every evening, the prince read to his children and told them all sorts of stories, while Boots slept nearby.', theme: 'hearth', margin: 'curl', art: p7Page6, vig: p7Vig6, robin: [1128, 229, .9, true],
    taps: { fire76: tapFire76, candle76: tapCandle76, book76: tapBook76, dream76: tapDream76 },
    note: 'The long room on a winter evening, snow outside and the fire lit. The prince reads the big book aloud in his armchair, the two little ones under a quilt beside him and the eldest up on the arm of the chair; the princess reads in the other chair by a beeswax candle. Boots sleeps on his velvet cushion (Part Two, page 30), his boots off beside him. In the bookcase, face out, is the prince’s first little blue book, and the robin sits on the mantel. Tap the fire: sparks fly up. Tap the candle: it flickers. Tap the book: a page turns. Tap Boots: he dreams of a mouse in a thin moustache. Beside it, how a candle burns: one candle cut in half, “the flame melts the wax”, “the wick soaks it up”, “the hot wax turns to gas, and the gas burns”. Under it: “A candle burns its wax; the wick only carries it up.”' },
  // page 16 (new, 30 December 2026)
  { text: 'And there was always something warm from the oven, and always time for one more.', theme: 'twilight', margin: 'curl', art: pOneMore7, vig: vOneMore7, robin: ROBIN_OneMore7,
    taps: TAPS_OneMore7, note: NOTE_OneMore7 },
  // page 17
  { text: 'One night, the littlest princess tiptoed over to Boots and whispered a question in his ear. Boots opened one eye, and smiled.', theme: 'hearth', margin: 'smug', art: p7Page7, vig: p7Vig7, robin: [716, 432, .9, true],
    taps: { psst77: tapPsst77 },
    note: 'The long room later that night, the fire low and the moon in the tall window. The eldest and the middle princess are asleep on the rug under the quilt, and the princess’s chair is empty, her shawl over its arm. The littlest, in her nightgown, stands on tiptoe at Boots’s ear; Boots has one green eye open and a tiny smile. The prince watches from his chair, one eyebrow up, with the robin on its back. Tap the littlest, or Boots: “psst…”, a tiny “?” floats up, and Boots’s eye shuts, then opens again with his smile. Beside it, the smallest link: the golden chain one last time, “the king”, “the prince”, “a wise neighbour”, “a farmer”, “a child”, and at the bottom “a child asking a cat”, with a question going up one link and an answer coming down another. Under it: “Anyone can ask, and anyone might know.”' },
  // page 18
  { text: 'And that is the story of how a boy became a prince.', theme: 'winter', margin: 'curl', art: p7Page8, vig: p7Vig8, robin: [348, 690, 1.3, false],
    taps: { glow78: tapGlow78, chimney78: tapChimney78, flake78: tapFlake78 },
    note: 'The manor on a snowy night, laid out like Part One’s first picture, under the same stars and moon. The mountain behind is a forest of firs under snow; smoke curls from the chimney and the lamps are lit. A trodden path runs to the door with boot prints and a cat’s paw prints in it, and the robin sits low on the left, on the snowy garden wall. Tap the window: it glows brighter. Tap the chimney: “puff! puff!”. Tap the big snowflake: it drifts down, turning, and fades. Beside it, the whole journey: the kingdom on one map, its stops numbered in order, 1 “farm”, 2 “forest”, 3 “river”, 4 “grain store”, 5 “palace”, 6 “bridge”, 7 “old house” and 8 “mountain”, with a compass and a key: “his road” in boot prints and “Boots’s trails” in paw prints. Under it: “Follow the numbers from the farm to the mountain.”' },

  // the end: the book's last picture, after the Doc's closing line
  { kind: 'end', text: 'And they all lived happily ever after. The End.', theme: 'ever', margin: 'read', art: p7End, vig: p7VigE, robin: [590, 530, .8, false],
    taps: { flipE: tapFlipE, beesE: tapBeesE, planE: tapPlanE },
    note: 'A summer afternoon in the manor garden under the big lime, grown from the sapling planted at the end of Part Six, humming with bees. Everyone is reading on a rug: the prince with his knees up, as the boy sat under his tree at the very start, and the eldest facing him the same way; the middle princess cross-legged; and the littlest on the princess’s lap, her book upside down. Boots lies along the low branch reading over the prince’s shoulder, with the robin beside him. Tap the littlest’s book: her mother turns it the right way up, “there!”, and back it goes, “hee hee!”. Tap the bees: “bzz…”. Tap Boots: he takes his plan from his boot, ticks the crown, “tick!”, and goes back to reading. Beside it, cool under a tree: “the leaves catch the sun”, “and breathe out water, which cools the air”, “hot in the sun” and “cool in the shade”. Under it: “Leaves give off water, like sweat, and that cools the air under a tree.”' }
];
PAGES.forEach((p, i) => p.n = i);
