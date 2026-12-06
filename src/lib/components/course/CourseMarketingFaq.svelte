<script lang="ts">
  import { onMount } from 'svelte';
  import { MediaQuery } from 'svelte/reactivity';
  import CourseSectionLink from './CourseSectionLink.svelte';
  import { observeSectionLinkPlacement } from './section-link-placement';
  import { springReveal } from './spring-reveal';

  const questions = [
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
    },
    {
      question: 'How much does Loops cost after the free tier?',
      answer:
        'Growth starts at $49 a month for up to 5,000 subscribed contacts, with unlimited marketing and transactional sends. There are no seat fees, every feature is on every plan, and unsubscribed contacts never count toward your price. Every tier is listed on the Loops pricing page.'
    },
    {
      question: 'Can I switch from another email tool?',
      answer:
        "Yes. Upload your contacts as a CSV. Columns map to contact properties, including custom ones, and you can add everyone in the file to a mailing list during the upload. Rebuild your sequences as workflows and point your app's events at Loops. Enterprise includes priority support and migration help."
    }
  ];

  let expanded = $state<Record<number, boolean>>({});
  let heading = $state<HTMLHeadingElement>();
  let trailing = $state(false);
  const reduceMotion = new MediaQuery('(prefers-reduced-motion: reduce)');

  onMount(() => {
    if (!heading) return;
    return observeSectionLinkPlacement(heading, (value) => (trailing = value), { mobileLeadingOffset: 0.85 });
  });
</script>

<section class="
  relative flex box-border flex-none items-start justify-center gap-[64px] w-full pt-[64px]
  px-[24px] pb-[96px] overflow-clip text-[#21201c] dark:text-[#eeeeec] font-inter not-italic
  font-normal [font-feature-settings:'blwf'_on,'cv03'_on,'cv04'_on,'cv09'_on,'cv11'_on]
  [font-variation-settings:normal] antialiased text-left normal-case tracking-[0] after:absolute
  after:inset-0 after:border-t after:border-[#dad9d6] dark:after:border-[#3b3a37]
  after:content-[''] after:pointer-events-none [@media(max-width:1199.98px)]:flex-col
  [@media(max-width:1199.98px)]:items-center [@media(max-width:1199.98px)]:gap-[28px]
  [@media(max-width:809.98px)]:pt-[48px] [@media(max-width:809.98px)]:pb-[72px]
" aria-labelledby="frequently-asked-questions">
  <div class="
    sticky top-[120px] flex flex-none flex-col items-start gap-[28px] w-[320px] max-w-[320px]
    [@media(max-width:1199.98px)]:relative [@media(max-width:1199.98px)]:top-[unset]
    [@media(max-width:1199.98px)]:w-[92%] [@media(max-width:1199.98px)]:max-w-[700px]
    [@media(max-width:809.98px)]:w-full
  ">
    <h2
      bind:this={heading}
      id="frequently-asked-questions"
      class="
        course-copy-heading m-0 relative w-full max-w-[700px] scroll-mt-[100px]
        font-heading
        text-[1.25rem] font-medium tracking-[-0.02em] leading-[1.25] wrap-break-word
      "
      dir="auto"
    >
      Frequently asked questions<CourseSectionLink id="frequently-asked-questions" {trailing} />
    </h2>
    <p class="m-0 w-full max-w-[700px] text-[#63635e] dark:text-[#b5b3ad] text-[17px] leading-[1.6]" dir="auto">
      Campaigns in Loops use the same contact data as your product emails. Build audiences with saved
      segments or mailing lists, and let contacts choose what they receive.
    </p>
  </div>

  <div class="
    flex flex-[1_0_0] flex-col items-center gap-[8px] w-px max-w-[864px]
    [@media(max-width:1199.98px)]:flex-none [@media(max-width:1199.98px)]:w-full
    [@media(max-width:1199.98px)]:max-w-[700px]
  ">
    {#each questions as entry, index (entry.question)}
      {@const open = !!expanded[index]}
      <div class="
        relative box-border w-full py-[22px] px-[24px] rounded-[12px] bg-[#fdfdfc] dark:bg-[#111110]
        overflow-clip after:absolute after:inset-0 after:border after:border-[#dad9d6]
        dark:after:border-[#3b3a37] after:rounded-[inherit] after:content-[''] after:pointer-events-none
      ">
        <button
          class="
            flex items-center gap-[14px] w-full p-0 border-0 bg-transparent text-inherit [font:inherit]
            tracking-[inherit] text-left cursor-pointer [-webkit-tap-highlight-color:transparent]
            focus-visible:outline-2 focus-visible:outline-[#21201c] dark:focus-visible:outline-[#eeeeec] focus-visible:outline-offset-[4px]
            focus-visible:rounded-[4px]
          "
          type="button"
          aria-expanded={open}
          aria-controls={`course-marketing-faq-answer-${index + 1}`}
          onclick={() => (expanded[index] = !open)}
        >
          <span class="flex-1 min-w-0 text-[17px] font-semibold leading-[1.3]" dir="auto">{entry.question}</span>
          <span class="relative flex-none size-[20px] text-[#63635e] dark:text-[#b5b3ad]" aria-hidden="true">
            <svg class={[
              'absolute inset-0 block size-[20px] stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round] transition-opacity duration-200 motion-reduce:transition-none',
              open ? 'opacity-0' : 'opacity-100'
            ]} viewBox="0 0 24 24" fill="none">
              <path d="M 0 0 L 14 0" transform="translate(5 12)" />
              <path d="M 0 0 L 0 14" transform="translate(12 5)" />
            </svg>
            <svg class={[
              'absolute inset-0 block size-[20px] stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round] transition-opacity duration-200 motion-reduce:transition-none',
              open ? 'opacity-100' : 'opacity-0'
            ]} viewBox="0 0 24 24" fill="none">
              <path d="M 0 0 L 14 0" transform="translate(5 12)" />
            </svg>
          </span>
        </button>
        <div
          class="
            w-full overflow-clip text-[#63635e] dark:text-[#b5b3ad] text-[1.05rem] leading-[1.7]
            [@media(max-width:1199px)_and_(min-width:810px)]:text-[1.25rem]
            [@media(max-width:1199px)_and_(min-width:810px)]:leading-[1.7]
            [@media(max-width:809px)_and_(min-width:500px)]:text-[1.125rem]
            [@media(max-width:809px)_and_(min-width:500px)]:leading-[1.45]
            [@media(max-width:499px)_and_(min-width:0px)]:text-[1.0625rem]
            [@media(max-width:499px)_and_(min-width:0px)]:leading-[1.45]
          "
          id={`course-marketing-faq-answer-${index + 1}`}
          aria-hidden={!open}
          inert={!open}
        >
          {#if open}
            <div class="pt-[14px]" transition:springReveal={{ reduced: reduceMotion.current }}>
              <p class="m-0" dir="auto">{entry.answer}</p>
            </div>
          {/if}
        </div>
      </div>
    {/each}
  </div>
</section>
