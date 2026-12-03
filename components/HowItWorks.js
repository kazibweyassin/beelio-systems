"use client";

import { motion } from "framer-motion";
import { ArrowRight, Code2, Compass, Rocket, Workflow } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Compass,
    title: "Understand the problem",
    description:
      "We learn about your users, business goals, existing systems, and constraints before recommending a solution.",
  },
  {
    number: "02",
    icon: Workflow,
    title: "Shape the right product",
    description:
      "Together we define the scope, experience, technical approach, and milestones that make sense for your team.",
  },
  {
    number: "03",
    icon: Code2,
    title: "Design, build, validate",
    description:
      "We deliver in reviewable increments, test against agreed requirements, and keep decisions visible as the product takes shape.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Launch and evolve",
    description:
      "We prepare for release, hand over the knowledge your team needs, and can continue improving the product after launch.",
  },
];

export default function HowItWorks() {
  return (
    <section id="process" className="bg-[#080e1a] px-4 py-24 text-white md:py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-electric">
              A clear path from brief to build
            </p>
            <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
              Good software starts with the right questions.
            </h2>
          </div>
          <p className="max-w-lg text-base leading-7 text-white/55 md:text-lg">
            The details vary by project. The way we work stays collaborative,
            transparent, and focused on what the product needs to do.
          </p>
        </motion.div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ number, icon: Icon, title, description }, index) => (
            <motion.article
              key={number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="relative flex min-h-[17rem] flex-col border-t border-white/15 py-6 sm:pr-5"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="font-mono text-xs text-electric">{number}</span>
                <Icon size={20} className="text-electric/80" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/50">{description}</p>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm leading-6 text-white/50">
            Have an early brief or an established product? We can start with
            either.
          </p>
          <a
            href="/contact"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-electric px-6 py-3 text-sm font-semibold text-[#07111c] transition-colors hover:bg-white"
          >
            Talk through your brief
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
