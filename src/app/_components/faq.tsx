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
  let faqs: { question: string; answer: string }[] = [];
  try {
    const response = await generatePpfFaq({ topic: 'Public Provident Fund in India' });
    faqs = parseFaqMarkdown(response.faq);
  } catch (error) {
    console.error("Failed to generate FAQ:", error);
    faqs = [
        {
            question: "What is PPF?",
            answer: "The Public Provident Fund (PPF) is a long-term investment scheme backed by the Indian government, which offers an attractive interest rate and tax benefits."
        },
        {
            question: "What are the tax benefits of PPF?",
            answer: "PPF enjoys an Exempt-Exempt-Exempt (EEE) status. This means the investment, interest earned, and maturity amount are all tax-free."
        },
        {
            question: "What are the rules for partial withdrawal from PPF?",
            answer: "Partial withdrawal from a PPF account is allowed from the 7th financial year onwards. The amount you can withdraw is limited to 50% of the balance at the end of the 4th year preceding the year of withdrawal, or 50% of the balance at the end of the preceding year, whichever is lower."
        }
    ];
  }

  if (!faqs.length) {
    return null;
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
                    <AccordionContent className="text-base text-muted-foreground whitespace-pre-line">
                        {faq.answer}
                    </AccordionContent>
                    </AccordionItem>
                ))}
                </Accordion>
            </div>
        </div>
    </section>
  );
}
