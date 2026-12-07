import Link from "next/link";
import { ArrowUpRight, TrendingUp, Users, ShoppingCart, Star } from "lucide-react";
import type { Metadata } from "next";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: "Portfolio | Marketplace Aid",
  description:
    "Case studies of websites, mobile apps and B2B platforms built by Marketplace Aid for manufacturers and traders across India.",
};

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
            Case studies of the websites, mobile apps and B2B platforms we&apos;ve designed, built and
            launched for our clients.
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

      {/* CASE STUDIES */}
      <section className="section-padding">
        <div className="container-custom mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((p, i) => (
              <div key={p.slug} className={i === 0 ? "md:col-span-2" : ""}>
                <ProjectCard project={p} large={i === 0} priority={i < 2} />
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
