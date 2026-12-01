<script lang="ts">
  import { onMount } from 'svelte';
  import CourseSectionLink from './CourseSectionLink.svelte';

  const questions = [
    {
      question: 'What is a marketing email?',
      answer:
        'A marketing email promotes a product, service, or offer. In Loops, Campaigns send to a selected audience and include an unsubscribe link and a preference center. Promotional workflows also need marketing permission and unsubscribe handling.'
    },
    {
      question: 'How are marketing and product emails different?',
      answer:
        'Campaigns go to a selected audience, while product emails are triggered by events or changes in customer data. Both can contain marketing content and require unsubscribe handling. Keep essential account messages separate from promotions.'
    },
    {
      question: 'Can I add marketing email without replacing my transactional provider?',
      answer:
        'Yes. Keep transactional sends on your current provider while you connect the same contact and event data. Loops also sends transactional email, so you can move those messages later if you want one product for all three email types.'
    },
    {
      question: 'Is marketing email free?',
      answer:
        'The free tier includes unlimited contacts and up to 4,000 combined marketing and transactional sends to your first 1,000 contacts in any rolling 30-day window. It does not expire.'
    },
    {
      question: 'How do marketing and transactional email share customer data?',
      answer:
        'Keep your app as the source of truth and sync the contact properties and product events each email needs. Loops uses one contact record across marketing, lifecycle, and transactional email, so you do not need a second marketing database.'
    },
    {
      question: 'How much does Loops cost after the free tier?',
      answer:
        'Growth starts at $49 a month for up to 5,000 subscribed contacts, with unlimited marketing and transactional sends. There are no seat fees, every feature is on every plan, and unsubscribed contacts never count toward your price. Every tier is listed on the Loops pricing page.'
    },
    {
      question: 'Can I switch from another email tool?',
      answer:
        "Yes. Upload your contacts as a CSV. Columns map to contact properties, including custom ones, and you can add everyone in the file to a mailing list during the upload. Rebuild your sequences as workflows and point your app's events at Loops. Enterprise includes priority support and migration help."
    }
  ];

  type ItemState = {
    open: boolean;
    height: number | null;
    gap: number;
    opacity: number;
    plus: number;
    minus: number;
  };

  let items = $state<ItemState[]>(
    questions.map(() => ({ open: false, height: 0, gap: 0, opacity: 0, plus: 1, minus: 0 }))
  );
  let heading = $state<HTMLHeadingElement>();
  let trailing = $state(false);
  let reducedMotion = false;
  const contents = new Map<number, HTMLParagraphElement>();
  const animations = new Map<number, { frame: number; targetHeight: number }>();
  const duration = 400;
  const clamp = (value: number) => Math.max(0, Math.min(1, value));
  const mix = (from: number, to: number, progress: number) => from + (to - from) * progress;

  // The captured duration-defined spring resolves to z=.8 and this angular frequency.
  function spring(progress: number) {
    if (progress >= 1) return 1;
    const time = progress * (duration / 1000);
    const frequency = 22.485741723230994;
    const ratio = 0.8;
    const damped = Math.sqrt(1 - ratio * ratio);
    return (
      1 -
      Math.exp(-ratio * frequency * time) *
        (Math.cos(frequency * damped * time) +
          (ratio / damped) * Math.sin(frequency * damped * time))
    );
  }

  function circularInOut(progress: number) {
    return progress < 0.5
      ? (1 - Math.sqrt(1 - (2 * progress) ** 2)) / 2
      : (Math.sqrt(1 - (-2 * progress + 2) ** 2) + 1) / 2;
  }

  function cancelAnimation(index: number) {
    const animation = animations.get(index);
    if (animation) window.cancelAnimationFrame(animation.frame);
    animations.delete(index);
  }

  function settle(index: number) {
    cancelAnimation(index);
    const item = items[index];
    item.height = item.open ? null : 0;
    item.gap = item.open ? 14 : 0;
    item.opacity = item.open ? 1 : 0;
    item.plus = item.open ? 0 : 1;
    item.minus = item.open ? 1 : 0;
  }

  function animate(index: number, open: boolean) {
    cancelAnimation(index);
    const item = items[index];
    const content = contents.get(index);
    const measuredHeight = content?.getBoundingClientRect().height ?? 0;
    const from = { ...item, height: item.height ?? measuredHeight };
    item.open = open;

    if (reducedMotion || !content) {
      settle(index);
      return;
    }

    item.height = from.height;
    const animation = { frame: 0, targetHeight: open ? measuredHeight : 0 };
    const started = performance.now();
    animations.set(index, animation);

    function update(now: number) {
      if (animations.get(index) !== animation) return;
      const elapsed = Math.min(1, (now - started) / duration);
      const progress = spring(elapsed);
      item.height = Math.max(0, mix(from.height, animation.targetHeight, progress));
      item.gap = Math.max(0, mix(from.gap, open ? 14 : 0, progress));
      item.opacity = clamp(mix(from.opacity, open ? 1 : 0, progress));

      // Shared-layout SVG swap: incoming first half, outgoing .5–.95, no rotation.
      const incoming = circularInOut(clamp(progress / 0.5));
      const outgoing = clamp((progress - 0.5) / 0.45);
      item.plus = mix(from.plus, open ? 0 : 1, open ? outgoing : incoming);
      item.minus = mix(from.minus, open ? 1 : 0, open ? incoming : outgoing);

      if (elapsed === 1) settle(index);
      else animation.frame = window.requestAnimationFrame(update);
    }

    animation.frame = window.requestAnimationFrame(update);
  }

  function observeAnswer(node: HTMLParagraphElement, index: number) {
    contents.set(index, node);
    const observer = new ResizeObserver(() => {
      const animation = animations.get(index);
      if (
        animation &&
        items[index].open &&
        Math.abs(node.getBoundingClientRect().height - animation.targetHeight) > 0.1
      ) {
        // Retarget from the current state when wrapping/fonts change during expansion.
        animate(index, true);
      }
    });
    observer.observe(node);
    return {
      destroy() {
        observer.disconnect();
        cancelAnimation(index);
        contents.delete(index);
      }
    };
  }

  onMount(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    function updatePreference() {
      reducedMotion = preference.matches;
      if (reducedMotion) items.forEach((_, index) => settle(index));
    }
    updatePreference();
    preference.addEventListener('change', updatePreference);

    let resizeFrame: number | undefined;
    function updateLinkPlacement() {
      if (!heading) return;
      const fontSize = parseFloat(window.getComputedStyle(heading).fontSize);
      const leadingOffset = window.matchMedia('(max-width: 767px)').matches ? 0.85 : 1.15;
      const leadingLeft = heading.getBoundingClientRect().left - fontSize * leadingOffset;
      trailing = leadingLeft < 0;
      for (
        let ancestor = heading.parentElement;
        !trailing && ancestor && ancestor !== document.body;
        ancestor = ancestor.parentElement
      ) {
        if (
          window.getComputedStyle(ancestor).overflowX !== 'visible' &&
          leadingLeft < ancestor.getBoundingClientRect().left
        ) {
          trailing = true;
        }
      }
    }
    function onResize() {
      if (resizeFrame !== undefined) window.cancelAnimationFrame(resizeFrame);
      resizeFrame = window.requestAnimationFrame(() => {
        resizeFrame = undefined;
        updateLinkPlacement();
      });
    }

    updateLinkPlacement();
    const placementTimer = window.setTimeout(updateLinkPlacement, 1500);
    const hashTimer = window.setTimeout(() => {
      if (window.scrollY >= 4) return;
      try {
        const target = heading;
        if (target && decodeURIComponent(window.location.hash.slice(1)) === target.id) {
          target.scrollIntoView({ block: 'start' });
        }
      } catch {
        // An invalid URL hash does not affect the FAQ.
      }
    }, 600);
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      preference.removeEventListener('change', updatePreference);
      window.removeEventListener('resize', onResize);
      window.clearTimeout(placementTimer);
      window.clearTimeout(hashTimer);
      if (resizeFrame !== undefined) window.cancelAnimationFrame(resizeFrame);
      Array.from(animations.keys()).forEach(cancelAnimation);
    };
  });
</script>

<section class="
  [--faq-ink:var(--course-marketing-ink,#21201c)] dark:[--faq-ink:var(--course-marketing-ink,#eeeeec)]
  [--faq-muted:var(--course-marketing-muted,#63635e)]
  dark:[--faq-muted:var(--course-marketing-muted,#b5b3ad)]
  [--faq-border:var(--course-marketing-border,#dad9d6)]
  dark:[--faq-border:var(--course-marketing-border,#3b3a37)]
  [--faq-surface:var(--course-marketing-surface,#fdfdfc)]
  dark:[--faq-surface:var(--course-marketing-surface,#111110)] [--course-steps-ink:var(--faq-ink)]
  [--course-steps-muted:var(--faq-muted)] relative flex box-border flex-none items-start
  justify-center gap-[64px] w-full pt-[64px] px-[24px] pb-[96px] overflow-clip text-(--faq-ink)
  [font-family:var(--course-marketing-inter,'Loops_Course_Steps_Inter',sans-serif)] not-italic
  font-normal [font-feature-settings:'blwf'_on,'cv03'_on,'cv04'_on,'cv09'_on,'cv11'_on]
  [font-variation-settings:normal] antialiased text-left normal-case tracking-[0] after:absolute
  after:inset-0 after:[border-top:1px_solid_var(--faq-border)] after:content-['']
  after:pointer-events-none [@media(max-width:1199.98px)]:flex-col
  [@media(max-width:1199.98px)]:items-center [@media(max-width:1199.98px)]:gap-[28px]
  [@media(max-width:809.98px)]:pt-[48px] [@media(max-width:809.98px)]:pb-[72px]
" aria-labelledby="frequently-asked-questions">
  <div class="
    sticky top-[120px] flex flex-none flex-col items-start gap-[28px] w-[320px] max-w-[320px]
    [@media(max-width:1199.98px)]:relative [@media(max-width:1199.98px)]:top-[unset]
    [@media(max-width:1199.98px)]:w-[92%] [@media(max-width:1199.98px)]:max-w-[700px]
    [@media(max-width:809.98px)]:w-full
  ">
    <h2
      bind:this={heading}
      id="frequently-asked-questions"
      class="
        course-copy-heading m-0 relative w-full max-w-[700px] scroll-mt-[100px]
        [font-family:var(--course-marketing-newsreader,'Loops_Course_Steps_Newsreader',serif)]
        text-[1.25rem] font-medium tracking-[-0.02em] leading-[1.25] wrap-break-word
      "
      dir="auto"
    >
      Frequently asked questions<CourseSectionLink id="frequently-asked-questions" {trailing} />
    </h2>
    <p class="m-0 w-full max-w-[700px] text-(--faq-muted) text-[17px] leading-[1.6]" dir="auto">
      Campaigns in Loops use the same contact data as your product emails. Build audiences with saved
      segments or mailing lists, and let contacts choose what they receive.
    </p>
  </div>

  <div class="
    flex flex-[1_0_0] flex-col items-center gap-[8px] w-px max-w-[864px]
    [@media(max-width:1199.98px)]:flex-none [@media(max-width:1199.98px)]:w-full
    [@media(max-width:1199.98px)]:max-w-[700px]
  ">
    {#each questions as entry, index (entry.question)}
      {@const item = items[index]}
      <div class="
        relative box-border w-full py-[22px] px-[24px] rounded-[12px] bg-(--faq-surface) overflow-clip
        after:absolute after:inset-0 after:[border:1px_solid_var(--faq-border)] after:rounded-[inherit]
        after:content-[''] after:pointer-events-none
      ">
        <button
          class="
            flex items-center gap-[14px] w-full p-0 border-0 bg-transparent text-inherit [font:inherit]
            tracking-[inherit] text-left cursor-pointer [-webkit-tap-highlight-color:transparent]
            focus-visible:[outline:2px_solid_var(--faq-ink)] focus-visible:outline-offset-[4px]
            focus-visible:rounded-[4px]
          "
          type="button"
          aria-expanded={item.open}
          aria-controls={`course-marketing-faq-answer-${index + 1}`}
          onclick={() => animate(index, !item.open)}
        >
          <span class="flex-1 min-w-0 text-[17px] font-semibold leading-[1.3]" dir="auto">{entry.question}</span>
          <span class="relative flex-none size-[20px] text-(--faq-muted)" aria-hidden="true">
            <svg class="
              absolute inset-0 block size-[20px] stroke-current stroke-2 [stroke-linecap:round]
              [stroke-linejoin:round]
            " viewBox="0 0 24 24" fill="none" style:opacity={item.plus}>
              <path d="M 0 0 L 14 0" transform="translate(5 12)" />
              <path d="M 0 0 L 0 14" transform="translate(12 5)" />
            </svg>
            <svg class="
              absolute inset-0 block size-[20px] stroke-current stroke-2 [stroke-linecap:round]
              [stroke-linejoin:round]
            " viewBox="0 0 24 24" fill="none" style:opacity={item.minus}>
              <path d="M 0 0 L 14 0" transform="translate(5 12)" />
            </svg>
          </span>
        </button>
        <div
          class="
            w-full overflow-clip text-(--faq-muted) text-[1.05rem] leading-[1.7]
            [@media(max-width:1199px)_and_(min-width:810px)]:text-[1.25rem]
            [@media(max-width:1199px)_and_(min-width:810px)]:leading-[1.7]
            [@media(max-width:809px)_and_(min-width:500px)]:text-[1.125rem]
            [@media(max-width:809px)_and_(min-width:500px)]:leading-[1.45]
            [@media(max-width:499px)_and_(min-width:0px)]:text-[1.0625rem]
            [@media(max-width:499px)_and_(min-width:0px)]:leading-[1.45]
          "
          id={`course-marketing-faq-answer-${index + 1}`}
          aria-hidden={!item.open}
          inert={!item.open}
          style:height={item.height === null ? 'auto' : `${item.height}px`}
          style:margin-top={`${item.gap}px`}
          style:opacity={item.opacity}
        >
          <p class="m-0" use:observeAnswer={index} dir="auto">{entry.answer}</p>
        </div>
      </div>
    {/each}
  </div>
</section>
