# Design System Specification

## 1. Overview & Creative North Star: "The Cognitive Playground"
This design system moves away from the sterile, rigid layouts of enterprise software and embraces **The Cognitive Playground**. It is a high-end editorial interpretation of gamified learning—marrying the approachability of a mobile learning app with the sophisticated, layered aesthetics of Microsoft’s Fluent Design. 

The system rejects "template" thinking. Instead of boxed grids, we use **intentional asymmetry**, **overlapping geometry**, and **tonal depth** to guide the learner's eye. We are building an environment that feels alive, where information isn't just displayed—it is curated.

---

## 2. Colors: Tonal Depth & Meaning
We utilize a Material-inspired palette to ensure functional clarity while maintaining a premium feel.

### The Palette
*   **Primary (The Authority):** `primary (#004e9f)` and `primary_container (#0066cc)`. Use these for high-intent actions.
*   **Secondary (The Reward):** `secondary (#7c5800)` and `secondary_container (#fdb700)`. These represent XP, streaks, and achievement.
*   **Tertiary (The Growth):** `tertiary (#005e27)`. Reserved for success states and progress completion.
*   **Neutral (The Canvas):** `background (#f8f9ff)` and `surface_container_lowest (#ffffff)`.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders to section content. Boundaries must be defined solely through background color shifts. For example, a `surface_container_low` sidebar sitting against a `surface` background creates a clean, sophisticated break without the "cheap" look of outlines.

### Surface Hierarchy & Nesting
Treat the UI as a physical stack of semi-opaque materials. 
- **Level 0 (Base):** `surface`
- **Level 1 (Card/Container):** `surface_container_low`
- **Level 2 (Active/Nested Item):** `surface_container_high`
Nesting should feel like "sheets" of color. To move beyond a standard look, use **Glassmorphism** on floating elements (e.g., navigation bars or pop-overs) by applying a 70% opacity to `surface_container` with a `20px` backdrop-blur.

---

## 3. Typography: Editorial Friendliness
By pairing **Plus Jakarta Sans** for headlines and **Be Vietnam Pro** for body text, we create a high-contrast hierarchy that feels both professional and inviting.

*   **Display-LG (3.5rem):** Used for "Big Win" moments or level completions.
*   **Headline-MD (1.75rem):** Used for module titles. This provides the "editorial" anchor.
*   **Title-SM (1rem):** Bold, Be Vietnam Pro. Used for quiz questions to ensure maximum legibility.
*   **Body-MD (0.875rem):** The workhorse for D365 technical descriptions.
*   **Label-MD (0.75rem):** Used for micro-copy and gamified stats (XP, streaks).

---

## 4. Elevation & Depth: The Layering Principle
We do not use standard "drop shadows." We use **Ambient Radiance**.

*   **Tonal Layering:** Achievement cards should live on `surface_container_lowest` (#ffffff) sitting on top of `surface_container` (#e5eeff). This creates a "soft lift."
*   **Ambient Shadows:** For floating modals, use an extra-diffused shadow: `box-shadow: 0 20px 40px rgba(11, 28, 48, 0.06);`. The shadow color is a tinted version of `on_surface`, not pure black.
*   **The Ghost Border:** If a boundary is required for accessibility, use `outline_variant` at **15% opacity**. Never 100%.
*   **Signature Textures:** For the Hero CTA, apply a subtle linear gradient from `primary` to `primary_container` (135deg) to give the button a "jewel" feel that flat colors lack.

---

## 5. Components

### Buttons & Interaction
*   **Primary Action:** `rounded-xl (1.5rem)`, high-contrast `primary` background. Apply a `2px` bottom-offset "press" effect rather than a color change on hover to mimic the tactile feel of a game controller.
*   **Tertiary/Ghost:** Use `on_surface` text with no background. Interaction is signaled by a `surface_variant` soft-glow background on hover.

### Progress & Gamification
*   **The "Thick" Progress Bar:** 16px height with `9999px` radius. Use a dual-tone approach: `surface_container_highest` for the track and a gradient of `primary` to `tertiary` for the fill.
*   **Gamification Icons (Star/Fire/Heart):** These must be flat but use **layered colors**. A "Fire" icon should use `secondary` for the outer flame and `secondary_fixed_dim` for the inner core.

### Feedback States (Quiz Options)
*   **Default:** `surface_container_low` background. No border.
*   **Selected:** `primary_fixed` background with a `2px` `primary` "Ghost Border."
*   **Correct:** `tertiary_container` background with `on_tertiary_container` text.
*   **Incorrect:** `error_container` background with `on_error_container` text.

### Cards & Lists
*   **The Zero-Divider Rule:** Never use horizontal lines to separate list items. Use `spacing-4` (1rem) of vertical white space or alternating tonal shifts (e.g., `surface` to `surface_container_low`).
*   **Card Radius:** Always `xl (1.5rem)` for main containers to maintain the "friendly" DNA.

---

## 6. Do's and Don'ts

### Do
*   **Do** use asymmetrical margins (e.g., 80px left, 40px right) on desktop layouts to create an editorial, magazine-like feel.
*   **Do** allow the background color to bleed through via backdrop-blurs on sticky headers.
*   **Do** use "Plus Jakarta Sans" sparingly—only for high-level anchors.

### Don't
*   **Don't** use pure black (#000000) for text. Always use `on_surface` (#0b1c30).
*   **Don't** use 1px solid borders. If a container feels "lost," increase the background contrast or use an Ambient Shadow.
*   **Don't** use "default" system icons. Icons should have rounded terminals to match the typography's friendly nature.