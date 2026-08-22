import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter, Dancing_Script, Caveat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const dancing = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#FDF8F0",
};

export const metadata: Metadata = {
  title: "Happy Birthday | A Handcrafted Scrapbook",
  description: "A beautifully animated, handcrafted digital scrapbook birthday website template.",
  keywords: ["Birthday", "Celebration", "Scrapbook", "Journal", "Template"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} ${dancing.variable} ${caveat.variable} dark`}>
      <body className="antialiased bg-[#070714] text-[#4A4036] selection:bg-[#D4A0A0] selection:text-[#FDF8F0] min-h-screen overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
