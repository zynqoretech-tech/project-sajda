import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LanguageProvider } from "@/lib/language-context";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { VisitorTracker } from "@/components/analytics/VisitorTracker";

export const metadata: Metadata = {
  title: "EFCO - Egyptian Fibers Company | Premium Flooring Solutions",
  description:
    "Egyptian Fibers Company (EFCO), a member of Oriental Weavers Group. High-quality carpets, rugs, and flooring solutions.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#005f92",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white font-sans text-gray-900 flex flex-col">
        <LanguageProvider>
          <VisitorTracker />
          <Header />
          <div className="flex-grow">{children}</div>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
