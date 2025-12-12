# Design System - Bamberg Global

**Last Updated:** 2025-01-XX  
**Status:** Refactoring in Progress

## Design Tokens

### Colors

#### Primary Brand Colors

- **Primary Brown:** `#8b4513` (SaddleBrown) - Main brand color
- **Primary Brown Hover:** `#a0522d` (Sienna) - Hover state
- **Primary Brown Light:** `#8b6a55` - Lighter variant for accents

#### Neutral Colors

- **Text Primary:** `#2f2f2f` - Main text color
- **Text Secondary:** `#333333` - Secondary text
- **Text Muted:** `#666666` - Muted/secondary text
- **Background White:** `#ffffff` - Main background
- **Background Light:** `#f8f8f8` - Light background
- **Background Lighter:** `#fafafa` - Very light background

#### Semantic Colors

- **Success Green:** `#90ee90` - Success states
- **Success Green Dark:** `#2d5016` - Success text
- **Success Green Light:** `#e8f5e9` - Success background
- **Warning Yellow:** `#fff5ea` - Warning/Applied states
- **Warning Border:** `#d6a36c` - Warning border

#### Overlay Colors

- **Overlay Dark:** `rgb(0 0 0 / 75%)` - Dark overlays
- **Overlay Medium:** `rgb(0 0 0 / 60%)` - Medium overlays
- **Overlay Light:** `rgb(0 0 0 / 40%)` - Light overlays
- **Overlay Gradient Start:** `rgb(14 18 20 / 72%)` - Gradient start
- **Overlay Gradient End:** `rgb(14 18 20 / 85%)` - Gradient end

#### Floating Action Colors

- **Phone Blue:** `#4a90e2` - Phone button
- **Phone Blue Hover:** `#3a7bc8` - Phone button hover
- **Email Ochre:** `#d4a574` - Email button
- **Email Ochre Hover:** `#c8965a` - Email button hover
- **WhatsApp Green:** `#25d366` - WhatsApp button
- **WhatsApp Green Hover:** `#20ba5a` - WhatsApp button hover

### Typography

#### Font Families

- **Primary Serif:** `'DM Serif Display', Georgia, 'Times New Roman', serif` - Headings
- **Primary Sans:** `Manrope, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif` - Body text
- **Accent Sans:** `Quicksand, Manrope, system-ui, sans-serif` - Buttons, nav links
- **Handwritten:** `Kalam, 'Comic Sans MS', cursive` - Decorative (use sparingly)

#### Font Sizes

- **H1:** `clamp(2.6rem, 5.5vw, 4.8rem)` - Hero titles
- **H2:** `clamp(2.8rem, 5vw, 3.6rem)` - Section headings
- **H3:** `clamp(1.8rem, 3vw, 2.4rem)` - Sub-section headings
- **H4:** `clamp(1.4rem, 2vw, 1.8rem)` - Component headings
- **Body Large:** `1.4rem` - Large body text
- **Body:** `1.15rem` - Standard body text
- **Body Small:** `0.95rem` - Small body text
- **Eyebrow:** `0.82rem` - Section labels

#### Font Weights

- **Light:** `300`
- **Regular:** `400`
- **Medium:** `500`
- **Semibold:** `600`
- **Bold:** `700`

#### Line Heights

- **Tight:** `1.05` - Large headings
- **Normal:** `1.1` - Headings
- **Comfortable:** `1.6` - Body text
- **Loose:** `1.7` - Extended reading
- **Very Loose:** `1.8` - Long form content

### Spacing

#### Padding

- **XS:** `0.5rem` (8px)
- **SM:** `1rem` (16px)
- **MD:** `1.5rem` (24px)
- **LG:** `2rem` (32px)
- **XL:** `3rem` (48px)
- **XXL:** `4rem` (64px)
- **Section:** `6rem` (96px) - Section padding
- **Section Large:** `8rem` (128px) - Large section padding

#### Margins

- **XS:** `0.5rem` (8px)
- **SM:** `1rem` (16px)
- **MD:** `1.5rem` (24px)
- **LG:** `2rem` (32px)
- **XL:** `3rem` (48px)

#### Gaps

- **XS:** `0.5rem` (8px)
- **SM:** `1rem` (16px)
- **MD:** `1.5rem` (24px)
- **LG:** `2rem` (32px)
- **XL:** `3rem` (48px)

### Border Radius

- **Small:** `8px` - Small elements
- **Medium:** `12px` - Cards, buttons
- **Large:** `16px` - Large cards
- **Pill:** `999px` - Fully rounded (buttons)

### Shadows

- **Small:** `0 4px 12px rgb(0 0 0 / 15%)` - Subtle elevation
- **Medium:** `0 10px 24px rgb(0 0 0 / 15%)` - Cards, buttons
- **Large:** `0 20px 60px rgb(0 0 0 / 40%)` - Modals, overlays
- **Hover:** `0 12px 28px rgb(0 0 0 / 20%)` - Hover states

### Transitions

- **Fast:** `0.2s ease` - Quick interactions
- **Normal:** `0.3s ease` - Standard transitions
- **Slow:** `0.6s ease` - Animations

### Breakpoints

- **Mobile:** `480px`
- **Tablet:** `768px`
- **Desktop:** `900px`
- **Large Desktop:** `1200px`

## Component Patterns

### Buttons

- Primary: Brown background, white text
- Secondary: Transparent, brown border and text
- Outline: Transparent, white border and text (for dark backgrounds)
- Translucent: Semi-transparent overlay (for image backgrounds)

### Cards

- Background: White or light gray
- Border: Light gray or none
- Border Radius: 12px or 16px
- Shadow: Medium shadow
- Padding: 1.5rem - 2.5rem

### Sections

- Background: White, image, or gradient overlay
- Padding: 6rem - 8rem vertical
- Max Width: 1200px container

## Consistency Checklist

- [ ] All colors use design tokens
- [ ] All fonts use defined font families
- [ ] All spacing uses consistent scale
- [ ] All buttons follow button patterns
- [ ] All cards follow card patterns
- [ ] All images have consistent styling
- [ ] All text follows typography scale
- [ ] All shadows use defined shadow tokens
- [ ] All transitions use consistent timing
