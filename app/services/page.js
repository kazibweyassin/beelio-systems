import { pageMetadata } from "@/lib/seo";
import { servicesSchema, serviceOfferingsSchema } from "@/lib/servicesSchema";
import JsonLd from "@/components/JsonLd";
import Header from "@/components/Header";
import Solution from "@/components/Solution";
import HowItWorks from "@/components/HowItWorks";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";

export const metadata = pageMetadata({
  title: "Custom Software & AI Product Engineering",
  description:
    "Beelio plans, designs, and builds custom software products, practical AI integrations, and modernizations for ambitious teams.",
  path: "/services",
  keywords: [
    "custom software development",
    "AI product development",
    "software product engineering",
    "AI integration",
    "platform development",
    "software development Uganda",
  ],
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={[servicesSchema, serviceOfferingsSchema]} />
      <Header />
      <main>
        <section className="bg-[#080e1a] px-4 pb-8 pt-36 text-center text-white">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-electric">
            Capabilities
          </p>
          <h1 className="mx-auto max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            Build custom software.
            <br className="hidden sm:block" /> Make AI useful.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/55 md:text-lg">
            Product strategy and engineering for the first release, the next
            feature, or a system that needs to evolve.
          </p>
        </section>
        <Solution />
        <HowItWorks />
        <CTASection />
      </main>
      <Footer />
      <Chatbot />
    </>
  );
}
