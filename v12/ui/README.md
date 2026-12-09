# BRRRAWL button kit
Reference: `ui/ui-play-button.png`. Every file is `@1x/@2x/@3x` (N px per pt, pt = CSS px). Index: `buttons.json`.

## Files
- Bodies (no label, 9-slice): `btn-{primary,secondary-ice,secondary-snow,red,blue}-{normal,pressed,disabled}-body@Nx.png` (132x86 pt)
- Chip: `btn-chip-snow-{state}-body@Nx.png` (88x50 pt), `btn-chip-best-sample-normal@Nx.png`, `icon-star@Nx.png`, `icon-flag@Nx.png`
- Baked labels: `btn-baked-{play,how-to-play,play-again,next-level,menu,resume}-{state}@Nx.png` (168/204/240 pt wide x 86)
- Icon buttons: `btn-icon-{sound-on,sound-off,back,pause,close}-{state}@Nx.png` (60x71 pt canvas, 48 pt disc, hit 48 pt)
- Pads: `btn-pad-{duck,pack}-body-{state}@Nx.png`, `btn-baked-{pack,duck}-{state}@Nx.png`, `btn-baked-duck-active@Nx.png` (91x102 pt canvas, 64 pt disc, centre 45.5,51.5)
- `text-recipe.css`, `text-recipe.js`, `fonts/Fredoka-Variable.ttf`

## 9-slice insets (pt; multiply by N for px)
| | L | R | T | B | middle tile | valid widths |
|-|-|-|-|-|-|-|
| md body 132x86 | 48 | 48 | 42 | 42 | 36 | 132+36n |
| chip 88x50 | 32 | 32 | 25 | 25 | 24 | 88+24n |
Drips live in the corner slices; the middle is exactly one cap period, so tile it (`border-image-repeat: round` or the `drawBody` helper). Do not stretch vertically.
CSS: `border-image: url(btn-primary-normal-body@2x.png) 84 96 fill / 42px 48px round;`
Note: a `url()` inside a CSS custom property resolves against the stylesheet that uses it, so keep variant rules in the same folder/stylesheet or use absolute URLs.

## Labels
Baked files are for convenience. For anything else draw live text: `text-recipe.css` / `text-recipe.js`.
Bubble: `font:700 24px Fredoka; letter-spacing:.02em; color:#fff; -webkit-text-stroke:.3em #0A1A3C; paint-order:stroke fill; text-shadow:0 .09em 0 rgba(10,26,60,.35)`.
Dark (snow bodies): ink fill, `text-shadow:0 .07em 0 rgba(255,255,255,.9)`. Disabled: fill #F7F9FC, stroke/ink #55668F.
Label centre is 52 pt from the top of the md body (54 when pressed), horizontally centred.
Tested in headless Chrome (`qa/recipe-test.html`, CSS and canvas versions match). Not tested in Safari/Firefox.
