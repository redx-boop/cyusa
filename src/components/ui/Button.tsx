import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "../../lib/utils";

type Variant = "primary" | "glass" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

interface ButtonProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  href?: string;
  /** Internal route (renders react-router Link). */
  to?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
  icon?: ReactNode;
  ariaLabel?: string;
  download?: boolean;
  target?: string;
  rel?: string;
}

const variants: Record<Variant, string> = {
  primary:
    "group relative overflow-hidden bg-gradient-to-r from-emerald-500 to-sky-500 text-white shadow-[0_8px_30px_rgba(16,185,129,0.35)] hover:shadow-[0_8px_40px_rgba(16,185,129,0.5)] hover:-translate-y-0.5 active:translate-y-0",
  glass:
    "glass text-ink hover:border-emerald-400/40 hover:-translate-y-0.5 active:translate-y-0",
  outline:
    "border border-emerald-400/40 text-emerald-500 hover:bg-emerald-400/10 hover:-translate-y-0.5 active:translate-y-0",
  ghost: "text-muted hover:text-ink hover:bg-card",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  to,
  onClick,
  type = "button",
  className,
  icon,
  ariaLabel,
  download,
  target,
  rel,
}: ButtonProps) {
  const classes = cn(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 will-change-transform",
    variants[variant],
    sizes[size],
    className
  );

  const shine =
    variant === "primary" ? (
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
      >
        <span className="absolute top-0 bottom-0 w-1/3 -skew-x-12 bg-white/25 blur-sm animate-shimmer" />
      </span>
    ) : null;

  const content = (
    <>
      {shine}
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
        {icon}
      </span>
    </>
  );

  if (to) {
    return (
      <Link to={to} onClick={onClick} aria-label={ariaLabel} className={classes}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        download={download}
        target={target}
        rel={rel ?? (target === "_blank" ? "noreferrer noopener" : undefined)}
        className={classes}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} aria-label={ariaLabel} className={classes}>
      {content}
    </button>
  );
}
