"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

interface CapabilitySlide {
  id: string;
  number: string;
  title: string;
  tag: string;
  description: string;
  stat: string;
  statLabel: string;
  linkHref: string;
}

const CAPABILITIES: CapabilitySlide[] = [
  {
    id: "graphic-design",
    number: "01",
    title: "Graphic Design for Social",
    tag: "CAROUSELS & FEED GRAPHICS",
    description:
      "Bespoke multi-slide educational carousels, typographic quote cards, infographics, and promotional assets built to stop the scroll.",
    stat: "+510%",
    statLabel: "Post Saves & Bookmarks",
    linkHref: "/#portfolio",
  },
  {
    id: "social-media-marketing",
    number: "02",
    title: "Social Media Marketing",
    tag: "ORGANIC GROWTH & STRATEGY",
    description:
      "Cross-platform growth strategies across Instagram, LinkedIn, and Facebook—driving authentic follower acquisition and community engagement.",
    stat: "12M+",
    statLabel: "Organic Impressions",
    linkHref: "/#services",
  },
  {
    id: "instagram-grid",
    number: "03",
    title: "Instagram Grid & Aesthetic",
    tag: "9-GRID HARMONY & MOOD",
    description:
      "Curated multi-post feed architectures, harmonious color transitions, and editorial typography that make your profile unforgettable.",
    stat: "4.8x",
    statLabel: "Average Engagement Boost",
    linkHref: "/#portfolio",
  },
  {
    id: "social-ad-creatives",
    number: "04",
    title: "Social Media Ad Creatives",
    tag: "HIGH-CTR PAID ASSETS",
    description:
      "Direct-response static and motion ad creatives for Meta, Pinterest, and TikTok ads engineered to convert viewers into paying buyers.",
    stat: "6.2%",
    statLabel: "Peak Ad Click-Through",
    linkHref: "/#services",
  },
  {
    id: "story-reels-graphics",
    number: "05",
    title: "Story & Reel Visual Kits",
    tag: "INTERACTIVE ASSETS & COVERS",
    description:
      "Cohesive story highlight icons, animated countdown stickers, question prompts, and aesthetic Reel cover thumbnails.",
    stat: "38%",
    statLabel: "Story Completion Rate",
    linkHref: "/#portfolio",
  },
  {
    id: "brand-social-kits",
    number: "06",
    title: "Brand Social Identity Kits",
    tag: "CANVA & FIGMA TEMPLATES",
    description:
      "Comprehensive social style guides, bespoke font pairings, mood palettes, and editable template systems for frictionless team publishing.",
    stat: "100%",
    statLabel: "Visual Consistency",
    linkHref: "/#services",
  },
];

export default function CapabilitySlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const updateVisible = () => {
      if (window.innerWidth < 768) {
        setVisibleCount(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };
    updateVisible();
    window.addEventListener("resize", updateVisible);
    return () => window.removeEventListener("resize", updateVisible);
  }, []);

  const maxIndex = Math.max(0, CAPABILITIES.length - visibleCount);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(interval);
  }, [isPaused, maxIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  return (
    <section
      className="border-y border-ink/10 py-12 bg-paper relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="mx-auto max-w-site px-6 md:px-10">
        {/* Header & Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-ink/50">
              SOCIAL MEDIA MARKETING &amp; GRAPHIC DESIGN CAPABILITIES
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              aria-label="Previous capability"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-paper text-ink transition-all hover:bg-ink hover:text-paper hover:border-ink"
            >
              ←
            </button>
            <button
              onClick={handleNext}
              aria-label="Next capability"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-paper text-ink transition-all hover:bg-ink hover:text-paper hover:border-ink"
            >
              →
            </button>
          </div>
        </div>

        {/* Slider viewport */}
        <div className="relative overflow-hidden">
          <motion.div
            className="flex gap-6"
            animate={{
              x: `-${currentIndex * (100 / visibleCount)}%`,
            }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
          >
            {CAPABILITIES.map((item) => (
              <div
                key={item.id}
                className="w-full shrink-0 md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              >
                <div className="group relative flex h-full flex-col justify-between rounded-2xl border border-ink/10 bg-mist/40 p-6 md:p-8 transition-all duration-300 hover:border-ink/30 hover:bg-mist/70 hover:shadow-lg">
                  <div>
                    {/* Top line: number + tag */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="font-mono text-xs font-bold text-ink/40">
                        {item.number}
                      </span>
                      <span className="inline-flex items-center rounded-full border border-ink/10 bg-paper/80 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink/70">
                        {item.tag}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-display text-xl md:text-2xl font-bold text-ink group-hover:text-ink/90 transition-colors">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-3 text-sm text-ink/70 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom metrics + link */}
                  <div className="mt-8 pt-5 border-t border-ink/10 flex items-end justify-between">
                    <div>
                      <span className="block font-display text-2xl font-bold text-ink">
                        {item.stat}
                      </span>
                      <span className="text-[11px] font-medium text-ink/50 uppercase tracking-wider">
                        {item.statLabel}
                      </span>
                    </div>
                    <Link
                      href={item.linkHref}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-ink/80 transition-colors group-hover:text-ink"
                    >
                      <span>Explore</span>
                      <span className="transition-transform group-hover:translate-x-1">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Pagination Dots */}
        <div className="mt-8 flex justify-center gap-2">
          {CAPABILITIES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentIndex === i
                  ? "w-8 bg-ink"
                  : "w-2 bg-ink/20 hover:bg-ink/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
