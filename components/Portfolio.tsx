"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import { RevealGroup, RevealItem } from "./ui/Reveal";
import { PORTFOLIO_ITEMS } from "@/lib/constants";

const GRADIENTS = [
  "from-brand-600/40 via-ink-900 to-ink-950",
  "from-violet-600/30 via-ink-900 to-ink-950",
  "from-brand-800/50 via-ink-900 to-ink-950",
  "from-brand-500/30 via-ink-900 to-ink-950",
];

export default function Portfolio() {
  return (
    <section id="work" className="section-pad relative">
      <Container>
        <SectionHeading
          kicker="Our Work"
          title="Digital Experiences Built to Stand Out."
          description="A glimpse of the kind of premium digital experiences SBT designs across industries — case studies added as projects launch."
        />

        <RevealGroup className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_ITEMS.map((item, i) => (
            <RevealItem key={item.title}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="group h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]"
              >
                <div
                  className={`relative flex h-52 items-center justify-center overflow-hidden bg-gradient-to-br ${
                    GRADIENTS[i % GRADIENTS.length]
                  }`}
                >
                  <div className="absolute inset-0 bg-grid opacity-20" />
                  <span className="pointer-events-none select-none font-display text-6xl font-bold text-white/10 transition-transform duration-500 group-hover:scale-110">
                    {item.category.slice(0, 2).toUpperCase()}
                  </span>
                  <span className="absolute right-3 top-3 rounded-full border border-white/15 bg-ink-950/60 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/60 backdrop-blur">
                    Sample Concept
                  </span>
                </div>

                <div className="p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-brand-300">
                    {item.category}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">{item.description}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-white/50"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#contact"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 transition-colors group-hover:text-brand-300"
                  >
                    Start a Similar Project
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </motion.div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
