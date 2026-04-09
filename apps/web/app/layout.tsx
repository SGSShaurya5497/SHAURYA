import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "Tessella — AI-Powered Stone Visualizer for Brands",
  description:
    "Embed a real-time AI stone visualizer into any website in minutes. Let customers see your slabs in their own spaces.",
  openGraph: {
    title: "Tessella",
    description: "AI-Powered Stone Visualizer for Brands",
    url: "https://tessella.ai",
    siteName: "Tessella",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className="bg-surface-dark text-white antialiased">{children}</body>
    </html>
  );
}
