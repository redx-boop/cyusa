export interface Skill {
  name: string;
  level: number; // 0-100
}

export interface SkillGroup {
  title: string;
  icon: "code" | "server" | "database" | "wrench" | "users";
  skills: Skill[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Frontend",
    icon: "code",
    skills: [
      { name: "HTML5", level: 95 },
      { name: "CSS3", level: 90 },
      { name: "JavaScript", level: 90 },
      { name: "TypeScript", level: 80 },
      { name: "React", level: 88 },
      { name: "Tailwind CSS", level: 92 },
      { name: "Bootstrap", level: 85 },
    ],
  },
  {
    title: "Backend",
    icon: "server",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 82 },
      { name: "PHP", level: 75 },
      { name: "Laravel", level: 72 },
    ],
  },
  {
    title: "Database",
    icon: "database",
    skills: [{ name: "MySQL", level: 80 }],
  },
  {
    title: "Tools",
    icon: "wrench",
    skills: [
      { name: "Git", level: 88 },
      { name: "GitHub", level: 90 },
      { name: "VS Code", level: 92 },
      { name: "npm", level: 85 },
      { name: "Composer", level: 80 },
    ],
  },
  {
    title: "Soft Skills",
    icon: "users",
    skills: [
      { name: "Problem Solving", level: 95 },
      { name: "Teamwork", level: 88 },
      { name: "Communication", level: 85 },
      { name: "Critical Thinking", level: 90 },
      { name: "Continuous Learning", level: 96 },
    ],
  },
];

/** Values for the radar chart (percentages). */
export const RADAR = {
  labels: ["Frontend", "Backend", "Databases", "Tools", "UI/UX", "Problem Solving"],
  values: [92, 85, 78, 88, 82, 95],
};
