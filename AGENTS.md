# UI rules

- Do not use chequered, grid, or other patterned backgrounds on CTAs, cards, dialogs, or other panel surfaces. Keep those surfaces solid; use spacing, typography, borders, and colour for hierarchy instead.
- Stay inside the brand palette from the revised Bullah Labs brand guideline: Deep Plum `#2B1725` (`ink`), Off-White `#FAFAF9` (page) and Burgundy `#84485F` (`brand`). Colours are defined once in `src/styles/colors.ts`; use the existing tokens (`band-sky`, `band-peach`, `band-hero`, `brand-soft`, `surface`, `ink`, `brand`, `brand-2`, `brand-text`, `action`) and never hardcode a colour or bring back green. There is no pure white in either guide: `white`, `surface`, `card` and `popover` are Off-White, so never write `#fff` outside third-party artwork such as flags.
- Burgundy reads on light surfaces (6.5:1), but plum text on a Burgundy fill does not (2.5:1): put `text-brand-foreground` (Off-White) on Burgundy fills, and use `text-brand-2` (light Burgundy tint) for accents on plum or black backgrounds.
- Eyebrows are always `.bl-kicker`, left-aligned on phone and desktop, with no size overrides.
- The Conscious AI pages (`/conscious-ai` and `/conscious-ai/teams`) have their own theme (`consciousColors` in `src/styles/colors.ts`) and logo; changes to the Bullah Labs palette must not touch it.
- Logos come in two versions: `/brand/logo.svg` (and `/brand/conscious-ai/logo.svg`) for light surfaces, `logo-dark.svg` beside each for Deep Plum or Midnight Navy. Pick with the `surface` prop on `Logo`; never put the light version on a dark surface or the reverse. `/brand/logo-mark.svg` is light-surface only.
- The navbar is tinted `bg-brand-soft`, not Off-White, and behaves the same on Bullah Labs and Conscious AI pages: no rule at the top, a rule once scrolled.
- Type follows the brand guides: `font-display` (headlines) and `font-sans` (text) are set once in `src/app/layout.tsx`. No serif and no italic accents; accent words are colour only.
- Read `docs/brand-guidelines.md` (the summary of both brand PDFs) before changing colours, logos or type.
