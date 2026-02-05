import { Zap, Target, Code } from "lucide-react"

const skills = {
  en: {
    title: "Skills",
    categories: [
      {
        name: "Digital Marketing",
        icon: Target,
        skills: ["Facebook Ads", "Google Ads", "TikTok Ads", "Pinterest Marketing", "YouTube Marketing"],
      },
      {
        name: "Marketing Tools",
        icon: Zap,
        skills: ["WordPress", "Email Marketing", "Content Lockers", "Landing Pages", "SEO", "Analytics"],
      },
      {
        name: "Web Development & Technical",
        icon: Code,
        skills: ["v0.dev", "HTML/CSS", "Responsive Design", "AI Tools", "Project Management"],
      },
    ],
  },
  fr: {
    title: "Compétences",
    categories: [
      {
        name: "Marketing Digital",
        icon: Target,
        skills: ["Facebook Ads", "Google Ads", "TikTok Ads", "Marketing Pinterest", "Marketing YouTube"],
      },
      {
        name: "Outils Marketing",
        icon: Zap,
        skills: [
          "WordPress",
          "Email Marketing",
          "Content Lockers",
          "Landing Pages",
          "SEO",
          "Analyse Marketing Digitale",
        ],
      },
      {
        name: "Développement Web & Technique",
        icon: Code,
        skills: ["v0.dev", "HTML/CSS", "Design Responsif", "Outils IA", "Gestion de Projet"],
      },
    ],
  },
}

interface SkillsSectionProps {
  language: "en" | "fr"
}

export default function SkillsSection({ language }: SkillsSectionProps) {
  const content = skills[language]

  return (
    <section className="py-20">
      <div className="flex items-center gap-4 mb-12">
        <div className="p-3 rounded-lg bg-secondary/20 text-secondary-foreground">
          <Zap className="w-8 h-8" />
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-gradient">{content.title}</h2>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {content.categories.map((category, idx) => {
          const Icon = category.icon
          return (
            <div
              key={idx}
              className="glass-card rounded-lg p-6 hover-lift group"
              style={{ animationDelay: `${idx * 0.15}s` }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-md bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold">{category.name}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 bg-muted/50 rounded-md text-sm font-medium hover:bg-secondary hover:text-secondary-foreground transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
