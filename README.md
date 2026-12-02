# Agrippa: Man of Forever

Histocracy Games. Level 1, "The Night Muster", Cologne 1507. Proprietary; all rights reserved.

## Folders

- `game/` is the playable game. `game/index.html` is built from the source folders; do not edit it by hand.
- `engine/`, `levels/`, `shared/` and `src/` are the source. See `docs/STRUCTURE.md`.
- `source-assets/` is for the original models, recordings and images. See `MANIFEST.md` inside it.
- `tools/` holds the build script and the model conversion scripts.

## Run it

```
npm run serve
```

then open http://localhost:8000. Add `?nointro` to the address to skip the opening. Without Node: open a terminal in `game/` and run `python -m http.server 8000`.

## Change it

Edit files under `engine/`, `levels/` or `shared/`, then:

```
npm run build
```

`npm run check` builds without writing, checks the script's syntax, and reports whether it matches what is in `game/`.

## Third-party code

`game/three.min.js` is Three.js r160, MIT licence, copyright the Three.js authors.
