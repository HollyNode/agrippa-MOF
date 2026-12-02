# How the source is laid out

The game still ships as one page, `game/index.html`. It is no longer edited by hand: it is built from the files below.

```
engine/                 code any level needs: renderer, the hatch pass, cameras, input, combat,
                        dialogue and voice, cut-scenes, places and doors, save, pause, the guide
engine/ui/styles.css    all the page's styles
levels/cologne/         Level 1: quests, the cast, the book, road talk, the intro and the finale
levels/cologne/town/    the streets of Cologne
levels/cologne/places/  its interiors
levels/cologne/dream/   the Poenari dream
shared/                 Agrippa himself and the interior kit, used across levels
src/index.template.html the page around the script: markup, and the tags that load models
src/build-order.json    the order the parts are joined in
tools/build.mjs         the build
game/                   the built page, with the models, audio, images and video beside it
```

## Commands

Needs Node 18 or later. Nothing to install.

| Command | What it does |
| --- | --- |
| `npm run build` | Writes `game/index.html` from the parts |
| `npm run check` | Builds in memory, syntax-checks the script, and says whether it matches `game/index.html` |
| `npm run serve` | Serves `game/` at http://localhost:8000 |

## What this split is, and is not

This is stage 1. The single script was cut at 72 natural seams and each piece put in the folder it belongs to. The build joins them back in the same order, so the result is the same file as before, byte for byte. Nothing about how the game behaves has changed.

The pieces are not yet independent modules. They are joined into one script and share one scope, exactly as when they were one file, so a part can use anything defined in an earlier part. The number at the front of each file name is its place in that order. To add a file, give it a number and add it to `src/build-order.json`.

Some pieces sit in the folder of what they mostly are. `engine/460-input-combat-and-sheet.js`, for example, also holds the dream's state object, and `levels/cologne/240-quests-and-interactions.js` holds the general list of things that can be interacted with. Stage 2 untangles these.

## Stages still to come

1. **Done.** Source in many files, with a build that reproduces the game exactly.
2. Dialogue and audio timings moved out of the code into data files per level, so a new recording is a data edit.
3. A level interface: the engine loads a level by name, and each level's models and audio load when it starts, not at the title screen. Valencia is built against this.
4. Real modules with imports, and a bundler (Vite), once stages 2 and 3 have removed the shared-scope dependencies.
5. The desktop shell (Electron) and Steam.

The test for every stage is the same: Level 1 plays start to finish, with every recording landing on its line.
