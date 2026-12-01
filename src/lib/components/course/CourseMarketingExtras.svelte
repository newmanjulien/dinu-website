<script lang="ts">
  import CourseFreeStart from './CourseFreeStart.svelte';
  import CourseMarketingFaq from './CourseMarketingFaq.svelte';
  import CourseClosingCta from './CourseClosingCta.svelte';
</script>

<div class="
  [--course-marketing-inter:'Loops_Course_Steps_Inter',sans-serif]
  [--course-marketing-newsreader:'Loops_Course_Steps_Newsreader',serif]
  [--course-marketing-ink:#21201c] [--course-marketing-muted:#63635e]
  [--course-marketing-surface:#fdfdfc] [--course-marketing-border:#dad9d6]
  [--course-marketing-card-start:#f1f0ef] [--course-marketing-gradient-end:#f9f9f8] box-border flex
  flex-none flex-col items-center gap-0 w-full text-(--course-marketing-ink)
  [font-family:var(--course-marketing-inter)] not-italic font-normal
  [font-feature-settings:'blwf'_on,'cv03'_on,'cv04'_on,'cv09'_on,'cv11'_on]
  [font-variation-settings:normal] antialiased tracking-[0] text-left normal-case text-wrap
  dark:[--course-marketing-ink:#eeeeec] dark:[--course-marketing-muted:#b5b3ad]
  dark:[--course-marketing-surface:#111110] dark:[--course-marketing-border:#3b3a37]
  dark:[--course-marketing-card-start:#222221] dark:[--course-marketing-gradient-end:#191918]
">
  <CourseFreeStart />
  <CourseMarketingFaq />
  <CourseClosingCta />
</div>
