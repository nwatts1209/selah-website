import type { Metadata, Viewport } from "next";
import { Cinzel, Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import "./pages.css";
import "./lion.css";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import Footer from "@/components/Footer";
import NavFeedback from "@/components/lion/NavFeedback";
import IntroSplash, { introScript } from "@/components/lion/IntroSplash";
import JsonLd from "@/components/JsonLd";
import { getHome, getServices, getSettings } from "@/lib/content";
import { site } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const cinzel = Cinzel({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-cinzel", display: "swap" });
const jbm = JetBrains_Mono({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-jbm", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const [s, home] = await Promise.all([getSettings(), getHome()]);
  return {
    metadataBase: new URL(site.url),
    title: { default: home.seoTitle, template: `%s | ${s.businessName}` },
    description: home.seoDescription,
    applicationName: s.businessName,
    openGraph: { type: "website", siteName: s.businessName, locale: "en_US", url: site.url, title: s.businessName, description: home.seoDescription },
    twitter: { card: "summary_large_image", title: s.businessName, description: home.seoDescription },
    alternates: { canonical: "/" },
    verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : undefined,
    other: { "geo.region": "US-TN", "geo.placename": s.city },
  };
}
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0B1222" };

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [s, home, services] = await Promise.all([getSettings(), getHome(), getServices()]);
  const sameAs = [s.linkedinUrl, s.googleBusinessUrl, s.facebookUrl, s.instagramUrl].filter(Boolean);
  const org = {
    "@context": "https://schema.org",
    "@type": ["ProfessionalService", "LocalBusiness"],
    "@id": `${site.url}/#business`,
    name: s.businessName,
    url: site.url,
    email: s.email,
    ...(s.phone ? { telephone: s.phone } : {}),
    logo: `${site.url}/brand/lion-champagne.png`,
    image: `${site.url}/opengraph-image`,
    description: home.seoDescription,
    slogan: s.tagline,
    priceRange: "Free consultation",
    address: { "@type": "PostalAddress", ...(s.streetAddress ? { streetAddress: s.streetAddress } : {}), addressLocality: s.city, addressRegion: s.region, ...(s.postalCode ? { postalCode: s.postalCode } : {}), addressCountry: "US" },
    areaServed: s.serviceAreas.map((a) => ({ "@type": "Place", name: a })),
    knowsAbout: ["Operational efficiency", "Cost reduction", "Bill auditing", "Vendor contract negotiation", "Process improvement", "Standard operating procedures", "Profit margin improvement", "Business consulting"],
    hasOfferCatalog: { "@type": "OfferCatalog", name: "Consulting Services", itemListElement: services.map((x) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: x.name, url: `${site.url}/services/${x.slug}` } })) },
    ...(sameAs.length ? { sameAs } : {}),
  };
  return (
    <html lang="en" className={`${inter.variable} ${cinzel.variable} ${jbm.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <IntroSplash tagline={s.tagline} />
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Reveal />
        <NavFeedback />
        <Footer />
        <JsonLd data={org} />
        <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: s.businessName, publisher: { "@id": `${site.url}/#business` } }} />
        <Analytics />
      </body>
    </html>
  );
}
