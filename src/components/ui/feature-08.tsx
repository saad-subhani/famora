import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";

export default function Feature08() {
  return (
    <section id="services" className="relative isolate overflow-hidden py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 -z-10 h-96 w-96 rounded-full bg-accent/10 blur-[140px]"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-12 grid gap-8 border-b border-white/10 pb-10 md:grid-cols-[1fr_auto] md:items-end lg:mb-16">
          <div className="max-w-3xl" data-reveal>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-accent">
              What we do
            </p>
            <h2 className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Everything your brand needs to move forward.
            </h2>
          </div>
          <a
            href="#contact"
            className="group inline-flex w-fit items-center gap-2 text-sm font-semibold text-text/75 transition-colors hover:text-accent"
          >
            Tell us what you need
            <ArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" size={17} />
          </a>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4" data-reveal>
          {SERVICES.map((service) => {
            const Icon = service.icon;

            return (
              <Link
                key={service.number}
                data-reveal-item
                href={`/services/${service.slug}`}
                className="group relative flex min-h-[280px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/45 hover:bg-white/[0.045] sm:p-7"
              >
                <div className="mb-8 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-[#07101d]">
                    <Icon size={19} strokeWidth={1.7} />
                  </div>
                  <span className="font-mono text-xs tracking-widest text-white/30">
                    {service.number}
                  </span>
                </div>

                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-accent/80">
                  {service.category}
                </p>
                <h3 className="mb-3 text-xl font-semibold leading-snug text-text">
                  {service.title}
                </h3>
                <p className="text-sm leading-6 text-text/55">
                  {service.shortDescription}
                </p>
                <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-blue-200">
                  Explore service
                  <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
