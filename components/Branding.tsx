import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import { RevealGroup, RevealItem } from "./ui/Reveal";
import { BRANDING_ASSETS } from "@/lib/constants";
import { cn } from "@/lib/utils";

type MockupType =
  | "mark"
  | "card"
  | "doc"
  | "profile"
  | "box"
  | "social"
  | "browser"
  | "sign"
  | "stack";

const MOCKUPS: { label: string; type: MockupType }[] = [
  { label: "Logo", type: "mark" },
  { label: "Business Card", type: "card" },
  { label: "Letterhead", type: "doc" },
  { label: "Company Profile", type: "profile" },
  { label: "Packaging", type: "box" },
  { label: "Social Media", type: "social" },
  { label: "Website", type: "browser" },
  { label: "Signage", type: "sign" },
  { label: "Marketing Materials", type: "stack" },
];

function Mark() {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-700 font-display text-2xl font-bold text-white shadow-glow-sm">
        S
      </div>
    </div>
  );
}

function BizCard() {
  return (
    <div className="flex h-full items-center justify-center p-6">
      <div className="aspect-[1.6/1] w-full max-w-[220px] rounded-lg bg-gradient-to-br from-ink-700 to-ink-900 p-4 shadow-card ring-1 ring-white/10">
        <div className="flex h-full flex-col justify-between">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-brand-400 to-brand-700 text-[10px] font-bold text-white">
            S
          </div>
          <div className="space-y-1.5">
            <div className="h-1.5 w-2/3 rounded-full bg-white/40" />
            <div className="h-1 w-1/2 rounded-full bg-white/15" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Doc() {
  return (
    <div className="flex h-full items-center justify-center p-6">
      <div className="w-full max-w-[160px] rounded-md bg-white/[0.04] p-4 ring-1 ring-white/10">
        <div className="mb-3 h-1.5 w-8 rounded-full bg-brand-400" />
        <div className="space-y-1.5">
          {[100, 90, 95, 70, 85].map((w, i) => (
            <div key={i} className="h-1 rounded-full bg-white/15" style={{ width: `${w}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function Profile() {
  return (
    <div className="flex h-full items-center justify-center gap-2 p-6">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="h-24 w-14 rounded-sm bg-gradient-to-b from-ink-700 to-ink-800 ring-1 ring-white/10"
          style={{ transform: `translateY(${i === 1 ? -6 : 0}px)` }}
        />
      ))}
    </div>
  );
}

function Box() {
  return (
    <div className="flex h-full items-center justify-center p-6">
      <div className="relative h-20 w-20 [transform-style:preserve-3d]" style={{ transform: "rotateX(-16deg) rotateY(28deg)" }}>
        <div className="absolute inset-0 rounded-md bg-gradient-to-br from-brand-500 to-brand-800 shadow-card" />
        <div className="absolute inset-0 flex items-center justify-center font-display text-xs font-bold text-white/90">
          SBT
        </div>
      </div>
    </div>
  );
}

function Social() {
  return (
    <div className="flex h-full items-center justify-center p-6">
      <div className="grid w-full max-w-[140px] grid-cols-3 gap-1.5">
        {Array.from({ length: 9 }).map((_, i) => (
          <div
            key={i}
            className={cn(
              "aspect-square rounded-sm",
              i === 4 ? "bg-gradient-to-br from-brand-400 to-brand-700" : "bg-white/[0.06]"
            )}
          />
        ))}
      </div>
    </div>
  );
}

function Browser() {
  return (
    <div className="flex h-full items-center justify-center p-6">
      <div className="w-full max-w-[200px] overflow-hidden rounded-lg ring-1 ring-white/10">
        <div className="flex items-center gap-1 bg-white/[0.06] px-2.5 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
        </div>
        <div className="space-y-2 bg-white/[0.02] p-3">
          <div className="h-2 w-1/2 rounded-full bg-brand-400/70" />
          <div className="h-1 w-full rounded-full bg-white/15" />
          <div className="h-1 w-4/5 rounded-full bg-white/10" />
        </div>
      </div>
    </div>
  );
}

function Sign() {
  return (
    <div className="flex h-full items-center justify-center p-6">
      <div className="flex w-full max-w-[200px] items-center justify-center rounded-md border border-white/15 bg-gradient-to-b from-white/[0.05] to-transparent py-6">
        <span className="font-display text-lg font-bold tracking-tight text-white">SBT</span>
      </div>
    </div>
  );
}

function Stack() {
  return (
    <div className="flex h-full items-center justify-center p-6">
      <div className="relative h-20 w-16">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute inset-0 rounded-sm bg-ink-800 ring-1 ring-white/10"
            style={{ transform: `translate(${i * 6}px, ${-i * 6}px)`, zIndex: 3 - i }}
          >
            <div className="m-2 h-1 w-2/3 rounded-full bg-brand-400/70" />
          </div>
        ))}
      </div>
    </div>
  );
}

const RENDER: Record<MockupType, () => React.JSX.Element> = {
  mark: Mark,
  card: BizCard,
  doc: Doc,
  profile: Profile,
  box: Box,
  social: Social,
  browser: Browser,
  sign: Sign,
  stack: Stack,
};

export default function Branding() {
  return (
    <section className="section-pad relative">
      <Container>
        <SectionHeading
          kicker="Branding"
          title="Make Your Business Recognizable."
          description="A consistent identity across every touchpoint — from your logo to your packaging — builds trust the moment someone sees your brand."
        />

        <RevealGroup className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3">
          {MOCKUPS.map((m) => {
            const Render = RENDER[m.type];
            return (
              <RevealItem key={m.label}>
                <div className="group h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/30 hover:shadow-glow-sm">
                  <div className="h-36 sm:h-40">
                    <Render />
                  </div>
                  <div className="border-t border-white/10 px-4 py-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-white/60">
                      {m.label}
                    </span>
                  </div>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>

        <div className="mt-14 flex flex-wrap justify-center gap-3">
          {BRANDING_ASSETS.map((asset) => (
            <span
              key={asset.label}
              className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white/75"
            >
              <asset.icon className="h-4 w-4 text-brand-300" />
              {asset.label}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}
