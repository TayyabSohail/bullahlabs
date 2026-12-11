import type { Config } from 'tailwindcss';
import plugin from 'tailwindcss/plugin';
import animate from 'tailwindcss-animate';

import { CONSCIOUS_THEME_SELECTOR, cssVariables } from './src/styles/colors';

/** A colour utility backed by a token from src/styles/colors.ts. */
const token = (name: string) => `hsl(var(--${name}) / <alpha-value>)`;

export default {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--line) / var(--line-alpha))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        brand: {
          DEFAULT: 'hsl(var(--brand) / <alpha-value>)',
          2: 'hsl(var(--brand-2) / <alpha-value>)',
          soft: 'hsl(var(--brand-soft) / <alpha-value>)',
          strong: 'hsl(var(--brand-strong) / <alpha-value>)',
          foreground: 'hsl(var(--brand-foreground) / <alpha-value>)',
          text: 'hsl(var(--brand-text) / <alpha-value>)',
        },
        surface: {
          DEFAULT: 'hsl(var(--surface) / <alpha-value>)',
          2: 'hsl(var(--surface-2) / <alpha-value>)',
        },
        line: 'hsl(var(--line) / var(--line-alpha))',
        warm: 'hsl(var(--warm) / <alpha-value>)',
        ink: {
          DEFAULT: 'hsl(var(--ink) / <alpha-value>)',
          2: 'hsl(var(--ink-2) / <alpha-value>)',
        },
        // Neutrals come from the tokens too, so even `text-white` and
        // `border-black/20` are defined in one place.
        // Primary buttons. Same as brand on the Bullah Labs site; Golden
        // Amber on the Conscious AI page, where brand is the rose.
        action: {
          DEFAULT: token('action'),
          foreground: token('action-foreground'),
        },
        band: {
          sky: token('band-sky'),
          peach: token('band-peach'),
          hero: token('band-hero'),
        },
        white: token('white'),
        black: token('black'),
        device: { DEFAULT: token('device'), 2: token('device-2') },
        metal: {
          DEFAULT: token('metal'),
          2: token('metal-2'),
          3: token('metal-3'),
        },
        reddit: {
          DEFAULT: token('reddit'),
          strong: token('reddit-strong'),
          soft: token('reddit-soft'),
          tint: token('reddit-tint'),
        },
        discord: {
          DEFAULT: token('discord'),
          strong: token('discord-strong'),
          soft: token('discord-soft'),
          tint: token('discord-tint'),
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'var(--radius)',
        sm: 'var(--radius)',
      },
      boxShadow: {
        mockup:
          '0 1px 0 hsl(var(--foreground) / 0.04), 0 40px 80px -30px hsl(var(--foreground) / 0.3)',
        glow: '0 20px 60px -20px hsl(var(--brand) / 0.5)',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'in-out-quart': 'cubic-bezier(0.76, 0, 0.24, 1)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'bl-float': {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -10px, 0)' },
        },
        'bl-spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
        // A highlight that sweeps across a control, then rests.
        'bl-shine': {
          '0%': { transform: 'translateX(-180%) skewX(-18deg)' },
          '28%, 100%': { transform: 'translateX(420%) skewX(-18deg)' },
        },
        // Two quick hops, then a long rest.
        'bl-nudge': {
          '0%, 14%, 100%': { transform: 'translateY(0)' },
          '4%, 11%': { transform: 'translateY(-4px)' },
          '7%': { transform: 'translateY(1px)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        float: 'bl-float 7s ease-in-out infinite',
        'spin-slow': 'bl-spin-slow 24s linear infinite',
        shine: 'bl-shine 4.5s cubic-bezier(0.4, 0, 0.2, 1) infinite',
        nudge: 'bl-nudge 5s ease-in-out infinite',
      },
      fontFamily: {
        sans: 'var(--font-sans)',
        display: 'var(--font-display)',
        mono: 'var(--font-mono)',
        geist: 'var(--font-sans)',
      },
      fontSize: {
        'display-xl': [
          'clamp(2.6rem, 5.8vw, 5.5rem)',
          { lineHeight: '1.02', letterSpacing: '0.02em' },
        ],
        'display-lg': [
          'clamp(2.25rem, 5vw, 4.5rem)',
          { lineHeight: '1.02', letterSpacing: '-0.02em' },
        ],
        'display-md': [
          'clamp(1.9rem, 4vw, 3.5rem)',
          { lineHeight: '1.05', letterSpacing: '-0.02em' },
        ],
        'display-sm': [
          'clamp(1.5rem, 2.8vw, 2.25rem)',
          { lineHeight: '1.1', letterSpacing: '-0.015em' },
        ],
      },
    },
  },
  plugins: [
    animate,
    // Every colour token from src/styles/colors.ts as a CSS variable.
    plugin(({ addBase }) => {
      addBase({ ':root': cssVariables() });
      // The Conscious AI page renders a [data-brand='conscious'] marker; while
      // it is on screen the whole document takes the Conscious AI values.
      addBase({ [CONSCIOUS_THEME_SELECTOR]: cssVariables('conscious') });
    }),
  ],
} satisfies Config;
