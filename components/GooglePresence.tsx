import { Search, Star, MapPin, ArrowUpRight, Phone, Clock3 } from "lucide-react";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Button from "./ui/Button";
import Reveal from "./ui/Reveal";
import { RevealGroup, RevealItem } from "./ui/Reveal";
import { GOOGLE_SERVICES } from "@/lib/constants";

export default function GooglePresence() {
  return (
    <section className="section-pad relative overflow-hidden">
      <div className="pointer-events-none absolute -right-40 top-1/3 h-[420px] w-[420px] rounded-full bg-brand-700/15 blur-[130px]" />
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-10">
          <div>
            <SectionHeading
              align="left"
              kicker="Google Presence"
              title="Get Found Where Your Customers Search."
              description="SBT helps businesses establish and optimize their Google presence — so customers can find, trust and contact you before they even reach your website."
              className="mx-0"
            />

            <RevealGroup className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {GOOGLE_SERVICES.map((item) => (
                <RevealItem key={item.label} y={12}>
                  <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-3">
                    <item.icon className="h-4 w-4 shrink-0 text-brand-300" />
                    <span className="text-xs font-medium leading-tight text-white/75">
                      {item.label}
                    </span>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>

            <div className="mt-10">
              <Button href="#contact" variant="primary" icon={<ArrowUpRight className="h-4 w-4" />}>
                Improve My Google Presence
              </Button>
            </div>
          </div>

          <Reveal delay={0.1}>
            <div className="glass-strong mx-auto w-full max-w-md rounded-2xl p-5 shadow-card sm:p-6">
              <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5">
                <Search className="h-4 w-4 text-white/40" />
                <span className="text-sm text-white/50">best digital agency near me</span>
              </div>

              <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-700 font-display text-lg font-bold text-white">
                    S
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-base font-semibold text-white">
                      SBT Websites &amp; Services
                    </p>
                    <div className="mt-1 flex items-center gap-1.5">
                      <div className="flex text-amber-400">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="h-3.5 w-3.5" fill="currentColor" strokeWidth={0} />
                        ))}
                      </div>
                      <span className="text-xs text-white/50">Digital Agency</span>
                    </div>
                    <div className="mt-3 space-y-1.5 text-xs text-white/50">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-brand-300" />
                        Dammam, Eastern Province, Saudi Arabia
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock3 className="h-3.5 w-3.5 text-brand-300" />
                        Open · 24/7 Support Available
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Phone className="h-3.5 w-3.5 text-brand-300" />
                        Contact via WhatsApp
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-center text-[11px] uppercase tracking-widest text-white/30">
                Illustrative preview
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
