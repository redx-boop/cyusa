import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

function CodeLine({ indent = 0, parts }: { indent?: number; parts: Array<[string, string]> }) {
  return (
    <div className="flex" style={{ paddingLeft: indent * 16 }}>
      {parts.map(([text, cls], i) => (
        <span key={i} className={cls}>
          {text}
        </span>
      ))}
    </div>
  );
}

/** Stylized, animated workspace: code editor + terminal + floating tech chips. */
export default function DevWorkspace() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none" aria-hidden>
      {/* Glow behind */}
      <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-emerald-500/25 via-sky-500/15 to-orange-500/20 blur-3xl" />

      {/* Orbit ring */}
      <div className="absolute -inset-6 animate-spin-slow rounded-[3rem] border border-dashed border-emerald-400/20" />

      {/* Editor card */}
      <motion.div
        initial={{ opacity: 0, y: 40, rotate: -1.5 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8, ease: EASE }}
        className="glass relative z-10 overflow-hidden rounded-2xl shadow-[0_20px_60px_rgba(2,0,12,0.5)]"
        style={{ transform: "rotate(-1.5deg)" }}
      >
        <div className="flex items-center gap-2 border-b border-line bg-card/40 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-rose-500/80" />
          <span className="h-3 w-3 rounded-full bg-amber-400/80" />
          <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
          <span className="ml-3 rounded-md border border-line bg-bg/60 px-2.5 py-0.5 font-mono text-[10px] text-muted">
            portfolio.tsx
          </span>
        </div>
        <div className="space-y-1.5 p-4 font-mono text-[11px] leading-relaxed md:text-xs">
          <CodeLine parts={[["import ", "text-sky-400"], ["{ Dream } ", "text-emerald-400"], ["from ", "text-sky-400"], ["\"@lucky/stack\"", "text-orange-400"], [";", "text-muted"]]} />
          <CodeLine parts={[["", ""]]} />
          <CodeLine indent={1} parts={[["const ", "text-violet-400"], ["dev ", "text-ink"], ["= ", "text-muted"], ["{", "text-muted"]]} />
          <CodeLine indent={2} parts={[["name: ", "text-sky-400"], ["\"Lucky\"", "text-emerald-400"], [",", "text-muted"]]} />
          <CodeLine indent={2} parts={[["role: ", "text-sky-400"], ["\"Full-Stack Developer\"", "text-emerald-400"], [",", "text-muted"]]} />
          <CodeLine indent={2} parts={[["stack: ", "text-sky-400"], ["[", "text-muted"], ["\"React\"", "text-emerald-400"], [", ", "text-muted"], ["\"Node.js\"", "text-emerald-400"], ["]", "text-muted"]]} />
          <CodeLine indent={2} parts={[["focus: ", "text-sky-400"], ["\"Real-world problems\"", "text-emerald-400"], [",", "text-muted"]]} />
          <CodeLine indent={1} parts={[["};", "text-muted"]]} />
          <CodeLine parts={[["", ""]]} />
          <CodeLine indent={1} parts={[["while ", "text-violet-400"], ["(", "text-muted"], ["learning", "text-ink"], [") ", "text-muted"], ["{", "text-muted"]]} />
          <CodeLine indent={2} parts={[["build", "text-ink"], ["(); ", "text-muted"], ["ship", "text-ink"], ["();", "text-muted"]]} />
          <CodeLine indent={1} parts={[["}", "text-muted"]]} />
        </div>
      </motion.div>

      {/* Terminal card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.7, delay: 0.25, ease: EASE }}
        className="glass absolute -bottom-10 -left-4 z-20 w-64 rounded-xl p-4 font-mono text-[10px] leading-relaxed shadow-[0_16px_50px_rgba(2,0,12,0.55)] md:-left-10 md:w-72"
      >
        <p className="text-muted">
          <span className="text-emerald-400">$</span> npm run build
        </p>
        <p className="text-sky-400">✓ 42 modules compiled</p>
        <p className="text-muted">
          <span className="text-emerald-400">$</span> git push origin main
        </p>
        <p className="text-emerald-400">
          ✓ deployed in 3.2s
          <span className="ml-1 inline-block h-3 w-[2px] translate-y-0.5 bg-emerald-400 animate-blink" />
        </p>
      </motion.div>

      {/* Floating chips */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="glass absolute -top-6 right-4 z-20 flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] text-sky-300 shadow-lg md:-right-6"
      >
        <span className="h-2 w-2 rounded-full bg-sky-400" style={{ boxShadow: "0 0 8px #38bdf8" }} />
        React
      </motion.div>
      <motion.div
        animate={{ y: [0, 14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        className="glass absolute top-1/3 -right-2 z-20 flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] text-emerald-300 shadow-lg md:-right-10"
      >
        <span className="h-2 w-2 rounded-full bg-emerald-400" style={{ boxShadow: "0 0 8px #34d399" }} />
        Node.js
      </motion.div>
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.4 }}
        className="glass absolute top-2/3 -right-4 z-20 flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] text-violet-300 shadow-lg md:-right-8"
      >
        <span className="h-2 w-2 rounded-full bg-violet-400" style={{ boxShadow: "0 0 8px #a78bfa" }} />
        TypeScript
      </motion.div>
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        className="glass absolute -bottom-4 right-10 z-20 flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] text-orange-300 shadow-lg"
      >
        <span className="h-2 w-2 rounded-full bg-orange-400" style={{ boxShadow: "0 0 8px #fb923c" }} />
        Laravel
      </motion.div>
      <motion.div
        animate={{ y: [0, -9, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="glass absolute top-0 -left-6 z-20 hidden items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] text-cyan-300 shadow-lg md:flex md:-left-14"
      >
        <span className="h-2 w-2 rounded-full bg-cyan-400" style={{ boxShadow: "0 0 8px #22d3ee" }} />
        MySQL
      </motion.div>

      {/* Small floating dot accents */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-8 left-1/4 h-2 w-2 rounded-full bg-emerald-400"
        style={{ boxShadow: "0 0 10px #34d399" }}
      />
      <motion.div
        animate={{ y: [0, 16, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
        className="absolute bottom-16 -left-8 h-1.5 w-1.5 rounded-full bg-sky-400"
        style={{ boxShadow: "0 0 10px #38bdf8" }}
      />
    </div>
  );
}
