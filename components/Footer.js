import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const linkGroups = [
    {
      title: "Capabilities",
      links: [
        { label: "Custom software", href: "/services" },
        { label: "AI product development", href: "/services" },
        { label: "Product modernization", href: "/services" },
        { label: "Client Growth System", href: "/growth" },
      ],
    },
    {
      title: "Explore",
      links: [
        { label: "Areas of work", href: "/portfolio" },
        { label: "Our process", href: "/how-it-works" },
        { label: "Why Beelio", href: "/why-beelio-global" },
        { label: "Pricing", href: "/pricing" },
      ],
    },
  ];

  return (
    <footer className="border-t border-white/[0.08] bg-[#080e1a] px-4 pb-8 pt-16 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 pb-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label="Beelio home" className="inline-flex items-center gap-2.5">
              <svg
                width="26"
                height="26"
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
                className="text-electric"
              >
                <polygon
                  points="16,2 30,9 30,23 16,30 2,23 2,9"
                  fill="currentColor"
                  opacity="0.85"
                />
              </svg>
              <span className="text-lg font-bold tracking-tight">Beelio</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-6 text-white/50">
              Product engineering for teams building custom software and
              practical AI products.
            </p>
            <div className="mt-6 flex flex-col gap-2 text-sm text-white/60">
              <a
                href="mailto:info@beelio.tech"
                className="w-fit transition-colors hover:text-electric"
              >
                info@beelio.tech
              </a>
              <a
                href="https://wa.me/256786367460"
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit transition-colors hover:text-electric"
              >
                WhatsApp: +256 786 367460
              </a>
            </div>
          </div>

          {linkGroups.map(({ title, links }) => (
            <div key={title}>
              <h2 className="mb-4 text-sm font-semibold text-white">{title}</h2>
              <ul className="flex flex-col gap-3">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-sm text-white/50 transition-colors hover:text-electric"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs text-white/35 sm:flex-row sm:items-center">
          <p>© {currentYear} Beelio Technologies. All rights reserved.</p>
          <p>Software product engineering · Kampala, Uganda</p>
          <div className="flex gap-5">
            <a
              href="https://x.com/beeliotech"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-electric"
            >
              X
            </a>
            <a
              href="https://www.linkedin.com/company/beelio/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-electric"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
