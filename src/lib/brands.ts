/** Brand accent colors used for the colored dots next to tech names. */
export const BRAND_COLORS: Record<string, string> = {
  HTML5: "#e34f26",
  CSS3: "#1572b6",
  JavaScript: "#f7df1e",
  TypeScript: "#3178c6",
  React: "#61dafb",
  "Tailwind CSS": "#38bdf8",
  Bootstrap: "#7952b3",
  "Node.js": "#83cd29",
  Express: "#cbd5e1",
  PHP: "#777bb4",
  Laravel: "#ff2d20",
  MySQL: "#4479a1",
  Git: "#f05033",
  GitHub: "#cbd5e1",
  "VS Code": "#007acc",
  npm: "#cb3837",
  Composer: "#885630",
  Recharts: "#10b981",
  Vite: "#a78bfa",
};

export function brandColor(name: string): string {
  return BRAND_COLORS[name] ?? "#64748b";
}
