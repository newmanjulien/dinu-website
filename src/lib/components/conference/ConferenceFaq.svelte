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
      question: 'What is this?',
      answer:
        "It's a microconference. There are no stages and no crowds. Instead, you participate in a series of intimate 5-person workshops with the actually best revenue leaders."
    },
    {
      question: 'Who can attend?',
      answer:
        "This is mostly a way for Dinu's customers to share ideas with each other. But we'd love to welcome anyone who has something unique our customers could learn from."
    },
    {
      question: 'When and where?',
      answer:
       "It's on April 16 from 9am to 5pm and it's at Andreesen Horrowitz's new NYC office at 200 Lafayette St."
    },
    {
      question: 'How much does it cost?',
      answer:
        '$600 per person.'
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
