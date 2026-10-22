import type { Metadata, Viewport } from "next";
import { Amaranth } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { site } from "@/lib/site";
import { reviewCount } from "@/data/reviews";
import "./globals.css";

const amaranth = Amaranth({
  variable: "--font-amaranth",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Ranakami Wellness | Healing, Movement & Retreats in Ubud",
    template: "%s | Ranakami Wellness Ubud",
  },
  description: site.description,
  icons: { icon: "/images/favicon.jpg", apple: "/images/favicon.jpg" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    images: [{ url: "/images/sanctuary-7623.webp", width: 1920, height: 1080 }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#fffcf9",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  name: site.name,
  url: site.url,
  image: `${site.url}/images/sanctuary-7623.webp`,
  logo: `${site.url}/images/logo.png`,
  telephone: "+62-852-5386-1441",
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Raya Penestanan Kelod no 16, Sayan",
    addressLocality: "Ubud",
    addressRegion: "Bali",
    addressCountry: "ID",
  },
  sameAs: [site.instagram],
  aggregateRating: { "@type": "AggregateRating", ratingValue: "5", reviewCount },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={amaranth.variable}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-plum focus:px-5 focus:py-3 focus:text-cream"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <Header />
        <main id="main" className="pt-[72px] lg:pt-20">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
