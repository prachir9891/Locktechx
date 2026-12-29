import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, Tag, Sparkles } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import PageTransition from '../components/common/PageTransition';
import InquiryBanner from '../components/common/InquiryBanner';
import { ROUTES } from '../config/routes';
import { BLOG_POSTS } from '../data/blogsData';

export default function BlogDetailPage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    return (
      <PageTransition>
        <SeoHead title="Article Not Found" description="Requested resource article could not be found." />
        <section className="py-24 text-center">
          <div className="mx-auto max-w-lg px-4">
            <h1 className="font-heading text-3xl font-extrabold text-brand-navy">
              Article Not Found
            </h1>
            <p className="mt-3 text-sm text-brand-muted">
              The article you requested does not exist or may have moved.
            </p>
            <Link
              to={ROUTES.BLOGS}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-navy px-5 py-3 text-sm font-semibold text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Blogs &amp; Resources
            </Link>
          </div>
        </section>
      </PageTransition>
    );
  }

  const related = BLOG_POSTS.filter((item) => item.slug !== post.slug).slice(0, 2);

  return (
    <PageTransition>
      <SeoHead title={post.title} description={post.excerpt} path={`/blogs/${post.slug}`} />

      <article className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            to={ROUTES.BLOGS}
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-violet hover:text-brand-cyanDark"
          >
            <ArrowLeft className="h-4 w-4" />
            All Articles
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-violetSoft px-3 py-1 text-brand-violet">
              <Tag className="h-3.5 w-3.5" />
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-brand-muted">
              <Clock className="h-3.5 w-3.5" />
              {post.readTime}
            </span>
            <span className="text-brand-muted">• {post.publishedLabel}</span>
          </div>

          <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
            {post.title}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-brand-muted">{post.excerpt}</p>

          {post.keyTakeaway && (
            <div className="mt-8 rounded-2xl border border-brand-violet/20 bg-brand-violetSoft/50 p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-violet">
                <Sparkles className="h-4 w-4" />
                Executive Takeaway {post.audience ? `• For ${post.audience}` : ''}
              </div>
              <p className="mt-2 text-sm font-medium leading-relaxed text-brand-navy sm:text-base">
                {post.keyTakeaway}
              </p>
            </div>
          )}

          <div className="mt-10 space-y-8 rounded-3xl border border-brand-border bg-white p-6 shadow-card sm:p-10">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-heading text-2xl font-bold text-brand-navy">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-4 text-base leading-relaxed text-brand-muted">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Related Articles */}
          <div className="mt-14">
            <h2 className="font-heading text-2xl font-bold text-brand-navy">Continue Reading</h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/blogs/${item.slug}`}
                  className="group rounded-2xl border border-brand-border bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-card"
                >
                  <div className="text-xs font-semibold text-brand-violet">{item.category}</div>
                  <h3 className="mt-2 font-heading text-lg font-bold text-brand-navy group-hover:text-brand-violet">
                    {item.title}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-cyanDark">
                    Read Article
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <InquiryBanner />
    </PageTransition>
  );
}
