import { Calculator } from './_components/calculator';
import { Faq } from './_components/faq';
import { Footer } from './_components/footer';
import { Header } from './_components/header';
import { HeroSection } from './_components/hero-section';
import { StructuredData } from './_components/structured-data';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <StructuredData />
      <Header />
      <main className="flex-1">
        <HeroSection />
        <Calculator />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
