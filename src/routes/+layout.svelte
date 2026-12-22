<script lang="ts">
  import '$lib/styles/marketing.css';
  import type { LayoutProps } from './$types';
  import BookingWidget from '$lib/components/site/BookingWidget.svelte';
  import Footer from '$lib/components/site/Footer.svelte';
  import SiteHeader from '$lib/components/site/SiteHeader.svelte';
  import HomepageFrame from '$lib/components/site/HomepageFrame.svelte';
  import { onMount } from 'svelte';
  import { page } from '$app/state';
  import { hasSignedInHintCookie, setPortalSession } from '$lib/components/site/portal-session';

  const SITE_URL = 'https://dinu.co';

  let { children }: LayoutProps = $props();
  let signedIn = $state(false);
  let shell = $state<HTMLDivElement>();
  let bookingWidget = $state<HTMLDivElement>();
  let frameRevealed = $state(false);
  const isContractsPage = $derived(page.route.id === '/[slug]-contracts');
  const hideBookingWidget = $derived(
    (page.route.id?.startsWith('/(conference)/') ?? false) || isContractsPage
  );
  const isHomepage = $derived(page.url.pathname === '/');
  const canonicalUrl = $derived(
    `${SITE_URL}${page.url.pathname === '/' ? '/' : page.url.pathname.replace(/\/+$/, '')}`
  );

  setPortalSession(() => signedIn);

  onMount(() => {
    const syncSignedIn = () => {
      signedIn = hasSignedInHintCookie(document.cookie);
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') syncSignedIn();
    };
    syncSignedIn();
    window.addEventListener('pageshow', syncSignedIn);
    window.addEventListener('focus', syncSignedIn);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      window.removeEventListener('pageshow', syncSignedIn);
      window.removeEventListener('focus', syncSignedIn);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  });
</script>

<svelte:head>
  <link rel="preconnect" href="https://app.dinu.co" />
  <link rel="canonical" href={canonicalUrl} />
  <meta property="og:url" content={canonicalUrl} />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Dinu" />
  <meta property="og:image" content="https://dinu.co/og.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content="https://dinu.co/og.png" />
</svelte:head>
<div bind:this={shell} class={['site-shell group/site relative isolate flex min-h-[100dvh] flex-col bg-[var(--site-bg)]', isHomepage ? '[--header-logo-color:var(--color-ink)] lg:pb-[var(--homepage-rail-width)]' : '[--header-logo-color:#fc3636]']} class:homepage-shell={isHomepage}>
  {#if isHomepage}
    <HomepageFrame root={shell} revealTarget={bookingWidget} bind:revealed={frameRevealed} />
  {/if}
  <div class={['site-body flex flex-1 flex-col', !isHomepage && 'relative']}>
    <SiteHeader minimal={isContractsPage} />
    {#if !hideBookingWidget}
      <BookingWidget
        bind:widget={bookingWidget}
        visible={!isHomepage || frameRevealed}
      />
    {/if}

    <div class="site-page relative z-[1] flex-1">
      {@render children()}
    </div>
  </div>

  <Footer tone={isHomepage ? 'brand' : 'default'} />
</div>