# The Boy Who Became a Prince — Part Five: the plan

**The Tale of the Three Kings.** Built from the script in the Google Doc as it
stood on 15 December 2026: 27 pages, plus a cover and an end page.

**Status:** being drawn, in the tapestry, with all the shorter words
(Aaron's answers of 15 December 2026 are at the end). Drawn so far:
every page: the cover, pages 1 to 27 and the end page, with their taps
and second pictures. The last four were drawn at the same time: pages 26
and 27 here, and the cover and the end page by two helpers (fresh Claude
sessions, each in its own copy), whose work was then checked and merged
here. Next: Aaron's review of the whole part. The margin Boots is still
the stand-in paw prints (sitting, from page 24).

**Who is building it:** the Claude session that built Part One. Aaron asked
for it because Part Five is mostly new pictures and second pictures.

The Google Doc wins wherever it and this plan differ. Read this plan beside
`part-4-plan.md`, because Part Five finishes the day that Part Four starts,
and it borrows Part Four's house, carriage, balance, map and windmill.

---

## The plan in short

Part Five is a story inside a story. The king tells his tale in the carriage
at sunset (pages 1, 2, 22 and 23). The tale itself happens long ago (pages
3 to 21). Then everyone meets Boots at the house as night falls (pages 24 to
27).

Six choices shape the pictures:

1. **Two looks, so children always know when they are.**
   - The carriage and the house are drawn like the rest of the book.
   - The king's tale is drawn as an old tapestry: woven linen, a few old
     dyes, flat figures in profile and a stitched border.
   - The Doc offers "an old tapestry or a faded painting". I recommend the
     tapestry. Aaron wants to see page 4 both ways before choosing.
2. **The border tells you which king it is.**
   - The tapestry's border changes as the tale moves on:
     - river reeds before any king (page 3);
     - wheat sheaves for the first king (4 and 5);
     - stones, then coins, for the second (6 to 13);
     - waves, then books, for the third (14 to 20), and a golden chain on
       page 21.
   - A small sun in the border's corner sinks a little on each page, because
     the king is still talking in the carriage at sunset **(extra)**.
3. **One map, growing.**
   - The kingdom map beside pages 3, 5, 12, 19, 21 and 26 is one drawing in
     stages. It is seen from above, laid out like Part Two's map: the river,
     the southern hills, the round city and the lake.
   - On each page, the new part is in colour and everything already there
     is in faded brown ink. So the still picture says what changed.
4. **The second pictures carry the lessons.**
   - Part Five teaches more than any part so far: food stores, walls, metal,
     money, lakes, ships, currents and the stars.
   - Every second picture makes its point standing still, with nothing to
     tap, and is readable at about 223 px wide (a sideways iPad).
   - Diagrams of the same kind share one look: the maps, the
     cut-in-half pictures, the step strips and the side-by-sides.
5. **The three kings can be told apart anywhere.** Each has his own colour,
   beard, crown and thing to hold. They look the same in the tapestry, in
   page 2's line of kings and in page 22's line-up.
6. **Quiet olden days, Boots's gags at the house.**
   - The Doc gives the tale gentle taps: a nose bonk, a furnace, the rain,
     the sails, a seagull, an anchor.
   - The four gags are Boots's, on pages 24 to 27. Following Aaron's answer
     for Part Four, every gag ends back where it started.

---

## When and where

| Pages | Where | Light | Who |
| --- | --- | --- | --- |
| 1 | The north road, close to the house | Low gold sun | The carriage: the king, the princess, the prince and the coachman |
| 2 | Inside the carriage | Warm sunset through the window | The king, the princess, the prince |
| 3–21 | The kingdom, long, long ago (the tapestry) | Woven, with no time of day; the border's little sun sinks **(extra)** | The three kings, the first people, the raiders, smiths, sailors |
| 22–23 | Inside the carriage | Dusk: the sun just down | The king, the princess, the prince |
| 24 | At the manor gate | Night falling, with lit steps | Everyone, and Boots on the doorstep |
| 25–27 | Inside the manor, in Part Four's long room | Candlelight and lamps | Everyone, and the old lord's crooked portrait |

**It is the same day as Part Four.** Part Four ends with Boots on the doorstep
in the golden evening and the carriage's lamps far down the road. So Part
Five's page 1 is that carriage, a little later, and page 24 is the two
meeting.

**Boots is at the house the whole time.** While the king tells his tale, the
margin Boots is at the house getting ready (Aaron's answer):
- dozing on the doorstep;
- finding a stub of chalk;
- chalking WELCOME on the back of the KEEP OUT sign;
- waiting, neat and proud, for page 24, where tapping the sign flips it over.

Each margin pose is different from the one before, as Aaron asked in Part
One.

---

## What Part Five borrows from Part Four

Part Four was built on its own branch and is now on `main`. These pieces are
drawn there, and Part Five must use the very same drawings:

| Part Five page | What it needs | Part Four's function | Part Four's state today |
| --- | --- | --- | --- |
| 1, 24 | The flat map of the north, with the troubles and the paw prints | `northMap` | In use on pages 1 and 24 |
| 1 | The carriage on the north road, the old lord's house, the bare mountain, the evening sky | `northCoach`, `manorHouse`, `bareMountain`, `eveningSky4` | In use on page 1 |
| 2, 22, 23 | Inside the carriage | `coachInside4`, `velvetSeat4`, `coachWindow4`, `longHair4`, `princeCapeSeated4`, `fineLines` | In use on pages 2, 22 and 23 |
| 7 | The market balance | `p4Balance` (from Part One's `vigP9`) | Not yet (its page 6) |
| 17 | The windmill and the ditches | `windmillMill`, `p4SwaleCut`, `p4Field` | The windmill is on a cast sheet |
| 23 | The three troubles, and the prince looking out | No `p4Troubles` exists. The thought cloud draws them as Part Four's page 18 second picture does, with `ROBBER_TALL_BARE`, `ROBBER_SHORT_BARE` and `windmillMill`; the prince's turned head is `princeTurned4` | In use on page 23 |
| 24–27 | The manor, its gate and KEEP OUT sign, and the long room | `manorHouse`, `manorGate`, `keepOutSign`, `longRoom` | In use on pages 24 and 25 |
| 24 | The carriage pulling up at night | `northCoach`, `bareMountain` | In use on page 24 |
| 25 | The ogre's coat and hat in the corner, the princess's hair | `ogreClothes4`, `sellerHatOnly`, `longHair4` | In use on page 25 |
| 25 | The ogre, the old lord running away, the bare mountain and the cheap sign | `ogreHead`, `ranAway422`, `bareMountain`; Part Three's `priceBoard` and `boardHeap` | In use on page 25 |
| 26, 27 | The long room at night again, the portrait (turned by its own `portrait` class), the coat and hat | `longRoom`, `ogreClothes4`, `sellerHatOnly`, `longHair4` | In use on pages 26 and 27 |
| 27 | The real house and mountain, beside Part Two's dream farm | `manorHouse`, `bareMountain`; Part Two's `dreamFarm`, already in Part Three | In use on page 27 |

**How the borrowing works.** `part-5-build/tools/borrow4.mjs` copies the
functions Part Five names, and everything they need that Part Three doesn't
have, from `part-4.html` into `part-5-build/borrowed/part-4.js`, which says
at the top which commit it came from. Until pages 22 and 23 it read a build
of the `part-4` branch; since pages 24 and 25 it reads `../part-4.html` on
`main` (commit 466521c). The copy is never edited by hand, and Part Five
keeps a copy rather than reading Part Four live, so its pages only change
when the copy is made again and checked. When Part Four changes, run the
tool again (the names in the file's first lines) and rebuild. Two things to
know:
- the names are Part Four's real ones, which differ from what this plan
  first guessed: `northMap` (not `p4NorthMap`) and `coachInside4` (not
  `p4CoachInside`);
- page 1 takes the house's own flagpole and rope off and draws them again
  bigger, and stops with an error if Part Four ever changes them, so the
  check tools will catch it.

**The KEEP OUT sign.** Part Four's end page has the sign gone from the gate,
with only its nail left. Part Five's margin has Boots chalking WELCOME on
its back, and page 24 flips it over. They fit together if Boots took the
sign down to chalk it: page 24 should show it hung back up on that nail.

Part Four's plan lists Part Five's windmill and troubles on pages 16 and 22.
In the Doc they are now pages 17 and 23. That needs no change, as long as
both Claudes go by the function names.

**So I'd build the tale first.**
- Pages 3 to 21 need nothing from Part Four, apart from the balance on
  page 7 and the windmill on page 17. They are also most of the new work.
- The pages that borrow (1, 2, 7, 17 and 22 to 27) come last, once Aaron has
  approved Part Four's drawings. Then Part Five never holds an out-of-date
  copy.
- Until then, the balance is built from Part One's `vigP9`, with the same
  options as `p4Balance`, and swapped in when Part Four's exists.
- Page 17 is the same: Part Four is still only on its own branch, so its
  second picture draws its own ink windmill and ditched hill, in Part
  Four's colours and shapes, to swap for `windmillMill` and `p4SwaleCut`
  once Aaron approves Part Four. Its trees are Part One's own `bigStump`,
  `sapling` and `leafyTree`, called straight from their code.

**Pieces Part Five builds for Parts Six and Seven:** the three kings, the
growing kingdom map, the golden chain map, the ship, and the tower in its
early days. Each is one named function, listed in this plan once drawn.

---

## The tapestry

If Aaron chooses the tapestry, this is the kit, built once and used on all
nineteen olden-day pages.

- **The cloth:** unbleached linen, with a faint pattern of crossing threads
  over the whole picture. It is one static pattern, with no filters, so it
  stays quick on the tablet.
- **Seven dyes only:**
  - madder red;
  - woad blue;
  - weld yellow;
  - walnut brown;
  - sage green;
  - oat;
  - charcoal, for the outlines.
- **The stitches:**
  - outlines are thick, rounded charcoal lines, like stem stitch;
  - fills are flat colour with fine parallel stitch lines laid at an angle,
    a different angle for each shape.
- **The figures:**
  - flat and in profile, with big heads and hands, and no shading;
  - hills drawn as stacked wavy bands, trees as round-topped lollipops,
    water as wavy lines, and snow as white knots.
- **The border:** a woven band above and below the picture, with each
  king's motifs (section "The plan in short"). In a corner is the little
  sinking sun **(extra)**.
- **No words woven in.** The sound words from taps stay in the book's usual
  style.
- **Several scenes in one picture.** Where the Doc asks for that, the
  tapestry tells them left to right, as old tapestries do: summer and winter
  on page 3, the fence, the bread and the spade on page 11, and the third
  king's four skills on page 20.

**Camera and colour, so nineteen pages don't look alike.**
- Wide views for the land (3, 5, 12, 19), and close views for the work (8,
  9, 10).
- The sea pages (14 to 18) bring in the blues: a new stretch with a new feel.
- No two pages in a row share an angle, as in Part Four.

**Proving it first.** Before any story page, I'll draw page 4 in the
tapestry, and show Aaron it next to the same scene in the book's usual style.
I'll measure the tablet speed with the slower processor setting.

---

## The cast

**From earlier parts, called straight from their code:** the king, the
princess and the prince (Part Three), the coachman, Boots, the ogre (Part
Four), and the old lord's portrait (Part Four).

**New, each drawn once in the tapestry style:**

| Who | Pages | How they look |
| --- | --- | --- |
| **The first king** | 4–5, then 2 and 22 | Stout and strong, sleeves rolled up, a short brown beard and a plain iron band for a crown. Walnut brown and weld yellow. He holds a sack of grain. |
| **The second king** | 6–12, then 2 and 22 | Tall, with a square red beard and a crown of little towers, like the walls. Madder red. He holds a coin. |
| **The third king, young** | 14–18 | Slim, with no beard, quick and curious. Woad blue, with the same crown in gold. He holds a spyglass, then a compass. |
| **The third king, older** | 19–21, then 2 and 22 | The same blue, the same crown, a long grey beard and little spectacles. He holds a book. As drawn: white hair, a long white beard and round spectacles (`TP_KING3_OLD`, the young king with those three changes). |
| **The first people** | 3–4 | Plain tunics, sticks for digging. |
| **The raiders** | 5–12 | Thin, hungry and shaggy in furs, with big eyes and empty sacks: hungry rather than wicked, sneaky rather than scary. The one who kneels on page 12 keeps his furs. |
| **The smiths** | 9 | Leather aprons, one at the bellows, one with the hammer. |
| **The sailors** | 14–18 | Striped tops and caps; a few always dozing. |
| **The builders** | 19 | As drawn: a mason with a short beard, a white cap, an oat tunic, a brown apron and rolled sleeves (`TP_MASON`), with a hammer and chisel; the man hauling on the rope is one of the townsfolk. |
| **The people of the golden chain** | 20–21 | As drawn: a wise old woman with white hair under a white kerchief, in a sage gown with a red hem (`TP_GRANNY`); and a lord with a short beard, a red tunic trimmed with gold and a pale fur cape, who carries his red flag with a gold star (`TP_LORD`). The farmer is one of the townsfolk. On page 20 the king's crowd is a child, a woman, a sailor, a baker and the mason. |
| **People of the far-off lands** | 17 | Invented lands, each with its own hills, houses and clothes. Gentle, with no real country copied or made fun of. As drawn: a miller with a square beard, a weld cap, an oat apron and rolled sleeves; a farmer in a weld gown and a red kerchief, with a spade; and a forester with a long red beard, a walnut cap and rolled sleeves (`TP_MILLER`, `TP_DITCHER`, `TP_FORESTER`). |
| **Animals** | Throughout | Dolphins, fish, a seagull, ducks on the lake, and friendly farm animals peering out of crates on page 18 (goats, geese, a donkey), but no carp. As drawn: a goat and a goose in slatted crates on the quay, and a donkey looking over the ship's side, who pulls the cart of books on page 19. |

The colours match Part Two's King's Arms (red and blue, "a crown for
leading, a book for knowing"): the second king is red, and the third, with
his books, is blue.

---

## Page by page

Each page gives the picture, the second picture (with a working title and
what makes it work standing still) and the taps. Ideas beyond the script are
marked **(extra)**. Every page has a crowned robin standing on something. In
the tapestry, he is a woven robin.

### The carriage at sunset: pages 1 and 2

**1. The last stretch of road**
- **Picture:** the carriage in low gold light, the king gazing out at stumps
  and muddy fields, and far off the manor's empty flagpole. Part Four draws
  the flagpole empty for this.
- **Second, "All Close to the House":** `p4NorthMap` with the three troubles
  marked by small pictures (turnips, windmill, field), and a dashed ring
  round them and the house. It's plain they are all the old lord's lands.
- **Taps:** the king's "hmm…"; the flagpole's rope flaps; the robin.
- **As drawn:** book style, not the tapestry. The sun is going down on the
  left, behind the carriage (it is heading east, to the house), under a
  sky like Part Four's end page, with pink-and-gold clouds and the first
  two stars. The carriage is Part Four's (`northCoach`), big on the road,
  its lamps lit and the whole of it warmed by the evening light; its long
  shadow runs on ahead. The king, at the front window, looks down and out
  at the fields with worried brows and a flat mouth; the princess and the
  prince are at the back window, smiling quietly. All round are stumps,
  muddy fields with the sunset in their puddles, and a broken-down fence.
  Far off, at the foot of the bare mountain, the old lord's house
  (`manorHouse({ ogre: true })`, in the evening haze), its windows dark,
  logs heaped against it, and its flagpole empty. The pole is drawn again
  bigger than the house would draw it, so it shows from so far away. The
  robin is on a stump in the front corner. Tap the carriage: the king
  looks back the other way, puzzled, "hmm…". Tap the house or its pole:
  the empty rope swings, "clink… clink…". The second picture is Part
  Four's map of the north (`northMap`) with the carriage nearly at the
  house. The farm, the windmill and the field are ringed in red and
  numbered 1, 2 and 3, a dashed ring goes round them and the old house,
  labelled "the old lord's lands", and a red "?" stands by the house.

**2. "Do you know how my family came to be kings?"**
- **Picture:** inside the carriage. The king turns to the prince, and the
  princess smiles, because she has heard it many times.
- **Second, "The Line of Kings":** three big medallions for the first,
  second and third kings, each with his thing. Then a dotted line of small
  crowns ("and many more"), then this king's medallion. Aaron chose many
  kings between.
- **Taps:** the princess mouths "long, long ago…" along with him **(extra)**;
  the prince leans in.
- **As drawn:** Part Four's carriage inside (its page 18): the red padded
  walls, the purple velvet seats, and the lamp lit. Through the middle
  window go stumps and mud under the setting sun, whose light comes
  slanting in gold across the carriage; through the far one is the bare
  mountain. The king, on the left, leans in to ask, hands on his knees,
  his mouth open and his eyes on the prince. The princess, in the middle,
  smiles with her eyes shut. The prince, on the right, has turned to the
  king to listen. The robin stands on the far window's curtain rail. Tap
  the princess: her mouth opens and closes, "long, long ago…". Tap the
  prince: he leans in, "how?". The second picture: three gold medallions
  along the top for the first, second and third kings, woven as in the
  tale and facing on along the line, with a sack, a coin and an open book;
  arrows between them; then a dotted line down the side and back along
  the bottom, with five little crowns on it, "and many more", to a fourth
  medallion: the king today, drawn the book's way. The third king is the
  old one, with his books.

### The first king: pages 3 to 5 (border: reeds, then sheaves)

**3. Long, long ago**
- **Picture:** one tapestry in two halves. In summer, a few thatched
  English cottages by the river, smoke from their chimneys, and people
  scratching at the soil with sticks. In winter, the same cottages deep in
  snow, no smoke, with empty pots.
- **Second, "The Land, Long Ago":** the map at its first stage. Only the
  river, the hills, the mountain and the forest. No city and no lake: the
  river rises from springs in the southern hills.
- **Taps:** a stick goes "scritch"; snow falls on the winter half; an empty
  pot goes "tonk".

**4. The first grain store**
- **Picture:** people hauling stone down from a little quarry in the
  southern hills, and carrying sacks into the stone store by the river. The
  first king, sleeves rolled up, carries one too.
- **Second, "Food for the Whole Year":**
  - two rows of twelve months, starting at harvest, each month a little bowl
    of grain;
  - **without a store,** the bowls are empty from midwinter on;
  - **with a store,** they stay full until spring, when new food grows.
  - Seasons are shown by little pictures (a leaf, a snowflake, a flower),
    because children don't read month names.
- **Taps:** the king hefts his sack ("oof!"); a block slides down
  ("rumble…").

**5. The raiders in the hills**
- **Picture:** thin raiders creeping down snowy hills with empty sacks, all
  eyeing the one full store.
- **Second, "Everyone Wants the Store":** the map's second stage. The store
  by the river (where the tower will stand), poor, hungry homes on every hill, and
  an arrow from each hill to the store. The quarry is a small notch in the
  southern hills.
- **Taps:** a tummy rumbles ("grrumble"); a raider tiptoes and freezes.

### The second king: pages 6 to 13 (border: stones, then coins)

**6. The walls**
- **Picture:** walls rising round the store and the cottages, built from stone
  from a much bigger quarry. The raiders are outside, rubbing their noses.
- **Second, "A Wall, Cut in Half":**
  - a deep stone footing below the ground line, a thick wall and a walkway
    with a guard;
  - a little raider with a spade beside it, and a dashed arrow that stops at
    the footing: nobody can dig underneath.
  - Labels: "deep footing", "thick wall" and "walkway".
- **Taps:** a raider bonks his nose, wobbles and rubs it (from the Doc); a
  guard peers over.

**7. The deal**
- **Picture:** the second king at the open gate. Sacks of grain are on one
  side and spades, hammers and buckets on the other, and the raiders peer in,
  astonished.
- **Second, "A Fair Deal":** the balance, level. A sack of grain is in one
  pan, and a spade and a hammer in the other. It's the very drawing from
  Part Four, page 6.
- **Taps:** the raiders' eyebrows go up ("!"); the king beckons ("come in").

**8. Silver!**
- **Picture:** raiders in the quarry with picks and barrows, one holding up
  a glittering lump, and the others crowding round.
- **Second, "Metal Comes from Under the Ground":**
  - a hill cut in half: grass and soil, layers of rock, and deep inside a
    thin shiny vein labelled "silver ore";
  - a tiny miner at a tunnel mouth, for scale.
- **Taps:** the rock face: a pick strikes, the rock cracks and a vein peeps
  out (from the Doc).
- **As drawn:** inside the quarry, its rock faces in steps and layers, with
  a timbered tunnel going into the hill. The raiders are no longer thin
  (they're fed now) but still wear their furs. The youngest holds up the
  glittering lump; one points, one reaches to touch it, and the one with
  the barrow stops to stare. Tap the lump: it sparkles, "silver!". Tap the
  digger at the rock face: his pick comes down, "tink!", the rock cracks to
  show a vein of silver for a moment, "ooh!".

**9. The furnace and the stamp**
- **Picture:** smiths at a glowing furnace, one at the bellows. Silver
  trickles into little moulds, and a hammer comes down on a stamp with the
  king's face.
- **Second, "From Rock to Coin":** four numbered steps with arrows between
  them: crush the ore, heat it, pour the silver and stamp the coin.
- **Taps:** the furnace: the bellows puff, the ore glows, the silver
  trickles, and "clang!" out pops a coin (from the Doc).
- **As drawn:** a timber-framed smithy with the town wall through the
  window, and a big carved coin with the second king's head hung on the
  wall for the smiths to copy. Two taps instead of one long one. Tap the
  furnace (or the bellows): the bellows puff twice, "whoosh!", the fire
  flares and silver drips into the mould. Tap the smith with the hammer:
  "clang!" on the punch, and a new coin with the king's head pops up,
  "ping!".

**10. A coin for a sack**
- **Picture:** raiders mending roads, digging ditches and carting stones,
  each getting a coin at the end of the day. One is at the store's hatch,
  swapping his coin for a sack.
- **Second, "Why a Coin Is Worth Something":**
  - the hatch: a coin going in, with an arrow, and a sack coming out, with
    an arrow;
  - behind it, the store cut open, full to the roof, labelled "always
    full".
- **Taps:** "clink"; "thump"; a raider bites his coin.
- **As drawn:** out in the country, small, a raider lays cobbles on the
  road, one digs a ditch (down in it to his knees) and one barrows stones.
  At the front, pay day: the king at a trestle table with his open chest of
  coins, putting a coin in a raider's palm while the next waits with his
  spade, and the robin perched on the table end. The youngest bites his
  coin. The woman from page 11 walks home with a sack on her back, and at
  the store's hatch the storekeeper pushes a sack out to a raider holding
  up his coin. Tap the king's table: the coin drops into the raider's
  hand, "clink!". Tap the youngest: he bites, "chomp!", "real silver!".
  Tap the hatch: the coin goes in and the sack thumps down on the ledge,
  "thump!". The second picture is called "What a Coin Is Worth": a coin
  "=" a sack at the top, then a raider at the hatch of the store, drawn
  cut open and stacked with sacks to the roof, with "coin in", "sack out"
  and "always full".

**11. A favour saved for later**
- **Picture:** a chain of little scenes. A woman mends a fence and gets a
  coin. She spends it on bread. The baker spends it on a new spade.
- **Second, "A Favour Saved for Later":**
  - a loop: help someone, a coin, bread or a tool or help, then a coin again;
  - the coin is drawn like the boy's silver coin from Part One, page 17, to
    echo it.
- **Taps:** the hammer taps; the loaf steams; the coin glints as it passes.
- **As drawn:** three scenes in a row, split by tall tapestry trees, the
  same people turning up again the way the old tapestries tell a story.
  The woman nails a new rail on the farmer's fence (sheep behind, a broken
  rail hanging) while the farmer waits with her coin; she gives the coin to
  the baker across a table of hot loaves, his thatched bakery and oven
  behind; the baker gives it to the smith at his striped stall for a new
  spade. Far off on the hill, a little town with a market where everyone
  is buying and selling too. Tap the woman: her hammer comes down twice,
  "tap! tap!". Tap the loaves: more steam, "mmm!". Tap a coin: it glints
  in each hand in turn, "ting!". The second picture reads left to right:
  "today", a mended fence, "help"; a big coin with Part One's crown;
  "tomorrow", a loaf "or" a spade, "bread or a tool"; and a dotted arrow
  back round underneath, carrying a little coin, "and on it goes".

**12. The first lords and ladies**
- **Picture:** farms spreading round the walls, and a former raider, still in
  his furs, kneeling as the king hands him a little flag for his lands.
- **Second, "The Golden Chain Begins":** the map's third stage. Farms, and
  the first noble houses with little flags, each joined to the city by a
  thin golden chain.
- **Taps:** the flag waves; the raider says "me?".
- **As drawn:** in front of the walled town (page 7's walls, small and far
  off), the king holds out a little red flag with a fish on it, and a
  raider in his furs, down on one knee, reaches up to take it. A lady who
  was a raider too, in a long blue gown and her furs, holds her blue flag
  with a sheaf of corn high, and the youngest looks on. A basket holds
  more flags still to give, with the robin on its rim. Behind, fields all
  round the walls, a new farmer sowing his field, and on the hill the
  lady's new house flying her blue flag. Tap a flag: it flutters,
  "flutter!". Tap the kneeling raider: he looks up, "me?", and the king,
  "yes, you!". The second picture is the map's third stage: the walls in
  a ring round the town, little fields all round them, and four lords'
  and ladies' houses out on the hills (the red and blue flags among them),
  each joined to the walls by a thin golden chain.

**13. The quarry becomes the Great Lake**
- **Picture:** the empty quarry, a huge hole with stepped stone sides, the
  last workers climbing out and grey clouds gathering.
- **Second, "How the Hole Became a Lake":** three pictures in a row:
  - an empty pit;
  - half full, with rain falling and a spring bubbling up from the bottom;
  - brimming over, with ducks, reeds and the river flowing out, just as
    Boots finds it in Part Two.
- **Taps:** the clouds: rain pours, and the water creeps up the steps (from
  the Doc).
- **As drawn:** the quarry cut through, so you see down into it: stone
  steps down each side and the far side going down in grey stone ledges
  to the floor, with a little spring at the bottom. One worker climbs the
  steps with the last stones in a basket on his back, one is on a ladder,
  one walks home with his pick over his shoulder, and a barrow of stone
  goes off to the town far away. Grey clouds gather (a new storm-grey
  dye). The robin sits on a block left on the rim. Tap the clouds: rain
  pours, "pitter patter!", the water creeps up two steps, "drip...
  drip...", then it's dry again. Tap the spring: it bubbles, "blub blub!".
  The second picture is called "A Hole Becomes a Lake": the same cut
  through quarry three times, one under another, numbered with arrows
  between: "empty"; "rain and springs" (a cloud raining into it and the
  spring bubbling up, half full); and "the Great Lake" (full to the brim,
  ducks, reeds and the river running out).

### The third king: pages 14 to 21 (border: waves, then books, then the golden chain)

**14. The great wooden ship**
- **Picture:** the ship with billowing sails leaving the harbour at the mouth
  of the river. The young third king waves from the bow, and people wave
  from the shore.
- **Second, "How a Sailing Ship Works":**
  - the ship side-on, with the water line drawn, so the keel is plainly
    underwater;
  - arrows for the wind pushing the sails and for the rudder steering;
  - labels "sails", "rudder" and "keel".
- **Taps:** the sails fill and the ship surges forward (from the Doc).
- **As drawn:** a cog with a castle at each end (battlements like the town
  walls), one mast with a lookout's basket, and a big striped sail of white
  and woad with the king's gold crown on it; a red streamer flies ahead.
  The young third king (slim, no beard, woad blue, gold crown) waves from
  the castle at the bow; sailors in striped tops and caps wave, haul on a
  rope and steer, and the lookout points the way. Behind, the river winds
  down from the hills into the sea past cottages; in front, people wave
  from the quay by a beacon tower, with barrels and a mooring post, where
  the robin sits. A little sail is far off on the horizon. Tap the sail:
  "whoosh!", a rush of wind blows in, the sail swells, the streamer
  flutters and the ship surges forward with spray at the bow, then
  settles back. Tap the people: they wave, "goodbye!", and the king and a
  sailor wave back, "off to learn everything!". The second picture, "How
  a Ship Sails", is the same ship in ink, cut through at the water line:
  "wind" arrows blowing into the sail, "sails", "rudder" and "keel"
  labelled, an arrow ahead of the bow, and a little "steering, from
  above" picture of the rudder turned and the ship turning the same way.
  The border is waves.

**15. Currents**
- **Picture:** a calm, glassy sea, sails hanging still, sailors dozing, and
  fish and seaweed drifting the same way as the ship.
- **Second, "Go, Stop and Drift":** three little pictures:
  - sails up, with wind arrows;
  - the anchor down, digging into the seabed;
  - sails down, with current arrows, the ship carried like a leaf on a
    river.
- **Taps:** the sky: a seagull lands on the king's crown. The water: the
  king drops a wooden float, and it drifts alongside (both from the Doc).
- **As drawn:** the same ship on a flat, glassy sea, its sail and streamer
  hanging limp. The sailors doze with "z"s: one with his chin on his
  hand, one slumped over the rail, the old one at the helm and the lookout
  in his basket. The king, wide awake, leans out over the bow with a
  little painted float. Under the water, pale curling streaks run like a
  river through the sea, with fish and seaweed all going the same way.
  The robin sits on the end of the yard. Tap the sky: a gull flies down
  and sits on the king's crown, "squawk!", then flies off. Tap the water:
  the king drops the float, "plop!", and it bobs by the bow, "it drifts
  along with us!", then it's back in his hand. The second picture, "Go,
  Stop and Drift", is the same ship three times, numbered, one under
  another, each cut through at the water line with the seabed below:
  "go" (wind in the sail, with wind arrows), "stop" (sail rolled up, the
  anchor down and dug into the seabed) and "drift" (sail slack, current
  arrows under the water, a leaf carried along beside it).

**16. Steering by the stars**
- **Picture:** a moonlit sea with big waves and dolphins. The king has a
  compass in one hand and points at the stars.
- **Second, "The Whole Wide World":**
  - the world as a map, with the little kingdom in one corner and a giant
    loop of current arrows across the ocean: out on one side, home on the
    other;
  - the North Star above, and a compass.
- **Taps:** the ship bobs. The rope: the king lets out the knotted rope and
  counts the knots (from the Doc).
- **As drawn:** night, the sky deep blue, with a big full moon rising
  behind the king and its light a broken path of stitches on the water.
  The North Star shines high up, and the two end stars of the Plough
  point to it. The same ship rolls over big waves, with three dolphins
  leaping in front of it. The king stands on the castle at the stern, a
  compass in one hand, pointing up at the stars with the other; the
  lookout points ahead from the forecastle, one sailor dozes with his
  chin on his hand, and a lantern hangs on a pole by a little sand-glass.
  A coil of rope with a float hangs on the castle, and the robin sits on
  the end of the yard. The border is waves. Tap the sea: a wave lifts
  the ship, "whoosh!", it rocks and settles, and the dolphins leap,
  "splash!". Tap the king: he turns the sand-glass and pays the knotted
  rope out behind the ship, the float running further back, "one
  knot… two knots… three knots!", then he takes it back in. The second
  picture, "The Whole Wide World", is a flat map: the kingdom's land and
  castle in the top right corner, the far-off lands down the west with a
  little windmill, a ditched hill and trees, and a giant loop of current
  arrows round the ocean, going the way the clock's hands go, "out" down
  one side and "home" along the other, with a ship on each. A compass
  rose is in the middle and the North Star at the top.

**17. Far-off lands**
- **Picture:** three invented lands in little scenes. The king watches a
  great windmill, studies ditches across a hillside, and helps foresters
  plant a tree for every one they cut.
- **Second, "What He Learned":** three pictures:
  - Part Four's windmill;
  - Part Four's ditches across the hillside;
  - Part One's "cut one, plant one".
- **Taps:** the windmill's sails turn; a forester hands the king a sapling.
- **As drawn:** three little scenes in a row, split by tall tapestry
  trees, like page 5. First, the land of windmills: a great windmill
  (Part Four's shape and sizes, in the tapestry) beside an open saw shed,
  with a stack of boards, the miller beckoning and the king watching,
  chin in hand. Second, the land of ditches: a hill under a rain cloud,
  with four ditches dug across it holding water and bushes along their
  banks, a turf-roofed house on top, the farmer holding out her spade and
  the king kneeling, pointing. Third, the land of trees: a deep wood, a
  stump with the axe still in it, the robin, a hole with its earth heaped
  beside it, the forester handing the king a young tree with its roots in
  sacking, and the king kneeling to take it. The border is sheaves. Tap
  the windmill: the sails whirl, "whoosh, whoosh!", and the saw in the
  shed spins, "whirrr!". Tap the forester: "one for every tree we cut!",
  the king takes the young tree and plants it, the earth goes round it,
  "pat, pat!", then all is as it was. The second picture, "What He
  Learned", has three rows, each with a word beside it: "wind" / "turns
  the saw" (a windmill, wind arrows, the sails turning a saw in a shed);
  "ditches" / "catch the rain" (a hill cut through, rain falling, two
  ditches holding water level); "trees" / "cut one, plant one" (Part
  One's stump, sapling and tree, with arrows). The windmill and the hill
  are stand-ins until Part Four is approved (see above).

**18. Home with the books**
- **Picture:** the ship home in the harbour, low in the water. Sailors pass
  crates of books down the gangplank, with sacks of seeds and curious animals
  in crates, and people line the shore.
- **Second, "Inside the Ship":**
  - the ship cut in half: hammocks, barrels, and crates of books packed low
    in the hold;
  - an arrow and "heavy goes low, so the ship stays steady".
- **Taps:** the anchor: SPLOOSH, a startled fish leaps and the ship stops
  (from the Doc).
- **As drawn:** the ship (pages 14 to 16's, now with her sail rolled up
  on the yard) tied up at a stone quay, the bay and a green bank behind
  her with cottages and people waving. Her deck is piled high with crates,
  some open with books in them, and the donkey looks over the side. A
  sailor carries a crate down the gangplank above his head, and the
  lookout waves from the top of the mast. On the quay, from the left: a
  woman, a child pointing and a man waving; the goat and the goose in
  their crates; sacks of seeds, one open; crates of books; and the young
  king holding a pile of books. The robin sits on the post the ship is
  tied to, and the border is waves. Tap the anchor: it drops from the
  bow, the rope runs out, "SPLOOSH!", a startled fish leaps over the
  splash, and the ripples spread. Tap the goat and the goose (added, a
  small one): they stretch up out of their crates, "maa!", "honk!". The
  second picture, "Inside the Ship", is the ship cut through: hammocks
  under the deck (one sailor asleep, "z z"), barrels on the middle deck,
  and two rows of crates of books low in the hold, each labelled; under
  it, two little ships seen from the front, one tipping over with its
  load up high ("wobbly", with a curved arrow) and one upright with its
  load down low ("steady"), and between them "heavy goes low, so the ship
  stays steady".

**19. The tower**
- **Picture:** the tower going up in the middle of the walls, beside the old
  grain store, and the third king at the top among piles of books.
- **Second, "The Tower at the Centre":** the map's fourth stage. The tower in
  the middle, the Great Lake, and farms and noble houses reaching the
  mountains. It now matches Part Two's map.
- **Taps:** a mason's hammer goes "tap, tap"; a book flaps open.
- **As drawn:** inside the town walls (page 7's, with a corner tower and
  its red flag), the old grain store on the left with ivy up its wall, and
  in the middle the tall round tower, its stone shaft with slit windows
  and a door, a room on top with one great arch, and a roof still bare
  rafters. In the arch the third king, older from here on, reads a book
  among shelves and piles of books. A hoist beam with a pulley sticks out
  from the room: a man hauls on the rope and a crate of books rises.
  Right of the tower, a wooden scaffold with two ladders, and the mason
  at the top chiselling the stone; further right the donkey and a cart of
  crates. The robin sits on the end of the store's hoist beam, and the
  border is books. Tap the mason: his hammer goes up and down, "tap,
  tap!", and chips of stone fly. Tap the room: the top book on a pile
  opens and shuts like wings, "flap, flap!", and ends open. The second
  picture, "The Tower at the Centre", is the map's fourth stage: the
  tower in the middle of the walls, the Great Lake below it, six new
  noble houses with their flags, and farms filling the land up to the
  mountains, with the labels "the tower", "the Great Lake" and "farms up
  to the mountains". The tower is drawn by `tpTallTower` in
  `part-5-build/src/46-home.js`: with `building: true` it has the bare
  rafters, and without it a finished blue roof with a gold ball and a
  pennant, ready for pages 20 and 21.

**20. The wisest of all**
- **Picture:** four scenes left to right: the third king mending a mill,
  looking at wheat, planting a tree, and shaking hands with a crowd.
- **Second, "What the Third King Knew":** four little pictures: a cog, an
  ear of wheat, a tree and a circle of friends.
- **Taps:** one gentle movement in each scene.
- **As drawn:** four scenes left to right, split by tall tapestry trees,
  the third king old in each. At a whitewashed mill with a slate roof he
  knocks a new paddle into the water wheel with a mallet, the cracked old
  paddle on the bank; the robin sits on the mill's ridge. In ripe wheat,
  by a thatched cottage, he holds up an ear, eyes wide. In the forest, by
  a stump, he kneels with a red water pot beside a young tree he has just
  planted. Outside the town walls, with his finished tower behind them,
  he shakes hands with a farmer while a crowd waves. The border is books.
  Tap the mill: the mallet goes up and down, "tonk, tonk!", then the wheel
  turns once round, "splish, splosh!". Tap the wheat: a breeze runs
  through it from left to right, "whoosh…". Tap the young tree: he tips
  the pot, three drops fall, "drip, drip!", and the tree stretches up.
  Tap the crowd: they all wave, "hello, Your Majesty!". The second
  picture, "What He Knew", has the old king's face in a gold ring in the
  middle, "the wisest of all", and four pictures round him, each with an
  arrow in to him: two cogs ("machines"), ears of wheat ("crops"), a tree
  and a young one ("forests"), and a ring of friends holding hands
  ("everyone").

**21. Up the golden chain**
- **Picture:** a question passing up a line of people, from a farmer to a
  wise neighbour to a lord and to the king in his tower, with the answer
  coming back down.
- **Second, "The Golden Chain":**
  - the map linked by golden chains: every farm to a neighbour, neighbours to
    the noble houses, and the houses to the tower;
  - small "?" bubbles on the way up, small scrolls on the way down, and an
    arrow beside each.
- **Taps:** the question passes up the line, and the answer comes back down.
- **As drawn:** a road winds up a green hill to the town walls and the
  finished tower. At the bottom a farmer stands by his field, its furrows
  full of puddles, holding up his question, a little note with a red "?".
  Golden arrows, each with a red "?" like Part Two's, lead up the hill:
  to the wise old woman on the road (her cottage is just below it, with
  the robin on its ridge); she points on up to the lord, who holds his
  flag high and points up at the tower; and at the tower's window the old
  king stands among his books, holding a scroll, the answer. The border
  is a golden chain. Tap the farmer: his note goes up from hand to hand to
  the king, "hmm…", then the scroll comes all the way back down to the
  farmer, "thank you!", and both go back to where they were. The second
  picture, "The Golden Chain", is the map's fifth stage (stage 4 in the
  code): everything from before in faded ink, and in colour the network.
  Every farm is joined by a fine golden thread to the nearest wise
  neighbour, whose cottage sits in a golden ring; every neighbour by a
  middling chain to a lord's or lady's house (now in colour again, with
  its flag); and every house by a big chain to the king's tower. Two red
  "?" bubbles go up towards the tower and two scrolls come down from it,
  each with an arrow the way it is going. Labels: "the king", "wise
  neighbours" and "lords and ladies" (in the forest, with a line to one
  of each), and "every farm"; under the map a key: "a question, going up"
  and "the answer, coming down". It is drawn by `p5MapGoldenChain` in
  `part-5-build/src/20-map.js`. The wise neighbours and the house each is
  chained to are in `P5_WISE`; for page 26, the old lord's link can be
  drawn broken or mended there.

### Back in the carriage at dusk: pages 22 and 23

**22. Food, coins and wisdom**
- **Picture:** the king counting the three gifts on his fingers. His hand is
  in plain sight, never behind his beard.
- **Second, "Three Gifts":**
  - the three kings side by side, each with his gift: the grain store; the
    walls and a bag of coins; the tower;
  - under each, what it keeps safe for later: food, favours and knowledge.
- **Taps:** each finger as he counts: "one", "two", "three".

**23. The king thinks of the prince**
- **Picture:** the king studying the prince, with thought bubbles above
  him: the robbers keeping watch, the windmill turning, the swales full and
  a cat asleep on a grain sack.
- **Second, "Just Like the Kings":**
  - three rows of pairs, each joined by an "=":
    - the robbers at work = the raiders at work;
    - the windmill's coins = the first coins;
    - the swales = the tower;
  - in the corner, Boots on a grain store = the first king's store.
  - The kings' half is page 22's drawings, and the prince's half is Part
    Four's, so both are already familiar.
- **Taps:** each thought bubble pops in turn; the princess looks from one to
  the other.
- **As drawn (22):** the same carriage as page 2, nearer (about a third
  closer), at dusk. The sun has gone down: the window is deep blue with
  the last orange glow along the dark fields and the first star out, the
  lamp is lit and brighter, and the corners of the carriage go dark round
  its light. The king holds up his hand with three fingers up, the thumb
  holding the little finger down, against the window and clear of his
  beard; the hand is drawn a little larger than life so it can be counted.
  The princess smiles at him and the prince listens, all ears. The robin
  stands on the window sill. Tap the king: he counts again, one finger at
  a time, "food…", "coins…", "and wisdom!", and ends on three. (The plan
  said "one", "two", "three"; the gifts' own names say more.) The second
  picture: the three kings in gold medallions along the top; under each a
  woven panel of what he built (the grain store; a stretch of the walls
  with a tower and an open bag of coins; the tower of books between two
  trees); an arrow down from each to what it keeps safe, a sack and a
  loaf, three coins, an open book, labelled "food", "favours" and
  "knowledge"; and along the bottom, "all kept safe for later".
- **As drawn (23):** the carriage at dusk, laid out as on page 2. The
  prince has turned to the far window to look at the dark mountain going
  by (Part Four's turned head). The king, his hand on his beard, looks at
  him, thinking, and from his crown three little bubbles rise to a thought
  cloud along the top of the picture with four round pictures in it, drawn
  as Part Four drew them: the two robbers at night under the moon, the
  tall one holding up a lantern; the windmill and its saw shed; the field
  with its swales full of water and bushes along them; and Boots asleep on
  the grain sacks, "z z". The princess looks at her father. The robin is
  on the far window's sill. Tap the cloud: the four pictures swell one
  after another, "the robbers…", "the windmill…", "the muddy field…",
  "and Boots!". Tap the princess: she looks from her father to the prince
  and back, twice, "?". The second picture, "Just Like the Kings": four
  pairs, each joined by an "=", Part Four's picture on the left in a plain
  ring and the tale's, woven, in a gold medallion on the right, in a two
  by two grid: the robbers keeping watch = a raider digging in the
  quarry, "work for food"; Boots on the sacks = the first grain store,
  "grain kept safe"; the windmill with the woodcutters' gold coins = the
  first coin, "coins for work"; the swales, with the prince's open book =
  the tower of books, "wisdom from books". The top row is food, the
  bottom coins and wisdom, in the order of page 22.

### At the house as night falls: pages 24 to 27

**24. Boots on the doorstep**
- **Picture:** the carriage pulling up at the manor. Boots bows on the lit
  steps, and the KEEP OUT sign is still on the gate.
- **Second, "Journey's End":** `p4NorthMap`, with the carriage's road meeting
  Boots's paw prints at the house.
- **Gag:** tap the sign. It flips over to show WELCOME, chalked by Boots, and
  then flips back.
- **As drawn (24):** the old lord's house from the road, as on Part Four's
  page 19, but as night falls: a deep blue sky going pink at the bottom,
  the first stars, a new moon over the bare mountain, and the logs still
  heaped against the walls. The whole scene is darkened and has a soft
  dark edge; only the lights are warm. The carriage has pulled up on the
  left with its lamps lit: the king smiling at the front window, the
  prince and princess at the back one. The front door stands open with the
  hall lit and a rug inside, and on the top step, in the light, Boots bows
  low with his eyes shut. The gate stands open. A lantern hangs on the
  right gatepost, and in its light the KEEP OUT sign is back on its nail on
  the open gate. The robin sits on the wall to the right. Tap the sign: it
  turns edge-on, then shows its back, WELCOME in chalk, underlined, with a
  paw print for Boots's name ("flip!"), and after a moment turns back
  ("flop!"). With reduced motion it simply shows WELCOME for the moment.
  The second picture, "Journey's End", is Part Four's map of the north
  with Boots's paw prints all the way to the old house, Boots sitting
  there (bright eyed, in his boots) instead of dashing, and the carriage a
  little smaller on its dotted road so it doesn't cover him.

**25. "I have dealt with him"**
- **Picture:** in the long room, Boots tells the king plainly while the king
  listens gravely, with the prince and the princess behind.
- **Second, "What the Ogre Did":** three pictures:
  - the ogre at the old lord's table;
  - the bare mountain;
  - the cheap pile and its sign.
- **Gag:** tap Boots: he pats his round tummy and hiccups a tiny "squeak!".
  Tapping the king raising an eyebrow sets it off too **(extra)**.
- **As drawn (25):** Part Four's long room at night, darkened, with a
  soft dark edge: the new moon, the stars and the bare mountain in the
  tall window, the portrait still crooked, the hearth cold, and the light
  from two candles on the mantel and the prince's lantern. Boots stands on
  the left, front on, up straight, with a round tummy: one paw up as he
  explains, the other resting on his tummy, his eyes turned up to the king.
  The king listens gravely in the middle, one hand on his beard. Behind
  him on the right are the princess, her hands together, worried, and the
  prince holding up his lantern. In the far corner lies the ogre's plum
  coat with the little hat squashed on top: all that is left of him. The
  robin is up on the curtain rail. Tap Boots, or the king: Boots pats his
  tummy twice ("pat, pat…"), then hops, his eyes go wide, a "squeak!"
  bubble floats up, and the king raises an eyebrow, his eyes wide; then
  all settle. With reduced motion the bubble, the wide eyes and the
  eyebrow simply show for the moment. The second picture, "What the Ogre
  Did", has the ogre's smug head at the top with three arrows down to three
  round pictures: Part Four's own picture of the old lord running away,
  "chased the old lord away" (in place of the ogre at the table, which
  says less); the bare mountain with its stumps and an axe left in one,
  "cut down the mountain"; and the heap of boards under the sign "a whole
  pile, one coin!", "sold the timber cheap".

**26. "Nobody is too grand to ask"**
- **Picture:** the king looking up at the old lord's crooked portrait, the
  prince nodding beside him. Gentle.
- **Second, "The Chain Mended":** the golden chain map from page 21. The
  old lord's link is mended, in brighter gold with a small sparkle.
- **Gag:** tap the portrait. Boots hops up and nudges it straight, and it
  slowly tips crooked again as he hops down.
- **As drawn (26):** the long room again, the same night, the same view as
  page 25, lit by the candles on the mantel and the prince's lantern. The
  king stands under the old lord's crooked portrait and looks up at it,
  his hand on his beard, sorry for him (he is drawn facing the other way,
  so his eyes go up to the left). The prince stands beside him with his
  lantern, eyes shut, nodding, with two little nod marks either side of
  his head; the princess listens by the cold hearth, her hands together.
  Boots sits on the pile of unopened books under the portrait, looking up
  at it too. The ogre's coat is still in the corner, and the robin sits on
  the mantel between the candles. Tap the portrait, or Boots: Boots hops
  up and bumps the bottom corner of the frame with his head ("boop!"), the
  portrait swings straight, and as he drops back onto the books it slowly
  tips crooked again ("creak…"). With reduced motion the portrait simply
  hangs straight for the moment. The second picture, "The Chain Mended",
  is the map's last stage (stage 5 in the code): page 21's golden chain
  map, all washed over and faded, and in colour only the old lord's house
  under the mountains (the one with the pale green flag), his farms with
  their threads, his two wise neighbours in their golden rings, and the
  big chain from his house to the king's tower, bolder than the rest,
  glowing, with a sparkle where it was mended. Labels: "the old lord" and
  "the king". Under the map, a key: a broken link, dull, "too grand to
  ask", an arrow, and the same link mended, bright, "mended".

**27. "This house is yours"**
- **Picture:** the king handing the prince a big iron key, the princess
  clapping, Boots purring and the prince astonished.
- **Second, "More Than He Dreamed":** the dream farm from Part Two, page 2,
  with its sign of 100, beside the real house, at the same scale.
- **Gag:** tap Boots: he purrs so loudly that the key rattles in the king's
  hand.
- **As drawn (27):** the long room again, the same night. The king, in the
  middle, smiles and holds out the big iron key of the house, black, with
  a red ribbon tied through its ring; the prince, astonished, eyes wide
  and mouth open, puts up his hands, and the key's end is right at his
  hand. He has set his lantern down on the floor. The princess claps by
  the hearth, eyes shut, grinning, with clap marks round her hands. Boots
  sits on the floor at the front, eyes shut, purring, with purr marks
  either side of him. The robin sits on top of the crooked portrait. Tap
  Boots: he purrs his loudest ("PRRRRR!"), shaking, with more purr marks,
  and the key rattles in the king's hand ("rattle, rattle!"); then all is
  still again. With reduced motion the extra purr and rattle marks simply
  show for the moment. The second picture, "More Than He Dreamed", is side
  by side: on the left, Part Two's dream farm (`dreamFarm`, which Part
  Three already has) in its thought cloud, with the sign of 100 and the
  gold coin, "what he dreamed of: a little farm"; on the right, in a
  rounded frame, Part Four's house under the bare mountain, "what he was
  given: this house, and the mountain too". The two houses are drawn at
  the same scale (their doors are the same size), so the great house is
  about twice the little farmhouse, and the mountain towers over both.

**Cover** (suggestion): a medallion, like the other parts. The carriage at
sunset, with a tapestry banner above showing the three kings and their gifts.
- **As drawn (cover):** the gold medallion with its crown and ivy, the
  same shape, size and place as on Parts Three and Four. The top of the
  medallion is a woven banner, cut by its round edge: the three kings in
  a row on a strip of woven grass, facing along the line as on pages 2
  and 22. The first, sleeves rolled up, carries a sack of grain; the
  second, in red with his crown of little towers, holds out a silver coin
  with his own head on it; the third, old, white-bearded and in
  spectacles, reads an open book. Under them runs a woven band with each
  king's sign (sheaves, coins, books) and a row of red and blue points.
  Below it is page 1's evening, in the book's own style: the golden
  carriage (`northCoach`) on the last stretch of road with its lamps lit,
  the king at the front window and the princess and prince at the back,
  the sun going down behind it under pink and gold clouds (page 2's
  window sky, `p5WindowSky`), and ahead, at the foot of the bare mountain,
  the old lord's house (`manorHouse({ ogre: true })`) among stumps and
  muddy fields. On the left of the medallion, Part Three's sheaf of wheat
  and grain sack; on the right, a pile of books with an open one on top,
  and a silver coin. The robin is on the medallion's rim, top right, as
  on the other covers. Tap a king: he holds his gift up in front of him
  and bobs it, "food!", "coins!" or "wisdom!" (page 22's words). Tap the
  carriage: it rocks on its springs, its wheels turn and its flags
  flutter, and "long, long ago…" appears above it. With reduced motion
  the gift simply shows held up, and the words appear. Drawn in
  `part-5-build/src/28-cover.js`.

**End page:** "End of Part Five. Next: Part Six, The Mountain Comes Back." I'd
suggest the manor at night with one window lit and the bare mountain under
the moon, leading into Part Six.
- **As drawn (end page):** the old lord's house later the same night,
  from further down the road. The bare mountain fills the sky behind it
  under the new moon, and high above shines the North Star, with the
  Plough pointing to it (the third king steered by it). Everyone has gone
  in, and the carriage has gone round to the stables: the door is shut,
  the gatepost lantern is out, the logs are still heaped against the
  walls, and the sign on the open gate still says WELCOME. Only the
  window over the porch is lit, and in it, dark against the lamp, the
  prince stands looking out at his mountain, with Boots on the sill. An
  owl (new) sits on the right-hand chimney, and the robin on the wall.
  Tap the window: three puffs rise to a thought cloud with the mountain
  green again and the house at its foot, its lamps lit and a flag flying,
  and "one day…" (a first look at Part Six). Tap the owl: it opens its
  wings twice, "too-whit… too-whoo!". Tap the sky: a star shoots across
  it, "make a wish!". With reduced motion the dream, the open wings and
  the star simply show for the moment. The second picture, "The Tale
  Goes On", is the king's tale as one tapestry in four woven pictures.
  Three are finished, with page 22's words: the first king carrying grain
  into his store, "food"; the second holding up a coin before his walls,
  "coins"; the old third king reading by his tower, "wisdom". The fourth,
  "and next…", is the prince's and only half done: he is stitched in,
  in a red cape, holding up the key, but his bare mountain is only drawn
  on the linen, its trees dotted in, and only half the panel's border is
  woven. Two little trees are stitched in green already, and a needle
  threaded with green wool runs to a ball of wool. Drawn in
  `part-5-build/src/29-end.js`.

---

## The second pictures

They are the heart of this part, so they get their own rules on top of the
Part One brief's.

**Four families, each with one look:**

| Family | Pages | The look |
| --- | --- | --- |
| **Maps** | 3, 5, 12, 19, 21, 26 (the kingdom); 1, 24 (the north); 16 (the world) | The same frame and the same north each time. The new part is in colour, and the rest in faded brown ink. |
| **Cut in half** | 6 (the wall), 8 (the hill), 14 (the ship), 18 (inside the ship) | The ground line or the water line always drawn, and dashed arrows for "can't get through". |
| **Step strips** | 4, 9, 11, 13, 15, 20 | Numbered circles, one style everywhere, with arrows between the steps. |
| **Side by side** | 2, 7, 10, 17, 22, 23, 25, 27 | The same scale in each pair, so the only differences are the ones that matter. |

**The kingdom map, stage by stage:**

| Stage | Page | What's new, in colour |
| --- | --- | --- |
| 0 | 3 | The river, the southern hills with their springs, the mountain and the forest |
| 1 | 5 | The store by the river, the hungry homes on the hills with their arrows, and a notch of a quarry |
| 2 | 12 | The walls, the farms outside them, the first noble houses and thin golden chains |
| 3 | 19 | The tower, the Great Lake where the quarry was, and farms to the mountains |
| 4 | 21 | The golden chains, linking every farm |
| 5 (4, mended) | 26 | The old lord's link, newly mended |

It is drawn flat and simple, as a second picture must be, but laid out like
Part Two's map. Children who know that map will recognise the city, the lake
and the river. Aaron chose this over a small copy of Part Two's 3D map.

**Facts to check before drawing:**
- **Silver:** ore lies in veins in rock. It is crushed, heated until the
  metal runs, poured into blanks, and stamped between two dies with a
  hammer. The Doc keeps it to one furnace.
- **The year's food:** harvest comes in late summer and autumn, and the
  hardest time is late winter into spring.
- **Walls:** the footing goes below the ground, and the walkway along the
  top has battlements.
- **A flooded quarry:** quarries really do fill from rain and from springs
  below.
- **Ships:**
  - the keel keeps a ship upright, and the rudder at the stern steers;
  - an anchor digs into the seabed;
  - heavy cargo stowed low steadies the ship.
- **Knots:** a rope knotted at even spacing was let out while a small
  sand-glass ran. The knots counted gave the speed, which is why speed at sea
  is still measured in knots.
- **The North Star** stays almost still while the other stars turn round it.
  It is seen only from the northern half of the world.
- **A compass** points to the north.
- **Ocean currents** form great loops, pushed by the winds: clockwise in the
  northern half of the world. Sailing ships rode out on one side and home on
  the other. On page 16 the kingdom sits in the top corner, so the loop runs
  the true way round.

---

## Words that may be too long for the page

**Now settled.** Aaron chose all the shorter words below on 15 December
2026. They are in the book and in the Google Doc. With them in, no page
loses its second picture at any of the seven sizes, and the smallest is
173 px (page 1, on a sideways iPad at 1180 × 735). The rest of this
section is kept as the record of why.

Measured on 15 December 2026 with the skeleton (`part-5-build/tools/check.mjs`),
at seven screen sizes. The full size of a second picture is about 230 px tall
on a 1280 × 800 laptop and 213 px on a sideways iPad (1180 × 735).

- **Pages 1, 11, 12, 13, 15, 23 and 25 lose their second picture
  completely** on common laptop and tablet sizes.
- **Pages 3, 4, 5, 7, 9, 18 and 20 shrink it** to about 135–145 px, which is
  too small to read the labels.
- **Pages 8 and 21 shrink it a little,** to about 175–190 px.

The shorter versions below keep every second picture at 173 px or more on
every size I tried, and most at full size. The words are Aaron's to choose:
nothing changes in the book or the Doc until he does.

| Page | Now | Suggested | Second picture at 1280 × 800, now → suggested |
| --- | --- | --- | --- |
| 1 | As the sun went down, the carriage rolled along the last stretch of road to the old lord’s house, and the king grew quiet. These lands were in such a muddle that their lord must be missing. | At sunset, on the last stretch of road, the king grew quiet. These lands were in such a muddle, their lord must be missing. | gone → 188 px |
| 11 | “Soon everyone was using coins. A coin is a favour saved for later: help someone today, and tomorrow you can spend it on bread, a tool, or someone else’s help.” | “Soon everyone used coins. A coin is a favour saved for later: help today, and tomorrow spend it on bread or a tool.” | gone → 230 px |
| 12 | “The raiders settled on farms outside the walls. Those who helped the most were trusted with lands of their own to care for, and became the very first lords and ladies.” | “The raiders settled outside the walls, and those who helped most were trusted with lands: the first lords and ladies.” | gone → 230 px |
| 13 | “At last, there was no stone or silver left in the quarry, only a great big hole in the hills. Year after year, rain and springs filled it up, until it became the Great Lake.” | “At last the quarry was empty. Year after year, rain and springs filled the hole, until it became the Great Lake.” | gone → 188 px |
| 15 | “A ship needs its sails to go and its anchor to stop. But when the wind dropped, great rivers in the sea, called currents, carried the third king’s ship along.” | “A ship needs sails to go and an anchor to stop. When the wind dropped, currents, rivers in the sea, carried it along.” | gone → 230 px |
| 23 | Then the king looked at the prince, and thought of the robbers, the windmill and the muddy field. And he thought of a certain cat, who had saved his grain stores from the rats. | The king thought of the robbers, the windmill and the muddy field, and of a certain cat who saved his grain from the rats. | gone → 188 px |
| 25 | “Your Majesty,” said Boots, “a wicked ogre frightened the old lord away and stripped the mountain bare. I have dealt with him, and now the house stands empty.” | “Your Majesty,” said Boots, “an ogre chased the old lord away. I have dealt with him, and the house stands empty.” | gone → 230 px |
| 3 | “Long, long ago, the first people here grew what food they could by the river. But every winter, the food ran out, and everyone went hungry.” | “Long, long ago, people here grew food by the river. But every winter, it ran out, and everyone went hungry.” | 145 px → 230 px |
| 4 | “So the first king cut stone from the hills and built a great grain store, and every autumn he filled it to the roof, so there would be food all winter long.” | “So the first king cut stone from the hills and built a grain store, and filled it every autumn with food for the winter.” | 145 px → 230 px |
| 5 | “But the people in the hills had no store, and they were hungry too. So every winter, raiders came down from the hills to take the king’s grain.” | “But the people in the hills had no store. So every winter, hungry raiders came down to take the king’s grain.” | 145 px → 230 px |
| 7 | “But the raiders were still hungry. So the king made them a deal: ‘Work for the kingdom, and you will never go hungry again.’” | “The raiders were still hungry. So the king made a deal: ‘Work for the kingdom, and you’ll never go hungry again.’” | 145 px → 188 px |
| 9 | “The king’s smiths heated the ore in a roaring furnace until the silver melted and ran out of the rock. Then they stamped it into shiny coins.” | “The smiths heated the ore in a roaring furnace until the silver melted out, and stamped it into shiny coins.” | 145 px → 230 px |
| 18 | “Everywhere he went, he gathered books, and he sailed home with as many as his ship could carry. A book is knowledge saved for later.” | “He gathered books in every land, and sailed home with all his ship could carry. A book is knowledge saved for later.” | 145 px → 188 px |
| 20 | “He knew how to mend machines, grow crops and care for forests, and he knew everyone in the land. He became the wisest of all.” | “He could mend machines, grow crops and care for forests, and he knew everyone. He became the wisest of all.” | 145 px → 188 px |
| 8 | “The raiders worked hard in the king’s quarry. Then one day, deep inside the hill, a pick struck something that glittered: silver!” | “The raiders dug in the king’s quarry, until one day, deep in the hill, a pick struck something that glittered: silver!” | 188 px → 230 px |
| 21 | “So people took their hardest questions to the wisest person they knew, and the hardest of all came up the golden chain to him.” | “People took hard questions to the wisest person they knew, and the hardest came up the golden chain to him.” | 188 px → 230 px |
| 1, shorter | | As the sun went down, the king grew quiet. These lands were in such a muddle that their lord must be missing. | gone → 230 px |

Pages 1 to 23 above are in the order they matter: the first seven lose the picture, the next seven shrink it badly, and 8 and 21 are small gains.

---

## How it's built

- **One self-contained `part-5.html`,** like the other parts, put together
  from sources in `part-5-build/`.
- **The tools come from Part Four:**
  - its `build.mjs` takes the engine and shared drawings from
    `part-3.html`, adds the new sources, and leaves out anything unused;
  - its checking scripts (`check.py`, `draw.py`, `shot.py` and `taps.py`).
- **Borrowed drawings keep their own names,** with new names only where two
  would clash. Part One's go through the same `borrow.json` list.
- **Work happens on this session's branch.** Nothing goes to `main` until a
  batch is ready, then a contact sheet and the live link go to Aaron.

---

## Build order

1. **Skeleton:** the words of all 27 pages, the second-picture room
   measured at seven screen sizes, and the long sentences brought to Aaron.
2. **The tapestry test:** page 4 in the tapestry and in the book's usual
   style, side by side, with the speed measured.
3. **The cast sheet:** the three kings (the third young and older), the
   raiders, the smiths, the sailors and the ship. No story page starts until
   Aaron likes it.
4. **The second pictures for the tale (3 to 21), first,** on one still sheet
   at real tablet size, because they carry the lessons.
5. **Batch one:** the first and second kings, pages 3 to 13.
6. **Batch two:** the third king, pages 14 to 21.
7. **Batch three:** the carriage and the house, pages 1, 2 and 22 to 27,
   using Part Four's finished drawings.
8. **Finish:** the cover, the end page, and the links.

Within each batch, two pages at a time, each checked up close before the next
two, as Aaron asked for Part Four.

**Changed on 15 December 2026:** Aaron asked for the pages two at a time,
right first time. So the cast and the second pictures are drawn with their
pages, not on separate sheets first: each person is drawn when first
needed and reused after that (the cast are in `part-5-build/src/11-tapestry-people.js`
and `30-first-king.js`), and each map stage with its page.

**Checked in every batch:**
- the Part One brief's tests: the still sheet, the before-and-after
  comparison of every screen, and the hint sparkles;
- the Part Two brief's tests: real clicks, no name defined twice, and the
  speed;
- every picture against its words, and every hand that the words mention in
  plain sight;
- the three kings recognisable on every page they appear.

---

## Changes other parts may need

Each belongs to another Claude, so nothing changes until Aaron says so.

1. **Part Two's Great Lake:** the Doc suggests a few old stone ledges along
   one shore, so sharp-eyed children can spot the old quarry.
2. **Part Four's end page:** a link to Part Five once it exists.
3. **The contents page:** Part Five as a link instead of "coming soon".

---

## How this plan changed in review

- **First draft** went page by page through the Doc. The holes:
  - nineteen tapestry pages in a row could all look the same;
  - nine maps could blur together;
  - half the pages were waiting on Part Four.
- **Second draft:**
  - gave the tapestry a border that changes with each king, and a different
    camera on each page;
  - made the kingdom map one drawing in stages, with only the new part in
    colour;
  - moved the pages that borrow from Part Four to the end.
- **Third draft:**
  - fixed the three kings' colours to Part Two's King's Arms;
  - turned page 4's months into season pictures, because children don't
    read month names;
  - drew page 23 as pairs with an "=" between them, so seven small pictures
    don't turn into a jumble;
  - added the facts to check, and found the long sentences.
- **Fourth draft** cut back. The sinking sun stays only as a marked extra. The
  tale's taps are the Doc's, with nothing new added on the serious pages,
  following Aaron's "the story is allowed to be serious".

---

## Aaron's answers, 15 December 2026

1. **The tale's look:** show him page 4 both ways first, the tapestry and a
   faded painting, side by side. He chooses before any other tale page is
   drawn.
2. **The margin Boots during the tale:** Boots at the house getting ready,
   ending with WELCOME chalked on the back of the sign for page 24.
3. **The line of kings:** many kings between the third king and this one,
   drawn as a dotted line of small crowns, "and many more".
4. **The growing maps:** flat and simple, in Part Two's layout, with the new
   part in colour each time.
5. **The tale's look (after seeing page 4 both ways):** the tapestry.
6. **The long sentences:** all the shorter words, in the book and in the
   Google Doc.
7. **How to work:** two pages at a time, thoroughly, aiming to get each
   pair right first time.
8. **The homes:** English cottages, not round huts: lime-washed walls
   under a deep thatched roof with a cut ridge, an eyebrow window, a plank
   door and a chimney (`tpCottage` in `part-5-build/src/10-tapestry.js`).
   The people in the hills have poorer ones: patched, sagging thatch with
   ragged eaves, the windows boarded up, and no smoke. On the maps they
   are tiny cottages, labelled "the first homes" and "hungry homes".
