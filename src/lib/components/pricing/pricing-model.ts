export const FREE_ALLOWANCE = 5;
export const CONTRACT_STEP = 10;
const CUSTOM_STOPS = [75, 100, 125, 150] as const;

export const PRICING_BANDS = [
  { upTo: 30, rate: 90 },
  { upTo: 50, rate: 80 },
] as const;

export const MAX_GROWTH_CONTRACTS =
  PRICING_BANDS[PRICING_BANDS.length - 1].upTo;

export const PRICING_TIERS = ["free", "growth", "custom"] as const;
export type PricingTier = (typeof PRICING_TIERS)[number];

type PricingStop = {
  contracts: number;
  tier: PricingTier;
  monthlyPrice: number | null;
};

function createGrowthStop(contracts: number): PricingStop {
  const band = PRICING_BANDS.find(({ upTo }) => contracts <= upTo)!;
  const monthlyPrice = contracts * band.rate;

  return { contracts, tier: "growth", monthlyPrice };
}

export const PRICING_STOPS: PricingStop[] = [
  // Free: 1, 2, 3, 4, 5
  ...Array.from(
    { length: FREE_ALLOWANCE },
    (_, index): PricingStop => ({
      contracts: index + 1,
      tier: "free",
      monthlyPrice: 0,
    }),
  ),

  // Growth: 10, 20, 30, 40, 50
  ...Array.from(
    { length: MAX_GROWTH_CONTRACTS / CONTRACT_STEP },
    (_, index) => (index + 1) * CONTRACT_STEP,
  ).map(createGrowthStop),

  // Custom: 75, 100, 125, 150
  ...CUSTOM_STOPS.map(
    (contracts): PricingStop => ({
      contracts,
      tier: "custom",
      monthlyPrice: null,
    }),
  ),
];

export const FIRST_GROWTH_STOP = FREE_ALLOWANCE;
export const LAST_GROWTH_STOP = PRICING_STOPS.length - CUSTOM_STOPS.length - 1;
export const LAST_STOP = PRICING_STOPS.length - 1;

// Each tier's first stop is anchored under the left edge of its column's text
// (Growth ~35%, Custom ~70%), and Free starts at 0. Between anchors the stops
// are evenly spaced, so the Free -> Growth and Growth -> Custom gaps match the
// steps inside Free and Growth (7 each). Custom has only 3 intervals to fill
// the last 30%, so its steps are wider (10).
const FIRST_CUSTOM_STOP = LAST_GROWTH_STOP + 1;
const GROWTH_ANCHOR = 35;
const CUSTOM_ANCHOR = 70;

export const STOP_POSITIONS = PRICING_STOPS.map((_, index) =>
  index <= FIRST_GROWTH_STOP
    ? (index / FIRST_GROWTH_STOP) * GROWTH_ANCHOR
    : index <= FIRST_CUSTOM_STOP
      ? GROWTH_ANCHOR +
        ((index - FIRST_GROWTH_STOP) /
          (FIRST_CUSTOM_STOP - FIRST_GROWTH_STOP)) *
          (CUSTOM_ANCHOR - GROWTH_ANCHOR)
      : CUSTOM_ANCHOR +
        ((index - FIRST_CUSTOM_STOP) / (LAST_STOP - FIRST_CUSTOM_STOP)) *
          (100 - CUSTOM_ANCHOR),
);

export function getNearestStop(position: number): number {
  return STOP_POSITIONS.reduce(
    (nearest, candidate, index) =>
      Math.abs(candidate - position) <
      Math.abs(STOP_POSITIONS[nearest] - position)
        ? index
        : nearest,
    0,
  );
}

function formatPrice(monthlyPrice: number | null): string {
  return monthlyPrice === null
    ? "Custom"
    : `$${monthlyPrice.toLocaleString("en-US")}`;
}

export function derivePricingDetails(selectedStop: number) {
  const selection = PRICING_STOPS[selectedStop];

  const growth =
    PRICING_STOPS[
      Math.min(Math.max(selectedStop, FIRST_GROWTH_STOP), LAST_GROWTH_STOP)
    ];

  const selectionLabel = `${selection.tier === "custom" ? "" : "Up to "}${selection.contracts} signed contracts / month`;

  const selectionPrice =
    selection.tier === "free"
      ? "Free"
      : selection.tier === "custom"
        ? "Custom pricing"
        : `${formatPrice(selection.monthlyPrice)} / month`;

  return {
    activeTier: selection.tier,
    customContracts: selection.tier === "custom" ? selection.contracts : null,
    growth: {
      contracts: growth.contracts,
      price: formatPrice(growth.monthlyPrice),
    },
    selectionLabel,
    selectionPrice,
    ariaValueText: `${selectionLabel}, ${selectionPrice}`,
  };
}
