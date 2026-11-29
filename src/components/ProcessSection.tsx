import { ArrowUpRight, Compass, FileText, Layers3, Rocket } from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Discover",
    description: "We learn your goals, audience, strengths, and what success should look like.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Define",
    description: "Together we set the right priorities, direction, scope, and measures of success.",
    icon: FileText,
  },
  {
    number: "03",
    title: "Create",
    description: "Our strategy, design, and development team turns the plan into real work.",
    icon: Layers3,
  },
  {
    number: "04",
    title: "Grow",
    description: "We launch, learn from the results, and keep improving what matters.",
    icon: Rocket,
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="relative isolate overflow-hidden bg-[#0d121b] py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-44 top-1/4 -z-10 h-96 w-96 rounded-full bg-accent/10 blur-[140px]"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end lg:mb-16">
          <div className="max-w-3xl" data-reveal>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-accent">
              How we work
            </p>
            <h2 className="text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
              Good work, made clear at every step.
            </h2>
          </div>
          <p data-reveal className="max-w-md text-sm leading-7 text-text/55 sm:text-base">
            A close, practical partnership from the first conversation through
            launch and whatever you want to build next.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4" data-reveal>
          {STEPS.map((step) => {
            const Icon = step.icon;

            return (
              <article data-reveal-item key={step.number} className="rounded-2xl border border-white/10 bg-black/20 p-6 sm:p-7">
                <div className="mb-10 flex items-center justify-between">
                  <Icon className="text-accent" size={23} strokeWidth={1.6} />
                  <span className="font-mono text-xs tracking-widest text-white/30">{step.number}</span>
                </div>
                <h3 className="mb-3 text-2xl font-semibold">{step.title}</h3>
                <p className="text-sm leading-7 text-text/55">{step.description}</p>
              </article>
            );
          })}
        </div>

        <a
          href="#contact"
          className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-blue-300"
        >
          Start with a conversation
          <ArrowUpRight size={17} />
        </a>
      </div>
    </section>
  );
}
