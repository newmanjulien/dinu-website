<script lang="ts">
  import SliderSparks from './SliderSparks.svelte';
  import {
    LAST_STOP,
    STOP_POSITIONS,
    derivePricingDetails,
    getNearestStop
  } from './pricing-model';

  let {
    position,
    onPositionChange,
    mode = 'desktop'
  }: {
    position: number;
    onPositionChange: (position: number) => void;
    mode?: 'desktop' | 'mobile';
  } = $props();

  let selectedStop = $derived(getNearestStop(position));
  let details = $derived(derivePricingDetails(selectedStop));
  let power = $derived(position / 100);

  function handleInput(event: Event) {
    onPositionChange(Number((event.currentTarget as HTMLInputElement).value));
  }

  function handleKeyDown(event: KeyboardEvent) {
    let nextStop: number;
    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowUp': nextStop = selectedStop + 1; break;
      case 'ArrowLeft':
      case 'ArrowDown': nextStop = selectedStop - 1; break;
      case 'PageUp': nextStop = selectedStop + 5; break;
      case 'PageDown': nextStop = selectedStop - 5; break;
      case 'Home': nextStop = 0; break;
      case 'End': nextStop = LAST_STOP; break;
      default: return;
    }
    event.preventDefault();
    onPositionChange(STOP_POSITIONS[Math.min(Math.max(nextStop, 0), LAST_STOP)]);
  }
</script>

<div
  class={mode === 'desktop'
    ? 'relative z-2 col-span-full row-start-4 px-(--pricing-pad) pt-6 pb-8 max-md:hidden'
    : 'hidden max-md:block'}
  style:--power={power}
>
  <div
    class={[
      `
        relative
        [--knob:radial-gradient(circle,var(--color-brand)_0_calc(1.125px_+_1.125px_*_var(--power,0)),#fff_calc(1.5px_+_1.125px_*_var(--power,0)))]
        [--knob-shadow:0_1px_2px_rgba(0,0,0,0.18),0_0_0_0.5px_rgba(0,0,0,0.06),0_0_calc(6px_+_10px_*_var(--power,0))_color-mix(in_srgb,var(--color-brand)_calc(12%_+_30%_*_var(--power,0)),transparent)]
      `,
      mode === 'mobile' && 'flow-root'
    ]}
  >
    <div
      class="
        absolute inset-0 rounded-full
        bg-[color-mix(in_srgb,var(--color-line-mid)_45%,var(--color-canvas))]
        shadow-[inset_0_1px_2px_rgba(0,0,0,0.09),0_1px_0_color-mix(in_srgb,var(--color-surface)_70%,transparent)]
      "
      aria-hidden="true"
    >
      <div
        class="
          absolute inset-0 overflow-hidden
          bg-[radial-gradient(56px_28px_at_calc(12px_+_(100%_-_24px)_*_var(--power,0))_50%,color-mix(in_srgb,var(--homepage-band-1)_75%,transparent),transparent_70%),linear-gradient(90deg,var(--homepage-band-1)_0%,var(--homepage-band-2)_30%,var(--homepage-band-3)_65%,var(--color-brand)_100%)]
          [clip-path:inset(0_calc((100%_-_24px)_*_(1_-_var(--power,0)))_0_0_round_12px)] before:absolute
          before:inset-0
          before:bg-[linear-gradient(rgba(255,255,255,0.34),rgba(255,255,255,0.06)_48%,transparent_52%,color-mix(in_srgb,var(--color-brand)_8%,transparent))]
          before:content-['']
        "
      >
        <SliderSparks {power} />
      </div>
    </div>
    <input
      type="range"
      class={[
        `
          peer relative z-1 mx-0.5 block h-6 w-[calc(100%_-_4px)] cursor-pointer appearance-none bg-transparent focus:outline-none
          focus-visible:rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink
        `,
        '[&::-webkit-slider-runnable-track]:h-6 [&::-webkit-slider-runnable-track]:bg-transparent [&::-moz-range-track]:h-6 [&::-moz-range-track]:bg-transparent',
        `
          [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:mt-0.5
          [&::-webkit-slider-thumb]:border-0 [&::-webkit-slider-thumb]:rounded-full
          [&::-webkit-slider-thumb]:[background:var(--knob)] [&::-webkit-slider-thumb]:shadow-(--knob-shadow)
          [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:duration-[160ms]
          [&::-webkit-slider-thumb]:ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:[&::-webkit-slider-thumb]:transition-none
          active:[&::-webkit-slider-thumb]:scale-110 hover:[&::-webkit-slider-thumb]:scale-110
        `,
        `
          [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:rounded-full
          [&::-moz-range-thumb]:[background:var(--knob)] [&::-moz-range-thumb]:shadow-(--knob-shadow)
        `,
        mode === 'mobile' && [
          '-m-2.5 h-11 w-[calc(100%_+_20px)]',
          '[&::-webkit-slider-runnable-track]:h-11 [&::-moz-range-track]:h-11',
          `
            [&::-webkit-slider-thumb]:size-11 [&::-webkit-slider-thumb]:mt-0
            [&::-webkit-slider-thumb]:[background:transparent] [&::-webkit-slider-thumb]:shadow-none
            active:[&::-webkit-slider-thumb]:transform-none
          `,
          '[&::-moz-range-thumb]:size-11 [&::-moz-range-thumb]:[background:transparent] [&::-moz-range-thumb]:shadow-none'
        ]
      ]}
      min="0"
      max="100"
      step="0.1"
      value={position}
      oninput={handleInput}
      onkeydown={handleKeyDown}
      aria-label="Signed contracts per month"
      aria-valuetext={details.ariaValueText}
    />
    {#if mode === 'mobile'}
      <span
        class="
          pointer-events-none absolute top-1/2 left-[calc(12px_+_(100%_-_24px)_*_var(--power,0))] z-2 -mt-3 -ml-3
          block size-6 rounded-full [background:var(--knob)] shadow-(--knob-shadow) transition-transform
          duration-[160ms] ease-[cubic-bezier(0.23,1,0.32,1)] peer-active:scale-110 motion-reduce:transition-none
        "
        aria-hidden="true"
      ></span>
    {/if}
  </div>
  <div class="relative mt-0.5 h-2.5" aria-hidden="true">
    {#each STOP_POSITIONS as stopPosition, stop (stop)}
      <span
        class="
          absolute top-0 h-1.5 w-px bg-line-mid transition-[background,height] duration-150
          data-[on=true]:bg-ink data-[current=true]:h-2.5 motion-reduce:transition-none
        "
        data-on={stop <= selectedStop}
        data-current={stop === selectedStop}
        style:left={`calc(12px + ${stopPosition / 100} * (100% - 24px))`}
      ></span>
    {/each}
  </div>
</div>
