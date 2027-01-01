import Container from "./ui/Container";
import { SITE } from "@/lib/constants";

export default function LegalPage({ title, titleAr, updated, sections }: {
  title: string; titleAr: string; updated: string;
  sections: { heading: string; body: string }[];
}) {
  return (
    <main className="pb-24 pt-32">
      <Container>
        <div className="mx-auto max-w-3xl">
          <a href="/" className="text-sm text-brand-300 hover:text-brand-200">← SBT SERVICES LTD</a>
          <h1 className="mt-6 font-display text-4xl font-bold text-white">{title}</h1>
          <p dir="rtl" lang="ar" className="mt-2 text-right text-lg text-white/50">{titleAr}</p>
          <p className="mt-3 text-xs text-white/40">Last updated: {updated}</p>
          <div className="mt-10 space-y-8">
            {sections.map((s) => (
              <section key={s.heading}>
                <h2 className="font-display text-lg font-semibold text-white">{s.heading}</h2>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{s.body}</p>
              </section>
            ))}
          </div>
          <p className="mt-14 border-t border-white/10 pt-6 text-xs leading-relaxed text-white/40">
            SBT SERVICES LTD, registered in England and Wales, company number 17621598.
            Chief Executive Officer: Ali Abbas. Email: {SITE.email}. WhatsApp: 0508202459.
          </p>
        </div>
      </Container>
    </main>
  );
}
