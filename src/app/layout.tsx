import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import NextTopLoader from "nextjs-toploader";
import { Toaster } from "@/components/ui/Sonner";

const sfPro = localFont({
  src: [
    {
      path: "../../public/fonts/sf-pro-display-regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/sf-pro-display-medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/sf-pro-display-bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-sf-pro",
  preload: true,
  display: "swap",
});

// Base metadata setting
const baseUrl = "https://www.housephonetech.com.au";
const siteName = "HousePhoneTech";
const description =
  "Professional mobile on-site iPhone repair in Sydney. Screen and battery replacements completed in 20 minutes right in front of you. 12-month warranty, direct doorstep service.";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "House Phone Tech - On-Site iPhone Repair in Sydney",
    template: `%s | House Phone Tech`,
  },
  description,
  keywords: [
    "on-site iphone repair sydney",
    "iphone screen replacement sydney",
    "iphone battery replacement sydney",
    "home iphone repair sydney",
    "iphone screen replacement sydney",
    "iphone battery replacement sydney",
    "mobile phone repair sydney",
    "house phone tech sydney",
    "housephonetech sydney",
    "house phone tech",
  ],
  authors: [
    {
      name: "House Phone Tech Sydney",
      url: baseUrl,
    },
  ],
  creator: "House Phone Tech Sydney",
  publisher: "House Phone Tech Sydney",

  // Open Graph
  openGraph: {
    type: "website",
    url: baseUrl,
    title: "House Phone Tech - On-Site iPhone Repair in Sydney",
    description,
    siteName,
    images: [
      {
        url: `/logo_1200x630.png`,
        width: 1200,
        height: 630,
        alt: "House Phone Tech - On-Site iPhone Repair",
      },
    ],
    locale: "en_AU",
  },

  // Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "House Phone Tech - On-Site iPhone Repair in Sydney",
    description,
    images: [`/logo_1200x630.png`],
    creator: "@housephonetech",
  },

  // Additional SEO
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
    googleBot: "index, follow",
  },

  // Canonical
  alternates: {
    canonical: baseUrl,
    languages: {
      "en-AU": `${baseUrl}`,
    },
  },

  // Icons
  icons: {
    icon: [
      {
        url: "/favicon.ico",
        sizes: "any",
      },
      {
        url: "/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
    ],
    apple: "/apple-touch-icon.png",
  },

  // Manifest
  manifest: "/site.webmanifest",

  // App links
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: siteName,
  },

  // Verification
  verification: {
    google: "3Xa-dmqbOguKwSdaIQreaUQEJFoelDE0qtndSRF8D-M",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU" suppressHydrationWarning>
      <head>
        {/* DNS Prefetch */}
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />

        {/* Structured Data - Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "@id": baseUrl,
              name: "House Phone Tech Sydney",
              image: `${baseUrl}/logo_1200x630.png`,
              description,
              url: baseUrl,
              telephone: "+61-433 263 105",
              email: "housephonetech102@gmail.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Sydney, NSW",
                addressLocality: "Sydney",
                addressRegion: "NSW",
                postalCode: "2000",
                addressCountry: "AU",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: "-33.8688",
                longitude: "151.2093",
              },
              sameAs: [
                "https://www.facebook.com/housephonetech",
                "https://www.instagram.com/housephonetech",
              ],
              priceRange: "$$",
              areaServed: "Sydney, NSW, Australia",
              serviceArea: {
                "@type": "GeoCircle",
                geoMidpoint: {
                  "@type": "GeoCoordinates",
                  latitude: "-33.8688",
                  longitude: "151.2093",
                },
                geoRadius: "50",
              },
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                reviewCount: "50",
              },
            }),
          }}
        />

        {/* Structured Data - Organization (Schema.org) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "House Phone Tech Sydney",
              url: baseUrl,
              logo: `${baseUrl}/android-chrome-512x512.png`,
              description,
              sameAs: [
                "https://www.facebook.com/housephonetech",
                "https://www.instagram.com/housephonetech",
              ],
            }),
          }}
        />

        {/* Breadcrumb Navigation */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: baseUrl,
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Pricing",
                  item: `${baseUrl}/pricing`,
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: "Booking",
                  item: `${baseUrl}/booking`,
                },
              ],
            }),
          }}
        />
      </head>
      <body
        className={`${sfPro.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <NextTopLoader
            color="var(--primary)"
            zIndex={100000}
            showSpinner={false}
            crawlSpeed={200}
            crawl={true}
            height={3}
          />
          {children}
          <Toaster />
        </ThemeProvider>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-4PVEYXX8C6"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-4PVEYXX8C6');
          `}
        </Script>
      </body>
    </html>
  );
}
