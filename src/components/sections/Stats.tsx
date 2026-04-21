"use client";

import { motion } from "framer-motion";
import CountUp from "@/components/ui/CountUp";

const stats = [
  { end: 200, suffix: "+", label: "Projects Delivered", sub: "Across 15+ industries" },
  { end: 95, suffix: "%", label: "Client Retention", sub: "Long-term partnerships" },
  { end: 10, suffix: "x", label: "Average ROI", sub: "On ad campaigns we manage" },
  { end: 24, suffix: "/7", label: "Dedicated Support", sub: "We're always on-call" },
];

export default function Stats() {
  return (
    <section className="section-padding relative border-t border-white/[0.06] overflow-hidden">
      {/* Animated background */}
      <motion.div
        animate={{
          background: [
            "radial-gradient(circle at 20% 50%, rgba(238, 101, 36, 0.08), transparent 50%)",
            "radial-gradient(circle at 80% 50%, rgba(238, 101, 36, 0.08), transparent 50%)",
            "radial-gradient(circle at 20% 50%, rgba(238, 101, 36, 0.08), transparent 50%)",
          ],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0"
      />

      <div className="relative container-custom mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4">
            — Progress That Speaks for Itself
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-[1.05] text-balance max-w-4xl mx-auto">
            Big Moments, <em className="text-accent-400 font-light">Larger Impact.</em>
          </h2>
          <p className="text-gray-400 text-lg mt-6 max-w-2xl mx-auto">
            As a results-first digital partner, every milestone reflects our commitment to
            building powerful brands and lasting growth.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.06] rounded-3xl overflow-hidden">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-dark-900 p-8 lg:p-10 group hover:bg-dark-800 transition-colors duration-300 relative overflow-hidden cursor-default"
            >
              {/* Hover glow */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="absolute -top-20 -right-20 w-40 h-40 bg-accent-600/20 rounded-full blur-3xl"
              />

              <div className="relative">
                <div className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-4 group-hover:text-accent-400 transition-colors duration-300">
                  <CountUp end={stat.end} suffix={stat.suffix} duration={2} />
                </div>
                <div className="text-base sm:text-lg font-semibold text-white mb-2">
                  {stat.label}
                </div>
                <div className="text-sm text-gray-500">{stat.sub}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
