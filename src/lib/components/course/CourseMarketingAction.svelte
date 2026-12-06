<script lang="ts">
  type Props = {
    href: string;
    label: string;
    variant?: 'solid' | 'inline';
  };

  let { href, label, variant = 'solid' }: Props = $props();

  const baseClass = `
    group/action relative inline-flex box-border items-center border-none rounded-[999px]
    underline-offset-[3px] cursor-pointer select-none
    [transition:background_180ms_cubic-bezier(0.23,1,0.32,1),border-color_180ms_cubic-bezier(0.23,1,0.32,1),color_180ms_cubic-bezier(0.23,1,0.32,1),box-shadow_220ms_cubic-bezier(0.23,1,0.32,1),transform_220ms_cubic-bezier(0.34,1.56,0.64,1)]
    [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-[#21201c]
    dark:focus-visible:outline-[#eeeeec] focus-visible:outline-offset-[3px]
    motion-reduce:[transform:none] motion-reduce:transition-none
  `;
</script>

{#if variant === 'inline'}
  <a
    {href}
    class={[
      baseClass,
      'self-center justify-start gap-[8px] w-fit p-0 bg-transparent text-[#21201c] dark:text-[#eeeeec] underline overflow-visible'
    ]}
  >
    <span class="relative font-inter text-[15px] font-medium leading-[1.5] tracking-[-0.02em] whitespace-nowrap">
      {label}
      <span
        class="
          absolute left-0 right-0 bottom-[-3px] h-[1.5px] rounded-[1px] bg-current [transform:scaleX(0)]
          origin-left [transition:transform_280ms_cubic-bezier(0.23,1,0.32,1)]
          group-hover/action:[transform:scaleX(1)] motion-reduce:hidden
        "
        aria-hidden="true"
      ></span>
    </span>
    <svg
      class="
        block flex-none [transition:transform_260ms_cubic-bezier(0.22,1,0.36,1)]
        group-hover/action:[transform:translateX(4px)] motion-reduce:transition-none
        motion-reduce:group-hover/action:[transform:none]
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
  </a>
{:else}
  <a
    {href}
    class={[
      baseClass,
      `
        justify-center w-full min-h-[52px] py-[14px] px-[18px] bg-[#21201c] dark:bg-[#eeeeec]
        [box-shadow:inset_0_1px_2px_color-mix(in_srgb,#fdfdfc_4%,transparent),0_2px_5px_color-mix(in_srgb,#21201c_12%,transparent)]
        dark:[box-shadow:inset_0_1px_2px_color-mix(in_srgb,#111110_4%,transparent),0_2px_5px_color-mix(in_srgb,#eeeeec_12%,transparent)]
        text-[#fdfdfc] dark:text-[#111110] no-underline overflow-hidden
        hover:[box-shadow:inset_0_1px_3px_color-mix(in_srgb,#fdfdfc_6.5%,transparent),0_3px_8px_-2px_color-mix(in_srgb,#21201c_18%,transparent)]
        dark:hover:[box-shadow:inset_0_1px_3px_color-mix(in_srgb,#111110_6.5%,transparent),0_3px_8px_-2px_color-mix(in_srgb,#eeeeec_18%,transparent)]
        active:[transform:scale(0.98)] motion-reduce:active:[transform:none]
      `
    ]}
  >
    <span class="relative font-inter text-[15px] font-medium leading-[20px] tracking-[-0.01em] whitespace-nowrap">
      {label}
    </span>
  </a>
{/if}
