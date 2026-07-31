import { Reveal } from "./Reveal";
import { cn } from "../../lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}

export function SectionHeading({ eyebrow, title, description, align = "center" }: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "mb-14 max-w-2xl md:mb-16",
        align === "center" ? "mx-auto text-center" : "text-left"
      )}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-1.5 font-mono text-[11px] font-medium tracking-[0.2em] text-accent uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
        {eyebrow}
      </span>
      <h2 className="mt-5 font-display text-[clamp(1.875rem,4vw,3.125rem)] font-bold tracking-tight text-balance text-ink">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">{description}</p>
      )}
    </Reveal>
  );
}
