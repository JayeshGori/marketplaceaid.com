import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services, serviceCategories, getServicesByCategory } from "@/data/services";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | Marketplace Aid",
  description:
    "Explore our complete suite of digital services — from website development and app development to Amazon listings, Google Ads, and lead management.",
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen pt-24">
      {/* HERO */}
      <section className="section-padding !py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-accent-600/10 rounded-full blur-3xl" />
        </div>
        <div className="relative container-custom mx-auto text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4">
            — Our Services
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-[1.05] text-balance mb-6">
            Everything You Need to{" "}
            <em className="text-accent-400 font-light">Grow Digitally.</em>
          </h1>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            From website development to lead management — {services.length} specialized services
            delivered by one dedicated team. Explore what we do best.
          </p>
        </div>
      </section>

      {/* SERVICES BY CATEGORY */}
      {serviceCategories.map((category, catIdx) => {
        const categoryServices = getServicesByCategory(category);
        return (
          <section
            key={category}
            className={`section-padding ${catIdx === 0 ? "" : "border-t border-white/[0.06]"}`}
          >
            <div className="container-custom mx-auto">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-12">
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-2">
                    Category {String(catIdx + 1).padStart(2, "0")}
                  </div>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.05]">
                    <em className="text-accent-400 font-light">{category}</em>
                  </h2>
                </div>
                <p className="text-gray-400 max-w-md">
                  {categoryServices.length} services in this category
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {categoryServices.map((service) => {
                  const Icon = service.icon;
                  return (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="card-dark p-6 group hover:border-accent-400/30 transition-all relative overflow-hidden"
                    >
                      <div className="absolute -top-16 -right-16 w-32 h-32 bg-accent-600/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />

                      <div className="relative">
                        <div className="flex items-center justify-between mb-5">
                          <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-accent-600 group-hover:border-accent-600 transition-all">
                            <Icon className="w-5 h-5 text-accent-400 group-hover:text-white transition-colors" />
                          </div>
                          <ArrowUpRight className="w-5 h-5 text-gray-600 group-hover:text-accent-400 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                        </div>

                        <h3 className="text-lg font-bold text-white mb-2 leading-tight">
                          {service.title}
                        </h3>
                        <p className="text-sm text-gray-400 leading-relaxed line-clamp-3">
                          {service.shortDescription}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}

      {/* CTA */}
      <section className="section-padding">
        <div className="container-custom mx-auto">
          <div className="card-dark p-10 lg:p-16 text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Not Sure Which <em className="text-accent-400 font-light">Service Fits?</em>
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
              Book a free 30-minute strategy call. We&apos;ll audit your business and recommend
              the exact services you need — no hard sell.
            </p>
            <Link href="/contact" className="btn-primary group inline-flex">
              Book Free Strategy Call
              <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
