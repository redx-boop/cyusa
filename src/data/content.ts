/* ------------------------------------------------------------------ */
/* Learning journey timeline (Experience section)                      */
/* ------------------------------------------------------------------ */
export interface JourneyStep {
  title: string;
  description: string;
  period: string;
  current?: boolean;
}

export const JOURNEY: JourneyStep[] = [
  {
    title: "The Spark — Learning HTML",
    description: "Wrote my first web pages and discovered I could build things that anyone in the world could open.",
    period: "Starting out",
  },
  {
    title: "Structuring the Web — CSS",
    description: "Fell in love with styling — layouts, colors and making pages actually look good.",
    period: "Early days",
  },
  {
    title: "Bringing Pages to Life — JavaScript",
    description: "Made pages interactive and realized the web was a playground of possibilities.",
    period: "Leveling up",
  },
  {
    title: "Components & State — React",
    description: "Learned to build reusable, component-driven interfaces the modern way.",
    period: "Frontend deep dive",
  },
  {
    title: "Servers & APIs — Node.js",
    description: "Moved to the backend and started writing my first servers.",
    period: "Backend",
  },
  {
    title: "REST APIs — Express",
    description: "Designed clean APIs that connected my frontends to real data.",
    period: "Backend",
  },
  {
    title: "Data Persistence — MySQL",
    description: "Modeled relational data and made applications that remember things.",
    period: "Databases",
  },
  {
    title: "Dynamic Web Apps — PHP",
    description: "Explored server-rendered web apps and a new ecosystem.",
    period: "Full stack",
  },
  {
    title: "Modern MVC — Laravel",
    description: "Built structured, maintainable backends with an elegant framework.",
    period: "Full stack",
  },
  {
    title: "Building Full Stack Applications",
    description: "Shipping complete products — inventory systems, school platforms and business tools.",
    period: "Now",
    current: true,
  },
];

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */
export interface Service {
  icon: string;
  title: string;
  description: string;
  tech: string;
}

export const SERVICES: Service[] = [
  {
    icon: "layers",
    title: "Full Stack Development",
    description: "End-to-end web applications — from database schema to polished UI.",
    tech: "React · Node.js · Laravel",
  },
  {
    icon: "palette",
    title: "Website Design",
    description: "Modern, responsive websites that look premium on every screen.",
    tech: "Tailwind CSS · Figma-minded",
  },
  {
    icon: "atom",
    title: "React Applications",
    description: "Fast, component-driven apps with smooth interactions and clean state.",
    tech: "React · TypeScript",
  },
  {
    icon: "boxes",
    title: "Inventory Systems",
    description: "Track stock, departments, reports and alerts — built for real workflows.",
    tech: "MySQL · Node.js · React",
  },
  {
    icon: "graduation",
    title: "School Management Systems",
    description: "Payments, student records and inventory tailored to education.",
    tech: "Laravel · MySQL",
  },
  {
    icon: "pen",
    title: "UI/UX Design",
    description: "Interfaces with hierarchy, motion and delightful micro-interactions.",
    tech: "Framer Motion · Design systems",
  },
  {
    icon: "plug",
    title: "API Development",
    description: "Clean, documented REST APIs that frontends love to consume.",
    tech: "Express · Laravel",
  },
  {
    icon: "database",
    title: "Database Design",
    description: "Relational schemas, queries and migrations that scale with the product.",
    tech: "MySQL · ER modeling",
  },
];

/* ------------------------------------------------------------------ */
/* Testimonials — replace with real ones when you have them            */
/* ------------------------------------------------------------------ */
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  initials: string;
  gradient: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Lucky rebuilt our school's inventory tracking from scratch. Stock that used to take a whole afternoon to count is now visible in real time. The attention to detail was impressive.",
    name: "Jean Claude",
    role: "School Administrator · Mizero Stock",
    initials: "JC",
    gradient: "from-emerald-500 to-teal-400",
  },
  {
    quote:
      "Rare to find a developer who cares this much about how things feel. Lucky's interfaces are smooth, thoughtful and easy to use — the kind of work that makes a product stand out.",
    name: "Aline U.",
    role: "Product Designer · Collaborator",
    initials: "AU",
    gradient: "from-sky-500 to-violet-500",
  },
  {
    quote:
      "I watched Lucky grow from HTML experiments to full-stack applications in record time. Curious, disciplined and always shipping — exactly what you want on a team.",
    name: "Eric N.",
    role: "Senior Developer · Mentor",
    initials: "EN",
    gradient: "from-orange-500 to-rose-400",
  },
];

/* ------------------------------------------------------------------ */
/* Achievements                                                        */
/* ------------------------------------------------------------------ */
export interface Achievement {
  icon: string;
  value: number;
  suffix: string;
  label: string;
  description: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    icon: "rocket",
    value: 25,
    suffix: "+",
    label: "Projects Shipped",
    description: "From inventory systems to music platforms.",
  },
  {
    icon: "sparkles",
    value: 10,
    suffix: "+",
    label: "UI Experiments",
    description: "Pushing the limits of CSS, motion & interaction.",
  },
  {
    icon: "award",
    value: 5,
    suffix: "+",
    label: "Certifications",
    description: "Formalizing the full-stack journey.",
  },
  {
    icon: "target",
    value: 3,
    suffix: "+",
    label: "Product Domains",
    description: "Inventory, education and business software.",
  },
];

/* ------------------------------------------------------------------ */
/* Certificates — replace with your real certificates                  */
/* ------------------------------------------------------------------ */
export interface Certificate {
  icon: string;
  title: string;
  issuer: string;
  year: string;
  gradient: string;
}

export const CERTIFICATES: Certificate[] = [
  {
    icon: "award",
    title: "Full-Stack Web Development",
    issuer: "Online Certification",
    year: "2025",
    gradient: "from-emerald-500 to-teal-400",
  },
  {
    icon: "code",
    title: "React & Modern JavaScript",
    issuer: "Online Certification",
    year: "2024",
    gradient: "from-sky-500 to-cyan-400",
  },
  {
    icon: "server",
    title: "PHP & Laravel Development",
    issuer: "Online Certification",
    year: "2025",
    gradient: "from-orange-500 to-amber-400",
  },
  {
    icon: "pen",
    title: "UI/UX Design Essentials",
    issuer: "Online Certification",
    year: "2024",
    gradient: "from-violet-500 to-fuchsia-400",
  },
];

/* ------------------------------------------------------------------ */
/* Blog — placeholder posts, ready for future articles                 */
/* ------------------------------------------------------------------ */
export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tag: string;
  gradient: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "building-mizero-stock",
    title: "What building Mizero Stock taught me about real-world software",
    excerpt:
      "Inventory management sounds simple until you ship it. Lessons from authentication, roles and stock alerts — and the code decisions that made it all click.",
    date: "Mar 2026",
    readTime: "6 min read",
    tag: "Engineering",
    gradient: "from-emerald-500 to-teal-400",
  },
  {
    slug: "why-react",
    title: "Why React won me over as a student developer",
    excerpt:
      "Components, state and the mental model that turned scattered pages into one clean system. A love letter to declarative UI.",
    date: "Feb 2026",
    readTime: "4 min read",
    tag: "Frontend",
    gradient: "from-sky-500 to-violet-500",
  },
  {
    slug: "designing-for-students",
    title: "Designing for students: UI lessons from EduPay Pro",
    excerpt:
      "Big fonts, calm colors and forgiving interactions — what I learned making payments less stressful for schools.",
    date: "Jan 2026",
    readTime: "5 min read",
    tag: "Design",
    gradient: "from-orange-500 to-rose-400",
  },
];
