<script lang="ts">
  import { CUSTOMER_BRANDS } from '$lib/data/customers';

  const testimonials = [
    {
      brandId: 'rippling',
      quote: 'Everything feels simple and clear, and our team picked it up without any extra training.',
      name: 'Maya Bennett',
      role: 'Sales Lead'
    },
    {
      brandId: 'ramp',
      quote: 'We spend less time figuring things out and more time moving our work forward.',
      name: 'Alex Morgan',
      role: 'Operations Lead'
    }
  ] as const;
</script>

<div class="
  box-border grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-x-[32px] gap-y-[24px]
  w-full max-w-[700px] min-[1200px]:max-w-[640px]
">
  {#each testimonials as testimonial (testimonial.brandId)}
    {@const brand = CUSTOMER_BRANDS.find((brand) => brand.id === testimonial.brandId)!}
    <figure class="flex flex-col min-w-0 m-0 pt-[18px] border-t border-line min-[640px]:pt-[20px]">
      <div class="flex items-center shrink-0 h-[40px] mb-[16px] min-[640px]:mb-[18px]">
        <img
          class={['block w-auto max-w-full object-contain object-left', {
            rippling: 'h-[18px]',
            ramp: 'h-[23.5225px]'
          }[testimonial.brandId]]}
          src={brand.src}
          alt=""
          width={brand.width}
          height={brand.height}
        />
      </div>

      <blockquote class="m-0 flex-1">
        <p class="m-0 text-ink font-heading text-[14px] italic font-book leading-[1.42] min-[640px]:text-[16px]">“{testimonial.quote}”</p>
      </blockquote>

      <figcaption class="
        flex flex-col gap-[4px] mt-[18px] font-body text-[12px] font-book leading-[1.4] tracking-normal
        min-[640px]:text-[13px]
      ">
        <span class="text-ink">{testimonial.name}</span>
        <span class="text-ink-muted">{testimonial.role}, {brand.name}</span>
      </figcaption>
    </figure>
  {/each}
</div>
