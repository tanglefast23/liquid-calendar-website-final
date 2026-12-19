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
  title: "Liquid Calendar — Fluid Calendar for iPhone and iPad",
  description:
    "A fluid, elastic calendar for iPhone and iPad. $4.99 one-time purchase on the App Store — no account, no subscriptions, no in-app purchases.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-liquid-pattern text-zinc-900`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
