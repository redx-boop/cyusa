import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { EXPERIMENTS, type ExperimentType } from "../../data/experiments";
import { useTypewriter } from "../../hooks/useTypewriter";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { cn } from "../../lib/utils";

/* ---------------- Individual experiments ---------------- */

function JellyCheckbox() {
  const [checked, setChecked] = useState(false);
  return (
    <button
      onClick={() => setChecked((v) => !v)}
      className="flex items-center gap-3"
      aria-pressed={checked}
      aria-label="Toggle jelly checkbox"
    >
      <motion.span
        animate={
          checked
            ? { scale: [1, 1.35, 0.9, 1.15, 1] }
            : { scale: 1 }
        }
        transition={{ duration: 0.55, ease: "easeOut" }}
        className={cn(
          "grid h-9 w-9 place-items-center rounded-lg border-2 transition-colors",
          checked
            ? "border-emerald-400 bg-gradient-to-br from-emerald-500 to-sky-500"
            : "border-line bg-card"
        )}
      >
        <AnimatePresence>
          {checked && (
            <motion.svg
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 18 }}
              viewBox="0 0 24 24"
              className="h-5 w-5 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 12.5l5 5L20 6.5" />
            </motion.svg>
          )}
        </AnimatePresence>
      </motion.span>
      <span className="text-sm font-medium text-ink">Accept the experience</span>
    </button>
  );
}

function TorchEffect() {
  return (
    <div
      className="group relative h-full w-full overflow-hidden rounded-xl border border-line bg-bg"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--tx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--ty", `${e.clientY - r.top}px`);
      }}
    >
      <div className="flex h-full flex-col justify-center gap-2 p-5">
        <div className="h-3 w-3/4 rounded bg-line" />
        <div className="h-3 w-1/2 rounded bg-line/60" />
        <div className="h-3 w-2/3 rounded bg-line/40" />
      </div>
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(circle 90px at var(--tx, 50%) var(--ty, 50%), rgba(52,211,153,0.28), transparent 75%)",
        }}
      />
    </div>
  );
}

function FloatingLabels() {
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const active = focused || value.length > 0;
  return (
    <div className="w-full">
      <div className="relative">
        <motion.label
          animate={{ y: active ? -22 : 0, scale: active ? 0.8 : 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          className={cn(
            "pointer-events-none absolute left-3.5 top-3 text-sm",
            active ? "text-emerald-400" : "text-muted"
          )}
        >
          Your email
        </motion.label>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={cn(
            "w-full rounded-xl border bg-card px-3.5 py-3 text-sm text-ink transition-colors focus:outline-none",
            focused ? "border-emerald-400/60" : "border-line"
          )}
        />
      </div>
    </div>
  );
}

function MagicNavigation() {
  const [active, setActive] = useState(0);
  const items = ["Home", "Work", "About", "Contact"];
  return (
    <div className="flex flex-wrap justify-center rounded-full border border-line bg-card p-1.5">
      {items.map((item, i) => (
        <button
          key={item}
          onClick={() => setActive(i)}
          className="relative px-3.5 py-1.5 text-xs font-medium text-muted transition-colors hover:text-ink"
        >
          {active === i && (
            <motion.span
              layoutId="magic-pill"
              className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-500 to-sky-500"
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
          <span className={cn("relative z-10", active === i && "text-white")}>{item}</span>
        </button>
      ))}
    </div>
  );
}

function GlassButton() {
  return (
    <button className="group relative overflow-hidden rounded-full border border-white/20 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white/20">
      <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
        <span className="absolute top-0 bottom-0 w-1/3 -skew-x-12 bg-white/30 blur-sm animate-shimmer" />
      </span>
      Hover me ✨
    </button>
  );
}

function WaterDropCard() {
  const [drop, setDrop] = useState<{ x: number; y: number } | null>(null);
  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-xl border border-line bg-bg"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setDrop({ x: e.clientX - r.left, y: e.clientY - r.top });
      }}
    >
      <div className="flex h-full items-center justify-center">
        <span className="font-mono text-xs text-muted">move your cursor…</span>
      </div>
      <AnimatePresence>
        {drop && (
          <motion.span
            key={`${drop.x}-${drop.y}`}
            initial={{ scale: 0, opacity: 0.6 }}
            animate={{ scale: 2.6, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="pointer-events-none absolute h-12 w-12 rounded-full border border-sky-400/70"
            style={{ left: drop.x - 24, top: drop.y - 24 }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function DropdownAnimation() {
  const [open, setOpen] = useState(false);
  const options = ["React", "Node.js", "Laravel", "MySQL"];
  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="rounded-xl border border-line bg-card px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-emerald-400/40"
      >
        {open ? "Pick a stack ▴" : "Pick a stack ▾"}
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 28 }}
            className="absolute left-0 top-full z-10 mt-2 w-40 overflow-hidden rounded-xl border border-line bg-bg/95 backdrop-blur-xl"
          >
            {options.map((o) => (
              <li key={o}>
                <button
                  onClick={() => setOpen(false)}
                  className="w-full px-4 py-2 text-left text-xs text-muted transition-colors hover:bg-emerald-400/10 hover:text-emerald-400"
                >
                  {o}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

function HoverMenu() {
  const items = ["Dashboard", "Analytics", "Reports", "Settings"];
  return (
    <nav className="flex flex-col gap-1">
      {items.map((item, i) => (
        <button key={item} className="group relative w-full rounded-lg px-4 py-2 text-left text-sm text-muted transition-colors hover:text-ink">
          <span className="relative z-10">{item}</span>
          <motion.span
            initial={false}
            className="absolute bottom-0 left-4 h-[2px] rounded bg-gradient-to-r from-emerald-400 to-sky-400"
            animate={{ width: i % 2 === 0 ? "0%" : "100%" }}
            whileHover={{ width: "100%" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          />
        </button>
      ))}
    </nav>
  );
}

function TypingAnimation() {
  const text = useTypewriter(["Hello world!", "const dreams = done;", "ship it 🚀"], 70, 30, 1300);
  return (
    <div className="w-full rounded-xl border border-line bg-bg px-4 py-3 font-mono text-sm text-emerald-400">
      <span className="text-muted">&gt; </span>
      {text}
      <span className="ml-0.5 inline-block h-4 w-[3px] translate-y-0.5 bg-emerald-400 animate-blink" />
    </div>
  );
}

function LeafLogin() {
  const [grow, setGrow] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  return (
    <div className="w-full space-y-2.5">
      <div className="relative flex items-center gap-2">
        <svg viewBox="0 0 24 24" className="h-8 w-8 text-emerald-400">
          <motion.path
            d="M12 22 C12 12 12 8 12 4 M12 8 C15 5 18 4 21 4 C21 8 18 10 15 10 M12 8 C9 6 7 5 4 6 C4 10 7 12 10 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            animate={grow ? { pathLength: 1 } : { pathLength: 0.35 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />
        </svg>
        <span className="text-sm font-medium text-ink">Login with a little nature</span>
      </div>
      <input
        placeholder="username"
        onFocus={() => setGrow(true)}
        className="w-full rounded-lg border border-line bg-card px-3 py-2 text-xs text-ink placeholder:text-muted/60 focus:border-emerald-400/60 focus:outline-none"
      />
      <input
        type="password"
        placeholder="password"
        className="w-full rounded-lg border border-line bg-card px-3 py-2 text-xs text-ink placeholder:text-muted/60 focus:border-emerald-400/60 focus:outline-none"
      />
      <button
        onClick={() => setSubmitted(true)}
        className="w-full rounded-lg bg-gradient-to-r from-emerald-500 to-sky-500 py-2 text-xs font-semibold text-white"
      >
        {submitted ? "Welcome back 🌿" : "Sign in"}
      </button>
    </div>
  );
}

const DEMOS: Record<ExperimentType, () => React.ReactNode> = {
  jelly: () => <JellyCheckbox />,
  torch: () => <TorchEffect />,
  labels: () => <FloatingLabels />,
  nav: () => <MagicNavigation />,
  glass: () => <GlassButton />,
  drop: () => <WaterDropCard />,
  dropdown: () => <DropdownAnimation />,
  menu: () => <HoverMenu />,
  typing: () => <TypingAnimation />,
  leaf: () => <LeafLogin />,
};

/* ---------------- Section ---------------- */

export default function Experiments() {
  return (
    <section id="experiments" className="section-pad relative scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Frontend Experiments"
          title="Small ideas, big details"
          description="A playground of micro-interactions and UI tricks — proof that the little things matter."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {EXPERIMENTS.map((exp, i) => (
            <Reveal key={exp.id} delay={0.04 * i} className="min-w-0 xl:col-span-1">
              <div className="glass group h-full rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-400/30 hover:shadow-[0_16px_44px_rgba(16,185,129,0.12)]">
                <div className="grid h-28 place-items-center overflow-hidden rounded-xl bg-bg/60 p-3">
                  {DEMOS[exp.type]()}
                </div>
                <h3 className="mt-3 font-display text-sm font-semibold text-ink transition-colors group-hover:text-emerald-400">
                  {exp.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">{exp.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
