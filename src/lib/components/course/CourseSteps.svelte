<script lang="ts">
  import { onMount } from 'svelte';
  import CourseSectionLink from './CourseSectionLink.svelte';
  import megaphone from './icons/megaphone.svg?raw';
  import flowArrow from './icons/flow-arrow.svg?raw';
  import paperPlane from './icons/paper-plane.svg?raw';
  import rocketLaunch from './icons/rocket-launch.svg?raw';
  import sparkle from './icons/sparkle.svg?raw';
  import chatCircle from './icons/chat-circle.svg?raw';
  import calendar from './icons/calendar.svg?raw';
  import checkCircle from './icons/check-circle.svg?raw';
  import hourglass from './icons/hourglass.svg?raw';
  import counterClockwiseArrow from './icons/counter-clockwise-arrow.svg?raw';

  type Card = {
    title: string;
    description: string;
    icon: string;
    id?: string;
    href?: string;
  };

  type Step = {
    number: number;
    id: string;
    title: string;
    description: string;
    cards: Card[];
  };

  const steps: Step[] = [
    {
      number: 1,
      id: '1-where-marketing-email-fits',
      title: 'Where marketing email fits',
      description:
        'Send a launch announcement, product update, or survey to the audience it concerns. Choose a mailing list or a segment based on contact properties and subscription status.',
      cards: [
        {
          title: 'Marketing',
          description: 'Sent to many people at once, like a newsletter.',
          icon: megaphone,
          id: 'marketing'
        },
        {
          title: 'Product',
          description: 'Sent automatically as people use your app, like onboarding.',
          icon: flowArrow,
          href: 'https://loops.so/product-email'
        },
        {
          title: 'Transactional',
          description: 'Sent to one person right after they do something, like a receipt.',
          icon: paperPlane,
          href: 'https://loops.so/transactional-email'
        }
      ]
    },
    {
      number: 2,
      id: '2-campaigns-for-your-customers',
      title: 'Campaigns for your customers',
      description:
        'Product launches, feature updates, surveys, and seasonal campaigns sent to the right segment.',
      cards: [
        {
          title: 'Product launches',
          description: 'Rally your audience for a Product Hunt or big feature launch.',
          icon: rocketLaunch,
          href: 'https://loops.so/examples/product-hunt-launch-email-examples'
        },
        {
          title: 'Product updates',
          description: 'Announce new features and share what you have shipped.',
          icon: sparkle,
          href: 'https://loops.so/examples/product-update-email-examples'
        },
        {
          title: 'Surveys',
          description: 'Collect feedback and NPS from your whole audience at once.',
          icon: chatCircle,
          href: 'https://loops.so/examples/survey-email-examples'
        },
        {
          title: 'Seasonal campaigns',
          description: 'Send year-in-review emails and holiday campaigns.',
          icon: calendar,
          href: 'https://loops.so/examples/new-year-email-examples'
        }
      ]
    },
    {
      number: 3,
      id: '3-automate-around-customer-behavior',
      title: 'Automate around customer behavior',
      description:
        'Target people by plan, activity, or lifecycle stage. Your audiences update on their own as your app sends new data.',
      cards: [
        {
          title: 'Activation',
          description: 'Nudge new users who haven’t finished setup yet.',
          icon: checkCircle,
          id: 'activation'
        },
        {
          title: 'Trial conversion',
          description:
            'Reach trial users before their trial ends, based on how they use your app.',
          icon: hourglass,
          id: 'trial-conversion'
        },
        {
          title: 'Product update',
          description: 'Announce a feature only to the people who can use it.',
          icon: megaphone,
          id: 'product-update'
        },
        {
          title: 'Winback',
          description: 'Bring back people who stopped using your app.',
          icon: counterClockwiseArrow,
          id: 'winback'
        }
      ]
    }
  ];

  let group = $state<HTMLDivElement>();
  let trailing = $state(false);

  onMount(() => {
    if (!group) return;
    const root = group;
    let resizeFrame: number | undefined;

    function updateLinkPlacement() {
      trailing = Array.from(
        root.querySelectorAll<HTMLAnchorElement>('[data-course-section-link]')
      ).some((anchor) => {
        const heading = anchor.parentElement;
        if (!heading) return false;
        const leadingLeft =
          heading.getBoundingClientRect().left -
          parseFloat(window.getComputedStyle(heading).fontSize) * 1.15;
        if (leadingLeft < 0) return true;

        for (
          let ancestor = heading.parentElement;
          ancestor && ancestor !== document.body;
          ancestor = ancestor.parentElement
        ) {
          if (
            window.getComputedStyle(ancestor).overflowX !== 'visible' &&
            leadingLeft < ancestor.getBoundingClientRect().left
          ) {
            return true;
          }
        }
        return false;
      });
    }

    function onResize() {
      if (resizeFrame !== undefined) window.cancelAnimationFrame(resizeFrame);
      resizeFrame = window.requestAnimationFrame(() => {
        resizeFrame = undefined;
        updateLinkPlacement();
      });
    }

    updateLinkPlacement();
    const placementTimer = window.setTimeout(updateLinkPlacement, 1500);
    const hashTimer = window.setTimeout(() => {
      if (window.scrollY >= 4) return;
      let id: string;
      try {
        id = decodeURIComponent(window.location.hash.replace(/^#/, ''));
      } catch {
        return;
      }
      if (!id) return;
      const heading = document.getElementById(id);
      if (heading && root.contains(heading)) heading.scrollIntoView({ block: 'start' });
    }, 600);
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.clearTimeout(placementTimer);
      window.clearTimeout(hashTimer);
      if (resizeFrame !== undefined) window.cancelAnimationFrame(resizeFrame);
      window.removeEventListener('resize', onResize);
    };
  });
</script>

{#snippet cardContent(card: Card)}
  <div class="relative flex-none size-[18px]" aria-hidden="true">{@html card.icon}</div>
  <h3
    id={card.id}
    class="
      relative flex-none w-full m-0 [word-break:break-word] wrap-break-word text-(--course-steps-ink)
      font-medium whitespace-pre-wrap [&[id]]:scroll-mt-[100px]
      [font-family:'Loops_Course_Steps_Inter',sans-serif] text-[18px] leading-[1.4] tracking-[-0.01em]
      text-start
    "
    class:course-copy-heading={Boolean(card.id)}
    dir="auto"
  >{card.title}{#if card.id}<CourseSectionLink id={card.id} {trailing} />{/if}</h3>
  <p class="
    relative flex-none w-full m-0 [word-break:break-word] wrap-break-word text-(--course-steps-muted)
    text-[15px] leading-[1.5] tracking-[-0.02em]
  " dir="auto">{card.description}</p>
{/snippet}

<div class="
  [--course-steps-ink:#21201c] [--course-steps-muted:#63635e] [--course-steps-surface:#fdfdfc]
  [--course-steps-border:#dad9d6] flex flex-col items-center gap-0 w-full text-(--course-steps-ink)
  [font-family:'Loops_Course_Steps_Inter',sans-serif] not-italic font-normal
  [font-feature-settings:'blwf'_on,'cv03'_on,'cv04'_on,'cv09'_on,'cv11'_on]
  [font-variation-settings:normal] antialiased text-left normal-case text-wrap
  dark:[--course-steps-ink:#eeeeec] dark:[--course-steps-muted:#b5b3ad]
  dark:[--course-steps-surface:#111110] dark:[--course-steps-border:#3b3a37]
" bind:this={group}>
  {#each steps as step (step.id)}
    <section
      class={[
        `
          box-border relative flex flex-none items-start justify-center gap-[64px] w-full py-[64px] px-[24px]
          overflow-clip [@media(max-width:1199.98px)]:flex-col [@media(max-width:1199.98px)]:items-center
          [@media(max-width:1199.98px)]:gap-[40px] [@media(max-width:809.98px)]:py-[48px]
        `,
        step.number === 1 && `
          after:absolute after:inset-0 after:[border-top:1px_solid_var(--course-steps-border)]
          after:content-[''] after:pointer-events-none
        `
      ]}
      aria-labelledby={step.id}
    >
      <div class={[
        `
          sticky top-[120px] flex flex-none flex-col items-start w-[320px] max-w-[320px]
          [@media(max-width:1199.98px)]:relative [@media(max-width:1199.98px)]:top-[unset]
          [@media(max-width:1199.98px)]:w-[92%] [@media(max-width:1199.98px)]:max-w-[700px]
          [@media(max-width:809.98px)]:w-full
        `,
        step.number === 2 ? 'gap-[14px]' : 'gap-[20px]'
      ]}>
        <div class="relative flex flex-col items-start gap-[12px] w-full py-[14px] px-0 overflow-hidden">
          <div class="flex flex-col items-start gap-[8px] w-full">
            <h2 class="
              course-copy-heading relative flex-none w-full m-0 [word-break:break-word] wrap-break-word
              text-(--course-steps-ink) font-medium whitespace-pre-wrap scroll-mt-[100px]
              [font-family:'Loops_Course_Steps_Newsreader',serif] text-[1.25rem] leading-[1.25] tracking-[-0.02em]
            " id={step.id} dir="auto">{step.number}. {step.title}<CourseSectionLink id={step.id} {trailing} /></h2>
          </div>
          <p class="
            relative flex-none w-full m-0 [word-break:break-word] wrap-break-word text-(--course-steps-muted)
            text-[17px] leading-[1.6] tracking-[0]
          " dir="auto">{step.description}</p>
        </div>
      </div>

      <div class={[
        `
          relative grid flex-[1_0_0] grid-rows-[repeat(1,minmax(0,1fr))] auto-rows-fr justify-center
          gap-[16px] w-px max-w-[864px] overflow-clip [@media(max-width:1199.98px)]:flex-none
          [@media(max-width:1199.98px)]:w-full [@media(max-width:1199.98px)]:max-w-[700px]
        `,
        step.number === 1 ? 'grid-cols-[repeat(3,minmax(200px,1fr))]' : 'grid-cols-[repeat(2,minmax(280px,1fr))]',
        step.number === 2 ? '[@media(max-width:809.98px)]:grid-cols-[repeat(1,minmax(280px,1fr))]' : `
          [@media(max-width:809.98px)]:flex [@media(max-width:809.98px)]:flex-col
          [@media(max-width:809.98px)]:items-start
        `
      ]}>
        {#each step.cards as card (card.title)}
          {#if card.href}
            <a class={[
              `
                box-border relative flex flex-none flex-col items-start place-self-start gap-[8px] w-full h-full
                p-[20px] overflow-clip rounded-[14px] bg-(--course-steps-surface) text-(--course-steps-ink)
                no-underline
              `,
              step.number !== 3 && `
                after:box-border after:absolute after:inset-0 after:[border:1px_solid_var(--course-steps-border)]
                after:rounded-[inherit] after:content-[''] after:pointer-events-none
              `,
              step.number !== 2 && '[@media(max-width:809.98px)]:self-auto [@media(max-width:809.98px)]:h-min'
            ]} href={card.href}>
              {@render cardContent(card)}
            </a>
          {:else}
            <div class={[
              `
                box-border relative flex flex-none flex-col items-start place-self-start gap-[8px] w-full h-full
                p-[20px] overflow-clip rounded-[14px] bg-(--course-steps-surface) text-(--course-steps-ink)
                no-underline
              `,
              step.number !== 3 && `
                after:box-border after:absolute after:inset-0 after:[border:1px_solid_var(--course-steps-border)]
                after:rounded-[inherit] after:content-[''] after:pointer-events-none
              `,
              step.number !== 2 && '[@media(max-width:809.98px)]:self-auto [@media(max-width:809.98px)]:h-min'
            ]}>
              {@render cardContent(card)}
            </div>
          {/if}
        {/each}
      </div>
    </section>
  {/each}
</div>

<style>
  @font-face {
    font-family: 'Loops Course Steps Newsreader';
    src: url('/fonts/course/newsreader-500.woff2') format('woff2');
    font-style: normal;
    font-weight: 500;
  }

  @font-face {
    font-family: 'Loops Course Steps Newsreader';
    src: url('/fonts/course/newsreader-600.woff2') format('woff2');
    font-style: normal;
    font-weight: 600;
  }

  @font-face {
    font-family: 'Loops Course Steps Inter';
    src: url('/fonts/pricing/inter-400.woff2') format('woff2');
    font-style: normal;
    font-weight: 400;
    unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC,
      U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212,
      U+2215, U+FEFF, U+FFFD;
  }

  @font-face {
    font-family: 'Loops Course Steps Inter';
    src: url('/fonts/pricing/inter-500.woff2') format('woff2');
    font-style: normal;
    font-weight: 500;
    unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC,
      U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212,
      U+2215, U+FEFF, U+FFFD;
  }

  @font-face {
    font-family: 'Loops Course Steps Inter';
    src: url('/fonts/course/inter-600.woff2') format('woff2');
    font-style: normal;
    font-weight: 600;
    unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC,
      U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212,
      U+2215, U+FEFF, U+FFFD;
  }

  /* The later source face takes precedence for the English card headings. */
  @font-face {
    font-family: 'Loops Course Steps Inter';
    src: url('/fonts/course/inter-500-final.woff2') format('woff2');
    font-style: normal;
    font-weight: 500;
    unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC,
      U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
  }
</style>
