<script lang="ts">
  import type { Snippet } from 'svelte';

  let {
    children,
    class: className
  }: {
    children: Snippet;
    class?: string;
  } = $props();
</script>

<div class="w-full px-[18px] sm:px-8">
  <div class={['mx-auto w-full max-w-(--site-container-width)', className]}>
    {@render children()}
  </div>
</div>
