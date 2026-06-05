import type { Metadata, Viewport } from "next";
import { Cormorant, Inter } from "next/font/google";
import "./globals.css";

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFAF8" },
    { media: "(prefers-color-scheme: dark)", color: "#15120F" },
  ],
};

const cormorant = Cormorant({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aryastudio.in"),
  title: "Arya Studio — Luxury Interior Design, Ahmedabad",
  description:
    "Arya Studio crafts bespoke interior environments for discerning clients in Ahmedabad. Residential and commercial interiors where every detail is inevitable.",
  keywords: [
    "interior design ahmedabad",
    "luxury interior designer",
    "residential interior design gujarat",
    "commercial interior design ahmedabad",
    "bespoke interiors",
    "arya studio",
  ],
  openGraph: {
    title: "Arya Studio — Luxury Interior Design, Ahmedabad",
    description:
      "Spaces that feel inevitable. Arya Studio creates bespoke interior environments for discerning clients across Ahmedabad.",
    type: "website",
    locale: "en_IN",
    url: "https://aryastudio.in",
    siteName: "Arya Studio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Arya Studio — Luxury Interior Design Ahmedabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arya Studio — Luxury Interior Design, Ahmedabad",
    description:
      "Spaces that feel inevitable. Bespoke interior environments in Ahmedabad, India.",
    images: ["/og-image.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://aryastudio.in",
  name: "Arya Studio",
  description:
    "Luxury interior design studio in Ahmedabad, India specialising in bespoke residential and commercial interiors.",
  url: "https://aryastudio.in",
  telephone: "+91-79-2630-0000",
  email: "hello@aryastudio.in",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Anandnagar Road, Satellite",
    addressLocality: "Ahmedabad",
    addressRegion: "Gujarat",
    postalCode: "380015",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 23.0225,
    longitude: 72.5714,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:30",
      closes: "18:30",
    },
  ],
  sameAs: [
    "https://www.instagram.com/aryastudio.in",
    "https://www.houzz.com/aryastudio",
  ],
  priceRange: "₹₹₹₹",
  image: "https://aryastudio.in/og-image.jpg",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${inter.variable} h-full bg-bg`}
    >
      <head>
        {/* Apply the saved theme before first paint — prevents any flash (FOUC).
            No stored value → no attribute → CSS follows the OS setting. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-dvh bg-bg text-ink font-body antialiased">
        {/* Skip to main content — keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:bg-accent focus:text-bg focus:px-4 focus:py-2 focus:text-sm focus:font-body focus:font-light focus:tracking-wide"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
