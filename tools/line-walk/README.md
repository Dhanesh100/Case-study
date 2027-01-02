# Line walk

Sources for the line version at `home/v3/line/`. That page is generated: change it here, not there.

**Rebuild:** `python3 build.py`

| File | What it holds |
|---|---|
| `man.js` | The walker: body, walk and run cycles, poses, six outfits, props, and the people he passes |
| `world.js` | The drawing helpers, and the six places |
| `ride.js` | The bike, auto, scooty and cycle, their drivers, and where there is a road |
| `people.js` | Carts, trees, cats, things to jump, and everyone he passes |
| `dance.js` | The dance moves, and which song uses which |
| `sound.js` | Sounds of each place, steps and the music player. Licences are in `SOUNDS.md` |
| `audio.py` | Cuts the sound files from the downloaded recordings |
| `app.js` | The walk: scroll, stops, banners opening, the "Clothes and lifts" panel, clothes changes, the paper plane, the umbrella, the label, the map |
| `page.html` | Layout, styles and every line of copy |
| `build.py` | Puts it all in one page and makes the paper grain and the brushed edge |

Everything is drawn as live SVG. There are no AI images and no painted image files except the small grain tile and the brushed edge.

**Layers.** `far` and `mid` are flat colour with no border. `near` (people, animals, things he jumps) has the ink line. In `world.js`,
`fl()` is a shape with a line, `cl()` is colour only, `L()` and `ld()` are lines. CSS hides the lines in `far` and `mid`.

**One outline.** `man()`, `facing()` and the vehicles draw all their ink first, as one shape behind everything, then the colour on top.
Don't add an ink stroke to a single arm or wheel.

**Opening.** `#world` is the pencil drawing and `#paint` is the colour. The colour sweeps across once at the start, then `#world` is removed.

**Positions.** The walk was made longer for the banners. `X_(x)` turns a position from the first version into the new one, and
`now.dx` shifts the drawing inside one place.

**Banners.** Each is a `.k` in `page.html`: `data-tw` is how it opens (`fold`, `louvre`, `slats`, `spin`), `data-x` is where he is when he
faces it. `board()` draws its steel frame. To move one, change its `left`, its `data-x`, its `board()` and the lift stops in `STOPS`.

**Dancing.** A move in `MOVES` is a function of the beat. `STYLE` gives each song four moves; the first is the one everybody does
together. `b` in `TRACKS` is the measured tempo, and every track's first beat is at 0 s: measure both for a new track. Everyone drawn
in the scenery is listed in `PEO` by `reg_()` in `man.js`, and `crowd()` in `app.js` redraws the ones on screen while they dance.

**Visitor choices.** `ME` in `app.js` holds the clothes, what he carries, and the skateboard. `ask()` starts a lift by scrolling the page to
the next stop, and `letGo()` ends it when the visitor scrolls.

The scripts share one global scope, so a name may be declared in only one of them. `SH` (shin length in `man.js`) was
once reused in `app.js` and his legs disappeared.
