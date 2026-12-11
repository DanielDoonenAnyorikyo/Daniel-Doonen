import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Doonen Daniel Anyorikyo — Full-Stack Web Developer & Systems Architect",
  description:
    "Full-stack web developer and systems architect building multi-tenant SaaS, real-time social platforms, and AI-integrated workflows. Based in Makurdi, Nigeria. Available for remote and global work.",
  keywords: ["Full-Stack Developer", "Systems Architect", "Next.js", "Django", "Multi-Tenant SaaS", "Nigeria"],
  authors: [{ name: "Doonen Daniel Anyorikyo" }],
  openGraph: {
    title: "Doonen Daniel Anyorikyo — Full-Stack Web Developer & Systems Architect",
    description: "Multi-tenant SaaS, real-time social apps, and AI automation — from schema to production.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#060913" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
