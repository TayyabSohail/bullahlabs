# UI rules

- Do not use chequered, grid, or other patterned backgrounds on CTAs, cards, dialogs, or other panel surfaces. Keep those surfaces solid; use spacing, typography, borders, and colour for hierarchy instead.
- Stay inside the brand palette from the Bullah Labs brand guideline: Deep Plum `#2A1D31` (`ink`), Soft Blush `#F9F1F2` (page), and Dusty Rose `#D4879A` (`brand`). Use the existing tokens (`band-sky`, `band-peach`, `band-hero`, `brand-soft`, `surface`, `ink`, `brand`, `brand-text`) for hierarchy; never hardcode new hex colours or bring back green.
- Dusty Rose is too light for small text on blush. Use `text-brand-text` for small accent text on light surfaces, and plum (`text-ink` / `text-brand-foreground`) for text on rose fills.
- The logo (`/brand/logo.svg`, `/brand/logo-mark.svg`) only works on light surfaces: its light details are knocked out of the artwork. Never place it on a Deep Plum background.
