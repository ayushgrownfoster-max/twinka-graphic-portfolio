"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

interface WorkflowStep {
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

const STEPS: WorkflowStep[] = [
  {
    number: "01",
    title: "Brand aesthetic & visual discovery",
    description:
      "We dissect your target audience, competitors, color psychology, and tone of voice to define a distinctive signature aesthetic.",
    deliverable: "You get: Moodboard & visual direction",
  },
  {
    number: "02",
    title: "Content strategy & social calendar",
    description:
      "We map out a structured 30-day content mix: educational carousels, aesthetic lifestyle showcases, social proof, and product drops.",
    deliverable: "You get: Monthly content architecture",
  },
  {
    number: "03",
    title: "Graphic production & carousel design",
    description:
      "I craft bespoke multi-slide carousels, 9-grid feed layouts, infographics, and Story templates using Figma and Adobe Suite.",
    deliverable: "You get: High-resolution visual assets",
  },
  {
    number: "04",
    title: "Viral hook & caption copywriting",
    description:
      "Compelling slide-one headlines, storytelling captions, engagement triggers, and curated hashtag sets that maximize reach.",
    deliverable: "You get: High-retention copy & hashtags",
  },
  {
    number: "05",
    title: "Publishing & community growth",
    description:
      "Strategic scheduling at peak audience times, active story interactions, DM engagement, and community building.",
    deliverable: "You get: Active audience expansion",
  },
  {
    number: "06",
    title: "Analytics & creative iteration",
    description:
      "Continuous review of saves, shares, profile visits, and CTR to double down on winning creative formats and scale engagement.",
    deliverable: "You get: Monthly visual performance report",
  },
];

export default function WorkflowSection() {
  return (
    <section id="workflow" className="px-6 py-28 md:px-10 bg-mist/40 border-y border-ink/5">
      <div className="mx-auto max-w-site">
        <div className="max-w-3xl">
          <SectionHeading
            eyebrow="CREATIVE WORKFLOW"
            lines={["From visual concept to", "viral social growth"]}
          />
          <p className="mt-6 text-base md:text-lg text-ink/70 leading-relaxed max-w-2xl">
            A battle-tested 6-stage graphic design and social media marketing framework designed to build brand authority, stop the scroll, and turn followers into loyal buyers.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex flex-col justify-between rounded-2xl bg-paper p-8 shadow-sm border border-ink/8 hover:shadow-md hover:border-ink/20 transition-all duration-300"
            >
              <div>
                <span className="font-display text-accent-dim font-bold text-2xl md:text-3xl block mb-4">
                  {step.number}
                </span>
                <h3 className="font-display text-xl md:text-2xl font-bold text-ink mb-3 group-hover:text-accent-dim transition-colors">
                  {step.title}
                </h3>
                <p className="text-sm text-ink/70 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-ink/10">
                <span className="inline-block rounded-full bg-mist px-3.5 py-1.5 text-xs font-semibold text-ink/80 border border-ink/10">
                  {step.deliverable}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
