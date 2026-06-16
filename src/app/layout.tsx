import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AmbientBackground from "@/components/ui/AmbientBackground";
import ThreatTicker from "@/components/ui/ThreatTicker";
import { createMetadata, organizationSchema, serviceSchema } from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#030712",
};

export const metadata: Metadata = createMetadata({
  title: "Enterprise Cybersecurity & Website Protection Solutions",
  description:
    "ApexWebSec provides professional cybersecurity consulting, DDoS incident response, security assessments, malware investigation, and website recovery services for businesses worldwide.",
  path: "/",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <head>
        <link rel="icon" href="/logo.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(serviceSchema()),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        <AmbientBackground />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-background focus:rounded-lg"
        >
          Skip to main content
        </a>
        <Navbar />
        <ThreatTicker />
        <main id="main-content" className="flex-grow pt-[8.75rem] md:pt-[9.5rem]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
