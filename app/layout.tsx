import type { Metadata, Viewport } from "next";
import { Inter, Jost } from "next/font/google";
import Header from "@/components/Header";
import Loader from "@/components/Loader";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";
import { locations, openingHours, site } from "@/lib/site";
import "./globals.css";

const jost = Jost({
  subsets: ["latin-ext"],
  weight: ["300", "400", "500"],
  display: "swap",
  variable: "--font-jost",
});

const inter = Inter({
  subsets: ["latin-ext"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Studio Urody Natalia Bogusz — kosmetologia estetyczna, Pyrzyce",
    template: "%s — Studio Urody Natalia Bogusz",
  },
  description: site.description,
  keywords: [
    "salon kosmetyczny Pyrzyce",
    "kosmetologia Pyrzyce",
    "Natalia Bogusz Pyrzyce",
    "mezoterapia igłowa Pyrzyce",
    "manicure Pyrzyce",
    "podologia Pyrzyce",
    "salon kosmetyczny Banie",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: site.url,
    siteName: site.name,
    title: "Studio Urody Natalia Bogusz — kosmetologia estetyczna, Pyrzyce",
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f4f1ec",
  colorScheme: "light",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: site.name,
  description: site.description,
  url: site.url,
  telephone: site.phone,
  priceRange: "80–1000 zł",
  image: `${site.url}/opengraph-image`,
  sameAs: [site.instagram, site.booking],
  address: locations.map((l) => ({
    "@type": "PostalAddress",
    streetAddress: l.street,
    addressLocality: l.city,
    postalCode: l.postal.split(" ")[0],
    addressCountry: "PL",
  })),
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "10:00",
      closes: "18:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: site.rating.value.replace(",", "."),
    bestRating: "5",
    reviewCount: String(site.rating.count),
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl" className={`${jost.variable} ${inter.variable}`}>
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        {/* Przed pierwszym malowaniem: powracający w tej samej sesji nie ogląda kurtyny drugi raz. */}
        <script
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('snb:loaded'))document.documentElement.classList.add('is-loaded','is-ready')}catch(e){}",
          }}
        />
        <noscript>
          {/* Bez JS kurtyna nigdy by się nie podniosła. */}
          <style>{".loader{display:none}html:not(.is-ready) body{overflow:auto}"}</style>
        </noscript>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        <a
          href="#tresc"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:bg-ink focus:px-4 focus:py-2 focus:text-cream"
        >
          Przejdź do treści
        </a>
        <Loader />
        <Header />
        <PageTransition>
          <main id="tresc">{children}</main>
        </PageTransition>
        <Footer />
        {/* Godziny w JSON-LD wymagają potwierdzenia — patrz TODO w lib/site.ts */}
        <span className="sr-only">
          {openingHours.map((h) => `${h.days}: ${h.hours}`).join(". ")}
        </span>
      </body>
    </html>
  );
}
