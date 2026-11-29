"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import MagneticButton from "./MagneticButton";
import type { PageContent } from "@/data/pages";

export default function DynamicPageTemplate({ data }: { data: PageContent }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className="relative min-h-screen overflow-hidden bg-transparent pb-24 pt-36 font-general">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-accent-electric/10 blur-[150px]" />

      <div className="container mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-sm font-medium uppercase tracking-widest text-white/40"
        >
          <Link href="/" className="transition-colors hover:text-white">Home</Link>
          <span className="px-3">/</span>
          <Link href="/#services" className="transition-colors hover:text-white">Services</Link>
          <span className="px-3">/</span>
          <span className="text-accent-electric">{data.title}</span>
        </motion.div>

        <div className={`mb-24 grid items-center gap-12 ${data.imageUrl ? "lg:grid-cols-[1.05fr_0.95fr]" : ""}`}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-accent-electric">Famora digital services</p>
            <h1 className="mb-6 text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl">
              {data.title}
            </h1>
            <p className="mb-6 text-xl font-medium leading-relaxed text-accent-electric md:text-2xl">{data.subtitle}</p>
            <p className="mb-9 text-lg leading-relaxed text-white/60">{data.description}</p>
            <MagneticButton>
              <Link
                href="/get-started"
                className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-base font-semibold text-black transition-colors hover:bg-accent-electric focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-electric"
              >
                Start a Project
              </Link>
            </MagneticButton>
          </motion.div>

          {data.imageUrl && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: "easeOut" }}
              className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-white/5"
            >
              <Image src={data.imageUrl} alt={data.title} fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" priority />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
            </motion.div>
          )}
        </div>

        <div className="grid gap-20">
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            aria-labelledby="service-includes"
          >
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent-electric">What we do</p>
            <h2 id="service-includes" className="mb-9 text-3xl font-medium text-white md:text-4xl">A thoughtful approach, made for your goals.</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {data.features.map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 text-white/75"
                >
                  {feature}
                </motion.div>
              ))}
            </div>
          </motion.section>

          {data.workflowSteps && (
            <section aria-labelledby="service-process">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent-electric">Our process</p>
              <h2 id="service-process" className="mb-9 text-3xl font-medium text-white md:text-4xl">A clear path from brief to delivery.</h2>
              <div className="relative grid gap-5 md:grid-cols-2">
                {data.workflowSteps.map((step, index) => (
                  <motion.article
                    key={step.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5, delay: index * 0.06 }}
                    className="rounded-2xl border border-white/10 bg-[#050505] p-7 md:p-8"
                  >
                    <span className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-accent-electric/40 text-sm font-semibold text-accent-electric">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mb-2 text-xl font-medium text-white">{step.title}</h3>
                    <p className="leading-relaxed text-white/55">{step.desc}</p>
                  </motion.article>
                ))}
              </div>
            </section>
          )}

          {data.faqs && (
            <section aria-labelledby="service-faqs">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent-electric">Common questions</p>
              <h2 id="service-faqs" className="mb-9 text-3xl font-medium text-white md:text-4xl">Frequently asked questions</h2>
              <div className="space-y-3">
                {data.faqs.map((faq, index) => {
                  const isOpen = openFaq === index;
                  return (
                    <div key={faq.q} className={`overflow-hidden rounded-2xl border transition-colors ${isOpen ? "border-accent-electric/40 bg-accent-electric/5" : "border-white/10 bg-[#050505]"}`}>
                      <button
                        type="button"
                        className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                      >
                        <span className="text-lg font-medium text-white">{faq.q}</span>
                        <ChevronDown aria-hidden="true" className={`shrink-0 text-white/50 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                      </button>
                      {isOpen && <p className="px-6 pb-6 leading-relaxed text-white/60">{faq.a}</p>}
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}
