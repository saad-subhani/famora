"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "What digital services does Famora offer?",
    a: "We work across web development, graphic design, brand identity, UI/UX, social media content, SEO, and digital marketing.",
  },
  {
    q: "Can you design and build a complete website?",
    a: "Yes. We can help with the site structure, visual design, development, responsive layouts, and launch support.",
  },
  {
    q: "What is included in graphic design and branding?",
    a: "Projects can include logo design, visual identity, brand guidelines, campaign graphics, and digital assets, depending on your needs.",
  },
  {
    q: "Do you create social media content?",
    a: "Yes. We can shape a content direction and create on-brand graphics and campaign assets for your channels.",
  },
  {
    q: "How much does a project cost?",
    a: "Pricing depends on the scope, deliverables, and timeline. Share a few details and we will prepare a tailored proposal.",
  },
  {
    q: "Where is Famora based?",
    a: "We are based in F-8/3, Islamabad, Pakistan, and work with brands worldwide.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative border-t border-white/5 bg-transparent py-32">
      <div className="container mx-auto max-w-4xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          className="mb-20 text-center"
        >
          <h2 className="mb-6 text-[40px] font-medium leading-[1.1] text-white md:text-[56px]">
            Questions? We Have Answers
          </h2>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.q}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ delay: index * 0.1 }}
              className="overflow-hidden rounded-xl border border-white/10 bg-[#050505] transition-colors hover:border-white/20"
            >
              <button
                className="flex w-full items-center justify-between p-6 text-left"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                aria-expanded={openIndex === index}
              >
                <span className={`text-lg font-medium transition-colors ${openIndex === index ? "text-accent-electric" : "text-white"}`}>
                  {faq.q}
                </span>
                <span className="text-white/50">
                  {openIndex === index ? <Minus size={20} className="text-accent-electric" /> : <Plus size={20} />}
                </span>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 leading-relaxed text-white/60">{faq.a}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
