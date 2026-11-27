"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "./SectionHeading";

interface Metric {
  value: string;
  label: string;
}

interface ClientCard {
  tag: string;
  client: string;
  industry: string;
  description: string;
  metrics: Metric[];
}

interface ServiceGroup {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  projectCount: string;
  clients: ClientCard[];
}

const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: "graphic-design",
    number: "01",
    title: "Graphic design for social media",
    subtitle:
      "High-impact visual communication: multi-slide educational carousels, aesthetic Instagram grid architectures, promotional ad banners, Story design kits, and cohesive brand identities.",
    projectCount: "14 creative projects",
    clients: [
      {
        tag: "INSTAGRAM CAROUSELS",
        client: "Aura Living Goods",
        industry: "Home & Lifestyle",
        description:
          "Multi-slide room styling guides and warm minimalist aesthetic carousel infographics driving record-high saves.",
        metrics: [
          { value: "+320%", label: "post saves" },
          { value: "4.8x", label: "engagement rate" },
          { value: "24", label: "custom carousel sets" },
        ],
      },
      {
        tag: "EDITORIAL LOOKBOOK",
        client: "Velvet Couture Dubai",
        industry: "Luxury Fashion",
        description:
          "Haute couture editorial typography, moody video cover cards, and luxury magazine-style social media lookbooks.",
        metrics: [
          { value: "3.4M", label: "impressions" },
          { value: "6.2%", label: "swipe CTR" },
          { value: "140+", label: "VIP bookings" },
        ],
      },
      {
        tag: "B2B INFOGRAPHICS",
        client: "NeoTech SaaS",
        industry: "Cloud & Data Software",
        description:
          "High-contrast dark-mode LinkedIn PDF carousels, data charts, and vector architecture diagrams for senior IT leaders.",
        metrics: [
          { value: "540+", label: "LinkedIn shares" },
          { value: "8.4%", label: "engagement rate" },
          { value: "18", label: "executive carousels" },
        ],
      },
      {
        tag: "PROMOTIONAL AD BANNERS",
        client: "Pulse Athletics",
        industry: "Fitness & Wellness",
        description:
          "Dynamic athletic typography, neon accents, and high-energy workout challenge story cards for gym launches.",
        metrics: [
          { value: "5.4%", label: "ad CTR" },
          { value: "1,200+", label: "pass signups" },
          { value: "35", label: "ad banner variants" },
        ],
      },
      {
        tag: "PACKAGING & SOCIAL KIT",
        client: "Glow Botanicals",
        industry: "Organic Skincare",
        description:
          "Soft pastel aesthetic, custom botanical line art, ingredient spotlight cards, and before/after customer proof templates.",
        metrics: [
          { value: "+240%", label: "story interactions" },
          { value: "45", label: "custom templates" },
          { value: "100%", label: "brand consistency" },
        ],
      },
      {
        tag: "TECH LAUNCH UI CARDS",
        client: "Zenith Productivity App",
        industry: "Mobile Software",
        description:
          "3D floating UI mockups, feature breakdown infographics, and animated countdown stickers for app release.",
        metrics: [
          { value: "50K+", label: "pre-orders" },
          { value: "12", label: "feature carousels" },
          { value: "4.9%", label: "profile visit rate" },
        ],
      },
    ],
  },
  {
    id: "social-media-marketing",
    number: "02",
    title: "Social media marketing & growth strategy",
    subtitle:
      "Strategic distribution and audience growth: full-funnel content calendars, Instagram & LinkedIn algorithm mastery, viral hook copywriting, and active community engagement.",
    projectCount: "12 growth campaigns",
    clients: [
      {
        tag: "VIRAL REEL & FEED STRATEGY",
        client: "MatchaSip Organics",
        industry: "D2C Beverage",
        description:
          "Retro-pop recipe videos, lifestyle drink carousels, and interactive community story polls generating viral reach.",
        metrics: [
          { value: "1.4M+", label: "organic views" },
          { value: "+38%", label: "follower growth" },
          { value: "1,200+", label: "monthly orders" },
        ],
      },
      {
        tag: "INSTAGRAM 9-GRID OVERHAUL",
        client: "Luxe Interiors",
        industry: "Architecture & Design",
        description:
          "Curated 9-grid feed architecture, aesthetic video tours, and client testimonial highlights for luxury architects.",
        metrics: [
          { value: "85+", label: "high-ticket leads" },
          { value: "4.2x", label: "profile clicks" },
          { value: "92K", label: "monthly reach" },
        ],
      },
      {
        tag: "COMMUNITY ENGAGEMENT",
        client: "Verde Living Organics",
        industry: "Sustainable Lifestyle",
        description:
          "Daily story interaction series, user-generated content curation, and brand ambassador coordination across Instagram.",
        metrics: [
          { value: "18%", label: "story reply rate" },
          { value: "+180%", label: "organic mentions" },
          { value: "22K+", label: "community members" },
        ],
      },
      {
        tag: "LINKEDIN THOUGHT LEADERSHIP",
        client: "Digicomplish",
        industry: "Talent & Executive Search",
        description:
          "Personal branding for founders and corporate LinkedIn content strategy turning industry insights into inbound pipeline.",
        metrics: [
          { value: "240K+", label: "post impressions" },
          { value: "42", label: "inbound meetings" },
          { value: "4.6x", label: "connection growth" },
        ],
      },
      {
        tag: "CROSS-PLATFORM CAMPAIGN",
        client: "Artisan Brew Co.",
        industry: "Specialty Coffee",
        description:
          "Synchronized Instagram, TikTok, and Facebook product drop campaigns with teasers, behind-the-scenes, and launch countdowns.",
        metrics: [
          { value: "750K", label: "reach in 7 days" },
          { value: "100%", label: "drop sell-out" },
          { value: "3.8x", label: "traffic to site" },
        ],
      },
      {
        tag: "EVENT SOCIAL COVERAGE",
        client: "DesignCon Annual Summit",
        industry: "Creative Events",
        description:
          "Real-time social media publishing, speaker quote banners, keynote recap carousels, and attendee live stories.",
        metrics: [
          { value: "1.8M", label: "event impressions" },
          { value: "3,200+", label: "attendee mentions" },
          { value: "#1", label: "trending on X" },
        ],
      },
    ],
  },
];

export default function LeadGenServices() {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    "graphic-design": true,
    "social-media-marketing": true,
  });

  const toggleGroup = (id: string) => {
    setExpandedGroups((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const expandAll = () => {
    const all: Record<string, boolean> = {};
    SERVICE_GROUPS.forEach((g) => {
      all[g.id] = true;
    });
    setExpandedGroups(all);
  };

  const collapseAll = () => {
    setExpandedGroups({});
  };

  const displayedGroups =
    activeTab === "all"
      ? SERVICE_GROUPS
      : SERVICE_GROUPS.filter((g) => g.id === activeTab);

  return (
    <section id="services" className="px-6 py-28 md:px-10 bg-paper">
      <div className="mx-auto max-w-site">
        {/* Header */}
        <div className="max-w-3xl">
          <SectionHeading
            eyebrow="SERVICES & DELIVERABLES"
            lines={["Social media marketing:", "graphic & social media marketing"]}
          />
          <p className="mt-6 text-base md:text-lg text-ink/70 leading-relaxed max-w-2xl">
            Focused exclusively on what drives social brand authority and customer conversion: scroll-stopping graphic design and high-growth social media marketing strategy.
          </p>
        </div>

        {/* Tab / Filter Bar */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-6">
          <div className="flex flex-wrap gap-2">
            {[
              { id: "all", label: "All Capabilities" },
              { id: "graphic-design", label: "Graphic Design" },
              { id: "social-media-marketing", label: "Social Media Marketing" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                  activeTab === tab.id
                    ? "bg-ink text-paper"
                    : "bg-mist/70 text-ink/70 hover:bg-mist hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={expandAll}
              className="text-xs font-semibold text-ink/60 hover:text-ink px-3 py-1.5 rounded-full border border-ink/15 hover:border-ink hover:bg-mist/40 transition-all"
            >
              Expand all +
            </button>
            <button
              onClick={collapseAll}
              className="text-xs font-semibold text-ink/60 hover:text-ink px-3 py-1.5 rounded-full border border-ink/15 hover:border-ink hover:bg-mist/40 transition-all"
            >
              Collapse all −
            </button>
          </div>
        </div>

        {/* Services & Client Project Cards */}
        <div className="mt-12 space-y-6">
          {displayedGroups.map((group) => {
            const isExpanded = !!expandedGroups[group.id];

            return (
              <div
                key={group.id}
                className="relative rounded-3xl border border-ink/10 bg-mist/20 p-6 md:p-8 transition-all hover:border-ink/25 hover:shadow-sm"
              >
                {/* Category Header Strip */}
                <div
                  onClick={() => toggleGroup(group.id)}
                  className="cursor-pointer group/header flex flex-col md:flex-row md:items-center justify-between gap-4 select-none"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <span className="font-display text-accent-dim font-bold text-xl md:text-2xl">
                        {group.number}
                      </span>
                      <h3 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-ink group-hover/header:text-accent-dim transition-colors">
                        {group.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm md:text-base text-ink/65 max-w-2xl">
                      {group.subtitle}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 self-start md:self-center shrink-0">
                    <span className="inline-block rounded-full bg-paper px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-ink/70 border border-ink/10">
                      {group.projectCount}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleGroup(group.id);
                      }}
                      aria-expanded={isExpanded}
                      aria-label={`${isExpanded ? "Collapse" : "Expand"} ${group.title}`}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 bg-paper text-ink shadow-sm transition-all duration-300 group-hover/header:bg-ink group-hover/header:text-paper group-hover/header:border-ink"
                    >
                      <motion.span
                        animate={{ rotate: isExpanded ? 45 : 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="text-2xl font-light leading-none select-none"
                      >
                        +
                      </motion.span>
                    </button>
                  </div>
                </div>

                {/* Expandable Cards Grid */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      key={`content-${group.id}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mt-8 pt-8 border-t border-ink/10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {group.clients.map((client, idx) => (
                          <motion.div
                            key={`${client.client}-${idx}`}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: 0.35,
                              delay: (idx % 6) * 0.04,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="flex flex-col justify-between rounded-2xl bg-[#141414] p-6 text-paper border border-white/10 hover:border-white/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group"
                          >
                            <div>
                              {/* Top tag & industry pill */}
                              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-accent/90">
                                  {client.tag}
                                </span>
                                <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-medium text-white/60">
                                  {client.industry}
                                </span>
                              </div>

                              {/* Client Title */}
                              <h4 className="font-display text-lg md:text-xl font-bold text-paper mb-2.5 group-hover:text-accent transition-colors">
                                {client.client}
                              </h4>

                              {/* Brief description */}
                              <p className="text-xs md:text-sm text-paper/70 leading-relaxed">
                                {client.description}
                              </p>
                            </div>

                            {/* Metrics Strip */}
                            <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-3 gap-2">
                              {client.metrics.map((m, mIdx) => (
                                <div key={mIdx} className="flex flex-col">
                                  <span className="font-display text-base md:text-lg font-bold text-paper">
                                    {m.value}
                                  </span>
                                  <span className="text-[10px] uppercase tracking-wider text-paper/50 leading-tight mt-0.5">
                                    {m.label}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
