export function Footer() {
  return (
    <footer className="border-t">
      <div className="container space-y-4 py-8 text-center text-xs text-muted-foreground md:text-sm">
        <div>
            <p className="font-bold">Disclaimer (डिस्क्लेमर)</p>
            <p>
            This calculator provides an estimate based on the current interest rate and PPF rules. The actual maturity amount may vary as the interest rates are subject to change by the government every quarter. Please consult a financial advisor for accurate financial planning.
            </p>
        </div>
        <div>
            <p>
            यह कैलकुलेटर वर्तमान ब्याज दर और पीपीएफ नियमों के आधार पर एक अनुमान प्रदान करता है। वास्तविक परिपक्वता राशि भिन्न हो सकती है क्योंकि ब्याज दरें हर तिमाही में सरकार द्वारा परिवर्तन के अधीन हैं। सटीक वित्तीय योजना के लिए कृपया किसी वित्तीय सलाहकार से परामर्श लें।
            </p>
        </div>
        <p className="pt-4">© {new Date().getFullYear()} Samriddhi Sahayak. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
