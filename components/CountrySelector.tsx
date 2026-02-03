'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { getCountryList } from '@/lib/countries';
import { Globe } from 'lucide-react';

interface CountrySelectorProps {
  value: string;
  onChange: (countryCode: string) => void;
}

export function CountrySelector({ value, onChange }: CountrySelectorProps) {
  const countries = getCountryList();

  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-[200px]">
        <div className="flex items-center gap-2">
          <Globe className="h-4 w-4" />
          <SelectValue placeholder="Select country" />
        </div>
      </SelectTrigger>
      <SelectContent className="max-h-[300px]">
        {countries.map((country) => (
          <SelectItem key={country.code} value={country.code}>
            {country.name} ({country.currencyCode})
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
