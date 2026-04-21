"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { projects as allProjects } from "@/data/projects";

const projects = allProjects.map((p) => ({
  title: p.title,
  category: p.services.slice(0, 3).join(" · "),
  description: p.description,
  gradient: p.gradient,
  tag: p.tag,
}));

export default function Portfolio() {
  return (
    <section className="section-padding relative">
      <div className="container-custom mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16"
        >
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.2em] text-accent-400 mb-4">
              — Real Work. Real Impact.
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.05] text-balance">
              Our Work <em className="text-accent-400 font-light">Speaks</em> for Itself.
            </h2>
          </div>
          <p className="text-gray-400 text-lg max-w-md">
            From e-commerce stores to ad-driven growth — we&apos;ve built digital platforms that
            perform, convert, and scale.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Link
                href="/portfolio"
                className="group block card-dark overflow-hidden hover:border-accent-400/30 transition-all duration-500 hover:-translate-y-2"
              >
                {/* Visual with zoom effect */}
                <div
                  className={`relative aspect-[4/3] bg-gradient-to-br ${project.gradient} overflow-hidden`}
                >
                  {/* Animated noise/shimmer */}
                  <motion.div
                    animate={{
                      backgroundPosition: ["0% 0%", "100% 100%"],
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 opacity-30"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.3) 0%, transparent 50%)",
                      backgroundSize: "200% 200%",
                    }}
                  />
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0MCA0MCI+PGcgZmlsbD0iI2ZmZiIgZmlsbC1vcGFjaXR5PSIwLjA4Ij48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIxIi8+PC9nPjwvc3ZnPg==')] group-hover:scale-110 transition-transform duration-700" />

                  {/* Dark gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="absolute top-4 left-4"
                  >
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-sm text-xs font-semibold text-white border border-white/20">
                      {project.tag}
                    </span>
                  </motion.div>
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileHover={{ scale: 1, opacity: 1, rotate: 0 }}
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                  >
                    <ArrowUpRight className="w-5 h-5 text-white" />
                  </motion.div>

                  {/* Project title overlay with slide up */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 transform group-hover:-translate-y-1 transition-transform duration-500">
                    <div className="text-white/80 text-xs uppercase tracking-wider mb-2">
                      {project.category}
                    </div>
                    <div className="text-white text-3xl font-bold">{project.title}</div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                    {project.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link href="/portfolio" className="btn-dark group">
            View All Projects
            <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
