# Design Brief

## Direction

**Nehdo Kathiyawadi Restaurant** — Premium rustic restaurant landing celebrating authentic village cooking with dark warm aesthetics, geometric traditional motifs, and editorial magazine-quality composition.

## Tone

Organic, deeply human warmth executed as maximalist editorial (not chaos). Dark charcoal backgrounds evoke traditional village spaces lit by clay lamps; rust and mustard accents pop like traditional clay cooking vessels and spices. Every detail serves the narrative.

## Differentiation

Geometric Gujarati border patterns and peacock motifs subtly integrated into structural layout—not external graphics. Warm cream card text on dark backgrounds reads like handwritten menu cards. Typography hierarchy uses serif display (Lora) for cultural warmth, humanist sans for accessibility.

## Color Palette

| Token      | OKLCH          | Role                           |
| ---------- | -------------- | ------------------------------ |
| background | 0.14 0.015 50  | Dark warm charcoal (dark mode) |
| foreground | 0.92 0.01 60   | Warm light text                |
| card       | 0.18 0.018 50  | Slightly elevated dark card    |
| primary    | 0.72 0.17 30   | Warm rust/terracotta CTA      |
| accent     | 0.68 0.15 60   | Mustard yellow highlights     |
| muted      | 0.22 0.02 50   | Soft secondary bg              |

## Typography

- Display: **Lora** — warm serif for hero titles, section headings, cultural resonance
- Body: **DM Sans** — humanist sans for menu items, descriptions, excellent Gujarati fallback
- Scale: hero `text-5xl md:text-7xl font-bold tracking-tight`, h2 `text-3xl md:text-5xl font-bold`, label `text-sm font-semibold uppercase tracking-widest`, body `text-base md:text-lg leading-relaxed`

## Elevation & Depth

Card-based hierarchy with warm shadows; dark backgrounds establish depth. Header fixed with bottom border accent, content sections alternate dark with subtle overlay, footer deep charcoal. Shadows warm (rust-tinted), never cool.

## Structural Zones

| Zone        | Background            | Border                      | Notes                          |
| ----------- | --------------------- | --------------------------- | ------------------------------ |
| Header      | `bg-background/95`    | `border-b-primary`          | Sticky, warm accent underline  |
| Hero        | `gradient-warm`       | —                           | Full-width illustrated bg      |
| Content     | Alternating dark      | `border-t-primary` per sect  | 3-section color alternation    |
| Cards       | `bg-card`             | `border-accent` top         | Rounded corners, warm shadows  |
| Footer      | `bg-background`       | `border-t-primary`          | Traditional texture pattern    |

## Spacing & Rhythm

Spacious density (breathing room for rural aesthetic): sections 64px apart, card padding 24px–32px, micro-spacing 4px–8px. Mobile-first: 16px gutters (375px), 24px (768px), 32px (1024px+).

## Component Patterns

- **Buttons**: Warm rust primary (`bg-primary`), cream text, rounded 8px, hover scale 105% + shadow-elevated
- **Cards**: Dark background, warm border-top accent, rounded 12px, shadow-warm on hover
- **Badges**: "Fresh Today" yellow/mustard, rounded full, small caps uppercase
- **CTA sections**: Hero buttons "View Menu" and "Today's Menu" large bold serif headings above

## Motion

- **Entrance**: fade-in 0.5s, staggered for menu cards (slide-up 0.6s)
- **Hover**: button scale 105%, card shadow elevation, smooth text color shift
- **Decorative**: subtle peacock pattern rotation (2s loop) in footer background

## Constraints

- Dark mode primary (light mode fallback defined but not emphasized)
- No external CDNs—bundled fonts only (Lora, DM Sans, Geist Mono)
- OKLCH colors exclusively, no hex/rgb literals in components
- Geometric borders as CSS patterns, not image imports
- Mobile-first: test at 375px, 768px, 1024px+ viewports
- Gujarati Unicode support verified in all text nodes

## Signature Detail

Warm-tinted shadows and a subtle dashed border accent using `--accent` color create a haptic, handcrafted feeling—as if clay and hemp textures are woven into the digital layout.
