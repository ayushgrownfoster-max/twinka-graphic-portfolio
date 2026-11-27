"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import type { PortfolioProject } from "@/lib/types";
import SectionHeading from "./SectionHeading";
import { useCursor } from "./CustomCursor";

interface PortfolioShowcaseProps {
  projects: PortfolioProject[];
}

const CATEGORIES = [
  { id: "all", label: "All Works" },
  { id: "social-media", label: "Social Media Marketing" },
  { id: "graphic-design", label: "Graphic Design" },
] as const;

export default function PortfolioShowcase({ projects }: PortfolioShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<"all" | "social-media" | "graphic-design">("all");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [screenshotIdx, setScreenshotIdx] = useState(0);
  const { setLabel } = useCursor();

  const filteredProjects = activeCategory === "all"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  const activeProject = filteredProjects[selectedIdx] || filteredProjects[0] || projects[0];

  const handleCategoryChange = (catId: "all" | "social-media" | "graphic-design") => {
    setActiveCategory(catId);
    setSelectedIdx(0);
    setScreenshotIdx(0);
  };

  const nextProject = () => {
    setSelectedIdx((prev) => (prev + 1) % filteredProjects.length);
    setScreenshotIdx(0);
  };

  const prevProject = () => {
    setSelectedIdx((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
    setScreenshotIdx(0);
  };

  const nextScreenshot = () => {
    if (!activeProject?.screenshots?.length) return;
    setScreenshotIdx((prev) => (prev + 1) % activeProject.screenshots.length);
  };

  const prevScreenshot = () => {
    if (!activeProject?.screenshots?.length) return;
    setScreenshotIdx((prev) => (prev - 1 + activeProject.screenshots.length) % activeProject.screenshots.length);
  };

  return (
    <section id="portfolio" className="px-6 py-28 md:px-10 bg-mist/30 border-y border-ink/5">
      <div className="mx-auto max-w-site">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 mb-16">
          <SectionHeading
            eyebrow="CURATED PORTFOLIOS"
            lines={["Graphic & social media", "marketing portfolio"]}
          />
          <Link
            href="/portfolio"
            className="text-sm font-semibold underline decoration-ink/30 underline-offset-4 hover:decoration-ink transition-all"
          >
            Explore all creative projects →
          </Link>
        </div>

        {/* Categories Tab Navigation */}
        <div className="flex flex-wrap gap-2 border-b border-ink/10 pb-6 mb-12">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`relative px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                  isActive ? "text-paper" : "text-ink/60 hover:text-ink hover:bg-ink/5"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeCategoryBg"
                    className="absolute inset-0 bg-ink rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Interactive Split Showcase */}
        {activeProject && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            {/* Left Column: Project Details */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.slug}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="space-y-6"
                >
                  {/* Context pills */}
                  <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-ink/50">
                    <span className="px-3 py-1 bg-ink/5 rounded-full text-ink font-bold">
                      {activeProject.client}
                    </span>
                    <span>·</span>
                    <span>{activeProject.year}</span>
                    <span>·</span>
                    <span className="text-accent-dim uppercase font-bold">
                      {activeProject.category === "graphic-design" ? "Graphic Design" : "Social Media Marketing"}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-3xl md:text-4xl text-ink leading-tight font-bold">
                    {activeProject.title}
                  </h3>

                  {/* Description */}
                  <p className="text-base text-ink/75 leading-relaxed max-w-md">
                    {activeProject.description}
                  </p>

                  {/* Long description note */}
                  <p className="text-sm text-ink/60 leading-relaxed max-w-md bg-paper p-4 rounded-xl border border-ink/8">
                    {activeProject.longDescription}
                  </p>

                  {/* Creative Tools & Tags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {activeProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-paper rounded-full text-xs font-semibold text-ink/80 border border-ink/10 shadow-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* View Details Link */}
                  <div className="pt-2">
                    <Link
                      href={`/portfolio/${activeProject.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-bold text-ink group"
                    >
                      <span className="underline underline-offset-4 decoration-ink/30 group-hover:decoration-ink transition-colors">
                        View Complete Case Study
                      </span>
                      <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Slider Navigation Controls */}
              <div className="flex items-center gap-6 mt-10 pt-6 border-t border-ink/10">
                <div className="flex gap-3">
                  <button
                    onClick={prevProject}
                    className="w-12 h-12 rounded-full border border-ink/15 bg-paper flex items-center justify-center hover:bg-ink hover:text-paper hover:border-ink transition-colors group shadow-xs"
                    aria-label="Previous Project"
                    onMouseEnter={() => setLabel("CLICK")}
                    onMouseLeave={() => setLabel("")}
                  >
                    <span className="transform group-hover:-translate-x-0.5 transition-transform">←</span>
                  </button>
                  <button
                    onClick={nextProject}
                    className="w-12 h-12 rounded-full border border-ink/15 bg-paper flex items-center justify-center hover:bg-ink hover:text-paper hover:border-ink transition-colors group shadow-xs"
                    aria-label="Next Project"
                    onMouseEnter={() => setLabel("CLICK")}
                    onMouseLeave={() => setLabel("")}
                  >
                    <span className="transform group-hover:translate-x-0.5 transition-transform">→</span>
                  </button>
                </div>

                <span className="text-xs font-semibold uppercase tracking-widest text-ink/40">
                  {String(selectedIdx + 1).padStart(2, "0")} / {String(filteredProjects.length).padStart(2, "0")} Projects
                </span>
              </div>
            </div>

            {/* Right Column: High-Res Real Visual Mockup */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="relative w-full rounded-2xl border border-ink/10 shadow-[0_20px_50px_rgba(0,0,0,0.08)] bg-paper overflow-hidden flex flex-col">
                {/* Visual Header Bar */}
                <div className="bg-ink/5 border-b border-ink/10 px-4 py-3 flex items-center justify-between">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-ink/10" />
                    <span className="w-3 h-3 rounded-full bg-ink/10" />
                    <span className="w-3 h-3 rounded-full bg-ink/10" />
                  </div>
                  <div className="bg-paper/90 rounded-md px-6 py-1 text-[11px] text-ink/50 font-mono tracking-tight flex items-center gap-2 shadow-[inset_0_1px_2px_rgba(0,0,0,0.02)]">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>instagram.com/{activeProject.client.toLowerCase().replace(/\s+/g, "")}</span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-ink/40">
                    Slide {screenshotIdx + 1} of {activeProject.screenshots?.length || 1}
                  </span>
                </div>

                {/* Main Visual Image with Slider */}
                <div className="relative aspect-[16/11] bg-mist overflow-hidden group">
                  <AnimatePresence mode="wait">
                    {activeProject.screenshots?.[screenshotIdx] && (
                      <motion.div
                        key={`${activeProject.slug}-${screenshotIdx}`}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.02 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0 w-full h-full"
                      >
                        <Image
                          src={activeProject.screenshots[screenshotIdx].url}
                          alt={`${activeProject.title} Visual Creative ${screenshotIdx + 1}`}
                          fill
                          sizes="(min-width: 1024px) 55vw, 100vw"
                          className="object-cover"
                          priority
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Navigation Arrows inside image */}
                  <div className="absolute inset-y-0 left-4 flex items-center z-20">
                    <button
                      onClick={prevScreenshot}
                      className="w-10 h-10 rounded-full bg-paper/90 shadow-lg flex items-center justify-center text-ink hover:bg-ink hover:text-paper transition-all opacity-0 group-hover:opacity-100"
                      aria-label="Previous Image"
                      onMouseEnter={() => setLabel("CLICK")}
                      onMouseLeave={() => setLabel("")}
                    >
                      ←
                    </button>
                  </div>

                  <div className="absolute inset-y-0 right-4 flex items-center z-20">
                    <button
                      onClick={nextScreenshot}
                      className="w-10 h-10 rounded-full bg-paper/90 shadow-lg flex items-center justify-center text-ink hover:bg-ink hover:text-paper transition-all opacity-0 group-hover:opacity-100"
                      aria-label="Next Image"
                      onMouseEnter={() => setLabel("CLICK")}
                      onMouseLeave={() => setLabel("")}
                    >
                      →
                    </button>
                  </div>

                  {/* Slide Indicator Dots */}
                  {activeProject.screenshots && activeProject.screenshots.length > 1 && (
                    <div className="absolute bottom-4 inset-x-0 flex justify-center gap-1.5 z-20">
                      {activeProject.screenshots.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setScreenshotIdx(idx)}
                          className={`h-2 rounded-full transition-all duration-300 ${
                            screenshotIdx === idx ? "w-6 bg-paper shadow-sm" : "w-2 bg-paper/50 hover:bg-paper/80"
                          }`}
                          aria-label={`Go to slide ${idx + 1}`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Thumbnails Strip */}
              <div className="mt-4 grid grid-cols-4 gap-3">
                {activeProject.screenshots?.map((shot, idx) => (
                  <button
                    key={idx}
                    onClick={() => setScreenshotIdx(idx)}
                    className={`relative aspect-[16/10] rounded-xl overflow-hidden border-2 transition-all ${
                      screenshotIdx === idx ? "border-ink shadow-sm" : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={shot.url}
                      alt={`Thumbnail ${idx + 1}`}
                      fill
                      sizes="150px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── Additional Visual Grid of All Portfolio Items ── */}
        <div className="mt-20 pt-16 border-t border-ink/10">
          <div className="flex items-center justify-between mb-8">
            <h4 className="font-display text-xl md:text-2xl font-bold text-ink">
              Featured Visual Creative Work
            </h4>
            <span className="text-xs uppercase tracking-wider text-ink/50 font-semibold">
              {filteredProjects.length} Verified Projects
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((item, i) => (
              <motion.div
                key={item.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                className="group relative flex flex-col rounded-2xl bg-paper border border-ink/10 overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                {/* Visual Image */}
                <div className="relative aspect-[16/11] bg-mist overflow-hidden">
                  <Image
                    src={item.thumbnail.url}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="inline-block rounded-full bg-paper/90 backdrop-blur-md px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-ink shadow-xs">
                      {item.category === "graphic-design" ? "Graphic Design" : "Social Media Marketing"}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-ink/50 block mb-1">
                      {item.client}
                    </span>
                    <h5 className="font-display text-lg font-bold text-ink group-hover:text-accent-dim transition-colors line-clamp-2">
                      {item.title}
                    </h5>
                    <p className="mt-2 text-xs md:text-sm text-ink/65 leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-ink/8 flex items-center justify-between">
                    <div className="flex gap-1.5 flex-wrap">
                      {item.tags.slice(0, 2).map((t) => (
                        <span key={t} className="text-[10px] font-medium bg-mist px-2 py-0.5 rounded text-ink/70">
                          {t}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/portfolio/${item.slug}`}
                      className="text-xs font-bold text-ink hover:underline flex items-center gap-1"
                    >
                      View <span>→</span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
