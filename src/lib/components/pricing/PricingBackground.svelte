<script lang="ts">
  import { MediaQuery } from 'svelte/reactivity';
  import type { PricingTier } from './pricing-model';

  let { active, pattern }: { active: boolean; pattern: PricingTier } = $props();
  let canvas = $state<HTMLCanvasElement>();
  const reducedMotion = new MediaQuery('(prefers-reduced-motion: reduce)');

  const INK_RGB = [32, 33, 36] as const;
  const BAYER_4X4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const BACKING_SCALE = 3;
  const SPHERE_LEVELS = [0.95, 0.62, 0.36, 0.14];
  type Pattern = (x: number, y: number, time: number, width: number, height: number) => number;

  const patterns: Record<PricingTier, Pattern> = {
    free: (x, y, time, width, height) =>
      0.4 *
      Math.exp(
        -Math.hypot(x - width * 0.95, y - height * 0.98) /
          (width * 0.42 * (1 + 0.06 * Math.sin(time * 0.8)))
      ),
    growth: (x, y, time, width, height) => {
      const distance = Math.hypot(x - width * 0.95, y - height * 0.98);
      return (
        Math.min(1, Math.max(0, 1.05 - distance / (width * 1.3))) *
        0.85 *
        (Math.sin(distance * 0.17 - time * 1.4) > 0.35 ? 1 : 0.12)
      );
    },
    custom: (x, y, time, width, height) => {
      const radius = width * 0.75;
      const u = (x - width * 0.78) / radius;
      const v = (y - height * 0.93) / radius;
      const depthSquared = 1 - u * u - v * v;
      if (depthSquared < 0) return 0;

      const lightX = -0.7 + 0.2 * Math.cos(time * 0.25);
      const lightY = -0.55 + 0.15 * Math.sin(time * 0.25);
      const intensity = Math.max(
        0,
        (u * lightX + v * lightY + Math.sqrt(depthSquared) * 0.3) /
          Math.hypot(lightX, lightY, 0.3)
      );
      return SPHERE_LEVELS[Math.min(3, Math.floor(intensity * 4))];
    }
  };

  $effect(() => {
    const element = canvas;
    const renderPattern = patterns[pattern];
    const reduced = reducedMotion.current;
    if (!element || !active) return;
    const context = element.getContext('2d');
    if (!context) return;

    const canvasEl: HTMLCanvasElement = element;
    const ctx: CanvasRenderingContext2D = context;

    const [red, green, blue] = INK_RGB;
    let width = 0;
    let height = 0;
    let pixels = ctx.createImageData(1, 1);
    let frame = 0;
    let previousTimestamp = -Infinity;
    let revealStartedAt = -1;

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
    }

    function start() {
      stop();
      if (width <= 0 || height <= 0) return;
      if (reduced) paint(performance.now());
      else frame = requestAnimationFrame(draw);
    }

    function resize() {
      const bounds = canvasEl.getBoundingClientRect();
      if (bounds.width <= 0 || bounds.height <= 0) {
        width = 0;
        height = 0;
        stop();
        return;
      }

      const nextWidth = Math.max(1, Math.round(bounds.width / BACKING_SCALE));
      const nextHeight = Math.max(1, Math.round(bounds.height / BACKING_SCALE));
      if (
        width === nextWidth &&
        height === nextHeight &&
        canvasEl.width === nextWidth &&
        canvasEl.height === nextHeight
      ) {
        return;
      }

      width = nextWidth;
      height = nextHeight;
      canvasEl.width = width;
      canvasEl.height = height;
      pixels = ctx.createImageData(width, height);
      start();
    }

    function paint(timestamp: number) {
      if (revealStartedAt < 0) revealStartedAt = timestamp;
      const reveal = reduced ? 1 : Math.min(1, (timestamp - revealStartedAt) / 700);
      const time = reduced ? 1.2 : timestamp / 1000;
      const { width: pixelWidth, height: pixelHeight, data } = pixels;

      for (let y = 0; y < pixelHeight; y++) {
        for (let x = 0; x < pixelWidth; x++) {
          const visible =
            reveal * renderPattern(x, y, time, pixelWidth, pixelHeight) >
            (BAYER_4X4[(y % 4) * 4 + (x % 4)] + 0.5) / 16;
          const offset = (y * pixelWidth + x) * 4;
          data[offset] = red;
          data[offset + 1] = green;
          data[offset + 2] = blue;
          data[offset + 3] = visible ? 255 : 0;
        }
      }

      ctx.putImageData(pixels, 0, 0);
    }

    function draw(timestamp: number) {
      frame = 0;
      if (width <= 0 || height <= 0) return;
      if (!reduced && timestamp - previousTimestamp < 33) {
        frame = requestAnimationFrame(draw);
        return;
      }

      previousTimestamp = timestamp;
      paint(timestamp);
      if (!reduced) frame = requestAnimationFrame(draw);
    }

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(element);

    return () => {
      stop();
      observer.disconnect();
    };
  });
</script>

<canvas
  bind:this={canvas}
  class="
    pointer-events-none absolute inset-x-11 inset-y-7 h-[calc(100%_-_56px)] w-[calc(100%_-_88px)]
    opacity-10 [image-rendering:pixelated]
    [mask-image:linear-gradient(155deg,transparent_30%,#000_78%),linear-gradient(to_left,transparent,#000_64px),linear-gradient(to_top,transparent,#000_72px)]
    [mask-composite:intersect]
  "
  aria-hidden="true"
></canvas>
