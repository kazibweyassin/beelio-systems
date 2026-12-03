import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import Header from '../../components/Header';
import Industries from '../../components/Industries';
import CTASection from '../../components/CTASection';
import Footer from '../../components/Footer';
import Chatbot from '../../components/Chatbot';

export const metadata = pageMetadata({
  title: 'Teams We Partner With | Software & AI Product Engineering',
  description:
    'Beelio partners with product founders, growing product teams, and organizations building custom software or exploring practical AI.',
  path: '/industries',
  keywords: [
    'software product engineering teams',
    'custom software development partner',
    'AI product development partner',
    'software development company Uganda',
  ],
});

export default function IndustriesPage() {
  return (
    <main>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', href: '/' },
          { name: 'Industries', href: '/industries' },
        ])}
      />
      <Header />
      <div className="bg-[#080e1a] px-4 pb-8 pt-36 text-center">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-electric">Who we partner with</p>
        <h1 className="mx-auto max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
          Product challenges across industries.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/55 md:text-lg">
          We focus on the product, users, and problem, not a single vertical.
        </p>
      </div>
      <Industries />
      <CTASection />
      <Footer />
      <Chatbot />
    </main>
  );
}