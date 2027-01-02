# Project log — CoverSure Policy Portfolio case study

**Last updated:** 20 August 2026 · records the full discussion, feedback and decisions behind this case study
**Deliverable:** [`index.html`](index.html) — live at <https://dhanesh100.github.io/Case-study/>
**Author:** Dhanesh Shetye · **Built with:** Claude Code (Opus 5)

A working record of how this case study was built: the brief, the decisions and their
reasoning, the questions asked to keep the content factual, the answers given, the
corrections made along the way, and what remains open.

> **Note on visibility:** this repository is public and so is this document. It records
> internal project reasoning. If any of it should not be public, move it to a private
> repository — git history persists after deletion.

---

## 1. The brief

Convert a screens outline into a product design case study for a portfolio.

The source material was a terse outline — headlines, fragments, and seven `[SCREEN xx]`
placeholders with no exported screens. The task grew over several rounds into:

1. A full narrative case study
2. A second, compact, visual-led version
3. Version tabs so both live in one page, individually shareable for A/B testing
4. Replacing all illustrative content with real project facts

---

## 2. Design direction, and why

### Visual identity

**Decision:** derive the identity from CoverSure's own product surface rather than the
cream-paper / serif-display / terracotta-accent treatment used in the earlier CoverSure
homepage case study.

**Reasoning:** that combination is the most common look in AI-generated design work, and
it reads as templated. Grounding the palette in the product's own world is both more
specific and more defensible.

| Token | Value | Role |
|---|---|---|
| `--ink` | `#0c1633` | Policy navy — near-black with a blue bias |
| `--ground` | `#f2f5fa` | Cool paper, slight blue bias (chosen neutral, not default grey) |
| `--accent` | `#1f43ff` | Electric blue |
| `--signal` | `#c9331f` | Reserved *only* for the rejected option and warnings |
| `--stage` | `#0a1236` | Navy display surface behind device mockups |

**Typography** — three roles, all system-available (the Artifact CSP blocks font CDNs, so
a linked webfont would silently fall back):

- **Display:** Avenir Next Condensed Demi — condensed headlines, document-masthead feel
- **Body:** Charter — sturdy serif built for reading
- **Utility:** SF Mono — rule notation, labels, and every ₹ figure with `tabular-nums`

**Layout** — a ~60ch reading column with a narrow mono "notation" gutter that names which
part of the argument each section carries (`PROBLEM`, `STRATEGY`, `PROOF 01`…). Full-bleed
navy stages break the column wherever screens appear.

### Structural decisions

- **The notation gutter is the narrative spine.** It exists so the case study passes a
  scan test: strip every paragraph and the headings alone must still tell the story.
- **Five skill points are labelled by skill, not numbered `01–05`.** They are five
  parallel capabilities, not a sequence — numbering them would be decoration, not
  information.
- **`Adapt` sits on the return edge of the loop diagram, not as a terminal box.** Adapt is
  what closes the loop; drawing it as a final stage would misrepresent the mechanism.
- **No metric or performance charts.** The product recently launched with no mature usage
  data. Diagrams of logic and structure are verifiable; a fabricated adoption chart is the
  fastest way to lose a senior reviewer's trust.

---

## 3. The two versions

| | Compact | Full study |
|---|---|---|
| Reading time | ~60 seconds | ~5 minutes |
| Approach | Visual-led — every point carried by a diagram | Narrative — eight screens, six proofs |
| Prose budget | ~220 words (hard cap ~400) | ~700 words |
| Deep link | `#compact` | `#full` |

Both tabs are styled with equal weight and neither is marked "recommended" — a badge would
bias the A/B feedback being collected. Default view is set by a single `DEFAULT_VIEW`
constant so it can be flipped in one edit.

---

## 4. Feedback and direction received

The brief moved substantially across the project. Recorded in order, with what each
instruction changed.

| Direction given | What changed as a result |
|---|---|
| "Create a product designer case study from this" | First build from the screens outline. Seven `[SCREEN xx]` placeholders reconstructed as HTML/CSS, identity grounded in the product surface. |
| Make it near-final: work at **two reading levels** — a 20–30 second scan and a 2–3 minute read. "Hide all the body copy… if the story still makes sense, you've succeeded." | The scan test became a hard acceptance criterion, run programmatically before every publish. The mono notation gutter exists to satisfy it. |
| Add a second version with **version tabs**, built around five points showing strategy, UX and business understanding | The Compact version, the five skill-labelled points, and the tab shell. |
| "I want these versions to A/B test with friends and decide from feedback" | Tabs styled with **equal weight** — no "recommended" badge, which would bias the result — plus `#compact` / `#full` deep links so each tester can be sent one version cold. |
| "Less text, more visual — graphs, charts, maps to scan and understand easily" | Compact became diagram-led with a hard ~400-word prose budget (it landed at 220). Every point carries a visual. |
| "We can add video or auto-scroll to showcase more UI screens" | Video is impossible under the artifact CSP and would blow the 16 MB budget, so an auto-advancing carousel with a pause control was built instead. Later, scrollable device frames served the same purpose for tall screens. |
| Answers to the six fact-finding questions | Illustrative content replaced with real project facts. See §5. |
| A fully rewritten narrative supplied, with an explicit spine: Problem → Decision → Strategy → Proof ×3 → Outcome → Role | Both versions restructured to that spine. Section order and headline wording follow it. |
| "Reflect these details in all versions" | Family Overview, KYP and the Advisor restraint added as their own sections; capability list grown from four to seven. |
| Ten reference screens supplied | Three claims in the case study found unsupported. See §8. |
| Three Figma section links supplied | Real screens exported and embedded, replacing ten of twelve mockups. See §9. |
| "Save the discussion, feedback and decisions in a document in the repository" | This log. |

---

## 5. Fact-finding — six questions, and the answers

Illustrative content was replaced by asking for real project facts. Summarised below.

### Q1 · What does CoverRisk actually calculate?

**Answer.** CoverRisk collects age, location, family size, dependants, health, lifestyle,
fitness, income, investments, property and expenses, then generates a detailed risk report
and recommends an appropriate coverage amount.

Critically: **that intelligence previously stayed inside CoverRisk** and was not used
anywhere else. Surfacing it in Portfolio — a recommended cover amount plus an average
premium for that cover at the user's age and health profile — was the design intervention.

The recommendation deliberately names **no specific insurer**. Rationale: most users don't
know what coverage they need, so they optimise the one number they understand (premium)
and buy the cheapest policy. If treatment then removes their income, the cover was never
built for their situation — which is exactly what critical illness cover addresses.

### Q2 · What are the real header figures?

**Answer.** The shipped header shows `Member · Policies · Premium Yearly`, with member
avatar chips (Family / Self / Mother / +) and `Add Policy` in the top-right.

**Every figure in the supplied screens is a placeholder,** and the screens depict different
users and use cases rather than one continuous account — so cross-screen totals are not
meant to reconcile. What matters is that each individual screen is internally consistent.
An earlier draft had a 9-policy header above categories totalling 7; that is fixed.

The Family Overview also solved an adoption problem: one person usually manages insurance
for a whole family, and scattered or missing policies make premiums, renewals and
emergencies harder. An **incomplete overview is its own prompt** — no banner needed.

### Q3 · What shipped, and what is Advisor Portfolio?

**Answer.** All features shipped.

Advisor Portfolio deliberately got **no banner on Portfolio**. The Homepage already
provides a direct entry point, so repeating it would add noise without adding access.
Instead the advisor call appears after the CoverRisk report generates — when the user has
context and, likely, questions that justify expert help.

This became its own section. Declining to place a feature is harder to argue for than
placing one, and it is the strongest decision in the case study.

### Q4 · Who created the protection tiering?

**Answer.** The tiering — which insurance to promote first, and what follows — was decided
by the designer, worked through with the product team for domain judgement.

**CoverRisk does not decide this order.** It supplies the coverage amount and premium
estimate only. The sequence is a separate decision that holds regardless of what the report
returns. If someone has no life cover, home insurance is not pitched.

| Tier | Products | Rule |
|---|---|---|
| Foundational | Health, Life | Nothing outranks it |
| Additional | Super Top-Up, Critical Illness, Accident | Only once the foundation exists |
| Situational | Hospicash, Home, other | Only on a signal |

### Q5 · Evidence for "users came to manage, not to be sold to"

**Answer.** Informed judgement rather than formal study. Users land on Portfolio to check
policies they have saved; banners annoy them and some skip the section entirely afterwards.

The stronger point is that this follows an existing **CoverSure brand principle**: never
sell a policy without proper information and the right coverage amount, and don't push a
low-premium policy just because it converts — a low cover amount fails people at the moment
it matters. The design work applied that principle to the screen where the temptation to
break it was strongest.

Framed in the case study as a stated design hypothesis, not a research finding.

### Q6 · Scope and the stakeholder story

**Answer.** Team effort on a mature product, post-MVP.

- The **product head** brought the problem set: users couldn't navigate to policy details properly, promotional banners confused them, and nobody was adding family members because no family overview existed.
- **Product head and team lead** originated the CoverRisk entry point on Portfolio.
- The **Family Overview was the designer's proposal**, answering the adoption problem the product head raised. *(Corrected 1 Sep 2026 — an earlier revision of this log credited it to product leadership.)*
- The **product lead** originated bringing KYP ratings onto the policy card.
- Product and team leadership carry years of knowledge of the product, its users and the insurance industry; every significant decision was discussed with them.

**Designer-owned:** the recommendation order and tiering, connecting CoverRisk's numbers
back to Portfolio, declining the Advisor banner, reason-before-action for Share Policy, the
information hierarchy rule that the pitch sits below the policies, interaction design,
progressive disclosure and UX writing.

---

## 6. Decision record

Decisions taken, and why. Where a decision reversed an earlier one, both are shown.

### Design

| Decision | Rationale |
|---|---|
| Identity derived from the product surface — policy navy, electric blue, cool paper | The alternative on hand was the cream / serif-display / terracotta treatment from the earlier CoverSure homepage case study. That combination is the most common look in AI-generated design work and reads as templated. |
| Avenir Next Condensed + Charter + SF Mono, all system-available | The artifact CSP blocks font CDNs; a linked webfont would silently fall back to a default and quietly wreck the type. |
| Points labelled by skill, not numbered `01–05` | Five parallel capabilities are not a sequence. Numbering them would be decoration pretending to be information. |
| `Adapt` drawn on the return edge of the loop, not as a terminal box | Adapt is what closes the loop. Drawing it as a final stage would misrepresent the mechanism the diagram exists to explain. |
| Real screens shown in fixed-height **scrollable device frames**, not cropped | One export is 6,000 px tall. Cropping picks the reader's conclusion for them; a scrollable frame keeps the whole screen explorable without dominating the page. |
| Before/after recommendation pair left as a CSS reconstruction | The "before" is a hypothetical the product never shipped. Presenting a mockup as an export would be a false claim. |
| Compact version opens on the reframe diagram, with no screenshot | In a 60-second read a diagram explaining the strategic move does more than a screenshot. Deliberately contentious — flagged as something the A/B test should settle. |

### Publishing

| Decision | Rationale |
|---|---|
| Both versions in one page, tabs, equal weight, deep-linkable | The A/B test needs one shareable URL per version and no visual hint of a preferred answer. |
| Images embedded as data URIs, not relative paths | The artifact CSP blocks external hosts, and relative paths would 404 there. One self-contained file works identically as artifact and as Pages. |
| JPEG at 620 px wide, quality 85, displayed at 292 CSS px | Displaying at under half the source width averages compression artefacts away. Total 2.4 MB against a 16 MB ceiling. |
| Working documents (build brief, raw answers) kept out of the public repo | They hold raw internal detail. This log covers the same ground in a form fit for publishing. |
| Real product screens published publicly | Supplied deliberately for this purpose via Figma links. Exposes the PRO tier, per-product pricing, the rating mechanism and the category taxonomy. Revisit if that changes; git history persists. |

### Content integrity

| Decision | Rationale |
|---|---|
| No metric or performance charts | The product recently launched with no mature usage data. Diagrams of logic are verifiable; a fabricated adoption chart is the fastest way to lose a senior reviewer. |
| "Recently launched — quantitative results to follow" kept verbatim | Better to show reasoning than a number that cannot yet be stood behind. |
| **Reversed:** "Adding three banners was a real option. Arguing it down was part of the work" — removed | The product head brought banner confusion as one of the problems, so an adversarial framing was inaccurate. |
| Credit split by voice: "we" for team-originated work, "I" for designer-owned | Overclaiming solo credit on team work is a known portfolio red flag. Naming the lane makes every other claim more believable. |
| Generic policy names, not real insurers | First taken as caution on a public repo. Later confirmed correct for a better reason: the names in the designs are placeholders, so real ones would be fabricated. |
| Shipped share copy quoted **alongside** the refined line | The refined line has not shipped. Implying it had was the one claim on the page a reviewer could disprove by opening the app. |
| The inherited PRO banner named explicitly in Proof 06 | A reader comparing copy to screenshot would spot it. Naming what was outside the remit is stronger than silence. |
| Tier bars labelled "relative priority — not measured data" | They are the only quasi-quantitative element on the page and would otherwise read as measurement. |

---

## 7. Corrections made

The most useful output of the fact-finding. Each of these was wrong in a draft and got fixed.

| # | What was wrong | Fix |
|---|---|---|
| 1 | Mockups were built from an **old** navy-gradient screenshot | All screens rebuilt to the shipped light monochrome UI — black active pill, avatar member chips, `Add Policy` in header |
| 2 | Header said 9 policies; categories totalled 7 | 9 is the *family* total; decomposed to 4 + 3 + 2 across three members |
| 3 | Claimed CoverRisk personalises the recommendation *order* | CoverRisk supplies amounts only; sequence is a separate design decision |
| 4 | "Adding three banners was a real option. Arguing it down was part of the work." | Removed. The product head brought banner confusion as a problem, so an adversarial framing was inaccurate |
| 5 | Proof 01 had no headline — a scanner jumped from Strategy to Proof 02 | Given its own section, matching Proofs 02 and 03 |
| 6 | Reading grid had no flexible third track | Full-width tiers and diagrams were being clamped to the text column |
| 7 | Full-study subtitle repeated the meta row directly beneath it | Replaced with the actual proposition |
| 8 | Real insurer names paired with **invented** KYP ratings | Replaced with generic policy names before the public push |
| 9 | Artifact file is a fragment — no doctype, head, or charset | Wrapped into a complete document for GitHub Pages; otherwise quirks mode and garbled ₹ |

---

## 8. Reference-screen review — 20 August 2026

Ten screens of the shipped interface were supplied for reference. They are substantially
more detailed than the single screenshot the mockups were first built from, and they
**contradict three claims** in the case study as written. Recorded here rather than
quietly written around.

### Claims the screens do not support

| Claim in the case study | What the screens show |
|---|---|
| "No promotional slots anywhere on screen" | The Family view carries a prominent dark-purple **PRO** banner — *"Unsure of your IDEAL coverage?" / "Dedicated Relationship Manager and 15+ benefits"* — directly under the first member card. The Self view carries Buy Health (₹200/mo), Buy Life (₹80/mo), Buy Super Top-up (₹299/mo), Buy HospiCash, Buy Personal Accidental, Buy Home cover, plus three `RECOMMENDED` cards. |
| "We deliberately didn't add an Advisor banner to Portfolio" | The PRO banner offers a *Dedicated Relationship Manager*. If that is the advisor, the restraint argument in Proof 06 does not hold as written. Unresolved: whether PRO is a separate paid tier distinct from Advisor Portfolio. |
| The recommendation is a cover amount + premium card | The shipped mechanism is broader: per-category coverage meters (`COVERED 20%`, `COVERED 100%`) with segmented bars, an inline *"Are you paying for right health policy or not?"* prompt offering **Review report** / **Pay without Review**, and *"Is your Coverage Enough?"* in section headers. |

### Fidelity corrections identified

- **KYP is not a numeric score.** It renders as `Policy Rating · GREAT` — a four-segment green meter with `✔2 | !8` counts for good and bad aspects. The `4.4` badge in the current mockups is invented. The ✔/! split is itself the "explore the reasons" mechanism and is better material than a number.
- **Member cards are richer than reconstructed.** Name + relationship, a collapsible `12 policies | premium ₹80.2 K` row expanding into a category breakdown (2 Health ₹10 L insured · 1 Life ₹1.2 Cr · 4 Endowment ₹50 L · 2 Motor ₹12.7 L IDV), then **Check portfolio**. Members without policies show an amber `Policy not added → + Add Policy` row.
- **Features not previously known:** Sync status · Download portfolio · Insurance on Card (debit/credit card benefits, named banks) · `Found 2 inactive policies → Review` · `4 Upcoming Renewals → Review & pay`.
- **Category taxonomy is far wider** than the three used in the mockups: Health, Life, Motor, General, Agriculture, Business, Credit, Speciality, Other, Corporate, Endowment.
- **Insurer names in the screens are placeholders**, not live product data. The earlier decision to replace them with generic policy names was therefore correct and stands.
- **Internal inconsistency across the supplied variants:** one header reads `3 Member · 9 Policies · ₹82 K`, another `₹14.12 L`, while Rohit alone shows 12 policies / ₹80.2 K. Normal for design exploration; a canonical set is needed before the screens go into the case study.

### Resolved — 20 August 2026

| Question | Answer | Consequence |
|---|---|---|
| Is the PRO banner in scope? | **No.** It carries over from the previous design and is being repositioned in an upcoming update. | The case study now names it explicitly as inherited and outside scope, rather than leaving a viewer to spot the mismatch. |
| Is PRO's relationship manager the same as Advisor Portfolio? | **No.** PRO's RM covers general support — claims, legal, policy problems. Advisor Portfolio is specifically guidance on cover. | **Proof 06 survives, and is stronger.** Two distinct needs is precisely why a second advisor entry point here would have blurred both. |
| Which figures are canonical? | None. All placeholders; the screens show different users and use cases. | No attempt to reconcile totals across screens; each screen must be internally consistent. |
| Are the insurer names real? | No, placeholders. | Generic policy names stay. |

### Applied to the build

- Numeric `KYP 4.4` badges replaced with the shipped component: a `Policy Rating · GREAT` band with a four-segment meter and `✔ / !` counts (8 instances).
- The invented `Avg. KYP` header stat removed; headers now use `Member · Policies · Premium Yearly` throughout, matching the screens.
- KYP copy rewritten around the good/bad counts rather than a score — the ✔ / ! split is the mechanism, and it is better material than a number.
- A "What I didn't control" note added to Proof 06 covering the inherited PRO banner.

### Blocked

The screens were supplied as chat attachments, not files, so they cannot yet be encoded
into the page. Needed as files on disk, or as a Figma link for direct frame export.

Constraints when they arrive: the Artifact CSP blocks external images, so each must be
embedded as a data URI; base64 adds roughly a third; the page ceiling is 16 MB. Plan is
per-section crops at ~800 px wide rather than full-length images — one supplied screen is
12,284 px tall and unreadable inline.

**Publishing note:** this repository and its Pages site are public. The screens expose the
paid PRO tier, per-product pricing, the rating mechanism, coverage logic and the full
category taxonomy — more of the product surface than the case study text reveals. Clearance
is required before they are committed here; otherwise they stay in the private artifact copy
and the public repo keeps the reconstructions.

---

## 9. Real screens replace the reconstructions — 20 August 2026

Three Figma section links were supplied and the screens exported directly through the
Figma connector, replacing ten of the twelve hand-built CSS mockups. The two that remain
CSS are the before/after recommendation pair, because the "before" is a hypothetical the
product never shipped.

| Section | Figma node | Export |
|---|---|---|
| Screen 01 hero, Family Overview | `3091:24982` | 824×3222 @2x |
| No policies added | `2167:25953` | 412×916 |
| Pending attention | `10254:35122` | 412×1260 |
| Member portfolio | `2176:24732` | 412×1856 |
| Life policy detail | `9640:52243` | 412×2115 |
| Policy rating scale | `2129:17149` | 380×520 |

Screens are shown inside a fixed-height scrollable device frame rather than cropped, so a
6,000-px screen stays explorable without dominating the page. Encoded as JPEG at 620 px
wide, quality 85, embedded as data URIs — the artifact CSP blocks external images, and one
self-contained file works identically as the artifact and on Pages. Displayed at 292 CSS px
from a 620-px source, so compression artefacts average out. Total page: 2.4 MB against a
16 MB ceiling.

### What the real screens changed

- **The rating scale is four levels, not one.** `GREAT / GOOD / AVERAGE / POOR`, each a colour-coded four-segment meter with counts of favourable and unfavourable conditions, plus a `COMING SOON` state. The earlier `4.4` badge was invented and the single-level `GREAT` band that replaced it was still incomplete.
- **Know Your Policy is a tab**, sitting beside Details on the policy itself — not only a badge on the card. Added to Proof 05.
- **Coverage adequacy is contextual, not a banner.** Each category header carries its own *"Is your Coverage Enough?"* beside a meter. Where a policy is due the choice is **Review report** or **Pay without Review**.
- **Buy suggestions sit at the foot of the screen with reasons attached** — *"Hospital treatments in metro cities can cross ₹8–12L in one admission."* This is direct evidence for the case study's central rule, and it was previously argued rather than shown.
- **The share card is real**, positioned after the policy details, alongside an `Emergency` shortcut in the header and a collapsible `Nominee` section.
- **Shipped share copy differs from the case study's line.** The card reads *"While any emergency, share policy with family members will be helpful."* The refined line is presented as the UX-writing contribution, with the shipped version quoted — rather than implying the polished copy is live.
- **State labels corrected.** "Health + Motor" and "CoverRisk completed" described states that do not exist as frames; they are now "Pending attention" and "Policies added", matching what the exports show.

**Publishing note:** these are real product screens on a public repository and Pages site — the PRO tier, per-product pricing, the rating mechanism and the full category taxonomy are all now publicly visible. Supplied deliberately for this purpose; revisit if that changes.

---

### Second export pass — 24 August 2026

Five further frames pulled from the `2167:25324` portfolio-overview section, taking the page
to 16 real screens.

| State | Figma node | Why it earns a place |
|---|---|---|
| Group health only | `2167:26169` | One employer policy at ₹5 L insured, and **Premium Yearly reads "—"** because the user doesn't pay it. Honest data handling on a screen that could easily have shown a misleading number. |
| One policy | `2167:26040` | Sparse-but-not-empty state |
| Inactive policy found | `2167:26298` | A lapsed policy surfaced as service rather than noise — and the rare case where user and business interest genuinely coincide |
| Fuller family overview | `3405:18236` | The end state, with prompts gone because their conditions are no longer true |
| Homepage | `3348:23080` | Evidence for the cross-surface context claim |

**Correction the Homepage forced.** CoverRisk does not only return a cover amount. On the
Homepage it surfaces as a **score with a risk band — 40, "moderate risk" — alongside
per-category coverage percentages**. The case study previously described only the amount.
Proof 02 now records both, and the Homepage screen is included specifically to show the same
user state being read two different ways for two different jobs.

The compact carousel grew from three slides to five. The full study gained a "More
conditions" stage carrying four states. Page weight 3.43 MB against a 16 MB ceiling.

---

## 10. What is illustrative, not real

Stated plainly so nothing here is mistaken for product data.

| Item | Status |
|---|---|
| 3 members · 9 policies · ₹82 K yearly | Illustrative — confirmed placeholder |
| Recommended cover ₹80,00,000 · premium ₹11,800/yr · existing ₹40,00,000 | Illustrative |
| Policy names, per-policy premiums, due dates | Illustrative |
| KYP scores (4.4 / 4.1 / 3.2) | Illustrative |
| Member names (Mother, Father), nominee name | Illustrative |
| `Avg. KYP` header stat | **Invented for this case study** — substituted on single-member views, where "1 Member" carries no information |

---

## 11. Open items

Current open items live in **[`CONTEXT.md` §9](CONTEXT.md)**, which is the file to read
first. Kept here for the record, superseded:

- *"Pick a version"* and *"the two versions"* date from the three-version era. There are
  now ten versions in one file, V10 is the default, and V4–V7 are a deliberate archive of
  how the argument developed.
- *"Real CoverRisk figures"* — still open. All figures in the screens remain placeholders,
  which is stated on the page itself.
- *"Is the refined share-policy line live?"* — still open.
- *"Public visibility of real product screens"* — decided and live, revisitable.

## 12. Companion documents

Two further deliverables now live in this repository.

### Portfolio Measurement Plan — `measurement/`

Written to answer the question the case study leaves open: *"quantitative results to follow as
usage data matures."* Rather than proposing a dashboard, it converts each design decision into
a hypothesis with a disproof threshold.

Key positions taken:

- **State transition rate is the headline metric.** The design's own definition of progress is that a condition stops being true, so that is what should be counted. Rejected "portfolio completeness" because the real policy count is unobservable, which makes completeness both unmeasurable and easy to fake by suppressing prompts.
- **Precision is measured before reach or action.** If the wrong recommendation was surfaced, a low action rate was the user being correct. This is the stage teams skip.
- **Cover adequacy ratio** — cover purchased ÷ cover recommended, as a distribution — is the business metric, because conversion cannot distinguish more people buying adequate cover from more people buying cheap cover faster. Both raise conversion; only one is the strategy.
- **A named list of metrics that would mislead**, with recommendation CTR first. Optimising it reverts the product to the banner strategy this release replaced. The document pre-commits to reading low CTR on a deliberately-subordinate element as the expected result.
- **Every metric must be cut by portfolio state.** A state-based design cannot be assessed in aggregate.
- **The condition set must be logged** on every surface event. Without it, precision is unmeasurable and only popularity can be observed. Cheap now, impossible to reconstruct later.

### Tiimo teardown — `tiimo-teardown/`

A competitive analysis, included because the method is reusable rather than because the
subject is related. Written from public evidence with no hands-on access, so roughly a third
of the brief is marked as gaps instead of being filled with plausible invention. Claims are
tagged observed / reported / inferred / assumed throughout.

The reusable brief is published alongside it as `ANALYSIS-BRIEF.md`.

---

## 13. Deployment record

| | |
|---|---|
| Repository | <https://github.com/Dhanesh100/Case-study> (public) |
| Live site | <https://dhanesh100.github.io/Case-study/> |
| Measurement plan | <https://dhanesh100.github.io/Case-study/measurement/> |
| Tiimo teardown | <https://dhanesh100.github.io/Case-study/tiimo-teardown/> |
| A/B links | `#compact` · `#full` |
| Pages source | `main` branch, root path, HTTPS enforced |
| Page weight | 2.42 MB, 10 embedded screens |

Verified after deploy rather than assumed: HTTP 200 on all three URLs, doctype and charset
present in the served HTML, all 31 ₹ glyphs rendering, all 10 data URIs present, and no
placeholder brand names leaking into the published page.

---

## 14. Technical reference

Single self-contained file. No build step, no dependencies, no external requests.

- **Themes** — three-state handling: bare `:root` for light, `@media (prefers-color-scheme: dark)` guarded as `:root:not([data-theme="light"])`, and `:root[data-theme="dark"]`. No colour is defined only inside a media or `[data-theme]` block. Device internals are painted explicitly in product colours in both themes — they are screenshots, not UI.
- **Screens** — HTML/CSS reconstructions of the shipped interface. No images.
- **Diagrams** — hand-authored inline SVG, themed via `currentColor` and CSS custom properties, with labelled edges.
- **Motion** — one auto-advancing screen carousel: 3.8s dwell, pauses on hover and focus, manual dots, visible pause control, fully disabled under `prefers-reduced-motion`.
- **Tabs** — `role="tablist"` with `aria-selected` / `aria-controls`, arrow-key and Home/End navigation, hash deep links, and `history.replaceState` so the back button leaves the page rather than walking tab history. The inactive panel uses the `hidden` attribute so it leaves the accessibility tree.
- **Responsive** — verified at 1440 / 900 / 390 px. Wide content scrolls inside its own `overflow-x: auto` container; the page body never scrolls sideways.

### Validation run before each publish

1. Tag-balance parse — zero unclosed or mismatched elements
2. Theme audit — zero colour literals defined only in a media or `[data-theme]` block
3. Scan test on **both** versions — strip all prose; the spine alone must still tell the story
4. Duplicate-ID check
5. Prose word count against the Compact budget
6. Live-URL check after deploy — status, doctype, charset, ₹ glyph rendering

---

## 15. Change history

| Date | Change |
|---|---|
| 20 Aug 2026 | Initial build from the screens outline. Seven screens reconstructed as HTML/CSS; product-grounded visual identity. |
| 20 Aug 2026 | Near-final pass. Added the narrative spine, protection tiers, and the closed-loop diagram. Fixed the missing Proof 01 headline and the clamped layout grid. |
| 20 Aug 2026 | Second version plus tabs. Compact visual-led version, deep links for A/B testing, auto-advancing carousel. |
| 20 Aug 2026 | Real project facts merged. All screens rebuilt to the shipped light UI; Family Overview, KYP and Advisor restraint added as their own sections; credit attribution corrected. |
| 20 Aug 2026 | Published to GitHub Pages. Insurer names neutralised; wrapped into a standalone document. |
| 24 Aug 2026 | Measurement plan and Tiimo teardown added as companion documents. README rewritten as an index of all deliverables, correcting two stale claims ("eight screens", "no images"). |
| 24 Aug 2026 | Second export pass: five more real states including group-health-only and the Homepage. CoverRisk corrected — it returns a score and risk band, not only a cover amount. 16 screens total. |
| 20 Aug 2026 | Real screens exported from Figma and embedded, replacing 10 of 12 CSS mockups. Rating scale, KYP tab, contextual coverage checks and reasoned buy suggestions all corrected against the shipped UI. |
| 20 Aug 2026 | Screen questions answered. PRO confirmed out of scope and distinct from Advisor Portfolio; all figures confirmed placeholders. KYP rebuilt as the real rating band; invented `Avg. KYP` stat removed. |
| 20 Aug 2026 | Reference screens reviewed. Three narrative claims found unsupported and logged; KYP rating format, member-card structure and category taxonomy corrections identified. Screens pending as files. |

---

## 16. V10 — the rule set and the sequence (2 Oct 2026)

### What triggered it

Dhanesh shared two annotation sheets of worked user states and a Figma link to the
**"pitch logic - bottom section"** node
(`x1YQ5nU9BirfL1IW8CHd20`, node `3526:22821`), with the instruction to build a V10
carrying real examples, to look through that node for other use cases worth showing,
and to **remove content that now repeats.**

### What the Figma node actually contained

Read via `get_metadata` (text layers are named after their content) plus screenshots of
`4919:28398` and `3659:21849`. Everything below is quoted or paraphrased from that file —
none of it was inferred.

**Individual portfolio — the conditions**

| Condition | Rule as written in Figma |
|---|---|
| No policy, coverage score not done | Pitch health and life, the basic essential policies. Insurance on Card stays at the top until a card is added. Inactive policy card at the bottom. |
| No policy, coverage score done | Pitch plans based on the score results. Display the exact coverage required and the approximate premium. |
| Has basic policies (health, motor) | Advise life, super top-up and personal accident. Hide the inactive section when there are none. |
| Declared health/life/motor, added one | Nudge the remaining policy types. Once any policy is added, the download section becomes active. |
| Declared health/life, added one | Same, with separate copy for "single policy remaining" and "multiple policies remaining". |
| Declared health and motor, all added | Pitch life and super top-up. If only health was added, nudge to add motor. |
| Card added | Insurance on Card is hidden once a card is added. If all declared policies are added, the Add Policy pitch stays hidden. |

**The sequence rules** — four text layers beside node `4919:28398`:

- "Policy on card is always on top"
- "buy and add policy is in the middle part"
- "Download is second last if there is inactive policy otherwise it will be last"
- "if there is Inactive policy then it is always at the bottom"

**Family overview — five states** (nodes `3659:21048`–`3659:21056`): Add Family Member is
the primary action whenever no family member exists, and a secondary card once one does;
Download activates on the first policy; the inactive-policy card sits at the bottom or is
hidden.

**Pitch card copy, as shipped** — Insurance on Card, Buy Health (₹200/mo), Buy Life
(₹80/mo), Buy Super Top-up (₹299/mo), Buy HospiCash (₹35 one time), Buy Personal Accident
(₹100/mo), Buy Home cover (₹140/mo), Download portfolio, Found 2 inactive policies.

### What V10 added

| Section | Why it is new, not a restatement |
|---|---|
| **04 · The rule set** | Six real states as worked-example cards, each with primary action, pitch and reasoning. Replaces assertion with the thing itself. |
| **05 · The sequence** | The fixed four-slot order, as a diagram plus the real card copy. Answers the strongest objection to a recommendation layer — that it makes a screen unpredictable. Nothing in V9 covered this. |
| **07 · Family** | Upgraded from two branches to the real 2×2: policy added × family member added. |

### What V10 removed as repetition

Three V9 sections were all saying *state → response* at different grains:

- **V9 §04 Experience** — four screens with one-line captions, no rule stated
- **V9 §05 Personalisation** — the CoverRisk before/after, now a callout inside §04
- **V9 §10 Components** — the edge-case table, now inside the §04 *See more*

Twelve sections became eleven, with roughly double the evidence per section.

### Claims deliberately not made

- Nobody is credited with *requesting* the kept-out placements — the log records the
  Advisor banner being **declined**, not asked for.
- The pitch card copy is quoted as what the cards say. It is **not** presented as
  Dhanesh's copywriting.
- No engagement, conversion or usage figure appears anywhere in V10.

### Still open

- Body font — Charter serif vs a system sans. Unresolved; the serif is deliberate.
- The five-colour signal rail — helps scanning, works against a calm surface.
- Real visit-frequency numbers, dead-click counts, and the dead-click baseline export.
  Session-replay retention is 30–90 days, so this one is time-sensitive.

---

## 15 Oct 2026 — V12, the compact version

**Feedback.** Founders scan; long pages get skipped. Wanted a version that shows strategy, UX
and skills with far less reading, with the depth one tap away inside each section.

**Done.** Added V12 as the default tab: six beats, one claim and one visual each, skill chips
per beat, a hero with fact tiles, a one-minute summary and a skills index. All V11 See-more
content, tables and decision blocks were merged into six overlays. Surface: 2,604 → 851 words.

**Checks.** No duplicate ids; every `data-open` resolves; V12 tags balance; SVG markers
resolve inside the panel; no horizontal overflow at 400px; rendered at 1280 and 400.

---

## 5 Nov 2026 — Shapoorji and ICICI case-study pages from Figma

**Asked.** Code the Kingdom OTT, SPRE and ICICI case studies exactly like their frames in the
ProSure Figma file.

**Done.** `home/work/shapoorji/` and `home/work/icici/`, built by the new `tools/build-case.py`
in the Invesco page's shell; home cards for both now open them. Converter fixes found by
comparing each page against the Figma render: rotated layers (placed by `relativeTransform`),
frame strokes and inner shadows painted above children, layer blend modes, empty list lines.

**Judgement calls.** SPRE's Next Project card in Figma is *Altin*, which has no page; it shows
the ICICI card and links there, following the home page's order. Opaque PNGs ship as JPEG.

**Kingdom OTT.** Figma refused the geometry request (Starter tier, `Retry-After` ≈ 4.6 days), so the page was built from the plain layer tree with its 18 vectors exported as SVG. Home card and Invesco's Next Project now open `home/work/kingdom/`; every home card is a page now. Its *Explore Figma File* button has no target in the design and is left unlinked.

---

## 5 Nov 2026 — Loading experience on the portfolio pages

**Asked.** A loading animation and page loader while images and content load, for a better
experience across the portfolio and case studies.

**Done.** `tools/add-ux.py`, applied to home and all six case studies: a branded loader with a
real progress bar (first-screen images + fonts; 4s ceiling; CSS bail-out without JS), lazy
background images with a shimmer placeholder, image fade-in on home, cross-document view
transitions, hover prefetch. Reduced motion turns off every animation.

**Checks.** Loader removed after load on every page; all lazy images arrive (339/339 on
Shoppers Stop); full-page render identical before and after; no JS errors on any page.

---

## 5 Nov 2026 — Lighter images, reading aids, link previews

**Asked.** Apply the follow-up list: lighter images, reading aids, link previews (mobile layout
and analytics need decisions — see CONTEXT §9).

**Done.** All images re-encoded as WebP with `tools/webp.py` (kept only where ≥10% smaller):
~117 MB → ~19 MB across home and six case studies; Kingdom alone 60.7 → 4.2 MB. Reading-progress
bar and back-to-top on every case study. Open Graph and Twitter tags plus a 1200×630 `og.jpg`
per page, rendered from the page's first screen.

**Checks.** WebP compared against the Figma render at dashboard-text size: indistinguishable.
Real-browser session over the DevTools protocol: lazy images arrive after scrolling, progress
bar tracks position, back-to-top returns to 0 and moves focus to the header. Tags balanced, no
duplicate ids, no nested links, no external sources on any page.

---

## 5 Nov 2026 — Phone layout for every case study

**Decided.** Dhanesh chose an automatic reflow over designing mobile frames, and GoatCounter for
analytics (waiting on his GoatCounter code).

**Done.** `tools/mobile.mjs` reads each published desktop page in headless Chrome and writes a
single-column version into the same file, shown below 768px. Article text becomes real HTML at
phone sizes; text that other layers cover in the design is skipped (the ICICI hero carries a
hidden duplicate title and an "Altin" line); visuals are split into stacked rows and columns
and captured from the page at up to 2×. 171 images, ~5.4 MB, across six pages.

**Checks.** Rendered at 390px for every page: no horizontal scroll, text readable. Tags
balanced, no duplicate ids, no JS errors at 390 or 1440. Kotak keeps one of its seven screen
recordings on phones; the six inside device mockups show as stills.

---

## 9 Nov 2026 — Interaction pass: Tiimo companion, portfolio, case study

**Asked.** Improve "this todo list app" (Tiimo, the only one in the repo) through motion, small
interactions, error states, edge cases, haptics, loading and accessibility, and use the repo, skills and
connectors to improve the case studies. Skills used: motion-design-principles, ui-micro-interactions,
animation-craft-review. A subagent reviewed V11/V12 against the animation-craft bar; every finding
applied here was re-measured before the fix.

**Tiimo.** New `tiimo-teardown/interaction/`: ten findings → ten patterns, a motion spec, a haptic map
(including where haptics are withheld and why), error and loading states, 14 edge cases, an
accessibility table, and a validation plan. The prototype is a working day planner you can break in
eight ways. Linked from the teardown's contents and its end.

**Portfolio (`home/`).** Committed first: the 7 Nov session's uncommitted hover feedback, distance-based
image loading, and outside links in a new tab. Then, in `tools/add-ux.py`: hover rules gated to
pointer devices on every page; failed images stop shimmering and retry; pause/play on every Kotak
recording; press feedback on back-to-top. `pop.js`: the exit animation was being cut by an instant
`visibility` flip; the page behind is now inert. `scroll.js`: the chip follows resizes, and the bounce
stops after four cycles. Shoppers Stop: the Explore row stops for good once the visitor takes it.

**Case study.** Version bar 654px → 71px tall on phones; no more sideways scroll on V12; Pause motion
button; quieter simulator live region; 44px targets; V10 index links unhidden; deep links, focus on jump,
inert behind overlays; hover gated.

**Checks.** Headless Chrome over the DevTools protocol:
- **Prototype: 123/123 checks** at 1440, at 412, and in reduced-motion dark mode. Every state, undo,
  focus return, Escape, a triple tap on Done, large text with no overflow, no JS errors.
- **Portfolio: 78/78** on all seven pages at 1440 and 412. No ungated hover, the popover exit plays and
  inert clears, recordings pause and the pause sticks, blocked images fall back and recover on
  reconnect, the Explore row holds once taken. The only console errors were `file://` font CORS, which
  disappear over HTTP.
- **Case study: 44/44** at 375 to 1280.
- Inline scripts parse, tags balance, no duplicate ids. Running `add-ux.py` twice gives no diff.

**Not done.** The two-phase collapse for simulator slots, the index-label rework (it still animates
`max-width`), and tiered reduced motion in V11/V12 (the global rule still removes all motion under
reduced motion). Google Drive needs re-authorising before it can be searched.

---

## 9 Nov 2026 — Everyday layer on V12: the engine as a car dashboard

**Asked.** Explain with everyday, real-life examples; use them in diagrams; make the diagram animated or
interactive so it shows everything at once and unfolds through interaction or animation.

**Decision.** One analogy world, the car, so every example points at the same picture: sensors are the
data CoverSure already had, the order of importance is the protection ladder, the dashboard's one message
is the next step, the gauges that never move are the fixed slots. Mapping table in CONTEXT §17.
Applied to V12 in place because it is the default view; no new version tab.

**Built.** Section 00, "It works like your car's dashboard": a car row and a Portfolio row through the
same three columns, six steps that dim, light and swap the one moving message, a caption per step with
both readings and a link to the beat that proves it. A car lens on the beat-03 ladder. One everyday line
per beat; the dead click as look-alike wiper and indicator stalks in the beat-01 overlay. New green
tokens for the everyday layer.

**Honest cost.** V12's surface grew from 806 to 1,541 words by the same count; 244 of them show at once in
section 00, plus 121 in the everyday lines.

**Checks.** 39/39 new-layer checks in headless Chrome (walkthrough, take-over, keyboard, Pause motion,
reduced motion, phones at 375 and 412, dark mode, ladder lens); the 44/44 case-study suite still passes;
tags balance, no duplicate ids, markers resolve in their own panel, no colour literals outside the
token blocks, no undefined classes.

---

## 9 Nov 2026 — Component presentation: real components, not full screens

**Asked.** The UI screens and component mockups read as amateur; small components were shown as full
phone screens.

**Found.** V12 showed the KYP scale as a raw capture of the Figma component set (grey canvas, dashed
purple selection border); the member chips as the top of a full screenshot with status bar and back
arrow; the fixed frame, the pitch pair and the restraint states as hand-built grey boxes.

**Done.** Exported the shipped components from Figma at 2x and rebuilt each V12 visual from them (table
in CONTEXT §18). The fixed frame became an annotated spec of the real bottom section. The chips tile now
shows the two controls the dead click confused. The KYP tile lets the reader switch the real rating
component on the real card. The shared rating-scale image was rebuilt clean for every version. The ₹1 Cr
card's price is corrected to the shipped ₹500/month in V12. Old mock-component CSS removed.

**Checks.** 31/31 presentation checks: images decode, nothing overflows its canvas or the page at 375,
412, 768 and 1440, components shown at ≥ 0.7 of their own size, light canvas in dark mode, the KYP overlay
aligned to the card's own rating, the band at a fixed height. The case-study suite (44/44) and the
picture suite (39/39) still pass. Structure checks clean.

**Open.** V11 and V10 still pair ₹1 Cr with ₹80. The Figma REST API is rate-limited until about 14 Nov.

---

## 10 Nov 2026 — Section 00 as a four-beat story

**Asked.** The car picture was still hard to understand and needed too much reading; most of the meaning
sat outside the diagram. Make it easy, and tell it with motion or interaction.

**Done.** Replaced the 2×3 grid and its caption box with one scene, *Already knows → Picks → Shows*, told
in four beats with six-word titles: it already knows · it picks what matters most · it shows one thing ·
or nothing at all. The scene carries the meaning: two signals flag, pulses travel to the engine, the
higher rung's candidate wins, one message lands while everything else is tagged *fixed*, then all clears.
It plays in a car, morphs in place into Portfolio, plays again. Also fixed the misaligned caption in the
old "Everything at once" state (it is gone with the grid).

**Measured.** 45–53 words on screen per beat, against 244 for the old picture at rest.

**Checks.** 38/38 story checks (sequence and timing, the winner each beat, morph, rest, take-over and
resume, keyboard, Pause motion, reduced motion, phones at 375 and 412, 768, dark mode); the case-study
suite 44/44 and the component suite 31/31 still pass; structure checks clean.

---

## 15 Nov 2026 — V12 sections 00 and 01 removed

**Asked.** Remove section 01 (*"A bug fix exposed the real gap."*) and the car picture (section 00) from V12.

**Done.** Both sections are removed, along with the problem overlay that only 01 opened and the CSS and
script only those two used. The hero's *The gap* card stays as a statement, without a link. The remaining
beats are renumbered 01–05, and the tab says *5 beats*; the ids are unchanged. The V12 surface went from
1,281 to 909 words.

**Checks.** 56/56 browser checks at 1440, 768, 412, and 375 (dark mode, reduced motion):
- the sections and the overlay are gone;
- the beats are numbered 01–05;
- every in-page jump resolves;
- there is no horizontal scroll;
- the ladder lens, the KYP rating, the engine band and overlays 2–6 work;
- there are no script errors.

Structure checks are clean, and no new colour literals were added.

**Same day.** The hero's "What this shows" chips and the "Recently shipped — no outcome numbers yet …" line
are removed, along with their CSS. The browser checks still pass (56/56).

---

## 15 Nov 2026 — Ladder by priority with 3D icons; Restraint in three states

**Asked.**
- **Ladder:** the placement made priority hard to read. Fix the hierarchy and add the 3D icons from Figma.
- **Restraint:** explain the "said they have policies, none stored" state with highlights and an arrow.
  Add the "said none" state (CoverRisk on top, then buy health and life).

**Done.**
- **Ladder:** the staircase SVG became a top-down list.
  - Rung 1 is largest and filled; rungs 2–3 step down in weight.
  - The gates between rungs carry the conditions.
  - Products carry the shipped 3D icons, pulled from Figma through the MCP.
- **Restraint:** now three states with *Said · Stored* inputs and a reason under each slot.
  - In "said some", the words health, life and motor are marked on the prompt, and an arrow is drawn from
    them to Super Top-Up.
  - "Said none" shows the CoverRisk card from Figma, then the shipped Buy health and Buy life cards.
- The page grew from 4.68 MB to 4.80 MB.

**Checks.**
- The new checks pass 56/56 at 1440, 768, 412, and 375 (dark mode, reduced motion):
  - the rungs stack in order and rung 1 is the largest;
  - the reveal runs only when motion is allowed;
  - the arrow starts at the "health" mark and ends at the card;
  - the car lens swaps every label;
  - every component is at least 0.7 of its own size;
  - there is no horizontal scroll and there are no script errors.
- The earlier suite passes 56/56. Structure checks are clean, with no new colour literals and no undefined
  classes.

**Open.** State 1 (a health-only policy with Super Top-Up below) contradicts the ladder rule; it was flagged,
not changed.

---

## 16 Nov 2026 — imagery on the V12 visuals

**Asked.** Add images or background images to the visuals, tables and graphics, wherever needed. Use the repo,
skills, MCP and plugins saved in Claude.

**Used.**
- **Figma MCP:** Component 351 icon fills, symbol exports and state screens.
- **The repo's screen exports.**
- **Skills:** CoverSure brand guidelines (use 3D icons when there are no photos; Electric Blue and Mint) and
  design guardrails (an image only where it has a job).
- **Not used: Magnific.** It would cost credits, and generated art would break "real over impressive".

**Done.**
- **Hero:** an image of the ladder as depth, built from the real 3D icons.
- **Simulator** (V12 and V11): an icon in every slot.
- **UX overlay slot table:** icons beside the card names.
- **Closing band:** a Portfolio hub image.
- Details are in CONTEXT §21. The page grew from 4.80 MB to 5.16 MB.

**Checks.**
- The new suite passes 50/50 at 1440, 1024, 768, 412 and 375 (dark mode, reduced motion). It checks that:
  - both images decode and are marked decorative;
  - the hero image clears the kicker, headline and standfirst, and the closing image clears the closing text;
  - every simulator state, in both V12 and V11, shows the expected icon (and none for Critical Illness);
  - all ten table rows have their icon;
  - there is no horizontal scroll and there are no script errors.
- The earlier suites pass 56/56 and 56/56.
  - The edge check now allows the hero image, which `.v12-hero` clips on purpose.
- Structure checks give exactly the same output as before this pass.

---

## 11 Dec 2026 — V13: how it works, as stages

**Asked.** Dhanesh shared eleven screenshots of Circle's Instagram ads. The ads put a centred claim and a line
naming the parts over a blue grainy stage, with white cards holding real UI, wired together. He asked for a new
version that presents the components and the strategy that way, with motion showing how the data connects and
the screens change, and with clean typography and spacing.

**Done.**
- **V13**, now the default tab: the V12 story as five stages. The full record is in CONTEXT §22.
- **System:** the three inputs, the engine's *If / Then*, and what Portfolio shows next, in four states.
- **Strategy:** what the user holds → the ladder → the engine band, in three states, with the gate opening once
  both are held.
- **UX:** the fixed frame with the band cycling, and Know Your Policy wired onto the policy card, in five ratings.
- **Restraint:** what the engine knows → the Portfolio order, in three states, plus what was kept out.
- **My role:** With Product and I connected, both wired into I built.
- **Motion follows the data.** The changed inputs flash, dots run down the wires, and each next card changes when
  its dot arrives.
- **No new claims.** All copy is V12's, or a fact already recorded in CONTEXT §4.
- **No image bytes duplicated.** V13 borrows V12's shipped exports at load (+78 KB in total).

**Decided without asking (flagged).**
- **Restraint, state 1:** shows health and life saved, with Super Top-Up below, so it agrees with the ladder.
  V12's version is unchanged and still open.
- **Left out of V13:** the car analogy, and the member chips.

**Checks.**
- The new suite passes 112/112 across five widths, dark mode and reduced motion.
- Structure checks are clean, with no new colour literals.
- The older versions were regression-checked.


---

## 13 Dec 2026 — V13: state buttons on top, pastel stages

**Asked.** Dhanesh shared a screenshot of the System stage. The state buttons sat below the stage, so it was hard
to tell they were tabs; he asked for them on top. The heavy blue gradient made the motion and the components hard
to see; he asked for a pastel background instead.

**Done.**
- **State buttons moved above the stage** in System, Strategy, UX and Restraint. Captions and notes stay below.
- **Pastel stage** in place of the blue gradient: a pale blue with a mint glow, from tokens only.
- **Everything on the stage restyled for a light background.** That covers the wires, the larger dots, the
  "changed" ring (now blue), the engine and rung rings, the gates, the ghost cards and the closing band's text.
- **The closing hub image** now fades at its edge, because its glow showed as a faint square on the pastel.
- The full record, and the two standing rules this sets, are in CONTEXT §22, *Revised 13 December 2026*.

**Checks.**
- The V13 suite passes 131/131. That is 19/19 each at 1440, 1024, 768, 412 and 375 and at 1440 in dark mode, and
  17/17 at 412 in dark mode with reduced motion.
  - The dark runs first crashed on a stray headless Chrome; run alone, they pass.
- Structure checks are clean, and the count of colour literals is unchanged at 145.
- The `index.html` diff touches only V13's CSS, markup and script, so the older versions are unchanged.
- Screenshots were checked at 1440, 768, 412 and in dark mode. Frames captured mid-change show the blue ring, the
  dots and the handoff clearly on the pastel.

---

## 13 Dec 2026 — V13: each change told step by step; components shown bare

**Asked.** Dhanesh shared a screenshot of the System stage. A first-time reader could not tell what changed, why,
or what the app showed in the end. He asked for the change step by step: first the action, then the reaction,
then the response. Then, about *Portfolio shows next*: the big card was mostly empty when a small component was
showing, so show only the component.

**Done.**
- **A story strip above every state stage**, with three numbered steps (*Action*, *Reaction*, *Response*) and one
  plain sentence per state. On System and Strategy each step sits over its column.
- **The stage plays the steps in order.** The inputs change and ring. The later steps wait faded, with their
  sentences hidden. A dot carries the change, and each step lights up and rings when it arrives. Each step holds
  for 1.3 s, and the auto-advance waits are longer so all three can be read.
- **The four output cards are gone.** The app's components now show bare, on a surface that fits whichever one is
  on screen. Wires end on that component.
- **The Strategy and Restraint captions and UX's second note** were folded into the strips, so nothing is said
  twice.
- The record, and the two standing rules this sets, are in CONTEXT §22, *Revised 13 December 2026, second pass*.

**Checks.**
- The V13 suite now has 25 checks: 21 with reduced motion, which skips the timing checks. It passes 171/171:
  25/25 each at 1440, 1024, 768, 412 and 375 and at 1440 in dark mode, and 21/21 at 412 in dark mode with
  reduced motion.
  - New checks: the step order (only the inputs change first; reaction and response wait faded and unwritten;
    then the dot; then everything changed and nothing faded), three steps on every state stage, a sentence for
    every state, no wrapper card on the components, and each surface fitting its component.
  - The test now scrolls to each stage itself. On phones the story strip puts the stage below the section's
    first screen, and the stages only enter and advance while they are on screen.
  - The dark runs finish and print their result, but Node then stays open on the browser connection. That is a
    harness quirk, not the page.
- Structure checks are clean, and the count of colour literals is unchanged at 145.
- Frames captured at four moments of a System change show Action, then the dot, then Reaction, then Response.
  Screenshots were checked at 1440, 768 and 412.
- Words: +126 on screen at rest (about 30 per stage), measured the same way before and after.

---

## 13 Dec 2026 — V13: each sentence moved beside the part it explains

**Asked.** Dhanesh, with a screenshot of the story strip: it was far from the diagram and easy to miss. It took
him two minutes to find it, and a new reader would not find it at all. Put each sentence next to the part it
belongs to, following the placement principle for connected elements.

**Done.**
- **The story strip is gone.** Each of its sentences is now a note (number, step name, sentence) right beside its
  part. *Action* sits above the inputs. *Reaction* sits above the engine or the ladder, or below the action card
  on UX and Restraint. *Response* sits inside each state of the output component, so it moves with the component.
- **Wires** still meet the component's own surface side by side. Stacked, they land on the note, so phones read
  arrow → sentence → component. Output states now sit at the top of their reserved space, so the arrow into
  *Response* is short.
- **Fixed on the way:** below 1024px the policy card spilled past its frame, and at 412 past the stage. It now
  shrinks to fit, and stays above 0.7 of its own size.
- The copy is unchanged, only moved.
- The record, and the standing proximity rule, are in CONTEXT §22, *third pass*. The new standing instruction to
  leave dark mode until the changes are done is in CONTEXT §1.

**Checks.**
- The V13 suite has 27 checks. It passes 27/27 at 1440, 1024, 768, 412 and 375, in light mode. New checks: every
  visible note sits within 24px of its part and on its left edge (worst case 12px, 0px), and no strip is left.
- One 375 run missed the auto-advance once; it passed on rerun and at every other width. That looks like timing in
  the test, not the page.
- Structure checks are clean; colour literals unchanged at 145.
- Light screenshots checked at 1440, 768 and 412.
- **Dark mode not run**, per Dhanesh. It is due once, when the changes are done.

---

## 13 Dec 2026 — V13: tabs inside the stage, motor icon, "Don't have insurance"

**Asked.** Replace the signup "None" chip with *Don't have insurance*, and give Motor a 3D icon like Health and
Life. Then move the state tabs inside the stage, close to the components, so readers see they can click and can
see the status. Use a better option if there is one.

**Done.**
- **The tabs and Play/Pause are now the first row inside each stage**, centred, about 30px above the diagram,
  restyled for the light stage. A vertical tab list in the Action column was considered and rejected because it
  would squeeze the diagram.
- **"Don't have insurance"** replaces "None" for what users said at signup (System, Restraint).
- **Motor has the shipped 3D car** from the signup screen in Figma (`10390:21390`). §20 had recorded that no
  car icon existed; it does, just not in Component 351.
- System's input column is slightly wider, so Health, Life and Motor fit on one row.
- The expired Figma token is noted in CONTEXT; the Figma connector was used instead.
- The record is in CONTEXT §22, *fourth pass*.

**Checks.** 27/27 at 1440, light. Structure clean; colour literals 145. Tablet, phone and dark mode wait until
Dhanesh says desktop is final.

---

## 13 Dec 2026 — V14: restructured for readers outside CoverSure

**Asked.** An honest read of whether V13 works for its audience, and better options where they exist. Then:
*"apply this all above feedback on version 14 so i can review the changes between 13 and 14"*, with answers:
before the engine — one sentence; project facts — one compact section; early numbers — the Portfolio usage
report (1 Sep – 6 Dec 2026); Family Overview — shipped, to push family adds organically; audience — outside
CoverSure; hide the older tabs — no.

**Done.**
- **V14 is a new tab, first and the default.** V13 is unchanged, one tab to the right, so the two compare
  side by side. Every older tab stays visible.
- **Seven sections** instead of five stages: the problem, the system, the strategy, the screen, Family
  Overview, my role, early numbers. A compact project-facts strip sits under the hero.
- **The hero shows the shipped screen**, not only a claim: *Add your policy*, for a user who said at signup they
  hold health, life and motor cover but saved none.
- **01 The problem** pairs each of the product head's three problems with what was designed for it. The
  navigation fix appears once, as one of the three, with its shipped chip and row.
- **04 The screen** shows the whole Portfolio screen, with a note beside each slot and a bracket on the engine
  band. It replaces V13's UX and Restraint stages. The rating states moved into an overlay.
- **05 Family Overview** is a new stage, with the three shipped family components.
- **07 Early numbers** gives four ratios and names what the data cannot show yet. It does **not** claim the
  engine raised adds or purchases: the data starts after launch, the engine's cards send no events, Add Policy
  taps are not split by button, family adds send no event, and add and upload rates were flat month to month.
- **Terms defined for outside readers:** CoverRisk in 02, term life and Super Top-Up in 03, Know Your Policy in
  04 and its overlay.
- **Kept off the page:** every absolute count and the analytics vendor's name. The next-month return rate
  is left for Dhanesh to decide.
- **Wording corrected before publishing:** 07 first said "Portfolio's first three months". Nothing confirms
  September was the launch month, so it now says the data starts after launch and covers three full months.
- CONTEXT: §1 (tabs stay visible), §2 (audience), §5 (Family Overview shipped), §6 (what the numbers allow),
  §9 (open questions, in plain words) and a new §23.

**Checks.**
- New V14 suite: 40/40 at 1440, 36/36 at 1440 with reduced motion, 38/38 at 820 and at 390, light mode.
- V13's 27 checks still pass inside the new file.
- Structure clean; colour literals 145. Scan test passes.
- Screenshots checked at 1440 for every section, every Family Overview state and the rating overlay; at 390
  for the hero, 01 and 04.
- **Dark mode not run**, per Dhanesh; tablet and phone polish waits until desktop is final.

## 14 Dec 2026 — V15: the case study in the portfolio's style

**Asked.** Apply the styling and layout of the portfolio's case studies (ProSure `255:5822`) to V14 as V15, so
all his case studies look and feel alike. Exact copying is not required, and sections may be recreated where that
gives more impact. Use motion, sound and hover on desktop, so the case study is intuitive for the people checking
it.

**Done.**
- **V15 is a new tab, first and the default.** V14 is unchanged, one tab to the right; every older tab stays.
- **The portfolio's frame**, with V14's words and stages inside it:
  - its sticky header, with section links and a progress line; on V15 the version bar scrolls away;
  - its split hero, with the Eiko headline on midnight beside the shipped *Add your policy* screen and two pink notes;
  - the brand card ("What I designed", four figures) and the white Project Overview and Challenges cards;
  - two-tone headings with emoji-labelled lists, and the stages on pastel cards;
  - the CTA card, the Get In Touch popover from `home/pop.js`, and a navy "More work" band.
- **Motion and hover, on desktop:**
  - blocks rise in once and the brand figures count up;
  - the hero screen leans toward the pointer, and a soft light follows it on the dark cards;
  - hovering a stage part brings its wires forward;
  - in 04, notes and the parts they explain light up together.
  - All of it is gated to fine pointers and off under reduced motion or Pause motion.
- **Sound, opt-in.** Six CC0 cues (uisfx 0.4.0, soft pack) are inlined. They play only for what the reader does: a
  toggle, a picked state and its response, an overlay. Never on hover, scroll or auto-advance. See `SOUNDS.md`.
- **Fonts:** the portfolio's Eiko, Pangram Sans and Neue Montreal, embedded whole from `home/fonts/`.
- **One wording change:** the H1's em dash is now a comma, because Eiko draws the dash as a long rule.
- **Fixed while building:**
  - the page's global `section` padding and rules leaked into V15 and are reset there;
  - the hero's notes were kept clear of its edges;
  - on phones the 01 component images had shrunk to 0.55× and now get the full width.
- CONTEXT: header, §8 (repo map, `SOUNDS.md`), §9 items 10–11, §15 (the frame's node) and a new §24.

**Checks.**
- New V15 suite: 75/75 at 1440, 72/72 at 1440 with reduced motion, 64/64 at 820 and at 390, 61/61 at 390 with
  reduced motion, all in light mode.
- V14's 40 and V13's 27 checks still pass inside the new file.
- Structure clean; colour literals 145. Scan test passes.
- Screenshots checked at 1440 (every viewport, the popover, a hovered stage, sound on) and at 390 (every viewport).
- **Dark mode not run**, per Dhanesh; V15 is light only for now.

**Open for Dhanesh.** The hero uses the shipped screen, not a photo like the other case studies; a stock or
generated photo is possible, at a cost. The fonts could be subset, but that needs a font tool installed (§9 items
10–11).

## 14 Dec 2026 — V15: the playful sounds replaced

**Asked.** *"sounds in v14 are not right, its feel like something like kids game. so dont want those kidish
sounds"*. V14 has no sound, so this is V15's first set (the uisfx `soft` pack).

**Found, measured.** earshot is not installed here, so the files were decoded in headless Chrome and measured,
not listened to.
- Every `soft` cue is a pure tone (tonal share 0.96–1.0).
- The toggles and open/close slide about an octave (11–13 semitones); select rises 7; two cues bounce twice.
- `minimal`, `studio` and `glass` use the same sliding recipes, so changing pack alone would not fix it.

**Done.**
- **Two cues instead of six,** both uisfx `zen`, CC0:
  - `press` plays for switching sound on, picking a state, and opening the popover or an overlay;
  - `release` plays for switching sound off and for closing.
  - Measured: 50–55 ms, one onset, no pitch movement, tonal share 0.17–0.29.
- **The step cue is gone:** nothing plays when a stage's response lands about 4 s after a pick.
- Still off by default; never on hover, scroll or auto-advance.
- `SOUNDS.md` rewritten, with the rejected pack and its measurements under *Not used*.
- CONTEXT: §1 gains *No playful sounds*; §24 updated.

**Checks.**
- V15: 76/76 at 1440, 73/73 with reduced motion, 65/65 at 820 and at 390, 62/62 at 390 with reduced motion.
- A new check confirms nothing longer than 0.2 s plays.
- The inlined bytes match the two zen files. Structure clean; colour literals 145.

**For Dhanesh's ear.** Whether the new taps sound right is his call. If he would rather choose by ear, he can send
files from ElevenLabs UI elements or Soundsnap, or V15 can have no sound at all.


## 14 Dec 2026 — Share policy case study added

- `share-policy/` (V2, modelled on V14) and `share-policy/v1/` added, with a README row. Google Fonts links removed
  from the repo copies (no external requests).
- Launch numbers added to both: launched 30 July 2025; starters ~3.2x, completed shares 2x, completion ~46% → ~29%.
  The dip is stated on the page, not hidden. Context in CONTEXT.md §25.

## 15 Dec 2026 — Share policy: nudges for each policy type

- V2 §03 rebuilt as tabs (Health, Life and term, Group, Motor): each type's risk, who to share with, and its nudges,
  labelled "In the design" or "New in this set". Motor is new. V1's policy-detail see-more gained motor and the health
  "cashless stays locked" line. Asked by Dhanesh.

## 15 Dec 2026 — Share policy V3: motion, strategy map, prototype

- V3 at `share-policy/` (V2 moved to `share-policy/v2/`). Animated strategy → entry point stage, clickable
  end-to-end prototype, compact copy. Checked in Chrome at 1440 and 390: no horizontal overflow, no script errors,
  prototype clicks through to the shared screen. Context in CONTEXT.md §25.

## 15 Dec 2026 — Share policy V4: portfolio-site design language

- Dhanesh said V3 looked unpolished and not like the Kotak or Shoppers Stop case studies. V4 at `share-policy/`
  rebuilds it in the `home/work/` style (fonts, cards, hero, story carousel, challenges, design goal, text + phone
  pairs, CTA, More Work). V3 moved to `share-policy/v3/` with images from `../img/`.
- Checked in Chrome at 1440 and 390: no horizontal overflow, no script errors, every image and font loads,
  prototype clicks through to Shared history. Context in CONTEXT.md §25.

## 17 Dec 2026 — Share policy V5: entry points and personalised messages first

- Dhanesh asked whether V4 reflected his focus (entry points that raise footfall, copy per policy type built from the
  user's own data, share flow secondary) and sent a review PDF. V5 at `share-policy/` restructures the story around
  that; V4 moved to `share-policy/v4/`. A one-page note on what V4 had and what V5 changes was written as a Claude Doc.
- Checked in Chrome at 1440 and 390: no horizontal overflow, no script errors, every image and font loads; the
  entry-point stage, policy-type tabs and prototype work. Context in CONTEXT.md §25.

## 21 Dec 2026 — Share policy V6: Shoppers Stop styling, same entry-points-first story

- Dhanesh asked for the Shoppers Stop case study's styling and colours with the content from the 17 Dec discussion,
  a note on whether V5 carried that thinking, no dull or gaudy colours, and motion where it makes things compact.
  V6 at `share-policy/`; V5 moved to `share-policy/v5/` (paths rebased, footer links back to the current version).
  Badge SVGs from CoverSure-animation copied to `share-policy/img/`. The note (V5 check and V6 changes) is a Claude Doc.
- Checked in Chrome at 1440 and 390: no horizontal overflow, no script errors, axe WCAG 2 AA clean, every image and
  font loads from the repo copies; the stage, flip cards and prototype work. Context in CONTEXT.md §25.
- Same day: Dhanesh said the badge flip in the Challenge sentence blinked and was hard to understand. The three badges
  now sit together in a static sentence (staggered in once). Fixed a flip bug that left old frames stuck invisible,
  which also affected the rotating home cards.
- Same day: Dhanesh found the data → message diagram hard to understand. Redrawn as three numbered steps (facts the
  app knows → the home card with matching numbers → what one tap does), stacked on phones.
- Same day: Dhanesh asked for an audit from a founder's scan. Written as a Claude Doc (what works, what doesn't, a
  proposed scan layer + Know more structure); findings in CONTEXT.md §25.
- Same day: V7 built from the audit as a preview at `share-policy/v7/` (V6 stays at `share-policy/` until Dhanesh
  chooses). Checked at 1440 and 390: no overflow, no script errors, axe clean.

## 22 Dec 2026 — Share policy: guardrails as one line

- Dhanesh: the three guardrails under the data diagram needed to be more compact. Now one row of chips ("Only data
  the app holds", "In-app, no banner or push", "Information, not promises") in V6 and the V7 preview.
- Dhanesh: no capsules for "manage / renew / know your policy". The Problem sentence is now plain text with the key
  phrases in bold, in V6 and V7. The badge SVGs stay in img/ for the older versions.
- Dhanesh: the three "why" cards (who it's for / why the family needs it / what CoverSure gains) needed compact text.
  Each is now one short sentence of about 10 words, in V6 and V7.
- Dhanesh: no title plus sub-text on the story cards, one line only. Labels removed; each card is one white line
  ("One person holds every family policy." / "At a hospital, the family needs the details." / "Each share reaches
  someone new, with a report every 3 months."), in V6 and V7.
- Dhanesh: the entry points are the main part of the case study and looked secondary. V7's entry-point section
  rebuilt: "The key decision" heading ("People Weren't Coming to Share Policy. So It Went to Them."), 3.2x beside it,
  three one-line reasons (rare visits for manage/pay/buy; a better flow can't help if nobody reaches it; so start at
  the entry points), then the four real screens on phones along the user's journey with each entry point lit and
  lifted off the screen. V6 unchanged.

## 23 Dec 2026 — Share policy: Problem section rebuilt for a scan

- Dhanesh: the Problem section (funnel bars, then three gap columns with "Fixed by" pills) was hard to understand and
  didn't say what it was about before reading. Now in V6 and V7: "The problem" label, heading "Why People Didn't
  Share", the static sentence, then three rows read left to right: what stopped them (red) → what I changed (green,
  linking to Entry points, Messages, Flow). One line per side. Funnel, illustrative note and V7's goal line removed.

## 23 Dec 2026 — Portfolio: 30-day funnel numbers

- Dhanesh shared eight funnels (last 30 days, each from *Visited Portfolio page*): Buy policy, Add policy, CoverRisk,
  Add family member, Claim Pass, Renew now. He also stated the before: one fixed Add policy and one fixed Add family
  member entry point, and none for Buy, CoverRisk or Claim Pass. Both recorded in CONTEXT.md §6 as ratios only, with
  how they may and may not be read; the questions needed before they go on the page are in §9 item 4a. No case-study
  page changed.
- Same day: Dhanesh set the framing. The result is the new traffic Portfolio sends into Buy, CoverRisk and Claim Pass
  without disturbing the primary job; completion inside each journey is that journey's own analysis. Recorded in
  CONTEXT.md §6.
- Same day: Dhanesh: the CoverRisk entry point shows only to users with no policy, so "1 in 6 of all visitors" has
  the wrong denominator. Dropped from the draft; the eligible-user count is asked for in CONTEXT.md §9 item 4a.
- Same day: V15 §07 rebuilt on the 30-day numbers: heading "Portfolio now leads somewhere new, without moving the job
  people came for."; the before state in the lede; three ratios (1 in 3 start buying, 3 in 100 shown Claim Pass, 4 in
  5 still tap Add Policy); CoverRisk named without a ratio; "Not measurable yet" updated. Checked at 1440: no script
  errors, no overflow.

## 25 Dec 2026 — Share policy: one fixed review link

- Dhanesh asked for one browser link that stays the same after every change. Given
  https://dhanesh100.github.io/Case-study/share-policy/v7/ (has every change, including the entry-point redesign).
  Pages deploys after each push; deploy for f22e4a5 (which includes b06b14d) reported success.

## 25 Dec 2026 — Share policy V7: whole case study made scan-first

- Dhanesh restated the rule for every case study: scan layer first (what it is, problem, solution, skills), a little
  more detail next, depth inside a Know more named after its topic, and motion or a prototype instead of screen after
  screen. Applied to V7:
  - Every section now opens with a plain label: Why it matters, The problem, Solution 1 · The key decision,
    Solution 2 · Right reason, Solution 3 · Less effort, Solution 3 · Less doubt, Results, My skills. The Problem rows
    point to "Solution 1/2/3".
  - Messages: heading "A Reason to Share, Written From Their Own Policy"; the animated data diagram comes first, then
    one line per policy type; the four before/after cards moved into Know more ("the message for each policy type").
  - Flow: the five-screen strip became one screen that steps through the five steps on its own (tap any step, pause).
  - Trust: three one-line points instead of label plus paragraph.
  - Hero and skills list add UI design. Entry Know more renamed "how each entry point was chosen".
  - Phone height 14,655px to 13,593px; desktop 9,762px to 9,669px.

## 25 Dec 2026 — Share policy V7: banner-style backgrounds and interface pass

- Dhanesh asked to improve the interface and to style backgrounds the way the pre-purchase entry point banners are
  styled (tones and how they merge, not exact colour codes). The banners were not found; asked him for a screenshot or
  link and built from the cream advisor banner in CoverSure-design-system meanwhile. Recorded in CONTEXT.md §25.
- V7 backgrounds: every coloured surface is now a light base with two soft glows that merge (top left, bottom right)
  and a faint toned edge. Summary (lilac), three Why cards (mint, cream, sky), Problem (rose), data diagram (sky), the
  four policy-type tiles, Flow (butter), Trust panels (rose, lilac), Results (mint) and the hero image side (cream)
  moved from dark or saturated fills to this, with dark text. Only the hero text side and the entry-point section stay
  dark (navy with blue and violet glows), so the main idea is the heaviest block on the page.
- Rules pass: first screen now says what the product is ("CoverSure insurance app · Share Policy sends your policies
  to family"); role, guardrails, hero tags and skills links are plain text, not pills; every Know more reads
  "Know more: topic"; Trust keeps one bold claim; one heading style for every section, with the entry-point heading
  the largest; Why cards no longer leave half a card empty.
- Checked at 1440 and 390: no overflow, no script errors, axe clean, five Know more panels, diagram, stage, flow
  stepper and prototype work. Desktop 9,669px to 9,459px.

## 25 Dec 2026 — Share policy V7: more room for the entry points

- Follow-up to the interface pass, per the rule that the main idea takes the most space. Entry-point section 15% to
  19% of the desktop page (1,434px to 1,688px of 8,707px; page was 9,459px).
  - Why it matters: 579px to 258px. Heading on the left, three one-line cards with cropped real UI on the right.
  - Trust folded into Flow: one section "Solution 3 · Less effort, less doubt". The stage has six steps; step 5 shows
    the access screen (a tick per policy), step 6 the family's report. The caveat about downloaded PDFs stays visible
    under the steps. The two scrollable phones moved to "Know more: the full family report and the access screen".
    Nav item "Trust" removed; #trust still resolves to that Know more.
  - Entry points: all seven are now visible. "4 moments" on the phones, then "3 more, always there" as real crops
    (Explore, every policy page, portfolio cards) in place of the one text line. The duplicate strip inside Know more
    is gone.
- Checked at 1440, 1024, 950 and 390: no overflow, no script errors, axe clean, six Know more panels, stage steps to 6
  and loops, pause and tap work.

## 29 Dec 2026 — Share policy V7: ideas from Linktree's link-in-bio page

- Dhanesh asked for a review of https://linktr.ee/features/link-in-bio (screens, section layout, motion) and for the
  ideas that fit to be used in the case study, keeping our colours. The page was opened in a browser and scrolled
  frame by frame; findings recorded in CONTEXT.md §25.
- Built into V7:
  - Summary: the four figures are white stat cards in a row instead of numbers under a rule.
  - Flow: only the active step shows its line; the other five are dimmed titles. Auto-step, tap and pause unchanged.
  - Entry points: the three always-on entry points sit on cream, sky and rose tiles at a larger size, each with a
    ring on the Share control, the same ring language as the prototype's tap hints.
  - Entry points: previous and next buttons under the four moments at widths where that row scrolls sideways.
- Checked at 1440, 1024 and 390: no overflow, no script errors, axe clean, six Know more panels, stage and arrows work.

## 29 Dec 2026 — Share policy V7: entry points one at a time, and the page unfolds in beats

- Dhanesh sent two screen recordings and 18 reference images. First recording (Linktree's phone cluster): show each
  entry point one after another instead of all at once. Second recording (a Starling Bank motion set): content that
  unfolds one piece at a time across the whole case study. Both were studied from stills.
- Built into V7:
  - Entry points: the row of four phones is now one stage. The four moments stay listed beside it; the selected
    screen flips in flat, tilts, and the entry point lifts off it with a ring on the Share control. Auto-advance in
    view, tap to choose, Pause/Play, static under reduced motion. Phones get a 2x2 grid of names above the stage.
  - First screen: three real crops (nominee row, after-purchase card, home card) labelled Place, Moment and Reason
    pop in one by one as the matching phrase of the headline lights up. The headline itself never moves.
  - Lists unfold one item at a time when scrolled to: summary, figures, why cards, why-first steps, always-on tiles.
- Checked at 1440 and 390: no overflow, no script errors, axe clean, six Know more panels, stage auto-advances,
  tap and pause work, reduced motion shows the lifted state with no auto-advance, every list ends fully visible.

## 29 Dec 2026 — Share policy V7: entry-point stage rebuilt to look modern

- Dhanesh on the first one-at-a-time stage: the reference has no black overlay and uses several elements of the UI;
  ours looked seven or eight years old. He wants it modern and seamless.
- Rebuilt: bright blue tile; the real screen as a clean card, no phone frame, no veil; three to five real pieces of
  each screen lift off at different depths one after another (home: policies row, the policy card, Share policy;
  nominee: the row, the warning, Share; after purchase: Activated, the question card, both members, the hospital-bill
  line; first visit: the question, three risks, Share Now). No rings or outlines. The first screen's phone lost its
  black frame too.
- Checked at 1440 and 390: no overflow, no script errors, axe clean, six Know more panels, auto-advance, tap, pause
  and reduced motion all work.
- Later the same day, the same rule applied to the rest of V7: always-on tiles show the Share control lifted instead
  of ringed; Know more's entry stage lifts the entry point instead of pulsing a ring; all phones in Know more are
  clean cards without a black frame. Checked at 1440 and 390: no overflow, no script errors, axe clean.

## 29 Dec 2026 — Share policy V7: seven entry points in one stage, motion matched to the reference

- Dhanesh: put the three always-on entry points in the same style, fix the extra round corner, and make the change
  from one entry point to the next fast at first and then slower, with the smaller pieces following the screen.
- The reference recording was sampled at 30 frames a second and our transition sampled the same way in slow motion.
- Built: one stage for all seven (4 moments, then 3 more: Explore, every policy page, portfolio cards); the row of
  three tiles is removed. One continuous turn with no flat pause; the screen leads and its pieces trail by 70 ms and
  up. The Explore highlight outline no longer shows. On phones the stage is above the names.
- Checked at 1440 and 390: no overflow, no script errors, axe clean, six Know more panels, auto-advance through all
  seven and wrap, tap and pause, reduced motion static.

## 29 Dec 2026 — Share policy V7: less text in the first screen

- Dhanesh: the hero has too much text to read. Cut to one line per point (idea, result, role); the headline's last
  phrase now breaks as "Right Reason / to Share." The six My skills lines and the Messages lead were shortened too.
- Checked at 1440 and 390: no overflow, no script errors, axe clean.

## 29 Dec 2026 — Share policy V7: crisp stage pieces, Why it matters without screens

- Dhanesh: the stage did not look good, pieces had extra rounded corners; use Claude or Figma for images. The seven
  scenes are rebuilt from 3x Figma exports: each piece is its own sharp image in its true shape, lifted from where
  it lives, with the product's own 3D illustrations as objects. Hero crops and the six screens are now 2x.
- Dhanesh: Why it matters is not about the UI, so no screens there. The three cards now show people and objects.
- The Figma file has a newer nominee warning line; the page quotes now match it. Open: which line shipped.
- Checked at 1440 and 390: no overflow, no script errors, axe clean, auto-advance and reduced motion as before.

## 29 Dec 2026 — Share policy V7: one palette, one grid, less text; flow as an autoplay prototype

- Dhanesh's comments on the page: remove the role and the line under the headline from the first screen, write only
  CoverSure above it, make the background subtle, remove What This Shows, and show the flow as an autoplay prototype
  where a tap leads to the next screen. All six done.
- Dhanesh: the overall UI has too many colours, too much text, and poor alignment, placement and layout. Rebuilt on
  one palette (white cards on a neutral page, navy and blue for the main idea, one pale blue behind UI) and one grid
  (same edges, label, heading and Know more position in every section). Visible text cut in every section; reasoning
  that left the page moved into Know more.
- Checked at 1440 and 390: no overflow, no script errors, axe clean, six Know more panels, entry stage auto-advance
  and reduced motion as before, flow prototype plays one full loop and pauses on a tapped step.

## 29 Dec 2026 — Share policy V7: share flow screens re-exported sharp

- Nine screens (six in the flow, three more in the clickable prototype) re-exported from Figma at 3x and saved at 2x
  under the same names. Each was compared with the old image first; framing is identical, so nothing else moved.
- Checked at 1440 and 390: no overflow, no script errors, axe clean; the flow prototype plays through.

## 29 Dec 2026 — Share policy V7: flat charcoal instead of the navy gradient

- Dhanesh: the dark blue gradient background does not look good and should go with the overall look. The hero text
  side and the entry section are now flat charcoal, as in the Shoppers Stop case study; the stage tile is flat blue.
  Flat CoverSure blue and an all-light version were rendered as alternatives and offered to him.
- Checked at 1440 and 390: no overflow, no script errors, axe clean.

## 29 Dec 2026 — Share policy V7: one art direction for the whole page

- Dhanesh: the overall look still does not read as the work of a designer with ten years' experience, and is not
  modern. He also asked for a full design audit; its ranked fixes were used.
- One blue for the first screen, the key decision and the ending; pale blue behind real UI. Open chapters instead of a
  card around every section. One type scale, two typefaces, three corner sizes, sentence-case labels, Know more as a
  quiet link.
- The page is rebuilt around the title: Place and Moment, then Reason, as one main idea (about 42% of the desktop
  page, was 19%). Why it matters and the problem are one set-up chapter. Stat tiles and the links to earlier versions
  are gone.
- First screen: two sharp real pieces with three labels; the person photo waits on his choice of source.
- Checked at 1440 and 390: no overflow, no script errors, axe clean; stage, flow prototype, reduced motion and all six
  Know more panels work.

## 30 Dec 2026 — Share policy V7: the product thinking, upfront

- Dhanesh: the case study presents a senior product designer who thinks as product and understands the problem, the
  business and the solution, not only a designer. A second audit pass found the thinking small or behind Know more.
- Key decision reasoning is now four numbered panels before any screen. Each moment carries its reason, and the stage
  says why the selected entry point is there. The short version has the goal in his settled words. Each flow step
  shows the question it answers. Results end with the first test, marked proposed.
- Nothing invented: the goal number, the source for "people open CoverSure rarely" and the reason for leaving out
  banners and push wait on him.
- Checked at 1440 and 390: no overflow, no script errors, axe clean; stage, flow prototype and reduced motion work.

## 30 Dec 2026 — Share policy V7: the first screen says what it is and what he did

- Dhanesh picked "Add one line" on the card. Under the title: "Share Policy lets people send their insurance to
  family. I designed where it shows up, what it says and the share flow."
- The short version heading no longer repeats the definition: "Share Policy Existed, but Wasn't Discovered."
- Checked at 1440 and 390: no overflow, no script errors, axe clean.

## 30 Dec 2026 — Rule page saved; full portfolio design audit

- Dhanesh sent his rule page for all case-study work. Saved as he wrote it in `CASE-STUDY-RULES.md`; `CLAUDE.md` and
  CONTEXT.md §0 now point to it.
- Dhanesh: the case studies still do not look like 10+ years of experience or modern UI; asked for a full audit of
  every case study, the home page and every other page, as an expert designer, a product lead and a founder.
- Audited 9 main pages and 5 side pages at 1440 and 390. Report written as a private Claude Doc (*Portfolio design
  audit*). Verdict, scores, the errors found and the recommendations waiting on him are in CONTEXT.md §26.
- No page was changed.

## 30 Dec 2026 — Share policy V7: new version from the combined audit

- Dhanesh, on the combined audit: "create new version and apply these feedback that make case study impactfull".
- Kept the page as it stood at `share-policy/v7-before-audit/`. The new version is at the fixed link `share-policy/v7/`.
- Short version as four open columns. Problem as two equal statements (family, CoverSure), 3D figures removed.
  Entry-point screen lands flat. New closing chapter "Next steps, proposed". Headings in sentence case.
- Figma AI tried for the person photo after the credit reset: both models return illustrations of people, so no
  photo was used. Two calls used his personal team's credits.
- Checked at 1440 and 390: no overflow, no script errors, axe clean; stage autoplay, reduced motion, flow prototype
  and all six Know more panels work.

## 30 Dec 2026 — Portfolio V2 preview, from the audit

- Dhanesh: "create new version of portfolio and apply this audit report feedback and share link to preview".
- New home page at `home/v2/`, in Share Policy V7's system: positioning first screen, the two CoverSure case studies
  first with results, base and role, older work as decision-led cards, How I work, About, contact.
- `index.html?case`: Policy Portfolio without the version bar or sound button, Back to V2. The plain address keeps
  every tab. V15's first screen now carries what CoverSure is, his role and the 1 in 3 result.
- Trust errors corrected on Kotak, Kingdom (MeWatch ×14), Invesco (typo, uncredited quote), Shoppers Stop, ICICI,
  Shapoorji and the old home. Details and what still waits: CONTEXT.md §27.
- Checked at 1440: no script errors, every link and image resolves, no duplicate ids, no colour literal outside the
  tokens, every class defined. At 390: no sideways scroll. Get in touch popover opens.

## 30 Dec 2026 — Share policy: two bolder directions, live

- Dhanesh: "design wise its still not that impactful and visually not that good, and motion and interaction not
  user that impactfully , so user feel impresive".
- Two different directions for the first screen and the entry points, each a working page:
  `share-policy/v7-direction-a/` (scroll film: big blue first screen, entry points stepped by the reader's scroll on
  a pinned stage) and `share-policy/v7-direction-b/` (hands-on deck: light first screen whose pieces answer the
  pointer, entry points as a deck to drag, flick or tap). The review link `share-policy/v7/` is unchanged until he
  picks.
- Weave photo run he approved was refused by Figma (needs a paid Weave plan); nothing spent. Neither direction
  needs a photo.
- Checked at 1440 and 390: no sideways scroll, no script errors, axe clean; drag, flick, tap, keys, rail, autoplay
  and reduced motion behave. Details: CONTEXT.md §25.
- Later the same day: direction A carried through the whole page at `share-policy/v7-direction-a/` (short row above
  the key decision, Right reason diagram that builds, self-playing share flow prototype, results, next steps,
  ending). Three deep Know more panels wait for his pick. Checked at 1440 and 390: no sideways scroll, no script
  errors, axe clean, reduced motion gives still chapters with instant steps.

## 30 Dec 2026 — Share policy: direction A is the case study

- Dhanesh: "Go with a".
- `share-policy/v7/` (the fixed review link) now shows direction A as the whole case study. The earlier page is kept
  at `share-policy/v7-before-direction-a/`; `v7-direction-a/` forwards to the review link; `v7-direction-b/` stays
  as a record.
- Added the three Know more panels that waited for his pick: how each entry point was chosen, the clickable
  prototype from any entry point, the full family report and access screen. Resume is back in the header.
- Checked at 1440 and 390 with every Know more open: no sideways scroll, no script errors, axe clean, prototype
  paths and reduced motion behave. Details: CONTEXT.md §25.

## 30 Dec 2026 — Share Policy card on the portfolio home page

- Dhanesh: "Create like other bento cards entry point card ... Do animation motion in one or 2 screens those are
  relevant and make that entry card impactful and stunning".
- A live bento card, first in the work grid of `home/`, in the shape of the six image cards: title and what he
  designed, the real entry point screens one at a time, 3.2x with its period and base, the share sheet, the seven
  entry points named. One timeline moves two tiles in turn: screen, tap, sheet, shared, next entry point.
- Pause on the stage; stops out of view; reduced motion shows the still card. Source in `tools/share-policy-card/`.
- Checked at six widths: matches the sibling cards' width, no overflow, no script errors, axe clean.
  Details: CONTEXT.md §25.

## 31 Dec 2026 — Share policy: step 5 of the entry film made readable; V1 home shared for review

- Dhanesh, on a screenshot of the "3 more, always there" step: "can do this bit better, because now its hard to
  understand, what exactly happening and what exactly this section is about".
- `share-policy/v7/`: the three always-on entry points are now three screens of one height in one row, a plain name
  above each, one line under each saying where Share sits, and only the Share control lifting from its own spot, in
  order. The extra lifted pieces (Explore nav pill, insurer logo) and the pill labels are gone. Caption: "Always
  there. The 4 moments come to people; these 3 wait for them." Portfolio is now a full screen
  (`share-policy/img/portfolio_top.webp`, from `assets/web/member-portfolio.jpg`) in place of the 1x card crop.
- Checked at 1440, 1280 and 390: no sideways scroll, no script errors, motion runs left to right, the lifted button
  sits on its real spot; tags, ids, colour tokens and classes clean.
- Dhanesh: V2 home is "not that good"; he wants to review V1 and add some of its components to V2. V1 link shared,
  its parts listed in CONTEXT.md §27. Waiting on his picks.

## 31 Dec 2026 — Share policy: first screen rebuilt, calmer

- Dhanesh, on a screenshot of the first screen: "title is too much bigger and that components mockup also not looking
  good overall looks clutter".
- `share-policy/v7/`: title down from four lines at up to 124 px to three at up to 60 px; 3.2x now carries its period
  and base. The stacked mockup (full screen, enlarged nominee card, giant Share button, the after-purchase card, three
  black pills) is now one pale tile with the real nominee card and three plain notes on thin lines: Place, Moment,
  Reason. Pointer and scroll parallax removed.
- Checked at 1920, 1440, 1280, 390, 360 and 320: no sideways scroll, no script errors, notes stay inside the tile;
  tags, ids, colour tokens, classes and in-page links clean.

## 1 Jan 2027 — Share policy: structure before interface (proposal, page unchanged)

- Dhanesh: "first we work on the each section and the structure first, and then we create a interface for each
  section because I think after number of updates and versions we miss the initial ... understanding. So that's why
  first we again go to the basics".
- Read his first brief (13 Dec), his notes of 17, 22 and 30 Dec and the rule page again; mapped the live page
  section by section from its code (what is upfront, what is inside each of the six Know more panels) and measured
  each part's share at 1440 px.
- Wrote the proposal as one Claude Doc, copied to `share-policy/STRUCTURE.md`: the basics in his words, the page
  today, twelve things that got lost or blurred, nine proposed sections with what is upfront and what goes in each
  named Know more, the headings read in order, and six facts only he can give.
- A second thread had drafted most of the same document; its draft was corrected against the brief and the live page
  and finished, so there is one structure document.
- `share-policy/v7/` was not changed. Interface work starts only after he agrees the structure.

## 2 Jan 2027 — Home: a walker that walks with every scroll

- Dhanesh walks about 15 km a day on his solo trips and asked for a character that walks with every scroll on the
  home page. Added a small pictogram of him (yellow cap and backpack) at the bottom of `home/`. His place follows the
  scroll, each step follows the distance moved, and his tag counts up to 15 km at the footer. Built by
  `tools/walker/walker.py`. See CONTEXT §28.

## 2 Jan 2027 — Page and scroll transitions, previewed on three pages

- Home, Share Policy v7 and Policy Portfolio now share one page transition (`tools/motion/motion.py`): the old page
  fades out, the new one rises 12px, and the header holds still. From home, the Share Policy card's blue tile grows
  into the case study's hero; Back shrinks it into the card. The loader now shows on the first page of a visit only.
- V15 scroll: parts arrive in reading order as they come into view, and the pastel stages open from their edges with
  the scroll.
- The six older case-study pages are unchanged until Dhanesh approves. See CONTEXT §28.

## 2 Jan 2027 — Home V3: the walk

- New preview at `home/v3/`: the home page as one 15 km walk, scrolled sideways. The walker hops stepping stones,
  crosses a bridge (birds lift off), walks through each case study's card, climbs a hill of three habits and sits on
  a bench at 15 km as the sun sets. A route card on the first screen lists all nine stops with their distance.
  V1 and V2 unchanged. See CONTEXT §29.

## 2 Jan 2027 — Share Policy design draft 8

- New page at `share-policy/v8/`: the rebuilt eight-section structure as real UI in the direction A look. Blue first
  screen with about 30 words, a chalk story strip that draws on scroll, the key decision, one stage for all 7 entry
  points, one message with a policy-type switch, three flow components, a results scorecard, credit and next.
- Facts not yet supplied show as a dash. V7 and the review link are unchanged. See CONTEXT §25, "design draft 8".
- Later: title and headings in draft 8 moved from PP Eiko Black to PP Editorial New Regular, after Dhanesh found Eiko hard to read.
- Later the same day: headings moved to PP Neue Montreal Medium (his pick); a self-playing share prototype added to the flow section; lists arrive one piece at a time on scroll. The unused PP Editorial New file was removed from `home/fonts/`.

## 2 Jan 2027 — Painted walk: options board

- New page at `home/v3/ideas/` with working options for a painted home page: a live walk in four painting styles with the
  V1 bento cards in it, four ways a card opens as a door, four maps for the index, the mall beside a case study, clothes,
  gestures, places and food, and three ways to use his trip photos. Nothing is chosen; V3 is unchanged.
- He confirmed the bento card numbers are real, from the client and the product team. The earlier "no source" notes are
  replaced. Sources saved in `tools/painted-walk/`. See CONTEXT §30.

## 2 Jan 2027 — The walking man gets its own folder

- New folder `walking-man/`: a start page with the status and open choices, the whole discussion with Dhanesh's exact words,
  every idea with how far it has got, and 14 pictures. New discussions about the walker are added there.

## 2 Jan 2027 — Walking man: the node board

- Dhanesh asked for one board of everything he had shared about the walker, plus new gestures, lines, situations and
  referenced ideas to lift the experience. New from him: a selfie, and the walker speaks.
- Made `walking-man/node-board/` (one self-contained page built by `build.py` from the painted walk's own figure and
  paintings). His ideas are yellow, Claude's white; cards can be kept and copied as a list. Nothing in `home/` changed.
- Checked in Chrome at 1440 and on a phone: no script errors, no duplicate ids, no sideways overflow.
## 2 Jan 2027 — Interactive walk: a test

- New test page at `home/v3/play/`, `noindex`: scroll moves the walking man, tapping him asks where to go, and tapping the
  Shoppers Stop card takes him inside. Built in code, not video, because everything depends on what the visitor does.
- V3, the options board and the live home page are unchanged. Dhanesh has not chosen the final options. Sources:
  `tools/interactive-walk/`.

## 2 Jan 2027 — Line walk: one more version to review

- New page at `home/v3/line/`, `noindex`: the same walk in an illustrated ink-line style, from eleven references Dhanesh sent.
  The character, six outfits, five stopping actions and six places are drawn in code.
- Checked: 60 fps on a laptop screen, no errors, phone width, reduced motion, keyboard, and every local link.
- Added to `walking-man/` as discussion 17 and style option E. See CONTEXT §32.
- Later the same day: lifts on a fast scroll, about 25 people, two shade trees, four cats, eight things to jump, live sounds and a
  music player with five licensed tracks. He also leans forward when he runs now; the lean was reversed before. See discussions 18 to 20.

## 2 Jan 2027 — Line walk redrawn

- Dhanesh said the sound did not play, the story was missing, the backgrounds were old, the people were poorly drawn, and no cap.
- Redrawn: the walker, all the people, all six places. The pencil-to-colour story, the changing sky, the walk through the store and a
  map are in. Real recordings replace the sounds made in code. See discussion 21 and CONTEXT §32.
- Checked: 60 fps in all six places with one short hitch at the start, no script errors, links, keyboard, phone width, reduced motion,
  and sound levels at every place. Not checked by ear. This Mac's sound output was stuck during testing, so levels were read with
  the browser's output bypassed.

## 2 Jan 2027 — Line walk: flat backgrounds, eight banners, visitor choices

- Dhanesh said the background colour did not appear properly, backgrounds should be flat with no border, and outlines overlapped. He
  asked for every project's bento banner with fold and twist animation, and for a way to change clothes, carry things, skate and ask
  for a lift.
- All done in `home/v3/line/`. New images: Invesco, Shapoorji Pallonji and Kingdom OTT banners. See discussion 22 and CONTEXT §32.
- Checked: all eight banner links, keyboard, phone width, reduced motion, sound levels in every place, no script errors, and 60 fps in all
  six places with one or two short hitches in the snow and at Marine Drive. Sound was measured, not checked by ear.

## 2 Jan 2027 — Line walk: dancing

- Dhanesh asked for a switch to make him dance to any song, with the people around him dancing too, the way ordinary people dance.
- Added to `home/v3/line/`: a Dance switch beside the music player, nine moves, a set for each song, and everyone on screen joining in.
  See discussion 23 and CONTEXT §32.
- Checked: the dancing stays within about 0.06 of a beat of the song, no jumps between frames in any song, 60 fps with 11 people dancing,
  phone width, keyboard, reduced motion (still poses that change every four beats), all links. Not checked by ear.
