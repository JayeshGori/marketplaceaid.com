"use client";

import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const word = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden pt-32 pb-20"
    >
      {/* Animated Background Orbs */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            x: [0, 60, 0],
            y: [0, -40, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent-600/15 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-primary-600/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, 40, 0],
            y: [0, -60, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 left-1/2 w-[600px] h-[400px] bg-accent-500/10 rounded-full blur-3xl"
        />

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />

        {/* Floating particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-accent-400/40"
            style={{
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 3) * 20}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.4, 1, 0.4],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3,
            }}
          />
        ))}
      </div>

      <motion.div
        style={{ y, opacity }}
        className="relative container-custom mx-auto px-4 sm:px-6 lg:px-8 w-full"
      >
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-6xl mx-auto text-center"
        >
          {/* Animated Badge with pulse */}
          <motion.div variants={word} className="inline-block mb-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-accent-400"
            >
              <span className="relative flex h-2 w-2">
                <motion.span
                  animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inline-flex h-full w-full rounded-full bg-accent-400"
                />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-400" />
              </span>
              <Sparkles className="w-4 h-4" />
              Your End-to-End Digital Growth Partner
            </motion.div>
          </motion.div>

          {/* Main Headline with word stagger */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold leading-[0.95] mb-8 text-balance">
            <motion.span variants={word} className="inline-block text-white">
              Digitalize
            </motion.span>
            <br />
            <motion.span variants={word} className="inline-block text-white">
              Your Business
            </motion.span>
            <br />
            <motion.span
              variants={word}
              className="inline-block italic font-light text-accent-400 relative"
            >
              the right way.
              <motion.svg
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, delay: 1.8, ease: "easeOut" }}
                className="absolute -bottom-4 left-0 w-full"
                viewBox="0 0 300 10"
                fill="none"
              >
                <motion.path
                  d="M 5 5 Q 150 0 295 5"
                  stroke="#ee6524"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5, delay: 1.8, ease: "easeOut" }}
                />
              </motion.svg>
            </motion.span>
          </h1>

          {/* Sub-headline */}
          <motion.p
            variants={word}
            className="text-lg sm:text-xl text-gray-400 leading-relaxed mb-10 max-w-2xl mx-auto"
          >
            From stunning websites and apps to Amazon listings, Google Ads, and lead management —
            we build the entire digital ecosystem your business needs to grow.
          </motion.p>

          {/* CTAs with hover effects */}
          <motion.div
            variants={word}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }}>
              <Link href="/contact" className="btn-primary group">
                Start Your Project
                <motion.span
                  animate={{ x: [0, 4, 0], y: [0, -4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  className="inline-flex"
                >
                  <ArrowUpRight className="w-5 h-5" />
                </motion.span>
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }}>
              <Link href="#services" className="btn-secondary">
                Explore Services
              </Link>
            </motion.div>
          </motion.div>

          {/* Hero Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="mt-20 flex flex-col items-center gap-4"
          >
            <p className="text-xs uppercase tracking-widest text-gray-500">
              Trusted by 200+ brands worldwide
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm text-gray-600">
              {["⚡ Fast Delivery", "🎯 ROI-Focused", "💬 Dedicated Support", "🚀 Proven Results"].map(
                (item, i) => (
                  <motion.span
                    key={item}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.7 + i * 0.1 }}
                    whileHover={{ y: -2, color: "#fb923c" }}
                    className="cursor-default"
                  >
                    {item}
                  </motion.span>
                )
              )}
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2"
          >
            <motion.div
              animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="w-1 h-2 rounded-full bg-accent-400"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
