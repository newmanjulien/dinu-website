# `/course`: Loops hero with Dinu styling

Status: **Phases 1–5 and subsequent revisions complete, including calendar reveal after the course logos finish on direct visits and refreshes. Internal navigation shows the calendar immediately. The latest Svelte/TypeScript validation passed with 0 errors and 0 warnings. User browser visual and interaction acceptance remains pending.**

## Objective and execution instructions

Create `/course` with only the hero from **https://loops.so/transactional-email**, inside Dinu’s existing shared page shell.

**Current direction:** Preserve the Loops hero composition and responsive layout, but use the broader Dinu site's heading/body typography, testimonials, buttons, colors, page container, and smaller details. This latest user request supersedes exact reproduction of Loops typography and styling. The original pixel-perfect specifications below are retained as historical reference, not instructions to restore the separate Loops design system.

An executing agent may have no conversation context. This document contains the agreed requirements, implementation phases, captured reference resources, and discoveries.

Working directory: `/Users/juliennewman/Documents/dinu-website`.

Read `AGENTS.md` before implementing. Do not create or expand tests. Do not use browser checks or Playwright unless absolutely necessary; the user will review the visuals. Prefer clean, simple outcomes and less code. Do not invoke skills without explicit authorization by name.

**Execute only the phase the user requests.** Completing a phase does not authorize starting the next phase.

**Maintain this document during implementation.** After each phase, append notes describing what changed, what was learned, deviations and their reasons, and remaining issues. Update the status above. Mark phases complete only when their work is complete. Carry discoveries into later phases.

**Do not run tests, builds, or validation at the end of each phase.** Consolidate permitted implementation validation in Phase 5. Reading sources and comparing reference assets during Phase 1 is reference research, not application testing.

## Confirmed requirements

- Route: `/course`.
- Browser tab title: `Sign up for the course`, with no separator or Dinu suffix.
- Include the reference hero’s headline, description, two CTA buttons, two compact testimonials, Common questions card, and customer logo strip.
- Keep Dinu’s existing desktop header, mobile header, footer, and floating booking widget.
- On direct document entry to `/course` or refresh, reveal the calendar widget after the course logo entrance finishes. On client navigation within the site, show it immediately. Reduced motion skips the wait; preserve the widget's dismissal state and the homepage's ribbon-driven reveal.
- **Do not add Course to desktop or mobile navigation.**
- Keep the reference headline, button labels, question labels, and “From the docs” wording for now. The hero description now uses the shorter copy in the current specification below. Remove the “Browse all docs” footer entirely, per the latest user request.
- Hero CTAs and other non-accordion link affordances are no-ops: no navigation, submission, windows, network requests, or click analytics. Shared site controls retain their existing behavior.
- Common questions expand inline to reveal answers, like the FAQ near the bottom of the reference page.
- Use the shared system body font throughout the Common questions card, including its H2 and question titles. No Newsreader in this card.
- Copy homepage customer logo assets and ordering; omit “More →.”
- Course logo tooltips show the company and number of reps who took the course, replacing the homepage customer date. Counts are fixed course-only placeholders until actual participation data is supplied.
- Use fixed fictional placeholder testimonials, separate from homepage testimonials.
- Use Dinu's existing visual styles and shared UI primitives where they apply; the current styling specification below takes precedence over the original reference values.
- Do not add the reference’s subsequent sections or a separate bottom FAQ.

## Reference and repository resources

Primary layout and responsive reference: **https://loops.so/transactional-email**. The hero is the target composition; the bottom FAQ is the reference for answer expansion, icons, and motion. Typography now follows Dinu's current styling specification.

Phase 1 captured the published source in [`../references/loops-course/`](../references/loops-course/). Use these files even if the live page changes:

| Resource | Purpose |
| --- | --- |
| [`capture.json`](../references/loops-course/capture.json) | Capture timestamp, original URLs, publication date, hashes, font comparisons. |
| [`page.html`](../references/loops-course/page.html) | Full published markup, inline styles, copy, SVG icons, and font declarations. |
| [`page.css`](../references/loops-course/page.css) | Published stylesheet blocks, including breakpoint rules and color tokens. |
| [`hero-and-faq-rules.json`](../references/loops-course/hero-and-faq-rules.json) | Selected hero and FAQ rules with enclosing media-query context. |
| [`transactional-page.mjs`](../references/loops-course/transactional-page.mjs) | Exact hero component configuration and responsive overrides. |
| [`AgentAssistant.Cj83_Zci.mjs`](../references/loops-course/AgentAssistant.Cj83_Zci.mjs) | Common questions card markup, CSS, and suggested questions. |
| [`action-button.published.mjs`](../references/loops-course/action-button.published.mjs) | Extracted button implementation, size presets, shadows, hover/press behavior. |
| [`LogoMarkBar.BgVaig_O.mjs`](../references/loops-course/LogoMarkBar.BgVaig_O.mjs) | Logo strip layout, scrolling, reveal motion, and tooltip behavior. |
| [`Testimonials.DSWM79AL.mjs`](../references/loops-course/Testimonials.DSWM79AL.mjs) | Compact two-testimonial layout and hover styles. |
| [`shared.B5LNnbL8.mjs`](../references/loops-course/shared.B5LNnbL8.mjs) | Bottom FAQ component, open/closed variants, and spring transition. |
| [`fonts.css`](../references/loops-course/fonts.css) | Relevant published normal Inter 400/500 and Newsreader 500 declarations, in source order. |
| [`newsreader-500.woff2`](../references/loops-course/newsreader-500.woff2) | Exact published heading font, absent from existing site assets. |
| [`inter-500-final.woff2`](../references/loops-course/inter-500-final.woff2) | Later overlapping Latin Inter 500 declaration, absent from existing site assets. |

Reference HTML/JavaScript is documentation. Do not embed or execute the captured page or its analytics in Dinu. Implement the relevant behavior in Svelte.

Repository resources:

- `src/routes/+layout.svelte`: shared shell; frame is homepage-only. Owns calendar visibility, initial course-document entrance state, and successful client-navigation handling.
- `src/lib/components/site/booking-reveal.ts`: typed Svelte context carrying a completion callback from course logos to their layout instance. No shared mutable or persisted entrance state.
- `src/lib/components/site/BookingWidget.svelte`: existing calendar widget consumes the layout's `visible` prop; dismissal and entrance behavior remain in this component.
- `src/routes/+page.svelte` and `src/lib/components/hero/Hero.svelte`: homepage composition.
- `src/lib/data/customers.ts`: `CUSTOMER_BRANDS`, asset paths, order, and sizing metadata.
- `src/lib/components/marketing/CustomerLogos.svelte`: existing homepage logos. Its responsive hiding differs from the reference strip; do not copy that behavior blindly.
- `src/lib/components/ui/SiteContainer.svelte` and `ContentMeasure.svelte`: current shared page container, 18px/32px side padding and `--site-container-width` maximum. Course now uses this shared container.
- `src/lib/components/ui/ButtonLink.svelte`: current shared button component; omit `href` to render a no-op button. Use the desktop header's primary/secondary variants and default pill shape. Use the large-plus preset's 18px horizontal padding, with course-only overrides for automatic height, 52px minimum height, 14px vertical padding, 20px line height, and 15px text to match the bottom CTA's spacing and text size.
- `src/lib/components/course/CourseMarketingAction.svelte` and `CourseClosingCta.svelte`: bottom CTA spacing reference; the solid action uses a 52px minimum height, 14px/18px padding, and 20px label line height.
- `src/lib/components/site/DesktopHeader.svelte`: current hero CTA styling reference; header navigation and button behavior remain unchanged.
- `src/lib/components/marketing/CustomerTestimonials.svelte`: current testimonial typography, image sizing, and stacked attribution styling.
- `src/routes/pricing/+page.svelte`: current FAQ heading/question and answer typography.
- `src/app.html`: shared variable Newsreader font and fallback declarations, already loaded by the site.
- `src/lib/styles/marketing.css`: global styling and site font names.
- `src/lib/components/pricing/pricing.css`: existing local Inter and variable Newsreader declarations.
- `src/lib/components/course/CourseHero.svelte`: implemented course hero layout using shared fonts, color tokens, container, and no-op ButtonLink CTAs.
- `src/lib/components/course/CourseQuestions.svelte`: implemented inline questions card and accordion behavior.
- `src/lib/components/course/CourseTestimonials.svelte`: course-only fictional testimonials in a compact grid with Dinu's quote and attribution styling.
- `src/lib/components/course/CourseLogos.svelte`: homepage customer assets/order in the responsive reference strip, with no-op logo buttons and hover/focus tooltips.
- `static/fonts/pricing/inter-400.woff2` and `static/fonts/pricing/inter-500.woff2`: existing Inter files.
- `static/fonts/newsreader.woff2`: existing variable Newsreader; differs from the published static heading font.
- `static/logos/`: homepage customer SVG assets.

The site uses Svelte 5, SvelteKit, TypeScript, and Tailwind CSS 4. Reuse `SiteContainer`, `ButtonLink`, and existing global font/color/weight/radius tokens. Keep course-specific composition and accordion styling local; do not change homepage/pricing styles or global font definitions. Do not wrap this hero in `Subpage`, which would impose a different composition.

## Current Dinu styling specification

The user asked to review the broader site and use its obvious styles for headings, text, testimonials, buttons, and smaller details. These values supersede the corresponding Phase 1 reference values and historical execution notes.

| Element | Current styling and source |
| --- | --- |
| Page container | Shared `SiteContainer`: 18px side padding below 640px, 32px above; content maximum from `--site-container-width` (1,246.3px). |
| H1 | Homepage `Hero.svelte`: shared Newsreader, weight 450, 47px below 640px / 44px above, line height 1.04. Retain balanced wrapping and the tablet heading width cap, without Loops' special tracking or 40px tablet size. |
| Hero description | Current copy: “Send password resets, login codes, and receipts with Loops. Start on a free tier that never expires.” Keep “free tier” as an inline no-op button. Homepage hero styling: shared system body font, weight 300, 21px/1.4, muted ink, 8px gap below heading. Use normal wrapping with a 640px maximum width, fitting the available copy column at narrower widths. The desktop H1 cap remains 700px. |
| CTAs | Desktop header `ButtonLink` primary/secondary styling with the bottom solid CTA's spacing and text size: automatic height, 52px minimum height, 14px vertical / 18px horizontal padding, and 15px text with 20px line height. Use size large-plus with local overrides. Both have a 1px border; the primary border is transparent to match the secondary's internal spacing. Default full pill shape and shared hover/focus treatment; no custom shadow or lift. No `href` or click handler. Keep the existing 12px gap between hero buttons. Header buttons remain unchanged. |
| Common questions H2 | Shared system body font, weight 350, 14px/1.35, exactly 1px smaller than question titles where the header is visible (≥1200px). Desktop-only header retained. Badge uses the homepage's lighter second ribbon red, `--homepage-band-2` (`#ff8177`), with a white icon. No Newsreader. |
| Question titles | Shared system body font, weight 450 (`--font-weight-text`), 13px below 640px / 15px above, line height 1.35. Existing question subtitles remain with system font, 14px/1.55, weight 300, and the 359px container hiding threshold. Title/subtitle gap is 1px when closed and 2px when expanded, selected via `aria-expanded`. No Newsreader anywhere in the card. |
| Answers | Match question subtitle typography through one shared CSS rule: system body font, weight 300, 14px at all widths, line height 1.55, muted ink. Answers wrap normally rather than using subtitle truncation. Padding is `0 18px 8px`; the question button's existing 8px bottom padding supplies the matching space above the answer. No reference-specific OpenType overrides. |
| Questions card | Shared white surface, line border, 14px base radius, canvas row hover. At desktop widths (≥1200px), translate the wrapper upward by 24px from its centered grid position. Retain normal stacked positioning at smaller widths. One divider under the header, without the old redundant first-row border. Inline expansion, independent state, 18px plus/minus icons, and reduced motion retained. No Browse all docs footer; the card ends after the last question. |
| Testimonials | Homepage styling with smaller quotes and attributions per the latest requests: raw customer SVGs in 40px slots, 18px/20px top padding, 16px/18px logo-to-quote gap, shared Newsreader italic quotes at 14px below 640px / 16px above, weight 350, line height 1.42. Stacked attribution: names and role/company at 12px below 640px / 13px above. Attribution weight 350, line height 1.4, 4px gap, 18px above. Rippling/Ramp logo heights 18px/23.5225px match homepage testimonial sizing. Remove decorative link arrows and hover borders. Keep the course's two-column auto-fitting grid and fictional data. |
| Customer strip | All 11 original homepage SVGs, preserving their source colors; retain the current course sizing, all-logo scrolling, and no More control. Reuse the shared homepage entrance keyframes and exact timing: wrapper `hero-content-enter` 320ms after 690ms; each logo `logo-enter` 220ms after `750ms + index * 70ms`, both with `cubic-bezier(0.22,1,0.36,1)` and `both` fill. Both fade in from a 4px downward offset. Use `motion-safe` so reduced motion shows logos immediately. |
| Calendar reveal | Layout starts pending only when the document initially renders route ID `/course`. `CourseLogos` reports completion through the layout-scoped context after all actual `hero-content-enter` / `logo-enter` CSS animation promises settle. Zero animations releases immediately, including reduced motion. `afterNavigate` releases the wait for successful client navigation (`from !== null`); document entry (`from === null`) preserves it. Homepage visibility still follows `frameRevealed`. No duplicated timing, referrer checks, or persisted entrance state. |
| Tooltips | Content: “Company · N reps took the course,” with fixed course-only placeholder counts in `CourseLogos.svelte`; no dates. Accessible button labels include the same company/count. Homepage treatment: system font, 11px, name weight 450/count 400, line height 1, white on ink, 6px/8px padding, 7px radius, 7px offset, homepage shadow. Retain course hover/focus behavior, viewport clamping, and reduced motion. |
| Colors/fonts | Use `--color-ink`, `--color-ink-muted`, `--color-surface`, `--color-canvas`, `--color-line`, `--color-brand`, `--site-bg`, `--site-font-heading`, and `--site-font-body` directly. No separate course palette or font faces. Captured fonts remain documentation assets only. |

Keep the existing Loops-derived column breakpoint, grid widths/gaps, vertical section offsets, testimonial/strip placement, and responsive stacking unless a shared style above explicitly overrides them. Keep all other existing copy and no-op/accordion behavior. Do not add Course to either header.

## Implementation phases

These completed phases record the original scope. For future revisions, follow the current Dinu styling specification and the latest user request rather than recreating superseded fonts/styles.

### Phase 1 — Establish the reference specification — COMPLETE

- Inspect published hero markup, CSS, font declarations, buttons, testimonials, logo strip, and bottom FAQ behavior.
- Capture the relevant sources and record exact visual values and responsive behavior below.
- Identify reusable repository assets and differences that later phases must account for.
- Deliver only reference documentation/assets and the updated plan. Do not create the route or components.

### Phase 2 — Add the route and hero structure — COMPLETE

- Add `src/routes/course/+page.svelte` and `src/lib/components/course/CourseHero.svelte`.
- Render one hero inside semantic `main`; set the document title to `Sign up for the course` (updated by the user's later request; no Dinu suffix).
- Use the existing shared layout without adding navigation entries.
- Implement exact headline, description, CTA labels, container geometry, fonts, colors, and desktop/stacked layouts from the specification below.
- Use local, scoped font families. Copy the captured static Newsreader 500 and final Inter 500 into `static/fonts/course/` in this phase; reuse existing Inter 400.
- Render hero CTAs and the inline “free tier” affordance as keyboard-focusable no-op buttons, preserving the reference appearance.
- Account for the existing in-flow Dinu header when setting the hero’s top position. Do not change the shared header.

### Phase 3 — Add inline Common questions — COMPLETE

- Use the three reference question labels and answer copy recorded below.
- Replace question links with accessible accordion buttons with `aria-expanded` and associated answer panels.
- Start all questions collapsed. Allow independent expansion and closing.
- Preserve the hero card’s closed geometry and breakpoint presentation; use the bottom FAQ’s plus/minus icons, answer typography, and expansion motion.
- Respect reduced motion. Expanded content must remain readable and must not clip.
- Keep “Browse all docs” visually faithful but make it a no-op control.

### Phase 4 — Add logos and placeholder testimonials — COMPLETE

- Populate the reference strip from `CUSTOMER_BRANDS`, preserving homepage order and existing assets.
- Match reference spacing, logo treatment, horizontal scrolling, published client visibility, and tooltips. Omit “More →.” Preserve homepage logo sizing metadata where needed for the substituted marks’ proportions.
- Reproduce the reference’s two compact testimonial blocks using the fixed copy below; keep data local to `/course` and render without navigation.
- Complete styling across the hero and responsive layouts.
- Do not replace homepage testimonials or change shared logo behavior.

### Phase 5 — Consolidated validation and handoff — COMPLETE

- Run Svelte/TypeScript validation once after implementation. Use `npx svelte-kit sync` followed by `npx svelte-check --tsconfig ./tsconfig.json`; `npm run check` also runs unrelated feature-tour tests.
- Do not create tests or run the existing test suite. Do not run validation after earlier phases.
- Inspect final source/diff for scoped styling, correct route structure, accessible accordion state, no-op controls, and unchanged navigation.
- Leave browser review and pixel-perfect visual acceptance to the user.
- Record consolidated validation results and remaining limitations in this document.

## Phase 1 reference specification

**Historical baseline:** The following exact Loops values document the original implementation. For conflicts, use the current Dinu styling specification above.

### Copy and intentional substitutions

Headline: **Transactional email service for your app**

Description: **Automated messages your app sends after an action: password resets, login codes, receipts. Send them from Loops alongside your marketing and product email, on a free tier that never expires.**

The words “free tier” are an inline underlined no-op affordance. CTA labels: **Start for free** and **Read the API docs**. No CTA arrows or sparkle are enabled in the reference hero.

Common questions use this fixed copy. Answers are new short copy because the reference hero links to docs rather than containing answers:

| Question | Inline answer |
| --- | --- |
| How do I send a transactional email? | Publish a transactional template in the Loops editor, then send its transactionalId, the recipient’s email, and any data variables through the API. Loops builds and sends the message from your template. |
| How do I set up SPF, DKIM, and DMARC? | Add the DNS records Loops provides for your sending domain and configure DMARC. SPF authorizes sending systems, DKIM signs messages, and DMARC checks alignment with the visible From domain. |
| How do I add and verify a sending domain? | Add your sending domain in Loops, copy the supplied records into your DNS settings, and verify the domain after the records have propagated. |

Card header: **Common questions**, with **From the docs** at the right. Footer label: **Browse all docs**; retain its reference arrow because this row remains a no-op affordance rather than an accordion.

Fixed fictional testimonials:

- Rippling: “Everything feels simple and clear, and our team picked it up without any extra training.” — **Maya Bennett**, Sales Lead
- Ramp: “We spend less time figuring things out and more time moving our work forward.” — **Alex Morgan**, Operations Lead

Include the substituted company after the role, matching the reference’s attribution format: “Sales Lead, Rippling” and “Operations Lead, Ramp.” Preserve decorative attribution arrows and their hover styling; the blocks do not navigate.

Homepage logo order: **Rippling, Ramp, Replit, Supabase, PostHog, Retool, RevenueCat, Lattice, Zip, Webflow, Algolia**. Course tooltips now replace “Customer since 2026” with fixed placeholder counts of reps who took the course. Current counts in that order: **48, 32, 24, 18, 36, 21, 15, 28, 17, 42, 26**. These are mock data, not verified participation figures; replace with supplied counts when available. Keep them local to the course rather than changing shared customer data.

### Geometry and responsive behavior

| Behavior | Desktop ≥1,200px | Tablet 810–1,199.98px | Mobile <810px |
| --- | --- | --- | --- |
| Hero side padding | 24px | 24px | 24px |
| Content maximum width | 1,248px | 1,248px, fluid | 1,248px, fluid |
| Hero bottom padding | 88px | 88px | 56px |
| Main columns | Row; 64px gap; vertically centered | Stack; 28px gap; left aligned | Stack; 28px gap; left aligned |
| Copy column | Flexible remaining width | Full width | Full width |
| Copy-to-testimonials gap | 56px | 28px | 28px |
| Heading/description wrapper | Max 700px; 10px gap | Full width; heading max 440px | Full width |
| Text-to-buttons gap | 28px | 28px | 28px |
| Testimonial wrapper | Full width, max 640px | Full width, max 700px | Full width, max 700px |
| Questions wrapper | Flexible; capped at 460px | Full width, max 700px | Full width, max 700px |
| Questions header | Visible | Hidden | Hidden |
| Divider before questions | None | 1px line + 24px bottom margin | 1px line + 24px bottom margin |
| Hero-columns-to-logo-wrapper gap | 28px | 28px | 28px |
| Additional logo-wrapper top padding | 48px | 0 | 0 |

The two desktop columns share remaining space, with the questions column capped at 460px; the left column is not an arbitrary fixed width. At the 1,248px container maximum, its resulting width is 724px.

The live reference’s hero starts at document Y=120px desktop, Y=112px tablet, Y=96px mobile because its outer shell provides top padding and its header is fixed. Dinu’s header is in flow: 72px at viewport widths ≥768px and 50px below 768px. In Phase 2, set course hero top padding to the reference start offset minus the actual Dinu header height: 48px desktop, 40px tablet, 24px at 768–809.98px, 46px below 768px. This keeps the hero’s starting position faithful without changing shared chrome.

The reference’s outer page uses a full-page `#fdfdfc` to `#f9f9f8` gradient. The agreed existing Dinu shell remains. Use the reference’s light color tokens within the course feature; do not transplant the reference shell or add a new dark-mode page theme.

### Typography, fonts, and colors

| Element | Exact reference styling |
| --- | --- |
| Headline | Newsreader normal 500; 44px desktop/mobile, 40px tablet; line-height 1.08; letter-spacing −0.02em, except −0.015em below 500px; balanced wrapping. |
| Description | Inter 400; 20px/28px; letter-spacing −0.01em; balanced wrapping; muted text. |
| Inline description affordance | Ink color, 1px underline, 3px underline offset. |
| CTA labels | Inter 500; 15px/20px; letter-spacing −0.01em; nowrap. |
| Main ink | `#21201c` |
| Muted text / logo resting color | `#63635e` |
| Panel / button surface | `#fdfdfc` |
| Light fill / secondary button hover | `#f9f9f8` |
| Standard border | `#dad9d6` |
| Inner question separators | `#e9e8e6` |
| Strong border / secondary hover border | `#cfceca` |
| Questions badge | `#fc5200`, 26px circle, 14px white chat icon. |

Preserve headline/body OpenType settings: `"blwf" on, "cv03" on, "cv04" on, "cv09" on, "cv11" on`. The reference headline uses a static Newsreader 500 file, not the existing variable font; use the captured file under a local course family. Do not inherit pricing’s lighter Newsreader 350 override.

Font comparison findings:

- Published Inter 400 is byte-identical to `static/fonts/pricing/inter-400.woff2`; reuse it.
- The first published Latin Inter 500 is byte-identical to the existing Inter 500. A later normal Latin Inter 500 declaration overlaps it and uses a different file (`d3tHnaQIAeqiE5hGcRw4mmgWYU.woff2`). Use captured `inter-500-final.woff2` for the course to preserve declaration precedence.
- Published static Newsreader 500 differs from `static/fonts/newsreader.woff2`; captured as `newsreader-500.woff2`.
- Testimonials intentionally use system fonts, detailed below. Do not replace their italic face with Newsreader.

### CTA buttons

- Both use the `lg` reference preset: min-height 52px, padding 14px 18px, 999px radius, border-box sizing, 12px gap between buttons, intrinsic width. Keep them in one row at ordinary reference widths.
- Primary: flat-looking ink gradient (`#21201c` at both stops), no border, surface-colored text. Rest shadow: `inset 0 1px 2px` with surface at 4% opacity and `0 2px 5px` with ink at 12% opacity. Hover shadow: `inset 0 1px 3px` with surface at 6.5% and `0 3px 8px -2px` with ink at 18%.
- Secondary: surface fill, 1px standard border, ink text, no rest shadow. Hover: `#f9f9f8`, border `#cfceca`, `0 1px 3px` ink at 7% opacity.
- Both press to `scale(0.98)`. The larger preset’s lift and sheen do **not** apply to these `lg` hero buttons.
- Background/border/color transitions: 180ms `cubic-bezier(0.23,1,0.32,1)`; shadow: 220ms with the same curve; transform: 220ms `cubic-bezier(0.34,1.56,0.64,1)`.
- Focus-visible outline: 2px ink, 3px offset. Disable motion under reduced motion while preserving focus indication.
- Use real `type="button"` controls with no action. Do not copy reference analytics wrappers or click handlers.

### Questions card and inline expansion

- Card: 1px border, 16px radius, clipped rounded perimeter. Desktop fill is surface color and border is `#dad9d6`; smaller variants use `#e9e8e6` border and inherit the feature background.
- Desktop header: 13px 18px padding, 10px internal gap, 1px lower separator; main text Inter 500/14px; right caption Inter 400/12.5px. The badge remains reference orange.
- Closed question rows: min-height 44px, padding 8px 18px, 16px internal gap, Inter 500/15px/1.4, ink text. Allow wrapping as the reference does.
- Row hover fill: `#e9e8e6`, 160ms ease. Footer row uses Inter 400/14px, muted text. Preserve its 14px diagonal arrow and hover shift of `(2px, −2px)`.
- The reference's `.la-desc` snippets are visible question subtitles when the questions wrapper is wider than 359px; hide them at container widths ≤359px. They are separate from the new accordion answers. Use a 2px title/subtitle gap, Inter 400/14px/1.45, muted color, and single-line ellipsis. The subtitles are “Send, test, and troubleshoot transactional email.”, “How SPF, DKIM, and DMARC work with Loops.”, and “Add a sending domain to your account.” in question order. **Post-implementation review corrected the original mistaken assumption that these snippets were always hidden.**
- The `windowHeight: 520` reference prop only selects the desktop framed variant. It does **not** set a 520px card height. Keep card height content-driven.
- Intentional accordion adaptation: preserve hero row/header/card styling, use bottom FAQ plus/minus icons and expansion behavior. Do not copy the bottom FAQ’s 22px/24px outer card padding or 17px/600 question styling onto the hero rows.
- Bottom FAQ icons use a 24×24 viewBox, 20px rendered width, stroke width 2, `#63635e`; horizontal segment `(5,12)→(19,12)`, plus vertical `(12,5)→(12,19)`. Minus is the horizontal segment only.
- Bottom FAQ open state reveals answer opacity from 0 to 1 and adds a 14px gap. Motion is a spring with duration 0.4 seconds, bounce 0.2, delay 0. Match this in Svelte without adding a motion dependency; reduced motion expands immediately.
- Answer type: Inter 400, zero letter-spacing, muted color, with the same OpenType settings as the reference text; desktop 16.8px/1.7, tablet 20px/1.7, 500–809px 18px/1.45, below 500px 17px/1.45. Keep hero’s 18px horizontal inset and apply the 14px open gap plus an 8px bottom inset to the revealed answer.
- Answers expand in normal flow. Keep hidden panels out of the accessibility tree and retain keyboard focus on their triggering buttons.

### Testimonials

- Exact compact grid: `repeat(auto-fit, minmax(min(220px, 100%), 1fr))`, 32px column gap, 24px row gap, no additional grid top margin. It naturally stacks when the available width cannot fit two columns plus the gap.
- Each block: 1px standard top border, 14px top padding, 10px vertical gap between logo, quote, and attribution.
- Use existing Rippling/Ramp assets for substituted logos, proportionally contained in the compact 27px reference logo slot. Render the testimonial marks in ink, as the reference does.
- Quote: `Iowan Old Style, Apple Garamond, Baskerville, Times New Roman, serif`, italic, 17px/1.4, −0.01em, ink.
- Attribution: `ui-sans-serif, system-ui, -apple-system, sans-serif`, 13px/1.4, 6px gap. Name weight 500/ink; role and company muted.
- Decorative attribution arrow: 13×13px, viewBox 0 0 16 16, stroke 1.4, 2px left margin, rest opacity 0.55. On hover translate 3px right and raise opacity to 1 over 200ms `cubic-bezier(0.23,1,0.32,1)`; border color changes over 200ms ease.

### Logo strip

**Correction to the preliminary assumption:** the reference keeps logos and horizontally scrolls below desktop; it does not hide a subset at narrower widths. The homepage component’s hiding rules are unsuitable here.

- Reference hero config: `placement="Stacked"`, `align="Edges"`, size 18, gap 28, reveal startDelay 917, no Conductor/YC. For Dinu, use all 11 homepage brands and no More control.
- Strip is an inline-size container. Logo base height is `clamp(15px,1.45cqw,18px)` with per-mark optical scale; preserve substituted SVG proportions and homepage sizing relationships.
- Logo slots: flex-none, min-height 32px. Desktop distributes slots across the strip, with gap `clamp(20px,2cqw,32px)`.
- Below 1,200px: horizontal scrolling, hidden scrollbar, padding `4px 0 56px`, margin `−4px 0 −56px` to retain tooltip space. At ≥768px use safe centered justification; narrower layouts begin at the start.
- Below 650px: 28px gap, 12px inline padding, 24px-wide/32px-tall surface-to-transparent fades at both ends.
- Historical reveal reference: opacity 0 / translateY(6px), 420ms `cubic-bezier(0.16,1,0.3,1)`, stagger `(index+1)*49ms`. The captured HTML contains the hidden state, while the published client component initializes visible outside Framer preview; its 917ms prop only delays preview. The user's later request supersedes the initial static course behavior: use the homepage CSS entrance animation specified in the current styling table, without a JavaScript reveal timer.
- Tooltips: 8px below logo, 11.5px Inter 500/1.3, 5px 9px padding, 6px radius, ink background, `#f9f9f8` text, date text `#cfceca`; clamp within viewport. Hover/focus may reveal tooltips; no logo navigation or click action is required.
- Reduce-motion logos remain visible with no transforms/transitions. Do not leave them hidden if client JavaScript has not run.

## Acceptance and execution log

Current acceptance: `/course` preserves the reference hero composition and responsive behavior while using the current Dinu styling specification, agreed copy/logo/testimonial substitutions, inline accordion, no-op controls, and existing shared shell. Browser visual acceptance remains with the user; matching Loops font, button, color, or testimonial styling is no longer required.

No backend, dependency, enrollment flow, navigation addition, or later reference section is required.

### Phase 1 — Complete

- **Implemented:** Created this standalone phased plan and captured published reference HTML/CSS, relevant component sources, exact missing font assets, and metadata under `docs/references/loops-course/`. No application route/component/style was added or changed.
- **Learned:** Confirmed responsive geometry, tablet-specific headline size, outer-shell top offsets, 52px CTA preset, compact system-serif testimonials, natural-height questions card, desktop-only question header, bottom FAQ spring timing and answer typography, and horizontal logo scrolling. Confirmed existing Inter 400 matches; discovered static heading and later Inter 500 assets differ from existing fonts.
- **Corrections carried forward:** Replaced preliminary logo visibility/hiding assumption with scrolling. Documented that the 520px card prop is a variant switch, not an actual height. Specified how to keep the hero’s vertical start while preserving Dinu’s in-flow header. Font reuse is limited to matching assets.
- **Implementation defaults recorded:** Light reference tokens scoped to course; fixed answer copy; independent accordions initially closed; original card styling retained around bottom-FAQ answer behavior. These resolve later implementation details without changing the agreed outcome.
- **Checks:** Source inspection and font-byte comparison only. No tests, build, Svelte validation, browser, or Playwright run.
- **Outstanding:** Phases 2–5 remain pending. Pixel-perfect rendering has not been browser-verified. Execute the next phase only when requested.

### Phase 2 — Complete

- **Implemented:** Added `src/routes/course/+page.svelte` with `Course | Dinu` as the title and one hero inside semantic `main`. Added `src/lib/components/course/CourseHero.svelte` with the exact reference headline/description, keyboard-focusable no-op CTAs and inline “free tier” button, scoped light color tokens and font families, reference typography, button hover/press/focus states, and reduced-motion handling. Copied the two captured font assets to `static/fonts/course/newsreader-500.woff2` and `static/fonts/course/inter-500.woff2`; Inter 400 reuses the existing pricing asset.
- **Layout:** Applied the 24px side padding, 1,248px maximum content width, header-adjusted top offsets, responsive bottom padding, 28px stacked gaps, 64px desktop column gap, tablet heading width/size, and desktop text width. The desktop grid reserves the 460px questions column without rendering an empty placeholder element. The questions card itself remains Phase 3 work.
- **Learned:** Confirmed the shared header is 72px at ≥768px and 50px below that breakpoint. Course needs no shared layout or navigation edits. Local font names and inherited course color/font variables keep the new styling separate from the global pricing font definitions. The reference's equal flexible desktop columns resolve to a capped 460px right column throughout the desktop breakpoint, so the grid reproduces that geometry.
- **Implementation choice:** The CTA row stays horizontal when both buttons fit and wraps only at very narrow widths to avoid overflow; labels remain unbroken. The reference surface color is confined to the hero, preserving the existing Dinu shell.
- **Continuation details:** In Phase 3, insert the questions wrapper as the second child of `.hero-columns`, with full width and a 700px maximum in stacked layouts. In Phase 4, insert testimonials after `.hero-introduction` inside `.hero-copy`, and the logo wrapper after `.hero-columns` inside `.hero-container`. Existing wrapper gaps are ready for these additions. No testimonial, logo strip, questions card, or accordion has been implemented yet.
- **Checks:** No tests, build, Svelte validation, browser, or Playwright run, as required for this phase. Consolidated validation remains Phase 5 work.
- **Deviations and reasons:** No phase scope changes. The reserved grid column supplies the planned desktop geometry while the later-phase card is absent.
- **Outstanding:** Phases 3–5 remain pending. The full hero and pixel-perfect browser acceptance are not complete. Execute only the next phase the user requests.

### Phase 3 — Complete

- **Implemented:** Added `src/lib/components/course/CourseQuestions.svelte` and inserted it as the second child of `.hero-columns` in `CourseHero.svelte`. The card contains the three agreed question/answer pairs, the desktop-only Common questions / From the docs header and orange chat badge, and a keyboard-focusable no-op Browse all docs button with the reference diagonal arrow. Added the course-local inner-border color token without changing shared styles or navigation.
- **Layout and styling:** Preserved the natural-height card, 16px rounded perimeter, 18px row insets, 44px minimum closed rows, separators, hover colors, desktop 460px cap, and stacked 700px cap with the external divider and 24px gap. The accordion uses the bottom FAQ's 20px plus/minus icons and responsive answer typography, retaining the hero card's question styling. Answers receive the specified 14px top gap and 8px bottom inset.
- **Interaction and accessibility:** All questions initially render collapsed and toggle independently using real buttons with `aria-expanded` and stable `aria-controls` / `aria-labelledby` IDs. Answer-region wrappers stay mounted; collapsed regions are `aria-hidden` and inert immediately, including while their contents animate out. Focus remains on the triggering button. Focus outlines are inset within the rounded card so they remain visible. Expanded answers occupy normal flow and have no fixed-height limit.
- **Motion and implementation choice:** Used Svelte's existing slide transition with a local damped spring easing over 400ms, approximating the reference's 0.2 bounce without adding a motion dependency. Overrode slide's short default opacity ramp so answer opacity follows the full expansion. The existing Svelte `MediaQuery` pattern makes expansion immediate for reduced motion; card/row/icon hover transitions also stop. This reproduces the specified timing and character, but the original Framer spring is not executed and identical motion has not been visually confirmed.
- **Learned:** The captured card source applies both a header bottom border and a first-row top border in the desktop framed variant; the implementation retains that geometry. Plus/minus icons toggle in place; only the no-op docs footer arrow uses the diagonal hover translation. Keeping accessibility state on wrappers outside the transitioning conditional content hides answers immediately during closing.
- **Continuation details:** Phase 4 remains responsible for testimonials after `.hero-introduction` within `.hero-copy` and the logo wrapper after `.hero-columns` within `.hero-container`. The shared header, mobile navigation, homepage customer data, and homepage testimonials remain untouched.
- **Checks:** No tests, build, Svelte validation, browser, or Playwright run. Consolidated validation remains Phase 5 work.
- **Outstanding:** Phases 4–5 remain pending. The full hero and pixel-perfect visual acceptance remain incomplete. Execute only the next phase the user requests.

### Phase 4 — Complete

- **Implemented:** Added `src/lib/components/course/CourseTestimonials.svelte` with the agreed fictional Rippling/Ramp quotes, names, roles, and company attributions. Added `src/lib/components/course/CourseLogos.svelte`, populated directly from all 11 `CUSTOMER_BRANDS` entries in homepage order, without a More control. Inserted testimonials after `.hero-introduction` inside `.hero-copy`, and the logo wrapper after `.hero-columns` inside `.hero-container`. Homepage data, shared logo/testimonial components, headers, and navigation were not edited.
- **Testimonials and responsive layout:** Applied the reference's auto-fitting 220px-minimum grid, 32px column / 24px row gaps, 14px top padding, 10px internal gaps, 27px logo slots, italic system-serif quotes, 13px system-font attributions, borders, and decorative arrow hover treatment. The wrapper is capped at 700px in stacked layouts and 640px on desktop. Existing hero gaps now position the blocks 28px below the introduction in stacked layouts and 56px below on desktop. Testimonial SVG masks use 85% of each substituted asset's intrinsic width, matching the reference compact-width factor while preserving proportions. Static figure/blockquote/figcaption semantics avoid adding keyboard stops or actions to the fictional testimonials.
- **Logo layout and treatment:** Used the reference's inline-size container and `clamp(15px, 1.45cqw, 18px)` base height. Optical scales are derived from the existing homepage `tileHeight / 18` metadata, retaining each substituted mark's relative size and intrinsic aspect ratio. Local SVG masks render strip marks in reference muted ink and testimonial marks in main ink. Desktop adds the specified 48px wrapper top padding and distributes all marks with the container-based gap. Below 1,200px, every mark remains present in a horizontally scrolling strip with hidden scrollbars and reserved tooltip space. At 768px and above, safe centered justification falls back to the start when the marks overflow. Below 650px, 12px inline padding and the two 24px surface fades apply.
- **Interaction and accessibility:** Logo controls are real no-op buttons with accessible brand / customer-since labels. Tooltips appear on hover or focus, use the reference type, colors, insets, radius, 8px offset, and 100ms hover/focus delay, and clamp to the intersection of the strip and viewport. Pointer entry, focus, scrolling, and window resizing update their position; these handlers only position the tooltip. The strip is a labeled, keyboard-focusable region for native horizontal scrolling. Decorative masks, arrows, and duplicate tooltip text are hidden from assistive technology. No click handlers, navigation, analytics, or network actions were added.
- **Learned / reveal behavior:** Reconfirmed from the captured logo source that ordinary published runtime starts with logos visible; the 917ms delay and hidden-to-visible reveal are Framer-preview behavior. The implementation starts visible in SSR and retains the reference 420ms transition curve and `(index + 1) * 49ms` staggering without adding a preview timer or hiding content before JavaScript. Reduced motion disables logo/tooltip and testimonial transitions and removes decorative hover movement. This is the published-runtime behavior recorded in Phase 1, not an added entrance animation.
- **Deviations and reasons:** No phase scope changes. Monochrome masks adapt homepage asset colors to the agreed reference treatment without modifying the shared SVG files. Reference testimonial links become static semantic figures; their arrows remain decorative, as required by the no-navigation substitution. Exact rendered appearance remains unconfirmed pending user review.
- **Checks:** No tests, build, Svelte validation, browser, or Playwright run. Consolidated validation is reserved for Phase 5.
- **Outstanding / continuation:** Phase 5 remains pending. Run the documented direct Svelte validation and final source/diff review only when Phase 5 is requested; do not run `npm run check`, which also runs unrelated tests. Record any fixes and validation results here. Browser review and pixel-perfect visual acceptance remain with the user, and the Phase 3 spring approximation remains an explicitly recorded limitation. Do not start another phase automatically.

### Phase 5 — Complete

- **Implemented / reviewed:** Completed the consolidated source review of `/course` and all four course components. Confirmed one hero inside semantic `main`, the requested title and copy, local component styling and course-specific font families, independent initially collapsed question controls, stable answer IDs and accessibility state, reduced-motion handling, no-op non-accordion controls, fictional testimonials, and all homepage brands in their existing order without More. Shared layout, desktop/mobile headers, homepage data/components, and global styles have no tracked changes; Course was not added to navigation.
- **Validation results:** `npx svelte-kit sync` completed successfully. The first `npx svelte-check --tsconfig ./tsconfig.json` run reported 0 errors and 1 accessibility warning in `CourseLogos.svelte`: a noninteractive region had a nonnegative tab index. After the fix below, the same Svelte/TypeScript check completed successfully with **0 errors and 0 warnings**. It was repeated only to verify that correction. No test suite, new tests, production build, browser, or Playwright checks were run.
- **Fix / learned:** Removed the logo strip's redundant `tabindex="0"` and its unused focus-outline rule. The strip retains its labeled region and horizontal scrolling; each logo remains a native keyboard-focusable button with a focus outline and tooltip. Keyboard users can tab through the marks without an extra stop on the container. This supersedes Phase 4's note describing the container itself as keyboard-focusable and resolves the Svelte accessibility warning without suppressing diagnostics or changing its semantic role.
- **Asset verification:** All 14 locally referenced assets (3 fonts and 11 customer SVGs) exist. Both new course font files are byte-identical to their captured published-reference files. These were source/file checks, not rendered visual comparisons.
- **Deviations and reasons:** No additional feature scope or dependency changes. The accessibility correction is the only implementation change in this phase. Validation covers Svelte/TypeScript diagnostics and source consistency; it does not establish pixel-perfect rendered appearance.
- **Outstanding / handoff:** All five implementation phases are complete. User browser review remains for `/course` against **https://loops.so/transactional-email** at equivalent desktop (≥1,200px), tablet (810–1,199px), and mobile (<810px) widths, including narrower horizontal logo scrolling, hover/focus tooltips, and inline answer expansion. Allow the agreed Dinu shell, customer/testimonial substitutions, no-op controls, and accordion adaptation. Exact visual matching has not been browser-verified; the Phase 3 damped spring remains an approximation of the original Framer spring. Further changes should follow user feedback, not start automatically.

### Post-implementation review

- **Request:** The user asked to review the completed work for sloppiness and mistakes. This is a correction pass, not an additional implementation phase.
- **Visual mistake corrected:** The original specification incorrectly described the reference's `.la-desc` snippets as always hidden. Both captured HTML/CSS and the question-card component show that these subtitles are visible above a 359px container width. Restored the three exact descriptions, 2px text-stack gap, 14px/1.45 muted typography, single-line truncation, and container-based hiding. This also restores the taller closed-card geometry on desktop and wider stacked layouts. The new inline answers and plus/minus controls remain. This supersedes the original Phase 1 assumption and Phase 3's incomplete description of closed-row geometry.
- **Typography corrected:** Added the bottom FAQ's OpenType settings to answer paragraphs; the font family, size, and line height were already correct.
- **Unnecessary code removed:** Removed logo reveal delay variables, the unused loop index, inactive opacity/transform transitions, and redundant reduced-motion logo resets. There is no reveal state change in the course, so these declarations did nothing. Logo visibility, hover/focus tooltips, and scrolling remain intact. Also removed an unused question-icon class. This supersedes Phase 4's note about retaining reveal staggering.
- **Source review:** Rechecked the exact badge/footer SVG paths, local font definitions, hero breakpoints and column geometry, testimonial source styling and asset proportions, tooltip clamping, accordion accessibility state, no-op controls, and shared-shell isolation against the captured sources. No additional source defect was identified. The source and captured HTML differ in initial logo visibility; the specification above now records that distinction explicitly.
- **Validation:** `npx svelte-check --tsconfig ./tsconfig.json` passed after these corrections with **0 errors and 0 warnings**. Shared tracked sources still have no changes, including both headers. No tests, production build, browser, or Playwright checks were run.
- **Remaining limitation:** Rendered pixel-perfect acceptance is still pending user browser review. The accordion spring remains the documented approximation.

### Broader-site styling adaptation

- **Request / changed direction:** The user asked to use the broader site's obvious styles for H1/H2 text, testimonials, buttons, and smaller details. This is an authorized styling revision after the completed phases, not a new phase or a return to the old pixel-perfect typography requirements.
- **Learned:** The homepage uses the shared variable Newsreader with lighter weights, system body text, 44px CTAs through `ButtonLink`, original customer SVG colors, and stacked testimonial captions. Pricing FAQ typography supplies the closest existing treatment for questions and answers. The site's container, brand red, white surfaces, neutral borders, and tooltip styles also differ from the captured Loops values.
- **Implemented:** Replaced course font faces and palette with existing site tokens. Used `SiteContainer` and the homepage's `ButtonLink` CTA treatment. Matched homepage heading/description and testimonial typography, logo sizing, spacing, and attribution. Applied pricing FAQ typography, shared card radius/colors, and brand badge; removed the redundant desktop divider. Restored original logo colors and homepage tooltip styling. Removed testimonial arrows/hover borders and now-unused button/font/mask CSS.
- **Preserved:** Hero-only route, reference copy and composition, independent initially collapsed inline questions, stable accessible answer controls, existing spring/reduced-motion handling, no-op CTAs/docs/logo controls, all 11 logos in homepage order, no More, fictional course-only testimonials, shared shell, and unchanged navigation.
- **Cleanup:** Removed the two now-unused application font copies and the empty `static/fonts/course/` directory; retained exact captured fonts under `docs/references/loops-course/` for historical source documentation. Removed the questions card's inactive border transition.
- **Validation:** `npx svelte-check --tsconfig ./tsconfig.json` passed with **0 errors and 0 warnings**. Source review confirmed no remaining course font/palette references, removed font assets, no-op shared buttons without `href`, and no tracked changes to shared components, styles, customer data, or headers. No tests, production build, browser, or Playwright checks were run. Final cleanup after validation changed formatting and removed an inactive CSS transition only.
- **Remaining:** User browser review of the Dinu-styled hero remains pending. The accordion motion remains the documented approximation. No further phase is authorized automatically.

### Header-style hero buttons

- **Request:** Make the two hero buttons more similar in style to the header buttons.
- **Learned:** The desktop header uses the shared `ButtonLink` primary/secondary variants with `size="small"` and the default pill shape. The course had copied the homepage hero's larger sizing and custom primary shadow/lift instead.
- **Implemented:** Both course CTAs now use the same component props as their desktop header counterparts: 40px height, 14px text, 12px horizontal padding, full pill shape, and shared colors/hover/focus treatment. Removed the course height override, soft-pill shape, custom shadow, and hover lift.
- **Preserved:** Button labels, no-op behavior, existing CTA row spacing/wrapping, the rest of the hero, and both headers remain unchanged.
- **Review:** Compared the final button props directly with `DesktopHeader.svelte` and `ButtonLink.svelte`. No tests, validation commands, build, browser, or Playwright checks were needed for this existing-prop styling change.

### Smaller testimonial quotes

- **Request / implemented:** Reduced the course testimonial quote text from 16.5px to 14px below 640px, and from 18.5px to 16px at wider widths.
- **Preserved:** Shared Newsreader italic styling, weight, line height, attribution sizes, logos, and testimonial spacing.
- **Review:** Source-reviewed both font-size declarations. No tests, validation commands, build, browser, or Playwright checks were needed for this CSS-only change.

### Smaller testimonial names

- **Request / implemented:** Reduced the testimonial names from 14px to 12px below 640px, and from 15px to 13px at wider widths, using the existing `.person` selector.
- **Preserved:** Role/company text sizes, quote styling, logos, and spacing.
- **Review:** Source-reviewed both name-size declarations. No tests, validation commands, build, browser, or Playwright checks were needed for this CSS-only change.

### Smaller testimonial titles

- **Request / implemented:** Reduced the role/company text to match the names: 12px below 640px and 13px at wider widths. Both attribution lines now inherit these sizes from `figcaption`; removed redundant name-specific size overrides.
- **Review:** Source-reviewed the shared attribution sizing. No tests, validation commands, build, browser, or Playwright checks were needed for this CSS-only change.

### Hero buttons 10% larger

- **Request / implemented:** Enlarged both course hero buttons by 10% from the header-sized baseline: height 40px → 44px, horizontal padding 12px → 13.2px, and text 14px → 15.4px. Applied identical local Tailwind overrides to the shared buttons so their layout dimensions grow naturally.
- **Preserved:** Header-style pill shape, colors, hover/focus treatment, labels, no-op behavior, and CTA row wrapping/spacing. Shared buttons and both headers remain unchanged.
- **Review:** Source-reviewed both matching overrides. No tests, validation commands, build, browser, or Playwright checks were needed for this styling-only change.

### Hero buttons another 10% larger

- **Request / implemented:** Increased both hero buttons by another 10% from their current dimensions: height 44px → 48.4px, horizontal padding 13.2px → 14.52px, and text 15.4px → 16.94px. This is 21% above the original header-sized baseline.
- **Preserved / review:** Matching local overrides retain header styling and no-op behavior. Source-reviewed the two identical class changes; no tests, validation commands, build, browser, or Playwright checks were needed.

### Shorter hero description

- **Request / implemented:** Replaced the original description with: “Send password resets, login codes, and receipts with Loops. Start on a free tier that never expires.” This supersedes the original reference description while keeping the key examples and free-tier message.
- **Preserved / review:** Retained description typography and the inline no-op “free tier” button. Source-reviewed the copy change; no tests, validation commands, build, browser, or Playwright checks were needed.

### Smaller Common questions titles

- **Request / implemented:** Reduced the three question titles by 2px: 19px → 17px below 640px and 21px → 19px at wider widths.
- **Preserved / review:** Retained shared Newsreader styling, weight, line height, section heading, subtitles, answers, and accordion behavior. Source-reviewed both size declarations; no tests, validation commands, build, browser, or Playwright checks were needed.

### Remove Browse all docs

- **Request / implemented:** Removed the Browse all docs footer button and its arrow from the Common questions card. The card now ends after the third question.
- **Cleanup / review:** Removed all footer-specific border, typography, hover, and reduced-motion CSS. Retained the question separators and accordion behavior. Source-reviewed the removal; no tests, validation commands, build, browser, or Playwright checks were needed.

### Slightly smaller Common questions heading

- **Request / implemented:** Reduced the Common questions H2 from 21px to 20px, retaining its font, weight, line height, and desktop-only visibility.
- **Review:** Source-reviewed the single font-size change; no tests, validation commands, build, browser, or Playwright checks were needed.

### Tighter closed-question spacing and smaller answers

- **Requests / implemented:** Reduced the title/subtitle gap from 2px to 1px only when the question is closed, using the existing `aria-expanded` state. Reduced all expanded answer paragraphs from 16px/17px to 14px below 640px / 15px above.
- **Preserved / review:** Retained expanded title/subtitle spacing, answer copy, fonts, weights, line heights, and accordion behavior. Source-reviewed the state selector and both answer-size declarations; no tests, validation commands, build, browser, or Playwright checks were needed.

### Wider hero description and matching answer typography

- **Requests / implemented:** Allowed the hero description to fill its copy column with normal wrapping. Moved the desktop 700px width cap from the whole text group to H1 only. Unified question subtitle and answer typography in one CSS rule: shared system font, 14px, weight 300, line height 1.55, muted ink. Removed the separate desktop answer-size override.
- **Learned:** Balanced paragraph wrapping was shortening the visible lines; removing it widens the description without changing the two-column grid or question-card placement. Sharing the typography rule keeps answers and subtitles consistent at every breakpoint while retaining their different wrapping behavior.
- **Review:** Source-reviewed the width and typography changes. No tests, validation commands, build, browser, or Playwright checks were needed for these CSS-only revisions.

### Equal button spacing, smaller heading, and narrower description

- **Requests / implemented:** Added a transparent 1px border to the primary hero button, matching the secondary button's existing border so their identical padding and heights produce identical internal spacing. Reduced the Common questions H2 from 20px to 19px. Capped the hero description at 640px in response to feedback that the full-column version was too wide; retained normal wrapping and responsive fitting.
- **Learned:** Matching button padding alone leaves a difference when only one variant has a border. A transparent border corrects that difference while retaining the filled appearance and shared header styles.
- **Review:** Source-reviewed the matching border dimensions, heading size, and description cap. No tests, validation commands, build, browser, or Playwright checks were needed for these CSS-only revisions.

### Common questions heading reduced again

- **Request / implemented:** Reduced the Common questions H2 another 1px, from 19px to 18px, retaining its font, weight, line height, and desktop-only visibility.
- **Review:** Source-reviewed the heading size. No tests, validation commands, build, browser, or Playwright checks were needed.

### Question titles reduced again

- **Request / implemented:** Reduced all three question titles another 1px: 17px → 16px below 640px and 19px → 18px at wider widths. Retained the font, weight, line height, subtitle/answer styling, and accordion behavior.
- **Review:** Source-reviewed both title-size declarations. No tests, validation commands, build, browser, or Playwright checks were needed.

### System font throughout Common questions

- **Request / implemented:** Changed the Common questions H2 and each question title from Newsreader to `--site-font-body`. All text in the card now uses the site's shared system body font.
- **Learned / review:** Subtitles and answers already used the system font; the H2 and question-title declarations were the remaining Newsreader overrides. Retained existing sizes, weights, line heights, spacing, and accordion behavior. Source-reviewed the font declarations; no tests, validation commands, build, browser, or Playwright checks were needed.

### Common questions moved up

- **Request / implemented:** Moved the Common questions wrapper 24px upward with `translate` at the existing ≥1200px desktop breakpoint.
- **Learned / review:** The desktop grid centers the widget against the entire hero copy/testimonials column. A local offset raises the card while preserving grid dimensions and the normal stacked layout at smaller widths. Source-reviewed the breakpoint and offset; no tests, validation commands, build, browser, or Playwright checks were needed.

### Smaller system-font heading and question titles

- **Request / implemented:** Reduced the Common questions H2 from 18px to 17px and all question titles from 16px/18px to 15px below 640px / 17px above.
- **Review:** Source-reviewed all three size declarations. Retained system typography, weights, line heights, subtitles, answers, and the desktop offset. No tests, validation commands, build, browser, or Playwright checks were needed.

### Heading and question titles reduced another step

- **Request / implemented:** Reduced the Common questions H2 from 17px to 16px and all question titles from 15px/17px to 14px below 640px / 16px above.
- **Review:** Source-reviewed all three size declarations. No other styling or behavior changes; no tests, validation commands, build, browser, or Playwright checks were needed.

### Smaller titles with a header 1px below them

- **Request / implemented:** Reduced question titles from 14px/16px to 13px below 640px / 15px above. Reduced the Common questions H2 from 16px to 14px, exactly 1px smaller than titles at the desktop widths where the header is visible.
- **Review:** Source-reviewed all three sizes and the existing desktop-only header breakpoint. Retained other styling and behavior; no tests, validation commands, build, browser, or Playwright checks were needed.

### Homepage entrance animation for course logos

- **Request / implemented:** Applied the homepage's exact entrance classes to the course logo wrapper and each logo button. The wrapper fades and rises over 320ms after 690ms; individual logos fade and rise over 220ms, starting at 750ms with 70ms stagger in homepage order. Reused the globally loaded `hero-content-enter` and `logo-enter` keyframes and their `cubic-bezier(0.22,1,0.36,1)` easing rather than duplicating animation CSS.
- **Learned:** The homepage combines a wrapper entrance in `Hero.svelte` with a staggered entrance in `CustomerLogos.svelte`; matching both reproduces the visible animation. CSS drives the entrance without waiting for client JavaScript. `motion-safe` bypasses both animations for reduced motion, leaving the logos immediately visible.
- **Review:** Compared the animation classes, index variable, global keyframes, and shared stylesheet loading with the homepage sources. Preserved course logo sizing, scrolling, tooltips, all 11 marks, and no-op controls. No tests, validation commands, build, browser, or Playwright checks were needed for this styling change.

### Course browser tab title

- **Request / implemented:** Changed the `/course` document title from `Course | Dinu` to exactly `Sign up for the course`, without a separator or brand suffix.
- **Review:** Source-reviewed the route's `<title>` and confirmed the shared layout does not add a title suffix. Updated the confirmed requirements and phase instructions. No tests, validation commands, build, browser, or Playwright checks were needed for this copy change.

### Homepage ribbon red for the Common questions circle

- **Request / implemented:** Changed the circle background to `--homepage-band-4`, the darkest red (`#7e201d`) used by the homepage ribbons. Kept the white chat icon and existing circle size.
- **Learned / review:** The previous `--color-brand` matched the third ribbon; selected the fourth ribbon for a deeper red using the existing shared token. Source-reviewed the homepage stroke colors, global token definition, and badge declaration. No tests, validation commands, build, browser, or Playwright checks were needed for this color change.

### Lighter Common questions circle

- **Request / implemented:** Replaced the dark fourth ribbon red with the lighter second ribbon red, `--homepage-band-2` (`#ff8177`), following the user's color feedback. Kept the white icon and circle dimensions.
- **Review:** Source-reviewed the shared color token and badge declaration. Updated the current specification; the prior darker selection is superseded. No tests, validation commands, build, browser, or Playwright checks were needed.

### Course-rep counts in logo tooltips

- **Request / implemented:** Replaced each logo's customer date with “N reps took the course,” retaining the company name. Updated accessible button labels to include the count, and renamed the date styling class to `course-count` while retaining its typography.
- **Assumption / learned:** Actual counts were not supplied; used fixed, varied placeholder counts keyed by brand ID in `CourseLogos.svelte`, documented in the current content specification above. Fixed values keep rendering consistent and avoid changing homepage customer metadata. Real participation figures remain to be supplied.
- **Review:** Source-reviewed all 11 brand/count mappings, tooltip copy, accessible labels, and the renamed styling selector. Hover/focus behavior, viewport clamping, logo entrance animation, and no-op controls remain. No tests, validation commands, build, browser, or Playwright checks were needed for this content change.

### Proposed calendar reveal architecture — subsequently implemented below

- **Requested behavior:** On direct document entry to `/course` or refresh, reveal the shared calendar widget after the course logo entrance finishes. On client navigation from another site page, keep it immediately available.
- **Pre-change behavior / learned:** `+layout.svelte` owns `BookingWidget` visibility. Homepage visibility is driven by `HomepageFrame` reporting when its ribbons clear the widget; the logo entrance has independent CSS timing. Course previously made the widget immediately visible through the non-homepage branch.
- **Recommended ownership:** Keep visibility policy in the shared layout. Use a small, layout-scoped Svelte context to let `CourseLogos` report entrance completion. Capture the initial document route and track successful client navigation using SvelteKit navigation hooks (`from === null` identifies document entry); do not infer entry from the HTTP referrer or store this state persistently. A refresh starts a new entrance; navigating away releases any pending wait.
- **Completion signal:** Observe the actual wrapper/logo CSS animations after mounting via `getAnimations()` and their `finished` promises, then report readiness. This accounts for animations that already finished before hydration and avoids duplicating the 750ms/70ms/220ms timing in a timer. With reduced motion or no running entrance animation, release immediately. Cancelled animations must also release the wait, with cleanup preventing stale callbacks after route teardown. Preserve the homepage's existing ribbon behavior and the widget's dismissal state.
- **Scope at proposal time:** Architecture recommendation only; no application implementation or browser/test validation was performed in that turn. The user subsequently authorized the implementation below.

### Calendar reveal after course entrance — complete

- **Implemented:** Added a typed completion context in `src/lib/components/site/booking-reveal.ts`. The shared layout initializes course readiness from the initial route ID, provides its completion callback, and derives the existing widget's visibility. `afterNavigate` releases the wait only for successful client navigation with a non-null `from`. This handles direct visits, refreshes, leaving the course before completion, and later returns within the same document without hiding the widget again.
- **Animation completion:** `CourseLogos` binds its wrapper and, on mount, obtains only its wrapper/logo entrance CSS animations using `getAnimations({ subtree: true })`. It waits on their actual `finished` promises with `Promise.allSettled`, then reports readiness. Already-finished animations resolve immediately; zero animations and reduced motion release immediately; cancellations also settle the wait. A teardown flag prevents stale completion callbacks after the logos unmount. The CSS remains the sole source of animation timing.
- **Preserved / learned:** The context contains a callback closing over each layout's own state, avoiding mutable state shared across server requests. Existing `BookingWidget` visibility and entrance behavior handle the reveal; the component and its localStorage dismissal logic were not changed. Homepage frame behavior, header navigation, logo tooltip content, and hero layout remain intact. The shared layout is intentionally updated for this authorized feature, superseding historical notes that no shared file had changed.
- **Validation / cleanup:** `npx svelte-check --tsconfig ./tsconfig.json` initially reported 0 errors and one pre-existing unused `.questions-caption` selector. Removed that obsolete CSS rule without changing visible content. Repeated the check to verify the correction: **0 errors and 0 warnings**. Source-reviewed the entry-state branch, navigation hook, animation filtering/completion, cleanup, and context ownership. No tests, production build, browser, or Playwright checks were run; user browser acceptance remains pending.

### Balanced spacing around expanded answers

- **Request / implemented:** Removed the answer container's extra 14px top padding, retaining its 18px horizontal inset and 8px bottom padding. Expanded answers now have 8px of space above and below the paragraph.
- **Learned / review:** The question button already supplies 8px of bottom padding, so the previous answer padding added up to 22px above versus 8px below. Source-reviewed the combined spacing and zero paragraph margins. No tests, validation commands, build, browser, or Playwright checks were needed for this CSS-only adjustment.

### Slightly smaller question icons

- **Request / implemented:** Reduced the question-row plus/minus SVGs from 20px to 18px, a 10% reduction. Both states share the same size to keep alignment consistent when toggling.
- **Review:** Source-reviewed the SVG dimensions. Question text, row padding, and accordion behavior remain unchanged. No tests, validation commands, build, or browser checks were needed for this size-only adjustment. The broader review was cancelled before making any changes.

### Slightly bolder question titles

- **Request / implemented:** Increased each question title from weight 350 to the shared `--font-weight-text` weight of 450.
- **Review:** Source-reviewed the title-specific declaration. No tests, validation commands, build, or browser checks were needed for this CSS-only adjustment.

### Hero button spacing matches the bottom CTA

- **Request / implemented:** Matched both hero buttons to the bottom CTA's solid button spacing: 52px minimum height, 14px vertical / 18px horizontal padding, and 20px label line height. Used the shared large-plus preset with local automatic-height and typography overrides, retaining the hero's existing 16.94px text size.
- **Learned / review:** The bottom CTA's spacing comes from `CourseMarketingAction.svelte`, rather than its enclosing section. Both hero variants retain matching 1px borders, their existing colors, no-op behavior, and 12px row gap. Source-reviewed the shared preset and overrides; no tests, validation commands, build, or browser checks were needed for this styling-only adjustment.

### Hero button text matches the bottom CTA

- **Request / implemented:** Reduced both hero button labels from 16.94px to 15px, matching the bottom CTA's label size. Retained the matching spacing and 20px line height.
- **Review:** Confirmed the bottom CTA's label size in `CourseMarketingAction.svelte` and source-reviewed both hero overrides. No tests, validation commands, build, or browser checks were needed for this font-size-only adjustment.
