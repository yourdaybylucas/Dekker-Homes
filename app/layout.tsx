import type { Metadata } from "next";
import { Roboto_Condensed, Source_Sans_3, Source_Serif_4 } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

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
  title: "Dekker Homes and Renovations Inc | Custom Carpentry in Wiarton, Owen Sound & Sauble Beach",
  description: "Dekker Homes and Renovations Inc provides high-end custom carpentry, home renovations, and building services in Wiarton, Owen Sound, Sauble Beach, and Grey-Bruce Counties. Master Carpenter Nathan Dekker.",
  keywords: "carpenter, custom carpentry, home renovations, Wiarton, Owen Sound, Sauble Beach, Grey County, Bruce County, Dekker Homes, Nathan Dekker",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${robotoCondensed.variable} ${sourceSans.variable} ${sourceSerif.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
