import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Services } from '@/components/Services';
import { Work } from '@/components/Work';
import { Pricing } from '@/components/Pricing';
import { WhyUs } from '@/components/WhyUs';
import { FinalCTA } from '@/components/FinalCTA';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <Services />
      <Work />
      <Pricing />
      <WhyUs />
      <FinalCTA />
      <Footer />
    </main>
  );
}
