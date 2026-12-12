import Footer from "@/components/Footer";
import Header from "@/components/Header";
import PageTransition from "@/components/PageTransition";
import Preloader from "@/components/Preloader";
import ScrollToTop from "@/components/ScrollToTop";
import { siteConfig } from "@/config/site";
import { Inter } from "next/font/google";
import { Metadata } from "next";
import "../styles/index.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

const defaultTitle =
  "Sky Tech Ltd | Web, Software & IT Services in Bangladesh";

const socials = Object.values(siteConfig.socials).filter(Boolean);

const serviceNames = [
  "Custom Software Development",
  "Web Development",
  "Mobile App Development",
  "E-commerce Solutions",
  "Business Software",
  "ERP Software",
  "POS Software",
  "Cloud Infrastructure",
  "AI Automation",
  "IT Support and Maintenance",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${siteConfig.url}/#business`,
      name: siteConfig.name,
      url: siteConfig.url,
      description: siteConfig.description,
      email: siteConfig.email,
      telephone: siteConfig.phone.replace(/\s/g, ""),
      logo: `${siteConfig.url}/icon.png`,
      image: `${siteConfig.url}/opengraph-image`,
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "1558, 5th Floor, Century Tower, Access Road, Hazi Para, Agrabad",
        addressLocality: "Chattogram",
        postalCode: "4100",
        addressCountry: "BD",
      },
      areaServed: ["Chattogram", "Dhaka", "Bangladesh"],
      alternateName: ["SkyTech Ltd", "Sky Technology Ltd"],
      slogan: siteConfig.tagline,
      employee: {
        "@type": "Person",
        name: siteConfig.managingDirector.name,
        jobTitle: siteConfig.managingDirector.role,
        image: `${siteConfig.url}${siteConfig.managingDirector.image}`,
        worksFor: { "@id": `${siteConfig.url}/#business` },
      },
      knowsAbout: serviceNames,
      contactPoint: {
        "@type": "ContactPoint",
        telephone: siteConfig.phone.replace(/\s/g, ""),
        email: siteConfig.email,
        contactType: "customer service",
        areaServed: "BD",
        availableLanguage: ["English", "Bengali"],
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Sky Tech Ltd Services",
        itemListElement: serviceNames.map((name) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name,
            provider: { "@id": `${siteConfig.url}/#business` },
          },
        })),
      },
      ...(socials.length ? { sameAs: socials } : {}),
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      description: siteConfig.description,
      publisher: { "@id": `${siteConfig.url}/#business` },
      inLanguage: "en",
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: defaultTitle,
    template: "%s | Sky Tech Ltd",
  },
  description: siteConfig.description,
  keywords: [
    "Sky Tech Ltd",
    "SkyTech Ltd",
    "software company Chattogram",
    "software company Dhaka",
    "custom software development Bangladesh",
    "web development Bangladesh",
    "mobile app development Bangladesh",
    "software development Chattogram",
    "website design Bangladesh",
    "e-commerce website Bangladesh",
    "business software Bangladesh",
    "ERP software",
    "POS software",
    "cloud infrastructure Bangladesh",
    "AI automation Bangladesh",
    "IT support Bangladesh",
    "IT services Chattogram",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: defaultTitle,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning lang="en">
      <body className={`bg-[#FCFCFC] dark:bg-black ${inter.className}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Providers>
          <div className="isolate">
            <Preloader />
            <Header />
            <PageTransition>{children}</PageTransition>
            <Footer />
          </div>
          <ScrollToTop />
        </Providers>
      </body>
    </html>
  );
}
