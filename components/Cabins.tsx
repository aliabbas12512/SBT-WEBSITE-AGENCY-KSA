import { ArrowUpRight, MessageCircle } from "lucide-react";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import { SITE } from "@/lib/constants";

const CABINS_URL = "https://sbt-cabins.vercel.app/";

const MODELS = [
  { name: "Porta Cabins & Site Offices", ar: "كبائن جاهزة ومكاتب مواقع" },
  { name: "Accommodation Units", ar: "وحدات سكن للعمال" },
  { name: "Guard Houses", ar: "غرف حراسة" },
  { name: "Portable Toilets & Ablution Blocks", ar: "حمامات متنقلة ووحدات وضوء" },
];

export default function Cabins() {
  return (
    <section id="cabins" className="section-pad relative">
      <Container>
        <SectionHeading kicker="SBT Cabins" title="Portable Cabins & Modular Buildings in Saudi Arabia." />
        <div className="mx-auto mt-14 max-w-4xl rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-10">
          <p className="text-sm leading-relaxed text-white/60">
            SBT Cabins, part of SBT SERVICES LTD, supplies prefabricated porta cabins,
            container offices, accommodation units, guard houses and portable toilets
            for construction, industrial, oil &amp; gas and commercial sites across
            Saudi Arabia. Published unit prices on the SBT Cabins catalogue range
            from SAR 4,500 to SAR 48,000 depending on model and specification.
          </p>
          <p dir="rtl" lang="ar" className="mt-4 text-right text-sm leading-relaxed text-white/50">
            كبائن SBT جزء من شركة SBT SERVICES LTD، وتوفر كبائن جاهزة ومكاتب مواقع
            ووحدات سكن وغرف حراسة وحمامات متنقلة لمواقع الإنشاءات والصناعة والنفط
            والغاز في جميع أنحاء المملكة العربية السعودية. تتراوح الأسعار المنشورة
            في الكتالوج بين 4,500 و48,000 ريال حسب الموديل والمواصفات.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {MODELS.map((m) => (
              <div key={m.name} className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                <p className="font-display text-base font-semibold text-white">{m.name}</p>
                <p dir="rtl" lang="ar" className="mt-1 text-right text-sm text-white/50">{m.ar}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={CABINS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-500">
              View SBT Cabins Catalogue <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm text-white/80 hover:border-brand-500/40 hover:text-white">
              <MessageCircle className="h-4 w-4" /> WhatsApp 0508202459
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
