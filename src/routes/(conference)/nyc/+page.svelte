<script lang="ts">
  import ConferenceHero from '$lib/components/conference/ConferenceHero.svelte';
  import ConferenceSpeakers from '$lib/components/conference/ConferenceSpeakers.svelte';
  import ButtonLink from '$lib/components/ui/ButtonLink.svelte';
  import FaqSection, { type FaqItem } from '$lib/components/ui/FaqSection.svelte';
  import SiteContainer from '$lib/components/ui/SiteContainer.svelte';

  const conferenceFaq: readonly FaqItem[] = [
    {
      question: 'What is this?',
      answer:
        "It's a microconference. There are no stages and no crowds. Instead, you participate in a series of intimate 5-person workshops with the actually best revenue leaders."
    },
    {
      question: 'Who can attend?',
      answer:
        "This is mostly a way for Dinu's customers to share ideas with each other. But we'd welcome anyone who has something unique our customers could learn from."
    },
    {
      question: 'When and where?',
      answer:
        "April 16 from 9am to 5pm at Andreesen Horrowitz's new NYC office (200 Lafayette St)."
    },
    {
      question: 'How much does it cost?',
      answer: '$600 per person.'
    }
  ];
</script>

<svelte:head>
  <title>Dinu's microconference</title>
</svelte:head>

<main class="bg-(--site-bg)">
  <ConferenceHero />
  <ConferenceSpeakers />
  <FaqSection questions={conferenceFaq} />
  <section
    class="w-full border-t border-line pt-12 pb-16 text-ink font-body md:pt-16 md:pb-20"
    aria-labelledby="conference-closing-cta-heading"
  >
    <SiteContainer class="flex flex-col items-start gap-5 md:gap-6">
      <div class="flex flex-col items-start gap-2 min-w-0">
        <h2
          id="conference-closing-cta-heading"
          class="m-0 w-full font-heading text-[28px] font-text tracking-[-0.02em] leading-[1.25] text-ink"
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
</main>
