import { ArrowRight, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { BLOG_POSTS } from "../../data/content";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { cn } from "../../lib/utils";

export default function BlogPreview() {
  return (
    <section id="blog" className="section-pad relative scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Blog"
          title="Notes from the journey"
          description="Writing helps me think — here are a few stories from building real software."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {BLOG_POSTS.map((post, i) => (
            <Reveal key={post.slug} delay={0.08 * i}>
              <Link
                to="/blog"
                className="glass group flex h-full flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-400/30 hover:shadow-[0_16px_50px_rgba(16,185,129,0.12)]"
              >
                <div className={cn("relative h-24 bg-gradient-to-br", post.gradient, "opacity-80 transition-opacity duration-300 group-hover:opacity-100")}>
                  <div className="absolute inset-0 bg-grid opacity-40" />
                  <span className="absolute top-4 left-4 rounded-full bg-bg/70 px-3 py-1 font-mono text-[10px] tracking-wide text-ink uppercase backdrop-blur">
                    {post.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-base font-semibold leading-snug text-ink transition-colors group-hover:text-emerald-400">
                    {post.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{post.excerpt}</p>
                  <div className="mt-4 flex items-center justify-between text-xs text-muted">
                    <span>{post.date}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {post.readTime}
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <Button to="/blog" variant="glass" size="lg" icon={<ArrowRight className="h-4 w-4" />}>
            Visit the Blog
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
