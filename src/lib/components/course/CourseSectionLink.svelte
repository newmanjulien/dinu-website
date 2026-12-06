<script lang="ts">
  import { replaceState } from '$app/navigation';
  import { page } from '$app/state';
  import { onDestroy } from 'svelte';

  let { id, trailing }: { id: string; trailing: boolean } = $props();
  let copied = $state(false);
  let fading = $state(false);
  const feedbackTimers = new Set<number>();

  function copyLink(event: MouseEvent) {
    event.preventDefault();
    const anchor = event.currentTarget as HTMLAnchorElement;

    try {
      replaceState(anchor.hash, page.state);
    } catch {
      // Copy feedback remains available if history replacement is unavailable.
    }

    try {
      navigator.clipboard
        ?.writeText(window.location.origin + window.location.pathname + anchor.hash)
        .catch(() => {});
    } catch {
      // The reference also shows feedback when clipboard access fails.
    }

    copied = true;
    fading = false;
    // Repeated clicks keep the current animation and schedule separate removals.
    const fadeTimer = window.setTimeout(() => {
      fading = true;
      feedbackTimers.delete(fadeTimer);
    }, 1200);
    const resetTimer = window.setTimeout(() => {
      copied = false;
      fading = false;
      feedbackTimers.delete(resetTimer);
    }, 1350);
    feedbackTimers.add(fadeTimer);
    feedbackTimers.add(resetTimer);
  }

  onDestroy(() => {
    feedbackTimers.forEach((timer) => window.clearTimeout(timer));
  });
</script>

<a
  class="
    absolute left-[-1.15em] top-0 inline-flex items-center h-[1em] pt-[0.14em] opacity-0
    [transition:opacity_120ms_ease,color_120ms_ease] no-underline text-[#63635e] dark:text-[#b5b3ad]
    [font-family:inherit] text-[length:inherit] [font-style:inherit] font-semibold leading-[inherit]
    tracking-[inherit] cursor-pointer select-none before:content-['#']
    before:transition-opacity before:duration-150 before:ease-[ease] before:starting:opacity-0
    data-copied:before:content-[''] data-copied:before:inline-block
    data-copied:before:w-[0.26em] data-copied:before:h-[0.52em] data-copied:before:mt-[-0.3em]
    data-copied:before:mx-[0.15em] data-copied:before:mb-0
    data-copied:before:[border:solid_currentColor] data-copied:before:[border-width:0_0.085em_0.085em_0]
    data-copied:before:[transform:rotate(45deg)]
    data-fading:before:opacity-0
    [.course-copy-heading:hover>&]:opacity-100 focus-visible:opacity-100 data-copied:opacity-100
    [&:hover:not([data-copied])]:text-[#21201c] dark:[&:hover:not([data-copied])]:text-[#eeeeec]
    focus-visible:outline-2 focus-visible:outline-[#21201c] dark:focus-visible:outline-[#eeeeec]
    focus-visible:outline-offset-[2px] focus-visible:rounded-[4px] data-trailing:static
    data-trailing:inline-block data-trailing:w-0 data-trailing:h-auto data-trailing:pt-0
    data-trailing:whitespace-nowrap data-trailing:before:ml-[0.3em]
    data-trailing:data-copied:before:ml-[0.45em] data-trailing:data-copied:before:align-[0.2em]
    [@media(max-width:767px)]:left-[-1em] [@media(max-width:767px)]:text-[0.85em]
    motion-reduce:animate-none! motion-reduce:transition-none!
    motion-reduce:before:animate-none! motion-reduce:before:transition-none!
  "
  data-trailing={trailing ? '' : undefined}
  href={`#${id}`}
  aria-label="Copy link to this section"
  title="Copy link to this section"
  data-course-section-link
  data-copied={copied ? '' : undefined}
  data-fading={fading ? '' : undefined}
  onclick={copyLink}
></a>
