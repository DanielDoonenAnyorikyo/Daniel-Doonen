import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "Doonen Daniel Anyorikyo | Full-Stack Web Developer | Founder, Neo-Tech",
  description:
    "Nigerian full-stack web developer with four years of experience building websites, web applications, business platforms and automation systems. Book a call to start your project.",
  keywords: ["Full-Stack Developer", "Web Developer", "Next.js", "React", "Neo-Tech", "Nigeria", "Hire a developer"],
  authors: [{ name: "Doonen Daniel Anyorikyo" }],
  openGraph: {
    title: "Doonen Daniel Anyorikyo | Full-Stack Web Developer | Founder, Neo-Tech",
    description: "Websites, web applications, business platforms and automation systems that solve real problems.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
