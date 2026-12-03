"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function CTASection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#101d30] px-4 py-24 text-white md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-electric/10 blur-3xl"
      />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-electric">
            Have a product in mind?
          </p>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-5xl">
            Let’s figure out what to build and why.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-white/55 md:text-lg">
            Share the opportunity, the challenge, or the system you want to
            improve. We’ll discuss the right next step for your team.
          </p>
        </motion.div>

        <motion.a
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          href="https://wa.me/256786367460"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-electric px-6 py-3.5 text-sm font-semibold text-[#07111c] transition-colors hover:bg-white"
        >
          Start a conversation
          <ArrowUpRight size={17} aria-hidden="true" />
        </motion.a>
      </div>
    </section>
  );
}
