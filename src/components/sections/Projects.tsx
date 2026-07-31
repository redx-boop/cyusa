import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Award, ExternalLink, Eye, Layers, Rocket, Sparkles } from "lucide-react";
import { GitHubIcon } from "../ui/icons";
import { useEffect, useState } from "react";
import { PROJECTS, PROJECT_CATEGORIES, type Project } from "../../data/projects";
import { DASHBOARD_STATS, SITE } from "../../data/site";
import { CountUp } from "../ui/CountUp";
import { ProjectMockup } from "../mockups/ProjectMockup";
import { Button } from "../ui/Button";
import { Chip } from "../ui/Chip";
import { Modal } from "../ui/Modal";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { TiltCard } from "../ui/TiltCard";
import { cn } from "../../lib/utils";

const DASHBOARD_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  rocket: Rocket,
  sparkles: Sparkles,
  layers: Layers,
  award: Award,
};

export default function Projects() {
  const [category, setCategory] = useState<"All" | Project["category"]>("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  // Global "open project" event (from the command palette)
  useEffect(() => {
    const handler = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      const project = PROJECTS.find((p) => p.id === id);
      if (project) setActiveProject(project);
    };
    window.addEventListener("lucky:open-project", handler);
    return () => window.removeEventListener("lucky:open-project", handler);
  }, []);

  const filtered = category === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === category);

  return (
    <section id="projects" className="section-pad relative scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Things I've built"
          description="Real-world applications for schools, businesses and beyond — each one solving a genuine problem."
        />

        {/* Filter chips */}
        <Reveal className="mb-10 flex flex-wrap justify-center gap-2">
          {PROJECT_CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={cn(
                "inline-flex min-h-11 items-center rounded-full px-4 py-2 text-sm font-medium transition-all duration-300",
                category === c
                  ? "bg-gradient-to-r from-emerald-500 to-sky-500 text-white shadow-[0_4px_18px_rgba(16,185,129,0.35)]"
                  : "border border-line bg-card text-muted hover:border-emerald-400/30 hover:text-ink"
              )}
            >
              {c}
            </button>
          ))}
        </Reveal>

        {/* Grid: 1 col mobile · 2 tablet · 3 laptop · 4 desktop */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: i * 0.03 }}
              >
                <TiltCard className="h-full">
                  <article className="glass group flex h-full flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:border-emerald-400/30 hover:shadow-[0_20px_60px_rgba(16,185,129,0.14)]">
                    <div className="relative overflow-hidden p-3 pb-0">
                      <ProjectMockup
                        variant={project.variant}
                        gradient={project.gradient}
                        className="transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute top-5 left-5 rounded-full border border-line bg-bg/70 px-3 py-1 font-mono text-[10px] tracking-wide text-muted uppercase backdrop-blur">
                        {project.category}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-display text-lg font-semibold text-ink transition-colors group-hover:text-accent">
                        {project.name}
                      </h3>
                      <p className="mt-1 text-sm text-muted">{project.tagline}</p>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {project.tech.slice(0, 4).map((t) => (
                          <Chip key={t} label={t} className="!px-2 !py-0.5 !text-[10px]" />
                        ))}
                      </div>

                      {/* Actions: wrap gracefully on narrow cards */}
                      <div className="mt-auto flex flex-wrap gap-2 pt-5">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer noopener"
                          aria-label={`${project.name} on GitHub`}
                          className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border border-line bg-card/60 px-3 py-2 text-xs font-semibold text-muted transition-all hover:border-emerald-400/40 hover:text-emerald-400"
                        >
                          <GitHubIcon className="h-4 w-4" /> Code
                        </a>
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-sky-500 px-3 py-2 text-xs font-semibold text-white transition-all hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(16,185,129,0.4)]"
                          >
                            <ExternalLink className="h-4 w-4" /> Live Demo
                          </a>
                        )}
                        <button
                          onClick={() => setActiveProject(project)}
                          aria-label={`View details for ${project.name}`}
                          className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-2 text-xs font-semibold text-accent transition-all hover:bg-emerald-400/20"
                        >
                          <Eye className="h-4 w-4" /> Details
                        </button>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <Reveal className="mt-12 text-center">
          <Button href={SITE.githubRepos} target="_blank" variant="glass" size="lg" icon={<ArrowUpRight className="h-4 w-4" />}>
            View All GitHub Projects
          </Button>
        </Reveal>

        {/* Project statistics dashboard */}
        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DASHBOARD_STATS.map((stat, i) => {
            const Icon = DASHBOARD_ICONS[stat.icon] ?? Rocket;
            return (
              <Reveal key={stat.label} delay={0.06 * i} className="min-w-0">
                <div className="glass group flex h-full items-center gap-4 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/30">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-emerald-500/20 to-sky-500/20 text-emerald-400 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-display text-2xl font-bold text-gradient">
                      <CountUp to={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-xs text-muted">{stat.label}</div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Detail modal */}
      <Modal
        open={activeProject !== null}
        onClose={() => setActiveProject(null)}
        label={activeProject ? `${activeProject.name} details` : "Project details"}
      >
        {activeProject && (
          <div>
            <div className="flex flex-wrap items-center gap-3 pr-10">
              <h3 className="font-display text-2xl font-bold text-ink">{activeProject.name}</h3>
              <span className="rounded-full border border-line bg-card px-3 py-1 font-mono text-[10px] text-muted uppercase">
                {activeProject.category}
              </span>
              <span className="font-mono text-xs text-muted">{activeProject.year}</span>
            </div>

            <div className="mt-5">
              <ProjectMockup variant={activeProject.variant} gradient={activeProject.gradient} />
            </div>

            <p className="mt-5 leading-relaxed text-muted">{activeProject.description}</p>

            <h4 className="mt-6 font-display text-sm font-semibold tracking-wide text-ink uppercase">
              Key Features
            </h4>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {activeProject.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-muted">
                  <span className="mt-0.5 text-accent">✓</span> {f}
                </li>
              ))}
            </ul>

            <h4 className="mt-6 font-display text-sm font-semibold tracking-wide text-ink uppercase">
              Tech Stack
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {activeProject.tech.map((t) => (
                <Chip key={t} label={t} />
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={activeProject.github} target="_blank" icon={<GitHubIcon className="h-4 w-4" />}>
                View on GitHub
              </Button>
              {activeProject.demo && (
                <Button href={activeProject.demo} target="_blank" variant="glass" icon={<ExternalLink className="h-4 w-4" />}>
                  Live Demo
                </Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
