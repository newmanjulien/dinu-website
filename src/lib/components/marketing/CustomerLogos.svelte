<script lang="ts">
  import { CUSTOMER_BRANDS as brands, type CustomerBrand } from '$lib/data/customers';

  let {
    interactive = false,
    animate = true,
    tooltip = () => 'Customer since 2026',
    class: className = ''
  }: {
    interactive?: boolean;
    animate?: boolean;
    tooltip?: (brand: CustomerBrand) => string;
    class?: string;
  } = $props();
</script>

<p class="sr-only">
  Customers since 2026 include {brands.map((brand) => brand.name).join(', ')}.
</p>

<div class={`w-full @container/customer-logos ${className}`}>
  <div
    class="
      customer-logos [--logo-scale:0.9025] relative z-[2] mx-auto flex w-full items-center justify-between
      lg:gap-[33px] max-lg:gap-[clamp(16px,2.5cqw,24px)]
      lg:@max-[1225px]/customer-logos:[&>*:nth-child(n+11)]:hidden lg:@max-[1225px]/customer-logos:[&>*:nth-child(10)]:[--tooltip-anchor:100%]
      lg:@max-[1100px]/customer-logos:[&>*:nth-child(n+10)]:hidden lg:@max-[1100px]/customer-logos:[&>*:nth-child(9)]:[--tooltip-anchor:100%]
      lg:@max-[960px]/customer-logos:[&>*:nth-child(n+9)]:hidden lg:@max-[960px]/customer-logos:[&>*:nth-child(8)]:[--tooltip-anchor:100%]
      max-lg:[&>*:nth-child(n+9)]:hidden max-lg:[&>*:nth-child(8)]:[--tooltip-anchor:100%]
      max-lg:@max-[840px]/customer-logos:[&>*:nth-child(n+8)]:hidden max-lg:@max-[840px]/customer-logos:[&>*:nth-child(7)]:[--tooltip-anchor:100%]
      max-lg:@max-[720px]/customer-logos:[&>*:nth-child(n+7)]:hidden max-lg:@max-[720px]/customer-logos:[&>*:nth-child(6)]:[--tooltip-anchor:100%]
      max-lg:@max-[600px]/customer-logos:[&>*:nth-child(n+6)]:hidden max-lg:@max-[600px]/customer-logos:[&>*:nth-child(5)]:[--tooltip-anchor:100%]
      max-lg:@max-[500px]/customer-logos:[&>*:nth-child(n+5)]:hidden max-lg:@max-[500px]/customer-logos:[&>*:nth-child(4)]:[--tooltip-anchor:100%]
      max-lg:@max-[380px]/customer-logos:[&>*:nth-child(n+4)]:hidden max-lg:@max-[380px]/customer-logos:[&>*:nth-child(3)]:[--tooltip-anchor:100%]
    "
    aria-hidden="true"
  >
    {#each brands as brand, index (brand.id)}
      <div
        class={[
          `
            logo-item group/logo relative grid h-9 min-w-0 place-items-center
            first:[--tooltip-anchor:0%] last:[--tooltip-anchor:100%]
            lg:flex-none max-lg:flex-[0_1_calc(var(--logo-height)*var(--logo-ratio)*var(--logo-scale))]
          `,
          animate &&
            'motion-safe:animate-[logo-enter_220ms_cubic-bezier(0.22,1,0.36,1)_calc(var(--logos-enter-delay,0ms)+var(--logo-index)*70ms)_both]'
        ]}
        style:--logo-index={index}
        style:--logo-ratio={`${brand.width} / ${brand.height}`}
        style:--logo-height={`clamp(${(brand.logoHeight * 0.95).toFixed(2)}px, ${(brand.logoHeight * 0.092).toFixed(4)}vw, ${(brand.logoHeight * 1.05).toFixed(2)}px)`}
      >
        <span
          class="
            block aspect-(--logo-ratio) lg:h-[calc(var(--logo-height)*var(--logo-scale))]
            max-lg:min-w-0 max-lg:h-auto max-lg:justify-self-stretch
          "
        >
          <img class="block h-full w-full object-contain" src={brand.src} alt="" width={brand.width} height={brand.height} />
        </span>

        {#if interactive}
          <span
            class="
              pointer-events-none absolute top-[calc(100%+7px)] left-[var(--tooltip-anchor,50%)] z-[1] w-max rounded-[7px]
              bg-ink px-2 py-[6px] text-[11px] font-[450] leading-none text-white whitespace-nowrap
              shadow-[0_6px_16px_color-mix(in_srgb,var(--color-ink)_18%,transparent)] opacity-0
              [transform:translateX(calc(-1*var(--tooltip-anchor,50%)))] group-hover/logo:opacity-100
            "
          >
            {brand.name} <span class="font-normal">· {tooltip(brand)}</span>
          </span>
        {/if}
      </div>
    {/each}
  </div>
</div>
