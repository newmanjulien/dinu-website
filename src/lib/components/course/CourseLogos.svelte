<script lang="ts">
  import { onMount } from 'svelte';
  import { getBookingReveal } from '$lib/components/site/booking-reveal';
  import { CUSTOMER_BRANDS } from '$lib/data/customers';

  const bookingReveal = getBookingReveal();

  // Fixed placeholder counts until actual course participation data is available.
  const placeholderRepCounts: Record<(typeof CUSTOMER_BRANDS)[number]['id'], number> = {
    rippling: 48,
    ramp: 32,
    replit: 24,
    supabase: 18,
    posthog: 36,
    retool: 21,
    revenuecat: 15,
    lattice: 28,
    zip: 17,
    webflow: 42,
    algolia: 26
  };

  let wrapper: HTMLDivElement | undefined = $state();
  let strip: HTMLDivElement | undefined = $state();

  onMount(() => {
    let disposed = false;
    const entranceAnimations = (wrapper?.getAnimations({ subtree: true }) ?? []).filter(
      (animation) =>
        animation instanceof CSSAnimation &&
        (animation.animationName === 'hero-content-enter' || animation.animationName === 'logo-enter')
    );

    const complete = () => {
      if (!disposed) bookingReveal.complete();
    };

    if (entranceAnimations.length === 0) {
      complete();
    } else {
      // Finished animations resolve immediately; cancelled ones also release the wait.
      void Promise.allSettled(entranceAnimations.map((animation) => animation.finished)).then(complete);
    }

    return () => {
      disposed = true;
    };
  });

  function positionTooltip(button: HTMLButtonElement) {
    const tooltip = button.querySelector<HTMLElement>('.logo-tooltip');
    if (!tooltip || !strip) return;

    const buttonBounds = button.getBoundingClientRect();
    const stripBounds = strip.getBoundingClientRect();
    const left = Math.max(stripBounds.left, 0) + 8;
    const right = Math.min(stripBounds.right, window.innerWidth) - 8;
    tooltip.style.maxWidth = `${Math.max(0, right - left)}px`;

    const halfWidth = tooltip.getBoundingClientRect().width / 2;
    const center = Math.max(
      left + halfWidth,
      Math.min(buttonBounds.left + buttonBounds.width / 2, right - halfWidth)
    );
    button.style.setProperty('--tooltip-left', `${center - buttonBounds.left}px`);
  }

  function positionTooltips() {
    strip?.querySelectorAll<HTMLButtonElement>('button').forEach(positionTooltip);
  }
</script>

<svelte:window onresize={positionTooltips} />

<div
  bind:this={wrapper}
  class="
    relative [container-type:inline-size] w-full min-w-0
    motion-safe:animate-[hero-content-enter_320ms_cubic-bezier(0.22,1,0.36,1)_690ms_both]
    [--logos-enter-delay:750ms] min-[1200px]:pt-[48px] [@media(width<650px)]:before:absolute
    [@media(width<650px)]:after:absolute [@media(width<650px)]:before:z-[4]
    [@media(width<650px)]:after:z-[4] [@media(width<650px)]:before:top-0
    [@media(width<650px)]:after:top-0 [@media(width<650px)]:before:w-[24px]
    [@media(width<650px)]:after:w-[24px] [@media(width<650px)]:before:h-[32px]
    [@media(width<650px)]:after:h-[32px] [@media(width<650px)]:before:content-['']
    [@media(width<650px)]:after:content-[''] [@media(width<650px)]:before:pointer-events-none
    [@media(width<650px)]:after:pointer-events-none [@media(width<650px)]:before:left-0
    [@media(width<650px)]:after:right-0
    [@media(width<650px)]:before:[background:linear-gradient(to_right,var(--site-bg),transparent)]
    [@media(width<650px)]:after:[background:linear-gradient(to_left,var(--site-bg),transparent)]
  "
>
  <div
    class="
      [--logo-height:clamp(15px,1.45cqw,18px)] flex flex-nowrap items-center justify-start gap-[28px]
      w-full min-w-0 min-[768px]:[justify-content:safe_center] min-[1200px]:justify-between
      min-[1200px]:gap-[clamp(20px,2cqw,32px)] [@media(width<1200px)]:overflow-x-auto
      [@media(width<1200px)]:pt-[4px] [@media(width<1200px)]:px-0 [@media(width<1200px)]:pb-[56px]
      [@media(width<1200px)]:mt-[-4px] [@media(width<1200px)]:mx-0 [@media(width<1200px)]:mb-[-56px]
      [@media(width<1200px)]:[scrollbar-width:none] [@media(width<1200px)]:[&::-webkit-scrollbar]:hidden
      [@media(width<650px)]:box-border [@media(width<650px)]:px-[12px]
    "
    bind:this={strip}
    onscroll={positionTooltips}
    role="region"
    aria-label="Customer logos"
  >
    {#each CUSTOMER_BRANDS as brand, index (brand.id)}
      {@const repCount = placeholderRepCounts[brand.id]}
      <button
        type="button"
        class={[`
          group/logo box-border relative inline-flex flex-[0_0_auto] items-center justify-start min-w-0
          min-h-[32px] p-0 border-0 bg-transparent text-ink-muted [font:inherit] appearance-none
          cursor-pointer
          motion-safe:animate-[logo-enter_220ms_cubic-bezier(0.22,1,0.36,1)_calc(var(--logos-enter-delay,0ms)+var(--logo-index)*70ms)_both]
          focus-visible:rounded-[3px] focus-visible:[outline:2px_solid_var(--color-ink)]
          focus-visible:outline-offset-[4px]
        `, {
          rippling: '[--logo-scale:calc(14/18)]',
          ramp: '[--logo-scale:calc(20.6998/18)]',
          replit: '[--logo-scale:calc(19.95/18)]',
          supabase: '[--logo-scale:calc(19.679625/18)]',
          posthog: '[--logo-scale:calc(16.49/18)]',
          retool: '[--logo-scale:calc(15.3425/18)]',
          revenuecat: '[--logo-scale:calc(24/18)]',
          lattice: '[--logo-scale:calc(17.46/18)]',
          zip: '[--logo-scale:calc(18.9525/18)]',
          webflow: '[--logo-scale:calc(17.1475/18)]',
          algolia: '[--logo-scale:calc(19.855/18)]'
        }[brand.id]]}
        aria-label={`${brand.name}, ${repCount} reps took the course`}
        style:--logo-index={index}
        onpointerenter={(event) => positionTooltip(event.currentTarget)}
        onfocus={(event) => positionTooltip(event.currentTarget)}
      >
        <img class="
          block shrink-0 w-auto
          h-[calc(var(--logo-height)*var(--logo-scale))] object-contain
        " src={brand.src} alt="" width={brand.width} height={brand.height} />
        <span class="
          logo-tooltip box-border absolute z-10 top-[calc(100%+7px)] left-[var(--tooltip-left,50%)] w-max
          max-w-[calc(100vw-16px)] py-[6px] px-[8px] rounded-[7px] bg-ink text-surface
          [box-shadow:0_6px_16px_color-mix(in_srgb,var(--color-ink)_18%,transparent)] font-body text-[11px]
          font-text leading-none tracking-normal text-center whitespace-normal pointer-events-none invisible
          [transform:translateX(-50%)_translateY(-2px)]
          [transition:visibility_0s_linear,transform_180ms_cubic-bezier(0.22,1,0.36,1)]
          group-focus/logo:visible group-focus/logo:[transform:translateX(-50%)_translateY(0)]
          group-focus/logo:delay-[100ms] group-hover/logo:visible
          group-hover/logo:[transform:translateX(-50%)_translateY(0)] group-hover/logo:delay-[100ms]
          motion-reduce:transition-none motion-reduce:[transform:translateX(-50%)]
          motion-reduce:group-focus/logo:[transform:translateX(-50%)] motion-reduce:group-focus/logo:delay-0
          motion-reduce:group-hover/logo:[transform:translateX(-50%)] motion-reduce:group-hover/logo:delay-0
        " aria-hidden="true">
          {brand.name}<span class="font-normal"> · {repCount} reps took the course</span>
        </span>
      </button>
    {/each}
  </div>
</div>
