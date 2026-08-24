import Container from "./ui/Container";
import Reveal from "./ui/Reveal";
import { ArrowRight } from "lucide-react";
import { STATEMENT_JOURNEY } from "@/lib/constants";

export default function Statement() {
  return (
    <section id="solutions" className="section-pad relative overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-800/15 blur-[160px]" />
      <Container className="relative text-center">
        <Reveal>
          <span className="kicker">Beyond Web Design</span>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="mt-6 font-display text-3xl font-semibold tracking-tightest text-white/70 sm:text-4xl">
            We Don&apos;t Just Build Websites.
          </h2>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mt-3 font-display text-4xl font-bold tracking-tightest text-gradient sm:text-6xl md:text-7xl">
            We Build Businesses Online.
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <p className="mx-auto mt-8 max-w-2xl text-balance text-base leading-relaxed text-white/55 md:text-lg">
            SBT helps businesses create a complete professional digital
            presence — from identity and branding to website, Google
            presence, social media, advertising and customer acquisition.
          </p>
        </Reveal>

        <Reveal delay={0.32} className="mt-16">
          <div className="mask-fade-x overflow-x-auto pb-2">
            <div className="mx-auto flex w-max items-center gap-3 sm:gap-4">
              {STATEMENT_JOURNEY.map((step, i) => (
                <div key={step} className="flex items-center gap-3 sm:gap-4">
                  <div className="glass flex items-center rounded-full px-5 py-2.5 text-sm font-semibold text-white/85 sm:text-base">
                    {step}
                  </div>
                  {i < STATEMENT_JOURNEY.length - 1 && (
                    <ArrowRight className="h-4 w-4 shrink-0 text-brand-500/60" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
