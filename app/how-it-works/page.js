import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import Header from '../../components/Header';
import HowItWorks from '../../components/HowItWorks';
import WhyBeelio from '../../components/WhyBeelio';
import CTASection from '../../components/CTASection';
import Footer from '../../components/Footer';
import Chatbot from '../../components/Chatbot';

export const metadata = pageMetadata({
  title: 'How We Build Software | Product Engineering Process',
  description:
    'Understand Beelio’s collaborative product engineering process: problem discovery, product scope, design and development, validation, and launch.',
  path: '/how-it-works',
  keywords: [
    'software development process',
    'software product development process',
    'custom software product development',
    'software delivery methodology',
    'enterprise software development',
    'how software is built',
  ],
});

export default function HowItWorksPage() {
  return (
    <main>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', href: '/' },
          { name: 'How It Works', href: '/how-it-works' },
        ])}
      />
      <Header />
      <div className="bg-[#080e1a] px-4 pb-8 pt-36 text-center">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-electric">Our process</p>
        <h1 className="mx-auto max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
          From first questions to <span className="text-electric">product delivery.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/55 md:text-lg">
          A collaborative process that makes the problem, decisions, and
          milestones clear throughout the work.
        </p>
      </div>
      <HowItWorks />
      <WhyBeelio />
      <CTASection />
      <Footer />
      <Chatbot />
    </main>
  );
}