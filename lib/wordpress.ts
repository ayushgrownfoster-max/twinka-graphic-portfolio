import type {
  CaseStudy,
  Service,
  Client,
  Testimonial,
  Insight,
  SiteStat,
  PortfolioProject,
} from "./types";

/**
 * ------------------------------------------------------------------------
 * API ABSTRACTION LAYER
 * ------------------------------------------------------------------------
 * Every WordPress request funnels through this file. Components never call
 * fetch() against the WP REST API directly — they call these functions.
 */

const WORDPRESS_API_URL = process.env.WORDPRESS_API_URL;

async function fetchWP<T>(path: string, revalidateSeconds = 300): Promise<T> {
  if (!WORDPRESS_API_URL) {
    throw new Error(
      "WORDPRESS_API_URL is not set — see the header comment in lib/wordpress.ts"
    );
  }
  const res = await fetch(`${WORDPRESS_API_URL}${path}`, {
    next: { revalidate: revalidateSeconds },
  });
  if (!res.ok) throw new Error(`WordPress API error on ${path}: ${res.status}`);
  return res.json();
}

// ---------------------------------------------------------------------------
// Case studies
// ---------------------------------------------------------------------------

export async function getCaseStudies(): Promise<CaseStudy[]> {
  return PLACEHOLDER_CASE_STUDIES;
}

export async function getFeaturedCaseStudies(): Promise<CaseStudy[]> {
  return PLACEHOLDER_CASE_STUDIES.filter((c) => c.featured);
}

export async function getCaseStudyBySlug(
  slug: string
): Promise<CaseStudy | undefined> {
  return PLACEHOLDER_CASE_STUDIES.find((c) => c.slug === slug);
}

export async function getAdjacentCaseStudy(
  slug: string
): Promise<CaseStudy | undefined> {
  const idx = PLACEHOLDER_CASE_STUDIES.findIndex((c) => c.slug === slug);
  if (idx === -1) return undefined;
  return PLACEHOLDER_CASE_STUDIES[(idx + 1) % PLACEHOLDER_CASE_STUDIES.length];
}

export async function getIndustries(): Promise<string[]> {
  return Array.from(new Set(PLACEHOLDER_CASE_STUDIES.flatMap((c) => c.industry)));
}

export async function getServiceTags(): Promise<string[]> {
  return Array.from(new Set(PLACEHOLDER_CASE_STUDIES.flatMap((c) => c.services)));
}

// ---------------------------------------------------------------------------
// Services
// ---------------------------------------------------------------------------

export async function getServices(): Promise<Service[]> {
  return PLACEHOLDER_SERVICES;
}

// ---------------------------------------------------------------------------
// Clients / logos
// ---------------------------------------------------------------------------

export async function getClients(): Promise<Client[]> {
  return PLACEHOLDER_CLIENTS;
}

// ---------------------------------------------------------------------------
// Testimonials
// ---------------------------------------------------------------------------

export async function getTestimonials(): Promise<Testimonial[]> {
  return PLACEHOLDER_TESTIMONIALS;
}

// ---------------------------------------------------------------------------
// Insights / blog
// ---------------------------------------------------------------------------

export async function getInsights(): Promise<Insight[]> {
  return PLACEHOLDER_INSIGHTS;
}

export async function getInsightBySlug(slug: string): Promise<Insight | undefined> {
  return PLACEHOLDER_INSIGHTS.find((i) => i.slug === slug);
}

// ---------------------------------------------------------------------------
// Portfolio / projects
// ---------------------------------------------------------------------------

export async function getPortfolioProjects(): Promise<PortfolioProject[]> {
  return PLACEHOLDER_PORTFOLIO;
}

export async function getPortfolioProjectBySlug(slug: string): Promise<PortfolioProject | undefined> {
  return PLACEHOLDER_PORTFOLIO.find((p) => p.slug === slug);
}

export async function getPortfolioProjectsByCategory(category: string): Promise<PortfolioProject[]> {
  return PLACEHOLDER_PORTFOLIO.filter((p) => p.category === category);
}

// ---------------------------------------------------------------------------
// Homepage stats strip
// ---------------------------------------------------------------------------

export async function getSiteStats(): Promise<SiteStat[]> {
  return [
    { value: "500+", label: "Social Media Posts Designed" },
    { value: "12M+", label: "Organic Impressions Generated" },
    { value: "4.8X", label: "Average Engagement Boost" },
    { value: "8+", label: "Years in Graphic & Social Media" },
  ];
}

// ---------------------------------------------------------------------------
// PLACEHOLDER DATA
// ---------------------------------------------------------------------------

const img = (seed: string, w = 1600, h = 1000): { url: string; alt: string; width: number; height: number } => ({
  url: `https://images.unsplash.com/${seed}?w=${w}&h=${h}&fit=crop`,
  alt: "Social media marketing & graphic design portfolio",
  width: w,
  height: h,
});

const PLACEHOLDER_CASE_STUDIES: CaseStudy[] = [
  {
    slug: "aura-living-instagram-branding",
    title: "Aura Living: Complete Instagram Aesthetic & Grid Re-architecture",
    shortTitle: "Aura Living Feed Design",
    client: "Aura Living Goods",
    year: 2026,
    industry: ["Home & Lifestyle", "E-Commerce"],
    services: ["Social Media Marketing", "Graphic Design", "Content Strategy"],
    platform: ["Instagram", "Pinterest"],
    campaignType: "Visual Identity & Social Growth",
    tags: ["instagram", "graphic-design", "branding", "aesthetic-grid"],
    featured: true,
    thumbnail: img("photo-1616486338812-3dadae4b4ace"),
    heroMedia: img("photo-1616486338812-3dadae4b4ace", 2400, 1350),
    shortDescription:
      "A complete visual overhaul transforming an inconsistent Instagram account into an editorial, high-engagement lifestyle brand feed with 4.8x higher saves.",
    description:
      "Aura Living needed to elevate their social media presence to match their premium home decor pricing. We designed a signature 9-grid system, cohesive color palette, and high-value carousel infographics.",
    challenge:
      "The client was posting sporadic, unbranded product photos resulting in low engagement, poor saves, and virtually no sales referral traffic from Instagram.",
    insight:
      "Modern home decor buyers don't buy isolated items — they buy the aesthetic mood. The entire Instagram profile had to feel like a high-end interior design magazine.",
    strategy: [
      { label: "01", title: "Visual Language", body: "Established a warm minimalist color palette, modern serif typography, and custom editorial layout templates." },
      { label: "02", title: "Educational Carousels", body: "Created multi-slide interior styling tips and room guides that generated viral save-and-share numbers." },
      { label: "03", title: "Story & Highlight Kits", body: "Designed custom highlight covers, story question prompts, and product drop countdown graphics." },
    ],
    solution:
      "A structured 30-day social content calendar with 24 bespoke graphic posts, 8 carousel guides, and 45 story templates that permanently solved content inconsistency.",
    execution: [
      { type: "image", layout: "full", media: img("photo-1618221195710-dd6b41faaea6", 2400, 1400) },
      { type: "image", layout: "half", media: img("photo-1616486338812-3dadae4b4ace") },
      { type: "image", layout: "half", media: img("photo-1586023492125-27b2c045efd7") },
    ],
    gallery: [
      { type: "image", layout: "full", media: img("photo-1618221195710-dd6b41faaea6", 2400, 1400) },
      { type: "image", layout: "third", media: img("photo-1616486338812-3dadae4b4ace") },
      { type: "image", layout: "third", media: img("photo-1586023492125-27b2c045efd7") },
      { type: "image", layout: "third", media: img("photo-1513694203232-719a280e022f") },
    ],
    headlineResult: { value: "4.8X", label: "Engagement Rate Increase" },
    stats: [
      { value: "4.8X", label: "Engagement Rate" },
      { value: "+320%", label: "Post Saves & Shares" },
      { value: "1.2M", label: "Organic Reach" },
      { value: "+28K", label: "New Followers in 90 Days" },
    ],
    testimonial: {
      quote:
        "Twinka turned our Instagram into our best sales channel. The visual standards she created made our brand look 10 times more luxurious.",
      name: "Siddharth Rao",
      designation: "Founder & Creative Director",
      company: "Aura Living Goods",
    },
    seo: {
      title: "Aura Living Instagram Visual Branding | Twinka Singhal",
      description:
        "How a cohesive 9-grid aesthetic and high-save carousel design drove 4.8x higher Instagram engagement.",
      canonical: "/work/aura-living-instagram-branding",
    },
  },
  {
    slug: "velvet-couture-dubai-campaign",
    title: "Velvet Couture Dubai: Luxury Fashion Social Campaign & Lookbook",
    shortTitle: "Velvet Couture Social Launch",
    client: "Velvet Couture Dubai",
    year: 2026,
    industry: ["Luxury Fashion", "Haute Couture"],
    services: ["Social Media Marketing", "Graphic Design", "Paid Social Creatives"],
    platform: ["Instagram", "Facebook", "TikTok"],
    campaignType: "Seasonal Collection Launch",
    tags: ["fashion", "luxury", "social-campaign", "graphic-design"],
    featured: true,
    thumbnail: img("photo-1490481651871-ab68de25d43d"),
    heroMedia: img("photo-1490481651871-ab68de25d43d", 2400, 1350),
    shortDescription:
      "A high-glamour social media launch campaign combining editorial typography, moody video cards, and luxury carousel lookbooks across the GCC.",
    description:
      "Velvet Couture required a world-class social campaign for their Autumn/Winter collection in Dubai. We designed custom typographic lockups, Instagram carousel lookbooks, and high-CTR Story graphics.",
    challenge:
      "Breaking through saturated luxury fashion feeds in the UAE and driving high-intent shoppers to book private atelier consultations.",
    insight:
      "In luxury fashion, restraint equals prestige. Bold, minimal typography paired with high-fashion textures out-performed noisy promotional ads by 300%.",
    strategy: [
      { label: "01", title: "Editorial Direction", body: "Crafted sleek serif typographic layouts inspired by Paris and Milan fashion publications." },
      { label: "02", title: "Lookbook Carousels", body: "Designed 10-slide visual story carousels highlighting artisanal stitching, fabric textures, and silhouette flows." },
      { label: "03", title: "VIP Invitation Stories", body: "Created exclusive animated story invites for private preview showings." },
    ],
    solution:
      "A 3-week teaser and launch roadmap featuring 36 bespoke graphic assets, 12 lookbook carousels, and 30 branded story cards.",
    execution: [
      { type: "image", layout: "full", media: img("photo-1469334031218-e382a71b716b", 2400, 1400) },
      { type: "image", layout: "half", media: img("photo-1490481651871-ab68de25d43d") },
      { type: "image", layout: "half", media: img("photo-1445205170230-053b83016050") },
    ],
    gallery: [
      { type: "image", layout: "full", media: img("photo-1469334031218-e382a71b716b", 2400, 1400) },
      { type: "image", layout: "third", media: img("photo-1490481651871-ab68de25d43d") },
      { type: "image", layout: "third", media: img("photo-1445205170230-053b83016050") },
      { type: "image", layout: "third", media: img("photo-1515886657613-9f3515b0c78f") },
    ],
    headlineResult: { value: "3.4M", label: "Campaign Impressions" },
    stats: [
      { value: "3.4M", label: "Campaign Impressions" },
      { value: "+45K", label: "New Engaged Followers" },
      { value: "6.2%", label: "Average Click-Through Rate" },
      { value: "140+", label: "Private Atelier Bookings" },
    ],
    testimonial: {
      quote:
        "Every single graphic was breathtaking. Twinka gave our brand the international editorial prestige we were looking for.",
      name: "Fatima Al-Nuaimi",
      designation: "Managing Director",
      company: "Velvet Couture Dubai",
    },
    seo: {
      title: "Velvet Couture Dubai Social Campaign | Twinka Singhal",
      description:
        "Editorial graphic design and luxury social media marketing for high-end fashion collections.",
      canonical: "/work/velvet-couture-dubai-campaign",
    },
  },
  {
    slug: "matchasip-viral-carousel-growth",
    title: "MatchaSip Organics: Viral Instagram Growth & High-Converting Carousel Graphics",
    shortTitle: "MatchaSip Viral Carousels",
    client: "MatchaSip Organics",
    year: 2026,
    industry: ["Food & Beverage", "D2C Wellness"],
    services: ["Graphic Design", "Social Media Marketing", "Content Creation"],
    platform: ["Instagram", "TikTok"],
    campaignType: "Organic Growth & Creative Production",
    tags: ["d2c", "carousel-design", "instagram-growth", "viral-marketing"],
    featured: true,
    thumbnail: img("photo-1536256263959-770b48d82b0a"),
    heroMedia: img("photo-1536256263959-770b48d82b0a", 2400, 1350),
    shortDescription:
      "Vibrant, bite-sized recipe carousels and health benefit infographics that drove 1.4M organic views and 10x customer shares.",
    description:
      "MatchaSip wanted to educate consumers on ceremonial grade matcha benefits without boring scientific text. We developed an upbeat, retro-modern graphic style with high-retention carousel slides.",
    challenge:
      "Organic reach on Instagram was near zero due to text-heavy, uninspired static product shots that users scrolled right past.",
    insight:
      "Users share wellness content that makes them feel knowledgeable and healthy. Visual recipe guides and 'Coffee vs Matcha' comparison slides sparked massive community discussions.",
    strategy: [
      { label: "01", title: "Pop-Retro Aesthetic", body: "Developed vivid matcha greens, creamy pastels, and punchy headline typography." },
      { label: "02", title: "Swipe-Worthy Carousels", body: "Designed step-by-step visual latte recipes and ingredient breakdown infographics." },
      { label: "03", title: "Customer Review Graphics", body: "Transformed DMs and reviews into aesthetic quote cards that built immediate buyer trust." },
    ],
    solution:
      "Delivered 40+ carousel assets, Reel cover graphics, and story stickers that created an instantly recognizable Instagram visual identity.",
    execution: [
      { type: "image", layout: "full", media: img("photo-1576092768241-dec231879fc3", 2400, 1400) },
      { type: "image", layout: "half", media: img("photo-1536256263959-770b48d82b0a") },
      { type: "image", layout: "half", media: img("photo-1544787219-7f47ccb76574") },
    ],
    gallery: [
      { type: "image", layout: "full", media: img("photo-1576092768241-dec231879fc3", 2400, 1400) },
      { type: "image", layout: "third", media: img("photo-1536256263959-770b48d82b0a") },
      { type: "image", layout: "third", media: img("photo-1544787219-7f47ccb76574") },
      { type: "image", layout: "third", media: img("photo-1514432324607-a09d9b4aefdd") },
    ],
    headlineResult: { value: "1.4M+", label: "Organic Reel & Post Reach" },
    stats: [
      { value: "1.4M+", label: "Organic Reach" },
      { value: "+510%", label: "Saves & Bookmarks" },
      { value: "38%", label: "Follower Growth Rate" },
      { value: "1,200+", label: "Monthly Orders from Social" },
    ],
    testimonial: {
      quote:
        "Twinka's carousel designs were our holy grail. People literally saved and shared them by thousands. Our D2C sales exploded.",
      name: "Maya Lin",
      designation: "Co-Founder",
      company: "MatchaSip Organics",
    },
    seo: {
      title: "MatchaSip Organics Viral Social Design | Twinka Singhal",
      description:
        "How high-retention graphic carousels generated 1.4M organic impressions for a wellness D2C brand.",
      canonical: "/work/matchasip-viral-carousel-growth",
    },
  },
];

const PLACEHOLDER_SERVICES: Service[] = [
  {
    number: "01",
    title: "Graphic Design for Social Media",
    description: "Multi-slide educational carousels, aesthetic Instagram grid layouts, promotional ad creatives, Story cards, and visual identity kits engineered to stop the scroll.",
  },
  {
    number: "02",
    title: "Social Media Marketing & Growth",
    description: "End-to-end social media strategy, content calendars, platform distribution across Instagram, LinkedIn & Facebook, audience engagement, and organic community growth.",
  },
  {
    number: "03",
    title: "Instagram Feed & Grid Architecture",
    description: "Seamless 9-grid planning, color palette harmonizing, cohesive aesthetic frameworks, and lifestyle visual storytelling tailored for modern brands.",
  },
  {
    number: "04",
    title: "Educational Carousels & Infographics",
    description: "High-save, high-share multi-slide graphics that break down complex insights into beautifully designed, actionable visual steps.",
  },
  {
    number: "05",
    title: "Social Ad Creatives & Motion Banners",
    description: "High-CTR paid social graphics, animated Story ads, Reel cover templates, and promotional banner kits designed for conversion.",
  },
  {
    number: "06",
    title: "Brand Identity Kits & Social Templates",
    description: "Custom typography pairings, branded color palettes, vector iconography, and reusable Canva/Figma templates for internal teams.",
  },
];

const PLACEHOLDER_CLIENTS: Client[] = [
  "Aura Living", "Velvet Couture", "MatchaSip", "Glow Botanicals", "NeoTech SaaS",
  "Pulse Athletics", "Luxe Interiors", "Zenith App", "Studio Form", "Nordic Home",
  "Botanica Lab", "Maison Noire", "Artisan Brew", "Verde Organics", "Kinfolk Goods",
].map((name) => ({ name, logo: img(`photo-1618005182384-a83a8bd57fbe`, 400, 200) }));

const PLACEHOLDER_TESTIMONIALS: Testimonial[] = [
  {
    quote: "Twinka completely transformed our Instagram presence. Our post engagement jumped 4.8x within 60 days, and our carousel graphics get shared by thousands regularly.",
    name: "Siddharth Rao",
    designation: "Founder & Creative Director",
    company: "Aura Living Goods",
  },
  {
    quote: "The visual quality and speed of delivery are unmatched. Every social media graphic Twinka designed looked like high-end magazine editorial work. Our followers doubled in 3 months.",
    name: "Fatima Al-Nuaimi",
    designation: "Managing Director",
    company: "Velvet Couture Dubai",
  },
  {
    quote: "Twinka seamlessly combined graphic design brilliance with strategic social media storytelling. Our D2C organic sales directly from Instagram skyrocketed.",
    name: "Maya Lin",
    designation: "Co-Founder",
    company: "MatchaSip Organics",
  },
  {
    quote: "Our B2B LinkedIn feed went from boring corporate posts to viral infographic carousels that senior executives and industry peers constantly save and cite.",
    name: "Vikram Nair",
    designation: "VP Marketing",
    company: "NeoTech SaaS",
  },
];

const PLACEHOLDER_INSIGHTS: Insight[] = [
  {
    slug: "designing-high-save-instagram-carousels",
    title: "The Anatomy of a High-Save Instagram Carousel Graphic",
    excerpt: "Why multi-slide visual storytelling outperforms single image posts by 300% on modern social algorithms.",
    content: "Full article content goes here.",
    featuredImage: img("photo-1618005182384-a83a8bd57fbe", 1600, 1000),
    author: "Twinka Singhal",
    categories: ["Graphic Design", "Social Media"],
    tags: ["instagram", "carousels", "design"],
    publishedAt: "2026-06-02",
    readingTime: 4,
  },
];

export const PLACEHOLDER_PORTFOLIO: PortfolioProject[] = [
  // --- SOCIAL MEDIA MARKETING & GRAPHIC DESIGN ---
  {
    slug: "aura-living-instagram-branding",
    title: "Aura Living Aesthetic Instagram Grid & Brand Visuals",
    category: "social-media",
    description: "Editorial 9-grid curation, warm minimalist lifestyle graphics, and multi-slide carousel guides driving 4.8x higher engagement.",
    longDescription: "Complete social media aesthetic overhaul for a modern home and lifestyle brand. Designed a cohesive 9-grid Instagram feed, bespoke carousel templates for interior decor guides, and branded story highlight icons that elevated brand value.",
    tags: ["Instagram Marketing", "Graphic Design", "Grid Curation", "Lifestyle"],
    techStack: ["Figma", "Photoshop", "Illustrator", "Canva Pro", "Later", "Meta Creator Studio"],
    client: "Aura Living Goods",
    year: 2026,
    thumbnail: img("photo-1616486338812-3dadae4b4ace"),
    screenshots: [
      img("photo-1616486338812-3dadae4b4ace"),
      img("photo-1618221195710-dd6b41faaea6"),
      img("photo-1586023492125-27b2c045efd7"),
      img("photo-1513694203232-719a280e022f")
    ],
    liveUrl: "https://instagram.com",
    challenge: "Inconsistent posting aesthetics, low post saves, and no visual brand identity across social channels.",
    solution: "Built a warm editorial palette, custom typographic layouts, and 24 monthly reusable social templates that made the feed look like an interior magazine."
  },
  {
    slug: "velvet-couture-dubai-lookbook",
    title: "Velvet Couture Dubai Luxury Editorial & Social Launch",
    category: "graphic-design",
    description: "Haute couture typographic lookbooks, moody video cover cards, and luxury carousel layouts across GCC markets.",
    longDescription: "Seasonal collection launch campaign for a Dubai-based luxury fashion house. Produced high-end social media banners, magazine-style lookbook carousels, and VIP invitation Story cards that generated 3.4M impressions and 140+ private showroom bookings.",
    tags: ["Graphic Design", "Luxury Fashion", "Editorial Lookbook", "Typography"],
    techStack: ["Adobe InDesign", "Photoshop", "Illustrator", "After Effects", "Figma"],
    client: "Velvet Couture Dubai",
    year: 2026,
    thumbnail: img("photo-1490481651871-ab68de25d43d"),
    screenshots: [
      img("photo-1490481651871-ab68de25d43d"),
      img("photo-1469334031218-e382a71b716b"),
      img("photo-1445205170230-053b83016050"),
      img("photo-1515886657613-9f3515b0c78f")
    ],
    liveUrl: "https://instagram.com",
    challenge: "High competition among GCC luxury brands requiring an unmistakably high-status visual identity.",
    solution: "Used bespoke high-contrast serif typography, restrained spacing, and cinematic dark-room imagery that established immediate prestige."
  },
  {
    slug: "matchasip-viral-carousel-growth",
    title: "MatchaSip Organics Viral D2C Social Growth & Carousel Graphics",
    category: "social-media",
    description: "Vibrant retro-pop recipe carousels, matcha benefits infographics, and Reel covers resulting in 1.4M organic views.",
    longDescription: "End-to-end social media marketing and graphic design for a modern organic matcha brand. Crafted educational multi-slide carousels comparing coffee vs matcha, easy latte recipes, and interactive poll stories that grew followers by 38% organically.",
    tags: ["Social Media Marketing", "Carousel Design", "D2C Wellness", "Organic Growth"],
    techStack: ["Figma", "Canva", "Photoshop", "CapCut", "Instagram Graph API"],
    client: "MatchaSip Organics",
    year: 2026,
    thumbnail: img("photo-1536256263959-770b48d82b0a"),
    screenshots: [
      img("photo-1536256263959-770b48d82b0a"),
      img("photo-1576092768241-dec231879fc3"),
      img("photo-1544787219-7f47ccb76574"),
      img("photo-1514432324607-a09d9b4aefdd")
    ],
    liveUrl: "https://instagram.com",
    challenge: "Low organic reach and difficulty explaining the health value of ceremonial matcha without losing audience attention.",
    solution: "Replaced dull scientific posts with punchy 7-slide visual carousels with irresistible hook slides and saveable ingredient breakdowns."
  },
  {
    slug: "neotech-b2b-linkedin-infographics",
    title: "NeoTech B2B SaaS LinkedIn Carousels & Infographic Creatives",
    category: "graphic-design",
    description: "Sleek dark-mode data infographics, tech framework slides, and executive thought-leadership carousels.",
    longDescription: "High-impact visual communication for a cloud data platform. Translated dense technical whitepapers into digestible, beautifully formatted LinkedIn PDF carousels and vector infographics that senior IT directors saved and re-shared.",
    tags: ["Graphic Design", "B2B Infographics", "LinkedIn Marketing", "Data Visuals"],
    techStack: ["Figma", "Adobe Illustrator", "Notion", "Shield Analytics"],
    client: "NeoTech SaaS",
    year: 2026,
    thumbnail: img("photo-1551288049-bebda4e38f71"),
    screenshots: [
      img("photo-1551288049-bebda4e38f71"),
      img("photo-1460925895917-afdab827c52f"),
      img("photo-1504868584819-f8e8b4b6d7e3"),
      img("photo-1552664730-d307ca884978")
    ],
    liveUrl: "https://linkedin.com",
    challenge: "B2B tech posts were dry and ignored on social feeds, missing opportunities to build thought leadership.",
    solution: "Designed high-contrast dark-mode graphics with glowing accent charts and clean diagrams that immediately stood out in the LinkedIn feed."
  },
  {
    slug: "glow-botanicals-skincare-feed",
    title: "Glow Botanicals Skincare Social Identity & Feed Design",
    category: "social-media",
    description: "Soft pastel aesthetic, botanical product spotlights, and customer before-after story templates.",
    longDescription: "Clean, organic beauty social feed architecture. Designed a harmonious alternating pattern of product photography, skin wellness tips, customer reviews, and ingredient spotlights that elevated average order value and brand loyalty.",
    tags: ["Social Media Marketing", "Skincare", "Beauty Branding", "Feed Aesthetic"],
    techStack: ["Figma", "Lightroom", "Photoshop", "Planoly"],
    client: "Glow Botanicals",
    year: 2025,
    thumbnail: img("photo-1556228720-195a672e8a03"),
    screenshots: [
      img("photo-1556228720-195a672e8a03"),
      img("photo-1522337360788-8b13dee7a37e"),
      img("photo-1571781926291-c477ebfd024b"),
      img("photo-1598440947619-2c35fc9aa908")
    ],
    liveUrl: "https://instagram.com",
    challenge: "Crowded skincare market where generic stock photos failed to convey clean, organic formula efficacy.",
    solution: "Created an organic pastel design palette with custom botanical line illustrations and transparent ingredient infographics."
  },
  {
    slug: "pulse-athletics-promo-posters",
    title: "Pulse Athletics High-Impact Social Ad Creatives & Banners",
    category: "graphic-design",
    description: "Dynamic athletic typography, high-contrast poster visuals, and motivational workout challenge story assets.",
    longDescription: "High-energy graphic campaign for a modern boutique fitness and wellness chain. Created bold kinetic typography posters, workout countdown story kits, and paid social promo banners that generated 1,200+ trial workout bookings.",
    tags: ["Graphic Design", "Poster Design", "Social Ads", "Fitness"],
    techStack: ["Adobe Photoshop", "Illustrator", "After Effects", "Figma"],
    client: "Pulse Athletics",
    year: 2025,
    thumbnail: img("photo-1534438327276-14e5300c3a48"),
    screenshots: [
      img("photo-1534438327276-14e5300c3a48"),
      img("photo-1517838277536-f5f99be501cd"),
      img("photo-1574680096145-d05b474e2155"),
      img("photo-1518611012118-696072aa579a")
    ],
    liveUrl: "https://instagram.com",
    challenge: "Standard gym photos looked generic and failed to convert millennial and Gen-Z urban fitness enthusiasts.",
    solution: "Combined brutalist typography, neon accents, and gritty black-and-white fitness photography for an energetic, raw aesthetic."
  },
  {
    slug: "luxe-interiors-social-strategy",
    title: "Luxe Interior Architecture Social Media Strategy & Lookbook",
    category: "social-media",
    description: "Architectural project showcase carousels, Pinterest moodboards, and client video testimonial cards.",
    longDescription: "Visual marketing system for an elite interior design studio. Created swipeable before-and-after renovation carousels, project breakdown highlights, and curated Pinterest boards that drove 85+ high-ticket residential enquiries.",
    tags: ["Social Media Marketing", "Architecture", "Pinterest Marketing", "Lookbooks"],
    techStack: ["Figma", "InDesign", "Photoshop", "Pinterest Business"],
    client: "Luxe Interiors",
    year: 2026,
    thumbnail: img("photo-1600585154340-be6161a56a0c"),
    screenshots: [
      img("photo-1600585154340-be6161a56a0c"),
      img("photo-1600607687939-ce8a6c25118c"),
      img("photo-1600566753086-00f18fb6b3ea"),
      img("photo-1560518883-ce09059eeffa")
    ],
    liveUrl: "https://instagram.com",
    challenge: "High-end architects rarely convert followers into multimillion-dollar project clients.",
    solution: "Showcased material textures, floorplan transformation carousels, and design philosophy quotes that established architectural authority."
  },
  {
    slug: "zenith-app-social-campaign",
    title: "Zenith Productivity Mobile App Social Media Launch & UI Cards",
    category: "graphic-design",
    description: "3D device mockups, feature breakdown carousels, and animated social media teasers for app launch.",
    longDescription: "Launch graphics and ongoing social media asset creation for a next-generation productivity app. Built 3D isometric device mockups, micro-feature announcement carousels, and interactive story polls that drove 50,000+ app store pre-orders.",
    tags: ["Graphic Design", "App UI Cards", "Tech Launch", "Social Banners"],
    techStack: ["Figma", "Blender", "Photoshop", "Illustrator"],
    client: "Zenith App",
    year: 2026,
    thumbnail: img("photo-1616469829581-73993eb86b02"),
    screenshots: [
      img("photo-1616469829581-73993eb86b02"),
      img("photo-1551288049-bebda4e38f71"),
      img("photo-1460925895917-afdab827c52f"),
      img("photo-1504868584819-f8e8b4b6d7e3")
    ],
    liveUrl: "https://twitter.com",
    challenge: "Explaining complex time-blocking productivity features simply and visually on social feeds.",
    solution: "Designed clean, floating 3D UI cards that isolated single features with sharp vector illustrations and micro-copy."
  }
];
