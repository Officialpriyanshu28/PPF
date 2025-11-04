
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

  const faqsHindi: FaqItem[] = [
    {
        question: 'पीपीएफ निवेश कैलकुलेटर की आवश्यकता क्यों है?',
        content: (
            <div className="space-y-4">
                <p>पीपीएफ योजना एक दीर्घकालिक निवेश है, जो कम से-कम 15 वर्षों के लिए चक्रवृद्धि ब्याज पर बढ़ता है। इतने लंबे समय तक हाथ से की गई गणनाओं का उपयोग करना व्यर्थ और त्रुटि-प्रवण है। एक विशेष पी. पी. एफ. उपकरण का उपयोग करने के महत्वपूर्ण लाभ हैं:</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li><strong>लक्ष्य निर्धारण:</strong> यह आपके निवेश को उलटने में आपकी सहायता करता है। एक वित्तीय लक्ष्य दर्ज करें (e.g., सेवानिवृत्ति कोष के रूप में ₹50 लाख) और पता करें कि आपको प्रति वर्ष कितना निवेश करना चाहिए।</li>
                    <li><strong>सटीकता और स्पष्टता:</strong> यह आपको वर्तमान पीपीएफ ब्याज दर (जिसकी समीक्षा सरकार द्वारा तिमाही आधार पर की जाती है) को ध्यान में रखते हुए आपकी पीपीएफ परिपक्वता राशि का सटीक अनुमान देता है।</li>
                    <li><strong>चक्रवृद्धि की कल्पना:</strong> वर्षवार विवरण बनाकर, आप अपने लिए चक्रवृद्धि के अभूतपूर्व प्रभाव को देख सकते हैं-आपका ब्याज ब्याज कैसे अर्जित करता है, जो बदले में और भी अधिक ब्याज अर्जित करता है, और इसी तरह।</li>
                </ul>
            </div>
        )
    },
    {
        question: 'पी. पी. एफ. गणना के तंत्रः प्रमुख नियम जिन्हें आपको जानना आवश्यक है',
        content: (
            <div className="space-y-4">
                <p>हमारे पीपीएफ ब्याज गणना उपकरण से सबसे सटीक उत्तर प्राप्त करने के लिए, योजना की मौलिक संरचना को जानना महत्वपूर्ण हैः</p>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>पीपीएफ योजना पैरामीटर</TableHead>
                            <TableHead>विवरण</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        <TableRow>
                            <TableCell>न्यूनतम कार्यकाल</TableCell>
                            <TableCell>15 साल (5 साल के ब्लॉक में बढ़ाया जा सकता है)</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell>वार्षिक योगदान सीमा</TableCell>
                            <TableCell>न्यूनतम ₹500, अधिकतम ₹ 1,50,000</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell>कर की स्थिति</TableCell>
                            <TableCell>ईईई (छूट-छूट-छूट)-मूलधन, ब्याज और परिपक्वता सभी कर से मुक्त।</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell>लॉक-इन</TableCell>
                            <TableCell>पैसा 15 साल के लिए बंद रहता है लेकिन 7वें वर्ष के बाद आंशिक निकासी संभव है।</TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </div>
        )
    },
    {
        question: 'पी. पी. एफ. ब्याज को अधिकतम करने के लिए स्वर्ण नियमः महीने के नियम का पाँचवाँ',
        content: (
            <div className="space-y-4">
                <p>यह एकमात्र सबसे महत्वपूर्ण तथ्य है जो एक अच्छे कैलकुलेटर को एक उत्कृष्ट कैलकुलेटर से अलग करता है। आपके पीपीएफ खाते पर ब्याज की गणना 5वें दिन और महीने के अंतिम दिन के बीच उपलब्ध सबसे कम शेष राशि पर की जाती है।</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li><strong>अधिकतम रिटर्न:</strong> यदि आप अपनी मासिक जमा (या अपनी वार्षिक जमा) 5 अप्रैल को या उससे पहले (पूरे वर्ष के लिए) या प्रत्येक महीने की 5 तारीख को या उससे पहले (मासिक जमा के लिए) जमा करते हैं तो जमा पूरे महीने के लिए ब्याज अर्जित करता है।</li>
                    <li>5 तारीख के बाद प्राप्त जमा केवल अगले महीने से ब्याज गणना के लिए योग्य होंगे।</li>
                </ul>
                <p>हमारे ऑनलाइन पीपीएफ कैलकुलेटर में भी इस विनियमन पर विचार करने के लिए एक प्रावधान होना चाहिए, जो आपको आपकी पूरी आय की अत्यधिक अनुकूलित गणना प्रदान करता है।</p>
            </div>
        )
    },
    {
        question: 'परिपक्वता के बाद के विकल्पों की जांच करना',
        content: (
            <div className="space-y-4">
                <p>एक बार प्रारंभिक 15 साल की अवधि समाप्त होने के बाद, आपका पीपीएफ खाता स्वचालित रूप से बंद नहीं होता है। आपके पास तीन आसान विकल्प हैं:</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li><strong>योगदान के साथ विस्तार:</strong> खाते को 5 साल के ब्लॉक के लिए बढ़ाएं और हर साल 1.5 लाख रुपये की सीमा तक योगदान करना जारी रखें।</li>
                    <li><strong>योगदान के बिना विस्तार:</strong> बिना किसी और योगदान को जोड़े खाते को 5 साल के ब्लॉक के लिए बढ़ाएं। आपकी वर्तमान शेष राशि ब्याज अर्जित करती रहेगी।</li>
                </ul>
                <p>अपने अगले वित्त खंड के लिए सही निर्णय लेने के लिए हमारे उपकरण का उपयोग करके विकल्प 2 और विकल्प 3 से रिटर्न की तुलना करें।</p>
            </div>
        )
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
          <div className="mt-8 prose max-w-none prose-h3:font-headline prose-h3:text-2xl prose-h3:font-bold prose-p:text-muted-foreground prose-strong:text-foreground">
              <h3>PPF Calculator: Tap the Potential of Your Investment at a Click</h3>
              <p>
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

          <div className="mt-16">
            <div className="text-center">
                <h2 className="mt-4 text-center font-headline text-3xl font-bold">
                अक्सर पूछे जाने वाले प्रश्न
                </h2>
                <p className="mt-2 text-muted-foreground">
                पीपीएफ के बारे में सामान्य प्रश्नों के उत्तर प्राप्त करें।
                </p>
            </div>
            <div className="mt-8 prose max-w-none prose-h3:font-headline prose-h3:text-2xl prose-h3:font-bold prose-p:text-muted-foreground prose-strong:text-foreground">
                <h3>पी. पी. एफ. कैलकुलेटरः एक क्लिक पर अपने निवेश की क्षमता पर टैप करें</h3>
                <p>
                क्या आप भारत में एक सुरक्षित, सरकार द्वारा गारंटीकृत और कर-मुक्त निवेश वाहन में निवेश करना चाहते हैं? सार्वजनिक भविष्य निधि (पी. पी. एफ.) आमतौर पर चतुर निवेशकों के बीच पसंदीदा है। लेकिन वास्तविक चुनौती यह गणना करना है कि आवश्यक 15 साल की अवधि में आपकी बचत कितनी बढ़ेगी। यही वह जगह है जहाँ हमारा परिष्कृत पीपीएफ कैलकुलेटर इंडिया सहायक है! हमारा ऑनलाइन पी. पी. एफ. कैलकुलेटर आपके लिए कठिन चक्रवृद्धि ब्याज की गणना को आसान बना देगा, जो आपको भविष्य में आप कितने अमीर होंगे, इसकी साल-दर-साल स्पष्ट तस्वीर प्रस्तुत करेगा।
                </p>
            </div>
            <Accordion type="single" collapsible className="mt-8 w-full">
                {faqsHindi.map((faq, index) => (
                <AccordionItem value={`item-hindi-${index}`} key={index}>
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
          </div>
          <div className="mt-16 text-center">
              <h3 className="font-headline text-2xl font-bold">Conclusion</h3>
              <p className="mt-2 text-muted-foreground">
              The Public Provident Fund is an anchor of prudent, tax-saving financial planning in India. With our powerful yet easy-to-use PPF Calculator, you are not just making a guesswork estimate of returns; you are designing your financial future. Start your PPF Calculation process today and watch your money multiply in the years to come!
              </p>
          </div>
          <div className="mt-8 text-center">
              <h3 className="font-headline text-2xl font-bold">निष्कर्ष</h3>
              <p className="mt-2 text-muted-foreground">
              सार्वजनिक भविष्य निधि भारत में विवेकपूर्ण, कर-बचत वित्तीय योजना का एक आधार है। हमारे शक्तिशाली लेकिन उपयोग में आसान पीपीएफ कैलकुलेटर के साथ, आप केवल रिटर्न का अनुमान नहीं लगा रहे हैं; आप अपने वित्तीय भविष्य को डिजाइन कर रहे हैं। अपनी पी. पी. एफ. गणना प्रक्रिया आज से शुरू करें और आने वाले वर्षों में अपने पैसे को गुणा करते हुए देखें!
              </p>
          </div>
        </div>
      </div>
    </section>
  );
}

    