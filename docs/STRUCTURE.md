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

## Conversations and recordings

Every conversation is a call `say('<id>', [...lines], whenDone)`. The id is its name everywhere: in the code, in the voice data, and in the recording report.

A conversation's recording is not in the code. It is the entry with the same id in `levels/cologne/data/voice.json`:

```
"wolf-02": { "src": "v-watch.mp3", "cues": [0, 8.54, 9.95, 20.39, 24.35, 27.71, 34.9] }
```

`src` is the file in `game/`. `cues` are the seconds at which each line starts, with an optional last number for where the final line ends. Several conversations can share one file, each with its own cues.

**To add a recording:** put the mp3 in `game/`, add the entry under the conversation's id, and run `npm run build`. No code changes.

**To see what is recorded:** `npm run voice` writes `docs/RECORDING-STATUS.md`, a table of every conversation with its id, its opening line and whether it has a recording.

Ten conversations pick their recording in code, because which file or which cues depends on the state of the game (for example Sergeant Götz before and after stage 6). They pass it as a fourth argument to `say`, which wins over the data. The report marks them.

Not covered yet: the road talk between Agrippa and Sebastian, the opening narration and the ambience, which have their own players, and the preload lists `MEDIA` and `MEDIA2` in `engine/220-dialogue-and-voice.js`, which still name files in code.

## Stages still to come

1. **Done.** Source in many files, with a build that reproduces the game exactly.
2. **In progress.** Recordings as data: done for conversations (above). Still to do: road talk, narration and the preload lists; then the text of the lines themselves, if we want it out of the code.
3. **Started.** A level interface: the engine loads a level by name, and each level's models and audio load when it starts, not at the title screen. Valencia is built against this.
   Done so far (brief L2-01, stage A): `?level=`, `&at=` and `&profile=` behind the `DEV` flag (`engine/005-level.js`); each level's own voice table (`VOICES[LEVEL.key]`); each level its own save. Not done: every level's parts still build at load, so Level 2 builds Cologne too and keeps it hidden, and the model `<script>` tags in the template are still all loaded for every level.
4. Real modules with imports, and a bundler (Vite), once stages 2 and 3 have removed the shared-scope dependencies.
5. The desktop shell (Electron) and Steam.

The test for every stage is the same: Level 1 plays start to finish, with every recording landing on its line.
