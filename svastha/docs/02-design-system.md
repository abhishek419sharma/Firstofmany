# Svastha — Design System

*Phase 1 plan · see it rendered in [`design-specimen.html`](./design-specimen.html) (light and dark)*

## 1. Concept: a modern illustrated manuscript

Each lesson is a **folio** of an illustrated book: warm paper, ink line work, a few natural pigments, and short notes in the margin. It should feel handmade and calm, and stay clean and contemporary enough to read on a phone.

Three rules hold everything together:

1. **Ink carries meaning.** Text, outlines and anything you must perceive are in ink or in a contrast-checked "text" colour.
2. **Pigment carries mood.** Turmeric, indigo, kumkum, neem and sandalwood appear as flat fills inside ink outlines, in highlights and in ornaments, never as the only signal.
3. **Paper carries calm.** Generous space, one idea per folio, no visual noise.

**What we avoid:** galaxy or cosmic backgrounds, glowing auras and lens flares, rainbow gradients (except in the chakra lesson's labelled "Modern view"), stock lotuses on every page, Om symbols as decoration, Buddha heads, clip-art, stock photos, hotlinked images.

**Visual sources:** the fine line work and hatching of Indian miniature painting, the borders (*hāśiyā*) around miniatures, palm-leaf manuscripts (long folios, two string holes, ruled lines), and the shapes of yantras. All of it is redrawn in a restrained, modern way.

## 2. Colour

### 2.1 Pigments

| Token | Pigment | Light | Dark | Used for |
|---|---|---|---|---|
| `paper` | Paper, *kāgaz* | `#FAF6EE` | `#16130F` | Page background |
| `paper-sunk` | Aged paper | `#F2EADB` | `#1E1A15` | Bands, sidebars, quiz area |
| `surface` | Fresh leaf | `#FFFDF8` | `#241F19` | Cards, sheets, popovers |
| `line` | Faint rule | `#E5D9C4` | `#3A3229` | Hairlines, decorative rules |
| `line-strong` | Ruled ink | `#8E7C66` | `#7A6C5B` | Form-control borders (≥ 3:1) |
| `ink` | Lamp-black, *kājal* | `#2A2018` | `#F2E8D8` | Body text, outlines |
| `ink-muted` | Diluted ink | `#5F5246` | `#C9BBA6` | Secondary text |
| `ink-subtle` | Wash | `#8A7A69` | `#9E8F7C` | Icons, large text only |
| `indigo` | Indigo, *nīl* | `#2E3B78` | `#AEB8F4` | Links, primary buttons, focus ring |
| `turmeric` | Turmeric, *haldī* | `#E3A72F` | `#E0AE3A` | Decorative highlight fill (inside ink outlines) |
| `turmeric-strong` | | `#AD7408` | `#E0AE3A` | Progress rings and meaningful marks (≥ 3:1) |
| `turmeric-text` | | `#875700` | `#F0C255` | Research tag text, small highlights |
| `kumkum` | Kumkum, *kuṅkuma* | `#A92E26` | `#F28B7E` | Safety notes, cautions, errors |
| `neem` | Neem leaf, *nimba* | `#46652A` | `#A9C97E` | "Try it today", success, correct answers |
| `sandal` | Sandalwood, *candana* | `#C49A6C` | `#B8925F` | Ornament lines (decorative only) |
| `sandal-strong` | | `#9E7647` | `#B8925F` | Borders that must be seen (≥ 3:1) |
| `sandal-text` | | `#7A5734` | `#D6B48A` | Classical tag text |

Each pigment also has a `-tint` background, used for callouts with the matching `-text` colour on top: `indigo-tint` `#E4E7F4` / `#22263F`, `turmeric-tint` `#FBEFD3` / `#352A12`, `kumkum-tint` `#F8E1DD` / `#3A1E1B`, `neem-tint` `#E5ECD7` / `#232C18`, `sandal-tint` `#F3E6D3` / `#2B2219`.

### 2.2 Dosha colours

Used consistently everywhere: meters, charts, body-map layers, food badges, "For you" boxes.

| Dosha | Character | Graphic (light / dark) | Text (light / dark) | Tint (light / dark) |
|---|---|---|---|---|
| **Vata** | airy blue-violet | `#6A67C0` / `#9A97EE` | `#47449A` / `#B0ADF6` | `#E9E8F7` / `#2A2848` |
| **Pitta** | flame orange-red | `#DD5E26` / `#F5844E` | `#A33D0C` / `#FF9D6B` | `#FCE5D9` / `#3A2318` |
| **Kapha** | deep green-teal | `#1F7F6E` / `#3FB39C` | `#16675A` / `#62CDB8` | `#D9EFEA` / `#16322C` |

A dosha colour always travels with its **icon and name**, so nothing depends on colour vision. The three hues stay distinguishable under the common colour-vision deficiencies because they differ in lightness as well as hue.

### 2.3 Source tags

| Tag | Colour | Icon |
|---|---|---|
| Classical Ayurveda | `sandal-text` on `sandal-tint` | Palm-leaf folio |
| Yoga & Tantra tradition | `indigo` on `indigo-tint` | Yantra (triangle in circle, with a central dot) |
| Modern interpretation | `ink-muted`, dashed border | Nib pen |
| What research says | `turmeric-text` on `turmeric-tint` + evidence dots | Lens |

Evidence dots: ●●● strong · ●●○ moderate · ●○○ limited · ○○○ no good evidence (meaning either not studied, or studied without showing a benefit; the text always says which).

### 2.4 Verified contrast (WCAG 2.2 AA)

Measured with the WCAG relative-luminance formula. Text needs 4.5:1; large text, icons and UI boundaries need 3:1.

| Pair | Light | Dark |
|---|---|---|
| `ink` on `paper` | 14.7 | 15.2 |
| `ink-muted`, worst background | 6.3 | 8.6 |
| `indigo` on `paper` | 9.6 | 9.6 |
| `kumkum` on `paper-sunk` | 5.6 | 7.2 |
| `neem` on `paper-sunk` | 5.5 | 9.3 |
| `turmeric-text` on `paper-sunk` | 5.1 | 10.3 |
| `sandal-text` on `paper-sunk` | 5.4 | 8.8 |
| Vata / Pitta / Kapha text on `paper-sunk` | 6.8 / 5.4 / 5.6 | 8.3 / 8.4 / 9.0 |
| Dosha text on its own tint | 6.7 / 5.3 / 5.6 | 6.7 / 7.1 / 7.1 |
| Tag text on its tint (Classical / Yoga & Tantra / Research) | 5.2 / 8.4 / 5.4 | 7.9 / 7.7 / 8.4 |
| Button text on `indigo` / `kumkum` / `neem` | 10.2 / 6.6 / 6.5 | 9.6 / 7.7 / 10.0 |
| Vata / Pitta / Kapha graphic on `paper` (needs 3:1) | 4.5 / 3.4 / 4.5 | 7.0 / 7.3 / 7.1 |
| `line-strong` on `paper` (needs 3:1) | 3.7 | 3.6 |
| `turmeric-strong` / `sandal-strong` on `paper` (needs 3:1) | 3.6 / 3.7 | 9.0 / 6.4 |

Values are rounded down, never up. `turmeric` and `sandal` (light theme) are below 3:1 by design: they are only ever decorative fills or ornaments inside ink outlines. A contrast test in the test suite re-checks every token pair, so palette edits cannot quietly break AA.

### 2.5 Dark mode: "night manuscript"

Not inverted paper: warm lamp-black pages with paper-coloured ink, pigments lifted in lightness to keep contrast, illustrations re-inked with `currentColor` so line work flips automatically. Themes: System (default), Light, Dark.

## 3. Typography

| Role | Family | Why |
|---|---|---|
| Headings, display, IAST transliteration | **Literata** (400, 600, 400 italic; optical sizes) | A bookish serif drawn for long reading, with real warmth at display sizes and a calm italic that gives IAST (*āyurveda*) a distinct voice. It draws every IAST letter, capitals included, with properly positioned marks |
| Body and interface | **Source Sans 3** (variable) | Humanist and highly readable at small sizes; tabular figures for timers and data; full IAST coverage, so a term in running text never falls back to another font |
| Sanskrit and Hindi (Devanagari) | **Noto Serif Devanagari** (variable) | Complete conjunct support, a calligraphic serif that pairs with Literata; Noto Sans Devanagari is added for Hindi body text when the Hindi edition arrives |

**Why not Fraunces?** It was the first choice for its hand-cut look, but testing the real lesson vocabulary showed that it has no glyphs for ṅ, ṝ and ḹ (they fell back to another font mid-word) and no mark positioning, so the macrons in *ā* and *ī* sat off-centre in the italic. A Sanskrit course cannot ship that. Literata, Source Serif 4, EB Garamond and Noto Serif all passed; Literata won on warmth and reading comfort.

**IAST guard:** a build test opens every font file the app ships and fails if any IAST letter (ā ī ū ṛ ṝ ḷ ḹ ṃ ḥ ṅ ñ ṭ ḍ ṇ ś ṣ and their capitals) is missing from its character map, or if the font has no mark-positioning feature. Content uses IAST only: *ṃ* for anusvāra (never *ṁ*), *ṛ* for vocalic r (never *r̥*); the content linter enforces this and Unicode NFC.

**Loading:** self-hosted through Fontsource (no third-party requests). Latin and Latin-Extended subsets (IAST lives in Latin-Extended), Devanagari loaded only when Devanagari text is on the page (via `unicode-range`), `font-display: swap`, and only Literata 600 (Latin) preloaded. Measured woff2 sizes of the Google Fonts builds, which Fontsource repackages: Literata 400 + 600 + 400 italic about 97 KB for Latin plus 80 KB for Latin-Extended; Source Sans 3 variable 28 KB + 59 KB; Noto Serif Devanagari 124 KB, fetched only on pages with Devanagari. Fallback faces use `size-adjust` and ascent/descent overrides so the swap barely shifts the layout.

**Scale** (mobile → desktop, fluid with `clamp`):

| Token | Size | Weight / leading |
|---|---|---|
| `display` | 2.25 → 3.5 rem | Literata 600 / 1.05 |
| `h1` | 1.9 → 2.75 rem | Literata 600 / 1.1 |
| `h2` | 1.45 → 1.9 rem | Literata 600 / 1.2 |
| `h3` | 1.2 → 1.4 rem | Literata 600 / 1.25 |
| `body` | 1.0625 → 1.125 rem | Source Sans 3 400 / 1.65 |
| `small` | 0.875 rem | 400 / 1.5 |
| `label` | 0.75 rem, 0.08 em tracking, small caps | 600 |

Reading width is capped at about 66 characters. Devanagari is set about 12% larger than the surrounding Latin, with taller line spacing (1.75), so the two scripts look the same size. Sanskrit is never hyphenated.

**A Sanskrit term** always appears the same way: Devanagari (`lang="sa"`), IAST in Literata italic (`lang="sa-Latn"`), a simple pronunciation (e.g. *UHG-nee*), the meaning, and a speak button (Web Speech API, hidden where unsupported).

## 4. Iconography

- **Grid:** 24 × 24 with a 2 px safe margin. **Stroke:** 1.5 px, round caps and joins, `currentColor`. **Fill:** an optional pigment wash at 25–35% opacity inside the outline. Active navigation items use a filled variant.
- **Element icons** are built on their traditional yantra shapes, so the icons themselves teach (Module 15 reveals the connection):
  - Space (*ākāśa*): a circle with a central dot (*bindu*)
  - Air (*vāyu*): a six-pointed star of two interlaced triangles, with a breath line
  - Fire (*agni*): a triangle holding a flame
  - Water (*jala*): a crescent above a wave
  - Earth (*pṛthvī*): a square holding a mountain line
- **Dosha icons:** Vata is a spiral of wind lines; Pitta is a flame with a drop of water at its base; Kapha is a drop of water resting on a stone. These are the same images as the simulator meters (wind, flame, water-earth).
- **Lesson sections:** objectives (compass), hook (*diya* oil lamp), core concept (open book), interactive (hand), for you (mirror), try it today (sprout), tradition vs evidence (balance scale), takeaways (bookmark ribbon), quiz (question mark in a circle).
- **Navigation:** Learn (path), Today (sun over horizon), Practice (seated figure), Glossary (palm leaf with letter), Me (person).

## 5. Illustration

- **Line:** ink, a 1.5 px primary contour and 0.75 px detail, with `vector-effect: non-scaling-stroke` so lines stay fine at any size. Shading uses hatching, as in miniature painting, never gradients (the one exception is a soft radial glow at the heart of a flame).
- **Colour:** at most three pigments per illustration, as flat tints.
- **People:** gender-neutral, gently stylised figures with miniature-painting proportions; respectful, simple clothing; a range of skin tones. Body maps use a neutral clothed silhouette with internal sketches only where needed.
- **Diagrams:** labels in the body sans, with leader lines in `ink-subtle`; every diagram has a visible caption and a text alternative (`role="img"` with `<title>` and `<desc>`, plus a data table for charts).
- **Ornament (a small, fixed set):** palm-leaf section divider, corner ornament for title folios, a fine vine border for cheat sheets and the certificate. Ornaments are `aria-hidden`.
- **Photo placeholders:** where a real photograph would help (identifying a herb), a framed "plate" with a fine border, the caption "Photograph to be added (licensed)" and full descriptive alt text, so a licensed photo can be dropped in later.
- **Engineering:** inline SVG React components, a `viewBox` on everything, `currentColor` for ink, no external references, icons under 2 KB each, and large illustrations split so they can be lazy-loaded.

## 6. Layout

- **Breakpoints:** base 320 · `sm` 480 · `md` 768 · `lg` 1024 · `xl` 1280.
- **Mobile (default):** single column, 16–20 px gutters; a top bar with search and profile; a bottom tab bar (Learn · Today · Practice · Glossary · Me). Lesson navigation (Previous / Next) sits in the thumb zone. Touch targets are at least 44 px.
- **Tablet:** interactives go side by side (controls beside the visualisation).
- **Desktop:** a left rail for navigation, a reading column of about 66 characters, and a right margin for **marginalia**: term glosses and source notes that sit beside the text like a manuscript's commentary (on mobile they become tooltips and bottom sheets).
- **Print:** dedicated print layouts for cheat sheets, My Foods, the plan and the certificate: A4 or Letter, a single page where promised, ink-only friendly, with the disclaimer in the footer.
- **Spacing:** a 4 px base (4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80). **Radii:** 4 (inputs), 10 (cards), 16 (sheets), full (pills). **Elevation:** mostly flat; cards use a hairline plus a faint warm shadow.

## 7. Motion

- **Durations:** 120 ms (micro), 200 ms (UI), 320 ms (panels), 600 ms (illustrations); breath-driven animation follows the breath itself.
- **Easing:** `cubic-bezier(.2,.7,.2,1)` for entrances; `cubic-bezier(.3,.6,.1,1)` for the "paper" transition between folios (a cross-fade with an 8 px slide).
- **Meaningful motion only:** motion shows cause and effect (meters move when inputs change, the flame changes with the agni state, ama settles in the pot). No parallax, no decorative loops. Ambient motion (a slight flame flicker) pauses off-screen.
- **Reduced motion:** honours `prefers-reduced-motion`, plus a manual setting. Movement becomes fades or static states with step buttons; the Breath Pacer switches from a growing circle to colour and count changes; Surya Namaskar and the energy-rising animation become step-through sequences.

## 8. Components

**Shell:** AppShell, TopBar, BottomNav, SideRail, SearchDialog, ThemeToggle, SettingsSheet, SkipLink, Footer (disclaimer).
**Lesson:** FolioPager, ProgressRibbon, LessonTitle, Hook, RichText, Term (tooltip + speak), Marginalia, Diagram frame, InteractiveFrame (title, prompt, reset, text alternative), ForYouBox, TryItToday, EvidencePanel, Takeaways, Quiz (single / multi / true-false / order / match), LessonComplete, CheatSheet (print).
**Data display:** DoshaMeter (wind / flame / water-earth), DoshaBadge, DoshaBar (percentages), TernaryChart, ProgressRing, EvidenceDots, SourceTag, FoodCard, HerbCard (flip), StatTile.
**Input:** Button (primary / secondary / quiet / danger), IconButton, Slider (with value text), Segmented control, Toggle, Chip select, TimePicker, Stepper, the drag-and-drop kit with a keyboard and click alternative.
**Feedback and safety:** SafetyCallout, SafetyGate (contraindication checklist before intense practices), Disclaimer banner, Toast, EmptyState, ErrorBoundary with a friendly reset.
**Interaction kit** (shared engines that keep about 80 interactives consistent): Sorter, Scrubber/Stepper, Hotspot Explorer, Wheel, Meter, Builder (drag to slots), Checker, Timer.

## 9. Accessibility checklist (applies to every screen)

- WCAG 2.2 AA contrast (tested automatically); a visible 2 px focus ring with an offset on every interactive element.
- Fully keyboard-operable, including every drag-and-drop (pick up with Enter, move with the arrow keys, drop with Enter, plus a plain "Add" button alternative).
- Live regions announce simulation results ("Vata rose to 7: cold, dry and moving qualities").
- `lang` attributes on Sanskrit (`sa`) and Hindi (`hi`) text; headings in order; landmarks; skip link.
- No information by colour alone; text alternatives for every diagram; captions and transcripts for spoken guidance.
- No time limits on quizzes; timers are user-controlled and can be paused.
- Respects reduced motion, increased contrast and text zoom up to 200% without loss of content.

## 10. Voice and tone

Warm, simple and concrete, like a good teacher at a kitchen table. Short sentences and everyday examples that alternate between Indian and global settings (chai and porridge, monsoon and a Scandinavian winter). Sanskrit is explained the first time it appears. Claims are tagged honestly; there are no cure claims and no fear-based language about food. The reader is spoken to as "you", and the advice is invitational ("try", "notice"), never prescriptive.
