<script lang="ts">
  let { class: className = '' }: { class?: string } = $props();

  const DUMMY_DOC_HREF = '/contracts/contracting-cheat-sheet.docx';

  const docs = [
    {
      id: 'msa',
      title: 'Master Services Agreement (MSA)',
      description: 'Your MSA, now with helpful margin notes',
      href: DUMMY_DOC_HREF,
      filename: 'Clay-MSA.docx'
    },
    {
      id: 'order-form',
      title: 'Commercial Order Form',
      description: 'Same order form, way less back and forth',
      href: DUMMY_DOC_HREF,
      filename: 'Clay-Order-Form.docx'
    },
    {
      id: 'dpa',
      title: 'Data Processing Addendum (DPA)',
      description: 'Answers privacy questions before legal even asks',
      href: DUMMY_DOC_HREF,
      filename: 'Clay-DPA.docx'
    },
    {
      id: 'nda',
      title: 'Mutual NDA',
      description: 'Gets signed in a day instead of a week',
      href: DUMMY_DOC_HREF,
      filename: 'Clay-Mutual-NDA.docx'
    },
    {
      id: 'cheat-sheet',
      title: 'PSA Contracting Cheat Sheet',
      description: 'A quick guide for your sales team',
      href: DUMMY_DOC_HREF,
      filename: 'Clay-Contracting-Cheat-Sheet.docx'
    }
  ];

  let atBottom = $state(false);

  function handleScroll(event: UIEvent) {
    const el = event.currentTarget as HTMLDivElement;
    atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 2;
  }
</script>

<div class={['w-full max-w-[700px] min-w-0 xl:max-w-[460px]', className]}>
  <div
    class="pointer-events-none select-none flex items-start gap-[4px] mb-[14px] pl-[10px] whitespace-nowrap font-caveat text-[25px] font-medium leading-[24px] text-accent xl:-ml-[34px] xl:pl-0"
    aria-hidden="true"
  >
    <span class="inline-block -rotate-4">grab your new contracts</span>
    <svg
      viewBox="0 0 56 42"
      class="-mt-[6px] h-[42px] w-[56px] shrink-0 fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] stroke-[1.75]"
      focusable="false"
    >
      <path d="M3 11C19 4 38 11 41 35" />
      <path d="M33 28Q37.5 31.5 41 35.5" />
      <path d="M47.5 26.5Q44 31 41 35.5" />
    </svg>
  </div>

  <section
    class="relative [container-type:inline-size] overflow-hidden w-full rounded-base border border-line bg-surface shadow-[0_6px_24px_-8px_rgba(32,33,36,0.10),0_1px_3px_rgba(32,33,36,0.04)] font-body"
    aria-label="Downloadable contracts"
  >
    <div
      class="divide-y divide-line [--row-h:64px] [@container(max-width:359px)]:[--row-h:46px] max-h-[calc(var(--row-h)*3.65)] overflow-y-auto overscroll-contain scroll-pb-6 [scrollbar-width:thin]"
      onscroll={handleScroll}
    >
      {#each docs as doc (doc.id)}
        <a
          href={doc.href}
          download={doc.filename}
          class="
            box-border flex items-center justify-between gap-[16px] w-full h-(--row-h)
            px-[18px] bg-transparent text-ink no-underline font-body font-book leading-[1.4]
            transition-colors duration-150
            hover:bg-canvas hover:[&_svg]:text-ink
            focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-[-3px]
            motion-reduce:transition-none
          "
        >
          <span class="flex flex-col gap-[2px] min-w-0">
            <span class="font-body text-[13px] font-text leading-[1.35] truncate sm:text-[15px]">{doc.title}</span>
            <span class="text-ink-muted font-body text-[14px] font-light leading-[1.55] truncate [@container(max-width:359px)]:hidden">
              {doc.description}
            </span>
          </span>
          <span class="inline-flex items-center gap-[8px] flex-none text-ink-muted">
            <span class="text-[11px] font-text uppercase tracking-[0.04em]">.docx</span>
            <svg
              class="transition-colors duration-150 motion-reduce:transition-none"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              focusable="false"
            >
              <path
                d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </span>
        </a>
      {/each}
    </div>

    <div
      class={[
        'pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-linear-to-t from-surface to-transparent transition-opacity duration-150 motion-reduce:transition-none',
        atBottom ? 'opacity-0' : 'opacity-100'
      ]}
      aria-hidden="true"
    ></div>
  </section>
</div>
