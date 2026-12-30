# Build brief X-01: things in the hand

Written 29 December 2026 from Matt's direction in the design chat. It belongs to no level: it is engine work that every level will use. Status: **proposal until Matt pastes the prompt.** Work on branch `split`.

## 0. What Matt wants

1. *Der Juden Spiegel* stays what it was: a printed pamphlet, not a bound book. A leather-bound version was modelled, and he turned it down for this title because it "steps out of the specific history I want to keep".
2. Instead, an interactive object the player can hold, turn over and open.
3. The real goal: **reusable objects**. Agrippa will meet many books, pamphlets, letters and sheets. Adding one should mean adding its pictures and an entry in a list, not writing code.

## 1. The decision: Three.js for the object, HTML for the words

**The object is drawn in Three.js, by the game's own renderer.** CSS 3D transforms can turn flat cards, but they cannot curl a page, light it by a candle, or take a model such as the bound book. CSS would also give every object a second look, apart from the game's.

**The words are HTML over it:** caption, reading panel, key hints. They stay sharp, can be translated, and can be made larger.

- **One WebGL context.** Do not make a second renderer. Give the viewer its own `THREE.Scene` and camera, drawn over the finished frame after `render()`'s last pass, with only the depth cleared.
- **Outside the game's `scene`.** The save counts that scene's objects. Nothing here may be added to it.
- **Not through the hatch pass**, which would cut lines across small print. Match the game by palette, light and paper instead. Try it and show Matt.
- **It costs nothing when closed.** Build an object when it is first opened. Free its pictures and geometry when it is put down.

## 2. The kinds

Each kind is made in code from a few sizes. Only the bound book uses a model.

| Kind | What it is | How it opens | First use |
|---|---|---|---|
| `sheet` | One leaf, printed on one or both sides | Turns over | Dürer's prints, the wolf broadsheet |
| `letter` | One sheet folded in three each way, sealed or not | Unfolds panel by panel; the seal cracks once | Jakob's letter for Tuviah |
| `pamphlet` | Folded sheets sewn through the fold, no cover: the title leaf is the outside | Leaves turn, and curl as they go | *Der Juden Spiegel* |
| `book` | Boards, spine, clasp, page block | Clasp, then board, then leaves | *The Ship of Fools*, once bound |

Later, not now: `roll`, `cards`, `layered` (the cut-paper woodcut from the bound-book model, kept for something imagined or enchanted, never for a real title).

**How a leaf bends.** A leaf is a grid about 24 strips wide, bent as if round a cylinder that rolls from the free edge to the spine. It is not a flat card on a hinge. Lying open, leaves rise a little from the fold. At most three leaves move at once. The rest are two still blocks, left and right, whose thickness changes as leaves turn.

**Paper.** Slightly uneven edges, faint laid lines, foxing, and show-through from the other side at low strength. Made once in code and shared by every object.

## 3. The list

One file for each level: `levels/<level>/data/ephemera.json`, read by the build as `voice.json` is. An entry:

```json
"spiegel": {
  "kind": "pamphlet",
  "title": "Der Juden Spiegel",
  "caption": "Johannes Pfefferkorn. Title woodcut, dated 1507 in the block.",
  "size_mm": [150, 200],
  "leaves": 33,
  "wear": 0.3,
  "pages": {
    "1r": { "img": "spiegel-1r.jpg" },
    "26r": { "text": "spiegel-p51.json" }
  },
  "source": "where each picture came from, and its licence",
  "licence": "what the game has made up"
}
```

- Pages are named as a librarian would: leaf number, then `r` (front) or `v` (back).
- **A page with no picture is set in old type** (Matt, 29 December): real words from the book itself, in a Schwabacher, subtly faded and uneven, with a little show-through. `text` on a page holds the words. **Never invent text and show it as the author's.** A page with neither picture nor text gets the same type too faded to read.
- **The type is Schwabacher, not Fraktur.** Schwabacher was the usual German book type of the time; Fraktur came a few years later, so `UnifrakturCook`, which the game uses for headings, is not for these pages. The font is ready: `source-assets/ephemera/fonts/yswab-web.woff2`, with its notice. `source-assets/ephemera/page-ink.js` draws a leaf with it, as in the sample Matt was shown. Draw each page to a canvas once, when the object is built, and soften the whole page in one pass: softening word by word took over twenty seconds.
- `reading` on a page is the plain English. `reading_from` says where the words come from.
- **The page turns into English by itself** (Matt, 29 December). It opens in the original, waits about four seconds, then the English comes in down the page, on the same sheet, over about three and a half seconds. The English is set in the game's own `IM Fell English`, because it has to be read. R changes it back and forth at any time. Once a page has been read in English it opens in English. Give the wait a setting, with "at once" as a choice.
- `source` is required. The build prints a warning if it is missing, because the game will be sold and some library scans may not be used commercially.

## 4. How the player uses it

**During a conversation.** `say()` lines already name a picture in their third place, and `showLine` calls `showPlate(key)`. Keep that. If the key is in the list, `showPlate` opens the object in the picture's place; if not, it shows the flat picture as now. `hidePlate` puts either away. So **no recorded line or cue changes.**

- It arrives as if handed over, and settles facing the player in about a second.
- **At the ferry stair (`glaziers-05`) and in the print shop (`print-shop-07`)** the player sees only the closed pamphlet with its woodcut title leaf. It can be tilted and turned over, but it does not open. It goes when the talk ends. (Matt, 29 December)
- **In the garret the whole thing opens.** "Read the pamphlet by candle" no longer starts the talk. It puts the pamphlet in his hands, on its own (below), with no recording running, so nothing hurries the reader. It opens at the title leaf and turns to 26r by itself; every leaf can then be turned. **When he puts it down, the talk plays:** `glaziers-09` (the new line, now after `glaziers-06`: move it), then `glaziers-06` with its recording and cues unchanged, showing the title leaf. Then what `done` does now. If he puts it down before 26r has turned to English, skip `glaziers-09`.
- After that it can be opened again from the pack.
- Elsewhere the player may drag to tilt it while a line plays, and turn leaves if the entry allows it (`"open": false` keeps it shut in talk). E and Space still advance the talk, and the talk never waits for the object.

**On its own.** "Take in hand" from the pack (the `it(...)` cards in the sheet), from the journal, and from interactables that choose to use it. This sets `modal`, as the globe does.

| Action | Mouse | Keys |
|---|---|---|
| Turn a leaf | Click or drag its edge | A and D, or the arrows |
| Tilt | Drag elsewhere | |
| Turn it over | | F |
| Closer | Wheel | Z |
| Read in English | Button | R |
| Put it down | Click outside | E or Esc |

Touch: drag and pinch. Keep the actions separate from the keys, so a controller can be added later without rewriting this.

**Copy the globe's habits** (`530-tempelhaus-library.js`): it takes over the keys while open, frees the pointer lock, and closes on a click outside.

**Comfort.** If the system asks for reduced motion, objects appear open and leaves change without curling.

## 5. Where it goes

- `engine/245-in-hand.js`: the viewer, the kinds, `takeInHand(key)`, `putDown()`.
- `showPlate`, `hidePlate` and `PLATES` are in Cologne's files now, though Level 2 will need them. Move them into the engine, unchanged in what they do. Build order matters: check what uses them first.
- The title leaf: `source-assets/ephemera/spiegel/spiegel-1r.jpg`, 1,477 by 2,048. Copy it to `game/`. Leave `game/spiegel.jpg` for the flat copies.
- The bound book's model: the design chat supplies `game/boundbook.js` before stage 3, in named parts with hinge pivots, without the woodcut. Do not start on it.

## 6. Order of work. Stop and report after each stage

- **Stage A. Report before building.** What you will reuse, what is new, how the viewer is drawn over the frame, and anything here that does not fit the code.
- **Stage B. The pamphlet, and nothing else.** *Der Juden Spiegel* at a development address, `?hand=spiegel`: hold, tilt, turn over, turn leaves, put down. Then the closed pamphlet in `glaziers-05` and `print-shop-07`, and the full reading in the garret. **Matt plays this and judges the feel before anything else is built.**
- **Stage C.** `sheet` and `letter`, with the existing pictures moved to the list one at a time. The pack's "Take in hand".
- **Stage D.** `book`, with the model.

Leave the flat copies lying on the workbench and in the print shop as they are.

## 7. Checks

- Recordings still land on their lines in the three conversations. Advancing fast, or leaving in the middle, leaves nothing on the screen.
- Scene object count is the same before and after opening an object ten times. So is graphics memory (`renderer.info.memory`), once it is put down.
- Both views, a narrow window, and `?touch`.
- Frame rate in the town with the pamphlet open, against the flat picture.
- Stills: arriving, facing, tilted, a leaf half turned, open in the middle, the back.

## 8. Known history, and what is not known

**Two editions matter.**

| | Cologne | Nuremberg |
|---|---|---|
| Finished | Friday 3 September 1507 (its own last page) | 1507 |
| Title | *Der Joeden Spiegel*, in Cologne German | *Der Juden Spiegel* |
| Extent | 66 pages as the reader below numbers them | 24 leaves, one woodcut |
| Copy | Cologne University Library, AD+BL150 (VD16 P 2299), some leaves missing | Bavarian State Library (VD16 P 2300) |

- **The Cologne edition is the one Jakob is holding.** The game's sky is drawn for 10 September 1507, which was a Friday, one week after it was finished. His "this month" and "a Friday night" both hold. Do not change the date or the lines.
- **Our title leaf is from the Nuremberg edition.** Matched line for line against the older picture: the same copy, with the library's stamp painted out. Using it on Jakob's Cologne copy is licence.
- **Its rights are not cleared.** The library offers that scan for non-commercial use only. Painting out the stamp does not change that. It must be cleared or replaced before the game is sold.
- **The passage on murdered children** is page 51 of the Cologne text, in Norbert Floerken, *Der Streit um die Buecher der Juden* (Cologne 2014): https://epflicht.ulb.uni-bonn.de/download/pdf/171613. Matt has copied it out; it is in `source-assets/ephemera/spiegel/spiegel-p51.json` with the English. **The recorded lines are fair to it:** he asks Christians not to believe the charge, and ends by saying it is "wholly invented". He also says some Jews may have killed children out of hatred. That is a slander of his own, and the page shows it, uncut.
- The size (150 by 200 mm) and the plain sewing without a wrapper are **reasonable guesses**, not taken from a copy.

**Set aside** (Matt, 29 December): the leaf with the hare and the two men named Johannes. It is the title page of a later Pfefferkorn pamphlet against Reuchlin, Cologne 1521. It may return later in the story, with Agrippa, Jakob and Jakob's family. Do not use it here.

## 9. Matt's part

- Record `glaziers-09`, one line. (The sample of page 51 is approved: type, fading, the four-second wait, the English.)
- Any other pages to be readable, copied from the same reader.
- Clearance for a title leaf: the Bavarian State Library for this one, or Cologne University Library for the right edition.
- Sounds: a leaf turning (`amb-paper-1` and `-2` will do to begin with), a seal cracking, a clasp.

## 10. Decisions after stage A (Matt, 29 December)

1. **A smoothed buffer.** The game's renderer has smoothing off, so the viewer is drawn into a smoothed buffer of its own and that is laid over the frame. Made when an object opens, freed when it closes. Still one context and one renderer.
2. **During talk:** drags on the object tilt it, the dialogue box advances the talk, and the pointer lock is freed while an object is shown. Losing the lock this way must not open the pause menu.
3. **The list is a folder,** `levels/<level>/data/ephemera/`, one file for each object, with a page's words inside that object's file (not a second file). This replaces the single `ephemera.json` of section 3.
4. **"Der Juden Spiegel"** in all on-screen text. No spoken line changes.
5. **Barks.** `wagon-01` and the other spoken barks under the wall are in the quarry's table, words unchanged, and still show as toasts (done: `order-01` to `order-04`, `wagon-02`, `wagon-01`).
6. `showPlate` and `hidePlate` move to the engine; each level registers its own pictures.
7. What has been read in English is saved (`handRead`). A save cannot be taken with an object open.
8. The garret plays `glaziers-09`, then `glaziers-06` with its recording and cues unchanged.
9. The health, quest text and prompts are hidden while an object is held on its own.
10. Turning to 26r by itself is a riffle of about two seconds, no more than three leaves in the air.

**Built so far (stage B, part 1):** the viewer and the pamphlet at `?hand=spiegel` only: `engine/244-page-ink.js`, `engine/245-in-hand.js`, `levels/cologne/data/ephemera/spiegel.json`, `tools/tests/check_hand.py`. The three conversations are untouched. Decisions 2, 4, 6 and 8 wait for part 2.

**Built (stage B, part 2):** the pamphlet shut during `glaziers-05` and `print-shop-07`; the garret opens the full viewer, then `glaziers-09` (only if 26r turned to English) and `glaziers-06`; "Take in hand" on the pack card; "Der Juden Spiegel" in all on-screen text. `showPlate` and `hidePlate` are in `engine/246-plates.js`. The viewer is drawn at the screen's own grain whatever the Detail setting, and readable pages are 2048 wide. Check: `tools/tests/check_hand_route.py <part>`. Stage C is not started.

**Built (stage C, first part):** the `sheet` kind (one leaf that tilts and turns over, its height taken from its picture, its back bare unless `1v` is given). Moved to the list: Dürer's four prints (`horsemen`, `adam`, `michael`, `eustace`; `"img": "plate:<key>"` finds a picture a level keeps elsewhere) and the wolf slip (`wolfnotes`). None has a `source` yet, so the build warns for each. `letter` waits for its words, address and seal from the bible.

**Built (stage C, second part; Matt's rulings):** the `letter` kind: one sheet folded in three each way, unfolding in two steps (the sides, then top and bottom). During talk a letter lies open; on its own it arrives folded. Vlad's receipt (`vladletter`) is a letter; its seal is in the photograph, so nothing cracks. `dracole` is a pamphlet with `"open": false`, shut everywhere. `"crop"` trims a photograph to the paper. Not built: a closing seal that cracks once, which waits for Jakob's letter. The Ship of Fools leaves and the Emeis page wait for stage D; Vlad's portrait stays flat.

**Built (stage D):** the `book` kind, from `source-assets/ephemera/bound-book/`. The supplied model (`game/boundbook.js`) is posed by `poseBook` (`engine/243-pose-book.js`, copied unchanged) round the pamphlet's own leaves; the leather is multiplied by the entry's `leather`. It arrives shut; the first turn undoes the clasp and swings the board; turning back past leaf 1 shuts and fastens it; one leaf always stays on the right. New in an entry: `printed` (leaves after it are bare paper), `leather`, and `verse` on a page (each string one line, set to the left, the type no larger than the longest line allows). An open book's caption names the leaf on the right: the page's own `caption`, or else the level's titles, given through `Hand.cap[key]` (Cologne: `PAGES` in `360-book.js`). *The Ship of Fools* (`narrenschiff`) is the first book: shown shut in `garret-01` in place of `narr` once bound, then put in his hands; and "Take in hand" on its pack card. `narr` is no longer shown anywhere. The Emeis page stays flat.
