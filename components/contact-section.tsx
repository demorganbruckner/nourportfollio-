import { Mail, Phone, MapPin, Linkedin, Instagram, ArrowRight } from "lucide-react"
import Link from "next/link"

const content = {
  en: {
    title: "Let's Work Together",
    description: "Ready to elevate your digital marketing? Let's discuss how I can help grow your business.",
    email: "Email",
    phone: "Phone",
    location: "Location",
    cta: "Get in Touch",
  },
  fr: {
    title: "Travaillons Ensemble",
    description:
      "Prêt à améliorer votre marketing digital? Discutons de comment je peux aider à développer votre entreprise.",
    email: "Email",
    phone: "Téléphone",
    location: "Localisation",
    cta: "Prenez Contact",
  },
}

interface ContactSectionProps {
  language: "en" | "fr"
}

export default function ContactSection({ language }: ContactSectionProps) {
  const t = content[language]

  return (
    <section className="py-20">
      <div className="relative overflow-hidden rounded-lg">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-secondary" />
        <div className="absolute inset-0 grid-pattern opacity-10" />

        {/* Floating orbs */}
        <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-secondary/30 blur-3xl" />

        <div className="relative p-8 md:p-12 lg:p-16">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{t.title}</h2>
            <p className="text-white/80 text-lg">{t.description}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <a
              href="mailto:nourcontact01@gmail.com"
              className="flex flex-col items-center p-6 rounded-lg bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all group"
            >
              <div className="p-4 rounded-md bg-white/20 mb-4 group-hover:scale-110 transition-transform">
                <Mail className="h-6 w-6 text-white" />
              </div>
              <p className="font-semibold text-white mb-1">{t.email}</p>
              <p className="text-white/70 text-sm">nourcontact01@gmail.com</p>
            </a>

            <a
              href="tel:+212690177522"
              className="flex flex-col items-center p-6 rounded-lg bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all group"
            >
              <div className="p-4 rounded-md bg-white/20 mb-4 group-hover:scale-110 transition-transform">
                <Phone className="h-6 w-6 text-white" />
              </div>
              <p className="font-semibold text-white mb-1">{t.phone}</p>
              <p className="text-white/70 text-sm">+212 690 177 522</p>
            </a>

            <div className="flex flex-col items-center p-6 rounded-lg bg-white/10 backdrop-blur-sm">
              <div className="p-4 rounded-md bg-white/20 mb-4">
                <MapPin className="h-6 w-6 text-white" />
              </div>
              <p className="font-semibold text-white mb-1">{t.location}</p>
              <p className="text-white/70 text-sm">Agadir, Morocco</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3 bg-white text-primary rounded-lg font-bold transition-all duration-300 hover:shadow-lg hover:scale-105 group"
            >
              {t.cta}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>

            <div className="flex gap-3">
              <a
                href="https://www.linkedin.com/in/nour-rahmouni-354a67200"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-all duration-300"
              >
                <Linkedin className="h-5 w-5 text-white" />
              </a>
              <a
                href="https://www.instagram.com/nour_rahmounii"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-all duration-300"
              >
                <Instagram className="h-5 w-5 text-white" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
