<script lang="ts">
  import { afterNavigate } from '$app/navigation';
  import { page } from '$app/state';
  import { cubicOut } from 'svelte/easing';
  import { MediaQuery } from 'svelte/reactivity';
  import { slide } from 'svelte/transition';
  import BrandLogo from '$lib/components/site/BrandLogo.svelte';
  import ButtonLink from '$lib/components/ui/ButtonLink.svelte';
  import SiteContainer from '$lib/components/ui/SiteContainer.svelte';
  import { usePortalSession } from '$lib/components/site/portal-session';

  let { minimal = false }: { minimal?: boolean } = $props();

  const lineClasses =
    'absolute left-[3px] top-1/2 h-0.5 w-5 origin-center rounded-full bg-current rotate-0 transition-transform duration-[260ms] ease-[ease] group-aria-expanded:translate-y-0 motion-reduce:duration-[1ms]';

  let open = $state(false);
  const desktop = new MediaQuery('(min-width: 48rem)');
  const reduceMotion = new MediaQuery('(prefers-reduced-motion: reduce)');
  const portal = usePortalSession();

  $effect(() => {
    if (desktop.current) open = false;
  });

  afterNavigate(() => {
    open = false;
  });
</script>

{#snippet navLinks(linkClass: string)}
  {#snippet link(href: string, label: string)}
    <a
      {href}
      aria-current={page.url.pathname === href ? 'page' : undefined}
      class={linkClass}
    >{label}</a>
  {/snippet}

  {@render link('/pricing', 'Pricing')}
  {@render link('/about', 'About')}
{/snippet}

<header
  class={[
    'flex h-(--site-header-height) w-full shrink-0 items-center border-b',
    minimal
      ? 'relative z-[1] border-transparent bg-(--site-bg)'
      : [
          'sticky top-0 border-ink/10',
          open
            ? 'z-(--layer-chrome-popover) bg-(--site-bg)'
            : 'z-(--layer-chrome) bg-(--site-bg)/70 backdrop-blur-md backdrop-saturate-150'
        ]
  ]}
>
  <SiteContainer class="flex items-center justify-between">
    <div class="flex items-center gap-[28px]">
      <a href="/" class="block h-[34.18px] w-fit shrink-0 max-md:translate-y-[2px]" aria-label="Dinu home">
        <BrandLogo />
      </a>

      {#if !minimal}
        <nav aria-label="Primary" class="hidden items-center gap-[4px] font-book text-[15px] leading-none text-ink md:flex">
          {@render navLinks('inline-flex h-[32px] items-center rounded-[8px] px-[8px] hover:bg-hover')}
        </nav>
      {/if}
    </div>

    {#if !minimal}
      <div class="hidden items-center gap-[10px] md:flex">
        <ButtonLink href={portal.loginUrl} variant="secondary" size="small">Log in</ButtonLink>
        <!-- Subtle lift in the sticky bar; intentionally static on hover. -->
        <ButtonLink
          href={portal.signupUrl}
          variant="primary"
          size="small"
          class="shadow-[0_2px_5px_rgba(32,33,36,0.12)]"
        >
          Start for free
        </ButtonLink>
      </div>

      <button
        type="button"
        class="group -mr-[4px] inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[#ededed] bg-[#fafafa] text-ink md:hidden"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onclick={() => (open = !open)}
      >
        <span class="relative block h-[26px] w-[26px]" aria-hidden="true">
          <span class={[lineClasses, '-translate-y-[3px] group-aria-expanded:rotate-45']}></span>
          <span class={[lineClasses, 'translate-y-[3px] group-aria-expanded:-rotate-45']}></span>
        </span>
      </button>
    {/if}
  </SiteContainer>

  {#if !minimal && open}
    <nav
      id="mobile-menu"
      class="absolute left-0 right-0 top-[calc(100%+1px)] flex h-[calc(100dvh-var(--site-header-height))] flex-col overflow-y-auto overscroll-contain bg-(--site-bg) pb-[28px] md:hidden"
      aria-label="Mobile primary"
      transition:slide={{ duration: reduceMotion.current ? 0 : 380, axis: 'y', easing: cubicOut }}
    >
      <div class="flex flex-col gap-[6px] px-[18px] pt-[26px] sm:px-8">
        {@render navLinks('-mx-[8px] rounded-[8px] px-[8px] py-[6px] text-[19px] leading-none text-ink hover:bg-hover')}
      </div>
      <div class="mt-[30px] grid grid-cols-2 gap-[12px] border-t border-line px-[18px] pt-[24px] sm:px-8">
        <ButtonLink href={portal.loginUrl} variant="soft" size="large" fullWidth>Log in</ButtonLink>
        <ButtonLink href={portal.signupUrl} variant="primary" size="large" fullWidth>Start for free</ButtonLink>
      </div>
    </nav>
  {/if}
</header>
