export type ProjectCategory =
  | "Inventory"
  | "Education"
  | "Business"
  | "Music"
  | "Platform"
  | "Dashboard";

export type MockupVariant = "dashboard" | "chat" | "shop" | "music" | "education";

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  tech: string[];
  features: string[];
  github: string;
  /** Add a live demo URL here to enable the "Live Demo" button. */
  demo?: string;
  year: string;
  /** Tailwind gradient classes used by the mockup + accents. */
  gradient: string;
  variant: MockupVariant;
}

export const PROJECT_CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Inventory",
  "Education",
  "Business",
  "Music",
  "Platform",
  "Dashboard",
];

export const PROJECTS: Project[] = [
  {
    id: "mizero-stock",
    name: "Mizero Stock",
    tagline: "Smart inventory management for schools",
    description:
      "A complete inventory management system built for schools. Tracks stock in real time, handles departments, generates reports and analytics, and keeps every user role in sync — from lab technicians to head teachers.",
    category: "Inventory",
    tech: ["React", "Node.js", "Express.js", "MySQL", "Tailwind CSS"],
    features: [
      "Authentication & user roles",
      "Department management",
      "Stock tracking with alerts",
      "Reports & analytics dashboard",
      "Barcode-ready product catalog",
    ],
    github: "https://github.com/Hatpac11-11/mizero-stock",
    demo: "https://hatpac11-11.github.io/mizero-stock", // TODO: replace with your real live demo URL
    year: "2025",
    gradient: "from-emerald-500 to-teal-400",
    variant: "dashboard",
  },
  {
    id: "safetalk-rw",
    name: "SafeTalk RW",
    tagline: "Anonymous support for young people",
    description:
      "An anonymous platform where young people can open up about challenges through secure, private conversations. Privacy-first by design — no identity, no judgment, just a safe space to talk.",
    category: "Platform",
    tech: ["React", "Node.js", "Express.js", "MySQL", "Tailwind CSS"],
    features: [
      "Fully anonymous chat",
      "End-to-end privacy focus",
      "Secure authentication",
      "Modern, calming UI",
    ],
    github: "https://github.com/Hatpac11-11/safetalk-rw",
    year: "2025",
    gradient: "from-sky-500 to-violet-500",
    variant: "chat",
  },
  {
    id: "edupay-pro",
    name: "EduPay Pro",
    tagline: "School payment management platform",
    description:
      "Streamlines school fee management — students, invoices, payments and receipts in one place. Keeps parents informed and administrators in control with clean reporting.",
    category: "Education",
    tech: ["React", "Laravel", "MySQL", "Tailwind CSS"],
    features: [
      "Student & class management",
      "Invoice generation",
      "Payment tracking & receipts",
      "Balance reports",
    ],
    github: "https://github.com/Hatpac11-11/edupay-pro",
    demo: "https://hatpac11-11.github.io/edupay-pro", // TODO: replace with your real live demo URL
    year: "2024",
    gradient: "from-orange-500 to-amber-400",
    variant: "education",
  },
  {
    id: "pakse-style",
    name: "PAKSE Style Studio",
    tagline: "Fashion & shoes, modern shopping experience",
    description:
      "A fashion and shoe business website with a modern storefront — product catalogs, collections and a smooth shopping experience that matches the brand's style.",
    category: "Business",
    tech: ["React", "Node.js", "Tailwind CSS"],
    features: [
      "Product catalog & collections",
      "Shopping cart",
      "Order management",
      "Brand-first responsive design",
    ],
    github: "https://github.com/Hatpac11-11/pakse-style-studio",
    year: "2025",
    gradient: "from-rose-500 to-orange-400",
    variant: "shop",
  },
  {
    id: "spiderman-music",
    name: "SpiderMan Music Hub",
    tagline: "Creative superhero-themed music website",
    description:
      "A fun, high-energy music hub with a superhero theme — bold colors, comic-style sections and an interactive listening experience.",
    category: "Music",
    tech: ["React", "CSS3", "JavaScript"],
    features: [
      "Hero music sections",
      "Playlist cards",
      "Comic-style animations",
      "Responsive layout",
    ],
    github: "https://github.com/Hatpac11-11/spiderman-music-hub",
    year: "2024",
    gradient: "from-red-500 to-orange-400",
    variant: "music",
  },
  {
    id: "verse-waves",
    name: "Verse Waves",
    tagline: "Music discovery with an elegant interface",
    description:
      "A music discovery platform with a sleek, minimal interface for exploring tracks and artists. Clean typography, smooth transitions and a calm listening flow.",
    category: "Music",
    tech: ["React", "Node.js", "Express.js", "MySQL"],
    features: [
      "Track & artist discovery",
      "Search & filtering",
      "Playlist building",
      "Elegant, minimal UI",
    ],
    github: "https://github.com/Hatpac11-11/verse-waves",
    demo: "https://hatpac11-11.github.io/verse-waves", // TODO: replace with your real live demo URL
    year: "2025",
    gradient: "from-violet-500 to-sky-400",
    variant: "music",
  },
  {
    id: "deluxe-admin",
    name: "Deluxe Admin Hub",
    tagline: "Modern admin dashboard",
    description:
      "A polished admin dashboard with analytics widgets, data tables and a dark-first UI — the control center every app wishes it had.",
    category: "Dashboard",
    tech: ["React", "TypeScript", "Tailwind CSS"],
    features: [
      "Analytics widgets",
      "Data tables & filters",
      "Dark-first theme",
      "Reusable component system",
    ],
    github: "https://github.com/Hatpac11-11/deluxe-admin-hub",
    year: "2025",
    gradient: "from-emerald-500 to-sky-400",
    variant: "dashboard",
  },
  {
    id: "impact-hub",
    name: "Impact Hub",
    tagline: "Business collaboration platform",
    description:
      "Brings teams together with shared workspaces, projects and conversations — built to keep business collaboration organized and moving.",
    category: "Platform",
    tech: ["React", "Node.js", "Express.js", "MySQL"],
    features: [
      "Team workspaces",
      "Project boards",
      "Team messaging",
      "Member management",
    ],
    github: "https://github.com/Hatpac11-11/impact-hub",
    year: "2024",
    gradient: "from-sky-500 to-indigo-500",
    variant: "chat",
  },
  {
    id: "stockwise-school",
    name: "StockWise School",
    tagline: "School inventory system",
    description:
      "A focused inventory tool for schools — track supplies across departments, approve requests and never run out of the essentials again.",
    category: "Inventory",
    tech: ["React", "PHP", "MySQL"],
    features: [
      "Department stock views",
      "Request & approval flow",
      "Low-stock alerts",
      "Usage reports",
    ],
    github: "https://github.com/Hatpac11-11/stockwise-school",
    year: "2024",
    gradient: "from-teal-500 to-emerald-400",
    variant: "dashboard",
  },
  {
    id: "stock-scape",
    name: "Stock Scape Anywhere",
    tagline: "Cloud-based inventory platform",
    description:
      "Take inventory to the cloud — manage stock from any device with synced data, analytics and role-based access for small businesses.",
    category: "Inventory",
    tech: ["React", "Node.js", "Laravel", "MySQL"],
    features: [
      "Cloud sync across devices",
      "Analytics & insights",
      "Role-based access",
      "Multi-branch support",
    ],
    github: "https://github.com/Hatpac11-11/stock-scape-anywhere",
    year: "2025",
    gradient: "from-orange-500 to-rose-400",
    variant: "dashboard",
  },
];
