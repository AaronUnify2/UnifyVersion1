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
    note: 'The gold medallion with its crown: the green mountain, thick with tall trees, at a summer sunset, with the prince and the princess among the wildflowers at the top and Boots pretending very hard not to look.' },

  // page 1
  { text: 'And whenever the people of the northern lands had a hard question, they knew just who to ask.', theme: 'tower', margin: 'sitBoots', art: p7Page1, vig: p7Vig1, robin: [315, 446, .7, true],
    taps: { queue71: tapQueue71, toot71: tapToot71, cow71: tapCow71 },
    note: 'Farmers, woodcutters and the two robbers queuing happily at the manor door, the prince answering at a big table, and a royal messenger bringing an even harder question from the king. Beside it, the golden chain again, with the prince now one of its links.' },

  { kind: 'chapter', title: 'Years Later', theme: 'forest', margin: 'walk', art: p7YearsLater, robin: [880, 754, .9, false],
    taps: { rumbleYL: tapRumbleYL },
    note: 'Years later: the mountain thick with tall young trees, a woodcutter planting a sapling beside a fresh stump, and the manor house below with smoke curling from its chimney.' },

  // page 2
  { text: 'Year after year, the trees grew taller, and the woodcutters cut only what they needed, planting a new tree for every one.', theme: 'forest', margin: 'sit', art: p7Page2, vig: p7Vig2, robin: [820, 668, .8, false],
    taps: { rings72: tapRings72, stamp72: tapStamp72, chop72: tapChop72 },
    note: 'The mountainside thick with young forest, a woodcutter felling one tall tree while another plants a sapling beside the stump. Beside it, the life of a tree as a circle: seed, sapling, tall tree, cut for timber, and a new seed planted in its place.' },
  // page 3: a long sentence, set a little smaller (big) so the second picture still fits sideways
  { text: 'One summer evening, among the wildflowers at the top of the mountain, the prince asked the princess to marry him, and she said yes before he had even finished asking.', big: 0.92, theme: 'ever', margin: 'peek', art: p7Page3, vig: p7Vig3, robin: [150, 590, .9, false],
    taps: { ask73: tapAsk73, yes73: tapYes73, sneeze73: tapSneeze73 },
    note: 'The prince and princess at sunset on the summit, the whole valley green below them, and Boots pretending very hard not to look. Beside it, the view from the top of the mountain, with everything they mended labelled: the farmer’s field, the windmill, the robbers’ farm and the old lord’s house.' },
  // page 4
  { text: 'By the time the mountain was covered in tall trees again, the prince and the princess were married.', theme: 'ever', margin: 'stand', art: p7Page4, vig: p7Vig4, robin: [628, 366, .9, true],
    taps: { cheer74: tapCheer74, stick74: tapStick74, rings74: tapRings74 },
    note: 'A wedding on the green mountainside, with the king and queen, the brothers and their old father, the farmer, the woodcutters and the robbers in their best clothes, and Boots carrying the rings. Beside it, the mountain at the start of Part Four and the mountain now, side by side.' },
  // page 5
  { text: 'And before long, there were little princes and princesses running all over the house.', theme: 'spring', margin: 'prints', art: p7Page5, vig: p7Vig5, robin: [640, 612, .8, true],
    taps: { ride75: tapRide75, gobble75: tapGobble75, chase75: tapChase75 },
    note: 'Three small children tumbling through the house and garden, one riding a turkey and one chasing Boots. Beside it, the family tree: the old farmer and his three sons, the king and queen, and the prince and princess with their three children.' },
  // page 6
  { text: 'Every evening, the prince read to his children and told them all sorts of stories, while Boots slept nearby.', theme: 'hearth', margin: 'curl', art: p7Page6, vig: p7Vig6, robin: [1128, 229, .9, true],
    taps: { fire76: tapFire76, candle76: tapCandle76, book76: tapBook76, dream76: tapDream76 },
    note: 'A cosy room by the fire, the children snuggled around the prince with a big book, and Boots asleep on his velvet cushion (Part Two, page 30). Beside it, the prince’s bookshelf, from his very first book from the merchant’s wagon to the stories he reads now.' },
  // page 7
  { text: 'One night, the littlest princess tiptoed over to Boots and whispered a question in his ear. Boots opened one eye, and smiled.', theme: 'hearth', margin: 'smug', art: p7Page7, vig: p7Vig7, robin: [716, 432, .9, true],
    taps: { psst77: tapPsst77 },
    note: 'The littlest princess on tiptoe beside the sleeping cat, Boots’s one green eye open and a tiny smile on his face, and the prince watching from his chair with a knowing look. Beside it, the golden chain one last time, with its very smallest link: a child asking a cat.' },
  // page 8
  { text: 'And that is the story of how a boy became a prince.', theme: 'winter', margin: 'curl', art: p7Page8, vig: p7Vig8, robin: [348, 690, 1.3, false],
    taps: { glow78: tapGlow78, chimney78: tapChimney78, flake78: tapFlake78 },
    note: 'Pulling back from the warm window to the house at the foot of the green mountain on a snowy night, smoke curling from the chimney, mirroring Part One, page 1. Beside it, the whole journey on one map: the farm, the forest, the river, the grain store, the palace, the bridge, and the mountain, covered in trees.' },

  // the end: the book's last picture, after the Doc's closing line
  { kind: 'end', text: 'And they all lived happily ever after. The End.', theme: 'ever', margin: 'read', art: p7End, vig: p7VigE, robin: [590, 530, .8, false],
    taps: { flipE: tapFlipE, beesE: tapBeesE, planE: tapPlanE },
    note: 'A summer afternoon under a big, shady tree in the manor garden, grown from a sapling the prince and princess planted there. The prince, the princess, their three children and Boots are all reading: each child has a book of their own, the littlest sits on the princess’s lap with a book upside down, and Boots is up on a low branch, reading over a shoulder. Beside it, the whole story as seven books on a shelf, one for each part.' }
];
PAGES.forEach((p, i) => p.n = i);
