# Agrippa: Man of Forever

Histocracy Games. Level 1, "The Night Muster", Cologne 1507. Proprietary; all rights reserved.

## Folders

- `game/` is the playable game exactly as published on 1 December 2026 (128 files). The code is in `index.html`; the `.js` files beside it are converted models.
- `source-assets/` is for the original models, recordings and images. See `MANIFEST.md` inside it.
- `tools/` holds the conversion scripts, with their own README.

## Run it

Open a terminal in `game/` and run `python -m http.server 8000`, then open http://localhost:8000 in a browser. Add `?nointro` to the address to skip the opening.

Opening `index.html` by double-click also works, but some browsers block audio and video from local files.

## Third-party code

`game/three.min.js` is Three.js r160, MIT licence, copyright the Three.js authors.
