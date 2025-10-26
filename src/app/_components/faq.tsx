import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { generatePpfFaq } from '@/ai/flows/generate-ppf-faq';
import { Lightbulb } from 'lucide-react';

function parseFaqMarkdown(faqString: string): { question: string; answer: string }[] {
    if (!faqString) return [];

    const qaPairs = faqString.split('\n\n').filter(Boolean);
    
    return qaPairs.map(pair => {
        const lines = pair.split('\n');
        const question = lines[0]?.replace(/\*\*/g, '').replace(/Q:|Question:/i, '').trim() || '';
        const answer = lines.slice(1).join('\n').replace(/A:|Answer:/i, '').trim();
        return { question, answer };
    }).filter(item => item.question && item.answer);
}

export async function Faq() {
  let faqs: { question: string; answer: string; content?: React.ReactNode }[] = [];
  const useAiFaq = false; // Set to true to enable AI-powered FAQ

  if (useAiFaq) {
    try {
      const response = await generatePpfFaq({ topic: 'Public Provident Fund in India' });
      faqs = parseFaqMarkdown(response.faq);
    } catch (error) {
      // Fallback to hardcoded FAQs if AI fails
      console.error("Failed to generate FAQ:", error);
    }
  }

  if (faqs.length === 0) {
    faqs = [
      {
        question: "Why do you need a PPF investment calculator?",
        answer: "The PPF scheme is a long-term investment, which grows at compound interest for at least 15 years. Using hand-drawn calculations for so long is pointless and error-prone. Important advantages of using a special PPF tool are:",
        content: (
            <ul className="list-disc space-y-2 pl-5">
                <li><span className="font-semibold">Setting goals:</span> This will help you to reverse your investment. Enter a financial goal (e.g., ₹50 lakh as a retirement fund) and find out how much you should invest per year.</li>
                <li><span className="font-semibold">Accuracy and clarity:</span> It gives you an accurate estimate of your PPF maturity amount by taking into account the current PPF interest rate (which is reviewed by the government on a quarterly basis).</li>
                <li><span className="font-semibold">The concept of compounding:</span> By creating a year-wise statement, you can see the unprecedented impact of compounding for yourself - how your interest earns interest, which in turn earns even more interest, and so on.</li>
            </ul>
        )
      },
      {
        question: "What are the main rules of PPF calculation?",
        answer: "To get the most accurate answer from our PPF interest calculation tool, it is important to know the basic structure of the scheme:",
        content: (
            <ul className="list-disc space-y-2 pl-5">
                <li><span className="font-semibold">Minimum time period:</span> 15 years (extendable in blocks of 5 years).</li>
                <li><span className="font-semibold">Annual contribution limit:</span> Minimum ₹500, maximum ₹1,50,000.</li>
                <li><span className="font-semibold">Tax situation:</span> EEE (exempt-exempt-exempt) - principal, interest and maturity are all exempt from tax.</li>
                <li><span className="font-semibold">Lock-in:</span> The money remains locked for 15 years but partial withdrawal is possible after the 7th year.</li>
            </ul>
        )
      },
      {
        question: "What is the 'Fifth of the Month' rule to maximize interest?",
        answer: "The interest on your PPF account is calculated on the lowest balance available between the 5th day and the last day of the month. To get the maximum return, deposit your monthly or annual amount on or before the 5th of the month. Deposits after the 5th will earn interest only from the next month."
      },
      {
        question: "What are the options after the initial 15-year period?",
        answer: "Once the initial 15-year period is over, your PPF account is not automatically closed. You've got three easy options:",
        content: (
          <ul className="list-disc space-y-2 pl-5">
              <li><span className="font-semibold">Extension with contributions:</span> Extend the account for a block of 5 years and continue to contribute up to a limit of Rs. 1.5 lakh every year.</li>
              <li><span className="font-semibold">Extension without contribution:</span> Extend the account for a block of 5 years without adding any more contributions. Your current balance will continue to earn interest.</li>
          </ul>
        )
      },
      {
          question: "Is PPF a good investment option for 2024?",
          answer: "Yes. Due to its sovereign backing, EEE tax status and competitive PPF interest rate, it remains one of the safest and most trusted long-term savings options in India."
      },
      {
          question: "Can I open a PPF account in the name of my minor child?",
          answer: "Yes, a parent can open an account in a minor. But the combined annual contribution limit of ₹1.5 lakh is applicable for both parent and child accounts."
      },
      {
          question: "How often does the PPF interest rate change?",
          answer: "The interest rate is examined and announced by the Ministry of Finance on a quarterly basis."
      },
      {
          question: "Is the entire PPF maturity amount exempt from tax?",
          answer: "Yes. The entire maturity amount, including interest, is tax-free."
      },
      {
          question: "What happens if I don't make the minimum annual contribution of ₹500?",
          answer: "Your account is suspended. To restore it, you will have to pay a penalty of ₹50 for each defaulted year, along with a minimum contribution of ₹500 for the defaulted years."
      },
    ];
  }

  return (
    <section className="bg-secondary">
        <div className="container py-16 md:py-24">
            <div className="mx-auto max-w-3xl">
                <div className="text-center">
                    <Lightbulb className="mx-auto h-8 w-8 text-primary" />
                    <h2 className="mt-4 text-center font-headline text-3xl font-bold">
                    Frequently Asked Questions
                    </h2>
                    <p className="mt-2 text-muted-foreground">Get answers to common questions about PPF.</p>
                </div>
                <Accordion type="single" collapsible className="mt-8 w-full">
                {faqs.map((faq, index) => (
                    <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger className="text-left font-semibold hover:no-underline">
                        {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="space-y-4 text-base text-muted-foreground whitespace-pre-line">
                        <p>{faq.answer}</p>
                        {faq.content}
                    </AccordionContent>
                    </AccordionItem>
                ))}
                </Accordion>
            </div>
        </div>
    </section>
  );
}
