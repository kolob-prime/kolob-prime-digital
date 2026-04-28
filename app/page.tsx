import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Services } from '@/components/Services';
import { WhatWeBuild } from '@/components/WhatWeBuild';
import { WhyUs } from '@/components/WhyUs';
import { HowWeWork } from '@/components/HowWeWork';
import { FAQ } from '@/components/FAQ';
import { FinalCTA } from '@/components/FinalCTA';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <Services />
      <WhatWeBuild />
      <WhyUs />
      <HowWeWork />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}
