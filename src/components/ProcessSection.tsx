import { ArrowUpRight, Compass, FileText, Layers3, Rocket } from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Discover",
    description:
      "We learn your goals, audience, strengths, and what success should look like.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Define",
    description:
      "Together we set the right priorities, direction, scope, and measures of success.",
    icon: FileText,
  },
  {
    number: "03",
    title: "Create",
    description:
      "Our strategy, design, and development team turns the plan into real work.",
    icon: Layers3,
  },
  {
    number: "04",
    title: "Grow",
    description:
      "We launch, learn from the results, and keep improving what matters.",
    icon: Rocket,
  },
];

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="relative isolate overflow-hidden bg-[#0d121b] py-24 md:py-32"
    >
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
          <p
            data-reveal="right"
            className="max-w-md text-sm leading-7 text-text/55 sm:text-base"
          >
            A close, practical partnership from the first conversation through
            launch and whatever you want to build next.
          </p>
        </div>

        <div className="process-timeline" data-process-timeline>
          <div aria-hidden="true" className="process-timeline-rail">
            <span className="process-timeline-progress" />
          </div>

          <div className="process-timeline-list">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              const leftSide = index % 2 === 0;

              return (
                <article
                  key={step.number}
                  className="process-timeline-entry"
                >
                  <span
                    aria-hidden="true"
                    className="process-timeline-node"
                    data-reveal="scale"
                  >
                    {step.number}
                  </span>

                  <div
                    data-reveal={leftSide ? "left" : "right"}
                    className={`process-timeline-card ${
                      leftSide ? "process-timeline-card-left" : ""
                    }`}
                  >
                    <div
                      className={`process-timeline-card-heading ${
                        leftSide ? "md:flex-row-reverse" : ""
                      }`}
                    >
                      <span className="process-timeline-icon">
                        <Icon size={19} strokeWidth={1.7} />
                      </span>
                      <h3 className="text-2xl font-semibold">{step.title}</h3>
                    </div>
                    <p className="text-sm leading-7 text-text/55">
                      {step.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <a
          href="#contact"
          data-reveal="right"
          className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-blue-300"
        >
          Start with a conversation
          <ArrowUpRight size={17} />
        </a>
      </div>
    </section>
  );
}
