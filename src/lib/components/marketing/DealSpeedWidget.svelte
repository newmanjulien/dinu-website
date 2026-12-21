<script lang="ts">
  import { onMount, type Component } from 'svelte';
  import type { ClassValue } from 'svelte/elements';
  import ChatTextIcon from 'phosphor-svelte/lib/ChatTextIcon';
  import ClockIcon from 'phosphor-svelte/lib/ClockIcon';
  import FileTextIcon from 'phosphor-svelte/lib/FileTextIcon';
  import HandshakeIcon from 'phosphor-svelte/lib/HandshakeIcon';
  import LightningIcon from 'phosphor-svelte/lib/LightningIcon';
  import PenNibIcon from 'phosphor-svelte/lib/PenNibIcon';
  import ShieldCheckIcon from 'phosphor-svelte/lib/ShieldCheckIcon';
  import SlidersIcon from 'phosphor-svelte/lib/SlidersIcon';
  import { createGuidedTour } from '../animation/tour-player.svelte';
  import { observeLayout } from '$lib/utils/layout-observer';
  import {
    DEAL_OUTCOMES,
    DEAL_STEPS,
    EASE_OUT,
    ROW_H,
    TAILS,
    TIMING,
    VIEW_H,
    VISIBLE_FEED_ROWS,
    buildConnectorPaths,
    buildFillPath,
    buildStrokePath,
    createInitialSeries,
    dotOffsetPercent,
    edgeScale,
    flightEase,
    getEvent,
    nextSeriesValue,
    type ActionIconId,
    type DealOutcomeId,
    type DealStep
  } from './deal-speed-model';

  type IconComponent = Component<{ size?: number; class?: ClassValue }>;

  type FlightSpec = {
    la: number;
    lb: number;
    lc: number;
    total: number;
    flight: number;
    p1x: number;
    nameLeft: number;
    nameW: number;
  };

  const ACTION_ICONS: Record<ActionIconId, IconComponent> = {
    doc: FileTextIcon,
    concession: SlidersIcon,
    comment: ChatTextIcon,
    rare: PenNibIcon
  };

  const OUTCOME_ICONS: Record<DealOutcomeId, IconComponent> = {
    'signed-24h': ClockIcon,
    'no-lawyers': HandshakeIcon,
    'no-concessions': ShieldCheckIcon,
    'signed-12h': LightningIcon
  };

  const INITIAL_SERIES = createInitialSeries();
  const INITIAL_STROKE_D = buildStrokePath(INITIAL_SERIES, 0);
  const INITIAL_FILL_D = buildFillPath(INITIAL_STROKE_D, INITIAL_SERIES, 0);
  const INITIAL_DOT_OFFSET = dotOffsetPercent(INITIAL_SERIES, 0).toFixed(3);

  const uid = $props.id();
  const fadeId = `deal-speed-fade-${uid}`;
  const clipId = `deal-speed-clip-${uid}`;

  const playback = createGuidedTour(DEAL_STEPS, {
    getMotionEnd: (step) => step.duration,
    loop: true,
    completedStep: DEAL_STEPS[0]
  });

  let panelEl: HTMLDivElement;
  let chartSvgEl: SVGSVGElement;
  let feedEl: HTMLDivElement;
  let outcomesEl: HTMLDivElement;
  let strokePathEl: SVGPathElement;
  let fillPathEl: SVGPathElement;
  let dotAnchorEl: HTMLSpanElement;
  let dotEl: HTMLSpanElement;
  let dotRingEl: HTMLSpanElement;
  let activeLinkEl: SVGPathElement;
  let outgoingLinkEl: SVGPathElement;
  let signalHeadEl: SVGGElement;
  let liveDetailEl: HTMLElement | undefined;
  const tailPathsA: (SVGPathElement | undefined)[] = [];
  const tailPathsC: (SVGPathElement | undefined)[] = [];
  const outcomeRowEls: (HTMLDivElement | undefined)[] = [];
  const outcomeNameEls: (HTMLSpanElement | undefined)[] = [];
  const outcomeRingEls: (HTMLSpanElement | undefined)[] = [];
  const outcomeIconEls: (HTMLSpanElement | undefined)[] = [];

  let tick = $state(0);
  let litOutcomeIndex = $state<number | null>(DEAL_STEPS[0].outcomeIdx);

  const feedItems = $derived(
    Array.from({ length: VISIBLE_FEED_ROWS + 1 }, (_, i) => ({
      seq: tick - i,
      event: getEvent(tick - i)
    }))
  );

  function animateEl(
    el: Element | null | undefined,
    keyframes: Keyframe[],
    options: KeyframeAnimationOptions
  ) {
    return el?.animate?.(keyframes, options);
  }

  function updateTailSegment(
    el: SVGPathElement | undefined,
    tailStart: number,
    tailEnd: number,
    segStart: number,
    segEnd: number,
    opacity: number
  ) {
    if (!el) return;
    const a = Math.max(tailStart, segStart);
    const b = Math.min(tailEnd, segEnd);
    if (b - a < 0.5) {
      el.style.opacity = '0';
    } else {
      el.style.opacity = String(opacity);
      el.style.strokeDasharray = `${(b - a).toFixed(2)} ${(segEnd - segStart + 1).toFixed(2)}`;
      el.style.strokeDashoffset = `${(segStart - a).toFixed(2)}`;
    }
  }

  function onFeedRowMount(node: HTMLDivElement) {
    if (tick === 0) return;
    const detail = node.lastElementChild as HTMLElement | null;
    if (detail) liveDetailEl = detail;
    if (playback.reducedMotion) return;

    animateEl(
      node,
      [
        { opacity: 0, translate: '0 -8px' },
        { opacity: 1, translate: 'none' }
      ],
      { duration: 420, easing: EASE_OUT }
    );
    animateEl(
      detail,
      [
        { opacity: 0, translate: '6px 0' },
        { opacity: 1, translate: 'none' }
      ],
      { duration: 300, delay: 280, easing: EASE_OUT, fill: 'backwards' }
    );
  }

  onMount(() => {
    let currentStep: DealStep = DEAL_STEPS[0];
    let series = INITIAL_SERIES.slice();
    let pendingCurve: { from: number; to: number } | null = null;
    let flightSpec: FlightSpec | null = null;
    let landMs = TIMING.launchMs + TIMING.flightMaxMs;
    let entrancePlayed = false;
    let wasReduced = false;
    let launched = false;
    let hit = false;
    let landed = false;

    function hideSignal() {
      for (const el of tailPathsA) if (el) el.style.opacity = '0';
      for (const el of tailPathsC) if (el) el.style.opacity = '0';
      signalHeadEl.style.opacity = '0';
    }

    function resetNameSheens() {
      for (const el of outcomeNameEls) if (el) el.style.backgroundPosition = '100% 0';
    }

    function drawCurve(shift: number) {
      const strokeD = buildStrokePath(series, shift);
      strokePathEl.setAttribute('d', strokeD);
      fillPathEl.setAttribute('d', buildFillPath(strokeD, series, shift));
      dotAnchorEl.style.transform = `translateY(${dotOffsetPercent(series, shift).toFixed(3)}%)`;
    }

    function measureGeometry(outcomeIdx: number) {
      const nameEl = outcomeNameEls[outcomeIdx];
      if (!nameEl) return;

      const feedRowHeight = feedEl.firstElementChild?.clientHeight || ROW_H;
      const outcomeRowHeight = outcomeRowEls[0]?.clientHeight || ROW_H;
      const geom = buildConnectorPaths({
        panel: panelEl.getBoundingClientRect(),
        feed: feedEl.getBoundingClientRect(),
        feedRowHeight,
        outcomes: outcomesEl.getBoundingClientRect(),
        outcomeRowHeight,
        outcomeIdx,
        dot: dotEl.getBoundingClientRect(),
        name: nameEl.getBoundingClientRect()
      });

      if (!geom) {
        flightSpec = null;
        landMs = TIMING.launchMs + TIMING.flightMaxMs;
        activeLinkEl.setAttribute('d', '');
        outgoingLinkEl.setAttribute('d', '');
        hideSignal();
        return;
      }

      activeLinkEl.setAttribute('d', geom.pathA);
      for (const el of tailPathsA) el?.setAttribute('d', geom.pathA);
      for (const el of tailPathsC) el?.setAttribute('d', geom.pathC);

      const la = tailPathsA[0]?.getTotalLength() ?? 0;
      const lc = tailPathsC[0]?.getTotalLength() ?? 0;
      const total = la + geom.lb + lc;
      const flight = Math.min(
        TIMING.flightMaxMs,
        Math.max(TIMING.flightMinMs, total / TIMING.speedPxPerMs)
      );

      flightSpec = {
        la,
        lb: geom.lb,
        lc,
        total,
        flight,
        p1x: geom.p1x,
        nameLeft: geom.nameLeft,
        nameW: geom.nameW
      };
      landMs = TIMING.launchMs + flight;
    }

    const entranceAnims: Animation[] = [];
    function queueEntrance(
      el: Element | null | undefined,
      keyframes: Keyframe[],
      options: KeyframeAnimationOptions
    ) {
      const anim = animateEl(el, keyframes, { ...options, fill: 'backwards' });
      if (anim) {
        anim.pause();
        entranceAnims.push(anim);
      }
    }

    function prepareEntrance() {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        entrancePlayed = true;
        return;
      }
      queueEntrance(
        chartSvgEl,
        [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }],
        { duration: 900, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' }
      );
      queueEntrance(
        dotEl,
        [
          { opacity: 0, scale: 0.4 },
          { opacity: 1, scale: 1 }
        ],
        { duration: 320, delay: 760, easing: EASE_OUT }
      );
      queueEntrance(activeLinkEl, [{ opacity: 0 }, { opacity: 0.38 }], {
        duration: 420,
        delay: 900,
        easing: EASE_OUT
      });
      Array.from(feedEl.children)
        .slice(0, VISIBLE_FEED_ROWS)
        .forEach((row, i) => {
          queueEntrance(
            row,
            [
              { opacity: 0, translate: '0 -8px' },
              { opacity: 1, translate: 'none' }
            ],
            { duration: 420, delay: i * 40, easing: EASE_OUT }
          );
        });
      outcomeRowEls.forEach((row, i) => {
        queueEntrance(
          row,
          [
            { opacity: 0, translate: '0 -8px' },
            { opacity: 1, translate: 'none' }
          ],
          { duration: 420, delay: 120 + i * 40, easing: EASE_OUT }
        );
      });
    }

    function apply(step: DealStep, elapsed: number, reduced: boolean) {
      if (reduced) {
        wasReduced = true;
        entrancePlayed = true;
        entranceAnims.length = 0;
        panelEl.getAnimations?.({ subtree: true }).forEach((a) => a.cancel());
        if (pendingCurve) {
          series[series.length - 1] = pendingCurve.to;
          pendingCurve = null;
        }
        drawCurve(0);
        hideSignal();
        resetNameSheens();
        activeLinkEl.style.opacity = '';
        activeLinkEl.style.strokeDasharray = '';
        litOutcomeIndex = currentStep.outcomeIdx;
        return;
      }

      if (wasReduced) {
        wasReduced = false;
        measureGeometry(currentStep.outcomeIdx);
      }

      if (!entrancePlayed && elapsed > 0) {
        entrancePlayed = true;
        for (const anim of entranceAnims) anim.play();
        entranceAnims.length = 0;
      }

      if (currentStep !== step) {
        const prevD = activeLinkEl.getAttribute('d');
        currentStep = step;
        tick += 1;
        launched = false;
        hit = false;
        landed = false;
        resetNameSheens();

        if (pendingCurve) series[series.length - 1] = pendingCurve.to;
        const target = nextSeriesValue(series, step.event.curveDelta, tick);
        series = [...series.slice(1), series[series.length - 1]];
        pendingCurve = { from: series[series.length - 1], to: target };
        litOutcomeIndex = null;

        if (prevD) {
          outgoingLinkEl.setAttribute('d', prevD);
          outgoingLinkEl.getAnimations?.().forEach((a) => a.cancel());
          animateEl(outgoingLinkEl, [{ opacity: 0.38 }, { opacity: 0 }], {
            duration: 280,
            easing: EASE_OUT
          });
        }

        measureGeometry(step.outcomeIdx);
        activeLinkEl.style.opacity = '0';
        activeLinkEl.style.strokeDasharray = '';
        hideSignal();
      }

      if (pendingCurve && elapsed >= landMs) {
        const progress = Math.min(1, (elapsed - landMs) / TIMING.curveEaseMs);
        const eased = 1 - (1 - progress) ** 3;
        series[series.length - 1] =
          pendingCurve.from + (pendingCurve.to - pendingCurve.from) * eased;
        if (progress >= 1) pendingCurve = null;
      }

      drawCurve(Math.min(1, elapsed / step.duration));
      if (tick === 0) return;

      const outcomeIdx = step.outcomeIdx;
      const spec = flightSpec;
      const sinceLaunch = elapsed - TIMING.launchMs;
      let dist = 0;

      if (spec) {
        dist = spec.total * flightEase(sinceLaunch / spec.flight);
        const segCStart = spec.la + spec.lb;
        const shrink =
          sinceLaunch > spec.flight
            ? Math.min(1, (sinceLaunch - spec.flight) / TIMING.tailShrinkMs)
            : 0;

        for (let i = 0; i < TAILS.length; i++) {
          const tailLen = sinceLaunch < 0 ? 0 : TAILS[i].length * (1 - shrink);
          updateTailSegment(tailPathsA[i], dist - tailLen, dist, 0, spec.la, TAILS[i].opacity);
          updateTailSegment(
            tailPathsC[i],
            dist - tailLen,
            dist,
            segCStart,
            spec.total,
            TAILS[i].opacity
          );
        }

        if (sinceLaunch < 0) {
          activeLinkEl.style.opacity = '0';
        } else {
          activeLinkEl.style.opacity = '';
          activeLinkEl.style.strokeDasharray =
            dist < spec.la ? `${dist.toFixed(2)} ${(spec.la + 1).toFixed(2)}` : '';
        }

        let pt: DOMPoint | undefined;
        let scale = 1;
        if (sinceLaunch >= 0 && sinceLaunch <= spec.flight + TIMING.headFadeMs) {
          if (dist < spec.la) {
            pt = tailPathsA[0]?.getPointAtLength(dist);
            scale = edgeScale(spec.la - dist);
          } else if (dist >= segCStart) {
            pt = tailPathsC[0]?.getPointAtLength(Math.min(dist - segCStart, spec.lc));
            const landFade =
              sinceLaunch > spec.flight
                ? Math.max(0, 1 - (sinceLaunch - spec.flight) / TIMING.headFadeMs)
                : 1;
            scale = edgeScale(dist - segCStart) * landFade;
          }
        }
        if (pt && scale > 0.01) {
          signalHeadEl.style.opacity = '1';
          signalHeadEl.setAttribute(
            'transform',
            `translate(${pt.x.toFixed(2)} ${pt.y.toFixed(2)}) scale(${scale.toFixed(3)})`
          );
        } else {
          signalHeadEl.style.opacity = '0';
        }

        const nameEl = outcomeNameEls[outcomeIdx];
        if (nameEl && sinceLaunch >= 0 && dist >= spec.la) {
          const beamX = spec.p1x + (dist - spec.la);
          const w = Math.max(1, spec.nameW);
          const pos = Math.min(1, Math.max(0, (1.5 * w - (beamX - spec.nameLeft)) / (2 * w)));
          nameEl.style.backgroundPosition = `${(pos * 100).toFixed(2)}% 0`;
        }

        if (sinceLaunch >= 0 && !launched) {
          launched = true;
          animateEl(
            liveDetailEl,
            [
              { color: 'var(--color-ink)' },
              { color: 'var(--color-brand)', offset: 0.3 },
              { color: 'var(--color-ink)' }
            ],
            { duration: 560, easing: 'ease' }
          );
        }
      }

      const shouldHit = spec ? sinceLaunch >= 0 && dist >= spec.la : elapsed >= TIMING.stackedHitMs;
      if (!hit && shouldHit) {
        hit = true;
        litOutcomeIndex = outcomeIdx;
        animateEl(
          outcomeRingEls[outcomeIdx],
          [
            { opacity: 0.55, transform: 'scale(0.55)' },
            { opacity: 0, transform: 'scale(1.65)' }
          ],
          { duration: 640, easing: EASE_OUT }
        );
        animateEl(
          outcomeIconEls[outcomeIdx],
          [
            { transform: 'scale(1)' },
            { transform: 'scale(1.22)', offset: 0.35 },
            { transform: 'scale(1)' }
          ],
          { duration: 460, easing: EASE_OUT }
        );
      }

      if (!landed && elapsed >= landMs) {
        landed = true;
        animateEl(
          dotEl,
          [
            { transform: 'scale(1)' },
            { transform: 'scale(1.55)', offset: 0.3 },
            { transform: 'scale(1)' }
          ],
          { duration: 640, easing: EASE_OUT }
        );
        animateEl(
          dotRingEl,
          [
            { opacity: 0.5, transform: 'scale(0.8)' },
            { opacity: 0, transform: 'scale(2.8)' }
          ],
          { duration: 720, easing: EASE_OUT }
        );
      }
    }

    playback.setReady(false);
    const layout = observeLayout(
      [panelEl],
      () => {
        measureGeometry(currentStep.outcomeIdx);
        playback.setReady(true);
      },
      () => apply(playback.step, playback.elapsed, playback.reducedMotion)
    );
    prepareEntrance();
    const unsubscribe = playback.onFrame(apply);
    const stop = playback.start(panelEl);

    return () => {
      unsubscribe();
      layout.destroy();
      stop();
      panelEl.getAnimations?.({ subtree: true }).forEach((a) => a.cancel());
    };
  });
</script>

<div
  bind:this={panelEl}
  role="img"
  aria-label="Deal speed trend climbing as negotiation actions like explaining pricing, answering comments within an hour, and applying pre-approved or rare concessions feed into outcomes such as signing in 12 hours without lawyers or concessions."
  class="@container/deal relative w-full overflow-hidden rounded-base border border-line bg-surface font-body text-ink shadow-feature select-none"
>
  <div aria-hidden="true" inert>
    <svg class="absolute inset-0 h-full w-full overflow-visible">
      <path
        bind:this={outgoingLinkEl}
        class="fill-none stroke-brand [stroke-linecap:round] [stroke-width:1.25] opacity-0"
      />
      <path
        bind:this={activeLinkEl}
        class="fill-none stroke-brand [stroke-linecap:round] [stroke-width:1.25] opacity-[0.38]"
      />
      {#each TAILS as tail, idx (idx)}
        <path
          bind:this={tailPathsA[idx]}
          class="fill-none stroke-brand [stroke-linecap:round] opacity-0"
          stroke-width={tail.width}
        />
      {/each}
      {#each TAILS as tail, idx (idx)}
        <path
          bind:this={tailPathsC[idx]}
          class="fill-none stroke-brand [stroke-linecap:round] opacity-0"
          stroke-width={tail.width}
        />
      {/each}
      <g bind:this={signalHeadEl} class="opacity-0">
        <circle class="fill-brand opacity-[0.18]" r="7" />
        <circle class="fill-brand" r="3.25" />
      </g>
    </svg>

    <div
      class="relative h-[136px] px-6 pt-[22px] @max-[559px]/deal:h-[104px] @max-[559px]/deal:px-4 @max-[559px]/deal:pt-[18px]"
    >
      <span
        class="relative z-[1] font-heading text-[clamp(30px,5cqi,44px)] leading-[1.02] font-normal tracking-[-0.015em]"
      >
        Speed
      </span>

      <div
        class="absolute top-[6px] right-6 bottom-[14px] left-6 @max-[559px]/deal:right-4 @max-[559px]/deal:left-4"
      >
        <svg
          bind:this={chartSvgEl}
          class="absolute inset-0 block h-full w-full overflow-visible"
          viewBox="0 0 100 {VIEW_H}"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id={fadeId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="var(--color-brand)" stop-opacity="0.16" />
              <stop offset="1" stop-color="var(--color-brand)" stop-opacity="0" />
            </linearGradient>
            <clipPath id={clipId}>
              <rect x="0" y="-20" width="100" height={VIEW_H + 40} />
            </clipPath>
          </defs>
          <g clip-path="url(#{clipId})">
            <path bind:this={fillPathEl} d={INITIAL_FILL_D} fill="url(#{fadeId})" />
            <path
              bind:this={strokePathEl}
              d={INITIAL_STROKE_D}
              fill="none"
              stroke="var(--color-brand)"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              vector-effect="non-scaling-stroke"
            />
          </g>
        </svg>

        <span
          bind:this={dotAnchorEl}
          class="absolute inset-y-0 left-full w-0"
          style="transform: translateY({INITIAL_DOT_OFFSET}%)"
        >
          <span
            bind:this={dotRingEl}
            class="absolute top-0 left-0 -mt-[4.5px] -ml-[4.5px] box-border size-[9px] rounded-full border-[1.5px] border-brand opacity-0"
          ></span>
          <span
            bind:this={dotEl}
            class="absolute top-0 left-0 -mt-[4.5px] -ml-[4.5px] box-border size-[9px] rounded-full bg-brand"
          ></span>
        </span>
      </div>
    </div>

    <div
      class="grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-x-20 px-6 pt-5 pb-[22px] @max-[559px]/deal:grid-cols-1 @max-[559px]/deal:gap-7 @max-[559px]/deal:px-4 @max-[559px]/deal:pt-3 @max-[559px]/deal:pb-3"
    >
      <div>
        <div class="flex items-baseline justify-between gap-3 pb-1 text-[14px] font-medium">
          Negotiation
        </div>
        <div
          bind:this={feedEl}
          class="relative overflow-hidden"
          style:height="{ROW_H * VISIBLE_FEED_ROWS}px"
        >
          {#each feedItems as item, idx (item.seq)}
            {@const Icon = ACTION_ICONS[item.event.icon]}
            <div
              {@attach onFeedRowMount}
              class="absolute inset-x-0 top-0 grid h-[38px] grid-cols-[16px_minmax(0,1fr)_auto] items-center gap-x-3 text-[13.5px] transition-[transform,opacity] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-[opacity] motion-reduce:duration-300 motion-reduce:ease-in-out"
              style:transform="translateY({idx * ROW_H}px)"
              style:opacity={idx < VISIBLE_FEED_ROWS ? 1 : 0}
              style:transition-delay="{idx * 45}ms"
            >
              <Icon size={16} class="block text-ink-muted" />
              <span class="min-w-0 truncate font-medium">{item.event.action}</span>
              <span
                class={[
                  'whitespace-nowrap text-[12.5px] transition-colors duration-300 ease-in-out',
                  idx === 0 ? 'text-ink' : 'text-ink-muted'
                ]}
              >
                {item.event.detail}
              </span>
            </div>
          {/each}
        </div>
      </div>

      <div>
        <div class="flex items-baseline justify-between gap-3 pb-1 text-[14px] font-medium">
          Outcome
        </div>
        <div bind:this={outcomesEl}>
          {#each DEAL_OUTCOMES as outcome, idx (outcome.id)}
            {@const Icon = OUTCOME_ICONS[outcome.id]}
            <div
              bind:this={outcomeRowEls[idx]}
              class="grid h-[38px] grid-cols-[16px_minmax(0,1fr)_auto] items-center gap-x-3 text-[13.5px]"
            >
              <span class="relative block size-4">
                <span bind:this={outcomeIconEls[idx]} class="block">
                  <Icon
                    size={16}
                    class={[
                      'block transition-colors duration-[240ms] ease-in-out',
                      litOutcomeIndex === idx ? 'text-brand' : 'text-ink-muted'
                    ]}
                  />
                </span>
                <span
                  bind:this={outcomeRingEls[idx]}
                  class="absolute -inset-[6px] rounded-full border-[1.5px] border-brand opacity-0"
                ></span>
              </span>
              <span
                bind:this={outcomeNameEls[idx]}
                class="max-w-full justify-self-start truncate bg-[linear-gradient(90deg,var(--color-ink)_0%,var(--color-ink)_42%,var(--color-brand)_50%,var(--color-ink)_58%,var(--color-ink)_100%)] bg-[length:300%_100%] bg-[position:100%_0] bg-no-repeat bg-clip-text font-medium text-transparent"
              >
                {outcome.label}
              </span>
            </div>
          {/each}
        </div>
      </div>
    </div>
  </div>
</div>
