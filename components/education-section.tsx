import { GraduationCap, Award, Calendar } from "lucide-react"

const education = {
  en: [
    {
      school: "Ibn Zohr University",
      degree: "2nd Year License Student",
      year: "2024",
      type: "university",
    },
    {
      school: "Omar Al Khayam High School",
      degree: "Baccalauréat in Physics",
      year: "2018",
      type: "school",
    },
    {
      school: "Google Digital Garage",
      degree: "Fundamentals of Digital Marketing",
      year: "2020",
      type: "certification",
    },
    {
      school: "Google Skillshop",
      degree: "SEO Certification",
      year: "2020",
      type: "certification",
    },
  ],
  fr: [
    {
      school: "Université Ibn Zohr",
      degree: "Étudiant 2ᵉ année de Licence",
      year: "2024",
      type: "university",
    },
    {
      school: "Lycée Omar Al Khayam",
      degree: "Baccalauréat Sciences Physiques",
      year: "2018",
      type: "school",
    },
    {
      school: "Google Digital Garage",
      degree: "Fondamentaux du Marketing Digital",
      year: "2020",
      type: "certification",
    },
    {
      school: "Google Skillshop",
      degree: "Certification SEO",
      year: "2020",
      type: "certification",
    },
  ],
}

interface EducationSectionProps {
  language: "en" | "fr"
}

export default function EducationSection({ language }: EducationSectionProps) {
  const title = language === "en" ? "Education & Certifications" : "Éducation & Certifications"
  const items = education[language]

  return (
    <section className="py-20">
      <div className="flex items-center gap-4 mb-12">
        <div className="p-3 rounded-lg bg-primary/10 text-primary">
          <GraduationCap className="w-8 h-8" />
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-gradient">{title}</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="glass-card rounded-lg p-6 hover-lift group"
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            <div className="flex items-start gap-4">
              <div
                className={`p-3 rounded-md shrink-0 ${
                  item.type === "certification"
                    ? "bg-secondary/20 text-secondary-foreground"
                    : "bg-primary/10 text-primary"
                } group-hover:scale-110 transition-transform`}
              >
                {item.type === "certification" ? <Award className="w-6 h-6" /> : <GraduationCap className="w-6 h-6" />}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-foreground mb-1">{item.school}</h3>
                <p
                  className={`font-semibold mb-2 ${
                    item.type === "certification" ? "text-secondary-foreground" : "text-primary"
                  }`}
                >
                  {item.degree}
                </p>
                <div className="flex items-center gap-2 text-muted-foreground text-sm">
                  <Calendar className="w-4 h-4" />
                  <span>{item.year}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
