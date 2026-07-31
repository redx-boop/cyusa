import { brandColor } from "../../lib/brands";
import { cn } from "../../lib/utils";

interface ChipProps {
  label: string;
  dot?: boolean;
  className?: string;
}

export function Chip({ label, dot = true, className }: ChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1 font-mono text-[11px] text-muted",
        className
      )}
    >
      {dot && (
        <span
          aria-hidden
          className="h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: brandColor(label), boxShadow: `0 0 6px ${brandColor(label)}` }}
        />
      )}
      {label}
    </span>
  );
}
