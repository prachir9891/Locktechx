import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, BookOpen, Sparkles, Clock } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import PageTransition from '../components/common/PageTransition';
import BlogCard from '../components/common/BlogCard';
import InquiryBanner from '../components/common/InquiryBanner';
import { BRAND_NAME } from '../config/brand';
import { ROUTES } from '../config/routes';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../data/blogsData';

const POSTS_PER_PAGE = 3;

export default function BlogsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);

  const featuredPosts = BLOG_POSTS.filter((p) => p.featured);
  const leadPost = featuredPosts[0];
  const secondaryFeatured = featuredPosts[1];

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesCat = selectedCategory === 'All' || post.category === selectedCategory;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        (post.keyTakeaway && post.keyTakeaway.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedPosts = filteredPosts.slice(
    (safePage - 1) * POSTS_PER_PAGE,
    safePage * POSTS_PER_PAGE
  );

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  return (
    <PageTransition>
      <SeoHead
        title="Blogs and Resources"
        description={`Original operational briefings on EMI management software, mobile device management, distributor strategy, and smartphone financing from ${BRAND_NAME}.`}
        path={ROUTES.BLOGS}
      />

      <section className="bg-hero-mesh py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-violet/20 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-wider text-brand-violet">
            <BookOpen className="h-3.5 w-3.5" />
            {BRAND_NAME} Field Briefings
          </span>
          <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight text-brand-navy sm:text-4xl lg:text-5xl">
            Playbooks for <span className="text-gradient">Modern Smartphone Financing</span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-brand-muted sm:text-lg">
            Practical guides written for smartphone retailers, territory distributors, and credit
            operations teams building dependable installment programs.
          </p>

          {/* Search Input */}
          <div className="mx-auto mt-8 max-w-xl">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search briefings by workflow, role, or topic..."
                aria-label="Search blog articles"
                className="w-full rounded-2xl border border-brand-border bg-white py-3.5 pl-11 pr-4 text-sm text-brand-navy shadow-sm focus:border-brand-violet focus:outline-none focus:ring-2 focus:ring-brand-violet/15"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Spotlight Section */}
      {!searchQuery && selectedCategory === 'All' && leadPost && (
        <section className="pt-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Primary Dark Fintech Spotlight Card */}
              <div className="relative overflow-hidden rounded-3xl bg-brand-navy p-7 text-white shadow-elevated sm:p-9 lg:col-span-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full bg-brand-cyan/20 blur-3xl"
                />
                <div className="relative z-10 flex h-full flex-col">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-brand-cyan">
                      <Sparkles className="h-3.5 w-3.5" />
                      Featured Briefing
                    </span>
                    <span className="text-slate-300">{leadPost.category}</span>
                    <span className="inline-flex items-center gap-1 text-slate-400">
                      <Clock className="h-3.5 w-3.5" />
                      {leadPost.readTime}
                    </span>
                  </div>

                  <h2 className="mt-5 font-heading text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                    {leadPost.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {leadPost.excerpt}
                  </p>

                  <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs leading-relaxed text-slate-200">
                    <span className="font-bold uppercase tracking-wider text-brand-cyan">
                      Takeaway:{' '}
                    </span>
                    {leadPost.keyTakeaway}
                  </div>

                  <div className="mt-auto pt-6">
                    <Link
                      to={`/blogs/${leadPost.slug}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-5 py-3 text-sm font-semibold text-white hover:shadow-glow"
                    >
                      Read Featured Briefing
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Secondary Spotlight Card */}
              {secondaryFeatured && (
                <div className="lg:col-span-5">
                  <BlogCard post={secondaryFeatured} />
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Filter & Paginated Editorial Briefing Cards */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-brand-border pb-6">
            <div className="flex flex-wrap gap-2">
              {BLOG_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    selectedCategory === cat
                      ? 'bg-brand-navy text-white'
                      : 'border border-brand-border bg-white text-brand-muted hover:text-brand-navy'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <span className="text-xs font-medium text-brand-muted">
              Showing {filteredPosts.length} briefing{filteredPosts.length === 1 ? '' : 's'}
            </span>
          </div>

          {paginatedPosts.length === 0 ? (
            <div className="mt-10 rounded-3xl border border-brand-border bg-white p-10 text-center">
              <p className="font-heading text-lg font-bold text-brand-navy">
                No matching briefings found
              </p>
              <p className="mt-2 text-sm text-brand-muted">
                Try clearing your search filter or choosing another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-4 rounded-xl bg-brand-navy px-5 py-2.5 text-xs font-semibold text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {paginatedPosts.map((post, idx) => (
                <BlogCard key={post.slug} post={post} delay={idx * 0.05} />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  aria-current={safePage === page ? 'page' : undefined}
                  className={`h-10 w-10 rounded-xl text-sm font-semibold transition-colors ${
                    safePage === page
                      ? 'bg-brand-navy text-white'
                      : 'border border-brand-border bg-white text-brand-navy hover:border-brand-violet/40'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <InquiryBanner />
    </PageTransition>
  );
}
