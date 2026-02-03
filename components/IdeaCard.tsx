'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BudgetDisplay } from './BudgetDisplay';
import { IdeaWithBudget } from '@/lib/types';

interface IdeaCardProps {
  idea: IdeaWithBudget;
}

export function IdeaCard({ idea }: IdeaCardProps) {
  return (
    <Card className="h-full transition-shadow hover:shadow-md">
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-lg">{idea.name}</CardTitle>
          {idea.category && (
            <Badge variant="outline" className="shrink-0">
              {idea.category}
            </Badge>
          )}
        </div>
        {idea.description && (
          <CardDescription className="line-clamp-2">
            {idea.description}
          </CardDescription>
        )}
      </CardHeader>
      <CardContent>
        <BudgetDisplay
          minCents={idea.displayBudgetMin}
          maxCents={idea.displayBudgetMax}
          currencyCode={idea.displayCurrency}
          isCountrySpecific={idea.isCountrySpecific}
        />
      </CardContent>
    </Card>
  );
}
