"use client";

import { useState } from "react";
import { Send, MessageCircle, Mail, Phone, MapPin, LifeBuoy } from "lucide-react";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import { SITE, SERVICE_OPTIONS, BUDGET_OPTIONS } from "@/lib/constants";

type FormState = {
  name: string;
  company: string;
  phone: string;
  email: string;
  service: string;
  budget: string;
  details: string;
};

const INITIAL: FormState = {
  name: "",
  company: "",
  phone: "",
  email: "",
  service: SERVICE_OPTIONS[0],
  budget: BUDGET_OPTIONS[0],
  details: "",
};

function buildMessage(form: FormState) {
  return [
    `New project inquiry via sbtagency.com`,
    ``,
    `Name: ${form.name}`,
    form.company && `Company: ${form.company}`,
    `Phone/WhatsApp: ${form.phone}`,
    form.email && `Email: ${form.email}`,
    `Service Required: ${form.service}`,
    `Budget Range: ${form.budget}`,
    ``,
    `Project Details:`,
    form.details || "—",
  ]
    .filter(Boolean)
    .join("\n");
}

export default function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [submitted, setSubmitted] = useState(false);

  const update =
    (key: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const isValid = form.name.trim() !== "" && form.phone.trim() !== "";

  function handleQuoteSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid) return;
    const subject = encodeURIComponent(`Project Quote Request — ${form.name}`);
    const body = encodeURIComponent(buildMessage(form));
    setSubmitted(true);
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  }

  function handleWhatsApp() {
    if (!isValid) return;
    const text = encodeURIComponent(buildMessage(form));
    setSubmitted(true);
    window.open(`${SITE.whatsappHref}?text=${text}`, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="contact" className="section-pad relative overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-brand-700/15 blur-[150px]" />
      <Container>
        <SectionHeading
          kicker="Let's Talk"
          title="Ready to Build Something Great?"
          description="Tell us what you're building. We'll help you turn it into a professional digital business."
        />

        <div className="mx-auto mt-16 grid max-w-5xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <form
              onSubmit={handleQuoteSubmit}
              className="card-surface space-y-5 p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/50">
                    Name *
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={update("name")}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-brand-500/50 focus:bg-white/[0.05]"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/50">
                    Company
                  </label>
                  <input
                    value={form.company}
                    onChange={update("company")}
                    placeholder="Business name"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-brand-500/50 focus:bg-white/[0.05]"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/50">
                    Phone / WhatsApp *
                  </label>
                  <input
                    required
                    value={form.phone}
                    onChange={update("phone")}
                    placeholder="+966 ..."
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-brand-500/50 focus:bg-white/[0.05]"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/50">
                    Email
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={update("email")}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-brand-500/50 focus:bg-white/[0.05]"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/50">
                    Service Required
                  </label>
                  <select
                    value={form.service}
                    onChange={update("service")}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none transition-colors focus:border-brand-500/50 focus:bg-white/[0.05]"
                  >
                    {SERVICE_OPTIONS.map((s) => (
                      <option key={s} value={s} className="bg-ink-900">
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/50">
                    Budget Range
                  </label>
                  <select
                    value={form.budget}
                    onChange={update("budget")}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none transition-colors focus:border-brand-500/50 focus:bg-white/[0.05]"
                  >
                    {BUDGET_OPTIONS.map((b) => (
                      <option key={b} value={b} className="bg-ink-900">
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/50">
                  Project Details
                </label>
                <textarea
                  value={form.details}
                  onChange={update("details")}
                  rows={4}
                  placeholder="Tell us about your business and what you'd like to build..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-brand-500/50 focus:bg-white/[0.05]"
                />
              </div>

              {!isValid && (
                <p className="text-xs text-white/40">* Name and Phone/WhatsApp are required.</p>
              )}
              {submitted && (
                <p className="text-xs font-medium text-brand-300">
                  Thanks — your details are ready to send. Complete the send in the window that
                  opened.
                </p>
              )}

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <button type="submit" disabled={!isValid} className="btn-primary flex-1 disabled:cursor-not-allowed disabled:opacity-40">
                  <Send className="h-4 w-4" />
                  Request a Quote
                </button>
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  disabled={!isValid}
                  className="btn flex-1 border border-[#25D366]/40 bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366]/20 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </button>
              </div>
            </form>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="flex h-full flex-col gap-5">
              <div className="card-surface flex-1 space-y-6 p-6 sm:p-8">
                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-300" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/40">
                      Email
                    </p>
                    <a href={`mailto:${SITE.email}`} className="block text-sm text-white/80 hover:text-white">
                      {SITE.email}
                    </a>
                    <a
                      href={`mailto:${SITE.emailSecondary}`}
                      className="block text-sm text-white/60 hover:text-white"
                    >
                      {SITE.emailSecondary}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-300" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/40">
                      Phone
                    </p>
                    <a href={SITE.phoneHref} className="text-sm text-white/80 hover:text-white">
                      {SITE.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-300" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/40">
                      Location
                    </p>
                    <p className="text-sm text-white/80">{SITE.address}</p>
                    <p className="text-xs text-white/45">{SITE.serviceArea}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5 border-t border-white/10 pt-6">
                  <LifeBuoy className="mt-0.5 h-5 w-5 shrink-0 text-brand-300" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/40">
                      Availability
                    </p>
                    <p className="text-sm text-white/80">24/7 Support Available</p>
                  </div>
                </div>
              </div>

              <a
                href={SITE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="card-surface flex items-center justify-between p-6 transition-colors hover:border-[#25D366]/40 sm:p-8"
              >
                <div>
                  <p className="font-display text-lg font-semibold text-white">
                    Prefer to chat directly?
                  </p>
                  <p className="mt-1 text-sm text-white/55">Message us on WhatsApp anytime.</p>
                </div>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#25D366]/15 text-[#25D366]">
                  <MessageCircle className="h-5 w-5" />
                </div>
              </a>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
