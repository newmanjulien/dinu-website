<script lang="ts">
  import {
    CUSTOMER_BRAND_BY_ID,
    CUSTOMER_TESTIMONIALS,
    type CustomerTestimonial
  } from '$lib/data/customers';

  type Props = {
    testimonials?: readonly CustomerTestimonial[];
    compact?: boolean;
    class?: string;
  };

  let { testimonials = CUSTOMER_TESTIMONIALS, compact = false, class: className = '' }: Props = $props();
</script>

<div
  class={[
    'grid',
    compact
      ? 'w-full max-w-[700px] grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-x-[32px] gap-y-[24px] xl:max-w-[640px]'
      : 'gap-[34px] md:grid-cols-3 md:gap-x-[32px] lg:gap-x-[40px]',
    className
  ]}
>
  {#each testimonials as testimonial (`${testimonial.brandId}-${testimonial.name}`)}
    {@const brand = CUSTOMER_BRAND_BY_ID[testimonial.brandId]}
    <figure class="m-0 flex min-w-0 flex-col border-t border-line pt-[18px] sm:pt-[20px]">
      <div class="mb-[16px] flex h-[40px] shrink-0 items-center sm:mb-[18px]">
        <img
          src={brand.src}
          alt=""
          width={brand.width}
          height={brand.height}
          style:height={`${brand.testimonialHeight ?? Number((brand.logoHeight * 1.16).toFixed(2))}px`}
          class={['block w-auto max-w-full object-contain object-left', brand.monochrome && 'brightness-0']}
        />
      </div>

      <blockquote
        class={[
          'm-0 flex-1 font-heading font-book italic leading-[1.42] text-ink',
          compact ? 'text-[16px]' : 'text-[16.5px] sm:text-[18.5px]'
        ]}
      >
        “{testimonial.quote}”
      </blockquote>

      <figcaption
        class={[
          'mt-[18px] flex flex-col gap-[4px] font-body font-book leading-[1.4]',
          compact ? 'text-[13px]' : 'text-[14px] sm:text-[15px]'
        ]}
      >
        <span class="text-ink">{testimonial.name}</span>
        <span class="text-ink-muted">{testimonial.role}, {brand.name}</span>
      </figcaption>
    </figure>
  {/each}
</div>
