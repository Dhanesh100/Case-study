# Working in this repo

**Dhanesh Shetye — CoverSure Policy Portfolio case study and companion documents.**

This file is loaded automatically at the start of every session in this directory.
Follow it without being asked.

---

## At the start of every session — pull, then read

```bash
git pull --ff-only origin main
```

Then **read [`CONTEXT.md`](CONTEXT.md) before doing anything else.** It is the standing
brief: the product facts, the framing rules, what may not be claimed, the Figma node ids,
and what is still open. It exists so Dhanesh does not have to re-explain the project each
time. Do not ask him for details that are already in it.

`./sync.sh` does the pull and prints the brief plus what is open.

Then **read [`CASE-STUDY-RULES.md`](CASE-STUDY-RULES.md).** It is Dhanesh's own rule page for every case study and
every reply (30 Dec 2026): the reader, the scan test, one main idea, three layers, copy, visuals, motion, honesty and
how to work with him. If two rules conflict, honesty wins first, then the scan test. His newest message beats the page.
When he sets a new general rule, add it to that file's dated section at the end, in the same turn.

## After every change — push, without being asked

> *"push every update without any prompt, every prompt result push to github"*

Commit and push every change to `https://github.com/Dhanesh100/Case-study`. Do not wait for
permission and do not batch changes up. The one carve-out: flag before publishing anything
sensitive.

Then **verify against the live URL**, not the GitHub Pages API — the API reports `built`
from the *previous* deployment. Poll `https://dhanesh100.github.io/Case-study/` and grep for
the new content.

## "Push" and "pull" include the whole context

> *"push this everytime whenever i told to push and pull because its help to create great design"* (Dhanesh, 30 Dec 2026)

Each case study keeps a `context/` folder beside its pages: his brief, every note he gave in his
own words, decisions, learnings, references and working notes. The first one is
[`share-policy/context/`](share-policy/context/); its README says how to update it.

- **When Dhanesh says push:** update that case study's `context/` folder (new notes, decisions,
  open questions) in the same push as the page.
- **When Dhanesh says pull:** pull, then read `CONTEXT.md`, `CASE-STUDY-RULES.md` and that
  `context/` folder before doing any work.
- This repository is public. Absolute internal numbers, other companies' material and private
  critiques go in the private repository `Dhanesh100/case-study-private-context` instead, one
  folder per case study. Update and read it in the same pass.

## Keep CONTEXT.md fed

When Dhanesh states a durable fact, corrects a framing, or settles an open question,
**write it into `CONTEXT.md` in the same turn** — not only into the reply. That is the
entire point of the file. If it only lives in the conversation, he will have to say it
again.

`PROJECT-LOG.md` is the chronological record of what happened. `CONTEXT.md` is the brief.
Keep the two distinct.

---

## Regenerate derived files

| After changing | Run |
|---|---|
| The scan panel | `python3 build-scan.py` |
| The V10 panel | `python3 build-copy.py v10` |

## Before any publish

Tag balance · duplicate ids · SVG markers resolving **inside their own panel** · no colour
literals outside the token blocks · every tab wired to a panel · every `data-open`
resolving · no undefined CSS classes · **the scan test**.

> **The scan test.** Hide all the body copy. Read only: Title → Section headings → Bold
> text → Numbers → Diagrams → UI annotations. If the story still makes sense, it passes.
> A section that disappears under this test is not finished.

## House rules

- **No decorative copy.** Every sentence carries a fact, a decision or a reason.
- **No claim without evidence.** Nothing shipped has usage data yet; say so rather than
  implying an outcome.
- **The engine is the subject**, not the dead-click fix that triggered it.
- Single self-contained HTML files. No build step, no dependencies, no external requests.
