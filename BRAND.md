# Dekker Homes brand guide

A short reference for the logo, colours and type. The tokens live in
[app/globals.css](app/globals.css) and the logo files live in
[public/brand/](public/brand/). Open `public/brand/index.html` to see every logo variation.

## Who Nathan is

Second-generation carpenter based in Wiarton. Reliable, kind, trustworthy, and proud of his work.
Creative, with an artist's eye, and resourceful: there's very little he can't do. He takes on
everything from renovations worth several hundred thousand dollars to small repairs. He has a
great reputation locally. Fairly traditional and not flashy.

## Feel

**Simple and trustworthy.** The site should do its job: show who Nathan is, what he does, his work,
and how to reach him. It shouldn't try to impress or look like it's trying too hard.

- Plain section titles ("Services", "Recent work", "Get in touch"). No small labels above headings.
- Restrained styling: logo colours, clean type, real photos. No decorative effects, animations or
  background patterns.
- Let the photos of his work do the talking.

## Writing

- Write like Nathan would talk to a client: plain, direct, friendly. Short sentences.
- State facts (second generation, 35 years in Wiarton, licensed and insured, does the work himself)
  rather than making claims.
- Avoid ad-copy and AI-sounding phrases: "bespoke", "artisanal", "uncompromising", "elevate",
  "breathe new life", "your vision", "words of trust", "craftsmanship that speaks for itself".
- Sentence case for headings and buttons.

## Logo

| Version | Use it for | Files |
|---|---|---|
| Primary | Print, signs, truck, site footer | `dekker-primary-*` |
| Horizontal | Site header, email signature | `dekker-horizontal-*` |
| Stacked | Square spaces: social, shirts, yard signs | `dekker-stacked-*` |
| Wordmark | Name only, tight spaces | `dekker-wordmark-*` |
| Mark | Small uses: hats, stamps, favicon | `dekker-mark-*` |
| App icon | Favicon, home screen, social avatar | `dekker-appicon-*` |

Each comes in `color` (light backgrounds), `reverse` (dark backgrounds), `black` and `white`.
All files have transparent backgrounds. Use SVG wherever possible.

- Leave clear space around the logo at least as tall as the "D" in DEKKER.
- Don't stretch it, recolour it outside these versions, or add effects (shadows, outlines).
- Use the horizontal version no smaller than 120px wide on screen.

## Colour

| Name | Hex | Token | Use |
|---|---|---|---|
| Dekker Blue | `#3B5AA5` | `dekker-600` | Buttons, links, accents, the wordmark |
| Night Navy | `#101B33` | `dekker-950` | Dark sections, footer |
| Roofline Ink | `#15181D` | `ink` | Headlines, body text, rule bars |
| Sky | `#8DA4DB` | `dekker-300` | Accents on navy |
| Plumb Slate | `#7489A9` / `#405B85` | `plumb-light` / `plumb-dark` | The plumb bob only |
| Paper | `#F6F4EF` | `paper` | Warm light backgrounds |
| Muted | `#5B6170` | `muted` | Secondary text on light |

Blue is the only accent colour. Use it sparingly: the main call button, links and the odd highlight.

## Type

| Role | Typeface | Style |
|---|---|---|
| Headlines, nav, buttons | **Roboto Condensed** | Bold/SemiBold, sentence case |
| Body text | **Source Sans 3** | Regular, 18–20px, relaxed line height |
| Quotes, signature | **Source Serif 4** | Italic |

Roboto Condensed is the closest open-licence match to the logo's lettering, so headlines feel like
they come from the logo. All three are free Google Fonts.

## Graphic elements

- Keep it minimal. The logo carries the brand; the page doesn't need to repeat its graphics.
- **Corners:** nearly square (3px).
- **Photos:** real job-site and finished-work photos, shown plainly.
