/* =====================================================================
   THE PAGES OF PART FOUR
   kind:   cover | chapter | end (story pages have none)
   theme:  the border and paper (see THEMES)
   margin: whose turn it is in the corner (CORNER_LIFE): r… on the road,
           h… at the ogre's house
   art:    the scene function for the big picture
   vig:    the second picture beside the words (600 × 500)
   robin:  where the little crowned robin is standing [x, y, size, facing left]
   taps:   what happens when something in the picture is tapped
   shout:  a word in the sentence set large, in red
   note:   what the picture shows, for the Google Doc
   The words are Aaron's, as approved on 1 January 2027 (26b was written for
   him from his own idea). The number in each
   "page" comment is the working number, which the file names use too
   (80-p26b.js); ../DIRECTION.md says how they match the printed ones.
   One day, told twice: the turnip farm in the morning (1-7; page 7 is that
   night), the windmill at midday (8-11), the muddy field in the afternoon
   (12-15b), and, that same afternoon, Boots at the ogre's house (16-34).
   ===================================================================== */

THEMES.manor = { paper: '#eeddbf', back: '#211526', orn: 'hearth', boss: 'candle' };

const PAGES = [
  { kind: 'cover', theme: 'royal', margin: 'rCover', art: p4Cover, robin: [884, 252, 1.4, false],
    taps: { windowN00: tapWindowN00, coachC4: tapCoachC4, dashC4: tapDashC4, hatC4: tapHatC4 },
    note: 'The gold medallion with its crown: the carriage on the north road, Boots racing far ahead, and the old house small at the foot of the bare mountain, one window lit by a candle, with the shape of a man in a tall hat in it. Tap the window: it comes up close, “heh, heh…”, and the shape swells up, bigger and bigger, until it fills the window; out pop two long ears, “poing! poing!”, they flap, and “pfff!”, they blow out the candle. Dark. “Oops…” Then the window goes back to its place, and the candle is lit again. Tap the carriage: it rolls. Tap Boots: he bounds. Tap the hat: it hops.' },
  { kind: 'chapter', title: 'Autumn', theme: 'autumn', margin: 'rAu', art: p4Autumn, robin: [914, 543, 1, true],
    taps: { geese4: tapGeese4, cartNA: tapCartNA, leavesA4: tapLeavesA4 },
    note: 'The north road in late autumn: falling leaves, geese flying south, and an ox pulling a cart of logs down from the bare mountain. Tap the cart: “creeeak…”, it rolls away down the hill, hits a bump, and the top log bounces off behind, “bonk!” The ox stops, “moo?”, the cart rolls all the way back, and the log hops up on top again, “hup!” Tap the geese: they honk. Tap the tree: down come the leaves.' },

  /* ---- the turnip farm: morning ---- */
  // page 1
  { text: 'The golden carriage rolled on into the northern lands, with Boots racing far ahead.', theme: 'autumn', margin: 'r1', art: p4PageN1, vig: p4Vig1, robin: [972, 742, .95, true],
    taps: { dashN1: tapDashN1, bounceN1: tapBounceN1, fireN1: tapFireN1 },
    note: 'Morning. The carriage big and near, the princess and the prince at one window and the king at the other, holding on to the sill; a campfire still smoking on the verge; and just ahead of them Boots, racing for the bend in the road. Tap Boots: “zoom!”, he is gone; then “WHOOSH!”, he flies right past our noses, enormous, flat out, white paws in front and boots behind, and the carriage goes bouncing after him, and out he runs from behind it, back to where he was. Tap the carriage: “boing! boing!”, it bounces along, everybody pops up and holds on tight, and the king’s crown hops on his head. Tap the fire: it puffs. Beside it, a map of the road north, with the farm, the windmill, the field and the old house, and how far ahead Boots is.' },
  // page 2
  { text: 'Soon they came to a little farm, where a very tired farmer had just caught two robbers in his turnip patch. “Every night,” he yawned, “somebody steals my turnips!”', theme: 'farm', margin: 'r2', art: pCaughtN02, vig: vTracksN02, robin: [872, 752, 1, true],
    taps: TAPS_N02,
    note: 'First light in the turnip patch. The two bareheaded robbers are frozen on tiptoe, their arms piled with turnips and their eyes sliding round to the farmer, who stands behind them in his nightcap with his lantern still lit, in the middle of an enormous yawn. He is so tired that he leans, and his big shaggy dog, fast asleep sitting up, props him up. The royal carriage is pulling up beyond the hedge, with the king’s two guards beside it. In the soft soil in front of them all is one enormous footprint with four round toes, as big as a bath, with two squashed turnips in it; the little crowned robin stands beside it, and nobody says whose it is. On a post at the edge of the patch is nailed a notice, “The king said:”, and a picture of a turnip. Tap the robbers and they tiptoe off, freeze when the farmer’s head comes round, tiptoe again, and freeze so suddenly that the turnips go bouncing all over the patch (one off his nightcap), until every one is caught and they are back where they began. Tap the farmer and he breathes in and in, the robbers catch the yawn, and he keels right over on to his dog, who shoves him up again without waking. Tap the footprint and the robbers look at it, look at their own small feet, and shake their heads: “Not us!” Tap the carriage: “whoa!” Beside it, the patch from above with the tracks in it: big prints far apart for the tall robber, little ones close together for the short one; tap it and the turnips are all back, and then the prints come one step at a time and the turnips go as they pass.' },
  // page 2b
  { text: '“But the king said we could!” said the robbers. “He said you may steal if you’re hungry.” “I’m the king,” said the king, “and I never said that!”', theme: 'farm', margin: 'r2b', art: pKingSaidN02b, vig: vFairN02b, robin: [158, 220, 1, false],
    taps: { saidN02b: tapSaidN02b, fairN02b: tapFairN02b },
    note: 'In the turnip patch, first light, close to. The robbers show the king a notice: “The king said:” with a picture of a hungry face, an arrow and a turnip, “Hungry? Just take it!”, and a splodgy red seal. The tall one points at the words with his eyes shut, very sure of himself; the short one grins right at the king; neither has noticed who he is. The king has bent double to read it, one hand on his back, and his crown is under their noses. One guard looks on from each side, the farmer is asleep on his feet against one of them, and his big dog is asleep sitting up in front. The little crowned robin is warming his feet on the chimney. Tap any of them: they tap the paper, “the KING said!”; he reads it, “hmm…”; he stands up, and up, and points at his crown, “I’m the king…”; their eyes climb slowly from his beard to his crown, and their jaws drop, “…oh.” In the silence the dog, still fast asleep, leans over and licks the seal right off, “sluuurp!”, and the robbers stare at the blank place. Then the king flings out his arms, “I NEVER said that!”, and the two of them jump in the air and hide behind the paper, which is much too small, with only their eyes over the top; and round the side comes a hand with a present for him: “…turnip?” Then the notice spins round, with its seal on again, and everybody is back where they were. Beside it, the three fair ways to get a turnip: ask for one, swap something for one, or sow a seed and grow one, which takes about two months; tap it and each way happens in turn.' },
  // page 3
  { text: '“We only steal because we’re hungry,” grumbled the robbers. “Hungry or not,” said the king, “stealing is against the law. You must put it right.”', theme: 'farm', margin: 'r3', art: pLawN03, vig: vHungerN03, robin: [732, 316, .95, false],
    taps: TAPS_N03,
    note: 'The robbers sit back to back on an upturned basket, arms folded, tummies rumbling, and the king has come down to their level: he kneels in the mud in his best robe, stern but kind, with one finger up, and the prince stands anxiously beside him. The king’s two guards, in steel helmets, stand tall behind the robbers, one on each side. Far off between them the farmer has dozed off against his dog. Tap the robbers and their tummies rumble a tune, one low and one high, faster and faster, until the basket jumps, they both shoot into the air and land back on it, and even the prince laughs. Tap the king: the guards thump the ground with their halberds, the robbers jump, and the king’s finger goes up, down, left and right; both robbers’ eyes follow it all the way, they gulp, and for a moment the king smiles. Tap a guard for just the thump. Beside it, the same three people before and after: first the robbers are empty and the farmer is full, then the robbers are full and the farmer is empty, so stealing hasn’t ended the hunger, it has only moved it.' },
  // page 4
  { text: 'The robbers had once tipped the prince into the mud. “I forgive you for the mud,” he told them. “But only the farmer can forgive you for the turnips.”', theme: 'royal', margin: 'r4', art: pageN4, vig: whoVigN4, robin: [283, 49, .9, true],
    taps: { askN4: tapAskN4, splatN4: tapSplatN4, jawN4: tapJawN4, mudVigN4: tapMudVigN4, turnipVigN4: tapTurnipVigN4 },
    note: 'From low down among the turnips: the two robbers look up at the prince in his cape and clutch their bare heads, and a round picture shows the splat at the bridge. The prince has one hand on his own heart; with the other he points to the farmer, the sun behind him and his arms full of turnips, very surprised. Tap the prince, the king or the farmer: “Ask him!”, every head turns to the farmer one after another, he looks behind him, points at himself, “Me?”, a turnip slides out of his arms, “plop!”, and they all nod. Tap the round picture: the young man tumbles in again, “SPLAT!”, right out of its frame, and a lump of mud lands on the prince’s nose; he goes cross-eyed, wipes it off and laughs. Tap the robbers: “it’s HIM!” Beside it, who can forgive what: the mud goes with the prince it landed on and the turnip with the farmer it was taken from (tap the turnip: the prince shakes his head, and it goes on to the farmer, who nods).' },
  // page 5
  { text: 'So the robbers dug and weeded all morning, to pay for every turnip they had taken. “We’re sorry,” they said. The farmer thought about it, and he forgave them.', theme: 'farm', margin: 'r5', art: pageN5, vig: rightVigN5, robin: [905, 404, .9, true],
    taps: { workN5: tapWorkN5 },
    note: 'Close to, in the turnip patch: the tall robber bent over a spade and the short one pulling weeds, both hot and muddy, while the farmer has his first rest for weeks, on his basket with a hot drink and his dog asleep at his feet, and the king and the princess watch over the hedge, with the two guards standing tall on either side. Each tap does one more job: the weeds fly out, and one lands on the king’s crown; the tall robber pulls a whole row, “pop, pop, pop”; he counts them into the barrow, and the fifth lands on his own bald head; the short one heaves at an enormous turnip until it comes all at once and he falls over backwards. Then the big moment: “Sorry.” “Sorry.” The farmer looks at them, looks at his field, strokes his chin, and at last opens his arms, “I forgive you!”, and the dog licks the short robber’s face. The next tap starts the morning again. Beside it, putting it right in three small pictures: say sorry; give it back, or mend it; don’t do it again.' },
  // page 6
  { text: '“There are lots more robbers in these hills,” they warned. “Then you need guards,” said the prince, “and who knows robbers better?” So the farmer hired them, and the king gave his blessing.', theme: 'farm', margin: 'r6', art: p4Page6N6, vig: swapVigN6, robin: [532, 764, 1, false],
    taps: { hillsN6: tapHillsN6, shakeN6: tapShakeN6, kingN6: tapKingN6, princeN6: tapPrinceN6, swapN6: tapSwapN6 },
    note: 'The farmer, in front, shakes hands with the short robber, both robbers muddy and bare-headed after their morning’s work. The king stands large behind them with his sceptre raised and a hand on the tall robber’s shoulder, and the prince keeps to one side behind a basket of turnips. All over the hills, hats and eyes peep from behind bushes and rocks. Tap the handshake and it goes faster and faster until the short robber is lifted off his feet; tap the king and he touches each robber on the shoulder, and up they stand, very straight; tap the hills and hat after hat pops up, and then they all duck, except the one behind a bush far too small for him; tap the prince: “good idea!”. Beside it, a balance with supper on one side and guarding on the other, which tips when the guarding is put on alone and comes level when the supper is put on too.' },
  // page 7
  { text: 'That night, more robbers came creeping. But when they saw who was on guard, they tiptoed home again, and the farmer slept like a log.', theme: 'twilight', margin: 'r7', art: p4Page7N7, vig: nightsVigN7, robin: [292, 172, .9, true],
    taps: { eveningN7: tapEveningN7, snoreN7: tapSnoreN7 },
    note: 'Night, with the cottage wall cut away: the farmer snoring in bed, our two robbers on guard outside with a lantern and their supper, and behind them, out of the dark, four more robbers on tiptoe with sacks, and a fox. Tap the robbers and they creep, and creep, until the lantern is lifted: “Evening.” They freeze, one pretends to be a bush, and they all tiptoe home backwards. Tap the farmer or the mountain for a snoring contest: the farmer, then the dog, and then a far bigger snore from the mountain that shakes everything, while the guards look at each other. Beside it, sleep drawn as deep water: last night he was woken again and again and never got down to the deep part, and tonight nobody wakes him and he does.' },

  /* ---- the windmill: midday ---- */
  // page 8
  { text: 'Further on, they found a windmill whose sails were turning, but whose great saw stood still.', theme: 'engineer', margin: 'r8', art: p4Page8, vig: p4Vig8N8, robin: [944, 512, .9, true],
    taps: { gust48: tapGust48, clunk48: tapClunk48, scratch48: tapScratch48, follow48: tapFollow48, chainN8: tapChainN8 },
    note: 'From low down: a tall wooden windmill on the lower slopes, its sails whirling, logs piled all round it, the woodcutters’ tents beside it, and a small crowd scratching their heads at the silent saw. Tap the saw: one sad “clunk”. Tap the woodcutters: they scratch their heads, “hmm…?”. Tap the sails: “whoooosh!”, the two men in front duck out of the way, and the tower’s wall turns see-through, so you can follow the turning and find where it stops. Each tap on the tower goes one step further: the shaft, “rumble”, and the big wheel, “trundle”, each get a green tick; then the cog, “clunk…”: its teeth are broken, and it gets a red ring and a question mark, “here!”, and the saw only shivers. Then the wall closes again, with the cog still broken. Beside it, how a windmill saws, in four steps: the wind turns the sails, the sails turn the shaft, the cogs pass it on, and the saw spins. Tap it and the turning travels along the chain, each link lighting up and starting the next, as far as the saw.' },
  // page 9
  { text: '“The cogs are broken,” said the woodcutters, “and we haven’t a single coin to mend them.”', theme: 'engineer', margin: 'r9', art: p4PageN9, vig: p4Vig10, robin: [548, 204, 1.05, true],
    taps: { toothN9: tapToothN9, mothN9: tapMothN9, tinN9: tapTinN9 },
    note: 'Close up, past the prince’s shoulder: the great cog on its post in front of the mill, with only six crooked, broken teeth left in it. The biggest woodcutter pulls out an empty pocket, a moth on the other one, his hand on the shoulder of the youngest, who is holding their money tin upside down, with nothing in it at all. Tap the cog: a tooth drops out and bounces, “plink!”, and the woodcutters wince; after six taps the cog is quite smooth, it turns round once, “creeeeak…”, and all the teeth hop back in. Tap the moth: it flutters round and home again. Tap the tin: “shake, shake!”, and something different comes out each time, never a coin: a dry leaf, which the wind takes; a button, which bounces and rolls away; and a spider on her thread, who looks at us, “…oh! Hello.”, and goes home again. Beside it, what comes in and what is needed: a whole heap of boards brings in one coin, and one new cog costs twelve.' },
  // page 9b
  { text: '“Our foreman told us the king said to sell a whole pile of boards for one silver coin.” “I never said that!” said the king.', theme: 'engineer', margin: 'r9b', art: p4PageN9b, vig: vTimeN9b, robin: [956, 764, 1, false],
    taps: { soldN9b: tapSoldN9b, waspN9b: tapWaspN9b, yearsN9b: tapYearsN9b },
    note: 'From low down: an enormous pile of boards, sawn and stacked, weeks of work, so tall that the thin woodcutter is eating his dinner right on top of it, and a hedgehog is peeping out from underneath; and beside it, on a chopping block, one small silver coin. The youngest shows the king: all that, for that. The biggest one looks worried, and the king, astonished, has one hand on his heart. Behind him is the notice, “The king said: A whole pile: 1 coin!”, which the prince is puzzling over. Somebody has taken an enormous bite out of its corner, board and all, and nobody mentions it; a wasp likes the seal. Tap the pile, the coin or the king, and the youngest solemnly pays one coin. The biggest woodcutter carries off one board, the next takes six, then comes a stack with only a cap on top and legs underneath, and then all the rest at once, “whoosh!”, on ever so many legs, so fast that the king spins like a top. He stops, dizzy. He looks at his coin, “…one coin?”, and at the place where the pile was: three beams, a hedgehog, and the thin one still eating his dinner, who hasn’t noticed. Then up go his arms and off flies his crown: “ONE coin?! I never said that!” Back run all the boards, “THUMP!”, and the coin goes back on its block. Tap the notice: “bzzzz!”, the wasp flies round it and comes straight back to the seal. Beside it, what is in a board: its time, all in one line, drawn on the board itself with one line for each year, about eighty years of growing, a few days to cut and saw it, and one year to dry; tap it and the years are counted as the tree grows.' },
  // page 10
  { text: '“Never sell a tree for less than it’s worth,” said the prince. Then he took a block of hard wood and carved a brand-new cog. Chip, chip, chip, one tooth at a time.', theme: 'autumn', margin: 'r10', art: p4Page10N10, vig: p4Vig10N10, robin: [258, 154, .95, false],
    taps: { chipN10: tapChipN10, sneezeN10: tapSneezeN10, meshN10: tapMeshN10 },
    note: 'In the open side of the saw shed, close on the prince, his cape on a peg and his sleeves up, carving a great wooden cog with mallet and chisel, the tip of his tongue out. The old broken cog leans beside him to copy from, and the biggest woodcutter, the youngest, the king and the princess lean over the bench to watch, with sawdust on two noses. Tap: “chip!”, a wedge of wood flies out, one more tooth stands free, the cog turns on a step and the heap of shavings grows (the third wedge bounces off the king’s crown, “ting!”). After the fifth he holds it up, “ta-da!”, and they all point: “one’s missing!”, for he has missed out a gap. One more tap cuts it, and up it goes again, finished and shining, “hooray!”. The tap after that starts another. Tap the king or the princess: “ATCHOO!”. Beside it, what makes a good tooth: when they are all the same, each tooth fits the next gap and the cogs go round, but one that is too fat won’t go in, and jams them; tap it and both pairs turn until the fat one goes “clonk!”.' },
  // page 11
  { text: 'Click! In it went, and the great saw sang again. And soon there were coins in the woodcutters’ pockets.', theme: 'engineer', margin: 'r11', art: p4Page12, vig: p4Vig12N11, robin: [632, 100, 1, false],
    taps: { fit412: tapFit412, saw412: tapSaw412, cheer412: tapCheer412, proud412: tapProud412, roundN11: tapRoundN11 },
    note: 'Inside the mill, from the same angle as Part One, page 28: the prince on a crate holding up the cog he has just carved, its empty place waiting, the woodcutters hoping, the king impressed and the princess smiling. Tap the prince or the cog: on it goes, “click!”, everything turns, the saw sings, the woodcutters cheer with silver coins in their hands, and then, pop, pop, the coins hop into their pockets and stay there, peeping out. Tap the cog again and it comes off. Tap the woodcutters: “hooray!”, or “jingle, jingle!” once their pockets are full. Beside it, where the coins go: from the boards to the woodcutters, and on to the baker, the smith and the market; the baker buys boards, so the coin comes round again, and a tap sends one all the way round and back.' },

  /* ---- the muddy field: a rainy afternoon ---- */
  // page 12
  { text: 'That afternoon, they came to a farmer in a field of nothing but mud. “Every time it rains,” he said, “the water rushes down the mountain and washes all my seeds away.”', theme: 'autumn', margin: 'r12', art: pMudN12, vig: vMudN12, robin: ROBIN_N12,
    taps: { rainN12: tapRainN12, swimN12: tapSwimN12, washN12: tapWashN12 },
    note: 'The farmer, up close, holding his empty seed sack upside down in a field of mud, with the bare mountain and its dry channels behind him and the prince and the king listening. Tap, and the cloud bursts: the water comes down the channels and takes the seeds, the scarecrow and the fence, and very nearly the farmer’s trousers, before it all drains away. The puddle at the front has four toes, which nobody mentions; tap it and a frog swims a length. Beside it, the same little field before and after the rain, and a tap washes the seeds away.' },
  // page 12b
  { text: '“The trees used to hold the rain back. But the king said to cut them all down.” “I NEVER said that!” said the king, and the prince and the princess said it with him.', theme: 'autumn', margin: 'r12b', art: pNeverN12b, vig: vSpongeN12b, robin: ROBIN_N12b,
    taps: { neverN12b: tapNeverN12b, forestN12b: tapForestN12b, spongeN12b: tapSpongeN12b },
    note: 'Close up in the mud, in front of a whole mountain of stumps: the farmer holds up the notice, “The king said: Cut them ALL down!”, the king leans over to read it, and the prince and the princess are smiling at the king, because they know just what is coming. A calf in the corner has her eye on the seal. Tap the people: the farmer shows the notice, the king breathes in, and in, and in, swelling up like a balloon, the other two look at each other and fill their cheeks too, and then all three shout together, “I NEVER SAID THAT!” The crown and the circlet fly up, the stumps hop, the farmer’s family hold their ears, and the farmer’s hat is blown off and rolls away round the hills with the echo, “…never said that… said that… that…”, smaller and smaller, and over the top. In the quiet, sluuuurp, the calf licks the seal nearly off; then the hat drops out of the sky onto his head again. Tap the mountain, and it is as the farmer remembers it: the forest springs up, green and gold, from the foot to the very top, his wheat stands tall, a soft rain falls, a deer comes down to drink, and instead of the muddy channels there is one clear little brook. Then it fades back to stumps. Beside it, something to try at home: a jug of water poured on a sloping board runs straight off and fills the jar, and the same jug poured on a sponge drips out slowly, like rain on a forest floor; tap it and both are poured again.' },
  // page 13
  { text: 'The prince remembered his books. “Dig long ditches across the hill, as level as a tabletop. They’re called swales.”', theme: 'autumn', margin: 'r13', art: pLineN13, vig: vLevelN13, robin: ROBIN_N13,
    taps: TAPS_N13,
    note: 'The prince, with a picture from his book in a bubble over his head, scratching a line across the muddy field with his stick while the king and the farmer’s family watch. Each tap scratches one more stretch, until the line goes right across; then a turnip is put down on it, and it does not roll, because the line is level. Tap the boy’s own turnip and it gets away from him down the hill. Beside it, two ditches with water in them: in the tilted one it all runs to one end, and in the level one it lies still and even; a tap pours it again.' },
  // page 13b
  { text: 'So everybody dug. The farmer dug, and the children dug, and even the king took off his crown and dug.', theme: 'autumn', margin: 'r13b', art: pDigN13b, vig: p4Vig15, robin: ROBIN_N13b,
    taps: { digN13b: tapDigN13b },
    note: 'Everybody in a row along the line with a spade: the farmer, his boy and girl, the king in striped socks with his robe hitched up, the prince, and the farmer’s wife. Each tap digs one more stretch of the ditch. The boy gets a lump of earth on his head; the king digs so well that he goes right out of sight, while his crown shuffles off by itself, with a worm under it; and at last the ditch is all the way across and everybody cheers. The next tap fills it in again. Beside it, a swale cut in half, with the ditch, the bank and the level line.' },
  // page 14
  { text: 'When the next rain came, the swales caught the water, and it soaked slowly into the ground instead of washing the field away.', theme: 'river', margin: 'r14', art: pageN14, vig: vigN14, robin: [46, 562, 1.1, false],
    taps: { rainN14: tapRainN14, budgeN14: tapBudgeN14, hillsN14: tapHillsN14 },
    note: 'The ditches are dug and quite empty, and the first drops are falling. Nobody knows yet whether it will work: the farmer’s family, the prince, the princess and the king are all squashed under one tiny frilly parasol, looking anxiously up at the mountain. Tap the cloud, the mountain or the ditches: the rain pours, “whoosh!”, the water rushes down the bare mountain, the first swale catches it, fills, and tips over gently into the second, and the second into the third. The very last drop wobbles on the edge of the last bank, “will it…?”, and stays. “IT WORKED!” The parasol flies up and everybody dances in the rain, while the water soaks away, the earth goes dark, and a green shoot pops up; then the ditches are empty again, and every rain brings up one more shoot. Tap the people: “budge up!” Beside it, the same hill twice in the same rain: without swales the seeds are washed away, with swales the water soaks in; tap it and it rains on both.' },
  // page 15
  { text: 'Along the banks they planted bushes, so the roots would hold the soil, and the king nodded slowly to himself.', theme: 'clear', margin: 'r15', art: pageN15, vig: dv4UnderBank, robin: [1132, 563, 1.05, true],
    taps: { plantN15: tapPlantN15, kingN15: tapKingN15 },
    note: 'After the rain, with a rainbow. Close to us, the prince and the princess stand in the last ditch with one bush held between them, over its hole; behind them the bank runs away round the field, a row of holes all ready, with the farmer’s family at work, and the king watches beside the carriage, a hand at his beard. Tap the bank or the two of them: pop, pop, pop, the bushes spring up one by one, from far away to near; then the last one goes in, “pat, pat”, and neither of them lets go of it. She goes pink, a heart floats up, and the king looks at us and nods. The bushes stay in; tap again and they are all planted again. Tap the king: he strokes his beard and nods, “hmmm… yes.” Beside it, under the bank: a bush’s net of fine roots holding the soil together.' },
  // page 15b
  { text: '“This young man,” said the king to the princess, “is very wise indeed.” And the princess quite agreed.', theme: 'royal', margin: 'r15b', art: pageN15b, vig: dv4Blush, robin: [416, 62, 1, false],
    taps: { bumpN15b: tapBumpN15b, lampN15b: tapLampN15b },
    note: 'Inside the carriage as it rolls on, full of evening light: the king telling the princess behind his hand, the princess a little pink, and the prince by himself on the other seat, gazing out of the window, who hasn’t heard a word. Tap anywhere: “BUMP!” All three fly up in the air, crown and all, and come down, plop, plop, plop, in different seats, with the princess next to the prince. She goes very pink and a heart floats up. The next bump puts them all back. Tap the lamp and it swings. Beside it, why cheeks go pink: the tiny blood tubes near the skin open wide.' },
  // page 15c
  { text: '“Three orders,” said the king, “and I never gave one of them. Somebody is pretending to be me.”', theme: 'royal', margin: 'r15b', art: pageN15b, vig: dv4Blush, robin: [60, 60, 1, false],
    taps: {},
    note: 'STAND-IN' },

  /* ---- the ogre’s house: that same afternoon ---- */
  // page 16
  { text: 'Meanwhile, Boots had reached a grand old house at the foot of the mountain, where the foreman of the woodcutters now lived.', theme: 'autumn', margin: 'h16', art: p4Page19, vig: dv4CrowFlies, robin: [466, 452, 1, false],
    taps: { sign419: tapSign419, peer419: tapPeer419, log419: tapLog419, boots419: tapBoots419 },
    note: 'A handsome old manor half buried in logs, its garden trampled, its flagpole empty and a crooked KEEP OUT sign on the gate; Boots on the path, tail high; and through a window, muddy boots on a polished table and a crooked portrait.' },
  // page 17
  { text: 'The hall was full of muddy footprints, each one as big as a bathtub. “Somebody,” said Boots, “should wipe his feet.”', theme: 'manor', margin: 'h17', art: pHall4, vig: vigQ4N17, robin: ROBIN_Hall4,
    taps: Object.assign({ mudQ4N17: tapMudQ4N17 }, TAPS_Hall4),
    note: NOTE_Hall4 },
  // page 18
  { text: 'Boots marched straight in, and there sat the foreman, counting his coins: the very same sneaky seller from the market!', theme: 'manor', margin: 'h18', art: pageQ4N18, vig: dv4CoinRing, robin: [1000, 208, 1, true],
    taps: { clink420: tapCountQ4N18, twirl420: tapTwirlQ4N18, candle420: tapCandle420, ears420: tapEars420 },
    note: 'The long room, seen over Boots’s shoulder: the sneaky seller at the far end of a long table behind walls of coins, one candle lit, and rain at the window. Tap the table and he counts with us: each tap is one more gold coin on the pile in front of him, clink, and the number comes up big, 1 to 10. At seven two enormous grey ears spring out from under his hat; he pushes one in, the other grows, he pushes that in too, looks left and right, and carries on. After ten the pile slides away behind the others and he starts again. Tap his head and he twirls his moustache; tap the candle and it gutters; tap Boots and his ears go up. Beside it, a coin of real silver rings when it is dropped on stone and a fake one thuds, with the fake cut in half to show why.' },
  // page 19
  { text: 'But when he stood up, he grew, and grew, and grew… for the foreman was really an ogre!', theme: 'manor', margin: 'h19', art: pageQ4N19, vig: vigQ4N19, cls: 'pre421', onShow: startQ4N19, robin: [1076, 332, 1, true],
    taps: { roar421: tapAgainQ4N19, feet421: tapAgainQ4N19, beam421: tapBeam421, jump421: tapJump421, huh421: tapRoarQ4N19, puff0Q4N19: tapPuffQ4N19(0), puff1Q4N19: tapPuffQ4N19(1), puff2Q4N19: tapPuffQ4N19(2) },
    note: 'From Boots’s height, looking up. The page opens on the sneaky seller on his feet, who grows in three jumps, each in a puff of smoke, his coat ripping and a button pinging away over the floor, into a huge, lumpy ogre with his hand against the ceiling and his hat perched on top like a thimble. Boots, hands on hips, is unimpressed. Tap the ogre and, pffft, he goes down like a balloon to the seller again and grows all over again; tap Boots and the ogre roars so hard that his shirt button flies off, and Boots, yawning, bats it back; tap the beam and it creaks; tap the coins and they jump. Beside it, a cat, a toad and an owl as they usually are, and below each the same animal made big to scare off an enemy; tap one and it puffs up where it stands, and settles.' },
  // page 20
  { text: 'So that was who ate the plates! That was who left the footprint! And that rumble in the night was never thunder at all.', theme: 'manor', margin: 'h20', art: pageQ4N20, vig: vClue4, robin: ROBIN_Clue4,
    taps: TAPS_Q4N20,
    note: NOTE_Clue4 },
  // page 21
  { text: '“Where is the lord of this house?” asked Boots. The ogre laughed. “He was clever, but he wasn’t strong. One roar, and away he ran!”', theme: 'manor', margin: 'h21', art: p4Page22, vig: dv4CleverBalance, robin: [1040, 100, 1, true],
    taps: { frame422: tapFrame422, ran422: tapRan422, roar422: tapRoar422, ask422: tapAsk422 },
    note: 'The ogre roaring at the old lord’s crooked portrait, and in a round picture the old lord hurrying off down the road, clutching his books.' },
  // page 22
  { text: '“And he was far too embarrassed to ask the king for help,” chuckled the ogre.', theme: 'manor', margin: 'h22', art: pageQ4N22, vig: vigQ4N22, robin: [1000, 78, 1, true],
    taps: TAPS_Q4N22,
    note: 'Boots, ears going back; and, big in a round picture, the old lord behind a haystack, red to the ears, with the king’s palace small and far away. Tap the round picture and he tries to ask, or a cow eats his hiding place; tap the ogre for a belly laugh and a hiccup. Beside it, a letter going from inn to inn, with a fresh horse at each.' },
  // page 23
  { text: '“Don’t you ask the king for help either?” asked Boots. “Me? I know best!” boomed the ogre.', theme: 'manor', margin: 'h23', art: p4Page24, vig: dv4BrokenStep, robin: [1060, 333, 1, true],
    taps: { books424: tapBooks424, toes424: tapToes424, best424: tapBest424, read424: tapRead424 },
    note: 'From floor level: the soles of the ogre’s enormous feet, up on a stack of unopened books with an unsent letter on top, and Boots beside the stack, reading the spines.' },
  // page 23b
  { text: '“Nobody does what an ogre says,” said the ogre. “But everybody does what the king says. So I just say the king said it!”', theme: 'manor', margin: 'h23b', art: page_N23b, vig: vig_N23b, robin: [1136, 598, 1, true],
    taps: { playN23b: tapPlay_N23b, jarsN23b: tapJars_N23b },
    note: NOTE_N23b },
  // page 23c
  { text: '“And did nobody ask the king if he really said it?” asked Boots. “Nobody ever did,” chuckled the ogre.', theme: 'manor', margin: 'h23c', art: p23c_N23c, vig: vAsk_N23c, robin: ROBIN_N23c,
    taps: { splatN23c: tapSplat_N23c, askN23c: tapAsk_N23c },
    note: NOTE_N23c },
  // page 24
  { text: 'The ogre was hungry, so he ate a chair. Then he ate all the other chairs. “Where will you sit now?” asked Boots. The ogre hadn’t thought of that.', theme: 'manor', margin: 'h24', art: p24_N24, vig: vMade_N24, robin: ROBIN_N24,
    taps: { eatN24: tapEat_N24, askN24: tapAsk_N24, madeN24: tapMade_N24 },
    note: NOTE_N24 },
  // page 25
  { text: 'The clock had stopped, so the ogre thumped it. BOING! Now it was worse. So Boots looked inside, and moved one little cog. Tick, tock.', theme: 'manor', margin: 'h25', art: pClock4, vig: vSwing_N25, robin: ROBIN_Clock4,
    taps: Object.assign({ swingN25: tapSwing_N25 }, TAPS_Clock4),
    note: NOTE_N25 },
  // page 26
  { text: '“I told my woodcutters the king said to cut down every tree in the woodlot, and plant none. And when those were gone, I sent them up the mountain!”', theme: 'manor', margin: 'h26', art: p26_N26, vig: vPlant_N26, robin: [402, 577, 1, true],
    taps: { fellN26: tapFell_N26, sill425: tapSill425, plantN26: tapPlant_N26 },
    note: NOTE_N26 },
  // page 26b
  { text: '“And where is all the money?” asked Boots. “I bought pies,” said the ogre. “And where are all the pies?” The ogre patted his tummy.', theme: 'manor', margin: 'h26b', art: p26b_N26b, vig: vEat_N26b, robin: ROBIN_N26b,
    taps: { pieN26b: tapPie_N26b, emptyN26b: tapEmpty_N26b, sellN26b: tapSell_N26b, eatItN26b: tapEatIt_N26b },
    note: NOTE_N26b },
  // page 27
  { text: '“And when all the trees are gone?” asked Boots. The ogre just shrugged.', theme: 'manor', margin: 'h27', art: p27_N27, vig: dv4SoilSlow, robin: [1134, 260, 1, true],
    taps: { shrugN27: tapShrug_N27, tinsN27: tapTins_N27, coinN27: tapCoin_N27, wellN27: tapWell_N27 },
    note: NOTE_N27 },
  // page 28
  { text: 'Boots decided it was time to deal with this ogre. “I hear you can turn into anything you like,” he said. “Is that really true?”', theme: 'manor', margin: 'h28', art: pN28, vig: p4Vig27, robin: [1130, 206, 1, true],
    taps: TAPS_N28,
    note: NOTE_N28 },
  // page 29
  { text: 'POOF! The ogre was a teapot. POOF! He was a giraffe. “Not bad,” said Boots. “But a lion would be much too hard for you.”', theme: 'manor', margin: 'h29', art: pN29, vig: vN29, onShow: startN29, robin: [1130, 206, 1, true],
    taps: TAPS_N29,
    note: NOTE_N29 },
  // page 30
  { text: 'ROAR! In a puff of smoke, the ogre became an enormous lion, and Boots shot straight up the curtains.', shout: 'ROAR!', theme: 'manor', margin: 'h30', art: pRoarN30, vig: p4Vig28, cls: 'ogreN30 sittingN30', onShow: startN30, robin: [1130, 206, 1, true],
    taps: TAPS_N30,
    note: 'As the page opens, the ogre holds his breath, smoke curling at his feet, and Boots looks up politely. Tap the ogre, or wait five seconds: rumble, POOF, an enormous lion with the same thin moustache breathes in, and the ROAR blows back the curtains, the papers and the portrait and sends Boots up the curtain, where he stays, hanging from the rail with his fur on end. That is the picture that is printed. Tap the lion and he roars again and Boots bumps his head on the ceiling; tap the empty coat and the ogre is back, to do it once more; tap the curtain and the rail sags and springs; tap the smoke and it drifts. Beside it, how high a cat can jump: six times his own height, and the rest with his claws.' },
  // page 31
  { text: '“Very good,” said Boots, climbing down, “but I bet you can’t turn into something tiny, like a mouse.”', theme: 'manor', margin: 'h31', art: pTinyN31, vig: p4Vig29, onShow: startN31, robin: [440, 62, 1, true],
    taps: TAPS_N31,
    note: 'Boots hanging by one paw near the top of the curtain, looking at his claws, and the lion, close to, very offended. Tap Boots or the curtain and he slides all the way down, riiiip, a strip of curtain curling away above him, lands, dusts himself off and looks at his claws, while the lion’s face follows him down; then the curtain mends, zip, and takes him back up. Tap the lion: “Tiny?!” He counts on his claws and scratches his mane. Beside it, a mouse next to a cat’s paw, and the two hundred mice it takes to weigh as much as one cat.' },
  // page 32
  { text: 'POOF! There stood a mouse as big as a cow. “Smaller,” said Boots. POOF! A mouse as big as a pumpkin. “Smaller,” yawned Boots.', theme: 'manor', margin: 'h32', art: pSmaller4, vig: vFoldN32, robin: ROBIN_Smaller4,
    taps: { ...TAPS_Smaller4, foldN32: tapFoldN32 },
    note: NOTE_N32 },
  // page 33
  { text: '“Easy!” squeaked the ogre, and there on the floor sat a tiny mouse…', theme: 'manor', margin: 'h33', art: p4PageN33, vig: vRoarN33, cls: 'preN33', onShow: startN33, robin: [1110, 394, 1, true],
    taps: { trickN33: tapTrickN33, lionN33: tapLionN33, catN33: tapCatN33, mouseN33: tapMouseN33, allN33: tapAllN33 },
    note: 'The middle of a great empty floor, and in a patch of sun a little grey mouse with a thin moustache, paws on hips. Right behind him, filling the top of the picture, is Boots, chin on the floor and bottom in the air, all ready to pounce, with the mouse in both his eyes. Every tap, the mouse shows off one more trick: a grand bow, his muscles, a walk on his front paws, and a great big roar that comes out as a squeak. Each time Boots’s eyes get bigger and his bottom wiggles more; after the last trick he freezes, one drop falls, and he covers his mouth politely and is a good cat again. Beside it, a lion, a cat and a mouse, each with the shape of its sound and a bell: big animals make low sounds and small ones high; tap one and its wave goes by, slow for the lion and very fast for the mouse, or tap the sheet to hear all three.' },
  // page 34
  { text: '…and GULP! That was the end of the ogre.', shout: 'GULP!', theme: 'manor', margin: 'h34', art: p4PageN34, vig: dv4CatTongue, cls: 'preN34', onShow: startN34, robin: [1120, 206, 1, true],
    taps: { gulpN34: tapGulpN34, coatN34: tapCoatN34, lick431: hicN34, hat431: hicN34, dust431: tapDust431 },
    note: 'The long room again, empty and golden: Boots, with a very round tummy, sitting on the ogre’s big coat and licking a paw, and the hat on the floor beside it. On the screen the page opens just before: the mouse bowing on top of the coat, and Boots behind it, wiggling. Tap (or wait five seconds): wiggle, wiggle, LEAP! They both go down behind the coat, and the coat jumps about, with a tail here and two boots there, and the hat flies off the top of the picture. GULP! It is very quiet. Then Boots strolls out as the evening turns gold, licks a paw, pats his tummy and sits down, and the hat comes down, plop. HIC! Out comes one tiny squeak in a bubble, and for a moment Boots has a thin curly moustache. Tap Boots or the hat for the hiccup, the coat to see it all again, or the sunbeam. Beside it, a cat’s tongue close up: it is covered in tiny hooks and works like a comb.' },
  { kind: 'end', theme: 'twilight', margin: 'hEnd', art: p4EndScene, vig: dv4RedSky, robin: [691, 448, .9, false],
    taps: { coachE4: tapCoachE4, sailsE4: tapSailsE4, planN36: tapPlanN36 },
    note: 'Boots settled on the doorstep in the golden evening, his plan rolled up in his boot, the KEEP OUT sign gone, and the carriage’s lamps a speck far down the road. Tap Boots: he gets up, unrolls the plan from Part Two over his head, and with the pencil in his tail he draws a little house on it, scritch, and ticks it. Then he looks at the last picture, the crown, and down the road at the coach… not yet, and he rolls it up again. Tap the coach or the windmill too. Beside it, why the sky is red at sunset: the light comes a long way through the air, and only the red gets through.' }
];
PAGES.forEach((p, i) => p.n = i);
