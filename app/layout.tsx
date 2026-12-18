import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { Motion } from "@/components/motion";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const interTight = Inter_Tight({ variable: "--font-display-face", subsets: ["latin"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-mono-face", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Unique Engineers | Precision Machining, Fabrication & Heatsinks, India",
    template: "%s | Unique Engineers",
  },
  description:
    "Contract fabrication, CNC machining, heatsinks and special-purpose machines made to your drawing in Vadodara, India. Supplying power, heat exchange and process industries in India and abroad.",
  keywords: [
    "precision machining India",
    "contract manufacturing India",
    "fabrication Vadodara",
    "heatsink manufacturer India",
    "build to print India",
    "transformer parts manufacturer",
    "air cooled heat exchanger fabrication",
    "special purpose machines India",
  ],
  applicationName: site.name,
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_GB",
    url: "/",
    title: "Unique Engineers | Made to your drawing in India",
    description:
      "Fabrication, precision machining, heatsinks and special-purpose machines for power, heat exchange and process industries.",
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/logo.png`,
  email: site.email,
  telephone: site.phoneE164,
  slogan: site.tagline,
  description: site.positioning,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.countryCode,
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: site.phoneE164,
      email: site.email,
      availableLanguage: ["English"],
      areaServed: "Worldwide",
    },
  ],
  knowsAbout: [
    "Precision CNC machining",
    "Steel fabrication",
    "Heatsinks",
    "Special-purpose machines",
    "Third-party inspection",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable} ${mono.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <MobileActionBar />
        <FloatingWhatsApp />
        <Motion />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
