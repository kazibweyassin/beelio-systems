"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Boxes, BrainCircuit, Workflow } from "lucide-react";

const examples = [
  {
    number: "01",
    icon: Boxes,
    title: "Digital products",
    description:
      "Customer platforms, marketplaces, portals, and internal tools designed around the people who use them.",
    capabilities: ["Product design", "Web & mobile", "APIs"],
  },
  {
    number: "02",
    icon: BrainCircuit,
    title: "AI-enabled experiences",
    description:
      "Useful AI features such as natural-language search, document intelligence, and task assistance, integrated into a real product.",
    capabilities: ["AI integration", "Knowledge systems", "Evaluation"],
  },
  {
    number: "03",
    icon: Workflow,
    title: "Connected operations",
    description:
      "Software that connects data and workflows across teams, tools, and business systems.",
    capabilities: ["System integrations", "Workflow tools", "Reporting"],
  },
];

export default function Portfolio({
  heading = "Software built around real work.",
  subheading = "A few of the product challenges our team can help solve.",
}) {
  return (
    <section className="bg-[#f3f7fa] px-4 py-24 text-[#101b2b] md:py-28" id="work">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 grid gap-5 md:grid-cols-[.9fr_1.1fr] md:items-end"
        >
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#137d8c]">
              Areas of work
            </p>
            <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
              {heading}
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-[#526172] md:justify-self-end md:text-lg">
            {subheading}
          </p>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-3">
          {examples.map(({ number, icon: Icon, title, description, capabilities }, index) => (
            <motion.article
              key={number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="flex min-h-[21rem] flex-col rounded-2xl border border-[#dbe4eb] bg-white p-6 shadow-sm sm:p-8"
            >
              <div className="mb-12 flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e6f7f8] text-[#137d8c]">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span className="font-mono text-xs text-[#8a98a6]">{number}</span>
              </div>
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{title}</h3>
              <p className="mt-3 flex-1 text-sm leading-6 text-[#526172]">{description}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {capabilities.map((capability) => (
                  <li
                    key={capability}
                    className="rounded-full bg-[#f3f7fa] px-3 py-1.5 text-xs text-[#526172]"
                  >
                    {capability}
                  </li>
                ))}
              </ul>
              <a
                href="/contact"
                aria-label={`Discuss a ${title.toLowerCase()} project`}
                className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#137d8c] transition-colors hover:text-[#101b2b]"
              >
                Discuss this capability
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </motion.article>
          ))}
        </div>

        <p className="mt-6 text-xs leading-5 text-[#71808f]">
          These are representative project types, not client case studies. We
          share client work only with permission.
        </p>
      </div>
    </section>
  );
}
