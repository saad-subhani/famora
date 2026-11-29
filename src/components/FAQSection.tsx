import Image from "next/image";
import { Plus } from "lucide-react";

const QUESTIONS = [
  {
    question: "What can Famora Marketing help with?",
    answer:
      "We bring brand strategy, visual identity, web design and development, SEO, paid campaigns, social content, e-commerce, and analytics together under one roof.",
  },
  {
    question: "Who do you work with?",
    answer:
      "We partner with startups, growing businesses, and established teams that want a thoughtful digital presence and a clear plan for what comes next.",
  },
  {
    question: "Do you work with clients outside Pakistan?",
    answer:
      "Yes. We are based in Pakistan and work remotely with clients across different markets and time zones.",
  },
  {
    question: "How does a project usually begin?",
    answer:
      "We start with a conversation about your goals, audience, and constraints. From there, we shape a scope, timeline, and team that fit the work.",
  },
  {
    question: "Can you support us after launch?",
    answer:
      "Yes. We can stay involved with ongoing optimization, content, campaign support, and the next round of improvements after your launch.",
  },
];

export default function FAQSection() {
  return (
    <section id="faq" className="relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20 lg:px-8">
        <div data-reveal="left" className="relative min-h-[360px] overflow-hidden rounded-2xl border border-white/10 bg-[#101b2a] sm:min-h-[480px]">
          <Image
            src="/images/faq-design-process.webp"
            alt="A digital designer reviewing a website layout and blue color swatches with a client."
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover object-[60%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#05080e]/85 via-[#05080e]/5 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-blue-200/75">
              Clear from day one
            </p>
            <p className="mt-3 max-w-sm text-2xl font-semibold leading-snug sm:text-3xl">
              Good partnerships start with good questions.
            </p>
          </div>
        </div>

        <div className="py-2" data-reveal>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-accent">
            FAQs
          </p>
          <h2 className="mb-8 max-w-2xl text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl">
            A few things you might be wondering.
          </h2>

          <div className="border-t border-white/10">
            {QUESTIONS.map((item, index) => (
              <details key={item.question} className="group border-b border-white/10">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left marker:hidden [&::-webkit-details-marker]:hidden sm:py-6">
                  <span className="flex items-start gap-4 text-base font-medium sm:text-lg">
                    <span className="mt-1 font-mono text-xs text-accent/75">0{index + 1}</span>
                    {item.question}
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-accent transition-transform duration-300 group-open:rotate-45 group-open:border-accent/50 group-open:bg-accent/10">
                    <Plus size={16} />
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 pl-9 text-sm leading-7 text-text/60 sm:text-base">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
