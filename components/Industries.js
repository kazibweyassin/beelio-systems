"use client";

import { motion } from "framer-motion";

const teams = [
  {
    title: "Product founders",
    description:
      "Turn a product idea into a clear scope, first release, and technical foundation.",
  },
  {
    title: "Growing product teams",
    description:
      "Extend delivery capacity, add capabilities, or move a product into its next stage.",
  },
  {
    title: "Teams with manual workflows",
    description:
      "Connect tools and build software around processes that have outgrown spreadsheets.",
  },
  {
    title: "Organizations modernizing software",
    description:
      "Improve an existing platform without replacing the parts that still work.",
  },
  {
    title: "Teams exploring AI",
    description:
      "Identify practical AI opportunities and integrate them with product and data constraints in mind.",
  },
  {
    title: "Technical teams needing a partner",
    description:
      "Collaborate on product design, engineering, integrations, and ongoing development.",
  },
];

export default function Industries() {
  return (
    <section id="industries" className="bg-[#0a1020] px-4 py-20 text-white md:py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-12 max-w-3xl"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-electric">
            Who we work with
          </p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            The right fit is defined by the problem, not the industry.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-white/55">
            We partner with teams that have a meaningful product or workflow
            challenge and are ready to shape a practical next step.
          </p>
        </motion.div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {teams.map((team, index) => (
            <motion.article
              key={team.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="border-t border-white/15 py-6"
            >
              <p className="font-mono text-xs text-electric">0{index + 1}</p>
              <h3 className="mt-4 text-lg font-semibold">{team.title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/50">
                {team.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
