import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Clock, Sparkles, Users } from 'lucide-react';
import { TRANSITION_EASE } from '../../utils/animations';

const ACCENT_MAP = {
  violet: {
    bar: 'from-brand-violet to-brand-cyan',
    badge: 'bg-brand-violetSoft text-brand-violet border-brand-violet/20',
    takeaway: 'border-brand-violet/20 bg-brand-violetSoft/45',
  },
  cyan: {
    bar: 'from-brand-cyan to-brand-violet',
    badge: 'bg-brand-cyanSoft text-brand-cyanDark border-brand-cyan/30',
    takeaway: 'border-brand-cyan/25 bg-brand-cyanSoft/55',
  },
  navy: {
    bar: 'from-brand-navy to-brand-cyan',
    badge: 'bg-slate-100 text-brand-navy border-brand-navy/15',
    takeaway: 'border-brand-border bg-brand-surface',
  },
};

export default function BlogCard({ post, delay = 0 }) {
  const prefersReduced = useReducedMotion();
  const tone = ACCENT_MAP[post.accent] || ACCENT_MAP.violet;

  return (
    <motion.article
      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.36, delay, ease: TRANSITION_EASE }}
      whileHover={prefersReduced ? undefined : { y: -5, transition: { duration: 0.25 } }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-brand-border bg-white shadow-card transition-shadow duration-300 hover:shadow-elevated"
    >
      {/* Animated Top Gradient Edge */}
      <div className={`h-1.5 w-full bg-gradient-to-r ${tone.bar}`} />

      <div className="flex flex-1 flex-col p-6">
        {/* Top Meta Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${tone.badge}`}
          >
            {post.category}
          </span>
          <span className="font-heading text-xs font-extrabold tracking-widest text-slate-400">
            {post.issueCode}
          </span>
        </div>

        {/* Title & Excerpt */}
        <h3 className="mt-4 font-heading text-xl font-extrabold leading-snug text-brand-navy transition-colors group-hover:text-brand-violet">
          <Link to={`/blogs/${post.slug}`} className="focus:outline-none">
            {post.title}
          </Link>
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-brand-muted">{post.excerpt}</p>

        {/* Key Takeaway Callout */}
        {post.keyTakeaway && (
          <div className={`mt-5 rounded-2xl border p-3.5 ${tone.takeaway}`}>
            <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-brand-navy">
              <Sparkles className="h-3 w-3 text-brand-violet" />
              Key Takeaway
            </div>
            <p className="mt-1 text-xs font-medium leading-relaxed text-brand-navy/90">
              {post.keyTakeaway}
            </p>
          </div>
        )}

        {/* Footer Metadata + Action */}
        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between border-t border-brand-border pt-4 text-xs text-brand-muted">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-brand-cyanDark" />
                {post.readTime}
              </span>
              {post.audience && (
                <span className="hidden items-center gap-1 sm:inline-flex">
                  <Users className="h-3.5 w-3.5 text-brand-violet" />
                  {post.audience}
                </span>
              )}
            </div>

            <Link
              to={`/blogs/${post.slug}`}
              className="inline-flex items-center gap-1 font-semibold text-brand-navy transition-colors group-hover:text-brand-violet"
            >
              Read
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
