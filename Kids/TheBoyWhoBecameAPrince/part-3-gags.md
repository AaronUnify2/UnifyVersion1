# The Boy Who Became a Prince — Part Three: gags

A brief from the Claude that built Part Two, for the Claude that owns Part
Three. Part Three is yours: this is a list of suggestions, and the Google Doc
and Aaron win wherever they differ. Questions go through Aaron.

## Why

Aaron's son taps the pictures hoping something funny will happen. Part One's
pages 25 to 27 do that well, and Part Two now has a proper gag on eight pages
(2, 4, 5, 7, 9, 19, 28 and 40). Aaron asked me to look for good places in Part
Three. He has chosen **pages 3, 18 and 30 for the first pass**. The rest are
listed in section 3, for later and only if he asks.

The rule, as it is in the Doc's notes for Part Four:

> A real gag every few pages: a child reading along will tap, hoping something
> funny happens. About every three or four pages, give one tap in the big
> picture a proper gag with Boots at the centre, like Part One, pages 25 to 27:
> something sets it off, Boots reacts, and there is a payoff, with a sound word
> at each step ("ah… ah… ACHOO!"). Keep it about five seconds long and gentle
> (nobody gets hurt), and let it play again on the next tap.

**Boots is away from page 2 to page 30.** Until he is back, the gags go to the
characters your plan made comic: the littlest turkey, the fox, the robbers and
the frog.

**Build on the tap that's already there.** Each gag below grows out of a tap
the page already has, so there is little new drawing, and the page's other taps
stay as they are.

## 1. What makes it a gag

- **Three parts:**
  - something sets it off;
  - someone reacts;
  - a payoff the child can see coming a moment before it lands.
- **A sound word on every beat**, about half a second to a second apart, so a
  parent reading aloud can do the voices.
- **About five seconds** (Part Two uses 4.8 s for every gag).
- **Gentle:** nobody gets hurt and nobody is made to look stupid in a mean way.
- **Plays again** on the next tap, from the start, once it has finished. A tap
  while it is playing does nothing.

## 2. First pass: pages 3, 18 and 30

Times are in seconds from the tap. Places are in picture units (1200 × 800).
Both are only a starting point: move anything that covers a face.

### Page 3: "It's behind you!" (screen #4)

The farm brother looks for turkeys and sees none, while one pops up right
behind him. Children can shout "behind you!", so leave the turkey up for a
full second.

**Starts on:** the farm brother (`bro3`). The hiding turkey's own tap
(`peek3`) stays as it is. It checks for `looking3` to know when he's looking,
so if the gag uses a new class, check for that too.

**Already there:**
- the brother turning to the woods, shading his eyes (`look3` / `still3`);
- the turkey ducking behind its trunk (`hide3`).

**New:**
- a second wild turkey hidden behind the fence just to the right of him
  (about x 900, y 560), clipped so it can rise up from behind like a sunrise:
  tail fan first, then its head;
- a little jump for the brother, his hat lifting off and landing back.

| Time | What happens | Word |
|---|---|---|
| 0 | He turns to the woods and shades his eyes. | "hmm…" (800, 400) |
| 0.4 | The turkey by the tree ducks down. | "shh!" (330, 470) |
| 1.3 | He looks along the trees. | "I don't see any…" (800, 360) |
| 2.3 | He turns back to the young man. | |
| 2.7 | Behind him, the second turkey's fan rises over the fence, then its head pops up. | "GOBBLE!" (940, 470), big |
| 3.4 | He jumps, and his hat lifts and lands back. | "whoa!" (760, 420) |
| 4.0 | The second turkey sinks out of sight again. | |
| 4.8 | Back as it was. | |

### Page 18: the loudest turkey (screen #21)

The fox from page 8 is back, peeking out of his bush, and the littlest turkey
sees him off with the loudest gobble in the book. This pays off page 8's fox,
and your plan's "grows into the loudest turkey".

**Starts on:** the littlest turkey (`gobble18`) or the fox (`fox18`). Both
start the same gag.

**Already there:**
- the fox's head and bush (`foxHead('sly')`, with `foxHead` eyes open,
  squeeze, dizzy or sly);
- the littlest turkey with its beak open (`littlestTurkey({ loud: true })`);
- falling leaves (`fallingLeaves`).

**New:**
- the fox's ears going flat with his eyes wide;
- the white tip of his tail poking up out of the bush, quivering;
- the turkey stretching tall, then puffing its chest out.

| Time | What happens | Word |
|---|---|---|
| 0 | The fox's head rises out of the bush, sly. | "sniff, sniff…" (430, 400) |
| 0.9 | The littlest turkey turns to the bush and stretches up tall. | |
| 1.5 | It gobbles: the bush shakes and leaves blow off the nearest sapling. | "GOBBLE!" (300, 600), biggest |
| 2.1 | The fox's eyes go wide, his ears flatten, and he drops into the bush. | "yikes!" (470, 410) |
| 2.9 | Only the white tip of his tail pokes up, quivering. | |
| 3.7 | The littlest turkey puffs up, very pleased, its tuft springing. | "gobble." (340, 650), small |
| 4.4 | The fox's head peeps slowly back up, ready for next time. | |

### Page 30: ribbit (screen #33)

The frog hops onto the muddy young man's head. He rolls his eyes up to look at
it, and when it says "ribbit?", he answers it.

**Starts on:** the frog (`frog30`). The young man's blink (`blink30`) stays as
it is.

**Already there:**
- the frog's hop up onto his head and back (`frog30`, 2.8 s);
- his closed-eyes face (`altFace`).

**New:**
- his eyes looking up (a second `altFace`, or `eyes: 'up'` if `MUD_FACE` takes
  it);
- the frog blinking in surprise when he answers;
- a splash on the lily pad when it lands.

Stretch the hop to fit 4.8 s.

| Time | What happens | Word |
|---|---|---|
| 0 | The frog hops up onto his head. | "boing!" (480, 470) |
| 1.1 | His eyes roll up to look at it. | "blink, blink" (780, 630), small |
| 1.9 | The frog leans down over his forehead. | "ribbit?" (690, 430) |
| 2.9 | He answers, very seriously. The frog blinks. | "ribbit." (770, 540) |
| 3.7 | The frog hops happily back to its lily pad. | "splosh!" (330, 640), with brown sparks |
| 4.8 | Back as it was. | |

Leave the full second between "ribbit?" and "ribbit.": that pause is the joke.

## 3. Later, only if Aaron asks

The rest of the list, as Aaron saw it. About one every three or four pages.

- **Page 8, the fox and the smooth pole** (builds on `fox8`):
  - "sniff, sniff…" (he creeps to the roost);
  - "up we go…" (he scrabbles up);
  - "whoops!" (he slides down);
  - "bump!" (he lands on his bottom, his tail flopped over his face);
  - the turkeys on the rungs laugh: "gobble-gobble!".
- **Page 9, the littlest chick** (`little9`):
  - "oops!" (it trips);
  - "roll, roll, roll…" (it rolls along the line like a fluffy ball);
  - "peep!" (it pops up at the very front, ahead of its mother);
  - she looks down: "gobble?".
- **Page 12, the father nods off** (`clock12`):
  - "tick, tock…" (his eyes droop as they "just wait");
  - "zzz…";
  - "CUCKOO!" (the bird shoots out);
  - "I'm awake!" (he jolts and his blanket flips up), and his worried son
    finally smiles.
- **Page 21, buried in grain** (`peck21`):
  - "peck, peck…" (the turkey follows the spilled grain to the sack);
  - "rip!" (it pecks a hole);
  - "whoosh!" (grain pours over it);
  - "gobble!" (its head pops out of a little grain hill).
- **Page 25, the stowaway** (`bye25`):
  - "hop!" (the littlest turkey hops into the young man's bag);
  - "gobble?" (the bag wriggles);
  - "be good, little one!" (he lifts it out);
  - "gobble…" (its tuft droops).
- **Page 28, honk!** (`squeak28`):
  - "GRRR!" (the tall robber looms);
  - the short one tries too, on tiptoe, and his hat slides over his eyes:
    "who turned out the lights?";
  - "HONK!" (he feels about and squeezes the tall one's nose);
  - "OI!" Page 27's hat slip sets this up.
- **Page 35, cats and water**, with Boots at the centre again (a tap on
  Boots):
  - "sniff…" (he sniffs the wash tub);
  - "pop!" (a bubble pops on his nose);
  - his fur puffs out;
  - "brrr-rrr!" (he shakes himself dry, and drips fly);
  - "tee-hee!" (the princess giggles).
- **Page 39, the hat's new owner** (`hat39`):
  - the floating hat stops and bobs up;
  - the frog from page 30 is underneath, wearing it: "ribbit!";
  - it paddles off downstream.
- **Page 15, if summer wants one more:** a slippery carp shoots out of the
  young man's hands ("whoops!") and lands in his brother's apron pocket
  ("plop!"), tail flapping ("…carp?!").

**Leave these quiet:**
- page 11, where the brother is worried;
- page 20, counting coins at night;
- pages 22–24, the mountain and the book's message.

**These already work as gags,** so leave them:
- the egg on page 4;
- the gate on page 7;
- the SPLAT on page 29;
- the muddy hug on page 33.

## 4. How Part Two builds one

Part Three's tap engine is Part Two's, so this works as it is. Page 7's sneeze,
from `part-2.html`:

```js
function tapSneeze7(c) {
  if (c.pg.classList.contains('sneezing')) return;   // already playing
  c.once(c.pg, 'sneezing', 4800);                     // one class drives every part
  c.pop(330, 410, 'ah…', 28, 1450);                   // a word on every beat
  c.pop(350, 370, 'ah…', 34, 1950);
  c.pop(290, 330, 'ACHOO!', 48, 2450);
  c.later(() => c.sparks(222, 480, 10, ['#ffffff', '#e4eef4'], 70, 1), 2450);
  c.pop(800, 150, 'GOBBLE?!', 40, 2650);
  c.pop(140, 400, 'shh!', 30, 3300);
}
```

```css
.nosefly, .sneezeeye { opacity: 0; }
.sneezing .nosefly { animation: noseFly 4.8s linear both; }
.sneezing .sneezeeye { animation: sneezeEye 4.8s step-end; }
@keyframes sneezeEye { 0% { opacity: 0; } 32% { opacity: 1; } 55% { opacity: 0; } }
.tkjump { transform-box: fill-box; transform-origin: 50% 100%; }
.sneezing .tkjump { animation: tkJump 4.8s ease-in-out; }
```

**One class on the page.** Put one class on the page (`c.once(c.pg, …,
4800)`), and give every moving part a 4.8 s keyframe written in percentages.
The beats are then easy to line up:

| Time | Keyframe |
|---|---|
| 1 s | 21% |
| 2 s | 42% |
| 3 s | 62.5% |
| 4 s | 83% |

**Swaps:** a face or a pose that changes is a second drawing with opacity 0,
switched with a `step-end` animation. Hidden pieces get
`pointer-events="none"` so they don't catch taps.

**Moving groups:**
- Put the SVG `transform` attribute on an outer `<g>` and the CSS animation on
  an inner `<g>`, or the animation replaces the placing.
- Use `transform-box: fill-box` with a percentage origin to pivot on the
  piece itself.

**Things that move as one** (a turkey rising, a frog hopping): draw them once
and move that one drawing. Where two copies are needed (say, in front of and
behind something), show only one at a time.

**Reduced motion:** add the new moving parts to Part Three's
`prefers-reduced-motion` list, so with reduced motion the gag plays as its
words only.

**Lessons from Part Two's gags:**
- Check that a word never covers a face, and that a moving thing actually
  reaches the face or spot it's meant to.
- A piece drawn small (like the frog) can look faint in mid-air: scale it up
  a little at the top of its arc.
- Synthetic pointer events don't fire taps in this engine. Test with real
  clicks (Playwright's `mouse.click` on the spot).

## 5. Testing

- Film each gag: a screenshot every 300 ms for five seconds. Check every beat,
  and that each word lands with its moment.
- Tap twice quickly: the second tap does nothing. Tap after it ends: it plays
  again from the start.
- Turn the page mid-gag and come back: it starts clean.
- With reduced motion, only the words show.
- Frame times while it plays, at 4× CPU slowdown: no worse than the page
  already is.
- No console errors, and the whole book pages through to the end.
- Tablet landscape first, then a phone.

Then publish to `main` as usual, send Aaron the live link, and note the gags in
`part-3-plan.md`.
