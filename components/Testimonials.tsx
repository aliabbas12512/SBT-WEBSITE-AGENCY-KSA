import { Quote } from "lucide-react";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import { RevealGroup, RevealItem } from "./ui/Reveal";
import { TESTIMONIALS } from "@/lib/constants";

export default function Testimonials() {
  return (
    <section className="section-pad relative">
      <Container>
        <SectionHeading
          kicker="Client Voices"
          title="What Businesses Say About Working With SBT."
        />

        <RevealGroup className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <RevealItem key={i}>
              <div className="flex h-full flex-col rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-8">
                <Quote className="h-7 w-7 text-brand-500/50" />
                <p className="mt-5 flex-1 text-sm leading-relaxed text-white/60">{t.quote}</p>
                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="text-sm font-semibold text-white/85">{t.name}</p>
                  <p className="text-xs text-white/45">{t.role}</p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <p className="mx-auto mt-8 max-w-lg text-center text-xs text-white/35">
          Placeholder content shown above — to be replaced with genuine client
          testimonials.
        </p>
      </Container>
    </section>
  );
}
