<script lang="ts">
  import ButtonLink from '$lib/components/ui/ButtonLink.svelte';
  import SiteContainer from '$lib/components/ui/SiteContainer.svelte';
  import { BOOK_DEMO_URL } from '$lib/data/booking';

  let { company }: { company: string } = $props();
</script>

<section class="w-full pt-0 pb-12 text-ink font-body xl:pt-12" aria-labelledby="contracts-highlight-heading">
  <SiteContainer>
    <div
      class="
        grid grid-cols-1 items-start gap-8 rounded-base border border-line bg-canvas/70 p-6
        md:p-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] xl:gap-16
      "
    >
      <div class="flex flex-col items-center text-center gap-5 min-w-0 md:items-start md:text-left">
        <h2
          id="contracts-highlight-heading"
          class="m-0 font-heading text-[28px] font-text tracking-[-0.02em] leading-[1.25] text-ink"
        >
          Want to walk through these together?
        </h2>
        <p class="m-0 max-w-[540px] font-light text-[16px] leading-[1.65] text-ink-muted">
          Happy to hop on a quick call to show how other teams use these and help get them live at {company}.
        </p>
        <ButtonLink
          variant="primary"
          href={BOOK_DEMO_URL}
          target="_blank"
          rel="noopener noreferrer"
          class="w-full md:w-fit min-h-[52px] px-[18px] py-[14px] text-[15px] leading-[20px]"
        >Grab 15 mins</ButtonLink>
      </div>

      <dl class="m-0 hidden xl:grid grid-cols-2 gap-x-8 gap-y-7 p-0">
        {#snippet item(value: string, label: string)}
          <div class="flex flex-col items-start gap-1.5 border-t border-line pt-3.5">
            <dt class="m-0 text-[14px] font-light leading-[1.5] text-ink-muted">{label}</dt>
            <dd class="m-0 order-[-1] font-heading text-[26px] font-text tracking-[-0.02em] leading-[1.1] text-ink">
              {value}
            </dd>
          </div>
        {/snippet}

        {@render item('Faster deals', 'Close weeks sooner')}
        {@render item('Zero risk', 'Your exact same legal terms')}
        {@render item('Half the redlines', 'Way less legal back and forth')}
        {@render item('Yours to keep', 'Totally free, no catch')}
      </dl>
    </div>
  </SiteContainer>
</section>
