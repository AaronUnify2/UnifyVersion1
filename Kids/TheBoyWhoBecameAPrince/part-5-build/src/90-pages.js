/* =====================================================================
   THE PAGES OF PART FIVE
   kind:   cover | chapter | end (story pages have none)
   theme:  the border and paper (see THEMES)
   margin: what Boots is doing in the margin
   art:    the scene function for the big picture
   vig:    the second picture beside the words (600 × 500), never tapped
   robin:  where the little crowned robin is standing [x, y, size, facing left]
   taps:   what happens when something in the picture is tapped
   Pages without a scene yet show the picture note as a sketch.
   The pages follow the script in the Google Doc one for one.
   A story inside a story: the carriage at sunset (1, 2, 22, 23), the king's
   tale of long ago (3–21), and the old lord's house as night falls (24–27).
   ===================================================================== */

// A second picture still to be drawn: its title on its sheet, so the page
// can be laid out around it.
function vigSketch(title, seed) {
  return vigSheet(title, seed, 30) + note(300, 290, 'picture to come', 30, 'middle');
}

const PAGES = [
  { kind: 'cover', theme: 'royal', margin: 'away',
    note: 'The gold medallion with its crown: the carriage at sunset on the road to the old lord’s house, with a tapestry banner above it showing the three kings and their gifts.' },

  /* ---- the carriage at sunset ---- */
  // page 1
  { text: 'As the sun went down, the carriage rolled along the last stretch of road to the old lord’s house, and the king grew quiet. These lands were in such a muddle that their lord must be missing.', theme: 'autumn', margin: 'away', vig: () => vigSketch('All Close to the House', 501),
    note: 'The carriage in the low golden light, the king gazing out at stumps and muddy fields, and the old lord’s flag missing from its pole in the distance. Beside it, the map, with the three troubles on the road marked, all close to the old lord’s house.' },
  // page 2
  { text: '“Do you know how my family came to be kings?” he asked the prince.', theme: 'twilight', margin: 'away', vig: () => vigSketch('The Line of Kings', 502),
    note: 'Inside the carriage, the king turning to the prince, and the princess smiling because she has heard this story many times. Beside it, the line of kings, from the first king down to this one.' },

  /* ---- the first king (the tale, long ago) ---- */
  // page 3
  { text: '“Long, long ago, the first people here grew what food they could by the river. But every winter, the food ran out, and everyone went hungry.”', theme: 'river', margin: 'away', vig: () => vigSketch('The Land, Long Ago', 503),
    note: 'Drawn like an old tapestry: a few huts in wild land by the river, with people scratching at the soil with sticks in summer, and the same huts deep in snow, with empty pots, in winter. Beside it, the empty map, with only the river and the hills.' },
  // page 4
  { text: '“So the first king cut stone from the hills and built a great grain store, and every autumn he filled it to the roof, so there would be food all winter long.”', theme: 'harvest', margin: 'away', vig: () => vigSketch('Food for the Whole Year', 504),
    note: 'Tapestry people hauling stone blocks down from a little quarry in the hills, and carrying sacks into the big stone grain store by the river, with the first king, sleeves rolled up, carrying one too. Beside it, the year’s food, month by month: without a store, it runs out by midwinter; with one, it lasts until spring.' },
  // page 5
  { text: '“But the people in the hills had no store, and they were hungry too. So every winter, raiders came down from the hills to take the king’s grain.”', theme: 'harvest', margin: 'away', vig: () => vigSketch('Everyone Wants the Store', 505),
    note: 'Tapestry raiders creeping down the snowy hills with empty sacks, thin and hungry, more sneaky than scary, all eyeing the one full store by the river. Beside it, the map, with hungry huts in the hills all around, the one full store by the river, and an arrow from every hill pointing at it.' },

  /* ---- the second king ---- */
  // page 6
  { text: '“So the second king built great walls around the store, and the raiders bumped their noses on the stones.”', theme: 'engineer', margin: 'away', vig: () => vigSketch('A Wall, Cut in Half', 506),
    note: 'Tapestry walls rising in a ring around the grain store and the huts, built from stone carted down from the quarry in the hills (much bigger now), with the people safe inside and the raiders outside rubbing their noses. Tap a raider: he bonks his nose on the wall, wobbles, and rubs it. Beside it, the wall cut in half: a deep stone footing so nobody can dig underneath, thick walls too heavy to push over, and a walkway along the top where the guards keep watch.' },
  // page 7
  { text: '“But the raiders were still hungry. So the king made them a deal: ‘Work for the kingdom, and you will never go hungry again.’”', theme: 'engineer', margin: 'away', vig: () => vigSketch('A Fair Deal', 507),
    note: 'The second king at the open gate, sacks of grain on one side and a heap of spades, hammers and buckets on the other, and the raiders peering in, very surprised. Beside it, the market balance: a sack of grain in one pan, and a spade and a hammer in the other, perfectly even, just like the prince’s deal with the robbers in Part Four, page 6.' },
  // page 8
  { text: '“The raiders worked hard in the king’s quarry. Then one day, deep inside the hill, a pick struck something that glittered: silver!”', theme: 'engineer', margin: 'away', vig: () => vigSketch('Metal Under the Ground', 508),
    note: 'Tapestry raiders in the quarry with picks and barrows, one holding up a glittering lump of rock, and the others crowding round, amazed. Tap the rock face: a pick strikes, the rock cracks, and a shiny vein peeps out. Beside it, the hill cut in half: grass and soil on top, then layer upon layer of rock, and deep inside, a thin shiny vein of silver ore. Metal comes from under the ground.' },
  // page 9
  { text: '“The king’s smiths heated the ore in a roaring furnace until the silver melted and ran out of the rock. Then they stamped it into shiny coins.”', theme: 'engineer', margin: 'away', vig: () => vigSketch('From Rock to Coin', 509),
    note: 'Tapestry smiths at a glowing furnace, one pumping the bellows, silver trickling into little round moulds, and another bringing his hammer down on a stamp with the king’s face. Tap the furnace: the bellows puff, the ore glows red, the silver trickles into a mould, and clang! out pops a shiny coin. Beside it, from rock to coin in four steps: crush the ore, heat it in the furnace, pour the melted silver, and stamp the coin.' },
  // page 10
  { text: '“The king paid the raiders in silver coins, and anyone could bring a coin to the king’s store and swap it for grain.”', theme: 'market', margin: 'away', vig: () => vigSketch('What a Coin Is Worth', 510),
    note: 'Tapestry raiders mending roads, digging ditches and carting stones, each getting a shiny silver coin at the end of the day, and one of them at the store’s hatch, swapping his coin for a sack. Beside it, why a coin is worth something: a coin goes in at the hatch and a sack comes out, and the store behind is always full, so a coin can always buy something real.' },
  // page 11
  { text: '“Soon everyone was using coins. A coin is a favour saved for later: help someone today, and tomorrow you can spend it on bread, a tool, or someone else’s help.”', theme: 'market', margin: 'away', vig: () => vigSketch('A Favour Saved for Later', 511),
    note: 'A chain of little scenes: a woman mending a fence and getting a coin, then spending it on bread, and the baker spending it on a new spade. Beside it, a favour turning into a coin and back into a favour, like the boy’s silver coin in Part One, page 17.' },
  // page 12
  { text: '“The raiders settled on farms outside the walls. Those who helped the most were trusted with lands of their own to care for, and became the very first lords and ladies.”', theme: 'market', margin: 'away', vig: () => vigSketch('The Golden Chain Begins', 512),
    note: 'Tapestry farms spreading out around the walls, and a former raider, still in his furs, kneeling as the king hands him a little flag for his new lands. Beside it, the map, with farms and the first noble houses around the walls, each joined to the king by a thin golden chain: the golden chain beginning.' },
  // page 13
  { text: '“At last, there was no stone or silver left in the quarry, only a great big hole in the hills. Year after year, rain and springs filled it up, until it became the Great Lake.”', theme: 'river', margin: 'away', vig: () => vigSketch('A Hole Becomes a Lake', 513),
    note: 'Tapestry: the empty quarry, a huge hole with stepped stone sides, the last workers climbing out with their picks, and grey clouds gathering overhead. Tap the clouds: rain pours down, and the water creeps up the quarry’s steps. Beside it, the hole filling up over the years, in three pictures: an empty pit; half full, with rain falling and a spring bubbling up from the bottom; and brimming over into a lake, with ducks on the water, reeds round the edge, and the river flowing out of it, just as Boots finds it in Part Two.' },

  /* ---- the third king ---- */
  // page 14
  { text: '“The third king wanted to learn everything. So he built a great wooden ship, and sailed down the river and out to sea.”', theme: 'clear', margin: 'away', vig: () => vigSketch('How a Ship Sails', 514),
    note: 'A great wooden ship with billowing sails leaving the harbour at the mouth of the river, the young third king waving from the bow, and the people waving back from the shore. Tap the sails: they fill with wind and the ship surges forward. Beside it, how a sailing ship works: the sails catch the wind and push, the rudder at the back steers, and the heavy keel underneath stops it tipping over.' },
  // page 15
  { text: '“A ship needs its sails to go and its anchor to stop. But when the wind dropped, great rivers in the sea, called currents, carried the third king’s ship along.”', theme: 'clear', margin: 'away', vig: () => vigSketch('Go, Stop and Drift', 515),
    note: 'The ship on a calm, glassy sea, its sails hanging still, sailors dozing on deck, and fish and seaweed drifting the same way as the ship. Tap the sky: a seagull lands on the king’s crown and looks about. Tap the water: the king drops a little wooden float over the side, and it drifts along beside the ship, carried by the current. Beside it, how a ship moves, in three little pictures: sails up, and the wind pushes it along; anchor down, digging into the seabed, and it stays still; sails down, and the current carries it like a leaf on a river.' },
  // page 16
  { text: '“He sailed for many months, steering by the stars, to lands far, far away.”', theme: 'clear', margin: 'away', vig: () => vigSketch('The Whole Wide World', 516),
    note: 'The ship on a moonlit sea, rolling over big waves, with dolphins leaping alongside and the third king on deck, a compass in one hand, pointing up at the stars. Tap the ship: it bobs up and down on the waves. Tap the rope: the king drops a knotted rope over the side and counts the knots as they run out, which is how sailors measured a ship’s speed, and why it is still counted in knots. Beside it, the whole wide world as a map, with the little kingdom in one corner and a giant loop of current arrows across the ocean: the ship rides out on one side to far-off lands, and home again on the other. In the sky above the map, the North Star, which always stays in the same place, so sailors can find their way, and a compass, whose needle always points north.' },
  // page 17
  { text: '“In every land, he watched and listened, and learned how they did things there.”', theme: 'clear', margin: 'away', vig: () => vigSketch('What He Learned', 517),
    note: 'Three far-off lands in little scenes, each with its own hills, houses and clothes: the third king watching a great windmill turn, studying ditches dug across a hillside to catch the rain, and helping foresters plant a tree for every one they cut. Beside it, what he learned, in three little pictures: a windmill, ditches across a hillside, and a tree being planted.' },
  // page 18
  { text: '“Everywhere he went, he gathered books, and he sailed home with as many as his ship could carry. A book is knowledge saved for later.”', theme: 'clear', margin: 'away', vig: () => vigSketch('Inside the Ship', 518),
    note: 'The ship back home in the harbour, low in the water, with sailors passing crates of books down the gangplank, along with sacks of seeds for new crops and a few curious animals peering out of their crates, and people lining the shore to see. Tap the anchor: it drops with a big SPLOOSH, a startled fish leaps out of the way, and the ship stops. Beside it, the ship cut in half: hammocks where the sailors sleep, barrels of water and food, and crates of books packed low in the hold, where heavy cargo keeps a ship steady in the waves.' },
  // page 19
  { text: '“Back home, he built the tall tower, filled it with his books, and read every one.”', theme: 'tower', margin: 'away', vig: () => vigSketch('The Tower at the Centre', 519),
    note: 'The tower going up in the middle of the walls, beside the old grain store, and the third king at the top surrounded by piles of books. Beside it, the map, with the tower at its centre, and farms and noble houses now reaching all the way to the mountains.' },
  // page 20
  { text: '“He knew how to mend machines, grow crops and care for forests, and he knew everyone in the land. He became the wisest of all.”', theme: 'tower', margin: 'away', vig: () => vigSketch('What He Knew', 520),
    note: 'The third king fixing a mill, inspecting a wheat field, planting a tree and shaking hands with a crowd of people. Beside it, what the third king knew, in four little pictures: a cog, an ear of wheat, a tree and a circle of friends.' },
  // page 21
  { text: '“So people took their hardest questions to the wisest person they knew, and the hardest of all came up the golden chain to him.”', theme: 'tower', margin: 'away', vig: () => vigSketch('The Golden Chain', 521),
    note: 'A question passing up a line of people, from a farmer to a wise neighbour to a lord, and finally to the king in his tower, with the answer travelling back down. Beside it, the kingdom map linked together by golden chains: from every farm to a wise neighbour, from neighbours to the noble houses, and from every noble house to the king’s tower, with little questions travelling up the links and answers sliding back down.' },

  /* ---- back in the carriage at dusk ---- */
  // page 22
  { text: '“Food, coins and wisdom,” said the king. “That is what my family has given this kingdom ever since.”', theme: 'twilight', margin: 'away', vig: () => vigSketch('Three Gifts', 522),
    note: 'Back in the carriage, the king counting the three gifts on his fingers. Beside it, the three kings side by side, each with his gift: the grain store, the walls and a bag of coins, and the tower. Under each, what it keeps safe for later: food, favours and knowledge.' },
  // page 23
  { text: 'Then the king looked at the prince, and thought of the robbers, the windmill and the muddy field. And he thought of a certain cat, who had saved his grain stores from the rats.', theme: 'twilight', margin: 'away', vig: () => vigSketch('Just Like the Kings', 523),
    note: 'The king studying the prince, with thought bubbles above him showing the robbers keeping watch, the windmill spinning, the swales full of water, and a cat asleep on a grain sack. Beside it, the prince’s answers beside the kings’ gifts: the robbers at work beside the raiders at work, the coins flowing beside the first coins, and the swales beside the tower. In the corner, Boots on a grain store beside the first king’s store.' },

  /* ---- the old lord’s house as night falls ---- */
  // page 24
  { text: 'When at last they reached the old lord’s house, Boots was waiting on the doorstep.', theme: 'twilight', margin: 'sit', vig: () => vigSketch('Journey’s End', 524),
    note: 'The carriage pulling up at the manor house as night falls, Boots bowing on the lit steps, and the KEEP OUT sign still on the gate. Tap the sign: it flips over to show WELCOME, chalked on the back by Boots. Beside it, the map, with the carriage’s road meeting Boots’s trail of paw prints at the house.' },
  // page 25
  { text: '“Your Majesty,” said Boots, “a wicked ogre frightened the old lord away and stripped the mountain bare. I have dealt with him, and now the house stands empty.”', theme: 'hearth', margin: 'sit', vig: () => vigSketch('What the Ogre Did', 525),
    note: 'Boots telling the king plainly, the king listening gravely, and the prince and princess behind him. Tap Boots as he says “I have dealt with him”: he pats his round tummy and hiccups a tiny “squeak!” Beside it, what the ogre did, in three little pictures: took the old lord’s house, cut down the mountain, and sold the timber cheap.' },
  // page 26
  { text: '“If only the old lord had asked for help,” said the king. “Nobody is too grand to ask.”', theme: 'hearth', margin: 'sit', vig: () => vigSketch('The Chain Mended', 526),
    note: 'The king looking up at the old lord’s crooked portrait, the prince nodding beside him. Keep this page gentle. Tap the portrait: Boots hops up and nudges it straight. Beside it, the golden chains across the kingdom map, with the old lord’s broken link mended, so the chain runs unbroken again from every farm to the king’s tower.' },
  // page 27
  { text: '“These lands need a wise lord,” said the king to the prince. “This house is yours, and the mountain with it.”', theme: 'hearth', margin: 'sit', vig: () => vigSketch('More Than He Dreamed', 527),
    note: 'The king handing the prince a big iron key, the princess clapping, Boots purring and the prince astonished. Tap Boots: he purrs so loudly that the big iron key rattles in the king’s hand. Beside it, the dream farm from Part Two, page 2, with its sign of 100, next to the real house: far more than he ever dreamed of.' },

  { kind: 'end', theme: 'twilight', margin: 'sit',
    note: 'The old lord’s house at night, one window lit, and the bare mountain under the moon.' }
];
