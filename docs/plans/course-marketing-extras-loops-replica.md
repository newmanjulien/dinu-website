# `/course`: Loops free-start card, FAQ, and closing CTA

Prepared 2026-11-30. Status: **Phases 1–6 technically complete. All three additions are integrated and source/type validation is complete; user visual review remains pending.**

## Requested outcome

Add the following sections from [Loops marketing email](https://loops.so/marketing-email) to `/course`, immediately after the existing three numbered sections, in reference order:

1. The **“Marketing email is free to start”** card, including its description, four plan facts, and registration button.
2. The **“Frequently asked questions”** section, including its introduction, all seven questions and answers, and accordion interactions.
3. The **“Send your next campaign with Loops”** closing CTA, including its description and both links.

The user confirmed **“Keep Loops wording and links.”** Match the reference typography, colors, borders, spacing, responsive layouts, and actual interactions and motion. These additions have no section numbers. Keep reference-relative external links pointed at Loops; local heading-copy links point at `/course`.

The final order is `CourseHero` → `CourseSteps` → free-start card → FAQ → closing CTA. Preserve the hero's existing Common questions panel, the completed numbered sections, the removed lifecycle sentence, and the shared page shell. This request adds the lower marketing FAQ; it does not replace the hero panel. Add only the three requested sections and the supporting code/assets they require.

Proceed one phase at a time when the user requests it. This plan extends the page scope beyond the earlier three-section plan; that plan's exclusion of pricing, FAQs, and CTAs does not apply to these newly requested additions.

## Execution constraints

- Follow `AGENTS.md`. Do not create or expand tests. Existing tests or browser checks are allowed only when absolutely necessary; the user performs visual review. Do not use Playwright routinely.
- **No tests, type checks, builds, or application/browser verification during or between Phases 1–5. All testing and validation belong to Phase 6.** Reference-source inspection needed for implementation is part of the implementation phases.
- Use local Svelte components and CSS. Reuse the existing font files and suitable heading-copy behavior. Do not add React, Framer, or an animation dependency, and do not execute captured reference modules as application code.
- Preserve unrelated workspace edits. The shared layout and booking reveal changes, existing course implementation, and earlier reference captures already exist in the workspace.
- Keep the result simple: one small reusable action component for the repeated new buttons, a local wrapper for shared appearance, and separate section components. Avoid a general pricing system or configurable FAQ framework.
- Update this plan with phase status, source discoveries, changed files, and remaining issues as implementation proceeds. Technical completion and the user's visual acceptance are separate.

## Planning reference

Planning inspected the live HTML and published component source without opening a browser or changing application code. The fetched page reports an optimization timestamp of **2026-11-30T22:29:56.985Z**, matching the existing marketing-page reference version. Full source, CSS context, assets, and hashes for the new selections will be saved in Phase 1 under `docs/references/loops-course-marketing-extras/`; preserve the earlier captures.

Relevant published resources, relative to `https://framerusercontent.com/sites/6mKmSN0Irj9Tv9spjec3zG/`:

| Resource | Purpose |
| --- | --- |
| `vCalQD5_O10vtc2M3THpUZCbAFoOTa4Xeue2yCzoM7w.CcP2HUdl.mjs` | Page copy, selected component settings, outer layout, FAQ order, and breakpoints |
| `CC1v860Cp.CS2Yq0Vm.mjs` | Free-tier card, adaptive grids, facts, and phone variant |
| `shared.B5LNnbL8.mjs` | FAQ item variants, spring transition, plus/minus icons, and heading-copy behavior |
| `lb2ahLiGI.BGRFSIKe.mjs` | Closing CTA, responsive action row, typography presets, and selected action settings |
| `toplevel-deps.CYy5p39B.mjs` | Published action-button implementation; trace its relevant definition and dependencies in Phase 1 |

The existing `docs/references/loops-course/action-button.published.mjs` contains an extracted button definition useful for comparison. It is reference documentation, not a standalone runtime module.

Selected page roots are `framer-gdgny6` (free tier), `framer-18qqy6j` (FAQ), and `framer-14tbklm` (closing CTA band). Component roots are `framer-rmAK9`, `framer-AM4NQ`, and `framer-lFuc0`, respectively. Use them to locate source rules, not as application class names. Responsive SSR copies in the source represent variants of the same section; render each requested section only once.

### Layout and interaction findings

| Element | Source requirement established during planning |
| --- | --- |
| Main layout breakpoints | Desktop ≥1200px; tablet 810px–1199.98px; phone ≤809.98px |
| Free-tier outer section | Full width, centered content, 32px vertical/24px horizontal padding; phone padding 24px |
| Free-tier card | Effective width capped at 1248px by page placement; 16px radius; inset 1px border; reference gradient |
| Free-tier desktop/tablet card | Grid with `repeat(auto-fill, minmax(520px, 1fr))`; 64px column/32px row gaps; 56px vertical/40px horizontal padding. The grid can stack before the phone variant activates. Preserve its actual width-dependent behavior. |
| Free-tier copy | Vertical stack with 20px gap; paragraph max-width 640px |
| Free-tier facts | Grid with minimum 240px columns, 32px column/28px row gaps; facts have a top divider and 14px top padding |
| Free-tier phone card | Column layout, 32px vertical/24px horizontal padding, 24px gap; full-width button; fact grid minimum 120px columns |
| FAQ outer section | Full-width top border; desktop horizontal columns, 64px gap; padding 64px 24px 96px |
| FAQ introduction | Desktop sticky at top 120px; width/max-width 320px; 28px gap |
| FAQ accordion | Desktop flexible width capped at 864px; 8px row gaps |
| FAQ tablet/phone | Introduction above accordion, 28px gap, no sticky positioning; accordion max-width 700px. Tablet introduction width 92%/max 700px; phone width 100%. Phone section padding 48px 24px 72px. |
| FAQ items | 12px radius, inset 1px border; 22px vertical/24px horizontal padding; 14px question/icon gap; 20px icon |
| FAQ state | All seven items are explicitly initialized **closed** by the page. Each item toggles independently; opening one does not close another. |
| FAQ motion | Source transition is a spring with bounce 0.2, duration 0.4 seconds, delay 0. Opening changes answer height and opacity and adds a 14px internal gap; closing returns height/gap/opacity to zero. The plus/minus icon is marked animated; capture the underlying icon transition in Phase 1. |
| FAQ question typography | Inter 600, 17px, line-height 1.3 |
| FAQ heading behavior | The section heading has the source heading-copy link and ID `frequently-asked-questions`; individual question text does not have copy links |
| Closing CTA outer section | Full-width top border; centered inner width capped at 1248px; desktop/tablet padding 64px 24px 80px; phone padding 48px 24px 64px |
| Closing CTA content | Left-aligned; 8px heading/description gap; description max-width 640px; 24px gap before actions, 20px on phone |
| Closing CTA heading | Newsreader 600, 28px, line-height 1.25, tracking −0.02em, balanced wrapping |
| Closing CTA actions | Desktop/tablet row with 24px gap; phone column with 16px gap and full-width primary button |
| Selected action variants | All registration actions are `solid`, size `lg`, same-tab links, with no arrow and `sparkle: false`. Closing “See pricing” is the underlined `inline` variant, size `lg`, with an arrow, same-tab. |
| Button motion established | 180ms background/border/color transitions; 220ms shadow/transform transitions; pressed `lg` solid button scales to 0.98. Hover/press colors, shadows, inline-arrow motion, and easing constants require the complete button capture. The selected settings disable the sheen effect. |

Reuse the existing Newsreader 500/600 and Inter 400/500/600 assets where they match the captured declarations. Scope the new sections' fonts, font features, smoothing, light/dark tokens, and backgrounds locally. The free-card heading uses the same 20px Newsreader section-heading preset as the numbered sections. Its description, fact typography, CTA description, and FAQ answer responsive presets need their exact effective source rules recorded in Phase 1.

In particular, FAQ answers use a distinct preset with additional breakpoints at 500px and 1200px, including different line heights and font sizes. Capture media-query context and source order; do not substitute the existing hero FAQ's styling. Also resolve the card's internal gradient, fact dividers, all palette tokens, source icon paths, and button label metrics before building dependent sections.

Only the FAQ section has the selected heading-copy override. Preserve that distinction for the free-tier and closing headings. Localize the FAQ's clipping/placement detection and initial hash restoration, reusing the existing copy component where suitable. Preserve its 120ms hover/focus transitions, 150ms hash fade, 1350ms copied feedback, 600ms initial hash restoration, and delayed placement check. Clean up timers/listeners and keep reduced-motion behavior usable. Do not infer entrance animations from generic Framer layout wrappers; copy only behavior attached to the selected components.

## Exact content and links

### Free-start card

**Marketing email is free to start**

Every Loops plan includes campaigns, segments, and mailing lists. The free tier includes unlimited contacts and up to 4,000 combined marketing and transactional sends to your first 1,000 contacts in any rolling 30-day window. It does not expire.

| Value | Label |
| --- | --- |
| 1,000 | Subscribed contacts |
| 4,000 | Sends every 30 days |
| All | Features included |
| $0 | Never expires |

**Start for free** → `https://app.loops.so/register`.

### FAQ

**Frequently asked questions**

Campaigns in Loops use the same contact data as your product emails. Build audiences with saved segments or mailing lists, and let contacts choose what they receive.

1. **What is a marketing email?**

   A marketing email promotes a product, service, or offer. In Loops, Campaigns send to a selected audience and include an unsubscribe link and a preference center. Promotional workflows also need marketing permission and unsubscribe handling.

2. **How are marketing and product emails different?**

   Campaigns go to a selected audience, while product emails are triggered by events or changes in customer data. Both can contain marketing content and require unsubscribe handling. Keep essential account messages separate from promotions.

3. **Can I add marketing email without replacing my transactional provider?**

   Yes. Keep transactional sends on your current provider while you connect the same contact and event data. Loops also sends transactional email, so you can move those messages later if you want one product for all three email types.

4. **Is marketing email free?**

   The free tier includes unlimited contacts and up to 4,000 combined marketing and transactional sends to your first 1,000 contacts in any rolling 30-day window. It does not expire.

5. **How do marketing and transactional email share customer data?**

   Keep your app as the source of truth and sync the contact properties and product events each email needs. Loops uses one contact record across marketing, lifecycle, and transactional email, so you do not need a second marketing database.

6. **How much does Loops cost after the free tier?**

   Growth starts at $49 a month for up to 5,000 subscribed contacts, with unlimited marketing and transactional sends. There are no seat fees, every feature is on every plan, and unsubscribed contacts never count toward your price. Every tier is listed on the Loops pricing page.

7. **Can I switch from another email tool?**

   Yes. Upload your contacts as a CSV. Columns map to contact properties, including custom ones, and you can add everyone in the file to a mailing list during the upload. Rebuild your sequences as workflows and point your app's events at Loops. Enterprise includes priority support and migration help.

Question numbers above document the order; do not display them in the accordion. The captured answers are plain text, including the mention of the pricing page; do not add answer links absent from the source.

### Closing CTA

**Send your next campaign with Loops**

Create an account, connect your sending domain, and choose the audience for your first campaign.

- **Start for free** → `https://app.loops.so/register`.
- **See pricing** → `https://loops.so/pricing` (the reference uses `/pricing`; resolve it against Loops).

## Execution phases

| Phase | Deliverable | Status |
| --- | --- | --- |
| 1 | Durable reference capture and complete source specification | Complete |
| 2 | Free-start card and shared local action styling/behavior | Complete |
| 3 | Complete FAQ composition and accordion interactions | Complete |
| 4 | Closing CTA composition and interactions | Complete |
| 5 | Course route integration and section appearance | Complete |
| 6 | All testing, validation, and visual handoff | Technically complete; user visual review pending |

### Phase 1 — Capture the three reference sections

Save selected HTML, CSS with media-query context, published page/card/FAQ/CTA/button modules and required presets/icon definitions, exact content and destinations, font declarations, motion specifications, and timestamp/URL/hash metadata under `docs/references/loops-course-marketing-extras/`.

Resolve the remaining source details listed above: effective typography at every preset breakpoint, grid behavior, internal gradients and dividers, light/dark tokens, icons, button hover/press/arrow behavior, accordion icon motion, and source reduced-motion handling. Record any live-source differences from the planning version before adopting changed content. Keep capture modules as documentation.

Deliverable: durable source evidence and a complete implementation specification. No application edits or tests in this phase.

**Completed 2026-11-30.** Saved the full capture and implementation specification in [the reference README](../references/loops-course-marketing-extras/README.md). The fresh live response has identical selected markup and all inline styles to the planning version; its only difference is the unrelated footer's Cloudflare email token. Exact content and links remain as planned.

Captured full and selected HTML, contextual CSS, immutable page/card/FAQ/CTA/button modules, shared presets and runtime motion definitions, source excerpts, three standalone icons, font declarations and six matching font assets, exact content/destinations, structured typography/palette/layout/motion specifications, and timestamp/URL/SHA-256 provenance. All artifacts are under `docs/references/loops-course-marketing-extras/`; earlier reference captures remain unchanged.

Resolved details for subsequent phases:

- The free card's gradient is `#f1f0ef` → `#f9f9f8`, dark `#222221` → `#191918`; fact dividers use the common inset border. Values are Newsreader 500/32px/1.1/−0.02em; labels Inter 400/15px/1.5/−0.02em. Preserve both auto-fill grids' width-dependent column counts, including on phone.
- Free-card/FAQ introductions are Inter 400/17px/1.6/0 tracking. Closing description is Inter 400/16px/1.65/−0.01em. FAQ answers retain their separate 1199/809/499px maximum-width queries and source order, including fractional-width gaps that use the base preset.
- All six selected font assets already have matching runtime files. No new runtime font download is required. Preserve the two Inter 500 declarations' ranges and order.
- Selected `lg` solid actions retain a 52px minimum height and 15px Inter 500 label. Press scales to 0.98; hover changes shadow while the resolved gradient colors stay equal. Pricing moves its 14px arrow right 4px over 260ms and scales its additional underline over 280ms. Exact shadows, easing, sizing, paths, and focus treatment are captured. The sheen is disabled by the selected `lg` size; the separate sparkle icon is disabled by `sparkle:false`.
- FAQ state is closed initially and independent per item. Its duration-defined 400ms/bounce-0.2 spring resolves to damping ratio 0.8 and angular frequency 22.485741723231 s⁻¹; the source equations and parameters are captured for a precise local port. The icon swaps Plus/Minus SVG components through shared layout, with a runtime opacity crossfade and no authored rotation/path morph.
- The FAQ's introduction has no hidden padded heading group. Determine leading/trailing copy-link placement against its actual outer clipping/viewport bounds; do not inherit the numbered sections' assumed trailing placement.
- Published Motion reduced-motion configuration is `never`; the button has no preference branch, while heading-copy CSS explicitly disables its animations/transitions. The local reduced-motion behavior required by this plan is an accessibility accommodation beyond the source Motion setting.
- No authored free-card/closing entrance, loop, or scroll-reveal motion is attached to the selected components. Desktop FAQ stickiness is native layout.

Changed files: this plan and the new reference directory only. No application edits, tests, type checks, builds, browser checks, or reference-runtime execution occurred. Remaining rendered fidelity items—line wrapping, grid behavior, sticky placement, icon/layout crossfade, buttons, and gradient sampling—belong to the user's review after Phase 6. Phase 2 is ready; it has not started.

### Phase 2 — Build the free-start card

Create `src/lib/components/course/CourseFreeStart.svelte` with the exact heading, paragraph, four facts in source order, and registration link. Implement the adaptive desktop/tablet grids and the phone column layout, matching the card's border, gradient, radius, spacing, and typography.

Create a small `CourseMarketingAction.svelte` for the repeated solid registration actions and closing inline pricing action. Implement only the selected variants and their captured hover, press, focus, arrow, and reduced-motion behavior. Use ordinary links with real destinations; do not attach Loops analytics. Reuse matching local font assets and keep the new appearance scoped.

Deliverable: complete free-start card and the local action primitive needed by the closing CTA. Leave route integration for Phase 5. No testing.

**Completed 2026-11-30.** Added `CourseFreeStart.svelte` with the exact heading, paragraph, registration destination, and four facts. The inset card/fact borders, light/dark gradient, typography, spacing, intrinsic desktop action width, full-width phone action, and both width-dependent auto-fill grids follow the captured specification. Facts use a semantic description list, with values displayed above their labels.

Added `CourseMarketingAction.svelte` with only the selected solid and inline variants. It supplies the 52px solid action, captured label metrics, rest/hover shadows, 0.98 press scale, focus outline, inline native/animated underlines, and the original 14px pricing arrow with its 4px hover movement and source timings/easings. Pointer leave/cancel and blur clear interaction state; touch press retains native link activation. Reduced motion removes decorative transitions/transforms while preserving focus and hover feedback. Links use ordinary same-tab navigation without analytics.

Both components reuse the existing `Loops Course Steps` font aliases and matching local assets. Their styles are scoped and accept `--course-marketing-*` appearance variables, with light/dark fallbacks. The shared wrapper and group appearance remain Phase 5; no new font assets or dependencies were added.

Changed files: the two new components and this plan. The course route, hero, numbered sections, shared layout, and reference captures were not edited. No tests, type checks, builds, browser checks, or application verification were run. Technical validation remains Phase 6, and rendered fidelity remains for user review. Phase 3 is ready.

### Phase 3 — Build the FAQ and its motion

Create `src/lib/components/course/CourseMarketingFaq.svelte`, separate from the hero's `CourseQuestions.svelte`. Add the exact introduction and all seven question/answer pairs, the desktop sticky introduction, responsive stacked layout, bordered accordion items, and captured typography across all answer-preset breakpoints.

Initialize every item closed and store independent open states. Use semantic buttons with `aria-expanded` and stable `aria-controls`/answer IDs; support Enter and Space through native button behavior. Keep closed answers out of interaction and accessibility exposure. Port the captured height, opacity, gap, and plus/minus transition with the 400ms spring/bounce behavior. Handle repeated toggles and reduced motion without leaving clipped content or stale callbacks.

Reuse `CourseSectionLink.svelte` for the FAQ section heading where suitable, providing its local palette values and heading class. Add local source-equivalent placement and initial-hash behavior for the new FAQ target; avoid expanding the existing numbered sections' traversal to unrelated page headings.

Deliverable: complete standalone FAQ with reference interactions and accessible controls. No testing.

**Completed 2026-11-30.** Added `CourseMarketingFaq.svelte` with the exact introduction and seven question/answer pairs. The standalone section supplies the full-width inset top divider, desktop sticky 320px introduction at 120px, responsive stacked blocks, 864/700px accordion limits, 12px bordered items, original spacing, local light/dark colors and font aliases, and all three exact additional answer-typography media queries. The outer section uses the captured `overflow:clip`, retaining native sticky behavior without creating a scrolling container.

All seven items initialize independently closed. Native question buttons provide keyboard activation, `aria-expanded`, and stable answer targets. Closed answer wrappers are inert and hidden from accessibility while their paragraphs remain measurable for animation. The local animation uses the captured duration-defined 400ms spring equation for height, gap, opacity, and movement of following items. Overlapping source plus/minus SVGs follow the captured incoming circular/outgoing linear crossfade policy without rotation or path morphing.

Repeated toggles cancel the previous frame and animate from the current state. Paragraph resize observers retarget an active expansion after wrapping/font changes; completed open answers return to natural height. Reduced-motion preference changes settle all item geometry, opacity, and icons immediately. Observers, animation frames, preference/resize listeners, and heading timers are cleaned up on unmount.

Reused `CourseSectionLink.svelte` with local palette aliases and the FAQ's heading ID. Leading placement checks its actual clipping ancestors and viewport on mount, after 1500ms, and on resize; the phone calculation accounts for the existing smaller glyph. Initial matching hash restoration runs after 600ms when the page has not already scrolled. The hero FAQ and numbered sections were not modified.

Changed files: the new FAQ component and this plan. Route integration remains Phase 5. No tests, type checks, builds, browser checks, or application verification were run. Technical validation remains Phase 6; rendered spring/icon fidelity and sticky behavior remain for the user's visual review. Phase 4 is ready.

### Phase 4 — Build the closing CTA

Create `src/lib/components/course/CourseClosingCta.svelte` with the exact heading, description, registration action, and pricing action. Reuse the Phase 2 action component, selecting the solid primary and underlined pricing link with its reference arrow.

Match the full-width outer top border, inner width, 28px Newsreader heading, balanced/pretty wrapping, desktop/tablet action row, phone action column, and captured padding. Preserve the source settings for disabled eyebrow and internal top rule; the outer CTA band supplies the requested border.

Deliverable: complete closing CTA and its responsive interactions. No testing.

**Completed 2026-11-30.** Added `CourseClosingCta.svelte` with the exact heading and description, the same-tab registration link, and the same-tab Loops pricing link. Both actions reuse `CourseMarketingAction.svelte`, including the solid primary's hover/press/focus behavior and the inline secondary's original arrow, underlines, and reduced-motion behavior.

The standalone section supplies the full-width inset top divider, clipped outer band, 1248px inner width limit, captured desktop/tablet and phone padding, start-aligned content, 28px Newsreader 600 heading with balanced wrapping, and 640px-limited description with pretty wrapping. Actions form an intrinsic-width row with a 24px gap; phone layout uses a full-width column with a 16px gap, full-width primary, and centered intrinsic secondary. Content/action spacing changes from 24px to 20px on phone. Local font aliases, font features, smoothing, and light/dark palette fallbacks match the earlier additions. The source-disabled eyebrow and internal rule are omitted; the outer band supplies the divider. No heading-copy override or entrance/reveal animation was added.

Changed files: the new closing CTA component and this plan. Route integration remains Phase 5. No tests, type checks, builds, browser checks, or application verification were run. All technical validation remains Phase 6; rendered fidelity remains for the user's visual review. Phase 5 is ready.

### Phase 5 — Integrate the course page

Create a small `CourseMarketingExtras.svelte` wrapper that composes the free-start card, FAQ, and closing CTA in that order and provides shared local typography/palette/background rules where useful. Preserve the captured background relationship and record any gradient sampling differences caused by the shorter course page for final visual review. Keep all sections individually semantic.

Import and render the wrapper immediately after `CourseSteps` in `src/routes/course/+page.svelte`. Preserve the hero, existing three numbered sections, removed lifecycle sentence, document title, and shared shell. Reuse font files; add an asset only when the captured source needs one that does not already exist. Avoid changing shared site buttons or the hero FAQ to implement these sections.

Deliverable: `/course` with all three additions integrated. No tests, type checks, builds, or browser verification; those begin in Phase 6.

**Completed 2026-11-30.** Added `CourseMarketingExtras.svelte`, composing the free-start card, lower marketing FAQ, and closing CTA once each in reference order. The wrapper supplies shared local font-family aliases, font features/smoothing, light/dark palette tokens, and a full-width vertical surface-to-gradient-end background with centered children and zero gap. It reuses the existing font-face declarations loaded by `CourseSteps`; no duplicate declarations, new font assets, dependencies, or shared CSS changes are needed. The child sections retain their own semantic headings, layouts, borders, and interactions.

Imported and rendered the wrapper immediately after `CourseSteps` in `src/routes/course/+page.svelte`. The hero, existing numbered sections, removed lifecycle sentence, document title, and shared shell were not edited.

Background review note (corrected after review): the reference has one inherited gradient across its full page. The course route now supplies one continuous light/dark gradient across the numbered steps and all three additions. The component wrappers are transparent, so the gradient no longer restarts after the steps. Relative color sampling on the shorter course page remains for the user's visual review; the free card retains its separate captured internal gradient. No additional clipping or scrolling container was added.

Changed files: the new wrapper, the course route, and this plan. No tests, type checks, builds, browser checks, application verification, or final diff/whitespace review were run. Phase 6 is ready and remains the sole testing and validation phase.

### Phase 6 — Run all testing and validation; hand off

Start only after Phases 1–5 are complete. Review the final implementation against the capture for exact content/order, all four facts, seven FAQ pairs, three action destinations, default closed/independent FAQ state, keyboard semantics, source icon paths, typography, palettes, borders, breakpoint behavior, sticky introduction, accordion timing, heading-copy behavior, reduced motion, and listener/timer cleanup. Check that each section renders once and the existing course content remains present.

Run SvelteKit sync and `svelte-check --tsconfig ./tsconfig.json`. Use the direct commands because `npm run check` also runs unrelated feature-tour tests. Run a build or existing tests only if a concrete unresolved issue makes them necessary. Do not create or expand the test suite. Make any required fixes and rerun affected checks within this final phase. Review the final diff/whitespace and account for preserved unrelated workspace changes.

The user performs browser review. Provide a short visual handoff covering the free-card grid/phone stacking, FAQ sticky/stacked layouts and repeated open/close behavior, heading-copy feedback, closing action layout, and button hover/press/arrow behavior. Keep rendered fidelity pending until that review; source/type validation alone does not establish it.

Deliverable: technically validated implementation, final phase results in this plan, and user visual review pending.

**Completed 2026-11-30 (technical validation).** Direct `svelte-kit sync` passed. Direct `svelte-check --tsconfig ./tsconfig.json` completed with **0 errors and 2 warnings**: unused `.inline-affordance` and `.inline-affordance:focus-visible` selectors in the existing `CourseHero.svelte`. The five new components have no diagnostics. The hero was not edited during this phase.

An in-memory source audit compared the implementation with `sections.json`: exact section headings/descriptions, all four fact values/labels, all seven FAQ pairs in order, and the three action labels/destinations passed. Route/wrapper composition renders the additions once in the requested order; the hero's Common questions component remains, and the removed lifecycle sentence remains absent. All six reused font files match the captured assets by SHA-256; compiler output retains the six global font-face declarations. The pricing arrow matches the captured path.

Reviewed the selected source rules and component code for typography, light/dark tokens, inset borders, adaptive grids, responsive answer presets, sticky/stacked introduction, independent initially closed items, native keyboard controls, hidden/inert closed answers, the 400ms spring and plus/minus crossfade, button timing/press/arrow behavior, heading-copy placement/feedback/hash restoration, reduced motion, interrupted toggles, and observer/frame/listener/timer cleanup. No implementation fixes were required. This is source validation; interactive and rendered behavior remains for browser review.

Tracked diff whitespace checks passed, as did explicit checks covering the untracked new components, course route, and plan. Reviewed the preserved shared-layout diff and workspace status; existing layout/booking-reveal changes and earlier course/reference/font work were not edited. This phase changes only this plan. No tests were created or expanded, and no unrelated existing tests, build, browser check, or Playwright run was needed.

User visual handoff: inspect desktop/tablet/phone free-card grids and stacking; FAQ sticky/stacked placement, repeated independent toggles, and icon/answer motion; heading-copy hover/focus/checkmark feedback; closing action row/phone column and button hover/press/pricing-arrow movement; and continuous gradient sampling. **Rendered fidelity and visual acceptance remain pending the user's review.**

Post-review fixes, authorized 2026-11-30: `CourseSectionLink.svelte` now uses SvelteKit's `replaceState` with the existing `page.state`, preserving router history metadata when changing the hash. The route owns the continuous background described above; the old component gradients and unused steps gradient-end token were removed. Direct SvelteKit sync passed, and Svelte check reported 0 errors and the same 2 existing hero CSS warnings. No tests or browser checks ran.
