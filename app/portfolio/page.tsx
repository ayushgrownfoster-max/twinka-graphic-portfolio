import type { Metadata } from "next";
import RevealText from "@/components/RevealText";
import PortfolioGrid from "./PortfolioGrid";
import { getPortfolioProjects } from "@/lib/wordpress";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Portfolios — Social Media Marketing & Graphic Design",
  description:
    "Explore our social media marketing campaigns, high-converting Instagram carousels, 9-grid feed architectures, and brand graphic designs.",
};

export default async function PortfolioPage() {
  const projects = await getPortfolioProjects();

  return (
    <section className="px-6 pb-28 pt-40 md:px-10">
      <div className="mx-auto max-w-site">
        <RevealText
          as="h1"
          lines={["Social media marketing:", "graphic & social media portfolio."]}
          className="font-display text-display-lg text-balance"
        />
        <p className="mt-8 max-w-xl text-lg text-ink/70 leading-relaxed">
          A curated selection of verified client work spanning scroll-stopping graphic design, Instagram feed curation, multi-slide educational carousels, and high-growth social media marketing campaigns.
        </p>

        <div className="mt-16">
          <PortfolioGrid projects={projects} />
        </div>
      </div>
    </section>
  );
}
