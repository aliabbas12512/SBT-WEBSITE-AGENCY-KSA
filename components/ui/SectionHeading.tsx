import { cn } from "@/lib/utils";
import Reveal from "./Reveal";

export default function SectionHeading({
  kicker,
  title,
  description,
  align = "center",
  className,
  titleClassName,
}: {
  kicker?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "center" | "left";
  className?: string;
  titleClassName?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {kicker && (
        <Reveal>
          <span className="kicker mb-5">{kicker}</span>
        </Reveal>
      )}
      <Reveal delay={0.08}>
        <h2
          className={cn(
            "font-display text-3xl font-semibold leading-[1.08] tracking-tightest text-white sm:text-4xl md:text-5xl",
            titleClassName
          )}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p className="mt-5 text-balance text-base leading-relaxed text-white/60 md:text-lg">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
