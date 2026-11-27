"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import type { PortfolioProject } from "@/lib/types";
import { useCursor } from "@/components/CustomCursor";

interface PortfolioGridProps {
  projects: PortfolioProject[];
}

const CATEGORY_FILTERS = [
  { id: "all", label: "All Campaigns & Creatives" },
  { id: "social-media", label: "Social Media Marketing" },
  { id: "graphic-design", label: "Graphic Design" },
] as const;

export default function PortfolioGrid({ projects }: PortfolioGridProps) {
  const [filter, setFilter] = useState<"all" | "social-media" | "graphic-design">("all");
  const { setLabel } = useCursor();

  const filteredProjects = filter === "all"
    ? projects
    : projects.filter((p) => p.category === filter);

  return (
    <div className="space-y-12">
      {/* Filters */}
      <div className="flex flex-wrap gap-2 border-b border-ink/10 pb-6">
        {CATEGORY_FILTERS.map((f) => {
          const isActive = filter === f.id;
          return (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`relative px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                isActive ? "text-paper" : "text-ink/60 hover:text-ink hover:bg-ink/5"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="gridCategoryFilterBg"
                  className="absolute inset-0 bg-ink rounded-full -z-10"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Grid of Projects */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              key={project.slug}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="group"
            >
              <Link
                href={`/portfolio/${project.slug}`}
                className="block"
                onMouseEnter={() => setLabel("VIEW")}
                onMouseLeave={() => setLabel("")}
              >
                {/* Thumbnail Card */}
                <div className="relative overflow-hidden bg-mist aspect-[16/10] rounded-xl border border-ink/5 shadow-sm">
                  <motion.div
                    className="absolute inset-0 w-full h-full"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Image
                      src={project.thumbnail.url}
                      alt={project.thumbnail.alt || project.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </motion.div>

                  {/* Category Pill on top */}
                  <div className="absolute top-3 left-3 z-10">
                    <span className="rounded-full bg-paper/90 backdrop-blur-md px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-ink shadow-sm">
                      {project.category === "graphic-design" ? "Graphic Design" : "Social Media Marketing"}
                    </span>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end p-6 z-10">
                    <span className="text-xs font-semibold uppercase tracking-wider text-paper flex items-center gap-1.5 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      View Project Details <span className="text-sm">→</span>
                    </span>
                  </div>
                </div>

                {/* Metadata */}
                <div className="mt-4 flex items-center justify-between text-xs text-ink/50 font-medium">
                  <span>{project.client}</span>
                  <span>{project.year}</span>
                </div>

                {/* Title */}
                <h3 className="mt-2 text-xl font-display font-bold text-ink group-hover:text-accent-dim transition-colors line-clamp-1">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="mt-2 text-sm text-ink/65 line-clamp-2 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 bg-mist rounded-md text-[11px] font-medium text-ink/70"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
