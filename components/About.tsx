import { PenTool, Cpu, Layers, Megaphone, Target } from "lucide-react";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Reveal, { RevealGroup, RevealItem } from "./ui/Reveal";

const PILLARS = [
  { icon: PenTool, label: "Design" },
  { icon: Cpu, label: "Technology" },
  { icon: Layers, label: "Branding" },
  { icon: Megaphone, label: "Marketing" },
  { icon: Target, label: "Business Strategy" },
];

export default function About() {
  return (
    <section id="about" className="section-pad relative overflow-hidden">
      <div className="pointer-events-none absolute -left-40 top-1/4 h-[420px] w-[420px] rounded-full bg-brand-700/15 blur-[130px]" />
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-10">
          <div>
            <SectionHeading
              align="left"
              kicker="About SBT"
              title="More Than an Agency. Your Digital Growth Partner."
              className="mx-0"
            />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-lg text-balance text-base leading-relaxed text-white/60 md:text-lg">
                SBT combines design, technology, branding, marketing and
                business strategy into one focused partnership — helping
                businesses transform ideas into professional digital brands
                that are built to grow.
              </p>
            </Reveal>

            <RevealGroup className="mt-8 flex flex-wrap gap-3">
              {PILLARS.map((p) => (
                <RevealItem key={p.label} y={12}>
                  <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-white/80">
                    <p.icon className="h-4 w-4 text-brand-300" />
                    {p.label}
                  </span>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          <Reveal delay={0.15}>
            <div className="relative mx-auto flex h-72 w-72 items-center justify-center sm:h-96 sm:w-96">
              <div className="absolute inset-0 rounded-full border border-dashed border-white/10" />
              <div className="absolute inset-10 rounded-full border border-white/10" />

              <div className="glass-strong relative z-10 flex h-24 w-24 items-center justify-center rounded-2xl shadow-glow sm:h-28 sm:w-28">
                <span className="font-display text-3xl font-bold text-white">SBT</span>
              </div>

              {PILLARS.map((p, i) => {
                const angle = (i / PILLARS.length) * 2 * Math.PI - Math.PI / 2;
                const r = 130;
                const x = Math.cos(angle) * r;
                const y = Math.sin(angle) * r;
                return (
                  <div
                    key={p.label}
                    className="glass absolute flex flex-col items-center gap-1.5 rounded-2xl px-3.5 py-3 text-center shadow-card sm:px-4"
                    style={{
                      left: `calc(50% + ${x}px)`,
                      top: `calc(50% + ${y}px)`,
                      transform: "translate(-50%, -50%)",
                    }}
                  >
                    <p.icon className="h-4 w-4 text-brand-300" />
                    <span className="whitespace-nowrap text-[11px] font-medium text-white/70">
                      {p.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
