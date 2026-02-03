'use client';

import { useMemo } from 'react';
import { IdeaCard } from '@/components/IdeaCard';
import { BudgetFilter } from '@/components/BudgetFilter';
import { CountrySelector } from '@/components/CountrySelector';
import { useUserCurrency } from '@/hooks/useUserCurrency';
import { IdeaWithBudget, BudgetBracket } from '@/lib/types';
import { IDEAS, getCountryBudget, getExchangeRate } from '@/lib/data';
import { matchesBracket } from '@/lib/currency';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';

export default function Home() {
  const {
    countryCode,
    currencyCode,
    currencySymbol,
    isLoading: isLoadingCurrency,
    setCountry,
  } = useUserCurrency();

  const [budgetFilter, setBudgetFilter] = useState<BudgetBracket>('all');

  // Transform ideas with display budget based on user's country/currency
  const ideas = useMemo<IdeaWithBudget[]>(() => {
    const rate = getExchangeRate(currencyCode);

    return IDEAS
      .map((idea) => {
        const countryOverride = getCountryBudget(idea.id, countryCode);

        if (countryOverride) {
          return {
            ...idea,
            displayBudgetMin: countryOverride.budget_min,
            displayBudgetMax: countryOverride.budget_max,
            displayCurrency: countryOverride.currency_code,
            isCountrySpecific: true,
          };
        }

        // Convert from USD to target currency
        return {
          ...idea,
          displayBudgetMin: Math.round(idea.budget_min_usd * rate),
          displayBudgetMax: Math.round(idea.budget_max_usd * rate),
          displayCurrency: currencyCode,
          isCountrySpecific: false,
        };
      })
      .filter((idea) =>
        matchesBracket(idea.budget_min_usd, idea.budget_max_usd, budgetFilter)
      );
  }, [countryCode, currencyCode, budgetFilter]);

  const handleCountryChange = (newCountryCode: string) => {
    setCountry(newCountryCode);
  };

  const handleBudgetFilterChange = (bracket: BudgetBracket) => {
    setBudgetFilter(bracket);
  };

  if (isLoadingCurrency) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Filters */}
      <div className="mb-8 flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Budget:</span>
          <BudgetFilter
            value={budgetFilter}
            onChange={handleBudgetFilterChange}
            currencySymbol={currencySymbol}
          />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Region:</span>
          <CountrySelector value={countryCode} onChange={handleCountryChange} />
        </div>
      </div>

      {/* Content */}
      {ideas.length === 0 ? (
        <div className="rounded-lg border bg-muted/50 p-8 text-center">
          <p className="text-muted-foreground">
            No ideas found for this budget range. Try adjusting your filters.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ideas.map((idea) => (
            <IdeaCard key={idea.id} idea={idea} />
          ))}
        </div>
      )}
    </div>
  );
}
