"use client";

import { Star } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Nissanol Team",
    role: "Sales & Distribution Leadership",
    project: "Nissanol · Web + Mobile App",
    content:
      "Marketplace Aid rebuilt our entire digital presence — website, dealer app, and product catalog — in under 4 months. Dealer ordering went from phone calls and WhatsApp to a clean mobile workflow. Order volume nearly tripled.",
    rating: 5,
    color: "from-orange-400 to-red-500",
  },
  {
    name: "Procurement & Sales Lead",
    role: "Apex Metalworks",
    project: "B2B Manufacturing · SEO-First Site",
    content:
      "We went from invisible online to ranking on page 1 for our most important keywords. The RFQ flow they built now delivers better-qualified leads than our trade show booth — at a fraction of the cost.",
    rating: 5,
    color: "from-stone-400 to-gray-500",
  },
  {
    name: "Founder",
    role: "Saffron Bliss",
    project: "D2C Gourmet · Shopify + Amazon + Meta",
    content:
      "In six months they built us a storefront, launched Amazon, and ran ads that 4x'd our online revenue. They feel like our in-house growth team — just faster and sharper.",
    rating: 5,
    color: "from-amber-400 to-orange-500",
  },
  {
    name: "Head of Growth",
    role: "LeadFlow CRM",
    project: "B2B SaaS · Perf Max + CRM",
    content:
      "The Performance Max setup alone paid for itself in 3 weeks. And the CRM workflow they built means our reps spend time closing, not chasing. We hit $100K MRR six months ahead of plan.",
    rating: 5,
    color: "from-blue-400 to-cyan-500",
  },
  {
    name: "Clinic Director",
    role: "Urban Wellness",
    project: "Healthcare · Local SEO + Ads",
    content:
      "We booked more appointments in our first month working with them than the previous three months combined. The content strategy turned our Instagram into a genuine lead source.",
    rating: 5,
    color: "from-emerald-400 to-teal-500",
  },
  {
    name: "Marketing Head",
    role: "BoldBite Foods",
    project: "FMCG · Amazon + Google Shopping",
    content:
      "Their team turned our Amazon listings into a lead engine. We expanded into 8 new states in a year and Amazon is now our #1 channel by revenue.",
    rating: 5,
    color: "from-rose-400 to-pink-500",
  },
];

export default function Testimonials() {
  return (
    <section className="section-padding relative">
      <div className="container-custom mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4">
            — Client Stories
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-[1.05] text-balance max-w-4xl mx-auto">
            Voices Behind <em className="text-accent-400 font-light">the Builds.</em>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="card-dark p-8 hover:border-accent-400/30 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-1">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-accent-400 text-accent-400" />
                  ))}
                </div>
                <span className="text-[10px] uppercase tracking-wider text-accent-400 font-semibold">
                  {t.project}
                </span>
              </div>

              <p className="text-base text-gray-300 leading-relaxed mb-6 min-h-[140px]">
                &ldquo;{t.content}&rdquo;
              </p>

              <div className="flex items-center gap-3 pt-5 border-t border-white/[0.06]">
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-dark-900 font-bold`}
                >
                  {t.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
