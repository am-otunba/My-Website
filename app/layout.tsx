import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Background from "@/components/Background";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kola Amosun",
  description: "Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="bg-black text-white selection:bg-cyan-500/30">
        
        {/* 🌌 One single global background fixed behind everything */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <Background />
        </div>

        {/* 🧠 App Content */}
        <div className="relative z-10">
          {children}
        </div>

      </body>
    </html>
  );
}