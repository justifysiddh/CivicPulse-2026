import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/Navigation";
import { GamificationProvider } from "@/contexts/GamificationContext";
import { AccessibilityProvider } from "@/contexts/AccessibilityContext";
import { DemoRunner } from "@/components/DemoRunner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CivicPulse 2026 | Smart Election Assistant",
  description: "A world-class, interactive election assistant for the 2026 elections.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} dark`}>
      <body className="min-h-screen bg-background text-foreground selection:bg-election selection:text-white relative">
        {/* Futuristic Background Elements */}
        <div className="fixed inset-0 z-[-2] bg-grid-pattern opacity-30"></div>
        <div className="fixed top-0 left-0 w-full h-full overflow-hidden z-[-1] pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-election/20 blur-[100px] animate-blob"></div>
          <div className="absolute top-[20%] right-[-10%] w-[35%] h-[35%] rounded-full bg-green-500/10 blur-[100px] animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-[-20%] left-[20%] w-[50%] h-[50%] rounded-full bg-orange-500/10 blur-[120px] animate-blob animation-delay-4000"></div>
        </div>

        <AccessibilityProvider>
          <GamificationProvider>
            <Navigation />
            <DemoRunner />
            <main className="pt-24 pb-20 md:pb-8 min-h-screen relative z-10">
              {children}
            </main>
          </GamificationProvider>
        </AccessibilityProvider>
      </body>
    </html>
  );
}
