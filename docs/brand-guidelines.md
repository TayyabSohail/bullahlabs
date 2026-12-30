# Brand guidelines

A summary of "Bullah Labs Brand Guidelines.pdf" and "Conscious AI Brand
Guidelines.pdf", followed by how the site applies them. Colour values in code
live only in `src/styles/colors.ts`.

## Bullah Labs (the whole site except Conscious AI)

**Who we are.** A technology company making meaningful solutions through
efficiency, thoughtful innovation and conscious engineering. The identity is
inspired by Mahatma Gandhi's charkha: self-reliance, purposeful creation,
craftsmanship, and doing more with less (less cost, energy and complexity).

**Colours**

| Name | Hex | RGB | CMYK | Meaning |
| --- | --- | --- | --- | --- |
| Deep Plum | `#2B1725` | 43 27 37 | 0 47 14 83 | Depth, strength, purpose |
| Off-White | `#FAFAF9` | 250 250 249 | 0 0 0 2 | Clarity and balance; the foundation |
| Burgundy | `#84485F` | 132 72 95 | 0 45 28 48 | Creativity, humanity, conscious progress |

**Logo**

- Charkha mark, flowing thread and kite-shaped nukta, with a two-line wordmark
  ("Bullah" above "Labs").
- Primary, secondary, wordmark and iconmark versions, each with an alternate.
  Monochrome treatments are allowed.
- Keep it clear at 450, 300 and 150 px.

**Never:** stretch, distort or rotate it; use unapproved colours; change the
wordmark's typeface or its spacing from the charkha; alter the charkha; swap
the kite-shaped nukta for a round dot; add shadows, gradients, textures or
effects; put it on a busy background; add a tagline to the logo.

**Backgrounds.** Simple and uncluttered, with enough contrast and clear space.
A warm light surface takes the dark logo; a deep charcoal surface needs the
white logo version.

**Type** (logo typography page): N.O. Movement Bold (primary), Nexa Light
(secondary).

## Conscious AI (`/conscious-ai` and `/conscious-ai/teams`)

**Who we are.** An initiative by Bullah Labs to use AI more intelligently,
efficiently and responsibly: the right tools, suitable models and smarter
workflows that cut cost and waste. Offered through training, workflow audits,
educational resources and purpose-built applications. Human control comes
first, and AI must serve a clear purpose. The look is modern, minimal and
technology-driven.

**Colours**

| Name | Hex | RGB | CMYK |
| --- | --- | --- | --- |
| Midnight Navy | `#0D1828` | 13 24 40 | 68 40 0 84 |
| Soft Ivory | `#FAFAF9` | 250 250 249 | 0 0 0 2 |
| Dusty Mauve | `#99526F` | 153 82 111 | 0 46 27 40 |
| Golden Amber | `#FFB548` | 255 181 72 | 0 29 72 0 |

Accent colours may change per business team; the core look does not.

**Logo**

- Primary, secondary, wordmark and iconmark versions, each with an alternate.
  The symbol stays the same across team versions; accent colour and descriptor
  line tell departments apart.
- Works on light, dark and neutral backgrounds with the matching version.
- Keep it clear from 450 px down to 16 px (app icon).

**Never:** stretch, distort, rotate or change its proportions; add colours,
effects or outlines; change the symbol, typography, spacing or alignment.

**Type:** N.O. Movement Bold (primary), Nexa Light (secondary).

## Where the guides disagree with themselves

The Bullah Labs PDF's text still uses older wording: "soft blush ivory", "muted
rose", "serif" wordmark and "emerald" logo variations. The swatches above are
what the site follows. Never bring back green.

## How the site applies them

- No pure white and no green anywhere.
- The navbar is a pale tint of the theme's accent (`brand-soft`): pale
  Burgundy on Bullah Labs pages, pale Mauve on Conscious AI pages.
- The navbar behaves the same on both brands: tinted from the top of the
  page, with a rule under it once the page is scrolled.
- The loading screen is Deep Plum with the Alt (dark-surface) logo. A
  Burgundy version was tried and rejected.
- Each logo has two files: `logo.svg` for light surfaces and `logo-dark.svg`
  (the guides' Alt Primary Logo) for Deep Plum or Midnight Navy. The dark
  files are the kit artwork with the dark shapes filled Off-White, as the
  guides show; replace them with the designer's own Alt files if they arrive.
  Choose with the `surface` prop on `Logo`.
- Type follows the guides: a bold geometric sans for headlines and a light
  geometric sans for text. N.O. Movement Bold and Nexa Light are not licensed
  for the repo yet, so Josefin Sans and Urbanist (both open licence) stand in.
  To switch, add the real woff2 files to `src/app/fonts` and change the two
  `src` paths in `src/app/layout.tsx`. The wordmark is drawn as paths inside
  the logo files.
