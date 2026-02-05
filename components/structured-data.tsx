"use client"

interface StructuredDataProps {
  language?: "en" | "fr"
}

export function StructuredData({ language = "en" }: StructuredDataProps) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://nourrahmouni.com/#person",
    name: "Nour Rahmouni",
    url: "https://nourrahmouni.com",
    image: {
      "@type": "ImageObject",
      url: "https://nourrahmouni.com/images/nour-20image-2011.png",
      width: 320,
      height: 384,
    },
    description:
      language === "en"
        ? "Digital Marketing Specialist and Web Developer with expertise in Google Ads, Facebook Ads, CPA Marketing, and Next.js development"
        : "Spécialiste en Marketing Numérique et Développeur Web expert en Google Ads, Facebook Ads, CPA Marketing et développement Next.js",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Agadir",
      addressRegion: "Souss-Massa",
      addressCountry: "MA",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Sales",
      telephone: "+212690177522",
      email: "nourcontact01@gmail.com",
      availableLanguage: ["English", "French", "Arabic"],
    },
    sameAs: ["https://www.linkedin.com/in/nour-rahmouni-354a67200", "https://www.instagram.com/nour_rahmounii"],
    jobTitle: "Digital Marketing Specialist & Web Developer",
    knowsAbout: [
      "CPA Marketing",
      "Facebook Ads",
      "Google Ads",
      "Web Development",
      "Digital Marketing",
      "SEO",
      "Next.js",
      "React",
      "Landing Page Optimization",
    ],
    worksFor: {
      "@type": "Organization",
      name: "Freelance",
    },
  }

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://nourrahmouni.com/#website",
    url: "https://nourrahmouni.com",
    name: "Nour Rahmouni Portfolio",
    description: "Professional portfolio of Nour Rahmouni - Digital Marketing Specialist and Web Developer",
    publisher: {
      "@id": "https://nourrahmouni.com/#person",
    },
    inLanguage: ["en", "fr"],
  }

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://nourrahmouni.com/#service",
    name: "Nour Rahmouni Digital Marketing Services",
    image: "https://nourrahmouni.com/nr-logo.png",
    url: "https://nourrahmouni.com",
    telephone: "+212690177522",
    email: "nourcontact01@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Agadir",
      addressCountry: "Morocco",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 30.4278,
      longitude: -9.5981,
    },
    priceRange: "$$",
    serviceType: [
      "Digital Marketing",
      "Google Ads Management",
      "Facebook Ads Management",
      "Web Development",
      "SEO Services",
    ],
    areaServed: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: 30.4278,
        longitude: -9.5981,
      },
      geoRadius: "50000",
    },
  }

  const schemas = [personSchema, websiteSchema, serviceSchema]

  return (
    <>
      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
    </>
  )
}
