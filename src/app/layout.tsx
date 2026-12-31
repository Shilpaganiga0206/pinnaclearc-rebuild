import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollTopButton from "@/components/ScrollTopButton";
import CookieConsent from "@/components/CookieConsent";
import { SITE_META } from "@/data/siteContent";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: SITE_META.title,
  description: SITE_META.description,
  keywords: [
    "IT Consultants",
    "IT Consulting Services",
    "AI Consulting",
    "AI Product Development",
    "Generative AI",
    "Pinnacle Arc",
  ],
  icons: {
    icon: SITE_META.favicon,
  },
  openGraph: {
    siteName: "Pinnacle Arc",
    url: "https://pinnaclearc.com/",
    type: "website",
    title: SITE_META.title,
    description: SITE_META.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} scroll-smooth`}
    >
      <body className="font-sans antialiased bg-white text-[#334155] overflow-x-hidden">
        <div className="overflow-x-hidden">
          <Preloader />
          <Navbar />
          {children}
          <Footer />
          <ScrollTopButton />
          <CookieConsent />
        </div>
      </body>
    </html>
  );
}
