"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";

const principles = [
  {
    title: "Start with the product problem",
    description:
      "Understand the user, workflow, and business goal before choosing a technical solution.",
  },
  {
    title: "Use AI deliberately",
    description:
      "Choose AI when it improves the experience or operation, not because it is fashionable.",
  },
  {
    title: "Make trade-offs visible",
    description:
      "Agree what matters, what is in scope, and how progress will be reviewed.",
  },
  {
    title: "Think beyond launch",
    description:
      "Consider testing, maintainability, handover, and the next product iteration from the outset.",
  },
];

export default function WhyBeelio() {
  return (
    <section className="bg-[#0a1020] px-4 py-24 text-white md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
        <motion.div
          initial={{ opacity: 0, x: -18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:sticky lg:top-28 lg:self-start"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-electric">
            How we think
          </p>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-5xl">
            Engineering with the whole product in mind.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/55">
            Software is valuable when it solves the right problem and can keep
            evolving. We connect product decisions, engineering choices, and
            delivery into one conversation.
          </p>
          <a
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-electric transition-colors hover:text-white"
          >
            Meet your product partner
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </motion.div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {principles.map((principle, index) => (
            <motion.article
              key={principle.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
              className="grid gap-3 py-6 sm:grid-cols-[2rem_1fr] sm:gap-5 sm:py-8"
            >
              <span className="mt-1 flex h-7 w-7 items-center justify-center rounded-full border border-electric/25 bg-electric/[0.08] text-electric">
                <Check size={14} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-white sm:text-xl">
                  {principle.title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-white/50">
                  {principle.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
