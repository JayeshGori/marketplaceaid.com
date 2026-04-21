"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Intro() {
  return (
    <section className="section-padding relative">
      <div className="container-custom mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left - Label */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4"
          >
            <div className="sticky top-32">
              <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4">
                — Who We Are
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.1]">
                We Build Digital Growth With <em className="text-accent-400 font-light">Vision &amp; Velocity.</em>
              </h2>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-8 space-y-6"
          >
            <p className="text-lg sm:text-xl text-gray-300 leading-relaxed">
              <strong className="text-white">Marketplace Aid</strong> is a full-stack digital
              studio helping businesses move from offline to online — and from online to
              unstoppable. We blend smart design, modern development, and performance-driven
              marketing to turn ideas into revenue.
            </p>
            <p className="text-lg sm:text-xl text-gray-300 leading-relaxed">
              From slick websites and mobile apps to optimized Amazon listings, high-ROI Google
              Ads, and end-to-end lead management — we build the ecosystem your brand needs to
              scale. <span className="text-white">No silos. No handoffs. Just results.</span>
            </p>

            <div className="pt-6">
              <Link href="/services" className="btn-dark group">
                Explore Our Services
                <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
