"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, MessageCircle, X } from "lucide-react";

const WHATSAPP = "https://wa.me/256786367460";

const flow = {
  welcome: {
    bot: "Hi, I'm Bee, Beelio's project assistant. What are you looking to build or improve?",
    options: [
      { label: "Build a software product", next: "software" },
      { label: "Add AI to a product or workflow", next: "ai" },
      { label: "Improve existing software", next: "modernize" },
      { label: "Discuss a project", next: "contact" },
    ],
  },
  software: {
    bot: "We help teams shape and build custom web and mobile products, platforms, internal tools, and APIs. A good first step is understanding the users, problem, and constraints.",
    options: [
      { label: "How do projects work?", next: "process" },
      { label: "How is pricing set?", next: "pricing" },
      { label: "Talk to the team", next: "contact" },
    ],
  },
  ai: {
    bot: "We can assess and integrate AI features where they improve a product or workflow. The right approach depends on your users, data, existing systems, and how the output will be reviewed.",
    options: [
      { label: "How do projects work?", next: "process" },
      { label: "How is pricing set?", next: "pricing" },
      { label: "Talk to the team", next: "contact" },
    ],
  },
  modernize: {
    bot: "We can help improve existing software, connect systems, and plan the next product iteration without assuming everything needs to be replaced.",
    options: [
      { label: "How do projects work?", next: "process" },
      { label: "How is pricing set?", next: "pricing" },
      { label: "Talk to the team", next: "contact" },
    ],
  },
  pricing: {
    bot: "Project cost depends on scope, integrations, platform requirements, and the delivery model. We discuss those factors up front and share a proposal before development begins.",
    options: [
      { label: "View pricing", href: "/pricing" },
      { label: "How do projects work?", next: "process" },
      { label: "Discuss my project", next: "contact" },
    ],
  },
  process: {
    bot: "We start by understanding the problem and constraints, then agree on scope, technical approach, and milestones. We design and build in reviewable increments, validate against requirements, and plan handover and post-launch support.",
    options: [
      { label: "What happens after launch?", next: "support" },
      { label: "Discuss a project", next: "contact" },
    ],
  },
  support: {
    bot: "Handover and post-launch support are planned as part of the engagement. Depending on the product, we can document the system, support your team, or continue development under a separate agreement.",
    options: [{ label: "Talk to the team", next: "contact" }],
  },
  contact: {
    bot: "Open a WhatsApp conversation with the Beelio team. Tell us what you are looking to build or improve, and we can take it from there.",
    options: [],
    whatsapp: true,
  },
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [hasGreeted, setHasGreeted] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (isOpen && !hasGreeted) {
      const { bot, options } = flow.welcome;
      setMessages([{ from: "bot", text: bot, options }]);
      setHasGreeted(true);
    }
  }, [isOpen, hasGreeted]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleOption = (option) => {
    if (!option.next || !flow[option.next]) {
      console.error(`Unknown Beelio assistant step: ${option.next}`);
      return;
    }

    const next = flow[option.next];
    setMessages((current) => [
      ...current,
      { from: "user", text: option.label },
      {
        from: "bot",
        text: next.bot,
        options: next.options,
        whatsapp: next.whatsapp,
      },
    ]);
  };

  const lastMessage = messages[messages.length - 1];

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.section
            id="beelio-chat-panel"
            role="dialog"
            aria-labelledby="beelio-chat-title"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="fixed bottom-24 right-4 z-50 flex max-h-[calc(100vh-7rem)] w-[calc(100vw-2rem)] max-w-[350px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d1526] shadow-2xl md:right-8"
          >
            <header className="flex items-center justify-between border-b border-white/5 bg-[#0a1020] px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-electric/30 bg-electric/10 text-electric">
                  <Bot size={16} aria-hidden="true" />
                </span>
                <div>
                  <p id="beelio-chat-title" className="text-sm font-semibold text-white">
                    Bee
                  </p>
                  <p className="text-xs text-white/40">Beelio project assistant</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close project assistant"
                className="flex h-8 w-8 items-center justify-center rounded-full text-white/50 transition-colors hover:bg-white/5 hover:text-white"
              >
                <X size={17} aria-hidden="true" />
              </button>
            </header>

            <div
              aria-live="polite"
              aria-relevant="additions text"
              className="flex flex-1 flex-col gap-3 overflow-y-auto px-4 py-4"
            >
              {messages.map((message, index) => (
                <div
                  key={`message-${index}`}
                  className={`flex ${message.from === "user" ? "justify-end" : "justify-start"}`}
                >
                  <p
                    className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      message.from === "user"
                        ? "rounded-br-sm bg-electric font-medium text-[#07111c]"
                        : "rounded-bl-sm bg-white/5 text-white/80"
                    }`}
                  >
                    {message.text}
                  </p>
                </div>
              ))}

              {lastMessage?.from === "bot" && lastMessage.options?.length > 0 && (
                <div className="mt-1 flex flex-col gap-2">
                  {lastMessage.options.map((option) =>
                    option.href ? (
                      <a
                        key={option.label}
                        href={option.href}
                        className="rounded-xl border border-electric/20 px-4 py-2 text-sm text-electric transition-colors hover:bg-electric/10"
                      >
                        {option.label}
                      </a>
                    ) : (
                      <button
                        key={option.label}
                        type="button"
                        onClick={() => handleOption(option)}
                        className="rounded-xl border border-electric/20 px-4 py-2 text-left text-sm text-electric transition-colors hover:bg-electric/10"
                      >
                        {option.label}
                      </button>
                    ),
                  )}
                </div>
              )}

              {lastMessage?.whatsapp && (
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-green-500 px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-green-600"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              )}

              <div ref={bottomRef} />
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        aria-label={isOpen ? "Close project assistant" : "Open project assistant"}
        aria-expanded={isOpen}
        aria-controls="beelio-chat-panel"
        className="fixed bottom-6 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-electric text-[#07111c] shadow-lg transition-colors hover:bg-white md:right-8"
      >
        {isOpen ? (
          <X size={22} aria-hidden="true" />
        ) : (
          <MessageCircle size={22} aria-hidden="true" />
        )}
      </motion.button>
    </>
  );
}
