import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Services from '@/components/sections/Services';
import WhySymplyn from '@/components/sections/WhySymplyn';
import Process from '@/components/sections/Process';
import Portfolio from '@/components/sections/Portfolio';
import CTA from '@/components/sections/CTA';
import FAQ from '@/components/sections/FAQ';
import Contact from '@/components/sections/Contact';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function Home() {
  useScrollReveal();

  return (
    <>
      <Hero />
      <About />
      <Services />
      <WhySymplyn />
      <Process />
      <Portfolio />
      <CTA />
      <FAQ />
      <Contact />
    </>
  );
}
