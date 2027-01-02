# Assets: sharp UI from Figma

Read before touching screens, lifted pieces or images.

**Why.** Dhanesh, 29 Dec, on the stage: "its not looking good ... see how they use elements and make it UI stunning. also avoid those extra rounded corners. for images use can use claude or figma". The cause was 1x crops with added rounding.

## Method
- Export with the Figma connector's `download_assets` at `defaultScale: 3`. Save at 2x under the same file name and framing, so every use of that image gets sharper.
- `get_screenshot` is 1x only. Do not use it for anything shown on the page.
- Exports arrive on white. Cut each shape by flood fill from the corners.
- Small nodes are cheap to export; whole screens return very long lists. Children of nested instances (ids starting with `I`) cannot be exported, so crop them from the 3x screen.
- Each lifted piece is its own image in its true shape (`../../v7/img/el_*.webp`), placed over the spot it comes from. No slots, no added radii, no cut-off text.

## Real illustrations
The Share Policy Figma file holds the product's own illustrations as source images (nodes `554:70005` and `1250:10727`): family under an umbrella, locked folder, shield with tick, medical clipboard, no sign, cash, stopwatch, bolt, 3D avatars. Use these before generating anything. Why it matters uses three of them (`why_*.webp`).

## Known weak spots
- Portfolio cards has only a small 1x crop. The full Portfolio screen is not in the Figma section. Asked him for it.
- The home card in the design reads "loose 80L". Not retouched; asked whether it is live.
- No real person or lifestyle photo exists for Share Policy. The photo source is his open choice; do not use Magnific without asking.
