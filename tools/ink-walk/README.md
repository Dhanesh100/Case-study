# Ink walk

Sources for the home page version at `home/v4/`, built around the character Dhanesh drew (2 January 2027). That page is generated:
change it here. **Rebuild:** `python3 build.py`. `python3 build.py --preview FILE` also writes one self-contained copy.

| File | What it holds |
|---|---|
| `character.png` | Dhanesh's drawing. Everything about the man comes from it |
| `trace.py` | Traces the head into `head.js`. Needs `potracer` and `opencv-python-headless`; run it only if the drawing changes |
| `man.js` | The puppet: body parts, walk, run, standing, and what he does when nobody scrolls (`ACTS`) |
| `world.js` | The six places behind him, in flat tones with no outline |
| `app.js` | Scroll, camera, stops, boards, colours of each place |
| `page.html` | Layout, styles and every line of copy |

Legs and sleeves are live tubes between joints (`tube()`), so the cloth bends with the knee and the ink line keeps its width. Body, bag, hands,
cuffs and shoes are his strokes redrawn as lines. The hair at the back of his head and his eye are separate, so they can move.

Steps come from distance travelled, not from time. The lower foot always stands on the ground. `ORDER` in `app.js` sets the boards and places.
