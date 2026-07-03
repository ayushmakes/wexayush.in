import type { Metadata } from "next";
import "./globals.css";

// This is where top-tier SEO is established.
export const metadata: Metadata = {
  metadataBase: new URL("https://wexayush-portfolio.com"),
  title: "WEXAYUSH | Creative Developer Portfolio",
  description: "Portfolio of WEXAYUSH, a top-tier creative developer specializing in visually stunning, high-performance web applications and anime-inspired aesthetics.",
  keywords: ["WEXAYUSH", "Creative Developer", "Frontend Developer", "Web Design", "Anime Portfolio", "Next.js", "Framer Motion"],
  authors: [{ name: "WEXAYUSH" }],
  creator: "WEXAYUSH",
  publisher: "WEXAYUSH",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://wexayush-portfolio.com", // Placeholder
    title: "WEXAYUSH | Creative Developer Portfolio",
    description: "Discover the creative coding world of WEXAYUSH. Building digital experiences with Next.js, Framer Motion, and a touch of anime magic.",
    siteName: "WEXAYUSH Portfolio",
    images: [
      {
        url: "/og-image.jpg", // Placeholder for actual image
        width: 1200,
        height: 630,
        alt: "WEXAYUSH Portfolio Cover",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WEXAYUSH | Creative Developer",
    description: "Discover the creative coding world of WEXAYUSH. Building digital experiences with Next.js and a touch of anime magic.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
