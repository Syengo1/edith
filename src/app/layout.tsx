// src/app/layout.tsx
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { AppProviders } from "@/components/providers/AppProviders";
import { foundationRepository } from "@/lib/repositories";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-fraunces",
  display: "swap",
});

const SITE_URL = "https://edithnyenzefoundation.org";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Edith Nyenze Foundation | Empowering Marginalized Communities in Kenya",
    template: "%s | Edith Nyenze Foundation",
  },
  description:
    "Founded in Kenya in 2021, the Edith Nyenze Foundation empowers women, youth, persons with disabilities, and vulnerable communities through skills training, mobility aids, advocacy, and sustainable livelihoods.",
  keywords: [
    "Edith Nyenze Foundation",
    "Kenya NGO",
    "Kitui West",
    "Wheelchair donation Kenya",
    "Disability inclusion Kenya",
    "Women and youth empowerment",
  ],
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: SITE_URL,
    siteName: "Edith Nyenze Foundation",
    title: "Edith Nyenze Foundation | Bridging Vulnerability and Opportunity",
    description:
      "Community-driven programs supporting women, youth, and persons with disabilities across Kenya through vocational training, mobility aids, and advocacy.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Edith Nyenze Foundation",
    description:
      "Empowering women, youth, and persons with disabilities in Kenya toward sustainable livelihoods and self-reliance.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#14263d",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const org = await foundationRepository.getOrganization();

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: org.name,
    legalName: org.legalName,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/logo.svg`,
    foundingDate: String(org.foundedYear),
    description: org.mission,
    email: org.contact.email,
    telephone: org.contact.phones[0],
    address: {
      "@type": "PostalAddress",
      streetAddress: org.contact.addressLine,
      addressLocality: org.contact.city,
      addressCountry: "KE",
    },
    sameAs: org.socials.map((social) => social.url),
  };

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${fraunces.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />

        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}