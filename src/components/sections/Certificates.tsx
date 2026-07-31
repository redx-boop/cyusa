import { Award, BadgeCheck, Code2, PenTool, Server } from "lucide-react";
import { CERTIFICATES } from "../../data/content";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { cn } from "../../lib/utils";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  award: Award,
  code: Code2,
  server: Server,
  pen: PenTool,
};

export default function Certificates() {
  return (
    <section id="certificates" className="section-pad relative scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Certificates"
          title="Certified progress"
          description="Formalizing the journey — replace these with your real certificates."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATES.map((cert, i) => {
            const Icon = ICONS[cert.icon] ?? Award;
            return (
              <Reveal key={cert.title} delay={0.07 * i}>
                <div className="glass group relative h-full overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-400/30">
                  <div
                    className={cn(
                      "absolute inset-x-0 top-0 h-1 bg-gradient-to-r",
                      cert.gradient,
                      "opacity-70 transition-opacity group-hover:opacity-100"
                    )}
                  />
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-line bg-card text-emerald-400 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold text-ink">{cert.title}</h3>
                  <p className="mt-1 text-xs text-muted">{cert.issuer}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="rounded-full border border-line bg-card px-3 py-1 font-mono text-[10px] text-muted">
                      {cert.year}
                    </span>
                    <BadgeCheck className="h-4 w-4 text-emerald-400" />
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
