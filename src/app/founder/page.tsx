import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowUpRight,
  Code2,
  Smartphone,
  Server,
  ShoppingCart,
  Megaphone,
  Users,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Quote,
} from "lucide-react";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: "Jayesh Gori — Founder & CEO | Marketplace Aid",
  description:
    "Meet Jayesh Gori, founder of Marketplace Aid. 10+ years building websites, mobile apps, B2B platforms and digital growth systems for businesses across India.",
  openGraph: {
    title: "Jayesh Gori — Founder & CEO | Marketplace Aid",
    description:
      "10+ years building websites, mobile apps, B2B platforms and digital growth systems for businesses across India.",
    type: "profile",
  },
};

const expertise = [
  {
    icon: Code2,
    title: "Website Development",
    description:
      "Fast, modern websites that work as sales tools — product catalogues, advisors, calculators and enquiry flows, not just brochures.",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description:
      "Android and iOS apps for real business workflows, from dealer ordering to bookings and field teams.",
  },
  {
    icon: Server,
    title: "Backends & B2B Platforms",
    description:
      "Order management, dealer pricing, admin approvals and the systems that keep everything connected behind the scenes.",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce & Marketplaces",
    description:
      "Online stores, Amazon listings and A+ content that help products get found and bought.",
  },
  {
    icon: Megaphone,
    title: "Performance Marketing",
    description:
      "Google and social media ad campaigns planned around leads and sales, not vanity metrics.",
  },
  {
    icon: Users,
    title: "Lead Management & CRM",
    description:
      "Capturing every enquiry, following up on time and giving owners a clear view of their sales pipeline.",
  },
];

const journey = [
  {
    phase: "The beginning",
    title: "Learning by building",
    description:
      "Started out building websites and helping local businesses get online, learning first-hand what makes customers trust a business on the internet.",
  },
  {
    phase: "Growing up",
    title: "From websites to growth",
    description:
      "Expanded into e-commerce, marketplaces and online advertising, so clients could not only be seen online but sell online too.",
  },
  {
    phase: "Going deeper",
    title: "Apps and business systems",
    description:
      "Moved into mobile apps, backends and CRMs — the tools that change how a business actually runs, from dealer orders to lead follow-ups.",
  },
  {
    phase: "Today",
    title: "Marketplace Aid",
    description:
      "Leading Marketplace Aid as a one-stop digital partner: strategy, design, development and marketing under one roof, for manufacturers, traders and growing brands.",
  },
];

const principles = [
  "Build what moves the business, not what looks good in a presentation.",
  "Speak plainly, price honestly and deliver what we promise.",
  "Every project is a long-term relationship, not a one-time job.",
];

export default function FounderPage() {
  const featuredWork = projects.slice(0, 3);
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Jayesh Gori",
    jobTitle: "Founder & CEO",
    worksFor: { "@type": "Organization", name: "Marketplace Aid", url: "https://marketplaceaid.com" },
    address: { "@type": "PostalAddress", addressLocality: "Rajkot", addressRegion: "Gujarat", addressCountry: "IN" },
    url: "https://marketplaceaid.com/founder",
  };

  return (
    <div className="min-h-screen pt-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      {/* HERO */}
      <section className="section-padding !py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-accent-600/10 rounded-full blur-3xl" />
        </div>
        <div className="relative container-custom mx-auto grid lg:grid-cols-[auto_1fr] gap-12 items-center">
          <div className="mx-auto lg:mx-0">
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 rounded-full p-1.5 bg-gradient-to-br from-accent-500 via-orange-400 to-primary-600">
              <div className="w-full h-full rounded-full bg-dark-900 flex items-center justify-center">
                <span className="font-display text-7xl sm:text-8xl font-bold gradient-text">JG</span>
              </div>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-2 rounded-full bg-dark-800 border border-white/10 text-sm font-semibold text-white shadow-xl">
                10+ Years Experience
              </div>
            </div>
          </div>

          <div className="text-center lg:text-left">
            <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4">
              — Founder &amp; CEO, Marketplace Aid
            </p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-6">
              Jayesh <em className="text-accent-400 font-light">Gori</em>
            </h1>
            <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-8">
              For more than a decade I&apos;ve helped businesses turn the internet into a real
              sales channel — with websites, mobile apps, B2B platforms and marketing that bring in
              customers, not just clicks.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 mb-8">
              <Link href="/contact" className="btn-primary group">
                Work With Me
                <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <a
                href="https://wa.me/917405337635"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-dark"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </a>
            </div>
            <div className="flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-2 text-sm text-gray-400">
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-accent-400" />
                Rajkot, Gujarat, India
              </span>
              <a href="mailto:hello@marketplaceaid.com" className="inline-flex items-center gap-2 hover:text-white transition-colors">
                <Mail className="w-4 h-4 text-accent-400" />
                hello@marketplaceaid.com
              </a>
              <a href="tel:+917405337635" className="inline-flex items-center gap-2 hover:text-white transition-colors">
                <Phone className="w-4 h-4 text-accent-400" />
                +91 74053 37635
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK FACTS */}
      <section className="border-y border-white/[0.06] bg-dark-900/50">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {[
              { value: "10+", label: "Years in digital" },
              { value: "Web · App", label: "Built end to end" },
              { value: "B2B", label: "Platforms & ordering apps" },
              { value: "Pan India", label: "Clients served" },
            ].map((f) => (
              <div key={f.label}>
                <div className="text-2xl sm:text-3xl font-bold text-white">{f.value}</div>
                <div className="text-xs uppercase tracking-wider text-gray-500 mt-2">{f.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OWNER'S MESSAGE */}
      <section className="section-padding">
        <div className="container-custom mx-auto max-w-4xl">
          <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4 text-center">
            — A Message From the Founder
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white leading-[1.05] text-center mb-12">
            Why I Started <em className="text-accent-400 font-light">Marketplace Aid.</em>
          </h2>

          <div className="card-dark p-8 sm:p-12 relative">
            <Quote className="absolute top-8 right-8 w-12 h-12 text-accent-400/20" />
            <div className="space-y-5 text-gray-300 text-lg leading-relaxed">
              <p>Dear friend,</p>
              <p>
                Over the last ten years I have sat across the table from business owners of
                every kind — manufacturers, traders, distributors, shop owners. Almost all of them
                had a great product and a hard-working team. What they didn&apos;t have was a
                digital partner who understood their business and could actually deliver.
              </p>
              <p>
                Many had been let down before: a website that looked nice but brought no
                enquiries, an app that was never finished, or ads that spent money without
                bringing customers. I started Marketplace Aid to change that.
              </p>
              <p>
                Our promise is simple. We learn how your business really works — how you sell, who
                your dealers and customers are, where time is being lost — and then we build
                the website, app or system that fixes it. Strategy, design, development and
                marketing all sit under one roof, so you have one team, one plan and one person
                responsible for results.
              </p>
              <p>
                I personally stay involved in every project. When you work with us, you can
                call me directly. That is how it has been from day one, and that is how it will
                stay as we grow.
              </p>
              <p>
                If you are ready to take your business online — or to get more out of what you
                already have — I would be glad to talk with you.
              </p>
            </div>
            <div className="mt-10 pt-8 border-t border-white/[0.06] flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-accent-500 to-primary-600 flex items-center justify-center font-bold text-white">
                JG
              </div>
              <div>
                <div className="font-display text-2xl text-white italic">Jayesh Gori</div>
                <div className="text-sm text-gray-500">Founder &amp; CEO, Marketplace Aid</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERTISE */}
      <section className="section-padding border-t border-white/[0.06]">
        <div className="container-custom mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4">— Expertise</p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.05]">
              What I <em className="text-accent-400 font-light">Do Best.</em>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {expertise.map((e) => (
              <div key={e.title} className="card-dark p-8">
                <div className="w-12 h-12 rounded-xl bg-accent-600/20 border border-accent-600/30 flex items-center justify-center mb-5">
                  <e.icon className="w-5 h-5 text-accent-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{e.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{e.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNEY */}
      <section className="section-padding">
        <div className="container-custom mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4">— The Journey</p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.05]">
              A Decade of <em className="text-accent-400 font-light">Building.</em>
            </h2>
          </div>
          <ol className="relative border-l border-white/10 ml-3 space-y-10">
            {journey.map((j) => (
              <li key={j.title} className="pl-8 relative">
                <span className="absolute -left-[7px] top-1.5 w-3.5 h-3.5 rounded-full bg-accent-500 ring-4 ring-accent-500/20" />
                <div className="text-xs uppercase tracking-wider text-accent-400 mb-1">{j.phase}</div>
                <h3 className="text-xl font-bold text-white mb-2">{j.title}</h3>
                <p className="text-gray-400 leading-relaxed">{j.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="section-padding border-t border-white/[0.06]">
        <div className="container-custom mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4">— How I Work</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-white leading-[1.05]">
              Three <em className="text-accent-400 font-light">Principles.</em>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {principles.map((p, i) => (
              <div key={p} className="card-dark p-8">
                <div className="text-4xl font-bold text-accent-400/40 mb-4">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <p className="text-lg text-white leading-relaxed">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RECENT WORK */}
      <section className="section-padding">
        <div className="container-custom mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4">— Recent Work</p>
              <h2 className="text-4xl sm:text-5xl font-bold text-white leading-[1.05]">
                Projects I&apos;ve <em className="text-accent-400 font-light">Led.</em>
              </h2>
            </div>
            <Link href="/portfolio" className="btn-dark group self-start sm:self-auto">
              All Case Studies
              <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredWork.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-custom mx-auto">
          <div className="card-dark p-10 lg:p-16 text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Let&apos;s Talk About <em className="text-accent-400 font-light">Your Business.</em>
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
              Tell me what you&apos;re working on. I&apos;ll reply personally within 24 hours.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/contact" className="btn-primary group">
                Get Free Consultation
                <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <a href="tel:+917405337635" className="btn-dark">
                <Phone className="w-5 h-5" />
                Call +91 74053 37635
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
