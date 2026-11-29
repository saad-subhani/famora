import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";

const PRINCIPLES = [
  "Clear thinking before beautiful pixels",
  "One connected team from idea to launch",
  "Designed for people and built for growth",
];

export default function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#0d121b] py-24 md:py-32">
      <div className="pointer-events-none absolute -left-48 top-1/3 h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-[150px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20 lg:px-8">
        <div data-reveal>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-accent">
            About Famora
          </p>
          <h2 className="max-w-xl text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
            Good work starts with understanding your world.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-text/60 sm:text-lg">
            We are an independent creative agency based in Pakistan, partnering
            with ambitious teams wherever they are. Strategy, design, and
            technology come together here to make brands easier to choose and
            digital experiences easier to use.
          </p>

          <ul className="mt-8 space-y-4">
            {PRINCIPLES.map((principle) => (
              <li key={principle} className="flex items-start gap-3 text-sm text-text/80 sm:text-base">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <Check size={13} strokeWidth={2.5} />
                </span>
                {principle}
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-blue-300"
          >
            Meet your next creative partner
            <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="relative mx-auto w-full max-w-2xl" data-reveal="right">
          <div className="absolute -inset-3 rounded-[1.75rem] border border-accent/20" />
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-[#101b2a]">
            <Image
              src="/images/about-studio.webp"
              alt="A Pakistani creative team collaborating on a digital brand experience in a blue-lit studio."
              fill
              sizes="(max-width: 1024px) 100vw, 52vw"
              className="object-cover object-[62%_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05080e]/70 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 sm:bottom-7 sm:left-7 sm:right-7">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-blue-200/75">
                  Independent by nature
                </p>
                <p className="mt-2 text-xl font-semibold sm:text-2xl">
                  Built on collaboration.
                </p>
              </div>
              <span className="hidden rounded-full border border-white/20 bg-black/25 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/75 backdrop-blur sm:block">
                Pakistan · Worldwide
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
