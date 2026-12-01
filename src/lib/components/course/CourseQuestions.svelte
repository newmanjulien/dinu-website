<script lang="ts">
  import { MediaQuery } from 'svelte/reactivity';
  import { slide } from 'svelte/transition';

  const questions = [
    {
      id: 'send',
      question: 'How do I send a transactional email?',
      description: 'Send, test, and troubleshoot transactional email.',
      answer:
        'Publish a transactional template in the Loops editor, then send its transactionalId, the recipient’s email, and any data variables through the API. Loops builds and sends the message from your template.'
    },
    {
      id: 'dns',
      question: 'How do I set up SPF, DKIM, and DMARC?',
      description: 'How SPF, DKIM, and DMARC work with Loops.',
      answer:
        'Add the DNS records Loops provides for your sending domain and configure DMARC. SPF authorizes sending systems, DKIM signs messages, and DMARC checks alignment with the visible From domain.'
    },
    {
      id: 'domain',
      question: 'How do I add and verify a sending domain?',
      description: 'Add a sending domain to your account.',
      answer:
        'Add your sending domain in Loops, copy the supplied records into your DNS settings, and verify the domain after the records have propagated.'
    }
  ];

  let expanded = $state<Record<string, boolean>>({});
  const reduceMotion = new MediaQuery('(prefers-reduced-motion: reduce)');

  function springEase(progress: number) {
    if (progress === 0 || progress === 1) return progress;
    // A damped spring with the reference's 0.2 bounce, settled over 400ms.
    const damping = 0.8;
    const frequency = 10;
    const oscillation = Math.sqrt(1 - damping * damping);
    return 1 - Math.exp(-damping * frequency * progress) * (
      Math.cos(frequency * oscillation * progress) +
      (damping / oscillation) * Math.sin(frequency * oscillation * progress)
    );
  }

  function revealAnswer(node: HTMLElement) {
    const transition = slide(node, {
      duration: reduceMotion.current ? 0 : 400,
      easing: springEase
    });
    return {
      ...transition,
      css: (progress: number, inverse: number) =>
        `${transition.css?.(progress, inverse) ?? ''}; opacity: ${Math.max(0, Math.min(1, progress))};`
    };
  }
</script>

<section class="
  [container-type:inline-size] w-full max-w-[700px] min-w-0 font-body min-[1200px]:max-w-[460px]
  min-[1200px]:[translate:0_-24px]
" aria-label="Common questions">
  <div class="h-px mb-[24px] bg-line min-[1200px]:hidden" aria-hidden="true"></div>

  <div class="overflow-hidden border border-line rounded-base bg-surface">
    <div class="hidden items-center gap-[10px] py-[13px] px-[18px] border-b border-line text-ink min-[1200px]:flex">
      <span class="
        inline-flex items-center justify-center flex-none size-[26px] rounded-[999px] bg-(--homepage-band-2)
        text-surface
      " aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" focusable="false">
          <path
            d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 8.5-8.5 8.38 8.38 0 0 1 8.5 8.5Z"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </span>
      <h2 class="m-0 font-body text-[14px] font-book leading-[1.35]">Common questions</h2>
    </div>

    {#each questions as item (item.id)}
      {@const open = !!expanded[item.id]}
      <div class="[&+&>button]:border-t [&+&>button]:border-line">
        <button
          type="button"
          class="
            group/question box-border flex items-center justify-between gap-[16px] w-full min-h-[44px] py-[8px]
            px-[18px] border-0 bg-transparent text-ink font-body text-[15px] font-book leading-[1.4]
            tracking-normal text-left cursor-pointer [transition:background-color_160ms_ease]
            [&:hover]:bg-canvas [&:hover_svg]:text-ink
            focus-visible:[outline:2px_solid_var(--color-ink)] focus-visible:outline-offset-[-3px]
            motion-reduce:transition-none
          "
          id="course-question-{item.id}"
          aria-expanded={open}
          aria-controls="course-answer-{item.id}"
          onclick={() => (expanded[item.id] = !open)}
        >
          <span class="flex flex-col gap-[2px] min-w-0 group-aria-[expanded=false]/question:gap-px">
            <span class="font-body text-[13px] font-text leading-[1.35] min-[640px]:text-[15px]">{item.question}</span>
            <span class="
              text-ink-muted font-body text-[14px] font-light leading-[1.55] truncate
              [@container(max-width:359px)]:hidden
            ">{item.description}</span>
          </span>
          <svg
            class="
              flex-none text-ink-muted [transition:color_160ms_ease]
              motion-reduce:transition-none
            "
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            {#if !open}
              <path d="M12 5v14" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            {/if}
          </svg>
        </button>

        <div
          id="course-answer-{item.id}"
          role="region"
          aria-labelledby="course-question-{item.id}"
          aria-hidden={!open}
          inert={!open}
        >
          {#if open}
            <div class="pt-0 px-[18px] pb-[8px]" transition:revealAnswer>
              <p class="m-0 wrap-break-word text-ink-muted font-body text-[14px] font-light leading-[1.55]">{item.answer}</p>
            </div>
          {/if}
        </div>
      </div>
    {/each}
  </div>
</section>
