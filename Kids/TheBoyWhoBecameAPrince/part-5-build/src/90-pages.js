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
  { kind: 'cover', theme: 'royal', margin: 'tin0', art: p5CoverV0, robin: [884, 252, 1.4, false],
    taps: { foodC5: tapGiftV0, coinsC5: tapGiftV0, wisdomC5: tapGiftV0, taleC5: tapTaleC5 },
    note: 'The gold medallion with its crown. Across the top hangs a tapestry banner, woven like the king’s tale: the three kings of long ago, the first with a sack of grain on his back, the second holding out a silver coin with his own head on it, and the third, old now, reading a book. Under them runs a woven band of sheaves, coins and books, with red and blue points along its edge. Below the banner, the golden carriage rolls along the last stretch of road at sunset, its lamps lit, the king at the front window and the princess and the prince at the back. The sun is going down behind it, and ahead, at the foot of the bare mountain, stands the old lord’s house among the stumps and muddy fields. On the left, a sheaf of wheat and a sack of grain; on the right, a pile of books and a silver coin. Tap a king: he holds his gift up, “food!”, “coins!”, “wisdom!”, and his animal comes up out of the cloth behind him: the giant squirrel, his cheeks bulging, munching; the lion’s enormous head, which opens its eyes and winks; and the owl, whose head turns right round. Tap the carriage: it rocks along the road, and the king begins, “long, long ago…”.' },

  /* ---- in the carriage, at dusk ---- */
  // page 1
  { text: 'At sunset, on the last stretch of road, the king grew quiet. These lands were in such a muddle, their lord must be missing.', theme: 'autumn', margin: 'tin1', art: p5Page1V1, vig: dv5Vig1, robin: [1104, 718, 1, true],
    taps: { rollV1: tapRollV1, hmmV1: tapHmmV1, clink1: tapClink1 },
    note: 'The golden carriage in the low evening light, with its lamps lit. The sun is going down behind it, and its long shadow lies across the ploughed mud in front of the road, bending over every furrow and stump. At the front window the king looks out, quiet and a little worried, at stumps and muddy fields with the sunset in their puddles, and a broken fence. Far off, at the foot of the bare mountain, stands the old lord’s house, its windows dark and logs heaped against its walls, and its flagpole empty. Tap the coach: “giddy-up!” Off it rolls along the road, the horse trotting, the wheels turning, everybody inside hopping in their seats at each stone, and its shadow rolling over the stumps and humps beside it; it goes out of the picture on the right, comes in again on the left, and stops where it began. Tap the king: “Hmm…” Beside it, how to tell whether a great house’s lord is at home: the same house twice. On the left, its windows lit, a flag flies from its pole and smoke rises from a chimney: the lord is home. On the right, the pole is bare and the windows dark: he is away.' },
  // page 2
  { text: '“Do you know how my family came to be kings?” he asked the prince.', theme: 'royal', margin: 'tin2', art: p5Page2V2, vig: dv5VigV2, robin: [1120, 43, 1, true],
    taps: { spinV2: tapSpinV2, heartV2: tapHeartV2 },
    note: 'Inside the carriage, close to. The king leans right across towards the prince with one finger up and a twinkle in his eye; the prince, his chin in his hands, leans in to listen; and the princess, beside them, knows this story by heart. The lamp is lit, and stumps and mud go by in the sunset outside. Tap the king: he leans in further, the lamp flares, and golden threads spin out from his finger and weave themselves into a small crown in the air, which fades. Tap the princess: she mouths the words exactly along with him, “long, long ago…”, and then claps a hand over her mouth: caught. Beside it, how a story stays alive: a grandmother tells it to a child; sixty years later that child, old now and in the same scarf, tells it to another; and sixty years after that, so does she.' },

  /* ---- the first king ---- */
  // page 3
  { text: '“Long, long ago, people here grew food by the river. But every winter, it ran out, and everyone went hungry.”', theme: 'river', margin: 'tin3', art: pV3, vig: vV3,
    taps: TAPS_V3,
    note: NOTE_V3 },
  // page 4
  { text: '“But the first king had a squirrel. All autumn long he buried nuts, and all winter long he ate them.”', theme: 'harvest', margin: 'tin4', art: pSquirrel5, vig: vSquirrel5, robin: ROBIN_Squirrel5,
    taps: TAPS_Squirrel5, note: NOTE_Squirrel5 },
  // page 5
  { text: '“So the first king cut stone from the hills and built a grain store, and filled it every autumn with food for the winter.”', theme: 'harvest', margin: 'tin5', art: pV5, vig: vV5,
    taps: TAPS_V5,
    note: NOTE_V5 },
  // page 6
  { text: '“But the people in the hills had no store. So every winter, hungry raiders came down to take the king’s grain.”', theme: 'harvest', margin: 'tin6', art: pV6, vig: vV6,
    taps: TAPS_V6,
    note: NOTE_V6 },
  // page 7
  { text: '“Every sack they took was a sack some family had worked all summer to grow. And that winter, the farmers’ own children went hungry.”', theme: 'winter', margin: 'tin7', art: pSacks5, vig: vSacks5, robin: ROBIN_Sacks5,
    taps: TAPS_Sacks5, note: NOTE_Sacks5 },

  /* ---- in the carriage again: the prince guesses ---- */
  // page 8
  { text: '“Just like our turnip robbers!” said the prince. “Just like them,” said the king. “So what do you think the second king did?”', theme: 'royal', margin: 'tin8', art: p5Page8V8, vig: dv5VigV8, robin: [900, 153, 1, true],
    taps: { bumpV8: tapBumpV8, listenV8: tapListenV8, swayV8: tapSwayV8 },
    note: 'Inside the carriage again, but now we sit just behind the king: his back, his ermine and his crown are big in front of us. Across from him sits the prince, who has just understood something: his eyes are wide and his finger is up. Over his head, in a round thought, are the two turnip robbers in the moonlight, their arms full of turnips. The king, his face half turned to us, is delighted, and so is the princess. Through the window behind them runs the road they have come along, in the last of the light. Tap the coach: bump! Everybody flies up off the seats and comes down in the wrong one, the prince in the king’s, the king, bareheaded, in the princess’s, and the princess in the prince’s with the crown on her head; then another bump puts it all back. Tap the prince or his thought: all three lean in, “psst…”, and in the thought the robbers tiptoe along and a turnip gets away from them. Beside it, why a coach sways: the cabin hangs in leather straps, so when a wheel goes over a stone with a hard jolt, the cabin only rocks gently, and two lines show the sharp bump and the soft one. Tap it, and the coach rolls over the stone.' },

  /* ---- the second king ---- */
  // page 9
  { text: '“‘Being hungry does not make it yours,’ said the second king. ‘If we cannot keep what we grow, soon nobody will grow anything at all.’”', theme: 'royal', margin: 'tin9', art: pNotYours5, vig: vNotYours5, robin: ROBIN_NotYours5,
    taps: TAPS_NotYours5, note: NOTE_NotYours5 },
  // page 10
  { text: '“So the second king built great walls around the store, and the raiders bumped their noses on the stones.”', theme: 'engineer', margin: 'tin10', art: pV10, vig: vV10,
    taps: TAPS_V10,
    note: NOTE_V10 },
  // page 11
  { text: '“But a wall is only as strong as the people who stand on it. So the farmers trained with spear and shield and bow, until they were as fierce as they were hard-working.”', theme: 'engineer', margin: 'tin11', art: pageV11, vig: vigV11, robin: null,
    taps: TAPS_V11, note: 'Tapestry: we are standing just behind the second king, with his crown and his red hair close to us, and the farmers face him, and us, with their new walls behind them. There are five: a man with his shield on the wrong way round, a woman with her spear upside down, a man with a bow, a man whose helmet is a cooking pot and has slipped down over his eyebrows, and the smallest, with a pot lid and a wooden spoon, who is the only one ready. Every spear has a turnip on its point, so that nobody gets hurt. Five hens are pecking about, and the robin sits on a hat on a post, with yesterday’s arrow through it. Each tap is another try. The first is a muddle: they bump, the arrow goes straight up, everybody looks up after it, and it comes down in a turnip. The second is better, but they all shout at different moments, and one of them much too late. The third is one sharp line, one stamp, “HUH!”, and the hens have lined up too. The fourth tap lets them all breathe out, and it starts again. Beside it, the same bow twice, pulled and let go; with a tap an archer draws it slowly, the bow bends and fills with colour as his strength goes in, and then it all comes out at once in the arrow.' },
  // page 12
  { text: '“And behind the king stood his lion, the biggest and fiercest in all the world. But the lion never took a step unless the king said so.”', theme: 'royal', margin: 'tin12', art: pLion5, vig: vLion5, robin: ROBIN_Lion5,
    taps: TAPS_Lion5, note: NOTE_Lion5 },
  // page 13
  { text: '“The next winter, the raiders came whooping down from the hills, every one running his own way.”', theme: 'winter', margin: 'tin13', art: pWhoop5, vig: vigV13, robin: ROBIN_Whoop5,
    taps: TAPS_V13, note: 'Tapestry: snowy hills all at a slant, and the raiders a scribble all over them, in fur hats, clubs waving, their footprints looping through each other in a great tangle. One runs the wrong way entirely, back up the hill; one has rolled himself into a snowball; one is tripping over his own club; one has his sack over his head; two are about to run into each other; one slides down on his bottom; and one is head first in a snowdrift, with only his legs showing. The robin keeps out of it on a bare bush. Tap a running raider: “whoop!” and he runs in a circle. Tap the two on the left: they bump, “oof!”. The snowball rolls, the slider slides (“wheeee!”), and the legs in the snowdrift kick (“mmf!”). Beside it, four people and a stone too big for any one of them: with a tap they first pull one at a time, and it stays where it is, and then all together, and it slides.' },
  // page 14
  { text: '“But there stood the farmers, shoulder to shoulder and shield to shield, with the king in the middle. Not one of them moved.”', theme: 'winter', margin: 'tin14', art: pLine5, vig: vLine5, robin: ROBIN_Line5,
    taps: TAPS_Line5, note: NOTE_Line5 },
  // page 15
  { text: '“The raiders slowed. They stopped. One by one, they put down their clubs. And they fell into line.”', theme: 'winter', margin: 'tin15', art: pFell5, vig: vigV15, robin: ROBIN_Fell5,
    taps: TAPS_V15, note: 'Tapestry: the same flat, quiet snow. On the right the farmers stand exactly as they were, the king in the middle of them and the huge lion behind. On the left the raiders have made a neat, sheepish queue on the very same level, so that the two lines are nearly one: fur hats in their hands, the first one adding his club to a tidy heap, and each one behind looking a little higher up at the lion. Behind them their scribble of footprints runs out into a straight line. Nobody has fought and nobody is hurt. The last raider is not quite in line yet. The robin sits on the clubs. Tap the lion: he yawns an enormous yawn, and the hats blow out of the raiders’ hands. Tap the last raider: he shuffles into line, “sorry…”. Beside it, one raider and one stick, and one raider and ten sticks tied together: with a tap the one stick snaps, and the other raider pulls and strains, goes red, and has to sit down.' },
  // page 16
  { text: '“‘First, you must put it right,’ said the king. So the raiders worked all spring, until every sack was paid back. They said sorry at every door, and the farmers forgave them.”', theme: 'harvest', margin: 'tin16', art: pageV16, vig: vigV16, robin: null,
    taps: TAPS_V16,
    note: 'Tapestry: spring, in a lane of cottages. Three raiders stand at a door with their furry hats in their hands, scrubbed but still a bit muddy, one with a big sack on his back. A farmer and his wife look out at them, with their small daughter in front holding a pot lid and a spoon. In the field behind, two more raiders are digging. Each tap is one door: knock, knock, it opens, “Sorry…”, and then a pause, while they are looked up and down. At the first door the youngest raider is given a loaf, in his hat. At the second a tiny grandmother hugs the biggest of them right off his feet. The third is a cowshed, where a very surprised cow eats the loaf. At the last is the small child from the hungry winter, with the empty bowl: the raider kneels and fills it from his sack until it runs over, and is given a spoon. From door to door the field behind grows greener. The next tap starts again. Beside it, a pair of scales, with the sacks that were taken on one side and a sun for each day’s work on the other, half way to the line that says level; each tap adds a day, until it is all paid back.' },
  // page 17
  { text: '“But the raiders still had no food of their own. So the king made a deal: ‘Work for the kingdom, and you’ll never go hungry again.’”', theme: 'engineer', margin: 'tin17', art: pDealV17, vig: vJobV17,
    taps: { dealV17: tapDealV17 },
    note: 'Near and warm, at the king’s open gate. The second king holds out his hand, and the biggest, shaggiest raider is just about to take it, with the others crowding up behind him. A cook stirs the soup, and bread is waiting by the oven inside. All you can see of the lion is one huge paw over the wall, the tip of his tail, and one closed eye in the tower window. Tap the hands: they shake on it, so hard that the king’s crown hops and the raider’s furs shed a mouse, a nut and a snowball. One great eye opens. The gate swings wide, the smell of bread floats out in a ribbon and lifts all the raiders in by their noses, and there they are at the table, munching. Tap again and they come out, full. Beside it, a sack that is taken once is soon gone, but a job brings a sack again and again.' },
  // page 18
  { text: '“‘Keep the peace,’ said the king, ‘and these walls will guard you too.’ And the king kept the rules as well, for a promise only works if everyone keeps it.”', theme: 'engineer', margin: 'tin18', art: pQueueV18, vig: vArchV18, robin: ROBIN_Promise5,
    taps: { queueV18: tapQueueV18, archV18: tapArchV18 }, note: 'The queue at the store’s hatch: a raider, a farmer, a goose, the king in his crown with his bowl, and a very small child in front of him. On the wall hangs the rule, a picture of a queue with a king in it. Tap the king: he tiptoes past the child, everybody turns to look, somebody coughs, and the lion’s enormous toe taps the rule. Back he goes, very pink, and the child pats his hand. Tap again: he creeps along behind his bowl, and the goose honks. The third time he waits, and he is given the very last bun. He breaks it in two for the farmer and himself, the goose gulps his half, and the child shares hers with him. Beside it, a stone bridge: tap it and one stone comes out and they all tumble; tap again and it stands, and somebody walks over.' },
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
  { text: '“The king paid the raiders in silver coins, and anyone could bring a coin to the king’s store and swap it for grain.”', theme: 'market', margin: 'tin22', art: pCoinV22, vig: vCoinV22,
    taps: { coinV22: tapCoinV22 },
    note: 'Pay day, very near: the king holds a silver coin over the shaggy raider’s palm, his chest of coins beside him, and the store’s hatch is open at the other end, with sacks stacked to the top. A wooden runway slopes from the store all the way back to the chest. Each tap follows the one coin a step further. It drops into the raider’s palm; he bites it, ow, it’s real; he slides it over the counter; a sack of grain comes out, thump; and the coin rolls home along the runway and into the chest, clink, while the raider runs home with his sack and is back in time to be paid again. Beside it, what a coin is worth: one sack, as long as the store is full.' },
  // page 23
  { text: '“Soon everyone used coins. A coin is a favour saved for later: help today, and tomorrow spend it on bread or a tool.”', theme: 'market', margin: 'tin23', art: p5Page11, vig: p5Vig11,
    taps: { hammer11: tapHammer11, loaf11: tapLoaf11, coin11: tapCoin11 },
    note: 'Three little scenes split by trees, the way old tapestries tell a story: a woman mends the farmer’s fence and gets a coin, she spends it at the baker’s on a loaf, and the baker spends it at the smith’s stall on a new spade. Far off, a market where everyone is using coins. Beside it, a favour turning into a coin and back into bread or a tool, and on round again; the coin is drawn like the boy’s silver coin in Part One, page 21.' },
  // page 24
  { text: '“One raider saved a coin every week while he was young and strong. And when he was old, and his back was sore, he had bread on his table and a fire in his hearth.”', theme: 'hearth', margin: 'tin24', art: pOldRaider5, vig: vOldRaider5, robin: ROBIN_OldRaider5,
    taps: TAPS_OldRaider5, note: NOTE_OldRaider5 },
  // page 25
  { text: '“Even the squirrel buried a coin or two. And because the walls were strong and the farmers were brave, what you saved stayed yours.”', theme: 'market', margin: 'tin25', art: pSafe5, vig: vSafe5, robin: ROBIN_Safe5,
    taps: TAPS_Safe5, note: NOTE_Safe5 },
  // page 26
  { text: '“The raiders settled outside the walls, and those who helped most were trusted with lands: the first lords and ladies.”', theme: 'market', margin: 'tin26', art: pValleyV26, vig: vTrustV26,
    taps: { flagV26: tapFlagV26 },
    note: 'High up, from behind the lion’s back: two round ears, a great deal of mane, and the king sitting on him with a bundle of flags, looking out over a wide new valley with a river, the walled town and bare plots pegged out with string. The first lady has her house already, and waves. Tap: the king throws a flag, and where it lands a house springs up, then a garden, and children run out. After three, he holds out the last one to the shaggiest raider, who looks behind him and then points at himself: “Me?” He bursts into happy tears, and they water a flower, which opens. Tap again to start with a bare valley. Beside it, how trust grows, a step at a time: one sack, then a whole cartful, then the key.' },
  // page 27
  { text: '“At last the quarry was empty. Year after year, rain and springs filled the hole, until it became the Great Lake.”', theme: 'river', margin: 'tin27', art: p5Page13, vig: p5Vig13,
    taps: { rain13: tapRain13, spring13: tapSpring13 },
    note: 'The empty quarry, cut through so you can see down it: a huge hole with stone steps down each side. The last workers climb out with their picks and the last stones, a barrow of stone goes off to the town, and grey clouds gather overhead. Tap the clouds: rain pours down, and the water creeps up the quarry’s steps, then it is dry again. Tap the spring at the bottom: it bubbles. Beside it, the hole filling up over the years, in three pictures: empty; half full, with rain falling and a spring bubbling up from the bottom; and full to the brim, the Great Lake, with ducks, reeds and the river running out of it, just as Boots finds it in Part Two.' },

  /* ---- in the carriage: the king falls asleep, and the princess tells the third king’s tale ---- */
  // page 28
  { text: 'The king stopped. He had fallen asleep. “The third king is my favourite,” whispered the princess, and she told the rest herself.', theme: 'twilight', margin: 'tin28', art: pageV28, vig: vigHeadV28, robin: [812, 446, 1.05, true],
    taps: { snoreV28: tapSnoreV28, tellV28: tapTellV28 },
    note: 'In the carriage as the light goes. The king has fallen asleep in the corner, slumped against a cushion, his crown tipped, a tartan rug on his knees; his beard goes up and down as he breathes. The princess has the middle of the seat now. Her eyes shine, and she has a finger to her lips. From her other hand rise golden threads, which weave themselves into a little ship, and then into an owl. The prince listens, chin on his hands. Tap the king: an enormous snore rattles the windows, and his crown slides down over his nose. Tap him again: he sits bolt upright, “I’m awa…”, and is asleep again before the end of the word, with his crown back in its place. Tap the princess: the woven ship sails out over the sleeping king, whose snore fills its sail, then over her head to the prince, and home again. Beside it, a head weighs as much as a cat: the king’s head and a good big cat balance on a pair of scales, about 5 kilograms each; and two small pictures of a neck, awake, with its muscles pulling to hold the head up, and asleep, when they let go and the head nods.' },

  /* ---- the third king ---- */
  // page 29
  { text: '“The third king wanted to learn everything. So he built a great wooden ship, and sailed down the river and out to sea.”', theme: 'clear', margin: 'tin29', art: p5Page14, vig: dv5Vig14,
    taps: { sails14: tapSails14, wave14: tapWave14 },
    note: 'A great wooden ship, its striped sail full of wind, sails out of the river mouth to sea. The young third king waves from the castle at the bow, a lookout points the way from the top of the mast, and on the quay by the beacon tower the people wave goodbye. Tap the sail: the wind fills it and the ship surges forward. Tap the people on the quay: they wave, and the king waves back. The third king’s giant owl flaps after the ship, and the lion watches them go. Beside it, how a sailing ship works, cut through at the water line: the wind blows into the sail and pushes the ship forward, the keel deep under the water keeps it upright, and the rudder at the back steers it. A little picture from above shows the rudder turned and the ship turning the same way.' },
  // page 30
  { text: '“When the wind dropped, the ship still moved. There are rivers in the sea, called currents, and they carried it along.”', theme: 'clear', margin: 'tin30', art: p5Page15, vig: dv5Vig15,
    taps: { sky15: tapSky15, float15: tapFloat15 },
    note: 'The wind has dropped. The ship sits on a calm, glassy sea, its sail and streamer hanging limp, and the sailors doze. Under the water a current runs like a river through the sea, and fish and seaweed drift along in it, the same way as the ship. The king leans out over the bow with a little wooden float. Tap the sky: a seagull flies down, lands on the king’s crown, then flies off. Tap the water: the king drops the float in, and it bobs along beside the ship, carried by the current just as the ship is. The owl flaps at the limp sail, trying to help. Beside it, the same ship three times: sail up, and the wind pushes it along; sail rolled up and the anchor down, dug into the seabed, so it stays still; sail hanging slack, and the current under the water carries it along, like the leaf beside it.' },
  // page 31
  { text: '“He steered by the stars, past all the neighbours’ lands and past the edge of every map he had, until even the stars looked different.”', theme: 'clear', margin: 'tin31', art: pPastMaps5, vig: vPastMaps5, robin: ROBIN_PastMaps5,
    taps: TAPS_PastMaps5, note: NOTE_PastMaps5 },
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
  { text: '“Food, coins and wisdom!” said the king, waking up with a jump. “That is what my family has given this kingdom ever since.”', theme: 'twilight', margin: 'tin43', art: pageV43, vig: vigSaveV43, robin: [848, 517, 1.1, true], taps: { tap0V43, tap1V43, tap2V43, nextV43: tapNextV43 },
    note: 'Close to the king, who has just woken up with a jump. His crown is crooked, his hair and beard stick out on the side he slept on, and he is holding up three fingers, with a tiny sack, coin and book glowing above them. The princess and the prince, one on each side, jumped too, and now they are laughing. Tap a finger: a golden thread runs up from it and weaves a big round picture of that king’s gift, with his animal: the squirrel in the full grain store; the second king with his chest of silver, and the lion behind him; the owl on the tower of books. They stay until all three are there. Then the squirrel yawns, the owl yawns, the lion gives the biggest yawn of all, the king catches it, and the pictures fade. Beside it, three ways to save, as three bars: dry grain keeps for a few years (hardly any bar at all), a silver coin lasts for hundreds of years, until it is worn smooth, and a book lasts for thousands, the longest bar by far, if people keep copying it.' },
  // page 44
  { text: 'The king thought of the robbers, the windmill and the muddy field, and of a certain cat who saved his grain from the rats.', theme: 'twilight', margin: 'tin44', art: pageV44, vig: vigMatchV44, robin: [1140, 540, 1.1, true], taps: { think0V44: tapThink0V44, think1V44: tapThink1V44, think2V44: tapThink2V44, think3V44: tapThink3V44, starV44: tapStarV44, matchV44: tapMatchV44 },
    note: 'The same carriage, very quiet, with night outside. The prince has his back to us, and is looking out of the window at the first stars over the mountain. He has no idea that the king, stroking his beard, is giving him a long look sideways. Over the king’s head are the four things he is thinking of, and the princess looks up at them too. Tap one and it grows, and plays a small scene. The robbers pull up weeds in the turnip patch, and one weed lands on the tall one’s head. The windmill’s new wooden cog turns, and round go the sails. Rain falls on the muddy field, the long ditches fill one after another, and the bushes come up green. Boots looks up from his bow in front of the sacks of grain, chases a rat away in his boots, and bows again. Tap the prince: a shooting star goes by, and the king quickly looks at the ceiling. Beside it, just like the kings, a matching game: the three kings of long ago, with food, coins and wisdom, and dotted lines to three things the prince did: tap the mill, the field or the farm, and it flies across to its king, and its line turns to gold.' },

  /* ---- the old lord’s house ---- */
  // page 45
  { text: 'At that very moment, that very cat was supposed to be tidying up.', theme: 'hearth', margin: 'tin45', art: pTinsV45, vig: vTowersV45, robin: null,
    taps: TAPS_V45, note: NOTE_V45 },
  // page 46
  { text: 'When at last they reached the old lord’s house, Boots was waiting on the doorstep.', theme: 'twilight', margin: 'tin46', art: pDoorstepV46, vig: dv5Vig24, robin: null, taps: TAPS_V46,
    note: 'The old lord’s house from the road, as on Part Four’s page 19, as night falls: a deep blue sky, the first stars, a new moon over the bare mountain, and the logs still heaped against the walls. The carriage has pulled up outside the gate with its lamps lit, the king smiling at the front window and the prince and princess at the back one. The front door stands open with the hall lit inside, and on the top step, in the light, Boots bows low, with one forgotten pie tin on his head. A lantern hangs on the gatepost, and in its light the KEEP OUT sign is back on its nail on the open gate. Tap the sign: it flips over to show WELCOME, chalked on the back by Boots with a paw print for his name, and then flips back. Tap Boots, and we go in close: he looks up, sees the tin, whips it behind his back, CLANG, and smiles sweetly; then he bows again, and up it pops onto his head. Beside it, where chalk comes from: a stick of chalk, and a close look at it through a lens: tiny chalky plates of tiny sea plants. Below, a warm sea long ago, the tiny plants floating near the top and their plates sinking to the sea floor, layer on layer; and later, when the land rose, white chalk cliffs.' },
  // page 47
  { text: '“Your Majesty,” said Boots, “an ogre chased the old lord away. I have dealt with him, and the house stands empty.”', theme: 'hearth', margin: 'tin47', art: pShadowsV47, vig: vShadowV47, robin: [660, 734, 1, true], taps: TAPS_V47,
    note: NOTE_V47 },
  // page 48
  { text: '“If only the old lord had asked for help,” said the king. “Nobody is too grand to ask.”', theme: 'hearth', margin: 'tin48', art: pPortraitV48, vig: vTwoV48, robin: null, taps: TAPS_V48,
    note: NOTE_V48 },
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
