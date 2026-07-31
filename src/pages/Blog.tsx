import { ArrowLeft, Calendar, Clock, PenLine } from "lucide-react";
import { Link } from "react-router-dom";
import { BLOG_POSTS } from "../data/content";
import { Reveal } from "../components/ui/Reveal";
import { cn } from "../lib/utils";

export default function Blog() {
  return (
    <div className="section-pad relative min-h-screen pt-32">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-emerald-400"
        >
          <ArrowLeft className="h-4 w-4" /> Back to portfolio
        </Link>

        <Reveal className="mt-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-1.5 font-mono text-[11px] font-medium tracking-[0.2em] text-emerald-500 uppercase">
            <PenLine className="h-3.5 w-3.5" /> Blog
          </span>
          <h1 className="mt-5 font-display text-[clamp(2rem,5vw,3.75rem)] font-bold tracking-tight text-ink">
            Stories from the <span className="text-gradient">build</span>
          </h1>
          <p className="mt-4 max-w-xl text-lg text-muted">
            Lessons, experiments and behind-the-scenes notes from my journey as a
            full-stack developer. New posts are on the way.
          </p>
        </Reveal>

        <div className="mt-14 space-y-6">
          {BLOG_POSTS.map((post, i) => (
            <Reveal key={post.slug} delay={0.06 * i}>
              <article className="glass group rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/30 md:p-8">
                <div className="flex items-center gap-3 text-xs text-muted">
                  <span className={cn("rounded-full bg-gradient-to-r px-3 py-1 font-mono text-[10px] tracking-wide text-white uppercase", post.gradient)}>
                    {post.tag}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" /> {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {post.readTime}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-xl font-bold text-ink transition-colors group-hover:text-emerald-400 md:text-2xl">
                  {post.title}
                </h2>
                <p className="mt-3 leading-relaxed text-muted">{post.excerpt}</p>
                <div className="mt-5">
                  <span className="cursor-not-allowed inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-xs font-medium text-muted">
                    Full article coming soon ✍️
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
