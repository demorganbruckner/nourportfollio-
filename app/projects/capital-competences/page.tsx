"use client"

import { useState, useEffect } from "react"
import Navigation from "@/components/navigation"
import StickyContactButton from "@/components/sticky-contact-button"
import Footer from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import {
  Globe,
  Target,
  TrendingUp,
  Users,
  Code,
  BarChart3,
  MousePointerClick,
  Eye,
  DollarSign,
  MapPin,
  ArrowLeft,
  ExternalLink,
  Sparkles,
  CheckCircle2,
} from "lucide-react"

const caseStudyContent = {
  en: {
    back: "Back to Projects",
    title: "Case Study: Website Development & Google Ads Campaign",
    client: "CAPITAL-COMPÉTENCES (France)",
    summary:
      "I developed a complete website and backend system for a French charity and managed a Google Ads campaign with a $1.5K USD budget. The project generated 621 clicks, 4,880 impressions, and a 12.7% CTR through optimized keyword targeting.",

    intro: {
      title: "Introduction",
      text: "CAPITAL-COMPÉTENCES is a French charity dedicated to social inclusion, education, professional development, and support for vulnerable individuals. I was responsible for designing their full website, implementing the backend, and running a high-performance Google Ads campaign.",
    },

    mission: {
      title: "Mission of the Charity",
      items: [
        "French language learning (literacy courses)",
        "Fostering personal growth through cultural, sports and artistic activities",
        "Training organization",
        "Fighting against all forms of exclusion",
        "Actions promoting employment",
      ],
    },

    objectives: {
      title: "Project Objectives",
      items: [
        "Build a modern, accessible website representing the charity's mission",
        "Integrate a backend for services, contact forms, and blog",
        "Generate traffic and awareness using Google Ads",
        "Target relevant audiences in French-speaking regions",
        "Increase engagement and visibility for the charity programs",
      ],
    },

    role: {
      title: "My Role & Contributions",
      items: [
        { icon: "code", text: "Full website development using Next.js" },
        { icon: "server", text: "Backend integration and API setup" },
        { icon: "design", text: "UI/UX design" },
        { icon: "seo", text: "SEO optimization" },
        { icon: "ads", text: "Creation and management of Google Ads campaign" },
        { icon: "analytics", text: "Analytics setup and performance monitoring" },
      ],
    },

    website: {
      title: "Website Showcase",
      description:
        "A modern, responsive website built to represent the charity's mission of social inclusion and education.",
      visitButton: "Visit Live Website",
    },

    performance: {
      title: "Google Ads Performance",
      subtitle: "Campaign results showing exceptional engagement metrics",
      metrics: {
        clicks: "Clicks",
        impressions: "Impressions",
        ctr: "CTR",
        cpc: "Avg. CPC",
        cost: "Total Cost",
      },
    },

    keywords: {
      title: "Top Performing Keywords",
      subtitle: "Strategic keyword targeting for maximum impact",
      clicksLabel: "clicks",
    },

    geographic: {
      title: "Geographic Reach",
      subtitle: "Targeted French-speaking regions across Europe",
      countries: ["France", "Belgium", "Luxembourg", "Monaco", "Switzerland", "Netherlands"],
    },

    screenshots: {
      title: "Campaign Dashboard",
      subtitle: "Real Google Ads performance data",
    },

    results: {
      title: "Results & Impact",
      items: [
        "Increased visibility for educational programs",
        "High CTR (12.7%) showing strong targeting performance",
        "Delivered measurable results for a social impact organization",
        "Cost-efficient campaign management under budget",
      ],
    },

    technologies: {
      title: "Technologies Used",
      items: ["Next.js", "React", "Tailwind CSS", "Backend API", "Google Ads", "SEO & Analytics"],
    },

    cta: {
      title: "Interested in a website or digital marketing campaign that delivers real results?",
      subtitle: "Let's work together.",
      button: "Contact Me",
    },
  },
  fr: {
    back: "Retour aux Projets",
    title: "Étude de Cas: Développement Web & Campagne Google Ads",
    client: "CAPITAL-COMPÉTENCES (France)",
    summary:
      "J'ai développé un site web complet et un système backend pour une association française et géré une campagne Google Ads avec un budget de 1.5K USD. Le projet a généré 621 clics, 4,880 impressions, et un CTR de 12.7%.",

    intro: {
      title: "Introduction",
      text: "CAPITAL-COMPÉTENCES est une association française dédiée à l'inclusion sociale, l'éducation, le développement professionnel et le soutien aux personnes vulnérables. J'étais responsable de la conception de leur site web, de l'implémentation du backend et de la gestion d'une campagne Google Ads performante.",
    },

    mission: {
      title: "Mission de l'Association",
      items: [
        "Apprentissage de la langue française (cours d'alphabétisation)",
        "Favoriser l'épanouissement à travers des activités culturelles, sportives et artistiques",
        "Organisme de formation",
        "Lutte contre toutes formes d'exclusion",
        "Actions visant à favoriser l'emploi",
      ],
    },

    objectives: {
      title: "Objectifs du Projet",
      items: [
        "Construire un site web moderne et accessible représentant la mission",
        "Intégrer un backend pour les services, formulaires et blog",
        "Générer du trafic et de la notoriété via Google Ads",
        "Cibler les audiences pertinentes dans les régions francophones",
        "Augmenter l'engagement et la visibilité des programmes",
      ],
    },

    role: {
      title: "Mon Rôle & Contributions",
      items: [
        { icon: "code", text: "Développement complet du site avec Next.js" },
        { icon: "server", text: "Intégration backend et configuration API" },
        { icon: "design", text: "Design UI/UX" },
        { icon: "seo", text: "Optimisation SEO" },
        { icon: "ads", text: "Création et gestion de la campagne Google Ads" },
        { icon: "analytics", text: "Configuration analytics et suivi des performances" },
      ],
    },

    website: {
      title: "Présentation du Site",
      description:
        "Un site web moderne et responsive construit pour représenter la mission d'inclusion sociale et d'éducation.",
      visitButton: "Visiter le Site",
    },

    performance: {
      title: "Performance Google Ads",
      subtitle: "Résultats de campagne montrant des métriques exceptionnelles",
      metrics: {
        clicks: "Clics",
        impressions: "Impressions",
        ctr: "CTR",
        cpc: "CPC Moy.",
        cost: "Coût Total",
      },
    },

    keywords: {
      title: "Mots-Clés Performants",
      subtitle: "Ciblage stratégique des mots-clés pour un impact maximum",
      clicksLabel: "clics",
    },

    geographic: {
      title: "Portée Géographique",
      subtitle: "Régions francophones ciblées à travers l'Europe",
      countries: ["France", "Belgique", "Luxembourg", "Monaco", "Suisse", "Pays-Bas"],
    },

    screenshots: {
      title: "Tableau de Bord",
      subtitle: "Données réelles de performance Google Ads",
    },

    results: {
      title: "Résultats & Impact",
      items: [
        "Visibilité accrue pour les programmes éducatifs",
        "CTR élevé (12.7%) démontrant un ciblage efficace",
        "Résultats mesurables pour une organisation à impact social",
        "Gestion de campagne efficiente sous budget",
      ],
    },

    technologies: {
      title: "Technologies Utilisées",
      items: ["Next.js", "React", "Tailwind CSS", "API Backend", "Google Ads", "SEO & Analytics"],
    },

    cta: {
      title: "Intéressé par un site web ou une campagne marketing qui génère de vrais résultats?",
      subtitle: "Travaillons ensemble.",
      button: "Contactez-moi",
    },
  },
}

const keywordData = [
  { keyword: "jeux éducatif", clicks: 358, cost: "$693.34", ctr: "13.55%" },
  { keyword: "jeu en ligne éducatif", clicks: 230, cost: "$443.03", ctr: "12.81%" },
  { keyword: "jeux éducatifs", clicks: 25, cost: "$48.76", ctr: "8.56%" },
  { keyword: "jeu d'éducation", clicks: 5, cost: "$9.77", ctr: "10.20%" },
  { keyword: "formation professionnelle", clicks: 2, cost: "$3.95", ctr: "4.17%" },
]

export default function CaseStudyPage() {
  const [language, setLanguage] = useState<"en" | "fr">("en")
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [isDark])

  const content = caseStudyContent[language]

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <Navigation language={language} setLanguage={setLanguage} isDark={isDark} setIsDark={setIsDark} />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          {content.back}
        </Link>

        {/* Header */}
        <header className="mb-12">
          <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">{content.client}</Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary via-blue-500 to-blue-600 bg-clip-text text-transparent leading-tight">
            {content.title}
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">{content.summary}</p>
        </header>

        {/* Introduction */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
            <Globe className="w-6 h-6 text-primary" />
            {content.intro.title}
          </h2>
          <p className="text-muted-foreground leading-relaxed">{content.intro.text}</p>
        </section>

        {/* Mission */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <Target className="w-6 h-6 text-primary" />
            {content.mission.title}
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {content.mission.items.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
              >
                <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-foreground">{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Objectives */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <TrendingUp className="w-6 h-6 text-primary" />
            {content.objectives.title}
          </h2>
          <div className="space-y-3">
            {content.objectives.items.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-4 rounded-lg border border-border/50 hover:border-primary/50 transition-colors"
              >
                <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-primary font-semibold text-sm">{index + 1}</span>
                </div>
                <span className="text-foreground pt-1">{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* My Role */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <Users className="w-6 h-6 text-primary" />
            {content.role.title}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {content.role.items.map((item, index) => (
              <Card
                key={index}
                className="group hover:shadow-lg hover:shadow-primary/5 transition-all hover:-translate-y-1 border-border/50 hover:border-primary/50"
              >
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Code className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm font-medium">{item.text}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Website Showcase */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
            <Globe className="w-6 h-6 text-primary" />
            {content.website.title}
          </h2>
          <p className="text-muted-foreground mb-6">{content.website.description}</p>

              <div className="relative rounded-lg overflow-hidden border border-border shadow-2xl mb-6">
            <Image
              src="/projects/capital-competences-website.png"
              alt="Capital Competences Website"
              width={1200}
              height={675}
              className="w-full h-auto"
            />
          </div>

          <Button asChild className="gap-2">
            <a href="https://capital-competences.org/" target="_blank" rel="noopener noreferrer">
              {content.website.visitButton}
              <ExternalLink className="w-4 h-4" />
            </a>
          </Button>
        </section>

        {/* Performance Metrics */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-2 flex items-center gap-3">
            <BarChart3 className="w-6 h-6 text-primary" />
            {content.performance.title}
          </h2>
          <p className="text-muted-foreground mb-8">{content.performance.subtitle}</p>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
            <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
              <CardContent className="p-6 text-center">
                <MousePointerClick className="w-6 h-6 mx-auto mb-2 opacity-80" />
                <div className="text-3xl font-bold">621</div>
                <div className="text-sm opacity-80">{content.performance.metrics.clicks}</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0">
              <CardContent className="p-6 text-center">
                <Eye className="w-6 h-6 mx-auto mb-2 opacity-80" />
                <div className="text-3xl font-bold">4.88K</div>
                <div className="text-sm opacity-80">{content.performance.metrics.impressions}</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-yellow-500 to-orange-500 text-white border-0">
              <CardContent className="p-6 text-center">
                <TrendingUp className="w-6 h-6 mx-auto mb-2 opacity-80" />
                <div className="text-3xl font-bold">12.7%</div>
                <div className="text-sm opacity-80">{content.performance.metrics.ctr}</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0">
              <CardContent className="p-6 text-center">
                <DollarSign className="w-6 h-6 mx-auto mb-2 opacity-80" />
                <div className="text-3xl font-bold">$1.93</div>
                <div className="text-sm opacity-80">{content.performance.metrics.cpc}</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white border-0">
              <CardContent className="p-6 text-center">
                <DollarSign className="w-6 h-6 mx-auto mb-2 opacity-80" />
                <div className="text-3xl font-bold">$1.2K</div>
                <div className="text-sm opacity-80">{content.performance.metrics.cost}</div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Keywords */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-2 flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-primary" />
            {content.keywords.title}
          </h2>
          <p className="text-muted-foreground mb-6">{content.keywords.subtitle}</p>

          <div className="space-y-3">
            {keywordData.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-3 h-3 rounded-sm ${index === 0 ? "bg-green-500" : index === 1 ? "bg-green-400" : "bg-blue-400"}`}
                  />
                  <span className="font-medium">{item.keyword}</span>
                </div>
                <div className="flex items-center gap-6 text-sm">
                  <span className="text-muted-foreground">{item.cost}</span>
                  <span className="text-muted-foreground">{item.ctr}</span>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    {item.clicks} {content.keywords.clicksLabel}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Geographic Reach */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-2 flex items-center gap-3">
            <MapPin className="w-6 h-6 text-primary" />
            {content.geographic.title}
          </h2>
          <p className="text-muted-foreground mb-6">{content.geographic.subtitle}</p>

          <div className="flex flex-wrap gap-3">
            {content.geographic.countries.map((country, index) => (
              <Badge key={index} variant="outline" className="px-4 py-2 text-sm">
                {country}
              </Badge>
            ))}
          </div>
        </section>

        {/* Campaign Screenshots */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-2 flex items-center gap-3">
            <BarChart3 className="w-6 h-6 text-primary" />
            {content.screenshots.title}
          </h2>
          <p className="text-muted-foreground mb-6">{content.screenshots.subtitle}</p>

          <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-lg overflow-hidden border border-border shadow-lg">
              <Image
                src="/projects/capital-competences-campaign.png"
                alt="Google Ads Campaign Overview"
                width={800}
                height={600}
                className="w-full h-auto"
              />
            </div>
              <div className="rounded-lg overflow-hidden border border-border shadow-lg">
              <Image
                src="/projects/capital-competences-keywords.png"
                alt="Google Ads Keywords Performance"
                width={800}
                height={600}
                className="w-full h-auto"
              />
            </div>
          </div>
        </section>

        {/* Results */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <TrendingUp className="w-6 h-6 text-primary" />
            {content.results.title}
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {content.results.items.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-4 rounded-lg bg-green-500/10 border border-green-500/20"
              >
                <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-foreground">{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Technologies */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <Code className="w-6 h-6 text-primary" />
            {content.technologies.title}
          </h2>
          <div className="flex flex-wrap gap-3">
            {content.technologies.items.map((tech, index) => (
              <Badge key={index} className="px-4 py-2 bg-primary/10 text-primary hover:bg-primary/20">
                {tech}
              </Badge>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mb-16">
          <Card className="bg-gradient-to-r from-primary/10 via-blue-500/10 to-primary/10 border-primary/20 overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-blue-500/5" />
            <CardContent className="p-8 md:p-12 text-center relative">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">{content.cta.title}</h2>
              <p className="text-lg text-muted-foreground mb-6">{content.cta.subtitle}</p>
              <Button asChild size="lg" className="gap-2">
                <Link href="/contact">
                  {content.cta.button}
                  <ArrowLeft className="w-4 h-4 rotate-180" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </section>
      </main>

      <Footer language={language} />
      <StickyContactButton language={language} />
    </div>
  )
}
