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
  metadataBase: new URL("https://www.ajsottile.com"),
  title: "Anthony Sottile | Senior Data Engineer",
  description:
    "Interactive portfolio showcasing enterprise data platforms, AI-powered analytics, and full-stack engineering work.",
  openGraph: {
    title: "Anthony Sottile | Senior Data Engineer",
    description:
      "Interactive portfolio showcasing enterprise data platforms, AI-powered analytics, and full-stack engineering work.",
    type: "website",
    url: "https://www.ajsottile.com",
    siteName: "Anthony Sottile",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Anthony Sottile | Senior Data Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anthony Sottile | Senior Data Engineer",
    description:
      "Interactive portfolio showcasing enterprise data platforms, AI-powered analytics, and full-stack engineering work.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
