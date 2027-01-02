# Painted walk

Sources for the options board at `home/v3/ideas/`. That page is generated: change it here, not there.

**Rebuild the page:** `python3 p6.py && python3 mk.py && python3 build.py`

| File | What it holds |
|---|---|
| `template.html`, `p6.py` | Page layout and every line of copy |
| `app.js`, `mk.py` | The live walk: scroll, layers, weather, gestures |
| `extra.js` | Door options, map options, the mall beside the case study, photo options |
| `him.js` | The walker: poses, clothes, props |
| `lib.js`, `more.js`, `layers.js` | The drawings of each place, as SVG |
| `paint.js` | The paint engine: watercolour, brush, ink, cut paper. Our own code, no AI images |
| `man.json` | Position of every painted layer, written by the bake |

**Repaint the images** (only when a drawing changes). Serve this folder on port 8766 and set `PW` to a playwright-core
`index.mjs`. `bake.html` expects the home fonts at `/f/`.
- Layers in the walk: `node bakel.mjs water,brush,ink,cut` writes `out/` and `man.json`.
- Single scenes: `node bake.mjs "$(cat jobs.json)"` writes `img/`.
- `python3 build.py img` copies `out/` and `img/` to the page. It empties the page's `img/` first, so run it only when
  both folders are complete.

**Check:** `walk.mjs` and `sec.mjs` take screenshots, `fps.mjs` measures the frame rate.
