"use client";

import Link from "next/link";
import {
  Globe,
  Smartphone,
  ShoppingCart,
  Package,
  Search,
  Share2,
  Users,
  Palette,
  ArrowUpRight,
} from "lucide-react";
import { motion } from "framer-motion";
import TiltCard from "@/components/ui/TiltCard";

const services = [
  {
    icon: Globe,
    title: "Website Design & Development",
    description:
      "Custom, responsive, conversion-focused websites built with modern stacks. Fast-loading, SEO-ready, and designed to perform.",
    features: ["Custom UI/UX", "SEO Optimized", "Mobile-First"],
    href: "/services/website-development",
    size: "large",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Native Android & iOS apps with smooth performance and scalable architecture.",
    features: ["iOS & Android"],
    href: "/services/app-development",
    size: "small",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Development",
    description: "Full-featured online stores with payment integration and inventory management.",
    features: ["Payment", "Inventory"],
    href: "/services/ecommerce-development",
    size: "small",
  },
  {
    icon: Package,
    title: "Amazon Listing & A+ Content",
    description:
      "Premium Amazon product pages with A+ content, keyword optimization, and brand storefronts that rank higher and convert better.",
    features: ["A+ Pages", "SEO Keywords", "Brand Store"],
    href: "/services/amazon-listing",
    size: "large",
  },
  {
    icon: Search,
    title: "Google Ads (Search, Shopping, Video)",
    description:
      "Performance-driven Google Ads campaigns across Search, Shopping, Video, and Performance Max — optimized for maximum ROAS.",
    features: ["Search Ads", "Shopping", "Video Ads", "Perf Max"],
    href: "/services/google-search-ads",
    size: "large",
  },
  {
    icon: Share2,
    title: "Social Media Marketing",
    description: "Paid social ads and organic content across Facebook, Instagram, LinkedIn, and more.",
    features: ["Paid Ads", "Content"],
    href: "/services/social-media-ads",
    size: "small",
  },
  {
    icon: Users,
    title: "Lead Management",
    description: "Capture, nurture & convert leads with CRM setup and automation workflows.",
    features: ["CRM", "Automation"],
    href: "/services/lead-management",
    size: "small",
  },
  {
    icon: Palette,
    title: "Brand Strategy & Identity",
    description:
      "Comprehensive brand development — from logo design to complete visual identity across every touchpoint.",
    features: ["Logo", "Guidelines", "Visual ID"],
    href: "/services/brand-strategy",
    size: "large",
  },
];

export default function Services() {
  return (
    <section id="services" className="section-padding relative">
      <div className="container-custom mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4">
            — Not Just Another Web Agency
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-[1.05] text-balance max-w-4xl mx-auto">
            What We <em className="text-accent-400 font-light">Do Best.</em>
          </h2>
        </motion.div>

        {/* Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-auto">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              style={{ perspective: 1000 }}
              className={service.size === "large" ? "lg:col-span-2 md:col-span-2" : ""}
            >
              <TiltCard className="h-full">
                <Link
                  href={service.href}
                  className="group block h-full p-8 lg:p-10 card-dark hover:border-accent-400/30 transition-all duration-300 relative overflow-hidden"
                >
                  {/* Animated glow */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute -top-20 -right-20 w-60 h-60 bg-accent-600/20 rounded-full blur-3xl transition-opacity"
                  />

                  {/* Moving gradient border */}
                  <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div
                      className="absolute inset-0 rounded-3xl"
                      style={{
                        background:
                          "linear-gradient(135deg, transparent, rgba(238, 101, 36, 0.15), transparent)",
                      }}
                    />
                  </div>

                  <div className="relative flex items-start justify-between mb-6">
                    <motion.div
                      whileHover={{ rotate: [0, -10, 10, -5, 5, 0], scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-accent-600 group-hover:border-accent-600 transition-colors duration-300"
                    >
                      <service.icon className="w-6 h-6 text-accent-400 group-hover:text-white transition-colors duration-300" />
                    </motion.div>
                    <motion.div
                      whileHover={{ scale: 1.15, rotate: 45 }}
                      className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-all"
                    >
                      <ArrowUpRight className="w-5 h-5 text-white group-hover:text-dark-900 transition-colors" />
                    </motion.div>
                  </div>

                  <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4 leading-tight group-hover:translate-x-1 transition-transform duration-300">
                    {service.title}
                  </h3>

                  <p className="text-base text-gray-400 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {service.features.map((feature, fi) => (
                      <motion.span
                        key={feature}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05 + fi * 0.05 + 0.2 }}
                        className="text-xs px-3 py-1.5 rounded-full bg-white/5 text-gray-300 border border-white/10 group-hover:border-accent-400/30 group-hover:text-white transition-all"
                      >
                        {feature}
                      </motion.span>
                    ))}
                  </div>
                </Link>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
