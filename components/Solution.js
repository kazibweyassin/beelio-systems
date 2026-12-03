"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BrainCircuit, Code2, Layers3 } from "lucide-react";

const capabilities = [
  {
    number: "01",
    icon: Code2,
    title: "Custom software products",
    summary: "Build the product your roadmap calls for.",
    detail:
      "From customer-facing platforms to internal tools and APIs, we shape software around your users, workflows, and business constraints.",
    tags: ["Web applications", "Mobile apps", "Platforms & APIs"],
  },
  {
    number: "02",
    icon: BrainCircuit,
    title: "AI product development",
    summary: "Put AI to work where it earns its place.",
    detail:
      "We design and integrate practical AI capabilities into products and operations, with clear attention to data, user experience, and human oversight.",
    tags: ["AI features", "LLM integration", "Knowledge experiences"],
  },
  {
    number: "03",
    icon: Layers3,
    title: "Product modernization",
    summary: "Make existing software work harder.",
    detail:
      "Improve reliability, integrations, and product experience without replacing the parts of your system that already work.",
    tags: ["System integrations", "Modernization", "Ongoing development"],
  },
];

export default function Solution() {
  return (
    <section id="services" className="bg-[#0a1020] px-4 py-24 text-white md:py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 grid gap-5 md:grid-cols-[.8fr_1.2fr] md:items-end"
        >
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-electric">
              What we do
            </p>
            <h2 className="max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
              Product thinking.
              <br />
              <span className="text-white/45">Engineering that ships.</span>
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-white/55 md:justify-self-end md:text-lg">
            One product-engineering partner for the strategy, design, software,
            and AI work needed to take a product from the first brief to its
            next stage.
          </p>
        </motion.div>

        <div className="grid gap-4 lg:grid-cols-3">
          {capabilities.map(({ number, icon: Icon, title, summary, detail, tags }, index) => (
            <motion.article
              key={number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group flex min-h-[22rem] flex-col rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition-colors hover:border-electric/30 hover:bg-white/[0.04] sm:p-8"
            >
              <div className="mb-12 flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-electric/20 bg-electric/[0.08] text-electric">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span className="font-mono text-xs text-white/30">{number}</span>
              </div>
              <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                {title}
              </h3>
              <p className="mt-2 text-sm font-medium text-electric">{summary}</p>
              <p className="mt-4 flex-1 text-sm leading-6 text-white/55">{detail}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/50"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <a
                href="/contact"
                aria-label={`Discuss ${title.toLowerCase()} with Beelio`}
                className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-medium text-white/75 transition-colors hover:text-electric"
              >
                Discuss a project
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
