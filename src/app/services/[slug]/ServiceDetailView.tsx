"use client";

import Link from "next/link";
import { ArrowUpRight, Check, ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { getServiceBySlug } from "@/data/services";
import FadeIn from "@/components/ui/FadeIn";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";
import AnimatedOrbs from "@/components/ui/AnimatedOrbs";
import TiltCard from "@/components/ui/TiltCard";

interface Props {
  slug: string;
  relatedSlugs: string[];
}

export default function ServiceDetailView({ slug, relatedSlugs }: Props) {
  const service = getServiceBySlug(slug)!;
  const relatedServices = relatedSlugs
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const Icon = service.icon;

  return (
    <div className="min-h-screen pt-24">
      {/* HERO */}
      <section className="section-padding !py-20 relative overflow-hidden">
        <AnimatedOrbs />

        <div className="relative container-custom mx-auto">
          {/* Breadcrumb */}
          <FadeIn duration={0.4}>
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
              <Link href="/" className="hover:text-white transition">
                Home
              </Link>
              <span>/</span>
              <Link href="/services" className="hover:text-white transition">
                Services
              </Link>
              <span>/</span>
              <span className="text-accent-400">{service.title}</span>
            </div>
          </FadeIn>

          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <Stagger>
                <StaggerItem>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-accent-400 mb-6">
                    <motion.span
                      animate={{ rotate: [0, 15, -15, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <Sparkles className="w-4 h-4" />
                    </motion.span>
                    {service.hero.tagline}
                  </div>
                </StaggerItem>
                <StaggerItem>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.05] text-balance mb-6">
                    {service.hero.headline}
                  </h1>
                </StaggerItem>
                <StaggerItem>
                  <p className="text-lg sm:text-xl text-gray-400 leading-relaxed mb-10 max-w-2xl">
                    {service.hero.subheadline}
                  </p>
                </StaggerItem>
                <StaggerItem>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }}>
                      <Link href="/contact" className="btn-primary group">
                        Get a Free Quote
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
                      <Link href="#features" className="btn-secondary">
                        Learn More
                      </Link>
                    </motion.div>
                  </div>
                </StaggerItem>
              </Stagger>
            </div>

            <div className="lg:col-span-5">
              <FadeIn delay={0.3} y={40}>
                <motion.div
                  whileHover={{ y: -6, rotateY: 3, rotateX: -3 }}
                  transition={{ duration: 0.3 }}
                  style={{ transformStyle: "preserve-3d", perspective: 1200 }}
                  className="relative"
                >
                  {/* Animated glow */}
                  <motion.div
                    animate={{
                      opacity: [0.4, 0.7, 0.4],
                      scale: [1, 1.05, 1],
                    }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute -inset-4 bg-gradient-to-br from-accent-600/30 to-primary-600/20 rounded-3xl blur-2xl"
                  />
                  <div className="relative card-dark p-10 lg:p-14">
                    <motion.div
                      whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      className="w-20 h-20 rounded-2xl bg-accent-600 flex items-center justify-center mb-6 shadow-lg shadow-accent-600/40"
                    >
                      <Icon className="w-10 h-10 text-white" />
                    </motion.div>
                    <div className="text-xs uppercase tracking-widest text-gray-500 mb-2">
                      Category
                    </div>
                    <div className="text-xl font-bold text-white mb-6">{service.category}</div>
                    <div className="text-xs uppercase tracking-widest text-gray-500 mb-2">
                      What You Get
                    </div>
                    <div className="text-sm text-gray-300 leading-relaxed">
                      {service.shortDescription}
                    </div>
                  </div>
                </motion.div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="section-padding border-t border-white/[0.06]">
        <div className="container-custom mx-auto">
          <div className="grid lg:grid-cols-12 gap-12">
            <FadeIn x={-30} className="lg:col-span-4">
              <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4">
                — Overview
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.1]">
                Why it <em className="text-accent-400 font-light">matters.</em>
              </h2>
            </FadeIn>
            <FadeIn x={30} delay={0.15} className="lg:col-span-8">
              <p className="text-lg text-gray-300 leading-relaxed">{service.overview}</p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="section-padding">
        <div className="container-custom mx-auto">
          <FadeIn className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4">
              — Key Benefits
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.05]">
              What You <em className="text-accent-400 font-light">Gain.</em>
            </h2>
          </FadeIn>
          <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {service.benefits.map((b, i) => (
              <StaggerItem key={b.title}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="card-dark p-8 hover:border-accent-400/30 transition-all relative overflow-hidden group"
                >
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute -top-20 -right-20 w-40 h-40 bg-accent-600/15 rounded-full blur-3xl"
                  />
                  <div className="relative flex items-start gap-4">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="w-10 h-10 rounded-xl bg-accent-600/20 border border-accent-600/30 flex items-center justify-center flex-shrink-0"
                    >
                      <span className="text-accent-400 font-bold text-sm">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </motion.div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">{b.title}</h3>
                      <p className="text-gray-400 leading-relaxed">{b.description}</p>
                    </div>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="section-padding border-t border-white/[0.06]">
        <div className="container-custom mx-auto">
          <div className="grid lg:grid-cols-12 gap-12">
            <FadeIn className="lg:col-span-5">
              <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4">
                — What&apos;s Included
              </p>
              <h2 className="text-4xl sm:text-5xl font-bold text-white leading-[1.05] mb-6">
                Everything You <em className="text-accent-400 font-light">Need.</em>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed">
                Every engagement includes the complete feature set — no surprise add-ons or
                upsells.
              </p>
            </FadeIn>
            <div className="lg:col-span-7">
              <Stagger staggerChildren={0.05} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.features.map((feature) => (
                  <StaggerItem key={feature} y={15}>
                    <motion.div
                      whileHover={{ x: 4 }}
                      className="flex items-center gap-3 p-4 rounded-xl bg-dark-800 border border-white/[0.06] hover:border-accent-400/30 transition-colors"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 500, damping: 15 }}
                        className="w-6 h-6 rounded-full bg-accent-600 flex items-center justify-center flex-shrink-0"
                      >
                        <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />
                      </motion.div>
                      <span className="text-sm text-gray-300">{feature}</span>
                    </motion.div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section-padding">
        <div className="container-custom mx-auto">
          <FadeIn className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4">
              — Our Process
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.05]">
              How We <em className="text-accent-400 font-light">Deliver.</em>
            </h2>
          </FadeIn>
          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {service.process.map((p, i) => (
              <StaggerItem key={p.title}>
                <div className="relative h-full">
                  {i < service.process.length - 1 && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                      className="hidden lg:flex absolute -right-3 top-14 w-6 h-6 z-10 items-center justify-center"
                    >
                      <ArrowRight className="w-5 h-5 text-accent-400/60" />
                    </motion.div>
                  )}
                  <motion.div
                    whileHover={{ y: -4, borderColor: "rgba(238, 101, 36, 0.35)" }}
                    className="card-dark p-6 h-full"
                  >
                    <div className="text-accent-400 text-sm font-bold tracking-wider mb-4">
                      STEP {p.step}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{p.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{p.description}</p>
                  </motion.div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* TECHNOLOGIES */}
      {service.technologies && service.technologies.length > 0 && (
        <section className="section-padding border-t border-white/[0.06]">
          <div className="container-custom mx-auto">
            <FadeIn className="text-center mb-12">
              <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4">
                — Our Stack
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.05]">
                Technologies We <em className="text-accent-400 font-light">Use.</em>
              </h2>
            </FadeIn>
            <Stagger staggerChildren={0.04} className="flex flex-wrap justify-center gap-3">
              {service.technologies.map((tech) => (
                <StaggerItem key={tech} y={10}>
                  <motion.span
                    whileHover={{ scale: 1.08, y: -2 }}
                    className="inline-block px-5 py-2.5 rounded-full bg-dark-800 border border-white/10 text-gray-300 text-sm font-medium hover:border-accent-400/40 hover:text-white transition-colors cursor-default"
                  >
                    {tech}
                  </motion.span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      {/* PRICING */}
      {service.pricing && service.pricing.length > 0 && (
        <section className="section-padding">
          <div className="container-custom mx-auto">
            <FadeIn className="text-center mb-16">
              <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4">
                — Pricing
              </p>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.05]">
                Transparent <em className="text-accent-400 font-light">Pricing.</em>
              </h2>
            </FadeIn>
            <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {service.pricing.map((p, i) => (
                <StaggerItem key={p.tier}>
                  <motion.div
                    whileHover={{ y: -8, scale: i === 1 ? 1.03 : 1.02 }}
                    transition={{ duration: 0.3 }}
                    style={{ perspective: 1000 }}
                  >
                    <TiltCard maxTilt={5}>
                      <div
                        className={`card-dark p-8 relative ${
                          i === 1 ? "border-accent-400/40 shadow-2xl shadow-accent-600/10" : ""
                        }`}
                      >
                        {i === 1 && (
                          <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 500, delay: 0.3 }}
                            className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider whitespace-nowrap"
                          >
                            Most Popular
                          </motion.span>
                        )}
                        <div className="text-sm uppercase tracking-widest text-gray-500 mb-2">
                          {p.tier}
                        </div>
                        <div className="text-4xl font-bold text-white mb-2">{p.price}</div>
                        <div className="text-sm text-gray-400 mb-6">{p.note}</div>
                        <ul className="space-y-3 mb-8">
                          {p.includes.map((inc, idx) => (
                            <motion.li
                              key={inc}
                              initial={{ opacity: 0, x: -10 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ delay: 0.1 + idx * 0.05 }}
                              className="flex items-start gap-2 text-sm text-gray-300"
                            >
                              <Check className="w-4 h-4 text-accent-400 flex-shrink-0 mt-0.5" />
                              <span>{inc}</span>
                            </motion.li>
                          ))}
                        </ul>
                        <Link
                          href="/contact"
                          className={`block text-center py-3 rounded-full font-semibold transition-all hover:-translate-y-0.5 ${
                            i === 1
                              ? "bg-accent-600 text-white hover:bg-accent-700"
                              : "border border-white/20 text-white hover:bg-white/5"
                          }`}
                        >
                          Get Started
                        </Link>
                      </div>
                    </TiltCard>
                  </motion.div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      {/* FAQs */}
      <section className="section-padding border-t border-white/[0.06]">
        <div className="container-custom mx-auto max-w-4xl">
          <FadeIn className="text-center mb-12">
            <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4">— FAQs</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.05]">
              Questions, <em className="text-accent-400 font-light">Answered.</em>
            </h2>
          </FadeIn>
          <Stagger className="space-y-4">
            {service.faqs.map((faq) => (
              <StaggerItem key={faq.q} y={20}>
                <details className="group card-dark overflow-hidden open:border-accent-400/30 transition-colors">
                  <summary className="p-6 cursor-pointer flex items-center justify-between gap-4 list-none">
                    <span className="text-lg font-semibold text-white group-hover:text-accent-400 transition-colors">
                      {faq.q}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-open:bg-accent-600 group-open:rotate-45 transition-all duration-300 text-white">
                      +
                    </span>
                  </summary>
                  <div className="px-6 pb-6 text-gray-400 leading-relaxed">{faq.a}</div>
                </details>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* RELATED SERVICES */}
      {relatedServices.length > 0 && (
        <section className="section-padding">
          <div className="container-custom mx-auto">
            <FadeIn className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-3">
                  — Explore More
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white">
                  Related <em className="text-accent-400 font-light">Services</em>
                </h2>
              </div>
              <Link
                href="/services"
                className="text-accent-400 hover:underline text-sm font-semibold"
              >
                View All Services →
              </Link>
            </FadeIn>
            <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedServices.map((s) => {
                const RIcon = s.icon;
                return (
                  <StaggerItem key={s.slug}>
                    <motion.div whileHover={{ y: -4 }}>
                      <Link
                        href={`/services/${s.slug}`}
                        className="card-dark p-6 group hover:border-accent-400/30 transition-all block"
                      >
                        <motion.div
                          whileHover={{ rotate: [0, -8, 8, 0] }}
                          transition={{ duration: 0.5 }}
                          className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:bg-accent-600 group-hover:border-accent-600 transition-colors"
                        >
                          <RIcon className="w-5 h-5 text-accent-400 group-hover:text-white transition-colors" />
                        </motion.div>
                        <h3 className="text-lg font-bold text-white mb-2">{s.title}</h3>
                        <p className="text-sm text-gray-400 leading-relaxed mb-4">
                          {s.shortDescription}
                        </p>
                        <span className="text-accent-400 text-sm font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                          Learn more <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </Link>
                    </motion.div>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section-padding">
        <div className="container-custom mx-auto">
          <FadeIn>
            <motion.div
              whileHover={{ scale: 1.01 }}
              className="card-dark p-10 lg:p-16 text-center bg-gradient-to-br from-dark-800 to-dark-900 border-accent-600/30 relative overflow-hidden"
            >
              <motion.div
                animate={{
                  x: [0, 60, 0],
                  y: [0, -30, 0],
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-40 -right-40 w-80 h-80 bg-accent-600/15 rounded-full blur-3xl"
              />
              <motion.div
                animate={{
                  x: [0, -40, 0],
                  y: [0, 40, 0],
                }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary-600/10 rounded-full blur-3xl"
              />
              <div className="relative">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                  Ready to <em className="text-accent-400 font-light">Get Started?</em>
                </h2>
                <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
                  Book a free consultation and we&apos;ll show you exactly how we can help your
                  business grow.
                </p>
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }} className="inline-block">
                  <Link href="/contact" className="btn-primary group">
                    Book Free Consultation
                    <motion.span
                      animate={{ x: [0, 4, 0], y: [0, -4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                      className="inline-flex"
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </motion.span>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
