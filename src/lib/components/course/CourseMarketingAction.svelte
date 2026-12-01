<script lang="ts">
  type Props = {
    href: string;
    label: string;
    variant?: 'solid' | 'inline';
  };

  let { href, label, variant = 'solid' }: Props = $props();
  let hovered = $state(false);
  let pressed = $state(false);

  function resetPointer() {
    hovered = false;
    pressed = false;
  }
</script>

<a
  class={[
    `
      [--action-ink:var(--course-marketing-ink,#21201c)]
      dark:[--action-ink:var(--course-marketing-ink,#eeeeec)]
      [--action-surface:var(--course-marketing-surface,#fdfdfc)]
      dark:[--action-surface:var(--course-marketing-surface,#111110)] group/action relative inline-flex
      box-border items-center border-none rounded-[999px] underline-offset-[3px] cursor-pointer
      select-none [transform:none]
      [transition:background_180ms_cubic-bezier(0.23,1,0.32,1),border-color_180ms_cubic-bezier(0.23,1,0.32,1),color_180ms_cubic-bezier(0.23,1,0.32,1),box-shadow_220ms_cubic-bezier(0.23,1,0.32,1),transform_220ms_cubic-bezier(0.34,1.56,0.64,1)]
      [-webkit-tap-highlight-color:transparent] focus-visible:[outline:2px_solid_var(--action-ink)]
      focus-visible:outline-offset-[3px] motion-reduce:[transform:none] motion-reduce:transition-none
    `,
    variant === 'inline'
      ? `
        self-center justify-start gap-[8px] w-fit min-h-auto p-0 bg-transparent shadow-none
        text-(--action-ink) underline overflow-visible
      `
      : `
        justify-center gap-0 w-full min-h-[52px] py-[14px] px-[18px]
        [background:linear-gradient(180deg,var(--action-ink)_0%,var(--action-ink)_100%)]
        [box-shadow:inset_0_1px_2px_color-mix(in_srgb,var(--action-surface)_4%,transparent),0_2px_5px_color-mix(in_srgb,var(--action-ink)_12%,transparent)]
        text-(--action-surface) no-underline overflow-hidden
        data-hovered:[box-shadow:inset_0_1px_3px_color-mix(in_srgb,var(--action-surface)_6.5%,transparent),0_3px_8px_-2px_color-mix(in_srgb,var(--action-ink)_18%,transparent)]
        data-pressed:[transform:scale(0.98)] motion-reduce:data-pressed:[transform:none]
      `
  ]}
  data-hovered={hovered ? '' : undefined}
  data-pressed={pressed ? '' : undefined}
  {href}
  onpointerenter={(event) => (hovered = event.pointerType !== 'touch')}
  onpointerleave={resetPointer}
  onpointerdown={(event) => {
    if (event.button === 0) pressed = true;
  }}
  onpointerup={() => (pressed = false)}
  onpointercancel={resetPointer}
  onlostpointercapture={() => (pressed = false)}
  onblur={resetPointer}
>
  <span class={[
    `
      relative [font-family:var(--course-marketing-inter,'Loops_Course_Steps_Inter',sans-serif)]
      not-italic text-[15px] font-medium whitespace-nowrap
    `,
    variant === 'inline' ? 'tracking-[-0.02em] leading-[1.5]' : 'tracking-[-0.01em] leading-[20px]'
  ]}>
    {label}
    {#if variant === 'inline'}
      <span class="
        absolute left-0 right-0 bottom-[-3px] h-[1.5px] rounded-[1px] bg-current [transform:scaleX(0)]
        origin-left [transition:transform_280ms_cubic-bezier(0.23,1,0.32,1)]
        group-data-hovered/action:[transform:scaleX(1)] motion-reduce:hidden
      " aria-hidden="true"></span>
    {/if}
  </span>
  {#if variant === 'inline'}
    <svg
      class="
        block flex-none [transform:translateX(0)]
        [transition:transform_260ms_cubic-bezier(0.22,1,0.36,1),background_180ms_cubic-bezier(0.23,1,0.32,1),color_180ms_cubic-bezier(0.23,1,0.32,1)]
        group-data-hovered/action:[transform:translateX(4px)] motion-reduce:[transform:none]
        motion-reduce:transition-none motion-reduce:group-data-hovered/action:[transform:none]
      "
      width="14"
      height="14"
      viewBox="0 0 256 256"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"
        fill="currentColor"
      />
    </svg>
  {/if}
</a>
