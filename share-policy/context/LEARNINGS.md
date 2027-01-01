# What this case study taught, for the next one

Drawn from seven versions and about fifty notes from Dhanesh between 13 and 30 Dec 2026. Each line names what happened here, so it can be checked against [`FEEDBACK.md`](FEEDBACK.md). These are Claude's readings, not his words, unless quoted.

## Before designing anything

1. **Ask for the main idea first.** The entry-points-first framing arrived on day 4 (17 Dec) and was restated on day 9 ("its look like secondary"). V1 to V4 told the wrong story. Ask on day one: "which one decision is this case study about?"
2. **Collect the thinker's facts before the page exists:** the goal number, how he knew, what he rejected and why, who he worked with, the latest result. On 30 Dec five of these were still missing, and they are what a product lead looks for.
3. **Start in the family style.** V1 to V3 used another structure and were called unpolished. Start from Shoppers Stop (`home/work/shoppers-stop/`) and the current Share policy page.
4. **Read `CASE-STUDY-RULES.md` and this folder first.** Most of his notes repeated a rule he had already set elsewhere.

## While designing

5. **Set one art direction, then build.** Three "overall look not good" notes on 29 Dec came after days of fixing single sections. A direction means: one colour, one type scale (7 sizes, 2 typefaces), three radii, one grid, decided once.
6. **Size shows importance.** The main idea went from 15% to 19% to 42% of the page before it read as the main idea. Measure it.
7. **Thinking at reading size.** "What I saw, what it meant, what I chose, what I left out" sat in small captions until 30 Dec. It belongs before any screen.
8. **Real UI, sharp, in its own shape.** Export from Figma at 3x. No frames, veils, glows or extra rounding. Blurry 1x crops were the cause of "not looking good" on the stage.
9. **Screens only where the point is the UI.** For why-it-matters points he wants people or objects.
10. **Motion earns its place by removing clutter:** one stage that plays seven entry points beat four phones in a row. Fast start, slow finish, pieces trailing the screen.
11. **Fewer words every pass.** He cut text on the hero, cards, guardrails and Why section in separate notes. Write one line, then stop.
12. **When he fixes one part, fix the same thing everywhere** in the same pass.

## Working with him

13. **He reviews in the browser at one fixed link.** Never move it. Add `?v=N` when a phone may show an old copy.
14. **He comments by screenshot and by pinning comments on the page.** Short notes like "remove this as well" depend on where they are pinned, so record the place with the words.
15. **His later note wins over the rules, but say when it conflicts.** He removed the role and intro line from the first screen (29 Dec), the audit showed new readers miss them, and he added one line back (30 Dec).
16. **Never invent.** Numbers, sources and reasons that only he knows stay as open questions, listed in `DECISIONS.md`.
17. **Ask before using a paid or outside tool** (Magnific), and before publishing anything sensitive. The repository is public.
18. **Figma AI image generation gives illustrations of people, even when asked for a photograph** (two models tried, 30 Dec). A real photo needs licensed stock, which needs his yes, or his own files.
19. **When the same "not impactful" note comes back several times, stop refining.** Show two clearly different live options he can try, with the interaction working (30 Dec, directions A and B). It settled in one message: "Go with a".
20. **Judge motion by watching it play,** as frame sequences, not from single stills.
21. **Pieces arrive a beat after their screen** so they read as following it (his 29 Dec note), and the reader's own scroll or drag should drive the main sequence so it feels interactive.
22. **No design may depend on a generated photograph.** Figma AI and Figma Weave cannot give one on his current plans.
23. **Open every Know more in the final check.** A class name reused for two things on one page leaked a text colour meant for the blue results chapter into a white panel, and only looking at each opened panel caught it.
24. **A homepage card built as live HTML in the exact shape of the image cards** keeps the family look and lets real screens move.
25. **Real screens carry their own typos** ("loose 80L", "Wahtsapp number"). Pick screens around them and ask him. Never retouch.
26. **Run the accessibility check with every Know more open.** Two contrast misses only showed up that way.
27. **Agree the structure before the interface.** When versions pile up, re-read `BRIEF.md` first (1 Jan 2027: "after number of updates and versions we miss the initial ... understanding").
28. **Check the brief before asking him.** His reason for rejecting banners and push was in the first brief all along, yet later notes listed it as an open question.
29. **Anything a scanner needs must not sit only in a Know more.** The problem statement, what CoverSure is, the home card switching and the in-the-app or proposed labels had all drifted there.
30. **A heading must not claim what the numbers deny.** The flow heading must not say "easy" when the completion rate fell.
