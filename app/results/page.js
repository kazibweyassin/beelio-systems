import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";

export const metadata = pageMetadata({
  title: "Measuring Product Outcomes",
  description:
    "How Beelio defines success for custom software and AI product engagements against agreed product goals, not generic promises.",
  path: "/results",
  keywords: [
    "software product outcomes",
    "software project success measures",
    "AI product evaluation",
    "software development goals",
  ],
});

const outcomeAreas = [
  {
    title: "Product adoption",
    description:
      "Are the intended users able to find value and complete the tasks the product was built for?",
  },
  {
    title: "Operational fit",
    description:
      "Does the software work with the real process, tools, and constraints of the team using it?",
  },
  {
    title: "Technical quality",
    description:
      "Can the product be operated, maintained, and extended as requirements change?",
  },
];

export default function ResultsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Product outcomes", href: "/results" },
        ])}
      />
      <Header />
      <main className="bg-[#080e1a] pt-36 text-white">
        <section className="mx-auto max-w-7xl px-4 pb-20">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-electric">
            How we measure success
          </p>
          <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            Build for outcomes, not vanity metrics.
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-7 text-white/55 md:text-lg">
            Each product has a different job. We define what success means for
            your users and team before delivery, then evaluate the work against
            those goals. We don’t use generic uplift claims as a substitute for
            evidence.
          </p>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {outcomeAreas.map((area, index) => (
              <article
                key={area.title}
                className="border-t border-white/15 py-6"
              >
                <p className="font-mono text-xs text-electric">
                  0{index + 1}
                </p>
                <h2 className="mt-5 text-xl font-semibold">{area.title}</h2>
                <p className="mt-3 text-sm leading-6 text-white/50">
                  {area.description}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-5 text-xs leading-5 text-white/35">
            Client-specific results are shared only with permission and
            supporting context.
          </p>
        </section>
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
