import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import type { ReactNode } from "react";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  variable: "--font-display",
  weight: "400",
});

export const metadata: Metadata = {
  title: "RCB Pulse Lab | Live Match Dashboard & Fan Studio",
  description:
    "Interactive Royal Challengers Bengaluru fan dashboard with match analytics, pressure tracking, player insights, and a customizable digital jersey builder. Built with Next.js and Tailwind CSS.",
  keywords: [
    "RCB",
    "Royal Challengers Bengaluru",
    "cricket dashboard",
    "IPL fan app",
    "Next.js portfolio",
  ],
  openGraph: {
    title: "RCB Pulse Lab",
    description:
      "Live-style match intelligence, pressure analytics, and a digital jersey studio for RCB fans.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${bebasNeue.variable} bg-[#08090d] text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
