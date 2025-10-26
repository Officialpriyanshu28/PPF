
'use client';

import { useEffect, useState } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { generatePpfFaq } from '@/ai/flows/generate-ppf-faq';
import { Lightbulb, LoaderCircle } from 'lucide-react';

type FaqItem = {
  question: string;
  answer: string;
  content?: JSX.Element;
};

function parseFaqMarkdown(markdown: string): FaqItem[] {
    const faqs: FaqItem[] = [];
    const lines = markdown.split('\n');
    let currentFaq: FaqItem | null = null;
  
    for (const line of lines) {
      if (line.startsWith('**Q:')) {
        if (currentFaq) {
          faqs.push(currentFaq);
        }
        currentFaq = {
          question: line.replace('**Q:**', '').trim(),
          answer: '',
        };
      } else if (line.startsWith('**A:**')) {
        if (currentFaq) {
          currentFaq.answer = line.replace('**A:**', '').trim();
        }
      } else if (currentFaq && (currentFaq.answer || currentFaq.question)) {
          if(currentFaq.answer) {
              currentFaq.answer += '\n' + line;
          }
      }
    }
  
    if (currentFaq) {
      faqs.push(currentFaq);
    }
  
    return faqs.map(faq => ({ ...faq, answer: faq.answer.trim() }));
}
  

export function Faq() {
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFaq() {
      try {
        const response = await generatePpfFaq({});
        const parsedFaqs = parseFaqMarkdown(response.faq);
        setFaqs(parsedFaqs);
      } catch (error) {
        console.error("Failed to generate FAQ, using fallback:", error);
        setFaqs(fallbackFaqs);
      } finally {
        setLoading(false);
      }
    }
    fetchFaq();
  }, []);

  const fallbackFaqs: FaqItem[] = [
    {
      question: 'What is PPF?',
      answer: 'The Public Provident Fund (PPF) is a long-term investment scheme backed by the Indian government, which offers an attractive interest rate and tax benefits.',
    },
    {
      question: 'What are the tax benefits of PPF?',
      answer: 'PPF enjoys an Exempt-Exempt-Exempt (EEE) status. This means the investment, interest earned, and maturity amount are all tax-free.',
    },
    {
      question: 'What are the rules for partial withdrawal from PPF?',
      answer: 'Partial withdrawal from a PPF account is allowed from the 7th financial year onwards. The amount you can withdraw is limited to 50% of the balance at the end of the 4th year preceding the year of withdrawal, or 50% of the balance at the end of the preceding year, whichever is lower.',
    },
  ];

  const displayFaqs = faqs.length > 0 ? faqs : fallbackFaqs;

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
          {loading ? (
            <div className="mt-8 flex justify-center">
              <LoaderCircle className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <Accordion type="single" collapsible className="mt-8 w-full">
              {displayFaqs.map((faq, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger className="text-left font-semibold hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="space-y-4 text-base text-muted-foreground">
                    <p className="whitespace-pre-line">{faq.answer}</p>
                    {faq.content}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          )}
        </div>
      </div>
    </section>
  );
}

    