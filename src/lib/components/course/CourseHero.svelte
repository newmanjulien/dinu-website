<script lang="ts">
  import ButtonLink from '$lib/components/ui/ButtonLink.svelte';
  import SiteContainer from '$lib/components/ui/SiteContainer.svelte';
  import CourseLogos from './CourseLogos.svelte';
  import CourseQuestions from './CourseQuestions.svelte';
  import CourseTestimonials from './CourseTestimonials.svelte';
</script>

<section class="
  box-border pt-[46px] px-0 pb-[56px] bg-(--site-bg) text-ink font-body not-italic font-book
  min-[768px]:pt-[24px] min-[810px]:pt-[40px] min-[810px]:pb-[88px] min-[1200px]:pt-[48px]
" aria-labelledby="course-heading">
  <SiteContainer class="flex flex-col gap-[28px]">
    <div class="
      grid grid-cols-[minmax(0,1fr)] items-start gap-[28px] w-full
      min-[1200px]:grid-cols-[minmax(0,1fr)_minmax(0,460px)] min-[1200px]:items-center
      min-[1200px]:gap-[64px]
    ">
      <div class="flex flex-col items-start gap-[28px] min-w-0 min-[1200px]:gap-[56px]">
        <div class="flex flex-col items-start gap-[28px] w-full">
          <div class="flex flex-col gap-[8px] w-full">
            <h1
              id="course-heading"
              class="
                m-0 text-balance font-heading font-text text-[47px] leading-[1.04] text-ink sm:text-[44px]
                [@media(810px<=width<1200px)]:max-w-[440px] min-[1200px]:max-w-[700px]
              "
            >
              Contract mastery for sales reps
            </h1>
            <p class="m-0 max-w-[640px] font-light text-[21px] leading-[1.40] text-ink-muted">
              Help your reps close deals faster and grow their careers with a short course taught by General Counsels of top SaaS startups
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-[12px]">
            <ButtonLink
              variant="primary"
              size="large-plus"
              class="h-auto! min-h-[52px] py-[14px] leading-[20px]! text-[15px]! border border-transparent"
            >Apply for Cohort 3</ButtonLink>
            <ButtonLink
              variant="secondary"
              size="large-plus"
              class="h-auto! min-h-[52px] py-[14px] leading-[20px]! text-[15px]!"
            >Learn more</ButtonLink>
          </div>
        </div>

        <CourseTestimonials />
      </div>

      <CourseQuestions />
    </div>

    <CourseLogos />
  </SiteContainer>
</section>
