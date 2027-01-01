/* =====================================================================
   THE PAGES OF PART FIVE
   kind:   cover | chapter | end (story pages have none)
   theme:  the border and paper (see THEMES)
   margin: what Boots is doing in the corner (CORNER_LIFE, in 24-corner-….js)
   art:    the scene function for the big picture
   vig:    the second picture beside the words (600 × 500), some can be tapped
   robin:  where the little crowned robin is standing [x, y, size, facing left]
   taps:   what happens when something in the picture is tapped
   Pages without a scene yet show the picture note as a sketch.
   The pages follow the script in the Google Doc one for one.
   A story inside a story: the carriage at sunset (1, 2, 8, 28, 43, 44), the
   kings’ tale of long ago (3–42), and the old lord’s house at night (45–52).
   ===================================================================== */

// A second picture still to be drawn: its title on its sheet, so the page
// can be laid out around it.
function vigSketch(title, seed) {
  return vigSheet(title, seed, 30) + note(300, 290, 'picture to come', 30, 'middle');
}

const PAGES = [
  { kind: 'cover', theme: 'royal', margin: 'tin0', art: p5Cover, robin: [884, 252, 1.4, false],
    taps: { foodC5: tapGiftC5, coinsC5: tapGiftC5, wisdomC5: tapGiftC5, taleC5: tapTaleC5 },
    note: 'The gold medallion with its crown. Across the top hangs a tapestry banner, woven like the king’s tale: the three kings of long ago, the first with a sack of grain on his back, the second holding out a silver coin with his own head on it, and the third, old now, reading a book. Under them runs a woven band of sheaves, coins and books, with red and blue points along its edge. Below the banner, the golden carriage rolls along the last stretch of road at sunset, its lamps lit, the king at the front window and the princess and the prince at the back. The sun is going down behind it, and ahead, at the foot of the bare mountain, stands the old lord’s house among the stumps and muddy fields. On the left, a sheaf of wheat and a sack of grain; on the right, a pile of books and a silver coin. Tap a king: he holds his gift up, “food!”, “coins!”, “wisdom!”. Tap the carriage: it rocks along the road, and the king begins, “long, long ago…”.' },

  /* ---- in the carriage, at dusk ---- */
  // page 1
  { text: 'At sunset, on the last stretch of road, the king grew quiet. These lands were in such a muddle, their lord must be missing.', theme: 'autumn', margin: 'tin1', art: p5Page1, vig: dv5Vig1, robin: [1104, 724, .9, true],
    taps: { hmm1: tapHmm1, clink1: tapClink1 },
    note: 'The golden carriage in the low evening light, with its lamps lit. The sun is going down behind it, and long shadows stretch ahead along the road. At the front window the king looks out, quiet and a little worried, at stumps and muddy fields with the sunset in their puddles, and a broken fence. Far off, at the foot of the bare mountain, stands the old lord’s house, its windows dark and logs heaped against its walls, and its flagpole empty. Beside it, how to tell whether a great house’s lord is at home: the same house twice. On the left, its windows lit, a flag flies from its pole and smoke rises from a chimney: the lord is home. On the right, the pole is bare and the windows dark: he is away.' },
  // page 2
  { text: '“Do you know how my family came to be kings?” he asked the prince.', theme: 'royal', margin: 'tin2', art: p5Page2, vig: p5Vig2, robin: [1100, 66, 1, true],
    taps: { mouth2: tapMouth2, lean2: tapLean2 },
    note: 'Inside the carriage, as in Part Four: red padded walls, purple velvet seats, and a lamp lit. Gold light from the setting sun comes slanting in through the window, where stumps and mud go by; through the far window is the bare mountain. The king leans in to ask, his mouth open, his eyes on the prince. The princess, between them, smiles with her eyes shut: she has heard this story many, many times. The prince turns to the king, listening. Beside it, the line of kings: three gold medallions in a row for the first, second and third kings, woven as in the tale, with a sack of grain, a coin and a book; then a dotted line of little crowns, “and many more”, back along the bottom to the king today.' },

  /* ---- the first king ---- */
  // page 3
  { text: '“Long, long ago, people here grew food by the river. But every winter, it ran out, and everyone went hungry.”', theme: 'river', margin: 'tin3', art: p5Page3, vig: p5Vig3,
    taps: { scritch3: tapScritch3, snow3: tapSnow3, tonk3: tapTonk3 },
    note: 'Drawn like an old tapestry: a few thatched English cottages by the river, smoke from their chimneys and people scratching at the soil with sticks in summer; the same cottages deep in snow, no smoke, and empty pots, in winter. Beside it, the map of the land, with only the river, the hills and the first homes.' },
  // page 4
  { text: '“But the first king had a squirrel. All autumn long he buried nuts, and all winter long he ate them.”', theme: 'harvest', margin: 'tin4', art: pSquirrel5, vig: vSquirrel5, robin: ROBIN_Squirrel5,
    taps: TAPS_Squirrel5, note: NOTE_Squirrel5 },
  // page 5
  { text: '“So the first king cut stone from the hills and built a grain store, and filled it every autumn with food for the winter.”', theme: 'harvest', margin: 'tin5', art: p5Page4, vig: p5Vig4,
    taps: { heft4: tapHeft4, block4: tapBlock4 },
    note: 'Tapestry people hauling stone blocks down from a little quarry in the hills, and carrying sacks into the big stone grain store by the river, with the first king, sleeves rolled up, carrying one too. The first king’s giant squirrel joins the queue, his cheeks full, with one more nut for the store. Beside it, the year’s food, month by month: without a store, it runs out by midwinter; with one, it lasts until spring.' },
  // page 6
  { text: '“But the people in the hills had no store. So every winter, hungry raiders came down to take the king’s grain.”', theme: 'harvest', margin: 'tin6', art: p5Page5, vig: p5Vig5,
    taps: { tummy5: tapTummy5, tiptoe5: tapTiptoe5 },
    note: 'Tapestry raiders creeping down the snowy hills with empty sacks, thin and hungry, more sneaky than scary, all eyeing the one full store by the river. The giant squirrel, busy burying something, has just noticed them. Beside it, the map, with poor, hungry homes in the hills all around, the one full store by the river, and an arrow from every hill pointing at it.' },
  // page 7
  { text: '“Every sack they took was a sack some family had worked all summer to grow. And that winter, the farmers’ own children went hungry.”', theme: 'winter', margin: 'tin7', art: pSacks5, vig: vSacks5, robin: ROBIN_Sacks5,
    taps: TAPS_Sacks5, note: NOTE_Sacks5 },

  /* ---- in the carriage again: the prince guesses ---- */
  // page 8
  { text: '“Just like our turnip robbers!” said the prince. “Just like them,” said the king. “So what do you think the second king did?”', theme: 'royal', margin: 'tin8', art: p5Page2, vig: () => vigSketch('Why a Coach Sways', 5108), robin: null,
    taps: {},
    note: 'STAND-IN: the bump in the coach' },

  /* ---- the second king ---- */
  // page 9
  { text: '“‘Being hungry does not make it yours,’ said the second king. ‘If we cannot keep what we grow, soon nobody will grow anything at all.’”', theme: 'royal', margin: 'tin9', art: pNotYours5, vig: vNotYours5, robin: ROBIN_NotYours5,
    taps: TAPS_NotYours5, note: NOTE_NotYours5 },
  // page 10
  { text: '“So the second king built great walls around the store, and the raiders bumped their noses on the stones.”', theme: 'engineer', margin: 'tin10', art: p5Page6, vig: p5Vig6,
    taps: { bonk6: tapBonk6, peer6: tapPeer6 },
    note: 'Tapestry walls rising in a ring around the grain store and the cottages, built from stone carted down from the quarry in the hills (much bigger now), with the people safe inside and the raiders outside rubbing their noses. Tap a raider: he bonks his nose on the wall, wobbles, and rubs it. Behind the king, as big as the grain store, sits his enormous lion. Beside it, the wall cut in half: a deep stone footing so nobody can dig underneath, thick walls too heavy to push over, and a walkway along the top where the guards keep watch.' },
  // page 11
  { text: '“But a wall is only as strong as the people who stand on it. So the farmers trained with spear and shield and bow, until they were as fierce as they were hard-working.”', theme: 'engineer', margin: 'tin11', art: pTrain5, vig: vTrain5, robin: ROBIN_Train5,
    taps: TAPS_Train5, note: NOTE_Train5 },
  // page 12
  { text: '“And behind the king stood his lion, the biggest and fiercest in all the world. But the lion never took a step unless the king said so.”', theme: 'royal', margin: 'tin12', art: pLion5, vig: vLion5, robin: ROBIN_Lion5,
    taps: TAPS_Lion5, note: NOTE_Lion5 },
  // page 13
  { text: '“The next winter, the raiders came whooping down from the hills, every one running his own way.”', theme: 'winter', margin: 'tin13', art: pWhoop5, vig: vWhoop5, robin: ROBIN_Whoop5,
    taps: TAPS_Whoop5, note: NOTE_Whoop5 },
  // page 14
  { text: '“But there stood the farmers, shoulder to shoulder and shield to shield, with the king in the middle. Not one of them moved.”', theme: 'winter', margin: 'tin14', art: pLine5, vig: vLine5, robin: ROBIN_Line5,
    taps: TAPS_Line5, note: NOTE_Line5 },
  // page 15
  { text: '“The raiders slowed. They stopped. One by one, they put down their clubs. And they fell into line.”', theme: 'winter', margin: 'tin15', art: pFell5, vig: vFell5, robin: ROBIN_Fell5,
    taps: TAPS_Fell5, note: NOTE_Fell5 },
  // page 16
  { text: '“‘First, you must put it right,’ said the king. So the raiders worked all spring, until every sack was paid back. They said sorry at every door, and the farmers forgave them.”', theme: 'harvest', margin: 'tin16', art: p5Page7, vig: () => vigSketch('Paying It Back', 5116), robin: null,
    taps: {},
    note: 'STAND-IN: sorry at every door' },
  // page 17
  { text: '“But the raiders still had no food of their own. So the king made a deal: ‘Work for the kingdom, and you’ll never go hungry again.’”', theme: 'engineer', margin: 'tin17', art: p5Page7, vig: p5Vig7,
    taps: { beckon7: tapBeckon7, wow7: tapWow7 },
    note: 'The second king at the open gate, sacks of grain on one side and a heap of spades, hammers and buckets on the other, and the raiders peering in, very surprised. The lion looks over the top of the gate. Beside it, the market balance: a sack of grain in one pan, and a spade and a hammer in the other, perfectly even, just like the prince’s deal with the robbers in Part Four, page 6.' },
  // page 18
  { text: '“‘Keep the peace,’ said the king, ‘and these walls will guard you too.’ And the king kept the rules as well, for a promise only works if everyone keeps it.”', theme: 'engineer', margin: 'tin18', art: pPromise5, vig: vPromise5, robin: ROBIN_Promise5,
    taps: TAPS_Promise5, note: NOTE_Promise5 },
  // page 19
  { text: '“At first, the king paid them in grain. But a family can only eat so much, and the rest went damp, or the mice got it. All that hard work, gone by spring.”', theme: 'market', margin: 'tin19', art: pDamp5, vig: vDamp5, robin: ROBIN_Damp5,
    taps: TAPS_Damp5, note: NOTE_Damp5 },
  // page 20
  { text: '“The raiders dug in the king’s quarry, until one day, deep in the hill, a pick struck something that glittered: silver!”', theme: 'engineer', margin: 'tin20', art: pageV20, vig: vigV20,
    taps: { pickV20: c => stepV20(c, STEPS_V20), lionV20: lionTapV20 },
    note: 'Tapestry, close up, deep in the quarry by the light of one lantern: a raider with his pick raised at a great slab of rock, the squirrel and a mole watching, a red-haired raider leaning on her spade, the robin on the timbers, and, filling the hole at the top, one enormous eye: the lion. Tap anywhere: tink, a chip flies and a crack starts; tink, it runs further; CRRRACK, the whole slab falls flat, WHUMP, and behind it is a wall of branching silver, so bright that everybody covers their eyes, and then sees himself in it. Tap again and the mole, all by himself, puts the slab back. Tap the lion’s eye and it has a look round. Beside it, the hill cut in half: grass, soil, rock, and the silver in the cracks, where hot water left it long ago.' },
  // page 21
  { text: '“The smiths heated the ore in a roaring furnace until the silver melted out, and stamped it into shiny coins.”', theme: 'engineer', margin: 'tin21', art: pageV21, vig: vigV21, onShow: startV21,
    taps: { mintV21: c => stepV20(c, STEPS_V21), pressV21: pressTapV21 },
    note: 'Tapestry, close up: one long machine along a bench, worked by tapping anywhere, each tap the next step, with gold sparkles round whatever is ready. Two pumps of the bellows take the fire from red to white, and blow the smith’s moustache back; the gate lifts and the silver runs down into three moulds, and a blank rolls on to the die; the raider with the hammer brings it down on the stamp his helper is holding, CLANG, and everything and everybody jumps; then the hot new coin spins across to the bucket, TSSSSS, and lands on the king’s pile, and he looks at the face on it and feels his own nose. The fire dies down, the pile is one coin higher (after six it topples), and it can all be done again. Beside it, how the king got on the coin: the stamp has his face carved into it back to front, so the coin comes out the right way round; tap it and it shuts on a plain disc, CLANG, and opens again.' },
  // page 22
  { text: '“The king paid the raiders in silver coins, and anyone could bring a coin to the king’s store and swap it for grain.”', theme: 'market', margin: 'tin22', art: p5Page10, vig: p5Vig10,
    taps: { pay10: tapPay10, bite10: tapBite10, hatch10: tapHatch10 },
    note: 'Out in the country the raiders mend the road, dig a ditch and cart stones; at the front, pay day: the king at his table with a chest of silver coins, one for each raider. The youngest bites his coin to see if it’s real, and at the store’s hatch a raider swaps his coin for a sack. The lion watches over the hill. Beside it, what a coin is worth: one coin, one sack, because the store behind the hatch is always full, so a coin can always buy something real.' },
  // page 23
  { text: '“Soon everyone used coins. A coin is a favour saved for later: help today, and tomorrow spend it on bread or a tool.”', theme: 'market', margin: 'tin23', art: pageV23, vig: sheetV23,
    taps: { goV23: c => stepV20(c, STEPS_V23) },
    note: 'One coin’s whole journey, close up. On the left the baker stands behind his counter, with an enormous loaf on it and the oven alight; on the right the old smith leans over his fence, with his goat beside him, a new bread shovel for sale and a shining silver coin held up in his hand; and between them the raider with the walnut hair holds the broken rail of the fence, hammer ready. Each tap is the next good step: tap, tap, BANG goes the nail; the smith throws him the coin; he turns round, buys the loaf, which is bigger than his head, and takes a bite, CHOMP; the baker throws the coin over everybody’s heads to the smith, and the new shovel comes flying back (the raider ducks); then the goat breaks the fence again, and round it all goes once more. Beside it, why a coin is a favour saved for later: a loaf today, next week and next year, by when only crumbs and a mouse are left, and under it a coin, which is as good as ever every time.' },
  // page 24
  { text: '“One raider saved a coin every week while he was young and strong. And when he was old, and his back was sore, he had bread on his table and a fire in his hearth.”', theme: 'hearth', margin: 'tin24', art: pageV24, vig: vOldRaider5, robin: ROBIN_OldRaider5,
    taps: { potV24: c => stepV20(c, STEPS_V24) }, note: 'One man’s life in one room, with a post up the middle, notched once for every week. On the left he is young, in a bare room, holding his first coin over a big clay pot that is cut away so you can see in; through his half of the doorway it is spring and a sapling has just been planted. On the right he is old: it is winter outside and the tree is tall, and he sits with his bare feet up at a roaring fire, a grandchild on his knee, bread and hot soup on the shelf and the same pot beside him, full. Each tap drops in one more coin, clink: the coins rise, the young man’s beard grows long, then grey, then white, and the tree outside grows, flowers, has apples, and gives one to the squirrel. When the pot is full the old man wiggles his toes; one more tap and it all runs back to the first coin. Beside it, what a coin a week adds up to: one coin, then 52 after a year, then 520 after ten.' },
  // page 25
  { text: '“Even the squirrel buried a coin or two. And because the walls were strong and the farmers were brave, what you saved stayed yours.”', theme: 'market', margin: 'tin25', art: pSafe5, vig: sheetV25, robin: ROBIN_Safe5,
    taps: Object.assign({}, TAPS_Safe5, { keyV25: c => stepOwnV25(c, STEPS_V25) }), note: NOTE_Safe5.replace(/ Beside it, .*$/, ' Beside it, how a town kept its savings long ago: a heavy chest with three locks, and three people with one key each; each tap turns one key, and only when all three have turned does the lid spring open.') },
  // page 26
  { text: '“The raiders settled outside the walls, and those who helped most were trusted with lands: the first lords and ladies.”', theme: 'market', margin: 'tin26', art: p5Page12, vig: dv5Vig12,
    taps: { flag12: tapFlag12, me12: tapMe12 },
    note: 'In front of the walled town, the king hands a little flag to a raider kneeling in his furs: the flag is for his new lands. A lady who was a raider too holds hers up high, and the youngest looks on. All round the walls the farms are spreading, a new farmer is sowing his field, and on the hill the lady’s new house flies her blue flag. Tap a flag: it flutters. Tap the kneeling raider: “me?”, “yes, you!”. The lion rises behind the town like a second sun. Beside it, the map: the walls, farms all round them, and the first lords’ and ladies’ houses out on the hills, each joined to the town by a thin golden chain.' },
  // page 27
  { text: '“At last the quarry was empty. Year after year, rain and springs filled the hole, until it became the Great Lake.”', theme: 'river', margin: 'tin27', art: pageV27, vig: sheetV27,
    taps: { rainV27: c => stepV20(c, STEPS_V27) },
    note: 'The empty quarry, cut through so you can see down its steps to a little spring, with a forgotten barrow and a ladder at the bottom. A man in a straw hat sits on the edge with his feet over it, the town is far off, and the king’s lion, as big as a house, is asleep with his chin on the other side and the robin on his nose. Each tap rains harder and the water comes up a big step: the barrow floats off with a frog in it; the ladder floats up; the man’s hat blows away and two ducks land, one of them under the hat; and then it is the Great Lake, full to the brim, with fish jumping, a small boat with a net, and a rainbow that is in the water too. Then the lion wakes up thirsty, and in three laps of an enormous tongue it is a quarry again (hic! and the man has his hat back). Beside it, the same hole three times: empty, filling with rain and springs, and the Great Lake.' },

  /* ---- in the carriage: the king falls asleep, and the princess tells the third king’s tale ---- */
  // page 28
  { text: 'The king stopped. He had fallen asleep. “The third king is my favourite,” whispered the princess, and she told the rest herself.', theme: 'twilight', margin: 'tin28', art: p5Page22, vig: () => vigSketch('A Head Weighs as Much as a Cat', 5128), robin: null,
    taps: {},
    note: 'STAND-IN: the king asleep' },

  /* ---- the third king ---- */
  // page 29
  { text: '“The third king wanted to learn everything. So he built a great wooden ship, and sailed down the river and out to sea.”', theme: 'clear', margin: 'tin29', art: p5Page14, vig: dv5Vig14,
    taps: { sails14: tapSails14, wave14: tapWave14 },
    note: 'A great wooden ship, its striped sail full of wind, sails out of the river mouth to sea. The young third king waves from the castle at the bow, a lookout points the way from the top of the mast, and on the quay by the beacon tower the people wave goodbye. Tap the sail: the wind fills it and the ship surges forward. Tap the people on the quay: they wave, and the king waves back. The third king’s giant owl flaps after the ship, and the lion watches them go. Beside it, how a sailing ship works, cut through at the water line: the wind blows into the sail and pushes the ship forward, the keel deep under the water keeps it upright, and the rudder at the back steers it. A little picture from above shows the rudder turned and the ship turning the same way.' },
  // page 30
  { text: '“When the wind dropped, the ship still moved. There are rivers in the sea, called currents, and they carried it along.”', theme: 'clear', margin: 'tin30', art: pageV30, vig: sheetV30,
    taps: { driftV30: c => stepV20(c, STEPS_V30) },
    note: 'Not a breath of wind. The sail hangs from its pegs like washing; the king fans it with his best hat, the owl flaps at it, two sailors blow at it, and the old sailor has gone to sleep. Below the water, cut away so you can see in, a great soft current goes along like a river, with a turtle, an octopus, a seahorse, a puffer fish and all sorts of fish riding in it. Tap: one last try, a yawn, and everybody falls asleep where they are, and the current carries the ship and all the sea creatures along together, past a palm island, a whale and a lighthouse, until they wake up where they started and ask where they are. Beside it, an ocean between two lands, with its two great rings of current, warm water going one way and cold water coming back, and a bottle with a letter in it riding round.' },
  // page 31
  { text: '“He steered by the stars, past all the neighbours’ lands and past the edge of every map he had, until even the stars looked different.”', theme: 'clear', margin: 'tin31', art: pageV31, vig: sheetV31, robin: ROBIN_PastMaps5,
    taps: { overV31: c => stepV20(c, STEPS_V31), roundV31: c => stepOwnV25(c, ROUND_V31) }, note: 'Night. On the left is the king’s map, with home and the neighbours’ lands on it, the ship’s way in red stitches and the North Star and the Plough above it. The map is torn off short, and past the tear the ship climbs a wave as high as a house, the king in front with the rest of his map (a question mark), and the enormous owl green and hugging the mast. Ahead are stars nobody on board knows, the Southern Cross. Tap: up goes the ship to the top of the wave while the old stars sink behind the edge of the map; the Southern Cross lights up, star by star; and then down they whoosh, with a splash, and the owl turns greener. Beside it, the round Earth with a small ship on it: each tap it sails further south, and the picture of its sky comes alive, with the North Star up high, then very low, then gone, and the Southern Cross coming up instead.' },
  // page 32
  { text: '“In every land, he watched and listened, and learned how they did things there.”', theme: 'clear', margin: 'tin32', art: p5Page17, vig: dv5Vig17,
    taps: { mill17: tapMill17, plant17: tapPlant17 },
    note: 'Three far-off lands side by side, each with its own hills, houses and clothes. In the first, a great windmill stands beside an open shed where a saw cuts logs into boards. The miller beckons the king to come and see, and the king watches, chin in hand. In the second, a hill under a rain cloud has ditches dug across it, each one holding rainwater, with bushes growing along their banks. A farmer with her spade shows the king, who kneels to look. In the third, by a fresh stump with an axe in it, a forester hands the king a young tree, its roots wrapped in sacking, beside a hole ready for it. Tap the windmill: its sails whirl round, “whoosh, whoosh!”, and the saw in the shed spins with them, “whirrr!”. Tap the forester: “one for every tree we cut!”, and the king plants the young tree and pats the earth down round it, “pat, pat!”. The owl looks on from the hill, her head on one side. Beside it, a tower windmill, like the one he saw: the tower of boards on its stone foot stays still, and only the cap on top turns. The miller on the gallery pushes the long tail pole round, so the sails face the wind. A little picture from above shows the cap swung round from where it was to face the wind.' },
  // page 33
  { text: '“He came to a great city of curved roofs and bridges, where people made paper from bark and printed whole pages at a time.”', theme: 'clear', margin: 'tin33', art: pChina5, vig: vChina5, robin: ROBIN_China5,
    taps: TAPS_China5, note: NOTE_China5 },
  // page 34
  { text: '“He came to a warm, bright port that smelled of pepper, where a teacher showed him a number for nothing at all: zero.”', theme: 'clear', margin: 'tin34', art: pIndia5, vig: vIndia5, robin: ROBIN_India5,
    taps: TAPS_India5, note: NOTE_India5 },
  // page 35
  { text: '“And he came to a round city of domes, where scholars gathered books from every land and copied them out by lamplight.”', theme: 'clear', margin: 'tin35', art: pBaghdad5, vig: vBaghdad5, robin: ROBIN_Baghdad5,
    taps: TAPS_Baghdad5, note: NOTE_Baghdad5 },
  // page 36
  { text: '“He gathered books in every land, and sailed home with all his ship could carry. A book is knowledge saved for later.”', theme: 'clear', margin: 'tin36', art: p5Page18, vig: p5Vig18,
    taps: { anchor18: tapAnchor18, pets18: tapPets18 },
    note: 'The ship home again, tied up at a stone quay. Her sail is rolled up on the yard, her deck is piled high with crates of books, and a donkey looks out over the side. A sailor carries a crate down the gangplank above his head. On the quay the young third king holds a pile of books, beside more crates of books, sacks of seeds for new crops, and a goat and a goose peering out of their crates. People wave from the quay and from the green bank across the bay. Tap the anchor: it drops into the sea with a big SPLOOSH, and a startled fish leaps out of the way. Tap the goat and the goose: “maa!”, “honk!”. The owl sits on the crates, half asleep, and the lion looks out over the bay for them. Beside it, the ship cut through: hammocks where the sailors sleep (one is snoring), barrels of water and food, and crates of books packed low in the hold. Under it, two little ships seen from the front: one with its load up high, tipping over, wobbly; one with its load down low, steady. Heavy goes low, so the ship stays steady.' },
  // page 37
  { text: '“Back home, he built the tall tower, filled it with his books, and read every one.”', theme: 'tower', margin: 'tin37', art: p5Page19, vig: dv5Vig19,
    taps: { mason19: tapMason19, book19: tapBook19 },
    note: 'The tall tower going up in the middle of the walls, beside the old grain store with ivy growing on it. Its roof is still bare beams, and a mason on the scaffold chisels the stone. In the arched room at the top sits the third king, old now, with a long white beard and spectacles, reading among shelves and piles of books. Below, a man hauls up another crate of books on a rope and pulley, and a donkey has brought a cart of more. Tap the mason: his hammer goes “tap, tap!” and chips of stone fly. Tap the room at the top: a book on the pile flaps open, “flap, flap!”. All three kings’ animals are here: the owl on the roof of the grain store, the squirrel by the rope, and the lion behind the wall. Beside it, the map of the kingdom with the tall tower at its centre, the Great Lake below it, new noble houses with their flags, and farms reaching all the way to the mountains.' },
  // page 38
  { text: '“Then one day the great mill stopped, and nobody in the whole kingdom knew how to mend it.”', theme: 'tower', margin: 'tin38', art: pStopped5, vig: vStopped5, robin: ROBIN_Stopped5,
    taps: TAPS_Stopped5, note: NOTE_Stopped5 },
  // page 39
  { text: '“So the king and his owl searched the shelves for the one person who had solved that very problem best. She had lived a thousand years before, on the other side of the sea.”', theme: 'tower', margin: 'tin39', art: pSearch5, vig: vSearch5, robin: ROBIN_Search5,
    taps: TAPS_Search5, note: NOTE_Search5 },
  // page 40
  { text: '“He opened her book, and it was like opening a door. There she was, telling him just what to do. Clunk, click, WHIRR!”', theme: 'tower', margin: 'tin40', art: pDoor5, vig: vDoor5, robin: ROBIN_Door5,
    taps: TAPS_Door5, note: NOTE_Door5 },
  // page 41
  { text: '“He could mend machines, grow crops and care for forests, and he knew everyone. He became the wisest of all.”', theme: 'tower', margin: 'tin41', art: p5Page20, vig: dv5Vig20,
    taps: { mill20: tapMill20, wheat20: tapWheat20, water20: tapWater20, hello20: tapHello20 },
    note: 'Four little scenes side by side, with a tall tree between each. In the first, the third king, old now, with his white beard and spectacles, mends the water wheel of a mill with a mallet. The cracked old paddle lies on the bank and the new one is in its place. In the second he stands in the ripe wheat by a thatched cottage, holding up an ear to look at it, eyes wide. In the third, by a stump in the forest, he kneels to water a young tree he has just planted. In the fourth, outside the town walls with his tower behind, he shakes hands with a farmer, and a crowd waves to him: a child, a woman, a sailor, a baker and the mason who built his tower. Tap the mill: the mallet goes “tonk, tonk!” and the wheel turns, “splish, splosh!”. Tap the wheat: it sways in the breeze, “whoosh…”. Tap the young tree: the king tips the pot, “drip, drip!”, and the tree stretches up. Tap the crowd: they all wave, “hello, Your Majesty!”. The owl sits on the town wall. Beside it, a tall bookcase in four sections, each with a carved sign: a cog for machines, wheat for crops, a tree for forests and two faces for people. A question on a slip of paper, “my wheel won’t turn”, has an arrow straight to the machines shelf. Sorted by subject, any answer is quick to find.' },
  // page 42
  { text: '“People took hard questions to the wisest person they knew, and the hardest came up the golden chain to him.”', theme: 'tower', margin: 'tin42', art: p5Page21, vig: dv5Vig21,
    taps: { ask21: tapAsk21 },
    note: 'Up the hill to the town. At the bottom, a farmer stands by his field, its furrows full of puddles after the rain, holding up his question: a little note with a “?” on it. Golden arrows, each with a red question mark, show the way it goes. It goes to the wise old woman on the road, whose cottage is just below; she points on up the hill to a lord in a red tunic and a fur cape, with his flag on a tall staff; and he points up at the tower, where the old king stands at the window among his books, holding a scroll: the answer. Tap the farmer: his question goes up the line from hand to hand to the king, “hmm…”, and the answer comes all the way back down to him, “thank you!”. On the hill lies the old lion, one eye open, with the squirrel on his back, and the owl flies over with another scroll in her beak. Beside it, the kingdom map linked by golden chains. Every farm is joined by a fine golden thread to a wise neighbour (each in a golden ring), every neighbour to a lord’s or lady’s house, and every house by a big chain to the king’s tower. Questions go up toward the tower and scrolls, the answers, come back down, each with an arrow the way it is going.' },

  /* ---- in the carriage, at dusk ---- */
  // page 43
  { text: '“Food, coins and wisdom!” said the king, waking up with a jump. “That is what my family has given this kingdom ever since.”', theme: 'twilight', margin: 'tin43', art: p5Page22, vig: dv5Vig22, robin: [528, 292, .9, true], taps: { count22: tapCount22 },
    note: 'Back in the carriage, nearer now. The sun has gone down: the window is deep blue with the last orange glow along the fields, the first star is out, and the lamp is lit, warm on the walls, with the corners going dark. The king counts the three gifts off on his fingers, three fingers up, his hand held up clear of his beard against the window. The princess smiles at him; the prince listens. Beside it, the three gifts: the first, second and third kings in gold medallions, and under each a woven picture of what he built: the grain store; the walls, with a bag of coins; the tower of books. Arrows lead down to what each keeps safe: food, favours and knowledge, “all kept safe for later”.' },
  // page 44
  { text: 'The king thought of the robbers, the windmill and the muddy field, and of a certain cat who saved his grain from the rats.', theme: 'twilight', margin: 'tin44', art: p5Page23, vig: dv5Vig23, robin: [1150, 345, 1, true], taps: { think23: tapThink23, glance23: tapGlance23 },
    note: 'The carriage at dusk, as on page 2. The prince has turned to look out of the far window at the dark mountain going by. The king, his hand on his beard, looks at him, thinking, and from his crown a thought cloud rises with four round pictures in it, as Part Four drew them: the robbers keeping watch at night with a lantern, the windmill, the field with its swales full of water, and Boots asleep on the grain sacks. The princess looks at her father. Beside it, just like the kings: four pairs joined by an “=”, Part Four’s picture on the left and the tale’s, woven in a gold medallion, on the right. The robbers keeping watch and a raider digging in the quarry: work for food. Boots on the sacks and the first grain store: grain kept safe. The windmill with the woodcutters’ coins and the first coin: coins for work. The swales, with the prince’s book, and the tower of books: wisdom from books.' },

  /* ---- the old lord’s house ---- */
  // page 45
  { text: 'At that very moment, that very cat was supposed to be tidying up.', theme: 'hearth', margin: 'tin45', art: p5Page25, vig: () => vigSketch('Why a Tall Tower Falls', 5145), robin: null,
    taps: {},
    note: 'STAND-IN: the castle of tins' },
  // page 46
  { text: 'When at last they reached the old lord’s house, Boots was waiting on the doorstep.', theme: 'twilight', margin: 'tin46', art: p5Page24, vig: dv5Vig24, robin: [1060, 640, .9, true], taps: { flip24: tapFlip24 },
    note: 'The old lord’s house from the road, as on Part Four’s page 19, as night falls: a deep blue sky, the first stars, a new moon over the bare mountain, and the logs still heaped against the walls. The carriage has pulled up outside the gate with its lamps lit, the king smiling at the front window and the prince and princess at the back one. The front door stands open with the hall lit inside, and on the top step, in the light, Boots bows low. A lantern hangs on the gatepost, and in its light the KEEP OUT sign is back on its nail on the open gate. Tap the sign: it flips over to show WELCOME, chalked on the back by Boots with a paw print for his name, and then flips back. Beside it, where chalk comes from: a stick of chalk, and a close look at it through a lens: tiny chalky plates of tiny sea plants. Below, a warm sea long ago, the tiny plants floating near the top and their plates sinking to the sea floor, layer on layer; and later, when the land rose, white chalk cliffs.' },
  // page 47
  { text: '“Your Majesty,” said Boots, “an ogre chased the old lord away. I have dealt with him, and the house stands empty.”', theme: 'hearth', margin: 'tin47', art: p5Page25, vig: dv5Vig25, robin: [470, 48, .9, false], taps: { hic25: tapHic25 },
    note: 'The long room at night, as Part Four left it: the new moon over the bare mountain in the tall window, the portrait still crooked, the hearth cold, and the light from two candles on the mantel and the prince’s lantern. Boots stands up straight and tells the king plainly, one paw up as he explains and the other resting on his round tummy. The king listens gravely, his hand on his beard, with the princess and the prince behind him. In the corner lies the ogre’s plum coat with the little hat squashed on top: all that is left of him. Tap Boots, or the king: Boots pats his round tummy, and hiccups a tiny “squeak!” in a bubble, and the king raises an eyebrow. Beside it, how an old lock works: on the left, the lock cut open from the side, the key in it, and the ward, a fixed iron plate, sitting in the notch cut in the key’s bit, so the right key can turn past it. On the right, the lock from the front: the key turns, and the end of its bit pushes the bolt across.' },
  // page 48
  { text: '“If only the old lord had asked for help,” said the king. “Nobody is too grand to ask.”', theme: 'hearth', margin: 'tin48', art: p5Page26, vig: dv5Vig26, robin: [1030, 206, .9, false], taps: { tip26: tapTip26 },
    note: 'The long room again, the same night, by candlelight and the prince’s lantern. The king stands under the old lord’s crooked portrait and looks up at it, his hand on his beard, sorry for him. The prince stands beside him with his lantern and nods; the princess listens by the cold hearth, her hands together. Boots sits on the pile of unopened books under the portrait, looking up at it too, and the robin sits on the mantel between the candles. Tap the portrait, or Boots: Boots hops up and nudges it straight with his head, “boop!”, and as he drops back onto the books it slowly tips crooked again, “creak…”. Beside it, the kingdom map from page 21 with its golden chains, all faded now except the old lord’s house under the mountains, his farms and his wise neighbours, and the big chain from his house to the king’s tower: newly mended, bright gold, with a sparkle. Under the map: a broken link, “too grand to ask”, and an arrow to the same link mended.' },
  // page 49
  { text: 'The young man’s cheeks went pink. “Your Majesty, I’m not really a prince. I’m a farmer’s son, and Boots is my cat.”', theme: 'hearth', margin: 'tin49', art: pNotPrince5, vig: vNotPrince5, robin: ROBIN_NotPrince5,
    taps: TAPS_NotPrince5, note: NOTE_NotPrince5 },
  // page 50
  { text: 'Boots became very interested in his own tail.', theme: 'hearth', margin: 'tin50', art: pTail5, vig: vTail5, robin: ROBIN_Tail5,
    taps: TAPS_Tail5, note: NOTE_Tail5 },
  // page 51
  { text: '“I have met princes who never mended a thing,” said the king. “You mended a farm, a mill and a field in a single day. What would you call that?”', theme: 'hearth', margin: 'tin51', art: pWhatCall5, vig: vWhatCall5, robin: ROBIN_WhatCall5,
    taps: TAPS_WhatCall5, note: NOTE_WhatCall5 },
  // page 52
  { text: '“These lands need a wise lord,” said the king to the prince. “This house is yours, and the mountain with it.”', theme: 'hearth', margin: 'tin52', art: p5Page27, vig: dv5Vig27, robin: [700, 91, .8, true], taps: { purr27: tapPurr27 },
    note: 'The long room again, the same night. The king, smiling, holds out the big iron key of the house, with a red ribbon through its ring, and the prince, astonished, puts up his hands; he has set his lantern down on the floor. The princess claps. Boots sits on the floor at the front with his eyes shut, purring, and the robin sits on top of the crooked portrait. Tap Boots: he purrs his loudest, “PRRRRR!”, shaking with it, and the key rattles in the king’s hand, “rattle, rattle!”. Beside it, a deal for land, made the old way and drawn as the tapestry would weave it: the prince kneels and puts his joined hands between the king’s two hands, and promises to care for the lands. At their feet, on a cloth, the king gives a square of turf with a twig in it, and the big iron key. The princess and Boots watch as witnesses, and in the corner the deal is written down, with the king’s red seal hanging from it.' },
  { kind: 'end', theme: 'twilight', margin: 'tinEnd', art: p5EndScene, vig: dv5EndVig, robin: [330, 709, .7, false],
    taps: { dreamE5: tapDreamE5, hootE5: tapHootE5, starE5: tapStarE5 },
    note: 'The old lord’s house later the same night, seen from further down the road. The bare mountain fills the sky behind it under the new moon and the stars, and high above it shines the North Star, with the Plough pointing the way to it, as the third king steered by it. Everyone has gone in: the door is shut, the lantern on the gatepost is out, the logs are still heaped against the walls, and the sign on the open gate still says WELCOME. Only the window over the porch is lit, and in it, dark against the lamp, the prince stands looking out at his mountain, with Boots on the sill beside him. An owl sits on the chimney. Tap the window: the prince’s dream rises from it in a thought cloud, the mountain green again with the house at its foot, and “one day…”. Tap the owl: it opens its wings and hoots, “too-whit… too-whoo!”. Tap the sky: a star shoots across it, “make a wish!”. Beside it, how a tapestry is made: the prince’s picture on an upright wooden loom. Threads are stretched tight from top to bottom with the drawing behind them; the bottom half is woven already, the prince holding up the key before the foot of his bare mountain, and the top half is still bare threads with the drawing of the mountain showing through. Bobbins of wool hang from the last row, and a wooden comb packs it down. A round close-up shows the wool going over and under the threads, a row at a time.' },
];
// Each page knows its place, so the painted capitals take turns, red then blue.
PAGES.forEach((p, i) => p.n = i);
