import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import { RevealGroup, RevealItem } from "./ui/Reveal";
import { WHY_US } from "@/lib/constants";

export default function WhyUs() {
  return (
    <section className="section-pad relative">
      <Container>
        <SectionHeading kicker="Why SBT" title="Why Businesses Choose SBT" />

        <RevealGroup className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_US.map((card) => (
            <RevealItem key={card.title}>
              <div className="h-full rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.03] to-transparent p-7 transition-colors duration-300 hover:border-brand-500/30">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/10 text-brand-300">
                  <card.icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <h3 className="mt-5 font-display text-base font-semibold text-white">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/55">{card.description}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
