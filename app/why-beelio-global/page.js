import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import Header from "@/components/Header";
import WhyBeelio from "@/components/WhyBeelio";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export const metadata = pageMetadata({
  title: "Why Beelio | Product Engineering Partner",
  description:
    "Beelio brings product thinking, custom software engineering, and practical AI integration together to help teams move products forward.",
  path: "/why-beelio-global",
  keywords: [
    "software product engineering partner",
    "custom software company Uganda",
    "AI product engineering Africa",
    "digital product development",
  ],
});

export default function WhyBeelioGlobal() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Why Beelio", href: "/why-beelio-global" },
        ])}
      />
      <Header />
      <main>
        <section className="bg-[#080e1a] px-4 pb-8 pt-36 text-white">
          <div className="mx-auto max-w-7xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-electric">
              Why Beelio
            </p>
            <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              An engineering partner for what comes next.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/55 md:text-lg">
              From a new product idea to software that needs to evolve, we
              connect the product decisions and engineering work needed to move
              forward.
            </p>
          </div>
        </section>
        <WhyBeelio />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
