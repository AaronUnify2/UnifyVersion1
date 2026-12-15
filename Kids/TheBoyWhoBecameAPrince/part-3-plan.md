# The Boy Who Became a Prince — Part Three: the plan

Built from the script in the Google Doc ("Part Three: Meanwhile, Back on the
Farm", rewritten 14 December 2026, 39 pages).

**Status:** built and live, all 39 pages illustrated. The review notes on every
page are done, the first three gags (pages 3, 18 and 30, section 8) are in, and
the second pictures have had their own review (section 9). Aaron's own pass on
the art comes next. Ideas from the Part One brief are
marked *(Part One brief)* below.

The script is the spec: Aaron's words exactly, one book page per script page,
numbered the same.

---

## 1. How it's built

- **One file, `part-3.html`**, self-contained like Parts One and Two.
- **Its engine is copied from Part Two:**
  - page turning, the menu, the night light, full screen and the bookmark (`boyPrince.part3.page`);
  - the layout, the border and margin Boots;
  - the crowned robin, taps and the tap sparkles.
- **It takes only the drawings Part Three uses:**
  - from Part Two: the helpers, the cast, the farm, the carp, the turkeys, the coach, the kingdom map and the farm window;
  - from Part One: the 3D sawmill interior and two diagrams (the mill and the balance).
- Everything else from Part Two stays out, to keep the file smaller and the tablet fast.
- **Screens (44 in all):**
  - the cover;
  - Spring, then pages 1–9;
  - Summer, then pages 10–17;
  - Autumn, then pages 18–39;
  - the end page.
- **Names:** new scene functions say what they show, for example `sceneP14MillStops`.

## 2. Things to build once and reuse

These come back on several pages and must look the same every time.

| Piece | Pages | Notes |
|---|---|---|
| **The clearing** on the sawmill land | 5–9, 18, 25 | Stumps, the saplings the boy planted in Part One (page 15), the sawmill and wheel behind. Options: season; sapling height (knee-high on 5–9, taller than the young man from 18); the pen (7); the roost (8 onward, left standing in later scenes); the winter barn (25). |
| **The littlest turkey** *(Part One brief)* | 9, 18, 25 (and the cover) | Always last in line as a chick, grows into the loudest turkey. One feather tuft sticking up so children can find it on every page. Carries the gags while Boots is away. Stays home when the young man goes north. |
| **The fox** | 8 (peeking in on 9 and 18) | Curious and comical, never a threat: he tries the smooth pole and slides down. |
| **The market square** | 10, 13, 16, 19, 21 | Built from Part Two's market (cobbles, townhouses, stalls). The Northern Mountain sits on the far horizon, getting a little barer each visit: a clue for re-reading. |
| **The sneaky seller** | 10, 13 | Thin moustache, long dark coat, crafty little grin. The same every time. |
| **The sawmill inside** | 14 | Part One's 3D mill (`millInterior3d`), at Part One's size so it doesn't flicker on the tablet *(Part One brief)*. |
| **The mill diagram** | 14, 15 | Part One's numbered chain: the river pushes the paddles, the wheel turns the cogs, the cogs turn the saw. A `jammed` option adds carp in the paddles and red crosses on every arrow. |
| **The market balance** | 16, 19 | Part One page 10's "fair swap" balance, with different goods in the pans. |
| **The purse** | 20 | Its own look (green leather with a red drawstring). From page 27 on he no longer holds it: his turkey money is out of sight, and the robbers ask for his coins. |
| **The bridge and the muddy creek** | 27–39 | A rickety wooden bridge on the north road, a gloopy brown creek below, the half-bare mountain behind. The creek is muddy because the rain washes the mountain's soil down (page 23), a story link worth drawing. |
| **New faces** | | The two robbers (one tall, one short, big hats, scruffy and bumbling); the mud-covered young man; the prince's clothes (velvet cape, fancy tunic, no crown yet); the guards on horseback (Part Two's guard on Part Two's coach horse). |
| **The kingdom map** | 24, 26 | Part Two's 3D map, with the young man's journey north as a line of boot prints (not paw prints), and Boots's journeys from the same year drawn faintly. |

## 3. Page by page

Each page lists:
- **Picture:** the main picture, with the camera angle;
- **Taps:** what moves when tapped;
- **2nd:** the second picture (a diagram);
- **Echo:** what it must match elsewhere in the book.

"None" under 2nd follows the script. Ideas that are *not* in the script are marked **(extra)**, so they're easy to cut.

### Cover

- **Picture:** a round medallion like Part Two's, with the crown on top. Inside it, the young man in his clearing in autumn, the littlest turkey at his feet, the saplings tall, and the sawmill wheel behind.
- **Words:** "Part Three: Meanwhile, Back on the Farm" (still a working title).
- **Taps:** the turkey gobbles; a sapling sways.

### Spring (season page)

- **Picture:** Part Two's Spring page exactly as it is. It already shows this very moment: the young man waving and Boots trotting off down the lane. Seeing the same picture again tells children "we've been here before".
- **Taps:** as in Part Two.

### Page 1: "Meanwhile, back under his tree, the young man watched Boots disappear down the lane."

- **Picture:** the same moment, closer, from behind the young man's shoulder under his tree. He waves with one hand and holds his one remaining gold coin in the other. Boots is a tiny figure at the far end of the lane.
  - Boots has **no boots or bag yet** (he buys them in Part Two, pages 4–5). He trots on four paws with the two coins, as on Part Two's Spring page.
- **Taps:**
  - he waves;
  - the coin glints;
  - tiny Boots flicks his tail (give him a big invisible tap area);
  - blossom drifts down.
- **2nd:** "Back to Spring". A wheel of the four seasons with a pointer at autumn marked "Part Two ended here", and a curved arrow running backwards to spring marked "Part Three starts here".

### Page 2: "The young man decided it was time to start something of his very own."

- **Picture:** low and front-on, so he looks tall: standing up under his tree with a determined look, rolling up his sleeves. The clearing is just visible beyond, a hint of what's coming.
- **Taps:** he rolls up a sleeve ("Right!"); a leaf twirls down.
- **2nd:** none.

### Page 3: "There are big turkeys in the woods," he told his brother. "Let's catch some and raise them on the farm."

- **Picture:** the farmyard. The young man points toward the forest; the farm brother leans on his pitchfork, listening. A turkey's head pokes out at the edge of the far woods.
- **Taps:** the far turkey ducks back in; the farm brother strokes his chin ("hmm…").
- **2nd:** none.

### Page 4: "I'm much too busy for turkeys," said the farm brother.

- **Picture:** the farm brother loaded down with egg baskets, a milk pail and a chicken under one arm, an egg wobbling on top. The young man shrugs and smiles beside him, setting up "That's alright".
- **Taps:**
  - the top egg wobbles and settles (it never breaks);
  - the chicken flaps ("buk-buk!");
  - the milk sloshes.
- **2nd:** none.

### Page 5: "That's alright," said the young man, "I'll raise them on the sawmill land, where the trees have been cut."

- **Picture:** **the clearing**, sunny, with stumps and knee-high saplings, the sawmill and water wheel behind. The young man sweeps an arm across it. Nobody else is using this ground.
- **Taps:**
  - the wheel turns;
  - tap a stump: "each ring a year" (from Part One, page 15);
  - a sapling sways.
- **2nd:** "A Plan of the Farm". The fields and orchard, the sawmill by the river, and the empty clearing shaded in, labelled "nobody uses this".

### Page 6: "The turkeys can scratch and peck and help the new trees grow, and when autumn comes, we'll have turkeys to sell."

- **Picture:** the clearing again. The young man has his hand on his heart and the farm brother is starting to smile.
  - **Question:** the turkeys aren't caught until page 7, so draw them in a thought cloud above him (like the dream farm in Part Two, page 2): turkeys pecking among the saplings, and an autumn stall. Both earlier Claudes raised this.
- **Taps:** the farm brother's smile grows; the thought cloud's turkeys peck.
- **2nd:** "How Turkeys Help Young Trees". A sapling with its roots shown, and three numbered notes: scratching loosens the soil; droppings feed the roots; they gobble the bugs that nibble the leaves.

### Page 7: "So he laid a trail of grain into a little pen at the edge of the woods, and one by one, the wild turkeys wandered in."

- **Picture:** the same layout as Boots's trail in Part Two, page 8 (the same winding curve, foreground to target), but a trail of grain into a little wooden pen. The young man crouches behind a tree, in the same pose as Part Two's farm window on page 16.
- **When the page opens:** the turkeys wander in one by one.
- **Taps:**
  - the young man whispers "shh…";
  - a turkey pecks along the trail;
  - the gate swings gently shut.
- **2nd:** none.
- **Echo:** Part Two pages 8 and 16. See continuity note C5.

### Page 8: "He built them a tall roost from long wooden poles, so they could sleep up high, safe from the foxes."

- **Picture:** dusk in the clearing. The young man lashes long, straight poles into a tall roost; turkeys settle on the rungs; the fox looks up from the bushes.
- **Taps:**
  - the fox tries to climb the pole and slides down ("whoops!"), and can do it again and again;
  - the turkeys shuffle along a rung;
  - the young man tightens a knot.
- **2nd:** "Why Turkeys Sleep Up High". At dusk they fly up to roost (a curved arrow); a fox can't climb a smooth pole (paws slipping, "too smooth!").
- **Echo:** the roost stays in the clearing from now on.

### Page 9: "By the end of spring, fluffy chicks were following their mothers everywhere."

- **Picture:** turkey hens leading lines of fluffy chicks between the saplings, weaving round the young man's feet as he laughs. **The littlest turkey** is last in line.
- **Taps:**
  - the chicks peep;
  - the littlest one hurries to catch up and tumbles over its own feet;
  - the young man laughs and wobbles.
- **2nd:** "The Turkey Year". Eggs in spring, chicks by summer, big plump turkeys by autumn.

### Summer (season page)

- **Picture:** Part Two's Summer frame and farm view (the smiling sun, the dragonflies, the river with a leaping carp). The turkey hens and chicks sit where Boots sits in Part Two, because Boots isn't at the farm. See continuity note C1.

### Page 10: "When summer came, the sawmill brother took his timber to market, but a stranger was there too, selling timber for much, much less."

- **Picture:** **the market square.** The sawmill brother arrives with a cart of neat golden boards; beside his stall stands **the sneaky seller**, with huge piles of logs and a sign with a tiny price. Shoppers crowd the cheap pile. The mountain on the horizon has a small bare patch.
- **Taps:**
  - the seller twirls his moustache ("heh heh");
  - a shopper hurries past the boards to the cheap pile;
  - the sawmill brother's jaw drops.
- **2nd:** "Two Prices". Two signs side by side, priced in drawn coins rather than numbers: the brother's fair price (a little stack of silver coins) and the stranger's tiny one (one small coin).

### Page 11: "Nobody bought the sawmill brother's boards, and he went home worried."

- **Picture:** the sawmill brother driving his still-full cart of golden boards home at sunset, head down. Use the same cart as in Part One, page 12.
- **Taps:** he sighs; the cart creaks.
- **2nd:** none.
- **Echo:** these boards become the barn on page 25.

### Page 12: "Sometimes a seller has extra timber to get rid of," said their father. "Just wait, and he'll go away."

- **Picture:** the old farmer by the fire in his armchair, a blanket on his knees, giving gentle advice to the sawmill brother, who sits on a stool turning his cap in his hands.
- **Taps:**
  - the fire crackles;
  - the father pats his son's hand ("there, there");
  - the kettle steams.
- **2nd:** none.

### Page 13: "So they waited, but all summer long, the sneaky seller kept coming back."

- **Picture:** a row of three arched market scenes (early, middle and late summer), laid out like the chores strip in Part One, page 10. The seller grins in every one, and the mountain behind gets barer in each.
- **Taps:** tap a scene and the seller in it winks.
- **2nd:** none.

### Page 14: "Then one hot morning, the water wheel creaked, groaned and stopped."

- **Picture:** **inside the sawmill**, from the same angle as the broken cog in Part One, page 23. Summer green through the opening, the saw stopped halfway through a log, the sawmill brother scratching his head.
  - The page uses Part One's machine border, with its chain **stopped**, as on Part One, page 23.
- **Taps:** "creak… groan…"; he scratches his head.
- **2nd:** **the mill diagram** (Part One, page 9).

### Page 15: "Its paddles were jammed full of carp!"

- **Picture:** outside, close up: the wheel stuffed with flapping, goggle-eyed carp (Part Two's carp), the green river crowded behind. The sawmill brother and the young man stare.
- **Taps:** tap a carp and it wriggles (from the script); a carp goes "bloop".
- **2nd:** **the mill diagram, jammed**. If the paddles can't move, nothing else can.

### Page 16: "Every morning the brothers scooped out the carp, and the young man took them to market, where suddenly everyone wanted fish."

- **Picture:** two scenes side by side:
  - dawn at the wheel, the brothers scooping carp out with nets;
  - the young man's busy market stall piled with fish, with a painted sign of the king's fish feast behind it (a wink at Part Two).
- **Taps:**
  - a net scoops and a carp flips into the bucket;
  - the queue shuffles forward;
  - coins clink.
- **2nd:** **the balance**: a carp in one pan, coins in the other.

### Page 17: "Bit by bit, there were fewer carp, the river ran clear, and the water wheel splashed round and round again!"

- **Picture:** the full-size version of Part Two's farm window on page 25. The wheel turns in a clear blue river, the saw sings through a log, and the sawmill brother cheers.
- **The big "fix it" tap** *(Part One brief)*:
  - the page opens with one last carp in the paddles and the wheel still;
  - the child taps the carp, it pops out, and the wheel starts;
  - the machine border's chain starts running, like fitting the new cog in Part One, page 24.
- **2nd:** "Fewer Every Week". A chalk tally on the sawmill wall, with fewer carp scooped out each week.

### Autumn (season page)

- **Picture:** Part Two's Autumn frame (the wheat, the hay cart, the big tree). The plump flock and the littlest turkey sit where Boots sits in Part Two. See continuity note C1.

### Page 18: "In autumn, the young man's turkeys were big and plump, and the saplings had grown tall around them."

- **Picture:** the flock strutting among saplings now taller than the young man, the roost behind them, golden leaves on the ground. The littlest turkey is now the loudest.
- **Taps:**
  - the littlest turkey gives a huge "GOBBLE!";
  - the flock struts;
  - leaves fall.
- **2nd:** none. **(extra)** "How Tall They Grew": a sapling measured against the young man in spring (knee-high) and in autumn (over his head).

### Page 19: "At market, people queued all the way round the square to buy a turkey for their feast."

- **Picture:** the market square with a long queue winding all the way round. It is made of cooks from the lords' halls (each in their lord's colours: a treat for re-readers) and townsfolk with baskets. The painted sign of the king's turkey feast hangs behind.
- **Taps:** the queue shuffles forward one step; a turkey gobbles; coins clink.
- **2nd:** **the balance**: many people and a few turkeys, so one turkey outweighs a heap of coins.

### Page 20: "That night, he counted the coins under his tree: money he had earned all by himself."

- **Picture:** under his tree by lantern light, **the purse** spilling coins into his lap. The dream farm from Part Two, page 2, floats above him, drawn bigger and sharper: closer than before.
- **Taps:**
  - coins clink;
  - the dream farm glows;
  - the lantern flickers.
- **2nd:** "Saving for a Farm". A jar marked up to 100 and now partly full: no number on the coins, only the 100 at the top, as the script asks.

### Page 21: "Luckily, grain was cheap that year, so the brothers bought plenty to last the winter, for the turkeys too."

- **Picture:** the brothers' cart loaded with grain sacks in the market square. Behind it is a grain store with a cat peeking out (thanks to Boots and the rats).
  - It should be **the market town's own grain store**, with its own cat, as on Part Two, page 35. The royal grain store is far away in the east. See note C6.
- **Taps:** a sack thumps onto the cart; the cat peeks out and mews; a turkey pecks the spilled grain.
- **2nd:** "Grain Until Spring". A row of sacks, one for each month until spring.

### Page 22: "One day, the young man looked north and saw the mountain growing barer and barer."

- **Picture:** the young man on a hilltop, shading his eyes. In the distance, the mountain is stripped halfway up, drawn to match Part Two, page 38.
- **Taps:** tap the mountain and a far-off tree topples ("chop… chop…", as in Part Two, page 38).
- **2nd:** none. **(extra)** Part Two's "The Mountain, Then and Now".

### Page 23: "Without trees, the rain will wash the soil away, and nothing new can grow," he said.

- **Picture:** close up on the bare slope in the rain, with rivulets carrying mud down past stumps into a brown stream (the stream that runs under the bridge on page 27).
- **Taps:** the rain falls harder; mud trickles.
- **2nd:** "Roots Hold the Soil". Two hillsides in the rain: on one, roots hold the soil; on the bare one, the soil washes into the river.

### Page 24: "And that's where the sneaky seller's cheap timber comes from!"

- **Picture:** the kingdom map with a line of log carts (Part Two's ox and log cart) trailing from the bare mountain down the road to the market, where the sneaky seller is waiting. In a round window (the farm window, which always looks in on the farm), the young man's face lights up, finger raised.
- **Taps:** the log carts trundle along; "Aha!" with a sparkle.
- **2nd:** "Two Ways to Harvest a Forest". Cut one and plant one (Part One, page 15's diagram) beside cutting everything down.

### Page 25: "He left his best turkeys in his brothers' care, and the sawmill brother built them a snug winter barn from the boards nobody bought."

- **Picture:** the clearing. The sawmill brother hammers the golden boards from page 11 into a cosy turkey barn; the farm brother carries in sacks of cheap grain; the turkeys peer out, the littlest at the front.
- **Taps:** hammer "tap tap"; a turkey pops its head out ("gobble?").
- **2nd:** none.
- **Echo:** this barn should be the one in Part Two's farm window on page 36. See note C4.

### Page 26: "So he packed his bag and set off north to warn them."

- **Picture:** the kingdom map:
  - a new line of the young man's boot prints leaving the farm toward the bridge and the mountain;
  - Boots's journeys from the same year drawn faintly;
  - the compass rose;
  - a round window of the brothers waving him off at the gate.
- **Taps:** the boot prints walk along the line; the brothers wave; the compass turns.
- **2nd:** none. **(extra)** a compass rose with the arrow pointing north, answering Part Two's southwest one on page 6.

### Page 27: "At the bridge to the northern lands, two robbers blocked the way."

- **Picture:** wide and side on. **The bridge** over the muddy creek, the half-bare mountain behind, the robbers planted on the bridge with arms crossed, and the young man walking up with his bag.
- **Taps:**
  - the short robber's hat slips over his eyes (he can do it again and again);
  - the bridge creaks.
- **2nd:** none.

### Page 28: "Give us your coins," they growled, "or into the mud you go!"

- **Picture:** a low angle, so the robbers loom (comically). The young man clasps his hands tight under his chin (his turkey money is safe in his pocket); the gloopy creek bubbles below.
- **Taps:** the short robber's growl comes out as a squeak; the mud goes "blorp".
- **2nd:** none.

### Page 29: "There was a tussle and a tumble, and SPLAT!"

- **Picture:** a cartoony dust cloud with arms, legs and hats poking out, and the young man flying over the railing into the mud.
- **When the page opens:** dust cloud, then the flight, then a big mud splash.
- **Shout:** "SPLAT!" set large and red, like "SCOOP!" in Part Two.
- **Taps:** replays the tumble.
- **Reduced motion:** shows the last moment, without the flight.
- **2nd:** none.

### Page 30: "The young man was so covered in mud that he didn't even look like himself."

- **Picture:** close up in the creek: a mud-covered figure with two blinking eyes and one muddy hand up. The robbers peer down from the bridge, puzzled.
- **Taps:**
  - he blinks;
  - a frog hops onto his head ("ribbit");
  - mud drips.
- **2nd:** none.

### Page 31: "Just then, a grand golden carriage came rumbling up the road."

- **Picture:** looking down the road: Part Two's royal carriage with flags flying, the king and princess peering out of the window, and Boots riding on the roof. It is the first time we see Boots since page 1.
- **Taps:** the wheels rumble; the flags flutter; Boots on the roof waves his tail.
- **2nd:** none. **(extra)** Part Two's "The Royal Coach".

### Page 32: "The royal guards charged forward, and the robbers ran away as fast as their legs could carry them."

- **Picture:** wide: guards on horseback charging across, and the robbers scrambling away in a dust cloud, their big hats left spinning on the bridge.
- **Taps:** hooves clip-clop; the robbers' legs whirl; a hat spins.
- **2nd:** none.

### Page 33: "And down from the carriage roof leapt Boots!"

- **Picture:** Boots sitting on the carriage roof, as on page 31, and the young man's muddy face breaking into a huge grin, his arms flung wide.
- **The big tap** *(Part One brief)*: tap the young man (or Boots) and Boots leaps from the roof in a great arc and lands in a muddy hug ("splodge!"). Boots is drawn at one scale (`BOOTS33`) on the roof, in the air and in the hug, so he never shrinks. It can be played again and again: Boots sparkles back onto the roof, clean, each time.
- **2nd:** none.

### Page 34: "Your Majesty," said Boots with a bow, "this is the Prince who sent you all those gifts!"

- **Picture:** the king and princess, down from the carriage, gaze in wonder at the muddy young man, who blinks. Boots bows exactly as he bowed in Part Two, page 12.
- **Taps:** Boots bows; the young man blinks; the king's eyebrows rise.
- **2nd:** none.

### Page 35: "The king gave him a fine new set of clothes, and once he was washed and dressed, he looked every bit a prince."

- **Picture:** full length: the young man standing tall in a velvet cape and fancy tunic. Boots gives a paws-up.
- **The swap** *(Part One brief)*: the page opens with him muddy for a moment, then a sparkling splash of clean water hides the change, and he is dressed. The water comes from a barrel on the carriage, because the creek is muddy.
- **Then the princess** peeks out shyly and smiles, done the same way as her first meeting with Boots (Part Two, page 12).
- **Taps:** replays the splash; the princess smiles.
- **2nd:** none. **(extra)** "A Fine New Set of Clothes": the cape, tunic and belt drawn as a labelled fashion plate.

### Page 36: "And where were you headed, young Prince?" asked the king.

- **Picture:** close on the carriage window: the king leaning out, curious, with the princess just behind him.
- **Taps:** the king strokes his beard ("hmm?"); the princess peeks.
- **2nd:** none.

### Page 37: "North, Your Majesty, to see who is cutting down all the trees on the mountain."

- **Picture:** from behind the group, looking past the bridge to the bare mountain, the young man pointing. Boots looks too.
- **Taps:** tap the mountain and a tree topples (as on page 22).
- **2nd:** none.

### Page 38: "Why, so am I," said the king. "Come, ride with us!"

- **Picture:** at the carriage door, the prince climbing in beside the princess and Boots hopping up onto the roof.
- **Taps:** the door swings; Boots hops; the princess makes room.
- **2nd:** none.

### Page 39: "But Boots leapt down and raced ahead, as cats love to do."

- **Picture:** wide: the carriage rolling north over the bridge, and Boots dashing far in front, tail held high.
- **Taps:** Boots zooms off; the carriage rumbles; a robber's forgotten hat floats past in the creek.
- **2nd:** none.

### End page

- **Picture:** dusk on the north road. The carriage's lamps glow, the bare mountain lies ahead, and tiny lights mark the woodcutters' camp: a teaser for Part Four. Boots is far ahead.
- **Words:** "End of Part Three", "Next: Part Four", and a link back to the contents.
- **2nd:** "The Same Year, from Both Sides". Boots's three favours (a turkey for the king, a carp, a bag of rats) beside the young man's three (turkeys to sell, carp to sell, cheap grain), joined by lines.

## 4. Continuity: decisions needed before drawing

Part Three's notes say **Boots is not at the farm at all** while he's away, and that the two stories meet at the bridge. Several Part Two pictures disagree:

- **C1. Part Two's Summer and Autumn season pages** show Boots sitting at the farm (by the river, and in the wheat).
- **C2. Part Two, page 17** shows Boots and the young man together on the farm's riverbank by the carp.
- **C3. Part Two's end page** shows the young man at home under his tree as the coach comes up the road. In Part Three he has already left for the north and meets the coach at the bridge.
- **C4. Part Two, page 36** (the farm window) shows a **red** barn. Part Three, page 25 has a new barn made of the golden unsold boards, and the script says the two pages match.
- **C5. Part Two, page 16** (the farm window) already shows turkey **chicks**; in Part Three they arrive on page 9. It also shows the farmhouse behind him, while Part Three puts the pen on the sawmill land.
- **C6. Page 21** says "the royal grain store", which on the map is far away in the east. The plan uses the market town's grain store instead (Part Two, page 35 puts a cat on every grain store).
- **C7. The bridge on the map** is right beside the sawmill, over the big river, which makes the young man's journey north only a few steps. The plan suggests moving it north to the foot of the mountain, over a muddy creek coming down from the bare slope, in both Parts.

Suggestion: fix C1–C5 and C7 in Part Two (each is a small change to one picture). Agree with the Part Two Claude who makes them, so two sessions aren't editing `part-2.html` at once.

## 5. Phases

Each phase ends with the checks below and preview pictures, and is committed to the working branch. Nothing goes live until the whole part is done, as with Part Two.

| Phase | What |
|---|---|
| 0. Groundwork | `part-3.html` with all 44 screens as labelled sketches, the cover, the season and end pages, and the bookmark. |
| 1. Shared pieces | Everything in section 2. |
| 2. Spring | Cover, Spring, pages 1–9. |
| 3. Summer | Summer, pages 10–17. |
| 4. Autumn at home | Autumn, pages 18–26. |
| 5. The bridge | Pages 27–39 and the end page. |
| 6. Finish | Part Two fixes (if agreed); the contents page ("Part Three", 39 pages); Part Two's end page links to Part Three; publish to `main` and send the live link. |

## 6. Checks for every phase

- **Each picture against its words:** the right season, the right people, and Boots only where he should be *(Part One brief)*.
- **Every page has:**
  - a crowned robin standing on something;
  - working taps, each one playable again and again;
  - nothing to tap inside the second pictures;
  - second-picture labels at sizes 22–25.
- **Picture swaps** (page 35) hidden behind a splash or sparkle, never a ghostly fade *(Part One brief)*.
- **Every page turned with no errors**, on landscape tablet, portrait tablet and phone; with reduced motion; with the bookmark; and at speed on a slow tablet (the 3D mill page especially).

## 7. Open questions

1. **Margin Boots** (raised by both Claudes). He is away from page 1 to page 30. Options:
   - keep him in the margin as the storyteller;
   - leave only his paw prints until he returns on page 31. This is recommended: his return lands harder.
2. **The Part Two fixes (C1–C7):** make them, and who makes them?
3. **Page 6:** show the turkeys in a thought cloud? Recommended: yes.
4. **Second pictures:** follow the script (15 diagrams), plus the few marked **(extra)**? The bridge pages read faster with no diagram.
5. **Taps inside diagrams** (from the Part One brief): Part Two's rule is none. Recommended: keep Part Two's rule.
6. **Diagram titles** (from the Part One brief): Part Two's plain style ("How a Telescope Works"). Recommended: yes, since Part Three follows Part Two.
7. **The littlest turkey** carrying the gags while Boots is away (from the Part One brief). Recommended: yes, but as a background character who never steals a page.
8. **Title:** keep "Meanwhile, Back on the Farm"?

## 8. Gags

From the Part Two Claude's brief, `part-3-gags.md`. Aaron chose pages 3, 18
and 30 for the first pass.

**How they work:**
- One tap on each page plays a gag lasting 4.8 seconds, with a word on every beat.
- A tap while it plays does nothing, and it plays again afterwards.
- With reduced motion, only the words show.

**The three gags:**
- **Page 3, "It's behind you!"** (tap the farm brother):
  - He looks for turkeys in the woods ("hmm…", "I don't see any…"), while the turkey by the tree ducks ("shh!").
  - He turns back. A second turkey rises behind him from the straw bales, tail fan first, then its head: "GOBBLE!".
  - He jumps and his hat flies up ("whoa!"). The turkey sinks out of sight.
  - The brief hid it behind the fence, but the fence is far back in the picture, so two straw bales were added behind him. The robin now sits on the bales.
- **Page 18, the loudest turkey** (tap the littlest turkey or the fox):
  - The fox rises out of his bush ("sniff, sniff…").
  - The littlest turkey stretches tall and gobbles ("GOBBLE!"). The bush shakes and leaves blow off the sapling.
  - The fox's eyes go wide, his ears go flat, and he drops into the bush ("yikes!"). Only the white tip of his tail pokes up, quivering.
  - The turkey puffs up with its tuft springing ("gobble."), and the fox peeps back up.
  - The fox and his bush are drawn a little bigger so the gag can be read.
- **Page 30, ribbit** (tap the frog):
  - The frog hops onto his head ("boing!"). He rolls his eyes up and blinks ("blink, blink").
  - The frog leans down: "ribbit?".
  - A full second later he answers, very seriously: "ribbit.". A mud bubble pops at his mouth, and the frog jumps and blinks.
  - It hops back to its lily pad: "splosh!", with mud drops and a ring of ripples.

The rest of the brief's list (pages 8, 9, 12, 15, 21, 25, 28, 35 and 39) waits
for Aaron: see `part-3-gags.md`, section 3.

## 9. The second pictures, reviewed

From the Part One Claude's diagram review. Aaron's decisions:
- No tap-to-enlarge.
- The still picture carries the idea; movement is never needed to understand it.
- No taps inside second pictures.

**Readable at real size.** On an iPad held sideways a second picture is about
230 pixels wide, so:
- Step numbers are one style everywhere, `stepTag`: a circle with the numeral
  at 24. This covers pages 6, 25, 28, 29, 30, 33, 35 and 39.
- No label is under 22.
- Labels are fewer and shorter (pages 3, 23 and 31).
- Small things are bigger: page 6's bugs, weeds and poo; page 15's carp;
  page 25's turkeys; page 29's figures; page 32's horse.

**One water look.** `vigWater` gives a wavy top edge, ripple marks and a colour
that is never the ground's. It is used on pages 14, 23 and 27–30. Page 28's
stream and page 36's creek match it.

**Page by page:**

| Page | Change |
|---|---|
| 3 | A real snood, hanging over his beak, drawn in this picture only, with two small heads: calm and showing off. |
| 5 | The farmhouse has a roof, and his tree is marked. |
| 8 | Rungs start well above the fox's reach, with bare pole below. See below for the main pictures. |
| 10 | Two balances: one board against one coin, level, "fair"; the whole pile against one coin, tipped down, "too cheap!". |
| 11 | Retitled "Not One Sold". |
| 13 | "What Really Happened": early, mid and late summer. The seller's pile grows and the mountain behind gets barer. |
| 14 | New, "How the Mill Works". Water pushes the paddles, then wheel, cogs, saw, with turning arrows: "turns, turn, cuts!". Same chain as page 15. |
| 18 | A slim young tree, still taller than him. |
| 21 | Part One's snowflake, and a tag: "one coin a sack". |
| 23 | Clear and muddy water labelled; a fine net of roots; gullies, bold arrows and a soil fan on the bare hill. |
| 24 | The "a whole pile, one coin" sign; years 1–3 (a few logs every year against one big pile, then nothing). |
| 25 | The unsold boards in a pile beside each step, shrinking. |
| 26 | The green arrow starts at the compass's edge. The sun rises in the east and sets in the west. |
| 27 | "missing plank!" in clear space; "very muddy" off the sheet's edge. |
| 28 | The bare mountain, its stream down to the bridge, numbered along the water: "the mud comes from the mountain!". |
| 30 | Knee-deep mud halfway up his legs; labels below the mud. |
| 34 | Three rat tails and a nose. |
| 36 | The creek drawn as water; the road on to the mountain dashed; the city as three towers. |

**Page 8's main pictures.** The fox could reach the bottom perch, so the roost
everywhere (the cover and pages 8, 9 and 18) has changed:
- It is taller (`ROOST_H` 360).
- Its perches sit higher (`ROOST_RUNGS`).
- Its braces are lower.

On page 8 the climbing fox is smaller and only gets a little way up the bare
pole.

**Left for Aaron:** screen readers hear "A second picture" before each one.
That is shared code, so it is unchanged.

## 10. Aaron's notes after the diagram review

- **Cover:** a whole turkey, tail fanned, struts in the bottom right-hand corner (the old fan had no head).
- **Spring page, pages 5 and 6:** a butterfly to tap (it flutters about) and a water wheel that stands still until it is tapped. The cover and pages 7, 9 and 18 keep a still wheel.
- **Page 2:** the waving gag is now a strongman gag: he flexes, his bicep pops ("boing!"), the blue tit is knocked flying, and his arm sags ("Right… ish.").
- **Page 8:** the fox peeks out of the bush, its tail behind and its paws over the leaves.
- **Page 9:** tap a mother hen and all the turkeys and chicks scamper about.
- **Carp:** orange everywhere in Part Three (Summer page, pages 14 to 17, and page 39's second picture).
- **Page 10:** the stranger's timber is a heap of cheap boards, with a queue of customers waiting with trolleys. His timber is boards on pages 10, 12, 13 and 24 too.
- **Page 13:** the bite out of the mountain grows from early to late summer; the cuts on pages 16 to 22 grow on from it.
- **Page 14:** carp all the way round the wheel, like a Ferris wheel.
- **Page 21:** the "grain is cheap" sign is gone (the second picture still says one coin a sack).
- **Page 28:** "Give us your coins", in the book and in the Google Doc.
- **Pages 27 to 34:** no purse and no bag: he no longer clutches anything.
- **Page 33:** see page 33 above.
- **Page 38:** Boots's head sits closer on his shoulders in his leaping pose (which also shortens it on page 33).

## How this plan changed in review

- **First draft:** followed the script line by line.
- **First critique:**
  - Too many pages in the same few places (three under the tree at the start; thirteen at the bridge) → each page now has its own camera angle.
  - Several Part Two pictures contradict Part Three → section 4.
  - Page 1's Boots had boots on; he doesn't get them until Part Two, page 4 → fixed.
- **Second critique:**
  - The quiet pages felt thin → clues for re-reading (the mountain going bare behind the market, the muddy creek, the cooks in their lords' colours, the feast signs).
  - Ideas not in the script are now marked **(extra)**, so they can be cut without touching the script.
- **Part One brief merged:**
  - the "fix it" taps on pages 17, 33 and 35;
  - taps that play again and again;
  - the littlest turkey;
  - the size of the mill;
  - hiding picture swaps.
