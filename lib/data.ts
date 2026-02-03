import { Idea, IdeaBudgetByCountry, ExchangeRate } from './types';

// Test ideas data
export const IDEAS: Idea[] = [
  {
    id: '1',
    name: 'Mobile App Development',
    description: 'Build a cross-platform mobile app for small businesses to manage inventory and sales.',
    category: 'Tech',
    budget_min_usd: 500000, // $5,000
    budget_max_usd: 1500000, // $15,000
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-01-15T10:00:00Z',
  },
  {
    id: '2',
    name: 'Food Truck Business',
    description: 'Start a gourmet food truck specializing in fusion cuisine for urban areas.',
    category: 'Food',
    budget_min_usd: 2000000, // $20,000
    budget_max_usd: 5000000, // $50,000
    created_at: '2024-01-14T09:00:00Z',
    updated_at: '2024-01-14T09:00:00Z',
  },
  {
    id: '3',
    name: 'Online Course Platform',
    description: 'Create and sell online courses teaching professional skills like design or coding.',
    category: 'Education',
    budget_min_usd: 100000, // $1,000
    budget_max_usd: 500000, // $5,000
    created_at: '2024-01-13T14:00:00Z',
    updated_at: '2024-01-13T14:00:00Z',
  },
  {
    id: '4',
    name: 'Subscription Box Service',
    description: 'Curated monthly subscription boxes for niche hobbies like crafting or specialty coffee.',
    category: 'E-commerce',
    budget_min_usd: 300000, // $3,000
    budget_max_usd: 1000000, // $10,000
    created_at: '2024-01-12T11:00:00Z',
    updated_at: '2024-01-12T11:00:00Z',
  },
  {
    id: '5',
    name: 'Freelance Consulting',
    description: 'Offer consulting services in your area of expertise with minimal startup costs.',
    category: 'Services',
    budget_min_usd: 50000, // $500
    budget_max_usd: 200000, // $2,000
    created_at: '2024-01-11T16:00:00Z',
    updated_at: '2024-01-11T16:00:00Z',
  },
  {
    id: '6',
    name: 'E-commerce Store',
    description: 'Launch an online store selling handmade or dropshipped products.',
    category: 'E-commerce',
    budget_min_usd: 200000, // $2,000
    budget_max_usd: 800000, // $8,000
    created_at: '2024-01-10T08:00:00Z',
    updated_at: '2024-01-10T08:00:00Z',
  },
  {
    id: '7',
    name: 'Local Cleaning Service',
    description: 'Start a residential or commercial cleaning service in your local area.',
    category: 'Services',
    budget_min_usd: 100000, // $1,000
    budget_max_usd: 500000, // $5,000
    created_at: '2024-01-09T12:00:00Z',
    updated_at: '2024-01-09T12:00:00Z',
  },
  {
    id: '8',
    name: 'SaaS Product',
    description: 'Build a software-as-a-service product solving a specific business problem.',
    category: 'Tech',
    budget_min_usd: 1000000, // $10,000
    budget_max_usd: 5000000, // $50,000
    created_at: '2024-01-08T15:00:00Z',
    updated_at: '2024-01-08T15:00:00Z',
  },
  {
    id: '9',
    name: 'Coffee Shop',
    description: 'Open a cozy neighborhood coffee shop with specialty drinks and pastries.',
    category: 'Food',
    budget_min_usd: 5000000, // $50,000
    budget_max_usd: 15000000, // $150,000
    created_at: '2024-01-07T10:00:00Z',
    updated_at: '2024-01-07T10:00:00Z',
  },
  {
    id: '10',
    name: 'Content Creation',
    description: 'Start a YouTube channel or blog monetized through ads and sponsorships.',
    category: 'Media',
    budget_min_usd: 50000, // $500
    budget_max_usd: 300000, // $3,000
    created_at: '2024-01-06T09:00:00Z',
    updated_at: '2024-01-06T09:00:00Z',
  },
  {
    id: '11',
    name: 'Pet Grooming Service',
    description: 'Mobile or storefront pet grooming business for dogs and cats.',
    category: 'Services',
    budget_min_usd: 500000, // $5,000
    budget_max_usd: 2000000, // $20,000
    created_at: '2024-01-05T14:00:00Z',
    updated_at: '2024-01-05T14:00:00Z',
  },
  {
    id: '12',
    name: 'Fitness Studio',
    description: 'Open a boutique fitness studio offering yoga, pilates, or specialized training.',
    category: 'Health',
    budget_min_usd: 3000000, // $30,000
    budget_max_usd: 10000000, // $100,000
    created_at: '2024-01-04T11:00:00Z',
    updated_at: '2024-01-04T11:00:00Z',
  },
];

// Country-specific budget overrides
export const COUNTRY_BUDGETS: IdeaBudgetByCountry[] = [
  // Mobile App Development - cheaper in India
  { id: 'cb1', idea_id: '1', country_code: 'IN', currency_code: 'INR', budget_min: 20000000, budget_max: 60000000 },
  // Mobile App Development - cheaper in China
  { id: 'cb2', idea_id: '1', country_code: 'CN', currency_code: 'CNY', budget_min: 2000000, budget_max: 6000000 },
  // Food Truck - cheaper in Mexico
  { id: 'cb3', idea_id: '2', country_code: 'MX', currency_code: 'MXN', budget_min: 20000000, budget_max: 50000000 },
  // Coffee Shop - more expensive in UK
  { id: 'cb4', idea_id: '9', country_code: 'GB', currency_code: 'GBP', budget_min: 5000000, budget_max: 15000000 },
  // Coffee Shop - cheaper in Vietnam
  { id: 'cb5', idea_id: '9', country_code: 'VN', currency_code: 'VND', budget_min: 50000000000, budget_max: 150000000000 },
  // SaaS Product - cheaper in Eastern Europe
  { id: 'cb6', idea_id: '8', country_code: 'PL', currency_code: 'PLN', budget_min: 2000000, budget_max: 10000000 },

  // ===== FRANCE (FR) EXAMPLES =====
  // Food Truck - France has strict regulations but lower vehicle costs: €15k-€40k
  { id: 'cb7', idea_id: '2', country_code: 'FR', currency_code: 'EUR', budget_min: 1500000, budget_max: 4000000 },
  // Coffee Shop - Paris expensive, provinces cheaper: €40k-€120k
  { id: 'cb8', idea_id: '9', country_code: 'FR', currency_code: 'EUR', budget_min: 4000000, budget_max: 12000000 },
  // Fitness Studio - High labor costs, real estate varies: €25k-€80k
  { id: 'cb9', idea_id: '12', country_code: 'FR', currency_code: 'EUR', budget_min: 2500000, budget_max: 8000000 },
  // Local Cleaning Service - Higher due to labor laws: €2k-€8k
  { id: 'cb10', idea_id: '7', country_code: 'FR', currency_code: 'EUR', budget_min: 200000, budget_max: 800000 },
  // Pet Grooming - Similar to US but slightly higher labor: €5k-€18k
  { id: 'cb11', idea_id: '11', country_code: 'FR', currency_code: 'EUR', budget_min: 500000, budget_max: 1800000 },
];

// Static exchange rates (1 USD = X currency)
export const EXCHANGE_RATES: ExchangeRate[] = [
  { currency_code: 'USD', rate_to_usd: 1, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'EUR', rate_to_usd: 0.92, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'GBP', rate_to_usd: 0.79, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'JPY', rate_to_usd: 148.5, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'CNY', rate_to_usd: 7.2, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'CAD', rate_to_usd: 1.35, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'AUD', rate_to_usd: 1.53, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'INR', rate_to_usd: 83.1, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'KRW', rate_to_usd: 1320, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'BRL', rate_to_usd: 4.92, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'MXN', rate_to_usd: 17.1, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'SGD', rate_to_usd: 1.34, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'HKD', rate_to_usd: 7.82, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'TWD', rate_to_usd: 31.4, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'CHF', rate_to_usd: 0.86, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'SEK', rate_to_usd: 10.4, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'NOK', rate_to_usd: 10.5, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'DKK', rate_to_usd: 6.87, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'PLN', rate_to_usd: 4.02, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'THB', rate_to_usd: 35.2, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'MYR', rate_to_usd: 4.72, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'IDR', rate_to_usd: 15650, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'PHP', rate_to_usd: 55.8, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'VND', rate_to_usd: 24500, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'ZAR', rate_to_usd: 18.7, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'AED', rate_to_usd: 3.67, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'SAR', rate_to_usd: 3.75, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'ILS', rate_to_usd: 3.64, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'TRY', rate_to_usd: 30.1, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'RUB', rate_to_usd: 89.5, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'NZD', rate_to_usd: 1.62, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'CZK', rate_to_usd: 22.8, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'HUF', rate_to_usd: 355, updated_at: '2024-01-15T00:00:00Z' },
  { currency_code: 'RON', rate_to_usd: 4.58, updated_at: '2024-01-15T00:00:00Z' },
];

// Helper to get exchange rate
export function getExchangeRate(currencyCode: string): number {
  const rate = EXCHANGE_RATES.find((r) => r.currency_code === currencyCode);
  return rate?.rate_to_usd ?? 1;
}

// Helper to get country budget override
export function getCountryBudget(ideaId: string, countryCode: string): IdeaBudgetByCountry | undefined {
  return COUNTRY_BUDGETS.find(
    (cb) => cb.idea_id === ideaId && cb.country_code === countryCode
  );
}
