export type CustomerBrand = {
  readonly id: string;
  readonly name: string;
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly logoHeight: number;
  readonly testimonialHeight?: number;
  readonly monochrome?: boolean;
  readonly courseReps: number;
};

export const CUSTOMER_BRANDS = [
  {
    id: 'rippling',
    name: 'Rippling',
    src: '/logos/rippling.svg',
    width: 127,
    height: 18,
    logoHeight: 14,
    testimonialHeight: 18,
    courseReps: 48
  },
  {
    id: 'ramp',
    name: 'Ramp',
    src: '/logos/ramp.svg',
    width: 71,
    height: 20,
    logoHeight: 20.7,
    courseReps: 32
  },
  {
    id: 'replit',
    name: 'Replit',
    src: '/logos/replit.svg',
    width: 71,
    height: 21,
    logoHeight: 19.95,
    monochrome: true,
    courseReps: 24
  },
  {
    id: 'supabase',
    name: 'Supabase',
    src: '/logos/supabase.svg',
    width: 581,
    height: 113,
    logoHeight: 19.68,
    courseReps: 18
  },
  {
    id: 'posthog',
    name: 'PostHog',
    src: '/logos/posthog.svg',
    width: 160,
    height: 28,
    logoHeight: 16.49,
    courseReps: 36
  },
  {
    id: 'retool',
    name: 'Retool',
    src: '/logos/retool.svg',
    width: 87,
    height: 17,
    logoHeight: 15.34,
    courseReps: 21
  },
  {
    id: 'revenuecat',
    name: 'RevenueCat',
    src: '/logos/revenuecat.svg',
    width: 138,
    height: 40,
    logoHeight: 24,
    courseReps: 15
  },
  {
    id: 'lattice',
    name: 'Lattice',
    src: '/logos/lattice.svg',
    width: 112,
    height: 21,
    logoHeight: 17.46,
    courseReps: 28
  },
  {
    id: 'zip',
    name: 'Zip',
    src: '/logos/zip.svg',
    width: 54,
    height: 37,
    logoHeight: 18.95,
    courseReps: 17
  },
  {
    id: 'webflow',
    name: 'Webflow',
    src: '/logos/webflow.svg',
    width: 108,
    height: 19,
    logoHeight: 17.15,
    courseReps: 42
  },
  {
    id: 'algolia',
    name: 'Algolia',
    src: '/logos/algolia.svg',
    width: 2197,
    height: 501,
    logoHeight: 19.86,
    courseReps: 26
  }
] as const satisfies readonly CustomerBrand[];

export type CustomerBrandId = (typeof CUSTOMER_BRANDS)[number]['id'];

export const CUSTOMER_BRAND_BY_ID = Object.fromEntries(
  CUSTOMER_BRANDS.map((brand) => [brand.id, brand])
) as Record<CustomerBrandId, CustomerBrand>;

type CustomerTestimonial = {
  brandId: (typeof CUSTOMER_BRANDS)[number]['id'];
  quote: string;
  name: string;
  role: string;
};

export const CUSTOMER_TESTIMONIALS = [
  {
    brandId: 'rippling',
    quote: 'Dinu lets our reps close +90% of deals without help from legal.',
    name: 'Christopher Haworth',
    role: 'VP of Sales'
  },
  {
    brandId: 'ramp',
    quote: 'Dinu cut our sales cycle by 30% and improved rep productivity by 10%.',
    name: 'Stephen Sunder',
    role: 'CRO'
  },
  {
    brandId: 'replit',
    quote: 'Dinu keeps deals moving and lets legal focus where it matters.',
    name: 'Ghazi Masood',
    role: 'CRO'
  }
] as const satisfies readonly CustomerTestimonial[];
