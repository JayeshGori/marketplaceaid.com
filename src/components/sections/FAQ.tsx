"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "What services does Marketplace Aid offer?",
    answer:
      "We offer end-to-end digital services including website development, mobile app development (Android & iOS), e-commerce development, Amazon product listing with A+ content, Google Ads (Search, Shopping, Video, Performance Max), social media marketing, brand strategy, and lead management.",
  },
  {
    question: "How long does it take to build a website?",
    answer:
      "A standard business website takes 3-4 weeks, while complex e-commerce or custom web applications take 6-10 weeks. We share a detailed timeline after the discovery call based on your specific needs.",
  },
  {
    question: "Do you handle Amazon listings and Google Ads together?",
    answer:
      "Absolutely. That's our biggest strength. We manage Amazon listings, A+ content, Google Ads, and social media campaigns in sync — ensuring consistent brand messaging and maximum ROI across all channels.",
  },
  {
    question: "What's the typical ROI on Google Ads campaigns?",
    answer:
      "Our clients see an average ROAS of 5x-10x on well-optimized campaigns. Results depend on industry, budget, and product-market fit. We offer a free audit before starting to set realistic expectations.",
  },
  {
    question: "Do you provide ongoing support after launch?",
    answer:
      "Yes. We offer flexible maintenance and retainer packages covering updates, bug fixes, performance optimization, ad management, and content updates. You're never left alone post-launch.",
  },
  {
    question: "How do you handle lead management?",
    answer:
      "We set up CRM systems, automated email/WhatsApp workflows, and lead scoring to ensure every lead is captured, nurtured, and followed up. Works seamlessly with your website and ad campaigns.",
  },
  {
    question: "What's your pricing structure?",
    answer:
      "We offer custom pricing based on project scope. Websites start at $1,500, apps at $5,000, monthly ad management retainers start at $500. Book a free consultation for a detailed proposal.",
  },
  {
    question: "Can you work with businesses outside India?",
    answer:
      "Yes! We work with clients globally — across US, UK, UAE, and Asia. Our team operates across time zones with clear communication channels and regular video check-ins.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section-padding relative">
      <div className="container-custom mx-auto">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left - Header */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="lg:sticky lg:top-32">
              <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4">
                — Got Questions?
              </p>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.05] text-balance mb-6">
                Frequently Asked <em className="text-accent-400 font-light">Questions.</em>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed">
                Still have questions? We&apos;re just one message away. Drop us a line at{" "}
                <a
                  href="mailto:hello@marketplaceaid.com"
                  className="text-accent-400 hover:underline"
                >
                  hello@marketplaceaid.com
                </a>
              </p>
            </div>
          </motion.div>

          {/* Right - FAQ List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7 space-y-3"
          >
            {faqs.map((faq, i) => {
              const isOpen = openIndex === i;
              return (
                <div
                  key={faq.question}
                  className={`card-dark overflow-hidden transition-all duration-300 ${
                    isOpen ? "border-accent-400/30" : ""
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="w-full flex items-start justify-between gap-4 p-6 text-left group"
                  >
                    <span
                      className={`text-base sm:text-lg font-semibold transition-colors ${
                        isOpen ? "text-accent-400" : "text-white group-hover:text-accent-400"
                      }`}
                    >
                      {faq.question}
                    </span>
                    <div
                      className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isOpen
                          ? "bg-accent-400 text-dark-900 rotate-45"
                          : "bg-white/5 text-white group-hover:bg-white/10"
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 text-gray-400 leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
