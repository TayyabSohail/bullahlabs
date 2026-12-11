/**
 * THE ONE PLACE WHERE EVERY COLOUR IS DEFINED.
 *
 * Bullah Labs brand guideline:
 *   Deep Plum   #2A1D31  -> ink, text, borders, dark panels
 *   Soft Blush  #F9F1F2  -> page background
 *   Dusty Rose  #D4879A  -> brand accent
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
  background: '353 40% 96%', // Soft Blush
  foreground: '279 26% 15.3%', // Deep Plum
  card: '350 60% 99%',
  'card-foreground': '279 26% 15.3%',
  popover: '350 60% 99%',
  'popover-foreground': '279 26% 15.3%',
  primary: '279 26% 15.3%',
  'primary-foreground': '353 40% 96%',
  secondary: '345 35% 92%',
  'secondary-foreground': '279 24% 18%',
  muted: '345 30% 92%',
  'muted-foreground': '280 10% 38%',
  accent: '345 35% 91%',
  'accent-foreground': '279 26% 15.3%',
  destructive: '0 84.2% 60.2%',
  'destructive-foreground': '0 0% 98%',
  border: '279 26% 15.3%',
  input: '280 8% 58%',
  ring: '345 47% 68%',

  /* ---- Dusty Rose and its steps -------------------------------------- */
  brand: '345 47% 68%', // Dusty Rose: fills, rings, decoration
  'brand-2': '345 62% 80%', // lighter rose, for accents on plum
  'brand-strong': '345 42% 56%', // headline accent words (large text)
  'brand-foreground': '279 26% 15.3%', // text on a rose fill
  'brand-text': '343 40% 42%', // small accent text on light surfaces
  'brand-soft': '345 55% 92%', // pale rose panels
  warm: '350 50% 60%', // secondary accent, kept inside the palette
  action: '345 47% 68%', // primary buttons: the same Dusty Rose here
  'action-foreground': '279 26% 15.3%',

  /* ---- Deep Plum and surfaces ---------------------------------------- */
  ink: '279 26% 15.3%', // Deep Plum
  'ink-2': '279 22% 21%',
  surface: '350 60% 99%', // cards
  'surface-2': '345 35% 92%',
  line: '279 26% 15.3%',

  /* ---- Section bands (legacy names kept so no call site changes) ----- */
  'band-sky': '353 40% 96%', // the Soft Blush page
  'band-peach': '345 45% 93%', // a slightly deeper blush
  'band-hero': '345 55% 90%', // the hero sheet on every page

  /* ---- Neutrals ------------------------------------------------------ */
  white: '0 0% 100%',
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
 * CONSCIOUS AI THEME (Conscious AI brand guideline), used only on the
 * Conscious AI page (/conscious-ai). Same token names, different values, so
 * every component restyles itself without changes:
 *
 *   Midnight Navy  #0D1828  -> ink, text, borders, dark panels
 *   Soft White     #F7F2F8  -> page background
 * One job per colour keeps the page coherent:
 *   Navy + Soft White  -> structure: dark panels and neutral light bands
 *                         (no pink or lavender tints on the light bands).
 *   Golden Amber       -> action: the buttons (`action`). Never text on
 *                         the light page (1.6:1).
 *   Dusty Rose #C47D96 -> emphasis: the italic accent words in headlines,
 *                         on light (`brand-strong`) and on navy (`brand-2`),
 *                         plus small details such as card shadows and
 *                         markers (`brand`). Small text uses the deeper
 *                         `brand-text` rose (6.8:1).
 *
 * Tokens not listed here (destructive, neutrals, device frames, Reddit and
 * Discord) keep their shared values.
 */
export const consciousColors: Partial<Record<ColorToken, string>> = {
  background: '290 30% 96%', // Soft White
  foreground: '216 51% 10.4%', // Midnight Navy
  card: '290 40% 99%',
  'card-foreground': '216 51% 10.4%',
  popover: '290 40% 99%',
  'popover-foreground': '216 51% 10.4%',
  primary: '216 51% 10.4%',
  'primary-foreground': '290 30% 96%',
  secondary: '280 14% 92%',
  'secondary-foreground': '216 45% 14%',
  muted: '280 12% 92%',
  'muted-foreground': '216 15% 38%',
  accent: '280 14% 91%',
  'accent-foreground': '216 51% 10.4%',
  border: '216 51% 10.4%',
  input: '216 10% 58%',
  ring: '339 38% 50%', // rose: amber is too faint as a focus ring on white

  brand: '339 38% 63%', // Dusty Rose #C47D96: decoration, markers, borders
  'brand-2': '339 45% 72%', // rose emphasis words on navy (7.6:1)
  'brand-strong': '339 42% 50%', // rose headline accent words (4.5:1)
  'brand-foreground': '216 51% 10.4%', // navy text on a rose fill (5.7:1)
  'brand-text': '339 40% 38%', // small accent text on light (6.8:1)
  'brand-soft': '280 14% 92%', // neutral off-white panels, no tint
  warm: '30 90% 55%', // deeper amber
  action: '36 100% 64%', // Golden Amber: primary buttons only
  'action-foreground': '216 51% 10.4%', // navy text on amber (10:1)

  ink: '216 51% 10.4%', // Midnight Navy
  'ink-2': '216 40% 16%',
  surface: '290 40% 99%',
  'surface-2': '280 14% 92%',
  line: '216 51% 10.4%',

  'band-sky': '290 30% 96%', // the Soft White page
  'band-peach': '280 12% 93%', // a slightly deeper Soft White
  'band-hero': '280 14% 91%', // the hero sheet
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
