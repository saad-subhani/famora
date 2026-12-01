"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const processSteps = [
  {
    number: "01",
    title: "Understand the brief",
    description: "We get to know your business, audience, goals, and what success should look like.",
  },
  {
    number: "02",
    title: "Set a clear direction",
    description: "We shape the strategy, structure, and creative direction before the making begins.",
  },
  {
    number: "03",
    title: "Design and build",
    description: "We create your brand, website, or campaign with regular feedback along the way.",
  },
  {
    number: "04",
    title: "Refine and deliver",
    description: "We polish the details together and prepare the final work for launch and everyday use.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden border-t border-white/5 py-24 md:py-32">
      <div className="container mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-accent-electric">
              How we work
            </p>
            <h2 className="mb-6 text-4xl font-medium leading-tight text-white md:text-5xl">
              Good work starts with a clear process.
            </h2>
            <p className="mb-9 max-w-xl text-lg leading-relaxed text-white/60">
              Famora is a digital marketing and advertising studio in Islamabad. We bring digital marketing, Google and Meta advertising, content creation, electronic billboards, brand identity and web development together to help businesses show up with confidence.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-white/5"
          >
            <Image
              src="/images/about-studio.webp"
              alt="Creative team collaborating on a digital design project"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            <p className="absolute bottom-6 left-6 text-sm font-medium tracking-wide text-white/90">
              Thoughtful from first sketch to final launch
            </p>
          </motion.div>
        </div>

        <div className="relative">
          <div aria-hidden="true" className="absolute bottom-8 left-[23px] top-8 w-px bg-gradient-to-b from-accent-electric/70 via-white/15 to-transparent md:left-[27px]" />
          <div className="space-y-5">
            {processSteps.map((step, index) => (
              <motion.article
                key={step.number}
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: "easeOut" }}
                className="relative grid grid-cols-[48px_1fr] gap-5 rounded-2xl border border-white/10 bg-white/[0.025] p-5 md:grid-cols-[56px_1fr] md:gap-7 md:p-7"
              >
                <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-accent-electric/40 bg-[#050505] text-sm font-semibold text-accent-electric md:h-14 md:w-14">
                  {step.number}
                </span>
                <div className="py-1">
                  <h3 className="mb-2 text-xl font-medium text-white md:text-2xl">{step.title}</h3>
                  <p className="max-w-xl leading-relaxed text-white/55">{step.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
