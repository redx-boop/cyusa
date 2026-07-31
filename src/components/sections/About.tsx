import { Boxes, Code2, GraduationCap, HeartHandshake, Lightbulb, MapPin, Sparkles } from "lucide-react";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { SITE } from "../../data/site";

const FOCUS = [
  { icon: Boxes, label: "Inventory Systems", color: "text-emerald-400", bg: "bg-emerald-400/10 border-emerald-400/20" },
  { icon: GraduationCap, label: "Educational Software", color: "text-sky-400", bg: "bg-sky-400/10 border-sky-400/20" },
  { icon: HeartHandshake, label: "Business Solutions", color: "text-orange-400", bg: "bg-orange-400/10 border-orange-400/20" },
  { icon: Sparkles, label: "Beautiful Interfaces", color: "text-violet-400", bg: "bg-violet-400/10 border-violet-400/20" },
];

const FACTS = [
  { icon: MapPin, label: "Based in", value: "Kigali, Rwanda" },
  { icon: Code2, label: "Focus", value: "Full-stack development" },
  { icon: Lightbulb, label: "Driven by", value: "Real-world problems" },
  { icon: Sparkles, label: "Always", value: "Learning new tech" },
];

export default function About() {
  return (
    <section id="about" className="section-pad relative scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="About Me"
          title="Turning ideas into working software"
          description="A software developer from Rwanda on a mission to build things that make a difference."
        />

        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          {/* Bio */}
          <Reveal>
            <div className="space-y-5 text-base leading-relaxed text-muted md:text-lg">
              <p>
                I'm <span className="font-semibold text-ink">{SITE.name}</span> — a passionate software developer
                from <span className="font-semibold text-ink">Rwanda</span> who loves solving{" "}
                <span className="font-semibold text-ink">real-world problems</span> with code.
              </p>
              <p>
                My journey started with curiosity: "How do websites work?" That question led me through HTML,
                CSS and JavaScript, then deep into the full-stack world — React on the frontend, Node.js and
                Laravel on the backend, and MySQL keeping it all together.
              </p>
              <p>
                Today I focus on modern web technologies and I'm constantly learning — because the best software
                is built by people who never stop asking questions. I love building{" "}
                <span className="text-accent">inventory systems</span>,{" "}
                <span className="text-accent-sky">educational software</span>,{" "}
                <span className="text-accent-orange">business solutions</span> and interfaces people genuinely
                enjoy using.
              </p>
            </div>

            {/* Focus chips */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {FOCUS.map((f, i) => (
                <Reveal key={f.label} delay={0.08 * i}>
                  <div className={`flex items-center gap-3 rounded-2xl border ${f.bg} px-4 py-3.5 transition-transform duration-300 hover:-translate-y-1`}>
                    <f.icon className={`h-5 w-5 ${f.color}`} />
                    <span className="text-sm font-medium text-ink">{f.label}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>

          {/* Facts card */}
          <Reveal delay={0.15}>
            <div className="border-gradient relative h-full rounded-3xl p-6 md:p-8">
              <div className="absolute -top-5 left-6 rounded-full bg-gradient-to-r from-emerald-500 to-sky-500 px-4 py-1.5 text-xs font-semibold text-white shadow-[0_4px_20px_rgba(16,185,129,0.4)]">
                Quick Facts
              </div>
              <div className="mt-4 space-y-5">
                {FACTS.map((fact) => (
                  <div key={fact.label} className="flex items-center gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-emerald-400/25 bg-emerald-400/10 text-accent">
                      <fact.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="text-xs tracking-wide text-muted uppercase">{fact.label}</div>
                      <div className="font-medium text-ink">{fact.value}</div>
                    </div>
                  </div>
                ))}
                <div className="rounded-2xl border border-line bg-card/60 p-4">
                  <p className="font-mono text-xs leading-relaxed text-muted">
                    <span className="text-accent">const</span> mission ={" "}
                    <span className="text-accent-orange">"build software that helps people"</span>;
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
