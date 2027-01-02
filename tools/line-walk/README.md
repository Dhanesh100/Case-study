# Line walk

Sources for the line version at `home/v3/line/`. That page is generated: change it here, not there.

**Rebuild:** `python3 build.py`

| File | What it holds |
|---|---|
| `man.js` | The walker: body, walk and run cycles, poses, six outfits, props, and the people he passes |
| `world.js` | The pen and wash helpers, and the six places |
| `app.js` | The walk: scroll, stops, clothes changes, the paper plane, the umbrella, the label |
| `page.html` | Layout, styles and every line of copy |
| `build.py` | Puts it all in one page and makes the paper grain |

Everything is drawn as live SVG. There are no AI images and no painted image files except the small grain tile.

The three scripts share one global scope, so a name may be declared in only one of them. `SH` (shin length in `man.js`) was
once reused in `app.js` and his legs disappeared.
