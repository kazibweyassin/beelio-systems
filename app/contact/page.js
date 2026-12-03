import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import Header from '../../components/Header';
import CTASection from '../../components/CTASection';
import Footer from '../../components/Footer';
import Chatbot from '../../components/Chatbot';

export const metadata = pageMetadata({
  title: 'Contact Beelio | Start a Software Project',
  description:
    'Talk with Beelio about custom software, AI product development, or improving an existing platform.',
  path: '/contact',
  keywords: [
    'contact software developer',
    'software development consultation',
    'AI product development inquiry',
    'custom software inquiry',
  ],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', href: '/' },
          { name: 'Contact', href: '/contact' },
        ])}
      />
      <Header />
      <main>
      <div className="bg-[#080e1a] px-4 pb-8 pt-36 text-center">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-electric">Start a conversation</p>
        <h1 className="mx-auto max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
          What are you looking to build?
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/55 md:text-lg">
          Tell us about the product, opportunity, or system you want to improve.
          We’ll discuss whether Beelio is the right partner and what a sensible
          next step looks like.
        </p>
      </div>
      <CTASection />
      </main>
      <Footer />
      <Chatbot />
    </>
  );
}