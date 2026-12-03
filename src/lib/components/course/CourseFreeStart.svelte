<script lang="ts">
  import CourseMarketingAction from './CourseMarketingAction.svelte';

  const facts = [
    { value: '1,000', label: 'Subscribed contacts' },
    { value: '4,000', label: 'Sends every 30 days' },
    { value: 'All', label: 'Features included' },
    { value: '$0', label: 'Never expires' }
  ];
</script>

<section class="
  [--free-start-ink:var(--course-marketing-ink,#21201c)]
  dark:[--free-start-ink:var(--course-marketing-ink,#eeeeec)]
  [--free-start-muted:var(--course-marketing-muted,#63635e)]
  dark:[--free-start-muted:var(--course-marketing-muted,#b5b3ad)]
  [--free-start-border:var(--course-marketing-border,#dad9d6)]
  dark:[--free-start-border:var(--course-marketing-border,#3b3a37)]
  [--free-start-gradient-start:var(--course-marketing-card-start,#f1f0ef)]
  dark:[--free-start-gradient-start:var(--course-marketing-card-start,#222221)]
  [--free-start-gradient-end:var(--course-marketing-gradient-end,#f9f9f8)]
  dark:[--free-start-gradient-end:var(--course-marketing-gradient-end,#191918)] flex box-border
  flex-none flex-col items-center justify-center gap-[20px] w-full py-[32px] px-[24px]
  text-(--free-start-ink)
  [font-family:var(--course-marketing-inter,'Loops_Course_Steps_Inter',sans-serif)] not-italic
  font-normal [font-feature-settings:'blwf'_on,'cv03'_on,'cv04'_on,'cv09'_on,'cv11'_on]
  [font-variation-settings:normal] antialiased text-left normal-case
  [@media(max-width:809.98px)]:p-[24px]
" aria-labelledby="course-free-start-heading">
  <div class="
    relative grid box-border grid-cols-[repeat(auto-fill,minmax(520px,1fr))] auto-rows-min items-start
    gap-x-[64px] gap-y-[32px] w-full max-w-[1248px] py-[56px] px-[40px] rounded-[16px]
    [background:linear-gradient(180deg,var(--free-start-gradient-start)_0%,var(--free-start-gradient-end)_100%)]
    overflow-hidden after:absolute after:inset-0 after:[border:1px_solid_var(--free-start-border)]
    after:rounded-[inherit] after:content-[''] after:pointer-events-none
    [@media(max-width:809.98px)]:flex [@media(max-width:809.98px)]:flex-col
    [@media(max-width:809.98px)]:items-start [@media(max-width:809.98px)]:gap-[24px]
    [@media(max-width:809.98px)]:py-[32px] [@media(max-width:809.98px)]:px-[24px]
  ">
    <div class="flex flex-col items-start gap-[20px] w-full min-w-0">
      <h2 class="
        m-0 w-full [font-family:var(--course-marketing-newsreader,'Loops_Course_Steps_Newsreader',serif)]
        text-[1.25rem] font-medium tracking-[-0.02em] leading-[1.25]
      " id="course-free-start-heading" dir="auto">$3,000 per rep for 3 months of learning</h2>
      <p class="m-0 w-full max-w-[640px] text-(--free-start-muted) text-[17px] tracking-[0] leading-[1.6]" dir="auto">
        Every Loops plan includes campaigns, segments, and mailing lists. The free tier includes
        unlimited contacts and up to 4,000 combined marketing and transactional sends to your first
        1,000 contacts in any rolling 30-day window. It does not expire.
      </p>
      <div class="flex-none w-fit [@media(max-width:809.98px)]:w-full">
        <CourseMarketingAction href="https://app.loops.so/register" label="Start for free" />
      </div>
    </div>

    <dl class="
      m-0 grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] auto-rows-min items-start gap-x-[32px]
      gap-y-[28px] w-full min-w-0 p-0
      [@media(max-width:809.98px)]:grid-cols-[repeat(auto-fill,minmax(120px,1fr))]
    ">
      {#each facts as fact (fact.label)}
        <div class="
          relative flex flex-col items-start gap-[6px] pt-[14px] after:absolute after:inset-0
          after:[border-top:1px_solid_var(--free-start-border)] after:content-[''] after:pointer-events-none
        ">
          <dt class="m-0 w-full text-(--free-start-muted) text-[15px] font-normal tracking-[-0.02em] leading-[1.5]" dir="auto">{fact.label}</dt>
          <dd class="
            m-0 order-[-1] w-full
            [font-family:var(--course-marketing-newsreader,'Loops_Course_Steps_Newsreader',serif)] text-[32px]
            font-medium tracking-[-0.02em] leading-[1.1]
          " dir="auto">{fact.value}</dd>
        </div>
      {/each}
    </dl>
  </div>
</section>
