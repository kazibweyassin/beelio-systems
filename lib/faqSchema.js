export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What kind of software does Beelio build?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We build custom web and mobile applications, platforms, internal tools, APIs, and integrations. The right scope depends on the users, problem, and systems involved.",
      },
    },
    {
      "@type": "Question",
      name: "Can you add AI to software we already have?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. We can assess where AI may improve an existing product or workflow, then plan an integration around your data, users, and technical constraints. We also help identify cases where a simpler approach is better.",
      },
    },
    {
      "@type": "Question",
      name: "How do you scope a project?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We start by understanding the desired outcome, users, existing systems, and constraints. From there, we define a proposed scope, delivery approach, milestones, and commercial terms before development begins.",
      },
    },
    {
      "@type": "Question",
      name: "How much does a software project cost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Cost depends on scope, integrations, platform requirements, and the delivery model. We discuss those factors up front and provide a proposal before any build work starts.",
      },
    },
    {
      "@type": "Question",
      name: "What happens after launch?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We plan handover and post-launch support as part of the engagement. If you need continued development or maintenance, we can agree an ongoing arrangement that fits the product.",
      },
    },
    {
      "@type": "Question",
      name: "Can you work with a team outside Uganda?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Beelio is based in Kampala and works with teams remotely across Africa and beyond.",
      },
    },
  ],
};
