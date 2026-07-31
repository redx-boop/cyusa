import { Heart, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { NAV_LINKS, SITE } from "../../data/site";
import { GitHubIcon, LinkedInIcon } from "../ui/icons";

const SOCIALS = [
  { label: "GitHub", href: SITE.github, icon: GitHubIcon },
  { label: "LinkedIn", href: SITE.linkedin, icon: LinkedInIcon },
  { label: "Email", href: `mailto:${SITE.email}`, icon: Mail },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-line">
      <div className="mx-auto max-w-6xl px-4 pt-16 pb-8 md:px-6">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-sky-500 font-display text-lg font-extrabold text-white">
                L
              </span>
              <span className="font-display text-lg font-bold text-ink">Lucky</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Full-stack software developer from Rwanda building inventory systems,
              educational software, business solutions and beautiful interfaces.
            </p>
            <p className="mt-4 flex items-center gap-2 text-sm text-muted">
              <MapPin className="h-4 w-4 text-emerald-400" /> {SITE.location}
            </p>
          </div>

          {/* Links */}
          <nav aria-label="Footer">
            <h3 className="font-display text-sm font-semibold tracking-wide text-ink uppercase">
              Navigate
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-emerald-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <Link to="/blog" className="text-sm text-muted transition-colors hover:text-emerald-400">
                  Blog
                </Link>
              </li>
            </ul>
          </nav>

          {/* Socials */}
          <div>
            <h3 className="font-display text-sm font-semibold tracking-wide text-ink uppercase">
              Connect
            </h3>
            <div className="mt-4 flex gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer noopener"
                  aria-label={s.label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-line bg-card text-muted transition-all hover:-translate-y-1 hover:border-emerald-400/40 hover:text-emerald-400"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-4 inline-block text-sm text-muted transition-colors hover:text-emerald-400"
            >
              {SITE.email}
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 sm:flex-row">
          <p className="text-sm text-muted">
            © {year} <span className="font-semibold text-ink">Lucky</span>. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 font-mono text-xs text-muted">
            Built with <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" /> using React + Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
