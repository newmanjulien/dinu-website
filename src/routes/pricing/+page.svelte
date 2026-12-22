<script lang="ts">
  import Subpage from '$lib/components/site/Subpage.svelte';
  import PricingElement from '$lib/components/pricing/PricingElement.svelte';
  import { FREE_ALLOWANCE, PRICING_BANDS } from '$lib/components/pricing/pricing-model';
  import { CUSTOMER_BRANDS } from '$lib/data/customers';

  const pricingBrands = CUSTOMER_BRANDS.filter((brand) => brand.id !== 'algolia');
</script>

<Subpage
  title="Free plan & contract-based plan"
  heading="Pricing"
  description={`Get up to ${FREE_ALLOWANCE} contracts signed each month for free. Then pay a monthly fee based on the number of contracts you sign.`}
  descriptionClass="mx-auto max-w-[660px]"
  centered
>
  <section aria-label="Plans" class="-mt-2">
    <PricingElement />
  </section>

  <section aria-label="Customers" class="mt-[71px] sm:mt-[83px]">
    <p class="sr-only">
      Customers include {pricingBrands.map((brand) => brand.name).join(', ')}.
    </p>
    <div
      class="grid grid-cols-2 gap-3 md:grid-cols-5"
      aria-hidden="true"
    >
      {#each pricingBrands as brand (brand.id)}
        <div class="flex h-[68px] items-center justify-center rounded-[10px] bg-canvas px-5 sm:h-[72px]">
          <img
            src={brand.src}
            alt=""
            width={brand.width}
            height={brand.height}
            style:height={`${brand.logoHeight}px`}
            class="block max-w-full w-auto scale-95 object-contain"
          />
        </div>
      {/each}
    </div>
  </section>

  <section aria-label="Customer quote" class="mt-[76px] sm:mt-[96px]">
    <figure
      class="
        rounded-base border border-line bg-canvas
        bg-[radial-gradient(circle,var(--color-line-mid)_1px,transparent_1.2px)] bg-size-[16px_16px]
        px-5 py-20 text-center md:px-14 md:py-32
      "
    >
      <blockquote
        class="
          mx-auto max-w-3xl font-heading text-[34px] font-book leading-[1.1]
          tracking-[-0.02em] text-balance text-ink sm:text-[52px]
        "
      >
        “We use Dinu for all
        <span class="text-ink-muted">our enterprise deals.”</span>
      </blockquote>
      <figcaption class="mt-6 text-[14px] font-book leading-[1.5] text-ink-muted sm:mt-8">
        <span class="font-text text-ink">Christopher Haworth</span> · VP of Sales, Rippling
      </figcaption>
    </figure>
  </section>

  <section
    aria-labelledby="pricing-faq-heading"
    class="mt-[76px] grid grid-cols-1 gap-y-[36px] sm:mt-[96px] md:grid-cols-[minmax(220px,330px)_minmax(0,1fr)] md:gap-x-[48px] lg:gap-x-[64px]"
  >
    <h2
      id="pricing-faq-heading"
      class="font-heading text-[19px] font-book leading-[1.35] text-ink sm:text-[21px] md:sticky md:top-[calc(var(--site-header-height)+28px)] md:self-start"
    >
      Frequently Asked Questions
    </h2>

    <div class="max-w-[660px] space-y-[34px] sm:space-y-[40px]">
      {#snippet faq(question: string, answer: string)}
        <div>
          <h3 class="font-heading text-[19px] font-book leading-[1.35] text-ink sm:text-[21px]">
            {question}
          </h3>
          <p class="mt-[10px] text-[16px] font-light leading-[1.65] text-ink-muted sm:text-[17px]">
            {answer}
          </p>
        </div>
      {/snippet}

      {@render faq(
        "Wait, what’s your price again?",
        `Use our Free plan which is free forever and gives you up to ${FREE_ALLOWANCE} signed contracts each month. Once you exceed that limit, the Growth plan charges you per contract signed and starts at $${PRICING_BANDS[0].rate} per contract.`
      )}
      {@render faq(
        'What does the free plan include?',
        `The free plan gives you up to ${FREE_ALLOWANCE} signed contracts each month. You also get support from Dinu's Legal Ops Managers and access to all the features in the Growth plan.`
      )}
      {@render faq(
        'How is a signed contract defined?',
        'A signed contract is a contract which you send to a buyer and which gets signed by that buyer.'
      )}
      {@render faq(
        'How fast is it to get set up?',
        "Usually 30 minutes. Dinu's Legal Ops Managers take care of everything so it's quick and easy for you."
      )}
    </div>
  </section>
</Subpage>

