import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const display = Space_Grotesk({ subsets: ["latin"], display: "swap", variable: "--font-display-face" });
const mono = JetBrains_Mono({ subsets: ["latin"], display: "swap", variable: "--font-mono-face" });

export const metadata: Metadata = {
  title: "Quantum-Learn-A-Thon | Intrino Hackathon",
  description:
    "Quantum-Learn-A-Thon by the School of Computer Science and Engineering (SCOPE), VIT Chennai, with Tech Researchers Club (TRC), sponsored by Intrino: eight quantum tracks, online preliminaries and offline finals at VIT Chennai, 14–15 December 2026.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Scroll-reveal hides content only once JS is confirmed running, so the page
            is never blank if scripts are slow, blocked or fail on a phone. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-screen bg-[#05060f] font-sans text-slate-200 antialiased">{children}</body>
    </html>
  );
}
