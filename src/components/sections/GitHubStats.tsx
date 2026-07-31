import { useEffect, useState } from "react";
import { ExternalLink, FolderGit2, GitBranch, GitCommit, Languages, Star, Users } from "lucide-react";
import { getGithubStats, type GithubStats } from "../../lib/github";
import { SITE } from "../../data/site";
import { formatCompact } from "../../lib/utils";
import { brandColor } from "../../lib/brands";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { CountUp } from "../ui/CountUp";

const HEAT_COLORS = [
  "rgba(148,163,184,0.14)",
  "#065f46",
  "#059669",
  "#34d399",
  "#6ee7b7",
];

const CARDS = [
  { key: "repos", label: "Total Repositories", icon: FolderGit2, color: "text-emerald-400", format: (s: GithubStats) => s.publicRepos },
  { key: "contributions", label: "Contributions", icon: GitCommit, color: "text-sky-400", format: (s: GithubStats) => s.contributions },
  { key: "languages", label: "Languages Used", icon: Languages, color: "text-orange-400", format: (s: GithubStats) => s.languages.length },
  { key: "commits", label: "Commits", icon: GitBranch, color: "text-violet-400", format: (s: GithubStats) => s.commits },
  { key: "followers", label: "Followers", icon: Users, color: "text-rose-400", format: (s: GithubStats) => s.followers },
];

function Heatmap({ data }: { data: number[][] }) {
  const weeks = data.length;
  const days = 7;
  return (
    <div className="overflow-x-auto pb-1">
      <div className="flex flex-col gap-[3px]" style={{ width: weeks * 12 - 3 }}>
        {Array.from({ length: days }, (_, d) => (
          <div key={d} className="flex gap-[3px]">
            {Array.from({ length: weeks }, (_, w) => {
              const level = data[w]?.[d] ?? 0;
              return (
                <span
                  key={w}
                  title={`${level * 3}+ contributions`}
                  className="h-[9px] w-[9px] rounded-[2px] transition-transform duration-150 hover:scale-125"
                  style={{ backgroundColor: HEAT_COLORS[Math.min(level, 4)] }}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

function SkeletonCard() {
  return <div className="h-28 animate-pulse rounded-2xl border border-line bg-card/60" />;
}

export default function GitHubStats() {
  const [stats, setStats] = useState<GithubStats | null>(null);

  useEffect(() => {
    let mounted = true;
    getGithubStats(SITE.handle).then((data) => {
      if (mounted) setStats(data);
    });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section id="github" className="section-pad relative scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="GitHub Statistics"
          title="Live from GitHub"
          description={`Direct from the GitHub API — ${stats ? (stats.source === "demo" ? "demo data (offline or rate-limited)" : "real, live numbers") : "loading…"}.`}
        />

        {/* Stat cards */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {!stats
            ? Array.from({ length: 5 }, (_, i) => <SkeletonCard key={i} />)
            : CARDS.map((card, i) => {
                const value = card.format(stats);
                const Icon = card.icon;
                return (
                  <Reveal key={card.key} delay={0.06 * i}>
                    <div className="glass group rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/30">
                      <Icon className={`h-5 w-5 ${card.color} transition-transform duration-300 group-hover:scale-110`} />
                      <div className="mt-3 font-display text-3xl font-bold text-ink">
                        <CountUp to={value} duration={1.6} />
                      </div>
                      <div className="mt-1 text-xs text-muted">{card.label}</div>
                    </div>
                  </Reveal>
                );
              })}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          {/* Heatmap */}
          <Reveal className="min-w-0">
            <div className="glass h-full rounded-3xl p-6">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-base font-semibold text-ink">Contribution Heatmap</h3>
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-muted">
                  Less
                  {HEAT_COLORS.map((c, i) => (
                    <span key={i} className="h-3 w-3 rounded-[3px]" style={{ backgroundColor: c }} />
                  ))}
                  More
                </div>
              </div>
              {stats ? (
                <Heatmap data={stats.heatmap} />
              ) : (
                <div className="h-24 animate-pulse rounded-xl bg-card/60" />
              )}
              <p className="mt-4 text-xs text-muted">
                {stats?.source === "demo"
                  ? "Showing demo data — the live API was unreachable (offline or rate limit). It will load automatically when available."
                  : "Pulled via the GitHub contributions API for this profile."}
              </p>
            </div>
          </Reveal>

          {/* Top languages */}
          <Reveal delay={0.1} className="min-w-0">
            <div className="glass h-full rounded-3xl p-6">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="font-display text-base font-semibold text-ink">Top Languages</h3>
                <Star className="h-4 w-4 text-amber-400" />
              </div>
              {stats ? (
                <div className="space-y-4">
                  {stats.languages.map((lang) => (
                    <div key={lang.name}>
                      <div className="mb-1.5 flex items-center justify-between text-sm">
                        <span className="flex items-center gap-2 font-medium text-ink">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: brandColor(lang.name), boxShadow: `0 0 6px ${brandColor(lang.name)}` }}
                          />
                          {lang.name}
                        </span>
                        <span className="font-mono text-xs text-muted">{lang.percent}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-line">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-sky-500 to-orange-400 transition-all duration-1000"
                          style={{ width: `${lang.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                  <div className="rounded-xl border border-line bg-card/60 p-3 text-center">
                    <span className="font-mono text-xs text-muted">
                      ⭐ {formatCompact(stats.totalStars)} total stars
                    </span>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {Array.from({ length: 5 }, (_, i) => (
                    <div key={i} className="h-8 animate-pulse rounded-lg bg-card/60" />
                  ))}
                </div>
              )}
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-10 text-center">
          <a
            href={SITE.github}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-6 py-3 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:border-emerald-400/40 hover:text-emerald-400"
          >
            Follow me on GitHub <ExternalLink className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
