import type { Metadata } from "next"

export function generatePageMetadata(title: string, description: string, path = "/"): Metadata {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://nourrahmouni.com"
  const url = `${baseUrl}${path}`

  return {
    title: `${title} | Nour Rahmouni`,
    description,
    canonical: url,
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: "Nour Rahmouni Portfolio",
    },
    twitter: {
      title,
      description,
      card: "summary_large_image",
    },
  }
}
