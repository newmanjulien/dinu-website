<script lang="ts">
  import ButtonLink from '$lib/components/ui/ButtonLink.svelte';
  import SiteContainer from '$lib/components/ui/SiteContainer.svelte';
  import CustomerLogos from '$lib/components/marketing/CustomerLogos.svelte';
</script>

<section
  class="bg-(--site-bg) pt-[46px] pb-[28px] text-ink font-body font-book md:pt-[24px] md:pb-[36px] xl:pt-[48px]"
  aria-labelledby="conference-heading"
>
  <SiteContainer class="flex flex-col gap-[28px]">
    <div class="flex flex-col items-start gap-[28px] w-full">
      <div class="flex flex-col gap-[8px] w-full">
        <h1
          id="conference-heading"
          class="m-0 max-w-[700px] font-heading font-text text-[47px] leading-[1.04] text-ink sm:text-[42px]"
        >
          Intimate sessions with the most creative minds in sales
        </h1>
        <p class="m-0 max-w-[640px] font-light text-[21px] leading-[1.40] text-ink-muted">
          One full day of 5-person workshops where we dig deep into real examples of what's actually working right now.
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-[12px]">
        <ButtonLink
          variant="primary"
          href="https://luma.com/mvymnqug"
          target="_blank"
          rel="noopener noreferrer"
          class="min-h-[52px] px-[18px] py-[14px] text-[15px] leading-[20px] border border-transparent"
        >Apply to attend</ButtonLink>
        <ButtonLink
          variant="secondary"
          href="mailto:julien@dinu.co"
          class="min-h-[52px] px-[18px] py-[14px] text-[15px] leading-[20px]"
        >Propose speaker</ButtonLink>
      </div>
    </div>

    <CustomerLogos
      interactive
      class="xl:pt-[20px]"
      tooltip={(brand) =>
        `${brand.conferenceAttendees} ${brand.conferenceAttendees === 1 ? 'person' : 'people'} attending`}
    />
  </SiteContainer>
</section>
