# Motion: the entry point stage and the page

Read before changing the entry points, the first screen or any motion.

## Entry points, one at a time (Dhanesh, 29 Dec)
"instead of current showing all entry point at once, showcase one after the another ... look interesting and reduce users load and less clutter". His reference was a screen recording of another product's phone cluster. It could only be studied as still frames.

- **One stage plays all seven:** the 4 moments, then "3 more, always there" (Explore, every policy page, portfolio cards). Every name stays listed beside the stage, so the scan still works with motion off.
- **What the reader sees:** the real screen as a clean card, tilted 12 degrees, with three to five real pieces of that screen lifting off at different depths. The Share control lifts last and highest.
- **Timing,** matched to his reference sampled at 30 frames a second: one continuous turn, out in 0.24s, in over 1.5s with a fast start and slow finish. Pieces start 70 ms after the screen and 55 ms apart, growing from 40% size. 3.8s per entry point.
- **Controls:** auto-advances while in view, tapping a name stops it, Pause and Play, static under reduced motion. On phones the stage sits above the names.
- **Do not** go back to four phones side by side, a dark veil, device frames, rings or outlines.

## The page
His second reference (another company's motion set): "unfold content one by one ... clutter free and easy to focus and scan". Pattern: one short line and one visual per beat.
- First screen builds in three beats: real crops labelled Place, Moment, Reason pop in as that phrase of the title lights up. The title itself never moves.
- Lists unfold one item at a time on scroll (class `ub`).
- Offered, not built: Problem and Messages as the same one-at-a-time stage.

## Practical
- Class names already taken in the page's CSS: `pc pb pk bt hit fr sc es esl esh esw esv es3 p3 vw el ob fd epp ecap`.
- Piece positions are percentages of the screen in inline variables `--x --y --w --z --k --fx --fy --fs`.
- Recordings can only be read as stills in a cloud session. Say so when reporting.
