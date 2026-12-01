<script lang="ts">
  import CourseHero from '$lib/components/course/CourseHero.svelte';
  import CourseSteps from '$lib/components/course/CourseSteps.svelte';
  import CourseMarketingExtras from '$lib/components/course/CourseMarketingExtras.svelte';
</script>

<svelte:head>
  <title>Sign up for the course</title>
</svelte:head>

<main>
  <CourseHero />
  <div class="
    [background:linear-gradient(180deg,#fdfdfc_0%,#f9f9f8_100%)]
    dark:[background:linear-gradient(180deg,#111110_0%,#191918_100%)]
  ">
    <CourseSteps />
    <CourseMarketingExtras />
  </div>
</main>
