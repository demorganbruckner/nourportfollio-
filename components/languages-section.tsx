import { Globe } from "lucide-react"

const languagesData = {
  en: {
    title: "Languages",
    languages: [
      { name: "Arabic", level: "Native", flag: "🇲🇦", percent: 100 },
      { name: "French", level: "Fluent", flag: "🇫🇷", percent: 95 },
      { name: "English", level: "Fluent", flag: "🇺🇸", percent: 90 },
    ],
  },
  fr: {
    title: "Langues",
    languages: [
      { name: "Arabe", level: "Langue maternelle", flag: "🇲🇦", percent: 100 },
      { name: "Français", level: "Courant", flag: "🇫🇷", percent: 95 },
      { name: "Anglais", level: "Courant", flag: "🇬🇧", percent: 90 },
    ],
  },
}

interface LanguagesSectionProps {
  language: "en" | "fr"
}

export default function LanguagesSection({ language }: LanguagesSectionProps) {
  const content = languagesData[language]

  return (
    <section className="py-20">
      <div className="flex items-center gap-4 mb-12">
        <div className="p-3 rounded-2xl bg-secondary/20 text-secondary-foreground">
          <Globe className="w-8 h-8" />
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-gradient">{content.title}</h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {content.languages.map((lang, idx) => (
          <div
            key={idx}
            className="glass-card rounded-2xl p-6 hover-lift text-center group"
            style={{ animationDelay: `${idx * 0.15}s` }}
          >
            <div className="text-5xl mb-4 group-hover:scale-125 transition-transform">{lang.flag}</div>
            <h3 className="text-2xl font-bold text-foreground mb-2">{lang.name}</h3>
            <p className="text-muted-foreground mb-4">{lang.level}</p>

            {/* Progress bar */}
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-1000"
                style={{ width: `${lang.percent}%` }}
              />
            </div>
            <p className="text-sm text-muted-foreground mt-2">{lang.percent}%</p>
          </div>
        ))}
      </div>
    </section>
  )
}
