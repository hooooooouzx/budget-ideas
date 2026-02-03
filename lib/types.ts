export interface Idea {
  id: string;
  name: string;
  description: string | null;
  category: string | null;
  budget_min_usd: number; // USD cents
  budget_max_usd: number; // USD cents
  created_at: string;
  updated_at: string;
}

export interface IdeaBudgetByCountry {
  id: string;
  idea_id: string;
  country_code: string;
  currency_code: string;
  budget_min: number; // Local currency minor units
  budget_max: number;
}

export interface ExchangeRate {
  currency_code: string;
  rate_to_usd: number; // 1 USD = X currency
  updated_at: string;
}

export interface IdeaWithBudget extends Idea {
  displayBudgetMin: number;
  displayBudgetMax: number;
  displayCurrency: string;
  isCountrySpecific: boolean;
}

export interface CountryInfo {
  code: string;
  name: string;
  currencyCode: string;
  currencySymbol: string;
}

export type BudgetBracket = 'all' | 'under1k' | '1k-5k' | '5k-20k' | 'over20k';

export interface BudgetFilter {
  bracket: BudgetBracket;
  minUsd?: number;
  maxUsd?: number;
}
