import { motion } from "framer-motion";
import { Code2, Database, Server, Users, Wrench } from "lucide-react";
import { RADAR, SKILL_GROUPS } from "../../data/skills";
import { brandColor } from "../../lib/brands";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

const ICONS = {
  code: Code2,
  server: Server,
  database: Database,
  wrench: Wrench,
  users: Users,
};

function ProgressBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  return (
    <div className="group">
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="flex items-center gap-2 font-medium text-ink">
          <span
            className="h-2 w-2 rounded-full transition-transform duration-300 group-hover:scale-125"
            style={{ backgroundColor: brandColor(name), boxShadow: `0 0 8px ${brandColor(name)}` }}
          />
          {name}
        </span>
        <span className="font-mono text-xs text-muted">{level}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-line">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-sky-500 to-emerald-400"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}

function RadarChart() {
  const size = 320;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = 100;
  const labels = RADAR.labels;
  const values = RADAR.values;

  const angle = (i: number) => (Math.PI * 2 * i) / labels.length - Math.PI / 2;
  const pt = (i: number, r: number): [number, number] => [
    cx + Math.cos(angle(i)) * r,
    cy + Math.sin(angle(i)) * r,
  ];

  const gridLevels = [0.25, 0.5, 0.75, 1].map((l) =>
    labels.map((_, i) => pt(i, maxR * l).join(",")).join(" ")
  );

  const polyPoints = values
    .map((v, i) => pt(i, (v / 100) * maxR).join(","))
    .join(" ");

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className="mx-auto w-full max-w-[340px]"
      role="img"
      aria-label="Skills radar chart"
    >
      {gridLevels.map((points, gi) => (
        <polygon key={gi} points={points} fill="none" stroke="var(--line)" strokeWidth={1} />
      ))}
      {labels.map((_, i) => {
        const [x2, y2] = pt(i, maxR);
        return (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={x2}
            y2={y2}
            stroke="var(--line)"
            strokeWidth={1}
          />
        );
      })}
      <motion.polygon
        points={polyPoints}
        fill="rgba(16,185,129,0.16)"
        stroke="#10b981"
        strokeWidth={2}
        strokeLinejoin="round"
        initial={{ opacity: 0, scale: 0.7 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: "50% 50%", transformBox: "fill-box" }}
      />
      {values.map((v, i) => {
        const [x, y] = pt(i, (v / 100) * maxR);
        return <circle key={i} cx={x} cy={y} r={3} fill="#34d399" />;
      })}
      {labels.map((label, i) => {
        const [x, y] = pt(i, maxR + 26);
        const anchor = Math.abs(x - cx) < 6 ? "middle" : x > cx ? "start" : "end";
        return (
          <text
            key={label}
            x={x}
            y={y}
            textAnchor={anchor}
            dominantBaseline="middle"
            fontSize="11"
            fontWeight={600}
            fill="var(--muted)"
          >
            {label}
          </text>
        );
      })}
    </svg>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-pad relative scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Skills"
          title="My tech arsenal"
          description="The languages, frameworks and tools I use to ship complete products."
        />

        <div className="grid items-start gap-12 lg:grid-cols-[1.15fr_1fr]">
          {/* Skill groups */}
          <div className="space-y-8">
            {SKILL_GROUPS.map((group, gi) => {
              const Icon = ICONS[group.icon];
              return (
                <Reveal key={group.title} delay={0.05 * gi}>
                  <div className="glass group rounded-3xl p-6 transition-all duration-300 hover:border-emerald-400/25 hover:shadow-[0_16px_50px_rgba(16,185,129,0.12)]">
                    <div className="mb-5 flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-emerald-500/20 to-sky-500/20 text-emerald-400 transition-transform duration-300 group-hover:scale-110">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="font-display text-lg font-semibold text-ink">{group.title}</h3>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {group.skills.map((skill, si) => (
                        <ProgressBar key={skill.name} name={skill.name} level={skill.level} delay={0.06 * si} />
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Radar + note */}
          <Reveal delay={0.2} className="lg:sticky lg:top-28">
            <div className="border-gradient rounded-3xl p-6 md:p-8">
              <h3 className="text-center font-display text-lg font-semibold text-ink">Skill Balance</h3>
              <p className="mt-1 text-center text-sm text-muted">
                A well-rounded full-stack profile
              </p>
              <RadarChart />
              <div className="mt-2 rounded-2xl border border-line bg-card/60 p-4 text-center">
                <p className="font-mono text-xs leading-relaxed text-muted">
                  <span className="text-emerald-400">//</span> keep shipping, keep learning 🚀
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
