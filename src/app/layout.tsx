import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import BackToTop from "@/components/ui/BackToTop";

export const metadata: Metadata = {
  title: "Marketplace Aid | Digitalize Your Business",
  description:
    "From website development to lead management — we provide end-to-end digital solutions including web development, app development, e-commerce, Amazon listing, Google Ads, and social media marketing.",
  keywords:
    "digital marketing, website development, app development, e-commerce, Amazon listing, Google Ads, social media marketing, SEO, lead management",
  openGraph: {
    title: "Marketplace Aid | Digitalize Your Business",
    description:
      "End-to-end digital solutions for your business growth. Website development, app development, Google Ads, Amazon listing, and more.",
    type: "website",
    url: "https://marketplaceaid.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans">
        <ScrollProgress />
        <Header />
        <main>{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
