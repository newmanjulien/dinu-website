<script lang="ts">
  import CustomerLogos from '$lib/components/marketing/CustomerLogos.svelte';
  import CustomerTestimonials from '$lib/components/marketing/CustomerTestimonials.svelte';
  import SiteContainer from '$lib/components/ui/SiteContainer.svelte';
  import type { CustomerTestimonial } from '$lib/data/customers';
  import ContractDownloads, { type ContractDownload } from './ContractDownloads.svelte';

  let {
    possessive,
    docs,
    testimonials
  }: {
    possessive: string;
    docs: readonly ContractDownload[];
    testimonials: readonly CustomerTestimonial[];
  } = $props();
</script>

<section
  class="bg-(--site-bg) pt-[40px] pb-[36px] text-ink font-body font-book md:pt-[36px] md:pb-[20px] xl:pt-[60px] xl:pb-[44px]"
  aria-labelledby="contracts-heading"
>
  <SiteContainer class="flex flex-col gap-[28px]">
    <div
      class="
        grid grid-cols-[minmax(0,1fr)] items-start gap-[28px] w-full
        xl:grid-cols-[minmax(0,1fr)_minmax(0,460px)] xl:gap-x-[64px] xl:gap-y-[56px]
      "
    >
      <div class="flex flex-col gap-[8px] w-full min-w-0 xl:col-start-1 xl:row-start-1">
        <h1
          id="contracts-heading"
          class="m-0 max-w-[700px] font-heading font-text text-[47px] leading-[1.04] text-ink sm:text-[44px]"
        >
          We tuned up {possessive} contracts
        </h1>
        <p class="m-0 max-w-[640px] font-light text-[21px] leading-[1.40] text-ink-muted">
          Cut redlines in half and shave 2 weeks off your sales cycle on deals over $100k ACV.
        </p>
      </div>

      <ContractDownloads {docs} class="mt-[6px] md:mt-0 xl:col-start-2 xl:row-start-1 xl:row-span-2 xl:self-start xl:mt-[12px]" />

      <CustomerTestimonials {testimonials} compact class="xl:col-start-1 xl:row-start-2" />
    </div>

    <CustomerLogos interactive class="hidden md:block xl:pt-[40px]" />
  </SiteContainer>
</section>
