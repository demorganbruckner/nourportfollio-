import { CheckCircle, Shield, Award, TrendingUp } from "lucide-react"

interface TrustBadgesProps {
  language: "en" | "fr"
}

export default function TrustBadges({ language }: TrustBadgesProps) {
  const badges = [
    {
      icon: CheckCircle,
      title: language === "en" ? "Verified Professional" : "Professionnel Vérifié",
      description: language === "en" ? "Certified digital marketing expert" : "Expert en marketing numérique certifié",
      color: "primary",
    },
    {
      icon: Shield,
      title: language === "en" ? "Secure & Verified" : "Sécurisé & Vérifié",
      description:
        language === "en" ? "LinkedIn & Social profiles verified" : "Profils LinkedIn & réseaux sociaux vérifiés",
      color: "secondary",
    },
    {
      icon: Award,
      title: language === "en" ? "Industry Expert" : "Expert de l'Industrie",
      description: language === "en" ? "CPA & Digital Ads Specialist" : "Spécialiste CPA & Publicités Numériques",
      color: "primary",
    },
    {
      icon: TrendingUp,
      title: language === "en" ? "Proven Results" : "Résultats Prouvés",
      description: language === "en" ? "High ROI campaigns delivered" : "Campagnes à fort ROI réalisées",
      color: "secondary",
    },
  ]

  return (
    <div className="py-16">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {badges.map((badge, index) => {
          const Icon = badge.icon
          return (
            <div
              key={index}
              className="glass-card rounded-2xl p-6 text-center hover-lift group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className={`inline-flex p-4 rounded-2xl mb-4 ${
                  badge.color === "primary"
                    ? "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground"
                    : "bg-secondary/20 text-secondary-foreground group-hover:bg-secondary"
                } transition-all`}
              >
                <Icon className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-foreground mb-2">{badge.title}</h3>
              <p className="text-sm text-muted-foreground">{badge.description}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
