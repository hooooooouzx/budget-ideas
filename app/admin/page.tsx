'use client';

import { useState, FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { getCountryList } from '@/lib/countries';
import { Idea } from '@/lib/types';
import { IDEAS as INITIAL_IDEAS } from '@/lib/data';
import { Plus, Trash2 } from 'lucide-react';

interface CountryBudget {
  country_code: string;
  currency_code: string;
  budget_min: number;
  budget_max: number;
}

export default function AdminPage() {
  const [ideas, setIdeas] = useState<Idea[]>(INITIAL_IDEAS);
  const [success, setSuccess] = useState<string | null>(null);

  // Form state
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [budgetMinUsd, setBudgetMinUsd] = useState('');
  const [budgetMaxUsd, setBudgetMaxUsd] = useState('');
  const [countryBudgets, setCountryBudgets] = useState<CountryBudget[]>([]);

  const countries = getCountryList();

  const handleAddCountryBudget = () => {
    setCountryBudgets([
      ...countryBudgets,
      { country_code: '', currency_code: '', budget_min: 0, budget_max: 0 },
    ]);
  };

  const handleRemoveCountryBudget = (index: number) => {
    setCountryBudgets(countryBudgets.filter((_, i) => i !== index));
  };

  const handleCountryBudgetChange = (
    index: number,
    field: keyof CountryBudget,
    value: string | number
  ) => {
    const updated = [...countryBudgets];
    if (field === 'country_code') {
      const country = countries.find((c) => c.code === value);
      updated[index] = {
        ...updated[index],
        country_code: value as string,
        currency_code: country?.currencyCode || '',
      };
    } else if (field === 'currency_code') {
      updated[index] = { ...updated[index], currency_code: value as string };
    } else if (field === 'budget_min') {
      updated[index] = { ...updated[index], budget_min: value as number };
    } else if (field === 'budget_max') {
      updated[index] = { ...updated[index], budget_max: value as number };
    }
    setCountryBudgets(updated);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSuccess(null);

    const newIdea: Idea = {
      id: `${Date.now()}`,
      name,
      description: description || null,
      category: category || null,
      budget_min_usd: Math.round(parseFloat(budgetMinUsd) * 100),
      budget_max_usd: Math.round(parseFloat(budgetMaxUsd) * 100),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    setIdeas([newIdea, ...ideas]);
    setSuccess('Idea created successfully! (Note: This is demo mode - changes are not persisted)');

    // Reset form
    setName('');
    setDescription('');
    setCategory('');
    setBudgetMinUsd('');
    setBudgetMaxUsd('');
    setCountryBudgets([]);
  };

  const handleDelete = (id: string) => {
    if (!confirm('Are you sure you want to delete this idea?')) return;
    setIdeas(ideas.filter((idea) => idea.id !== id));
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Demo mode - changes are stored in memory only
        </p>
      </div>

      {success && (
        <div className="mb-4 rounded-lg border border-green-500/50 bg-green-500/10 p-4 text-green-700">
          {success}
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Create Idea Form */}
        <Card>
          <CardHeader>
            <CardTitle>Create New Idea</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name *</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Business idea name"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Brief description of the idea"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Input
                  id="category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="e.g., Tech, Food, Services"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="budgetMin">Min Budget (USD) *</Label>
                  <Input
                    id="budgetMin"
                    type="number"
                    step="0.01"
                    value={budgetMinUsd}
                    onChange={(e) => setBudgetMinUsd(e.target.value)}
                    placeholder="1000"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="budgetMax">Max Budget (USD) *</Label>
                  <Input
                    id="budgetMax"
                    type="number"
                    step="0.01"
                    value={budgetMaxUsd}
                    onChange={(e) => setBudgetMaxUsd(e.target.value)}
                    placeholder="5000"
                    required
                  />
                </div>
              </div>

              {/* Country-specific budgets */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Country-Specific Budgets</Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleAddCountryBudget}
                  >
                    <Plus className="mr-1 h-4 w-4" />
                    Add Country
                  </Button>
                </div>

                {countryBudgets.map((cb, index) => (
                  <div key={index} className="flex items-end gap-2 rounded-lg border p-3">
                    <div className="flex-1 space-y-2">
                      <Label>Country</Label>
                      <Select
                        value={cb.country_code}
                        onValueChange={(value) =>
                          handleCountryBudgetChange(index, 'country_code', value)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select country" />
                        </SelectTrigger>
                        <SelectContent>
                          {countries.map((country) => (
                            <SelectItem key={country.code} value={country.code}>
                              {country.name} ({country.currencyCode})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="w-24 space-y-2">
                      <Label>Min</Label>
                      <Input
                        type="number"
                        value={cb.budget_min || ''}
                        onChange={(e) =>
                          handleCountryBudgetChange(
                            index,
                            'budget_min',
                            parseFloat(e.target.value) || 0
                          )
                        }
                        placeholder="Min"
                      />
                    </div>
                    <div className="w-24 space-y-2">
                      <Label>Max</Label>
                      <Input
                        type="number"
                        value={cb.budget_max || ''}
                        onChange={(e) =>
                          handleCountryBudgetChange(
                            index,
                            'budget_max',
                            parseFloat(e.target.value) || 0
                          )
                        }
                        placeholder="Max"
                      />
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemoveCountryBudget(index)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                ))}
              </div>

              <Button type="submit" className="w-full">
                Create Idea
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Ideas List */}
        <Card>
          <CardHeader>
            <CardTitle>Existing Ideas ({ideas.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {ideas.length === 0 ? (
                <p className="text-muted-foreground">No ideas yet. Create one!</p>
              ) : (
                ideas.map((idea) => (
                  <div
                    key={idea.id}
                    className="flex items-center justify-between rounded-lg border p-3"
                  >
                    <div>
                      <p className="font-medium">{idea.name}</p>
                      <p className="text-sm text-muted-foreground">
                        ${(idea.budget_min_usd / 100).toLocaleString()} - $
                        {(idea.budget_max_usd / 100).toLocaleString()}
                        {idea.category && ` | ${idea.category}`}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(idea.id)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
