/* =====================================================================
   THE PAGES OF PART FOUR
   kind:   cover | chapter | end (story pages have none)
   theme:  the border and paper (see THEMES)
   margin: what Boots is doing in the margin ('away' until page 19)
   art:    the scene function for the big picture
   vig:    the second picture beside the words (600 × 500), never tapped
   robin:  where the little crowned robin is standing [x, y, size, facing left]
   taps:   what happens when something in the picture is tapped
   shout:  a word in the sentence set large, in red
   Pages without a scene yet show the picture note as a sketch.
   The pages follow the script in the Google Doc one for one. Aaron changed
   some sentences on 15 December 2026 (pages 5, 10, 11, 12, 14 and 15); the
   Doc has the final words.
   One day, told twice: the turnip farm in the morning (1–7; page 7 looks
   ahead to that night), the windmill at midday (8–12), the muddy field in
   the afternoon, with a shower of rain (13–18), and, that same afternoon,
   Boots at the ogre's house (19–31).
   ===================================================================== */

THEMES.manor = { paper: '#eeddbf', back: '#211526', orn: 'hearth', boss: 'candle' };

// A second picture still to be drawn: its title on its sheet, so the page
// can be laid out around it.
function vigSketch(title, seed) {
  return vigSheet(title, seed, 30) + note(300, 290, 'picture to come', 30, 'middle');
}

const PAGES = [
  { kind: 'cover', theme: 'royal', margin: 'rCover', art: p4Cover, robin: [884, 252, 1.4, false],
    taps: { windowC4: tapWindowC4, coachC4: tapCoachC4, dashC4: tapDashC4, hatC4: tapHatC4 },
    note: 'The gold medallion with its crown: the carriage on the north road, Boots racing far ahead, and the old house small at the foot of the bare mountain, one window lit with the shape of a wide hat in it.' },
  { kind: 'chapter', title: 'Autumn', theme: 'autumn', margin: 'rAu', art: p4Autumn, robin: [914, 543, 1, true],
    taps: { geese4: tapGeese4, cartA4: tapCartA4, leavesA4: tapLeavesA4 },
    note: 'The north road in late autumn: falling leaves, geese flying south, and a log cart creaking down from the bare mountain.' },

  /* ---- the turnip farm: morning ---- */
  // page 1
  { text: 'The golden carriage rolled on into the northern lands, with Boots racing far ahead.', theme: 'autumn', margin: 'r1', art: p4Page1, vig: p4Vig1, robin: [154, 448, .9, false],
    taps: { roll41: tapRoll41, far41: tapFar41, plank41: tapPlank41, fire41: tapFire41 },
    note: 'Morning. The carriage big and near, just past the bridge, the king, the princess and the prince at its windows, a campfire still smoking on the verge, and the road curling away round the foot of the bare mountain to a tiny Boots.' },
  // page 2
  { text: 'Soon they came to a little farm, where a very tired farmer had just caught two robbers in his turnip patch. “Every night,” he yawned, “somebody steals my turnips!”', theme: 'farm', margin: 'r2', art: p4Page2, vig: dv4Tracks, robin: [1128, 516, .9, true],
    taps: { drop42: tapDrop42, yawn42: tapYawn42, swing42: tapSwing42, whoa42: tapWhoa42 },
    note: 'The two bareheaded robbers frozen mid-tiptoe, their arms full of turnips; the farmer yawning behind them in his nightcap, his lantern still lit; and the carriage pulling up beyond the hedge.' },
  // page 3
  { text: '“We only steal because we’re hungry,” grumbled the robbers. “Hungry or not,” said the king, “stealing is against the law. You must put it right.”', theme: 'farm', margin: 'r3', art: p4Page4, vig: p4Vig4, robin: [1112, 626, .95, true],
    taps: { rumbleA44: tapRumbleA44, rumbleB44: tapRumbleB44, kick44: tapKick44 },
    note: 'The robbers sitting back to back on an upturned basket, sulking, tummies rumbling; behind them, cut off by the top of the picture, a royal robe and the hem of a crimson cape.' },
  // page 4 (stand-in picture, from old page 5)
  { text: 'The robbers had once tipped the prince into the mud. “I forgive you for the mud,” he told them. “But only the farmer can forgive you for the turnips.”', theme: 'royal', margin: 'r4', art: p4Page5, vig: () => vigSketch('Who Can Forgive It?', 4104), robin: [283, 49, .9, true],
    taps: { jaw45: tapJaw45, cape45: tapCape45, splat45: tapSplat45 },
    note: 'Looking up, as the robbers see it: the prince and the king standing tall against the sky, the robbers clutching their bare heads, and a round picture of the splash at the bridge.' },
  // page 5 (stand-in picture, from old page 3)
  { text: 'So the robbers dug and weeded all morning, to pay for every turnip they had taken. “We’re sorry,” they said. The farmer thought about it, and he forgave them.', theme: 'farm', margin: 'r5', art: p4Page3, vig: () => vigSketch('Putting It Right', 4105), robin: [642, 392, .9, true],
    taps: { lid43: tapLid43, snore43: tapSnore43, listen43: tapListen43, rumble43: tapRumble43 },
    note: 'Close on the farmer, propping one eyelid open with a finger, his dog snoring on his feet, and the king listening from the carriage step.' },
  // page 6
  { text: '“There are lots more robbers in these hills,” they warned. “Then you need guards,” said the prince, “and who knows robbers better?” So the farmer hired them, and the king gave his blessing.', theme: 'farm', margin: 'r6', art: p4Page6, vig: p4Vig6, robin: [73, 264, .7, false],
    taps: { pump46: tapPump46, deal46: tapDeal46, supper46: tapSupper46 },
    note: 'The prince in the very middle, the farmer on one side and the robbers on the other, shaking hands across him.' },
  // page 7
  { text: 'That night, more robbers came creeping. But when they saw who was on guard, they tiptoed home again, and the farmer slept like a log.', theme: 'twilight', margin: 'r7', art: p4Page7, vig: dv4Night7, robin: [1030, 488, .9, true],
    taps: { snore47: tapSnore47, munch47: tapMunch47, fox47: tapFox47 },
    note: 'That night, the cottage wall cut away: the farmer snoring in bed, the robbers outside keeping watch by lantern light and munching their supper, and the fox slinking away from the henhouse.' },

  /* ---- the windmill: midday ---- */
  // page 8
  { text: 'Further on, they found a windmill whose sails were turning, but whose great saw stood still.', theme: 'engineer', margin: 'r8', art: p4Page8, vig: p4Vig8, robin: [944, 512, .9, true],
    taps: { gust48: tapGust48, clunk48: tapClunk48, scratch48: tapScratch48, follow48: tapFollow48 },
    note: 'From low down: a tall wooden windmill on the lower slopes, its sails whirling, logs piled all round it, the woodcutters’ tents beside it, and a small crowd scratching their heads at the silent saw. Tap the saw: one sad “clunk”. Tap the woodcutters: they scratch their heads, “hmm…?”. Tap the sails: “whoooosh!”, the two men in front duck out of the way, and the tower’s wall turns see-through, so you can follow the turning and find where it stops. Each tap on the tower goes one step further: the shaft, “rumble”, and the big wheel, “trundle”, each get a green tick; then the cog, “clunk…”: its teeth are broken, and it gets a red ring and a question mark, “here!”, and the saw only shivers. Then the wall closes again, with the cog still broken. Beside it, how a windmill saws, in four steps: the wind turns the sails, the sails turn the shaft, the cogs pass it on, and the saw spins.' },
  // page 9
  { text: '“The cogs are broken,” said the woodcutters, “and we haven’t a single coin to mend them. Our foreman sells all our wood for next to nothing.”', theme: 'engineer', margin: 'r9', art: p4Page9, vig: p4Vig10, robin: [600, 198, 1.1, true],
    taps: { tooth49: tapTooth49, moth49: tapMoth49, purse49: tapPurse49 },
    note: 'Two woodcutters holding up a cog as big as a cartwheel, its teeth snapped off, their pockets hanging inside out.' },
  // page 10 (stand-in picture, from old page 11)
  { text: '“Never sell a tree for less than it’s worth,” said the prince. Then he took a block of hard wood and carved a brand-new cog. Chip, chip, chip, one tooth at a time.', theme: 'autumn', margin: 'r10', art: p4Page11, vig: () => vigSketch('What Makes a Good Tooth', 4110), robin: [806, 223, .9, true],
    taps: { shake411: tapShake411, nod411: tapNod411, mill411: tapMill411 },
    note: 'Close on two hands about to meet, the prince’s and the biggest woodcutter’s, with the others peering between them.' },
  // page 11
  { text: 'Click! In it went, and the great saw sang again. And soon there were coins in the woodcutters’ pockets.', theme: 'engineer', margin: 'r11', art: p4Page12, vig: p4Vig12, robin: [632, 100, 1, false],
    taps: { fit412: tapFit412, saw412: tapSaw412, cheer412: tapCheer412, proud412: tapProud412 },
    note: 'Inside the mill, from the same angle as Part One, page 28: the prince on a crate fitting a freshly carved cog, the saw spinning, the woodcutters cheering, each holding up a silver coin once the saw is cutting, the king impressed and the princess smiling.' },

  /* ---- the muddy field: a rainy afternoon ---- */
  // page 12
  { text: 'That afternoon, they came to a farmer in a field of nothing but mud. “Every time it rains,” he said, “the water rushes down the mountain and washes all my seeds away.”', theme: 'autumn', margin: 'r12', art: pMudN12, vig: vMudN12, robin: ROBIN_N12,
    taps: { rainN12: tapRainN12, swimN12: tapSwimN12, washN12: tapWashN12 },
    note: 'The farmer, up close, holding his empty seed sack upside down in a field of mud, with the bare mountain and its dry channels behind him and the prince and the king listening. Tap, and the cloud bursts: the water comes down the channels and takes the seeds, the scarecrow and the fence, and very nearly the farmer’s trousers, before it all drains away. The puddle at the front has four toes, which nobody mentions; tap it and a frog swims a length. Beside it, the same little field before and after the rain, and a tap washes the seeds away.' },
  // page 13
  { text: 'The prince remembered his books. “Dig long ditches across the hill, as level as a tabletop. They’re called swales.”', theme: 'autumn', margin: 'r13', art: pLineN13, vig: vLevelN13, robin: ROBIN_N13,
    taps: TAPS_N13,
    note: 'The prince, with a picture from his book in a bubble over his head, scratching a line across the muddy field with his stick while the king and the farmer’s family watch. Each tap scratches one more stretch, until the line goes right across; then a turnip is put down on it, and it does not roll, because the line is level. Tap the boy’s own turnip and it gets away from him down the hill. Beside it, two ditches with water in them: in the tilted one it all runs to one end, and in the level one it lies still and even; a tap pours it again.' },
  // page 13b
  { text: 'So everybody dug. The farmer dug, and the children dug, and even the king took off his crown and dug.', theme: 'autumn', margin: 'r13b', art: pDigN13b, vig: p4Vig15, robin: ROBIN_N13b,
    taps: { digN13b: tapDigN13b },
    note: 'Everybody in a row along the line with a spade: the farmer, his boy and girl, the king in striped socks with his robe hitched up, the prince, and the farmer’s wife. Each tap digs one more stretch of the ditch. The boy gets a lump of earth on his head; the king digs so well that he goes right out of sight, while his crown shuffles off by itself, with a worm under it; and at last the ditch is all the way across and everybody cheers. The next tap fills it in again. Beside it, a swale cut in half, with the ditch, the bank and the level line.' },
  // page 14
  { text: 'When the next rain came, the swales caught the water, and it soaked slowly into the ground instead of washing the field away.', theme: 'river', margin: 'r14', art: p4Page16, vig: p4Vig16, robin: [1136, 470, 1, true],
    taps: { pour416: tapPour416, ribbon416: tapRibbon416, jig416: tapJig416, palm416: tapPalm416 },
    note: 'From high up, in the rain: the swales lying across the hill like long silver ribbons, and the farmer’s family dancing.' },
  // page 15
  { text: 'Along the banks they planted bushes, so the roots would hold the soil. “This young man,” said the king to the princess, “is very wise indeed.” And the princess quite agreed.', theme: 'clear', margin: 'r15', art: p4Page17, vig: dv4UnderBank, robin: [850, 232, 1.05, true],
    taps: { bush417: tapBush417, nod417: tapNod417, peek417: tapPeek417 },
    note: 'After the rain, everything shining: the family planting bushes along the banks, the king nodding in the carriage, and the princess looking at the prince, not at the field.' },

  /* ---- the ogre’s house: that same afternoon ---- */
  // page 16
  { text: 'Meanwhile, Boots had reached a grand old house at the foot of the mountain, where the foreman of the woodcutters now lived.', theme: 'autumn', margin: 'h16', art: p4Page19, vig: dv4CrowFlies, robin: [466, 452, 1, false],
    taps: { sign419: tapSign419, peer419: tapPeer419, log419: tapLog419, boots419: tapBoots419 },
    note: 'A handsome old manor half buried in logs, its garden trampled, its flagpole empty and a crooked KEEP OUT sign on the gate; Boots on the path, tail high; and through a window, muddy boots on a polished table and a crooked portrait.' },
  // page 17
  { text: 'The hall was full of muddy footprints, each one as big as a bathtub. “Somebody,” said Boots, “should wipe his feet.”', theme: 'manor', margin: 'h17', art: pHall4, vig: vHall4, robin: ROBIN_Hall4,
    taps: TAPS_Hall4,
    note: NOTE_Hall4 },
  // page 18
  { text: 'Boots marched straight in, and there sat the foreman, counting his coins: the very same sneaky seller from the market!', theme: 'manor', margin: 'h18', art: p4Page20, vig: dv4CoinRing, robin: [1000, 208, 1, true],
    taps: { clink420: tapClink420, twirl420: tapTwirl420, candle420: tapCandle420, ears420: tapEars420 },
    note: 'The long room, seen over Boots’s shoulder: the sneaky seller at the far end of a long table behind walls of coins, one candle lit, and rain at the window.' },
  // page 19
  { text: 'But when he stood up, he grew, and grew, and grew… for the foreman was really an ogre!', theme: 'manor', margin: 'h19', art: p4Page21, vig: dv4LookBigger, cls: 'pre421', onShow: start421, robin: [1076, 332, 1, true],
    taps: { roar421: tapRoar421, feet421: tapFeet421, beam421: tapBeam421, jump421: tapJump421, huh421: tapHuh421 },
    note: 'From Boots’s height, looking up: the foreman swollen into a huge, lumpy ogre, his coat bursting at the seams and his hat perched on top like a thimble; Boots looking up, unimpressed.' },
  // page 20
  { text: 'So that was who ate the plates! That was who left the footprint! And that rumble in the night was never thunder at all.', theme: 'manor', margin: 'h20', art: pClue4, vig: vClue4, robin: ROBIN_Clue4,
    taps: TAPS_Clue4,
    note: NOTE_Clue4 },
  // page 21
  { text: '“Where is the lord of this house?” asked Boots. The ogre laughed. “He was clever, but he wasn’t strong. One roar, and away he ran!”', theme: 'manor', margin: 'h21', art: p4Page22, vig: dv4CleverBalance, robin: [1040, 100, 1, true],
    taps: { frame422: tapFrame422, ran422: tapRan422, roar422: tapRoar422, ask422: tapAsk422 },
    note: 'The ogre roaring at the old lord’s crooked portrait, and in a round picture the old lord hurrying off down the road, clutching his books.' },
  // page 22
  { text: '“And he was far too embarrassed to ask the king for help,” chuckled the ogre.', theme: 'manor', margin: 'h22', art: p4Page23, vig: dv4Letter, robin: [1000, 78, 1, true],
    taps: { duck423: tapDuck423, flat423: tapFlat423, heh423: tapHeh423 },
    note: 'Boots, ears going back; and, big in a round picture, the old lord behind a haystack, red to the ears, with the king’s palace small and far away.' },
  // page 23
  { text: '“Don’t you ask the king for help either?” asked Boots. “Me? I know best!” boomed the ogre.', theme: 'manor', margin: 'h23', art: p4Page24, vig: dv4BrokenStep, robin: [1060, 333, 1, true],
    taps: { books424: tapBooks424, toes424: tapToes424, best424: tapBest424, read424: tapRead424 },
    note: 'From floor level: the soles of the ogre’s enormous feet, up on a stack of unopened books with an unsent letter on top, and Boots beside the stack, reading the spines.' },
  // page 24 (stand-in picture, from old page 29)
  { text: 'The ogre was hungry, so he ate a chair. Then he ate all the other chairs. “Where will you sit now?” asked Boots. The ogre hadn’t thought of that.', theme: 'manor', margin: 'h24', art: p4Page26, vig: () => vigSketch('What Is It Made From?', 4124), robin: [1160, 570, 1, true],
    taps: { shrug426: tapShrug426, roll426: tapRoll426, wait426: tapWait426 },
    note: 'The ogre shrugging among his heaps of coins, with the bare mountain and the muddy fields framed in the window behind him.' },
  // page 25
  { text: 'The clock had stopped, so the ogre thumped it. BOING! Now it was worse. So Boots looked inside, and moved one little cog. Tick, tock.', theme: 'manor', margin: 'h25', art: pClock4, vig: vClock4, robin: ROBIN_Clock4,
    taps: TAPS_Clock4,
    note: NOTE_Clock4 },
  // page 26
  { text: '“I had my woodcutters cut down every tree in the woodlot, and plant none. And when those were gone, I sent them up the mountain!”', theme: 'manor', margin: 'h26', art: p4Page25, vig: () => vigSketch('Plant It Now', 4126), robin: [402, 577, 1, true],
    taps: { chop425: tapChop425, proud425: tapProud425, sill425: tapSill425 },
    note: 'Over the ogre’s shoulder, out of the big window: the woodlot, nothing but stumps, and the axes working their way up the mountain.' },
  // page 27
  { text: '“And when all the trees are gone?” asked Boots. The ogre just shrugged.', theme: 'manor', margin: 'h27', art: p4Page26, vig: dv4SoilSlow, robin: [1160, 570, 1, true],
    taps: { shrug426: tapShrug426, roll426: tapRoll426, wait426: tapWait426 },
    note: 'The ogre shrugging among his heaps of coins, with the bare mountain and the muddy fields framed in the window behind him.' },
  // page 28
  { text: 'Boots decided it was time to deal with this ogre. “I hear you can turn into anything you like,” he said. “Is that really true?”', theme: 'manor', margin: 'h28', art: p4Page27, vig: p4Vig27, robin: [1130, 206, 1, true],
    taps: { puff427: tapPuff427, polite427: tapPolite427, tip427: tapTip427 },
    note: 'Boots sitting politely, his tail curled round his boots, and the enormous ogre puffing out his chest.' },
  // page 29 (stand-in picture, from old page 30)
  { text: 'POOF! The ogre was a teapot. POOF! He was a giraffe. “Not bad,” said Boots. “But a lion would be much too hard for you.”', theme: 'manor', margin: 'h29', art: p4Page27, vig: () => vigSketch('How Tall Is a Giraffe?', 4129), robin: [1130, 206, 1, true],
    taps: { puff427: tapPuff427, polite427: tapPolite427, tip427: tapTip427 },
    note: 'Boots sitting politely, his tail curled round his boots, and the enormous ogre puffing out his chest.' },
  // page 30
  { text: 'ROAR! In a puff of smoke, the ogre became an enormous lion, and Boots shot straight up the curtains.', shout: 'ROAR!', theme: 'manor', margin: 'h30', art: p4Page28, vig: p4Vig28, cls: 'pre428', onShow: start428, robin: [1130, 206, 1, true],
    taps: { roar428: tapRoar428, sway428: tapSway428, smoke428: tapSmoke428, coat428: tapCoat428 },
    note: 'A huge lion with a thin moustache in the middle of the room, the ogre’s coat and tiny hat on the floor, and Boots clinging to the curtain rail with his fur on end.' },
  // page 31
  { text: '“Very good,” said Boots, climbing down, “but I bet you can’t turn into something tiny, like a mouse.”', theme: 'manor', margin: 'h31', art: p4Page29, vig: p4Vig29, robin: [440, 50, 1, true],
    taps: { offended429: tapOffended429, claws429: tapClaws429, sway429: tapSway429 },
    note: 'Boots strolling down the curtain with his eyes half closed, as if he doesn’t care at all, and the lion looking offended.' },
  // page 32
  { text: 'POOF! There stood a mouse as big as a cow. “Smaller,” said Boots. POOF! A mouse as big as a pumpkin. “Smaller,” yawned Boots.', theme: 'manor', margin: 'h32', art: pSmaller4, vig: vSmaller4, robin: ROBIN_Smaller4,
    taps: TAPS_Smaller4,
    note: NOTE_Smaller4 },
  // page 33
  { text: '“Easy!” squeaked the ogre, and there on the floor sat a tiny mouse…', theme: 'manor', margin: 'h33', art: p4Page30, vig: dv4RoarSqueak, cls: 'pre430', onShow: start430, robin: [1110, 394, 1, true],
    taps: { bow430: tapBow430, eyes430: tapEyes430, twitch430: tapTwitch430 },
    note: 'A little grey mouse with a thin moustache in the middle of a great empty floor, very pleased with itself, and Boots’s eyes going wide.' },
  // page 34
  { text: '…and GULP! That was the end of the ogre.', shout: 'GULP!', theme: 'manor', margin: 'h34', art: p4Page31, vig: dv4CatTongue, robin: [1120, 206, 1, true],
    taps: { lick431: tapLick431, hat431: tapHat431, dust431: tapDust431 },
    note: 'The long room again, empty and golden: Boots sitting on the ogre’s coat and hat, licking his paw.' },
  { kind: 'end', theme: 'twilight', margin: 'hEnd', art: p4EndScene, vig: dv4RedSky, robin: [691, 448, .9, false],
    taps: { coachE4: tapCoachE4, sailsE4: tapSailsE4, purrE4: tapPurrE4 },
    note: 'Boots settled on the doorstep in the golden evening, the KEEP OUT sign gone, and the carriage’s lamps a speck far down the road.' }
];
PAGES.forEach((p, i) => p.n = i);
