import { motion } from "framer-motion";
import { useEffect } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const t = setTimeout(onComplete, 1500);
    return () => clearTimeout(t);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg"
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      <div className="flex items-end gap-1 overflow-hidden font-display text-[clamp(3rem,10vw,4.5rem)] font-extrabold tracking-tight">
        {"Lucky".split("").map((ch, i) => (
          <motion.span
            key={i}
            className="inline-block text-gradient"
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.08 * i, duration: 0.55, ease: EASE }}
          >
            {ch}
          </motion.span>
        ))}
        <motion.span
          className="ml-1 inline-block h-[0.9em] w-[4px] rounded bg-emerald-400"
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        />
      </div>
      <motion.div className="mt-7 h-[3px] w-44 overflow-hidden rounded-full bg-line">
        <motion.div
          className="h-full bg-gradient-to-r from-emerald-400 via-sky-400 to-orange-400"
          initial={{ x: "-100%" }}
          animate={{ x: "0%" }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
        />
      </motion.div>
      <motion.p
        className="mt-4 font-mono text-xs tracking-widest text-muted uppercase"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
      >
        Loading experience…
      </motion.p>
    </motion.div>
  );
}
