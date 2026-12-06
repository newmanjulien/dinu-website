<script lang="ts">
  import CourseHero from '$lib/components/course/CourseHero.svelte';
  import CourseSteps from '$lib/components/course/CourseSteps.svelte';
  import CourseFreeStart from '$lib/components/course/CourseFreeStart.svelte';
  import CourseMarketingFaq from '$lib/components/course/CourseMarketingFaq.svelte';
  import CourseClosingCta from '$lib/components/course/CourseClosingCta.svelte';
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
    <div class="
      box-border flex flex-none flex-col items-center gap-0 w-full text-[#21201c] dark:text-[#eeeeec]
      font-inter not-italic font-normal
      [font-feature-settings:'blwf'_on,'cv03'_on,'cv04'_on,'cv09'_on,'cv11'_on]
      [font-variation-settings:normal] antialiased tracking-[0] text-left normal-case text-wrap
    ">
      <CourseFreeStart />
      <CourseMarketingFaq />
      <CourseClosingCta />
    </div>
  </div>
</main>
