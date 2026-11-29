"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MoveRight } from "lucide-react";
import { SERVICES } from "@/data/services";

const CONTACT_EMAIL = "hello@famoramarketing.com";

export default function ContactSection() {
  const [status, setStatus] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "");
    const email = String(form.get("email") || "");
    const company = String(form.get("company") || "Not provided");
    const service = String(form.get("service") || "Not selected");
    const message = String(form.get("message") || "");
    const subject = `Project enquiry from ${name}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Company: ${company}`,
      `Service: ${service}`,
      "",
      message,
    ].join("\n");

    setStatus("Your email app should open with your enquiry ready to send.");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="relative isolate overflow-hidden bg-[#0d121b] py-24 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-24 -z-10 h-[28rem] w-[28rem] rounded-full bg-accent/12 blur-[140px]" />

      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20 lg:px-8">
        <div className="flex flex-col" data-reveal>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-accent">Contact Famora</p>
          <h2 className="max-w-xl text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
            Tell us what you want to make possible.
          </h2>
          <p className="mt-6 max-w-lg text-base leading-8 text-text/60 sm:text-lg">
            Share a little about your business and what you are working toward. We will take it from there.
          </p>

          <div className="mt-10 space-y-4">
            <a href={`mailto:${CONTACT_EMAIL}`} className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition-colors hover:border-accent/40">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                <Mail size={19} strokeWidth={1.6} />
              </span>
              <span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.23em] text-text/40">Project enquiries</span>
                <span className="mt-2 block break-all text-sm font-semibold text-text/85 transition-colors group-hover:text-blue-200 sm:text-base">{CONTACT_EMAIL}</span>
              </span>
              <ArrowUpRight className="ml-auto shrink-0 text-text/35 transition-colors group-hover:text-accent" size={17} />
            </a>

            <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                <MapPin size={19} strokeWidth={1.6} />
              </span>
              <span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.23em] text-text/40">Our base</span>
                <span className="mt-2 block text-sm font-semibold text-text/85 sm:text-base">Pakistan · Working worldwide</span>
                <span className="mt-1 block text-sm text-text/45">Remote-first collaboration across time zones.</span>
              </span>
            </div>
          </div>

          <Link href="/services" className="mt-8 inline-flex w-fit items-center gap-2 text-sm font-semibold text-blue-200 transition-colors hover:text-white">
            Explore our services <MoveRight size={16} />
          </Link>
        </div>

        <div data-reveal="right" className="rounded-[1.75rem] border border-white/10 bg-[#080d15] p-6 shadow-[0_28px_90px_rgba(0,0,0,0.24)] sm:p-9 lg:p-10">
          <div className="mb-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-blue-200/70">Project enquiry</p>
            <h3 className="mt-3 text-2xl font-semibold sm:text-3xl">A few details to get us started.</h3>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm text-text/70">
                Your name <span className="text-accent">*</span>
                <input required name="name" autoComplete="name" className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/25 focus:border-accent/70" placeholder="Name" />
              </label>
              <label className="block text-sm text-text/70">
                Email address <span className="text-accent">*</span>
                <input required name="email" type="email" autoComplete="email" className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/25 focus:border-accent/70" placeholder="you@company.com" />
              </label>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm text-text/70">
                Company <span className="text-text/35">(optional)</span>
                <input name="company" autoComplete="organization" className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/25 focus:border-accent/70" placeholder="Company name" />
              </label>
              <label className="block text-sm text-text/70">
                What do you need?
                <select name="service" defaultValue="" className="mt-2 w-full rounded-xl border border-white/10 bg-[#111a27] px-4 py-3 text-sm text-white/75 outline-none transition-colors focus:border-accent/70">
                  <option value="">Choose a service</option>
                  {SERVICES.map((service) => <option key={service.slug} value={service.title}>{service.title}</option>)}
                </select>
              </label>
            </div>

            <label className="block text-sm text-text/70">
              Tell us a little about the project <span className="text-accent">*</span>
              <textarea required name="message" rows={5} className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm leading-6 text-white outline-none transition-colors placeholder:text-white/25 focus:border-accent/70" placeholder="What are you building, and what would you like to improve?" />
            </label>

            <div className="flex flex-col items-start gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
              <button type="submit" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-accent px-6 text-sm font-semibold text-[#06101e] transition-transform hover:-translate-y-0.5 hover:bg-cyan-300">
                Prepare enquiry <ArrowUpRight size={17} />
              </button>
              <p role="status" aria-live="polite" className="max-w-xs text-xs leading-5 text-text/40">
                {status || "This opens your email app with the message ready to send."}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
