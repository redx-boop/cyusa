import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown, Download, Mail, MapPin, MessageCircle } from "lucide-react";
import { useRef } from "react";
import { GitHubIcon, LinkedInIcon } from "../ui/icons";
import { HERO_PHRASES, HERO_STATS, SITE } from "../../data/site";
import { useTypewriter } from "../../hooks/useTypewriter";
import { Button } from "../ui/Button";
import { CountUp } from "../ui/CountUp";
import DevWorkspace from "../illustrations/DevWorkspace";

const EASE = [0.16, 1, 0.3, 1] as const;

const SOCIALS = [
  { label: "GitHub", href: SITE.github, icon: GitHubIcon },
  { label: "LinkedIn", href: SITE.linkedin, icon: LinkedInIcon },
  { label: "Email", href: `mailto:${SITE.email}`, icon: Mail },
];

export default function Hero() {
  const typed = useTypewriter(HERO_PHRASES);
  const sectionRef = useRef<HTMLElement>(null);
  // Subtle parallax: the workspace drifts slower than the page while scrolling away.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 130]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen min-h-svh items-center overflow-hidden scroll-mt-24 pt-28 pb-16 md:pt-32"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-16 px-4 md:px-6 lg:grid-cols-[1.15fr_1fr]">
        {/* Left */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-1.5 text-xs font-medium text-accent"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            className="mt-6 font-display text-[clamp(2.75rem,8vw,6.25rem)] font-extrabold leading-[1.05] tracking-tight text-balance text-ink"
          >
            Hi, I'm <span className="text-gradient">Lucky</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
            className="mt-4 flex min-h-[3.5rem] flex-wrap items-center gap-x-3 font-display text-[clamp(1.125rem,2.4vw,1.5rem)] font-semibold text-muted"
          >
            <span className="text-ink">Full-Stack Software Developer</span>
            <span className="hidden h-6 w-px bg-line sm:block" />
            <span aria-live="polite" className="font-mono text-accent">
              {typed}
              <span className="ml-0.5 inline-block h-5 w-[3px] translate-y-0.5 bg-emerald-400 animate-blink" />
            </span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
            className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg"
          >
            I build <span className="font-semibold text-ink">inventory systems, educational software, business
            solutions</span> and beautiful interfaces — solving real-world problems from Rwanda
            with modern web technologies.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Button href="#projects" size="lg" icon={<ArrowRight className="h-4 w-4" />}>
              View Projects
            </Button>
            <Button href={SITE.cv} size="lg" variant="glass" download icon={<Download className="h-4 w-4" />}>
              Download CV
            </Button>
            <Button href="#contact" size="lg" variant="outline" icon={<MessageCircle className="h-4 w-4" />}>
              Contact Me
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <div className="flex gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer noopener"
                  aria-label={s.label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-line bg-card text-muted transition-all hover:-translate-y-1 hover:border-emerald-400/40 hover:text-emerald-400"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <span className="flex items-center gap-1.5 text-sm text-muted">
              <MapPin className="h-4 w-4 text-accent-sky" /> {SITE.location}
            </span>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65, ease: EASE }}
            className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
          >
            {HERO_STATS.map((stat) => (
              <div
                key={stat.label}
                className="glass group rounded-2xl p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/30"
              >
                <div className="font-display text-2xl font-bold text-gradient md:text-3xl">
                  <CountUp to={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-1 text-xs leading-tight text-muted">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: illustration (with scroll parallax) */}
        <motion.div
          initial={{ scale: 0.92 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
          style={{ y: parallaxY, opacity: fade }}
          className="relative hidden lg:block"
        >
          <DevWorkspace />
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-muted transition-colors hover:text-emerald-400 md:flex"
      >
        <span className="font-mono text-[10px] tracking-[0.25em] uppercase">Scroll</span>
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
