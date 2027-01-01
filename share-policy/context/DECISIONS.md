# Decisions: settled, dropped, open

Last updated 1 Jan 2027. Dates are when Dhanesh said it. His exact words are in [`FEEDBACK.md`](FEEDBACK.md).

## The case study in one form

- **Product and feature:** Share Policy in the CoverSure insurance app. A policyholder sends their policies to family, who get a report that refreshes every 3 months.
- **Who uses it:** policyholders who open the app rarely, to manage insurance, pay a premium or buy. Not to explore.
- **The problem:** the feature existed, but people did not reach it and had no reason to care. Source: Dhanesh's observation (22 Dec). How he measured "rarely" is not recorded.
- **The main idea:** instead of waiting for users to find Share Policy, bring it to them at the right place and moment, with a reason written from their own policy.
- **Supporting work:** an easier share flow, trust (a sample report before sharing, access control after).
- **Role:** Senior Product Designer: strategy, UX, UI, copy. Collaborators not yet named.
- **Status:** launched 30 July 2025.
- **Numbers** (his review of 19 Aug 2025; new design 30 Jul to 4 Aug vs an estimated weekly average before): people starting a share about **3.2x**, completed shares **2x**, completion rate about **46% to 29%**. His own reading: too early to read real behaviour.
- **Must not be claimed or shown:** absolute counts; any outcome per entry point (no data); alarmist or outcome-promising copy; new nudge copy as shipped (label it "New in this set").

## Settled

| Date | Decision | Why |
|---|---|---|
| 13 Dec | No banners, no push pop-ups. Seven entry points inside journeys users already take | He wants sharing to unfold as part of what the user is doing, not be forced |
| 13 Dec | 4 contextual entry points (policy detail beside the nominee, rotating home cards, purchase success for group policies, the Shared tab's first-visit page) + 3 always there (Explore, Share at top right of a policy, the portfolio card) | Each is placed from the user's situation on that screen |
| 14 Dec | Push every update to this repo | Standing rule |
| 14 Dec | Numbers as ratios only | Internal counts stay private |
| 15 Dec | A different nudge per policy type, naming who to share with | The message must fit the situation and the nearest person |
| 15 Dec | Look and finish must match his Kotak and Shoppers Stop case studies | V3 felt unpolished |
| 17 Dec | Entry points and personalised messages are the subject. The share flow is secondary | His objective for the case study |
| 17 Dec | Title: "Right Place. Right Moment. Right Reason to Share." | From the review report he sent |
| 21 Dec | Shoppers Stop is the style reference. No dull or gaudy colours | |
| 21 to 23 Dec | Key sentences static. Diagrams as numbered steps left to right. Plain bold, no capsules. One line per card. Plain label and literal heading on every section | Each came from a part he found hard to scan |
| 22 Dec | Entry points must look like the main part, not secondary | His reasoning: the flow needed work, but the work had to start where users already are |
| 25 Dec | One review link that never changes: `share-policy/v7/` | He checks every update in the browser |
| 25 Dec | Three layers: scan, a little more upfront, depth behind a Know more named after its topic. Motion or a prototype instead of screen after screen | Founders and product leads scan; one case study should open the door to the next |
| 29 Dec | Entry points play one after another in one stage | Less load, less clutter |
| 29 Dec | No dark overlays, device frames, glows, thick outlines or added round corners on UI. Pieces sharp, in their own shape | The first stage looked "7 to 8 years old" |
| 29 Dec | First screen: one short line per point | "too much text to read on hero section" |
| 29 Dec | Flow is an autoplay prototype with a visible tap | Fades did not feel like a tap and a next screen |
| 29 Dec | Why it matters uses people or objects, not screens | It is about why sharing matters, not about the UI |
| 29 Dec | One blue, a white page, pale blue behind UI. No navy, no charcoal, no pastel per section | Too many colours; dark blue "not looking good" |
| 29 Dec | Do not use Magnific without asking first | His instruction |
| 30 Dec | Present him as a product thinker, not only a designer: goal, how he knew, what he chose and left out, next step, all at reading size | His positioning for a senior product designer role |
| 30 Dec | First screen gets one line on what Share Policy is and what he did | Chosen on a card; reverses part of 29 Dec |
| 30 Dec | Push and pull include this context folder | Standing rule |
| 30 Dec | A new version built from the combined audit, at the same review link. The earlier page is kept at `share-policy/v7-before-audit/` | "create new version and apply these feedback that make case study impactfull" |

| 30 Dec | Direction A, the scroll film, for the whole case study | "Go with a", after two working directions were shown side by side |
| 30 Dec | A homepage card for Share Policy, in the same shape as the other bento cards, with motion in one or two relevant screens | His ask |

**In that version (30 Dec), awaiting his review:**
- First screen line: "Share Policy lets people send their insurance to family. I designed where it shows up, what it says and the share flow." No job title there.
- The short version is four open columns.
- The problem is two equal statements, For the family and For CoverSure. The 3D figures are removed.
- The entry-point screen lands flat, not tilted.
- A new closing chapter, "Next steps, proposed": Find, Compare, Test. The wording is Claude's, for his check.
- Headings in sentence case. The title and the shared portfolio header and footer are unchanged.

**Direction A and the homepage card (30 Dec), awaiting his review:**
- Direction A: a bold blue first screen, then the reader's own scroll plays through each entry point. It has all six Know more panels and the shared header (Back, section links, Resume, Get In Touch).
- Homepage card: two tiles move on one timeline, never both at once. Names never swap, only a marker moves. Pause sits on the stage, outside the link. Reduced motion shows the still card.
- The card's sheet is labelled "Then a short flow, already filled in", not "one tap", because only two of the four entry points open that sheet in one tap.

## Proposed structure (1 Jan 2027), waiting for his agreement

He asked to settle the structure before any interface work. The proposal is in [`../STRUCTURE.md`](../STRUCTURE.md). Nine sections:

1. First screen
2. Why it matters
3. The problem: "Why people didn't share", as three pairs
4. The key decision: chosen, rejected, why
5. Right place and moment
6. Right reason
7. The share flow
8. Results and what comes next, merged
9. Role and ending

Know more panels go from six to seven. Kept: no job title on the first screen (his 29 Dec comment).

## Tried and dropped (do not bring back)

- **V1 to V3 structure** borrowed from the Portfolio case study's V-series: read as unpolished.
- **Abstract funnel for the problem** and the **2x2 chip diagram**: nobody could tell what they showed at a glance.
- **Looping word swap inside a sentence:** it "blinks".
- **Capsules and pills** around words.
- **A different pastel background per section** (25 Dec): "not looking subtal", too many colours.
- **Navy gradient, then flat charcoal** backgrounds.
- **Four phones side by side** for the entry points.
- **Black device frames, a dark veil over the screen, glowing rings.**
- **3D clay figures,** over UI and in the problem tiles.
- **A tilted entry-point screen:** it made the proof look soft.
- **Title Case headings.**
- **A white card around every section:** read as a template.
- **"What This Shows" section** and footer links to V1 to V6.
- **Direction B, the hands-on deck** of seven draggable cards: kept at `share-policy/v7-direction-b/` as a record only.
- **Fixing the look one comment at a time.** After three "still not good" notes in one day, one art direction for the whole page worked.

## Open with Dhanesh


1. **The goal number:** which number was this meant to move?
2. **How he knew** people open CoverSure rarely.
3. ~~Why banners and push were left out.~~ Answered in his first brief, 13 Dec: "dont want to force user to share policy with banners and push popover, i want that user explore or unfold this feature organicly and part of there other interaction journey. so its feel natural."
4. **Who he worked with.**
5. **Any result later than 4 Aug 2025,** and impressions or clicks per entry point.
6. **Where Share Policy lived before** the redesign (asked 17, 21 and 29 Dec).
7. **"loose 80L"** on the home card in the design: is that the live copy? Not retouched.
8. **Which nominee warning shipped.** Figma now reads "₹14 lakhs of future protection becomes useless if nominees can't access the policy."
9. **The person photo for the first screen:** source not chosen. Figma AI gives illustrations, and Figma Weave needs a paid plan (tried 30 Dec with his approval, nothing spent). His Pinterest board needs a sign-in; three or four pins as screenshots would do.
10. **Which blue:** pale, bright or steel. Bright is applied.
11. **The six questions beside the flow steps** and the new nudge lines are Claude's wording, awaiting his check.
12. **A full Portfolio screen** for the "portfolio card" entry point. Only a small crop exists.
13. **The wording of "Next steps, proposed"** (Find, Compare, Test) is Claude's, awaiting his check.
14. Were all seven entry points live from 30 July? What counts as one completed share?
