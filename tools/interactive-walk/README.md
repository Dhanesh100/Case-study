# Interactive walk

Sources for the test page at `home/v3/play/`. That page is generated: change it here, then run `python3 build.py`.

| File | What it holds |
|---|---|
| `page.html` | Layout, styles and copy |
| `play.js` | Scroll, his moods, tapping him, going inside and coming out |
| `../painted-walk/him.js` | The man himself, shared with the options board |

- Every pose is the same 11 numbers, so he can blend into a wave or a stop from any step.
- The painted places are loaded from `home/v3/ideas/img/`.
- To swap in a painted man later, replace what `him()` draws. The poses and the page stay as they are.
