import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { defaultPortfolio, featuredPortfolio } from "@/data/portfolio";
import PortfolioCard from "./PortfolioCard";

export default function PortfolioSection() {
  const projects = featuredPortfolio.slice(0, 3);

  return (
    <section id="portfolio" className="relative overflow-hidden border-t border-white/5 bg-transparent py-28 md:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-10 h-[420px] w-[420px] rounded-full bg-accent-electric/10 blur-[140px]" />

      <div className="container relative z-10 mx-auto max-w-7xl px-6">
        <div className="mb-14 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[.24em] text-accent-electric">Selected work</p>
            <h2 className="text-4xl font-medium leading-[1.1] text-white md:text-6xl">
              Good stories make brands easier to remember.
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-white/55 md:pb-1">
            A selection of social media, video, and digital promotion projects across food, retail, hospitality, and public health.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {projects.map((project, index) => (
            <PortfolioCard key={project.slug} project={project} index={index} />
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-9 sm:flex-row">
          <p className="text-sm text-white/45">
            Showing 3 of {defaultPortfolio.length} selected projects.
          </p>
          <Link
            href="/portfolio"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-accent-electric hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-electric focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            View all portfolio
            <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
