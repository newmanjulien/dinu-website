<script lang="ts">
  import Hero from '$lib/components/hero/Hero.svelte';
  import CtaSection from '$lib/components/cta/CtaSection.svelte';
  import CustomerTestimonials from '$lib/components/marketing/CustomerTestimonials.svelte';
  import ContentSection from '$lib/components/marketing/ContentSection.svelte';
  // import SummaryWidget from '$lib/components/marketing/illustrations/SummaryWidget.svelte';
  import AcceptChangesWidget from '$lib/components/marketing/illustrations/AcceptChangesWidget.svelte';
  import ApprovalWidget from '$lib/components/marketing/illustrations/ApprovalWidget.svelte';
  import SetupWidget from '$lib/components/marketing/SetupWidget.svelte';
  import DealSpeedWidget from '$lib/components/marketing/DealSpeedWidget.svelte';
  import IntegrationsGrid from '$lib/components/marketing/IntegrationsGrid.svelte';
  import SectionNav from '$lib/components/site/SectionNav.svelte';
</script>

<svelte:head>
  <title>Dinu keeps contracts moving</title>
  <meta name="description" content="Let sales reps handle contract negotiation" />
</svelte:head>

<SectionNav />

<main>
  <Hero id="overview" navLabel="Back to the start" />

  <div class="
    homepage-content flex flex-col gap-[var(--section-gap)] pt-[150px] pb-[174px] [--section-gap:150px]
    sm:pt-[190px] sm:pb-[214px] sm:[--section-gap:190px] lg:mt-[calc(var(--homepage-band-width)/-2)]
    lg:ml-[var(--homepage-rail-width)]
    lg:rounded-[max(calc(48px-var(--homepage-band-width)/2),calc(var(--homepage-band-width)*2))_0_0_48px]
    lg:bg-[var(--site-bg)] lg:pt-[calc(190px+var(--homepage-band-width)/2)]
  ">
    <div class="relative">
      <ContentSection id="intro" title="Your sales stall at the finish line">
        {#snippet body()}
          <p>Today, when a buyer sends back a redlined contract, your reps are stuck waiting on legal. Deals that should be closing get caught in a slow review back-and-forth.</p>
          <p>Give reps the guardrails to safely handle more of the contract process themselves and keep deals moving quickly toward signature.</p>
        {/snippet}
      </ContentSection>
      <img
        src="/dinu-dinosaur-edge.svg"
        alt=""
        aria-hidden="true"
        width="240"
        height="290"
        class="pointer-events-none absolute top-[calc(100%+var(--section-gap)/2-10px)] right-0 hidden h-auto w-[106.4px] -translate-y-1/2 select-none lg:block"
      />
    </div>

    <ContentSection id="accept" title="Keep your reps in the lead">
      {#snippet body()}
        <p>Reps apply pre-approved concessions themselves, without handing off the conversation. With one point of contact throughout, negotiations move faster and deals get signed sooner.</p>
      {/snippet}
      <AcceptChangesWidget />
    </ContentSection>

    <ContentSection id="respond" title="Keep legal in control">
      {#snippet body()}
        <p>Anything outside the agreed guardrails goes to the right person for approval in just one click. Legal stays in control of exceptions while keeping negotiations moving.</p>
      {/snippet}
      <ApprovalWidget />
    </ContentSection>

    <ContentSection id="setup" title="Speed up sales in under 30 minutes" navLabel="Setup">
      {#snippet body()}
        <p>Get up and running in under 30 minutes with help from Dinu's Legal Ops Managers. They'll handle the setup and bring proven best practices so your team starts moving deals faster from day one.</p>
      {/snippet}
      <SetupWidget />
    </ContentSection>

    <ContentSection id="speed" title="The more you sell, the smarter Dinu gets" navLabel="Speed">
      {#snippet body()}
        <p>Every deal feeds back into our system and weak patterns get caught early. Dinu's Legal Ops Managers analyze the data and propose ways to safely speed up your contracting.</p>
      {/snippet}
      <DealSpeedWidget />
    </ContentSection>

    <ContentSection id="integrations" title="Works with the tools you already use" navLabel="Integrations">
      {#snippet body()}
        <p>Make contract negotiations fit into your existing workflows. Dinu connects to the tools your team already uses.</p>
      {/snippet}
      <IntegrationsGrid />
    </ContentSection>

    <ContentSection id="customers" title="Close more deals faster" navLabel="Testimonials" class="max-w-[986.1px]">
      {#snippet body()}
        <p>See how sales teams use Dinu to let their sales reps handle more negotiations themselves, speed up their sales cycles and to increase rep productivity.</p>
      {/snippet}
      <CustomerTestimonials />
    </ContentSection>
  </div>
  <CtaSection />
</main>
