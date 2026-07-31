import { motion } from "framer-motion";
import { JOURNEY } from "../../data/content";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="section-pad relative scroll-mt-24">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Experience"
          title="My learning journey"
          description="From my first HTML tag to shipping full-stack applications — one step at a time."
        />

        <div className="relative">
          {/* Timeline line */}
          <motion.div
            aria-hidden
            className="absolute top-0 bottom-0 left-[19px] w-px bg-gradient-to-b from-emerald-400 via-sky-400 to-orange-400/40 md:left-1/2"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "top" }}
          />

          <div className="space-y-10">
            {JOURNEY.map((step, i) => {
              const left = i % 2 === 0;
              return (
                <Reveal key={step.title} delay={0.05 * i} y={20}>
                  <div className="relative flex items-start gap-6 md:gap-0">
                    {/* Node (absolutely centered on desktop) */}
                    <div className="relative z-10 flex w-10 shrink-0 justify-center md:absolute md:left-1/2 md:-translate-x-1/2">
                      <span
                        className={`grid h-10 w-10 place-items-center rounded-full border-2 ${
                          step.current
                            ? "border-emerald-400 bg-emerald-400/20"
                            : "border-line bg-bg"
                        }`}
                      >
                        {step.current ? (
                          <span className="relative flex h-2.5 w-2.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                          </span>
                        ) : (
                          <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-emerald-400 to-sky-400" />
                        )}
                      </span>
                    </div>

                    {/* Card */}
                    <div className={`flex-1 md:w-1/2 ${left ? "md:mr-auto md:pr-14" : "md:ml-auto md:pl-14"}`}>
                      <div
                        className={`glass rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/30 ${
                          step.current ? "border-gradient" : ""
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-display text-base font-semibold text-ink">{step.title}</h3>
                          <span className="rounded-full border border-line bg-card px-3 py-0.5 font-mono text-[10px] tracking-wide text-muted uppercase">
                            {step.period}
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
