import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Button from "./ui/Button";
import { RevealGroup, RevealItem } from "./ui/Reveal";
import { CheckCircle2, ArrowUpRight } from "lucide-react";
import { BUSINESS_SETUP_CHECKLIST } from "@/lib/constants";

export default function BusinessSetup() {
  return (
    <section className="section-pad relative">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <SectionHeading
              align="left"
              kicker="Complete Business Digital Setup"
              title="Launch Your Business. We'll Handle the Digital Side."
              description="Whether you're starting fresh or already running, SBT can help your business establish its complete digital presence — every piece, working together."
              className="mx-0"
            />
            <div className="mt-10">
              <Button href="#contact" variant="primary" icon={<ArrowUpRight className="h-4 w-4" />}>
                Build My Business Presence
              </Button>
            </div>
          </div>

          <RevealGroup
            stagger={0.04}
            className="grid grid-cols-1 gap-x-6 gap-y-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:grid-cols-2 sm:p-8"
          >
            {BUSINESS_SETUP_CHECKLIST.map((item) => (
              <RevealItem key={item.label} y={12}>
                <div className="flex items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-white/[0.03]">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-400" strokeWidth={1.75} />
                  <span className="text-sm font-medium text-white/80">{item.label}</span>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Container>
    </section>
  );
}
