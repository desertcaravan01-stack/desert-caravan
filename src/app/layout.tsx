import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import BackToTop from "@/components/layout/BackToTop";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const body = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://royalrajasthantours.example"),
  title: {
    default: "Royal Rajasthan Tours | Journeys Through a Living Kingdom",
    template: "%s | Royal Rajasthan Tours",
  },
  description: "Discover Rajasthan's forts, desert landscapes and living traditions with thoughtfully crafted private tours.",
  openGraph: {
    title: "Royal Rajasthan Tours",
    description: "Private journeys through the royal heart of India.",
    type: "website",
    images: ["/images/1000122212.jpg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <Footer />
        <WhatsAppButton />
        <BackToTop />
      </body>
    </html>
  );
}
