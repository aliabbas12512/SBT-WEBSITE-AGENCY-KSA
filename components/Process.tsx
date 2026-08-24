"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import { PROCESS_STEPS } from "@/lib/constants";

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.4"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" className="section-pad relative">
      <Container>
        <SectionHeading
          kicker="How We Work"
          title="A Clear Process, From Idea to Growth."
          description="Every project follows a structured path so nothing is left to chance."
        />

        <div ref={ref} className="relative mx-auto mt-20 max-w-3xl">
          <div className="absolute left-[27px] top-2 h-[calc(100%-16px)] w-px bg-white/10 sm:left-[31px]" />
          <motion.div
            style={{ scaleY }}
            className="absolute left-[27px] top-2 h-[calc(100%-16px)] w-px origin-top bg-gradient-to-b from-brand-400 to-brand-700 sm:left-[31px]"
          />

          <div className="space-y-10">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal key={step.index} delay={i * 0.05} y={20}>
                <div className="relative flex gap-6 pl-0 sm:gap-8">
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-ink-900 text-brand-300 shadow-card sm:h-16 sm:w-16">
                    <step.icon className="h-6 w-6" strokeWidth={1.75} />
                  </div>
                  <div className="flex-1 rounded-2xl border border-white/10 bg-white/[0.02] px-6 py-5">
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-sm font-semibold text-brand-400">
                        {step.index}
                      </span>
                      <h3 className="font-display text-lg font-semibold text-white sm:text-xl">
                        {step.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-white/55 sm:text-base">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
