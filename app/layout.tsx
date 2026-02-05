import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { GoogleAnalytics } from "@/components/google-analytics"
import { FacebookPixel } from "@/components/facebook-pixel"
import { StructuredData } from "@/components/structured-data"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: {
    default: "Nour Rahmouni | Digital Marketing & Web Developer",
    template: "%s | Nour Rahmouni",
  },
  description:
    "Professional portfolio of Nour Rahmouni - Digital Marketing Specialist, CPA Marketing Expert, and Web Developer based in Agadir, Morocco. Expert in Google Ads, Facebook Ads, SEO, and Next.js development.",
  applicationName: "Nour Rahmouni Portfolio",
  keywords: [
    "Digital Marketing",
    "CPA Marketing",
    "Web Developer",
    "Facebook Ads",
    "Google Ads",
    "Marketing Expert",
    "SEO Specialist",
    "Next.js Developer",
    "Agadir Morocco",
    "Freelance Marketing",
    "Landing Page Design",
    "Conversion Optimization",
  ],
  authors: [{ name: "Nour Rahmouni", url: "https://nourrahmouni.com" }],
  creator: "Nour Rahmouni",
  publisher: "Nour Rahmouni",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "https://nourrahmouni.com"),
  alternates: {
    canonical: "/",
    languages: {
      en: "/en",
      fr: "/fr",
    },
  },
  icons: {
    icon: [
      {
        url: "/icon.png",
        sizes: "32x32",
      },
      {
        url: "/icon.png",
        sizes: "192x192",
      },
    ],
    apple: "/icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "fr_FR",
    url: "https://nourrahmouni.com",
    siteName: "Nour Rahmouni Portfolio",
    title: "Nour Rahmouni | Digital Marketing Expert & Web Developer",
    description:
      "Hire a skilled Digital Marketing Specialist for Google Ads, Facebook Ads, SEO, and modern web development. Based in Morocco, serving clients worldwide.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Nour Rahmouni - Digital Marketing & Web Development",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nour Rahmouni | Digital Marketing & Web Developer",
    description: "Expert in Google Ads, Facebook Ads, CPA Marketing, and Next.js Development",
    creator: "@nourrahmouni",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
    other: {
      "facebook-domain-verification": process.env.NEXT_PUBLIC_FB_VERIFICATION || "",
    },
  },
  category: "technology",
    generator: 'v0.app'
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1a1a" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" as="image" href="/icon.png" />
        <link rel="preload" as="font" href="/fonts/geist.woff2" type="font/woff2" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://connect.facebook.net" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <StructuredData />
        <GoogleAnalytics />
        <FacebookPixel />
      </head>
      <body className={`font-sans antialiased`}>{children}</body>
    </html>
  )
}
