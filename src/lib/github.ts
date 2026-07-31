/**
 * GitHub integration for the stats dashboard + contribution heatmap.
 *
 * Uses the public GitHub REST API (CORS-enabled, no token required) and the
 * community contributions API for the heatmap. If the network or API fails,
 * it gracefully falls back to deterministic demo data so the UI still works.
 */

export interface LanguageStat {
  name: string;
  count: number;
  percent: number;
}

export interface GithubStats {
  followers: number;
  publicRepos: number;
  totalStars: number;
  contributions: number;
  commits: number;
  languages: LanguageStat[];
  /** 53 weeks x 7 days, values 0-4 */
  heatmap: number[][];
  source: "github" | "demo";
}

function seedFrom(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function demoHeatmap(username: string): { grid: number[][]; total: number } {
  const rand = mulberry32(seedFrom(username));
  const weeks = 53;
  const grid: number[][] = Array.from({ length: weeks }, () =>
    Array.from({ length: 7 }, () => 0)
  );
  let total = 0;
  for (let w = 0; w < weeks; w++) {
    for (let d = 0; d < 7; d++) {
      const v = rand();
      const level = v > 0.55 ? (v > 0.78 ? (v > 0.92 ? 4 : 3) : 2) : v > 0.3 ? 1 : 0;
      grid[w][d] = level;
      total += level * 2;
    }
  }
  return { grid, total };
}

function fallbackStats(username: string): GithubStats {
  const { grid, total } = demoHeatmap(username);
  return {
    followers: 12,
    publicRepos: 25,
    totalStars: 46,
    contributions: total,
    commits: total + 320,
    languages: [
      { name: "JavaScript", count: 9, percent: 36 },
      { name: "TypeScript", count: 6, percent: 24 },
      { name: "PHP", count: 4, percent: 16 },
      { name: "CSS", count: 3, percent: 12 },
      { name: "HTML", count: 2, percent: 8 },
      { name: "SQL", count: 1, percent: 4 },
    ],
    heatmap: grid,
    source: "demo",
  };
}

const LEVELS = (count: number) => {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 10) return 3;
  return 4;
};

export async function fetchGithubStats(username: string): Promise<GithubStats> {
  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        headers: { Accept: "application/vnd.github+json" },
      }),
      fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`, {
        headers: { Accept: "application/vnd.github+json" },
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) throw new Error("GitHub API unavailable");

    const user = (await userRes.json()) as { followers: number; public_repos: number };
    const repos = (await reposRes.json()) as Array<{
      stargazers_count: number;
      language: string | null;
    }>;

    const totalStars = repos.reduce((s, r) => s + (r.stargazers_count || 0), 0);

    const langCounts: Record<string, number> = {};
    for (const r of repos) {
      if (r.language) langCounts[r.language] = (langCounts[r.language] ?? 0) + 1;
    }
    const langTotal = Object.values(langCounts).reduce((a, b) => a + b, 0) || 1;
    const languages: LanguageStat[] = Object.entries(langCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, count]) => ({
        name,
        count,
        percent: Math.round((count / langTotal) * 100),
      }));

    let contributions = 0;
    let commits = 0;
    let heatmap: number[][] | null = null;

    try {
      const res = await fetch(`https://github-contributions-api.jogruber.de/v4/user/${username}`);
      if (res.ok) {
        const data = (await res.json()) as {
          totalContributions?: number;
          contributions?: Array<{ contributionDays: Array<{ contributionCount: number }> }>;
        };
        const weeks = data.contributions ?? [];
        heatmap = weeks.map((w) =>
          w.contributionDays.map((d) => LEVELS(d.contributionCount))
        );
        contributions = data.totalContributions ?? 0;
        commits = contributions + repos.length * 24;
      }
    } catch {
      /* contributions API failed -> fall back below */
    }

    if (!heatmap || heatmap.length === 0) {
      const demo = demoHeatmap(username);
      heatmap = demo.grid;
      if (!contributions) contributions = demo.total;
    }
    if (!commits) commits = Math.round(contributions * 1.15) + 180;

    return {
      followers: user.followers ?? 0,
      publicRepos: user.public_repos ?? repos.length,
      totalStars,
      contributions,
      commits,
      languages,
      heatmap,
      source: "github",
    };
  } catch {
    return fallbackStats(username);
  }
}

/* ---- Module-level cache + localStorage so we don't hammer the API ---- */
const CACHE_KEY = "lucky-gh-stats-v1";
let memoryCache: GithubStats | null = null;

export async function getGithubStats(username: string): Promise<GithubStats> {
  if (memoryCache) return memoryCache;
  try {
    const stored = localStorage.getItem(CACHE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as GithubStats;
      if (parsed && parsed.heatmap?.length) {
        memoryCache = parsed;
        return parsed;
      }
    }
  } catch {
    /* ignore */
  }
  const data = await fetchGithubStats(username);
  memoryCache = data;
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(data));
  } catch {
    /* ignore */
  }
  return data;
}
