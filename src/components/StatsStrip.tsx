"use client";

import { motion } from "framer-motion";

const services = [
  { number: "01", label: "Digital marketing" },
  { number: "02", label: "Google & Meta Ads" },
  { number: "03", label: "Content creation" },
  { number: "04", label: "Electronic billboards" },
];

export default function StatsStrip() {
  return (
    <section className="relative border-b border-white/5 bg-transparent py-24">
      <div className="container mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          className="mb-16 text-center"
        >
          <h2 className="text-lg font-medium uppercase tracking-widest text-white/60">
            Digital marketing, paid ads, content and outdoor advertising — our core expertise
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative flex min-h-40 flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/5 bg-[#0A0A0A] p-8"
            >
              <div className="absolute left-0 right-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-accent-electric to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="relative z-10 mb-2 text-4xl font-bold text-white md:text-5xl">
                {service.number}
              </span>
              <span className="relative z-10 text-center text-sm font-medium tracking-wide text-white/50">
                {service.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
