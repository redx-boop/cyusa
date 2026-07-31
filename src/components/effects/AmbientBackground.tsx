/** Fixed page background: subtle grid + drifting gradient orbs. */
export default function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,black_35%,transparent_100%)] dark:opacity-100" />

      {/* Orbs */}
      <div
        className="absolute -top-40 -left-40 h-[34rem] w-[34rem] rounded-full blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(16,185,129,0.30), transparent 65%)",
          opacity: "var(--orb-alpha)",
        }}
      />
      <div
        className="animate-float absolute top-1/4 -right-48 h-[36rem] w-[36rem] rounded-full blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(14,165,233,0.26), transparent 65%)",
          opacity: "var(--orb-alpha)",
        }}
      />
      <div
        className="animate-float-delayed absolute -bottom-52 left-1/4 h-[32rem] w-[32rem] rounded-full blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(249,115,22,0.18), transparent 65%)",
          opacity: "var(--orb-alpha)",
        }}
      />

      {/* Faint vertical gradient wash */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--bg)]" />
    </div>
  );
}
