import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, ChevronRight } from "lucide-react";
import { SERVICES, type Service } from "@/data/services";

export default function ServiceDetail({ service }: { service: Service }) {
  const Icon = service.icon;
  const relatedServices = SERVICES.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-32 sm:pt-36 lg:pb-24">
        <div className="pointer-events-none absolute -right-48 top-32 h-[34rem] w-[34rem] rounded-full bg-accent/12 blur-[150px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16 lg:px-8">
          <div data-reveal>
            <div className="mb-9 flex flex-wrap items-center gap-2 text-xs text-text/45">
              <Link href="/" className="transition-colors hover:text-white">Home</Link>
              <ChevronRight size={13} />
              <Link href="/services" className="transition-colors hover:text-white">Services</Link>
              <ChevronRight size={13} />
              <span className="text-blue-200">{service.title}</span>
            </div>

            <p className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-accent">
              <Icon size={17} strokeWidth={1.7} /> {service.category} · {service.number}
            </p>
            <h1 className="max-w-2xl text-4xl font-bold leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl">
              {service.title}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-text/60 sm:text-lg">
              {service.description}
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link href="/#contact" className="inline-flex w-fit items-center gap-3 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-[#06101e] transition-transform hover:-translate-y-0.5">
                Talk about this service <ArrowUpRight size={17} />
              </Link>
              <Link href="/services" className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-text/65 transition-colors hover:text-white">
                <ArrowLeft size={15} /> All services
              </Link>
            </div>
          </div>

          <div data-reveal="right" className="relative min-h-[350px] overflow-hidden rounded-2xl border border-white/10 bg-[#101b2a] sm:min-h-[470px]">
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05080e]/75 via-transparent to-[#05080e]/10" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 sm:bottom-8 sm:left-8 sm:right-8">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-blue-200/75">Famora Marketing</p>
                <p className="mt-2 text-lg font-semibold">Based in Pakistan. Built for everywhere.</p>
              </div>
              <span className="hidden rounded-full border border-white/20 bg-black/25 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/75 backdrop-blur sm:block">
                {service.category}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#0d121b] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20 lg:px-8">
          <div data-reveal>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-accent">What to expect</p>
            <h2 className="text-3xl font-bold leading-tight sm:text-4xl">Clear scope. Useful outcomes.</h2>
            <p className="mt-5 text-sm leading-7 text-text/55 sm:text-base">{service.goodFit}</p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2" data-reveal>
            <div>
              <h3 className="mb-5 text-lg font-semibold">What we can work on</h3>
              <ul className="space-y-4">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-6 text-text/65">
                    <Check className="mt-0.5 shrink-0 text-accent" size={16} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-5 text-lg font-semibold">What this helps you do</h3>
              <ul className="space-y-4">
                {service.outcomes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-6 text-text/65">
                    <Check className="mt-0.5 shrink-0 text-blue-300" size={16} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-9 flex items-end justify-between gap-6" data-reveal>
            <div>
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-accent">Keep exploring</p>
              <h2 className="text-3xl font-bold sm:text-4xl">Related services</h2>
            </div>
            <Link href="/services" className="hidden items-center gap-2 text-sm font-semibold text-blue-200 hover:text-white sm:inline-flex">
              All services <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3" data-reveal>
            {relatedServices.map((item) => (
              <Link data-reveal-item key={item.slug} href={`/services/${item.slug}`} className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] transition-colors hover:border-accent/40">
                <div className="relative h-48 overflow-hidden bg-[#101b2a]">
                  <Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080b12]/60 to-transparent" />
                </div>
                <div className="flex items-center justify-between gap-4 p-5">
                  <span className="font-semibold">{item.title}</span>
                  <ArrowUpRight className="shrink-0 text-accent" size={17} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
