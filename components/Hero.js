import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Blocks, Braces, Sparkles } from "lucide-react";

const steps = [
  { number: "01", label: "Shape the product", icon: Blocks },
  { number: "02", label: "Design the experience", icon: Sparkles },
  { number: "03", label: "Build for production", icon: Braces },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#080e1a] px-4 pb-20 pt-32 text-white md:pb-28 md:pt-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-electric/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 h-px w-2/3 bg-gradient-to-r from-transparent via-electric/30 to-transparent"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
        <div>
          <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-electric">
            <span className="h-px w-8 bg-electric" />
            Software product engineering
          </p>
          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl">
            From bold idea to{" "}
            <span className="text-electric">software in production.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/65 md:text-xl">
            Beelio helps ambitious teams shape, build, and evolve custom digital
            products, and integrate AI where it solves a real problem.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-electric px-6 py-3.5 text-sm font-semibold text-[#07111c] transition-colors hover:bg-white"
            >
              Start a project
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-electric/60 hover:text-electric"
            >
              Explore our capabilities
              <ArrowDownRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <p className="mt-8 text-sm text-white/45">
            Kampala-led team <span className="mx-2 text-electric/70">/</span>
            Working with teams in Africa and beyond
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div
            aria-hidden="true"
            className="absolute -inset-5 rounded-[2rem] border border-electric/10"
          />
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0d1728] shadow-2xl shadow-black/30">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/40">
                  Product engineering
                </p>
                <p className="mt-1 text-sm font-medium text-white/85">
                  One connected build
                </p>
              </div>
              <span className="flex items-center gap-2 rounded-full border border-electric/20 bg-electric/5 px-3 py-1.5 text-xs text-electric">
                <span className="h-1.5 w-1.5 rounded-full bg-electric" />
                Idea to production
              </span>
            </div>

            <div className="space-y-3 p-5 sm:p-7">
              {steps.map(({ number, label, icon: Icon }, index) => (
                <div
                  key={number}
                  className={`flex items-center gap-4 rounded-2xl border p-4 sm:p-5 ${
                    index === 2
                      ? "border-electric/30 bg-electric/[0.07]"
                      : "border-white/[0.07] bg-white/[0.025]"
                  }`}
                >
                  <span className="font-mono text-xs text-electric/70">{number}</span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] text-electric">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <span className="flex-1 text-sm font-medium text-white/85 sm:text-base">
                    {label}
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="text-white/25"
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 border-t border-white/10">
              <div className="border-r border-white/10 px-5 py-4 sm:px-7">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/35">
                  Core
                </p>
                <p className="mt-1 text-sm text-white/75">Custom software</p>
              </div>
              <div className="px-5 py-4 sm:px-7">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/35">
                  Applied
                </p>
                <p className="mt-1 text-sm text-white/75">AI where it fits</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
