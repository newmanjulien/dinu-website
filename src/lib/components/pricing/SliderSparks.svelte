<script lang="ts">
  import { untrack } from 'svelte';
  import { MediaQuery } from 'svelte/reactivity';

  let { power }: { power: number } = $props();
  let canvas = $state<HTMLCanvasElement>();
  const reducedMotion = new MediaQuery('(prefers-reduced-motion: reduce)');
  let syncPower = $state<(nextPower: number) => void>();

  $effect(() => {
    syncPower?.(power);
  });

  $effect(() => {
    const element = canvas;
    const reduced = reducedMotion.current;
    if (!element) return;
    const context = element.getContext('2d');
    if (!context) return;

    const canvasEl: HTMLCanvasElement = element;
    const ctx: CanvasRenderingContext2D = context;

    let dpr = 0;
    let width = 0;
    let height = 0;
    let currentPower = untrack(() => power);
    const particles = Array.from({ length: 36 }, () => ({
      x: Math.random(),
      y: 0.2 + Math.random() * 0.6,
      speed: 0.05 + Math.random() * 0.1,
      size: 0.6 + Math.random() * 0.8,
      phase: Math.random() * Math.PI * 2
    }));
    let frame = 0;
    let previousTimestamp = performance.now();

    function paint(timestamp: number, delta: number, powerValue: number) {
      const head = 12 + (width - 24) * powerValue;

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#fff';
      particles.forEach((particle) => {
        if (!reduced) particle.x += particle.speed * (0.4 + powerValue) * delta;
        if (particle.x > 1) {
          particle.x--;
          particle.y = 0.2 + Math.random() * 0.6;
        }

        const x = particle.x * width;
        const edgeFade = Math.min(1, x / 30, Math.max(0, (head - x) / 40));
        ctx.globalAlpha =
          edgeFade * (0.6 + 0.4 * Math.sin(timestamp / 330 + particle.phase)) * 0.85;
        ctx.beginPath();
        ctx.arc(x, particle.y * height, particle.size, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function startOrStop() {
      cancelAnimationFrame(frame);
      frame = 0;
      if (width <= 0 || height <= 0) return;
      if (currentPower <= 0) {
        ctx.clearRect(0, 0, width, height);
        return;
      }
      previousTimestamp = performance.now();
      if (reduced) paint(previousTimestamp, 0, currentPower);
      else frame = requestAnimationFrame(draw);
    }

    function resize() {
      const bounds = canvasEl.getBoundingClientRect();
      const nextDpr = window.devicePixelRatio || 1;
      if (width === bounds.width && height === bounds.height && dpr === nextDpr) return;

      width = bounds.width;
      height = bounds.height;
      dpr = nextDpr;
      canvasEl.width = Math.round(width * dpr);
      canvasEl.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      startOrStop();
    }

    function draw(timestamp: number) {
      frame = 0;
      if (width <= 0 || height <= 0 || currentPower <= 0) return;
      const delta = Math.min(0.05, (timestamp - previousTimestamp) / 1000);
      previousTimestamp = timestamp;
      paint(timestamp, delta, currentPower);
      if (!reduced) frame = requestAnimationFrame(draw);
    }

    syncPower = (nextPower) => {
      const wasActive = currentPower > 0;
      currentPower = nextPower;
      if (width <= 0 || height <= 0) return;
      if (currentPower <= 0) {
        cancelAnimationFrame(frame);
        frame = 0;
        ctx.clearRect(0, 0, width, height);
      } else if (reduced) {
        paint(previousTimestamp, 0, currentPower);
      } else if (!wasActive && !frame) {
        previousTimestamp = performance.now();
        frame = requestAnimationFrame(draw);
      }
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvasEl);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      syncPower = undefined;
    };
  });
</script>

<canvas bind:this={canvas} class="absolute inset-0 h-full w-full" aria-hidden="true"></canvas>
