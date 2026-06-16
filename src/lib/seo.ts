import type { Metadata } from "next";
import { SITE } from "./constants";

interface PageSEO {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  noIndex?: boolean;
}

export function createMetadata({
  title,
  description,
  path = "",
  keywords = [],
  noIndex = false,
}: PageSEO): Metadata {
  const url = `${SITE.url}${path}`;
  const fullTitle = path === "/" || path === ""
    ? `${SITE.name} | ${title}`
    : `${title} | ${SITE.name}`;

  const defaultKeywords = [
    "cybersecurity consulting",
    "DDoS incident response",
    "website security",
    "malware investigation",
    "security assessment",
    "ApexWebSec",
  ];

  return {
    title: fullTitle,
    description,
    keywords: [...defaultKeywords, ...keywords],
    metadataBase: new URL(SITE.url),
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: SITE.name,
      title: fullTitle,
      description,
      images: [{ url: "/logo.png", width: 1200, height: 630, alt: SITE.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/logo.png"],
    },
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    logo: `${SITE.url}/logo.png`,
    description: SITE.tagline,
    email: SITE.email,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: SITE.email,
      availableLanguage: "English",
    },
    sameAs: [],
  };
}

export function serviceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE.name,
    description: "Enterprise cybersecurity consulting, DDoS incident response, and website protection services.",
    url: SITE.url,
    areaServed: "Worldwide",
    serviceType: [
      "Cybersecurity Consulting",
      "DDoS Incident Response",
      "Security Assessment",
      "Malware Investigation",
      "Website Recovery",
    ],
  };
}
