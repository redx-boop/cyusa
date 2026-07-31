import {
  Atom,
  Boxes,
  Database,
  GraduationCap,
  Layers,
  Palette,
  PenTool,
  Plug,
} from "lucide-react";
import { SERVICES } from "../../data/content";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  layers: Layers,
  palette: Palette,
  atom: Atom,
  boxes: Boxes,
  graduation: GraduationCap,
  pen: PenTool,
  plug: Plug,
  database: Database,
};

export default function Services() {
  return (
    <section id="services" className="section-pad relative scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Services"
          title="What I can do for you"
          description="From idea to production — the things I enjoy building most."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon] ?? Layers;
            return (
              <Reveal key={service.title} delay={0.05 * i}>
                <div className="glass group h-full rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-400/30 hover:shadow-[0_16px_44px_rgba(16,185,129,0.12)]">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-emerald-500/20 to-sky-500/20 text-emerald-400 transition-all duration-300 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-emerald-500 group-hover:to-sky-500 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold text-ink">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>
                  <p className="mt-4 font-mono text-[10px] tracking-wide text-emerald-400/70 uppercase">
                    {service.tech}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
