import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import SpotlightCard from "./ui/SpotlightCard";
import { RevealGroup, RevealItem } from "./ui/Reveal";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/constants";

export default function Services() {
  return (
    <section id="services" className="section-pad relative">
      <Container>
        <SectionHeading
          kicker="What We Do"
          title="Everything Your Business Needs to Go Digital."
          description="One agency. Complete digital solutions. From branding and websites to marketing and business growth."
        />

        <RevealGroup className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <RevealItem key={service.title}>
              <SpotlightCard className="h-full">
                <div className="flex h-full flex-col">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-brand-300 transition-colors duration-300 group-hover:border-brand-500/40 group-hover:text-brand-300">
                    <service.icon className="h-6 w-6" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-6 font-display text-lg font-semibold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-white/55">
                    {service.description}
                  </p>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white/40 transition-colors duration-300 group-hover:text-brand-300">
                    Learn more
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </SpotlightCard>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
