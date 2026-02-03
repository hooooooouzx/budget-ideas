'use client';

import { formatBudgetRange } from '@/lib/currency';
import { Badge } from '@/components/ui/badge';

interface BudgetDisplayProps {
  minCents: number;
  maxCents: number;
  currencyCode: string;
  isCountrySpecific?: boolean;
  className?: string;
}

export function BudgetDisplay({
  minCents,
  maxCents,
  currencyCode,
  isCountrySpecific = false,
  className = '',
}: BudgetDisplayProps) {
  const formattedRange = formatBudgetRange(minCents, maxCents, currencyCode);

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="text-lg font-semibold text-primary">{formattedRange}</span>
      {isCountrySpecific && (
        <Badge variant="secondary" className="text-xs">
          Local pricing
        </Badge>
      )}
    </div>
  );
}
