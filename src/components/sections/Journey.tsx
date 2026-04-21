"use client";

import { AlertTriangle, Wrench, Sparkles, Gift, TrendingUp, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const journey = [
  {
    icon: AlertTriangle,
    step: "01",
    title: "Problem People Face",
    description:
      "Scattered marketing. Outdated websites. Low-ROI ads. Agencies that disappear after launch. Juggling 5 different vendors for one goal.",
  },
  {
    icon: Wrench,
    step: "02",
    title: "What We Do",
    description:
      "We bring design, development, Amazon, Google Ads, and lead management under one roof — a true one-stop digital partner.",
  },
  {
    icon: Sparkles,
    step: "03",
    title: "Why It's Better",
    description:
      "Faster turnaround, unified strategy, and zero communication gaps. Every service works together for compounding results.",
  },
  {
    icon: Gift,
    step: "04",
    title: "What You Get",
    description:
      "A conversion-focused website, optimized Amazon listings, high-ROAS ad campaigns, and a system that captures and nurtures every lead.",
  },
  {
    icon: TrendingUp,
    step: "05",
    title: "The Result",
    description:
      "A digital presence that drives real revenue — and a brand that feels confident, credible, and unstoppable online.",
  },
];

export default function Journey() {
  return (
    <section className="section-padding relative">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-accent-400/5 rounded-full blur-3xl" />
      </div>

      <div className="relative container-custom mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4">
            — The Marketplace Aid Difference
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-[1.05] text-balance max-w-5xl mx-auto">
            Why <em className="text-accent-400 font-light">Marketplace Aid?</em>
          </h2>
        </motion.div>

        {/* Journey Flow */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 relative">
          {journey.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative"
            >
              {/* Arrow connector for desktop */}
              {i < journey.length - 1 && (
                <div className="hidden lg:flex absolute -right-3 top-20 w-6 h-6 z-10 items-center justify-center">
                  <ArrowRight className="w-5 h-5 text-accent-400/60" />
                </div>
              )}

              <div className="h-full card-dark p-6 group hover:border-accent-400/30 transition-all duration-300">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-accent-400/10 border border-accent-400/20 flex items-center justify-center group-hover:bg-accent-400 transition-colors duration-300">
                    <step.icon className="w-5 h-5 text-accent-400 group-hover:text-dark-900 transition-colors" />
                  </div>
                  <span className="text-xs font-bold text-gray-600 tracking-wider">{step.step}</span>
                </div>

                <h3 className="text-lg font-bold text-white mb-3 leading-tight">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
