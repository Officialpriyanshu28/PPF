import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Lightbulb } from 'lucide-react';

export function Faq() {
  const englishFaqs = [
    {
      question: "Why do you need a PPF investment calculator?",
      answer: "PPF scheme is a long-term investment, which grows at compound interest for at least 15 years. Using hand-drawn calculations for so long is pointless and error-prone. Important advantages of using a special PPF tool are:",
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

  const hindiFaqs = [
    {
        question: "पीपीएफ निवेश कैलकुलेटर की आवश्यकता क्यों है?",
        answer: "पीपीएफ योजना एक लंबे समय का निवेश है, जो कम से कम 15 वर्षों के लिए चक्रवृद्धि ब्याज पर बढ़ता है। इतने लंबे समय तक हाथ से की गई गणनाओं का उपयोग करना बेकार और गलत हो सकता है। एक विशेष पी. पी. एफ. उपकरण का उपयोग करने के बहुत लाभ हैं:",
        content: (
            <ul className="list-disc space-y-2 pl-5">
                <li><span className="font-semibold">लक्ष्य निर्धारण:</span> यह आपके निवेश को उलटने में आपकी सहायता करेगा है। एक वित्तीय लक्ष्य दर्ज करें (e.g., सेवानिवृत्ति कोष के रूप में ₹50 लाख) और पता करें कि आपको हर वर्ष कितना निवेश करना चाहिए।</li>
                <li><span className="font-semibold">सही और स्पष्ट:</span> यह आपको वर्तमान पीपीएफ ब्याज दर (जिसकी समीक्षा सरकार द्वारा तिमाही आधार पर की जाती है) को ध्यान में रखते हुए आपकी पीपीएफ हुआ राशि का सही अनुमान देता है।</li>
                <li><span className="font-semibold">चक्रवृद्धि का अनुमान:</span> वर्ष का लिस्ट बनाकर, आप अपने लिए चक्रवृद्धि के प्रभाव को पहेले से ही को देखा सकते हैं-आपका ब्याज कैसे प्राप्त करता है, जो बदले में और भी अधिक ब्याज प्राप्त करता है, और इसी तरह।</li>
            </ul>
        )
    },
    {
        question: "पी. पी. एफ. गणना के तंत्र: प्रमुख नियम जिन्हें आपको जानना जरूरी है",
        answer: "हमारे पीपीएफ ब्याज गणना उपकरण से सबसे सही उत्तर प्राप्त करने के लिए, योजना की मौलिक संरचना को जानना महत्वपूर्ण है:",
        content: (
            <ul className="list-disc space-y-2 pl-5">
                <li><span className="font-semibold">न्यूनतम कार्यकाल:</span> 15 साल (5 साल के ब्लॉक में बढ़ाया जा सकता है)।</li>
                <li><span className="font-semibold">वार्षिक योगदान सीमा:</span> न्यूनतम ₹500, अधिकतम ₹ 1,50,000।</li>
                <li><span className="font-semibold">कर की स्थिति:</span> ईईई (छूट-छूट-छूट)-मूलधन, ब्याज और परिपक्वता सभी कर से मुक्त।</li>
                <li><span className="font-semibold">लॉक-इन:</span> पैसा 15 साल के लिए बंद रहता है लेकिन 7वें वर्ष के बाद कितना निकासी संभव है।</li>
            </ul>
        )
    },
    {
        question: "पी. पी. एफ. ब्याज को अधिकतम करने के लिए नियम: महीने के नियम का पाँचवाँ",
        answer: "आपके पीपीएफ खाते पर ब्याज की गणना 5 वें दिन और महीने के अंतिम दिन के बीच उपलब्ध सबसे कम शेष राशि पर की जाती है। जादा से जादा रिटर्न के लिए, यदि आप अपनी मासिक जमा (या अपनी वार्षिक जमा) 5 अप्रैल को या उससे पहले (पूरे वर्ष के लिए) या प्रत्येक महीने की 5 तारीख को या उससे पहले (मासिक जमा के लिए) जमा करते हैं तो जमा पूरे महीने के लिए ब्याज प्राप्त करता है। 5 तारीख के बाद प्राप्त जमा केवल अगले महीने से ब्याज गणना के लिए योग्य होंगे।"
    },
    {
        question: "परिपक्वता के बाद के विकल्पों की जांच करना",
        answer: "एक बार प्रारंभिक 15 साल की अवधि समाप्त होने के बाद, आपका पीपीएफ खाता स्वचालित रूप से बंद नहीं होता है। आपके पास तीन आसान विकल्प हैं:",
        content: (
          <ul className="list-disc space-y-2 pl-5">
              <li><span className="font-semibold">योगदान के साथ विस्तार:</span> खाते को 5 साल के ब्लॉक के लिए बढ़ाएं और हर साल 1.5 लाख रुपये की सीमा तक योगदान करना जारी रखें।</li>
              <li><span className="font-semibold">योगदान के बिना विस्तार:</span> बिना किसी और योगदान को जोड़े खाते को 5 साल के ब्लॉक के लिए बढ़ाएं। आपकी वर्तमान शेष राशि ब्याज प्राप्त करती रहेगी।</li>
          </ul>
        )
    },
    {
        question: "क्या पीपीएफ 2026 के लिए एक अच्छा निवेश विकल्प है?",
        answer: "हां। अपने समर्थन, को कर की स्थिति और प्रतियोगिता पीपीएफ ब्याज दर के कारण, यह भारत में सबसे सुरक्षित और सबसे विश्वाश करने वाला लंबे समय के लिए बचत विकल्पों में से एक बना हुआ है।"
    },
    {
        question: "क्या मैं अपने 18 वर्ष से कम के बच्चे के नाम पर पी. पी. एफ. खाता खोल सकता हूँ?",
        answer: "हां, एक माता पिता 18 वर्ष से कम के बच्चे में खाता खोल सकता है। लेकिन ₹ 1.5 लाख की पूरा वार्षिक योगदान सीमा माता-पिता और बच्चे दोनों के खातों के लिए लागू है।"
    },
    {
        question: "पीपीएफ ब्याज दर कितनी बार बदलती है?",
        answer: "वित्त मंत्रालय द्वारा ब्याज दर की जांच और घोषणा तिमाही आधार पर की जाती है।"
    },
    {
        question: "क्या पूरी पीपीएफ परिपक्वता राशि कर से मुक्त है?",
        answer: "हां। पीपीएफ को यहां सबसे अधिक लाभ मिलता है। ब्याज सहित पूरी परिपक्वता राशि कर-मुक्त है।"
    },
    {
        question: "अगर मैं ₹500 का न्यूनतम वार्षिक योगदान नहीं देता तो क्या होगा?",
        answer: "आपका खाता बंद कर दिया गया है। इसे बहाल करने के लिए आपको प्रत्येक चूक किए गए वर्ष के लिए ₹50 का जुर्माना देना होगा, साथ ही चूक किए गए वर्षों के लिए न्यूनतम ₹500 का योगदान देना होगा।"
    },
  ];

  const allFaqs = [...englishFaqs, ...hindiFaqs];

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
                {allFaqs.map((faq, index) => (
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
            </div>
        </div>
    </section>
  );
}
