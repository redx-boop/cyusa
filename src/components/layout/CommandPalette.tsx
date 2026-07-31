import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Command,
  Copy,
  Download,
  FileText,
  FolderGit2,
  Moon,
  Rocket,
  Search,
  Sun,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PROJECTS } from "../../data/projects";
import { NAV_LINKS, SITE } from "../../data/site";
import { useTheme } from "../../hooks/useTheme";
import { cn } from "../../lib/utils";

interface PaletteAction {
  id: string;
  label: string;
  hint: string;
  icon: React.ReactNode;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [highlight, setHighlight] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { isDark, toggle } = useTheme();

  // Ctrl/Cmd + K toggle
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setHighlight(0);
      setTimeout(() => inputRef.current?.focus(), 60);
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  const close = () => onOpenChange(false);

  const actions = useMemo<PaletteAction[]>(() => {
    const sectionActions: PaletteAction[] = NAV_LINKS.map((link) => ({
      id: `section-${link.id}`,
      label: `Go to ${link.label}`,
      hint: "Section",
      icon: <ArrowRight className="h-4 w-4" />,
      run: () => {
        close();
        document.getElementById(link.id)?.scrollIntoView({ behavior: "smooth" });
      },
    }));

    const quick: PaletteAction[] = [
      {
        id: "theme",
        label: isDark ? "Switch to light theme" : "Switch to dark theme",
        hint: "Theme",
        icon: isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />,
        run: () => {
          toggle();
          close();
        },
      },
      {
        id: "cv",
        label: "Download CV",
        hint: "Action",
        icon: <Download className="h-4 w-4" />,
        run: () => {
          close();
          window.open(SITE.cv, "_blank");
        },
      },
      {
        id: "email",
        label: "Copy email address",
        hint: "Action",
        icon: <Copy className="h-4 w-4" />,
        run: () => {
          navigator.clipboard?.writeText(SITE.email);
          close();
        },
      },
      {
        id: "blog",
        label: "Visit the blog",
        hint: "Page",
        icon: <FileText className="h-4 w-4" />,
        run: () => {
          close();
          navigate("/blog");
        },
      },
      {
        id: "github",
        label: "Open GitHub profile",
        hint: "External",
        icon: <Rocket className="h-4 w-4" />,
        run: () => {
          close();
          window.open(SITE.github, "_blank");
        },
      },
    ];

    return [...sectionActions, ...quick];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDark, toggle, navigate, query]);

  const projectMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PROJECTS.slice(0, 5);
    return PROJECTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [query]);

  const items: Array<{ id: string; label: string; hint: string; icon: React.ReactNode; run: () => void }> = [
    ...actions.filter((a) => !query || a.label.toLowerCase().includes(query.toLowerCase())),
    ...projectMatches.map((p) => ({
      id: `project-${p.id}`,
      label: p.name,
      hint: `${p.category} · Project`,
      icon: <FolderGit2 className="h-4 w-4" />,
      run: () => {
        close();
        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
        setTimeout(() => {
          window.dispatchEvent(new CustomEvent("lucky:open-project", { detail: p.id }));
        }, 500);
      },
    })),
  ];

  const runIndex = (i: number) => {
    const item = items[i];
    if (item) item.run();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlight((h) => (h + 1) % items.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlight((h) => (h - 1 + items.length) % items.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      runIndex(highlight);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[14vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={close} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="glass relative w-full max-w-xl overflow-hidden rounded-2xl"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
              <Search className="h-5 w-5 shrink-0 text-muted" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setHighlight(0);
                }}
                onKeyDown={onKeyDown}
                placeholder="Search projects or type a command…"
                className="w-full bg-transparent text-sm text-ink placeholder:text-muted/70 focus:outline-none"
                role="combobox"
                aria-expanded="true"
              />
              <kbd className="hidden shrink-0 items-center gap-1 rounded-md border border-line bg-bg px-2 py-1 font-mono text-[10px] text-muted sm:flex">
                <Command className="h-3 w-3" /> K
              </kbd>
            </div>

            <ul className="max-h-[46vh] overflow-y-auto p-2" role="listbox">
              {items.length === 0 && (
                <li className="px-4 py-8 text-center text-sm text-muted">
                  No results for “{query}”
                </li>
              )}
              {items.map((item, i) => (
                <li key={item.id}>
                  <button
                    role="option"
                    aria-selected={i === highlight}
                    onMouseEnter={() => setHighlight(i)}
                    onClick={() => runIndex(i)}
                    className={cn(
                      "flex min-h-11 w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors",
                      i === highlight ? "bg-emerald-400/10 text-ink" : "text-muted"
                    )}
                  >
                    <span
                      className={cn(
                        "grid h-8 w-8 shrink-0 place-items-center rounded-lg border",
                        i === highlight
                          ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-400"
                          : "border-line bg-card text-muted"
                      )}
                    >
                      {item.icon}
                    </span>
                    <span className="flex-1 truncate font-medium">{item.label}</span>
                    <span className="shrink-0 font-mono text-[10px] tracking-wide text-muted/70 uppercase">
                      {item.hint}
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between border-t border-line px-4 py-2.5 font-mono text-[10px] text-muted/70">
              <span>↑↓ navigate · ↵ select · esc close</span>
              <span className="hidden sm:inline">{items.length} results</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
