"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export default function BigCTA() {
  return (
    <section className="section-padding relative">
      <div className="container-custom mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[2.5rem] p-10 sm:p-16 lg:p-24"
        >
          {/* Animated gradient background */}
          <motion.div
            animate={{
              background: [
                "linear-gradient(135deg, #2563eb 0%, #3b82f6 50%, #ee6524 100%)",
                "linear-gradient(135deg, #ee6524 0%, #ef6e2c 50%, #2563eb 100%)",
                "linear-gradient(135deg, #2563eb 0%, #3b82f6 50%, #ee6524 100%)",
              ],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0"
          />

          {/* Decorative pattern */}
          <div className="absolute inset-0 opacity-20">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, rgba(0,0,0,0.4) 1px, transparent 0)",
                backgroundSize: "32px 32px",
              }}
            />
          </div>

          {/* Floating orbs */}
          <motion.div
            animate={{
              x: [0, 60, 0],
              y: [0, -30, 0],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-white/10 blur-3xl"
          />
          <motion.div
            animate={{
              x: [0, -40, 0],
              y: [0, 40, 0],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-white/10 blur-3xl"
          />

          <div className="relative text-center max-w-4xl mx-auto">
            <p className="text-sm uppercase tracking-[0.2em] text-white/80 mb-6">
              — Ready to grow?
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-[1.05] mb-8 text-balance">
              Let&apos;s Make Your Business{" "}
              <em className="font-light">Impossible to Ignore.</em>
            </h2>
            <p className="text-lg sm:text-xl text-white/90 mb-10 max-w-2xl mx-auto">
              Book a free strategy call. We&apos;ll audit your digital presence, identify growth
              gaps, and show you exactly how to scale.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-dark-900 font-semibold rounded-full hover:bg-gray-100 transition-all duration-300 shadow-xl shadow-black/20 hover:-translate-y-0.5"
              >
                Book Free Consultation
                <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <a
                href="mailto:hello@marketplaceaid.com"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-white font-semibold rounded-full border-2 border-white/30 hover:border-white/60 hover:bg-white/10 transition-all duration-300"
              >
                hello@marketplaceaid.com
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
