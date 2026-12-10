---
name: Bullah Labs
description: Technology that solves problems, built with conscience.
colors:
  soft-blush: "#f9f1f2"
  deep-plum: "#2a1d31"
  plum-raised: "#392a41"
  dusty-rose: "#d4879a"
  rose-light: "#ecacbc"
  rose-strong: "#be6077"
  rose-text: "#964059"
  rose-soft: "#f6dfe5"
  card-white: "#fefbfb"
  blush-deep: "#f2e3e7"
  band-peach: "#f5e5e9"
  band-hero: "#f4d7de"
  plum-muted: "#64576b"
  input-line: "#978b9c"
  destructive: "#ef4444"
typography:
  display-xl:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "clamp(2.6rem, 5.8vw, 5.5rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "0.02em"
    fontVariation: "'opsz' 48"
  display-lg:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "clamp(2.25rem, 5vw, 4.5rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.02em"
    fontVariation: "'opsz' 48"
  display-md:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "clamp(1.9rem, 4vw, 3.5rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.02em"
    fontVariation: "'opsz' 48"
  display-sm:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "clamp(1.5rem, 2.8vw, 2.25rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.015em"
    fontVariation: "'opsz' 48"
  body:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  kicker:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    letterSpacing: "0.015em"
  label:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1.25rem
  button:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "11px"
    fontWeight: 600
    letterSpacing: "0.18em"
  ledger-num:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1.25rem
    fontFeature: "tnum"
rounded:
  none: "0"
  card: "1.25rem"
  full: "9999px"
spacing:
  gutter-mobile: "16px"
  gutter-sm: "32px"
  gutter-lg: "48px"
  gutter-xl: "64px"
  section-mobile: "32px"
  section-sm: "48px"
  section-lg: "64px"
  section-xl: "80px"
components:
  button-primary:
    backgroundColor: "{colors.dusty-rose}"
    textColor: "{colors.deep-plum}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    height: "40px"
    padding: "0 20px"
  button-primary-hover:
    backgroundColor: "{colors.deep-plum}"
    textColor: "{colors.soft-blush}"
  button-ink:
    backgroundColor: "{colors.deep-plum}"
    textColor: "{colors.soft-blush}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    height: "40px"
    padding: "0 20px"
  button-ink-hover:
    backgroundColor: "transparent"
    textColor: "{colors.deep-plum}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.deep-plum}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    height: "40px"
    padding: "0 20px"
  button-secondary-hover:
    backgroundColor: "{colors.deep-plum}"
    textColor: "{colors.soft-blush}"
  card:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.deep-plum}"
    rounded: "{rounded.card}"
  card-tint:
    backgroundColor: "{colors.rose-soft}"
    textColor: "{colors.deep-plum}"
    rounded: "{rounded.card}"
  card-ink:
    backgroundColor: "{colors.deep-plum}"
    textColor: "{colors.soft-blush}"
    rounded: "{rounded.card}"
  input:
    backgroundColor: "{colors.soft-blush}"
    textColor: "{colors.deep-plum}"
    rounded: "{rounded.none}"
    height: "40px"
    padding: "8px 12px"
---

# Design System: Bullah Labs

## Overview

**Creative North Star: "The Considered Ledger"**

Bullah Labs teaches and builds with one conviction: use the least that does the job well. The visual system holds itself to the same standard. It borrows the vocabulary of a carefully kept ledger or printed form: double rules between sections, bracketed kickers, small mono figures in the margin. It is voiced in a warm, bookish serif, so it reads as accountable rather than bureaucratic. Every mark has to earn its place, just as every AI step does in the program.

The palette is warm and human: Soft Blush paper, Deep Plum ink, and Dusty Rose used sparingly as the one accent. Headlines are set in Source Serif at display optical size, and a single highlighted word in rose italic carries the emphasis. Supporting copy stays in a conversational humanist sans, so a non-technical reader never feels they have walked into an engineering tool. Mono is kept for figures, ledger numbers and button labels.

The system rejects three looks outright. The first is the generic AI-startup look: purple-blue gradients, glowing orbs, neon "AI magic", glassmorphism. The second is the dev-tool terminal look: all-mono, dark-mode, hacker chrome that shuts out non-technical visitors. The third is corporate e-learning: stock-photo LMS layouts, badge clutter, clip-art icons.

**Key Characteristics:**
- Blush paper, plum ink, rose accent; nothing outside the brand palette.
- Serif display headlines with one rose-italic accent word.
- Printed-form detail: double rules, `[bracketed]` kickers, mono ledger numbers.
- Square controls (zero radius) against soft-cornered (20px) panels.
- Soft, plum-tinted ambient shadows; buttons that fill and drain on hover.

## Colors

A single warm family drawn from the Bullah Labs brand guideline: plum for ink, blush for paper, rose for the accent, plus tonal steps of each. All values live in `src/styles/colors.ts` as HSL triplets; nothing is hardcoded anywhere else.

### Primary
- **Dusty Rose** (#d4879a): the brand accent. Fills of the primary button, focus rings, decoration, and the hatched "saving" in diagrams. Never used for small text on blush (2.4:1).
- **Rose Strong** (#be6077): the rose-italic accent word inside large headlines (3:1 or better, large text only).
- **Rose Text** (#964059): small accent text on light surfaces: kicker brackets, ledger numbers, action links (5.9:1 on the page).
- **Rose Light** (#ecacbc): accents on plum, and the inverse text selection.
- **Rose Soft** (#f6dfe5): pale rose panels (`bl-card-tint`).

### Neutral
- **Deep Plum** (#2a1d31): text, borders, ink buttons, ink panels and section bands. Also the primary and foreground token.
- **Plum Raised** (#392a41): the border and top step of plum panels.
- **Plum Muted** (#64576b): secondary copy, labels and kickers.
- **Soft Blush** (#f9f1f2): the page.
- **Card White** (#fefbfb): card and popover surfaces.
- **Blush Deep** (#f2e3e7), **Band Peach** (#f5e5e9), **Band Hero** (#f4d7de): tonal section bands; Band Hero is the hero sheet on every page.
- **Hairline**: Deep Plum at 30% opacity is the default border on everything.

### Named Rules
**The One Accent Rule.** Dusty Rose is the only accent hue. Hierarchy comes from plum and blush steps, never from a new colour; green never returns.

**The Rose Legibility Rule.** Exact Dusty Rose is for fills and decoration only. Small rose text uses Rose Text, headline accents use Rose Strong, and text on a rose fill is Deep Plum.

## Typography

**Display Font:** Source Serif 4 (variable, optical size 48 for display), falling back to Georgia and serif. Bookish and humane; it makes the headlines read like a considered publication.
**Body Font:** Source Sans 3 (variable), falling back to system-ui. A conversational humanist sans for all running copy, kickers and labels.
**Label/Mono Font:** IBM Plex Mono (400/500/600). Used only for figures, ledger numbers, filter tabs and button labels.
**Script fonts:** Noto Nastaliq Urdu (`.urdu-khatati`, line-height 2.6) and Noto Serif Gurmukhi (`.gurmukhi-lipi`) for the Punjabi verse only.

### Hierarchy
- **Display XL / LG / MD / SM** (600, fluid clamp from 5.5rem down to 1.5rem, line-height 1.02 to 1.1, tracking -0.02em to -0.015em; the hero XL opens to +0.02em): page and section headlines via `.bl-display`. One word or phrase per headline may take `.bl-accent`, Rose Strong italic.
- **Body** (400, 1rem, roughly 1.5): running copy in Deep Plum, with secondary copy in Plum Muted.
- **Kicker** (500, 12px on mobile and 13px from sm up, +0.015em): section signposts in `.bl-kicker`, with Rose Text square brackets either side.
- **Label** (500, 11px, line-height 20px): categories and captions in `.bl-label`, Plum Muted.
- **Ledger Number** (Plex Mono 500, 11px, tabular figures): `.bl-num`, Rose Text, the one place a list gets colour.
- **Button** (Plex Mono 600, 11px, uppercase, 0.18em tracking): every button label.

### Named Rules
**The One Italic Word Rule.** A headline carries at most one rose-italic accent. Emphasis by colour and italic together, never by weight or underline.

**The Mono Is For Figures Rule.** Plex Mono marks numbers and controls. Running copy, kickers and captions stay in the humanist sans so the site never reads as a terminal.

## Layout

- **Container:** `.bl-container`, max width 96rem (1536px), side gutters of 16px, then 32px from sm, 48px from lg and 64px from xl.
- **Section rhythm:** `.bl-section` vertical padding of 32px, then 48px from sm, 64px from lg and 80px from xl.
- **Breakpoints:** Tailwind defaults: sm 640px, md 768px, lg 1024px, xl 1280px, 2xl 1536px. The header grid goes three-column (logo, nav, actions) from lg.
- **Header:** 80px tall (88px from sm), sticky, with the nav centred on desktop.
- **Section breaks:** a full-width 3px double rule (`.bl-rule`, plum at 60%), like a printed form.
- **Bands:** sections alternate between the blush page, Band Peach, Band Hero and Deep Plum (`.bl-band-ink`) so the page is not one flat sheet.
- Smooth scrolling via Lenis, with a 7rem scroll-padding for the sticky header.

## Elevation & Depth

Panels sit on soft, low, plum-tinted ambient shadows: depth is felt rather than seen. Controls stay flat.

**Shadow Vocabulary:**
- **Card rest** (`0 1px 2px hsl(ink / 0.04), 0 1.5rem 3.5rem -2.75rem hsl(ink / 0.36)`): every `.bl-card`.
- **Card lift** (`0 2px 3px hsl(ink / 0.05), 0 1.75rem 3.5rem -2.25rem hsl(ink / 0.4)`, plus translateY(-4px) and a Dusty Rose border at 38%): hover on linked cards (`.bl-card-link`) only.
- **Ink card** (`0 1px 2px hsl(ink / 0.24), 0 1.75rem 4rem -2.75rem hsl(ink / 0.75)`): plum panels.
- **Mockup** (`0 1px 0 hsl(fg / 0.04), 0 40px 80px -30px hsl(fg / 0.3)`): device frames.
- **Glow** (`0 20px 60px -20px hsl(brand / 0.5)`): rare rose emphasis.
- **Hard offset** (`4px 4px 0 0 hsl(ink / 0.9)`): legacy, kept for `.bl-glass` and the boxes in the hero system map. It is illustration language, not panel language.

**The Felt Not Seen Rule.** Panel shadows are diffuse, negative-spread and plum-tinted. Lift happens only on cards that navigate somewhere.

## Shapes

- **Controls are square:** `--radius: 0`, so buttons, inputs, selects and the radius-mapped shadcn primitives (`rounded-sm`, `rounded-md`, `rounded-lg`) render with sharp corners.
- **Panels are soft:** `.bl-card` and its variants use a 20px radius (1.25rem); some larger feature panels go to 1.5rem or 2rem.
- **Pills and dots:** `rounded-full` for avatars, status dots and chips.
- **Borders:** 1px hairlines in plum at 30% by default; cards use plum at 10%; buttons use a solid 1px border in plum or rose.

**The Square Tool, Soft Page Rule.** Things you press are square; things you read sit on soft corners.

## Components

### Buttons
*Square, mono, and alive on hover: the fill drains or rises rather than changing colour in place.*
- **Primary** (`variant="brand"`, `.bl-btn-primary`): Dusty Rose fill, Deep Plum label, rose border. On hover the rose drains downward to reveal plum with a blush label; the rose border stays, so the button reads on both blush and plum.
- **Ink** (default, `.bl-btn-ink`): plum fill, blush label. On hover the plum drains upward to leave an outlined plum label.
- **Secondary** (`variant="outline"`, `.bl-btn-secondary`): plum outline. On hover plum fills upward and the label turns blush.
- **Sizes:** sm is 36px tall (10px label), the default 40px, lg 48px and xl 56px.
- **Focus:** a 2px Dusty Rose ring with a 2px offset. **Disabled:** 50% opacity, no pointer events. **Loading:** a spinner replaces the icon.
- Fill transition: 360ms cubic-bezier(0.22, 1, 0.36, 1).

### Cards
*Solid, softly toned surfaces that separate dense content without a field of white boxes.*
- **Card** (`.bl-card`): Card White, a plum 10% border, 20px radius, rest shadow.
- **Tint** (`.bl-card-tint`): Rose Soft at 72%, with a rose border at 18%.
- **Ink** (`.bl-card-ink`): Deep Plum with a blush label and a Plum Raised border. Never carries the logo.
- **Linked** (`.bl-card-link`): adds the 240ms lift and rose border on hover.
- **Medium** (`.bl-card-md`): transparent on phones, a full card from md up.

### Inputs
Square, 40px tall, blush fill, with an `input` border (#978b9c), 12px horizontal padding, and a Plum Muted placeholder. Focus shows the 2px Dusty Rose ring with an offset; disabled is 50% opacity.

### Navigation
A sticky header with the logo on the left and centred nav links (from lg). Actions sit on the right: an ink "Let's talk" button, a 1px plum divider at 15% and the language flag switch. On mobile the nav moves into a sheet menu. Filter tabs (`.bl-tab`) are Plex Mono 12px in Plum Muted, turning to Deep Plum with an animated underline when active.

### Links
- **Text link** (`.bl-link`): a 1px underline slides in from the left on hover (400ms, expo out).
- **Action link** (`.bl-action`): Source Sans 12px semibold in Rose Text with an arrow, turning to Deep Plum on hover.

### Signature: Kicker and Ledger
The `[ Kicker ]` with Rose Text brackets opens sections, and `.bl-num` ledger numbers index lists. Together with the double rule they make up the ledger voice.

### Signature: Hero System Map
The hero graphic draws Conscious AI as the difference it makes. A task travels along rails, a plum "switch" block carries the brand mark, and computation bars show the saving as a rose-hatched gap with its figure. Ruled boxes sit on hard offset shadows; this is the one place that shadow lives.

## Do's and Don'ts

### Do:
- **Do** take every colour from the tokens in `src/styles/colors.ts`, through the Tailwind utilities (`bg-ink`, `text-brand-text`, `bg-band-hero`, ...).
- **Do** use Rose Text (#964059) for small accent text on light surfaces, and Deep Plum for text on rose fills.
- **Do** set headlines in `.bl-display` Source Serif, with at most one `.bl-accent` rose-italic word.
- **Do** keep controls square (zero radius) and panels at a 20px radius.
- **Do** separate sections with the double rule or a tonal band, not with extra boxes.
- **Do** honour `prefers-reduced-motion`: every looping animation (marquee, bell, mission flow) switches off.

### Don't:
- **Don't** use chequered, grid, dotted or other patterned backgrounds on CTAs, cards, dialogs or any panel surface; keep them solid.
- **Don't** hardcode new hex values, bring back green, or add a second accent hue.
- **Don't** place the logo (`/brand/logo.svg`, `/brand/logo-mark.svg`) on Deep Plum; its light details are knocked out of the artwork.
- **Don't** drift toward the generic AI-startup look: purple-blue gradients, glowing orbs, neon "AI magic", glassmorphism.
- **Don't** let the site become a dev-tool terminal: all-mono, dark-mode, hacker chrome.
- **Don't** fall into corporate e-learning: stock-photo LMS layouts, badge clutter, clip-art icons.
- **Don't** use hard offset shadows on panels; they belong to the hero system map only.
