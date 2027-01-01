# Share policy case study: the whole context

Everything behind the Share policy case study that is not the page itself: Dhanesh's brief, every note he gave, the decisions, the references and the working notes. It exists so the next case study starts from what this one taught, and so nobody has to ask Dhanesh twice.

**The standing rule (Dhanesh, 30 Dec 2026):** "push this everytime whenever i told to push and pull because its help to create great design".
- **When he says push:** update this folder in the same push as the page. Steps are below.
- **When he says pull:** `git pull`, then read this folder before doing any work.

## Read in this order

| File | What it holds |
|---|---|
| [`BRIEF.md`](BRIEF.md) | His first brief, word for word: the product, why sharing matters, the reasoning for each entry point |
| [`FEEDBACK.md`](FEEDBACK.md) | Every note he gave, dated, in his words, and what each one changed |
| [`DECISIONS.md`](DECISIONS.md) | What is settled, what was tried and dropped, what is still open with him |
| [`../STRUCTURE.md`](../STRUCTURE.md) | The proposed section-by-section structure (1 Jan 2027): what is upfront, what is inside each Know more |
| [`LEARNINGS.md`](LEARNINGS.md) | What to do differently on the next case study |
| [`notes/look.md`](notes/look.md) | The current look: colour, type, layout, first screen |
| [`notes/motion.md`](notes/motion.md) | The entry point stage and page motion, with timings |
| [`notes/assets.md`](notes/assets.md) | How to export sharp UI from Figma, and where the real illustrations are |
| [`references/`](references/) | His screenshots with feedback, the 17 Dec review report, pictures of the page at each stage |

## Where the rest lives

| What | Where |
|---|---|
| The rules for every case study | [`CASE-STUDY-RULES.md`](../../CASE-STUDY-RULES.md) |
| The live page he reviews | https://dhanesh100.github.io/Case-study/share-policy/v7/ (source: [`../v7/`](../v7/)) |
| Earlier versions | V6 at [`../`](../), V5 to V1 at [`../v5/`](../v5/) … [`../v1/`](../v1/) |
| Facts and history of every version | [`CONTEXT.md`](../../CONTEXT.md) §25 and [`PROJECT-LOG.md`](../../PROJECT-LOG.md) |
| The design file | Figma file `MGjEUuja2nBwOazM9NHUCM`, section `1790:10309` (https://www.figma.com/design/MGjEUuja2nBwOazM9NHUCM/Share-policy?node-id=1790-10309) |
| Style reference | Shoppers Stop case study, [`home/work/shoppers-stop/`](../../home/work/shoppers-stop/) |
| Outside reference he named | https://linktr.ee/features/link-in-bio (what was taken from it: [`CONTEXT.md`](../../CONTEXT.md) §25) |

## How to update this folder on every push

1. `git pull --ff-only origin main` first. Another session may be editing `share-policy/v7/`.
2. Add each new note from Dhanesh to `FEEDBACK.md`: date, his exact words, one line on what it changed. Save any screenshot of his own page to `references/feedback-screenshots/` as `YYYY-MM-DD-HHMM-subject.jpg`.
3. Move anything he settled into `DECISIONS.md`, and take it off the open list.
4. If the look, motion or asset method changed, update the matching file in `notes/`.
5. A new general rule goes into `CASE-STUDY-RULES.md`, not here.
6. Save a picture of the page's new state to `references/page-states/` when the look changed.
7. Commit and push with the page.

## What is deliberately not here

This repository is public. Three things are kept in the private repository `Dhanesh100/case-study-private-context` (Dhanesh's choice, 30 Dec 2026), under `share-policy/`. Update it in the same pass as this folder, and read it on pull:
- **The two launch-numbers slides.** They show absolute user counts. The pages and these notes use ratios only.
- **Other companies' reference material:** the eighteen reference images and the two screen recordings of other products' sites.
- **The design audit report.** It is a private working critique.

Nothing from there is copied here or onto a page without his say.

For a new case study, copy this folder's structure into that case study's folder and start with `BRIEF.md`.
