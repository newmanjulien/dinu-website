import { slide } from 'svelte/transition';

function springEase(progress: number) {
  if (progress === 0 || progress === 1) return progress;
  // A damped spring (z = 0.8) settled over 400ms.
  const damping = 0.8;
  const frequency = 10;
  const oscillation = Math.sqrt(1 - damping * damping);
  return 1 - Math.exp(-damping * frequency * progress) * (
    Math.cos(frequency * oscillation * progress) +
    (damping / oscillation) * Math.sin(frequency * oscillation * progress)
  );
}

export function springReveal(node: HTMLElement, { reduced = false }: { reduced?: boolean } = {}) {
  const transition = slide(node, {
    duration: reduced ? 0 : 400,
    easing: springEase
  });
  return {
    ...transition,
    css: (progress: number, inverse: number) =>
      `${transition.css?.(progress, inverse) ?? ''}; opacity: ${Math.max(0, Math.min(1, progress))};`
  };
}
