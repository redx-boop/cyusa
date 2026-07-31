import { Quote } from "lucide-react";
import { TESTIMONIALS } from "../../data/content";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-pad relative scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Testimonials"
          title="What people say"
          description="Placeholder quotes — swap them for real feedback anytime in the data file."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={0.08 * i}>
              <figure className="glass group flex h-full flex-col rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-400/25 hover:shadow-[0_16px_50px_rgba(16,185,129,0.1)]">
                <Quote className="h-7 w-7 text-emerald-400/60 transition-transform duration-300 group-hover:scale-110" />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span
                    className={`grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br ${t.gradient} font-display text-sm font-bold text-white`}
                  >
                    {t.initials}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-ink">{t.name}</div>
                    <div className="text-xs text-muted">{t.role}</div>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
