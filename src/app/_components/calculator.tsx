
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

const calculateMaturity = (values: z.infer<typeof formSchema>, investment: number): CalculationResults => {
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

      if (isContributionYear) {
        depositedThisYear = Math.min(annualInvestment, 150000);
      }

      let yearlyInterest = 0;
      let yearOpeningBalance = openingBalance;
      let yearEndBalance = yearOpeningBalance;

      if (frequency === 'monthly' && isContributionYear) {
        const monthlyInvestment = depositedThisYear / 12;
        let monthOpeningBalance = yearOpeningBalance;
        for (let month = 1; month <= 12; month++) {
            let balanceForInterest = monthOpeningBalance;
            if(investBefore5th){
                balanceForInterest += monthlyInvestment;
            }
            const monthlyInterest = (balanceForInterest * (interestRate / 100)) / 12;
            yearlyInterest += monthlyInterest;
            
            if(!investBefore5th){
                 balanceForInterest += monthlyInvestment;
            }
            monthOpeningBalance += monthlyInvestment;
        }
        yearEndBalance = monthOpeningBalance;
      } else {
        const balanceForInterest = yearOpeningBalance + depositedThisYear;
        yearlyInterest = balanceForInterest * (interestRate / 100);
        yearEndBalance = balanceForInterest;
      }
      
      if(year > 15 && extensionOption === 'without') {
         yearlyInterest = yearOpeningBalance * (interestRate / 100);
         yearEndBalance = yearOpeningBalance;
      }

      totalInvested += depositedThisYear;
      totalInterest += yearlyInterest;
      const closingBalance = yearEndBalance + yearlyInterest;

      yearWiseDetails.push({
        year,
        openingBalance: Math.round(openingBalance),
        deposited: Math.round(depositedThisYear),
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

export function Calculator() {
  const [results, setResults] = useState<CalculationResults | null>(null);
  
  const handleCalculate = (values: z.infer<typeof formSchema>) => {
    if (values.calculationMode === 'goal') {
      const isMonthly = values.frequency === 'monthly';
      let low = 0;
      let high = isMonthly ? 12500 : 150000;
      let requiredInvestment = high;
      let finalResults: CalculationResults | null = null;

      // Check if target is achievable with max investment
      const maxInvestmentResults = calculateMaturity(values, high);
      if (maxInvestmentResults.maturityAmount < values.targetAmount) {
          finalResults = maxInvestmentResults;
          requiredInvestment = high;
      } else {
        for (let i = 0; i < 50; i++) { // 50 iterations for precision
          const mid = (low + high) / 2;
          const currentResults = calculateMaturity(values, mid);
          
          if (currentResults.maturityAmount >= values.targetAmount) {
            requiredInvestment = mid;
            finalResults = currentResults;
            high = mid;
          } else {
            low = mid;
          }
        }
      }
      
      if(finalResults) {
        if(isMonthly) {
            setResults({ ...finalResults, requiredMonthlyInvestment: Math.ceil(requiredInvestment) });
        } else {
            setResults({ ...finalResults, requiredAnnualInvestment: Math.ceil(requiredInvestment) });
        }
      }

    } else {
      const investment = values.frequency === 'yearly' ? values.investmentAmount : values.monthlyInvestment;
      const result = calculateMaturity(values, investment);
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
