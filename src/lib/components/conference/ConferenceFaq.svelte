<script lang="ts">
  import { onMount } from 'svelte';
  import SiteContainer from '$lib/components/ui/SiteContainer.svelte';
  import SectionLink from './SectionLink.svelte';
  import { observeSectionLinkPlacement } from './section-link-placement';

  export type ConferenceFaqItem = {
    question: string;
    answer: string;
  };

  type Props = {
    heading?: string;
    questions?: readonly ConferenceFaqItem[];
  };

  const DEFAULT_QUESTIONS: readonly ConferenceFaqItem[] = [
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
    }
  ];

  let { heading = 'Frequently asked questions', questions = DEFAULT_QUESTIONS }: Props = $props();

  let sectionHeading = $state<HTMLHeadingElement>();
  let trailing = $state(false);

  onMount(() => {
    if (!sectionHeading) return;
    return observeSectionLinkPlacement(sectionHeading, (value) => (trailing = value), {
      mobileLeadingOffset: 0.85
    });
  });
</script>

<section
  class="w-full pt-12 pb-[72px] text-ink font-body md:pt-16 md:pb-24"
  aria-labelledby="frequently-asked-questions"
>
  <SiteContainer>
    <div class="flex flex-col items-start w-full border-t border-line lg:flex-row">
      <div
        class="
          flex flex-none flex-col items-start w-full pt-8 pb-6
          lg:sticky lg:top-[88px] lg:w-[440px] lg:py-8 lg:pr-10
        "
      >
        <h2
          bind:this={sectionHeading}
          id="frequently-asked-questions"
          class="
            section-copy-heading relative m-0 w-full scroll-mt-[100px]
            font-heading text-[28px] font-text tracking-[-0.02em] leading-[1.25]
            wrap-break-word
          "
        >
          {heading}<SectionLink id="frequently-asked-questions" {trailing} />
        </h2>
      </div>

      <div class="flex flex-col items-start w-full lg:flex-1 lg:min-w-0 lg:border-l lg:border-line">
        {#each questions as entry (entry.question)}
          <div
            class="
              flex flex-col items-start gap-2 w-full border-t border-line py-5
              lg:py-7 lg:pl-10 lg:first:border-t-0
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
