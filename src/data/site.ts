export const SITE = {
  name: "Lucky",
  handle: "Hatpac11-11",
  role: "Full-Stack Software Developer",
  location: "Kigali, Rwanda",
  email: "hello@lucky.dev", // TODO: replace with your real email
  github: "https://github.com/Hatpac11-11",
  linkedin: "https://www.linkedin.com/in/hatpac11-11", // TODO: replace with your real LinkedIn
  githubRepos: "https://github.com/Hatpac11-11?tab=repositories",
  cv: "/Lucky_CV.pdf",
};

export const NAV_LINKS = [
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Experiments", href: "#experiments", id: "experiments" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Contact", href: "#contact", id: "contact" },
];

/** All section ids used by the scroll-spy. */
export const SECTION_IDS = [
  "home",
  "about",
  "skills",
  "projects",
  "experiments",
  "experience",
  "github",
  "achievements",
  "certificates",
  "testimonials",
  "services",
  "blog",
  "contact",
];

export const HERO_PHRASES = [
  "Software Developer",
  "React Developer",
  "Backend Developer",
  "UI/UX Enthusiast",
  "Problem Solver",
  "Student Developer",
];

export interface HeroStat {
  value: number;
  suffix: string;
  label: string;
}

export const HERO_STATS: HeroStat[] = [
  { value: 25, suffix: "+", label: "Projects Built" },
  { value: 8, suffix: "+", label: "Inventory Systems" },
  { value: 15, suffix: "+", label: "Full Stack Applications" },
  { value: 30, suffix: "+", label: "UI Components" },
  { value: 12, suffix: "+", label: "Open Source Projects" },
];

export interface DashboardStat {
  value: number;
  suffix: string;
  label: string;
  icon: string;
}

export const DASHBOARD_STATS: DashboardStat[] = [
  { value: 25, suffix: "+", label: "Projects Delivered", icon: "rocket" },
  { value: 10, suffix: "+", label: "UI Experiments", icon: "sparkles" },
  { value: 15, suffix: "+", label: "Technologies Used", icon: "layers" },
  { value: 5, suffix: "+", label: "Certifications", icon: "award" },
];
