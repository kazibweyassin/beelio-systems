import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Portfolio from '../../components/Portfolio';
import CTASection from '../../components/CTASection';

export const metadata = pageMetadata({
  title: 'Software & AI Product Engineering Capabilities',
  description:
    'Explore the kinds of custom software products, AI-enabled experiences, and connected systems Beelio can design and build.',
  path: '/portfolio',
  keywords: [
    'software product examples',
    'custom software capabilities',
    'AI product engineering',
    'digital product development',
    'software development portfolio',
  ],
});

export default function PortfolioPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', href: '/' },
          { name: 'Portfolio', href: '/portfolio' },
        ])}
      />
      <Header />

      <main>
        <section className="bg-[#080e1a] px-4 pb-8 pt-36 text-center text-white">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-electric">
            Capabilities
          </p>
          <h1 className="mx-auto max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
            Products and systems we can help you build.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/55 md:text-lg">
            Representative project types across digital products, AI, and
            connected operations, not client case studies.
          </p>
        </section>

        <Portfolio />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}