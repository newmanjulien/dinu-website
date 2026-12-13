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
  import { PORTAL_LOGIN_URL, getPrimaryPortalCta } from '$lib/utils/portal-auth';

  const navLinks = [
    { href: '/pricing', label: 'Pricing' },
    { href: '/about', label: 'About' }
  ] as const;

  const lineClasses =
    'absolute left-[3px] top-1/2 h-0.5 w-5 origin-center rounded-full bg-current rotate-0 transition-transform duration-[260ms] ease-[ease] group-aria-expanded:translate-y-0 motion-reduce:duration-[1ms]';

  let open = $state(false);
  const reduceMotion = new MediaQuery('(prefers-reduced-motion: reduce)');
  const portalSession = usePortalSession();
  const primaryCta = $derived(getPrimaryPortalCta(portalSession.signedIn));

  afterNavigate(() => {
    open = false;
  });
</script>

<header class="site-header relative z-[1] hidden h-[72px] shrink-0 items-center md:flex">
  <SiteContainer class="flex items-center justify-between">
    <a href="/" class="block h-[34.18px] w-fit" aria-label="Dinu home">
      <BrandLogo />
    </a>

    <div class="flex items-center gap-[32px]">
      <nav aria-label="Primary" class="flex items-center gap-[4px] font-book text-[15px] leading-none text-ink">
        {#each navLinks as link (link.href)}
          <a
            href={link.href}
            aria-current={page.url.pathname === link.href ? 'page' : undefined}
            class="inline-flex h-[32px] items-center rounded-[8px] px-[8px] hover:bg-hover"
          >{link.label}</a>
        {/each}
      </nav>

      <div class="flex items-center gap-[10px]">
        {#if !portalSession.signedIn}
          <ButtonLink href={PORTAL_LOGIN_URL} variant="secondary" size="small">Log in</ButtonLink>
        {/if}
        <ButtonLink href={primaryCta.href} variant="primary" size="small">{primaryCta.label}</ButtonLink>
      </div>
    </div>
  </SiteContainer>
</header>

<header class="z-(--layer-chrome) relative flex h-[var(--site-mobile-header-height)] w-full shrink-0 items-center justify-between bg-[var(--site-bg)] px-[18px] sm:px-8 md:hidden">
  <a href="/" class="block h-[34.18px] w-fit shrink-0 translate-y-[2px]" aria-label="Dinu home">
    <BrandLogo />
  </a>
  <button
    type="button"
    class="group -mr-[4px] inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[#ededed] bg-[#fafafa] text-ink"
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

  {#if open}
    <nav
      id="mobile-menu"
      class="z-(--layer-chrome-popover) absolute left-0 right-0 top-full flex h-[calc(100dvh-var(--site-mobile-header-height))] flex-col overflow-y-auto bg-[var(--site-bg)] pb-[28px]"
      aria-label="Mobile primary"
      transition:slide={{ duration: reduceMotion.current ? 0 : 380, axis: 'y', easing: cubicOut }}
    >
      <div class="flex flex-col gap-[6px] px-[18px] pt-[26px] sm:px-8">
        {#each navLinks as link (link.href)}
          <a
            href={link.href}
            aria-current={page.url.pathname === link.href ? 'page' : undefined}
            class="-mx-[8px] rounded-[8px] px-[8px] py-[6px] text-[19px] leading-none text-ink hover:bg-hover"
          >{link.label}</a>
        {/each}
      </div>
      <div
        class={[
          'mt-[30px] grid gap-[12px] border-t border-line px-[18px] pt-[24px] sm:px-8',
          portalSession.signedIn ? 'grid-cols-1' : 'grid-cols-2'
        ]}
      >
        {#if !portalSession.signedIn}
          <ButtonLink href={PORTAL_LOGIN_URL} variant="soft" size="large" fullWidth>Log in</ButtonLink>
        {/if}
        <ButtonLink href={primaryCta.href} variant="primary" size="large" fullWidth>{primaryCta.label}</ButtonLink>
      </div>
    </nav>
  {/if}
</header>
