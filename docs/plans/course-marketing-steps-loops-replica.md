# `/course`: copy Loops marketing sections 1, 4, and 5

Prepared 2026-11-30. Status: **Phases 1–5 complete; technical validation passed; user visual review pending.**

## Confirmed outcome

Add exactly three sections immediately after the existing `CourseHero` on `/course`, copied from [Loops marketing email](https://loops.so/marketing-email). Preserve the reference's copy, icon/card content, typography, colors, spacing, responsive layout, and all motion and interactions belonging to these sections.

| Loops section | Course heading | Cards, in order |
| --- | --- | --- |
| 1 | **1. Where marketing email fits** | Marketing, Product, Transactional |
| 4 | **2. Campaigns for your customers** | Product launches, Product updates, Surveys, Seasonal campaigns |
| 5 | **3. Automate around customer behavior** | Activation, Trial conversion, Product update, Winback |

The requested content changes are the section numbers and, following final validation, removal of the entire linked sentence “Set the trigger, branch, and exit rules for each lifecycle Workflow.” Update heading IDs and local section links to match the new numbers. The source findings below retain the captured reference content for documentation.

The existing hero and shared header, footer, booking widget, and document title stay as they are. The new sections match Loops rather than inheriting the hero's Dinu typography and palette. Do not add a group heading, other Loops sections, demo widgets from omitted sections, CTAs, pricing, FAQs, navigation entries, or course-specific copy.

The user requested this plan after explicitly prohibiting code changes, then authorized **Phase 1** and each subsequent phase through **Phase 5** with instructions to proceed to the next phase. All implementation and technical validation phases are complete. Rendered acceptance remains with the user.

## Execution constraints

Read `AGENTS.md` before implementation. Do not create or expand tests. Use existing tests and browser checks only if absolutely necessary; the user will check the page in the browser. Do not use Playwright routinely. No skill workflow or additional agents are authorized.

Prefer a small, local Svelte implementation. Do not add React, Framer, or an animation dependency. Captured reference JavaScript is documentation, not application code to execute or embed.

Preserve existing workspace edits, including the currently untracked course route, course components, hero plan, and reference directory. This plan concerns the three new sections; the older hero plan's Dinu styling decisions apply to the hero.

Update this document during implementation with phase status, changed files, source discoveries, and remaining issues. Keep visual acceptance pending until the user's browser review. Phases 1–4 are implementation work only: do not run tests, type checks, builds, or browser verification during or between them. All testing and validation belong to Phase 5, after the complete implementation is integrated.

## Reference findings

Source research inspected the live HTML and published modules. The page identified its publication as **Nov 30, 2026, 10:29 PM UTC**. Phase 1 captured durable evidence under [`docs/references/loops-course-marketing/`](../references/loops-course-marketing/README.md), with the complete specification in its README and timestamps, URLs, byte counts, and SHA-256 hashes in `capture.json`.

A fresh live fetch during Phase 1 has identical selected markup and all CSS to the planning reference. The only full-HTML difference is a Cloudflare email-protection token in the unrelated footer. No newer section content was substituted. Phase 1 used source inspection only; no application tests, type checks, builds, or browser verification ran.

| Published resource | Purpose |
| --- | --- |
| [Marketing page module](https://framerusercontent.com/sites/6mKmSN0Irj9Tv9spjec3zG/vCalQD5_O10vtc2M3THpUZCbAFoOTa4Xeue2yCzoM7w.CcP2HUdl.mjs) | Selected section markup, copy, SVG component references, layout rules, and breakpoints |
| [Shared module](https://framerusercontent.com/sites/6mKmSN0Irj9Tv9spjec3zG/shared.B5LNnbL8.mjs) | Heading links, clipboard handling, hash restoration, and link/checkmark animation |
| [Marketing module](https://framerusercontent.com/sites/6mKmSN0Irj9Tv9spjec3zG/Marketing.C9wComiF.mjs) | Some selected SVG icons; also includes unrelated components whose presence does not expand scope |
| [Section heading preset](https://framerusercontent.com/sites/6mKmSN0Irj9Tv9spjec3zG/x83g6fSV3.CATDKOzC.mjs) | Newsreader heading metrics and responsive overrides |
| [Card heading preset](https://framerusercontent.com/sites/6mKmSN0Irj9Tv9spjec3zG/ZGlL56KHT.D-ibVOph.mjs) | Inter card heading metrics |
| [Card description preset](https://framerusercontent.com/sites/6mKmSN0Irj9Tv9spjec3zG/z0sD2I3xx.CjLCTK-O.mjs) | Inter card description metrics |

Selected section roots are `framer-xgrnui` (original 1), `framer-1wvi0qg` (original 4), and `framer-emzwh2` (original 5). These identify the relevant rules in the published source; do not copy generated Framer class names into application markup.

### Layout and styling already established by source

| Detail | Reference requirement |
| --- | --- |
| Effective outer sizing | Full-width section; published page main is `display:contents`; centered text/grid columns have no section-level maximum width |
| Breakpoints | Desktop ≥1200px; tablet 810px–1199.98px; phone ≤809.98px |
| Desktop section layout | Horizontal text/card columns; 64px gap; 64px vertical and 24px horizontal section padding |
| Desktop text column | 320px width/max width; `position: sticky; top: 120px` |
| Tablet and phone section layout | Text above cards; 40px gap; sticky positioning removed |
| Tablet content | Card area max 700px; text max 700px and 92% width |
| Phone spacing | 48px vertical and 24px horizontal section padding; text width 100% |
| Card area | Flexible width capped at 864px on desktop; 16px grid gaps; equal row heights across each grid |
| Original section 1 | Three columns, minimum 200px each; single stacked column on phone |
| Original sections 4 and 5 | Two columns, minimum 280px each; on phone section 4 remains an equal-height one-column grid, section 5 becomes a natural-height flex column |
| Cards | 20px padding, 14px corner radius, 8px internal gap; equal heights within desktop grid rows |
| Borders | Original section 1 has a 1px top section border and bordered cards; section 4 cards are bordered; section 5 cards have no card border; use inset/pseudo-element borders so they do not consume content space |
| Palette | Ink `#21201c`, muted text `#63635e`, borders `#dad9d6`, card surface `#fdfdfc` |
| Section headings | Newsreader 500, 1.25rem (20px at default 16px root), tracking −0.02em, line height 1.25; no responsive size overrides |
| Section descriptions | Inter 400, 17px, line height 1.6 |
| Card headings | Inter 500, 18px, tracking −0.01em, line height 1.4 |
| Card descriptions | Inter 400, 15px, tracking −0.02em, line height 1.5 |
| Section heading group | 12px gap, 14px vertical internal padding, overflow hidden; heading sub-group gap 8px |
| Icons | Exact captured paths, 18×18px, 24×24 viewBox, stroke width 1.5, color `#78716c`, silhouette fill alpha 0 |

Phase 1 resolved the inherited sizing: the effective parent is full width, with no selected-section width cap. At wide viewports the centered 320px text column, 64px gap, and 864px card area total 1248px; the section and border continue across the viewport. At narrower desktop widths the grid shrinks. `SiteContainer` uses different gutters and a different maximum; do not force it onto this replica.

Use exact published font files under section-specific family names. Hash comparison found the captured Inter 400 and earlier Inter 500 identical to the existing pricing files. Newsreader 500 and the final Inter 500 match the earlier course reference files. The later Inter 500 declaration wins for all characters in these English headings; preserve the captured source order and Unicode ranges. Heading-link glyphs use weight 600: captured Newsreader 600 and Inter 600 have no identical existing files. The complete font mapping and hashes are in `resolved-fonts.json`. Do not substitute the shared system body font or the site's differently weighted variable Newsreader.

The selected sections inherit a 180° parent gradient from `#fdfdfc` to `#f9f9f8`. Apply it locally to the new group without changing the hero or shell. Captured dark-scheme equivalents are surface `#111110`, gradient end `#191918`, ink `#eeeeec`, muted `#b5b3ad`, and border `#3b3a37`; icons keep literal `#78716c`. Exact gradient sampling in the shorter group remains a Phase 5 visual review item.

### Motion and interactions

The inspected selected sections contain static SVG icons and card grids. Their page module does not configure `whileInView`, hover transforms, or looping card/demo animation. The section override imported as `P` resolves to the shared heading-link wrapper `Me`, which adds anchors and restores initial hash targets. This is evidence from source inspection; rendered visual behavior has not been browser-verified.

Copy all actual motion within the selected sections. Trace any further behavior discovered during capture to its source and record it here. Preserve the observed static elements rather than adding a generic entrance animation or importing animated examples from the omitted sections 2 and 3.

Known heading-link behavior:

- A `#` link appears on heading hover, keyboard focus, and while displaying copied feedback. Preserve which headings receive links: the shared traversal skips headings inside existing linked cards.
- Opacity and color transitions take 120ms with `ease`. The normal hash glyph has a 150ms fade-in.
- Clicking the link updates the current page's hash using history replacement and copies the current origin/path plus that hash.
- Copied feedback replaces `#` with a checkmark for 1350ms. Its opacity keyframes are 0%: 0, 11%: 1, 89%: 1, 100%: 0, using `ease`.
- Heading scroll margin is 100px. The source restores an initial hash target after a 600ms timeout when the page has not already scrolled.
- The reference switches heading-link placement when the leading link would be clipped. Reproduce this locally within the new component; avoid modifying document-wide styles or the hero.
- Phase 1 established that the selected title groups clip their leading links, so the source-derived expectation is trailing inline placement for all eight copy links. Preserve the source's initialization, delayed 1500ms check, resize handling, and trailing glyph margins locally; full details are in the capture README and `motion.json`.
- Hash glyphs inherit heading typography at weight 600. The source shows copied feedback even if clipboard access is unavailable or rejects. Repeated clicks do not restart the checkmark animation while copied state remains present.
- Reduced motion disables heading-link animations/transitions. Content remains visible. Clean up any timers and listeners when the component unmounts.

Preserve card/link semantics. The reference's Product and Transactional cards and four campaign cards are links; Marketing and the four behavior cards are static. Resolve reference-relative external destinations against `https://loops.so` so they do not become nonexistent Dinu routes. The additional lifecycle sentence is part of section 5 and remains a link. Local heading anchors target the renumbered `/course` headings.

## Exact content

### 1. Where marketing email fits

Description: “Send a launch announcement, product update, or survey to the audience it concerns. Choose a mailing list or a segment based on contact properties and subscription status.”

| Card | Description |
| --- | --- |
| Marketing | Sent to many people at once, like a newsletter. |
| Product | Sent automatically as people use your app, like onboarding. |
| Transactional | Sent to one person right after they do something, like a receipt. |

### 2. Campaigns for your customers

Description: “Product launches, feature updates, surveys, and seasonal campaigns sent to the right segment.”

| Card | Description |
| --- | --- |
| Product launches | Rally your audience for a Product Hunt or big feature launch. |
| Product updates | Announce new features and share what you have shipped. |
| Surveys | Collect feedback and NPS from your whole audience at once. |
| Seasonal campaigns | Send year-in-review emails and holiday campaigns. |

### 3. Automate around customer behavior

Description: “Target people by plan, activity, or lifecycle stage. Your audiences update on their own as your app sends new data.”

Additional linked sentence: “Set the trigger, branch, and exit rules for each lifecycle Workflow.”

| Card | Description |
| --- | --- |
| Activation | Nudge new users who haven’t finished setup yet. |
| Trial conversion | Reach trial users before their trial ends, based on how they use your app. |
| Product update | Announce a feature only to the people who can use it. |
| Winback | Bring back people who stopped using your app. |

## Execution phases

| Phase | Deliverable | Status |
| --- | --- | --- |
| 1 | Durable reference capture and complete source specification | Complete — 2026-11-30 |
| 2 | Exact three-section composition and scoped styles | Complete — 2026-11-30 |
| 3 | Reference interactions and motion | Complete — 2026-11-30 |
| 4 | Course route integration | Complete — 2026-11-30 |
| 5 | All testing, validation, and visual handoff | Complete — 2026-11-30; user visual review pending |

Execute phases in order. Do not test between phases. Source inspection needed to capture or implement the reference is implementation work; verification of the resulting application waits until Phase 5.

### Phase 1 — Capture the selected reference

Save reference HTML, relevant CSS with media-query context, published section/heading modules, selected SVG paths, font declarations, and capture metadata under `docs/references/loops-course-marketing/`. Record source URLs, publication date, capture time, and hashes. Treat immutable published modules above as the planning reference if the live page changes; document any discrepancy before using newer content.

Complete the outer container, heading sizes, icon dimensions/strokes/colors, link destinations, inherited font features, and all selected-section interaction rules. Inventory each animation with its trigger, duration, easing, animated properties, and reduced-motion behavior. Preserve the selected scope. Use source inspection for this phase; record any unresolved rendered behavior for Phase 5.

Deliverable: durable source evidence and an updated specification in this plan, with remaining uncertainty identified before dependent implementation.

Completed: captured original HTML, all inline CSS, selected CSS with media/supports context, immutable page/shared/preset/icon modules, all 11 resolved SVGs, six relevant font files, heading-link source, motion inventory, link/ID mapping, and capture hashes. Resolved effective full-width sizing, 20px headings without responsive overrides, phone grid differences, border geometry, icon strokes/colors, 600-weight anchor fonts, source-order font selection, local trailing-anchor behavior, and color-scheme tokens.

Phase 1 changes were confined to this plan and `docs/references/loops-course-marketing/`. No application components, route files, runtime assets, or tests changed in that phase. Remaining rendered items—line wrapping, sticky behavior in the Dinu shell, trailing-link clipping, and gradient sampling—are documented for Phase 5/user visual review.

### Phase 2 — Build composition and styling

Create `src/lib/components/course/CourseSteps.svelte` with three semantic sections, local content data, exact icons, and scoped layout/styles. Keep distinct source differences, including card borders, card link semantics, and responsive grids. Use a local wrapper with reference-equivalent sizing and fonts; isolate its palette and font declarations from the hero and shared shell.

Add only missing runtime font/icon assets, reusing existing identical files where appropriate. Inline the small reference SVG paths rather than substituting different icons. Use CSS sticky positioning and responsive rules for the source's desktop scroll behavior.

Deliverable: the complete three-section composition with exact copy, numbering, and responsive styling. Route integration follows in Phase 4.

Completed: added `src/lib/components/course/CourseSteps.svelte` with the three semantic sections, exact descriptions and 11 cards, renumbered heading IDs, six whole-card external links, and the lifecycle sentence. Its local CSS preserves full-width section sizing, desktop sticky text, tablet/phone spacing, distinct mobile grid behavior, inset card/section borders, the reference typography/features, and the local light/dark gradient palette.

Added ten unique SVG sources in `src/lib/components/course/icons/`, imported as trusted local raw markup so the exact paths render inline. Marketing and Product update share the same megaphone source. Decorative SVGs are hidden from assistive technology and cannot receive focus. Added four missing runtime fonts under `static/fonts/course/`: Newsreader 500/600, Inter 600, and the later Inter 500. Reused the existing pricing Inter 400/500 files through section-specific family declarations, preserving the source order and Unicode ranges.

Changed files in Phase 2: this plan, `CourseSteps.svelte`, the ten icon sources, and the four runtime font files. The course route, existing hero, shared shell, and reference capture remain untouched. The component is not yet rendered on `/course`; heading copy links and their animation are Phase 3 work. No tests, type checks, builds, browser verification, or final diff review ran. Phases 3–5 remain pending; rendered acceptance still belongs to Phase 5/user review.

### Phase 3 — Copy interaction and motion

Create a small `src/lib/components/course/CourseSectionLink.svelte` for the repeated heading anchor and copied-state animation. Match the source's placement, focus treatment, timing, hash behavior, and reduced-motion handling. Add only the minimal component-level logic needed for clipped-link placement and initial hash restoration; dispose of its listeners/timers on teardown.

Port any additional selected-section motion established in Phase 1. Keep the reference's static cards/icons static where the source specifies that behavior.

Deliverable: complete reference interactions and motion in the section components.

Completed: added `src/lib/components/course/CourseSectionLink.svelte` and connected it to the three numbered headings plus Marketing, Activation, Trial conversion, Product update, and Winback. The six linked cards retain their ordinary navigation. Copy anchors match the reference's hover/focus visibility, muted/ink colors, inherited 600-weight typography, 120ms transitions, 150ms hash fade, 1350ms checkmark animation and feedback duration, repeated-click behavior, and reduced-motion rules. They replace the current hash and attempt to copy the current origin/path/hash, showing feedback even when clipboard access fails.

Added component-local clipping detection to `CourseSteps.svelte`, switching all eight anchors together between leading and trailing placement. It runs on mount, after 1500ms, and through requestAnimationFrame on resize. The local 600ms hash restoration applies only to targets inside the new group when scrollY is below 4px. Resize listeners, animation-frame callbacks, placement/hash timers, and copy-feedback timers are cleaned up on teardown. Native sticky text remains the scroll behavior; the reference's static cards and icons have no added animation.

Changed files in Phase 3: this plan, `CourseSteps.svelte`, and the new `CourseSectionLink.svelte`. The route is still not integrated. No tests, type checks, builds, browser verification, or final diff review ran. Phases 4–5 remain pending; rendered behavior and visual acceptance await Phase 5/user review.

### Phase 4 — Integrate the course route

Import `CourseSteps` in `src/routes/course/+page.svelte` and render it immediately after `CourseHero` inside the existing `<main>`. Preserve the existing title and page shell. Ensure renumbered heading IDs and copy-link URLs use `/course`.

Deliverable: the integrated page with the complete reference behavior and no extra sections.

Completed: imported `CourseSteps` in `src/routes/course/+page.svelte` and rendered it immediately after `CourseHero` inside the existing `<main>`. The existing hero, title, and shared shell remain unchanged. Heading copy links derive their URLs from the current origin and pathname, so the integrated route uses `/course` with the renumbered heading IDs.

Changed files in Phase 4: this plan and the course route. No tests, type checks, builds, browser verification, or final diff review ran. Phase 5 remains pending; technical validation and the user's rendered review follow there.

### Phase 5 — Run all tests and validation; hand off

Start this phase only after Phases 1–4 are complete. This is the sole phase for tests, type checks, builds, final source/diff review, and any necessary browser verification. Do not create or expand the test suite.

Review the final source against the captured reference for exact text, 1/2/3 numbering, icons, link destinations, breakpoints, column widths, sticky behavior, card borders, fonts, colors, and motion timings. Confirm the diff contains only the planned section implementation, its assets/reference documentation, the route insertion, and plan updates.

Run SvelteKit sync and `svelte-check --tsconfig ./tsconfig.json` after implementation. Avoid `npm run check` as the routine command because it also invokes unrelated feature-tour validation and tests. Run an additional build or existing test only if a concrete unresolved issue makes it necessary. If validation requires fixes, make those fixes and rerun the affected checks within this final phase.

The user performs rendered browser review. Provide a short handoff identifying the desktop sticky layout, stacked tablet/phone layouts, and heading-link/copy feedback to compare with Loops. Record technical results separately from visual acceptance; source/type checks alone do not establish rendered fidelity.

Deliverable: technically checked implementation, updated plan status, and user visual review pending.

Completed: SvelteKit sync and `svelte-check --tsconfig ./tsconfig.json` passed with **0 errors and 0 warnings**, including a final run after the styling correction below. Reviewed the integrated source against the capture: three sections numbered 1/2/3, all 11 cards and exact descriptions, seven external destinations, eight heading-link IDs, all 11 icon instances matching the captured SVGs, and all six font declarations matching captured font hashes. Reviewed responsive sizing, sticky positioning, borders, palette, heading-link timings, reduced-motion behavior, and timer/listener cleanup. Implementation whitespace review also passed.

The final styling review found the reference's inherited font smoothing missing from the local group. Added `-webkit-font-smoothing: antialiased` and `-moz-osx-font-smoothing: grayscale` to `CourseSteps.svelte`, leaving the hero and shell untouched. No new tests or test files were created. No build, unrelated feature-tour tests, browser checks, or Playwright ran; the source and Svelte checks resolved the technical issues in scope.

Changed files in Phase 5: this plan and the two font-smoothing declarations in `CourseSteps.svelte`. Scope review accounted for the earlier section components, icons, fonts, capture documentation, and route insertion. Existing workspace changes to the shared layout and `booking-reveal.ts`, along with the earlier hero components/reference/plan, were preserved and are outside this section task.

User visual handoff: open `/course` and compare the desktop sticky text/card layout, stacked tablet/phone layouts, and heading hover/focus/copy feedback with Loops. Rendered line wrapping, trailing-link clipping, sticky behavior in the Dinu shell, and gradient sampling remain subject to that review. Technical checks establish source consistency and Svelte validity; visual acceptance is pending.

Post-validation user change: removed the entire lifecycle sentence/link from section 3, together with its unused data field, conditional markup, and dedicated styling. Six external card links remain. No tests or browser checks ran for this small removal.
