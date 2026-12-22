<script lang="ts">
  import ContractsHero from '$lib/components/contracts/ContractsHero.svelte';
  import ContractsHighlight from '$lib/components/contracts/ContractsHighlight.svelte';
  import FaqSection, { type FaqItem } from '$lib/components/ui/FaqSection.svelte';
  import type { CustomerTestimonial } from '$lib/data/customers';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();

  const contractTestimonials: readonly CustomerTestimonial[] = [
    {
      brandId: 'rippling',
      quote: "Dinu's contracts cut redlines by +50% and shaved weeks off our sales cycle.",
      name: 'Christopher Haworth',
      role: 'VP of Sales'
    },
    {
      brandId: 'ramp',
      quote: "It took under 30 seconds to start using Dinu's contracts.",
      name: 'Stephen Sunder',
      role: 'CRO'
    }
  ];

  const contractFaq: readonly FaqItem[] = [
    {
      question: 'Wait, what is this?',
      answer:
        'We pulled the contracts off your site and tuned them up so they cut redlines in half and help you close deals weeks faster.'
    },
    {
      question: 'Did you actually change our legal terms?',
      answer:
        "Nope, we didn't touch a single clause. We just added short comments on the parts buyers push back on most to explain why it's written that way."
    },
    {
      question: 'How do you know what buyers will redline?',
      answer:
        "We've seen over a million redlines. We used that to get ahead of the edits your buyers usually ask for and answer their lawyers' questions up front."
    },
    {
      question: "What's the catch?",
      answer:
        "None. They're yours to use for free, and we're happy to help you roll them out too. Obviously we think you'd get even more out of the full product :)"
    }
  ];
</script>

<svelte:head>
  <title>{data.possessive} new contracts</title>
  <meta name="robots" content="noindex, nofollow" />
</svelte:head>

<main class="bg-(--site-bg)">
  <ContractsHero possessive={data.possessive} docs={data.docs} testimonials={contractTestimonials} />
  <FaqSection heading="Frequently asked questions" questions={contractFaq} />
  <ContractsHighlight company={data.company} />
</main>
