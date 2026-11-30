import type { Metadata } from "next";
import { Roboto_Condensed, Source_Sans_3, Source_Serif_4 } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { site } from "@/lib/site";
import BusinessSchema from "@/components/BusinessSchema";

// Display: matches the logo lettering
const robotoCondensed = Roboto_Condensed({
  subsets: ["latin"],
  variable: "--font-roboto-condensed",
  display: "swap",
});

// Body copy
const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
});

// Quotes and signature
const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-source-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Dekker Homes & Renovations | Carpenter in Wiarton, ON",
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: "/",
    siteName: site.name,
    title: "Dekker Homes & Renovations | Carpenter in Wiarton, ON",
    description: site.description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Dekker Homes & Renovations logo beside a house with a new timber balcony" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-CA" className={`${robotoCondensed.variable} ${sourceSans.variable} ${sourceSerif.variable}`}>
      <body>
        <BusinessSchema />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
