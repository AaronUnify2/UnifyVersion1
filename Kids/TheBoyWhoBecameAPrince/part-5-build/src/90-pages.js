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
  { text: 'At sunset, on the last stretch of road, the king grew quiet. These lands were in such a muddle, and full of orders he had never given. Their lord must be missing.', theme: 'autumn', margin: 'tin1', art: p5Page1V1, vig: dv5Vig1, robin: [1104, 718, 1, true],
    taps: { rollV1: tapRollV1, hmmV1: tapHmmV1, clink1: tapClink1 },
    note: 'The golden carriage in the low evening light, with its lamps lit. The sun is going down behind it, and its long shadow lies across the ploughed mud in front of the road, bending over every furrow and stump. At the front window the king looks out, quiet and a little worried, at stumps and muddy fields with the sunset in their puddles, and a broken fence. On the sill in front of him are the three orders he never gave, each with its blob of red jam for a seal. Far off, at the foot of the bare mountain, stands the old lord’s house, its windows dark and logs heaped against its walls, and its flagpole empty. Tap the coach: “giddy-up!” Off it rolls along the road, the horse trotting, the wheels turning, everybody inside hopping in their seats at each stone, and its shadow rolling over the stumps and humps beside it; it goes out of the picture on the right, comes in again on the left, and stops where it began. Tap the king: “Hmm…” Beside it, how to tell whether a great house’s lord is at home: the same house twice. On the left, its windows lit, a flag flies from its pole and smoke rises from a chimney: the lord is home. On the right, the pole is bare and the windows dark: he is away.' },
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
  { text: '“The store kept everyone fed for many years. The first king grew old, and he passed his crown to his son.”', theme: 'harvest', margin: 'tin5b', art: pV5B, vig: vV5B, robin: null,
    taps: TAPS_V5B,
    note: NOTE_V5B },
  // page 7
  { text: '“But up in the hills, the people had no store. So every winter, hungry raiders came down to take the new king’s grain.”', theme: 'harvest', margin: 'tin6', art: pV6, vig: vV6,
    taps: TAPS_V6,
    note: NOTE_V6 },
  // page 8
  { text: '“Every sack they took was a sack some family had worked all summer to grow. And that winter, the farmers’ own children went hungry.”', theme: 'winter', margin: 'tin7', art: pSacks5, vig: vSacks5, robin: ROBIN_Sacks5,
    taps: TAPS_Sacks5, note: NOTE_Sacks5 },

  /* ---- in the carriage again: the prince guesses ---- */
  // page 9
  { text: '“Just like our turnip robbers!” said the prince. “Just like them,” said the king. “So what do you think the second king did?”', theme: 'royal', margin: 'tin8', art: p5Page8V8, vig: dv5VigV8, robin: [900, 153, 1, true],
    taps: { bumpV8: tapBumpV8, listenV8: tapListenV8, swayV8: tapSwayV8 },
    note: 'Inside the carriage again, but now we sit just behind the king: his back, his ermine and his crown are big in front of us. Across from him sits the prince, who has just understood something: his eyes are wide and his finger is up. Over his head, in a round thought, are the two turnip robbers in the moonlight, their arms full of turnips. The king, his face half turned to us, is delighted, and so is the princess. Through the window behind them runs the road they have come along, in the last of the light. Tap the coach: bump! Everybody flies up off the seats and comes down in the wrong one, the prince in the king’s, the king, bareheaded, in the princess’s, and the princess in the prince’s with the crown on her head; then another bump puts it all back. Tap the prince or his thought: all three lean in, “psst…”, and in the thought the robbers tiptoe along and a turnip gets away from them. Beside it, why a coach sways: the cabin hangs in leather straps, so when a wheel goes over a stone with a hard jolt, the cabin only rocks gently, and two lines show the sharp bump and the soft one. Tap it, and the coach rolls over the stone.' },

  /* ---- the second king ---- */
  // page 10
  { text: '“‘Being hungry does not make it yours,’ said the second king. ‘If we cannot keep what we grow, soon nobody will grow anything at all.’”', theme: 'royal', margin: 'tin9', art: pNotYours5, vig: vNotYours5, robin: ROBIN_NotYours5,
    taps: TAPS_NotYours5, note: NOTE_NotYours5 },
  // page 11
  { text: '“So the second king built great walls around the store, and the raiders bumped their noses on the stones.”', theme: 'engineer', margin: 'tin10', art: pV10, vig: vV10,
    taps: TAPS_V10,
    note: NOTE_V10 },
  // page 12
  { text: '“But a wall is only as strong as the people who stand on it. So the farmers trained with spear and shield and bow, until they were as fierce as they were hard-working.”', theme: 'engineer', margin: 'tin11', art: pageV11, vig: vigV11, robin: null,
    taps: TAPS_V11, note: 'Tapestry: we are standing just behind the second king, with his crown and his red hair close to us, and the farmers face him, and us, with their new walls behind them. There are five: a man with his shield on the wrong way round, a woman with her spear upside down, a man with a bow, a man whose helmet is a cooking pot and has slipped down over his eyebrows, and the smallest, with a pot lid and a wooden spoon, who is the only one ready. Every spear has a turnip on its point, so that nobody gets hurt. Five hens are pecking about, and the robin sits on a hat on a post, with yesterday’s arrow through it. Each tap is another try. The first is a muddle: they bump, the arrow goes straight up, everybody looks up after it, and it comes down in a turnip. The second is better, but they all shout at different moments, and one of them much too late. The third is one sharp line, one stamp, “HUH!”, and the hens have lined up too. The fourth tap lets them all breathe out, and it starts again. Beside it, the same bow twice, pulled and let go; with a tap an archer draws it slowly, the bow bends and fills with colour as his strength goes in, and then it all comes out at once in the arrow.' },
  // page 13
  { text: '“And behind the king stood his lion, fully grown now, the biggest and fiercest in all the world. But the lion never took a step unless the king said so.”', theme: 'royal', margin: 'tin12', art: pLion5, vig: vLion5, robin: ROBIN_Lion5,
    taps: TAPS_Lion5, note: NOTE_Lion5 },
  // page 14
  { text: '“The next winter, the raiders came whooping down from the hills, every one running his own way.”', theme: 'winter', margin: 'tin13', art: pWhoop5, vig: vigV13, robin: ROBIN_Whoop5,
    taps: TAPS_V13, note: 'Tapestry: snowy hills all at a slant, and the raiders a scribble all over them, in fur hats, clubs waving, their footprints looping through each other in a great tangle. One runs the wrong way entirely, back up the hill; one has rolled himself into a snowball; one is tripping over his own club; one has his sack over his head; two are about to run into each other; one slides down on his bottom; and one is head first in a snowdrift, with only his legs showing. The robin keeps out of it on a bare bush. Tap a running raider: “whoop!” and he runs in a circle. Tap the two on the left: they bump, “oof!”. The snowball rolls, the slider slides (“wheeee!”), and the legs in the snowdrift kick (“mmf!”). Beside it, four people and a stone too big for any one of them: with a tap they first pull one at a time, and it stays where it is, and then all together, and it slides.' },
  // page 15
  { text: '“But there stood the farmers, shoulder to shoulder and shield to shield, with the king in the middle. Not one of them moved.”', theme: 'winter', margin: 'tin14', art: pLine5, vig: vLine5, robin: ROBIN_Line5,
    taps: TAPS_Line5, note: NOTE_Line5 },
  // page 16
  { text: '“The raiders slowed. They stopped. One by one, they put down their clubs. And they fell into line.”', theme: 'winter', margin: 'tin15', art: pFell5, vig: vigV15, robin: ROBIN_Fell5,
    taps: TAPS_V15, note: 'Tapestry: the same flat, quiet snow. On the right the farmers stand exactly as they were, the king in the middle of them and the huge lion behind. On the left the raiders have made a neat, sheepish queue on the very same level, so that the two lines are nearly one: fur hats in their hands, the first one adding his club to a tidy heap, and each one behind looking a little higher up at the lion. Behind them their scribble of footprints runs out into a straight line. Nobody has fought and nobody is hurt. The last raider is not quite in line yet. The robin sits on the clubs. Tap the lion: he yawns an enormous yawn, and the hats blow out of the raiders’ hands. Tap the last raider: he shuffles into line, “sorry…”. Beside it, one raider and one stick, and one raider and ten sticks tied together: with a tap the one stick snaps, and the other raider pulls and strains, goes red, and has to sit down.' },
  // page 17
  { text: '“‘First, you must put it right,’ said the king. So the raiders worked all spring, until every sack was paid back. They said sorry at every door, and the farmers forgave them.”', theme: 'harvest', margin: 'tin16', art: pageV16, vig: vigV16, robin: null,
    taps: TAPS_V16,
    note: 'Tapestry: spring, in a lane of cottages. Three raiders stand at a door with their furry hats in their hands, scrubbed but still a bit muddy, one with a big sack on his back. A farmer and his wife look out at them, with their small daughter in front holding a pot lid and a spoon. In the field behind, two more raiders are digging. Each tap is one door: knock, knock, it opens, “Sorry…”, and then a pause, while they are looked up and down. At the first door the youngest raider is given a loaf, in his hat. At the second a tiny grandmother hugs the biggest of them right off his feet. The third is a cowshed, where a very surprised cow eats the loaf. At the last is the small child from the hungry winter, with the empty bowl: the raider kneels and fills it from his sack until it runs over, and is given a spoon. From door to door the field behind grows greener. The next tap starts again. Beside it, a pair of scales, with the sacks that were taken on one side and a sun for each day’s work on the other, half way to the line that says level; each tap adds a day, until it is all paid back.' },
  // page 18
  { text: '“But the raiders still had no food of their own. So the king made a deal: ‘Work for the kingdom, and you’ll never go hungry again.’”', theme: 'engineer', margin: 'tin17', art: pDealV17, vig: vJobV17,
    taps: { dealV17: tapDealV17 },
    note: 'Near and warm, at the king’s open gate. The second king holds out his hand, and the biggest, shaggiest raider is just about to take it, with the others crowding up behind him. A cook stirs the soup, and bread is waiting by the oven inside. All you can see of the lion is one huge paw over the wall, the tip of his tail, and one closed eye in the tower window. Tap the hands: they shake on it, so hard that the king’s crown hops and the raider’s furs shed a mouse, a nut and a snowball. One great eye opens. The gate swings wide, the smell of bread floats out in a ribbon and lifts all the raiders in by their noses, and there they are at the table, munching. Tap again and they come out, full. Beside it, a sack that is taken once is soon gone, but a job brings a sack again and again.' },
  // page 19
  { text: '“‘Keep the peace,’ said the king, ‘and these walls will guard you too.’ And the king kept the rules as well, for a promise only works if everyone keeps it.”', theme: 'engineer', margin: 'tin18', art: pQueueV18, vig: vArchV18, robin: ROBIN_Promise5,
    taps: { queueV18: tapQueueV18, archV18: tapArchV18 }, note: 'The queue at the store’s hatch: a raider, a farmer, a goose, the king in his crown with his bowl, and a very small child in front of him. On the wall hangs the rule, a picture of a queue with a king in it. Tap the king: he tiptoes past the child, everybody turns to look, somebody coughs, and the lion’s enormous toe taps the rule. Back he goes, very pink, and the child pats his hand. Tap again: he creeps along behind his bowl, and the goose honks. The third time he waits, and he is given the very last bun. He breaks it in two for the farmer and himself, the goose gulps his half, and the child shares hers with him. Beside it, a stone bridge: tap it and one stone comes out and they all tumble; tap again and it stands, and somebody walks over.' },
  // page 20
  { text: '“At first, the king paid them in grain. But a family can only eat so much, and the rest went damp, or the mice got it. All that hard work, gone by spring.”', theme: 'market', margin: 'tin19', art: pDamp5, vig: vDamp5, robin: ROBIN_Damp5,
    taps: TAPS_Damp5, note: NOTE_Damp5 },
  // page 21
  { text: '“The raiders dug in the king’s quarry, until one day, deep in the hill, a pick struck something that glittered: silver!”', theme: 'engineer', margin: 'tin20', art: pageV20, vig: vigV20,
    taps: { pickV20: c => stepV20(c, STEPS_V20), lionV20: lionTapV20, lampV20: lampTapV20 },
    note: 'Tapestry, close up, deep in the quarry by the light of one lantern: a raider with his pick raised at a great slab of rock, and his big shadow on the wall behind him, a barrow heaped with stone, a mole looking up out of his hole, a red-haired raider leaning on her spade, the robin on the timbers, and, filling the hole at the top, one enormous eye: the lion. Tap anywhere: tink, a chip flies into the barrow and a crack starts, and his shadow swings its pick too; tink, it runs further; CRRRACK, the whole slab falls flat, WHUMP, and behind it is a wall of branching silver, so bright that everybody covers their eyes, and the shadow leaps up the wall; and then the raider, the mole and the lion see themselves in it. Tap again and the mole, all by himself, puts the slab back. Tap the lantern and it swings, “creeeak…”: the light swings with it, and the shadow sways along the wall the other way, near and far. Tap the lion’s eye and it has a look round. Beside it, the hill cut in half: grass, soil, rock, and the silver in the cracks, where hot water left it long ago.' },
  // page 22
  { text: '“The smiths heated the ore in a roaring furnace until the silver melted out, and stamped it into shiny coins.”', theme: 'engineer', margin: 'tin21', art: pageV21, vig: vigV21, onShow: startV21,
    taps: { mintV21: c => stepV20(c, STEPS_V21), pressV21: pressTapV21 },
    note: 'Tapestry, close up: one long machine along a bench, worked by tapping anywhere, each tap the next step, with gold sparkles round whatever is ready. Two pumps of the bellows take the fire from red to white, and blow the smith’s moustache back; the gate lifts and the silver runs down into three moulds, and a blank rolls on to the die; the raider with the hammer brings it down on the stamp his helper is holding, CLANG, and everything and everybody jumps; then the hot new coin spins across to the bucket, TSSSSS, and lands on the king’s pile, and he looks at the face on it and feels his own nose. The fire dies down, the pile is one coin higher (after six it topples), and it can all be done again. Beside it, how the king got on the coin: the stamp has his face carved into it back to front, so the coin comes out the right way round; tap it and it shuts on a plain disc, CLANG, and opens again.' },
  // page 23
  { text: '“The king paid the raiders in silver coins, and anyone could bring a coin to the king’s store and swap it for grain.”', theme: 'market', margin: 'tin22', art: pCoinV22, vig: vCoinV22,
    taps: { coinV22: tapCoinV22 },
    note: 'Pay day, very near: the king holds a silver coin over the shaggy raider’s palm, his chest of coins beside him, and the store’s hatch is open at the other end, with sacks stacked to the top. A wooden runway slopes from the store all the way back to the chest. Each tap follows the one coin a step further. It drops into the raider’s palm; he bites it, ow, it’s real; he slides it over the counter; a sack of grain comes out, thump; and the coin rolls home along the runway and into the chest, clink, while the raider runs home with his sack and is back in time to be paid again. Beside it, what a coin is worth: one sack, as long as the store is full.' },
  // page 24
  { text: '“Soon everyone used coins. A coin is a favour saved for later: help today, and tomorrow spend it on bread or a tool.”', theme: 'market', margin: 'tin23', art: pageV23, vig: sheetV23,
    taps: { goV23: c => stepV20(c, STEPS_V23) },
    note: 'One coin’s whole journey, close up. On the left the baker stands behind his counter, with an enormous loaf on it and the oven alight; on the right the old smith leans over his fence, with his goat beside him, a new bread shovel for sale and a shining silver coin held up in his hand; and between them the raider with the walnut hair holds the broken rail of the fence, hammer ready. Each tap is the next good step: tap, tap, BANG goes the nail; the smith throws him the coin; he turns round, buys the loaf, which is bigger than his head, and takes a bite, CHOMP; the baker throws the coin over everybody’s heads to the smith, and the new shovel comes flying back (the raider ducks); then the goat breaks the fence again, and round it all goes once more. Beside it, why a coin is a favour saved for later: a loaf today, next week and next year, by when only crumbs and a mouse are left, and under it a coin, which is as good as ever every time.' },
  // page 25
  { text: '“One raider saved a coin every week while he was young and strong. And when he was old, and his back was sore, he had bread on his table and a fire in his hearth.”', theme: 'hearth', margin: 'tin24', art: pageV24, vig: vOldRaider5, robin: ROBIN_OldRaider5,
    taps: { potV24: c => stepV20(c, STEPS_V24) }, note: 'One man’s life in one room, with a post up the middle, notched once for every week. On the left he is young, in a bare room, holding his first coin over a big clay pot that is cut away so you can see in; through his half of the doorway it is spring and a sapling has just been planted. On the right he is old: it is winter outside and the tree is tall, and he sits with his bare feet up at a roaring fire, a grandchild on his knee, bread and hot soup on the shelf and the same pot beside him, full. Each tap drops in one more coin, clink: the coins rise, the young man’s beard grows long, then grey, then white, and the tree outside grows, flowers and has apples. One falls, and his grandchild, who has come running to the door, catches it, “got it!”. When the pot is full the child takes a big bite, and the old man wiggles his toes; one more tap and it all runs back to the first coin. Beside it, what a coin a week adds up to: one coin, then 52 after a year, then 520 after ten.' },
  // page 26
  { text: '“Even the squirrel buried a coin or two. And because the walls were strong and the farmers were brave, what you saved stayed yours.”', theme: 'market', margin: 'tin25', art: pSafe5, vig: sheetV25, robin: ROBIN_Safe5,
    taps: Object.assign({}, TAPS_Safe5, { keyV25: c => stepOwnV25(c, STEPS_V25) }), note: NOTE_Safe5.replace(/ Beside it, .*$/, ' Beside it, how a town kept its savings long ago: a heavy chest with three locks, and three people with one key each; each tap turns one key, and only when all three have turned does the lid spring open.') },
  // page 27
  { text: '“The raiders settled outside the walls, and those who helped most were trusted with lands: the first lords and ladies.”', theme: 'market', margin: 'tin26', art: pValleyV26, vig: vTrustV26,
    taps: { flagV26: tapFlagV26 },
    note: 'High up, from behind the lion’s back: two round ears, a great deal of mane, and the king sitting on him, his hair and beard going grey now, with a bundle of flags, looking out over a wide new valley with a river, the walled town and bare plots pegged out with string. The first lady has her house already, and waves. Tap: the king throws a flag, and where it lands a house springs up, then a garden, and children run out. After three, he holds out the last one to the shaggiest raider, who looks behind him and then points at himself: “Me?” He bursts into happy tears, and they water a flower, which opens. Tap again to start with a bare valley. Beside it, how trust grows, a step at a time: one sack, then a whole cartful, then the key.' },
  // page 28
  { text: '“At last the quarry was empty. Year after year, rain and springs filled the hole, until it became the Great Lake.”', theme: 'river', margin: 'tin27', art: pageV27, vig: sheetV27,
    taps: { rainV27: c => stepV20(c, STEPS_V27) },
    note: 'The empty quarry, cut through so you can see down its steps to a little spring, with a forgotten barrow and a ladder at the bottom. A man in a straw hat sits on the edge with his feet over it, the town is far off, and the king’s lion, as big as a house, is asleep with his chin on the other side and the robin on his nose. Each tap rains harder and the water comes up a big step: the barrow floats off with a frog in it; the ladder floats up; the man’s hat blows away and two ducks land, one of them under the hat; and then it is the Great Lake, full to the brim, with fish jumping, a small boat with a net, and a rainbow that is in the water too. Then the lion wakes up thirsty, and in three laps of an enormous tongue it is a quarry again (hic! and the man has his hat back). Beside it, the same hole three times: empty, filling with rain and springs, and the Great Lake.' },

  // page 29
  { text: '“The years went by, and the kingdom was safe and busy. The second king grew old, and he passed the crown to his son.”', theme: 'royal', margin: 'tin27b', art: pV27B, vig: vV27B, robin: null,
    taps: TAPS_V27B,
    note: NOTE_V27B },
  /* ---- in the carriage: the king falls asleep, and the princess tells the third king’s tale ---- */
  // page 30
  { text: 'The king stopped. He had fallen asleep. “The third king is my favourite,” whispered the princess, and she told the rest herself.', theme: 'twilight', margin: 'tin28', art: pageV28, vig: vigHeadV28, robin: [812, 446, 1.05, true],
    taps: { snoreV28: tapSnoreV28, tellV28: tapTellV28 },
    note: 'In the carriage as the light goes. The king has fallen asleep in the corner, slumped against a cushion, his crown tipped, a tartan rug on his knees; his beard goes up and down as he breathes. The princess has the middle of the seat now. Her eyes shine, and she has a finger to her lips. From her other hand rise golden threads, which weave themselves into a little ship, and then into an owl. The prince listens, chin on his hands. Tap the king: an enormous snore rattles the windows, and his crown slides down over his nose. Tap him again: he sits bolt upright, “I’m awa…”, and is asleep again before the end of the word, with his crown back in its place. Tap the princess: the woven ship sails out over the sleeping king, whose snore fills its sail, then over her head to the prince, and home again. Beside it, a head weighs as much as a cat: the king’s head and a good big cat balance on a pair of scales, about 5 kilograms each; and two small pictures of a neck, awake, with its muscles pulling to hold the head up, and asleep, when they let go and the head nods.' },

  /* ---- the third king ---- */
  // page 31
  { text: '“By now the kingdom had grown bigger than ever. Every day, people brought the third king hard questions, and he did not know the answers.”', theme: 'royal', margin: 'tin28b', art: pV28B, vig: vV28B, robin: null,
    taps: TAPS_V28B,
    note: NOTE_V28B },
  // page 32
  { text: '“Then a king came to visit from across the sea. He was wise and well read, and whatever trouble the people brought him, he knew how to solve it.”', theme: 'river', margin: 'tin28c', art: pV28C, vig: vV28C, robin: null,
    taps: TAPS_V28C,
    note: NOTE_V28C },
  // page 33
  { text: '“‘I need a library of my own,’ said the third king. So he built a great wooden ship, and sailed down the river and out to sea.”', theme: 'clear', margin: 'tin29', art: p5Page14, vig: dv5Vig14,
    taps: { sails14: tapSails14, wave14: tapWave14 },
    note: 'A great wooden ship, its striped sail full of wind, sails out of the river mouth to sea. The young third king, in his crown, waves from the castle at the bow, and a lookout points the way from the top of the mast. On the quay by the beacon tower the people wave goodbye, and the biggest of them is his old father, the second king, white-haired now and with no crown. A small child waves from the top of a barrel. Behind them the river winds down from the walled town on its hill. Tap the sail: the wind fills it and the ship surges forward. Tap the people on the quay: they all wave, the child jumps, “goodbye!”, and his father calls, “safe journey, my son!”; the young king waves back, “I’ll bring back books!”. The third king’s giant owl flies with the ship. Beside it, how a sailing ship works, cut through at the water line: the wind blows into the sail and pushes the ship forward, the keel deep under the water keeps it upright, and the rudder at the back steers it. A little picture from above shows the rudder turned and the ship turning the same way.' },
  // page 34
  { text: '“When the wind dropped, the ship still moved. There are rivers in the sea, called currents, and they carried it along.”', theme: 'clear', margin: 'tin30', art: pageV30, vig: sheetV30,
    taps: { driftV30: c => stepV20(c, STEPS_V30) },
    note: 'Not a breath of wind. The sail hangs from its pegs like washing; the king fans it with his best hat, the owl flaps at it, two sailors blow at it, and the old sailor has gone to sleep. Below the water, cut away so you can see in, a great soft current goes along like a river, with a turtle, an octopus, a seahorse, a puffer fish and all sorts of fish riding in it. Tap: one last try, a yawn, and everybody falls asleep where they are, and the current carries the ship and all the sea creatures along together, past a palm island, a whale and a lighthouse, until they wake up where they started and ask where they are. Beside it, an ocean between two lands, with its two great rings of current, warm water going one way and cold water coming back, and a bottle with a letter in it riding round.' },
  // page 35
  { text: '“He steered by the stars, past all the neighbours’ lands and past the edge of every map he had, until even the stars looked different.”', theme: 'clear', margin: 'tin31', art: pageV31, vig: sheetV31, robin: ROBIN_PastMaps5,
    taps: { overV31: c => stepV20(c, STEPS_V31), roundV31: c => stepOwnV25(c, ROUND_V31) }, note: 'Night. On the left is the king’s map, with home and the neighbours’ lands on it, the ship’s way in red stitches and the North Star and the Plough above it. The map is torn off short, and past the tear the ship climbs a wave as high as a house, the king in front with the rest of his map (a question mark), and the enormous owl green and hugging the mast. Ahead are stars nobody on board knows, the Southern Cross. Tap: up goes the ship to the top of the wave while the old stars sink behind the edge of the map; the Southern Cross lights up, star by star; and then down they whoosh, with a splash, and the owl turns greener. Beside it, the round Earth with a small ship on it: each tap it sails further south, and the picture of its sky comes alive, with the North Star up high, then very low, then gone, and the Southern Cross coming up instead.' },
  // page 36
  { text: '“In every land, he watched and listened, and learned how they did things there.”', theme: 'clear', margin: 'tin32', art: pLearnV32, vig: vMillV32, robin: null,
    taps: { millV32: tapMillV32, rainV32: tapRainV32, bushV32: tapBushV32, turnV32: tapTurnV32 },
    note: 'A hillside in a far-off land. In front stands the young third king with his big book open and his quill ready, and behind him the owl, who keeps his ink pot on her head. A friendly miller is showing him three things. Behind the miller stands his windmill, with a yellow patch on one of its sails; across the golden hill go three long ditches, or swales, each with bushes along its bank; and in the miller’s arms is a little bush, with a hole ready for it. They are the very ideas the prince uses in Part Four. Tap the windmill: a gust of wind comes, the sails whirl round, and the king holds on to his crown. Tap the hill or the cloud: “pitter, patter…”, the rain runs down the hill, each swale catches it and fills in turn, and the hill turns green; tap again, and the crops ripen to gold. Tap the little bush: the miller drops it into its hole and treads it in, and it stands up by itself and puts out red berries; tap again, and up it comes, ready for another go. Each time, the king draws what he has seen in his book. The robin watches from the mill. Beside it, a windmill cut open, where a tap makes the wind change, the miller walks the long pole round so that the cap and its sails face the wind again, and the millstones grind flour into a sack.' },
  // page 37
  { text: '“He came to a great city of curved roofs and bridges, where people made paper from bark and printed whole pages at a time.”', theme: 'clear', margin: 'tin33', art: pChina5, vig: vChina5, robin: ROBIN_China5,
    taps: TAPS_China5, note: NOTE_China5 },
  // page 38
  { text: '“He came to a warm, bright port that smelled of pepper, where a teacher showed him a number for nothing at all: zero.”', theme: 'clear', margin: 'tin34', art: pIndia5, vig: vZeroV34, robin: ROBIN_India5,
    taps: { ...TAPS_India5, zeroV34: tapZeroV34 },
    note: NOTE_India5.replace(/Beside it, [^]*$/, 'Beside it, what zero can do: one mango, ten mangoes and a hundred mangoes, truly drawn, because a zero on the end of a number makes it ten times bigger. Tap it: the zeros walk off on little legs, and there are only ones; then one zero walks back and ten mangoes tumble down, “ten!”, and two more walk back and there are “a hundred!”.') },
  // page 39
  { text: '“And he came to his friend’s own city, a round city of domes, where scholars gathered books from every land and copied them out by lamplight.”', theme: 'clear', margin: 'tin35', art: pBaghdad5, vig: vManyV35, robin: ROBIN_Baghdad5,
    taps: { ...TAPS_Baghdad5, manyV35: tapManyV35 },
    note: NOTE_Baghdad5.replace(/Beside it, [^]*$/, 'Beside it, how one book becomes many: four people copy it, each makes four, and there are sixteen, enough to send off to other cities. Tap it: all the books jump back into the one; the four scribes scribble, sixteen books pop out again, and off they fly to the cities.') },
  // page 40
  { text: '“He gathered books in every land, and sailed home with all his ship could carry. A book is knowledge saved for later.”', theme: 'clear', margin: 'tin36', art: pHomeV36, vig: vInsideV36, robin: null,
    taps: { homeV36: tapHomeV36 },
    note: 'Low down by the water, at the end of a stone quay. Home comes the ship, with the young third king waving from the front of her, crates and piles of books on deck, and the owl sitting on the biggest pile. A small child waves back from the quay, and we can see down into the sea, where a red fish is swimming. Each tap is the next thing to happen. First she glides in, and “bump!”: the king’s crown slips. Then down goes the anchor, “SPLASH!”, and lands just in front of the fish, whose eyes go very wide. Then down comes the plank, three books slide down it into the child’s arms, and last of all comes the owl, riding on her pile with her wings out, “whooo-hoo!”, and stops with a flump. Then the books are carried off, the owl flies back on board, and out goes the ship for some more. The robin sits on the mooring post. Beside it, the ship cut through, with a sailor asleep in his hammock up high, the barrels under the deck, and the books, the heaviest of all, right down at the bottom, because weight low down stops a ship tipping over.' },
  // page 41
  { text: '“Back home, he built the tall tower, filled it with his books, and read every one.”', theme: 'tower', margin: 'tin37', art: pTowerV37, vig: vWheelV37, robin: null,
    taps: { windV37: tapWindV37, wheelV37: tapWheelV37 },
    note: 'Down at the foot of the tower, looking up. Close beside us the young third king winds the handle of a winch, and its rope goes up to a wooden crane on top of the round stone tower. Through every window you can see shelves already full of books. Far off at the bottom a mason and a helper with an armful of books look very small. Each tap winds up one more load. A great stone goes up, swings over and drops in, and the tower is one floor taller; then a crate of books, and there is the library with its wide window; then the blue roof, “clonk!”. Next the owl flies in to try the library: “hm…”, a look each way, “just right!”. Then up goes the red flag, and everyone cheers. One more tap, and the tower slides down into itself, ready to be built again. The robin sits on a pile of books. Beside it, a man walking inside a great wheel: tap it, and he walks eight steps for every one that the stone goes up, so to him the stone feels eight times lighter.' },
  // page 42
  { text: '“Years later, the great mill stopped, and nobody in the whole kingdom knew how to mend it.”', theme: 'tower', margin: 'tin38', art: pMillV38, vig: vStuckV38, robin: null,
    taps: TAPS_V38, note: NOTE_V38 },
  // page 43
  { text: '“So the king and his owl searched the shelves for the one person who had solved that very problem best. She had lived a thousand years before, on the other side of the sea.”', theme: 'tower', margin: 'tin39', art: pSearch5, vig: vSearch5, robin: ROBIN_Search5,
    taps: TAPS_Search5, note: NOTE_Search5 },
  // page 44
  { text: '“He opened her book, and it was like opening a door. There she was, telling him just what to do. Clunk, click, WHIRR!”', theme: 'tower', margin: 'tin40', art: pDoor5, vig: vDoor5, robin: ROBIN_Door5,
    taps: TAPS_Door5, note: NOTE_Door5 },
  // page 45
  { text: '“He could mend machines, grow crops and care for forests, and he knew everyone. He became the wisest of all.”', theme: 'tower', margin: 'tin41', art: pMendV41, vig: dv5Vig20, robin: null,
    taps: { runV41: tapRunV41 },
    note: 'The third king, old now, with a long white beard and spectacles, is doing four jobs at once. He sits on a tall stool. One hand mends a machine with a mallet, one hand shakes hands with a farmer, one foot treads the earth down round a young tree, and the other foot tips a watering pot over the wheat. The owl stands on a post and holds his book open for him. His tower is behind. Tap, and whoosh, he runs all the way back to when he was a boy, with a dripping bucket to mend: “plip, plip, tonk!”, and it is dry, which puzzles the duck. Tap again and he runs on, and every time he is older and quicker. As a man with a brown beard he lifts a sagging bridge and kicks a post in under it, “clunk!”, and a sheep trots over. Going grey, he puts the missing wheel into the town clock: the hands spin round to twelve, and “DONG!”. And then he is old again and doing all four jobs at once, faster than ever, while the gears turn, the tree grows and the wheat shoots up. The robin gets to every place before him. Beside it, a tall bookcase in four sections, each with a carved sign: machines, crops, forests and people, so that a question like “my wheel won’t turn” goes straight to its shelf, and any answer is quick to find.' },
  // page 46
  { text: '“People took hard questions to the wisest person they knew, and the hardest came up the golden chain to him.”', theme: 'tower', margin: 'tin42', art: pChainV42, vig: vVoiceV42, robin: null,
    taps: TAPS_V42,
    note: NOTE_V42 },

  /* ---- in the carriage, at dusk ---- */
  // page 47
  { text: '“Food, coins and wisdom!” said the king, waking up with a jump. “Grandfather, father and son, and every one of them left the kingdom better than he found it.”', theme: 'twilight', margin: 'tin43', art: pageV43, vig: vigSaveV43, robin: [848, 517, 1.1, true], taps: { tap0V43, tap1V43, tap2V43, nextV43: tapNextV43 },
    note: 'Close to the king, who has just woken up with a jump. His crown is crooked, his hair and beard stick out on the side he slept on, and he is holding up three fingers, with a tiny sack, coin and book glowing above them. The princess and the prince, one on each side, jumped too, and now they are laughing. Tap a finger: a golden thread runs up from it and weaves a big round picture of that king’s gift, with his animal: the squirrel in the full grain store; the second king with his chest of silver, and the lion behind him; the owl on the tower of books. They stay until all three are there. Then the squirrel yawns, the owl yawns, the lion gives the biggest yawn of all, the king catches it, and the pictures fade. Beside it, three ways to save, as three bars: dry grain keeps for a few years (hardly any bar at all), a silver coin lasts for hundreds of years, until it is worn smooth, and a book lasts for thousands, the longest bar by far, if people keep copying it.' },
  // page 48
  { text: 'The king thought of the robbers, the windmill and the muddy field, and of a certain cat who saved his grain from the rats.', theme: 'twilight', margin: 'tin44', art: pageV44, vig: vigMatchV44, robin: [1140, 540, 1.1, true], taps: { think0V44: tapThink0V44, think1V44: tapThink1V44, think2V44: tapThink2V44, think3V44: tapThink3V44, starV44: tapStarV44, matchV44: tapMatchV44 },
    note: 'The same carriage, very quiet, with night outside. The prince has his back to us, and is looking out of the window at the first stars over the mountain. He has no idea that the king, stroking his beard, is giving him a long look sideways. Over the king’s head are the four things he is thinking of, and the princess looks up at them too. Tap one and it grows, and plays a small scene. The robbers pull up weeds in the turnip patch, and one weed lands on the tall one’s head. The windmill’s new wooden cog turns, and round go the sails. Rain falls on the muddy field, the long ditches fill one after another, and the bushes come up green. Boots looks up from his bow in front of the sacks of grain, chases a rat away in his boots, and bows again. Tap the prince: a shooting star goes by, and the king quickly looks at the ceiling. Beside it, just like the kings, a matching game: the three kings of long ago, with food, coins and wisdom, and dotted lines to three things the prince did: tap the mill, the field or the farm, and it flies across to its king, and its line turns to gold.' },

  /* ---- the old lord’s house ---- */
  // page 49
  { text: 'At that very moment, that very cat was supposed to be tidying up.', theme: 'hearth', margin: 'tin45', art: pTinsV45, vig: vTowersV45, robin: null,
    taps: TAPS_V45, note: NOTE_V45 },
  // page 50
  { text: 'When at last they reached the old lord’s house, Boots was waiting on the doorstep.', theme: 'twilight', margin: 'tin46', art: pDoorstepV46, vig: dv5Vig24, robin: null, taps: TAPS_V46,
    note: 'The old lord’s house from the road, as on Part Four’s page 22, as night falls: a deep blue sky, the first stars, a new moon over the bare mountain, and the logs still heaped against the walls. The carriage has pulled up outside the gate with its lamps lit, the king smiling at the front window and the prince and princess at the back one. The front door stands open with the hall lit inside, and on the top step, in the light, Boots bows low, with one forgotten pie tin on his head. A lantern hangs on the gatepost, and in its light the KEEP OUT sign is back on its nail on the open gate. Tap the sign: it flips over to show WELCOME, chalked on the back by Boots with a paw print for his name, and then flips back. Tap Boots, and we go in close: he looks up, sees the tin, whips it behind his back, CLANG, and smiles sweetly; then he bows again, and up it pops onto his head. Beside it, where chalk comes from: a stick of chalk, and a close look at it through a lens: tiny chalky plates of tiny sea plants. Below, a warm sea long ago, the tiny plants floating near the top and their plates sinking to the sea floor, layer on layer; and later, when the land rose, white chalk cliffs.' },
  // page 51
  { text: '“Your Majesty,” said Boots, “an ogre chased the old lord away, and gave all those orders in your name. I have dealt with him, and the house stands empty.”', theme: 'hearth', margin: 'tin47', art: pShadowsV47, vig: vShadowV47, robin: [660, 734, 1, true], taps: TAPS_V47,
    note: NOTE_V47 },
  // page 52
  { text: '“If only the old lord had asked for help,” said the king. “Nobody is too grand to ask.”', theme: 'hearth', margin: 'tin48', art: pPortraitV48, vig: vTwoV48, robin: null, taps: TAPS_V48,
    note: NOTE_V48 },
  // page 53
  { text: '“And if you ever hear that the king said something silly,” he added, “come and ask me if I really did.”', theme: 'hearth', margin: 'tin48b', art: pReallyV48b, vig: vPassItOnV48b, robin: [806, 124, 1.25, true],
    taps: TAPS_V48B, note: NOTE_V48B },
  // page 54
  { text: 'The young man’s cheeks went pink. “Your Majesty, I’m not really a prince. I’m a farmer’s son, and Boots is my cat.”', theme: 'hearth', margin: 'tin49', art: pTruthV49, vig: vNotPrince5, robin: [214, 430, 1.5, true],
    taps: TAPS_V49, note: NOTE_V49 },
  // page 55
  { text: 'Boots became very interested in his own tail.', theme: 'hearth', margin: 'tin50', art: pTailV50, vig: vTail5, robin: null,
    taps: TAPS_V50, note: NOTE_V50 },
  // page 56
  { text: '“I have met princes who never mended a thing,” said the king. “You mended a farm, a mill and a field in a single day. What would you call that?”', theme: 'hearth', margin: 'tin51', art: pCapeV51, vig: vJointV51, robin: [724, 538, 1.15, false],
    taps: TAPS_V51, note: NOTE_V51 },
  // page 57
  { text: '“These lands need a wise lord,” said the king to the prince. “This house is yours, and the mountain with it.” And this time, the king really did say so.', theme: 'hearth', margin: 'tin52', art: pKeyV52, vig: vLockV52, robin: [800, 436, 1.3, true],
    taps: TAPS_V52, note: NOTE_V52 },
  { kind: 'end', theme: 'twilight', margin: 'tinEnd', art: p5EndSceneV53, vig: dv5EndVig, robin: [330, 709, .7, false],
    taps: { dreamE5: tapDreamV53, hootE5: tapHootE5, starE5: tapStarE5 },
    note: 'The old lord’s house later the same night, seen from further down the road. The bare mountain fills the sky behind it under the new moon and the stars, and high above it shines the North Star, with the Plough pointing the way to it, as the third king steered by it. Everyone has gone in: the door is shut, the lantern on the gatepost is out, the logs are still heaped against the walls, and the sign on the open gate still says WELCOME. Only the window over the porch is lit, and in it, dark against the lamp, the prince stands looking out at his mountain, with Boots on the sill beside him. An owl sits on the chimney. Tap the window: the prince’s dream rises from it in a thought cloud, the mountain green again with the house at its foot, and “one day…”; then the little green mountain swells and swells, until it lies over the whole of the real one, and trees march up it, row after row, under the stars. An owl glides in and settles in the top of one of them. It stays a while, and then, slowly, it fades, and the mountain is bare again. Tap the owl on the chimney: it opens its wings and hoots, “too-whit… too-whoo!”. Tap the sky: a star shoots across it, “make a wish!”. Beside it, how a tapestry is made: the prince’s picture on an upright wooden loom. Threads are stretched tight from top to bottom with the drawing behind them; the bottom half is woven already, the prince holding up the key before the foot of his bare mountain, and the top half is still bare threads with the drawing of the mountain showing through. Bobbins of wool hang from the last row, and a wooden comb packs it down. A round close-up shows the wool going over and under the threads, a row at a time.' },
];
// Each page knows its place, so the painted capitals take turns, red then blue.
PAGES.forEach((p, i) => p.n = i);
