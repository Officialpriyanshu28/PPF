
"use client";

import { useState } from 'react';
import type { z } from 'zod';
import { CalculatorForm, formSchema } from './calculator-form';
import { Results } from './results';
import { YearWiseTable } from './year-wise-table';
import { Card, CardContent } from '@/components/ui/card';

export type YearDetail = {
  year: number;
  openingBalance: number;
  deposited: number;
  interest: number;
  closingBalance: number;
};

export type CalculationResults = {
  totalInvested: number;
  totalInterest: number;
  maturityAmount: number;
  yearWiseDetails: YearDetail[];
  requiredAnnualInvestment?: number;
  requiredMonthlyInvestment?: number;
};

export function Calculator() {
  const [results, setResults] = useState<CalculationResults | null>(null);

  const calculatePpf = (values: z.infer<typeof formSchema>, investment: number): CalculationResults => {
    const { tenure, interestRate, frequency, investBefore5th, extensionOption } = values;
    let openingBalance = 0;
    let totalInvested = 0;
    let totalInterest = 0;
    const yearWiseDetails: YearDetail[] = [];
    
    const annualInvestment = frequency === 'yearly' ? investment : investment * 12;

    for (let year = 1; year <= tenure; year++) {
      let depositedThisYear = 0;
      let isContributionYear = true;

      if (year > 15 && extensionOption === 'without') {
        isContributionYear = false;
      }

      if(isContributionYear) {
        depositedThisYear = Math.min(annualInvestment, 150000);
      }

      let yearlyInterest = 0;

      if (frequency === 'monthly' && isContributionYear) {
        const monthlyInvestment = depositedThisYear / 12;
        let monthOpeningBalance = openingBalance;
        for (let month = 1; month <= 12; month++) {
          const balanceForInterest = investBefore5th
            ? monthOpeningBalance + monthlyInvestment
            : monthOpeningBalance;
          const monthlyInterest = (balanceForInterest * (interestRate / 100)) / 12;
          yearlyInterest += monthlyInterest;
          monthOpeningBalance += monthlyInvestment;
        }
      } else {
        yearlyInterest = (openingBalance + (isContributionYear ? depositedThisYear : 0)) * (interestRate / 100);
      }

      totalInvested += isContributionYear ? depositedThisYear : 0;
      totalInterest += yearlyInterest;
      const closingBalance = openingBalance + (isContributionYear ? depositedThisYear : 0) + yearlyInterest;

      yearWiseDetails.push({
        year,
        openingBalance: Math.round(openingBalance),
        deposited: Math.round(isContributionYear ? depositedThisYear : 0),
        interest: Math.round(yearlyInterest),
        closingBalance: Math.round(closingBalance),
      });

      openingBalance = closingBalance;
    }

    return {
      totalInvested: Math.round(totalInvested),
      totalInterest: Math.round(totalInterest),
      maturityAmount: Math.round(openingBalance),
      yearWiseDetails,
    };
  };
  
  const handleCalculate = (values: z.infer<typeof formSchema>) => {
    if (values.calculationMode === 'goal') {
      const isMonthly = values.frequency === 'monthly';
      let low = isMonthly ? 42 : 500;
      let high = isMonthly ? 12500 : 150000;
      let requiredInvestment = 0;
      let finalResults: CalculationResults | null = null;

      for (let i = 0; i < 50; i++) { // 50 iterations for precision
        const mid = (low + high) / 2;
        
        const currentResults = calculatePpf(values, mid);
        finalResults = currentResults; // Store latest result

        if (Math.abs(currentResults.maturityAmount - values.targetAmount) < 100) {
          requiredInvestment = mid;
          break;
        } else if (currentResults.maturityAmount < values.targetAmount) {
          low = mid;
        } else {
          high = mid;
        }
        requiredInvestment = mid;
      }
      
      if(finalResults) {
        if(isMonthly) {
            setResults({ ...finalResults, requiredMonthlyInvestment: Math.round(requiredInvestment) });
        } else {
            setResults({ ...finalResults, requiredAnnualInvestment: Math.round(requiredInvestment) });
        }
      }

    } else {
      const investment = values.frequency === 'yearly' ? values.investmentAmount : values.monthlyInvestment;
      const result = calculatePpf(values, investment);
      setResults(result);
    }
  };

  return (
    <section className="container grid grid-cols-1 gap-8 pb-16 lg:grid-cols-3">
      <div className="lg:col-span-1">
        <Card className="sticky top-20 shadow-lg">
          <CardContent className="p-6">
            <CalculatorForm onSubmit={handleCalculate} />
          </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-2">
        {results ? (
          <div className="flex flex-col gap-8">
            <Results results={results} />
            <YearWiseTable details={results.yearWiseDetails} />
          </div>
        ) : (
          <div className="flex h-full min-h-[500px] items-center justify-center rounded-lg border-2 border-dashed bg-card">
            <div className="text-center text-muted-foreground">
              <p className="text-lg font-semibold">Your results will appear here.</p>
              <p>Fill out the form and click "Calculate".</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

    