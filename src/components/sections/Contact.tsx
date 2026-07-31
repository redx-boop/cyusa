import { CheckCircle2, Clock, Mail, MapPin, Send } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "../ui/icons";
import { useState } from "react";
import { SITE } from "../../data/site";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL: FormState = { name: "", email: "", subject: "", message: "" };

const INFO = [
  {
    icon: Mail,
    label: "Email",
    value: SITE.email,
    href: `mailto:${SITE.email}`,
  },
  {
    icon: MapPin,
    label: "Location",
    value: SITE.location,
  },
  {
    icon: Clock,
    label: "Response time",
    value: "Usually within 24 hours",
  },
];

export default function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [sent, setSent] = useState(false);

  const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((err) => ({ ...err, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<FormState> = {};
    if (!form.name.trim()) next.name = "Please add your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Please add a valid email";
    if (!form.subject.trim()) next.subject = "Please add a subject";
    if (form.message.trim().length < 10) next.message = "Message should be at least 10 characters";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const body = encodeURIComponent(`Hi Lucky,\n\n${form.message}\n\n— ${form.name} (${form.email})`);
    const subject = encodeURIComponent(form.subject);
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 5000);
    setForm(INITIAL);
  };

  const inputClasses =
    "w-full rounded-xl border border-line bg-card/60 px-4 py-3 text-sm text-ink placeholder:text-muted/60 transition-colors focus:border-emerald-400/60 focus:outline-none";

  return (
    <section id="contact" className="section-pad relative scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together"
          description="Have a project, an idea or just want to say hi? My inbox is always open."
        />

        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          {/* Info + socials */}
          <Reveal>
            <div className="flex h-full flex-col gap-5">
              {INFO.map((item) => (
                <div key={item.label} className="glass flex items-center gap-4 rounded-2xl p-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-emerald-500/20 to-sky-500/20 text-emerald-400">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs tracking-wide text-muted uppercase">{item.label}</div>
                    {item.href ? (
                      <a href={item.href} className="font-medium text-ink transition-colors hover:text-emerald-400">
                        {item.value}
                      </a>
                    ) : (
                      <div className="font-medium text-ink">{item.value}</div>
                    )}
                  </div>
                </div>
              ))}

              <div className="glass flex-1 rounded-2xl p-5">
                <div className="text-xs tracking-wide text-muted uppercase">Socials</div>
                <div className="mt-4 flex gap-3">
                  {[
                    { label: "GitHub", href: SITE.github, icon: GitHubIcon },
                    { label: "LinkedIn", href: SITE.linkedin, icon: LinkedInIcon },
                    { label: "Email", href: `mailto:${SITE.email}`, icon: Mail },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target={s.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer noopener"
                      aria-label={s.label}
                      className="grid h-11 w-11 place-items-center rounded-full border border-line bg-card text-muted transition-all hover:-translate-y-1 hover:border-emerald-400/40 hover:text-emerald-400"
                    >
                      <s.icon className="h-4.5 w-4.5" />
                    </a>
                  ))}
                </div>
                <p className="mt-5 font-mono text-xs leading-relaxed text-muted">
                  <span className="text-emerald-400">//</span> open to internships, freelance & collaboration
                </p>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} noValidate className="glass rounded-3xl p-6 md:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="cf-name" className="mb-1.5 block text-sm font-medium text-ink">
                    Name
                  </label>
                  <input id="cf-name" value={form.name} onChange={set("name")} placeholder="Your name" className={inputClasses} />
                  {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="cf-email" className="mb-1.5 block text-sm font-medium text-ink">
                    Email
                  </label>
                  <input id="cf-email" type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" className={inputClasses} />
                  {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="cf-subject" className="mb-1.5 block text-sm font-medium text-ink">
                  Subject
                </label>
                <input id="cf-subject" value={form.subject} onChange={set("subject")} placeholder="What's this about?" className={inputClasses} />
                {errors.subject && <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>}
              </div>

              <div className="mt-5">
                <label htmlFor="cf-message" className="mb-1.5 block text-sm font-medium text-ink">
                  Message
                </label>
                <textarea
                  id="cf-message"
                  value={form.message}
                  onChange={set("message")}
                  placeholder="Tell me about your project…"
                  rows={5}
                  className={`${inputClasses} resize-none`}
                />
                {errors.message && <p className="mt-1 text-xs text-rose-400">{errors.message}</p>}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Button type="submit" size="lg" className="w-full sm:w-auto" icon={<Send className="h-4 w-4" />}>
                  Send Message
                </Button>
                {sent && (
                  <span className="flex items-center gap-2 text-sm font-medium text-emerald-400">
                    <CheckCircle2 className="h-4 w-4" /> Opening your email client…
                  </span>
                )}
              </div>
              <p className="mt-4 font-mono text-[11px] text-muted">
                This demo opens your email app — connect a form service (e.g. Formspree) later if you'd like.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
