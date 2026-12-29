# Agrippa: Man of Forever

A single-page Three.js (r160) game by Histocracy Games, bound for Steam. Level 1, "The Night Muster", is Cologne on one night in 1507, with a dream sequence at Poenari. Level 2, Valencia 1508, is in design. The owner is Matt; he directs, records the voices, and supplies models, images and sound.

## How Matt works

These are standing instructions. Follow them without being asked.

- **Recorded dialogue is expensive to change.** Many lines have recordings timed to them. If a change alters, removes or reorders an existing line, say so specifically, line by line, before or as you do it. New unrecorded lines must be listed too, so he can record them.
- **Design first for anything story-heavy.** Write the proposal, wait for him to say "proceed", then build.
- **History is not softened.** Show what the record shows. Where the game departs from the record, flag it as licence.
- **Cities are compacted, not simulated.** "A compressed version of the city, not a simulacrum."
- **He tests by playing.** Checks here catch breakage, not feel. Say plainly what was checked and how (still frames, a load test), and what was not.
- **The design documents are not in this repository.** The Game Design Bible (design, script and audio, Level 2 draft, migration plan, roadmap) lives in Claude's documents and is kept current from the Claude app. If a change here affects the script or the design, tell Matt so the bible can be updated.

## Layout

```
engine/                 code any level needs
engine/ui/styles.css    all styles
levels/cologne/         Level 1: quests, cast, book, intro and finale
levels/cologne/town/    the streets
levels/cologne/places/  interiors
levels/cologne/dream/   the Poenari dream
levels/cologne/data/    voice.json: recordings and their timings
levels/valencia/        Level 2: fort/ is Act I; data/ holds voice.json and the carry-over profiles
shared/                 Agrippa himself; the interior kit
src/                    index.template.html and build-order.json
tools/                  build.mjs, serve.mjs, voice-status.mjs, model converters, tests/
game/                   the built page plus every model, sound, image and video it loads
source-assets/          originals (see MANIFEST.md; mostly held by Matt, not committed)
docs/                   STRUCTURE.md, RECORDING-STATUS.md
docs/briefs/            build briefs written from the design bible; each is the contract for one piece of work
```

## Commands

| Command | Does |
| --- | --- |
| `npm run build` | Writes `game/index.html` from the parts in `src/build-order.json` |
| `npm run check` | Builds in memory, syntax-checks, says whether it matches `game/index.html` |
| `npm run release` | Writes `game/index.html` with the development switches off (`DEV = false`) |
| `npm run serve` | Serves `game/` at http://localhost:8000 with byte ranges, which audio seeking needs |
| `npm run voice` | Rewrites `docs/RECORDING-STATUS.md` |
| `python tools/tests/check_*.py` | Load, save, death and voice checks. See `tools/tests/README.md` |

Never edit `game/index.html` by hand. Edit the parts, build, and commit the parts and the built page together.

## Testing

Checks catch breakage. Matt judges look and feel by playing, and he can do that in a minute. Pick the lowest level that could catch what you changed, and say which one before you start.

| Level | When | Run | Time limit |
| --- | --- | --- | --- |
| 0 | Words, captions, styles, data, documents | `npm run check` | 1 minute |
| 1 | One feature or one place | Level 0, then only the part of that feature's check that covers the change | 5 minutes |
| 2 | Shared code: `engine/`, saves, build order | Level 1, then `check_load.py`, `check_save.py` and one Level 2 checkpoint | 10 minutes |
| 3 | Matt asks for a "full pass", or before a merge to `main` or a release | Everything that applies | Give an estimate first |

- **The time limit covers everything:** writing the check, running it and running it again. When it is reached, stop and report what passed, what failed and what was not run. Do not commit a known break. Going over needs Matt's yes.
- **After a failure, run only the part that failed.** First decide whether the game or the check is wrong. If the same part fails twice more, stop and report.
- **Test one view,** unless the change behaves differently overhead and in first person.
- **Leave rare cases out** (touch, narrow windows, reduced motion, frame rate) unless the change is about them. List them as not checked.
- **Do not automate what Matt will see at once.** Put it in a short "For you to play" list, with the address to open.
- **New checks stay small:** about 60 lines, in named parts that each run alone from the command line. Print failures and a one-line total, not every pass. For a one-time question, use `G.ev` and write no file.
- **Use `AGRIPPA_GPU=1`** on Matt's machine. Without it each page load can take a minute.
- **Open at most three screenshots** for each piece of work.
- **These limits override a longer test list in a brief or a prompt,** unless it says "full pass". Check what is most likely to break first, and name what you left out.

## The one thing to understand about the code

The parts are **not modules**. The build joins them, in the order of `src/build-order.json`, into one script inside one function, in strict mode. They share a single scope: a part can use anything declared in an earlier part, and `const` and `let` are not usable before the line that declares them. The number at the front of a file name is its place in that order.

So: adding a file means adding it to `build-order.json` at the right place. Moving code between files can break it if a use ends up before its declaration. Two parts must not declare the same top-level name.

`docs/STRUCTURE.md` has the plan for turning this into real modules. Stage 1 (the split) is done and stage 2 (recordings as data) is partly done. Do not start stage 4 (imports and a bundler) piecemeal.

## Conventions in the code

- **Places.** `mkPlace(key, {bounds, zoom, label, title, sub, ...})` declares one; `build(places.key, pl => { ... })` fills it, and can be called more than once for the same place. Each interior sits at its own x offset, held in a constant (`TX` tavern, `SX` garret, `PRX` prison, `SWX` drain, and so on), so coordinates read as `PRX+8`.
- **Geometry.** `box(w,h,d,mat,x,y,z,parent,shadow)`, `cyl(rTop,rBottom,h,mat,x,y,z,parent,segments)`, `floor(mat,x,z,w,d)`, `fire(x,y,z,intensity,colour,size)`, `collide(x0,z0,x1,z1)`. `L(hex)` makes a plain material; `M.*` are the stock ones; `glow(hex)` is unlit.
- **Interiors.** `IK` in `shared/290-interior-kit.js`: textured `plaster`, `boards`, `flags`, `stone`, `ashlar`, oak materials, and `plane`, `skins`, `ground`, `frame`, `joists`, `win`, `shelf`, `books`, `rug`, `sconce`. `pl.hide` holds what the overhead view must not draw (south and east walls, ceilings).
- **Doors and things to use.** `door(place, x, z, label, toPlace, tx, tz, yaw)`; `interactables.push({place, pos, r, label, act, on})`; several files have a short local helper for this (`ci`, `sw`, `tv`).
- **Conversations.** `say('<id>', [[speaker, text], ...], whenDone)`. Ids are unique and permanent. A recording is an entry under the same id in `levels/cologne/data/voice.json`: `{ "src": "file.mp3", "cues": [seconds at which each line starts, optional end] }`. Ten conversations choose their recording in code and pass it as a fourth argument. Give every new conversation a new id; never reuse or renumber.
- **Quests.** `Q[stage] = [title, text, targetFn]`, `setStage(n)`, `refreshQuest()`, `lore(field, title, text, xp)`, `toast(text, ms)`.
- **Per-frame work** is in `engine/750-update.js`. Town-only idle animation goes through `window.__idl.push({fn: time => ...})`.
- **Views.** `view` is `'iso'` (overhead) or `'fp'` (first person); `toggleView()` switches. Check both when you change a room.

## Models

Models are not loaded as GLB. They are converted to `.js` files that define a global, and loaded by `<script>` tags in `src/index.template.html`.

- Static model: `python tools/glb2js.py in.glb out.js <triangles> NAME` defines `window.MODEL_NAME`, with the texture baked into vertex colours.
- Rigged model: `python tools/rig2js.py in.glb out.js NAME <textureSize>` defines `window.NAME`; `game/rig.js` turns it into a skinned mesh with a `pose()` function. Agrippa (`RIG_AGRIPPA`), Vlad (`RIG_VLAD`) and the two first-person arms (`RIG_ARMR`, `RIG_ARML`) are these.
- Flat painted model: `python tools/splat.py in.glb name <pixels>` renders its face to a cut-out image. The tavern sign and the Emperor's banner (`game/cards.js`) are these.

Agrippa's third-person poses are in `shared/740-agrippa-pose.js`. The first-person arms, and how each hand is placed, are in `shared/200-agrippa.js` (`FPA`): the right arm is for weapons, the left for the Will.

## Saves

`engine/810-save.js`. A save records named state plus every scene object that has moved from where the build put it. It carries a signature of the build and is refused by any other build, so **every change to the built page invalidates existing saves**. Tell Matt when that happens. The dream is deliberately not saved.

## Debugging

`G.ev('<code>')` in the browser console runs code inside the game's scope: `G.ev('travel("prison", PRX, 1.2, 0)')`, `G.ev('player.hp = 5')`. Add `?nointro` to the address to skip the opening. `F3` shows the frame-rate readout.

Development switches, honoured only while `DEV` is true (`engine/005-level.js`): `?level=valencia` plays Level 2 (absent or `cologne` is Level 1), `&at=<checkpoint>` starts at a checkpoint (Act I: `quarry arms wall water inside gate word light`), `&profile=<name>` carries in a player from `levels/valencia/data/profiles/<name>.json`. Example: `?level=valencia&at=quarry&profile=thorough`. Each level keeps its own save.

## Branches

`main` is Level 1 as handed over on 1 December 2026. `split` carries the source split. `split` merges to `main` only after Matt has played Level 1 start to finish from it with every recording landing on its line.
