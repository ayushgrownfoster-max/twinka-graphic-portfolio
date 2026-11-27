"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "./SectionHeading";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: "What platforms do you design graphics and manage social media for?",
    answer:
      "I specialize in Instagram (feed posts, 9-grid layouts, multi-slide carousels, Stories, and Reel covers), LinkedIn (PDF slide decks, infographics, and executive branding), Pinterest, and Facebook. All designs are optimized for each platform's exact dimensions and audience psychology.",
  },
  {
    question: "Do you provide both graphic design and social media strategy?",
    answer:
      "Yes! That is the core advantage of working with me. You don't have to hire a separate strategist and graphic designer. I create the entire monthly content architecture, write high-converting captions and hooks, and design all visual creative assets end-to-end.",
  },
  {
    question: "Can you provide editable Canva or Figma templates for my team?",
    answer:
      "Absolutely. For brands that want an internal team to produce ongoing posts, I create comprehensive Brand Social Kits in Canva Pro or Figma, complete with typography styles, color palettes, and modular post layouts.",
  },
  {
    question: "What is your typical turnaround time for social media creatives?",
    answer:
      "A complete monthly content package (typically 12 to 24 bespoke graphic assets, 4-8 carousels, and 30 story templates) is planned and delivered within 5-7 business days, allowing ample time for review before scheduled publishing.",
  },
];

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="px-6 py-28 md:px-10 bg-paper">
      <div className="mx-auto max-w-site">
        <div className="max-w-3xl mb-16">
          <SectionHeading
            eyebrow="SOCIAL MEDIA &amp; GRAPHIC DESIGN FAQ"
            lines={["Common questions about", "my creative services"]}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-5% 0px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                onClick={() => toggle(idx)}
                className="cursor-pointer rounded-2xl bg-mist/50 p-6 md:p-8 border border-ink/8 hover:border-ink/20 transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-lg md:text-xl font-bold text-ink">
                    {faq.question}
                  </h3>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink/5 text-ink text-sm font-semibold">
                    {isOpen ? "−" : "+"}
                  </span>
                </div>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="mt-4 text-sm md:text-base text-ink/70 leading-relaxed pt-2 border-t border-ink/10">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
