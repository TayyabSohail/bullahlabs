/**
 * THE ONE PLACE WHERE EVERY COLOUR IS DEFINED.
 *
 * Bullah Labs brand guideline (revised):
 *   Deep Plum  #2B1725  -> ink, text, borders, dark panels
 *   Off-White  #FAFAF9  -> page background
 *   Burgundy   #84485F  -> brand accent: buttons, accent words, links
 *
 * Values are HSL triplets ("H S% L%"), the format shadcn/Tailwind use.
 *
 * How they reach the site:
 *   - tailwind.config.ts writes each one as a CSS variable on :root
 *     (`--ink`, `--brand`, ...) and exposes it as a utility (`bg-ink`,
 *     `text-brand`, ...). Components and globals.css only ever use those.
 *   - Places that cannot read CSS variables (share images, emails, the
 *     browser theme colour, WebGL shaders, the favicon script) import
 *     `hex()` / `rgb01()` from this file instead.
 *
 * Never hardcode a colour anywhere else. Add a token here instead.
 *
 * Keep this file plain TypeScript (no enums or other TS-only runtime
 * syntax): scripts/build-brand-assets.mjs loads it with Node's type
 * stripping.
 */
export const colors = {
  /* ---- Page and text ------------------------------------------------- */
  background: '60 9% 97.8%', // Off-White
  foreground: '318 30% 12.9%', // Deep Plum
  card: '60 9% 97.8%',
  'card-foreground': '318 30% 12.9%',
  popover: '60 9% 97.8%',
  'popover-foreground': '318 30% 12.9%',
  primary: '318 30% 12.9%',
  'primary-foreground': '60 9% 97.8%',
  secondary: '337 12% 93%',
  'secondary-foreground': '318 26% 16%',
  muted: '337 10% 93%',
  'muted-foreground': '318 8% 36%', // 6.8:1 on the page
  accent: '337 12% 92%',
  'accent-foreground': '318 30% 12.9%',
  destructive: '0 84.2% 60.2%',
  'destructive-foreground': '0 0% 98%',
  border: '318 30% 12.9%',
  input: '318 6% 58%',
  ring: '337 29% 40%',

  /* ---- Burgundy and its steps ---------------------------------------- */
  // Burgundy reads as text on the light page (6.5:1), so the same colour
  // serves fills, accent words and small accent text. On a Burgundy fill,
  // text is Off-White (6.5:1); plum on Burgundy is too dark (2.5:1).
  brand: '337 29% 40%', // Burgundy: fills, rings, decoration
  'brand-2': '337 35% 72%', // light Burgundy tint, for accents on plum (7.4:1)
  'brand-strong': '337 29% 40%', // headline accent words
  'brand-foreground': '60 9% 97.8%', // Off-White text on a Burgundy fill
  'brand-text': '337 29% 40%', // small accent text on light surfaces
  'brand-soft': '337 22% 92%', // pale Burgundy panels
  warm: '337 35% 55%', // secondary accent, kept inside the palette
  action: '337 29% 40%', // primary buttons: Burgundy
  'action-foreground': '60 9% 97.8%',

  /* ---- Deep Plum and surfaces ---------------------------------------- */
  ink: '318 30% 12.9%', // Deep Plum
  'ink-2': '318 22% 19%',
  surface: '60 9% 97.8%', // cards: Off-White, set apart by border and shadow
  'surface-2': '337 12% 94%',
  line: '318 30% 12.9%',

  /* ---- Section bands (legacy names kept so no call site changes) ----- */
  'band-sky': '60 9% 97.8%', // the Off-White page
  // Every section sits on the lightest brand colour, Off-White #FAFAF9;
  // sections are separated by rules, not tints.
  'band-peach': '60 9% 97.8%',
  'band-hero': '60 9% 97.8%', // the hero sheet on every page

  /* ---- Neutrals ------------------------------------------------------ */
  // Neither brand guide has a pure white: `white` is Off-White too.
  white: '60 9% 97.8%',
  black: '0 0% 0%',

  /* ---- Device mockups (laptop and phone frames) ---------------------- */
  device: '240 14% 7%', // bezel
  'device-2': '240 10% 12%', // bezel detail
  metal: '240 7% 86%', // laptop base, top
  'metal-2': '240 7% 74%', // laptop base, bottom
  'metal-3': '240 4% 65%', // laptop hinge notch

  /* ---- Third-party brands (their official colours) ------------------- */
  reddit: '16 100% 50%', // #FF4500
  'reddit-strong': '16 100% 44%',
  'reddit-soft': '23 100% 97%',
  'reddit-tint': '21 100% 94%',
  discord: '235 86% 65%', // #5865F2
  'discord-strong': '235 51% 52%',
  'discord-soft': '240 100% 98%',
  'discord-tint': '240 100% 96%',
} as const;

export type ColorToken = keyof typeof colors;

/**
 * CONSCIOUS AI THEME (revised Conscious AI brand guideline), used only on the
 * Conscious AI page (/conscious-ai). Same token names, different values, so
 * every component restyles itself without changes:
 *
 *   Midnight Navy  #0D1828  -> ink, text, borders, dark panels
 *   Soft Ivory     #FAFAF9  -> page background
 *   Dusty Mauve    #99526F  -> emphasis: accent words, small accent text and
 *                              details (5.3:1 on the page). On navy use the
 *                              light Mauve tint `brand-2` (7.9:1).
 *   Golden Amber   #FFB548  -> action: the buttons (`action`), navy text on
 *                              amber (10:1). Never text on the light page.
 *
 * Navy + Soft Ivory carry the structure; the light bands stay neutral.
 * Tokens not listed here (destructive, neutrals, device frames, Reddit and
 * Discord) keep their shared values.
 */
export const consciousColors: Partial<Record<ColorToken, string>> = {
  background: '60 9% 97.8%', // Soft Ivory
  foreground: '216 51% 10.4%', // Midnight Navy
  card: '60 9% 97.8%',
  'card-foreground': '216 51% 10.4%',
  popover: '60 9% 97.8%',
  'popover-foreground': '216 51% 10.4%',
  primary: '216 51% 10.4%',
  'primary-foreground': '60 9% 97.8%',
  secondary: '336 10% 93%',
  'secondary-foreground': '216 45% 14%',
  muted: '336 8% 93%',
  'muted-foreground': '216 15% 38%',
  accent: '336 10% 92%',
  'accent-foreground': '216 51% 10.4%',
  border: '216 51% 10.4%',
  input: '216 10% 58%',
  ring: '336 30% 46%', // Mauve: amber is too faint as a focus ring on ivory

  brand: '336 30% 46%', // Dusty Mauve #99526F: details, markers, borders
  'brand-2': '336 35% 72%', // light Mauve tint, emphasis words on navy (7.9:1)
  'brand-strong': '336 30% 46%', // Mauve headline accent words (5.3:1)
  'brand-foreground': '60 9% 97.8%', // ivory text on a Mauve fill (5.3:1)
  'brand-text': '336 30% 46%', // small accent text on light (5.3:1)
  'brand-soft': '336 10% 93%', // near-neutral pale panels
  warm: '30 90% 55%', // deeper amber
  action: '36 100% 64%', // Golden Amber: primary buttons only
  'action-foreground': '216 51% 10.4%', // navy text on amber (10:1)

  ink: '216 51% 10.4%', // Midnight Navy
  'ink-2': '216 40% 16%',
  surface: '60 9% 97.8%', // cards: Soft Ivory, set apart by border and shadow
  'surface-2': '336 10% 93%',
  line: '216 51% 10.4%',

  'band-sky': '60 9% 97.8%', // the Soft Ivory page
  // Every section sits on the lightest brand colour, Soft Ivory #FAFAF9.
  'band-peach': '60 9% 97.8%',
  'band-hero': '60 9% 97.8%', // the hero sheet
};

export type ThemeName = 'bullah' | 'conscious';

/** The marker a page renders to switch the whole document to a theme. */
export const CONSCIOUS_THEME_SELECTOR = "html:has([data-brand='conscious'])";

function themeValues(theme: ThemeName): Record<ColorToken, string> {
  return theme === 'conscious' ? { ...colors, ...consciousColors } : colors;
}

/**
 * Tokens as CSS custom properties, e.g. `{ '--ink': '279 26% 15.3%' }`.
 * With 'conscious', only the values that differ from the default theme.
 */
export function cssVariables(
  theme: ThemeName = 'bullah',
): Record<string, string> {
  const source = theme === 'conscious' ? consciousColors : colors;
  const vars: Record<string, string> = {};
  for (const [name, value] of Object.entries(source)) {
    if (value) vars[`--${name}`] = value;
  }
  return vars;
}

/** An HSL triplet ("H S% L%") as RGB channels from 0 to 1. */
export function tripletToRgb01(triplet: string): [number, number, number] {
  const [h, s, l] = triplet
    .trim()
    .split(/\s+/)
    .map((part) => parseFloat(part)) as [number, number, number];
  const sat = s / 100;
  const light = l / 100;
  const a = sat * Math.min(light, 1 - light);
  const channel = (n: number) => {
    const k = (n + h / 30) % 12;
    return light - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
  };
  return [channel(0), channel(8), channel(4)];
}

/** A token as RGB channels from 0 to 1, for WebGL. */
export function rgb01(
  token: ColorToken,
  theme: ThemeName = 'bullah',
): [number, number, number] {
  return tripletToRgb01(themeValues(theme)[token]);
}

/** A token as a hex string, for share images, emails and metadata. */
export function hex(token: ColorToken, theme: ThemeName = 'bullah'): string {
  return `#${rgb01(token, theme)
    .map((v) =>
      Math.round(v * 255)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`;
}

/** A token as a GLSL `vec3(...)` literal, for shader source strings. */
export function glsl(token: ColorToken): string {
  return `vec3(${rgb01(token)
    .map((v) => v.toFixed(3))
    .join(', ')})`;
}
