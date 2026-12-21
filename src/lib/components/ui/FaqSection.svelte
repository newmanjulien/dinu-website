<script lang="ts">
  import SiteContainer from './SiteContainer.svelte';

  export type FaqItem = {
    question: string;
    answer: string;
  };

  type Props = {
    heading?: string;
    questions: readonly FaqItem[];
  };

  let { heading = 'Frequently asked questions', questions }: Props = $props();
</script>

<section
  class="w-full pt-12 pb-10 text-ink font-body md:pt-16 xl:pb-24"
  aria-labelledby="frequently-asked-questions"
>
  <SiteContainer>
    <div class="flex flex-col items-start w-full xl:flex-row xl:border-t xl:border-line">
      <div
        class="
          hidden flex-none flex-col items-start w-full md:flex md:pt-2 md:pb-6
          xl:sticky xl:top-[88px] xl:w-[440px] xl:pt-8 xl:pb-8 xl:pr-10
        "
      >
        <h2
          id="frequently-asked-questions"
          class="m-0 w-full font-heading text-[28px] font-text tracking-[-0.02em] leading-[1.25] wrap-break-word"
        >
          {heading}
        </h2>
      </div>

      <div class="flex flex-col items-start w-full xl:flex-1 xl:min-w-0 xl:border-l xl:border-line">
        {#each questions as entry (entry.question)}
          <div
            class="
              flex flex-col items-start gap-2 w-full border-t border-line py-5
              xl:py-7 xl:pl-10 xl:first:border-t-0
            "
          >
            <h3 class="m-0 w-full font-heading text-[21px] font-normal tracking-[-0.03em] leading-[1.35] text-ink">
              {entry.question}
            </h3>
            <p class="m-0 w-full font-body text-[16px] font-light leading-[1.65] text-ink-muted">
              {entry.answer}
            </p>
          </div>
        {/each}
      </div>
    </div>
  </SiteContainer>
</section>
