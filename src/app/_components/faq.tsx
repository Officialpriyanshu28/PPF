
'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Lightbulb } from 'lucide-react';
import { Table, TableBody, TableCell, TableRow, TableHead, TableHeader } from '@/components/ui/table';

type FaqItem = {
  question: string;
  answer?: string;
  content?: JSX.Element;
};

export function Faq() {
  const faqs: FaqItem[] = [
    {
        question: 'Why is a PPF Investment Calculator Needed?',
        content: (
            <div className="space-y-4">
                <p>The PPF scheme is a long-term investment, growing at compound interest for at least 15 years. Making use of manual calculations for such a long time is wasteful and error-prone. Employing a specialized PPF tool has important benefits:</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Goal Setting:</strong> It assists you in reverse-engineering your investment. Enter a financial target (e.g., ₹50 Lakhs as retirement corpus) and know exactly how much you must invest per year.</li>
                    <li><strong>Accuracy and Clarity:</strong> It gives you an accurate estimate of your PPF Maturity Amount considering the current PPF Interest Rate (which is reviewed by the government quarterly).</li>
                    <li><strong>Visualization of Compounding:</strong> By creating a year-wise statement, you can see for yourself the phenomenal impact of compounding—how your interest earns interest, which in turn earns even more interest, and so on.</li>
                </ul>
            </div>
        )
    },
    {
        question: 'The Mechanics of PPF Calculation: Key Rules You Need to Know',
        content: (
            <div className="space-y-4">
                <p>In order to derive the most accurate answer from our PPF Interest Calculation tool, it is important to know the fundamental structure of the scheme:</p>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>PPF Scheme Parameters</TableHead>
                            <TableHead>Details</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        <TableRow>
                            <TableCell>Minimum Tenure</TableCell>
                            <TableCell>15 Years (extendable in 5-year blocks)</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell>Annual Contribution Limits</TableCell>
                            <TableCell>Minimum ₹500, Maximum ₹1,50,000</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell>Tax Status</TableCell>
                            <TableCell>EEE (Exempt-Exempt-Exempt) – Principal, Interest, and Maturity all free from tax.</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell>Lock-in</TableCell>
                            <TableCell>Money is locked in for 15 years but partial withdrawal is possible after the 7th year.</TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </div>
        )
    },
    {
        question: 'The Golden Rule for Maximizing PPF Interest: The 5th of the Month Rule',
        content: (
            <div className="space-y-4">
                <p>This is the single most important fact that distinguishes a good calculator from an excellent one. The interest on your PPF account is calculated on the lowest balance available between the 5th day and the last day of the month.</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Returns Maximized:</strong> If you deposit your monthly deposit (or your yearly deposit) on or before the 5th of April (for a full year) or on or before the 5th of each month (for monthly deposits), the deposit earns interest for the whole month.</li>
                    <li>Deposits received after the 5th will only qualify from the next month for the interest calculation.</li>
                </ul>
                <p>Our Online PPF Calculator also needs to have a provision for considering this regulation, providing you with an highly optimized calculation of your entire income.</p>
            </div>
        )
    },
    {
        question: 'Investigating Post-Maturity Options',
        content: (
            <div className="space-y-4">
                <p>Once the initial 15-year period ends, your PPF account does not automatically close. You have three easy options:</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Extension with Contribution:</strong> Extend the account for a block of 5 years and continue contributing till the ₹1.5 Lakh limit every year.</li>
                    <li><strong>Extension Without Contribution:</strong> Extend the account for a block of 5 years without adding any more contributions. Your current balance will keep earning interest.</li>
                </ul>
                <p>Compare the returns from Option 2 and Option 3 using our tool to make the right decision for your next block of finances.</p>
            </div>
        )
    },
    {
      question: 'Is PPF a good investment choice for 2024?',
      answer: 'Yes. Due to its sovereign support, EEE tax status, and competitive PPF Interest Rate, it remains one of the safest and most reliable long-term savings options in India.',
    },
    {
      question: "Can I open a PPF account in my minor child's name?",
      answer: "Yes, a guardian can open an account in a minor. But the joint annual contribution limit of ₹1.5 Lakh is applicable for both the parent and child accounts.",
    },
    {
      question: 'How frequently does the PPF Interest Rate change?',
      answer: 'The interest rate is examined and announced quarterly by the Ministry of Finance.',
    },
    {
        question: 'Is the entire PPF Maturity Amount exempt from tax?',
        answer: 'Yes. PPF gets the maximum advantage here. The entire maturity amount, including interest, is tax-exempt.',
    },
    {
        question: 'What happens if I miss the minimum annual contribution of ₹500?',
        answer: "Your account is 'discontinued.' You have to pay a penalty of ₹50 for every defaulted year, along with the minimum of ₹500 contribution for defaulted years, in order to restore it.",
    }
  ];

  return (
    <section className="bg-secondary">
      <div className="container py-16 md:py-24">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <Lightbulb className="mx-auto h-8 w-8 text-primary" />
            <h2 className="mt-4 text-center font-headline text-3xl font-bold">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-muted-foreground">
              Get answers to common questions about PPF.
            </p>
          </div>
          <div className="mt-8">
              <h3 className="font-headline text-2xl font-bold">PPF Calculator: Tap the Potential of Your Investment at a Click</h3>
              <p className="mt-2 text-muted-foreground">
                  Do you want to invest in a secure, government-guaranteed, and tax-free investment vehicle in India? The Public Provident Fund (PPF) is usually the favorite among astute investors. But the actual challenge is to calculate precisely the amount your savings will increase in the required 15-year period. That is where our sophisticated PPF Calculator India is helpful! Our Online PPF Calculator will make difficult compound interest calculations easy for you, presenting you with a clear year-by-year picture of how wealthy you will be in the future.
              </p>
          </div>
          <Accordion type="single" collapsible className="mt-8 w-full">
              {faqs.map((faq, index) => (
              <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger className="text-left font-semibold hover:no-underline">
                  {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="space-y-4 text-base text-muted-foreground">
                    {faq.answer && <p className="whitespace-pre-line">{faq.answer}</p>}
                    {faq.content}
                  </AccordionContent>
              </AccordionItem>
              ))}
          </Accordion>
          <div className="mt-8 text-center">
              <h3 className="font-headline text-2xl font-bold">Conclusion</h3>
              <p className="mt-2 text-muted-foreground">
              The Public Provident Fund is an anchor of prudent, tax-saving financial planning in India. With our powerful yet easy-to-use PPF Calculator, you are not just making a guesswork estimate of returns; you are designing your financial future. Start your PPF Calculation process today and watch your money multiply in the years to come!
              </p>
          </div>
        </div>
      </div>
    </section>
  );
}
