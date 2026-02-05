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
  Mail,
  Instagram,
  ArrowLeft,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  Zap,
  ArrowRight,
} from "lucide-react"

const caseStudyContent = {
  en: {
    back: "Back to Projects",
    title: "Freelance Media Buyer — Website Optimization & Digital Marketing",
    client: "Universal Visa (2025)",
    summary:
      "I worked as a freelance Media Buyer for Universal Visa, specializing in international mobility and professional opportunities. I optimized their website for better UX, managed Google Ads campaigns, coordinated email marketing campaigns, created social media content, and continuously monitored performance metrics.",

    intro: {
      title: "Introduction",
      text: "Universal Visa is a specialized recruitment and immigration services company connecting talented professionals with opportunities across Europe, USA, Canada, China, and UAE. As their Media Buyer, I was responsible for digital presence, marketing campaigns, and performance optimization.",
    },

    mission: {
      title: "Company Mission",
      items: [
        "Connecting international talent with professional opportunities",
        "Specializing in immigration and visa services",
        "Providing expert recruitment in specialized fields",
        "Operating across multiple countries and languages",
        "Supporting career growth and professional development",
      ],
    },

    objectives: {
      title: "Project Objectives",
      items: [
        "Optimize website UX and conversion rates",
        "Launch targeted Google Ads campaigns",
        "Manage and optimize email marketing campaigns",
        "Create engaging social media content",
        "Increase qualified leads and visibility",
        "Monitor and improve performance metrics",
      ],
    },

    role: {
      title: "My Role & Contributions",
      items: [
        { icon: "code", text: "Website optimization & UX improvement" },
        { icon: "ads", text: "Google Ads campaign management" },
        { icon: "mail", text: "Email marketing strategy & execution" },
        { icon: "design", text: "Social media content creation" },
        { icon: "analytics", text: "Performance monitoring & optimization" },
        { icon: "seo", text: "Conversion rate optimization" },
      ],
    },

    websiteShowcase: {
      title: "Website Optimization",
      description:
        "Optimized Universal Visa's website for clarity, user experience, and conversion. Focused on improving navigation, highlighting key services, and creating clear calls-to-action to generate qualified leads.",
      visitButton: "Visit Website",
    },

    activities: {
      title: "Key Marketing Activities",
      googleAds: {
        heading: "Google Ads Campaigns",
        description: "Launched targeted campaigns to reach international professionals searching for visa and recruitment services.",
      },
      emailMarketing: {
        heading: "Email Marketing",
        description: "Created and managed email campaigns to nurture leads, communicate services, and support clients throughout their journey.",
      },
      socialMedia: {
        heading: "Social Media Content",
        description: "Developed Instagram content strategy, wrote engaging captions, and highlighted service offerings to build brand presence.",
      },
      performance: {
        heading: "Performance Optimization",
        description: "Continuously monitored traffic, engagement, and visibility metrics, adjusting messaging and formats for maximum results.",
      },
    },

    socialMedia: {
      title: "Social Media Contribution",
      subtitle: "Instagram content strategy and community engagement",
      description: "Managed Instagram presence for Universal Visa, creating posts that showcase recruitment opportunities, visa services, and company expertise. Built engagement through strategic content planning and audience targeting.",
      instagramProfile: "View Instagram Profile",
    },

    results: {
      title: "Results & Impact",
      items: [
        "Improved website conversion rates through optimization",
        "Generated qualified leads through targeted campaigns",
        "Increased social media engagement and followers",
        "Successfully managed multi-channel marketing campaigns",
        "Enhanced brand visibility across digital platforms",
      ],
    },

    skills: {
      title: "Skills Demonstrated",
      items: [
        "Media Buying & Advertising",
        "Website Optimization",
        "Google Ads Management",
        "Email Marketing",
        "Social Media Strategy",
        "Performance Analytics",
        "Content Creation",
        "Campaign Optimization",
      ],
    },

    cta: {
      title: "Looking for a Media Buyer who can drive real results across digital channels?",
      subtitle: "Let's collaborate on your next campaign.",
      button: "Contact Me",
    },
  },
  fr: {
    back: "Retour aux Projets",
    title: "Responsable Media Freelance — Optimisation Web & Marketing Digital",
    client: "Universal Visa (2025)",
    summary:
      "J'ai travaillé comme Responsable Media Freelance pour Universal Visa, spécialisée dans la mobilité internationale et les opportunités professionnelles. J'ai optimisé leur site web, géré des campagnes Google Ads, coordonné des campagnes email, créé du contenu social media et suivi les performances.",

    intro: {
      title: "Introduction",
      text: "Universal Visa est une entreprise spécialisée en recrutement et services d'immigration, connectant les talents avec des opportunités professionnelles en Europe, USA, Canada, Chine et EAU. En tant que Responsable Media, j'étais responsable de la présence digitale, des campagnes marketing et de l'optimisation des performances.",
    },

    mission: {
      title: "Mission de l'Entreprise",
      items: [
        "Connecter les talents internationaux avec des opportunités professionnelles",
        "Spécialisation dans les services d'immigration et de visa",
        "Recrutement expert dans les domaines spécialisés",
        "Opérations dans plusieurs pays et langues",
        "Soutien à la croissance de carrière et au développement professionnel",
      ],
    },

    objectives: {
      title: "Objectifs du Projet",
      items: [
        "Optimiser l'UX du site et les taux de conversion",
        "Lancer des campagnes Google Ads ciblées",
        "Gérer et optimiser les campagnes email",
        "Créer du contenu social media engageant",
        "Augmenter les leads qualifiés et la visibilité",
        "Surveiller et améliorer les métriques de performance",
      ],
    },

    role: {
      title: "Mon Rôle & Contributions",
      items: [
        { icon: "code", text: "Optimisation du site & amélioration UX" },
        { icon: "ads", text: "Gestion des campagnes Google Ads" },
        { icon: "mail", text: "Stratégie et exécution email marketing" },
        { icon: "design", text: "Création de contenu social media" },
        { icon: "analytics", text: "Suivi & optimisation des performances" },
        { icon: "seo", text: "Optimisation des taux de conversion" },
      ],
    },

    websiteShowcase: {
      title: "Optimisation du Site Web",
      description:
        "Optimisation du site Universal Visa pour la clarté, l'expérience utilisateur et la conversion. Focus sur l'amélioration de la navigation, la mise en avant des services et la création d'appels à l'action clairs.",
      visitButton: "Visiter le Site",
    },

    activities: {
      title: "Activités Marketing Clés",
      googleAds: {
        heading: "Campagnes Google Ads",
        description: "Lancement de campagnes ciblées pour atteindre les professionnels internationaux cherchant des services de visa et de recrutement.",
      },
      emailMarketing: {
        heading: "Email Marketing",
        description: "Création et gestion de campagnes email pour cultiver les leads, communiquer les services et soutenir les clients.",
      },
      socialMedia: {
        heading: "Contenu Social Media",
        description: "Développement de la stratégie Instagram, rédaction de captions engageantes et mise en avant des services.",
      },
      performance: {
        heading: "Optimisation des Performances",
        description: "Suivi continu du trafic, engagement et visibilité, ajustement des messages et formats pour des résultats maximum.",
      },
    },

    socialMedia: {
      title: "Contribution Social Media",
      subtitle: "Stratégie de contenu Instagram et engagement communautaire",
      description: "Gestion de la présence Instagram d'Universal Visa, création de posts mettant en avant les opportunités de recrutement, services de visa et expertise de l'entreprise.",
      instagramProfile: "Voir le Profil Instagram",
    },

    results: {
      title: "Résultats & Impact",
      items: [
        "Amélioration des taux de conversion du site",
        "Génération de leads qualifiés via campagnes ciblées",
        "Augmentation de l'engagement et des followers social media",
        "Gestion réussie de campagnes multi-canaux",
        "Amélioration de la visibilité de marque",
      ],
    },

    skills: {
      title: "Compétences Démontrées",
      items: [
        "Media Buying & Publicité",
        "Optimisation Web",
        "Gestion Google Ads",
        "Email Marketing",
        "Stratégie Social Media",
        "Analytics de Performance",
        "Création de Contenu",
        "Optimisation de Campagnes",
      ],
    },

    cta: {
      title: "À la recherche d'un Responsable Media qui génère de vrais résultats sur les canaux digitaux?",
      subtitle: "Collaborons sur votre prochaine campagne.",
      button: "Contactez-moi",
    },
  },
}

export default function UniversalVisaCaseStudy() {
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
                    <Zap className="w-5 h-5 text-primary" />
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
            {content.websiteShowcase.title}
          </h2>
          <p className="text-muted-foreground mb-6">{content.websiteShowcase.description}</p>

          <div className="relative rounded-lg overflow-hidden border border-border shadow-2xl mb-6">
            <Image
              src="/projects/universal-visa-website.png"
              alt="Universal Visa Website"
              width={1200}
              height={675}
              className="w-full h-auto"
            />
          </div>

          <Button asChild className="gap-2">
            <a href="https://universalvisa.org/" target="_blank" rel="noopener noreferrer">
              {content.websiteShowcase.visitButton}
              <ExternalLink className="w-4 h-4" />
            </a>
          </Button>
        </section>

        {/* Key Activities */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-primary" />
            {content.activities.title}
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-border/50 hover:border-primary/50 transition-colors hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                    <BarChart3 className="w-5 h-5 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-lg">{content.activities.googleAds.heading}</h3>
                </div>
                <p className="text-muted-foreground text-sm">{content.activities.googleAds.description}</p>
              </CardContent>
            </Card>

            <Card className="border-border/50 hover:border-primary/50 transition-colors hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-green-600" />
                  </div>
                  <h3 className="font-bold text-lg">{content.activities.emailMarketing.heading}</h3>
                </div>
                <p className="text-muted-foreground text-sm">{content.activities.emailMarketing.description}</p>
              </CardContent>
            </Card>

            <Card className="border-border/50 hover:border-primary/50 transition-colors hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-pink-500/10 flex items-center justify-center">
                    <Instagram className="w-5 h-5 text-pink-600" />
                  </div>
                  <h3 className="font-bold text-lg">{content.activities.socialMedia.heading}</h3>
                </div>
                <p className="text-muted-foreground text-sm">{content.activities.socialMedia.description}</p>
              </CardContent>
            </Card>

            <Card className="border-border/50 hover:border-primary/50 transition-colors hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-purple-600" />
                  </div>
                  <h3 className="font-bold text-lg">{content.activities.performance.heading}</h3>
                </div>
                <p className="text-muted-foreground text-sm">{content.activities.performance.description}</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Social Media Showcase */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-2 flex items-center gap-3">
            <Instagram className="w-6 h-6 text-primary" />
            {content.socialMedia.title}
          </h2>
          <p className="text-muted-foreground mb-4">{content.socialMedia.subtitle}</p>
          <p className="text-muted-foreground mb-6">{content.socialMedia.description}</p>

          <div className="relative rounded-lg overflow-hidden border border-border shadow-2xl mb-6">
            <Image
              src="/projects/universal-visa-instagram.png"
              alt="Universal Visa Instagram"
              width={1200}
              height={675}
              className="w-full h-auto"
            />
          </div>

          <Button asChild className="gap-2">
            <a href="https://www.instagram.com/universalvisagold/" target="_blank" rel="noopener noreferrer">
              {content.socialMedia.instagramProfile}
              <ExternalLink className="w-4 h-4" />
            </a>
          </Button>
        </section>

        {/* Results */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <TrendingUp className="w-6 h-6 text-primary" />
            {content.results.title}
          </h2>
          <div className="space-y-3">
            {content.results.items.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-4 rounded-lg bg-gradient-to-r from-primary/5 to-transparent border border-primary/10"
              >
                <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-foreground">{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">{content.skills.title}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {content.skills.items.map((skill, index) => (
              <Badge key={index} variant="outline" className="px-4 py-3 text-sm font-medium text-center justify-center">
                {skill}
              </Badge>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mt-20 p-8 lg:p-12 rounded-lg bg-gradient-to-r from-primary/10 via-blue-500/5 to-purple-500/10 border border-primary/20 text-center">
          <h2 className="text-3xl font-bold mb-4">{content.cta.title}</h2>
          <p className="text-lg text-muted-foreground mb-8">{content.cta.subtitle}</p>
          <Button asChild size="lg" className="gap-2">
            <Link href="/contact">
              {content.cta.button}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </section>
      </main>

      <StickyContactButton language={language} />
      <Footer language={language} />
    </div>
  )
}
