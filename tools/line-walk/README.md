# Line walk

Sources for the line version at `home/v3/line/`. That page is generated: change it here, not there.

**Rebuild:** `python3 build.py`

| File | What it holds |
|---|---|
| `man.js` | The walker: body, walk and run cycles, poses, six outfits, props, and the people he passes |
| `world.js` | The drawing helpers, and the six places |
| `ride.js` | The bike, auto, scooty and cycle, their drivers, and where there is a road |
| `people.js` | Carts, trees, cats, things to jump, and everyone he passes |
| `sound.js` | Sounds of each place, steps and the music player. Licences are in `SOUNDS.md` |
| `audio.py` | Cuts the sound files from the downloaded recordings |
| `app.js` | The walk: scroll, stops, clothes changes, the paper plane, the umbrella, the label, the map |
| `page.html` | Layout, styles and every line of copy |
| `build.py` | Puts it all in one page and makes the paper grain and the brushed edge |

Everything is drawn as live SVG. There are no AI images and no painted image files except the small grain tile and the brushed edge.

Every place is on the page twice: `#world` is the pencil drawing, `#paint` is the same drawing in colour inside a window that
follows him. In `world.js`, `fl()` is a shape with a line, `cl()` is colour only (hidden in pencil), `L()` and `ld()` are lines.

The scripts share one global scope, so a name may be declared in only one of them. `SH` (shin length in `man.js`) was
once reused in `app.js` and his legs disappeared.
