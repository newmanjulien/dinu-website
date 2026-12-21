<script lang="ts">
  let { tone = 'default' }: { tone?: 'default' | 'brand' } = $props();
</script>

<footer
  id="site-footer"
  class={[
    'relative z-[1] px-[18px] sm:px-8',
    tone === 'brand'
      ? 'brand-footer bg-brand-dark text-white/65 lg:group-[.homepage-shell]/site:ml-[var(--homepage-rail-width)]'
      : 'border-t border-line text-ink-muted/60'
  ]}
>
  <div
    class={[
      'mx-auto w-full py-[var(--site-footer-padding)]',
      tone === 'brand'
        ? 'max-w-(--site-footer-content-width) border-t border-white/15'
        : 'max-w-(--site-container-width)'
    ]}
  >
    <p class="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-[14px] font-book md:text-[15px]">
      <span>Dinusaur, Inc.</span>
      <span>600 California St, San Francisco</span>
    </p>
  </div>
</footer>
