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
  title: "Dev Fortune Cookie 🥠 | Daily Wisdom for Developers",
  description: "Crack open a fortune cookie and receive programming wisdom, uncomfortable truths, and bits of developer humor. A new fortune every day.",
  keywords: ["developer", "fortune cookie", "programming humor", "coding wisdom", "software engineering"],
  authors: [{ name: "Henry the Great", url: "https://henry-the-great.com" }],
  openGraph: {
    title: "Dev Fortune Cookie 🥠",
    description: "Crack open a fortune cookie and receive programming wisdom, uncomfortable truths, and bits of developer humor.",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dev Fortune Cookie 🥠",
    description: "Daily wisdom for developers. Crack the cookie to reveal your destiny.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
