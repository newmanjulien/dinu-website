<script lang="ts">
  import type { Picture } from '@sveltejs/enhanced-img';
  import SiteContainer from '$lib/components/ui/SiteContainer.svelte';
  import speaker1 from '$lib/assets/speakers/speaker-1.webp?w=800;480&format=avif;webp&enhanced';
  import speaker2 from '$lib/assets/speakers/speaker-2.webp?w=800;480&format=avif;webp&enhanced';
  import speaker3 from '$lib/assets/speakers/speaker-3.webp?w=800;480&format=avif;webp&enhanced';
  import speaker4 from '$lib/assets/speakers/speaker-4.webp?w=800;480&format=avif;webp&enhanced';
  import speaker5 from '$lib/assets/speakers/speaker-5.webp?w=800;480&format=avif;webp&enhanced';
  import speaker6 from '$lib/assets/speakers/speaker-6.webp?w=800;480&format=avif;webp&enhanced';
  import speakerKeynote from '$lib/assets/speakers/speaker-keynote.webp?w=1400;800;480&format=avif;webp&enhanced';

  export type ConferenceSpeakerItem =
    | {
        kind?: 'speaker';
        title: string;
        speaker: string;
        photo?: Picture;
      }
    | {
        kind: 'keynote';
        eyebrow: string;
        title: string;
        speaker: string;
        description: string;
        photo?: Picture;
      };

  type Props = {
    heading?: string;
    description?: string;
    items?: readonly ConferenceSpeakerItem[];
  };

  const DEFAULT_ITEMS: readonly ConferenceSpeakerItem[] = [
    {
      title: 'How Top Sales Teams Close Deals Without Legal Bottlenecks',
      speaker: 'Speaker Name @ Rippling',
      photo: speaker1
    },
    {
      title: 'Building a Commercial Playbook That Reps Actually Use',
      speaker: 'Speaker Name @ Ramp',
      photo: speaker2
    },
    {
      title: 'Scaling Enterprise Contracting from Series A to IPO',
      speaker: 'Speaker Name @ Replit',
      photo: speaker3
    },
    {
      kind: 'keynote',
      eyebrow: 'Keynote',
      title: 'Blitzscaling sales',
      speaker: 'Chris Yeh, author of Blitzscaling',
      description:
        'How high-growth SaaS teams align legal and sales leadership to move faster on enterprise deals without taking on unnecessary risk.',
      photo: speakerKeynote
    },
    {
      title: 'Where AI Belongs in Redlines—and Where It Doesn’t',
      speaker: 'Speaker Name @ Supabase',
      photo: speaker4
    },
    {
      title: 'Cutting Legal Review Cycles in Half Without Adding Risk',
      speaker: 'Speaker Name @ PostHog',
      photo: speaker5
    },
    {
      title: 'Aligning Sales Leadership and General Counsel on Deal Velocity',
      speaker: 'Speaker Name @ Retool',
      photo: speaker6
    }
  ];

  const SHEET_PALETTES = [
    { outer: 'var(--homepage-band-1)', inner: 'var(--homepage-band-3)' },
    { outer: 'var(--homepage-band-2)', inner: 'var(--homepage-band-3)' }
  ] as const;

  const SHEET_PATH_OUTER =
    'M0 46.9408C0 24.597 18.2965 6.58122 40.64 6.69066C60.1249 6.78609 83.1414 6.75079 101.417 6.29033C141.003 5.29295 170.871 1.00904 215.519 0.16637C260.167 -0.676303 302.175 1.86816 357.671 3.62381C391.888 4.70629 445.621 6.92237 481.797 8.46267C503.179 9.37311 520 26.9803 520 48.3825V162.463C520 183.887 503.132 201.506 481.729 202.42C464.125 203.171 443.559 204.046 427.153 204.734C390.892 206.254 351.439 210.924 302.851 209.838C254.262 208.752 194.728 199.827 140.3 198.924C111.357 198.444 73.5199 200.886 44.434 203.277C20.6945 205.229 0 186.638 0 162.818V46.9408Z';

  const SHEET_PATH_INNER =
    'M0.00314244 43.6118C-0.255586 22.6266 15.7379 5.01238 36.6767 3.59369C56.9689 2.2188 81.8787 0.770062 101.453 0.382633C161.626 -0.808374 195.23 6.34266 255.419 6.36681C316.237 6.39121 350.234 -1.84626 410.996 0.382633C433.335 1.2021 462.111 3.83795 484.421 6.15882C504.504 8.24808 519.544 25.2702 519.544 45.4623V162.297C519.544 181.171 506.352 197.495 487.741 200.632C469.715 203.67 447.169 206.873 428.821 207.588C358.458 210.328 319.079 211.248 248.535 207.588C181.845 204.127 150.536 199.815 83.7249 200.119C72.1879 200.172 57.2684 200.574 43.3383 201.046C20.7162 201.813 1.73313 183.929 1.45408 161.296L0.00314244 43.6118Z';

  const sheetBaseClass = `
    pointer-events-none absolute z-0 opacity-0 [transform:scale(0.8)]
    [transition:opacity_500ms_cubic-bezier(0.7,0,0.84,0),transform_500ms_cubic-bezier(0.7,0,0.84,0)]
    [@media(hover:hover)]:group-hover/speaker:opacity-100
    [@media(hover:hover)]:group-hover/speaker:[transform:scale(1)]
    motion-reduce:[transform:none]! motion-reduce:[transition:opacity_200ms_linear]!
  `;

  let {
    heading = 'Meet the speakers',
    description = '',
    items = DEFAULT_ITEMS
  }: Props = $props();
</script>

{#snippet speakerMedia(
  photo: Picture | undefined,
  alt: string,
  palette: (typeof SHEET_PALETTES)[number],
  featured: boolean,
  index: number
)}
  {@const sheets = [
    {
      path: SHEET_PATH_OUTER,
      color: palette.outer,
      bounds: featured
        ? '-top-[10px] -left-[12px] w-[calc(100%+24px)] h-[calc(100%+20px)] lg:-top-[14px] lg:-left-[20px] lg:w-[calc(100%+40px)] lg:h-[calc(100%+28px)]'
        : '-top-[11px] -left-[16px] w-[calc(100%+32px)] h-[calc(100%+22px)]',
      hoverTransition:
        '[@media(hover:hover)]:group-hover/speaker:[transition:opacity_350ms_cubic-bezier(0.16,1,0.3,1)_36ms,transform_500ms_cubic-bezier(0.34,1.56,0.64,1)_36ms]'
    },
    {
      path: SHEET_PATH_INNER,
      color: palette.inner,
      bounds: featured
        ? '-top-[5px] -left-[6px] w-[calc(100%+12px)] h-[calc(100%+10px)] lg:-top-[7px] lg:-left-[10px] lg:w-[calc(100%+20px)] lg:h-[calc(100%+14px)]'
        : '-top-[5px] -left-[8px] w-[calc(100%+16px)] h-[calc(100%+10px)]',
      hoverTransition:
        '[@media(hover:hover)]:group-hover/speaker:[transition:opacity_350ms_cubic-bezier(0.16,1,0.3,1),transform_500ms_cubic-bezier(0.34,1.56,0.64,1)]'
    }
  ]}
  <div class="relative aspect-video w-full">
    {#each sheets as sheet, i (i)}
      <svg
        aria-hidden="true"
        viewBox="0 0 520 210"
        preserveAspectRatio="none"
        style:color={sheet.color}
        class={[sheetBaseClass, sheet.bounds, sheet.hoverTransition]}
      >
        <path d={sheet.path} fill="currentColor" />
      </svg>
    {/each}

    <div class="relative z-1 size-full overflow-hidden rounded-base bg-canvas [&>picture]:block [&>picture]:size-full">
      {#if photo}
        <enhanced:img
          src={photo}
          {alt}
          sizes={featured
            ? '(min-width: 1280px) 690px, (min-width: 1024px) 52vw, 90vw'
            : '(min-width: 1024px) 394px, (min-width: 768px) 46vw, 94vw'}
          loading={index < 3 ? 'eager' : 'lazy'}
          fetchpriority={index === 0 ? 'high' : undefined}
          decoding={index < 3 ? undefined : 'async'}
          class="block size-full object-cover"
        />
      {/if}
    </div>
  </div>
{/snippet}

<section
  class="w-full border-t border-line py-12 text-ink font-body md:py-16"
  aria-labelledby="speakers"
>
  <SiteContainer class="flex flex-col gap-10">
    <div class="flex flex-col items-start gap-2.5 max-w-[700px]">
      <h2
        id="speakers"
        class="m-0 w-full scroll-mt-[100px] font-heading text-[28px] font-text tracking-[-0.02em] leading-[1.2] wrap-break-word"
      >
        {heading}
      </h2>
      {#if description}
        <p class="m-0 w-full text-ink-muted text-[17px] leading-[1.6]">
          {description}
        </p>
      {/if}
    </div>

    <ul
      class="
        m-0 p-0 list-none grid grid-cols-1 gap-x-6 gap-y-10 w-full
        md:grid-cols-2 md:gap-y-12
        lg:grid-cols-3 lg:gap-x-8 lg:gap-y-14
      "
    >
      {#each items as item, index (`${item.title}-${index}`)}
        {@const palette = SHEET_PALETTES[index % SHEET_PALETTES.length]}
        {#if item.kind === 'keynote'}
          <li
            class="
              group/speaker col-span-full grid grid-cols-1 items-center gap-6
              rounded-[16px] border border-line bg-canvas p-5
              lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-12 lg:p-8
            "
          >
            {@render speakerMedia(item.photo, `${item.speaker} — ${item.title}`, palette, true, index)}

            <div class="flex flex-col gap-4 min-w-0">
              <p class="m-0 font-inter text-[12px] font-semibold leading-[1.3] tracking-[0.08em] uppercase text-brand">
                {item.eyebrow}
              </p>
              <h3 class="m-0 font-heading text-[28px] lg:text-[36px] font-normal leading-[1.12] tracking-[-0.02em] text-balance text-ink">
                {item.title}
              </h3>
              <p class="m-0 font-body text-[14px] font-normal leading-[1.45] text-ink-muted">
                {item.speaker}
              </p>
              <p class="m-0 font-body text-[16px] font-light leading-[1.55] text-ink-muted text-pretty">
                {item.description}
              </p>
            </div>
          </li>
        {:else}
          <li class="group/speaker flex flex-col gap-4 min-w-0">
            {@render speakerMedia(item.photo, `${item.speaker} — ${item.title}`, palette, false, index)}

            <div class="flex flex-col gap-2 px-1">
              <h3 class="m-0 font-heading text-[22px] font-normal leading-[1.2] tracking-[-0.02em] text-balance text-ink">
                {item.title}
              </h3>
              <p class="m-0 font-body text-[14px] font-normal leading-[1.4] text-ink-muted">
                {item.speaker}
              </p>
            </div>
          </li>
        {/if}
      {/each}
    </ul>
  </SiteContainer>
</section>
