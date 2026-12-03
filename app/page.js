import { pageMetadata } from '@/lib/seo';
import { faqSchema } from '@/lib/faqSchema';
import JsonLd from '@/components/JsonLd';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Solution from '@/components/Solution';
import Portfolio from '@/components/Portfolio';
import HowItWorks from '@/components/HowItWorks';
import WhyBeelio from '@/components/WhyBeelio';
import CTASection from '@/components/CTASection';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';
import Chatbot from '@/components/Chatbot';

export const metadata = pageMetadata({
  title: 'Beelio Technologies | Software & AI Product Engineering',
  description:
    'Beelio is a product engineering company building custom software and practical AI products for ambitious teams, from Kampala and across Africa.',
  absoluteTitle: true,
});

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <Header />
      <main>
        <Hero />
        <Solution />
        <Portfolio />
        <HowItWorks />
        <WhyBeelio />
        <FAQ />
        <CTASection />
      </main>
      <Footer />
      <Chatbot />
    </>
  );
}