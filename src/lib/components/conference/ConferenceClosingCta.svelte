<script lang="ts">
  import ButtonLink from '$lib/components/ui/ButtonLink.svelte';
  import SiteContainer from '$lib/components/ui/SiteContainer.svelte';
</script>

<section
  class="w-full border-t border-line pt-12 pb-16 text-ink font-body md:pt-16 md:pb-20"
  aria-labelledby="conference-closing-cta-heading"
>
  <SiteContainer class="flex flex-col items-start gap-5 md:gap-6">
    <div class="flex flex-col items-start gap-2 min-w-0">
      <h2
        id="conference-closing-cta-heading"
        class="m-0 w-full font-heading text-[28px] font-text tracking-[-0.02em] leading-[1.25] text-balance text-ink"
      >
        Join the future of sales
      </h2>
      <p class="m-0 w-full max-w-[640px] font-light text-[16px] leading-[1.65] text-pretty text-ink-muted">
        Spend the day with true innovators and get practical ideas in candid sessions you can apply to speed up your own sales motion.
      </p>
    </div>

    <ButtonLink
      variant="primary"
      href="https://luma.com/mvymnqug"
      target="_blank"
      rel="noopener noreferrer"
      class="w-full md:w-fit min-h-[52px] px-[18px] py-[14px] text-[15px] leading-[20px]"
    >Apply to attend</ButtonLink>
  </SiteContainer>
</section>
