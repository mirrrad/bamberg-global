# Bamberg Global — Brand System (v1)

Coffee-first export/trade brand from India. Premium-but-human, earthy, modern, globally credible. Trusted origin partner for specialty buyers.

## Brand Essence

- Promise: Make Indian coffee easy to buy—without compromising the cup.
- Idea: Origin, with clarity.
- Tone: Quiet confidence. No hype. High signal.
- Audience: Specialty roasters/importers, procurement managers; secondary: partners/investors.
- Values: Traceability by default · Honest timelines · Quality-led selection · Long-term partnership · Operational rigor.
- Personality: Grounded · Precise · Warm · Modern · Trustworthy.
- Do: Lead with specifics, use real data/imagery, keep layouts minimal and calm.
- Don’t: Use luxury hype, neon palettes, gimmicky “farm vibes,” clutter, or guarantees of perfection.

## Voice & Tone (examples)

- Email intro: “Sharing this week’s available lots from Coorg and Wokha—specs, moisture, and shipping windows below.”
- Website hero: “Indian coffee, sourced with clarity. Export-ready lots. Clear specs. Reliable timelines.”
- Product description: “Washed Arabica, 2025 crop. 17/18 screen, 11.2% moisture, dense, clean cup with cocoa and spice.”
- LinkedIn post: “Traceable Indian coffees, documented for export. New microlots cupped at 85+; offer sheet attached.”
- WhatsApp vendor msg: “Hi—booking pickup tomorrow 9:30 AM. Labels printed; grainpro ready. Will share airway bill once loaded.”
- Invoice note: “Thank you. Docs included: invoice, packing list, COO, phytosanitary. ETA: 7–9 days from handoff.”

## Logo Usage

- Master lockup: Primary PNG at `assets/logo/primary.png` (stacked mark + wordmark).
- Secondary lockup: Wordmark-only `assets/logo/wordmark.png` for narrow headers.
- Mini brandmark: Round icon `assets/logo/mini-mark.png` (and SVG `assets/logo/mini-mark.svg`) for favicon, stamps, social avatars.
- Clearspace: At least 1× the symbol’s inner negative space around all sides.
- Minimum sizes: 120px web (full lockup); 18mm print. Mini mark ≥24px.
- Backgrounds: Light/neutral preferred; on busy photos add a warm overlay for contrast.
- 1-color: Use `assets/logo/mini-mark-1c.svg` (Ink #1f2326) or invert to white on dark.
- Don’t: Stretch, skew, add shadows/glows, change colors outside the palette, or place on noisy imagery without an overlay.

## Mini Brandmark Rules

- When: Favicons, social avatars, small badges, stamps, seals, small labels, and when height < 24px.
- Full logo vs mini: Use full lockup in hero, documents, headers; use mini for tight spaces and icons.
- Color: Single-color (Ink or white). Keep sufficient contrast.

## Color Palette (light theme)

- Ink (Text): `#1f2326` — primary text, icons.
- Parchment (BG): `#f4f0e8` — base background.
- Coffee (Anchor): `#6b4a3a` — primary brand accent.
- Leaf (Secondary): `#5f6b55` — sourcing/origin cues.
- Clay (Warm accent): `#b8704e` — buttons/highlights.
- Brass (Premium cue): `#bfa06a` — sparing accents.
- Stone (Neutral): `#d8d2c8` — panels, dividers.
- Fog (Light neutral): `#efeae1` — surfaces, cards.
- Ratios: 70% light neutrals, 20% Ink+Stone, 10% accents (Coffee/Leaf/Clay/Brass).
- Accessibility: Maintain 4.5:1 for body text; use overlays on photos; focus ring 2px Coffee at 30% opacity.

## Typography (Google Fonts)

- Headlines: Fraunces, 600–700. Use for page titles, section headers, key numbers.
- Body/UI: Inter, 400–500. Use for paragraphs, tables, specs, forms, nav.
- Optional mono (data/COA): Space Mono (Google), 400–700 for codes and measurements.
- Line heights: Headings 1.1; body 1.6; UI 1.3.
- Keep to 2 families in most executions; avoid decorative type in formal docs.

## Layout System

- Grid: 12-col desktop (1140–1320 max), 8-col tablet, 4-col mobile. Gutters: 24px/16px/12px.
- Spacing scale (rem): 0.5, 1, 1.5, 2, 3, 4. Sections: 6–8rem vertical.
- Radii: Subtle—6px small, 10px medium, 16px large, 999px for pills.
- Shadows: Soft—`0 10px 24px rgb(0 0 0 / 10%)` for cards; lighter for buttons.
- Lines: 1px Stone for dividers and tables.

## Components (styles/components.css)

- Buttons: Primary Coffee fill, white text; secondary outline Coffee; focus ring 2px Coffee@30%.
- Links: Ink text; underline on hover; focus visible.
- Cards: Stone border, soft shadow, 12–16px radius, 1.25–1.75rem padding.
- Tables: Inter, 14–16px; 1px Stone rows; right-align numbers; zebra with Fog.
- Badges: Pill radius; Coffee or Leaf fill with white text; subtle outline option.
- Callouts: Neutral background (Fog), left rule in Coffee or Leaf; compact.
- Headings/Captions: Fraunces for section titles; Inter small caps for labels.

## Photography & Texture

- Do: Clean origin shots (hands, beds, parchment, landscapes), natural light, process details (jute, grainpro, sample bags, cupping table, roast chips).
- Avoid: Over-saturated filters, heavy HDR, busy collages, generic/non-India stock.
- Treatment: Slight warm grade; add warm overlay for text-on-photo. Keep contrast readable.
- Texture/pattern (optional): Subtle paper or grain at 5–8% opacity; no heavy patterns.

## Icon Style

- Monoline, rounded joins, 1.5–2px stroke, single-color (Ink or Coffee).
- Avoid emoji-style shading; keep geometry simple and export-friendly.

## Applications

- Web: Hero + 3 pillars (Sourcing/Quality/Export); filterable lot cards; each lot uses spec card + story + cup notes + shipping info.
- PDFs: Offer sheet (1–2 pages), cupping report template per lot, invoice/packing list header with stamp/mini mark.
- Packaging/Labels: 1-color stamp version for jute/cartons/sample bags; clear lot code hierarchy (Lot Name > Region > Process > Crop > Net Weight).

## Usage Rules & Guardrails

- Always lead with specifics (crop year, region, process, screen, moisture, density, timelines).
- Keep layouts minimal, colors muted, typography restrained.
- Never claim “best in the world” or “100% perfect”; coffee varies by crop and process.
- Use real data and imagery; avoid gimmicks or clutter.
