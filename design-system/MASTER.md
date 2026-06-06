# Design System — Porto Pranawa

> This file will be populated by the UI/UX Pro Max skill.
> Run `uipro init --ai antigravity` to generate the full design system.

## Color Palette

- **Background:** `#0a0a0a` (deep dark)
- **Surface:** `#111111` (card backgrounds)
- **Accent:** Blue-to-purple gradient (`#3b82f6` → `#8b5cf6`)
- **Text Primary:** `#fafafa`
- **Text Secondary:** `#a1a1aa`
- **Border:** `#27272a`

## Typography

- **Font:** Inter / Geist (loaded via `next/font`)
- **Headings:** Bold, gradient text effects
- **Body:** Regular weight, line-height 1.6–1.8

## Spacing

- Max content width: `1200px`
- Section padding: `96px` vertical, `24px` horizontal
- Card padding: `24px`

## Animation Principles

- Duration: ≤300ms for UI interactions
- Easing: Custom cubic-bezier or spring (no default CSS easing)
- Only animate `transform` and `opacity`
- Respect `prefers-reduced-motion`
