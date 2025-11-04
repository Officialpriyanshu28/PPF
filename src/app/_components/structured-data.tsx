
'use client'

import React from 'react';

// This component is not rendered to the DOM but is used for SEO.
// It provides structured data that helps search engines understand the content of the page.

const faqData = [
    {
      question: 'Why is a PPF Investment Calculator Needed?',
      answer: 'A PPF Calculator helps in goal setting, provides accuracy in estimating maturity amount, and visualizes the power of compounding for your long-term PPF investment.'
    },
    {
      question: 'What are the key rules for PPF calculation?',
      answer: 'Key PPF rules include a minimum tenure of 15 years, annual contribution limits between ₹500 and ₹1,50,000, and an Exempt-Exempt-Exempt (EEE) tax status. Partial withdrawal is possible after the 7th year.'
    },
    {
      question: 'What is the 5th of the Month Rule for maximizing PPF interest?',
      answer: 'To maximize interest, you should deposit your contribution on or before the 5th of the month. The interest for a month is calculated on the lowest balance between the 5th and the last day.'
    },
    {
      question: 'What are the options after PPF account maturity?',
      answer: 'After 15 years, you can extend the account in 5-year blocks, either with fresh contributions or without. Your balance continues to earn interest in both cases.'
    },
    {
      question: 'Is PPF a good investment choice for 2024?',
      answer: 'Yes, with its sovereign backing, EEE tax status, and competitive interest rate, PPF remains one of the safest and most reliable long-term savings options in India.'
    },
    {
      question: 'Can I open a PPF account in my minor child\'s name?',
      answer: 'Yes, a guardian can open an account for a minor, but the combined annual contribution limit of ₹1.5 Lakh applies to both the parent and child accounts together.'
    },
    {
      question: 'How frequently does the PPF Interest Rate change?',
      answer: 'The PPF interest rate is reviewed and announced quarterly by the Ministry of Finance.'
    },
    {
      question: 'Is the entire PPF Maturity Amount exempt from tax?',
      answer: 'Yes, the entire maturity amount, including the principal and the accumulated interest, is completely tax-exempt.'
    },
    {
      question: 'What happens if I miss the minimum annual contribution of ₹500?',
      answer: 'The account becomes \'discontinued\'. To reactivate it, you must pay a penalty of ₹50 for each defaulted year, plus the minimum contribution of ₹500 for each of those years.'
    }
];

const generateFaqSchema = () => {
    return {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqData.map(item => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    };
  };

export function StructuredData() {

  const faqSchema = generateFaqSchema();

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
    />
  );
}
