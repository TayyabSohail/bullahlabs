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

/** Every token as a CSS custom property, e.g. `{ '--ink': '279 26% 15.3%' }`. */
export function cssVariables(): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const [name, value] of Object.entries(colors)) {
    vars[`--${name}`] = value;
  }
  return vars;
}

/** A token as RGB channels from 0 to 1, for WebGL. */
export function rgb01(token: ColorToken): [number, number, number] {
  const [h, s, l] = colors[token]
    .split(' ')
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

/** A token as a hex string, for share images, emails and metadata. */
export function hex(token: ColorToken): string {
  return `#${rgb01(token)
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
