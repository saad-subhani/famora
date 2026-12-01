import { ArrowUpRight, GraduationCap, Sparkles } from "lucide-react";
import Link from "next/link";
import { profileContent } from "@/data/portfolio";

export default function ProfessionalProfile() {
  return (
    <section id="profile" className="relative overflow-hidden border-t border-white/5 py-28 md:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-16 h-80 w-80 rounded-full bg-accent-electric/10 blur-[120px]" />
      <div className="container relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-20">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[.24em] text-accent-electric">Professional profile</p>
            <h2 className="text-4xl font-medium leading-[1.08] tracking-tight text-white md:text-6xl">{profileContent.name}</h2>
            <p className="mt-5 text-sm font-semibold uppercase leading-relaxed tracking-[.15em] text-white/45 md:text-base">
              {profileContent.roles.join(" · ")}
            </p>
            <p className="mt-8 max-w-2xl text-base leading-[1.9] text-white/60 md:text-lg">{profileContent.introduction}</p>

            <div className="mt-9 flex flex-wrap gap-3">
              {profileContent.links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[.025] px-4 py-2.5 text-sm text-white/65 transition hover:border-accent-electric/50 hover:text-white"
                >
                  {link.name}<span className="text-white/35">{link.label}</span><ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid content-start gap-7">
            <div className="rounded-3xl border border-white/10 bg-white/[.025] p-6 md:p-8">
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-accent-electric/30 bg-accent-electric/10 text-accent-electric"><Sparkles size={18} /></span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[.19em] text-white/40">Core skills</p>
                  <h3 className="mt-1 text-lg font-medium text-white">Creative and practical</h3>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {profileContent.skills.map((skill) => (
                  <span key={skill} className="rounded-full border border-white/10 px-3.5 py-2 text-xs font-medium text-white/65">{skill}</span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[.025] p-6 md:p-8">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-accent-electric/30 bg-accent-electric/10 text-accent-electric"><GraduationCap size={19} /></span>
                <p className="text-xs font-semibold uppercase tracking-[.19em] text-white/40">Education</p>
              </div>
              <h3 className="text-lg font-medium leading-snug text-white md:text-xl">{profileContent.education.qualification}</h3>
              <p className="mt-2 text-sm text-white/55">{profileContent.education.institution}</p>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-white/40">
                <span>Completed {profileContent.education.completed}</span>
                <span>CGPA {profileContent.education.cgpa}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6 rounded-3xl border border-white/10 bg-gradient-to-r from-accent-electric/[.12] to-white/[.025] p-6 md:mt-16 md:flex-row md:items-center md:justify-between md:p-9">
          <div className="max-w-3xl">
            <p className="text-base leading-relaxed text-white/75">{profileContent.closing}</p>
            <p className="mt-3 text-xs font-medium uppercase tracking-[.15em] text-white/40">Work samples: {profileContent.workSamples}</p>
          </div>
          <Link href="/portfolio" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition hover:bg-accent-electric hover:text-white">
            Explore selected work <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
