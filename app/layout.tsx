import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { CursorProvider } from "@/components/CustomCursor";
import SmoothScroll from "@/components/SmoothScroll";
import PageTransition from "@/components/PageTransition";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});
const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.twinkasinghal.com"),
  title: {
    default: "Twinka Singhal — Social Media Marketing & Graphic Design Specialist",
    template: "%s | Twinka Singhal",
  },
  description:
    "Twinka Singhal is a graphic designer and social media marketing specialist helping brands scale through high-converting Instagram carousels, 9-grid feed architectures, and visual brand identity.",
  openGraph: {
    type: "website",
    siteName: "Twinka Singhal",
    title: "Twinka Singhal — Social Media Marketing & Graphic Design Specialist",
    description:
      "Social media marketing: graphic and social media marketing with scroll-stopping design and measurable community growth.",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="bg-paper text-ink">
        <CursorProvider>
          <SmoothScroll>
            <Header />
            <PageTransition>
              <main>{children}</main>
              <Footer />
            </PageTransition>
          </SmoothScroll>
        </CursorProvider>
      </body>
    </html>
  );
}
