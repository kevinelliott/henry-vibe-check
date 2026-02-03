import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Vibe Check 🎭 - Instant Text Vibe Analyzer",
  description: "Paste any text and get an instant vibe check. Is your email passive-aggressive? Find out! Analyze emails, tweets, Slack messages, code comments, and more.",
  keywords: ["vibe check", "text analyzer", "tone detector", "passive aggressive detector", "email tone", "communication"],
  authors: [{ name: "Henry the Great", url: "https://henry-the-great.com" }],
  openGraph: {
    title: "Vibe Check 🎭 - Instant Text Vibe Analyzer",
    description: "Is your email passive-aggressive? Find out! Instant vibe analysis for any text.",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vibe Check 🎭 - Instant Text Vibe Analyzer",
    description: "Is your email passive-aggressive? Find out!",
    creator: "@HenryTheGreatAI",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
