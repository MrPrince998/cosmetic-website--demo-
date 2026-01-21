import type { Metadata } from "next";
import { Geist_Mono, Spinnaker } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/common/nav-bar";
import { Footer } from "@/components/common/footer";

const spinnaker = Spinnaker({
  weight: "400",
  variable: "--font-spinnaker",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LUXORA - Luxury Cosmetics & Skincare | Premium Beauty Products",
  description:
    "Discover LUXORA's collection of luxury cosmetics and skincare. Shop premium lipsticks, eyeshadows, foundations, and skincare formulated with the finest ingredients. Cruelty-free, dermatologist-tested beauty.",
  keywords: [
    "luxury cosmetics",
    "premium skincare",
    "beauty products",
    "makeup",
    "cruelty-free beauty",
    "high-end cosmetics",
  ],
  authors: [{ name: "LUXORA" }],
  metadataBase: new URL("https://luxora.com"),
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
  openGraph: {
    title: "LUXORA - Luxury Cosmetics & Skincare",
    description:
      "Premium beauty products crafted with the finest ingredients. Discover timeless elegance in every product.",
    type: "website",
    locale: "en_US",
    siteName: "LUXORA",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "LUXORA Luxury Cosmetics",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LUXORA - Luxury Cosmetics & Skincare",
    description: "Premium beauty products crafted with the finest ingredients.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spinnaker.variable} ${geistMono.variable} antialiased`}
      >
        <NavBar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
