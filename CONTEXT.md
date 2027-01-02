# CONTEXT — read this first

**Purpose.** Everything a new session, a new collaborator or a future me needs before
touching this repo, so Dhanesh does not have to explain it again. `PROJECT-LOG.md` is the
chronological record of what happened. **This file is the standing brief.**

Last updated: 2 January 2027 (walking man node board, §30; home V3, the walk, §29; home walker, page and scroll transitions preview, §28; Share Policy: structure before interface, proposed in `share-policy/STRUCTURE.md`, §25; first screen rebuilt calmer and step 5 "Always there" rebuilt, 31 Dec, §25; V2 home "not that good", review V1, §27; rule page saved, audit §26) · current version: **V15**, the default (§24: V14's case study in the style of Dhanesh's other portfolio case studies, with motion, hover and opt-in sound on desktop) · V14 seven sections, one tab to the right (§23) · V13 five stages (§22) · V12 five beats (§19); imagery pass §21

---

## 0 · The session protocol

So that the project never has to be re-explained:

| When | Do this |
|---|---|
| **Session starts** | `git pull --ff-only origin main`, then read this file. `./sync.sh` does both and prints what is open. |
| **Any change is made** | Commit and push immediately, without being asked. Then verify against the live URL, not the Pages API. |
| **Dhanesh states a durable fact, corrects a framing, or settles an open question** | Write it into this file **in the same turn**. If it only lives in the conversation, it is lost. |

[`CLAUDE.md`](CLAUDE.md) carries the same protocol and is loaded automatically at the start
of every session in this directory, so it applies whether or not anyone remembers to say so.

**The rule page.** [`CASE-STUDY-RULES.md`](CASE-STUDY-RULES.md) holds Dhanesh's own rules for every case study and
every reply, saved as he wrote them on 30 Dec 2026. Read it with this file. Where it and this file disagree, the rule
page is newer; honesty wins first, then the scan test.

**What this does not cover.** A session started outside this directory will not auto-load
`CLAUDE.md`. If that happens, pointing at `CONTEXT.md` is the whole handoff.

---

## 1 · Standing instructions

| | |
|---|---|
| **Push without asking** | *"push every update without any prompt, every prompt result push to github"*. Commit and push every change to `https://github.com/Dhanesh100/Case-study`. Do not wait to be told. The one carve-out: flag before publishing anything sensitive. |
| **No decorative content** | *"i dont want to write any decorative content or copy inside my case study"* and *"my first priority is present my skills not any decorative content or copy"*. Every sentence must carry a fact, a decision or a reason. |
| **Real over impressive** | *"wanted to make this casestudy real than just fluff"*. If a claim cannot be defended, it does not go on the page. |
| **Verify after deploy** | The GitHub Pages API reports `built` from the *previous* deployment. Poll the live URL and grep for new content; do not trust the API. |
| **Browsers keep the old page for up to 10 min** | Pages sends `cache-control: max-age=600`. On 13 Dec Dhanesh still saw the old V13 after the new one was live. With every push, tell him to hard-reload (⌘⇧R) or open the URL with `?v=` plus any number. |
| **Dark mode is checked once, at the end** | *"dont check dark mode every time, bevause still we are working on this, and its take time when dark mode also apply, keep dark mode apply after all changes done"* (13 Dec 2026). While a design is still being iterated, run the tests and screenshots in light mode only. Run the dark-mode tests and screenshots once, when Dhanesh says the changes are done, and fix anything they find then. |
| **Desktop first, then tablet and phone** | *"first we work on desktop version, and when finalise then we will move to mobile and tablet version, so we can save time to build all desives at once"* (13 Dec 2026). While a design is being iterated, design, test and screenshot at desktop width (1440) only. Don't fix or check tablet (768–1024) or phone (412, 375) layouts until Dhanesh says desktop is final; then do all of them in one pass, with dark mode. Nothing shipped should break at smaller widths, but polishing them waits. |
| **All version tabs stay visible** | Asked whether to hide the older versions on the live URL: *"no."* (13 Dec 2026). Every tab stays; the newest is first and the default. |
| **No playful sounds** | Of V15's first sound set: *"its feel like something like kids game. so dont want those kidish sounds"* (14 Dec 2026). Sound must be short, dry and not melodic: nothing pitched or sliding, no chimes, and nothing that plays after the fact. Measure a sound before shipping it (`SOUNDS.md`). |
| **Regenerate derived files** | `python3 build-scan.py` after any change to the scan panel. `python3 build-copy.py v10` after any change to V10. |

---

## 2 · Who the case study is for

Founders, product leads and heads **who do not have time to read the whole thing.** They
scan; if something catches them they read deeper. Two reading levels: the surface carries
the argument, each *See more* carries the reasoning.

**Settled 13 Dec 2026: the readers are hiring managers outside CoverSure** (*"ouside coversure"*), not
leadership inside it. So every domain term is defined where it first appears (CoverRisk, Know Your Policy,
term life, Super Top-Up), internal shorthand is avoided, and insurance detail stays only where a reader needs it
to follow a decision.

**The scan test — the acceptance criterion for any new section:**

> Hide all the body copy. Read only: Title → Section headings → Bold text → Numbers →
> Diagrams → UI annotations. If the story still makes sense, you've succeeded.

A section that disappears under this test is not finished.

---

## 3 · What the work actually was

Dhanesh's own framing, which the case study must not overstate:

> *"here I did not redesign a portfolio — means I did not change the actual structure. But
> with this I added a exploration and engagement engine."*

So:

- **The structure of Policy Portfolio was not redesigned.** Its primary job — manage the
  policies you already have — is unchanged.
- **What was built is a contextual recommendation engine**: a layer that reads existing
  user context and decides which feature, product or action should appear.
- It is **CoverSure's first contextual layer**. Nothing like it existed anywhere else in
  the app.
- The engine is **v1**.

The dead-click fix is the *trigger*, not the subject. Dhanesh: *"dont want to discuss more
on fixing navigation issue, wanted to focus on contextual exploration layer."* Navigation
was a fix; the engine is the work. The feature was also rebuilt against a new design
system and its navigation reworked — real craft work that an early draft undersold.

---

## 4 · Product facts — do not re-derive these

**CoverSure** is an insurance aggregator, but it starts *before* the marketplace: it first
helps people understand the cover they already hold and what they actually need. Policy
Portfolio is where they store and manage it.

**CoverRisk** collects age, location, family size, dependants, health, lifestyle, fitness,
income, investments, property and expenses, and returns a risk report, a recommended
coverage amount and an estimated premium. It names **no specific insurer**.

> **It does not decide the order.** *"coverrisk only add cover amount and premium amount…
> sequence is decided as per which insurance types need to buy first."* The sequence is a
> separate design decision that holds regardless of what the report returns.

**The protection ladder** — three types, and the gate between tier 1 and tier 2 is strict:

| Tier | Products | Rule |
|---|---|---|
| 01 · Must have | Health **and** term life | **Both** must exist before the engine moves up |
| 02 · Extends cover | Super Top-Up, Critical Illness | Only once both of the above exist |
| 03 · Situational | Personal Accident, Hospicash, Home, Device | Only when a signal creates a reason |

> A user holding **health only is still on step one** — the engine recommends **term life**,
> not Super Top-Up. This was confirmed explicitly and **overrides Appendix A** in the deck.

**What they said at onboarding counts** (Dhanesh, 15 Nov 2026):
- **Said they have policies, none stored** → the top slot is **Add your policy**: *"they said they have but
  not added yet and this is most relevant action because of information we have."* The engine band below
  shows **Super Top-Up**, because declaring health **and** life completes step one.
- **Said they have none** → the top slot is the **CoverRisk** card (while no report exists), and the band
  below pitches **health and life**, both. Figma `3526:35823`: *"pitch health and life insurance, as these
  are the basic essential policies to buy."* Once the report exists (`3526:37417`), the cards carry the exact
  cover and the approximate premium instead.
- The Figma annotation beside `3526:37129` (`3526:36961`) says *"Health and Motor → Life, Super Top-up and
  Personal Accident"*. **Dhanesh's statement above overrides it**, in the same way the ladder rule overrides
  Appendix A.

**KYP (Know Your Policy)** rates a policy **GREAT / GOOD / AVERAGE / POOR** with ✔ and !
counts. There is **no numeric score** — an invented `KYP 4.4` was removed. When a rating
is unavailable, show a coming-soon band so missing data never reads as a poor rating.

**Portfolio header** shows `Member · Policies · Premium Yearly`. An invented `Avg. KYP`
stat was removed. Where a header shows 9 policies, that is the **family** total — Self 4,
Mother 3, Father 2.

**All figures in the screens are placeholders.** The screens depict different users, so
cross-screen totals are not meant to reconcile; each screen is internally consistent.

**The dead click** — the real cause, in Dhanesh's words:

> *"expand collaps and entry point to policy listing are visually similar and user confuse
> and clicked expand collaps multiple times."*

It is a **visual-similarity** problem, not an unreachable route. The route existed. And
*"dead click is right because user cant do anything and they trap in loop"* — the term is
accurate and should be used.

---

## 5 · Credit — the three-way split

Every claim of ownership in the case study resolves to one of these three voices. Keep them
distinct; do not collapse them into "I designed".

| Voice | Means |
|---|---|
| **I built** | Originated and owned — the recommendation engine, the rule set, the fixed bottom-section order, the protection tiering, the information hierarchy, progressive disclosure, interaction design, UX writing. |
| **I connected** | Existing intelligence carried into a new moment — CoverRisk's amounts into the buying action, KYP into the policy card. No second assessment was added. |
| **I worked with Product on** | Domain judgement from people with years of product and insurance knowledge. The product head brought the problem set; product head and team lead originated the CoverRisk entry point; the product lead originated bringing KYP onto the policy card. |

The **Family Overview was Dhanesh's proposal**, answering the adoption problem the product
head raised. (An early revision of the log wrongly credited it to product leadership.)
**It shipped** (confirmed 13 Dec 2026). Its purpose, in Dhanesh's words: *"this help us to organicly push
users to add other family members in platform."* No analytics event fires when a member is added, so its
effect is not measured (§6).

---

## 6 · What may not be claimed

Recently launched. **Early usage numbers now exist (below); no result that can be credited to the engine
does.** Before 13 Dec, Dhanesh: *"i will add data and numbers letter. now i dont have exact numbers."*

**Early numbers, shared 13 Dec 2026.** A Portfolio usage report from the app's analytics, 1 Sep – 6 Dec 2026
(claude.ai artifact `Qibw4xMMKzbQhWRL9E9Dq5`, private to Dhanesh's people). His framing: *"before this we dont
have this engine in coversure platform. so first time add this engine to insurance portfolio section, so we sync
all data and responde users accroding to that and give right action to user with organic and useful to users and
increae numbers in add and buy policy."*
- **May be published, as ratios only** (V14 §07), from the full months September to November:
  - about **1 in 4** active app users open Portfolio in a month (25–27%);
  - about **1 in 2** Portfolio visitors tap Add Policy (46–49%);
  - **1 in 7** upload a policy (13–15%);
  - **2 in 5** open a policy's details (38–39%).
  - An action counts when it happens within an hour of a Portfolio visit. Say so wherever the ratios appear.
- **May not be claimed:** that the engine raised adds, uploads, purchases or family members added. The reasons:
  - the data starts after launch, so there is no "before";
  - the engine's cards send no seen or tapped events;
  - Add Policy taps are not split by button, so an add cannot be credited to the engine;
  - adding a family member sends no event;
  - there is no purchase data;
  - month to month, add and upload rates were flat or slightly down (Add Policy 48.5 → 46.0 → 46.7%; upload
    14.7 → 13.4 → 13.3%).
- **Kept off the page as sensitive:** every absolute count (visitors, active users, entry-point taps) and the
  analytics vendor's name. **Also left off, open for Dhanesh to decide:** the next-month return rate (in the report;
  its figure is kept out of this public repo too). The gap between Add Policy taps and uploads shows only as two ratios, not
  interpreted.

**Funnel numbers, last 30 days, shared 23 Dec 2026.** Eight funnel screenshots from the same analytics, each
starting at *Visited Portfolio page*. Ratios only on the page; the absolute counts stay out of this repo as well.

*What Portfolio had before the engine (Dhanesh, 23 Dec 2026):* one fixed entry point each for Add policy and Add
family member, the same for every user, whether or not they had added a policy or done CoverRisk. There was **no
entry point in Portfolio for Buy policy, CoverRisk or Claim Pass**. Now the page adapts to each user's scenario, Buy
and CoverRisk have entry points, Add policy and Add family member have several, and there is a Claim Pass entry point.
His framing: these paths create opportunity where there was none, without disturbing the user.

| Funnel (of Portfolio visitors) | Step ratios |
|---|---|
| Buy policy | 31.4% open Buy Insurance → 15.5% of them pick a product card (4.9% of visitors) → 28.8% Check Premium (1.4%) → 3.2% buy CI, PA, Cyber, Home or Super Top-up (<0.1%). Health and term purchases are not in this funnel's last step. |
| Add policy | 78.4% tap Add policy → 61.3% reach the Add Policy page → 10.2% of those open the options sheet (6.3%) → 78.6% choose a method (4.9%). The page → sheet step loses 9 in 10. |
| CoverRisk | 17.2% reach the start screen → 48% of them start (8.3%) → step 5 4.7% → step 11 3.9% → finish 3.3%. About **2 in 5 who start, finish**. |
| Add family member | 0.4% tap Add Family Member → 8.6% of them Add and Assign (<0.1%). |
| Claim Pass | The card is shown to 3.2% (targeted) → 3.4% of those tap it. Payment counts are too small to publish. |
| Renew now | 3.8% tap Renew Now on Portfolio → 0.2% pay. Not one of the new entry points. |

*The framing, settled by Dhanesh (23 Dec 2026):* *"how many users actually end the journey is that journey's
seprete analyse, but from here we sent new users that not happing before is creating new opprtunity for coversure is
achivment and without distrib users actual task. user primary focus to manage policy and keep this subtal but still
create opportunity."* So:
- **The result to show is the traffic Portfolio now sends** into Buy, CoverRisk and Claim Pass, paths it did not
  offer before. That is the achievement.
- **Completion inside each journey** (purchase, CoverRisk finished, Claim Pass paid, the Add Policy page → options
  sheet drop) belongs to that journey's own analysis, not to this case study's result.
- **The primary job stays first, the opportunity stays subtle.** Managing policies is why people open Portfolio; the
  entry points sit beside that job and never block it. Supporting ratio: 3 in 4 visitors still tap Add policy.

*CoverRisk's denominator is wrong (Dhanesh, 23 Dec 2026):* the CoverRisk entry point is not shown to everyone. It is
the primary action **only for users with no policy**, so they find out what cover they need. The funnel divides by
all Portfolio visitors and cannot tell how many had no policy or tapped this entry point. So **do not publish "1 in 6
opened CoverRisk"**. It needs the number of visitors who were shown the CoverRisk card (or who had no policy), like
Claim Pass's `claim_pass_entry_viewed`.

*On the page (23 Dec 2026):* V15 §07 now shows these instead of the 13 Dec baseline: **1 in 3** went on to start
buying · **3 in 100** shown Claim Pass, only where it applies · **4 in 5** still tapped Add Policy (78%). CoverRisk is
named with no ratio. V14 §07 keeps the 13 Dec ratios.

*How these may be read:*
- **Only two funnels prove the step started in Portfolio:** Claim Pass (`entry_point = portfolio`) and Renew Now
  (`Screen_Name = Portfolio Summary Page`). Buy (`Buy_Insurance_Initiated`) and CoverRisk (`Cpro Start Calculation`)
  carry no entry point, so a visitor may have reached them from Home. Until Dhanesh confirms otherwise, say "of people
  who opened Portfolio, X went on to …", not "X came through the engine".
- **No before.** Buy, CoverRisk and Claim Pass had no Portfolio entry point before, but there is no pre-launch data
  for the same funnels, so no rise may be claimed.
- **Not comparable with the 13 Dec report.** Add Policy is 78.4% here against 46–49% there; the windows and
  definitions differ (that report counted an hour after a visit). Do not present it as growth.
- **Add family member is weak** (0.4% tap). Do not hide it; and the *Any path* count for Add and Assign is far above
  this funnel's, so members are probably added from another path. Ask which.

Claims removed in review, which must not come back:

| Claim | Why it was removed |
|---|---|
| "Engagement rises because the pitch fits" | States an outcome with no data behind it. |
| "Health and term life come first. Always." | Reframed as CoverSure's hierarchy, not a universal truth. |
| "Most users open it under five times a year" | No measured figure exists. |
| "Users could not reach a policy at all" | Wrong. The route existed; the controls looked alike. |
| "Arguing it down was part of the work" | The product head *brought* the banner problem. An adversarial framing was inaccurate. |
| "Two **requested** placements were kept out" | The record says the Advisor banner was **declined**, not asked for. |
| "Nothing here was newly built" | Undersells real work: the feature was rebuilt against a new design system and navigation was reworked. |

The shipped pitch-card copy is quoted as **what the cards say** — never presented as
Dhanesh's copywriting.

The recommendation layer **does not interrupt the primary job**: *"recommendation layer is
part of current design and its not distract or stop user from there primary job."*

---

## 7 · Sources

| What | Where |
|---|---|
| Figma file | `x1YQ5nU9BirfL1IW8CHd20` — *JFM_2026_Product_Design_Projects* |
| Pitch logic, bottom section | node `3526:22821` — the rule set, the sequence annotations, the family states |
| Section-order annotations | node `4919:28398` |
| Family overview, no policy | node `3659:21849` |
| KYP rating scale | node `2129:17149` |
| Screen exports | `assets/src/*.png` → optimised to `assets/web/*.jpg` |
| Reading Figma text | Text layers are **named after their content**, so metadata returns the copy without needing a screenshot. |
| **ProSure file** | `uiFMtBP008pIHKLgtwwLY0` holds the portfolio case-study frames: Kingdom OTT `241:20349`, SPRE `241:19898`, ICICI Ozone `241:20128`. Build a page with `FIGMA_CACHE=<dir> python3 tools/build-case.py <slug>`; slugs and links are set in its `PAGES` table. **API limits:** the account is on Figma's Starter tier; heavy `geometry=paths` requests can be refused for days (`Retry-After` ≈ 4.6 days on 5 Nov 2026). The script then falls back to the plain layer tree plus each vector exported as SVG. |
| **Loading experience** | `python3 tools/add-ux.py` injects it into every `home/` page (idempotent; `build-case.py` runs it). Loader overlay tied to the first screen's images and fonts, never more than 4s; case-study images lazy-load behind a shimmer (url kept in `data-bg`); page cross-fades; hover prefetch; on case studies a reading-progress bar and back-to-top button; Open Graph tags with a per-page `og.jpg` (`--og` re-renders them). Images ship as WebP via `tools/webp.py` (Chrome's encoder; site went ~117 MB → ~19 MB). Asked for 5 Nov 2026: *"generate experience for user while they are on this portfolio and case studies"*. |
| **Mobile (decided 5 Nov 2026)** | Case studies reflow automatically below 768px, generated from the desktop page by `node tools/mobile.mjs [slug]`: article text (18px+, or 13px+ passages) as real HTML; layers covered by others skipped; visuals split into stacked rows/columns and captured at up to 2× into `m/`. The layout is generated, not a Figma design. **Rebuild order:** `build-case.py` (runs add-ux + webp) → `mobile.mjs`. |
| **Analytics (decided 5 Nov 2026)** | GoatCounter — free, cookieless, no consent banner. This is the one sanctioned exception to "no external requests", for the `home/` portfolio pages only. Needs Dhanesh's GoatCounter code. |
| **Figma access** | The MCP server needs an **editor seat** on the team that owns a file. Dhanesh has a Full seat only on **CoverSure**; `Portfolio` (`8LqFO4NjyttqYMYpracfd0`) sits on a View-seat team, so the MCP refuses it &mdash; this is a seat problem, not a sharing one. **The REST API only needs view access**, so use `./tools/figma-fetch.sh <file-key> <node-id>` with a personal access token in `~/.figma-token`. That path works on every file he can open in a browser. |

---

## 8 · Repo map

| File | What it is |
|---|---|
| `index.html` | The whole case study — every version (V4–V15, Scan, Compact, Full study) in one self-contained file, no build step, no external requests |
| `CONTEXT.md` | This file — the standing brief |
| `PROJECT-LOG.md` | Chronological record: feedback, fact-finding, decisions, corrections, deployment |
| `SOUNDS.md` | Every sound V15 plays: file, source, licence (CC0), volume, trim, and when it plays |
| `COPY-V10.md` / `COPY-V9.md` | Every word of that version, surface and *See more* |
| `build-copy.py` | Generates `COPY-<V>.md` from the live markup, so copy docs cannot drift |
| `build-scan.py` | Regenerates `scan/index.html` from the scan panel |
| `measurement/` | How to test whether the engine works — hypotheses, metrics, 26 send-ready questions |
| `tiimo-teardown/` | Competitive teardown, claims tagged observed / reported / inferred / assumed |
| `tiimo-teardown/interaction/` | Companion: ten teardown findings answered as interaction patterns, plus a working day-planner prototype. See §16 |

**Version tabs** are driven by `VIEWS` and `DEFAULT_VIEW` in the script block; each panel is
`#panel-<key>` with a matching `#tab-<key>`, deep-linked by URL fragment.

**Before any publish**, run: tag balance · duplicate ids · SVG markers resolving inside
their own panel · no colour literals outside the token blocks · every tab wired to a panel ·
every `data-open` resolving · no undefined classes · the scan test.

**SVG markers must be defined inside the panel that uses them** — referencing another
panel's marker breaks when that panel is hidden. Give every panel its own prefix.

---

## 9 · Open — waiting on Dhanesh

1. **Annotation cards 03 and 04** read almost identically ("show health and life with
   recommended cover and premium as per risk report"). They were merged in V10. If they are
   genuinely different states, what separates them?
2. ~~Body font~~ — **settled 6 Oct 2026.** Dhanesh asked for Apple design guidelines, so
   Charter serif was replaced by the SF Pro system stack across the whole artifact. See §10.
3. ~~The five-colour signal rail~~ — **moot.** It lives in V9's rules table; V10 never
   carried it.
4. **Real numbers** — partly answered 13 Dec 2026 (§6). Still open:
   - the same analytics for the months **before** launch (for example Jun–Aug 2026), so there is a "before";
   - purchases that start in Portfolio;
   - the missing events: engine card seen or tapped, which Add Policy button, family member added.
   - **Dead-click evidence, in plain words.** Tools that record people's sessions as replayable videos delete the
     recordings after 30–90 days. If Dhanesh wants clips of people tapping the wrong control before the fix, they
     must be exported before they expire. Optional: V14 does not depend on them.
5. **Older versions carry corrected copy.** "Engagement rises" still appears in V6 and V7;
   "nothing here was newly built" in Compact. Fix them, or keep them as an honest archive?
4a. **The 23 Dec funnels (§6)** — to use them on the page:
   - Is *Button_navigation = Buy Insurance Card* the engine's card in Portfolio? If so, it is the first engine-card
     tap event, and §6's "the engine's cards send no seen or tapped events" is out of date.
   - Do *Buy_Insurance_Initiated* and *Cpro Start Calculation* record where the user came from?
   - The funnel's time window (same session, an hour, a day).
   - Why only 1 in 10 on the Add Policy page opens the options sheet: is the sheet one of several ways to add?
   - Which path adds most family members (the *Any path* count for Add and Assign is far higher).
   - For CoverRisk: how many Portfolio visitors were shown the CoverRisk card (users with no policy), and how many
     tapped it. Without that, CoverRisk gets no ratio on the page.
6. **Project facts still missing** (asked 13 Dec 2026): how long the project ran, team size, platform (Android,
   iOS or both) and launch month. V14's facts show only role, who he worked with, "CoverSure's mobile app" and
   "Shipped in 2026".
7. **The Advisor banner in the family frames** — the Family Overview frames (`3659:21428`, Full study's full07)
   hold a layer named *Advisor banner* (PRO, "Dedicated Relationship Manager"). Did it ship there? V14 only says
   it has **no permanent slot** (§23).
8. **The f-order frame's band** shows *Buy Super top-up* beside *Buy life*, which breaks the ladder (§4). V14's
   note says the frame's sample cards set the order. Is there a frame with a real state?
9. **Figma token** in `~/.figma-token` expired on 13 Dec 2026. The Figma connector works meanwhile.
10. **V15's hero image.** The other case studies open on a photo (Shoppers Stop: friends lying on the ground).
    V15 shows the shipped *Add your policy* screen instead, because it carries a fact. A stock or generated photo
    is possible; generating one costs credits. Dhanesh to decide.
11. **V15's fonts are embedded whole**: about 310 KB of font files, 413 KB once inlined. Subsetting them to the
    characters used would remove most of that, but needs a font tool (fonttools), and installing it was not
    permitted on 14 Dec 2026. Figma sets the closing CTA in Eiko Medium; only Eiko Black is embedded, so the CTA
    uses Black.

---

## 10 · Design language — Apple, applied 6 October 2026

Dhanesh: *"use apple design guidlines and design styling and make design clean and easy to
visual and stunning."* Applied to the **global tokens**, so every version stays coherent
rather than V10 looking like a different product.

**Typography** — SF Pro via the system stack (`-apple-system, BlinkMacSystemFont,
"SF Pro Display"/"SF Pro Text"`), replacing Charter serif and Avenir Next Condensed. Body is
Apple's 17px / 1.47 with −0.01em tracking. Headlines are weight 600 with negative tracking
that grows with size — −0.022em at title scale, −0.028em on the V10 hero, which runs to 80px.

**Palette** — Apple's neutral greys, replacing the blue-tinted custom set.

| Token | Light | Dark |
|---|---|---|
| `--ground` | `#ffffff` | `#000000` |
| `--ground-2` / `--surface` | `#f5f5f7` / `#ffffff` | `#1d1d1f` |
| `--ink` / `--ink-2` / `--ink-3` | `#1d1d1f` / `#424245` / `#6e6e73` | `#f5f5f7` / `#a1a1a6` / `#86868b` |
| `--rule` / `--rule-soft` | `#d2d2d7` / `#e8e8ed` | `#424245` / `#2c2c2e` |
| `--accent` | `#0071e3` | `#2997ff` |
| `--signal` | `#bf4800` | `#ff9f0a` |

**Shape** — version tabs and the See-more affordance became 980px pills; cards, figures and
tables went to an 18px radius, inner blocks to 14px; screens are lifted by a soft shadow
rather than outlined. Separation is by space and tone, not by hairline.

**Still carrying old colour literals:** the navy stage and the KYP greens in V4–V7 use
hardcoded hex values outside the token blocks. They were left alone — those versions are an
archive, and rewriting them risks breaking a look that was tuned by hand. The theme audit
flags them as a known warning, not a regression.

### Wayfinding — added 7 October 2026

Eleven sections is more than a reader holds in their head, so V10 gained two devices:

- **The section tag sticks** while its own section is in view, so the number and name stay
  in the left gutter as you read.
- **A live section index** floats in the right gutter above 1280px. At rest it is only
  numerals wide, so it never reaches the text column; labels open on hover and are allowed
  to overlay, the way a tooltip does. The active section is tracked with
  `IntersectionObserver` and marked `aria-current="step"`. Below 1280px it is hidden
  entirely rather than crowding a narrow screen.

**Note for future edits:** V10 sections now carry `id="v10-s1"`…`id="v10-s11"`. Anything
matching on the literal string `<section class="v5-sec">` will miss them — match
`<section class="v5-sec"[^>]*>` instead. `build-copy.py` was fixed for exactly this.

---

## 11 · Copy direction — set 7 October 2026

Dhanesh, on what the copy is for:

> *"i want that founders and product lead understand my strtergy and skill set and my thinking
> so content need to be follow this than fluffy text. copy need to be give understanding of
> project"* … *"make content in human voice than robotic and too machanic"*

Three rules follow from that, and they pull against each other on purpose:

1. **Strategy over description.** A founder reads for the thinking, not the feature list.
   Where a real call was made, it is shown as a **decision block** &#8212; what was chosen,
   what was rejected, and why. Five of these sit in V10: §02, §05, §06, §08, §09. Reasoning
   as structure survives scanning; reasoning as paragraph does not.
2. **Human voice.** First person, plain words, the way a designer talks. Watch for the
   mechanical tic this copy keeps falling into: *"X was only A. I made it B."* repeated
   section after section. One or two of those reads deliberate; eleven reads like a
   template.
3. **Nothing decorative.** Every sentence carries a fact, a decision or a reason.

**The honest trade.** Cutting prose and writing in a human voice work against each other
&#8212; a natural sentence is longer than a clipped one. The V10 surface held 2,366 words
before this pass and 2,350 after. What changed is the *shape*: prose fell 32% (987 to 673
words) and structured content rose to 67% of the surface. Do not claim a word-count
reduction that did not happen.

**Where cut prose goes.** Into the *See-more* panel for that section, never deleted. The
See-more layer grew from 2,356 to about 3,000 words in this pass. Depth is opt-in; the
surface stays scannable.

**The reading-time line is measured, not estimated.** It currently reads *"3 min to scan,
10 to read in full"*, from an actual word count at 230 wpm. It previously claimed ~4 min
for a 10-minute page. Re-measure it whenever the surface changes.

---

## 12 · V11 — motion that explains, added 11 October 2026

Dhanesh: *"can we add mosion and animation to present those graphs and tables and screens so
user understnad in easy way without additional text and screens"*.

**The rule this version is built on:** every animation replaces a sentence. Nothing moves
for decoration. If a motion cannot be justified by the copy it lets you delete, it does not
belong.

**The engine simulator (§04)** is the centrepiece. One phone frame, six states from the real
rule set, auto-advancing every 3.6s with clickable markers and a Pause control. Each state
sets the primary action, both pitch slots, and which of the fixed slots exist &#8212; so you
watch the Insurance-on-Card slot vanish once a card is added, and Download wake up the moment
a policy lands. It replaced **four static screens and the six-card grid, 253 words**, and it
proves the sequence rules from §05 at the same time.

**The other four:** flowing connectors on the gap (§02), the pipeline (§03) and the sequence
(§05); the ladder climbing its gates (§06); and the family matrix driven by its own two
switches (§07), where toggling *policy added* and *family member added* moves the highlight
and flips the Download chip.

**Non-negotiables, all implemented:**

- `prefers-reduced-motion: reduce` stops everything. The simulator does not auto-advance,
  shows state 1, and its control reads **Play**.
- Nothing animates off screen &#8212; `IntersectionObserver` gates every loop, so a reader
  parked in §09 is not burning cycles on §02.
- Every state is reachable without waiting: click any marker.
- The phone frame is `aria-hidden`; the state label is a `role="status"` live region.

**Result:** V11 has no static screens in §04 at all. V11 is the default view; V10 remains as
the static telling, which is the better choice for PDF export or anywhere motion will not run.

> **Correction, 12 October 2026.** This section originally claimed V11's surface was *"2,120
> words against V10's 2,347"*. **That was wrong.** The measuring script stripped `<svg>` before
> counting, so ~470 words of diagram labels were invisible, and the simulator's state copy lives
> in the script block rather than the panel, so another ~270 were never seen at all. Counted
> like for like, **V11 is roughly 40 words heavier than V10, not 227 lighter.**
>
> `build-copy.py` had the same blind spots plus a third: no handler for `dl.v10-dec`, so **all
> five decision blocks were missing from `COPY-V11.md`** — a file whose own header claims it
> "cannot drift from what is published". Fixed 12 Oct; the copy doc went from 5,273 to 5,949
> words.
>
> **The lesson for any future measurement here:** the surface is not just `<p>` tags. It is SVG
> `<text>`, table cells, `<dt>`/`<dd>` pairs, and copy that lives in JavaScript. Count all of it
> or do not quote a number.

---

## 13 · Review of V11, and what was applied — 12 October 2026

Full report: [`REVIEW-V11-2026-10-12.md`](REVIEW-V11-2026-10-12.md) ·
<https://dhanesh100.github.io/Case-study/review-v11/>

**The finding:** V11 was not too long, it was badly weighted. 35 bold runs of prose across 11
sections meant the scan layer ran 511 words (2m13s) for an audience that gives 60 seconds. And
the best thinking sat in *See more* panels a scanning founder never opens.

**Applied:**

- **One bold claim per section.** 35 prose bold runs &rarr; **11**. Scan layer **511 &rarr; 243
  words = 63 seconds.** No copy left the page; it stopped competing.
- **All eleven headings rewritten to argue rather than describe.** §10 was the only one that
  announced a topic (*"What changed in the product."*); it now reads *"No numbers yet. Here is
  what would disprove the claims."*
- **Three accuracy fixes**, all unevidenced claims: §01's *"the one screen almost everyone
  visits"* (frequency, no data), §05's *"Users stop scanning it and start ignoring it"* (asserts
  user behaviour &mdash; fixed on the surface **and** in the §05 See-more panel), and §10's
  *"More exploration&hellip; is the intended effect, not a measured one"* &mdash; **deleted, not
  unbolded**, because the hedge does not retract the outcome it plants and §6 already forbids
  that shape.
- **Two duplicates removed:** §02 said *"Portfolio is where they land"* twice in one section, and
  §09's decision block repeated what its new heading now says.

**Also fixed in V10**, because V10 is not an archive &mdash; it is the version actively
recommended for PDF export and anywhere motion will not run. The same three unevidenced claims
were corrected there, leaving its headings and bolding alone (those are V11's identity).
**V9 and below still carry *"More exploration&hellip; is the intended effect"*** and remain a
genuine archive &mdash; open item §9.5 still applies to them.

**Not yet applied &mdash; the four show-don't-tell builds:** §05's table as a live deck, §03's
signal toggle chips, §10's empty dashboard, §11's pipeline coloured by ownership voice.

**Defended against the reviewers, and why:** §05's shipped card copy (the only shipped-product
evidence on the page), §03's eight rule rows (the only place the non-pitch *Add your policy* card
appears), the simulator's reasoning lines, and §07's *"rather than in the pitch band"* (the only
named rejected placement). 30 verification agents challenged every proposed cut; most were
rejected for costing design evidence. **That rejection list is part of the output.**

---

## 14 · V12 — compact, added 15 October 2026

Dhanesh: *"make understanding much more easy to founder, and quick overview when they scan
portfolio, understand my stratergy, UX and skill … understanding with less reading … otherwise
chances are they will skip if there is more reading. we can explain inside more information
page in each section … create version that hit hard with compact"*.

**Shape.** Eleven sections became **six beats** — Problem · System · Strategy · UX · Restraint ·
My role. *(15 Nov 2026: the Problem beat was removed; V12 now has five, see §19.)* Each beat is: one arguing H2, one line with one bold claim, **one visual**, a row of
*Shown* skill chips, and one **See …** opener.

**The hero does the 60-second job on its own:** headline, a two-sentence standfirst, four fact
tiles (5 signals reused · 0 new data asked of users · 10 rules, one of them "show nothing" ·
1 primary action per state), three "in one minute" cards (gap / strategy / system), and a
**What this shows** row of skill chips that jump to the beat proving each one.

**Visuals.** §01 is a Before/After flip — five sources stopping short vs. one engine wiring
them into Portfolio. §02 is the V11 simulator (shared code, not a copy) plus a generic vs
CoverRisk pitch pair. §03 the ladder. §04 a slot stack where only the engine band animates,
plus two real screens (member chips, KYP scale). §05 two mini phones and a struck-out
"kept out" list.

**Nothing was deleted.** Every V11 See-more panel, the rule table, the slot copy table and all
five decision blocks moved into the six V12 overlays (`v12-ov-1`…`6`).

**Measured, like for like** (panel markup minus scripts and aria-labels, SVG text included):
V11 surface **2,604 words → V12 851**, about a third. The simulator's state copy lives in
JavaScript in both and is excluded from both.

**Shared code.** The V11 motion CSS is now scoped `:is(#panel-v11, #panel-v12)` and the
simulator script builds every `[data-sim]` in either panel. Edit one, both change.

**Defaults.** `DEFAULT_VIEW` is `v12`. V11 stays as the full motion telling; V10 stays the
static one for PDF export. *(11 Dec 2026: V13 is now the default, §22.)*

## 15 · Portfolio site (`home/`) — Figma sources, set 7 November 2026

- Get In Touch popover: ProSure `uiFMtBP008pIHKLgtwwLY0` node `249:20848` (copy of Portfolio
  `154:37340`). Built once in `home/pop.js`; `tools/add-ux.py` loads it on every page and it opens
  from **every** "Get in touch" button on every page, whatever its href (header, phone header, case-study
  CTA banners — the banners were mailto: until 7 Nov 2026, Dhanesh wants them on the popover).
- Case studies: Kotak = Portfolio `140:4208`; Shoppers Stop = ProSure `240:3236`; Invesco = ProSure `241:16776`.
  All the case-study pages together: ProSure `255:5822`, the style source for V15 (§24).
- Phone layout must hold at 412px wide (Dhanesh's test width).
- Shoppers Stop header nav — all eight items live (Figma dims the last four; Dhanesh asked for them mapped):
  Overview → See How We Transformed · Product Story → Product Story · Strategy → Challenges ·
  SS Home → Beyond a Single Frame · Product Detail → Recommendations (product-level personalisation) ·
  Bargain / LUX → Explore Sections row, scrolled to the bargains Store / Everyday Luxury card ·
  Cart → Turning Likes into checkouts. The case study has no dedicated PDP or cart design.
- Sideways rows run edge to edge (full 1440) with the 48/54px inset kept as scroll padding; anything laid
  out wider than the canvas in Figma is made scrollable, never cut off. Long rows get a nudge (peek or
  auto-scroll that pauses on any user input); phone screens peek upward and carry a "Scroll" chip.
- Interaction rules, set 9 Nov 2026, all in `tools/add-ux.py` so a rebuild keeps them:
  - Every `:hover` rule in a page's own CSS is moved behind `@media (hover:hover) and (pointer:fine)` by
    `gate_hover()` on each run, so a tap on a phone never leaves a card grown. Write hover rules normally;
    the script gates them.
  - A failed image stops shimmering, is retried once after 4s, and again on reconnect.
  - Every screen recording gets a pause/play button (WCAG 2.2.2); a user's pause survives scrolling away.
    Under reduced motion recordings don't autoplay and the button is the opt-in.
  - Self-moving things stop for good once the visitor takes over. The Shoppers Stop Explore row
    stops after a drag, wheel, touch, arrow, focus or header-nav jump, matching the phone peek; mouse hover
    only pauses it.
  - The Get in touch popover makes the page behind it `inert`, plays its exit (it used to cut), and
    leaves faster than it arrives.

---

## 16 · Interaction pass — 9 November 2026

Dhanesh: *"understand motion design, small interactions, interactions, animations, error states, edge
cases, haptic, loading, accessibility, user experience … make this todo list app improve … use repo and
connectors and skills and plugins … to improve this case studies."* "This todo list app" was read as
**Tiimo**, the only to-do app in the repo.

**Tiimo companion page** (`tiimo-teardown/interaction/`). Ten teardown findings, each answered with an
interaction pattern, plus a prototype day planner with eight states (5-min cue, finish, miss, overrun,
offline + calendar conflict, AI draft, slow AI, back after a week) and four access switches (reduce
motion, larger text, no colour, haptics). It keeps the teardown's evidence rules:
- **It is not a redesign of Tiimo's screens.** The teardown never saw them. The prototype's visual
  language is deliberately its own, and the page says it is not affiliated with Tiimo.
- Each pattern carries its finding's evidence tag. Where a finding is reported or unverified, the
  pattern is a hypothesis to test, not a correction.
- The motion tokens in the spec are the ones the prototype runs on: standard `cubic-bezier(.2,0,0,1)`,
  enter `(.23,1,.32,1)`, sheet `(.32,.72,0,1)`; 120 / 240 / 360 ms; linear only for the time bar;
  no overshoot anywhere.
- iOS haptic API names are the real ones (`UIImpactFeedbackGenerator` `.soft/.medium/.light`,
  `UINotificationFeedbackGenerator .success`, `UISelectionFeedbackGenerator`). Outside the app iOS
  allows no custom patterns, so the page says the cue rides on a Time Sensitive notification.

**Main case study (`index.html`), from a motion and accessibility review of V11/V12:**
- **The version bar wrapped to 654px tall on a 375px phone (525px at 412px)** and stayed stuck over the
  page. It is now one scrolling row, 71–75px at every width, fading at the right edge while more tabs hide.
- V12 scrolled sideways on phones (the beats grid sized itself to a 620px diagram). Fixed.
- **Pause motion** button in the version bar, on V11/V12 only, remembered per device: stops the
  simulator, band, before/after, flows and ladder (WCAG 2.2.2). Hidden under reduced motion.
- Simulator: its live region no longer announces every 3.6s; under reduced motion, Play now opts in;
  loops stop in hidden tabs.
- Touch targets to 44px (simulator markers, Pause, "See …" openers, overlay close, segments).
- Comma-mangled selectors had hidden **every V10 section-index link**; fixed, and the labels now open on
  keyboard focus too.
- Deep links into a version (`#v11-s4`) open that version. Jumps move focus. Overlays make the page inert.
- All `:hover` rules gated to pointer devices, using the same `gate_hover()` as the portfolio.

**Connectors.** Google Drive returned *insufficient scope* when searched for the dead-click numbers
(§9.4), so it needs re-authorising in claude.ai connector settings before it can help. Figma was not
needed for this pass. Image generation (Magnific) was deliberately not used: generated screens would
break "real over impressive".

---

## 17 · The everyday layer — 9 November 2026

Dhanesh: *"while explaining, use examples that in real life or everyday related to user understand that
better, we can use those in diagram and make diagram animated or interactive that showcase everything at
once, unfold everything with interaction or animation."* Applied to **V12 in place** (the default view),
not as a V13.

**One analogy world: the car.** Everyone has sat in one, and its parts map onto the engine without
forcing. Keep this mapping when adding or editing anything in the layer:

| CoverSure | Car |
|---|---|
| Onboarding — what they told us | Your settings — what you told it |
| Policy data — what is actually stored | Fuel gauge — what is actually in |
| CoverRisk — cover needed, at what premium | Service report — what it needs, at what cost |
| Family data — who depends on them | Seat sensors — who is on board |
| Know Your Policy — how good each policy is | Wear check — how good the parts are |
| Recommendation engine, ten rules | Order of importance |
| Tier 1 · Health **and** term life | Brakes **and** seatbelts |
| Tier 2 · Super Top-Up, Critical Illness | Extra airbags, ABS |
| Tier 3 · PA, Hospicash, Home, Device — only with a reason | Child seat, roof carrier — only with a child or a trip |
| Health only → term life next, not Super Top-Up | Brakes fine, seatbelt faulty → seatbelt first, not an airbag upgrade |
| "Buy Life policy" vs "Buy ₹1 Cr life cover · ₹80/month" | "Low fuel" vs "Low fuel · 38 km left" |
| Fixed slots, one engine band | Speedometer never moves, only the message strip changes |
| Nothing fits → nothing promoted; no offer above your policies | All fine → blank; nothing covers the speedometer |

Two examples sit outside the car on purpose, because they fit better: **beat 05** contrasts the
supermarket that puts milk at the back so you pass the offers, and **beat 06** uses a sat-nav (I built the
routing; Product owns the map). The dead click is told as wiper and indicator stalks shaped alike, inside
the beat-01 overlay only — the engine stays the subject.

**What was built.**
- *(Removed 15 Nov 2026, see §19.)* **00 · The idea in one picture** (`#v12-s0`), first in the beats. A car row above a Portfolio row, through
  the same three columns (Already known → Decides → Shows), so the whole engine and its everyday twin are
  on screen at once. Six steps unfold it: already known · one message · order · specific · frame · quiet.
  Each step dims what is not part of it (never hides it), changes the one moving message, and shows a
  caption with "In a car" and "In Portfolio" side by side plus a link to the beat that proves it.
- **Ladder lens** on beat 03: *CoverSure | In a car* swaps the labels, not the structure.
- **One "Everyday" line** under each of the six beats (green pill).
- **Colour:** green = everyday (`--life`, `--life-soft`, `--life-ink`, added to all three token blocks),
  blue = CoverSure.

**Motion rules for the picture.** It walks the six steps once (6 s each, a linear timer hairline on the
active step) when it scrolls into view, then rests on *All* and offers *Replay*. It auto-plays only when
the whole picture fits on screen — on phones it is taller than the screen, so *Play* is the opt-in. It
stops for good once the reader picks a step, presses Pause or follows a link. Nothing runs off screen, in
a hidden tab, under Pause motion, or under reduced motion. The live region speaks only for steps chosen by
hand. Captions are real HTML: without script, every caption shows as a list.

**Measured, same method both times** (panel markup minus scripts, overlays and attributes): the V12
surface went from **806 to 1,541 words**. Most of the increase is step captions and message variants that
show one at a time: at rest, section 00 shows **244 words** on screen, and the six everyday lines add
**121**. This is a real cost to a version built to be compact; it was the trade asked for. Do not claim
V12 is still ~850 words.

**Checks:** 39/39 on the new layer (1440, 375, 412, reduced-motion dark), the 44/44 case-study suite
still passes, structure checks clean.

---

## 18 · How UI is presented — set 9 November 2026

Dhanesh: *"UI screens and components use in case study were amature … dont need to add mobile full
screen everywhere … for small component, add full mobile screen is lack of interface understanding."*

**The rule.** Show a component as a component, at its own size, on the app's own background. Show a
whole screen only when the claim is about the whole screen. No device chrome, no status bar, no Figma
canvas, no arbitrary crops of a long screenshot.

**Applied to V12** (the default):

| Beat | Was | Now |
|---|---|---|
| 02 pitch pair | Two HTML text boxes | The two shipped cards: *Buy Life policy* and *Recommended · Buy ₹1 Cr life cover* |
| 04 fixed frame | An HTML stack of grey boxes | The shipped bottom section (Insurance on Card, engine band, Download, Found 2 inactive), each slot's rule on a leader line beside it; the band swaps shipped cards at a fixed height |
| 04 member chips | The top of a full phone screenshot | The chip row and the member card's policy row, tagged *switches person* / *opens in place* — the two controls the dead click confused |
| 04 KYP | The raw component-set capture (grey canvas, Figma's dashed selection border) | The shipped policy card; pick Great / Good / Average / Poor / Not yet and the real rating component is laid over the card's own rating |
| 05 restraint | Two schematic mini-phones | The real components in both states: policy card on top, engine card below; the Add-your-policy block on top, engine card below |

**Older versions:** the rating-scale image they all share was rebuilt as a clean sheet from the five
exported variants, so V4–V11 lose the grey canvas and dashed border too. Their other screens are unchanged.

**Sources.** Exported from Figma `x1YQ5nU9BirfL1IW8CHd20` at 2x: bottom-section cards from
**Component 351** (`10410:56686`, the later of two sets with identical copy — 344 is the older one); policy
card `I4919:28497;2140:22309`; KYP variants `2129:17150 … 17298`; chips and tabs `4919:28403`;
Add-your-policy block `6527:21460` (from frame `3526:37129`). The member card was cropped from the 2x
`assets/src/family-overview.png`. Embedded as WebP; the page grew by about 0.4 MB.

**Canvas tokens.** `--ui-canvas` is `#f7f7f7`, sampled from the app's own background. The `--ui-*` tokens
are defined once and **not** overridden for dark mode: the app has no dark mode, so its components sit on
a light canvas in both themes.

**Price correction.** The shipped *Recommended · Buy ₹1 Cr life cover* card says **₹500 per month**.
V12 had quoted ₹80 (the generic card's floor). Fixed in V12's surface, the car picture and the shared
simulator. **V11 and V10 still pair ₹1 Cr with ₹80** in their pitch cards — open.

**Figma rate limit.** The REST API returned 429 with `Retry-After` ≈ 4.6 days after this pass's
exports (Starter tier, same as 5 Nov). Further exports wait until about 14 Nov 2026, or use the MCP.

### 17.1 · Section 00 rebuilt as a story — 10 November 2026

*Removed on 15 November 2026 with section 01 (§19). Kept here as the record; the code is in commit `08b65de`.*

Dhanesh, on the two-row picture: *"its still complecated to understand. need to read a lot … make it bit
easy … add motion and animation story or interaction … now most of the things are out side to read."*

**What changed.** The 2×3 grid with a caption box (car row above Portfolio row, 244 words on screen) became
**one scene and four beats**, read left to right — *Already knows → Picks → Shows*:

| Beat | Title on screen | What moves |
|---|---|---|
| 1 | It already knows. | The signals pop in; two get a status (car: Fuel *low*, Seats *belt off* · Portfolio: Policies *health only*, CoverRisk *₹1 Cr needed*) |
| 2 | It picks what matters most. | Pulses run down the wires into the engine; the lower rung's candidate waits, rung 1's wins with a tick (Seatbelt over Low fuel · Term life over Super Top-Up) |
| 3 | It shows one thing. | One message slides from the engine into the screen; everything else is tagged *fixed* |
| 4 | Or nothing at all. | Statuses turn fine, the engine shows *nothing fits*, the message slot is blank |

It plays the four beats **in a car**, then the same scene **morphs in place into Portfolio** (*"Now the same,
in Portfolio."*) and plays them again, ending on *"Portfolio does the same."* The lens switch flips it by
hand. On screen: **45–53 words per beat**, almost all one- or two-word labels. The full story is in a
screen-reader list.

**Engine rungs in this scene (car → Portfolio):** Safety → Health + life · Running → Extends cover ·
Routine → Only with a reason. This is the dashboard's own order of importance; the beat-03 ladder lens
keeps the mechanic's version (brakes and seatbelts, airbags, child seat). Both say "most important first".

**Behaviour:** plays once only when the whole scene fits on screen (phones: Play is the opt-in); stops for
good when the reader picks a beat, flips the lens or presses Pause, and Play then continues from there;
respects Pause motion, hidden tabs and reduced motion. Wires are drawn from the live layout, so they follow
any width.

---

## 19 · Sections 00 and 01 removed from V12 — 15 November 2026

Dhanesh, with screenshots of **01 · The problem** (*"A bug fix exposed the real gap."*, the Before/After
flip, the Everyday line and the Evidence chips) and of **00 · the car picture**: *"remove this section form
v12"*, for each. His screenshot of 00 was the older two-row grid; the four-beat story that had replaced it
(§17.1) was removed too, because it is the same section.

**Removed:** both sections; the problem overlay `v12-ov-1` (*"From a dead click to the real gap."*), which
only section 01 opened; and the CSS and script that only these two sections used (the Before/After flip,
the story).

**Kept, on purpose:**
- The hero's **The gap** card, *"Portfolio ignored what CoverSure already knew."*. It linked to 01, so it
  is now a plain statement and no longer a link. It is the only place V12's surface still states the
  problem.
- The car analogy: the Everyday lines under the remaining beats and the ladder's *In a car* lens.
- V11 and V10 still tell the problem in full, including the dead click and the evidence.

**Numbering:** the remaining beats are shown as **01 System · 02 Strategy · 03 UX · 04 Restraint · 05 My
role**, and the tab reads *compact · 5 beats*. The element ids did not change (`v12-s2`…`v12-s6`,
`v12-ov-2`…`v12-ov-6`), so the visible number is the id minus one. Older notes in this file that say
"beat 03" or "§04" use the old numbers.

**Measured** (V12 panel text, with scripts and overlays excluded): **1,281 → 909 words**.

**To bring either section back:** both are intact in commit `08b65de`.

**Also removed the same day, on request** (a screenshot and *"remove this section"*): the hero's **What this
shows** chips (six skill links) and the line *"Recently shipped — no outcome numbers yet, and none are
implied. Figures in the screens are placeholders. Each + opens the full reasoning."* The hero now ends on the
three cards (gap, strategy, system). **Consequence:** V12's surface no longer says there are no outcome numbers,
or that the figures in the screens are placeholders. Both are still true (§4, §6), so nothing on V12 may imply an outcome.

---

## 20 · Ladder and Restraint reworked — 15 November 2026

**Ladder (beat 02).** Dhanesh: *"its difficult to understand, way they placed. so do proper placement to set
priority and hierarchy. also add icons to understand quickly and scan. 3d icons are in figma designs."*
- The diagonal SVG staircase put rung 1 bottom-left and dimmed rungs 2–3 with a looping pulse. It is now an
  **HTML list read top-down in recommendation order**. Rung 1 is the largest and filled; rung 2 is plain;
  rung 3 is dashed and lightest. The gates between rungs say what must be true to move down (*only when
  both are held* · *only when a signal gives a reason*).
- Rung 1 keeps its example in chips: holds Health only → next is Term life, not Super Top-Up.
- **Icons are the shipped 3D icons** from Component 351 (`10410:56686`), pulled as the original image fills
  through the Figma MCP (`download_assets`), trimmed, and embedded as WebP. The set: apple = health,
  umbrella = life, shield = Super Top-Up, bandaged man = Personal Accident, cash = HospiCash, house = Home.
  **Critical Illness and Device have no 3D icon in Portfolio's components**, so their chips are text only.
  Do not invent icons for them.
- The *In a car* lens swaps every label. Car chips are text only, because there are no car icons.
- The ladder enters once, top to bottom, when it scrolls in. Nothing loops.

**Restraint (beat 04).** Three states, each starting with what the engine knows (*Said · Stored* chips):
- **Has policies:** their policies on top, then the engine band.
- **Said health, life, motor · stored none:** Add your policy on top, with the three words marked on the
  shipped prompt itself. An arrow runs from the marks, down the canvas gutter, to **Buy Super Top-up**.
- **Said none · stored none:** the CoverRisk card on top, then Buy health and Buy life. The CoverRisk card
  is cropped from the 2x export of `3526:35823`; it is not in Component 351.
- Every slot has a one-line reason under its tag. The grid is 2 × 2, with *Kept out* in the fourth cell,
  because three in a row would shrink the components below 0.7 of their size.

**Open — state 1 contradicts the ladder.** It shows a single **health** policy with **Super Top-Up** below.
By the ladder rule, health only → term life next. Either the card should be Buy Life, or the state should
show health and life held. This is waiting on Dhanesh; it was not changed. *(V13's Restraint stage shows health **and** life saved, with
Super Top-Up below, which is consistent with the ladder; V12 is unchanged, §22.)*

**Figma access, 15 Nov.** REST worked for two image exports, then `nodes` returned 429 again, with
`Retry-After` 265,271 s (about 3 days, until about 18 Nov). **The Figma MCP works on this file**
(`get_metadata`, `download_assets`, `search_design_system`), so use it while REST is limited.

---

## 21 · Imagery pass — 16 November 2026

Dhanesh: *"whenever required add images or background images to visual, tables or graphics that we created
to make it visually stunning. and for that use repo, skills, MCP, plugins that we saved in claude."*

**The rule applied: real images only, and only where they do a job.** Every image is built from CoverSure's
own assets: the shipped 3D icons in Figma Component 351 (`10410:56686`, pulled through the Figma MCP), the
insurer tile from the shipped policy card, and the CoverRisk gauge from `3526:35823`. The brand guidelines
ask for 3D icons when there are no photos. **Nothing is AI-generated.** Magnific was checked but not used:
it would spend credits, and generated imagery would break "real over impressive" (§16).

| Where | Image | Its job |
|---|---|---|
| Hero | The protection ladder as depth: health and term life large and sharp in front, Super Top-Up behind, Personal Accident, HospiCash and Home small and soft at the back, on an Electric Blue and Mint glow | Shows the product's world before any reading, and previews the ladder's order |
| Beat 01 simulator (shared with V11) | Each slot carries the icon its shipped card carries. Primary slots use the insurer tile for *Your … policy*, the gauge for *Check your risk score*, and a plus for *Add …* | The schematic phone now reads like the real bottom section |
| UX overlay, slot table | The card's icon beside each card name | Matches each table row to the card the reader saw |
| Closing band | The Portfolio briefcase (the app's own Portfolio icon) at the centre, wired to the card, product and inactive-policy icons | Draws the closing claim, *the connection layer* |

**Kept on purpose:**
- **Critical Illness and Device still have no icon** (§20), so the *Buy Critical illness* slot in the simulator
  is text only.
- **Layout:**
  - Above 1000px the hero image sits to the right of the headline.
  - At 1000px and below it sits above the kicker, right-aligned.
  - Its edges are feathered, so it works on both themes.
  - The closing image moves above the closing line on phones.
- **Accessibility:** both large images are decorative (`alt=""`), because what they show is stated in text.

**Files.**
- The images are embedded as WebP, adding about 0.36 MB; the page went from 4.80 MB to 5.16 MB.
- Icons are defined once, as CSS classes `.cs-ic[data-ic=…]`, so the simulator and the table share them.

**Rebuild.** The scripts are `build-img.py` (assets) and `build-imagery.py` (inject), in that session's
scratchpad. To change an image, rebuild it from the same Figma sources. Do not substitute generated art.

---

## 22 · V13 — how it works, as stages · 11 December 2026

Dhanesh, with eleven screenshots of Circle's Instagram ads: *"analyse way this card convey, how there product works
and way they present. so i wanted this kind of presentation of my components while presenting how its works and how
thye are connecting the data. so create new version and apply this styling … apply motion and animation such as
cghanges components or screrens or data … use design styling with proper typo and clean spacing"*.

**Taken from the ads: the pattern, not their content.**
- One centred bold claim, then a grey line that names the parts.
- The parts as white cards on a grainy brand-colour stage. Each card has a line icon, a title and a real UI
  fragment, and the top cards break out of the stage's top edge. *(V13 dropped the brand-blue stage for a pastel
  one on 13 Dec; see the revision below.)*
- Thin white connectors with rounded elbows and arrowheads, in reading order.
- One template, reused for every beat with the content swapped.

**Shape.**
- The same five beats as V12, with the same claims. V13 opens V12's overlays (`v12-ov-2…6`).
- Each beat has: a tag, a centred H2, a lede that names the parts and carries the bold claim, the state buttons
  with Play/Pause, the story in three steps (Action → Reaction → Response), one stage, the skill chips, and the
  *See …* opener. UX keeps one caption under its stage (*One band moves*).
- The hero is V12's text, centred, with the four facts.

| Stage | Cards, wired in this order | States |
|---|---|---|
| 01 System | Told us at signup · Saved in Portfolio · CoverRisk report → The engine (*If / Then*) → Portfolio shows next (the shipped component) | Said they have cover → Add your policy · No cover, no report → the CoverRisk card · Report done → Recommended ₹1 Cr life cover, ₹500/month · Holds health only → Buy Life policy |
| 02 Strategy | Already holds (mint) → the ladder (three rung cards, gates between them) → The engine band shows | Holds nothing → Buy Health + Buy Life · Holds health only → Buy Life, with Super Top-Up marked *not yet* · Holds both → the gate opens, Buy Super Top-up |
| 03 UX | Bottom of Portfolio (the four shipped slots, with the band cycling) · Know Your Policy → On the policy card | Great · Good · Average · Poor · Not yet |
| 04 Restraint | What the engine knows → Portfolio (top slot, then the band) · Kept out of Portfolio | Has policies (said and saved health and life) → the policy card, Super Top-up below · Said some, saved none → Add your policy, Super Top-up below · Said none → CoverRisk, then Health + Life |
| 05 My role | With Product + I connected → I built | None; the data runs once |

**Motion: what moves, and why.** A state change plays as three steps, the same ones named in the sentences
beside each part (13 Dec, second and third passes; see the revisions below):
  1. **Action.** The input cards that changed flash a blue ring. The later steps wait at 30% opacity, and their
     sentences stay hidden (their numbers show as outlines).
  2. **Reaction.** After 1.3 s a dot runs down each wire (760 ms). When it arrives, the engine (or the ladder)
     lights up, changes (a crossfade with a 2px blur, 340 ms, ease-out) and flashes its ring, and step 2's
     sentence appears.
  3. **Response.** The same again into the app's component.
- Restraint and UX have no engine card, so their Reaction is the sentence alone. The dot runs during it.
- Auto-advance waits 9.6 s on System and Strategy, 8.8 s on Restraint and 7.6 s on UX, which leaves time to read
  all three steps. On UX the engine band steps with each change. A hairline in the active state button shows
  the wait.
- Motion runs only while the stage is on screen (it starts at 30% in view and stops once fully out), in the
  open tab, with motion allowed.
- Picking a state stops auto-advance for good; Play resumes it.
- *Pause motion*, now also shown on V13, stops every stage.
- Under reduced motion there is no auto-advance, no dots and no entrance. The buttons switch states instantly,
  and Play is the opt-in.
- The live region speaks only for a state picked by hand, and reads the three steps (*Action: … Reaction: …
  Response: …*).
- Each stage enters once, with its cards in reading order.

**Wires are drawn from the live layout.** Offsets are used, so the entrance animation never bends them.
- Side by side: the wire leaves the right edge and enters the left.
- Stacked: it leaves the bottom and enters the top.
- Inputs that share a target merge into one line.
- So one stage reads left to right on desktop, as a Z on tablet (three inputs across, into the engine, then down
  to the output) and top to bottom on phones.

**Tokens.**
- New tokens: `--cs-midnight #001965`, `--cs-royal #0032c8`, `--cs-electric #1e56ff`, `--cs-mint #a2faa3` and
  `--ui-card #ffffff`.
- They sit in the light `:root` block only and are not overridden in dark mode. Like the `--ui-*` set, the stage
  and the app's cards keep their colours in both themes.
- The grain is a 9.5 KB WebP noise tile; no imagery is generated.
- The type stays SF Pro (§10). Headlines go to weight 700 to match the ads' weight.

**Images are borrowed, not copied.**
- V13 uses V12's shipped exports. V12's images carry `data-asset="…"`, V13's carry `data-asset-ref="…"`, and a
  script copies the source across at load.
- V13 adds 78 KB in total; the page went from 5.16 MB to 5.24 MB.
- **If a V12 image is removed, or its `data-asset` name changes, V13 loses that image.** Keep the names.
- Without JavaScript, V13 shows no component images.

**Sizes.** Components are capped at their own size and stay at 0.7 of it or more at every tested width.
- The smallest is 0.76, at 1440.
- Padding tightens below 480px and 400px, so the policy card still holds 0.7 at 375.

**Choices made without asking (reversible):**
- **Restraint, state 1:** shows health **and** life saved, with Super Top-Up below. This is consistent with the
  ladder. **V12's state 1 is unchanged and still open (§20).**
- **The car analogy is not in V13.** The Everyday lines and the ladder's *In a car* lens stay in V12.
- **The member chips (the navigation fix) are not on a V13 stage.** V13's subject is how the data connects.
- **System, state 3:** shows only the life card, because the report's health card was never exported.

**Measured.** Panel text only, with scripts, screen-reader-only text and attributes excluded:
- **853 words** across all states;
- **709 words** on screen at rest;
- V12, for comparison: 909.
- After the story strips (13 Dec), measured by a slightly different script that counts the button labels too:
  **1,274** across all states and **866** at rest, against 887 and 740 just before. So the strips add about
  30 words per stage at rest.

**Checks.**
- 112 of 112 functional checks pass at 1440, 1024, 768, 412 and 375, in dark mode, and at 412 in dark mode with
  reduced motion. They cover:
  - the data-first timing, auto-advance, Pause motion and the hidden tab;
  - the live region and the overlays;
  - component scale, no sideways scroll, and every wire ending on a card;
  - no script errors.
- Structure checks are clean, and the count of colour literals is unchanged at 145.
- V12, V11, V10, Scan and Compact were regression-checked at 1440 and 412.

**Revised 13 December 2026: pastel stage, state buttons on top.** Dhanesh, with a screenshot of the System
stage: *"keep that below tabs in current, move to top so user see clearly, because in current version its
difficult to know. if place top then know is are tabs to change . also dont add that heavy blue grdient, its hard
to see motion and UI comonents. use pestal colour in that bg instead of flashy blue gradient."*
- **Standing rules from this:**
  - State buttons go **above** what they change, so they read as tabs.
  - **No saturated or heavy gradient behind components.** The stage must stay quieter than the UI and the
    motion on it.
- **State buttons now sit between the lede and the stage** in all four state stages. Captions and notes stay
  below. The script finds the buttons by attribute, so their order does not matter to it.
- **The stage is a pastel**, made from tokens with `color-mix()`:
  - the base is `--cs-electric` at 8% over white;
  - a soft electric wash sits top left and a mint glow (`--cs-mint` at 46%) bottom right;
  - a hairline royal edge outlines it.
  - It is the same in both themes, like the `--ui-*` set.
- **Restyled for the light stage:**
  - Wires and arrowheads are royal at 58% (`--v13-wire`).
  - Dots are royal with a white edge and an electric halo, and larger (core r 4.4, halo r 10).
  - The "changed" ring is electric (`--v13-ring`) rather than mint.
  - The engine card and the active rung carry a 1.5px royal ring.
  - Card shadows are softer, with a hairline.
  - Ghost cards are half-white with a faint royal edge.
  - Gates are white pills; an open gate turns its line and pill edge royal.
  - Text on the stage is `--ui-ink` / `--ui-ink-3`.
- **The closing hub image** has a radial mask that fades its outer 14%. Its blue glow ran to the image edge and
  showed as a faint square on the light stage.
- **Checks:** see PROJECT-LOG, 13 Dec 2026.

**Revised 13 December 2026, second pass: the change told step by step, and components shown bare.** Dhanesh,
with a screenshot of the System stage: *"still undersding what exactly happening in that diagram, because of what
change and final respond of app also change, for first timer its difficult to understnad. can we make it more
intutive to understand with proper change, and step by step change, first what action happend =and then what
reaction and then what repsond."* Then, about the *Portfolio shows next* card: *"dont show this entire big card,
because most of the time because of few components , card is empty and its fill design is incomplete. so only
showcase compent card"*.
- **Standing rules from this:**
  - **Every state change is told as Action → Reaction → Response**, in words and in motion, in that order. Write
    it for someone who does not know the strategy.
  - **The app's own components are shown bare**, on a surface that fits the one on screen. Never put one inside a
    card that reserves room for a bigger state.
- *(Replaced the same day by the third pass below: the strip is gone and its sentences sit beside their parts.)*
  **The story strip** (`ol.v13-story`) sat between the state buttons and the stage. It had three numbered steps
  (*Action*, *Reaction*, *Response*), each with one sentence per state.
  - On System and Strategy each step sits over the column it describes.
  - Below 640px the steps stack.
  - Each step is a layer (`data-l`), so its sentence changes when its part of the stage does.
  - `data-st` marks what belongs to each step. The script sets `.fut` on later steps (faded, sentence hidden) and
    `.cur` on the one playing.
  - The copy restates the engine rules, the ladder and CONTEXT §4. It makes no new claims.
- **The Strategy and Restraint captions were folded into the strips' Reaction step**, and so was UX's second
  note.
- **Bare components** (`.v13-fit` > `.v13-comp` > `.v13-cf`) replace four wrapper cards: *Portfolio shows next*,
  *The engine band shows*, *On the policy card*, and Restraint's *Portfolio*. Restraint's is one surface per
  state, holding its Top and Below tags.
  - Each keeps its icon-and-title label above it.
  - Components keep the size their `width` attribute gives. **Don't set `width: auto` on them**: the files are 2x,
    and the frame would stretch to 744px.
- **Wires end on the component that is showing.** The output's space is reserved for its largest state, so the
  layout never jumps. In wide layouts the component is centred on its row and left-aligned, so the wire meets its
  edge. Stacked, it sat at the foot of its space; the third pass moved it to the top (below).
- **The stages with a story no longer overhang their top edge.** The cards now start inside the stage. My role
  keeps its overhang.

**Revised 13 December 2026, third pass: each sentence beside the part it explains.** Dhanesh, with a screenshot
of the strip: *"this is far from diagram and its totally missed, because i also required 2min. to search this. for
new users, he totally missed. thise details need to near to that rerspective components, so user dont missed.
follow design priciple of elemnts placements when those are coneencted with each other."*
- **Standing rule from this: proximity.** Text that explains a part of a diagram sits next to that part, never in
  a separate strip, legend or caption. Each note is at most 24px from its part and shares its left edge. The test
  checks both.
- **The strip is removed.** Its sentences, unchanged, are now notes (`.v13-note`): a number, the step's name
  (*Action*, *Reaction*, *Response*) and one sentence.
  - **Action** sits above the input cards (System), *Already holds* (Strategy), *Know Your Policy* (UX) and *What
    the engine knows* (Restraint).
  - **Reaction** sits above the engine card (System) and the ladder (Strategy). UX and Restraint have no engine,
    so it sits below the action card, where the wire leaves.
  - **Response** sits inside each state of the output component, so it moves with whichever one is showing.
- The fading and timing are unchanged. `.cur` fills the playing step's number; `.fut` turns the later ones to an
  outline and hides their sentences.
- **Wires.** Side by side, they meet the component's own surface (`[data-core]`), not its note. Stacked, they
  land on the note, so a phone reads arrow → sentence → component. Each output state now sits at the **top** of the
  space kept for the largest state, so the arrow stays short and any spare space falls below the component.
- **Fixed in the same pass:** below 1024px the policy card spilled past its frame and, at 412, past the stage.
  The frame now has `min-width: 0`, and the policy cards are sized `min(own width, 100%)`.
- **The copy is the strip's, moved, not rewritten,** so the word counts above still hold.
- **Checks:** 27 of 27 pass at 1440, 1024, 768, 412 and 375, in light mode. They include the new proximity check
  and a check that no strip is left. Structure checks are clean, and colour literals are still 145. Dark mode is
  deferred until the changes are done (§1).

**Revised 13 December 2026, fourth pass: tabs inside the stage, the motor icon, and "Don't have insurance".**
Dhanesh: *"instead of none, write dont have insurance. and add 3d icon to motor as well"*, then *"keep that tabs
inside below card, so its close to comonents and user know that they can click and check and also know the
status. if you have better option that this then apply that"*.
- **Standing rule from this: a control that changes a diagram sits on the diagram's own surface.** The state tabs
  and Play/Pause are now the first row inside each stage, centred, about 30px above the diagram. This replaces
  *state buttons on top* (above the stage) from the first revision. On the light stage they use the fixed tokens:
  a translucent white track, a white selected tab, and a royal progress hairline.
  - A vertical tab list in the Action column was considered and rejected: it would squeeze the three-column
    diagram.
- **The signup "None" chip now reads "Don't have insurance"**, on System (*Told us at signup*) and Restraint (*Said
  at signup*). Restraint's *Saved in Portfolio: None* is a different fact and is unchanged.
  - **Fact:** the shipped signup screen (*Which Insurance do you have today?*, Figma Onboarding page,
    `10390:21373`) words this option *"I don't have a policy"*, and its life option *"Life / Term"*. V13 uses
    Dhanesh's wording.
- **Motor has its 3D icon**: the blue car from that same signup screen (`10390:21390`, image `10390:21391`), as a
  72px WebP (`.cs-ic[data-ic="motor"]`, about 4 KB).
  - **Fact (corrects §20):** a shipped motor icon does exist, on the signup screen, though not in Component 351.
    §20's *In a car* chips are car parts, not motor insurance, so they stay text only.
- To fit Health, Life and Motor on one row, System's input column widened (0.95fr → 1.02fr), taken from the
  engine (0.8 → 0.76) and output (1.3 → 1.27) columns.
- **The Figma token in `~/.figma-token` expired** (403, *Token expired*) on 13 Dec 2026. The Figma connector
  (MCP) still works and was used for this pass.
- Checks: 27/27 at 1440. Structure clean, colour literals 145. Tablet, phone and dark mode deferred (§1).

**Editing.** `index.html` is the source of truth. Edit V13 in place. The injection script was a one-off and
was not kept.

---

## 23 · V14 — restructured for readers outside CoverSure · 13 December 2026

Dhanesh asked for an honest read of V13's impact, then: *"apply this all above feedback on version 14 so i can
review the changes between 13 and 14"*. His answers to the questions that came with the feedback:
- **What Portfolio showed before the engine:** *"sentence, but have better option then go with that."* It is told
  in words in 01 (Portfolio used none of what people told CoverSure; promotional banners). No "before" screenshot.
- **Project facts:** *"add one section of this in compact way."*
- **Early data:** the usage report (§6).
- **Family Overview:** shipped (§5).
- **Audience:** outside CoverSure (§2).
- **Hide the older tabs:** no (§1).

**Shape: seven sections, the default tab.** V13 stays one tab to the right, so the two can be compared.

| Section | What it carries |
|---|---|
| Hero | H1 *The right next step for every user — from data CoverSure already had.* Beside it, the shipped *Add your policy* screen. Four facts: 3 sources, 0 new questions, 10 rules, 1 primary action per state. |
| Project facts | My role · Worked with · Platform · Status, and the note that names and figures in screens are placeholders. |
| 01 The problem | The product head's three problems, each beside what was designed: banners → the engine band; no family adds → Family Overview; the dead click → member chips (V12's chip and row images). |
| 02 The system | V13's System stage. *Holds health only* is dropped here because 03 shows it. CoverRisk is defined in the lede. |
| 03 The strategy | V13's Strategy stage, with one-line definitions of term life and Super Top-Up in their rungs. |
| 04 The screen | The whole shipped Portfolio screen, with a note beside each slot: policies first, the KYP rating on the card, Insurance on Card always first, the engine band (bracketed), Download second last, Inactive policies always last. A *Kept out* card sits level with the band. This replaces V13's UX and Restraint stages; the five rating states moved into an overlay (`#v14-ov-kyp`). |
| 05 Family Overview | A new stage: Family on file + Policies saved → the engine → the shipped family component, in three states (no family yet; a member without a policy; all policies saved). |
| 06 My role | V13's role stage: I built · I connected · With Product. |
| 07 Early numbers | Four ratios, what cannot be measured yet, and what comes next (§6). |
| Close | V13's closing line. |

**Images.**
- V14's own five come from Figma through the connector at 2x: the hero's *Add your policy* screen, the ordered
  screen in 04, and the three family components. They are WebP, inlined at build. Card shadows at crop edges were
  faded into `--ui-canvas`, so no hard edge shows.
- Borrowed from V12, as V13 does: `nav-chip` and `nav-row` (tagged at build by their alt text) and the five KYP
  states. **Keep V12's `data-asset` names; V14 loses those images if they change.**

**Found in Figma, not yet confirmed** (§9 items 7 and 8):
- The family frames hold a layer named *Advisor banner*. So V14 says the Advisor banner has **no permanent slot**,
  not that it never appears.
- The ordered screen's band shows *Buy Super top-up* beside *Buy life*, against the ladder. V14's note says *"In
  this frame, sample cards set the order."*

**Build.** V14 forked V13 with the prefix `v14-` (classes, `data-v14-*`, `#panel-v14`, sprite ids `v14-i-*`,
`--v14-*`, `@keyframes v14-*`). Two V13 rules were widened to cover it: `:is(#panel-v12, #panel-v13, #panel-v14)
.sc-more` and the grain, `:is(.v13-stage, .v14-stage)::before`. The motor icon rule is global.
`DEFAULT_VIEW = 'v14'`. The injection script was a one-off and was not kept. **Edit V14 in place.**

**Fixed while building:**
- the role card no longer stretches to the right column's height;
- the measurement-plan link uses `--accent-ink` (in V12 and V13 it is still the browser's default blue);
- each ratio's monthly range sits inside its `<dd>`;
- the third hero fact lost a stray indent where the facts wrap to two columns.

**Checks.**
- Functional: 40/40 at 1440, 36/36 at 1440 with reduced motion, 38/38 at 820 and at 390, in light mode. Beyond
  V13's set, they check:
  - the tab order, with no tab hidden;
  - that every image decodes;
  - that each stage is short enough to reach its 30% start threshold on a phone;
  - that each note in 04 sits beside the screen, centred on its part, with no two colliding;
  - three problem rows, four ratios and no absolute counts;
  - that every overlay opens and every internal link resolves.
- V13's 27 checks still pass inside the new file (opened at `#v13`).
- Structure checks are clean; colour literals are still 145. The scan test passes.
- Dark mode and the tablet and phone polish wait (§1).

---

## 24 · V15 — the case study in the portfolio's style · 14 December 2026

Asked: *"can you apply this styling and layout of case study for v14 and create v15. so our all case studies look
and feel will look bit similar. its not compalsury to use exact, you can understand styling and create new also but
look and feel will same. and if required we can recreate few section of these case studies to make it more impact
full … and we can use motion , sound, hover effect in desktop to make case study UI for impactfull. because this is
designers portfolio casr study so wanted to bacame intutive for users to check."* The link was ProSure
`uiFMtBP008pIHKLgtwwLY0`, node `255:5822`: the portfolio's case-study pages side by side. Shoppers Stop (`240:3236`)
is the page V15 follows most closely.

**What V15 is.** V14's content and stages, presented as one of the portfolio's case studies. The words are V14's,
except the H1's dash: Eiko draws an em dash as a long rule, so it is now a comma. V15 is the first tab and the
default; V14 stays one tab to the right, so the two can be compared.

| In the portfolio | In V15 |
|---|---|
| Sticky 72px header: Back, title, Resume, Get In Touch | Back (to `home/#work`), "CoverSure · Policy Portfolio", eight section links with a marker under the one on screen, a sound button, Resume, Get In Touch, and a reading-progress line. On V15 the version bar scrolls away; the header stays. |
| Split hero: dark half with the Eiko headline and "Unlock the … Insights ⌄", photo half | V14's H1 in Eiko Black on the brand's midnight. In the other half, the shipped *Add your policy* screen, with two pink notes: what they told us at signup, and so Portfolio asks for those first. |
| Brand card: big title, grey subline with white highlights, big figures | "What I designed", with V14's four facts counting up once. |
| White cards: Project Overview, Challenges | Project Overview (V14's project facts) and 01 The problem (Blocks → What I designed). |
| Two-tone headings, emoji-labelled lists | Each section: a number pill, a two-tone H2 and a labelled list (Blocks, Behind the process, The reasoning, In plain words, What shipped). |
| Pastel cards behind UI, pink annotations | V14's stages on sky (02), lilac (03) and peach (05); the screen in 04 on mint, its notes in pink. |
| CTA card, Get In Touch popover, navy band | "Want to explore this further? I'd love to discuss." with Get In Touch; the popover from `home/pop.js` (ProSure `249:20848`); a navy "More work" band linking the six other case studies. |

**Motion, hover and sound, for desktop:**
- Blocks rise in once, the first time they appear; the brand card's figures count up once.
- The hero screen leans toward the pointer (up to 7°); its notes, nearer, move a little more.
- A soft light follows the pointer across the dark cards.
- On a stage, hovering a part brings its wires forward and dims the rest.
- In 04, hovering a note lights the part of the screen it explains, and the reverse. The first time the screen is
  on view, it walks through its six parts once, in under 5 s.
- Sound is off until the reader turns it on. Then each press gives one short dry tap, and closing gives its
  release (`SOUNDS.md`). The first set, uisfx `soft`, was rejected the same day as sounding like a kids' game (§1).
- Hover effects need a fine pointer. Under reduced motion or Pause motion, nothing moves on its own, nothing
  follows the pointer, and no block is hidden for an entrance.

**Fonts.** PP Eiko Black, PP Pangram Sans Medium, Semibold and Bold, and PP Neue Montreal Medium and Bold, from
`home/fonts/`, embedded whole as data URIs under V15-only family names (§9 item 11).

**Light only.** V15 pins its tokens light inside `#panel-v15`, as the portfolio site is light. Whether V15 gets a
dark mode is decided in the final pass (§1).

**Build.** Built by script from V14:
- V14's three stage units, its screen and its KYP overlay were copied with the prefix `v15-` (classes,
  `data-v15-*`, `#panel-v15`, `#v15-ov-kyp`, sprite ids `v15-i-*`). V14's stage CSS was forked, with V15's own CSS
  after it.
- V14's five images got `data-asset` names (`v14-addpol`, `v14-order`, `v14-fam-empty`, `v14-fam-member`,
  `v14-fam-more`); V15 borrows those and V12's. **Keep those names, or V15 loses its images.**
- New colours are `--pf-*` tokens in the light `:root`. `DEFAULT_VIEW = 'v15'`.
- The page's global `section` rules (82px padding, a rule between sections) are reset inside V15.
- The scripts were one-offs and were not kept. **Edit V15 in place.**

**Checks.**
- Functional, in light mode:

  | Width | Passed |
  |---|---|
  | 1440 | 76/76 |
  | 1440, reduced motion | 73/73 |
  | 820 | 65/65 |
  | 390 | 65/65 |
  | 390, reduced motion | 62/62 |

  Beyond V14's set, they check:
  - the header: it stays at the top, the section links land and move focus, the marker follows, the progress
    line fills;
  - the reveal and the count-up;
  - the hero's lean and the light, and that neither runs under reduced motion;
  - the 04 hover pairing;
  - the popover: the page behind is inert, Tab wraps inside it, Esc and a click outside close it, focus returns;
  - the sound rules in `SOUNDS.md`;
  - the fonts;
  - that the private work email is not in the page.
- V14's 40 checks and V13's 27 still pass inside the new file (opened at `#v14` and `#v13`).
- Structure checks are clean; colour literals are still 145. The scan test passes.


---

## 25 · Share policy case study (`share-policy/`) · 14 December 2026

A second CoverSure case study: **Share policy**, which lets a policyholder share their policies with family. Built in
a separate Claude project from Figma file `MGjEUuja2nBwOazM9NHUCM`, section `1790:10309`. **V6** (`share-policy/`, current since 21 Dec 2026) is V5's story in the Shoppers Stop case study's styling and colours; **V5** (`share-policy/v5/`) puts entry points and personalised messages at the centre; **V4** (`share-policy/v4/`) is the same visual language with the older story order; **V3** (`share-policy/v3/`) is the compact, motion-led telling; **V2** (`share-policy/v2/`)
follows V14's structure and house rules; **V1** (`share-policy/v1/`) is the first, simpler telling. Both are
self-contained HTML plus WebP screens in `img/`.

**Facts settled by Dhanesh:**
- Goal: more shares reach new users (the family's report refreshes every 3 months); user value: family can use a
  policy in an emergency, wider insurance awareness.
- No banners or push pop-ups. 4 contextual entry points (policy detail beside the nominee; rotating homepage cards,
  including a motion card and a term-policy card with the real sum assured; purchase success for group policies; the
  Shared tab's first-visit empty state) + 3 always-on (Explore, Share at top right of a policy, the portfolio card).
- Nudges differ by type, and each names the person to share with (Dhanesh, 15 Dec 2026): health (cashless stays
  locked; spouse, insured parents), life/term (only the nominee can claim; nominee, spouse), group (members pay upfront;
  every insured member), motor (whoever drives needs the policy number after an accident, renewal lapse costs the
  no-claim bonus; family members who drive). V2 §03 marks copy from the design file vs new nudges in this set.
- **Launched 30 July 2025.**
- **Early numbers** (his review, 19 Aug 2025; new design 30 Jul–4 Aug vs an estimated weekly average before):
  starters up about **3.2x**, completed shares **2x**, completion rate **~46% → ~29%**. His slide: still too early to
  read real behaviour. The pages show ratios only; absolute counts stay off.

**Open:** who he worked with (no "With Product" credit column yet); where starters drop off; per-entry-point split.

**V3 (15 Dec 2026).** Dhanesh: some sections were hard to understand, visuals weak, too much text; wanted the
Portfolio case study's motion, animated diagrams and real screens, more prominence on how each strategy maps to its
entry point, and the whole flow as a prototype. V3 has:
- §02 a V13-style stage: Where the user is → The rule → What appears (a real component crop), five states (policy
  detail, homepage, after purchase, first visit, always-on), dot along drawn wires, auto-advance 7.6 s with a hairline,
  Pause/Play, gated by IntersectionObserver, nothing moves under reduced motion.
- §04 a clickable prototype in a phone frame: choose an entry point, tap highlighted hotspots on the real screens
  through pick policies → people → send → shared → manage access, with Back/Restart, a step list and a live caption.
- Shorter copy everywhere; numbers as animated bars. V2 keeps its images via `../img/`.

**V4 (15 Dec 2026).** Dhanesh: V3 felt unpolished and unfinished, with "slop designs", and did not look like the
Kotak or Shoppers Stop case studies. V4 rebuilds the page in the `home/work/` language instead of the V-series one:
- The site's fonts from `../home/fonts/` (PP Eiko Black display, PP Pangram Sans headings, PP Neue Montreal body),
  bg `#f5f5f5`, 32px cards, the sticky header with Back / Resume / Get In Touch, the split hero, a brand-colour
  "See How We Transformed" figures card, Project Overview, a Product Story carousel, Challenges, a dark Design Goal
  card, text + tinted-phone pairs with labelled lists (The moment / The psychology / The rule / What appears),
  a CTA card and a navy More Work band.
- No stock photo: the hero is composed from real UI (home screen, the term card, the nominee row) on CoverSure blue.
  A photo is an option if Dhanesh wants one.
- Entry-point pairs scroll the phone to the exact spot (ring) and light the list in order when they enter view.
  Nudges by policy type are a horizontal row; V3's prototype is kept inside a midnight card.
- Numbers card shows 3.2x, 2x and 29% (down from 46%). Always-on paths show real crops, including the portfolio card
  from `assets/web/member-portfolio.jpg` (header row + Share Policy buttons).

**Framing settled by Dhanesh (17 Dec 2026).** Share Policy already existed. The case study's main subject is the
entry points that raise footfall to it: shown at the right time and place, giving the user context to share rather
than pushing them, placed where sharing is most likely; and copy tailored to each policy type and personalised with
the user's own data (their own policy beats a generic message). The share flow (knowing whom you share with, adding
details quickly) is secondary. He also sent a review PDF ("updated V4 review") recommending: hero "Right Place. Right
Moment. Right Reason to Share."; a five-layer entry-point framework (user context, opportunity, message,
intervention, expected behaviour); personalisation as its own section with guardrails (no alarmist lines, no implied
claim, cashless or nominee-rights outcomes); results read as discovery → engagement → conversion with a methodology
note; story balance roughly problem 20%, entry points + messages 45%, flow + trust 20%, results 15%.

**V5 (17 Dec 2026)** follows that: hero rewritten; the discovery problem as three gaps (not where people are, no
reason to care, effort and doubt) linked to three strategy pillars; a journey map of the seven entry points with a
role each (widest reach, strongest reason, people already known, explains first) and a five-layer stage on the real
screen; a data → context → message → action diagram built from the real home card; generic vs personalised copy by
policy type, with "In the design" vs "New in this set" labels and guardrails; a five-step flow strip plus the
prototype; trust as one card (revocation stated precisely: taking access back stops future reports, it cannot recall
a downloaded PDF); results as a three-level funnel with Discovery marked "not in this review". New-set copy was
softened to the guardrails (health: "covered for ₹10L, make sure they can find this policy at the hospital desk").

**Style settled by Dhanesh (21 Dec 2026).** Use the Shoppers Stop case study (`home/work/shoppers-stop/`) as the
visual reference: its styling and colours, with the entry-points-first content above. No dull or gaudy colours; use
interaction, motion or animation wherever it makes the story more compact and easier to follow; draw on his other
repos for motion and design (CoverSure-animation was used).

**V6 (21 Dec 2026)** keeps V5's content and order and changes the look and the motion:
- Shoppers Stop palette and shapes: charcoal hero with soft glows and a terracotta UI scene; periwinkle "See How We
  Transformed" card with 🔥 lines; Product Story cards in its dark, green, caramel and steel; the `#fffbfb`
  Challenges card; dark Design Goal; a cobalt entry-point card; text card + pastel tint card pairs (mint, apricot,
  ice, pink, butter, salmon) with emoji labels (🚧 Blocks, 🧠 Psychology, 💡 Behind the process); pink "Nudge" and
  "CTA" annotation pills; CTA card; navy Next Project band.
- Motion: the journey walker auto-advancing the four entry points (9 s each, pauses on any interaction);
  the stage's tint colour, phone scroll, ring and annotation pills change per entry point; the rotating home cards
  flip; each policy-type card flips from the generic line to the personalised one when it comes into view (tap to
  compare); the data → message diagram replays; a six-step list drives the prototype.
- The Challenge sentence is static (Dhanesh, 21 Dec 2026: the looping badge flip "blinks", was hard to understand;
  keep the sentence clear up front). It reads "They come to [Manage Your Policies] [Renew Policies] [Know Your
  Policy] so [Share Policies] has to meet them there", the CoverSure-animation badges shown together and staggered in
  once. Do not loop-swap words inside a key sentence. Keep key sentences as plain text with bold for emphasis, not capsules or pill badges (Dhanesh, 22 Dec). Cards carry one line, not a title plus sub-text: readers will not read both (Dhanesh, 22 Dec). Entry points are the main part of the case study and must look it (Dhanesh, 22 Dec). His reasoning: people use
CoverSure rarely and come to manage insurance, pay premiums or buy, not to explore; the share flow needed changes too,
but the work had to start at the entry points; so instead of waiting for users to reach Share Policy, it reaches them
at the right place with the right reason, and shares went up. A section must say what it is about before the reader starts reading: a plain label and a literal heading
(e.g. "Why People Didn't Share"), then one visual that reads left to right (Dhanesh, 23 Dec). Abstract diagrams such as
the illustrative funnel failed that test. Review link (25 Dec): Dhanesh checks every update at https://dhanesh100.github.io/Case-study/share-policy/v7/
. Keep that address working and current whatever happens to the version numbers; if V7 is promoted to share-policy/,
leave share-policy/v7/ serving the same latest page. Layers for every case study (Dhanesh, 25 Dec): (1) scan: label + literal heading + one visual, so problem,
solution and skills (UX, UI, strategy) read without reading; (2) a little more detail upfront, one line each; (3) depth
inside a Know more whose label names its topic. Explain a solution with motion or a prototype rather than screen after
screen, to keep each case study short; a fast read is what sends founders on to the other case studies.
- Backgrounds (Dhanesh, 25 Dec): section and card backgrounds take the treatment of the pre-purchase entry point
  banners: not their exact colour codes but how the shades and tones sit and merge and how the result looks. Different
  hues are fine; the treatment must match. The real banners were not found in the repo, the design system or the Share
  Policy screens, so V7 follows the closest reference, the cream advisor banner in CoverSure-design-system (base
  #fff3df, two blurred ellipses #ffda91 top left and #e1bb99 bottom right, about half opacity): a light base, two soft
  glows in neighbouring tones that merge, a faint toned edge, dark text. Tokens `--b-<tone>` / `-1` / `-2` and classes
  `.g-cream .g-mint .g-sky .g-rose .g-lilac` in share-policy/v7. Only the main idea (hero text side and the entry-point
  section) stays dark, so it reads as the heaviest block. OPEN: Dhanesh to send a screenshot or Figma link of the real
  banners; adjust the tones to them when it arrives.
- V7 section sizes (25 Dec, after Dhanesh's rule that the main idea gets the most space): Why it matters is one
  compact row (heading left, three one-line cards right). Trust is no longer a section: its two points sit in the Flow
  section, now "Solution 3 · Less effort, less doubt", as steps 5 (access, a tick per policy) and 6 (the family's
  report) of the one auto-stepping screen, with the full scrollable report and access screen in "Know more: the full
  family report and the access screen". The entry-point section shows all seven upfront: "4 moments" on phones and
  "3 more, always there" as real crops (Explore, every policy page, portfolio cards). At 1440 the entry section is
  about 19% of the page (was 15%); with Solution 2, the reason shown on each entry point, about 30%.
- Reference (Dhanesh, 29 Dec): https://linktr.ee/features/link-in-bio, for how it presents screens, lays out sections
  and uses motion; keep our colours. What it does: never a bare full screenshot, always the part that matters cropped
  onto a flat colour tile, often with a cursor on the control to tap; one message per band (label, big heading, two
  lines, visual on the other side); a row of white stat cards under the hero; a list where only the active item is
  open and the picture beside it changes; step cards in a row that scrolls with arrow buttons. Its motion is sparse:
  a 6-second looping hero video, one slow marquee, a nav that hides on scroll, snap rows, tabs. No scroll fade-ins,
  no parallax. Taken into V7: Summary figures as four white stat cards; Flow steps show only the active step's line;
  the three always-on entry points sit on tinted tiles with a ring on the Share control. (The arrow buttons under the
  four moments went the same day, when that row became one stage.) Not taken, by rule: the marquee and the swapping heading word (key sentences stay
  static, motion must replace text or screens), tag pills on cards (no capsules), saturated full-bleed bands (colour).
- The data → message diagram was hard to understand as a 2x2 grid of chips (Dhanesh, 21 Dec 2026). It is now three
  numbered steps, left to right: 1 What the app already knows (insurer, plan, policy type, sum assured, shared with,
  each numbered) → 2 What they see on Home (the real card with the same numbers on the line each fact feeds) → 3 What
  one tap does. Heading: "Their own data becomes their reason to share". Facts light up one by one with their marker.
- About 10.9k px tall on desktop (V5 12.5k) and 18k on a phone (V5 19k). The flow strip and the prototype are merged.
- Checked at 1440 and 390: no overflow, no script errors, axe WCAG 2 AA clean; reduced motion stops every movement.
- Entry points, one after another (Dhanesh, 29 Dec): "instead of current showing all entry point at once, showcase
  one after the another ... so it will look interesting and reduce users load and less clutter". Reference: his
  screen recording of Linktree's phone cluster (studied from stills only, the moving video was not watched). V7 now
  has one stage for the four moments: all four names stay listed beside it; the selected one shows its real screen,
  which flips in flat, tilts, and has the entry point lift off the screen with a ring on the Share control. It
  auto-advances while in view, stops when a name is tapped, has Pause/Play, and is static under reduced motion.
  On phones the names are a 2x2 grid above the stage. Do not go back to four phones side by side.
- The stage must look modern and seamless (Dhanesh, 29 Dec, on the first build): "in reference they are not using
  black overlay and also used few multiple elements related to or of that UI ... current what we created is looking
  like 7 to 8 years old UI styling". The first build had a dark veil over the screen, a black phone frame, a dark
  cut-out, an outlined card and a glowing ring. Rebuilt: a bright blue tile in the section's own blue, the real screen
  as a clean card with no device frame and no overlay, and three to five real pieces of that screen (cropped from the
  screenshot itself) lifting off at different depths, one after another, with soft shadows; the Share control is
  always the last and highest piece. Where a piece left the screen there is only a pale slot. The first screen's
  phone lost its black frame the same day. Rule for every case study: no dark overlays, device frames, glows or
  thick outlines on UI.
  The same day the rule was carried through the rest of V7: the rings on the three always-on tiles became the Share
  control lifted as its own piece; in Know more the entry stage's pulsing ring became the entry point lifted off
  the screen, and every phone there (entry stage, prototype, report and access screens) lost its black frame. Still
  as before: the thin pulse on tappable parts of the prototype (it shows what is clickable, and has its own switch)
  and the small pink labels beside the Know more stage.
- All seven entry points in one stage (Dhanesh, 29 Dec, on the "3 more" row): "these 3 also in same style ... that
  extra round corner not looking good ... motion and transaction from one entry point to another is not coming well
  ... speed pace need to be bit fast initially and then slower and those other elements also need to be ... bit late
  than main screen, means it will feel like those other elements following that main screen". Done: the separate row
  of three tiles is gone. The list beside the stage now has the 4 moments and, under "3 more, always there", Explore,
  Every policy page and Portfolio cards; the stage plays all seven. The stray corner was a highlight outline drawn
  on the Explore source screen; the lifted tile is now cropped inside it and the slot covers the rest. Portfolio
  cards shows the real card crop only, because there is no full Portfolio screen in the assets (ask Dhanesh for it).
- Stage pieces rebuilt crisp (Dhanesh, 29 Dec): "its not looking good ... see how they use elements and make it UI
  stunning. also avoid those extra rounded corners. for images use can use claude or figma". What the reference
  does (his recording, studied as stills): one big card in front of the screen, small chips beside it, real objects
  around it, every piece sharp and in its own shape. Built: the six screens re-exported from Figma at 3x (saved at
  2x under the same file names and framing); each lifted piece is its own image cut in its true shape (home card,
  nominee card, black Share button, question card, the two insured-member avatars, risk card, Share Now, Share
  Policy tile, Explore pill, Share chip, insurer logo); pieces sit over where they live on the screen and grow out
  of that spot; the product's own 3D illustrations (family, locked folder, shield, clipboard, cash) are the
  objects. Removed: pale slots, blob radii, crops with cut-off text. Class `el` (+ `ob` for illustrations).
  The designer's black outline round Share Policy on the Explore frame is painted out in the export.
  Portfolio cards still has only a 1x crop: the real Portfolio screen is still needed.
- Figma export (works from the cloud session): `download_assets` with `defaultScale` 3 gives a URL on
  www.figma.com, which is allowed. `get_screenshot` stays at 1x. Exports have a white background, so shapes are cut
  by flood fill. `download_assets` on a whole screen returns a very long list; small nodes are cheap.
- The nominee warning in the Figma file now reads "₹14 lakhs of future protection becomes useless if nominees
  can't access the policy." The page's two quotes of the older line were changed to match the screen. **Open:**
  which line shipped.
- Why it matters (Dhanesh, 29 Dec): "its about why share matter so its not directly related to UI and UX that
  created, so dont use screens. here we can use people or other image". The three cards now carry a family member
  with a locked folder, a medical clipboard marked no, and a family under an umbrella, all from the product's own
  illustration set in the Figma file. Rule: screens only where the point is about the UI.
- First screen copy (Dhanesh, 29 Dec): "this is too much text to read on hero section". It is now one line per
  point: what it is (small line above), the headline, "I brought Share Policy to the moments where sharing makes
  sense.", "3.2x more people started sharing in the first week.", and the role as "Senior Product Designer ·
  Strategy · UX · UI · Copy". Removed from the first screen and still stated in The Short Version just below: that
  Share Policy already existed, and that the reason is written from the user's own policy (the Reason label on the
  hero visual also shows it). The same cut was made in My skills (six lines shortened) and the Messages lead.
- First screen, cut again (Dhanesh, 29 Dec, comments on the page): "remove role from here", "remove this as well"
  (the line under the headline), "just write CoverSure". The first screen is now CoverSure, the headline, the 3.2x
  line and the real UI. What Share Policy is and the role sit in the first section below it (heading "Share Policy
  Sends Your Insurance to Family. It Existed, but Wasn't Discovered." and the "My role" column). This departs from
  rule 6 (what it is and the role on the first screen) at his ask; he was told.
- Palette (Dhanesh, 29 Dec): "this BG not looking good, its not looking subtal" and "overall UI of this case study
  not looking good, to many colours, text and not proper alginment and placement and layout as well. need to improve
  alot". The 25 Dec banner-style backgrounds (one pastel per section) are retired. Now: neutral page, every section a
  white card; navy with one blue glow only for the hero text side and the entry section; one pale blue (`--tint`)
  behind real UI and tiles; brand blue (`--blue`) for numbers, ticks and progress; lime only on navy; red only on the
  completion dip. Know more panels use the same palette. Do not bring back a different tint per section.
- No navy gradient (Dhanesh, 29 Dec, after the palette pass): "This dark blue gradient bg not looking good. Need
  better than this that goes well with overall look". The hero text side and the entry section are now flat charcoal
  (`--char`, the Shoppers Stop hero colour), which matches the black buttons and Know more pills; the stage tile is
  flat brand blue; the footer is charcoal too, so no dark blue background is left anywhere (his other case
  studies keep a navy footer). No gradients remain on the page. Two alternatives were
  shown to him on a card: flat CoverSure blue, and a light version with no dark blocks. Where the palette bullet
  above says navy, read charcoal.
- One grid (same message): every section is a card with the same padding (`--px`, `--py`), so labels and headings
  share one left edge. Order is always label, heading, one lead line, the visual, then Know more at the bottom left
  inside the card (the entry Know more sits inside the navy card). Sections are 24px apart.
- Text cut (same message): the Summary heading now says what the product is, with three one-line columns, four stat
  tiles of one line each and one base line. The Problem lead is gone (the pairs carry it; "people open the app to
  manage, pay or buy" lives in the entry section only). Entry: the 3.2x beside the heading is gone (it is in the hero,
  Summary and Results), the three reasons are a plain numbered row, each entry point is one line "name, when".
  Messages and Flow leads are one line. Flow's "can't recall a downloaded PDF" note and Results' "What I'd measure
  next" moved into their Know more.
- "What This Shows" (My skills) section removed at his ask (29 Dec, comment on the page).
- Flow is an autoplay prototype (Dhanesh, 29 Dec): "create auto play prototype for each screen and flow. like real and
  proper motion. because this is not feel like user click and next screen will appeaed". One phone: the list scrolls,
  a tap dot presses Share, the people sheet rises, a tap on a person brings the details, Share policy brings the
  success sheet, it closes, the Shared With tab pushes the access page in from the right, then the report rises. The
  six step names beside it follow along; tapping a step pauses on it; Pause and Play; static under reduced motion.
- Share flow screens are sharp (29 Dec): the six flow screens and the three extra screens of the clickable prototype
  (shared with, history, how it works) were re-exported from Figma at 3x and saved at 2x under the same names and
  framing, so hotspots and tap positions did not move. Nodes: landing 1227:36752, people 1227:34640, details
  1227:34643, success 1227:34642, access 1595:45541, report page 1313:36560, shared with 1562:36358, history
  1562:35996, how it works 515:29750.
- **Art direction 2 (Dhanesh, 29 Dec, 15:02 UTC):** "Still overall look and feel of case study not looking good for
  10 plus years of design experience designer. And also not looking modern ui. So solve this", after "That dark blue
  tone not looking good but use another blue tone that suits and goes well" and "Suggest option". He also asked for a
  full design audit (expert designer, product lead, founder); its ranked fixes were taken in. What changed, and what
  now holds for V7 (it supersedes the "every section is a card" and charcoal bullets above):
  - **One blue.** `--blue` (#2456d6) fills the first screen, the key decision chapter and the ending. `--pale`
    (#dfe9fb) sits behind real UI and behind the Right Reason chapter. No charcoal, no navy. A comparison of pale,
    bright and steel blue was shown to him; bright is applied, his pick is open.
  - **Open chapters.** No white card around every section. The page is white; text chapters sit straight on it;
    colour appears only on the first screen, the key decision (blue), Right Reason (pale) and tiles behind UI.
  - **The page is built around the title.** Place and Moment (the seven entry points) and Reason (the message from
    their own policy) are one main idea in two attached chapters, about 42% of the desktop page (was 19%). Why it
    matters and Why people didn't share are one set-up chapter. Nav: Summary, Problem, Place and Moment, Reason,
    Flow, Results.
  - **One type scale:** display (PP Eiko, the title and the key decision), numeral, heading, lead, body 17px, small
    14px. Two typefaces (PP Eiko, PP Pangram Sans). Labels are sentence case, not tracked capitals.
  - **Three corner sizes:** 32 (chapters), 16 (panels and cards), pill.
  - **Know more is a quiet underlined link**, not a black pill.
  - **Key decision** now reads What I saw, What it meant, What I chose, What I left out (banners and push pop-ups;
    his reason for leaving them out is not recorded, so none is stated).
  - **First screen:** two sharp real pieces (the nominee row with its warning, the after-purchase question) with
    three labels, Place, Moment, Reason. The home card that reads "loose 80L" is no longer in the first screen; it is
    still in the stage and the message diagram because it is the real design. Whether "loose" is live is open.
  - **Stage:** tilt reduced to 12 degrees so the screen stays sharp; the 3D illustrations no longer sit over the UI.
  - The four stat tiles under the short version are gone (3.2x and 2x live in the first screen and Results; 7 entry
    points and no banners live in the key decision). Footer links to V1 to V6 removed.
  - Every new rule sits under `body.v8` in one block at the end of the stylesheet, "29 Dec: art direction 2".
  - **Photo for the first screen (his ask, 29 Dec):** a relaxed person doing an everyday thing, in the style of his
    Pinterest photography board (he sent the link on 29 Dec; it opens only when signed in, so it was not
    seen). "Don't use magnific directly without confirmation." His personal Figma team had no AI credits on 29 Dec. A
    card asks him where the photo comes from; until then the first screen shows the two product pieces.
- **Positioning (Dhanesh, 30 Dec 2026), for every case study:** "this case study for present my senior product
  designer role, who think as product, understand problem and work on solution and also design, user experince and
  understand business and product. this is not just as designer, this is thinker and understand problem and solve and
  work on flows and UX with designs." So the thinking sits upfront at reading size, never only in captions or behind
  Know more. Applied to V7 the same day, with the second audit pass:
  - Key decision: What I saw, What it meant, What I chose, What I left out are four numbered panels under the
    heading, before any screen; the chosen one is white, the left-out one outlined.
  - Each of the four moments carries its reason in the list (Widest reach, Strongest reason, People already known,
    Explains first), and the stage shows "Why here" with one sentence for the selected entry point. The sentences
    are the ones already in Know more.
  - The short version has a goal row in his settled words: more shares, each reaching someone new; the family gets a
    report every 3 months. The three why-it-matters facts are labelled For the family, For the family, For CoverSure.
  - Flow: each step shows the question it answers (What should I share? Whom do I send it to? How will they get it?
    Who else should have it? Can I undo it? What will they see?). The six questions are Claude's wording, for his
    check.
  - Results end with "First test, proposed: find where starters drop: picking policies, picking people or sending."
  - Still needs his words (asked in the audit thread): the number this was meant to move, how he knew people open
    CoverSure rarely, why banners and push were left out, who he worked with, a later result. Nothing was invented.
  - First screen line (Dhanesh, 30 Dec, picked "Add one line" on the card): under the title, one line says what
    Share Policy is and what he did: "Share Policy lets people send their insurance to family. I designed where it
    shows up, what it says and the share flow." His 29 Dec comments had removed the role line and the description;
    this one sentence is the settled middle. No job title on the first screen (it stays in the short version, My
    role). The short version heading dropped the repeat and reads "Share Policy Existed, but Wasn't Discovered."
  - Type and shape scale, measured on the visible page: 7 text sizes (display 76, numeral 66, heading 40, statement
    27, lead 22, body 17, small 14 at 1440 wide), 2 typefaces, corners 32, 16 and pill (plus circles and thin bars).
    It was 24 sizes and 15 radii in the audit. Headings stay in Title Case, as in his other case studies.
- **New version from the combined audit (Dhanesh, 30 Dec 2026, 07:10 UTC):** "create new version and apply these
  feedback that make case study impactfull", said on the combined audit (Claude Doc, 18 findings, 12 ranked fixes).
  It is served at the fixed review link `share-policy/v7/`. The page as it stood before is kept at
  `share-policy/v7-before-audit/` for comparison. What changed:
  - Short version: four open columns read left to right (The problem, The goal, What I did, My role), one line each.
  - Problem: the 3D figures are gone. Two statements at the same size, For the family and For CoverSure, so the
    business reason is no longer a small third tile. Type only until he picks a photo source.
  - Entry-point stage: the screen still turns in, then lands flat, so the product UI is sharp at rest. Pieces lift
    straight towards the reader.
  - New closing chapter "Next steps, proposed" (`#next`, nav item Next): "Before changing the flow, find where it
    loses people." Three numbered steps: Find (where starters drop), Compare (views, taps and shares for each entry
    point), Test (which reason wins for each policy type). The three were already in Know more under Results; the
    question "is it who the new entry points bring in, or the flow itself?" is Claude's wording, for his check.
    Results now end on "More people came in. A smaller share of them finished." The older line "The next problem is
    inside the flow" claimed a cause and was removed.
  - Headings are sentence case (audit finding 15). The title keeps its capitals, and the shared portfolio chrome
    (Back, Resume, Get In Touch, Next Project) is unchanged so it matches his other case studies.
  - Person photo: Figma AI on his personal team was tried again after the credits reset (two calls, credits used).
    Both models draw people as illustrations, not photographs, so nothing was used. The photo still waits on his
    pick: licensed stock through Magnific (needs his yes) or his own photos.
  - Photo source (Dhanesh, 30 Dec 07:25 UTC, on the card): "Figma AI on the CoverSure plan". Tried there in a scratch
    file ("Case study photo scratch (Claude)", CoverSure team drafts): two more calls, a third model. Result is the
    same: Figma AI's image tool draws people as flat illustrations, never photographs, with or without a face in
    frame. Figma Weave has a photographic model (Flux Pro 1.1 Ultra, quoted at 7 Weave credits a run), but Weave
    credits are a separate workspace pool and every run needs his explicit approval; a card asks. Layout for the
    first screen with a person image is ready: image fills the right panel with the person on the left, the two real
    UI pieces sit over the right side (question card 40% wide at the top, nominee row 60% wide at the bottom).
  - Audit fixes still waiting on his words: the goal number, how he knew people open rarely, the before screen, why
    banners and push were left out, collaborators, a later result, whether "loose 80L" is live. Phone pass comes
    after he approves desktop.
- Photo, later on 30 Dec: he approved one Weave photo on the card (12:27 UTC). Figma refused the run: the account
  has used its two free Weave model runs and needs a paid Weave plan. Nothing was spent. A new card asks for another
  source (Magnific licensed stock with his yes, his own photos, the Figma illustration, or no person image). If a
  photo arrives it goes into the two new directions below, not the current page.
- **Two bolder directions, live (Dhanesh, 30 Dec 2026, 12:26 UTC).** His words: "design wise its still not that
  impactful and visually not that good, and motion and interaction not user that impactfully , so user feel
  impresive". He has now said this several times, so another pass over the same layout was not the answer. Two
  clearly different directions for the first screen and the entry points were built, each at its own address. The
  review link `share-policy/v7/` is unchanged until he picks; the pick then gets carried through the rest of the
  page. Both use only real UI crops, the same tokens and fonts, ratios only, and need no photo.
  - **Direction A, "scroll film"** at `share-policy/v7-direction-a/`. Blue first screen, the title at about four
    times its old size, one real policy page rising in with the nominee row lifted out of it, labels Place, Moment
    and Reason on the pieces, pieces at different depths answering the pointer, 3.2x counting up once. The key
    decision is a white sheet that slides over the first screen. The entry points are a pinned stage: the page
    stays put and the reader's own scroll steps through 4 moments and the 3 always-there places; each real screen
    arrives first and its pieces lift out a beat later; a rail of names shows progress and is clickable.
  - **Direction B, "hands-on deck"** at `share-policy/v7-direction-b/`. Light first screen, title centred, real
    pieces around it that fly in, float and answer the pointer; pointing at a line of the title brings its own
    piece forward. The entry points are a deck of 7 cards the reader drags, flicks, taps, steps with the arrows
    or picks by name; the card in front turns blue, leans to the pointer and lifts its pieces. It plays by itself
    while in view and stops for good once the reader touches it; Pause, Play and Replay stay.
  - Motion rules kept in both: headings and key sentences never move after they land; nothing loops in the text;
    controls look clickable and sit on what they change; reduced motion gets a still page with instant steps.
    Entrances decelerate, exits are shorter and accelerate, pieces follow their screen (his 29 Dec note).
  - Checked at 1440 and 390: no sideways scroll, no script errors, axe clean, every image and font loads from the
    repo paths, drag, flick, tap, keys, rail, autoplay and reduced motion behave. Route used: portfolio page in
    Experience mode, one style source (the brief's type and CoverSure colours), motion decided with the motion
    design principles skill.
  - Open with him: which direction (or which parts of each); then the rest of the page follows.
  - Direction A carried through the whole page (same day, while he chooses; a card asks him to pick, A is the
    recommendation). `share-policy/v7-direction-a/` is now a full case study: first screen; a short row (the
    problem, for the family, for CoverSure, my role) above the key decision; the scroll-driven entry points;
    Right reason on pale blue (five facts the app holds land one by one on the real home card, Replay, hover a fact
    to find it on the card; one reason for each policy type); the share flow as a prototype that plays itself
    (a tap, then the next real screen; six questions; tap a step to jump; Pause, Play, Replay); results on blue
    (3.2x and 2x count up, bars for flow starts and completion rate, the 17 point fall stated beside them); next
    steps, proposed; contact and the next three case studies. Main idea (key decision, entry points, reason) is
    about 58% of the desktop page.
  - Know more panels carried over: the brief, the message for each policy type, how the numbers were read. Not
    carried over yet: how each entry point was chosen on the real screen, the clickable prototype from any entry
    point, the full family report and access screen. They come once he picks.
  - Direction B is still the first screen, key decision and deck only.
- **Direction A is the case study (Dhanesh, 30 Dec 2026, 15:34 UTC).** His words, in answer to the card "Pick the
  direction that feels impactful enough for the whole case study": "Go with a".
  - The fixed review link `share-policy/v7/` now shows direction A as the whole case study. The page as it stood
    before (the version built from the combined audit) is kept at `share-policy/v7-before-direction-a/`.
    `share-policy/v7-direction-a/` forwards to the review link. `share-policy/v7-direction-b/` stays as a record of
    the direction he did not pick; its closing note says so and links to the case study.
  - The three Know more panels that waited for his pick are now in: "how each entry point was chosen, on the real
    screen" (under the entry points; four columns, widest reach / strongest reason / people already known /
    explains first, each with user context, opportunity, message, intervention, intended behaviour and the data it
    is built from, plus the rotating home card); "try the clickable prototype from any entry point" and "the full
    family report and the access screen" (both under the share flow). Nothing a scanning reader needs sits only in
    them.
  - Header matches his other case studies again: Back, section links, Resume, Get In Touch. Resume hides on phones.
  - The page title and description no longer say "preview"; the description states the result without claiming
    cause ("3.2x more people started sharing in the first week after launch").
  - Checked at 1440 and 390 with every Know more open: no sideways scroll, no script errors, axe clean (two contrast
    misses found and fixed: the text inside the Results Know more, and the film heading's second line on phones).
    Prototype: every hotspot, Back, Restart, the four entry points, the six steps, the tap hints and the keyboard
    work; under reduced motion the sheets and the hint pulse stay still.
  - Still open with him: the photo source for a person image (not needed by this direction); his check of the six
    flow questions, the Next steps wording and the "Proposed" lines; whether "loose 80L" is live.
- **The Share Policy card on the portfolio home page (Dhanesh, 30 Dec 2026, 15:35 UTC).** His words: "And when
  create homepage entry point of this. Create like other bento cards entry point card. But do one thing. Do
  animation motion in one or 2 screens those are relevant and make that entry card impactful and stunning".
  - Where: first in the work grid of the live `home/` page, linking to `share-policy/v7/`. It is live HTML, not an
    image, in the shape of the six image cards beside it (1180 x 840, every size in card units, so it scales with
    them). Source: `tools/share-policy-card/` (`card.py` rewrites three marked blocks in `home/index.html`:
    styles, the card, its script; `card.css`; `card.js`). Screens come from `share-policy/img/`; nothing is copied.
  - Five tiles: (1) blue: CoverSure Share Policy, the title, and his one line on what it is and what he designed;
    (2) pale, the largest: the real entry point screens one at a time (home card, beside the nominee, after
    purchase, first visit), each with its share control lifted out; (3) lime: 3.2x more people started sharing, in
    the first week after launch, against the weekly average before; (4) tint: "Then a short flow, already filled
    in.", the real details sheet, then the real "shared" sheet; (5) blue: 7 entry points, 4 moments, 3 always
    there, the four names with a marker beside the one on stage.
  - Motion, two tiles on one timeline, never both at once: the screen arrives and its pieces lift a beat later, a
    tap lands on its share control, the sheet rises in the next tile, a tap on Share policy, the shared sheet, then
    the next entry point (3.9s each). The names never swap; only the marker moves. Starts when 30% in view, stops
    out of view or in a hidden tab, and a Pause button on the stage (outside the link) sticks. Reduced motion: the
    still card (beside the nominee, the shared sheet), no button.
  - Narrow cards (under 760px wide) restack the same tiles at a readable size; the sheet tile is left out there.
  - What it must not claim: the sheet is labelled "Then a short flow", not "one tap", because only the nominee row
    and the after purchase faces open that sheet in one tap; the home card and the first visit go through the
    policy picker first. The home card screen carries the real "loose 80L" text at small size; not retouched.
  - Checked at 1920, 1440, 1024, 820, 390 and 320: same width as the cards beside it, no text outside its tile, no
    sideways scroll, no script errors, axe clean, hover lift and the pointer pill work, keyboard reaches the link
    then Pause, the case study link resolves.
  - `home/v2/` (the portfolio preview, §27) has its own large Share Policy card and is not changed. If V2 replaces
    `home/`, carry this card over or decide between the two with him.
  - `tools/add-ux.py` rewrites `home/index.html`; the card's blocks are marked and its hover rule is already behind
    the pointer media query, so a re-run should leave it alone. Check after any re-run.
- Stage motion, measured against his first recording at 30 frames a second: the reference turns the old card to its
  edge in about 0.27s, the next arrives already tilted about 0.25s later, its pieces grow out roughly 70 to 200 ms
  behind it, then everything settles slowly. Ours now does the same in one continuous turn: out 0.24s accelerating;
  in 1.5s with a very fast start and a long slow finish; pieces start 70 ms after the screen, 55 ms apart, from 40%
  size, with a slight overshoot; the Share control is last. There is no flat pause any more. Each entry point shows
  for 3.8s. On phones the stage sits above the names, and tapping a name brings the stage into view.
- Motion for the whole page (Dhanesh, 29 Dec): a second recording (a Starling Bank motion set) as the reference for
  "unfold content one by one ... clutter free and easy to focus and scan". What it does: one short line and one
  visual per beat, a piece or a number popping in on each beat, the key number coloured. Applied so far: the first
  screen builds in three beats (Place, Moment, Reason, each a real crop that pops in as its phrase of the headline
  lights up) and the lists (summary, figures, why cards, why-first steps, always-on tiles) unfold one item at a time
  when scrolled to. Kept from his rules: headings and key sentences never move, swap or hide; nothing a scanning
  reader needs sits only inside a step. Not done yet: turning Problem or Messages into the same one-at-a-time stage.
- 18 UI reference images (Dhanesh, 29 Dec): people in a real situation with a few floating product UI pieces, and
  overlapping cropped cards with small labels on a flat tint. Used: the first screen's three overlapping real crops
  with labels. Not used: a person or lifestyle photo, because there is no real one for Share Policy yet (the only
  real people asset found is the 3D family illustration in CoverSure-design-system, home-insurance landing).
- Step 5 of the entry film, the three always-on entry points (Dhanesh, 31 Dec, on a screenshot of it): "can do this
  bit better, because now its hard to understand, what exactly happening and what exactly this section is about".
  What made it hard: the labels were white pills that looked like UI (two "Explore" pills, one a label, one the
  lifted nav pill); extra pieces lifted that are not the entry point (the Explore nav pill, the insurer logo); the
  three screens were staggered with the portfolio card crop floating under them; the caption did not say how these
  differ from moments 1 to 4. Now: three screens of one height in one row, each with a plain-text name above
  (Explore tab, Every policy page, Every portfolio card) and one line under it saying where Share sits (Under Build
  your & family cover; Top right, beside Emergency; On each card, beside View details). Only the Share control lifts,
  from its own spot. Screens arrive left to right, then the three Share controls lift in the same order. Caption:
  "3 more entry points" / **Always there** / "For people who go looking. **Same place, every visit.** The 4 moments
  come to people; these 3 wait for them." On phones the lines under the screens are hidden.
- The Portfolio screen in step 5 is now a full screen: the top of `assets/web/member-portfolio.jpg` (the Policy
  Portfolio case study's own export, 620 px wide) saved as `share-policy/img/portfolio_top.webp`, with `el_pbtn`
  lifted on its Share Policy button. This replaces the 1x `crop_pcard` there. **Open:** confirm this is the
  Portfolio screen that shipped with Share Policy.
- First screen rebuilt (Dhanesh, 31 Dec, on a screenshot of it): "from title to components screens, everything is not
  up to the mark, need to improve a lot. title is too much bigger and that components mockup also not looking good
  overall looks clutter". What was wrong: the title ran to four lines at up to 124 px; the visual stacked a full
  policy screen, the nominee card blown up past its own size, a giant Share button and the after-purchase question
  card from a different entry point, with three black pill labels crowding them; the 3.2x sat below the fold without
  its base. Now: the title is three lines at up to 60 px ("Right Place." / "Right Moment." / "Right Reason to
  Share."); 3.2x carries its period and base ("30 Jul to 4 Aug 2025, against the estimated weekly average before").
  The right half is one pale tile with one real component at about its own size, the nominee card with its Share
  button and the ₹14 lakhs warning, and three plain notes with thin lines to the exact spot: Place "Beside the
  nominee" (the Share button), Moment "Checking their life policy" (the Nominee section), Reason "Their own ₹14
  lakhs" (the warning). No pills, no second card, no pointer or scroll parallax. Motion: title lines rise, the card
  settles, then the notes draw in the headline's order (Place, Moment, Reason), done in about 2.3 s.
  Rule taken from this: one component per hero visual, notes as plain text with leader lines, never pill labels.

**Structure before interface (Dhanesh, 1 Jan 2027).** His words: *"create a structure that define what things are
there and what thing inside the [know] more the precise things the front according to each section. So analyze the
whole case study and see what we can do better and best. So first we work on the each section and the structure
first, and then we create a interface for each section because I think after number of updates and versions we miss
the initial ... understanding. So that's why first we again go to the basics"*. Rule taken from this: **agree the
structure of a case study (each section's job, what is upfront, what is inside each named Know more) before
designing any section's interface, and go back to the first brief when versions pile up.**
- The proposal is in [`share-policy/STRUCTURE.md`](share-policy/STRUCTURE.md) (copy of the Claude Doc
  https://claude.ai/artifact/C6kKQXLxczmcbHt1mqTNJc). **Status: proposed, waiting for his agreement. The live page
  `share-policy/v7/` is unchanged.** Do not redesign a section before he agrees the structure.
- The page as measured on 1 Jan 2027 at 1440 px: first screen 8%, four cards with the brief 4%, key decision 6%,
  Right place and moment 33%, Right reason 14%, share flow 11%, results 10%, next steps 7%, ending 8%. The main idea
  (place, moment, reason) is 47%. The problem, why it matters, the business reason and the role share one row of
  four cards.
- What drifted from his first brief (13 Dec, kept word for word in the context folder's `BRIEF.md`, PR 2): the design
  problem has no section and part of it sits only in a Know more; the business chain and the goal (more shares) are
  one card; "dont want to force user to share policy with banners and push popover" shrank to four words with no
  reason, although the brief gives the reason (he wanted it to come up organically inside what people were already
  doing); the method ("first understand user and that screen and overall context") is never named; the home card
  switching after a few visits, the pre-tagged people and the sample report before sharing are only in a Know more or
  a caption; policy-type reasons show upfront without "in the app" or "proposed"; what CoverSure is sits only in a
  Know more; his long-term aim (a family that knows its insurance learns more about insurance) is nowhere.
- Proposed nine sections: 1 First screen · 2 Why it matters (family, CoverSure, the goal) · 3 The problem ("Why
  people didn't share", three pairs: what stopped them, matched to what I changed) · 4 The key decision (chosen,
  rejected, why; the flow second, not first) · 5 Right place, right moment · 6 Right reason · 7 The share flow
  (heading says what was designed, not "easy", because the completion rate fell) · 8 Results and what comes next
  (one section) · 9 My role and the ending. Target: main idea about 46% of the page. Know more panels go from six to
  seven (eight if he can say where Share Policy lived before); the home cards get their own panel; the first panel
  becomes "the brief, the platform and the long-term aim".
- Corrections to earlier notes: the reason for leaving out banners and push **is** recorded (first brief), so it is
  no longer an open question. No job title on the first screen stays as he asked on 29 Dec; "I designed" carries the
  role there.
- Facts asked of him in the doc: how he knew people open the app rarely; where Share Policy was reachable before;
  who he worked with; which entry points and policy-type messages are live today; whether all 7 were live from
  30 July and what one completed share counts; whether the one line on CoverSure is right.

**How the audience reads (Dhanesh, 21 Dec 2026).** Founders and product leads scan first: headings, bold, numbers,
visuals. They read further only if the scan impresses them; if the scan is hard to follow they skip the case study.
So the problem, the solution, how he solved it and his skills must come through in a scan, with detail behind
"Know more". A scan audit of V6 (Claude Doc, 21 Dec) found: result and role not on the first screen; label headings
instead of claims; half the story behind carousels, auto-play, flips and a prototype; no before state; repetition;
illustrative bars that look like data; results opening with "Not in this review"; "New in this set" reads as
internal language.

**V7 preview (21 Dec 2026, `share-policy/v7/`)** applies the scan audit while Dhanesh decides whether it replaces V6:
result line and role chips in the hero; "The Short Version" (problem, what I did, my role + the four figures);
static "One Person Holds the Policies. The Family Needs Them." cards instead of the carousel; Challenge and Design
Goal merged into gap → fix columns, illustrative bars dropped; the four entry points as static cards (moment, message,
why here) with the auto-play stage behind Know more; generic (struck) and personalised lines side by side for all four
policy types, labelled "In the app design" or "Proposed"; a five-screen flow strip with the prototype behind Know more;
results headed "3.2x More People Started Sharing in the First Week". Know more is a native details element.

**Still open (asked 17 Dec 2026):** where Share Policy was reachable before the redesign (for a real before/after);
impressions or clicks per entry point; whether all seven entry points were live from 30 July; what one completed share
counts (a send, a policy or a person); who he worked with; his check of the "New in this set" lines.

---

### Share Policy design draft 8 (`share-policy/v8/`) · 2 January 2027

- Built from the rebuilt eight-section structure (wireframe version 3), not from V7. The review link `share-policy/v7/`
  is unchanged and stays the case study until Dhanesh says otherwise.
- Dhanesh's rules behind it (1 to 2 Jan 2027): founders scan, so content is precise; components alone, no phone frames
  or full screens; the first screen is context only (title, one line on the product, the result with a short base, one
  real component, about 30 words; no decision sentence, fact line or role there); why it matters and the problem are one
  story strip of chalk-style drawings that draw on scroll, two lines each at most; a Know more may hold depth, the old
  screen and the options tried.
- Anything Dhanesh has not supplied is a dash on the page, never filled in: how he knew people open the app rarely;
  places before the redesign and the old screen; the cost of the changing home card; one real detail; which
  policy-type messages are live; the old flow or dropped option; the cost of pre-tagging; whether new people reached
  was tracked; results after 4 Aug 2025; why completion fell; what he learned; team; duration.
- Open design calls: chalk drawings are placeholder line art on a deep blue board (his illustrator or a light surface
  are the alternatives); the title.
- Title font (Dhanesh, 2 Jan 2027): PP Eiko Black is "not that readable and it's not looking good". Shown four options
  from the fonts he supplied (PP Editorial New, PP Migra, PP Neue Montreal), he chose PP Neue Montreal Medium "for now"
  and is open to a better option. Draft 8 sets title and headings in it; body stays PP Pangram Sans. V7 still uses Eiko.
- Share prototype (Dhanesh, 2 Jan 2027): show "how the exactly share prototype work from a entry point to a user can
  control thing", autoplay first, reader can take over. Built inside the share flow section of draft 8: seven steps on
  real screens (Home card tap, pick policies, pick people, add details, shared, manage access, the family's report),
  Pause and Replay, tap a step to take over. It replaced the three-component row.
- Motion over clutter (Dhanesh, 2 Jan 2027, applies to every case study): "whenever possible, use the motion for
  showing a screens or any component, because it will save a space and give a minimal content on the page ... not the
  showcase each and everything upfront ... I want a clean view". In draft 8, lists and rows arrive one piece at a time
  as they come into view; headings and the point of each section stay static and visible.
- Motion rule used: nothing pins or takes over the scroll; drawn frames stay drawn; the entry-point stage steps by
  itself and stops when the reader clicks; reduced motion shows everything finished.

## 26 · Portfolio design audit · 30 December 2026

Dhanesh: *"Do full case study design audit as expert designer and product lead and as founder. Still overall look and
feel of case study not looking good for 10 plus years of design experience designer. And also not looking modern ui"*
and *"create design audit report for each case study and homepage landing page, audit every page as well so its help
to make better portfolio"*. He sent his rule page with it (`CASE-STUDY-RULES.md`).

**The report** is a private Claude Doc, *Portfolio design audit*: https://claude.ai/artifact/VtLazLHiehCJXe3kvZ6YdS.
It covers 9 main pages (home, the six `home/work/` pages, Policy Portfolio V15, Share Policy V7) and 5 side pages, at
1440 wide with a phone check at 390. **No page was changed by the audit.**

**The verdict.** The pages a visitor reaches show screens and slogans; the two pages that show product thinking are
not linked from home.
- **The best work is hidden.** `home/` links only to the six `work/` pages. Policy Portfolio and Share Policy are not
  on it, and neither links to the other. `share-policy/` still serves V6.
- **The six older pages show what was made, not why:** "we" voice, numbers with no base or period, no year (screens
  show 2017 to 2021), no result section, no decision.
- **Three visual languages:** the Figma-built older pages (stock-photo backdrops, emoji, a colour per section), the
  two CoverSure pages, and the serif and mono side pages.
- **Share Policy V7 is the strongest page and the model for the rest.** Policy Portfolio V15 has the best headings
  and the most honest numbers but looks like documentation (22 text sizes, most copy 13 to 16px grey, about 85 pills).

**Scores, 1 to 5** (first screen · scan · product thinking · craft · modern · honest numbers): Share Policy V7
5·4·5·4·4·4 · Policy Portfolio V15 3·4·5·3·3·5 · Shoppers Stop 2·3·3·4·3·2 · Invesco 2·2·3·3·2·2 · Kotak 2·2·2·3·2·2 ·
ICICI 2·2·2·2·1·3 · Shapoorji 3·2·1·2·2·2 · Kingdom 2·1·1·3·3·1 · Home 2·2·1·3·2·2.

**Errors found on the live pages** (facts, not yet corrected):
- Kotak: Project Overview headed *About Invesco Mutual Fund*; 32 million on the page, 32.7 million in its title and
  on the home card.
- Kingdom: the copy says *MeWatch* 14 times (written for another client); no context, role, year or status.
- Invesco: *Unlock the Invesco Mutul Fund Insights*; an uncredited quote, *"I'm in Control of Every Step, No
  Guesswork!"*.
- Shoppers Stop: *About Shoppers Shop*; *That Evolve With user's every interaction*; *Base on seasonal trends*;
  "The Impact" lists claim conversions, revenue and retention with no number.
- ICICI: *cafeteaia*; hidden leftover layer text (*Unlock the Altin Insights*, *iPhone 12 Pro*, *Graphite*); the
  home card's *30K+ saved per vendor* is not on the page.
- Shapoorji: *Managed one UI designers*, *comprises of*.
- Home: *a design veteran Bombay*; grammar inside three card images; the *View case study* label is invisible until
  hover.
- Share Policy V7: the product screens it shows read *will loose 80L* (twice) and *share policy with other insurer?*.
- `notes/` (the fact register) is an internal file on a public address and scrolls sideways on a phone.

**The buried decision on each older page** (Claude's reading, for Dhanesh to confirm): Shoppers Stop, 65% of users
scroll only 5 to 6 times, so 16 sections were built and 8 to 10 shown per user · Invesco, the distributor starts the
transaction so the investor only pays · Kotak, 26 services on 26 websites became one dashboard · ICICI, the cafeteria
was the real product, designed across phone, vendor desktop and cafeteria TV · Shapoorji and Kingdom, none found.

**Recommended, waiting on Dhanesh** (nothing here is decided):
1. Correct the trust errors above.
2. Add both CoverSure case studies to home, first; link them to each other; promote V7 to `share-policy/`.
3. Take the version bar off the public Policy Portfolio page. **This would reverse "All version tabs stay visible"
   (§1, 13 Dec).** Until he says so, the tabs stay.
4. Sentence case for headings. **This would reverse "Headings stay in Title Case" (§25).** Until he says so, Title
   Case stays.
5. Four full case studies (Share Policy, Policy Portfolio, Shoppers Stop, Invesco), Kotak if it can show the design
   system, and ICICI, Shapoorji and Kingdom in an "Earlier work" row.
6. V7's system (one type scale, real UI on flat tints, no photos, frames, emoji or per-section colours) on every page.
7. **A conflict with his rule page, raised with him:** rule 11 names Shoppers Stop and Kotak as the quality bar. The
   audit scores both below Share Policy V7, and finds stock photos, emoji and unsupported "Impact" claims on them.
   Proposed: V7 becomes the bar; Shoppers Stop keeps its role for type, colour and card layout only.

**Needed from him before the older pages can be rebuilt:** for each, the year, his title, the team and whether it
shipped; the base and period of each number, as detail only (the source is settled, §30: client and product team);
whether the Invesco quote is real; what Kingdom was; any Shoppers Stop result; any Share Policy result after August
2025; a photo and his roles by year for an About band.

**How the audit was run,** so it can be repeated: Playwright with the installed Chrome, 1440 x 900, each page scrolled
once to trigger reveals and lazy images, then captured in 2000px slices; a 390 x 844 phone first screen; text sizes,
typefaces, radii and the heading outline read from the live DOM. Text sizes on the Figma-built pages include the UI
mock-ups' own text, so only body sizes and headings are compared across pages.

---

## 27 · Portfolio V2, from the audit · 30 December 2026

Dhanesh: *"create new version of portfolio and apply this audit report feedback and share link to preview"*. Said on
the audit (§26). His newest message beats the rule page, so the audit's recommendations were applied, **in a new
version that does not replace anything live.**

**Where things are.**
- **Preview:** `home/v2/` (https://dhanesh100.github.io/Case-study/home/v2/). The live `home/` is unchanged apart from
  one typo fix. When he approves, V2 moves to `home/` and the old page is kept at a version address.
- **Policy Portfolio without the version bar:** `index.html?case` (https://dhanesh100.github.io/Case-study/?case).
  Hides the version bar and the sound button; Back returns to `home/v2/#work`. **The plain address still shows every
  version tab**, so his 13 Dec decision (§1) stands at the review address. Each V15 stage keeps its own play/pause,
  so hiding the bar's "Pause motion" leaves a pause control on every animation.

**What V2's home page is** (one HTML file, V7's system: page `#f5f5f5`, white 32px cards, charcoal footer, one
CoverSure blue, PP Eiko / Pangram / Neue Montreal, 7 text sizes, sentence case, no stock photos, emoji or per-section
colours, every colour a token):
1. First screen: "Senior product designer · 10+ years · Bombay", the claim "I find the product problem behind the
   design request.", one line on what he designs and what CoverSure is, and the first case study's real UI.
2. **Two CoverSure case studies first, as large cards** with live text: what it is, the main idea, the result with
   base and period, the honest weak number, his role, and real UI on a flat tint.
   - Share Policy: 3.2x more people started sharing (30 Jul–4 Aug 2025 vs the weekly average before); completed
     shares 2x; completion 46% → 29%. Visual: the nominee row with V7's Place / Reason annotations. Links to
     `share-policy/v7/` (the root `share-policy/` still serves V6; promoting V7 is the other project's call).
   - Policy Portfolio: 1 in 3 Portfolio visitors went on to start buying; 4 in 5 still tapped Add Policy (last 30
     days, Dec 2026; "where each purchase started isn't recorded yet"). Visual: "Same page, three users, three next
     steps", the three shipped cards (Add your policy, CoverRisk, ₹1 Cr life cover) taken from V15's own assets.
3. **Earlier work**: Shoppers Stop, Invesco, Kotak as cards whose heading is the decision buried on each page (65% scroll
   only 5–6 times → 8–10 of 16 sections per person; distributors start the investment so the investor only pays; 26
   services on 26 websites → one dashboard), with his role from each page. Real UI crops from each page's own images.
4. **Also**: ICICI Ozone, Shapoorji Pallonji, Kingdom OTT and the Tiimo teardown as small cards (the audit's
   "Earlier work" row). Their pages stay reachable.
5. **How I work**: three habits, each pointing at the case study that shows it (start from what we already know; write
   the words, not only the screens; say what the numbers can't prove yet). Replaces "My core values".
6. **About**: role now, the clients from his pages, the mutual fund platforms from his old home, the stammer line.
7. Footer: email, LinkedIn, Dribbble, Figma; the Get in touch popover (`home/pop.js`) as on every page.

**Left off V2 on purpose:** the "Notable numbers" (19+, 64M+, 22.8M, 4 industries) and every card number without a base
(32.7M, 25%, 2x, 40,000, 680%, 5x, 30K+, 45%), the stock avatar photo, the floating cursor tags, the colour blocks.
Only "10+ years" stays. They come back when he gives a base, period and source. **Settled 2 Jan 2027: the card numbers
are real and may be used, see §30.**

**Policy Portfolio V15, changed for every address:** the first screen now says what CoverSure is, his role and the
strongest number ("1 in 3 Portfolio visitors went on to start buying insurance. Portfolio had no path to buying
before. Last 30 days, December 2026."), in place of "Unlock the Policy Portfolio insights" (audit row 3).

**Trust errors corrected on the live pages** (audit fix step 1; text only):
- Kotak: "About Invesco Mutual Fund" → "About Kotak Mahindra Bank". **32 million vs 32.7 million is not changed:**
  which is right is his answer (still open after §30: both are on live pages).
- Kingdom: "MeWatch"/"Mewatch" → "Kingdom", 14 times.
- Invesco: "Mutul" → "Mutual"; the uncredited quote is now stated as the goal ("The Goal for Distributors: In Control
  of Every Step, With No Guesswork", no quotation marks, no "I'm"); "Distributors feel empowered… making every
  action." → "The aim: distributors who feel empowered, efficient and in control, with less friction in every action."
  If a distributor really said the quote, it can go back with a credit.
- Shoppers Stop: "About Shoppers Shop" → "Stop"; "system That Evolve With user's every interaction" → "system that
  evolves with every interaction"; "Base on" → "Based on"; "for Explore Sections" → "to Explore Sections"; the title
  now "…That Transformed the Shopping Experience"; the five "The Impact" labels → "Intended Effect" (they list
  outcomes with no number). The phone layout's images still carry "THE IMPACT", "Base on" and "for Explore".
- ICICI: "cafeteaia" → "cafeteria"; the hidden leftover layers ("Altin", "iPhone 12 Pro", "Graphite") emptied.
- Shapoorji: "Managed one UI designers" → "designer"; "comprises of" → "comprises"; "Uncover My Role" → "My Role".
- Old home: "a design veteran Bombay" → "from Bombay". The grammar inside three card images is not fixable in text;
  V2 does not use those images.
- **These pages are built from Figma by `tools/build-case.py`. A rebuild would undo the fixes**: re-apply them, or
  fix the Figma text first.

**Not done in this pass, still waiting:**
- Policy Portfolio in V7's look (audit step 4): type scale, rest states, emoji labels, the engine as the dominant
  block. Only the first screen and the version bar were done.
- Rebuilding Shoppers Stop and Invesco in the same system (step 5): needs year, title, team, results and number
  sources from him (§26).
- Shoppers Stop emoji, Kotak's citations and "See How We Transformed" headings: wait for those rebuilds.
- `notes/` (internal notes on a public address) and the older Share Policy versions: his call.
- Tablet, phone and dark mode: after he approves desktop. V2 already has no sideways scroll at 390.

**Dhanesh on V2 (31 Dec 2026):** *"share the version 1 of homepage landing page of portfolio, because latest one is
not that good so thats why i wanted to review and add some components from previous homepage"*. So V2 is not
approved as it stands. V1 stays at `home/` (https://dhanesh100.github.io/Case-study/home/), live and unchanged apart
from the "from Bombay" fix and the Share Policy bento card the other project added first in its work grid (§25).
V1's parts, top to bottom: the "Crafting User-Driven Solutions" hero with the floating Research / Strategy / Design /
System tags and the avatar photos; the yellow "Notable numbers" band (19+, 64M+, 22.8M, 10+, 4) with the stammer fun
fact; "See How I Turn Challenges into Solutions" with seven bento cards (Share Policy live card, Kotak, Shoppers Stop,
Invesco, Kingdom, Shapoorji, ICICI) and the hover "View case study"; "My core values as designer" colour blocks with
app-store review cards; the "Hey! Let's Work Together" footer. **Open:** which of these he wants carried into V2.
Numbers without a base (Notable numbers, card figures) still need a base, period and source before they go back on
(§13 of the rule page).

---

## 28 · Home: the walker, and page and scroll transitions · 2 January 2027

**About Dhanesh (durable):** *"i like to walk a lot, i do solo trip so can walk anywhere and everywhere in my trip. i
can walk 15km easily everyday on my trip."* He asked for a character that walks with every scroll on the home page,
to make it personal.

**The walker** (`tools/walker/`: `walker.css`, `walker.js`, `walker.py` writes three marked blocks into
`home/index.html`; run it again after any rebuild of the home page):
- A pictogram of him, with a yellow cap and backpack (the home page's `--sun`), at the bottom of the screen. Inline
  SVG, no image.
- Where he stands = how far down the page you are. His steps come from how far he moves, so his feet don't slide.
  Stop scrolling and he stands still; scroll up and he turns round.
- His tag, in the same style as the hero's cursor tags, in ink: at the top *"I walk 15 km a day on solo trips"*, then
  *"4.2 of 15 km"*, and at the footer *"15 km, an easy day on my trips"*.
- The body has 112px of room under the footer (84px on phones), so at the end he never stands on the last line.
- Reduced motion: he stands; only his place along the way changes. It isn't clickable, and screen readers skip it.
- Only on `home/` (V1, live). Not on `home/v2/` or the case studies.

**Page and scroll transitions, a preview on three pages** (he said "ok" to a preview before it goes to every page):
- **Pages:** `tools/motion/motion.py` writes one marked block into `home/`, `share-policy/v7/` and the Policy
  Portfolio page (`index.html`). Native cross-document view transitions, CSS only, no library.
  - The old page fades out in 160 ms while the new one rises 12px into place (≤ 0.4 s). The header holds still and
    only its contents cross-fade.
  - Home ↔ Share Policy: the card's blue tile grows into the Share Policy hero, and Back shrinks the hero into the
    tile again (0.46 s).
  - The loader (add-ux.py) shows on the first page of a visit only.
  - Same-site links are fetched on hover (speculation rules).
  - Reduced motion: a 150 ms crossfade only. Firefox loads pages as before.
  - The six `home/work/` pages keep the old crossfade and loader **until he approves**; then add them to `PAGES` in
    `motion.py`. `add-ux.py` now replaces its head block in place, so re-running it keeps motion's block last.
- **Scroll, on V15:** parts arrive as they come into view, in reading order (label and heading, then each line),
  60 ms apart, each done in 0.5 s (was whole blocks, 0.8 s, 28px). The pastel stages open from their edges as you
  scroll to them, tied to the scroll (CSS scroll-driven animation; browsers without it just show them). A jump (a
  header link, End, a fast fling) shows everything above at once, so nothing stays hidden. Reduced motion and Pause
  motion: no reveal, no opening. The header's section marker already slid between names, so it was not changed.
- **Checked** in Chrome, at 1440 and 390, with and without reduced motion: the view transition runs both ways, the
  loader shows only on the first page, the stages end unclipped, and nothing is hidden after walking the page.

---

## 29 · Home V3, the walk · 2 January 2027

Dhanesh: *"version of a home page where we can use a horizontal scroll for each section … It will go with that
walking thing … add few stones and that person jump on that, or a station or a bridge … or that person can walk
inside those bentos … person and the design be a part of the one group … a story as well as a project presentation
… If you have a better solution, so please go for it … impactful and stunning landing page."*

**Where:** `home/v3/` (https://dhanesh100.github.io/Case-study/home/v3/), a preview, `noindex`. `home/` (V1) and
`home/v2/` are unchanged.

**The idea: one day's walk of 15 km, past every case study.** Vertical scrolling walks you sideways (a sticky view
and a transform, so the scrollbar, keys and trackpad stay native; a sideways swipe and ← → also move). The camera
follows the walker. In order:
1. **Start:** V1's "Crafting User-Driven Solutions" with its cursor tags, one line on who he is, and *"On my solo
   trips I walk 15 km a day. This page is one of those walks: scroll, and we'll pass my work on the way."* The
   walker stands at the Start post.
2. **Today's route:** a trail-map card listing all nine stops with their distance; each row jumps there. The two
   CoverSure rows carry their results. This is what a 60-second scanner reads instead of the whole walk.
3. **Stepping stones** over a stream: he hops stone to stone, and each stone dips and ripples as he lands.
4. **CoverSure:** a trail sign with the distance, then Share Policy (blue, 3.2x) and Policy Portfolio (1 in 3) as
   big cards. **The path runs through each card's floor, so he walks inside the bento**; the card he is in lifts.
5. **A bridge** into earlier work; three birds on its rail fly off as he comes near.
6. **Earlier work:** Shoppers Stop, Invesco, Kotak as cards; ICICI, Shapoorji, Kingdom and Tiimo on a noticeboard on
   two posts, above the path.
7. **How I work, up a hill:** the three habits from V2 as trail signs on posts, 01 at the foot, 02 at the top.
8. **About:** V2's text, plus "15 km a day" and the stammer fun fact.
9. **Contact at 15 km:** V1's "Hey! Let's Work Together" and links. The light warms, the sun sets to the right of
   the words, and he sits on the bench by the 15 km flag.
- Throughout: km marks on the ground every kilometre, far hills moving at a quarter speed, a header with the six
  chapters (the current one marked) and a progress line.
- His tag counts "4.2 of 15 km"; at the bench it reads "15 km. An easy day on my trips."

**Honesty.** No figure without a base (V1's Notable numbers and the figures baked into V1's card images are left
off, §27). Card visuals are V2's real UI crops; card headings are V2's (the audit's reading of each page, §26, still
for him to confirm). "15 km a day" and the solo trips are his own words.

**Motion rules kept.** Nothing moves on its own; stop scrolling and he stops. Reduced motion: no smoothing, steps,
hops, birds or parallax, and everything is shown; he still stands where you are. Share Policy's card grows into the
Share Policy hero (`tools/motion/motion.py`, V3 added to `PAGES`).

**Checked** in Chrome at 1440×900, 1280×760 and 390×844, with and without reduced motion: no script errors, no
duplicate ids, every in-page link resolves, the route links land, keyboard focus brings an off-screen link into view,
and the private work email is not in the page.

**Open for him:** whether V3 becomes `home/`; the card headings (the audit's readings); phone polish after desktop is
final.

## 30 · Painted walk: options board · 2 January 2027

**Everything about the walking man is kept in [`walking-man/`](walking-man/README.md)** (Dhanesh asked for a separate
folder, 2 Jan 2027, *"so when we move to any other place we know what exactly we discussed and created"*): the status page,
the whole discussion in his words, every idea with its state, and pictures. Read it before any work on the walker, V3 or the
painted walk, and add each new discussion about it there in the same turn.

**Where:** `home/v3/ideas/` (https://dhanesh100.github.io/Case-study/home/v3/ideas/), `noindex`. It is a board of
working options for him to choose from. **`home/v3/` is unchanged until he picks.** Sources: `tools/painted-walk/`
(the page is generated; edit there).

**The bento card numbers are real (Dhanesh, 2 Jan 2027).** *"those all number I added on that bento card are the real.
I collected those from a client as well as our product team, so those numbers are actual numbers, those are not fake
numbers."* This replaces every "no source" or "no base" note about the home cards in §26, §27 and §29. Use the cards as
they are and do not question the numbers again. Only the Kotak mismatch is open (32 million on the page, 32.7 on the card).

**About him, for the story:**
- Started as a graphic designer and painter, and illustrates. He wants the walk to look like a watercolour or
  brush-stroke painting for that reason.
- Likes walking anywhere on solo trips, 15 km a day with ease. City walk: office to Ghatkopar station. Runs staircases.
- Been to: Matheran, Alibag, Goa, Dudhsagar falls and a big waterfall near Mumbai, the south (tea hills, boat rides,
  Rameshwaram, Madurai, Pondicherry), Srinagar, Jaipur, Udaipur, Delhi, Rishikesh, Mathura for Holi, and a snow trek he
  called "Brahmadal" (probably Brahmatal; confirm).
- Clothes: printed shirts, T-shirts, shorts, lungis in the south, thermals in the snow. Eats local street food on food
  trips with friends.

**What he asked for:** sunrise to sunset; sun, rain with an umbrella, snow; run when the scroll is fast; when it stops
he drinks water, checks a map, takes a photo or talks to someone; clothes change by place, and at Shoppers Stop he buys
new ones; things on the path arrive one by one at their own speed, some drawn as an outline and then filled. The walker
and the cards are one thing. *"I don't want that the whole theme disturb the portfolio thing."*

**His later ideas, and the answer on the board:**
| Idea | Answer |
|---|---|
| Use the V1 bento cards | Yes. They stay as they are, in full colour, with the painting quieter behind them |
| A card opens as a door he walks through | Yes. One tile opens, like its own place: shop doors, shutter, vault |
| The index as a map | Yes. One painted trail map, used as the index, in his hand on the way, and between case studies |
| His trip photos pinned up | Yes, one per place: he takes the photo and the print drops in. Not in every stop |
| The story goes on inside a case study | Yes, lightly: he walks beside the content, never over it |

**Claude's picks, not decided:** door A, map A, inside B, photos A, style A (watercolour), route B, ending A.

**Node board (2 Jan 2027, `walking-man/node-board/`).** He asked for everything he had shared about the walker on one "node
board", with new gestures, things he says, situations, and referenced ideas to make it more stunning. New asks from him: the
walker **takes a selfie** and **says something**. The board keeps his ideas (yellow) apart from Claude's (white); every card
has a number he can keep. Claude's three picks to lift it: the ending is the visitor's own sketchbook, the trip leaves marks
on him, and he does more the longer the scroll stops. Spoken lines are drafts. Still nothing is built into `home/v3/`.

**Rules for this work:**
- **Magnific is used only after he says yes, each time.** *"without asking me, don't use magnific MCP here."* Nothing
  on the board used it or any other AI image tool; our own code paints it.
- Options first, as visuals, then he chooses, then it is built.

**Character and scenes (2 Jan 2027).** He shared a painted film as the look to reach (notes in `walking-man/STYLE.md`):
visible gouache strokes, one warm sun with rim light, coloured shadows, three depth planes, dense detail only where the eye
goes. Order: the character from all angles first, then scenes and backgrounds. **No Magnific for this work**: *"magnific use
too much of credit and it's a pretty expensive membership"*. Our paint code cannot reach that look; he was asked to choose
Figma AI (and which plan), code only, or painting it himself. **He chose (2 Jan): he generates the character himself in
another AI tool from our prompts (`walking-man/character/PROMPTS.md`) and sends it back to be enhanced.** The film frames he
uses as style references stay out of this public repo.

**Needed from him:** his picks; which tea hills; where the boat rides were; the trek's and the waterfall's names; the
dishes he likes; a full-length photo or sketch for the walker; one or two wide photos per place, without other people's
faces; which node-board cards to keep; one real story per trip; two or three things he often says, for the walker's lines.

## 31 · Interactive walk: a test · 2 January 2027

- New test page at `home/v3/play/`, `noindex`: scroll moves the walking man, tapping him asks where to go, and tapping the
  Shoppers Stop card takes him inside. Built in code, not video, because everything depends on what the visitor does.
- V3, the options board and the live home page are unchanged. Dhanesh has not chosen the final options. Sources:
  `tools/interactive-walk/`.

---

## 32 · Line walk: one more version to review · 2 January 2027

- New page at `home/v3/line/`, `noindex`. Same walk, places, cards and numbers as the painted board (§30), in an illustrated
  ink-line style he asked for with eleven references. Sources: `tools/line-walk/`. V3, the board and the live home page are
  unchanged.
- What he wants from the references, corrected by him later that day: one **bold unbroken line**, flat colour, full detailed
  streets, and everyone drawn as well as the walker. **Black hair, no cap**; a beanie only in the snow.
- **Backgrounds are flat colour with no border** (his words: "You can just use a flat tone"). Ink lines are only for people, animals and
  things in his way, and each figure has **one outline**, never lines over lines.
- **Every project has its bento banner on the walk**, eight in all, and each must be easy to tell from the city behind it. They fold,
  turn or spin open once as he gets near.
- **The visitor can change him:** clothes, what he carries, a skateboard, and a lift on request. "Clothes and lifts", bottom right.
- **A Dance switch works with every song.** He dances like an ordinary person, not a performer, and the people around him join in, on
  the beat of the track.
- **The story must stay:** a pencil sketch that fills with colour once at the start (then always full colour), sunrise to night, he uses the cards, he walks through
  Shoppers Stop, and a map of the whole walk.
- Three lines on the page were drafted from his messages and are not confirmed: lungi in the south, printed shirt and lassi in
  Jaipur, thermals on winter treks.
- The references are other artists' work. Describe them, don't save them in this public repo, and don't copy their characters.
- It is drawn in code. No Magnific, no AI images.
- It adds option **E** to the style choice in `walking-man/README.md`. He has not chosen yet.
- **Lifts, people, sound (same day).** On a long fast scroll someone gives him a lift, by place: bike, auto, scooty, cycle. None on
  the snow trek. When the scroll slows he is dropped there. He also jumps things, drinks water when he stops, plays with cats, and
  changes the music.
- **Sound is off until the visitor turns it on.** Places, steps and vehicles are real public-domain recordings
  (BigSoundBank), never musical cues. Music is five CC BY 4.0 tracks by
  Kevin MacLeod; the credit on the page must stay. Never add a film song without a licence. See `tools/line-walk/SOUNDS.md`.
- He wants Hindi, Bollywood, Marathi and English music. Marathi is still missing.

---

## 33 · Painted walk: the page · 2 January 2027

- A full painted version of the walking home page now lives in this project, moved here because Dhanesh wants **everything about
  his portfolio in this one project**. Six places (Mumbai, tea hills, Pamban Bridge, Jaipur, snow trek, Marine Drive), clothes
  that change with the place, obstacles he jumps, sounds and music.
- **It is on Dhanesh's Mac only, not published.** Page: `home/v3/walk/`. Paintings and tools: `tools/painted-man/`. Discussion,
  prompts and references: `walking-man/painted/`. All three are in `.git/info/exclude`. **Never force-add them.** Publish the page
  only after he says yes, and never publish `walking-man/painted/`.
- Read `tools/painted-man/README.md` before changing it. Dhanesh supplies every picture; Claude writes the prompts, checks and builds.
- **His bento cards stand along the walk (2 Jan 2027)** as painted boards, each a link to its case study. Order: Share Policy and
  Policy Portfolio in Mumbai, ICICI in the tea hills, Invesco and Kotak at Pamban, Shoppers Stop in Jaipur, Kingdom in the snow,
  Shapoorji at Marine Drive. Policy Portfolio's bento card is new, made from words and screens already on `home/v3`; he has not
  approved it yet. The live home page is unchanged.
