import type { Metadata } from "next";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://hevon.in"),
  title: {
    default: "HEVON Coffee — Something Good Is Brewing",
    template: "%s | HEVON",
  },
  description: "Follow HEVON’s coffee story, explore everyday nutrition, and join the early-access list for our first drop.",
  keywords: ["HEVON", "protein drink India", "ready to drink protein", "protein coffee"],
  applicationName: "HEVON",
  appleWebApp: { capable: true, title: "HEVON", statusBarStyle: "default" },
  authors: [{ name: "HEVON" }],
  creator: "HEVON",
  publisher: "HEVON",
  alternates: { canonical: "/" },
  icons: {
    icon: "/logo/hevon-icon.svg",
    shortcut: "/logo/hevon-icon.svg",
    apple: "/icons/hevon-180.png",
  },
  openGraph: {
    title: "HEVON Coffee — Something Good Is Brewing",
    description: "Discover the coffee story and join the early-access list for HEVON’s first drop.",
    url: "https://hevon.in",
    siteName: "HEVON",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "HEVON Coffee — Something Good Is Brewing",
    description: "Discover the coffee story and join the early-access list for HEVON’s first drop.",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "HEVON",
  url: "https://hevon.in",
  logo: "https://hevon.in/logo/hevon-icon.svg",
  email: "hello@hevon.in",
  sameAs: ["https://www.instagram.com/hevon.official?stkn=MTNoczB6NHE2aXlqcg=="],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
