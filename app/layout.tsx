import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Synapse AI - Invest Big, Win Big",
  description: "Transform your financial future with AI-powered investment strategies. Advanced analytics, real-time insights, and intelligent portfolio management.",
  keywords: ["AI investing", "financial technology", "portfolio management", "investment analytics"],
  authors: [{ name: "Synapse AI Team" }],
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#00FF7F",
  openGraph: {
    title: "Synapse AI - Invest Big, Win Big",
    description: "Transform your financial future with AI-powered investment strategies",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Synapse AI - Invest Big, Win Big",
    description: "Transform your financial future with AI-powered investment strategies",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Big+Shoulders:opsz,wght@10..72,100..900&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-white overflow-x-hidden`}
      >
        <div className="relative min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
