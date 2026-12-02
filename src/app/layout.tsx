import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/animations/PageTransition";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { RevealObserver } from "@/components/animations/RevealObserver";
import { CourseOptions } from "@/components/forms/CourseOptions";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", weight: ["600", "700", "800"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | IT Courses, Mechanical Engineering Training, PhD Research & IT Services in Trichy`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: ["KC Technology", "Trichy", "IT courses", "mechanical engineering training", "NDT training", "welding inspection", "API 510", "API 570", "API 653", "corrosion engineering", "PhD assistance", "thesis writing", "final year projects", "website development", "Python course", "AI course"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    url: "/",
    title: `${site.name} | IT Courses, Mechanical Engineering, PhD Research & IT Services`,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#071B3A", width: "device-width", initialScale: 1 };

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/images/brand/kc-logo.webp`,
  email: site.email,
  telephone: site.phones.map((p) => p.label),
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body>
        <a href="#main" className="sr-only z-[100] rounded-lg bg-white px-4 py-2 text-primary focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <noscript>
          <style>{"[data-reveal],[data-reveal-group]>[data-reveal-item]{opacity:1!important}"}</style>
        </noscript>
        <ScrollProgress />
        <RevealObserver />
        <Navbar />
        <main id="main">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <CourseOptions />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </body>
    </html>
  );
}
