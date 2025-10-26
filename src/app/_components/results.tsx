
"use client";

import type { CalculationResults } from './calculator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from '@/components/ui/chart';
import { Bar, BarChart, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { Banknote, PiggyBank, CircleDollarSign, Target } from 'lucide-react';

type ResultsProps = {
  results: CalculationResults;
};

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
};

export function Results({ results }: ResultsProps) {
  const { totalInvested, totalInterest, maturityAmount, requiredAnnualInvestment, requiredMonthlyInvestment } = results;

  const chartData = [
    { name: 'Total Investment', value: totalInvested, fill: 'var(--color-investment)' },
    { name: 'Total Interest', value: totalInterest, fill: 'var(--color-interest)' },
  ];

  const chartConfig = {
    value: {
      label: 'Amount (INR)',
    },
    investment: {
      label: 'Total Investment',
      color: 'hsl(var(--chart-1))',
    },
    interest: {
      label: 'Total Interest',
      color: 'hsl(var(--chart-2))',
    },
  } satisfies ChartConfig;

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {requiredAnnualInvestment && (
        <Card className="sm:col-span-2 lg:col-span-3 bg-secondary">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Required Annual Investment</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">{formatCurrency(requiredAnnualInvestment)}</div>
            <p className="text-xs text-muted-foreground">
              to reach your goal of {formatCurrency(maturityAmount)}.
            </p>
          </CardContent>
        </Card>
      )}

      {requiredMonthlyInvestment && (
        <Card className="sm:col-span-2 lg:col-span-3 bg-secondary">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Required Monthly Investment</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">{formatCurrency(requiredMonthlyInvestment)}</div>
            <p className="text-xs text-muted-foreground">
              to reach your goal of {formatCurrency(maturityAmount)}.
            </p>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Invested</CardTitle>
          <PiggyBank className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(totalInvested)}</div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Interest Earned</CardTitle>
          <CircleDollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(totalInterest)}</div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Maturity Amount</CardTitle>
          <Banknote className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-primary">{formatCurrency(maturityAmount)}</div>
        </CardContent>
      </Card>
      
      <Card className="sm:col-span-2 lg:col-span-3">
        <CardHeader>
          <CardTitle>Investment Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart accessibilityLayer data={chartData} layout="vertical" margin={{ left: 20 }}>
                <YAxis
                  dataKey="name"
                  type="category"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                />
                <XAxis dataKey="value" type="number" hide />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent
                      formatter={(value) => formatCurrency(Number(value))}
                      hideLabel
                  />}
                />
                <Bar dataKey="value" radius={5} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}

    