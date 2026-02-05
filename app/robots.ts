import type { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://nourrahmouni.com"

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/projects", "/contact", "/privacy", "/terms"],
        disallow: [],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
