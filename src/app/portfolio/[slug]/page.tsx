import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle } from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const project = getProjectBySlug(params.slug);
  if (!project) return { title: "Case Study Not Found" };
  return {
    title: `${project.title} Case Study | Marketplace Aid`,
    description: project.summary,
    openGraph: {
      title: `${project.title} Case Study | Marketplace Aid`,
      description: project.summary,
      images: [project.cover],
    },
  };
}

function PhoneFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative w-full max-w-[260px] mx-auto rounded-[2.5rem] border-[10px] border-dark-600 bg-dark-900 shadow-2xl shadow-black/50 overflow-hidden">
      <div className="relative aspect-[9/19.5]">
        <Image src={src} alt={alt} fill sizes="260px" className="object-cover object-top" />
      </div>
    </div>
  );
}

export default function CaseStudyPage({ params }: PageProps) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const phoneScreens = [
    ...(project.mobile ? [{ src: project.mobile, alt: `${project.title} website on mobile` }] : []),
    ...(project.appScreens ?? []).map((src, i) => ({
      src,
      alt: `${project.title} app screen ${i + 1}`,
    })),
  ];

  return (
    <div className="min-h-screen pt-24">
      {/* HERO */}
      <section className="px-4 sm:px-6 lg:px-8 pt-12 pb-12 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-accent-600/10 rounded-full blur-3xl" />
        </div>
        <div className="relative container-custom mx-auto">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            All case studies
          </Link>
          <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4">
            — Case Study · {project.industry}
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-[1.05] mb-6">
            {project.title}
          </h1>
          <p className="text-lg sm:text-xl text-gray-400 max-w-3xl leading-relaxed mb-8">
            {project.summary}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            {project.links.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={i === 0 ? "btn-primary group" : "btn-dark group"}
              >
                {link.label}
                <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* COVER SCREENSHOT */}
      <section className="px-4 sm:px-6 lg:px-8 pb-16">
        <div className="container-custom mx-auto">
          <div className={`rounded-3xl bg-gradient-to-br ${project.gradient} p-3 sm:p-8 lg:p-12`}>
            <div className="rounded-xl overflow-hidden bg-dark-900 shadow-2xl shadow-black/50 border border-white/10">
              <div className="flex items-center gap-2 px-4 py-2.5 bg-dark-700">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
                <span className="ml-3 hidden sm:block truncate text-xs text-gray-500">
                  {project.links[0]?.href.replace(/^https?:\/\//, "")}
                </span>
              </div>
              <div className="relative aspect-[16/10]">
                <Image
                  src={project.cover}
                  alt={`${project.title} website homepage`}
                  fill
                  priority
                  sizes="(min-width: 1280px) 1200px, 100vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="border-y border-white/[0.06] bg-dark-900/50">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            {project.highlights.map((h) => (
              <div key={h.label}>
                <div className="text-3xl sm:text-4xl font-bold text-white">{h.value}</div>
                <div className="text-xs uppercase tracking-wider text-gray-500 mt-2">{h.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OVERVIEW + DETAILS */}
      <section className="section-padding">
        <div className="container-custom mx-auto grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Overview</h2>
              <p className="text-gray-400 text-lg leading-relaxed">{project.overview}</p>
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">The brief</h2>
              <p className="text-gray-400 text-lg leading-relaxed">{project.brief}</p>
            </div>
          </div>

          <aside className="card-dark p-8 space-y-6 h-fit">
            <div>
              <div className="text-xs uppercase tracking-wider text-gray-500 mb-1">Client</div>
              <div className="text-white font-semibold">{project.client}</div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider text-gray-500 mb-1">Industry</div>
              <div className="text-white font-semibold">{project.industry}</div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider text-gray-500 mb-2">What we built</div>
              <ul className="space-y-2">
                {project.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-accent-400 mt-0.5 flex-shrink-0" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider text-gray-500 mb-2">Built with</div>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((s) => (
                  <span
                    key={s}
                    className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-gray-300 border border-white/10"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* FEATURES */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20 lg:pb-32">
        <div className="container-custom mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-10">
            Key <em className="text-accent-400 font-light">features</em>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {project.features.map((f, i) => (
              <div key={f.title} className="card-dark p-8">
                <div className="text-sm font-mono text-accent-400 mb-4">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MOBILE SCREENS */}
      {phoneScreens.length > 0 && (
        <section className="section-padding border-t border-white/[0.06] bg-dark-900/50">
          <div className="container-custom mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 text-center">
              {project.appScreens ? "Website & app" : "Built mobile-first"}
            </h2>
            <p className="text-gray-400 text-center max-w-xl mx-auto mb-12">
              {project.appScreens
                ? "The website on mobile, alongside screens from the dealer app."
                : "Every page is designed to work just as well on a phone as on a desktop."}
            </p>
            <div className="flex flex-wrap justify-center gap-10">
              {phoneScreens.map((s) => (
                <div key={s.src} className="w-full max-w-[260px]">
                  <PhoneFrame src={s.src} alt={s.alt} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* NEXT PROJECT + CTA */}
      <section className="section-padding">
        <div className="container-custom mx-auto grid md:grid-cols-2 gap-5">
          <Link href={`/portfolio/${next.slug}`} className="group card-dark p-10 hover:border-accent-400/30 transition-all">
            <div className="text-xs uppercase tracking-wider text-gray-500 mb-3">Next case study</div>
            <div className="flex items-center justify-between gap-4">
              <div className="text-2xl sm:text-3xl font-bold text-white">{next.title}</div>
              <ArrowRight className="w-6 h-6 text-accent-400 group-hover:translate-x-1 transition-transform" />
            </div>
            <p className="text-sm text-gray-400 mt-3">{next.industry}</p>
          </Link>
          <div className="card-dark p-10">
            <div className="text-2xl sm:text-3xl font-bold text-white mb-3">
              Want something <em className="text-accent-400 font-light">like this?</em>
            </div>
            <p className="text-gray-400 mb-6">
              Tell us about your business and we&apos;ll show you what we can build.
            </p>
            <Link href="/contact" className="btn-primary group inline-flex">
              Start Your Project
              <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
