"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const faqs = [
  {
    q: "What kind of software does Beelio build?",
    a: "We build custom web and mobile applications, platforms, internal tools, APIs, and integrations. The right scope depends on the users, problem, and systems involved.",
  },
  {
    q: "Can you add AI to software we already have?",
    a: "Yes. We can assess where AI may improve an existing product or workflow, then plan an integration around your data, users, and technical constraints. We also help identify cases where a simpler approach is better.",
  },
  {
    q: "How do you scope a project?",
    a: "We start by understanding the desired outcome, users, existing systems, and constraints. From there, we define a proposed scope, delivery approach, milestones, and commercial terms before development begins.",
  },
  {
    q: "How much does a software project cost?",
    a: "Cost depends on scope, integrations, platform requirements, and the delivery model. We discuss those factors up front and provide a proposal before any build work starts.",
  },
  {
    q: "What happens after launch?",
    a: "We plan handover and post-launch support as part of the engagement. If you need continued development or maintenance, we can agree an ongoing arrangement that fits the product.",
  },
  {
    q: "Can you work with a team outside Uganda?",
    a: "Yes. Beelio is based in Kampala and works with teams remotely across Africa and beyond.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <section id="faq" className="bg-[#0a1020] px-4 py-24 text-white md:py-28">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-electric">
            Common questions
          </p>
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            Useful details before we talk.
          </h2>
        </motion.div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {faqs.map((faq, index) => {
            const isOpen = open === index;
            const answerId = `faq-answer-${index}`;

            return (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left text-sm font-medium text-white transition-colors hover:text-electric sm:py-6 sm:text-base"
                  >
                    {faq.q}
                    <span
                      aria-hidden="true"
                      className={`text-xl font-light text-electric transition-transform ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={answerId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-3xl pb-6 pr-10 text-sm leading-6 text-white/55">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/45">Have a question about your project?</p>
          <a
            href="/contact"
            className="inline-flex w-fit rounded-full border border-electric/35 px-5 py-2.5 text-sm font-semibold text-electric transition-colors hover:bg-electric hover:text-[#07111c]"
          >
            Talk to Beelio
          </a>
        </div>
      </div>
    </section>
  );
}
