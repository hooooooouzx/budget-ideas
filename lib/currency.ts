import { getCurrencySymbol } from './countries';

/**
 * Convert cents to major currency units (e.g., 1000 cents -> 10 dollars)
 */
export function centsToMajor(cents: number): number {
  return cents / 100;
}

/**
 * Convert major currency units to cents
 */
export function majorToCents(major: number): number {
  return Math.round(major * 100);
}

/**
 * Convert USD cents to another currency using exchange rate
 * @param usdCents Amount in USD cents
 * @param rateToUsd Exchange rate (1 USD = X currency)
 * @returns Amount in target currency minor units (cents equivalent)
 */
export function convertFromUsd(usdCents: number, rateToUsd: number): number {
  const usdMajor = centsToMajor(usdCents);
  const targetMajor = usdMajor * rateToUsd;
  return majorToCents(targetMajor);
}

/**
 * Convert from a currency to USD cents
 * @param amount Amount in source currency minor units
 * @param rateToUsd Exchange rate (1 USD = X currency)
 * @returns Amount in USD cents
 */
export function convertToUsd(amount: number, rateToUsd: number): number {
  const sourceMajor = centsToMajor(amount);
  const usdMajor = sourceMajor / rateToUsd;
  return majorToCents(usdMajor);
}

/**
 * Smart rounding for budget display
 * Rounds to meaningful values for better readability
 */
export function smartRound(value: number): number {
  if (value < 100) {
    return Math.round(value / 10) * 10;
  } else if (value < 1000) {
    return Math.round(value / 50) * 50;
  } else if (value < 10000) {
    return Math.round(value / 100) * 100;
  } else if (value < 100000) {
    return Math.round(value / 500) * 500;
  } else {
    return Math.round(value / 1000) * 1000;
  }
}

/**
 * Format a number with K/M suffix
 */
export function formatWithSuffix(value: number): string {
  if (value >= 1000000) {
    const millions = value / 1000000;
    return millions % 1 === 0 ? `${millions}M` : `${millions.toFixed(1)}M`;
  } else if (value >= 1000) {
    const thousands = value / 1000;
    return thousands % 1 === 0 ? `${thousands}k` : `${thousands.toFixed(1)}k`;
  }
  return value.toString();
}

/**
 * Format a budget range for display
 * @param minCents Minimum budget in minor units (cents)
 * @param maxCents Maximum budget in minor units (cents)
 * @param currencyCode ISO 4217 currency code
 * @returns Formatted string like "≈ €4k–€7k" or "≈ $500–$1.5k"
 */
export function formatBudgetRange(
  minCents: number,
  maxCents: number,
  currencyCode: string
): string {
  const symbol = getCurrencySymbol(currencyCode);
  const min = smartRound(centsToMajor(minCents));
  const max = smartRound(centsToMajor(maxCents));

  const minFormatted = formatWithSuffix(min);
  const maxFormatted = formatWithSuffix(max);

  // Special handling for currencies with symbol after number
  const symbolAfter = ['SEK', 'NOK', 'DKK', 'PLN', 'CZK', 'HUF'].includes(currencyCode);

  if (symbolAfter) {
    return `≈ ${minFormatted}–${maxFormatted} ${symbol}`;
  }

  return `≈ ${symbol}${minFormatted}–${symbol}${maxFormatted}`;
}

/**
 * Format a single budget value
 */
export function formatBudget(cents: number, currencyCode: string): string {
  const symbol = getCurrencySymbol(currencyCode);
  const major = smartRound(centsToMajor(cents));
  const formatted = formatWithSuffix(major);

  const symbolAfter = ['SEK', 'NOK', 'DKK', 'PLN', 'CZK', 'HUF'].includes(currencyCode);

  if (symbolAfter) {
    return `${formatted} ${symbol}`;
  }

  return `${symbol}${formatted}`;
}

/**
 * Get budget bracket filter ranges in USD cents
 */
export function getBudgetBracketRange(bracket: string): { min?: number; max?: number } {
  switch (bracket) {
    case 'under1k':
      return { max: 100000 }; // Under $1,000
    case '1k-5k':
      return { min: 100000, max: 500000 }; // $1,000 - $5,000
    case '5k-20k':
      return { min: 500000, max: 2000000 }; // $5,000 - $20,000
    case 'over20k':
      return { min: 2000000 }; // Over $20,000
    default:
      return {};
  }
}

/**
 * Check if a budget range falls within a bracket
 */
export function matchesBracket(
  minUsd: number,
  maxUsd: number,
  bracket: string
): boolean {
  const range = getBudgetBracketRange(bracket);

  if (bracket === 'all') return true;

  // Check if there's any overlap between the idea's range and the bracket
  const bracketMin = range.min || 0;
  const bracketMax = range.max || Infinity;

  return minUsd <= bracketMax && maxUsd >= bracketMin;
}
