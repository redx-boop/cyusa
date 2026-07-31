import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

/** Soft radial glow + trailing dot that follows the mouse (fine pointers only). */
export default function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const x = useMotionValue(-600);
  const y = useMotionValue(-600);
  const glowX = useSpring(x, { stiffness: 120, damping: 22, mass: 0.6 });
  const glowY = useSpring(y, { stiffness: 120, damping: 22, mass: 0.6 });
  const dotX = useSpring(x, { stiffness: 500, damping: 35 });
  const dotY = useSpring(y, { stiffness: 500, damping: 35 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    if (!fine.matches) return;
    setEnabled(true);

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => {
      window.removeEventListener("mousemove", move);
      setEnabled(false);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[45] hidden lg:block">
      {/* Glow */}
      <motion.div
        className="absolute h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          translateX: glowX,
          translateY: glowY,
          background:
            "radial-gradient(circle, rgba(16,185,129,0.09) 0%, rgba(56,189,248,0.05) 35%, transparent 65%)",
        }}
      />
      {/* Trailing dot */}
      <motion.div
        className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-400/70"
        style={{ translateX: dotX, translateY: dotY, boxShadow: "0 0 12px rgba(52,211,153,0.9)" }}
      />
    </div>
  );
}
