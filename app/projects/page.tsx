"use client"

import { useState, useEffect } from "react"
import Navigation from "@/components/navigation"
import StickyContactButton from "@/components/sticky-contact-button"
import Footer from "@/components/footer"
import AnimatedBackground from "@/components/animated-background"
import PageTransition from "@/components/page-transition"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Folder, TrendingUp } from "lucide-react"

const projectsContent = {
  en: {
    title: "Projects & Experience",
    subtitle: "Showcasing my work across digital marketing and web development",
    viewCaseStudy: "View Case Study",
    featuredProjects: [
      {
        title: "Freelance Media Buyer — Website Optimization & Digital Marketing",
        client: "Universal Visa (2025)",
        description:
          "Managed digital marketing across multiple channels including Google Ads, email campaigns, and social media. Optimized website for better UX and conversion, generated qualified leads, and increased brand visibility.",
        tags: ["Media Buying", "Google Ads", "Email Marketing", "Social Media"],
        image: "/projects/universal-visa-website.png",
        link: "/projects/universal-visa",
        highlight: true,
      },
      {
        title: "Website Development & Google Ads Campaign",
        client: "CAPITAL-COMPÉTENCES (France)",
        description:
          "Developed a complete website and backend system for a French charity. Managed a Google Ads campaign generating 621 clicks, 4,880 impressions, and 12.7% CTR.",
        tags: ["Next.js", "Google Ads", "SEO", "UI/UX"],
        image: "/projects/capital-competences-website.png",
        link: "/projects/capital-competences",
        stats: {
          clicks: "621",
          clicksLabel: "Clicks",
          impressions: "4.88K",
          impressionsLabel: "Impressions",
          ctr: "12.7%",
          ctrLabel: "CTR",
        },
      },
    ],
    projects: [
      {
        title: "CPA Marketing Campaign Optimization",
        description: "Optimized CPA campaigns across multiple platforms resulting in 150% ROI increase",
        tags: ["CPA Marketing", "Google Ads", "Facebook Ads"],
        company: "OGAds / ClickDealer",
      },
      {
        title: "WordPress SEO Authority Building",
        description: "Built and optimized WordPress sites with organic traffic growth of 300%",
        tags: ["WordPress", "SEO", "Content Marketing"],
        company: "ClickBank",
      },
      {
        title: "Landing Page Creation & Testing",
        description: "Created 50+ high-converting landing pages using AI tools and A/B testing",
        tags: ["Web Design", "Conversion Optimization", "UI/UX"],
        company: "ClickDealer",
      },
      {
        title: "Email Marketing Campaigns",
        description: "Managed email campaigns with 35%+ open rates and 8%+ click-through rates",
        tags: ["Email Marketing", "Automation", "Copywriting"],
        company: "Affiliate Networks",
      },
      {
        title: "TikTok & Social Media Ads",
        description: "Launched successful TikTok ad campaigns with viral content strategy",
        tags: ["TikTok Ads", "Social Media", "Video Marketing"],
        company: "ClickDealer",
      },
      {
        title: "eBay Dropshipping Business",
        description: "Built and scaled eBay dropshipping business to consistent monthly revenue",
        tags: ["Dropshipping", "eCommerce", "Business Strategy"],
        company: "Personal Project",
      },
    ],
  },
  fr: {
    title: "Projets & Expérience",
    subtitle: "Showcase mon travail en marketing digital et développement web",
    viewCaseStudy: "Voir l'Étude de Cas",
    featuredProjects: [
      {
        title: "Responsable Media Freelance — Optimisation Web & Marketing Digital",
        client: "Universal Visa (2025)",
        description:
          "Gestion du marketing digital sur plusieurs canaux incluant Google Ads, campagnes email et réseaux sociaux. Optimisation du site pour meilleure UX et conversion, génération de leads qualifiés et augmentation de la visibilité.",
        tags: ["Media Buying", "Google Ads", "Email Marketing", "Social Media"],
        image: "/projects/universal-visa-website.png",
        link: "/projects/universal-visa",
        highlight: true,
      },
      {
        title: "Développement Web & Campagne Google Ads",
        client: "CAPITAL-COMPÉTENCES (France)",
        description:
          "Développement d'un site web complet pour une association française. Gestion d'une campagne Google Ads générant 621 clics, 4,880 impressions, et 12.7% CTR.",
        tags: ["Next.js", "Google Ads", "SEO", "UI/UX"],
        image: "/projects/capital-competences-website.png",
        link: "/projects/capital-competences",
        stats: {
          clicks: "621",
          clicksLabel: "Clics",
          impressions: "4.88K",
          impressionsLabel: "Impressions",
          ctr: "12.7%",
          ctrLabel: "CTR",
        },
      },
    ],
    projects: [
      {
        title: "Optimisation des campagnes CPA",
        description: "Campagnes CPA optimisées sur plusieurs plateformes avec un ROI augmenté de 150%",
        tags: ["CPA Marketing", "Google Ads", "Facebook Ads"],
        company: "OGAds / ClickDealer",
      },
      {
        title: "Construction d'autorité SEO WordPress",
        description: "Sites WordPress construits et optimisés avec croissance de 300% du trafic organique",
        tags: ["WordPress", "SEO", "Content Marketing"],
        company: "ClickBank",
      },
      {
        title: "Création et test de landing pages",
        description: "Création de 50+ landing pages à forte conversion utilisant des outils IA",
        tags: ["Web Design", "Optimisation Conversion", "UI/UX"],
        company: "ClickDealer",
      },
      {
        title: "Campagnes Email Marketing",
        description: "Gestion de campagnes email avec 35%+ de taux d'ouverture et 8%+ CTR",
        tags: ["Email Marketing", "Automation", "Copywriting"],
        company: "Réseaux d'Affiliation",
      },
      {
        title: "Publicités TikTok et Réseaux Sociaux",
        description: "Lancement de campagnes TikTok réussies avec stratégie de contenu viral",
        tags: ["TikTok Ads", "Social Media", "Video Marketing"],
        company: "ClickDealer",
      },
      {
        title: "Entreprise de Dropshipping eBay",
        description: "Construction et mise à l'échelle d'une entreprise dropshipping eBay rentable",
        tags: ["Dropshipping", "eCommerce", "Stratégie Commerciale"],
        company: "Projet Personnel",
      },
    ],
  },
}

export default function ProjectsPage() {
  const [language, setLanguage] = useState<"en" | "fr">("en")
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [isDark])

  const content = projectsContent[language]

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-500">
      <AnimatedBackground />
      <Navigation language={language} setLanguage={setLanguage} isDark={isDark} setIsDark={setIsDark} />
      <StickyContactButton language={language} />

      <PageTransition>
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          {/* Header */}
          <div className="mb-16 stagger-children">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 rounded-2xl bg-primary/10 text-primary">
                <Folder className="w-8 h-8" />
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gradient">{content.title}</h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl">{content.subtitle}</p>
          </div>

          {/* Featured Projects */}
          <div className="mb-20 space-y-8">
            {content.featuredProjects.map((project, index) => (
              <div key={index} className="glass-card rounded-lg overflow-hidden hover-lift">
                <div className={`grid lg:grid-cols-2 gap-0 ${project.highlight ? "lg:grid-cols-3" : ""}`}>
                  {/* Image */}
                  <div className={`relative aspect-video lg:aspect-auto overflow-hidden ${project.highlight ? "lg:col-span-2" : ""}`}>
                    <Image
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/20" />
                  </div>

                  {/* Content */}
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <Badge className="w-fit mb-4 bg-secondary text-secondary-foreground">
                      {project.client}
                    </Badge>
                    <h2 className="text-2xl lg:text-3xl font-bold mb-4">{project.title}</h2>
                    <p className="text-muted-foreground mb-8">{project.description}</p>

                    {/* Stats */}
                    {project.stats && (
                      <div className="grid grid-cols-3 gap-4 mb-8">
                        <div className="text-center p-4 rounded-lg bg-primary/10">
                          <div className="text-2xl lg:text-3xl font-bold text-primary">
                            {project.stats.clicks}
                          </div>
                          <div className="text-sm text-muted-foreground">{project.stats.clicksLabel}</div>
                        </div>
                        <div className="text-center p-4 rounded-lg bg-secondary/20">
                          <div className="text-2xl lg:text-3xl font-bold text-secondary-foreground">
                            {project.stats.impressions}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {project.stats.impressionsLabel}
                          </div>
                        </div>
                        <div className="text-center p-4 rounded-lg bg-green-500/10">
                          <div className="text-2xl lg:text-3xl font-bold text-green-600">
                            {project.stats.ctr}
                          </div>
                          <div className="text-sm text-muted-foreground">{project.stats.ctrLabel}</div>
                        </div>
                      </div>
                    )}

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tags.map((tag, tagIndex) => (
                        <span key={tagIndex} className="px-3 py-1 rounded-full bg-muted text-sm font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={project.link}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold w-fit transition-all duration-300 hover:shadow-lg hover:scale-105"
                    >
                      {content.viewCaseStudy}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {content.projects.map((project, index) => (
              <div
                key={index}
                className="glass-card rounded-2xl p-6 hover-lift group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <span className="text-sm text-muted-foreground">{project.company}</span>
                </div>

                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-muted-foreground mb-4 text-sm">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="px-3 py-1 rounded-full bg-muted/50 text-xs font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </main>
      </PageTransition>

      <Footer language={language} />
    </div>
  )
}
