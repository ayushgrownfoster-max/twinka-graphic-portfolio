"use client";

import { motion } from "framer-motion";
import RevealText from "./RevealText";

const PRINCIPLES = [
  {
    number: "01",
    title: "Visual-first brand storytelling",
    body: "Every post must command attention in the first 0.5 seconds. Great design isn't decoration—it's how modern brands earn trust and respect.",
  },
  {
    number: "02",
    title: "Save & share optimization",
    body: "Likes are vanity, saves and shares are growth. I structure carousels and graphics around actionable value that people bookmark and forward.",
  },
  {
    number: "03",
    title: "Harmonious feed architecture",
    body: "Your profile is your digital storefront. I create seamless 9-grid color flows and typography systems that make visitors immediately hit Follow.",
  },
  {
    number: "04",
    title: "Design backed by metrics",
    body: "Creative decisions informed by real data: testing font weights, color contrasts, hook phrasing, and slide pacing to continually maximize CTR.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="px-6 py-28 md:px-10 bg-mist/60">
      <div className="mx-auto max-w-site">
        {/* Top Split: Story & Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pb-20 border-b border-ink/10">
          <div className="lg:col-span-6">
            <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.2em] text-ink/50">
              ABOUT TWINKA SINGHAL
            </span>
            <RevealText
              as="h2"
              lines={["Graphic design & social media", "engineered to captivate."]}
              className="font-display text-display-md text-balance leading-tight"
            />
          </div>

          <div className="lg:col-span-6 space-y-6 text-base md:text-lg text-ink/75 leading-relaxed pt-2">
            <p>
              I&apos;m <strong className="text-ink font-semibold">Twinka Singhal</strong>, a senior graphic designer and social media marketing specialist with <strong className="text-ink font-semibold">8+ years of experience</strong> shaping visual identities and social presence for lifestyle, D2C, luxury, and tech brands globally.
            </p>
            <p>
              I bridge the gap between world-class graphic design and ruthless social media algorithms. By combining magazine-grade editorial layouts, high-retention carousels, and strategic content planning, I help brands establish unmistakable prestige, grow organic followings, and drive direct customer conversions.
            </p>
            <div className="pt-2">
              <a
                href="https://www.upwork.com/freelancers/~01a3b32123f9eff361?mp_source=share"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-paper shadow-sm transition-all hover:bg-accent hover:text-ink"
              >
                Hire me on Upwork <span aria-hidden>↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Split: Design Philosophy */}
        <div className="mt-20">
          <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-ink/50">
            CREATIVE PHILOSOPHY
          </span>
          <h3 className="font-display text-3xl md:text-4xl font-bold text-ink mb-12">
            My core social design principles
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRINCIPLES.map((p, idx) => (
              <motion.div
                key={p.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-2xl bg-paper p-8 shadow-sm border border-ink/8 flex flex-col justify-between"
              >
                <div>
                  <span className="font-display text-accent-dim font-bold text-2xl mb-3 block">
                    {p.number}
                  </span>
                  <h4 className="font-display text-xl font-bold text-ink mb-2">
                    {p.title}
                  </h4>
                  <p className="text-sm text-ink/70 leading-relaxed">
                    {p.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
