import { AnimatePresence, motion } from "framer-motion";
import { Download, Mail, Menu, Moon, Search, Sun, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { NAV_LINKS, SECTION_IDS, SITE } from "../../data/site";
import { useScrollSpy } from "../../hooks/useScrollSpy";
import { useTheme } from "../../hooks/useTheme";
import { cn } from "../../lib/utils";
import { GitHubIcon, LinkedInIcon } from "../ui/icons";

interface NavbarProps {
  onOpenPalette: () => void;
}

export default function Navbar({ onOpenPalette }: NavbarProps) {
  const { isDark, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const active = useScrollSpy(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prevent background scrolling while the drawer is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close on Escape + move focus into the drawer when it opens
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    document.addEventListener("keydown", onKey);
    closeBtnRef.current?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    // Return focus to the menu button once the drawer is gone
    requestAnimationFrame(() => hamburgerRef.current?.focus());
  };

  const drawerSocials = [
    { label: "GitHub", href: SITE.github, icon: GitHubIcon },
    { label: "LinkedIn", href: SITE.linkedin, icon: LinkedInIcon },
    { label: "Email", href: `mailto:${SITE.email}`, icon: Mail },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={cn(
            "mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 transition-all duration-300 md:px-6",
            scrolled
              ? "mt-3 rounded-2xl border border-line bg-card/70 py-2.5 backdrop-blur-xl shadow-[0_8px_40px_rgba(2,0,12,0.35)]"
              : "bg-transparent py-4"
          )}
        >
          {/* Logo */}
          <a href="#home" className="group flex min-h-11 shrink-0 items-center gap-2" aria-label="Lucky — home">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-sky-500 font-display text-lg font-extrabold text-white shadow-[0_4px_16px_rgba(16,185,129,0.4)] transition-transform duration-300 group-hover:rotate-6">
              L
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-ink">
              Lucky
              <span className="ml-1 inline-block h-4 w-[3px] translate-y-0.5 rounded bg-emerald-400 animate-blink" />
            </span>
          </a>

          {/* Desktop links */}
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={cn(
                    "relative inline-flex min-h-11 items-center rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                    isActive ? "text-ink" : "text-muted hover:text-ink"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full border border-emerald-400/25 bg-emerald-400/10"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => onOpenPalette()}
              className="hidden min-h-11 items-center gap-2 rounded-full border border-line bg-card/60 px-3 py-2 text-xs text-muted transition-colors hover:border-emerald-400/30 hover:text-ink sm:flex"
              aria-label="Open command palette (Ctrl+K)"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Search…</span>
              <kbd className="rounded border border-line bg-bg px-1.5 py-0.5 font-mono text-[10px]">Ctrl K</kbd>
            </button>

            <button
              onClick={toggle}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line bg-card/60 text-muted transition-all hover:border-emerald-400/30 hover:text-emerald-400"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href={SITE.cv}
              download
              className="hidden min-h-11 items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-sky-500 px-4 py-2 text-sm font-semibold text-white shadow-[0_4px_20px_rgba(16,185,129,0.35)] transition-all hover:-translate-y-0.5 hover:shadow-[0_6px_28px_rgba(16,185,129,0.5)] lg:inline-flex"
            >
              <Download className="h-4 w-4" />
              CV
            </a>

            <button
              ref={hamburgerRef}
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-drawer"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line bg-card/60 text-ink lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-[55] bg-black/60 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              aria-hidden="true"
            />
            <motion.aside
              id="mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
              className="fixed inset-y-0 right-0 z-[60] flex w-[min(84vw,20rem)] flex-col border-l border-line bg-bg/95 backdrop-blur-xl lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 340, damping: 34 }}
            >
              <div className="flex items-center justify-between border-b border-line px-5 py-4">
                <span className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-emerald-500 to-sky-500 font-display text-base font-extrabold text-white">
                    L
                  </span>
                  Lucky
                </span>
                <button
                  ref={closeBtnRef}
                  onClick={closeMenu}
                  aria-label="Close menu"
                  className="grid h-11 w-11 place-items-center rounded-full border border-line bg-card text-ink transition-colors hover:border-emerald-400/40 hover:text-emerald-400"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav aria-label="Mobile" className="flex flex-1 flex-col gap-1 overflow-y-auto p-4">
                {NAV_LINKS.map((link, i) => {
                  const isActive = active === link.id;
                  return (
                    <motion.a
                      key={link.id}
                      href={link.href}
                      onClick={closeMenu}
                      initial={{ opacity: 0, x: 28 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * i, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className={cn(
                        "flex min-h-12 items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition-colors",
                        isActive
                          ? "bg-emerald-400/10 text-accent"
                          : "text-ink hover:bg-card hover:text-emerald-400"
                      )}
                    >
                      {link.label}
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
                    </motion.a>
                  );
                })}
                <motion.div
                  initial={{ opacity: 0, x: 28 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    to="/blog"
                    onClick={closeMenu}
                    className="flex min-h-12 items-center rounded-xl px-4 py-3 text-base font-semibold text-ink transition-colors hover:bg-card hover:text-emerald-400"
                  >
                    Blog
                  </Link>
                </motion.div>
              </nav>

              <div className="border-t border-line p-4">
                <a
                  href={SITE.cv}
                  download
                  className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-sky-500 px-6 py-3 font-semibold text-white shadow-[0_4px_20px_rgba(16,185,129,0.35)]"
                >
                  <Download className="h-4 w-4" /> Download CV
                </a>
                <div className="mt-4 flex justify-center gap-3">
                  {drawerSocials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target={s.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer noopener"
                      aria-label={s.label}
                      className="grid h-11 w-11 place-items-center rounded-full border border-line bg-card text-muted transition-all hover:border-emerald-400/40 hover:text-emerald-400"
                    >
                      <s.icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
