import Link from "next/link";
import {
  ArrowUpRight,
  Target,
  Heart,
  Zap,
  Shield,
  Sparkles,
  Users,
  TrendingUp,
  Globe,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Marketplace Aid",
  description:
    "We're Marketplace Aid — a full-stack digital studio helping businesses digitalize their presence from website development to lead management.",
};

const values = [
  {
    icon: Target,
    title: "Results Over Activity",
    description:
      "We measure success by your revenue, not our hours. Every strategy ties directly to measurable business outcomes.",
  },
  {
    icon: Heart,
    title: "Partnership Mindset",
    description:
      "Your goals are our goals. We&apos;re invested in your long-term success, not quick wins that fade.",
  },
  {
    icon: Zap,
    title: "Speed & Quality",
    description:
      "Fast turnarounds without cutting corners. Our processes deliver premium work in record time.",
  },
  {
    icon: Shield,
    title: "Radical Transparency",
    description:
      "Clear pricing, honest timelines, and open reporting. No hidden fees, no overpromises.",
  },
];

const milestones = [
  { year: "2020", event: "Marketplace Aid founded with a mission to simplify digital for SMBs" },
  { year: "2021", event: "Expanded to e-commerce and Amazon marketplace services" },
  { year: "2022", event: "Crossed 100+ delivered projects across 12 industries" },
  { year: "2023", event: "Launched integrated Google Ads & Performance Max offerings" },
  { year: "2024", event: "Built in-house creative team for video & UGC content" },
  { year: "2025", event: "200+ projects, global clients, full-stack digital partner" },
];

const team = [
  {
    role: "Founder & CEO",
    name: "Jayesh Gori",
    bio: "10+ years in digital. Leads strategy and stays personally involved in every client engagement.",
    color: "from-orange-500 to-amber-500",
    href: "/founder",
  },
  {
    role: "Head of Design",
    name: "The Storyteller",
    bio: "Crafting brand identities and user experiences that convert browsers into believers.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    role: "Head of Development",
    name: "The Architect",
    bio: "Architecting scalable web and mobile platforms built to perform under real-world pressure.",
    color: "from-violet-500 to-purple-500",
  },
  {
    role: "Head of Growth",
    name: "The Operator",
    bio: "Running ad campaigns and marketplace strategies that consistently hit ROAS targets.",
    color: "from-emerald-500 to-teal-500",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24">
      {/* HERO */}
      <section className="section-padding !py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-accent-600/10 rounded-full blur-3xl" />
        </div>
        <div className="relative container-custom mx-auto text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4">
            — About Marketplace Aid
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-[1.05] text-balance mb-6">
            We Help Brands{" "}
            <em className="text-accent-400 font-light">Go Digital. Stay Digital.</em>
          </h1>
          <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Marketplace Aid is a full-stack digital studio — part design team, part development
            shop, part growth agency — all under one roof. We help businesses transform their
            digital presence from scattered and stagnant to focused and flourishing.
          </p>
        </div>
      </section>

      {/* STORY */}
      <section className="section-padding border-t border-white/[0.06]">
        <div className="container-custom mx-auto">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4">
                — Our Story
              </p>
              <h2 className="text-4xl sm:text-5xl font-bold text-white leading-[1.05]">
                Built From <em className="text-accent-400 font-light">Frustration.</em>
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                We started Marketplace Aid after watching too many brilliant businesses struggle
                with digital. They&apos;d hire a web agency that disappeared after launch. An SEO
                firm that gamed rankings but never drove sales. A Google Ads specialist who burned
                ad budget without understanding the business.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                We believed there was a better way — a single partner that could handle
                everything: the website, the app, the Amazon store, the Google Ads, the social
                content, the CRM. All aligned to one goal: <span className="text-white">your growth.</span>
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Today, we&apos;re that partner for 200+ brands worldwide. From scrappy startups to
                established enterprises, we handle the entire digital stack so founders and
                marketing leaders can focus on what only they can do.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="section-padding">
        <div className="container-custom mx-auto">
          <div className="grid md:grid-cols-2 gap-5">
            <div className="card-dark p-10">
              <Sparkles className="w-10 h-10 text-accent-400 mb-6" />
              <div className="text-xs uppercase tracking-widest text-gray-500 mb-2">
                Our Mission
              </div>
              <h3 className="text-3xl font-bold text-white mb-4 leading-tight">
                Make digital transformation simple, transparent, and successful.
              </h3>
              <p className="text-gray-400 leading-relaxed">
                We exist to eliminate the chaos of juggling multiple vendors, unclear strategies,
                and disappointing results. One team. One plan. Real growth.
              </p>
            </div>

            <div className="card-dark p-10">
              <TrendingUp className="w-10 h-10 text-accent-400 mb-6" />
              <div className="text-xs uppercase tracking-widest text-gray-500 mb-2">
                Our Vision
              </div>
              <h3 className="text-3xl font-bold text-white mb-4 leading-tight">
                Become the default digital partner for ambitious, growing brands.
              </h3>
              <p className="text-gray-400 leading-relaxed">
                We&apos;re building a studio that lasts — known for integrity, craftsmanship, and
                consistently delivering growth that compounds year after year.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section-padding border-t border-white/[0.06]">
        <div className="container-custom mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4">
              — Core Values
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.05]">
              What We <em className="text-accent-400 font-light">Stand For.</em>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v) => (
              <div key={v.title} className="card-dark p-6 hover:border-accent-400/30 transition-all">
                <div className="w-12 h-12 rounded-xl bg-accent-600/20 border border-accent-600/30 flex items-center justify-center mb-5">
                  <v.icon className="w-5 h-5 text-accent-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{v.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NUMBERS */}
      <section className="section-padding">
        <div className="container-custom mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4">
              — By the Numbers
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.05]">
              Proof Over <em className="text-accent-400 font-light">Promises.</em>
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.06] rounded-3xl overflow-hidden">
            {[
              { value: "200+", label: "Projects Delivered", icon: Target },
              { value: "95%", label: "Client Retention", icon: Heart },
              { value: "10x", label: "Average Ad ROAS", icon: TrendingUp },
              { value: "15+", label: "Industries Served", icon: Globe },
            ].map((stat) => (
              <div key={stat.label} className="bg-dark-900 p-8 lg:p-10 text-center">
                <stat.icon className="w-6 h-6 text-accent-400 mx-auto mb-4" />
                <div className="text-4xl lg:text-5xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="section-padding border-t border-white/[0.06]">
        <div className="container-custom mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4">
              — The Team
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.05]">
              The People <em className="text-accent-400 font-light">Behind the Work.</em>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {team.map((member) => (
              <div key={member.role} className="card-dark p-6 text-center">
                <div
                  className={`w-20 h-20 rounded-full bg-gradient-to-br ${member.color} mx-auto mb-5 flex items-center justify-center`}
                >
                  <Users className="w-8 h-8 text-white" />
                </div>
                <div className="text-xs uppercase tracking-wider text-accent-400 mb-2">
                  {member.role}
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{member.name}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{member.bio}</p>
                {"href" in member && member.href && (
                  <Link
                    href={member.href}
                    className="inline-flex items-center gap-1 mt-4 text-sm font-semibold text-accent-400 hover:text-accent-300 transition-colors"
                  >
                    Read founder&apos;s message
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 mt-10 text-sm">
            + a growing team of developers, designers, strategists, and ad specialists.
          </p>
        </div>
      </section>

      {/* JOURNEY / TIMELINE */}
      <section className="section-padding">
        <div className="container-custom mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4">
              — Our Journey
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.05]">
              From Day 1 to <em className="text-accent-400 font-light">Today.</em>
            </h2>
          </div>
          <div className="max-w-3xl mx-auto">
            {milestones.map((m, i) => (
              <div key={m.year} className="flex gap-6 pb-8 relative">
                {i < milestones.length - 1 && (
                  <div className="absolute left-[2.25rem] top-12 w-px h-full bg-white/10" />
                )}
                <div className="flex-shrink-0 w-[4.5rem] h-[4.5rem] rounded-2xl bg-accent-600 flex items-center justify-center shadow-lg shadow-accent-600/30">
                  <span className="text-white font-bold">{m.year}</span>
                </div>
                <div className="flex-1 pt-4">
                  <p className="text-base text-gray-300 leading-relaxed">{m.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-custom mx-auto">
          <div className="card-dark p-10 lg:p-16 text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Let&apos;s Build <em className="text-accent-400 font-light">Together.</em>
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
              Ready to work with a team that treats your business like their own? Let&apos;s talk.
            </p>
            <Link href="/contact" className="btn-primary group inline-flex">
              Start a Conversation
              <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
