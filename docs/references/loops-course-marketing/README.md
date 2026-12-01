# Loops marketing sections: Phase 1 reference

Captured 2026-11-30 from https://loops.so/marketing-email. Publication: **Nov 30, 2026, 10:29 PM UTC**. Scope is original sections **1, 4, 5**, mapped to course sections **1, 2, 3**. This directory contains source documentation and reference assets; none are loaded by the application.

The fresh live fetch has identical selected markup and CSS to the planning capture. The full HTML differs only in a Cloudflare email-protection token in the unrelated footer. Capture timestamps, original URLs, byte counts, and SHA-256 hashes are in [capture.json](capture.json). No application tests, type checks, builds, or browser verification were run.

## Evidence files

| File | Use |
| --- | --- |
| `source/marketing-email.html` | Original response, including inherited shell, CSS, SVG definitions, and SSR heading anchors |
| `source/inline-styles.css` | All inline style blocks in document order, labeled with their source attributes |
| `source/*.mjs` | Immutable page, shared heading behavior, typography presets, and selected icon modules |
| `selected-sections.html` | Only the three selected SSR section subtrees, original numbering retained |
| `selected-rules.css`, `selected-rules.json` | Relevant CSS rules with media/supports ancestry preserved |
| `sections.json` | Original headings, IDs, card links, and renumbered course destinations |
| `source/selected-svg-definitions.svg` | Original referenced SVG definitions with IDs and variable declarations retained |
| `icons/*.svg`, `icons.json` | All 11 card icons resolved to standalone paths, exact 18px size, color, and stroke |
| `font-declarations.json` | Original font declarations in stylesheet order, including Unicode ranges |
| `fonts/*.woff2`, `resolved-fonts.json`, `fonts.css` | Selected font files, source order, hashes, and identical existing-file mappings |
| `heading-links.source.txt`, `motion.json` | Shared heading-link source excerpt and the complete selected motion inventory |

The extraction preserves source evidence, including generated Framer classes. Application components should use local names and inline SVG paths. Do not execute or embed captured JavaScript.

## Resolved layout

The reference page's `<main>` has inline `display:contents`. The effective parent is a full-width flex layout template with centered children, **no selected-section outer maximum width**, and zero vertical gap. The generated main's 1200/810/390px design widths do not constrain these sections in the published DOM.

Each selected section spans the available width, with 24px horizontal padding. Desktop sections use `justify-content:center`, a fixed 320px text column, 64px gap, and a flexible card area capped at 864px. At wide viewports, the combined column widths reach 1248px; the section and its first top border still span the viewport. At narrower desktop widths, the card area shrinks. Implement these actual flex constraints rather than imposing a 1200px or 1248px outer wrapper.

Desktop is ≥1200px, tablet is 810–1199.98px, and phone is ≤809.98px. Desktop/tablet section padding is 64px 24px; phone is 48px 24px. Tablet and phone stack the text above cards, center both blocks, and use a 40px gap. Tablet text is 92% width/max 700px; phone text is 100% width/max 700px. Card areas are 100% width/max 700px on both.

Desktop text is sticky at 120px. At tablet/phone it is relative with no top offset. Each title-and-description group has 14px vertical padding, a 12px gap, and `overflow:hidden`; its heading sub-group has an 8px gap. Text-column outer gaps are 20px for sections 1/5 and 14px for section 4. Section 5's lifecycle link is outside the padded title group, separated by that 20px outer gap.

All desktop/tablet grids use a 16px gap and `grid-auto-rows:minmax(0,1fr)`, so row heights remain equal across each grid. Section 1 has three columns with 200px minimums; sections 4/5 have two with 280px minimums. On phone, sections 1/5 switch to flex columns with natural card heights. Section 4 remains a one-column grid with its 280px minimum and equal-height row behavior. Preserve these differences.

Cards use 20px padding, 14px radius, and 8px gaps between icon, heading, and description. Section 1 has a 1px top border; sections 4/5 do not. Section 1/4 cards have 1px borders; section 5 cards are unbordered. The source renders borders with an absolutely positioned pseudo-element, so **borders do not reduce the content area or add to card/section dimensions**. Match that geometry with an inset border/pseudo-element. Cards clip overflow. There is no card hover lift, border change, or entrance animation.

## Typography and surface

| Element | Source metrics |
| --- | --- |
| Section heading | Newsreader 500, `1.25rem` (20px at the browser's default 16px root), line height 1.25, tracking −0.02em |
| Section description and lifecycle sentence | Inter 400, 17px, line height 1.6, tracking 0 |
| Card heading | Inter 500, 18px, line height 1.4, tracking −0.01em |
| Card description | Inter 400, 15px, line height 1.5, tracking −0.02em |
| Heading-link glyph | Inherits heading family/size/tracking/line height; weight 600 |

The section heading preset has no responsive size overrides. `--framer-root-font-size` is not assigned in the captured page; its fallback is `1rem`. Body's 12px font size does not change the root rem. All selected text enables `"blwf"`, `"cv03"`, `"cv04"`, `"cv09"`, and `"cv11"`. Preserve those settings and normal font style/variation settings locally.

The later Inter 500 declaration (`d3tHna…woff2`) wins for all characters used by these English card headings. The earlier Inter 500 declaration covers additional superscripts/subscripts outside the later range; both declarations and their order are captured. Inter 400 and the earlier Inter 500 are identical to `static/fonts/pricing/inter-400.woff2` and `inter-500.woff2`. Newsreader 500 and final Inter 500 match the earlier course reference's font files. Newsreader 600 and Inter 600 have no identical existing files; they supply the actual hash glyphs rather than a synthesized weight. Use section-specific font family names and only add missing runtime files in Phase 2.

| Token | Light | `prefers-color-scheme:dark` |
| --- | --- | --- |
| Heading/link ink | `#21201c` | `#eeeeec` |
| Descriptions/heading-link muted | `#63635e` | `#b5b3ad` |
| Card surface / gradient start | `#fdfdfc` | `#111110` |
| Border | `#dad9d6` | `#3b3a37` |
| Gradient end | `#f9f9f8` | `#191918` |
| Icon color | `#78716c` | `#78716c` (literal source value) |

The selected sections themselves are transparent. Their parent supplies a vertical 180° page gradient from the surface/start token to the end token. Reproduce that gradient and its color-scheme tokens inside the new three-section group, keeping the existing hero and shell untouched. Its exact sampled color at each original section depends on the full Loops page height, including omitted content; rendered comparison of the shorter group remains a Phase 5 visual item.

The lifecycle sentence uses a regular underlined link in heading ink at 17px, with a 3px underline offset. Its hover/current state keeps the same color and underline. Linked cards are entire same-tab links with no underline. Marketing and the four behavior cards are static. All external destinations and the eight copy-anchor IDs are recorded in `sections.json`.

## Icons

All icons use `viewBox="0 0 24 24"`, rendered 18×18px, stroke width 1.5 in viewBox units, rounded stroke caps/joins, literal `#78716c`, and fill alpha 0 for the translucent silhouette paths. Filled details, such as survey dots, retain their source fill. Every selected invocation has `animated:false`.

| Card | Icon |
| --- | --- |
| Marketing | Megaphone |
| Product | Flow Arrow |
| Transactional | Paper Plane Tilt |
| Product launches | Rocket Launch |
| Product updates | Sparkle |
| Surveys | Chat Circle Dots |
| Seasonal campaigns | Calendar Blank |
| Activation | Check Circle |
| Trial conversion | Hourglass |
| Product update | Same Megaphone as Marketing |
| Winback | Arrow Counter Clockwise |

`icons.json` maps each path set to its exact published module. SVG path IDs are removed only from standalone extracts to avoid duplicate IDs; original paths/IDs remain in the source definition capture.

## Interaction and motion

The page module's selected section override `P` is the shared `Me` wrapper. Its recursive traversal adds copy links to h2–h4 and stops inside existing links. The eight applicable headings are the three section headings, Marketing, Activation, Trial conversion, Product update, and Winback. The six linked card headings have no copy links.

`motion.json` records all triggers, properties, durations, easing, and reduced-motion behavior. The static cards and icons have no motion configuration. Sticky text follows native scroll position; it has no easing or scripted scroll effect. All selected card/lifecycle links explicitly use ordinary navigation with `smoothScroll:false`.

Heading-link CSS initially places `#` 1.15em before a heading, hidden with opacity 0. It appears on heading hover, anchor focus-visible, or copied state. Opacity/color transitions last 120ms ease. The hash pseudo-element has a 150ms ease fade from opacity 0. Anchor hover changes muted to ink unless copied. Focus uses a 2px ink outline, 2px offset, and 4px radius.

Clicking prevents navigation, uses `history.replaceState` to update the hash, and attempts to copy `origin + pathname + hash`. The checkmark feedback appears even if clipboard access is missing or rejects, matching the source. It uses a 1350ms ease opacity animation: 0 at 0%, 1 at 11%, 1 at 89%, and 0 at 100%. The source removes copied state after 1350ms; repeated clicks schedule additional removal timers without restarting the animation while the attribute remains set.

The checkmark is a CSS border shape, width 0.26em, height 0.52em, margin −0.3em 0.15em 0 0.15em, border widths 0 0.085em 0.085em 0, rotated 45°. Reduced motion disables both animations and transitions; feedback remains available for the same timer duration.

The shared clipping check runs on initialization, at 1500ms, and on resize through requestAnimationFrame. It considers a heading's left minus 1.15×font size and ancestors with non-visible overflow. If **any** heading link would clip, it switches **all** links to trailing inline placement. The selected title groups' `overflow:hidden` causes that leading placement to clip, so trailing placement is the source-derived expectation for this group. Keep any placement state scoped to the new group. In trailing placement the anchor is inline-block with width 0 and auto height; `#` gets margin-left 0.3em and the checkmark gets margin-left 0.45em/vertical-align 0.2em. At ≤767px the anchor font size is 0.85em; the leading-only left offset becomes −1em.

Each linked heading has `scroll-margin-top:100px`. After mount, the wrapper waits 600ms and restores the initial hash with `scrollIntoView({block:'start'})` only when scrollY is below 4px. This selected wrapper does not install the hashchange listeners belonging to the shared module's unrelated rich-text wrapper. A single local timer suffices for the group. Clean up local timers/listeners when unmounted.

## Remaining visual items for Phase 5

No browser was used. The source fully specifies content, responsive structure, fonts, paths, links, and motion. Rendered line wrapping, the native sticky behavior in the existing Dinu shell, clipping-driven trailing anchor placement, and the shortened group's inherited gradient still need the user's visual review after integration. These do not authorize browser checks or tests during Phases 1–4.
