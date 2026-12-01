# Loops marketing extras: Phase 1 reference

Captured 2026-11-30 from https://loops.so/marketing-email, published **Nov 30, 2026, 10:29 PM UTC**, optimized **2026-11-30T22:29:56.985Z**. Scope: the free-start card, lower marketing FAQ, and closing CTA, in that order. These files are reference documentation; do not load the captured JavaScript in the application.

The fresh HTTP response's selected markup and every inline stylesheet are identical to the planning response. The full HTML differs only in the unrelated footer's Cloudflare email-protection token. Keep the plan's exact Loops wording and links. No application edits, tests, type checks, builds, browser checks, or reference-runtime execution occurred in Phase 1.

## Evidence

| File | Purpose |
| --- | --- |
| `capture.json` | Capture timestamps, URLs, provenance, byte counts, SHA-256 hashes, and planning/live differences |
| `source/marketing-email.html` | Full original response, with inherited shell and original SVG definitions |
| `source/inline-styles.css` | All style blocks, in source order and labeled with their attributes |
| `selected-sections.html` | The three original section subtrees, including source responsive SSR variants |
| `selected-rules.css`, `selected-rules.json` | Relevant selectors and declarations with original media/supports ancestry and source order |
| `sections.json` | Exact heading/body/fact/FAQ text, inline typography, section attributes, and resolved course destinations; repeated SSR copy deduplicated |
| `typography.json`, `palette.json`, `layout.json` | Effective selected text metrics, light/dark colors, and responsive geometry |
| `motion.json` | Triggers, state changes, timings, easing, source reduced-motion settings, and local port requirements |
| `action-button.source.mjs` | Button definition, variant/size constants, shadows, easing, arrow paths; excerpt only |
| `faq-and-icons.source.mjs` | FAQ variants, state cycle, transition, icon definitions; excerpt only |
| `heading-links.source.txt` | Unchanged shared heading-copy definition, reused from the earlier reference |
| `icons/*.svg` | Source plus/minus paths at 20px and the pricing arrow at 14px, with duplicate path IDs removed |
| `font-declarations.json`, `resolved-fonts.json`, `fonts.css`, `fonts/*.woff2` | Source font declarations/order/ranges, selected assets and existing runtime mappings |
| `source/*.mjs` | Immutable page, components, presets, shared module, button bundle, entry, and the relevant Framer/Motion runtime source |

Source modules are retained whole so excerpts can be interpreted in context. `toplevel-deps` exports `wt` as `at` (button initialization) and `ht` as `it` (button component). The free card and closing CTA import these symbols. Button source is unchanged from the earlier extracted hero reference. `shared` owns both `n9wNILLCe` (free-card/FAQ introduction), `RBpIXwqhJ` (CTA description), and `uclRxYHRM` (FAQ answers); these presets do not require separate modules. `i5no3xVqO` supplies the disabled CTA eyebrow, not its description.

## Effective shell and geometry

The page main has `display:contents`. Its inherited layout template supplies a full-width vertical gradient with centered children and zero gap. Source design widths of 1200/810/390px do not constrain the published main. Each selected section fills the available width; section top borders span that width. Reproduce the gradient locally across the new group while preserving the existing hero and steps. Its sampled colors depend on the original full-page height; rendered sampling on the shorter course page remains a user visual-review item.

Main breakpoints are desktop **≥1200px**, tablet **810–1199.98px**, and phone **≤809.98px**. Additional FAQ text breakpoints retain their exact separate media queries below. Source borders are absolutely positioned inset pseudo-elements: they do not add to dimensions or reduce content space. Use inset borders or equivalent pseudo-elements locally.

### Free-start card

Outer `.framer-gdgny6`: column, centered, full width, 20px gap, padding **32px 24px**; phone **24px**. Its component container `.framer-1yek69w-container` is width 100%, max-width **1248px**. Page inline settings override the component's nominal width/max-width 700px with width/max-width 100%.

The card has a **16px radius**, inset 1px border, and **180° gradient from `#f1f0ef` to `#f9f9f8`** (dark `#222221` to `#191918`). It clips overflow. Desktop/tablet: grid `repeat(auto-fill,minmax(520px,1fr))`, auto rows min-content, column gap **64px**, row gap **32px**, padding **56px 40px**. Both children align to the start. Copy: column, 20px gap, full available width, paragraph max-width **640px**. Registration button container is intrinsic width.

Facts: grid `repeat(auto-fill,minmax(240px,1fr))`, column gap **32px**, row gap **28px**, auto rows min-content. Every fact is a column with **6px gap**, **14px top padding**, and an inset 1px top divider in the common border color. Values and labels fill their grid cell.

Phone variant: card becomes a start-aligned flex column, **24px gap**, padding **32px 24px**. Copy and button are full width; facts use `repeat(auto-fill,minmax(120px,1fr))`, retaining their 32px/28px gaps.

Preserve auto-fill behavior rather than replacing either grid with a fixed two-column layout. For example, with a normal full-width page and default box sizing, the main card can have two columns at viewport widths ≥1232px; at 1200px it stacks and its facts can occupy four columns. Tablet fact count varies with available width. Phone facts also vary: a 390px viewport yields two columns, while wider phones can yield three or four. These are calculations from the captured constraints, not browser observations.

### Lower marketing FAQ

Outer `.framer-18qqy6j`: inset 1px top border, full width, clipped overflow, desktop row aligned to the top/center, **64px gap**, padding **64px 24px 96px**. Introduction `.framer-14ias2e`: column, start aligned, **28px gap**, width/max-width **320px**, sticky **top:120px**. Its title and paragraph are full-width, max 700px, with no added padded title group.

Accordion `.framer-1w10sv5`: flexible width (`flex:1 0 0`, nominal width 1px), max-width **864px**, column, **8px gap**. Tablet/phone outer layout stacks and centers the blocks with **28px gap**. Introduction becomes relative, no top offset, max-width **700px**; tablet width **92%**, phone **100%**. Accordion becomes nonflexing width 100%, max **700px**. Phone outer padding **48px 24px 72px**.

Each item: width 100%, natural height, inset 1px border, **12px radius**, surface color `#fdfdfc` (dark `#111110`), clipped overflow, padding **22px 24px**. Question row: full-width flex row, center aligned, **14px gap**, flexible question and fixed **20×20px** icon. Open item has **14px gap** before its full-width answer. Closed item has **0px gap**, answer height **0**, answer opacity **0**. Open answer is natural height and opacity **1**.

The page explicitly sets all seven items to `CIni9EISH` (**Closed**), overriding the component's default Open variant. Each item cycles independently between Closed and `fGIDwAQIc` (**Open**). There is no exclusive accordion controller. Answers are plain text, with no links. Use the exact seven pairs from `sections.json`/the plan; do not display their documentation numbers.

Only this new section's heading gets a copy anchor, ID **`frequently-asked-questions`** and `scroll-margin-top:100px`. Its introduction does not have the steps' hidden padded title group. The FAQ outer section itself clips, so placement is determined against that ancestor and the viewport. Keep source leading placement when it fits; switch to trailing when clipping is detected. Do not assume the steps' trailing result also applies here.

### Closing CTA

Outer `.framer-14tbklm`: full-width inset 1px top border, column centered, zero gap, padding **64px 24px 80px**; phone **48px 24px 64px**. Inner `.framer-7l2n61-container`: width 100%, max-width **1248px**. The page overrides the component's nominal 864/810/390px design widths with width/max-width 100%.

Component: start-aligned column, **24px gap**, zero padding, visible overflow. Content: full-width start-aligned column, **8px gap**, min-width 0. Heading uses balanced wrapping; description uses pretty wrapping and max-width **640px**. Actions: intrinsic-width row, centered cross-axis, **24px gap**. Both action containers have intrinsic width. Phone: component gap **20px**; action column width 100%, **16px gap**, primary width 100%, inline secondary remains intrinsic and centered.

Page settings: eyebrow **off**, component's own top rule **off**, description **on**, secondary action **on**, both links **same tab**. Free/closing headings have no copy-link override. Links: both registration buttons `https://app.loops.so/register`; pricing source `/pricing` becomes **`https://loops.so/pricing`** on the course page. No Loops analytics or unrelated query-parameter propagation is needed for these ordinary links.

## Typography and colors

| Element | Effective metrics |
| --- | --- |
| Free-card and FAQ H2 | Newsreader 500, 1.25rem (20px at default 16px root), line-height 1.25, tracking −0.02em |
| Free description and FAQ introduction | Inter 400, 17px, line-height 1.6, tracking 0 |
| Fact value | Newsreader 500, 32px, line-height 1.1, tracking −0.02em |
| Fact label | Inter 400, 15px, line-height 1.5, tracking −0.02em |
| FAQ question | Inter 600, 17px, line-height 1.3, inherited tracking 0 |
| FAQ answer base | Inter 400, 1.05rem (16.8px), line-height 1.7, tracking 0 |
| FAQ answer at 810–1199px | 1.25rem (20px), line-height 1.7 |
| FAQ answer at 500–809px | 1.125rem (18px), line-height 1.45 |
| FAQ answer at 0–499px | 1.0625rem (17px), line-height 1.45 |
| Closing H2 | Newsreader 600, 28px, line-height 1.25, tracking −0.02em |
| Closing description | Inter 400, 16px, line-height 1.65, tracking −0.01em |
| Solid registration label | Inter 500, 15px, line-height 20px, tracking −0.01em, nowrap |
| Inline pricing label | Inter 500, 15px, line-height 1.5, tracking −0.02em, nowrap |

FAQ answer media queries use **max-width 1199/809/499px**, not the outer layout's decimal boundaries. Retain these exact queries and their source order; fractional widths in the gaps use the base answer preset. All rem sizes use `var(--framer-root-font-size,1rem)`; the captured source does not assign this variable. Body's 12px size does not change the root rem.

Selected text inherits enabled `"blwf"`, `"cv03"`, `"cv04"`, `"cv09"`, `"cv11"`, normal style/variation axes, and the source antialiasing. Scope fonts and smoothing locally. All six selected font assets already exist in `static/fonts/course/` or `static/fonts/pricing/`; mappings and hashes are in `resolved-fonts.json`. Preserve both Inter 500 declarations and their original Unicode ranges/order: the later course Inter 500 covers the selected English labels; the earlier pricing file covers additional ranges. Newsreader 600 and Inter 600 also supply nonsynthesized heading-copy glyph weights.

| Use | Light | Dark |
| --- | --- | --- |
| Headings, facts, questions, pricing/focus ink | `#21201c` | `#eeeeec` |
| Descriptions, answers, fact labels, FAQ icon, muted copy glyph | `#63635e` | `#b5b3ad` |
| Item surface / page-gradient start / solid-button text | `#fdfdfc` | `#111110` |
| Border and fact dividers | `#dad9d6` | `#3b3a37` |
| Free-card gradient start | `#f1f0ef` | `#222221` |
| Free-card / page-gradient end | `#f9f9f8` | `#191918` |
| Solid-button rest and hover gradient stops | `#21201c` | `#eeeeec` |

Use resolved token values, not preset fallback literals. All three solid-button gradient tokens resolve to the same ink in this page version, so hover changes shadow while retaining its background color.

## Actual motion and interaction

Free card and CTA have `initial:false` and variant/layout plumbing but no authored entrance, looping, or scroll-reveal motion. Do not add those effects. Desktop FAQ stickiness uses native scroll layout with no easing. The selected animated behavior is the buttons, FAQ expansion/icon shared layout, and FAQ heading-copy affordance.

### Actions

The two registration actions select `solid`, `lg`, no arrow, `sparkle:false`, same-tab links. The pricing action selects `inline`, `lg`, arrow on, `sparkle:false`, same tab. `lg`: **15px label, 52px minimum height, 14px 18px padding, 999px radius**. The selected `height:100%` setting retains this minimum: the source only removes it for explicit heights other than `auto` and `100%`. Inline has zero padding, min-height auto, fit-content width, center self-alignment, underline offset **3px**, visible overflow, and **8px gap** before its 14px arrow.

Hover state is set on mouse enter; mouse leave clears hover and pressed state. Mouse down/up changes pressed state. Pressed `lg` solid scales to **0.98**; hovering `lg` has no lift. Inline has no wrapper transform on hover or press. Keep native keyboard navigation and visible focus, and provide equivalent pressed behavior for pointer/touch without breaking link activation.

Background, border-color, color: **180ms**, `cubic-bezier(0.23,1,0.32,1)`. Shadow: **220ms**, same easing. Wrapper transform: **220ms**, `cubic-bezier(0.34,1.56,0.64,1)`.

Solid rest shadow: `inset 0 1px 2px` using surface at **4%**, plus `0 2px 5px` using ink at **12%**. Hover: `inset 0 1px 3px` using surface at **6.5%**, plus `0 3px 8px -2px` using ink at **18%**. Use `color-mix(in srgb,...,transparent)` as captured. Border remains none. Focus-visible outline: **2px ink**, offset **3px**.

Pricing arrow uses the captured filled right-arrow path, `viewBox="0 0 256 256"`, rendered **14×14px**. Hover translates it **4px right** over **260ms**, `cubic-bezier(0.22,1,0.36,1)`. Background/color transitions retain 180ms easing. An additional underline span sits left/right 0, bottom **−3px**, height **1.5px**, radius 1px, currentColor; it scales X from 0 to 1, origin left center, over **280ms**, `cubic-bezier(0.23,1,0.32,1)`. The native underline remains present.

The source button's sheen condition is **hovered solid XL/2XL**, independent of `sparkle`; `lg` disables it here. `sparkle:false` disables the separate rotating sparkle icon. Do not add either effect.

### FAQ spring and icon

Each item uses `{type:'spring', bounce:0.2, duration:0.4, delay:0}`, with no initial animation. Framer/Motion handles layout changes from height 0 to natural answer height and gap 0 to 14px, answer opacity 0 to 1, and surrounding item movement. Port the visible layout/opacity behavior locally with the captured spring rather than using the hero FAQ's easing approximation.

The saved Motion runtime resolves this duration-defined spring to damping ratio **0.8**, mass **1**, angular frequency **22.485741723231 s⁻¹**, stiffness **505.608580843851**, damping **35.977186757170**. These numbers were calculated from its `Fe` duration solver (12-step Newton loop including initial guess), not by executing the captured module. For normalized progress `u` before 1, use seconds `t=0.4u`, `w=22.485741723231`, `z=0.8`, `wd=w*sqrt(1-z*z)`:

`progress = 1 - exp(-z*w*t) * (cos(wd*t) + z/sqrt(1-z*z) * sin(wd*t))`.

At `u>=1`, return 1, matching its duration-defined completion. Keep the small source overshoot for geometric movement; opacity uses valid opacity bounds. On interrupted toggles, start from the current rendered state, cancel stale callbacks, and restore natural height after opening. Avoid hard-coding an answer's measured height across viewport changes.

Icons: Plus has a rounded horizontal path `M 0 0 L 14 0`, translated `(5,12)`, and vertical path `M 0 0 L 0 14`, translated `(12,5)`; Minus has just the same horizontal path. Both use viewBox 24×24, stroke **2**, rounded caps/joins, and muted text color. Outer size **20×20px**.

The FAQ changes the **SVG component** from Plus to Minus under the same `layoutId`, with `animated:true`; it does not author a rotation, vertical-line scale, or SVG path morph. Framer's `kC` wrapper simply renders the selected component; the SVG is a Motion SVG with shared layout. Runtime `Jr` specifies the shared-layout crossfade: incoming opacity rises 0→1 during progress **0–0.5** using circular ease-in-out; outgoing opacity falls 1→0 during **0.5–0.95** using linear easing. Shared layout inherits the item's transition. Preserve this component-swap/shared-layout effect with local overlapping source SVG states as appropriate, rather than inventing rotation. Source evidence specifies the policy; final rendered fidelity remains for user review.

### FAQ heading copy

Reuse the existing local `CourseSectionLink` with the new heading and locally supplied muted/ink variables. Match the source: leading offset −1.15em, 120ms ease hover/focus opacity/color, 150ms hash fade, and copied checkmark opacity for **1350ms** (0% 0, 11% 1, 89% 1, 100% 0). Clicking replaces the local URL hash and attempts to copy `origin+pathname+hash`; feedback still appears if clipboard access fails. Repeated clicks follow the existing source timeout behavior. Focus outline is 2px ink, offset 2px, radius 4px.

Placement check: mount, delayed **1500ms**, and resize via requestAnimationFrame; leading heading position is compared with ancestor clipping and viewport bounds. A clipping result switches the local FAQ target to trailing placement. Trailing is inline-block width 0, with hash margin-left .3em; check margin-left .45em and vertical-align .2em. At ≤767px glyph font-size .85em and leading offset −1em. Initial local hash restoration: **600ms** after mount if scrollY <4, using `scrollIntoView({block:'start'})`. No extra hashchange listener or smooth scrolling is required. Dispose of timers, animation frames, and listeners on unmount.

### Reduced motion and semantics

Source entry sets `isReducedMotion:undefined`; Framer defaults it to false and configures Motion `reducedMotion:'never'`. Button source has no reduced-motion branch. Heading-copy source explicitly disables its CSS animations/transitions under `prefers-reduced-motion`. Record this distinction: do not claim all source animations already respect the preference.

For the local port, honor the plan's reduced-motion requirement: immediately settle FAQ height/gap/icon state, remove decorative button transforms/underline-arrow animation and transitions, and retain visible state/focus/copied feedback. This is a local accessibility accommodation beyond the source's Motion setting. Use native semantic question buttons with `aria-expanded`, unique stable `aria-controls` and answer IDs; hide/inert closed answers for accessibility and interaction while retaining whatever measured wrapper the transition requires. Keep the existing hero FAQ unchanged.

## Handoff

Phase 1 is complete. Phase 2 can build the standalone free-start card and shared action component from this capture. Route integration remains Phase 5; all testing and validation remain Phase 6. User browser review after integration covers line wrapping, width-dependent grids, sticky behavior inside the existing shell, actual icon/layout crossfade, button sizing/effects, and shortened-page gradient sampling.
