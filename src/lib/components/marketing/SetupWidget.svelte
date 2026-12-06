<script lang="ts">
  import type { Component } from 'svelte';
  import type { ClassValue } from 'svelte/elements';
  import FileTextIcon from 'phosphor-svelte/lib/FileTextIcon';
  import GearSixIcon from 'phosphor-svelte/lib/GearSixIcon';
  import LightbulbIcon from 'phosphor-svelte/lib/LightbulbIcon';
  import UsersIcon from 'phosphor-svelte/lib/UsersIcon';

  type IconComponent = Component<{ size?: number; weight?: 'fill' | 'regular'; class?: ClassValue }>;

  type SetupCard = {
    id: string;
    title: string;
    subtitle: string;
    note: string;
    icon: IconComponent;
  };

  const ARROW_CLASS =
    'shrink-0 overflow-visible fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.6]';

  const CARDS: readonly SetupCard[] = [
    {
      id: 'contract',
      title: 'Contract',
      subtitle: 'Set up for you',
      note: 'we do all the work',
      icon: FileTextIcon
    },
    {
      id: 'best-practices',
      title: 'Best practices',
      subtitle: 'From the best startups',
      note: 'know what works',
      icon: LightbulbIcon
    },
    {
      id: 'system',
      title: 'Your system',
      subtitle: 'From past negotiations',
      note: 'we build your system',
      icon: GearSixIcon
    },
    {
      id: 'reps',
      title: 'Reps',
      subtitle: 'Easily onboarded',
      note: 'we help onboard reps',
      icon: UsersIcon
    }
  ];
</script>

<div
  class="@container/setup w-full rounded-base border border-line bg-canvas bg-[radial-gradient(circle,var(--color-line)_1px,transparent_1.2px)] bg-size-[16px_16px] px-5 pt-9 pb-[38px] font-body text-ink shadow-feature @max-[600px]/setup:px-4 @max-[600px]/setup:pt-7 @max-[600px]/setup:pb-[30px]"
>
  <div
    class="grid w-full grid-cols-2 gap-x-[22px] gap-y-[18px] @max-[839px]/setup:grid-cols-1 @max-[839px]/setup:gap-y-[14px] @max-[600px]/setup:gap-y-3"
  >
    {#each CARDS as card, idx (card.id)}
      {@const Icon = card.icon}
      {@const isLeft = idx % 2 === 0}
      <div
        class={[
          'flex min-w-0 items-center gap-2',
          isLeft && 'flex-row-reverse',
          '@max-[839px]/setup:grid @max-[839px]/setup:grid-cols-[1fr_auto_1fr]',
          '@max-[600px]/setup:flex @max-[600px]/setup:flex-col @max-[600px]/setup:gap-0'
        ]}
      >
        <div
          class="flex w-[204px] shrink-0 items-start gap-[10px] rounded-[10px] border border-line bg-surface px-3 py-[9px] shadow-[0_1px_2px_rgba(32,33,36,0.04)] @max-[839px]/setup:col-start-2 @max-[600px]/setup:w-full @max-[600px]/setup:max-w-[236px]"
        >
          <Icon size={16} weight="fill" class="mt-px shrink-0 text-ink-muted" />
          <div class="min-w-0">
            <div class="text-[13px] leading-[18px] font-semibold">{card.title}</div>
            <div class="mt-px text-[12px] leading-[16px] text-ink-muted">{card.subtitle}</div>
          </div>
        </div>

        <span
          class={[
            'flex min-w-0 -translate-y-1 items-center gap-1 font-hand text-[18px] leading-[22px] text-brand',
            isLeft
              ? 'flex-row-reverse text-right @max-[839px]/setup:col-start-1 @max-[839px]/setup:row-start-1 @max-[839px]/setup:justify-self-end'
              : '@max-[839px]/setup:col-start-3 @max-[839px]/setup:justify-self-start',
            '@max-[600px]/setup:mt-2 @max-[600px]/setup:translate-y-0 @max-[600px]/setup:flex-row @max-[600px]/setup:items-start @max-[600px]/setup:gap-0.5 @max-[600px]/setup:text-left @max-[600px]/setup:text-[17px]'
          ]}
        >
          <svg
            viewBox="0 0 34 22"
            aria-hidden="true"
            class={[ARROW_CLASS, 'h-[22px] w-[34px] @max-[600px]/setup:hidden', isLeft && '-scale-x-100']}
          >
            <path d="M32 13C24 18 12 17 4 9" />
            <path d="M5.8 15.4L4 9l6.6 1.2" />
          </svg>
          <svg
            viewBox="0 0 18 24"
            aria-hidden="true"
            class={[ARROW_CLASS, '-mt-[14px] hidden h-6 w-[18px] @max-[600px]/setup:block']}
          >
            <path d="M12 22C13 15 11 9 7 3" />
            <path d="M7.9 8.6L7 3l5.3 2.4" />
          </svg>
          <span class="inline-block -rotate-3">{card.note}</span>
        </span>
      </div>
    {/each}
  </div>
</div>
