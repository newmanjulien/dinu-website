<script lang="ts">
  import { MediaQuery } from 'svelte/reactivity';
  import { usePortalSession } from '$lib/components/site/portal-session';
  import PricingBackground from './PricingBackground.svelte';
  import PricingSlider from './PricingSlider.svelte';
  import {
    FREE_ALLOWANCE,
    FIRST_GROWTH_STOP,
    MAX_GROWTH_CONTRACTS,
    STOP_POSITIONS,
    derivePricingDetails,
    getNearestStop,
    type PricingTier
  } from './pricing-model';

  type PlanColumn = {
    tier: PricingTier;
    name: string;
    price: string;
    monthly: boolean;
    note: string;
    featured?: boolean;
    contracts: string;
    features: readonly string[];
    ctaLabel: string;
    ctaHref: string;
  };

  const columnStartClasses = ['col-start-1', 'col-start-2', 'col-start-3'] as const;
  const desktopRuleRows = ['row-start-3', 'row-start-5', 'row-start-6', 'row-start-7'] as const;
  const mobile = new MediaQuery('(max-width: 767.98px)');
  const reducedMotion = new MediaQuery('(prefers-reduced-motion: reduce)');

  const portal = usePortalSession();
  let position = $state(STOP_POSITIONS[FIRST_GROWTH_STOP]);
  let selectedStop = $derived(getNearestStop(position));
  let details = $derived(derivePricingDetails(selectedStop));
  let plans = $derived<readonly PlanColumn[]>([
    {
      tier: 'free',
      name: 'Free',
      price: '$0',
      monthly: false,
      note: 'Free forever',
      contracts: `Up to <b>${FREE_ALLOWANCE}</b> signed contracts`,
      features: [
        'Get set up in 30 minutes',
        `<b>Free forever</b> up to ${FREE_ALLOWANCE} contracts per month`
      ],
      ctaLabel: 'Start for free',
      ctaHref: portal.signupUrl
    },
    {
      tier: 'growth',
      name: 'Growth',
      price: details.growth.price,
      monthly: true,
      note: 'Only pay for signed contracts',
      featured: true,
      contracts: `Up to <b>${details.growth.contracts}</b> signed contracts`,
      features: [
        'Only pay <b>if contracts get signed</b>',
        "Support from Dinu's Legal Ops Managers"
      ],
      ctaLabel: 'Start for free',
      ctaHref: portal.signupUrl
    },
    {
      tier: 'custom',
      name: 'Enterprise',
      price: 'Custom',
      monthly: false,
      note: 'More security and priority support',
      contracts:
        details.customContracts === null
          ? `Over <b>${MAX_GROWTH_CONTRACTS}</b> signed contracts`
          : `<b>${details.customContracts}</b> signed contracts`,
      features: [
        'Priority support and migration help',
        '<b>SSO</b> for you and your buyers'
      ],
      ctaLabel: 'Contact us',
      ctaHref: 'mailto:julien@dinu.co'
    }
  ]);

  let root = $state<HTMLDivElement>();
  let showStickyBar = $state(false);

  $effect(() => {
    const element = root;
    if (!mobile.current || !element) {
      showStickyBar = false;
      return;
    }

    const rootEl: HTMLDivElement = element;
    let frame = 0;

    function isVisible(bounds: DOMRect) {
      return bounds.height > 0 && bounds.bottom > 0 && bounds.top < window.innerHeight;
    }

    function calculate() {
      frame = 0;
      const buttons = Array.from(rootEl.querySelectorAll('[data-plan-cta]'), (button) =>
        button.getBoundingClientRect()
      ).filter((bounds) => bounds.height > 0);
      const footer = document.querySelector('footer')?.getBoundingClientRect();
      showStickyBar =
        buttons.some((bounds) => bounds.bottom <= 0) &&
        !buttons.some(isVisible) &&
        !(footer && isVisible(footer));
    }

    function schedule() {
      frame ||= requestAnimationFrame(calculate);
    }

    calculate();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  });

  function scrollToPlan(tier: PricingTier) {
    root
      ?.querySelector(`section[data-plan="${tier}"]`)
      ?.scrollIntoView({ behavior: reducedMotion.current ? 'auto' : 'smooth', block: 'start' });
  }
</script>

{#snippet price(amount: string, note: string, monthly: boolean)}
  <div class="flex flex-wrap items-baseline gap-x-2 gap-y-1">
    <span class="font-heading text-[36px] font-book leading-none tracking-[-0.04em] text-ink tabular-nums [font-optical-sizing:none]">
      {amount}
    </span>
    {#if monthly}
      <span class="text-[0.9375rem] text-ink-muted">/ month</span>
    {/if}
  </div>
  <p class="mt-0.5 text-[0.8125rem] leading-[1.45] text-pretty text-ink-muted">{note}</p>
{/snippet}

{#snippet cta(label: string, selected: boolean, href: string, trackVisibility = true)}
  <a
    {href}
    data-plan-cta={trackVisibility ? '' : undefined}
    class={[
      `
        inline-flex h-11 w-full items-center justify-center rounded-full px-5 text-[0.9375rem] font-medium
        whitespace-nowrap no-underline transition-[background-color,color,border-color,opacity,transform] duration-200
        active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-ink
        motion-reduce:transition-none
      `,
      selected
        ? 'bg-ink text-surface hover:opacity-88'
        : 'border border-line-mid text-ink hover:border-line-strong'
    ]}
  >
    {label}
  </a>
{/snippet}

<div class="relative w-full min-w-0 font-body text-ink antialiased" bind:this={root}>
  <div class="rounded-3xl border border-line bg-canvas p-[clamp(12px,2%,20px)] max-md:rounded-none max-md:border-0 max-md:bg-transparent max-md:p-0">
    <div class="mb-4 hidden grid-cols-3 overflow-hidden rounded-2xl border border-line max-md:grid">
      {#each plans as plan (plan.tier)}
        <button
          type="button"
          class={[
            `
              flex min-h-[76px] min-w-0 cursor-pointer flex-col gap-1.5 border-l border-line
              px-3 pt-3 pb-3.5 text-left text-ink [-webkit-tap-highlight-color:transparent] first:border-l-0
              focus-visible:rounded-[15px] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink
            `,
            plan.featured ? 'bg-canvas' : 'bg-transparent'
          ]}
          onclick={() => scrollToPlan(plan.tier)}
        >
          <span class="text-[0.8125rem] font-medium tracking-[-0.01em] text-ink-muted">{plan.name}</span>
          <span class="flex flex-wrap items-baseline gap-x-1 gap-y-0.5">
            <span class="font-heading text-2xl font-book leading-none tracking-[-0.03em] text-ink tabular-nums [font-optical-sizing:none]">
              {plan.price}
            </span>
            {#if plan.monthly}
              <span class="text-xs text-ink-muted">/ month</span>
            {/if}
          </span>
        </button>
      {/each}
    </div>

    <div class="grid grid-cols-3 grid-rows-[repeat(7,auto)] [--pricing-pad:24px] max-lg:[--pricing-pad:18px] max-md:flex max-md:flex-col max-md:gap-4">
      {#each plans as plan, index (plan.tier)}
        <div
          class={[
            `
              pointer-events-none relative row-span-full -mx-11 -my-7 overflow-hidden opacity-0 transition-opacity
              duration-[320ms] ease-[ease]
              [mask-image:linear-gradient(to_right,transparent,#000_80px,#000_calc(100%_-_80px),transparent),linear-gradient(transparent,#000_56px,#000_calc(100%_-_56px),transparent)]
              [mask-composite:intersect] data-[active=true]:opacity-100 motion-reduce:transition-none max-md:hidden
            `,
            columnStartClasses[index]
          ]}
          data-active={details.activeTier === plan.tier}
          aria-hidden="true"
        >
          <PricingBackground active={details.activeTier === plan.tier} pattern={plan.tier} />
        </div>
      {/each}

      {#each plans as plan, index (plan.tier)}
        {@const active = mobile.current ? Boolean(plan.featured) : details.activeTier === plan.tier}
        <section
          class={[
            `
              relative z-1 row-span-full grid min-w-0 grid-rows-subgrid text-sm leading-[1.5] text-pretty text-ink-muted
              [overflow-wrap:break-word] data-[active=true]:text-ink max-md:block
              max-md:scroll-mt-[calc(var(--site-header-height)+16px)] max-md:rounded-[20px] max-md:border
              [&_b]:font-medium [&_b]:text-ink [&>div]:transition-opacity [&>div]:duration-[240ms]
              motion-reduce:[&>div]:transition-none md:data-[active=false]:[&>div:not([data-cell=cta])]:opacity-75
            `,
            columnStartClasses[index],
            plan.featured
              ? 'max-md:-order-1 max-md:border-line-mid max-md:bg-canvas'
              : 'max-md:border-line'
          ]}
          data-active={active}
          data-plan={plan.tier}
          aria-label={`${plan.name} plan`}
        >
          <div class="min-w-0 px-(--pricing-pad) pt-4 pb-1 max-md:px-5 max-md:pt-5">
            <div class="text-[0.875rem] font-medium tracking-[-0.01em] text-ink">{plan.name}</div>
          </div>
          <div class="flex min-w-0 flex-col gap-2.5 px-(--pricing-pad) pt-2 pb-5 max-md:px-5 max-md:pb-4">
            {@render price(plan.price, plan.note, plan.monthly)}
          </div>
          <div class="min-w-0 px-(--pricing-pad) pt-3.5 pb-0 max-md:border-t max-md:border-line max-md:px-5 max-md:py-3">
            {@html plan.contracts}
          </div>
          <div
            class={[
              'min-w-0 max-md:px-5 max-md:pt-4 max-md:pb-6',
              !plan.featured && 'max-md:hidden'
            ]}
            aria-hidden={!plan.featured ? true : undefined}
          >
            {#if plan.featured}
              <PricingSlider {position} mode="mobile" onPositionChange={(next) => (position = next)} />
            {/if}
          </div>
          {#each plan.features as feature}
            <div class="min-w-0 px-(--pricing-pad) py-3.5 max-md:border-t max-md:border-line max-md:px-5 max-md:py-3">
              {@html feature}
            </div>
          {/each}
          <div
            data-cell="cta"
            class="min-w-0 px-(--pricing-pad) pt-5 pb-4 max-md:border-t max-md:border-line max-md:px-5 max-md:pt-4 max-md:pb-5"
          >
            {@render cta(plan.ctaLabel, active, plan.ctaHref)}
          </div>
        </section>
      {/each}

      {#each desktopRuleRows as rowClass (rowClass)}
        <div
          class={['pointer-events-none z-1 col-span-full h-0 self-start border-t border-line max-md:hidden', rowClass]}
          aria-hidden="true"
        ></div>
      {/each}

      <PricingSlider {position} onPositionChange={(next) => (position = next)} />
    </div>
  </div>
</div>

{#if showStickyBar}
  <div class="
    fixed inset-x-0 bottom-0 z-(--layer-chrome) hidden border-t border-line bg-surface
    px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] max-md:block
    motion-safe:transition-opacity motion-safe:duration-[220ms] motion-safe:starting:opacity-0
  ">
    {@render cta('Start for free', true, portal.signupUrl, false)}
  </div>
{/if}
