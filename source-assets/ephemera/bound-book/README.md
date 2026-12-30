# The bound book, for brief X-01 stage D

For Claude Code. Written 29 December 2026. It answers the four questions asked before stage D. If anything here does not fit the code, say so before building.

| File | What it is |
|---|---|
| `boundbook.js` | `window.MODEL_BOUNDBOOK`, made by `glb2js.py` in parts mode. Copy to `game/` and load it in `src/index.template.html` with the other models. |
| `boundbook.glb` | The same model, as the source. 9,273 triangles. |
| `pose-book.js` | `poseBook(p, T, o, c)`: where every part goes, from shut to open. Tested. |
| `narrenschiff.json` | The first book's entry. Goes to `levels/cologne/data/ephemera/`. |
| `narrenschiff-6r.jpg` | Leaf 6. Goes to `game/`. |
| `expected.png` | How the model looked in the test: shut, back, fore-edge, spine, clasp undone, half open, open at the front, open in the middle, open from behind. |

## 1. The model

| Part | What it is | Its pivot |
|---|---|---|
| `front`, `back` | Boards, 165 by 215 mm, 3.2 thick, with a paper lining | The hinge edge |
| `spine` | Rounded, four raised bands. Made 20 mm wide; scaled across to suit the book | Its middle |
| `clasp`, `strap`, `tip` | Brass hinge, leather, brass hook. The leather is scaled to suit the thickness | The clasp's hinge; the tip has its own |

- **The places given in the model file are only for viewing it.** Use `poseBook`.
- **The leaves are not in the model.** They stay the viewer's, so its curl, three-in-the-air rule and page pictures all carry over.
- **The leather is white, the tooling grey, so one model serves many books.** Multiply the leather group by the entry's `leather` colour. In each part the groups come in the order leather, brass, paper, leaving out any it lacks: `front` and `back` have all three; `spine` and `strap` only leather; `clasp` and `tip` only brass.
- **The three sizes that matter:** leaves up to 156 by 207 mm, all of them together between 10 and 28 mm thick. For a book of another size, scale the whole group.

## 2. How it opens

- It arrives shut. The first "turn a leaf" undoes the clasp (about 0.35 s), then swings the front board over (about 0.8 s). After that, leaves turn as they do now.
- Turning back past leaf 1 shuts the board, then fastens the clasp.
- It never closes over on its back board: stop with one leaf still on the right. F turns the whole thing over, open or shut.
- With `"open": false`, or when shut during talk, it stays fastened.

## 3. The first book: *The Ship of Fools*

- **Ten printed leaves, then blank ones.** The Abbot says "All ten leaves, and in order", so the book cannot suddenly have the 158 leaves of the real one. `printed: 10` means leaves 11 to 72 are bare paper on both sides, not faded type.
- **Leaf 1 is readable**, in Brant's own words, and turns to English like page 51. It is verse: `verse: true` means each string is one line, set to the left, not stretched or indented; an empty string is a gap.
- **Leaf 6 is the ship.** The other printed leaves have faded type.
- **Captions for leaves 1 to 10:** use the titles in `PAGES` (`360-book.js`), in the same order, so there is one copy of them. They match the ten loose leaves the player picked up.
- **Do not put `narr` in this book.** That title page was printed at Rostock in 1519, twelve years after this night.
- **Where it is used:** only once `bookDone` is true. (a) "Look over your shelf" (`garret-01`): the book, shut, in place of `narr`; when the line ends, it is put in his hands to open. (b) "Take in hand" on its card in the pack. No line, id or recording changes.
- The flat `shipcut` stays for the first loose page, for `book-02`, and on the print shop wall.

## 4. The Emeis page

It stays flat for now. It comes from a book printed in 1517, so it should not become a book in Agrippa's hands in 1507.

## 5. Checks

Level 1 of the Testing section in `CLAUDE.md`: `?hand=narrenschiff`, one view. Open, turn, read leaf 1, shut, turn over, put down; memory the same after ten openings. Then the shelf once. Matt judges the feel.
