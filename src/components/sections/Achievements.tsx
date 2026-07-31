import { Award, Rocket, Sparkles, Target } from "lucide-react";
import { ACHIEVEMENTS } from "../../data/content";
import { CountUp } from "../ui/CountUp";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

const ICONS = {
  rocket: Rocket,
  sparkles: Sparkles,
  award: Award,
  target: Target,
};

export default function Achievements() {
  return (
    <section id="achievements" className="section-pad relative scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Achievements"
          title="Milestones worth counting"
          description="Numbers that tell the story of consistent, focused work."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ACHIEVEMENTS.map((a, i) => {
            const Icon = ICONS[a.icon as keyof typeof ICONS] ?? Rocket;
            return (
              <Reveal key={a.label} delay={0.07 * i}>
                <div className="group border-gradient relative h-full rounded-3xl p-6 text-center transition-transform duration-300 hover:-translate-y-1.5">
                  <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-emerald-500/20 to-sky-500/20 text-emerald-400 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div className="mt-4 font-display text-4xl font-extrabold text-gradient">
                    <CountUp to={a.value} suffix={a.suffix} />
                  </div>
                  <div className="mt-1 font-semibold text-ink">{a.label}</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">{a.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
