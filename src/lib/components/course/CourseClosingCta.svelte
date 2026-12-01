<script lang="ts">
  import CourseMarketingAction from './CourseMarketingAction.svelte';
</script>

<section class="
  [--closing-cta-ink:var(--course-marketing-ink,#21201c)]
  dark:[--closing-cta-ink:var(--course-marketing-ink,#eeeeec)]
  [--closing-cta-muted:var(--course-marketing-muted,#63635e)]
  dark:[--closing-cta-muted:var(--course-marketing-muted,#b5b3ad)]
  [--closing-cta-border:var(--course-marketing-border,#dad9d6)]
  dark:[--closing-cta-border:var(--course-marketing-border,#3b3a37)] relative flex box-border
  flex-none flex-col items-center justify-center gap-0 w-full pt-[64px] px-[24px] pb-[80px]
  text-(--closing-cta-ink)
  [font-family:var(--course-marketing-inter,'Loops_Course_Steps_Inter',sans-serif)] not-italic
  font-normal [font-feature-settings:'blwf'_on,'cv03'_on,'cv04'_on,'cv09'_on,'cv11'_on]
  [font-variation-settings:normal] antialiased text-left normal-case tracking-[0] overflow-clip
  after:absolute after:inset-0 after:[border-top:1px_solid_var(--closing-cta-border)]
  after:content-[''] after:pointer-events-none [@media(max-width:809.98px)]:pt-[48px]
  [@media(max-width:809.98px)]:pb-[64px]
" aria-labelledby="course-closing-cta-heading">
  <div class="
    flex flex-col items-start gap-[24px] w-full max-w-[1248px] p-0 overflow-visible
    [@media(max-width:809.98px)]:gap-[20px]
  ">
    <div class="flex flex-col items-start gap-[8px] w-full min-w-0">
      <h2 class="
        m-0 w-full [font-family:var(--course-marketing-newsreader,'Loops_Course_Steps_Newsreader',serif)]
        text-[28px] font-semibold tracking-[-0.02em] leading-[1.25] text-balance
      " id="course-closing-cta-heading" dir="auto">Send your next campaign with Loops</h2>
      <p class="
        m-0 w-full max-w-[640px] text-(--closing-cta-muted) text-[16px] tracking-[-0.01em] leading-[1.65]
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
