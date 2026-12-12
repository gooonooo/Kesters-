export interface PricingPlan {
  id: string;
  name: string;
  duration: string;
  price: number;
  periodLabel: string;
  seatsLabel: string;
  description: string;
  popular?: boolean;
  tag?: string;
  features: string[];
  homeFeatures: string[];
}

export interface SeatAddonPack {
  seats: string;
  price30Day: number;
  priceMultiYear: number;
  perSeatCostApprox: string;
}

export const CRM_APP_URL =
  (import.meta.env.VITE_CRM_APP_URL as string | undefined)?.trim() || 'https://app.getkestrelcrm.com';

export const CRM_APP_DEMO_URL = `${CRM_APP_URL}?demo=true`;

function parseNumber(envVal: unknown, fallback: number): number {
  if (typeof envVal === 'string' && envVal.trim() !== '') {
    const parsed = Number(envVal);
    if (!Number.isNaN(parsed) && parsed > 0) return parsed;
  }
  return fallback;
}

export const SHARED_CORE_FEATURES: string[] = [
  'All 34 CRM Features',
  'Simple & Complete Mode',
  'BYOS Cloud Storage',
  'Unlimited Contacts & Deals',
  'BYOK AI Copilot',
  'Zero-Fee WhatsApp + Gmail/Outlook/SMTP',
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'pass-30d',
    name: '30-Day Pass',
    duration: '30 Days',
    price: parseNumber(import.meta.env.VITE_PRICE_PASS_30D, 9),
    periodLabel: 'for 30 Days (One-Time)',
    seatsLabel: 'You + 5 Staff Included',
    description: 'Short sprint pass for temporary deal cycles and pilot evaluations.',
    tag: 'Flexible Sprint',
    features: [
      '30 Days — No auto-renew',
      'You + 5 Staff',
      '$1.00/seat extra seat add-on rate',
      'Non-refundable on 30-Day Pass',
    ],
    homeFeatures: [
      '30 Days access (No auto-renew)',
      'All 34 CRM features unlocked',
      'Non-refundable sprint pass',
    ],
  },
  {
    id: 'pass-1y',
    name: 'Starter Pass',
    duration: '1 Year',
    price: parseNumber(import.meta.env.VITE_PRICE_PASS_1Y, 39),
    periodLabel: 'for 1 Full Year ($3.25/mo total)',
    seatsLabel: 'You + 3 Staff Included',
    description: 'Essential toolkit for solopreneurs, consultants, and lean teams.',
    tag: 'Solopreneur / Starter',
    features: [
      '1 Full Year',
      'You + 3 Staff',
      '$3.99/seat ($14.99 5-pack · $26.99 10-pack)',
      '14-Day Self-Serve Refund Guarantee',
    ],
    homeFeatures: [
      '1 Full Year (365 days) access',
      'All 34 CRM features unlocked',
      '14-Day Self-Serve Refund Guarantee',
    ],
  },
  {
    id: 'pass-2y',
    name: 'Small Team',
    duration: '2 Years',
    price: parseNumber(import.meta.env.VITE_PRICE_PASS_2Y, 79),
    periodLabel: 'Equivalent to $3.29/mo total for your whole team',
    seatsLabel: 'You + 10 Staff Included',
    description: 'Two full years of sales pipeline power for your core crew.',
    popular: true,
    tag: 'Most Popular',
    features: [
      '2 Full Years',
      'You + 10 Staff',
      '$3.99/seat ($14.99 5-pack · $26.99 10-pack)',
      '14-Day Self-Serve Refund Guarantee',
    ],
    homeFeatures: [
      '2 Full Years (730 days) access',
      'All 34 CRM features unlocked',
      '14-Day Self-Serve Refund Guarantee',
    ],
  },
  {
    id: 'pass-3y',
    name: 'Growing Company',
    duration: '3 Years',
    price: parseNumber(import.meta.env.VITE_PRICE_PASS_3Y, 149),
    periodLabel: 'for 3 Full Years ($4.14/mo total)',
    seatsLabel: 'You + 30 Staff Included',
    description: 'Generous multi-year runway for expanding sales and ops teams.',
    tag: 'High Velocity',
    features: [
      '3 Full Years',
      'You + 30 Staff',
      '$3.99/seat ($14.99 5-pack · $26.99 10-pack)',
      '14-Day Self-Serve Refund Guarantee',
    ],
    homeFeatures: [
      '3 Full Years (1,095 days) access',
      'All 34 CRM features unlocked',
      '14-Day Self-Serve Refund Guarantee',
    ],
  },
  {
    id: 'pass-4y',
    name: 'Enterprise Pass',
    duration: '4 Years',
    price: parseNumber(import.meta.env.VITE_PRICE_PASS_4Y, 499),
    periodLabel: 'for 4 Full Years ($10.39/mo total)',
    seatsLabel: 'You + 100 Staff Included',
    description: 'Ultimate software sovereignty for high-volume sales teams.',
    tag: 'Maximum Sovereignty',
    features: [
      '4 Full Years',
      'You + 100 Staff',
      '$3.99/seat ($14.99 5-pack · $26.99 10-pack)',
      '14-Day Self-Serve Refund Guarantee',
    ],
    homeFeatures: [
      '4 Full Years (1,460 days) access',
      'All 34 CRM features unlocked',
      '14-Day Self-Serve Refund Guarantee',
    ],
  },
];

export const SEAT_PRICING = {
  multiYear: {
    single: parseNumber(import.meta.env.VITE_PRICE_SEAT_MULTI_1, 3.99),
    pack5: parseNumber(import.meta.env.VITE_PRICE_SEAT_MULTI_5, 14.99),
    pack10: parseNumber(import.meta.env.VITE_PRICE_SEAT_MULTI_10, 26.99),
  },
  day30: {
    single: parseNumber(import.meta.env.VITE_PRICE_SEAT_30D_1, 1.00),
    pack5: parseNumber(import.meta.env.VITE_PRICE_SEAT_30D_5, 3.50),
    pack10: parseNumber(import.meta.env.VITE_PRICE_SEAT_30D_10, 6.00),
  },
};

export const SEAT_ADDONS: SeatAddonPack[] = [
  {
    seats: '+1 Extra Seat',
    price30Day: SEAT_PRICING.day30.single,
    priceMultiYear: SEAT_PRICING.multiYear.single,
    perSeatCostApprox: 'Pay once for entire pass duration',
  },
  {
    seats: '+5 Extra Seats',
    price30Day: SEAT_PRICING.day30.pack5,
    priceMultiYear: SEAT_PRICING.multiYear.pack5,
    perSeatCostApprox: 'Save ~20% on bulk expansion',
  },
  {
    seats: '+10 Extra Seats',
    price30Day: SEAT_PRICING.day30.pack10,
    priceMultiYear: SEAT_PRICING.multiYear.pack10,
    perSeatCostApprox: 'Highest value team add-on',
  },
];
