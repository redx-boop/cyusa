import { motion, useScroll, useSpring } from "framer-motion";

/** Thin gradient bar that fills as you scroll. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden
      className="fixed top-0 right-0 left-0 z-[55] h-[3px] origin-left bg-gradient-to-r from-emerald-400 via-sky-400 to-orange-400"
      style={{ scaleX }}
    />
  );
}
