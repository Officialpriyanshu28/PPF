
'use client'

import React from 'react';

// This component is not rendered to the DOM but is used for SEO.
// It provides structured data that helps search engines understand the content of the page.

const faqData = [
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
    },
    {
      question: 'क्या पीपीएफ 2024 के लिए एक अच्छा निवेश विकल्प है?',
      answer: 'हां। अपने संप्रभु समर्थन, ईईई कर की स्थिति और प्रतिस्पर्धी पीपीएफ ब्याज दर के कारण, यह भारत में सबसे सुरक्षित और सबसे विश्वसनीय दीर्घकालिक बचत विकल्पों में से एक बना हुआ है।',
    },
    {
      question: 'क्या मैं अपने नाबालिग बच्चे के नाम पर पी. पी. एफ. खाता खोल सकता हूँ?',
      answer: 'हां, एक अभिभावक नाबालिग में खाता खोल सकता है। लेकिन ₹ 1.5 लाख की संयुक्त वार्षिक योगदान सीमा माता-पिता और बच्चे दोनों के खातों के लिए लागू है।',
    },
    {
      question: 'पीपीएफ ब्याज दर कितनी बार बदलती है?',
      answer: 'वित्त मंत्रालय द्वारा ब्याज दर की जांच और घोषणा तिमाही आधार पर की जाती है।',
    },
    {
        question: 'क्या पूरी पीपीएफ परिपक्वता राशि कर से मुक्त है?',
        answer: 'हां। पीपीएफ को यहां सबसे अधिक लाभ मिलता है। ब्याज सहित पूरी परिपक्वता राशि कर-मुक्त है।',
    },
    {
        question: 'अगर मैं ₹500 का न्यूनतम वार्षिक योगदान नहीं देता तो क्या होगा?',
        answer: 'आपका खाता बंद कर दिया गया है। इसे बहाल करने के लिए आपको प्रत्येक चूक किए गए वर्ष के लिए ₹50 का जुर्माना देना होगा, साथ ही चूक किए गए वर्षों के लिए न्यूनतम ₹500 का योगदान देना होगा।',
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

