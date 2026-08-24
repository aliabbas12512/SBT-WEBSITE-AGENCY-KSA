import { Check } from "lucide-react";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Button from "./ui/Button";
import { RevealGroup, RevealItem } from "./ui/Reveal";
import { PACKAGES } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Packages() {
  return (
    <section className="section-pad relative">
      <Container>
        <SectionHeading
          kicker="Packages"
          title="Solutions for Every Stage of Growth."
          description="Choose the level of support your business needs today — every package can grow with you. Pricing provided on request."
        />

        <RevealGroup className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <RevealItem key={pkg.name}>
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-2xl border p-8",
                  pkg.featured
                    ? "border-brand-500/50 bg-gradient-to-b from-brand-900/30 to-white/[0.02] shadow-glow"
                    : "border-white/10 bg-white/[0.02]"
                )}
              >
                {pkg.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-brand-500 to-brand-700 px-4 py-1 text-[11px] font-semibold uppercase tracking-wider text-white shadow-glow-sm">
                    Most Popular
                  </span>
                )}

                <h3 className="font-display text-2xl font-semibold text-white">{pkg.name}</h3>
                <p className="mt-1.5 text-sm text-white/55">{pkg.tagline}</p>

                <div className="mt-6 border-t border-white/10 pt-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/40">
                    Pricing available on request
                  </p>
                </div>

                <ul className="mt-6 flex-1 space-y-3.5">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-white/75">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" strokeWidth={2} />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Button
                    href="#contact"
                    variant={pkg.featured ? "primary" : "outline"}
                    className="w-full"
                  >
                    {pkg.cta}
                  </Button>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
