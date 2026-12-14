<script lang="ts">
  import ConferenceHero from '$lib/components/conference/ConferenceHero.svelte';
  import ConferenceSpeakers from '$lib/components/conference/ConferenceSpeakers.svelte';
  import ConferenceFaq from '$lib/components/conference/ConferenceFaq.svelte';
  import ConferenceClosingCta from '$lib/components/conference/ConferenceClosingCta.svelte';
</script>

<svelte:head>
  <title>Dinu's NYC miniconference</title>
</svelte:head>

<main class="bg-(--site-bg)">
  <ConferenceHero />
  <ConferenceSpeakers />
  <ConferenceFaq />
  <ConferenceClosingCta />
</main>
