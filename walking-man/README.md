# The walking man

A small figure of Dhanesh who walks through his portfolio as you scroll. He walks about 15 km a day on solo trips, so the
home page becomes one of those walks, and the case studies are the places he passes.

**Status, 2 January 2027:** the options are ready and waiting for Dhanesh to choose. The final painted home page is not
built yet.

![Eight moments from the painted walk, from sunrise in Ghatkopar to sunset on Marine Drive](screens/03-painted-walk.webp)

## What is in this folder

| File | What it holds |
|---|---|
| [`DISCUSSION.md`](DISCUSSION.md) | The whole conversation in order: Dhanesh's exact words, and what was answered or made each time |
| [`IDEAS.md`](IDEAS.md) | Every idea, whose it was, and how far it has got |
| [`node-board/`](node-board/) | One board of everything he does: moving, stopping, speaking, clothes, places, situations, and ten ways to lift it. His ideas in yellow, Claude's in white. Rebuild with `python3 node-board/build.py` after editing `board.html` or `board.js` |
| [`STYLE.md`](STYLE.md) | The hand-painted look he wants, from the film he shared: strokes, light, shadow, depth, detail |
| [`screens/`](screens/) | 26 pictures of everything made so far |

## What has been made

| | See it | Files |
|---|---|---|
| **1. The walker** on the live home page | [Open](https://dhanesh100.github.io/Case-study/home/) · [picture](screens/01-walker.webp) | [`tools/walker/`](../tools/walker/), written into `home/index.html` |
| **2. Home V3**, the whole page as one sideways walk. A preview | [Open](https://dhanesh100.github.io/Case-study/home/v3/) · [picture](screens/02-v3-walk.webp) | [`home/v3/index.html`](../home/v3/index.html) |
| **3. The options board**, with the painted walk and every choice | [Open](https://dhanesh100.github.io/Case-study/home/v3/ideas/) · [picture](screens/03-painted-walk.webp) | [`home/v3/ideas/`](../home/v3/ideas/), made from [`tools/painted-walk/`](../tools/painted-walk/) |
| **4. The interactive test**: scroll, stop, turn back, tap him, go inside. A test, not the home page | [Open](https://dhanesh100.github.io/Case-study/home/v3/play/) | [`tools/interactive-walk/`](../tools/interactive-walk/) |
| **5. The line version**: the same walk in an illustrated ink-line style, for review | [Open](https://dhanesh100.github.io/Case-study/home/v3/line/) · [all eight banners](screens/21-line-eight-banners.webp) · [banners opening](screens/22-line-banner-twists.webp) · [visitor choices](screens/23-line-visitor-options.webp) · [dancing](screens/24-line-dancing.webp) · [dance moves](screens/25-line-dance-moves.webp) · [character](screens/19-line-character-redrawn.webp) · [map](screens/20-line-map.webp) | [`home/v3/line/`](../home/v3/line/), made from [`tools/line-walk/`](../tools/line-walk/) |
| **6. The painted page**: six places in full paintings. Not published yet | On Dhanesh's Mac only | `home/v3/walk/`, `tools/painted-man/`, `walking-man/painted/` |

Open the board on a laptop. On a phone the walk is cropped, and the phone version comes after the choices.

## Decided by Dhanesh

- He is part of the design and the story, not a decoration on top. The character and the cards are one thing.
- Options come first, as pictures. Then he chooses, and only then is it built.
- The theme must not disturb the portfolio. The work comes first.
- It should look painted, because he started as a graphic designer and painter.
- The bento cards from the first home page are the ones he likes, and their numbers are real. They came from the client
  and the product team.
- Magnific is used only after he says yes, each time. It has not been used. For the character and scenes it is ruled out: too expensive (2 Jan 2027).
- Order of work: the character from all angles first, then scenes and backgrounds, in the look described in [`STYLE.md`](STYLE.md).

## Waiting for Dhanesh to choose

Claude's picks are below. To answer, send this line back and change any letter:

> Bento cards, door A, map A, inside B, photos A, style E, route B, ending A

| Choice | The options | Claude's pick |
|---|---|---|
| Cards | The bento cards, or V3's plain cards | Bento cards |
| [Door](screens/06-doors.webp) | A one tile opens like its own place · B the whole card swings open · C he paints it open · D he takes the local train | A |
| [Map](screens/07-map.webp) | A painted trail map · B maps app · C train line · D map in his hand | A, used three times |
| [Inside a case study](screens/08-inside-shoppers-stop.webp) | A the story stops at the door · B he walks beside the content · C the whole page is the place | B |
| [Trip photos](screens/14-trip-photos.webp) | A he takes the photo and the print drops in · B pinned to the map · C the painting turns into the photo | A |
| [Painting style](screens/09-painting-styles.webp) | A watercolour · B brush strokes · C ink and wash · D cut paper · E [the line version](screens/21-line-eight-banners.webp) | E, changed from A after the line version was built |
| Route | A one Bombay day · B six places · C everywhere | B |
| Ending | A Marine Drive · B a shikara on Dal Lake | A |

Also open from before: should V3 replace the live home page, and are its card headings correct?

## Needed from Dhanesh

1. Who paints the scenes: him by hand, or the code?
2. A full-length photo or a quick sketch of him. His hair, skin and build are guesses now.
3. One wide photo for each place, without other people's faces. Location data gets removed before anything is published.
4. Which tea hills he visited, and where in South India the boat rides were.
5. The name of the big waterfall near Mumbai, and whether "Brahmadal" is the Brahmatal trek.
6. The local dishes he remembers, and where he ate them.
7. For Kotak, 32 million (on the page) or 32.7 million (on the card)?
8. Any more painting styles he wants to try.
9. Music: a licensed Marathi track, or his choice of tracks. Film songs need a licence from the label.
10. Which cards on the [node board](node-board/) to keep, and the eight questions at its end (his real trip stories, and how he talks).

## To carry on from another computer or a new chat

1. Get the project: `git clone https://github.com/Dhanesh100/Case-study`
2. Read this page, then [`DISCUSSION.md`](DISCUSSION.md) and [`IDEAS.md`](IDEAS.md). The rules for the whole project are in
   [`CONTEXT.md`](../CONTEXT.md) and [`CASE-STUDY-RULES.md`](../CASE-STUDY-RULES.md).
3. Get the choices from Dhanesh. Don't change `home/v3/index.html` before that.
4. Don't edit the board page by hand. [`tools/painted-walk/README.md`](../tools/painted-walk/README.md) explains how to
   change it and rebuild it.
5. After every new discussion about the walking man, add it to `DISCUSSION.md` and update `IDEAS.md` and this page.

**What to build first after he chooses:** the real painted home page on a laptop, then the door and the map, then one case
study with the story inside it (Shoppers Stop), then phones.
