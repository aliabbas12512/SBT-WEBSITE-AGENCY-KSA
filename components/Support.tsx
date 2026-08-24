"use client";

import { motion } from "framer-motion";
import { LifeBuoy, MessageSquare, Wrench, TrendingUp } from "lucide-react";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

const ITEMS = [
  { icon: Wrench, label: "Technical Support" },
  { icon: MessageSquare, label: "Content & Update Requests" },
  { icon: TrendingUp, label: "Marketing Assistance" },
];

export default function Support() {
  return (
    <section className="section-pad relative overflow-hidden">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-10">
          <Reveal>
            <div className="relative mx-auto flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80">
              <div className="absolute inset-0 rounded-full border border-white/10" />
              <div className="absolute inset-6 rounded-full border border-white/10" />
              <div className="absolute inset-0 rounded-full bg-brand-700/10 blur-2xl" />

              <div className="glass-strong relative flex h-40 w-40 items-center justify-center rounded-full shadow-glow sm:h-52 sm:w-52">
                <svg viewBox="0 0 100 100" className="h-24 w-24 sm:h-32 sm:w-32">
                  <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
                  {Array.from({ length: 12 }).map((_, i) => {
                    const angle = (i / 12) * 2 * Math.PI;
                    const x1 = 50 + 40 * Math.sin(angle);
                    const y1 = 50 - 40 * Math.cos(angle);
                    const x2 = 50 + 44 * Math.sin(angle);
                    const y2 = 50 - 44 * Math.cos(angle);
                    return (
                      <line
                        key={i}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke="rgba(255,255,255,0.3)"
                        strokeWidth="1.5"
                      />
                    );
                  })}
                  <motion.line
                    x1="50"
                    y1="50"
                    x2="50"
                    y2="24"
                    stroke="#c3aaff"
                    strokeWidth="3"
                    strokeLinecap="round"
                    style={{ originX: "50px", originY: "50px" }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                  />
                  <motion.line
                    x1="50"
                    y1="50"
                    x2="50"
                    y2="32"
                    stroke="#8347ff"
                    strokeWidth="4"
                    strokeLinecap="round"
                    style={{ originX: "50px", originY: "50px" }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
                  />
                  <circle cx="50" cy="50" r="3" fill="white" />
                </svg>
              </div>

              {ITEMS.map((item, i) => {
                const angle = (i / ITEMS.length) * 2 * Math.PI - Math.PI / 2;
                const r = 130;
                const x = Math.cos(angle) * r;
                const y = Math.sin(angle) * r;
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, scale: 0.6 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.12, duration: 0.5 }}
                    className="glass absolute flex items-center gap-2 rounded-full px-3 py-2 shadow-card"
                    style={{
                      left: `calc(50% + ${x}px)`,
                      top: `calc(50% + ${y}px)`,
                      transform: "translate(-50%, -50%)",
                    }}
                  >
                    <item.icon className="h-3.5 w-3.5 text-brand-300" />
                    <span className="hidden whitespace-nowrap text-xs font-medium text-white/80 sm:inline">
                      {item.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </Reveal>

          <div>
            <SectionHeading
              align="left"
              kicker="Always Here"
              title="Your Business Doesn't Stop. Neither Do We."
              className="mx-0"
            />
            <Reveal delay={0.1}>
              <div className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-brand-500/30 bg-brand-500/10 px-5 py-2.5">
                <LifeBuoy className="h-4 w-4 text-brand-300" />
                <span className="text-sm font-semibold text-brand-200">24/7 Availability</span>
              </div>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-6 max-w-lg text-balance text-base leading-relaxed text-white/60 md:text-lg">
                Need an urgent update, technical support or marketing
                assistance? Our team is available around the clock to help
                keep your digital business running smoothly.
              </p>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
