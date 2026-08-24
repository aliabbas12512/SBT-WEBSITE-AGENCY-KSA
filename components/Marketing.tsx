import { ArrowRight, ArrowUpRight } from "lucide-react";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Button from "./ui/Button";
import Reveal, { RevealGroup, RevealItem } from "./ui/Reveal";
import { MARKETING_JOURNEY, MARKETING_SERVICES } from "@/lib/constants";

export default function Marketing() {
  return (
    <section className="section-pad relative">
      <Container>
        <SectionHeading
          kicker="Digital Marketing"
          title="Beautiful Design Gets Attention. Smart Marketing Gets Customers."
          description="SBT plans and runs marketing that turns visibility into real business — built on strategy, not guesswork."
        />

        <Reveal className="mt-14">
          <div className="mask-fade-x overflow-x-auto pb-2">
            <div className="mx-auto flex w-max items-center gap-3 sm:gap-4">
              {MARKETING_JOURNEY.map((step, i) => (
                <div key={step} className="flex items-center gap-3 sm:gap-4">
                  <div className="glass flex items-center rounded-full px-5 py-2.5 text-sm font-semibold text-white/85">
                    {step}
                  </div>
                  {i < MARKETING_JOURNEY.length - 1 && (
                    <ArrowRight className="h-4 w-4 shrink-0 text-brand-500/60" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <RevealGroup className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {MARKETING_SERVICES.map((service) => (
            <RevealItem key={service}>
              <div className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3.5 text-center text-sm font-medium text-white/75 transition-colors hover:border-brand-500/30 hover:text-white">
                {service}
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-14 flex justify-center">
          <Button href="#contact" variant="primary" icon={<ArrowUpRight className="h-4 w-4" />}>
            Grow My Business
          </Button>
        </div>
      </Container>
    </section>
  );
}
