# OfficeJok Design System

## Overview

OfficeJok's brand language is cinematic editorial — closer to a luxury-magazine spread than a typical corporate site. The base canvas is **near-black** (`--canvas` — #181818) holding pure white display type. The single brand voltage is **Rosso Corsa** (`--primary` — #da291c), used scarcely on primary CTAs, the brand mark, and race-position highlights.

Type runs **FerrariSans** (substituted with **Inter** at weight 500 — see Caveats) as the single sans family. Display weight stays at 500 — never bold. CTA labels render uppercase with generous tracking.

The brand's strongest visual signature is the **full-bleed cinematic hero photograph** — no chrome competing with imagery. Headlines float over the bottom of the photo or sit in a tight band beneath.

**Sources provided:** Brand guidelines document (text). No Figma links, no codebase, no logo files were provided.

---

## CONTENT FUNDAMENTALS

- **Tone:** Confident, editorial, sparse. The brand never shouts.
- **Casing:** CTA labels and nav items are UPPERCASE. Headlines use title case or sentence case depending on context — never all-caps display.
- **Voice:** Third-person brand authority. Never "we" or "you" in display headlines; product is the subject.
- **Copy length:** Short. One tight headline + one sentence of body at most per card. Spec surfaces go even shorter — numbers speak.
- **Emoji:** Never used.
- **Numbers:** Displayed prominently in specs (80px / weight 700). Raw, unadorned.

---

## VISUAL FOUNDATIONS

**Colors:** Near-black (#181818) base canvas. Single accent: Rosso Corsa (#da291c) for primary CTAs only. White (#fff) for display ink. Mid-grey (#969696) for body text. No other brand colors in the automotive palette (Hypersail yellow is scoped to the sailing sub-brand only).

**Typography:** Single sans family (FerrariSans / Inter substitute). Display at 500 weight, 80px with −1.6px letter-spacing. Body at 400 weight, 14px. CTA labels at 700 weight, uppercase, 1.4px tracking. Display weight never bold — the photography carries the visual weight.

**Backgrounds:** Full-bleed cinematic photography is the primary depth treatment. Dark canvas (#181818) for body bands. White (#fff) editorial bands used in preowned / pricing surfaces only. No repeating patterns, no textures, no decorative gradients on canvas (only within accent bands and CTA internals).

**Animation:** Not specified in guidelines. Assumed subtle — no bounces, no aggressive transitions. Fade + translate on entrance where used.

**Hover states:** Not documented (per brand guidelines). No hover state changes are authored in this system.

**Press states:** Rosso Corsa darkens to #b01e0a on active.

**Borders:** Hairlines only — 1px. #303030 on dark, #d2d2d2 on light. Never 2px+.

**Shadows:** Single soft tier only — `0 4px 8px rgba(0,0,0,0.1)` for hovered cards. No shadow stacks.

**Transparency / Blur:** Outline CTAs use transparent background with 1px border. No blur effects documented.

**Corner radii:** Sharp 0px on every CTA, card, and band. This is the dominant and defining shape. Pill (9999px) reserved for badge labels only. Form inputs at 4px.

**Cards:** No rounding, no shadow by default. Hairline border on dark. Elevated via brightness-step (#303030 vs #181818). Photography fills top edge-to-edge.

**Imagery color:** Cinematic — warm, deep, saturated car photography. No grain, no b&w documented. Art-directed per breakpoint.

**Spacing:** Explicit 8px ladder from 4px to 128px (named xxxs → super). Never ad-hoc px values.

**Layout:** Max 1280px editorial width. Hero photography full-bleed. 12-column grid. 

---

## ICONOGRAPHY

No icon system, icon font, or SVG icon set was provided in the source materials. The brand guidelines make no mention of a specific icon library. No icons have been copied into `assets/`.

**Recommendation:** Request icon assets or specify the icon library (e.g. Lucide, Heroicons) to include in a future iteration.

---

## CAVEATS

- **FerrariSans is a licensed typeface** and was not provided. **Inter** (Google Fonts, weight 400/500/600/700) is used as the documented substitute throughout. Request the actual font files (OTF/WOFF2) for production use.
- **No logo or brand mark was provided.** The brand name is rendered in plain type wherever a mark would appear. Do not reconstruct the brand mark — request vector assets.
- **No Figma access, codebase, or visual assets were provided.** This system is built from the brand guidelines document alone. Image placeholders are used throughout; replace with licensed photography.
- **Animation timings** (hero parallax, livery band entrance) are out of scope per guidelines.
- **Form validation states** beyond focus not defined.

---

## FILE INDEX

```
styles.css                  Root CSS entry point (@import list only)
tokens/
  colors.css                Color custom properties
  typography.css            Type scale + @font-face reference
  spacing.css               Spacing + radius tokens
guidelines/
  colors-brand.card.html    Brand & accent color swatches
  colors-surface.card.html  Surface color swatches
  colors-text.card.html     Text color swatches
  colors-semantic.card.html Semantic color swatches
  type-display.card.html    Display type specimens
  type-body.card.html       Body + UI type specimens
  spacing.card.html         Spacing token scale
  shapes.card.html          Border radius scale
components/
  buttons/
    Button.jsx              Primary / outline / tertiary button
    Button.d.ts
    Button.prompt.md
    buttons.card.html
  navigation/
    TopNav.jsx              Top navigation bar
    TopNav.d.ts
    TopNav.prompt.md
    navigation.card.html
  cards/
    FeatureCard.jsx         Photo card + light card
    FeatureCard.d.ts
    FeatureCard.prompt.md
    cards.card.html
  badge/
    Badge.jsx               Pill badge
    Badge.d.ts
    Badge.prompt.md
    badge.card.html
  spec/
    SpecCell.jsx            Technical spec + race position
    SpecCell.d.ts
    SpecCell.prompt.md
    spec.card.html
  forms/
    TextInput.jsx           Text input (dark + light)
    TextInput.d.ts
    TextInput.prompt.md
    forms.card.html
  hero/
    HeroBand.jsx            Cinema hero band
    HeroBand.d.ts
    HeroBand.prompt.md
    hero.card.html
  editorial/
    LiveryBand.jsx          Rosso Corsa accent band
    CTABand.jsx             Pre-footer CTA band
    Footer.jsx              Dark footer
    editorial.card.html
assets/                     Logos, images (none provided — see Caveats)
ui_kits/
  marketing/
    index.html              Marketing site interactive prototype
SKILL.md                    Agent skill manifest
```

---

## INTENTIONAL ADDITIONS

- **`CTABand`** and **`Footer`** grouped under `editorial/` alongside `LiveryBand` for logical co-location — no source component library was provided to constrain the grouping.
