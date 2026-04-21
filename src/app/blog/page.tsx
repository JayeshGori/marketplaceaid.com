import Link from "next/link";
import { ArrowUpRight, Clock, Tag } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog | Marketplace Aid",
  description:
    "Insights, playbooks, and tactical guides on web development, Amazon, Google Ads, and digital growth.",
};

const categories = ["All", "Web Dev", "Amazon", "Google Ads", "Social Media", "SEO", "Strategy"];

const featuredPost = {
  title: "The Complete Amazon A+ Content Playbook for 2025",
  excerpt:
    "A step-by-step guide to creating Amazon A+ Content that boosts conversions by 20%+, from brand storytelling to module optimization and Premium A+ qualification.",
  category: "Amazon",
  date: "Jan 18, 2025",
  readTime: "12 min read",
  author: "Marketplace Aid Team",
  gradient: "from-amber-500 via-orange-500 to-red-500",
};

const posts = [
  {
    title: "10 Google Ads Mistakes Burning Your Budget",
    excerpt:
      "The most common Google Ads errors we see — and the exact fixes to reclaim 30-50% of wasted ad spend this quarter.",
    category: "Google Ads",
    date: "Jan 15, 2025",
    readTime: "8 min read",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "Why Your Shopify Store Isn&apos;t Converting",
    excerpt:
      "A teardown of 7 common Shopify conversion killers — with before/after examples that doubled store revenue.",
    category: "E-Commerce",
    date: "Jan 12, 2025",
    readTime: "10 min read",
    gradient: "from-pink-500 to-fuchsia-500",
  },
  {
    title: "The Performance Max Setup Nobody Tells You About",
    excerpt:
      "How to structure Performance Max campaigns for maximum ROI — including audience signals, asset groups, and exclusions.",
    category: "Google Ads",
    date: "Jan 8, 2025",
    readTime: "9 min read",
    gradient: "from-violet-500 to-purple-500",
  },
  {
    title: "Next.js vs Framer: Which is Right for Your Brand Site?",
    excerpt:
      "A head-to-head comparison of two popular modern web stacks — when to choose each and how they compare on SEO, speed, and flexibility.",
    category: "Web Dev",
    date: "Jan 5, 2025",
    readTime: "11 min read",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    title: "Lead Scoring: The 5 Attributes That Actually Predict Sales",
    excerpt:
      "Most lead scoring models are noise. Here are the 5 attributes that consistently predict who will buy — and how to build them into your CRM.",
    category: "Strategy",
    date: "Dec 28, 2024",
    readTime: "7 min read",
    gradient: "from-rose-500 to-pink-500",
  },
  {
    title: "Instagram Reels Strategy That Actually Drives Sales",
    excerpt:
      "Beyond vanity metrics — the Reels strategy we use to drive actual revenue, with real examples and content templates.",
    category: "Social Media",
    date: "Dec 22, 2024",
    readTime: "8 min read",
    gradient: "from-orange-500 to-red-500",
  },
  {
    title: "SEO for E-Commerce: The 2025 Technical Checklist",
    excerpt:
      "A 50-point technical SEO checklist for e-commerce — from schema markup to faceted navigation, site speed, and Core Web Vitals.",
    category: "SEO",
    date: "Dec 18, 2024",
    readTime: "15 min read",
    gradient: "from-lime-500 to-yellow-500",
  },
  {
    title: "Building a Brand vs Running Ads: The Real Difference",
    excerpt:
      "Ads drive clicks. Brand drives lifetime value. The framework we use to balance both — and why most brands get it backwards.",
    category: "Strategy",
    date: "Dec 12, 2024",
    readTime: "9 min read",
    gradient: "from-sky-500 to-indigo-500",
  },
  {
    title: "From 0 to $100K MRR: A SaaS Growth Teardown",
    excerpt:
      "The exact growth stack (paid + organic + lifecycle) we used to take a SaaS client from zero to $100K MRR in 14 months.",
    category: "Strategy",
    date: "Dec 5, 2024",
    readTime: "13 min read",
    gradient: "from-fuchsia-500 to-purple-500",
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen pt-24">
      {/* HERO */}
      <section className="section-padding !py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-accent-600/10 rounded-full blur-3xl" />
        </div>
        <div className="relative container-custom mx-auto text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4">
            — Insights & Playbooks
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-[1.05] text-balance mb-6">
            Tactical Guides for{" "}
            <em className="text-accent-400 font-light">Digital Growth.</em>
          </h1>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Real strategies, real examples, real numbers. No fluff. Just the playbooks we use to
            grow businesses.
          </p>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="pb-8">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat, i) => (
              <button
                key={cat}
                className={`px-5 py-2.5 rounded-full text-sm font-medium border transition-all ${
                  i === 0
                    ? "bg-accent-600 text-white border-accent-600"
                    : "bg-dark-800 text-gray-400 border-white/10 hover:border-accent-400/40 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED POST */}
      <section className="pb-16">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="#"
            className="block card-dark overflow-hidden group hover:border-accent-400/30 transition-all"
          >
            <div className="grid lg:grid-cols-2">
              <div
                className={`relative aspect-[4/3] lg:aspect-auto bg-gradient-to-br ${featuredPost.gradient}`}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.2),transparent_70%)]" />
                <div className="absolute top-6 left-6">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-sm text-xs font-bold text-white border border-white/20 uppercase tracking-wider">
                    Featured
                  </span>
                </div>
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs uppercase tracking-wider text-accent-400 font-semibold">
                    {featuredPost.category}
                  </span>
                  <span className="text-gray-600">·</span>
                  <span className="text-xs text-gray-500">{featuredPost.date}</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight group-hover:text-accent-400 transition-colors">
                  {featuredPost.title}
                </h2>
                <p className="text-gray-400 text-base lg:text-lg leading-relaxed mb-6">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Clock className="w-4 h-4" />
                    {featuredPost.readTime}
                  </div>
                  <ArrowUpRight className="w-6 h-6 text-accent-400 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* POSTS GRID */}
      <section className="pb-20">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {posts.map((p) => (
              <Link
                key={p.title}
                href="#"
                className="card-dark overflow-hidden group hover:border-accent-400/30 transition-all"
              >
                <div className={`aspect-[4/3] bg-gradient-to-br ${p.gradient} relative`}>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15),transparent_70%)]" />
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-black/40 backdrop-blur-sm text-xs font-semibold text-white border border-white/20">
                      <Tag className="w-3 h-3" />
                      {p.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-xs text-gray-500 mb-3">{p.date}</div>
                  <h3 className="text-xl font-bold text-white mb-3 leading-tight group-hover:text-accent-400 transition-colors line-clamp-2">
                    {p.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed line-clamp-3 mb-5">
                    {p.excerpt}
                  </p>
                  <div className="flex items-center justify-between pt-5 border-t border-white/[0.06]">
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <Clock className="w-3.5 h-3.5" />
                      {p.readTime}
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-gray-600 group-hover:text-accent-400 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="section-padding border-t border-white/[0.06]">
        <div className="container-custom mx-auto">
          <div className="card-dark p-10 lg:p-16 text-center relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-60 h-60 bg-accent-600/10 rounded-full blur-3xl" />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                Get Tactical Playbooks{" "}
                <em className="text-accent-400 font-light">Monthly.</em>
              </h2>
              <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
                One email a month. Zero fluff. Just the strategies we&apos;re using to grow
                clients right now.
              </p>
              <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 px-5 py-3.5 rounded-full bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-accent-400 transition"
                />
                <button type="submit" className="btn-primary">
                  Subscribe
                </button>
              </form>
              <p className="text-xs text-gray-600 mt-4">
                No spam. Unsubscribe anytime. Privacy respected.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
