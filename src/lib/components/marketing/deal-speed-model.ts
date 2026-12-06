export type DealOutcomeId = 'signed-24h' | 'no-lawyers' | 'no-concessions' | 'signed-12h';
export type ActionIconId = 'doc' | 'concession' | 'comment' | 'rare';

export type DealOutcome = {
  id: DealOutcomeId;
  label: string;
};

export type NegotiationEvent = {
  action: string;
  detail: string;
  icon: ActionIconId;
  outcomeId: DealOutcomeId;
  curveDelta: number;
};

export type DealStep = {
  index: number;
  event: NegotiationEvent;
  outcomeIdx: number;
  duration: number;
};

export const VIEW_H = 27;
export const ROW_H = 38;
export const VISIBLE_FEED_ROWS = 4;
export const EASE_OUT = 'cubic-bezier(0.22, 1, 0.36, 1)';

export const TIMING = {
  cycleMs: 2250,
  launchMs: 560,
  flightMinMs: 900,
  flightMaxMs: 1320,
  speedPxPerMs: 0.7,
  tailShrinkMs: 260,
  headFadeMs: 140,
  curveEaseMs: 420,
  stackedHitMs: 1000
} as const;

export const TAILS = [
  { length: 24, width: 2, opacity: 0.95 },
  { length: 70, width: 1.75, opacity: 0.4 },
  { length: 150, width: 1.5, opacity: 0.15 }
] as const;

const BASE_Y: readonly number[] = [
  24.2, 23.6, 23.9, 22.8, 22.4, 22.9, 21.6, 21.2, 21.4, 20.1,
  19.4, 19.7, 18.3, 17.1, 16.4, 15.2, 14.6, 13.1, 12.4, 11.9,
  11.2, 11.4, 10.3, 9.6, 9.8, 8.4, 7.6, 6.9, 5.8, 5.1
];

const STEP_X = 100 / (BASE_Y.length - 1);
const NEUTRAL = 5.6;
const ACCEL_FRAC = 0.16;
const DECEL_FRAC = 0.26;
const EDGE_TAPER_PX = 14;
const JITTER_PRIME = 7919;

export const DEAL_OUTCOMES: readonly DealOutcome[] = [
  { id: 'signed-24h', label: 'Signed in 24h' },
  { id: 'no-lawyers', label: 'No lawyers involved' },
  { id: 'no-concessions', label: 'No concessions made' },
  { id: 'signed-12h', label: 'Signed in 12h' }
];

export const NEGOTIATION_EVENTS: readonly NegotiationEvent[] = [
  {
    action: 'Pricing model explained',
    detail: 'Playbook',
    icon: 'doc',
    outcomeId: 'signed-12h',
    curveDelta: -1.6
  },
  {
    action: 'Conceded on clause 3',
    detail: 'Pre-approved',
    icon: 'concession',
    outcomeId: 'no-lawyers',
    curveDelta: 1.1
  },
  {
    action: 'Comments answered within 1h',
    detail: 'Rep handled',
    icon: 'comment',
    outcomeId: 'no-concessions',
    curveDelta: -1.4
  },
  {
    action: 'Conceded on clause 9',
    detail: 'Pre-approved',
    icon: 'concession',
    outcomeId: 'signed-12h',
    curveDelta: 0.9
  },
  {
    action: 'Rare concession applied',
    detail: 'Legal approved',
    icon: 'rare',
    outcomeId: 'signed-12h',
    curveDelta: -1.2
  }
];

export const DEAL_STEPS: readonly DealStep[] = NEGOTIATION_EVENTS.map((event, index) => ({
  index,
  event,
  outcomeIdx: DEAL_OUTCOMES.findIndex((o) => o.id === event.outcomeId),
  duration: TIMING.cycleMs
}));

export function createInitialSeries(): number[] {
  return Array.from({ length: BASE_Y.length + 1 }, () => NEUTRAL);
}

function baseY(x: number): number {
  if (x <= 0) return BASE_Y[0];
  if (x >= 100) return BASE_Y[BASE_Y.length - 1];
  const idx = Math.min(BASE_Y.length - 2, Math.floor(x / STEP_X));
  const frac = (x - idx * STEP_X) / STEP_X;
  return BASE_Y[idx] + (BASE_Y[idx + 1] - BASE_Y[idx]) * frac;
}

export function curveY(value: number, x: number): number {
  return Math.min(26, Math.max(1.5, baseY(x) + (value - NEUTRAL)));
}

export function dotOffsetPercent(series: readonly number[], shift: number): number {
  const prev = series[series.length - 2];
  const curr = series[series.length - 1];
  return (curveY(prev + (curr - prev) * shift, 100) / VIEW_H) * 100;
}

export function buildStrokePath(series: readonly number[], shift: number): string {
  return series
    .map((val, i) => {
      const x = (i - shift) * STEP_X;
      return `${i === 0 ? 'M' : 'L'}${+x.toFixed(3)} ${+curveY(val, x).toFixed(2)}`;
    })
    .join(' ');
}

export function buildFillPath(strokeD: string, series: readonly number[], shift: number): string {
  return `${strokeD} L${+((series.length - 1 - shift) * STEP_X).toFixed(3)} ${VIEW_H} L${+(-shift * STEP_X).toFixed(3)} ${VIEW_H} Z`;
}

export function flightEase(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  const peak = 1 / (1 - (ACCEL_FRAC + DECEL_FRAC) / 2);
  if (t < ACCEL_FRAC) return (0.5 * peak * t * t) / ACCEL_FRAC;
  if (t <= 1 - DECEL_FRAC) return 0.5 * peak * ACCEL_FRAC + peak * (t - ACCEL_FRAC);
  const rem = 1 - t;
  return 1 - (0.5 * peak * rem * rem) / DECEL_FRAC;
}

export function nextSeriesValue(
  series: readonly number[],
  curveDelta: number,
  tickNum: number
): number {
  const last = series[series.length - 1];
  const jitter = (((tickNum * JITTER_PRIME) % 7) - 3) * 0.08;
  const next = last + curveDelta + (NEUTRAL - last) * 0.16 + jitter;
  return Math.min(11, Math.max(3.6, next));
}

export function getEvent(index: number): NegotiationEvent {
  return NEGOTIATION_EVENTS[
    ((index % NEGOTIATION_EVENTS.length) + NEGOTIATION_EVENTS.length) % NEGOTIATION_EVENTS.length
  ];
}

export function edgeScale(dist: number): number {
  return dist >= EDGE_TAPER_PX ? 1 : 0.35 + (0.65 * Math.max(0, dist)) / EDGE_TAPER_PX;
}

export function buildConnectorPaths(rects: {
  panel: DOMRect;
  feed: DOMRect;
  feedRowHeight: number;
  outcomes: DOMRect;
  outcomeRowHeight: number;
  outcomeIdx: number;
  dot: DOMRect;
  name: DOMRect;
}) {
  const { panel, feed, feedRowHeight, outcomes, outcomeRowHeight, outcomeIdx, dot, name } = rects;
  if (outcomes.left < feed.right + 24) return null;

  const x1 = feed.right - panel.left + 8;
  const y1 = feed.top - panel.top + feedRowHeight / 2;
  const x2 = outcomes.left - panel.left - 6;
  const y2 = outcomes.top - panel.top + outcomeIdx * outcomeRowHeight + outcomeRowHeight / 2;
  const ctrl = Math.max(18, (x2 - x1) * 0.55);
  const pathA = `M${x1} ${y1} C${x1 + ctrl} ${y1} ${x2 - ctrl} ${y2} ${x2} ${y2}`;

  const nameLeft = name.left - panel.left;
  const nameW = name.width;
  const x3 = nameLeft + nameW + 10;
  const dotX = dot.left - panel.left + dot.width / 2;
  const dotY = dot.top - panel.top + dot.height / 2;
  const cornerX = dotX + 11;
  const radius = Math.max(
    6,
    Math.min(120, (cornerX - x3) * 0.6, (y2 - (outcomes.top - panel.top) + 4) * 0.9)
  );
  const pathC = `M${x3} ${y2} L${cornerX - radius} ${y2} Q${cornerX} ${y2} ${cornerX} ${y2 - radius} L${cornerX} ${dotY + 18} Q${cornerX} ${dotY} ${dotX} ${dotY}`;

  return { pathA, pathC, lb: x3 - x2, p1x: x2, nameLeft, nameW };
}
