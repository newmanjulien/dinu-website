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
    <p class="text-[15px] font-book">Dinusaur, Inc.</p>
  </div>
</footer>
