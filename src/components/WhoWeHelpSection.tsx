import { ArrowUpRight, BriefcaseBusiness, Building2, Rocket, ShoppingBag } from "lucide-react";
import Link from "next/link";

const AUDIENCES = [
  {
    title: "Startups & scale-ups",
    description: "Build a sharp identity and digital foundation for your next stage.",
    icon: Rocket,
  },
  {
    title: "Commerce & retail",
    description: "Help people discover your products and buy with confidence.",
    icon: ShoppingBag,
  },
  {
    title: "Professional services",
    description: "Make your expertise easier to understand, trust, and choose.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Established brands",
    description: "Bring new clarity and consistency to an evolving business.",
    icon: Building2,
  },
];

export default function WhoWeHelpSection() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-12 grid gap-6 md:grid-cols-[1fr_0.7fr] md:items-end">
          <div data-reveal>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-accent">Who we partner with</p>
            <h2 className="max-w-3xl text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl">
              Different businesses. One thoughtful approach.
            </h2>
          </div>
          <p data-reveal className="max-w-lg text-sm leading-7 text-text/55 sm:text-base">
            Good creative work starts by understanding the people, pressures,
            and opportunities behind every business.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4" data-reveal>
          {AUDIENCES.map((audience, index) => {
            const Icon = audience.icon;

            return (
              <article data-reveal-item key={audience.title} className="group rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition-colors hover:border-accent/40 hover:bg-white/[0.045] sm:p-7">
                <div className="mb-10 flex items-center justify-between">
                  <Icon className="text-accent" size={23} strokeWidth={1.6} />
                  <span className="font-mono text-xs tracking-widest text-white/30">0{index + 1}</span>
                </div>
                <h3 className="mb-3 text-xl font-semibold">{audience.title}</h3>
                <p className="text-sm leading-6 text-text/55">{audience.description}</p>
                <Link href="/#contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-200 transition-colors hover:text-white">
                  Talk with us <ArrowUpRight size={15} />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
