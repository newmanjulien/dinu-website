<script lang="ts">
  import CourseMarketingAction from './CourseMarketingAction.svelte';
</script>

<section class="
  relative flex box-border flex-none flex-col items-center justify-center gap-0 w-full pt-[64px]
  px-[24px] pb-[80px] text-[#21201c] dark:text-[#eeeeec] font-inter not-italic font-normal
  [font-feature-settings:'blwf'_on,'cv03'_on,'cv04'_on,'cv09'_on,'cv11'_on]
  [font-variation-settings:normal] antialiased text-left normal-case tracking-[0] overflow-clip
  after:absolute after:inset-0 after:border-t after:border-[#dad9d6] dark:after:border-[#3b3a37]
  after:content-[''] after:pointer-events-none [@media(max-width:809.98px)]:pt-[48px]
  [@media(max-width:809.98px)]:pb-[64px]
" aria-labelledby="course-closing-cta-heading">
  <div class="
    flex flex-col items-start gap-[24px] w-full max-w-[1248px] p-0 overflow-visible
    [@media(max-width:809.98px)]:gap-[20px]
  ">
    <div class="flex flex-col items-start gap-[8px] w-full min-w-0">
      <h2 class="
        m-0 w-full font-heading
        text-[28px] font-semibold tracking-[-0.02em] leading-[1.25] text-balance
      " id="course-closing-cta-heading" dir="auto">Send your next campaign with Loops</h2>
      <p class="
        m-0 w-full max-w-[640px] text-[#63635e] dark:text-[#b5b3ad] text-[16px] tracking-[-0.01em] leading-[1.65]
        text-pretty
      " dir="auto">
        Create an account, connect your sending domain, and choose the audience for your first
        campaign.
      </p>
    </div>
    <div class="
      flex items-center gap-[24px] w-fit [@media(max-width:809.98px)]:flex-col
      [@media(max-width:809.98px)]:gap-[16px] [@media(max-width:809.98px)]:w-full
    ">
      <div class="flex-none w-fit [@media(max-width:809.98px)]:w-full">
        <CourseMarketingAction href="https://app.loops.so/register" label="Start for free" />
      </div>
      <div class="flex-none w-fit">
        <CourseMarketingAction href="https://loops.so/pricing" label="See pricing" variant="inline" />
      </div>
    </div>
  </div>
</section>
