import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TechBridge Africa | Cloud Infrastructure & DevOps",
  description: "Empowering African businesses with world-class cloud infrastructure, DevOps, and digital transformation services.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={cn(
          "antialiased font-sans bg-slate-950 text-white selection:bg-emerald-500/30",
          outfit.variable,
          inter.variable
        )}
      >
        <Navbar />
        <main className="flex-grow min-h-screen pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
