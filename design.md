---
name: Lumina Finance
colors:
  surface: '#131314'
  surface-dim: '#131314'
  surface-bright: '#3a393a'
  surface-container-lowest: '#0e0e0f'
  surface-container-low: '#1c1b1c'
  surface-container: '#201f20'
  surface-container-high: '#2a2a2b'
  surface-container-highest: '#353436'
  on-surface: '#e5e2e3'
  on-surface-variant: '#c5c9ac'
  inverse-surface: '#e5e2e3'
  inverse-on-surface: '#313031'
  outline: '#8f9378'
  outline-variant: '#444932'
  surface-tint: '#b0d500'
  primary: '#ffffff'
  on-primary: '#2a3400'
  primary-container: '#caf300'
  on-primary-container: '#596c00'
  inverse-primary: '#536600'
  secondary: '#d3fbff'
  on-secondary: '#00363a'
  secondary-container: '#00eefc'
  on-secondary-container: '#00686f'
  tertiary: '#ffffff'
  on-tertiary: '#3c0090'
  tertiary-container: '#e9ddff'
  on-tertiary-container: '#7829ff'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#caf300'
  primary-fixed-dim: '#b0d500'
  on-primary-fixed: '#171e00'
  on-primary-fixed-variant: '#3e4c00'
  secondary-fixed: '#7df4ff'
  secondary-fixed-dim: '#00dbe9'
  on-secondary-fixed: '#002022'
  on-secondary-fixed-variant: '#004f54'
  tertiary-fixed: '#e9ddff'
  tertiary-fixed-dim: '#d1bcff'
  on-tertiary-fixed: '#23005b'
  on-tertiary-fixed-variant: '#5700c9'
  background: '#131314'
  on-background: '#e5e2e3'
  surface-variant: '#353436'
typography:
  display-lg:
    fontFamily: Lexend
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Lexend
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Lexend
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0em
  label-mono:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-padding-desktop: 40px
  container-padding-mobile: 20px
  gutter: 24px
  section-gap: 80px
---

## Brand & Style
The design system embodies a high-octane, tech-forward financial aesthetic. It targets a modern generation of investors who value speed, precision, and a "cyber-professional" atmosphere.

The style is a sophisticated blend of **Dark Mode Minimalism** and **Glassmorphism**. It utilizes deep, immersive backgrounds to allow high-contrast accents to pop with functional intent. Visual interest is generated through depth, utilizing frosted surfaces and subtle glows rather than heavy textures. The emotional response is one of controlled energy, reliability, and cutting-edge innovation.

## Colors
This design system centers on a "Void and Neon" philosophy.

- **Primary (Electric Lime):** Reserved strictly for primary actions, success states, and critical growth data.
- **Secondary (Neon Cyan):** Used for secondary interactions, info-level data visualization, and interactive links.
- **Background:** A deep, near-black charcoal (#0A0A0B) provides the foundation.
- **Surface:** A slightly lighter grey (#161618) is used for glass cards to ensure contrast against the base void.
- **Functional Colors:** Use Electric Lime for positive trends and a high-saturated Magenta (#FF0055) for negative trends to maintain the high-energy palette.

## Typography
The typography strategy balances geometric personality with systematic legibility.

- **Headlines:** Lexend is used for its friendly yet technical geometric construction. Bold weights are preferred to anchor the layout.
- **Body:** Inter provides a neutral, highly readable foundation for complex financial data and long-form text.
- **Data & Labels:** JetBrains Mono is introduced for numerical data, tickers, and small labels to evoke a developer-centric, precise financial tool feel.
- **Scaling:** Headlines reduce by approximately 25% on mobile devices to maintain vertical rhythm without overwhelming the viewport.

## Layout & Spacing
The layout follows a **Fluid Grid** model with generous white space (or "dark space") to prevent data density from feeling overwhelming.

- **Grid:** A 12-column grid on desktop, transitioning to a 4-column grid on mobile.
- **Rhythm:** An 8px base unit drives all spacing decisions.
- **Margins:** Large outer margins (40px+) on desktop focus the user's eye on the central "Glass" dashboard modules.
- **Adaptation:** On mobile, padding is halved, and horizontal scrolling "carousels" are preferred for data cards to keep the vertical scan clear.

## Elevation & Depth
Depth is created through **Glassmorphism** and light-based hierarchy rather than traditional drop shadows.

- **Surface Layers:** Use a semi-transparent fill (e.g., `rgba(22, 22, 24, 0.7)`) with a `backdrop-filter: blur(20px)`.
- **Borders:** Instead of shadows, use 1px "inner-glow" borders. These should be top-weighted with a slight gradient from high-opacity white (0.1) to transparent.
- **Accent Glows:** High-priority elements (like an active trading card) may feature a subtle, soft outer glow in the Primary color (#D4FF00) with a 30px blur and very low (10%) opacity.
- **Active State:** Elements elevate by increasing the backdrop blur intensity and border brightness.

## Shapes
The shape language is "Squircle-based" and modern.

Standard components use a **0.5rem (8px)** corner radius to feel approachable but structured. Large dashboard containers and cards should use **1rem (16px)** to emphasize the glass sheet metaphor. Buttons should remain consistent with the 8px radius; avoid full pills to maintain a professional, architectural feel.

## Components
- **Buttons:** Primary buttons use a solid Electric Lime fill with black text for maximum contrast. Secondary buttons use a "Ghost" style with the Neon Cyan border and text.
- **Cards:** All cards must utilize the glassmorphic treatment (blur + transparent stroke). Content inside cards should have a minimum of 24px internal padding.
- **Inputs:** Fields are dark-filled (#0A0A0B) with a subtle 1px border that illuminates in Neon Cyan when focused.
- **Chips/Badges:** Use JetBrains Mono for text inside badges. Positive percentage changes are Electric Lime; negative are Magenta.
- **Data Visualization:** Line charts should use vibrant gradients (e.g., Neon Cyan to Tertiary Purple) with a soft glow effect on the path.
- **Lists:** Use subtle horizontal dividers with 5% opacity white; avoid heavy lines that break the fluid glass aesthetic.
