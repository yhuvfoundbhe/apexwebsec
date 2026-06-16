"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import BlogCard from "@/components/ui/BlogCard";
import NewsletterSignup from "@/components/forms/NewsletterSignup";
import CTABanner from "@/components/ui/CTABanner";
import { blogPosts } from "@/data/blog";
import { BLOG_CATEGORIES } from "@/lib/constants";

export default function BlogPageClient() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesSearch =
        !search ||
        post.title.toLowerCase().includes(search.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === "All" || post.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  const featured = blogPosts.filter((p) => p.featured);

  return (
    <>
      <PageHero
        badge="Blog"
        title="Security Insights & Intelligence"
        subtitle="Expert articles on cybersecurity, threat intelligence, and defensive security strategies."
        showNetwork={false}
      />

      {/* Search & Categories */}
      <section className="section-padding pt-0">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-grow">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" aria-hidden="true" />
              <input
                type="search"
                placeholder="Search articles..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-lg bg-white/5 border border-card-border text-foreground placeholder:text-muted/50 focus:border-primary focus:outline-none"
                aria-label="Search blog articles"
              />
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
              <button
                type="button"
                onClick={() => setCategory("All")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  category === "All" ? "bg-primary text-background" : "bg-white/5 text-muted hover:text-foreground"
                }`}
              >
                All
              </button>
              {BLOG_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    category === cat ? "bg-primary text-background" : "bg-white/5 text-muted hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Featured */}
          {category === "All" && !search && featured.length > 0 && (
            <div className="mb-12">
              <SectionHeader
                badge="Featured"
                title="Featured Articles"
                centered={false}
                className="mb-8"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {featured.map((post, i) => (
                  <BlogCard key={post.slug} post={post} index={i} />
                ))}
              </div>
            </div>
          )}

          {/* All Posts */}
          <SectionHeader
            badge="Articles"
            title={search ? `Search Results (${filtered.length})` : "All Articles"}
            centered={false}
            className="mb-8"
          />
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((post, i) => (
                <BlogCard key={post.slug} post={post} index={i} />
              ))}
            </div>
          ) : (
            <p className="text-center text-muted py-12">No articles found matching your criteria.</p>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-padding bg-white/[0.02]">
        <div className="container-custom max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-foreground mb-3">Stay Informed</h2>
          <p className="text-muted mb-6">Subscribe to receive the latest cybersecurity insights and threat intelligence updates.</p>
          <NewsletterSignup />
        </div>
      </section>

      <CTABanner />
    </>
  );
}
