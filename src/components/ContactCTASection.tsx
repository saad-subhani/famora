import Link from "next/link";
import { ArrowUpRight, MoveRight } from "lucide-react";

export default function ContactCTASection() {
  return (
    <section className="px-6 pb-24 md:pb-32 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-accent/25 bg-[#0d1624] px-7 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-40 h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-[120px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-52 left-1/3 h-80 w-80 rounded-full bg-cyan-400/10 blur-[110px]" />

        <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-3xl" data-reveal>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-blue-200">Your next move starts here</p>
            <h2 className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Ready to make something matter?
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-text/60 sm:text-lg">
              Tell us where you want to go. We will help you find the right way to get there.
            </p>
          </div>

          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center lg:flex-col lg:items-start" data-reveal>
            <Link href="/#contact" className="inline-flex items-center gap-3 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-[#06101e] transition-transform hover:-translate-y-0.5">
              Start a conversation <ArrowUpRight size={17} />
            </Link>
            <Link href="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-text/70 transition-colors hover:text-white">
              Browse services <MoveRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
