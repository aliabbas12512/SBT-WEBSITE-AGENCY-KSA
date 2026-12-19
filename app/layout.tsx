import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/constants";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import StickyMobileCTA from "@/components/StickyMobileCTA";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "SBT Websites & Services | Web Design, Branding & Digital Marketing",
    template: "%s | SBT Websites & Services",
  },
  description: SITE.description,
  keywords: [
    "web design agency Saudi Arabia",
    "digital marketing agency KSA",
    "branding agency Dammam",
    "web design Dammam Khobar Qatif Dhahran",
    "website development company",
    "SEO agency Saudi Arabia",
    "Google Business setup",
    "social media marketing agency",
    "business setup digital services",
  ],
  authors: [{ name: SITE.fullName }],
  creator: SITE.fullName,
  applicationName: SITE.fullName,
  category: "Digital Agency",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.fullName,
    title: "SBT Websites & Services | Web Design, Branding & Digital Marketing",
    description: SITE.description,
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: SITE.fullName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SBT Websites & Services | Web Design, Branding & Digital Marketing",
    description: SITE.description,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: "/icon", type: "image/png", sizes: "64x64" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#040406",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE.fullName,
  alternateName: SITE.name,
  description: SITE.description,
  url: SITE.url,
  telephone: SITE.phone,
  email: SITE.email,
  address: {
    "@type": "PostalAddress",
    addressCountry: "SA",
    addressLocality: "Dammam",
    addressRegion: "Eastern Province",
  },
  areaServed: ["Dammam", "Khobar", "Qatif", "Dhahran", "Saudi Arabia", "Worldwide"],
  sameAs: Object.values(SITE.social),
  makesOffer: [
    "Website Design & Development",
    "Branding & Logo Design",
    "Digital Marketing",
    "SEO",
    "Social Media Marketing",
    "Google Business Setup",
    "E-commerce Development",
    "Business Setup Services",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans">
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:z-[100] focus:top-4 focus:left-4 focus:rounded-full focus:bg-brand-600 focus:px-5 focus:py-2.5 focus:text-white"
        >
          Skip to content
        </a>
        {children}
        <WhatsAppFloat />
        <StickyMobileCTA />
      </body>
    </html>
  );
}
