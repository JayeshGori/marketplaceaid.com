import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  large?: boolean;
  priority?: boolean;
}

export default function ProjectCard({ project, large = false, priority = false }: ProjectCardProps) {
  return (
    <Link
      href={`/portfolio/${project.slug}`}
      className="group flex flex-col h-full card-dark overflow-hidden hover:border-accent-400/30 transition-all duration-500 hover:-translate-y-2"
    >
      {/* Screenshot in a browser frame */}
      <div className={`relative bg-gradient-to-br ${project.gradient} p-4 sm:p-6 pb-0 sm:pb-0`}>
        <div className="rounded-t-xl overflow-hidden bg-dark-900 shadow-2xl shadow-black/40 border border-white/10 border-b-0">
          <div className="flex items-center gap-1.5 px-3 py-2 bg-dark-700">
            <span className="w-2 h-2 rounded-full bg-red-400/80" />
            <span className="w-2 h-2 rounded-full bg-yellow-400/80" />
            <span className="w-2 h-2 rounded-full bg-green-400/80" />
          </div>
          <div className={`relative ${large ? "aspect-[16/9]" : "aspect-[16/10]"} overflow-hidden`}>
            <Image
              src={project.cover}
              alt={`${project.title} website homepage`}
              fill
              priority={priority}
              sizes={large ? "(min-width: 1024px) 800px, 100vw" : "(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"}
              className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>

        <span className="absolute top-3 left-3 sm:top-4 sm:left-4 inline-flex items-center px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-sm text-xs font-semibold text-white border border-white/20">
          {project.tag}
        </span>
        <span className="absolute top-3 right-3 sm:top-4 sm:right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <ArrowUpRight className="w-5 h-5 text-white" />
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6">
        <div className="text-xs uppercase tracking-wider text-accent-400 mb-2">
          {project.industry}
        </div>
        <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
        <p className="text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors mb-5">
          {project.summary}
        </p>
        <div className="mt-auto flex flex-wrap gap-1.5">
          {project.types.map((t) => (
            <span
              key={t}
              className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-full bg-white/5 text-gray-400 border border-white/10"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
