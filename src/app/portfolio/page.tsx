import Link from "next/link";
import { ArrowUpRight, TrendingUp, Users, ShoppingCart, Star } from "lucide-react";
import type { Metadata } from "next";
import { projects, projectCategories } from "@/data/projects";

export const metadata: Metadata = {
  title: "Portfolio | Marketplace Aid",
  description:
    "Real projects. Real results. Explore our work across websites, apps, e-commerce, Amazon, Google Ads, and brand strategy.",
};

const testimonials = projects
  .filter((p) => p.testimonial)
  .slice(0, 2)
  .map((p) => ({
    quote: p.testimonial!.quote,
    name: p.testimonial!.author,
    role: p.testimonial!.role,
  }));

export default function PortfolioPage() {
  return (
    <div className="min-h-screen pt-24">
      {/* HERO */}
      <section className="section-padding !py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-accent-600/10 rounded-full blur-3xl" />
        </div>
        <div className="relative container-custom mx-auto text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4">
            — Portfolio
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-[1.05] text-balance mb-6">
            Real Projects.{" "}
            <em className="text-accent-400 font-light">Real Results.</em>
          </h1>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Explore our work across web, apps, e-commerce, Amazon, Google Ads, and brand strategy.
            Every project backed by measurable outcomes.
          </p>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="border-y border-white/[0.06] bg-dark-900/50">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: "200+", label: "Projects Delivered", icon: TrendingUp },
              { value: "50+", label: "Active Clients", icon: Users },
              { value: "$50M+", label: "Ad Spend Managed", icon: ShoppingCart },
              { value: "4.9/5", label: "Client Rating", icon: Star },
            ].map((s) => (
              <div key={s.label} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent-600/20 border border-accent-600/30 flex items-center justify-center flex-shrink-0">
                  <s.icon className="w-5 h-5 text-accent-400" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">{s.value}</div>
                  <div className="text-xs text-gray-500">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORY FILTER (visual only for now) */}
      <section className="pt-16 pb-8">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {projectCategories.map((cat, i) => (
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

      {/* PROJECTS GRID */}
      <section className="pb-20">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((p) => (
              <div
                key={p.title}
                className="card-dark overflow-hidden group hover:border-accent-400/30 transition-all"
              >
                {/* Visual */}
                <div
                  className={`relative aspect-[4/3] bg-gradient-to-br ${p.gradient} overflow-hidden`}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15),transparent_70%)]" />
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-sm text-xs font-semibold text-white border border-white/20">
                      {p.tag}
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="text-white/80 text-xs uppercase tracking-wider mb-2">
                      {p.industry}
                    </div>
                    <div className="text-white text-2xl sm:text-3xl font-bold leading-tight">
                      {p.title}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-sm text-gray-400 leading-relaxed mb-5 min-h-[60px]">
                    {p.description}
                  </p>

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-2 mb-5 pb-5 border-b border-white/[0.06]">
                    {p.metrics.map((m) => (
                      <div key={m.label} className="text-center">
                        <div className="text-base font-bold text-accent-400">{m.value}</div>
                        <div className="text-[10px] text-gray-500 uppercase tracking-wider mt-1">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Services */}
                  <div className="flex flex-wrap gap-1.5">
                    {p.services.map((s) => (
                      <span
                        key={s}
                        className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-full bg-white/5 text-gray-400 border border-white/10"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS STRIP */}
      <section className="section-padding border-t border-white/[0.06]">
        <div className="container-custom mx-auto">
          <div className="grid md:grid-cols-2 gap-5">
            {testimonials.map((t) => (
              <div key={t.name} className="card-dark p-10">
                <div className="flex gap-1 mb-5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-accent-400 text-accent-400" />
                  ))}
                </div>
                <p className="text-lg text-gray-300 leading-relaxed mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div>
                  <div className="font-semibold text-white">{t.name}</div>
                  <div className="text-sm text-gray-500">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-custom mx-auto">
          <div className="card-dark p-10 lg:p-16 text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Your Project <em className="text-accent-400 font-light">Belongs Here.</em>
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
              Ready to be the next success story? Let&apos;s talk about what we can build
              together.
            </p>
            <Link href="/contact" className="btn-primary group inline-flex">
              Start Your Project
              <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
