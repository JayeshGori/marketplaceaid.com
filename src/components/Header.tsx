"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe,
  Smartphone,
  ShoppingCart,
  Package,
  BarChart3,
  Share2,
  Users,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Code,
  Palette,
  Search,
  Video,
  ShoppingBag,
  TrendingUp,
  MessageSquare,
  Image,
  Target,
  Megaphone,
  Mail,
} from "lucide-react";
import Logo from "./Logo";

const servicesMenu = [
  {
    category: "Development",
    items: [
      {
        icon: Globe,
        title: "Website Development",
        description: "Custom, responsive websites that convert visitors into customers",
        href: "/services/website-development",
      },
      {
        icon: Smartphone,
        title: "App Development",
        description: "Native Android & iOS apps built for performance",
        href: "/services/app-development",
      },
      {
        icon: ShoppingCart,
        title: "E-Commerce Development",
        description: "Full-featured online stores with payment integration",
        href: "/services/ecommerce-development",
      },
      {
        icon: Code,
        title: "Custom Software",
        description: "Tailored software solutions for unique business needs",
        href: "/services/custom-software",
      },
    ],
  },
  {
    category: "Marketplace",
    items: [
      {
        icon: Package,
        title: "Amazon Product Listing",
        description: "Optimized listings that rank and convert on Amazon",
        href: "/services/amazon-listing",
      },
      {
        icon: Palette,
        title: "Amazon A+ Content",
        description: "Premium A+ pages that boost your brand story",
        href: "/services/amazon-aplus",
      },
      {
        icon: ShoppingBag,
        title: "Marketplace Management",
        description: "End-to-end management of your marketplace presence",
        href: "/services/marketplace-management",
      },
      {
        icon: TrendingUp,
        title: "Product SEO",
        description: "Rank higher with strategic product optimization",
        href: "/services/product-seo",
      },
    ],
  },
  {
    category: "Advertising",
    items: [
      {
        icon: Search,
        title: "Google Search Ads",
        description: "Capture high-intent searchers with precision targeting",
        href: "/services/google-search-ads",
      },
      {
        icon: ShoppingBag,
        title: "Google Shopping Ads",
        description: "Showcase products directly in Google search results",
        href: "/services/google-shopping-ads",
      },
      {
        icon: Video,
        title: "Google Video Ads",
        description: "Engage audiences with compelling YouTube campaigns",
        href: "/services/google-video-ads",
      },
      {
        icon: BarChart3,
        title: "Performance Max",
        description: "AI-powered campaigns across all Google channels",
        href: "/services/performance-max",
      },
    ],
  },
  {
    category: "Social & Growth",
    items: [
      {
        icon: Share2,
        title: "Social Media Ads",
        description: "Targeted ads on Facebook, Instagram, LinkedIn & more",
        href: "/services/social-media-ads",
      },
      {
        icon: Image,
        title: "Social Media Management",
        description: "Content creation, scheduling & community management",
        href: "/services/social-media-management",
      },
      {
        icon: Users,
        title: "Lead Management",
        description: "Capture, nurture & convert leads into customers",
        href: "/services/lead-management",
      },
      {
        icon: Megaphone,
        title: "Brand Strategy",
        description: "Build a powerful brand presence across all channels",
        href: "/services/brand-strategy",
      },
    ],
  },
];

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", hasMegaMenu: true },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServiceOpen, setMobileServiceOpen] = useState(false);
  const megaMenuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openMega = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setMegaMenuOpen(true);
  };

  const scheduleCloseMega = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => setMegaMenuOpen(false), 120);
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-dark-900/90 backdrop-blur-xl border-b border-white/10 shadow-2xl shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          animate={{ height: isScrolled ? 64 : 80 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-between"
        >
          {/* Logo */}
          <motion.div
            animate={{ scale: isScrolled ? 0.88 : 1 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "left center" }}
          >
            <Logo showTagline />
          </motion.div>


          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.hasMegaMenu ? (
                <div
                  key={link.label}
                  onMouseEnter={openMega}
                  onMouseLeave={scheduleCloseMega}
                  className="relative"
                >
                  <motion.button
                    ref={triggerRef}
                    onClick={() => (megaMenuOpen ? setMegaMenuOpen(false) : openMega())}
                    whileHover={{ y: -1, scale: 1.08 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className={`relative flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 group ${
                      megaMenuOpen
                        ? "text-primary-400"
                        : "text-gray-300 hover:text-primary-400"
                    }`}
                  >
                    {link.label}
                    <motion.span
                      animate={{ rotate: megaMenuOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="inline-flex"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </motion.span>
                    {/* Animated underline */}
                    <motion.span
                      className="absolute left-4 right-4 -bottom-0.5 h-[2px] bg-primary-500 rounded-full origin-left"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: megaMenuOpen ? 1 : 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </motion.button>
                </div>
              ) : (
                <motion.div
                  key={link.label}
                  whileHover={{ y: -1, scale: 1.08 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                >
                  <Link
                    href={link.href}
                    className="relative px-4 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-primary-400 transition-colors duration-200 group inline-block"
                  >
                    {link.label}
                    <span className="absolute left-4 right-4 -bottom-0.5 h-[2px] bg-primary-500 rounded-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" />
                  </Link>
                </motion.div>
              )
            )}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-3">
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link href="/contact" className="btn-primary text-sm !px-6 !py-2.5 group">
                Get Free Consultation
                <motion.span
                  animate={{ x: [0, 3, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  className="inline-flex"
                >
                  <ArrowRight className="w-4 h-4" />
                </motion.span>
              </Link>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            whileTap={{ scale: 0.9 }}
            className="lg:hidden p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={mobileMenuOpen ? "close" : "menu"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.div>
            </AnimatePresence>
          </motion.button>
        </motion.div>
      </div>

      {/* Mega Menu */}
      <AnimatePresence>
        {megaMenuOpen && (
          <motion.div
            ref={megaMenuRef}
            onMouseEnter={openMega}
            onMouseLeave={scheduleCloseMega}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block absolute top-full left-0 right-0"
          >
            <div className="bg-dark-800/95 backdrop-blur-xl border-b border-white/10 shadow-2xl relative overflow-hidden">
              {/* Decorative animated orb */}
              <motion.div
                animate={{ x: [0, 80, 0], y: [0, -20, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-0 right-1/4 w-96 h-96 bg-accent-600/8 rounded-full blur-3xl pointer-events-none"
              />

              <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 py-10 relative">
                <motion.div
                  initial="hidden"
                  animate="show"
                  variants={{
                    hidden: {},
                    show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
                  }}
                  className="grid grid-cols-4 gap-8"
                >
                  {servicesMenu.map((group) => (
                    <motion.div
                      key={group.category}
                      variants={{
                        hidden: { opacity: 0, y: 16 },
                        show: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                        },
                      }}
                    >
                      <h3 className="text-xs font-bold uppercase tracking-widest text-accent-400 mb-5">
                        {group.category}
                      </h3>
                      <div className="space-y-1">
                        {group.items.map((item, idx) => (
                          <motion.div
                            key={item.title}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.12 + idx * 0.04, duration: 0.3 }}
                          >
                            <Link
                              href={item.href}
                              onClick={() => setMegaMenuOpen(false)}
                              className="group/item flex items-start gap-3 p-3 rounded-xl hover:bg-white/5 transition-all duration-200 relative"
                            >
                              <motion.div
                                whileHover={{ rotate: [0, -8, 8, 0], scale: 1.08 }}
                                transition={{ duration: 0.5 }}
                                className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500/20 to-accent-500/20 border border-white/10 flex items-center justify-center group-hover/item:from-primary-600 group-hover/item:to-primary-700 group-hover/item:border-primary-500 transition-colors"
                              >
                                <item.icon className="w-5 h-5 text-accent-400 group-hover/item:text-white transition-colors" />
                              </motion.div>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-white group-hover/item:text-primary-400 transition-colors group-hover/item:translate-x-0.5 duration-200">
                                  {item.title}
                                </p>
                                <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">
                                  {item.description}
                                </p>
                              </div>
                              {/* Arrow appears on hover */}
                              <motion.div
                                initial={{ opacity: 0, x: -4 }}
                                whileHover={{ opacity: 1, x: 0 }}
                                className="opacity-0 group-hover/item:opacity-100 transition-opacity self-center text-primary-400"
                              >
                                <ArrowRight className="w-4 h-4" />
                              </motion.div>
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Bottom bar in mega menu */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.4 }}
                  className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between"
                >
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <motion.span
                      animate={{ rotate: [0, 15, -15, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <Target className="w-4 h-4 text-accent-400" />
                    </motion.span>
                    <span>
                      Not sure what you need?{" "}
                      <Link
                        href="/contact"
                        className="text-accent-400 hover:text-accent-300 font-medium underline-offset-4 hover:underline"
                        onClick={() => setMegaMenuOpen(false)}
                      >
                        Talk to our experts
                      </Link>
                    </span>
                  </div>
                  <Link
                    href="/services"
                    className="group/viewall flex items-center gap-2 text-sm font-medium text-accent-400 hover:text-accent-300 transition-colors"
                    onClick={() => setMegaMenuOpen(false)}
                  >
                    View all services
                    <motion.span
                      className="inline-flex"
                      initial={{ x: 0 }}
                      whileHover={{ x: 4 }}
                    >
                      <ArrowRight className="w-4 h-4 group-hover/viewall:translate-x-1 transition-transform" />
                    </motion.span>
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden fixed inset-0 top-20 bg-dark-900/98 backdrop-blur-xl z-40 overflow-y-auto"
          >
            <motion.div
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } },
              }}
              className="px-4 py-6 space-y-1"
            >
            {navLinks.map((link) =>
              link.hasMegaMenu ? (
                <div key={link.label}>
                  <button
                    onClick={() => setMobileServiceOpen(!mobileServiceOpen)}
                    className="flex items-center justify-between w-full px-4 py-3 rounded-xl text-base font-medium text-gray-300 hover:text-white hover:bg-white/5"
                  >
                    {link.label}
                    <ChevronDown
                      className={`w-5 h-5 transition-transform ${
                        mobileServiceOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {mobileServiceOpen && (
                    <div className="ml-4 mt-2 space-y-4 pb-4">
                      {servicesMenu.map((group) => (
                        <div key={group.category}>
                          <p className="text-xs font-bold uppercase tracking-widest text-primary-400 px-4 mb-2">
                            {group.category}
                          </p>
                          {group.items.map((item) => (
                            <Link
                              key={item.title}
                              href={item.href}
                              onClick={() => {
                                setMobileMenuOpen(false);
                                setMobileServiceOpen(false);
                              }}
                              className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-white/5"
                            >
                              <item.icon className="w-4 h-4 text-primary-400" />
                              {item.title}
                            </Link>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-3 rounded-xl text-base font-medium text-gray-300 hover:text-white hover:bg-white/5"
                >
                  {link.label}
                </Link>
              )
            )}
            <div className="pt-4">
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-primary w-full text-center"
              >
                Get Free Consultation
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
