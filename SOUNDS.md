# SOUNDS — every sound in this repo, its source and its licence

Only V15 (`#panel-v15` in `index.html`) uses sound. The files are inlined into `index.html` as data URIs, so
the page still makes no external requests.

## Files

All six come from **uisfx 0.4.0**, the `soft` pack: https://www.npmjs.com/package/uisfx (`sounds/soft/<cue>.mp3`).
The audio is **CC0-1.0** (public domain dedication: free to use commercially, no credit required). The package's
code is MIT; none of its code is used here.

| Cue | File | Length | Volume used | Plays when |
|---|---|---|---|---|
| `toggle-on` | `sounds/soft/toggle-on.mp3` | 0.43 s, cut to 0.29 s | 0.20 × 0.5 | Sound is switched on (the confirmation the reader hears first) |
| `toggle-off` | `sounds/soft/toggle-off.mp3` | 0.41 s, cut to 0.29 s | 0.18 × 0.5 | Sound is switched off |
| `select` | `sounds/soft/select.mp3` | 0.41 s, cut to 0.28 s | 0.20 × 0.5 | The reader picks a state on a stage (02, 03, 05) |
| `progress-step` | `sounds/soft/progress-step.mp3` | 0.34 s | 0.12 × 0.5 | That picked state's response lands, about 4 s later |
| `open` | `sounds/soft/open.mp3` | 0.49 s | 0.18 × 0.5 | The Get In Touch popover or a *See …* overlay opens |
| `close` | `sounds/soft/close.mp3` | 0.47 s | 0.17 × 0.5 | It closes |

- **Volume:** each cue's `defaultVolume` from the package's `manifest.json`, times a master of 0.5.
- **Trims:** input cues (toggle, select) are cut to under 300 ms with a 70 ms fade, played through Web Audio.

## Rules the page follows

- **Off by default.** A speaker button in the V15 header turns it on. The choice is saved in `localStorage`
  (`cs-v15-sound`). When it was saved as on, audio waits for the reader's first tap or key press.
- **Only for what the reader does:** a toggle, a picked state, an overlay opening or closing. **Never** on
  hover, scroll, a stage's auto-advance, or page load.
- **Throttled:** the same cue never plays twice within 80 ms.
- **Never the only signal:** every sound accompanies a visible change. The page works fully with sound off.
- Silent while V15's tab is hidden.

## Checks

Checked before publishing, in a headless browser that counts every `AudioContext` and every sound started:
- nothing exists or plays until the reader turns sound on;
- hover, scroll and auto-advance stay silent with sound on;
- a picked state gives one `select` and then one `progress-step`;
- the popover gives one `open` and one `close`;
- no cue stacks within 80 ms;
- the choice persists across a reload, and nothing plays after sound is switched off.
