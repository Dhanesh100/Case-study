# SOUNDS — every sound in this repo, its source and its licence

Only V15 (`#panel-v15` in `index.html`) uses sound. The files are inlined into `index.html` as data URIs, so
the page still makes no external requests.

## Files

Both come from **uisfx 0.4.0**, the `zen` pack: https://www.npmjs.com/package/uisfx (`sounds/zen/<cue>.mp3`).
The audio is **CC0-1.0** (public domain dedication: free to use commercially, no credit required). The package's
code is MIT; none of its code is used here.

| Cue | File | Length | Volume used | Plays when |
|---|---|---|---|---|
| `press` | `sounds/zen/press.mp3` | 50 ms audible (0.16 s file) | 0.20 × 0.5 | Sound is switched on; a state is picked on a stage (02, 03, 05); the Get In Touch popover or a *See …* overlay opens |
| `release` | `sounds/zen/release.mp3` | 55 ms audible (0.17 s file) | 0.18 × 0.5 | Sound is switched off; the popover or an overlay closes |

- **Volume:** each cue's `defaultVolume` from the package's `manifest.json`, times a master of 0.5. Untrimmed.
- **What they are, measured** (not listened to: earshot is not installed here):
  - one onset each, no pitch movement;
  - tonal share 0.17 and 0.29 (1.0 is a pure tone);
  - energy centred near 300 Hz.

## Not used

- **uisfx `soft` pack.** Shipped first on 14 Dec 2026, and rejected the same day by Dhanesh as sounding like a
  kids' game. Measured:
  - pure tones (tonal share 0.96–1.0);
  - the toggles and open/close slide up or down about an octave (11–13 semitones);
  - select rises 7 semitones;
  - two of the cues bounce twice;
  - they last 235–355 ms.
- **Every other uisfx pack except `mechanical` and `zen`.** `minimal`, `studio` and `glass` use the same
  octave-sliding toggle and open/close sounds as `soft`.

## Rules the page follows

- **No playful sounds:** nothing pitched or sliding, no chimes, nothing that plays after the fact.
- **Off by default.** A speaker button in the V15 header turns it on. The choice is saved in `localStorage`
  (`cs-v15-sound`). When it was saved as on, audio waits for the reader's first tap or key press.
- **Only for what the reader does:** a toggle, a picked state, an overlay opening or closing. **Never** on hover,
  scroll, a stage's auto-advance, a stage's response landing, or page load.
- **Throttled:** the same cue never plays twice within 80 ms.
- **Never the only signal:** every sound accompanies a visible change. The page works fully with sound off.
- Silent while V15's tab is hidden.

## Checks

Checked before publishing, in a headless browser that counts every `AudioContext` and every sound started:
- nothing exists or plays until the reader turns sound on;
- hover, scroll and auto-advance stay silent with sound on;
- a picked state gives one tap, and nothing when its response lands;
- the popover gives one tap to open and one to close;
- no cue stacks within 80 ms, and nothing longer than 0.2 s plays;
- the choice persists across a reload, and nothing plays after sound is switched off.
