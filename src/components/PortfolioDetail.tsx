import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, Sparkles } from "lucide-react";
import { defaultPortfolio, type PortfolioProject } from "@/data/portfolio";
import PortfolioArtwork from "./PortfolioArtwork";

export default function PortfolioDetail({ project }: { project: PortfolioProject }) {
  const currentIndex = defaultPortfolio.findIndex((item) => item.slug === project.slug);
  const nextProject = defaultPortfolio[(currentIndex + 1) % defaultPortfolio.length];

  return (
    <main className="relative min-h-screen overflow-hidden bg-transparent pb-24 pt-32 md:pt-40">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-0 h-[480px] w-[480px] rounded-full bg-accent-electric/10 blur-[150px]" />

      <div className="container relative z-10 mx-auto max-w-7xl px-6">
        <nav aria-label="Breadcrumb" className="mb-10 flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-[.16em] text-white/35">
          <Link href="/" className="transition-colors hover:text-white">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/portfolio" className="transition-colors hover:text-white">Portfolio</Link>
          <span aria-hidden="true">/</span>
          <span className="text-accent-electric">{project.name}</span>
        </nav>

        <div className="grid items-center gap-10 lg:grid-cols-[.95fr_1.05fr] lg:gap-16">
          <div className="max-w-xl">
            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-accent-electric/30 bg-accent-electric/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[.16em] text-accent-electric">
                {project.category}
              </span>
              <span className="rounded-full border border-white/10 px-3.5 py-1.5 text-[11px] font-medium text-white/45">
                {project.year}
              </span>
            </div>
            <h1 className="text-4xl font-medium leading-[1.04] tracking-tight text-white sm:text-5xl md:text-6xl">
              {project.name}
            </h1>
            <p className="mt-5 text-lg font-medium leading-relaxed text-accent-electric md:text-xl">{project.tagline}</p>
            <p className="mt-6 text-base leading-[1.9] text-white/60 md:text-lg">{project.description}</p>

            <div className="mt-8 flex flex-wrap gap-2">
              {project.services.map((service) => (
                <span
                  key={service}
                  className="rounded-full border border-accent-electric/25 bg-accent-electric/10 px-3.5 py-2 text-xs font-medium text-[#9db7ff]"
                >
                  {service}
                </span>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/get-started"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-accent-electric hover:text-white"
              >
                Start a project
                <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-medium text-white/70 transition-colors hover:border-white/35 hover:text-white"
              >
                <ArrowLeft size={15} /> All projects
              </Link>
            </div>
          </div>

          <div className="relative aspect-[1.15] overflow-hidden rounded-[28px] border border-white/10 bg-white/5 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)] md:aspect-[1.25]">
            <PortfolioArtwork project={project} />
          </div>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4 md:mt-20">
          {[
            { label: "Client", value: project.name },
            { label: "Industry", value: project.industry },
            { label: "Year", value: project.year },
            { label: "Focus", value: project.role },
          ].map((item) => (
            <div key={item.label} className="bg-[#030817]/95 p-6">
              <p className="text-[10px] font-semibold uppercase tracking-[.2em] text-white/35">{item.label}</p>
              <p className="mt-2 text-sm font-medium leading-relaxed text-white/80">{item.value}</p>
            </div>
          ))}
        </div>

        <section className="mt-20 border-t border-white/10 pt-14 md:mt-28 md:pt-16" aria-labelledby="project-overview">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[.24em] text-accent-electric">Project overview</p>
          <div className="grid gap-10 lg:grid-cols-[1fr_.9fr] lg:gap-20">
            <div>
              <h2 id="project-overview" className="max-w-2xl text-3xl font-medium leading-tight text-white md:text-4xl">
                {project.tagline}
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-[1.9] text-white/60 md:text-lg">{project.overview}</p>
            </div>

            <div className="grid gap-4">
              <article className="rounded-2xl border border-white/10 bg-white/[.025] p-6 md:p-7">
                <div className="mb-3 flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-accent-electric/30 bg-accent-electric/10 text-accent-electric">
                    <Sparkles size={16} />
                  </span>
                  <h3 className="text-base font-medium text-white">The challenge</h3>
                </div>
                <p className="text-sm leading-relaxed text-white/55">{project.challenge}</p>
              </article>
              <article className="rounded-2xl border border-white/10 bg-white/[.025] p-6 md:p-7">
                <h3 className="mb-3 text-base font-medium text-white">The approach</h3>
                <p className="text-sm leading-relaxed text-white/55">{project.approach}</p>
              </article>
            </div>
          </div>
        </section>

        <section className="mt-20 md:mt-28" aria-labelledby="project-services">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[.24em] text-accent-electric">Services provided</p>
          <h2 id="project-services" className="mb-8 max-w-2xl text-3xl font-medium leading-tight text-white md:text-4xl">
            Creative support for the way this brand shows up.
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {project.services.map((service, index) => (
              <div
                key={service}
                className="flex min-h-28 items-center gap-5 rounded-2xl border border-white/10 bg-white/[.025] p-6 transition-colors hover:border-accent-electric/35 hover:bg-accent-electric/[.04]"
              >
                <span className="text-xs font-semibold tracking-widest text-accent-electric">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-base font-medium text-white/80">{service}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-20 border-t border-white/10 pt-14 md:mt-28 md:pt-16" aria-labelledby="project-outcome">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[.24em] text-accent-electric">What the work delivered</p>
          <h2 id="project-outcome" className="mb-8 max-w-2xl text-3xl font-medium leading-tight text-white md:text-4xl">
            A clearer, more consistent presence.
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {project.results.map((result) => (
              <div key={result} className="rounded-2xl border border-white/10 bg-white/[.025] p-6">
                <span className="mb-4 flex h-9 w-9 items-center justify-center rounded-full border border-emerald-300/25 bg-emerald-400/10 text-emerald-200">
                  <Check size={16} />
                </span>
                <p className="text-sm leading-relaxed text-white/70">{result}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-20 flex flex-col gap-6 rounded-[28px] border border-white/10 bg-white/[.025] p-6 md:mt-24 md:flex-row md:items-center md:justify-between md:p-8">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[.2em] text-white/35">Next project</p>
            <h2 className="mt-2 text-2xl font-medium text-white md:text-3xl">{nextProject.name}</h2>
            <p className="mt-2 text-sm text-white/45">{nextProject.category}</p>
          </div>
          <Link
            href={`/portfolio/${nextProject.slug}`}
            className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-medium text-white/75 transition-colors hover:border-accent-electric/50 hover:text-white"
          >
            View next project
            <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </main>
  );
}
