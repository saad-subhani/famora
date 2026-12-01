import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PortfolioCard from "@/components/PortfolioCard";
import { defaultPortfolio } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Portfolio | Nooh Hamid",
  description:
    "Selected social media, short-form video and content creation projects across food, retail, hospitality and public health.",
};

export default function PortfolioPage() {
  const industries = new Set(defaultPortfolio.map((project) => project.industry)).size;
  const services = new Set(defaultPortfolio.flatMap((project) => project.services)).size;

  return (
    <>
      <Navbar />
      <main className="relative min-h-screen overflow-hidden bg-transparent pb-24 pt-36 md:pt-44">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-accent-electric/10 blur-[150px]" />

        <div className="container mx-auto max-w-7xl px-6">
          <div className="mb-16 grid gap-10 border-b border-white/10 pb-14 md:mb-20 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[.24em] text-accent-electric">Portfolio</p>
              <h1 className="max-w-4xl text-4xl font-medium leading-[1.06] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                Work made to help brands show up clearly.
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-[1.9] text-white/60 md:text-lg">
                Social media, short-form video and digital promotion projects for businesses across food, retail, hospitality
                and public health. Each project is built around a clear story and a practical goal.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 rounded-3xl border border-white/10 bg-white/[.025] p-6 md:p-7">
              <div>
                <p className="text-3xl font-medium text-white md:text-4xl">{defaultPortfolio.length}</p>
                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[.18em] text-white/40">Projects</p>
              </div>
              <div>
                <p className="text-3xl font-medium text-white md:text-4xl">{industries}</p>
                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[.18em] text-white/40">Industries</p>
              </div>
              <div>
                <p className="text-3xl font-medium text-white md:text-4xl">{services}</p>
                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[.18em] text-white/40">Services</p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {defaultPortfolio.map((project, index) => (
              <PortfolioCard key={project.slug} project={project} index={index} />
            ))}
          </div>

          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[28px] border border-white/10 bg-gradient-to-r from-accent-electric/[.14] via-white/[.035] to-white/[.025] p-7 md:mt-20 md:flex-row md:items-center md:p-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[.22em] text-accent-electric">Let’s create something</p>
              <h2 className="mt-3 text-2xl font-medium leading-snug text-white md:text-3xl">
                Have a brand story that needs a clearer voice?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/55 md:text-base">
                I’m open to opportunities to help brands communicate clearly, create engaging content and grow their digital
                presence.
              </p>
            </div>
            <Link
              href="/get-started"
              className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-accent-electric hover:text-white"
            >
              Start a project
              <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
