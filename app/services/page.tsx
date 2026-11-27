import { getServices } from "@/lib/wordpress";
import ServiceList from "@/components/ServiceList";
import RevealText from "@/components/RevealText";

export const metadata = {
  title: "Services — Social Media Marketing & Graphic Design | Twinka Singhal",
  description: "Specialized services in social media marketing: graphic design, multi-slide Instagram carousels, 9-grid feed architectures, and organic growth strategies.",
};

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <main className="flex-1 pt-32 pb-24 md:pt-40 overflow-hidden">
      <div className="mx-auto max-w-site px-6 md:px-10">
        {/* Header */}
        <div className="mb-20 md:mb-32 max-w-3xl">
          <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-ink/50">
            SERVICES &amp; CAPABILITIES
          </span>
          <RevealText
            as="h1"
            lines={["Social media marketing:", "graphic & social media growth"]}
            className="font-display text-4xl md:text-6xl lg:text-7xl text-ink uppercase tracking-tight"
          />
          <p className="mt-8 text-lg text-ink/70 leading-relaxed">
            From scroll-stopping Instagram multi-slide carousels and cohesive 9-grid feed architectures to end-to-end organic social growth strategy and brand identity design.
          </p>
        </div>

        {/* The interactive Service List component */}
        <ServiceList services={services} />
      </div>
    </main>
  );
}
