'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { BudgetBracket } from '@/lib/types';

interface BudgetFilterProps {
  value: BudgetBracket;
  onChange: (value: BudgetBracket) => void;
  currencySymbol?: string;
}

const BUDGET_BRACKETS: { value: BudgetBracket; label: string }[] = [
  { value: 'all', label: 'All budgets' },
  { value: 'under1k', label: 'Under $1k' },
  { value: '1k-5k', label: '$1k - $5k' },
  { value: '5k-20k', label: '$5k - $20k' },
  { value: 'over20k', label: 'Over $20k' },
];

export function BudgetFilter({ value, onChange, currencySymbol = '$' }: BudgetFilterProps) {
  // Replace $ with the user's currency symbol for display
  const getLabel = (label: string) => {
    if (currencySymbol === '$') return label;
    return label.replace(/\$/g, currencySymbol);
  };

  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Select budget" />
      </SelectTrigger>
      <SelectContent>
        {BUDGET_BRACKETS.map((bracket) => (
          <SelectItem key={bracket.value} value={bracket.value}>
            {getLabel(bracket.label)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
