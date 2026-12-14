<script lang="ts">
  import '$lib/styles/marketing.css';
  import type { LayoutProps } from './$types';
  import BookingWidget from '$lib/components/site/BookingWidget.svelte';
  import Footer from '$lib/components/site/Footer.svelte';
  import SiteHeader from '$lib/components/site/SiteHeader.svelte';
  import HomepageFrame from '$lib/components/site/HomepageFrame.svelte';
  import { setBookingReveal } from '$lib/components/site/booking-reveal';
  import { onMount } from 'svelte';
  import { afterNavigate } from '$app/navigation';
  import { page } from '$app/state';
  import { setPortalSession } from '$lib/components/site/portal-session';
  import { hasSignedInHintCookie } from '$lib/utils/portal-auth';

  const SITE_URL = 'https://dinu.co';

  let { data, children }: LayoutProps = $props();
  let clientSignedIn = $state<boolean | null>(null);
  const signedIn = $derived(clientSignedIn ?? data.signedIn);
  let shell = $state<HTMLDivElement>();
  let bookingWidget = $state<HTMLDivElement>();
  let frameRevealed = $state(false);
  const isConferenceRoute = (routeId: string | null) => routeId?.startsWith('/(conference)/') ?? false;
  // Only a document initially loaded on a conference page waits for its entrance.
  let conferenceEntranceReady = $state(!isConferenceRoute(page.route.id));
  const isHomepage = $derived(page.url.pathname === '/');
  const canonicalUrl = $derived(
    `${SITE_URL}${page.url.pathname === '/' ? '/' : page.url.pathname.replace(/\/+$/, '')}`
  );
  const bookingVisible = $derived(
    isHomepage ? frameRevealed : !isConferenceRoute(page.route.id) || conferenceEntranceReady
  );

  setPortalSession({
    get signedIn() {
      return signedIn;
    }
  });

  setBookingReveal({
    complete() {
      conferenceEntranceReady = true;
    }
  });

  onMount(() => {
    const syncSignedIn = () => {
      clientSignedIn = hasSignedInHintCookie(document.cookie);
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

  afterNavigate(({ from }) => {
    if (from !== null) conferenceEntranceReady = true;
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
    <SiteHeader />
    <BookingWidget
      bind:widget={bookingWidget}
      visible={bookingVisible}
    />

    <div class="site-page relative z-[1] flex-1">
      {@render children()}
    </div>
  </div>

  <Footer tone={isHomepage ? 'brand' : 'default'} />
</div>