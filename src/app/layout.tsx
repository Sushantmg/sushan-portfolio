import type { Metadata, Viewport } from "next";
import { Fraunces, Geist, IBM_Plex_Mono } from "next/font/google";
import { SITE_URL, SOCIAL_IMAGE } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sushan Tamang — Full-Stack & AI Developer | RAG, MCP & Next.js",
    template: "%s · Sushan Tamang",
  },
  description:
    "Portfolio of Sushan Tamang — full-stack & AI developer in Pokhara, Nepal building production-grade AI-powered apps, RAG pipelines, MCP agents, and scalable Next.js platforms.",
  keywords: [
    "Sushan Tamang",
    "Full-Stack Developer",
    "AI Developer",
    "Next.js",
    "React",
    "TypeScript",
    "MERN",
    "RAG",
    "MCP",
    "LangChain",
    "Nepal",
    "Pokhara",
    "Portfolio",
    "Software Engineer",
  ],
  creator: "Sushan Tamang",
  authors: [{ name: "Sushan Tamang", url: "https://github.com/Sushantmg" }],
  category: "technology",
  applicationName: "Sushan Tamang Portfolio",
  referrer: "origin-when-cross-origin",
  // `canonical` is declared per route — a root-level canonical would leak onto
  // every child page. The RSS alternate applies site-wide.
  alternates: {
    types: { "application/rss+xml": "/feed.xml" },
  },
  appleWebApp: {
    capable: true,
    title: "Sushan Tamang",
    statusBarStyle: "black-translucent",
  },
  openGraph: {
    title: "Sushan Tamang — Full-Stack & AI Developer",
    description:
      "Building production-grade AI-powered applications, scalable web platforms, and multi-service architectures.",
    type: "website",
    url: "/",
    siteName: "Sushan Tamang",
    locale: "en_US",
    images: SOCIAL_IMAGE,
  },
  twitter: {
    card: "summary_large_image",
    title: "Sushan Tamang — Full-Stack & AI Developer",
    description:
      "Building production-grade AI-powered applications, scalable web platforms, and multi-service architectures.",
    images: ["/twitter-image"],
    creator: "@Sushantmg",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/icon.svg",
    apple: "/icons/icon-192.png",
    shortcut: "/icon.svg",
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ece9de" },
    { media: "(prefers-color-scheme: dark)", color: "#10120f" },
  ],
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${fraunces.variable} ${ibmPlexMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full overflow-x-clip bg-[#10120f] text-[#ECE9DE]">
        <noscript>
          <div className="border-b border-line bg-carbon-2 px-4 py-2 text-center font-mono text-xs text-muted">
            JavaScript is disabled. Core content is available, but animations and interactive features are limited.
          </div>
        </noscript>
        {children}
      </body>
    </html>
  );
}