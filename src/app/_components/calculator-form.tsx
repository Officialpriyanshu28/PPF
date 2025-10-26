
"use client";

import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Calculator, Info, Target, Banknote, Calendar, Repeat, Percent, Briefcase } from 'lucide-react';

export const formSchema = z.object({
  calculationMode: z.enum(['maturity', 'goal']).default('maturity'),
  investmentAmount: z.number().min(500, "Minimum investment is ₹500").max(150000, "Maximum investment is ₹1,50,000"),
  monthlyInvestment: z.number().min(42, "Minimum monthly investment is ₹42").max(12500, "Maximum monthly investment is ₹12,500"),
  targetAmount: z.number().min(100000, "Target must be at least ₹1,00,000"),
  frequency: z.enum(['yearly', 'monthly']).default('yearly'),
  tenure: z.number().default(15),
  interestRate: z.number().min(0).default(7.1),
  investBefore5th: z.boolean().default(true),
  extensionOption: z.enum(['with', 'without']).default('with'),
}).refine(data => {
    if (data.frequency === 'yearly' && data.calculationMode === 'maturity') {
        return data.investmentAmount >= 500 && data.investmentAmount <= 150000;
    }
    return true;
}, {
    message: "Annual investment must be between ₹500 and ₹1,50,000",
    path: ["investmentAmount"],
}).refine(data => {
    if (data.frequency === 'monthly' && data.calculationMode === 'maturity') {
        return data.monthlyInvestment * 12 >= 500 && data.monthlyInvestment * 12 <= 150000 && data.monthlyInvestment >= 42 && data.monthlyInvestment <= 12500;
    }
    return true;
}, {
    message: "Monthly investment must be between ~₹42 and ₹12,500, and total annual investment should not exceed ₹1,50,000.",
    path: ["monthlyInvestment"],
});


type CalculatorFormProps = {
  onSubmit: (values: z.infer<typeof formSchema>) => void;
};

export function CalculatorForm({ onSubmit }: CalculatorFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      calculationMode: 'maturity',
      investmentAmount: 50000,
      monthlyInvestment: 5000,
      targetAmount: 5000000,
      frequency: 'yearly',
      tenure: 15,
      interestRate: 7.1,
      investBefore5th: true,
      extensionOption: 'with',
    },
  });

  const calculationMode = form.watch('calculationMode');
  const tenure = form.watch('tenure');
  const frequency = form.watch('frequency');

  function onFormSubmit(values: z.infer<typeof formSchema>) {
    onSubmit(values);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onFormSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="calculationMode"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel>Calculation Mode</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="grid grid-cols-2 gap-4"
                >
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="maturity" />
                    </FormControl>
                    <FormLabel className="font-normal flex items-center">
                     <Calculator className="mr-2 h-4 w-4" /> Maturity
                    </FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="goal" />
                    </FormControl>
                    <FormLabel className="font-normal flex items-center">
                      <Target className="mr-2 h-4 w-4"/> Goal
                    </FormLabel>
                  </FormItem>
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        {calculationMode === 'maturity' && (
          <>
            {frequency === 'yearly' ? (
              <FormField
                control={form.control}
                name="investmentAmount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center"><Banknote className="mr-2 h-4 w-4 text-primary" />Annual Investment</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} onChange={e => field.onChange(parseInt(e.target.value, 10) || 0)} />
                    </FormControl>
                    <FormDescription>Min: ₹500, Max: ₹1,50,000.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            ) : (
              <FormField
                control={form.control}
                name="monthlyInvestment"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center"><Banknote className="mr-2 h-4 w-4 text-primary" />Monthly Investment</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} onChange={e => field.onChange(parseInt(e.target.value, 10) || 0)} />
                    </FormControl>
                    <FormDescription>Min: ~₹42, Max: ₹12,500.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}
          </>
        )}

        {calculationMode === 'goal' && (
          <FormField
            control={form.control}
            name="targetAmount"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="flex items-center"><Target className="mr-2 h-4 w-4 text-primary"/>Target Amount</FormLabel>
                <FormControl>
                  <Input type="number" {...field} onChange={e => field.onChange(parseInt(e.target.value, 10) || 0)} />
                </FormControl>
                  <FormDescription>Your desired maturity amount.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
        
        <FormField
          control={form.control}
          name="frequency"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center"><Repeat className="mr-2 h-4 w-4 text-primary"/>Investment Frequency</FormLabel>
               <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="grid grid-cols-2 gap-4"
                >
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="yearly" />
                    </FormControl>
                    <FormLabel className="font-normal">
                      Yearly
                    </FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="monthly" />
                    </FormControl>
                    <FormLabel className="font-normal">
                      Monthly
                    </FormLabel>
                  </FormItem>
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="tenure"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center"><Calendar className="mr-2 h-4 w-4 text-primary"/>Tenure (in years)</FormLabel>
              <Select onValueChange={(value) => field.onChange(Number(value))} defaultValue={String(field.value)}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select tenure" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {[15, 20, 25, 30, 35, 40].map(year => <SelectItem key={year} value={String(year)}>{year} years</SelectItem>)}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        {tenure > 15 && (
            <FormField
            control={form.control}
            name="extensionOption"
            render={({ field }) => (
                <FormItem>
                    <FormLabel className="flex items-center"><Briefcase className="mr-2 h-4 w-4 text-primary" />Extension Option (after 15 years)</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Select extension option" />
                            </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            <SelectItem value="with">With fresh contributions</SelectItem>
                            <SelectItem value="without">Without any contribution</SelectItem>
                        </SelectContent>
                    </Select>
                    <FormMessage />
                </FormItem>
            )}
            />
        )}

        <FormField
          control={form.control}
          name="interestRate"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center"><Percent className="mr-2 h-4 w-4 text-primary"/>Interest Rate (% p.a.)</FormLabel>
              <FormControl>
                <Input type="number" step="0.01" {...field} onChange={e => field.onChange(parseFloat(e.target.value) || 0)} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Alert>
          <Info className="h-4 w-4" />
          <AlertTitle>Heads Up!</AlertTitle>
          <AlertDescription>
            PPF interest rates can change quarterly. This calculation is an estimate based on the current rate.
          </AlertDescription>
        </Alert>

        {frequency === 'monthly' && (
          <FormField
            control={form.control}
            name="investBefore5th"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                <div className="space-y-0.5">
                  <FormLabel>Invest before 5th of month?</FormLabel>
                  <FormDescription>
                    Maximizes your monthly interest.
                  </FormDescription>
                </div>
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
              </FormItem>
            )}
          />
        )}

        <Button type="submit" className="w-full">
          <Calculator className="mr-2 h-4 w-4" /> Calculate
        </Button>
      </form>
    </Form>
  );
}

    