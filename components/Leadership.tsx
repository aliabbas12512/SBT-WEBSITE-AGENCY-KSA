import { Mail, MessageCircle, Building2 } from "lucide-react";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import { SITE } from "@/lib/constants";

const PRODUCTS = [
  { name: "SBT PDF Studio", desc: "Free online PDF editor — edit, merge, split, compress and OCR in English and Arabic.", href: "https://sbt-pdf-studio.vercel.app/" },
  { name: "SBT CV AI", desc: "AI CV builder with ATS scoring, job matching and cover letters in English and Arabic.", href: "https://sbt-cv-ai.vercel.app/" },
  { name: "Gulf Jobs Hub", desc: "Verified Gulf job listings published daily from official employer pages.", href: "https://www.sbtjobshub.online/jobs" },
  { name: "SBT Cinema AI", desc: "Story-to-screenplay and storyboard studio for creators.", href: "https://sbt-cinema-ai.vercel.app/" },
];

export default function Leadership() {
  return (
    <section id="leadership" className="section-pad relative">
      <Container>
        <SectionHeading kicker="Leadership" title="Led by Our Chief Executive Officer." />
        <div className="mx-auto mt-14 grid max-w-4xl gap-8 rounded-3xl border border-white/10 bg-white/[0.03] p-8 sm:grid-cols-[180px_1fr] md:p-10">
          <div className="mx-auto">
            <div aria-label="Ali Abbas, Chief Executive Officer of SBT SERVICES LTD" className="flex h-44 w-44 items-center justify-center rounded-3xl bg-gradient-to-br from-brand-400 to-brand-700 font-display text-6xl font-bold text-white ring-1 ring-white/15">AA</div>
          </div>
          <div>
            <h3 className="font-display text-2xl font-semibold text-white">Ali Abbas</h3>
            <p className="mt-1 text-sm font-medium text-brand-300">Chief Executive Officer, SBT SERVICES LTD</p>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              Ali Abbas is a software engineer and digital business builder with 8+ years of
              experience across web development, AI solutions, e-commerce and digital marketing.
              As CEO of SBT SERVICES LTD — a company registered in England and Wales, company
              number 17621598 — he leads product strategy, client delivery and international
              growth across the United Kingdom, Saudi Arabia and worldwide.
            </p>
            <p dir="rtl" lang="ar" className="mt-3 text-right text-sm leading-relaxed text-white/50">
              علي عباس هو الرئيس التنفيذي لشركة SBT SERVICES LTD المسجلة في إنجلترا وويلز،
              ويقود تطوير المواقع وحلول الذكاء الاصطناعي والتسويق الرقمي لعملاء المملكة
              العربية السعودية والمملكة المتحدة والعالم.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white/80 hover:border-brand-500/40 hover:text-white">
                <MessageCircle className="h-4 w-4" /> WhatsApp 0508202459
              </a>
              <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white/80 hover:border-brand-500/40 hover:text-white">
                <Mail className="h-4 w-4" /> {SITE.email}
              </a>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-white/50">
                <Building2 className="h-4 w-4" /> UK Company No. 17621598
              </span>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-4xl">
          <h3 className="text-center font-display text-xl font-semibold text-white">Products Built &amp; Operated by SBT</h3>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {PRODUCTS.map((p) => (
              <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-brand-500/40">
                <p className="font-display text-base font-semibold text-white">{p.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{p.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
