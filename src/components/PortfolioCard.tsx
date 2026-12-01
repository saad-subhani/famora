import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PortfolioProject } from "@/data/portfolio";
import PortfolioArtwork from "./PortfolioArtwork";

export default function PortfolioCard({
  project,
  index,
}: {
  project: PortfolioProject;
  index: number;
}) {
  return (
    <Link
      href={`/portfolio/${project.slug}`}
      className="portfolio-card group relative flex flex-col overflow-hidden rounded-[26px] border border-white/10 bg-white/[.025] transition duration-500 hover:-translate-y-1.5 hover:border-accent-electric/40 hover:bg-white/[.045] hover:shadow-[0_24px_60px_-24px_rgba(0,66,252,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-electric"
    >
      <div className="relative aspect-[1.55] overflow-hidden">
        <PortfolioArtwork project={project} compact />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
        <span className="absolute bottom-5 left-5 rounded-full border border-white/20 bg-black/45 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[.18em] text-white/80 backdrop-blur-sm">
          {project.category}
        </span>
        <span className="absolute bottom-5 right-5 text-[11px] font-medium tracking-[.2em] text-white/55">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white opacity-0 backdrop-blur-sm transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
          <ArrowUpRight size={18} />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <h3 className="text-2xl font-medium leading-tight tracking-tight text-white transition-colors group-hover:text-white">
          {project.name}
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-white/55">{project.description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.services.map((service) => (
            <span
              key={service}
              className="rounded-full border border-accent-electric/30 bg-accent-electric/10 px-3 py-1.5 text-[11px] font-medium text-[#9db7ff] transition-colors group-hover:border-accent-electric/45 group-hover:text-white"
            >
              {service}
            </span>
          ))}
        </div>

        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-white/80 transition-colors group-hover:text-accent-electric">
          View project <ArrowUpRight size={15} />
        </span>
      </div>
    </Link>
  );
}
