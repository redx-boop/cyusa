import type { MockupVariant } from "../../data/projects";
import { cn } from "../../lib/utils";

interface ProjectMockupProps {
  variant: MockupVariant;
  gradient: string;
  className?: string;
}

/** Stylized "screenshot" — a browser window with abstract app UI per project type. */
export function ProjectMockup({ variant, gradient, className }: ProjectMockupProps) {
  return (
    <div className={cn("overflow-hidden rounded-xl border border-line bg-bg/80", className)}>
      {/* Browser chrome */}
      <div className="flex items-center gap-1.5 border-b border-line bg-card/50 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-rose-500/70" />
        <span className="h-2 w-2 rounded-full bg-amber-400/70" />
        <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
        <span className="ml-2 h-4 flex-1 rounded-md bg-line/60" />
      </div>

      <div className="flex h-[190px] items-stretch gap-3 p-3 md:h-[210px]">
        {variant === "dashboard" && <DashboardPreview gradient={gradient} />}
        {variant === "chat" && <ChatPreview gradient={gradient} />}
        {variant === "shop" && <ShopPreview gradient={gradient} />}
        {variant === "music" && <MusicPreview gradient={gradient} />}
        {variant === "education" && <EducationPreview gradient={gradient} />}
      </div>
    </div>
  );
}

function Sidebar() {
  return (
    <div className="hidden w-16 shrink-0 flex-col gap-2 sm:flex">
      <div className="h-6 rounded-md bg-gradient-to-br from-emerald-400/70 to-sky-400/70" />
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="h-3 rounded bg-line/70" />
      ))}
    </div>
  );
}

function DashboardPreview({ gradient }: { gradient: string }) {
  return (
    <>
      <Sidebar />
      <div className="flex flex-1 flex-col gap-2">
        <div className={cn("h-8 w-2/3 rounded-lg bg-gradient-to-r", gradient, "opacity-80")} />
        <div className="grid flex-1 grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-lg border border-line bg-card/60 p-2">
              <div className="h-2 w-2/3 rounded bg-line" />
              <div className={cn("mt-1 h-4 w-1/2 rounded bg-gradient-to-r", gradient, "opacity-70")} />
              <div className="mt-2 flex h-8 items-end gap-0.5">
                {[40, 70, 55, 90, 60].slice(i, i + 3).map((h, j) => (
                  <div key={j} className="flex-1 rounded-sm bg-gradient-to-t from-emerald-500/40 to-sky-400/60" style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="flex-1 rounded-lg border border-line bg-card/60 p-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="mb-1.5 flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-emerald-400/70" />
              <div className="h-2.5 flex-1 rounded bg-line/70" />
              <div className="h-2.5 w-10 rounded bg-line/40" />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function ChatPreview({ gradient }: { gradient: string }) {
  return (
    <>
      <Sidebar />
      <div className="flex flex-1 flex-col justify-end gap-2">
        <div className="ml-auto w-2/3 rounded-2xl rounded-br-sm bg-gradient-to-br p-2.5 opacity-90" style={{ backgroundImage: `linear-gradient(to bottom right, rgba(148,163,184,0.25), rgba(148,163,184,0.12))` }}>
          <div className="h-2 w-full rounded bg-line" />
          <div className="mt-1 h-2 w-3/4 rounded bg-line/60" />
        </div>
        <div className="w-2/3 rounded-2xl rounded-bl-sm bg-gradient-to-br p-2.5" style={{ backgroundImage: `linear-gradient(135deg, color-mix(in srgb, var(--chat-a, #10b981) 55%, transparent), color-mix(in srgb, var(--chat-b, #0ea5e9) 45%, transparent))` }}>
          <div className="h-2 w-full rounded bg-white/70" />
          <div className="mt-1 h-2 w-1/2 rounded bg-white/60" />
        </div>
        <div className="ml-auto w-1/2 rounded-2xl rounded-br-sm bg-gradient-to-br p-2.5" style={{ backgroundImage: `linear-gradient(to bottom right, rgba(148,163,184,0.25), rgba(148,163,184,0.12))` }}>
          <div className="h-2 w-full rounded bg-line" />
        </div>
        <div className="flex items-center gap-2 rounded-full border border-line bg-card/60 px-3 py-1.5">
          <div className={cn("h-2 w-2 rounded-full bg-gradient-to-r", gradient)} />
          <div className="h-2 flex-1 rounded bg-line/50" />
          <div className={cn("h-3.5 w-8 rounded-full bg-gradient-to-r", gradient, "opacity-80")} />
        </div>
      </div>
    </>
  );
}

function ShopPreview({ gradient }: { gradient: string }) {
  return (
    <div className="flex flex-1 flex-col gap-2">
      <div className="flex items-center justify-between">
        <div className={cn("h-6 w-24 rounded-lg bg-gradient-to-r", gradient, "opacity-80")} />
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-4 w-8 rounded bg-line/70" />
          ))}
        </div>
      </div>
      <div className="grid flex-1 grid-cols-3 gap-2">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex flex-col overflow-hidden rounded-lg border border-line bg-card/60">
            <div
              className="flex-1"
              style={{
                backgroundImage: `linear-gradient(135deg, color-mix(in srgb, ${i % 2 ? "#0ea5e9" : "#10b981"} 30%, transparent), color-mix(in srgb, ${i % 2 ? "#f97316" : "#38bdf8"} 18%, transparent))`,
              }}
            />
            <div className="space-y-1 p-1.5">
              <div className="h-1.5 w-4/5 rounded bg-line" />
              <div className="h-1.5 w-1/3 rounded opacity-70" style={{ backgroundImage: "linear-gradient(to right, #10b981, #0ea5e9)" }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MusicPreview({ gradient }: { gradient: string }) {
  return (
    <div className="flex flex-1 flex-col gap-2">
      <div className="flex items-center gap-3">
        <div className={cn("h-12 w-12 rounded-xl bg-gradient-to-br", gradient, "opacity-90")} />
        <div className="flex-1 space-y-1.5">
          <div className="h-3 w-2/3 rounded bg-line" />
          <div className="h-2 w-1/3 rounded bg-line/60" />
        </div>
      </div>
      <div className="flex items-center justify-center gap-1.5 py-1">
        {[0, 1, 2].map((i) => (
          <div key={i} className={cn("h-3 w-3 rounded-full bg-gradient-to-r", gradient, "opacity-80")} />
        ))}
        <div className="mx-1 h-8 w-8 rounded-full bg-gradient-to-br from-emerald-400 to-sky-500" style={{ boxShadow: "0 0 14px rgba(52,211,153,0.6)" }} />
        {[0, 1, 2].map((i) => (
          <div key={i} className={cn("h-3 w-3 rounded-full bg-gradient-to-r", gradient, "opacity-80")} />
        ))}
      </div>
      <div className="grid flex-1 grid-cols-4 gap-2">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <div key={i} className="flex flex-col gap-1 rounded-lg border border-line bg-card/60 p-1.5">
            <div
              className="flex-1 rounded-md"
              style={{
                backgroundImage: `radial-gradient(circle at 30% 30%, color-mix(in srgb, ${i % 3 === 0 ? "#10b981" : i % 3 === 1 ? "#0ea5e9" : "#f97316"} 40%, transparent), transparent 70%)`,
              }}
            />
            <div className="h-1.5 w-4/5 rounded bg-line/70" />
            <div className="h-1.5 w-1/2 rounded bg-line/40" />
          </div>
        ))}
      </div>
    </div>
  );
}

function EducationPreview({ gradient }: { gradient: string }) {
  return (
    <>
      <Sidebar />
      <div className="flex flex-1 flex-col gap-2">
        <div className="flex items-center justify-between">
          <div className={cn("h-7 w-28 rounded-lg bg-gradient-to-r", gradient, "opacity-80")} />
          <div className={cn("h-5 w-16 rounded-full bg-gradient-to-r", gradient, "opacity-70")} />
        </div>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex flex-1 items-center gap-3 rounded-lg border border-line bg-card/60 px-3">
            <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br opacity-80" style={{ backgroundImage: `linear-gradient(to bottom right, #10b981, #0ea5e9)` }}>
              <span className="text-[10px] font-bold text-white">{i + 1}</span>
            </div>
            <div className="flex-1 space-y-1.5">
              <div className="h-2 w-3/4 rounded bg-line" />
              <div className="h-2 w-1/2 rounded bg-line/50" />
            </div>
            <div className="h-4 w-12 rounded bg-emerald-400/30" />
          </div>
        ))}
      </div>
    </>
  );
}
