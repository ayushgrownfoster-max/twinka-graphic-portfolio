import Link from "next/link";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import ImpactCards from "@/components/ImpactCards";
import CapabilitySlider from "@/components/CapabilitySlider";
import PortfolioShowcase from "@/components/PortfolioShowcase";
import LeadGenServices from "@/components/LeadGenServices";
import WorkflowSection from "@/components/WorkflowSection";
import AboutSection from "@/components/AboutSection";
import FAQSection from "@/components/FAQSection";
import ClientCarousel from "@/components/ClientCarousel";
import CaseStudyStats from "@/components/CaseStudyStats";
import Testimonial from "@/components/Testimonial";
import RevealText from "@/components/RevealText";
import {
  getClients,
  getSiteStats,
  getTestimonials,
  getPortfolioProjects,
} from "@/lib/wordpress";

export const revalidate = 300;

export default async function HomePage() {
  const [clients, siteStats, testimonials, portfolioProjects] =
    await Promise.all([
      getClients(),
      getSiteStats(),
      getTestimonials(),
      getPortfolioProjects(),
    ]);

  return (
    <>
      {/* ── 01. Hero Section ── */}
      <Hero />

      {/* ── 02. Capabilities Slider (Graphic Design, Social Media Marketing, Carousel Design, etc.) ── */}
      <CapabilitySlider />

      {/* ── 03. Selected Work: High-Impact Social Media & Graphic Outcomes ── */}
      <section id="work" className="px-6 py-28 md:px-10 bg-mist/30">
        <div className="mx-auto max-w-site">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
            <SectionHeading
              eyebrow="FEATURED CREATIVE OUTCOMES"
              lines={["Social media marketing", "that made an impact"]}
            />
            <a
              href="#portfolio"
              className="text-sm font-semibold underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
            >
              Explore portfolio projects ↓
            </a>
          </div>

          {/* Top 3 High-Impact Cards (Aura Living, Velvet Couture, MatchaSip) */}
          <ImpactCards />
        </div>
      </section>

      {/* ── 04. Curated Portfolios Showcase (Real Images, Slider Mockup, Category Filters) ── */}
      <PortfolioShowcase projects={portfolioProjects} />

      {/* ── 05. Services & Client Proof: Graphic & Social Media Marketing ── */}
      <LeadGenServices />

      {/* ── 06. Workflow: From Visual Concept to Steady Social Growth ── */}
      <WorkflowSection />

      {/* ── 07. About Me & Creative Philosophy ── */}
      <AboutSection />

      {/* ── 08. Brands I Have Designed For & Worked With Carousel ── */}
      <ClientCarousel clients={clients} />

      {/* ── 09. By The Numbers (Social Reach & Creative Output) ── */}
      <section className="px-6 py-28 md:px-10 bg-mist/20">
        <div className="mx-auto max-w-site">
          <SectionHeading
            eyebrow="BY THE NUMBERS"
            lines={["Design excellence,", "proven social growth"]}
          />
          <div className="mt-16">
            <CaseStudyStats stats={siteStats} />
          </div>
        </div>
      </section>

      {/* ── 10. Client Testimonials ── */}
      <section className="bg-ink px-6 py-28 text-paper md:px-10">
        <div className="mx-auto max-w-site">
          <span className="mb-10 block text-xs font-medium uppercase tracking-[0.2em] text-paper/50">
            Client Reviews &amp; Social Endorsements
          </span>
          <Testimonial items={testimonials} />
        </div>
      </section>

      {/* ── 11. FAQ: Social Media Marketing & Graphic Design ── */}
      <FAQSection />

      {/* ── 12. Let's Talk CTA ── */}
      <section className="px-6 pb-28 pt-8 md:px-10">
        <div className="mx-auto max-w-site rounded-3xl bg-mist px-8 py-20 text-center md:px-16 border border-ink/5">
          <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-ink/45">
            SOCIAL MEDIA MARKETING &amp; GRAPHIC DESIGN
          </span>
          <RevealText
            as="h2"
            lines={["Ready to elevate your brand", "with scroll-stopping visuals?"]}
            className="mx-auto font-display text-display-md text-balance"
          />
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-8 py-4 text-sm font-semibold text-paper transition-all hover:bg-accent hover:text-ink"
            >
              Start a creative project <span aria-hidden>→</span>
            </Link>
            <a
              href="https://www.upwork.com/freelancers/~01a3b32123f9eff361?mp_source=share"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-8 py-4 text-sm font-semibold text-ink transition-all hover:border-ink hover:bg-paper"
            >
              Hire me on Upwork <span aria-hidden>↗</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
