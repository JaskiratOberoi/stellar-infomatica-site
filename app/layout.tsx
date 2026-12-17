import type { Metadata } from "next";
import { Barlow, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Dock } from "@/components/desk/Dock";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
/* Barlow is the logo's typeface; it is used for the wordmark only. */
const barlow = Barlow({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-barlow", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://stellarinfomatica.com"),
  title: {
    default: "Stellar Infomatica | Laboratory software suite",
    template: "%s | Stellar Infomatica",
  },
  description:
    "An integrated suite of twelve products for diagnostic laboratories: analyzer interfacing, the laboratory information system, prenatal and allergy screening engines, inventory and assets, people and finance. Developed inside a working laboratory network in India.",
  keywords: ["laboratory information system", "LIS", "analyzer interfacing", "HL7", "ASTM", "prenatal screening", "dual marker", "quad marker", "allergy screening", "specific IgE", "lab inventory", "diagnostic lab software India"],
  openGraph: {
    title: "Stellar Infomatica | Laboratory software suite",
    description: "An integrated suite of twelve products for diagnostic laboratories, developed inside a working laboratory network in India.",
    url: "https://stellarinfomatica.com",
    siteName: "Stellar Infomatica",
    locale: "en_IN",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${barlow.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Dock />
      </body>
    </html>
  );
}
